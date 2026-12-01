'use client'

import { useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { achatsAppleDisponibles } from '@/lib/natif/achats'

// STUDUEL+ PAR L'APP STORE, CÔTÉ ÉCRAN (27/11/2026). Le serveur sait que la
// page est servie à l'app iPhone (cookie « ios », lib/canal) ; seul l'écran
// sait si SA coque porte l'extension d'achat (`window.Capacitor`). Tant qu'il
// ne le sait pas (rendu serveur, hydratation), la réponse est `null` : rien
// ne s'affiche, la version neutre reste la règle.

const rienAEcouter = () => () => {}

/** La coque iPhone vend-elle Studuel+ ? `null` : pas encore su (rendu serveur). */
export function useAchatsApple(): boolean | null {
  return useSyncExternalStore(rienAEcouter, achatsAppleDisponibles, () => null)
}

/** Rendu seulement quand l'app iPhone sait vendre Studuel+ par l'App Store. */
export function SiAchatsApple({ children }: { children: ReactNode }) {
  return useAchatsApple() ? children : null
}

/**
 * La page de l'offre dans l'app iPhone : montrée seulement si la coque sait
 * vendre ; sinon (coque d'avant l'achat intégré), retour à « Moi », comme
 * dans toute version d'un store.
 */
export function PorteAchatsApple({ children, sinon = '/moi' }: { children: ReactNode; sinon?: string }) {
  const dispo = useAchatsApple()
  const router = useRouter()
  useEffect(() => {
    if (dispo === false) router.replace(sinon)
  }, [dispo, router, sinon])
  return dispo ? children : null
}
