'use server'

import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { estAppPlay } from '@/lib/canal-server'
import { estOffreWeb, offreWeb } from '@/lib/stripe/catalogue'
import { parametresCheckout } from '@/lib/stripe/abonnement'
import { appelStripe, prixConfigures, stripeConfigure } from '@/lib/stripe/stripe-server'
import { adresseDuSite } from '@/lib/stripe/paiement-server'

// LE PAIEMENT WEB DE STUDUEL+ (27/11/2026) — deux gestes : ouvrir la page de
// paiement Stripe, ouvrir le portail client (gérer, changer de carte,
// résilier). JAMAIS dans la version d'un store (règles 3.1.1 d'Apple et Play
// Billing) : le serveur refuse, l'écran ne les montre pas.

export type OuverturePaiement =
  | { statut: 'ok'; url: string }
  | { statut: 'connexion' }
  | { statut: 'renonciation' }
  | { statut: 'deja-abonne' }
  | { statut: 'indisponible' }
  | { statut: 'erreur' }

type LigneAbonnement = { client_id: string | null; acces: boolean; fournisseur: string }

async function abonnementsDe(userId: string): Promise<LigneAbonnement[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('abonnements')
    .select('client_id, acces, fournisseur')
    .eq('user_id', userId)
    .order('maj_at', { ascending: false })
    .limit(20)
  if (error) return []
  return (data ?? []) as LigneAbonnement[]
}

export async function ouvrirPaiement(offreBrute: string, renonciation: boolean): Promise<OuverturePaiement> {
  if (await estAppPlay()) return { statut: 'indisponible' }
  if (!estOffreWeb(offreBrute)) return { statut: 'erreur' }
  // La case est exigée ICI aussi : un appel direct de l'action sans elle ne passe pas.
  if (renonciation !== true) return { statut: 'renonciation' }

  const user = await getCurrentUser()
  if (!user) return { statut: 'connexion' }

  const offre = offreWeb(offreBrute)
  const prixId = prixConfigures()[offre.id]
  const site = await adresseDuSite()
  if (!stripeConfigure() || !prixId || !site) return { statut: 'indisponible' }

  const lignes = await abonnementsDe(user.id)
  if (lignes.some((l) => l.acces)) return { statut: 'deja-abonne' }
  const stripe = lignes.filter((l) => l.fournisseur === 'stripe')

  try {
    const session = await appelStripe<{ url?: string }>(
      'POST',
      '/checkout/sessions',
      parametresCheckout({
        offre,
        prixId,
        userId: user.id,
        email: user.email ?? null,
        clientId: stripe.find((l) => l.client_id)?.client_id ?? null,
        dejaAbonne: stripe.length > 0,
        site,
        renonciationLe: new Date().toISOString(),
      }),
    )
    if (!session.url) return { statut: 'erreur' }
    return { statut: 'ok', url: session.url }
  } catch (e) {
    console.error('[stripe] session de paiement impossible :', e instanceof Error ? e.message : String(e))
    return { statut: 'erreur' }
  }
}

export type OuverturePortail = { statut: 'ok'; url: string } | { statut: 'aucun' } | { statut: 'indisponible' } | { statut: 'erreur' }

export async function ouvrirPortail(): Promise<OuverturePortail> {
  if (await estAppPlay()) return { statut: 'indisponible' }
  const user = await getCurrentUser()
  if (!user) return { statut: 'aucun' }
  const site = await adresseDuSite()
  if (!stripeConfigure() || !site) return { statut: 'indisponible' }

  const client = (await abonnementsDe(user.id)).find((l) => l.fournisseur === 'stripe' && l.client_id)?.client_id
  if (!client) return { statut: 'aucun' }
  try {
    const conf = process.env.STRIPE_PORTAL_CONFIGURATION?.trim()
    const portail = await appelStripe<{ url?: string }>('POST', '/billing_portal/sessions', {
      customer: client,
      return_url: `${site}/compte`,
      locale: 'fr',
      ...(conf ? { configuration: conf } : {}),
    })
    return portail.url ? { statut: 'ok', url: portail.url } : { statut: 'erreur' }
  } catch (e) {
    console.error('[stripe] portail impossible :', e instanceof Error ? e.message : String(e))
    return { statut: 'erreur' }
  }
}
