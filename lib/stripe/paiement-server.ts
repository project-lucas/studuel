// LE PAIEMENT WEB DE STUDUEL+ — l'orchestration côté serveur : relire un
// abonnement chez Stripe et l'appliquer en base (webhook, page de retour).
// La logique vit dans `abonnement.ts` (pure, testée) ; ici, seulement les
// appels. SERVEUR SEULEMENT.

import { headers } from 'next/headers'
import { clientService } from '@/lib/supabase/service-server'
import { argumentsRpc, lireAbonnement, siteValide } from './abonnement'
import { appelStripe, prixConfigures } from './stripe-server'

export type Application =
  | { ok: true; tier: string; userId: string }
  | { ok: false; raison: 'forme' | 'sans-utilisateur' | 'service-absent' | 'base'; detail?: string }

/**
 * Relit l'abonnement chez Stripe (son état PRÉSENT, quel que soit l'ordre des
 * événements) et l'écrit en base par `abonnement_appliquer` (651). Rejouable.
 */
export async function appliquerAbonnementStripe(abonnementId: string, indiceUser?: string | null): Promise<Application> {
  const sub = await appelStripe<Record<string, unknown>>('GET', `/subscriptions/${encodeURIComponent(abonnementId)}`)
  const etat = lireAbonnement(sub, Math.floor(Date.now() / 1000), { indiceUser, prixConnus: prixConfigures() })
  if (!etat) return { ok: false, raison: 'forme' }
  if (!etat.userId) return { ok: false, raison: 'sans-utilisateur' }

  const service = clientService()
  if (!service) return { ok: false, raison: 'service-absent' }
  const { data, error } = await service.rpc('abonnement_appliquer', argumentsRpc({ ...etat, userId: etat.userId }))
  if (error) return { ok: false, raison: 'base', detail: error.message }
  return { ok: true, tier: String(data ?? etat.tier), userId: etat.userId }
}

/**
 * L'adresse publique du site : `SITE_URL` si elle est posée (production),
 * sinon l'hôte de la requête (local, aperçus Vercel).
 */
export async function adresseDuSite(): Promise<string | null> {
  const env = siteValide(process.env.SITE_URL)
  if (env) return env
  const h = await headers()
  const hote = h.get('x-forwarded-host') ?? h.get('host')
  if (!hote) return null
  const proto = h.get('x-forwarded-proto') ?? (hote.startsWith('localhost') || hote.startsWith('127.0.0.1') ? 'http' : 'https')
  return siteValide(`${proto}://${hote}`)
}
