import { seededRng } from '@/lib/defi-modes'
import { shuffleWith } from '@/lib/jeux/shuffle'
import type { Carte, Cran, MancheChoix } from '@/lib/jeux/primaire/types'

export type Rng = () => number

export const rngDe = (graine: string): Rng => seededRng(graine)
export const un = <T>(r: Rng, l: readonly T[]): T => l[Math.floor(r() * l.length)]
export const entre = (r: Rng, a: number, b: number): number => a + Math.floor(r() * (b - a + 1))
export const melanger = <T>(r: Rng, l: readonly T[]): T[] => shuffleWith(r, l)

/** Le cran d'une banque écrite (1 → 6) : au-delà de 6, le collège continue. */
export const cranEcrit = (cran: Cran): number => Math.min(6, Math.max(1, Math.floor(cran)))

/** `n` éléments d'une liste, sans se répéter tant qu'il en reste. */
export function tirer<T>(r: Rng, liste: readonly T[], n: number): T[] {
  const sortie: T[] = []
  while (sortie.length < n && liste.length > 0) sortie.push(...melanger(r, liste).slice(0, n - sortie.length))
  return sortie
}

/** Un mélange qui ne tombe jamais sur l'ordre d'origine (s'il en existe un autre). */
export function vraiMelange(r: Rng, n: number): number[] {
  const base = Array.from({ length: n }, (_, i) => i)
  if (n < 2) return base
  for (let i = 0; i < 20; i++) {
    const m = melanger(r, base)
    if (m.some((v, k) => v !== k)) return m
  }
  return [...base].reverse()
}

/** Les cartes mélangées, et la place de la bonne. */
export function choisir(r: Rng, bonne: Carte, leurres: readonly Carte[]): Pick<MancheChoix, 'cartes' | 'bonne'> {
  const cartes = melanger(r, [bonne, ...leurres])
  return { cartes, bonne: cartes.indexOf(bonne) }
}

/** « 3 250 », « 2,5 » : un nombre à la française. */
export function nombre(v: number): string {
  const [e, d] = String(Math.round(v * 1000) / 1000).replace('-', '').split('.')
  const entier = e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, ' ') : e
  return `${v < 0 ? '−' : ''}${entier}${d ? `,${d}` : ''}`
}

/** Des centimes en euros : « 3 € », « 3,50 € », « 20 c ». */
export function euros(c: number): string {
  if (c < 100) return `${c} c`
  return c % 100 === 0 ? `${nombre(c / 100)} €` : `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')} €`
}
