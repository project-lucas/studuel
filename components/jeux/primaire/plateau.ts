import type { Manche } from '@/lib/jeux/primaire/types'

/** L'issue d'une manche, une fois jugée. */
export type Issue = 'bon' | 'rate' | 'temps'

export type Plateau<M extends Manche> = {
  manche: M
  /** Null tant qu'on joue. */
  issue: Issue | null
  /** Le verdict de la manche, une seule fois. */
  onFini: (bon: boolean) => void
  /** Un geste juste ou faux EN COURS de manche (un son, une vibration). */
  onGeste: (bon: boolean) => void
}

/** L'état d'une tuile après le verdict. */
export function etatTuile(
  issue: Issue | null,
  bonne: boolean,
  choisie: boolean,
): 'bon' | 'rate' | 'eteint' | undefined {
  if (!issue) return undefined
  if (bonne) return 'bon'
  return choisie ? 'rate' : 'eteint'
}
