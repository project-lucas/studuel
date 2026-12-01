'use client'

import { useLayoutEffect } from 'react'

// L'APERÇU DE L'ACHAT IPHONE (/dev/plus?apple=1) : une fausse coque iPhone
// avec une fausse extension RevenueCat, posée AVANT les effets de l'écran
// d'achat (effet de mise en page, frère placé avant lui). Les prix sont ceux
// fixés dans App Store Connect pour la France ; l'achat se referme comme si
// l'élève avait annulé. Développement seulement.

const intro = { price: 0, priceString: '0,00 €', cycles: 1, period: 'P1W', periodUnit: 'WEEK', periodNumberOfUnits: 1 }
const paquet = (id: string, produit: string, prix: string, periode: string) => ({
  identifier: id,
  presentedOfferingContext: { offeringIdentifier: 'default' },
  product: { identifier: produit, priceString: prix, subscriptionPeriod: periode, introPrice: intro },
})

export default function FausseCoqueApple() {
  useLayoutEffect(() => {
    const w = window as unknown as { Capacitor?: unknown }
    if (w.Capacitor) return
    const attendre = <T,>(v: T, ms = 400) => new Promise<T>((ok) => setTimeout(() => ok(v), ms))
    w.Capacitor = {
      isNativePlatform: () => true,
      getPlatform: () => 'ios',
      Plugins: {
        Purchases: {
          isConfigured: () => attendre({ isConfigured: false }, 0),
          configure: () => attendre(undefined, 0),
          getOfferings: () =>
            attendre({
              current: {
                availablePackages: [
                  paquet('$rc_annual', 'app.studuel.plus.annuel', '47,99 €', 'P1Y'),
                  paquet('$rc_monthly', 'app.studuel.plus.mensuel', '9,99 €', 'P1M'),
                ],
              },
            }),
          checkTrialOrIntroductoryPriceEligibility: () => attendre({}, 0),
          purchasePackage: () => Promise.reject({ code: '1', data: { userCancelled: true } }),
          restorePurchases: () => attendre({ customerInfo: { entitlements: { active: {} } } }),
        },
      },
    }
  }, [])
  return null
}
