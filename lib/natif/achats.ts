// STUDUEL+ PAR L'APP STORE, VU DU SITE (27/11/2026) — l'achat intégré d'Apple
// par l'extension RevenueCat de la coque iPhone (`@revenuecat/purchases-
// capacitor`, nom JS « Purchases », natif/ios/package.json).
//
// Même règle que `coque.ts` : rien ne lève, rien ne casse. Sur le web, dans
// l'app Android, ou dans une coque iPhone sans l'extension (build 2 et
// avant), `achatsAppleDisponibles()` dit non et l'écran reste la version
// neutre, sans offre. Les arguments sont ceux du NATIF (PurchasesPlugin.swift) :
// le site appelle l'extension directement, sans le paquet JS de RevenueCat.
//
// L'acheteur RevenueCat EST le compte Studuel (id Supabase) : l'achat suit le
// compte, pas le téléphone. Le serveur relit ensuite chez RevenueCat avant
// d'ouvrir quoi que ce soit (`app/plus/apple-actions.ts`).

import { extensionNative } from './coque'
import { DROIT_REVENUECAT } from '@/lib/revenuecat/catalogue'
import {
  droitActif,
  eligibiliteEssai,
  issueErreurAchat,
  lireOffres,
  type EligibiliteEssai,
  type IssueAchat,
  type OffreApple,
} from '@/lib/revenuecat/offres'

type Methode = (options?: Record<string, unknown>) => Promise<unknown>

function purchases(): Record<string, Methode | undefined> | null {
  return extensionNative('Purchases')
}

/** La coque iPhone sait-elle vendre Studuel+ par l'App Store ? */
export function achatsAppleDisponibles(): boolean {
  const p = purchases()
  return typeof p?.configure === 'function' && typeof p?.purchasePackage === 'function'
}

const objet = (v: unknown): Record<string, unknown> | null =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null

// Une préparation à la fois, par compte : deux écrans qui la demandent en même
// temps attendent la même.
let preparation: { userId: string; promesse: Promise<boolean> } | null = null

async function preparer(cle: string, userId: string): Promise<boolean> {
  const p = purchases()
  if (!p?.configure) return false
  try {
    const etat = typeof p.isConfigured === 'function' ? objet(await p.isConfigured()) : null
    if (etat?.isConfigured !== true) {
      await p.configure({ apiKey: cle, appUserID: userId })
      return true
    }
    // Déjà configurée (navigation, autre compte sur le même iPhone) : on
    // s'assure que l'acheteur est bien le compte connecté.
    const actuel = typeof p.getAppUserID === 'function' ? objet(await p.getAppUserID()) : null
    if (actuel?.appUserID !== userId) {
      if (typeof p.logIn !== 'function') return false
      await p.logIn({ appUserID: userId })
    }
    return true
  } catch {
    return false
  }
}

/**
 * Configure RevenueCat pour le compte connecté (`cle` : la clé PUBLIQUE iOS
 * du projet, « appl_… »). `false` : pas d'extension, pas de clé, ou refus.
 */
export function preparerAchatsApple(cle: string | null, userId: string): Promise<boolean> {
  if (!cle || !userId || !achatsAppleDisponibles()) return Promise.resolve(false)
  if (preparation?.userId === userId) return preparation.promesse
  const promesse = preparer(cle, userId).then((ok) => {
    if (!ok) preparation = null
    return ok
  })
  preparation = { userId, promesse }
  return promesse
}

export type CatalogueApple = { offres: OffreApple[]; eligibilite: Record<string, EligibiliteEssai> }

/** Les offres Studuel+ que l'App Store sert à cet acheteur, prix compris. `null` : échec. */
export async function chargerOffresApple(): Promise<CatalogueApple | null> {
  const p = purchases()
  if (!p?.getOfferings) return null
  let offres: OffreApple[]
  try {
    offres = lireOffres(await p.getOfferings())
  } catch {
    return null
  }
  const eligibilite: Record<string, EligibiliteEssai> = {}
  if (offres.length > 0 && typeof p.checkTrialOrIntroductoryPriceEligibility === 'function') {
    try {
      const retour = await p.checkTrialOrIntroductoryPriceEligibility({
        productIdentifiers: offres.map((o) => o.produitId),
      })
      for (const o of offres) eligibilite[o.produitId] = eligibiliteEssai(retour, o.produitId)
    } catch {
      // Inconnu : l'écran annonce l'essai « pour un premier abonnement ».
    }
  }
  return { offres, eligibilite }
}

/** Ouvre la feuille d'achat d'Apple pour cette offre. */
export async function acheterApple(offre: OffreApple): Promise<IssueAchat> {
  const p = purchases()
  if (!p?.purchasePackage) return 'erreur'
  try {
    await p.purchasePackage({ aPackage: offre.paquet })
    return 'achete'
  } catch (e) {
    return issueErreurAchat(e)
  }
}

export type IssueRestauration = 'actif' | 'aucun' | 'erreur'

/** « Restaurer mes achats » : retrouve un abonnement pris avec cet identifiant Apple. */
export async function restaurerAchatsApple(): Promise<IssueRestauration> {
  const p = purchases()
  if (!p?.restorePurchases) return 'erreur'
  try {
    const retour = objet(await p.restorePurchases())
    return droitActif(retour?.customerInfo, DROIT_REVENUECAT) ? 'actif' : 'aucun'
  } catch {
    return 'erreur'
  }
}
