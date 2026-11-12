'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { demanderMusique, musiqueDansOnglet, subscribeMusique } from '@/lib/musique'
import { zoneMusique } from '@/lib/musique-zones'

/**
 * LA MUSIQUE DE FOND DE TOUTE L'APP (05/11/2026 soir) — posée UNE fois dans la
 * mise en page racine. Elle suit l'adresse : l'écran appartient à un onglet
 * (lib/musique-zones) et l'interrupteur de cet onglet décide. Tant qu'on
 * reste dans des écrans où elle joue, la demande ne change pas : le morceau
 * continue d'un écran à l'autre, sans reprendre au début.
 *
 * Demande de FOND : le combat, la victoire, l'aperçu d'un thème ou le silence
 * d'un mode de jeu (des demandes d'écran) passent devant elle (lib/musique).
 * Ne rend rien.
 */
export default function MusiqueGlobale() {
  const zone = zoneMusique(usePathname())
  const permise = useSyncExternalStore(
    subscribeMusique,
    () => zone !== null && musiqueDansOnglet(zone),
    () => false,
  )
  useEffect(() => (permise ? demanderMusique('arene', { fond: true }) : undefined), [permise])
  return null
}
