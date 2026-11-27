import { describe, it, expect } from 'vitest'
import {
  accesOuvert,
  aRelire,
  argumentsRpc,
  lireAbonnement,
  lireEvenement,
  parametresCheckout,
  signer,
  siteValide,
  userIdValide,
  verifierSignature,
  GRACE_IMPAYE_JOURS,
} from './abonnement'
import { OFFRES_WEB, offreDuPaywall, offreWeb, eurosDe, estOffreWeb, EVENEMENTS_WEBHOOK } from './catalogue'
import { OFFRES_PAYWALL, OFFRE_UNIQUE_EXIT } from '@/lib/paywall/conversion'

const MAINTENANT = 1_800_000_000
const USER = '11111111-2222-4333-8444-555555555555'

function abonnement(extra: Record<string, unknown> = {}) {
  return {
    id: 'sub_123',
    customer: 'cus_abc',
    status: 'active',
    current_period_end: MAINTENANT + 30 * 86_400,
    cancel_at_period_end: false,
    metadata: { studuel_user: USER },
    items: { data: [{ price: { id: 'price_x', lookup_key: 'studuel_plus_annuel' } }] },
    ...extra,
  }
}

describe('catalogue web', () => {
  it("reprend les prix affichés par l'écran de conversion", () => {
    const libelle = (id: string) =>
      [...OFFRES_PAYWALL, OFFRE_UNIQUE_EXIT].find((o) => o.id === id)?.prixTotalLabel ?? ''
    expect(libelle('mensuel')).toContain(eurosDe(offreWeb('mensuel').montantCentimes))
    expect(libelle('annuel')).toContain(eurosDe(offreWeb('annuel').montantCentimes))
    expect(libelle('exit_42')).toContain(eurosDe(offreWeb('bourse').montantCentimes))
  })

  it("garde l'essai de 7 jours annoncé à l'écran", () => {
    for (const o of OFFRES_WEB) expect(o.essaiJours).toBe(7)
  })

  it('traduit les choix du paywall, la Famille ne se paie pas par carte', () => {
    expect(offreDuPaywall('mensuel')).toBe('mensuel')
    expect(offreDuPaywall('annuel')).toBe('annuel')
    expect(offreDuPaywall('exit_42')).toBe('bourse')
    expect(offreDuPaywall('famille')).toBeNull()
    expect(estOffreWeb('bourse')).toBe(true)
    expect(estOffreWeb('famille')).toBe(false)
  })

  it('écoute les quatre familles d’événements demandées', () => {
    for (const e of [
      'checkout.session.completed',
      'customer.subscription.updated',
      'customer.subscription.deleted',
      'invoice.payment_failed',
    ]) {
      expect(EVENEMENTS_WEBHOOK).toContain(e)
    }
  })
})

describe('accesOuvert', () => {
  const fin = MAINTENANT + 86_400
  it('essai et actif ouvrent', () => {
    expect(accesOuvert('trialing', fin, MAINTENANT)).toBe(true)
    expect(accesOuvert('active', fin, MAINTENANT)).toBe(true)
  })
  it('un impayé garde l’accès le temps des relances, pas au-delà', () => {
    const finPassee = MAINTENANT - 86_400
    expect(accesOuvert('past_due', finPassee, MAINTENANT)).toBe(true)
    expect(accesOuvert('past_due', MAINTENANT - (GRACE_IMPAYE_JOURS + 1) * 86_400, MAINTENANT)).toBe(false)
    expect(accesOuvert('past_due', null, MAINTENANT)).toBe(false)
  })
  it('résilié, impayé définitif, incomplet ferment', () => {
    for (const s of ['canceled', 'unpaid', 'incomplete', 'incomplete_expired', 'paused']) {
      expect(accesOuvert(s, fin, MAINTENANT)).toBe(false)
    }
  })
})

describe('lireAbonnement', () => {
  it('lit un abonnement actif', () => {
    const e = lireAbonnement(abonnement(), MAINTENANT)
    expect(e).toMatchObject({
      abonnementId: 'sub_123',
      clientId: 'cus_abc',
      userId: USER,
      offre: 'annuel',
      tier: 'tier1',
      acces: true,
      resiliationFinPeriode: false,
    })
    expect(e?.finPeriode).toBe(new Date((MAINTENANT + 30 * 86_400) * 1000).toISOString())
  })

  it('une résiliation programmée garde l’accès jusqu’au bout', () => {
    const e = lireAbonnement(abonnement({ cancel_at_period_end: true }), MAINTENANT)
    expect(e?.acces).toBe(true)
    expect(e?.resiliationFinPeriode).toBe(true)
  })

  it('un abonnement résilié retombe au gratuit', () => {
    const e = lireAbonnement(abonnement({ status: 'canceled' }), MAINTENANT)
    expect(e?.tier).toBe('free')
    expect(e?.acces).toBe(false)
  })

  it("un prix inconnu n'ouvre rien", () => {
    const e = lireAbonnement(
      abonnement({ items: { data: [{ price: { id: 'price_autre', lookup_key: null } }] } }),
      MAINTENANT,
    )
    expect(e?.offre).toBeNull()
    expect(e?.acces).toBe(false)
  })

  it('reconnaît un prix par son id déclaré', () => {
    const e = lireAbonnement(
      abonnement({ items: { data: [{ price: { id: 'price_m', lookup_key: null } }] } }),
      MAINTENANT,
      { prixConnus: { mensuel: 'price_m' } },
    )
    expect(e?.offre).toBe('mensuel')
  })

  it("prend l'utilisateur de la session quand les métadonnées manquent, jamais un id mal formé", () => {
    expect(lireAbonnement(abonnement({ metadata: {} }), MAINTENANT, { indiceUser: USER })?.userId).toBe(USER)
    expect(lireAbonnement(abonnement({ metadata: { studuel_user: "x' or 1=1" } }), MAINTENANT)?.userId).toBeNull()
  })

  it('lit la fin de période sur la ligne (API récente)', () => {
    const e = lireAbonnement(
      abonnement({
        current_period_end: undefined,
        items: { data: [{ current_period_end: MAINTENANT + 10, price: { lookup_key: 'studuel_plus_mensuel' } }] },
      }),
      MAINTENANT,
    )
    expect(e?.finPeriode).toBe(new Date((MAINTENANT + 10) * 1000).toISOString())
  })

  it('refuse ce qui n’est pas un abonnement', () => {
    expect(lireAbonnement({ id: 'cs_1', customer: 'cus', status: 'active' }, MAINTENANT)).toBeNull()
    expect(lireAbonnement({}, MAINTENANT)).toBeNull()
  })

  it('donne les arguments de la RPC', () => {
    const e = lireAbonnement(abonnement(), MAINTENANT)!
    expect(argumentsRpc({ ...e, userId: USER })).toMatchObject({
      p_fournisseur: 'stripe',
      p_abonnement_id: 'sub_123',
      p_user_id: USER,
      p_tier: 'tier1',
      p_acces: true,
    })
  })
})

describe('parametresCheckout', () => {
  const base = {
    offre: offreWeb('annuel'),
    prixId: 'price_a',
    userId: USER,
    email: 'parent@example.com',
    clientId: null,
    dejaAbonne: false,
    site: 'https://studuel.app',
    renonciationLe: '2026-11-27T10:00:00.000Z',
  }

  it('abonnement, essai de 7 jours, utilisateur tracé, renonciation gardée', () => {
    const p = parametresCheckout(base)
    expect(p.mode).toBe('subscription')
    expect(p.client_reference_id).toBe(USER)
    expect(p.customer_email).toBe('parent@example.com')
    expect(p.subscription_data).toMatchObject({
      trial_period_days: 7,
      metadata: { studuel_user: USER, renonciation_retractation: 'oui' },
    })
    expect(p.success_url).toBe('https://studuel.app/abonnement/retour?session_id={CHECKOUT_SESSION_ID}')
  })

  it('pas de second essai, et le client déjà connu est repris', () => {
    const p = parametresCheckout({ ...base, clientId: 'cus_1', dejaAbonne: true })
    expect(p.customer).toBe('cus_1')
    expect('customer_email' in p).toBe(false)
    expect('trial_period_days' in p.subscription_data).toBe(false)
  })
})

describe('siteValide', () => {
  it('https partout, http seulement en local', () => {
    expect(siteValide('https://studuel.app/')).toBe('https://studuel.app')
    expect(siteValide('http://localhost:3000')).toBe('http://localhost:3000')
    expect(siteValide('http://studuel.app')).toBeNull()
    expect(siteValide('n’importe quoi')).toBeNull()
    expect(siteValide('')).toBeNull()
  })
})

describe('signature du webhook', () => {
  const secret = 'whsec_test'
  const corps = '{"id":"evt_1"}'

  it('accepte la signature de Stripe', () => {
    expect(verifierSignature(corps, signer(corps, secret, MAINTENANT), secret, MAINTENANT)).toBe(true)
  })
  it('refuse un corps modifié, un autre secret, un horodatage trop vieux', () => {
    const entete = signer(corps, secret, MAINTENANT)
    expect(verifierSignature(corps + ' ', entete, secret, MAINTENANT)).toBe(false)
    expect(verifierSignature(corps, entete, 'whsec_autre', MAINTENANT)).toBe(false)
    expect(verifierSignature(corps, entete, secret, MAINTENANT + 301)).toBe(false)
    expect(verifierSignature(corps, null, secret, MAINTENANT)).toBe(false)
    expect(verifierSignature(corps, 't=1,v1=zz', secret, MAINTENANT)).toBe(false)
  })
  it('accepte une des signatures pendant un renouvellement de secret', () => {
    const bonne = signer(corps, secret, MAINTENANT)
    const entete = `t=${MAINTENANT},v1=${'0'.repeat(64)},${bonne.split(',')[1]}`
    expect(verifierSignature(corps, entete, secret, MAINTENANT)).toBe(true)
  })
})

describe('aRelire', () => {
  const evt = (type: string, objet: Record<string, unknown>) =>
    lireEvenement(JSON.stringify({ id: 'evt_1', type, data: { object: objet } }))!

  it('session de paiement : l’abonnement et l’indice d’utilisateur', () => {
    expect(
      aRelire(evt('checkout.session.completed', { mode: 'subscription', subscription: 'sub_9', client_reference_id: USER })),
    ).toEqual({ abonnementId: 'sub_9', indiceUser: USER })
    expect(aRelire(evt('checkout.session.completed', { mode: 'payment' }))).toBeNull()
  })
  it('abonnement modifié ou supprimé', () => {
    expect(aRelire(evt('customer.subscription.deleted', { id: 'sub_2' }))?.abonnementId).toBe('sub_2')
    expect(aRelire(evt('customer.subscription.updated', { id: 'sub_3' }))?.abonnementId).toBe('sub_3')
  })
  it('facture en échec, ancienne et nouvelle forme', () => {
    expect(aRelire(evt('invoice.payment_failed', { subscription: 'sub_4' }))?.abonnementId).toBe('sub_4')
    expect(
      aRelire(evt('invoice.payment_failed', { parent: { subscription_details: { subscription: 'sub_5' } } }))
        ?.abonnementId,
    ).toBe('sub_5')
  })
  it('ignore le reste et les corps mal formés', () => {
    expect(aRelire(evt('customer.created', { id: 'cus_1' }))).toBeNull()
    expect(lireEvenement('pas du json')).toBeNull()
  })
  it('userIdValide', () => {
    expect(userIdValide(USER.toUpperCase())).toBe(USER)
    expect(userIdValide(42)).toBeNull()
  })
})
