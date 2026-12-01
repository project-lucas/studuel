import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Le module garde en mémoire la préparation en cours : un module neuf par test.
async function charger() {
  vi.resetModules()
  return import('./achats')
}

type Fn = ReturnType<typeof vi.fn>

function poserPont(purchases: Record<string, Fn> | null, plateforme = 'ios') {
  vi.stubGlobal('window', {
    Capacitor: {
      isNativePlatform: () => true,
      getPlatform: () => plateforme,
      Plugins: purchases ? { Purchases: purchases } : {},
    },
  })
}

const paquet = {
  identifier: '$rc_annual',
  presentedOfferingContext: { offeringIdentifier: 'default' },
  product: { identifier: 'app.studuel.plus.annuel', priceString: '47,99 €', subscriptionPeriod: 'P1Y', introPrice: null },
}

function extension(surcharge: Record<string, Fn> = {}) {
  return {
    isConfigured: vi.fn().mockResolvedValue({ isConfigured: false }),
    configure: vi.fn().mockResolvedValue(undefined),
    getAppUserID: vi.fn().mockResolvedValue({ appUserID: 'u1' }),
    logIn: vi.fn().mockResolvedValue({ customerInfo: {}, created: false }),
    getOfferings: vi.fn().mockResolvedValue({ current: { availablePackages: [paquet] } }),
    checkTrialOrIntroductoryPriceEligibility: vi.fn().mockResolvedValue({ 'app.studuel.plus.annuel': { status: 2 } }),
    purchasePackage: vi.fn().mockResolvedValue({ productIdentifier: 'app.studuel.plus.annuel', customerInfo: {} }),
    restorePurchases: vi.fn().mockResolvedValue({
      customerInfo: { entitlements: { active: { studuel_plus: { isActive: true } } } },
    }),
    ...surcharge,
  }
}

beforeEach(() => {
  vi.unstubAllGlobals()
})
afterEach(() => {
  vi.unstubAllGlobals()
})

describe('sans l’extension d’achat', () => {
  it('répond non sur le serveur, sur Android et dans une coque iPhone d’avant l’achat intégré', async () => {
    const a = await charger()
    expect(a.achatsAppleDisponibles()).toBe(false)
    poserPont(extension(), 'android')
    expect(a.achatsAppleDisponibles()).toBe(false)
    poserPont(null)
    expect(a.achatsAppleDisponibles()).toBe(false)
    expect(await a.preparerAchatsApple('appl_x', 'u1')).toBe(false)
    expect(await a.chargerOffresApple()).toBeNull()
    expect(await a.restaurerAchatsApple()).toBe('erreur')
  })
})

describe('avec l’extension d’achat', () => {
  it('configure RevenueCat une fois, avec le compte connecté comme acheteur', async () => {
    const ext = extension()
    poserPont(ext)
    const a = await charger()
    expect(a.achatsAppleDisponibles()).toBe(true)
    expect(await a.preparerAchatsApple('appl_cle', 'u1')).toBe(true)
    expect(await a.preparerAchatsApple('appl_cle', 'u1')).toBe(true)
    expect(ext.configure).toHaveBeenCalledTimes(1)
    expect(ext.configure).toHaveBeenCalledWith({ apiKey: 'appl_cle', appUserID: 'u1' })
  })

  it('change d’acheteur quand un autre compte se connecte sur le même iPhone', async () => {
    const ext = extension({ isConfigured: vi.fn().mockResolvedValue({ isConfigured: true }) })
    poserPont(ext)
    const a = await charger()
    expect(await a.preparerAchatsApple('appl_cle', 'u2')).toBe(true)
    expect(ext.configure).not.toHaveBeenCalled()
    expect(ext.logIn).toHaveBeenCalledWith({ appUserID: 'u2' })
  })

  it('refuse sans clé publique', async () => {
    poserPont(extension())
    const a = await charger()
    expect(await a.preparerAchatsApple(null, 'u1')).toBe(false)
  })

  it('charge les offres et l’éligibilité à l’essai', async () => {
    const ext = extension()
    poserPont(ext)
    const a = await charger()
    const c = await a.chargerOffresApple()
    expect(c?.offres.map((o) => o.prix)).toEqual(['47,99 €'])
    expect(c?.eligibilite).toEqual({ 'app.studuel.plus.annuel': 'oui' })
    expect(ext.checkTrialOrIntroductoryPriceEligibility).toHaveBeenCalledWith({
      productIdentifiers: ['app.studuel.plus.annuel'],
    })
  })

  it('achète le paquet tel que RevenueCat l’a servi', async () => {
    const ext = extension()
    poserPont(ext)
    const a = await charger()
    const c = await a.chargerOffresApple()
    expect(await a.acheterApple(c!.offres[0])).toBe('achete')
    expect(ext.purchasePackage).toHaveBeenCalledWith({ aPackage: paquet })
  })

  it('distingue la feuille refermée d’un échec', async () => {
    const annule = Object.assign(new Error('Purchase was cancelled.'), { code: '1', data: { userCancelled: true } })
    poserPont(extension({ purchasePackage: vi.fn().mockRejectedValue(annule) }))
    const a = await charger()
    const c = await a.chargerOffresApple()
    expect(await a.acheterApple(c!.offres[0])).toBe('annule')
  })

  it('restaure un abonnement actif, ou dit qu’il n’y en a pas', async () => {
    poserPont(extension())
    let a = await charger()
    expect(await a.restaurerAchatsApple()).toBe('actif')
    poserPont(extension({ restorePurchases: vi.fn().mockResolvedValue({ customerInfo: { entitlements: { active: {} } } }) }))
    a = await charger()
    expect(await a.restaurerAchatsApple()).toBe('aucun')
  })
})
