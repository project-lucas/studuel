// STUDUEL+ PAR L'APP STORE — l'orchestration côté serveur : relire un abonné
// chez RevenueCat et l'appliquer en base (webhook, retour d'achat dans l'app).
// La logique vit dans `abonne.ts` (pure, testée) ; ici, seulement les appels.
// SERVEUR SEULEMENT (suffixe -server).
//
// Variable d'environnement (Vercel) : REVENUECAT_SECRET_KEY, la clé SECRÈTE
// de l'API v1 du projet RevenueCat de Studuel (« sk_… »). Jamais côté client.

import { clientService } from '@/lib/supabase/service-server'
import { abonnementsAFermer, argumentsFermeture, argumentsRpcApple, lireAbonneRevenueCat } from './abonne'

const API = 'https://api.revenuecat.com/v1'

export type ApplicationApple =
  | { ok: true; tier: string | null; acces: boolean }
  | { ok: false; raison: 'non-configure' | 'sans-profil' | 'revenuecat' | 'base'; detail?: string }

export function revenueCatConfigure(): boolean {
  return Boolean(process.env.REVENUECAT_SECRET_KEY?.trim())
}

/** `GET /v1/subscribers/{id}` : l'état PRÉSENT de l'abonné, quel que soit l'ordre des événements. */
async function lireAbonne(userId: string, cle: string): Promise<unknown> {
  const r = await fetch(`${API}/subscribers/${encodeURIComponent(userId)}`, {
    headers: { Authorization: `Bearer ${cle}`, Accept: 'application/json' },
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  })
  if (!r.ok) throw new Error(`RevenueCat ${r.status}`)
  return r.json()
}

/**
 * Relit l'abonné `userId` chez RevenueCat et écrit chacun de ses abonnements
 * Studuel+ par `abonnement_appliquer` (651) ; ferme ceux qu'il ne porte plus
 * (achats transférés vers un autre compte). Rejouable.
 */
export async function appliquerAbonneRevenueCat(userId: string): Promise<ApplicationApple> {
  const cle = process.env.REVENUECAT_SECRET_KEY?.trim()
  if (!cle) return { ok: false, raison: 'non-configure' }
  const service = clientService()
  if (!service) return { ok: false, raison: 'base', detail: 'clé service absente' }

  const { data: profil, error: errProfil } = await service.from('profiles').select('id').eq('id', userId).maybeSingle()
  if (errProfil) return { ok: false, raison: 'base', detail: errProfil.message }
  if (!profil) return { ok: false, raison: 'sans-profil' }

  let reponse: unknown
  try {
    reponse = await lireAbonne(userId, cle)
  } catch (e) {
    return { ok: false, raison: 'revenuecat', detail: e instanceof Error ? e.message : String(e) }
  }

  const etats = lireAbonneRevenueCat(reponse, userId, Date.now())
  const { data: enBase, error: errBase } = await service
    .from('abonnements')
    .select('id, acces')
    .eq('user_id', userId)
    .eq('fournisseur', 'revenuecat')
  if (errBase) return { ok: false, raison: 'base', detail: errBase.message }

  let tier: string | null = null
  for (const id of abonnementsAFermer((enBase ?? []) as { id: string; acces: boolean }[], etats)) {
    const { data, error } = await service.rpc('abonnement_appliquer', argumentsFermeture(id, userId))
    if (error) return { ok: false, raison: 'base', detail: error.message }
    tier = String(data ?? 'free')
  }
  for (const etat of etats) {
    const { data, error } = await service.rpc('abonnement_appliquer', argumentsRpcApple(etat))
    if (error) return { ok: false, raison: 'base', detail: error.message }
    tier = String(data ?? etat.tier)
  }
  return { ok: true, tier, acces: etats.some((e) => e.acces) }
}
