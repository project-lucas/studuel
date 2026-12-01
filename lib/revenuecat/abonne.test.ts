import { describe, expect, it } from 'vitest'
import {
  abonnementsAFermer,
  argumentsFermeture,
  argumentsRpcApple,
  autorisationValide,
  idAbonnementApple,
  lireAbonneRevenueCat,
  lireEvenementRevenueCat,
} from './abonne'

const USER = '0b6a8f4e-1c2d-4e5f-8a9b-0c1d2e3f4a5b'
const MAINTENANT = Date.parse('2026-11-27T12:00:00Z')
const JOUR = 86_400_000
const iso = (ms: number) => new Date(ms).toISOString()

// La forme de `GET /v1/subscribers/{id}` (API REST v1 de RevenueCat).
function reponse(subscriptions: Record<string, unknown>) {
  return { request_date: iso(MAINTENANT), subscriber: { original_app_user_id: USER, entitlements: {}, subscriptions } }
}

function abonnement(surcharge: Record<string, unknown> = {}) {
  return {
    expires_date: iso(MAINTENANT + 20 * JOUR),
    purchase_date: iso(MAINTENANT - 10 * JOUR),
    original_purchase_date: iso(MAINTENANT - 10 * JOUR),
    period_type: 'normal',
    store: 'app_store',
    is_sandbox: false,
    unsubscribe_detected_at: null,
    billing_issues_detected_at: null,
    grace_period_expires_date: null,
    refunded_at: null,
    ...surcharge,
  }
}

describe('lireAbonneRevenueCat', () => {
  it('ouvre Studuel+ pendant la période payée', () => {
    const [e] = lireAbonneRevenueCat(reponse({ 'app.studuel.plus.mensuel': abonnement() }), USER, MAINTENANT)
    expect(e).toMatchObject({
      abonnementId: `rc:app.studuel.plus.mensuel:${USER}`,
      offre: 'mensuel',
      tier: 'tier1',
      statut: 'actif',
      acces: true,
      resiliationFinPeriode: false,
      sandbox: false,
    })
    expect(e.finPeriode).toBe(iso(MAINTENANT + 20 * JOUR))
  })

  it('reconnaît l’essai, la résiliation annoncée et le bac à sable d’Apple', () => {
    const [e] = lireAbonneRevenueCat(
      reponse({
        'app.studuel.plus.annuel': abonnement({
          period_type: 'trial',
          unsubscribe_detected_at: iso(MAINTENANT - JOUR),
          is_sandbox: true,
        }),
      }),
      USER,
      MAINTENANT,
    )
    expect(e).toMatchObject({ offre: 'annuel', statut: 'essai', acces: true, resiliationFinPeriode: true, sandbox: true })
  })

  it('garde l’accès pendant le délai de grâce d’un paiement refusé, puis le ferme', () => {
    const enGrace = abonnement({
      expires_date: iso(MAINTENANT - JOUR),
      billing_issues_detected_at: iso(MAINTENANT - JOUR),
      grace_period_expires_date: iso(MAINTENANT + 5 * JOUR),
    })
    const [e] = lireAbonneRevenueCat(reponse({ 'app.studuel.plus.mensuel': enGrace }), USER, MAINTENANT)
    expect(e).toMatchObject({ statut: 'impaye', acces: true, tier: 'tier1', finPeriode: iso(MAINTENANT + 5 * JOUR) })

    const [apres] = lireAbonneRevenueCat(reponse({ 'app.studuel.plus.mensuel': enGrace }), USER, MAINTENANT + 6 * JOUR)
    expect(apres).toMatchObject({ statut: 'expire', acces: false, tier: 'free' })
  })

  it('ferme un abonnement expiré ou remboursé', () => {
    const etats = lireAbonneRevenueCat(
      reponse({
        'app.studuel.plus.mensuel': abonnement({ expires_date: iso(MAINTENANT - JOUR) }),
        'app.studuel.plus.annuel': abonnement({ refunded_at: iso(MAINTENANT - JOUR) }),
      }),
      USER,
      MAINTENANT,
    )
    expect(etats.map((e) => [e.offre, e.statut, e.acces])).toEqual([
      ['mensuel', 'expire', false],
      ['annuel', 'rembourse', false],
    ])
  })

  it('ignore les produits inconnus et les autres magasins', () => {
    const etats = lireAbonneRevenueCat(
      reponse({
        rc_promo_studuel_plus_lifetime: abonnement({ store: 'promotional' }),
        'app.studuel.plus.annuel': abonnement({ store: 'play_store' }),
      }),
      USER,
      MAINTENANT,
    )
    expect(etats).toEqual([])
  })

  it('rend une liste vide pour une réponse illisible', () => {
    expect(lireAbonneRevenueCat(null, USER, MAINTENANT)).toEqual([])
    expect(lireAbonneRevenueCat({ subscriber: {} }, USER, MAINTENANT)).toEqual([])
  })
})

describe('les arguments de abonnement_appliquer (651)', () => {
  it('écrit une ligne « revenuecat » complète', () => {
    const [e] = lireAbonneRevenueCat(reponse({ 'app.studuel.plus.annuel': abonnement({ is_sandbox: true }) }), USER, MAINTENANT)
    expect(argumentsRpcApple(e)).toEqual({
      p_fournisseur: 'revenuecat',
      p_abonnement_id: idAbonnementApple('app.studuel.plus.annuel', USER),
      p_user_id: USER,
      p_client_id: 'app_store:sandbox',
      p_offre: 'annuel',
      p_tier: 'tier1',
      p_statut: 'actif',
      p_acces: true,
      p_fin_periode: iso(MAINTENANT + 20 * JOUR),
      p_resiliation: false,
    })
  })

  it('l’id tient dans la colonne (4 à 120 caractères)', () => {
    const id = idAbonnementApple('app.studuel.plus.mensuel', USER)
    expect(id.length).toBeGreaterThanOrEqual(4)
    expect(id.length).toBeLessThanOrEqual(120)
  })

  it('ferme une ligne que RevenueCat ne porte plus (achats transférés)', () => {
    const id = idAbonnementApple('app.studuel.plus.mensuel', USER)
    expect(abonnementsAFermer([{ id, acces: true }], [])).toEqual([id])
    expect(abonnementsAFermer([{ id, acces: false }], [])).toEqual([])
    const etats = lireAbonneRevenueCat(reponse({ 'app.studuel.plus.mensuel': abonnement() }), USER, MAINTENANT)
    expect(abonnementsAFermer([{ id, acces: true }], etats)).toEqual([])
    expect(argumentsFermeture(id, USER)).toMatchObject({ p_tier: 'free', p_acces: false, p_offre: null, p_statut: 'transfere' })
  })
})

describe('le webhook', () => {
  const SECRET = 'un-secret-de-webhook-assez-long'

  it('accepte le secret seul ou précédé de « Bearer », rien d’autre', () => {
    expect(autorisationValide(`Bearer ${SECRET}`, SECRET)).toBe(true)
    expect(autorisationValide(SECRET, SECRET)).toBe(true)
    expect(autorisationValide('Bearer autre-chose-de-long-aussi', SECRET)).toBe(false)
    expect(autorisationValide(null, SECRET)).toBe(false)
    expect(autorisationValide('', SECRET)).toBe(false)
  })

  it('refuse un secret trop court côté serveur', () => {
    expect(autorisationValide('court', 'court')).toBe(false)
  })

  it('relève tous les comptes touchés, sans les ids anonymes', () => {
    const AUTRE = '9f8e7d6c-5b4a-4321-9876-543210fedcba'
    const corps = JSON.stringify({
      api_version: '1.0',
      event: {
        id: 'evt-1',
        type: 'TRANSFER',
        app_user_id: USER,
        original_app_user_id: USER.toUpperCase(),
        aliases: [USER, '$RCAnonymousID:abc'],
        transferred_from: [AUTRE],
        transferred_to: [USER],
      },
    })
    expect(lireEvenementRevenueCat(corps)).toEqual({ id: 'evt-1', type: 'TRANSFER', userIds: [USER, AUTRE] })
  })

  it('lit l’événement de test et refuse un corps illisible', () => {
    expect(lireEvenementRevenueCat(JSON.stringify({ event: { type: 'TEST', app_user_id: '$RCAnonymousID:x' } }))).toEqual({
      id: null,
      type: 'TEST',
      userIds: [],
    })
    expect(lireEvenementRevenueCat('pas du json')).toBeNull()
    expect(lireEvenementRevenueCat(JSON.stringify({ event: {} }))).toBeNull()
  })
})
