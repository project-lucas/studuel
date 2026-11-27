// LE PAIEMENT WEB DE STUDUEL+ (27/11/2026) — la logique PURE : lire un
// abonnement Stripe, décider de l'accès, fabriquer la demande de paiement,
// authentifier un webhook. Aucun appel réseau ici (voir `stripe-server.ts`).
//
// UNE SEULE SOURCE DE VÉRITÉ CÔTÉ SERVEUR : la table `abonnements` (651), une
// ligne par abonnement chez un fournisseur (« stripe » aujourd'hui,
// « revenuecat » le jour où les stores arrivent). La RPC
// `abonnement_appliquer` en déduit `profiles.subscription_tier`, que tout le
// reste de l'app lit déjà. Le webhook ne se fie JAMAIS à l'objet transporté :
// il relit l'abonnement chez Stripe (ordre des événements non garanti, rejeux).

import { createHmac, timingSafeEqual } from 'node:crypto'
import {
  OFFRES_WEB,
  TEXTE_RENONCIATION,
  type OffreWeb,
  type OffreWebId,
} from './catalogue'

/** Les statuts d'un abonnement Stripe. */
export type StatutStripe =
  | 'trialing'
  | 'active'
  | 'past_due'
  | 'unpaid'
  | 'canceled'
  | 'incomplete'
  | 'incomplete_expired'
  | 'paused'

/** Marge laissée à un paiement en retard (relances automatiques de Stripe). */
export const GRACE_IMPAYE_JOURS = 7

/**
 * L'abonnement ouvre-t-il Studuel+ maintenant ? Essai et actif : oui. Paiement
 * en échec (`past_due`) : oui, le temps des relances de Stripe, au plus
 * `GRACE_IMPAYE_JOURS` après la fin de la période payée — puis Stripe résilie
 * et l'événement `deleted` ferme. Tout le reste : non.
 */
export function accesOuvert(statut: string, finPeriodeSec: number | null, maintenantSec: number): boolean {
  if (statut === 'trialing' || statut === 'active') return true
  if (statut === 'past_due') {
    if (finPeriodeSec === null) return false
    return maintenantSec < finPeriodeSec + GRACE_IMPAYE_JOURS * 86_400
  }
  return false
}

/** Ce que la base retient d'un abonnement (arguments de `abonnement_appliquer`). */
export type EtatAbonnement = {
  abonnementId: string
  clientId: string
  userId: string | null
  offre: OffreWebId | null
  tier: 'tier1' | 'free'
  statut: string
  acces: boolean
  finPeriode: string | null
  resiliationFinPeriode: boolean
}

type Objet = Record<string, unknown>

const texte = (v: unknown): string | null => (typeof v === 'string' && v !== '' ? v : null)
const nombre = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)
const objet = (v: unknown): Objet | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Objet) : null)

/** L'id d'un champ Stripe qui est soit un id, soit l'objet déplié. */
export function idDe(v: unknown): string | null {
  return texte(v) ?? texte(objet(v)?.id)
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** Un id d'utilisateur Supabase, ou null. */
export function userIdValide(v: unknown): string | null {
  const t = texte(v)
  return t && UUID.test(t) ? t.toLowerCase() : null
}

/** L'offre d'un abonnement, par la lookup_key (ou l'id) du prix de sa première ligne. */
export function offreDeLAbonnement(sub: Objet, prixConnus: Partial<Record<OffreWebId, string>> = {}): OffreWeb | null {
  const items = objet(sub.items)?.data
  const premier = Array.isArray(items) ? objet(items[0]) : null
  const prix = objet(premier?.price)
  const lookup = texte(prix?.lookup_key)
  const id = texte(prix?.id)
  return (
    OFFRES_WEB.find((o) => (lookup && o.lookupKey === lookup) || (id && prixConnus[o.id] === id)) ?? null
  )
}

/**
 * Lit un abonnement Stripe (relu par l'API) en ce que la base doit retenir.
 * `null` si l'objet n'a pas la forme d'un abonnement. L'utilisateur vient des
 * métadonnées posées au paiement (`studuel_user`) ; à défaut, de l'indice
 * (le `client_reference_id` de la session de paiement).
 */
export function lireAbonnement(
  sub: Objet,
  maintenantSec: number,
  options: { indiceUser?: unknown; prixConnus?: Partial<Record<OffreWebId, string>> } = {},
): EtatAbonnement | null {
  const abonnementId = texte(sub.id)
  const clientId = idDe(sub.customer)
  const statut = texte(sub.status)
  if (!abonnementId || !clientId || !statut || !abonnementId.startsWith('sub_')) return null

  const meta = objet(sub.metadata) ?? {}
  const userId = userIdValide(meta.studuel_user) ?? userIdValide(options.indiceUser)
  const offre = offreDeLAbonnement(sub, options.prixConnus)

  // `current_period_end` : sur l'abonnement jusqu'à l'API 2025-03, sur la ligne
  // ensuite. La version est figée (stripe-server.ts), on lit quand même les deux.
  const items = objet(sub.items)?.data
  const ligne = Array.isArray(items) ? objet(items[0]) : null
  const fin = nombre(sub.current_period_end) ?? nombre(ligne?.current_period_end)

  // Une offre inconnue (un prix créé à la main dans le tableau de bord) n'ouvre rien.
  const acces = offre !== null && accesOuvert(statut, fin, maintenantSec)
  return {
    abonnementId,
    clientId,
    userId,
    offre: offre?.id ?? null,
    tier: acces ? 'tier1' : 'free',
    statut,
    acces,
    finPeriode: fin === null ? null : new Date(fin * 1000).toISOString(),
    resiliationFinPeriode: sub.cancel_at_period_end === true,
  }
}

/** Les arguments de la RPC `abonnement_appliquer` (651). */
export function argumentsRpc(e: EtatAbonnement & { userId: string }) {
  return {
    p_fournisseur: 'stripe',
    p_abonnement_id: e.abonnementId,
    p_user_id: e.userId,
    p_client_id: e.clientId,
    p_offre: e.offre,
    p_tier: e.tier,
    p_statut: e.statut,
    p_acces: e.acces,
    p_fin_periode: e.finPeriode,
    p_resiliation: e.resiliationFinPeriode,
  }
}

// ---------------------------------------------------------------------------
// La demande de paiement (Checkout)
// ---------------------------------------------------------------------------

export type DemandeCheckout = {
  offre: OffreWeb
  prixId: string
  userId: string
  email: string | null
  /** Le client Stripe déjà connu de cet élève (réabonnement), sinon null. */
  clientId: string | null
  /** A-t-il déjà eu un abonnement ? Alors pas de second essai gratuit. */
  dejaAbonne: boolean
  /** L'adresse du site, sans « / » final. */
  site: string
  /** Horodatage ISO de la case cochée. */
  renonciationLe: string
}

/** Les paramètres de `POST /v1/checkout/sessions`. */
export function parametresCheckout(d: DemandeCheckout) {
  const meta = {
    studuel_user: d.userId,
    studuel_offre: d.offre.id,
    renonciation_retractation: 'oui',
    renonciation_le: d.renonciationLe,
  }
  const client: { customer?: string; customer_email?: string } = d.clientId
    ? { customer: d.clientId }
    : d.email
      ? { customer_email: d.email }
      : {}
  return {
    mode: 'subscription',
    locale: 'fr',
    line_items: [{ price: d.prixId, quantity: 1 }],
    client_reference_id: d.userId,
    ...client,
    allow_promotion_codes: true,
    billing_address_collection: 'auto',
    payment_method_collection: 'always',
    metadata: meta,
    subscription_data: {
      metadata: meta,
      ...(d.dejaAbonne || d.offre.essaiJours <= 0 ? {} : { trial_period_days: d.offre.essaiJours }),
    },
    custom_text: {
      submit: { message: TEXTE_RENONCIATION },
    },
    success_url: `${d.site}/abonnement/retour?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${d.site}/plus?paiement=annule`,
  }
}

/** L'adresse du site, propre : https obligatoire hors de la machine locale. */
export function siteValide(brut: string | null | undefined): string | null {
  const t = (brut ?? '').trim().replace(/\/+$/, '')
  if (!t) return null
  let u: URL
  try {
    u = new URL(t)
  } catch {
    return null
  }
  const local = u.hostname === 'localhost' || u.hostname === '127.0.0.1'
  if (u.protocol !== 'https:' && !(local && u.protocol === 'http:')) return null
  return `${u.protocol}//${u.host}`
}

// ---------------------------------------------------------------------------
// Le webhook
// ---------------------------------------------------------------------------

/** Écart toléré entre l'horodatage signé et l'heure du serveur (secondes). */
export const TOLERANCE_SIGNATURE_S = 300

/**
 * L'en-tête `Stripe-Signature` (« t=…,v1=… ») signe-t-il ce corps avec ce
 * secret ? HMAC-SHA256 de « t.corps », comparé à temps constant, horodatage à
 * 5 minutes près. Plusieurs v1 possibles (secret en cours de renouvellement).
 */
export function verifierSignature(
  corps: string,
  entete: string | null | undefined,
  secret: string,
  maintenantSec: number,
  tolerance = TOLERANCE_SIGNATURE_S,
): boolean {
  if (!entete || !secret || entete.length > 4096) return false
  let t: number | null = null
  const signatures: Buffer[] = []
  for (const morceau of entete.split(',')) {
    const egal = morceau.indexOf('=')
    if (egal <= 0) continue
    const cle = morceau.slice(0, egal).trim()
    const valeur = morceau.slice(egal + 1).trim()
    if (cle === 't' && t === null && /^\d{1,12}$/.test(valeur)) t = Number(valeur)
    else if (cle === 'v1' && /^[0-9a-f]{64}$/i.test(valeur)) signatures.push(Buffer.from(valeur, 'hex'))
  }
  if (t === null || signatures.length === 0) return false
  if (Math.abs(maintenantSec - t) > tolerance) return false
  const attendue = createHmac('sha256', secret).update(`${t}.${corps}`, 'utf8').digest()
  return signatures.some((s) => s.length === attendue.length && timingSafeEqual(s, attendue))
}

/** Signe un corps comme Stripe le fait (tests, et essais à la main en local). */
export function signer(corps: string, secret: string, tSec: number): string {
  const v1 = createHmac('sha256', secret).update(`${tSec}.${corps}`, 'utf8').digest('hex')
  return `t=${tSec},v1=${v1}`
}

export type EvenementStripe = { id: string; type: string; livemode: boolean; objet: Objet }

export function lireEvenement(corps: string): EvenementStripe | null {
  try {
    const e = JSON.parse(corps) as Objet | null
    const data = objet(e?.data)
    const obj = objet(data?.object)
    const id = texte(e?.id)
    const type = texte(e?.type)
    if (!id || !type || !obj) return null
    return { id, type, livemode: e?.livemode === true, objet: obj }
  } catch {
    return null
  }
}

/**
 * Ce qu'un événement demande de faire : relire tel abonnement (avec l'indice
 * d'utilisateur que porte une session de paiement), ou rien.
 */
export function aRelire(evt: EvenementStripe): { abonnementId: string; indiceUser: string | null } | null {
  const o = evt.objet
  switch (evt.type) {
    case 'checkout.session.completed': {
      if (o.mode !== 'subscription') return null
      const id = idDe(o.subscription)
      return id ? { abonnementId: id, indiceUser: texte(o.client_reference_id) } : null
    }
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const id = idDe(o.id)
      return id ? { abonnementId: id, indiceUser: null } : null
    }
    case 'invoice.payment_failed':
    case 'invoice.paid': {
      // L'id de l'abonnement d'une facture : à la racine jusqu'à l'API 2025-03,
      // sous `parent.subscription_details` ensuite.
      const parent = objet(objet(o.parent)?.subscription_details)
      const id = idDe(o.subscription) ?? idDe(parent?.subscription)
      return id ? { abonnementId: id, indiceUser: null } : null
    }
    default:
      return null
  }
}
