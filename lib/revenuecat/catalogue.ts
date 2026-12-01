// STUDUEL+ PAR L'APP STORE (27/11/2026) — le catalogue, PUR et sans import.
//
// Les produits existent dans App Store Connect (app 6830370384, groupe
// d'abonnements « Studuel+ », id 22632172) ; RevenueCat les sert à l'app par
// son « offering » courant, et rattache chaque achat au compte Studuel (son
// identifiant d'utilisateur = l'id Supabase du profil).
//
// LES PRIX NE VIVENT PAS ICI : l'écran affiche ceux que l'App Store donne
// (`priceString`, dans la devise du pays de l'acheteur). Fixés le 27/11 à
// 9,99 € par mois et 47,99 € par an pour la France, comme sur le site, une
// semaine d'essai gratuit pour un premier abonnement.

export type OffreAppleId = 'mensuel' | 'annuel'

export type ProduitApple = {
  /** L'identifiant du produit dans App Store Connect. */
  id: string
  offre: OffreAppleId
  /** Le palier ouvert dans `profiles.subscription_tier`. */
  tier: 'tier1'
}

export const PRODUITS_APPLE: readonly ProduitApple[] = [
  { id: 'app.studuel.plus.annuel', offre: 'annuel', tier: 'tier1' },
  { id: 'app.studuel.plus.mensuel', offre: 'mensuel', tier: 'tier1' },
]

/** Le droit (« entitlement ») que RevenueCat ouvre avec l'un ou l'autre produit. */
export const DROIT_REVENUECAT = 'studuel_plus'

/** L'adresse du webhook de RevenueCat, relative au site. */
export const CHEMIN_WEBHOOK_REVENUECAT = '/api/revenuecat/webhook'

/** La page Apple où l'on gère et résilie ses abonnements (ouvre l'App Store sur l'iPhone). */
export const URL_ABONNEMENTS_APPLE = 'https://apps.apple.com/account/subscriptions'

export function produitApple(id: unknown): ProduitApple | null {
  return typeof id === 'string' ? (PRODUITS_APPLE.find((p) => p.id === id) ?? null) : null
}
