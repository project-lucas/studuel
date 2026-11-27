// LE PAIEMENT WEB DE STUDUEL+ (27/11/2026) — le catalogue Stripe, PUR et sans
// import : le script `npm run stripe:setup` (scripts/stripe-setup.mts, lancé
// par Node sans bundler) le lit tel quel.
//
// Les prix sont CEUX DE L'ÉCRAN : la grille de `lib/paywall/conversion.ts`
// (9,99 €/mois, 47,99 €/an, Bourse élève 27,99 €/an, 7 jours d'essai), décidée
// le 20/11 (docs/CADRAGE-TUTO-DEGUSTATION.md). Le test relit les libellés de
// l'écran : un prix changé d'un côté seulement fait rougir la suite.
//
// L'offre « Famille » n'est PAS vendue par carte : rattacher trois comptes à un
// seul abonnement n'existe pas encore dans le code. Elle garde la demande que
// l'admin confirme (`declarerInteret`), décision à reprendre avec Lucas.

export type OffreWebId = 'mensuel' | 'annuel' | 'bourse'

export type OffreWeb = {
  id: OffreWebId
  /** Le nom vu sur Stripe (page de paiement, facture, portail). */
  nom: string
  /** Prix TTC en centimes. */
  montantCentimes: number
  intervalle: 'month' | 'year'
  /** Jours d'essai gratuit à la première souscription (jamais deux fois). */
  essaiJours: number
  /** La clé stable du prix chez Stripe (retrouvé par le script d'installation). */
  lookupKey: string
  /** La variable d'environnement qui porte l'id du prix (price_…). */
  variablePrix: string
  /** Le palier ouvert dans `profiles.subscription_tier`. */
  tier: 'tier1'
}

export const PRODUIT_STRIPE = 'studuel_plus'

export const OFFRES_WEB: readonly OffreWeb[] = [
  {
    id: 'mensuel',
    nom: 'Studuel+ mensuel',
    montantCentimes: 999,
    intervalle: 'month',
    essaiJours: 7,
    lookupKey: 'studuel_plus_mensuel',
    variablePrix: 'STRIPE_PRICE_MENSUEL',
    tier: 'tier1',
  },
  {
    id: 'annuel',
    nom: 'Studuel+ annuel',
    montantCentimes: 4799,
    intervalle: 'year',
    essaiJours: 7,
    lookupKey: 'studuel_plus_annuel',
    variablePrix: 'STRIPE_PRICE_ANNUEL',
    tier: 'tier1',
  },
  {
    id: 'bourse',
    nom: 'Studuel+ annuel · Bourse élève',
    montantCentimes: 2799,
    intervalle: 'year',
    essaiJours: 7,
    lookupKey: 'studuel_plus_bourse',
    variablePrix: 'STRIPE_PRICE_BOURSE',
    tier: 'tier1',
  },
]

export function estOffreWeb(valeur: unknown): valeur is OffreWebId {
  return typeof valeur === 'string' && OFFRES_WEB.some((o) => o.id === valeur)
}

export function offreWeb(id: OffreWebId): OffreWeb {
  const o = OFFRES_WEB.find((x) => x.id === id)
  if (!o) throw new Error(`offre inconnue : ${id}`)
  return o
}

/**
 * L'offre web d'un choix de l'écran de conversion (`OffrePaywallId`), ou null
 * quand ce choix ne se paie pas par carte (la Famille).
 */
export function offreDuPaywall(id: string): OffreWebId | null {
  switch (id) {
    case 'mensuel':
      return 'mensuel'
    case 'annuel':
      return 'annuel'
    case 'exit_42':
      return 'bourse'
    default:
      return null
  }
}

/** « 47,99 € » — même écriture que l'écran. */
export function eurosDe(centimes: number): string {
  return `${(centimes / 100).toFixed(2).replace('.', ',')} €`
}

/** Les événements que le webhook écoute (repris par le script d'installation). */
export const EVENEMENTS_WEBHOOK = [
  'checkout.session.completed',
  'customer.subscription.created',
  'customer.subscription.updated',
  'customer.subscription.deleted',
  'invoice.payment_failed',
  'invoice.paid',
] as const

/** L'adresse du webhook, relative au site. */
export const CHEMIN_WEBHOOK = '/api/stripe/webhook'

/** Le texte de la case à cocher, gardé tel quel dans les métadonnées Stripe. */
export const TEXTE_RENONCIATION =
  'Je demande que Studuel+ démarre tout de suite et je renonce à mon droit de rétractation de 14 jours, le contenu numérique étant fourni immédiatement.'
