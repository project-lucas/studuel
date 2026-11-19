'use client'

import { createContext, useContext } from 'react'
import type { AccesOutils } from './FeuilleOutils'

/**
 * Ce que le CHAMP de Marcel (DemanderMarcel) prête à l'écran qu'il porte : les
 * tuiles « Je peux t'aider à… » arment un outil quand Marcel répond (`ouvert`),
 * sinon elles ouvrent la feuille des outils — couronnée pour le gratuit,
 * endormie quand il n'a plus de café. L'écran est rendu par le serveur et passé
 * au champ : un contexte relie les deux sans faire de la page un composant
 * client.
 */
export type ChampMarcel = {
  /** `ouvert` : Marcel répond (abonné éveillé) ; `gratuit` : couronné ; `endormi` : plus de café. */
  acces: AccesOutils
  /** Ouvre la feuille des vingt-quatre outils. */
  voirOutils: () => void
}

const Contexte = createContext<ChampMarcel>({ acces: 'gratuit', voirOutils: () => {} })

export const ChampMarcelProvider = Contexte.Provider

export function useChampMarcel(): ChampMarcel {
  return useContext(Contexte)
}
