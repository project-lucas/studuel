// STUDUEL+ PAR L'APP STORE — ce que l'écran lit de RevenueCat, PUR et testé.
// Les objets viennent tels quels de la coque iPhone (`Purchases.getOfferings`,
// `purchasePackage`, `checkTrialOrIntroductoryPriceEligibility`) : on ne leur
// fait pas confiance sur la forme, chaque champ est relu.

import { produitApple, type OffreAppleId } from './catalogue'

type Objet = Record<string, unknown>

const objet = (v: unknown): Objet | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Objet) : null)
const texte = (v: unknown): string | null => (typeof v === 'string' && v.trim() !== '' ? v : null)
const nombre = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)

export type OffreApple = {
  /** Le paquet RevenueCat tel quel : `purchasePackage` le veut en retour. */
  paquet: Objet
  produitId: string
  offre: OffreAppleId
  /** Le prix écrit par l'App Store, dans la devise de l'acheteur (« 47,99 € »). */
  prix: string
  periode: 'mois' | 'an'
  /** La durée de l'essai gratuit (« 1 semaine »), ou null sans essai. */
  essai: string | null
}

const UNITES: Record<string, [string, string]> = {
  DAY: ['jour', 'jours'],
  WEEK: ['semaine', 'semaines'],
  MONTH: ['mois', 'mois'],
  YEAR: ['an', 'ans'],
}

/** « 1 semaine », « 3 jours » : la durée d'une offre de lancement. */
export function dureeOffre(unite: unknown, nombreUnites: unknown, cycles: unknown = 1): string | null {
  const noms = typeof unite === 'string' ? UNITES[unite.toUpperCase()] : undefined
  const n = (nombre(nombreUnites) ?? 0) * Math.max(1, nombre(cycles) ?? 1)
  if (!noms || !Number.isInteger(n) || n <= 0) return null
  return `${n} ${n > 1 ? noms[1] : noms[0]}`
}

function periodeDe(subscriptionPeriod: unknown, offre: OffreAppleId): 'mois' | 'an' {
  if (subscriptionPeriod === 'P1Y') return 'an'
  if (subscriptionPeriod === 'P1M') return 'mois'
  return offre === 'annuel' ? 'an' : 'mois'
}

/**
 * Les offres Studuel+ de l'« offering » courant : seulement les produits
 * connus (`PRODUITS_APPLE`), l'annuel d'abord. Liste vide si RevenueCat ne
 * sert rien (produits pas encore validés par Apple, réseau coupé…).
 */
export function lireOffres(offerings: unknown): OffreApple[] {
  const courant = objet(objet(offerings)?.current)
  const paquets = Array.isArray(courant?.availablePackages) ? courant.availablePackages : []
  const offres: OffreApple[] = []
  for (const brut of paquets) {
    const paquet = objet(brut)
    const produit = objet(paquet?.product)
    const connu = produitApple(produit?.identifier)
    const prix = texte(produit?.priceString)
    if (!paquet || !produit || !connu || !prix) continue
    if (!texte(paquet.identifier) || !objet(paquet.presentedOfferingContext)) continue
    if (offres.some((o) => o.produitId === connu.id)) continue
    const intro = objet(produit.introPrice)
    const essai =
      intro && nombre(intro.price) === 0 ? dureeOffre(intro.periodUnit, intro.periodNumberOfUnits, intro.cycles) : null
    offres.push({
      paquet,
      produitId: connu.id,
      offre: connu.offre,
      prix,
      periode: periodeDe(produit.subscriptionPeriod, connu.offre),
      essai,
    })
  }
  return offres.sort((a, b) => (a.offre === b.offre ? 0 : a.offre === 'annuel' ? -1 : 1))
}

export type EligibiliteEssai = 'oui' | 'non' | 'inconnu'

/**
 * Cet acheteur a-t-il droit à l'essai gratuit (un seul par groupe
 * d'abonnements chez Apple) ? Statuts RevenueCat : 2 = éligible, 1 = non,
 * 3 = pas d'offre de lancement, 0 = inconnu.
 */
export function eligibiliteEssai(retour: unknown, produitId: string): EligibiliteEssai {
  const statut = nombre(objet(objet(retour)?.[produitId])?.status)
  if (statut === 2) return 'oui'
  if (statut === 1 || statut === 3) return 'non'
  return 'inconnu'
}

/** L'essai gratuit à annoncer pour cette offre, ou null (pas d'essai, ou déjà consommé). */
export function essaiAnnonce(offre: OffreApple, eligibilite: EligibiliteEssai): string | null {
  return offre.essai && eligibilite !== 'non' ? offre.essai : null
}

/** « 47,99 € par an » : le montant facturé, toujours en premier (règle 3.1.2 d'Apple). */
export function prixParPeriode(offre: OffreApple): string {
  return `${offre.prix} par ${offre.periode}`
}

/**
 * Les mentions d'un abonnement à renouvellement automatique (règle 3.1.2(a)
 * d'Apple) : ce qui est facturé, quand, comment ça se renouvelle et où
 * l'arrêter.
 */
export function mentionsAbonnement(offre: OffreApple, essai: string | null): string {
  const debut = essai
    ? `Essai gratuit de ${essai} pour un premier abonnement, puis ${prixParPeriode(offre)}, débité sur ton compte Apple à la fin de l’essai.`
    : `${prixParPeriode(offre)}, débité sur ton compte Apple à la confirmation de l’achat.`
  return (
    `${debut} L’abonnement se renouvelle automatiquement chaque ${offre.periode === 'an' ? 'année' : 'mois'}, ` +
    'sauf si tu l’annules au moins 24 heures avant la fin de la période en cours, dans les Réglages de ton iPhone ' +
    '(ton nom, puis Abonnements). Si tu as moins de 18 ans, demande l’accord d’un parent.'
  )
}

export type IssueAchat = 'achete' | 'annule' | 'en-attente' | 'erreur'

/**
 * Ce que dit l'erreur d'un achat : refermé par l'élève (code 1), en attente
 * de l'accord d'un parent (« Demander l'achat », code 20), ou un vrai échec.
 */
export function issueErreurAchat(erreur: unknown): Exclude<IssueAchat, 'achete'> {
  const e = objet(erreur)
  const data = objet(e?.data)
  const code = String(e?.code ?? data?.code ?? '')
  if (code === '1' || e?.userCancelled === true || data?.userCancelled === true) return 'annule'
  if (code === '20') return 'en-attente'
  return 'erreur'
}

/** Le droit Studuel+ est-il actif dans ce `customerInfo` (retour d'achat ou de restauration) ? */
export function droitActif(customerInfo: unknown, droit: string): boolean {
  const actifs = objet(objet(objet(customerInfo)?.entitlements)?.active)
  return Boolean(actifs && objet(actifs[droit]))
}
