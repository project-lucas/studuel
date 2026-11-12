'use client'

import { useEffect } from 'react'
import { demanderMusique, type Piste } from '@/lib/musique'

/**
 * Demande une musique tant que l'écran est monté (lib/musique : une demande
 * d'écran passe devant la musique de fond, la dernière joue). `null` demande
 * le SILENCE — la défaite, une partie d'un mode de jeu. `actif` à faux : aucune
 * demande du tout (ni musique ni silence).
 *
 * La musique de FOND de l'app ne passe pas par ici : elle est posée une fois
 * par `MusiqueGlobale` (mise en page racine), qui suit l'adresse.
 */
export function useMusique(piste: Piste | null, boucle = true, actif = true): void {
  useEffect(() => (actif ? demanderMusique(piste, { boucle }) : undefined), [piste, boucle, actif])
}

/** La même chose en composant. Ne rend rien. */
export default function MusiqueDeFond({ piste, boucle = true }: { piste: Piste | null; boucle?: boolean }) {
  useMusique(piste, boucle)
  return null
}
