import { describe, expect, it } from 'vitest'
import {
  FRAICHEUR_PAGE_MS,
  estPerimee,
  genreAutorise,
  parallelisme,
  prochainesTaches,
  type ContexteTempsMorts,
  type Tache,
} from './temps-morts'

const calme: ContexteTempsMorts = {
  moments: [],
  oisif: true,
  visible: true,
  pleinEcran: false,
  connexion: null,
}

const t = (cle: string, genre: Tache['genre'], priorite: number, ordre: number): Tache => ({
  cle,
  genre,
  priorite,
  ordre,
})

describe('parallelisme', () => {
  it('un à la fois au repos, rien si le navigateur travaille', () => {
    expect(parallelisme(calme)).toBe(1)
    expect(parallelisme({ ...calme, oisif: false })).toBe(0)
  })
  it('trois pendant « Prêt ? », deux pendant le VS', () => {
    expect(parallelisme({ ...calme, oisif: false, moments: ['pret-quiz'] })).toBe(3)
    expect(parallelisme({ ...calme, moments: ['vs'] })).toBe(2)
    expect(parallelisme({ ...calme, moments: ['vs', 'pret-quiz'] })).toBe(3)
  })
  it('rien en économie de données, en 2G ou app cachée ; un seul en 3G', () => {
    expect(parallelisme({ ...calme, moments: ['pret-quiz'], connexion: { saveData: true } })).toBe(0)
    expect(parallelisme({ ...calme, moments: ['pret-quiz'], connexion: { effectiveType: '2g' } })).toBe(0)
    expect(parallelisme({ ...calme, moments: ['pret-quiz'], visible: false })).toBe(0)
    expect(parallelisme({ ...calme, moments: ['pret-quiz'], connexion: { effectiveType: '3g' } })).toBe(1)
  })
})

describe('genreAutorise', () => {
  it('jamais une page depuis un plein écran, même en temps mort', () => {
    expect(genreAutorise('page', { ...calme, pleinEcran: true, moments: ['pret-quiz'] })).toBe(false)
    expect(genreAutorise('page', calme)).toBe(true)
  })
  it('en plein écran, images et données seulement pendant un temps mort', () => {
    expect(genreAutorise('image', { ...calme, pleinEcran: true })).toBe(false)
    expect(genreAutorise('image', { ...calme, pleinEcran: true, moments: ['pret-quiz'] })).toBe(true)
    expect(genreAutorise('donnee', { ...calme, pleinEcran: true, moments: ['vs'] })).toBe(true)
  })
})

describe('prochainesTaches', () => {
  const file = [t('img-a', 'image', 1, 0), t('/reviser/maths', 'page', 5, 1), t('cahier', 'donnee', 3, 2), t('img-b', 'image', 1, 3)]

  it('les plus prioritaires d’abord, autant qu’il reste de places', () => {
    expect(prochainesTaches(file, 0, { ...calme, moments: ['pret-quiz'] }).map((x) => x.cle)).toEqual([
      '/reviser/maths',
      'cahier',
      'img-a',
    ])
    expect(prochainesTaches(file, 2, { ...calme, moments: ['pret-quiz'] }).map((x) => x.cle)).toEqual(['/reviser/maths'])
  })
  it('écarte les pages depuis un quiz', () => {
    const ctx: ContexteTempsMorts = { ...calme, pleinEcran: true, moments: ['pret-quiz'] }
    expect(prochainesTaches(file, 0, ctx).map((x) => x.cle)).toEqual(['cahier', 'img-a', 'img-b'])
  })
  it('rien quand toutes les places sont prises', () => {
    expect(prochainesTaches(file, 1, calme)).toEqual([])
  })
})

describe('estPerimee', () => {
  it('une image ne se recharge jamais, une page après sa fraîcheur', () => {
    expect(estPerimee('image', 0, 10 * FRAICHEUR_PAGE_MS)).toBe(false)
    expect(estPerimee('page', 0, FRAICHEUR_PAGE_MS - 1)).toBe(false)
    expect(estPerimee('page', 0, FRAICHEUR_PAGE_MS)).toBe(true)
  })
})
