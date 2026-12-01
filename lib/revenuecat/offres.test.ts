import { describe, expect, it } from 'vitest'
import {
  droitActif,
  dureeOffre,
  eligibiliteEssai,
  essaiAnnonce,
  issueErreurAchat,
  lireOffres,
  mentionsAbonnement,
  prixParPeriode,
} from './offres'
import { DROIT_REVENUECAT, PRODUITS_APPLE } from './catalogue'

// La forme de `getOfferings` telle que la coque iPhone la rend (RevenueCat 15).
function paquet(id: string, produit: string, prix: string, periode: string, intro: unknown = null) {
  return {
    identifier: id,
    packageType: periode === 'P1Y' ? 'ANNUAL' : 'MONTHLY',
    offeringIdentifier: 'default',
    presentedOfferingContext: { offeringIdentifier: 'default', placementIdentifier: null, targetingContext: null },
    product: { identifier: produit, priceString: prix, price: 9.99, currencyCode: 'EUR', subscriptionPeriod: periode, introPrice: intro },
  }
}

const essaiSemaine = { price: 0, priceString: '0,00 €', cycles: 1, period: 'P1W', periodUnit: 'WEEK', periodNumberOfUnits: 1 }

const offerings = {
  current: {
    identifier: 'default',
    availablePackages: [
      paquet('$rc_monthly', 'app.studuel.plus.mensuel', '9,99 €', 'P1M', essaiSemaine),
      paquet('$rc_annual', 'app.studuel.plus.annuel', '47,99 €', 'P1Y', essaiSemaine),
      paquet('$rc_weekly', 'app.inconnu.produit', '1,99 €', 'P1W'),
    ],
  },
  all: {},
}

describe('le catalogue Apple', () => {
  it('connaît les deux produits créés dans App Store Connect', () => {
    expect(PRODUITS_APPLE.map((p) => p.id).sort()).toEqual(['app.studuel.plus.annuel', 'app.studuel.plus.mensuel'])
    expect(PRODUITS_APPLE.every((p) => p.tier === 'tier1')).toBe(true)
  })
})

describe('lireOffres', () => {
  it('garde les produits Studuel+ connus, l’annuel d’abord, avec le prix de l’App Store', () => {
    const offres = lireOffres(offerings)
    expect(offres.map((o) => o.offre)).toEqual(['annuel', 'mensuel'])
    expect(offres[0]).toMatchObject({ produitId: 'app.studuel.plus.annuel', prix: '47,99 €', periode: 'an', essai: '1 semaine' })
    expect(offres[1]).toMatchObject({ prix: '9,99 €', periode: 'mois' })
  })

  it('rend le paquet tel quel, pour l’achat', () => {
    const [annuel] = lireOffres(offerings)
    expect(annuel.paquet.identifier).toBe('$rc_annual')
    expect(annuel.paquet.presentedOfferingContext).toBeTruthy()
  })

  it('ignore une offre de lancement payante et un paquet mal formé', () => {
    const payante = { ...essaiSemaine, price: 0.99 }
    const offres = lireOffres({
      current: {
        availablePackages: [
          paquet('$rc_monthly', 'app.studuel.plus.mensuel', '9,99 €', 'P1M', payante),
          { identifier: '$rc_annual', product: { identifier: 'app.studuel.plus.annuel', priceString: '47,99 €' } },
        ],
      },
    })
    expect(offres).toHaveLength(1)
    expect(offres[0].essai).toBeNull()
  })

  it('rend une liste vide sans offering courant', () => {
    expect(lireOffres({ current: null, all: {} })).toEqual([])
    expect(lireOffres(null)).toEqual([])
    expect(lireOffres('n’importe quoi')).toEqual([])
  })
})

describe('dureeOffre', () => {
  it('écrit la durée en français', () => {
    expect(dureeOffre('WEEK', 1)).toBe('1 semaine')
    expect(dureeOffre('DAY', 3)).toBe('3 jours')
    expect(dureeOffre('MONTH', 1, 2)).toBe('2 mois')
    expect(dureeOffre('YEAR', 1)).toBe('1 an')
    expect(dureeOffre('SIECLE', 1)).toBeNull()
    expect(dureeOffre('WEEK', 0)).toBeNull()
  })
})

describe('l’essai gratuit', () => {
  const [annuel] = lireOffres(offerings)

  it('lit l’éligibilité rendue par RevenueCat', () => {
    const retour = { 'app.studuel.plus.annuel': { status: 2 }, 'app.studuel.plus.mensuel': { status: 1 } }
    expect(eligibiliteEssai(retour, 'app.studuel.plus.annuel')).toBe('oui')
    expect(eligibiliteEssai(retour, 'app.studuel.plus.mensuel')).toBe('non')
    expect(eligibiliteEssai({ x: { status: 3 } }, 'x')).toBe('non')
    expect(eligibiliteEssai({}, 'app.studuel.plus.annuel')).toBe('inconnu')
  })

  it('ne promet pas l’essai à qui l’a déjà consommé', () => {
    expect(essaiAnnonce(annuel, 'oui')).toBe('1 semaine')
    expect(essaiAnnonce(annuel, 'inconnu')).toBe('1 semaine')
    expect(essaiAnnonce(annuel, 'non')).toBeNull()
  })
})

describe('les mentions d’Apple (règle 3.1.2)', () => {
  const [annuel, mensuel] = lireOffres(offerings)

  it('donne le montant facturé et sa période', () => {
    expect(prixParPeriode(annuel)).toBe('47,99 € par an')
    expect(prixParPeriode(mensuel)).toBe('9,99 € par mois')
  })

  it('dit l’essai, le renouvellement automatique, le délai de 24 h et où résilier', () => {
    const t = mentionsAbonnement(annuel, '1 semaine')
    expect(t).toContain('Essai gratuit de 1 semaine')
    expect(t).toContain('47,99 € par an')
    expect(t).toContain('renouvelle automatiquement chaque année')
    expect(t).toContain('24 heures')
    expect(t).toContain('Réglages')
  })

  it('sans essai, le débit part à la confirmation', () => {
    expect(mentionsAbonnement(mensuel, null)).toMatch(/^9,99 € par mois, débité sur ton compte Apple à la confirmation/)
    expect(mentionsAbonnement(mensuel, null)).toContain('chaque mois')
  })
})

describe('issueErreurAchat', () => {
  it('reconnaît la feuille refermée, la demande à un parent et le vrai échec', () => {
    expect(issueErreurAchat({ code: '1', message: 'Purchase was cancelled.' })).toBe('annule')
    expect(issueErreurAchat({ code: 'x', data: { userCancelled: true } })).toBe('annule')
    expect(issueErreurAchat({ code: '20' })).toBe('en-attente')
    expect(issueErreurAchat({ code: '2' })).toBe('erreur')
    expect(issueErreurAchat(new Error('réseau'))).toBe('erreur')
    expect(issueErreurAchat(undefined)).toBe('erreur')
  })
})

describe('droitActif', () => {
  it('lit le droit Studuel+ dans un customerInfo', () => {
    const info = { entitlements: { active: { [DROIT_REVENUECAT]: { isActive: true } }, all: {} } }
    expect(droitActif(info, DROIT_REVENUECAT)).toBe(true)
    expect(droitActif({ entitlements: { active: {} } }, DROIT_REVENUECAT)).toBe(false)
    expect(droitActif(null, DROIT_REVENUECAT)).toBe(false)
  })
})
