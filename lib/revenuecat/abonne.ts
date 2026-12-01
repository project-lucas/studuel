// STUDUEL+ PAR L'APP STORE (27/11/2026) — la logique PURE côté serveur : lire
// un abonné RevenueCat, décider de l'accès, authentifier un webhook. Aucun
// appel réseau ici (voir `revenuecat-server.ts`).
//
// MÊME SOURCE DE VÉRITÉ QUE LE PAIEMENT WEB : la table `abonnements` (651),
// fournisseur « revenuecat », une ligne par produit Apple et par compte. La
// RPC `abonnement_appliquer` en déduit `profiles.subscription_tier`. Le
// serveur ne se fie JAMAIS à ce que dit l'app ni au corps d'un webhook : il
// relit l'abonné chez RevenueCat (`GET /v1/subscribers/{id}`).

import { createHash, timingSafeEqual } from 'node:crypto'
import { userIdValide } from '@/lib/stripe/abonnement'
import { produitApple, type OffreAppleId } from './catalogue'

type Objet = Record<string, unknown>

const objet = (v: unknown): Objet | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Objet) : null)
const texte = (v: unknown): string | null => (typeof v === 'string' && v !== '' ? v : null)

/** Une date ISO de RevenueCat en millisecondes, ou null. */
function ms(v: unknown): number | null {
  const t = texte(v)
  if (!t) return null
  const n = Date.parse(t)
  return Number.isFinite(n) ? n : null
}

/** Ce que la base retient d'un abonnement Apple (arguments de `abonnement_appliquer`). */
export type EtatAbonnementApple = {
  abonnementId: string
  userId: string
  produitId: string
  offre: OffreAppleId
  tier: 'tier1' | 'free'
  statut: 'essai' | 'actif' | 'impaye' | 'rembourse' | 'expire'
  acces: boolean
  finPeriode: string | null
  resiliationFinPeriode: boolean
  sandbox: boolean
}

/** L'id stable d'un abonnement Apple en base : un produit, un compte. */
export function idAbonnementApple(produitId: string, userId: string): string {
  return `rc:${produitId}:${userId}`
}

/**
 * Lit la réponse de `GET /v1/subscribers/{userId}` en ce que la base doit
 * retenir : une ligne par produit Studuel+ connu acheté sur l'App Store.
 * Accès ouvert tant que la période payée (ou l'essai, ou le délai de grâce
 * d'Apple après un paiement refusé) court, et jamais après un remboursement.
 */
export function lireAbonneRevenueCat(reponse: unknown, userId: string, maintenantMs: number): EtatAbonnementApple[] {
  const subscriptions = objet(objet(objet(reponse)?.subscriber)?.subscriptions)
  if (!subscriptions) return []
  const etats: EtatAbonnementApple[] = []
  for (const [produitId, brut] of Object.entries(subscriptions)) {
    const produit = produitApple(produitId)
    const s = objet(brut)
    if (!produit || !s) continue
    const magasin = texte(s.store)
    if (magasin && magasin !== 'app_store') continue

    const expire = ms(s.expires_date)
    const grace = ms(s.grace_period_expires_date)
    const rembourse = ms(s.refunded_at) !== null
    const dansLaPeriode = expire === null || expire > maintenantMs
    const dansLaGrace = grace !== null && grace > maintenantMs
    const acces = !rembourse && (dansLaPeriode || dansLaGrace)

    const statut: EtatAbonnementApple['statut'] = rembourse
      ? 'rembourse'
      : !acces
        ? 'expire'
        : !dansLaPeriode
          ? 'impaye'
          : s.period_type === 'trial'
            ? 'essai'
            : 'actif'

    const fin = expire === null ? grace : grace === null ? expire : Math.max(expire, grace)
    etats.push({
      abonnementId: idAbonnementApple(produit.id, userId),
      userId,
      produitId: produit.id,
      offre: produit.offre,
      tier: acces ? produit.tier : 'free',
      statut,
      acces,
      finPeriode: fin === null ? null : new Date(fin).toISOString(),
      resiliationFinPeriode: acces && ms(s.unsubscribe_detected_at) !== null,
      sandbox: s.is_sandbox === true,
    })
  }
  return etats
}

/** Les arguments de la RPC `abonnement_appliquer` (651) pour un abonnement Apple. */
export function argumentsRpcApple(e: EtatAbonnementApple) {
  return {
    p_fournisseur: 'revenuecat',
    p_abonnement_id: e.abonnementId,
    p_user_id: e.userId,
    p_client_id: e.sandbox ? 'app_store:sandbox' : 'app_store',
    p_offre: e.offre,
    p_tier: e.tier,
    p_statut: e.statut,
    p_acces: e.acces,
    p_fin_periode: e.finPeriode,
    p_resiliation: e.resiliationFinPeriode,
  }
}

/**
 * Un abonnement Apple que RevenueCat ne rattache plus à ce compte (achats
 * restaurés sur un autre compte Studuel : RevenueCat les y TRANSFÈRE) : on le
 * ferme, sans toucher à l'offre retenue.
 */
export function argumentsFermeture(abonnementId: string, userId: string) {
  return {
    p_fournisseur: 'revenuecat',
    p_abonnement_id: abonnementId,
    p_user_id: userId,
    p_client_id: null,
    p_offre: null,
    p_tier: 'free',
    p_statut: 'transfere',
    p_acces: false,
    p_fin_periode: null,
    p_resiliation: false,
  }
}

/** Les lignes déjà en base que la réponse ne porte plus : à fermer. */
export function abonnementsAFermer(
  enBase: readonly { id: string; acces: boolean }[],
  etats: readonly EtatAbonnementApple[],
): string[] {
  const presents = new Set(etats.map((e) => e.abonnementId))
  return enBase.filter((l) => l.acces && !presents.has(l.id)).map((l) => l.id)
}

// ---------------------------------------------------------------------------
// Le webhook
// ---------------------------------------------------------------------------

const empreinte = (t: string) => createHash('sha256').update(t, 'utf8').digest()

/**
 * L'en-tête `Authorization` d'un webhook RevenueCat porte-t-il le secret
 * convenu ? RevenueCat envoie tel quel ce qu'on a saisi dans son tableau de
 * bord : on accepte « Bearer <secret> » comme « <secret> ». Comparaison à
 * temps constant (sur des empreintes, pour égaliser les longueurs).
 */
export function autorisationValide(entete: string | null | undefined, secret: string): boolean {
  const s = secret.trim()
  if (!entete || s.length < 16 || entete.length > 1024) return false
  const recu = entete.trim().replace(/^Bearer\s+/i, '')
  return timingSafeEqual(empreinte(recu), empreinte(s))
}

export type EvenementRevenueCat = { id: string | null; type: string; userIds: string[] }

/** Au plus autant de comptes relus pour un seul événement. */
const MAX_COMPTES_PAR_EVENEMENT = 10

/**
 * Lit un événement de webhook : son type et TOUS les comptes Studuel qu'il
 * touche (l'acheteur, ses alias, et les deux côtés d'un transfert). Les ids
 * anonymes de RevenueCat (`$RCAnonymousID:…`) ne sont pas des comptes.
 */
export function lireEvenementRevenueCat(corps: string): EvenementRevenueCat | null {
  let e: Objet | null
  try {
    e = objet(objet(JSON.parse(corps))?.event)
  } catch {
    return null
  }
  const type = texte(e?.type)
  if (!e || !type) return null
  const candidats: unknown[] = [
    e.app_user_id,
    e.original_app_user_id,
    ...(Array.isArray(e.aliases) ? e.aliases : []),
    ...(Array.isArray(e.transferred_from) ? e.transferred_from : []),
    ...(Array.isArray(e.transferred_to) ? e.transferred_to : []),
  ]
  const userIds: string[] = []
  for (const c of candidats) {
    const id = userIdValide(c)
    if (id && !userIds.includes(id)) userIds.push(id)
    if (userIds.length >= MAX_COMPTES_PAR_EVENEMENT) break
  }
  return { id: texte(e.id), type, userIds }
}
