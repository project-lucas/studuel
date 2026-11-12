import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  caseDeLImage,
  clipDuMoment,
  dureeClipMs,
  imageAuTemps,
  imagesAnime,
  NOMS_CLIPS,
  type AnimeCombattant,
  type ClipAnime,
  type PlanchesAnime,
} from './anime'
import { rodeurEn3d } from './combattants'

const clip = (n: number, ips: number, boucle: boolean, cols = 4): ClipAnime => ({
  src: '/x.webp',
  n,
  cols,
  rows: Math.ceil(n / cols),
  ips,
  boucle,
  x: -0.3,
  y: -1.1,
  l: 0.6,
  h: 1.2,
})
const PLANCHES: PlanchesAnime = {
  attente: clip(20, 10, true, 5),
  tir: clip(12, 24, false),
  touche: clip(12, 20, false),
  ko: clip(20, 20, false, 5),
}
const IMPACT = 440
const debout = { koDepuisMs: null, impactMs: IMPACT, horlogeMs: 0 }

describe('le clip animé', () => {
  it('avance à ses images par seconde', () => {
    expect(dureeClipMs(PLANCHES.tir)).toBe(500)
    expect(imageAuTemps(PLANCHES.tir, 0)).toBe(0)
    expect(imageAuTemps(PLANCHES.tir, 125)).toBe(3)
  })

  it('boucle pour l’attente, reste sur sa dernière image sinon', () => {
    expect(imageAuTemps(PLANCHES.attente, 2000)).toBe(0)
    expect(imageAuTemps(PLANCHES.attente, 2100)).toBe(1)
    expect(imageAuTemps(PLANCHES.ko, 60_000)).toBe(19)
    expect(imageAuTemps(PLANCHES.tir, Number.NaN)).toBe(0)
    expect(imageAuTemps(PLANCHES.tir, -50)).toBe(0)
  })

  it('range les images ligne par ligne dans la grille', () => {
    expect(caseDeLImage(PLANCHES.attente, 0)).toEqual({ col: 0, ligne: 0 })
    expect(caseDeLImage(PLANCHES.attente, 7)).toEqual({ col: 2, ligne: 1 })
    expect(caseDeLImage(PLANCHES.attente, 99)).toEqual({ col: 4, ligne: 3 })
  })
})

describe('le clip du moment', () => {
  it('respire en garde quand rien ne se passe', () => {
    expect(
      clipDuMoment(PLANCHES, { ...debout, role: null, coupDepuisMs: Number.POSITIVE_INFINITY, horlogeMs: 730 }),
    ).toEqual({ clip: 'attente', ms: 730 })
  })

  it('tire dès le début du coup, puis revient en garde', () => {
    expect(clipDuMoment(PLANCHES, { ...debout, role: 'attaque', coupDepuisMs: 120 })).toEqual({ clip: 'tir', ms: 120 })
    expect(clipDuMoment(PLANCHES, { ...debout, role: 'attaque', coupDepuisMs: 501 }).clip).toBe('attente')
  })

  it('n’encaisse qu’à l’impact', () => {
    expect(clipDuMoment(PLANCHES, { ...debout, role: 'touche', coupDepuisMs: 300 }).clip).toBe('attente')
    expect(clipDuMoment(PLANCHES, { ...debout, role: 'touche', coupDepuisMs: IMPACT + 100 })).toEqual({
      clip: 'touche',
      ms: 100,
    })
    expect(clipDuMoment(PLANCHES, { ...debout, role: 'touche', coupDepuisMs: IMPACT + 700 }).clip).toBe('attente')
  })

  it('ne tombe qu’à l’impact du coup qui l’achève', () => {
    expect(clipDuMoment(PLANCHES, { ...debout, koDepuisMs: -200, role: 'touche', coupDepuisMs: 240 }).clip).toBe('attente')
    expect(clipDuMoment(PLANCHES, { ...debout, koDepuisMs: 0, role: 'touche', coupDepuisMs: IMPACT }).clip).toBe('ko')
  })

  it('reste à terre une fois K.O., quoi qu’il arrive', () => {
    expect(clipDuMoment(PLANCHES, { ...debout, koDepuisMs: 5000, role: 'attaque', coupDepuisMs: 10 })).toEqual({
      clip: 'ko',
      ms: 5000,
    })
  })
})

describe('les images rendues par Blender', () => {
  const anime = rodeurEn3d().anime as AnimeCombattant
  const surDisque = (src: string) => existsSync(join(process.cwd(), 'public', src))

  it('donne ses quatre clips au Rôdeur, de dos et de face, et chaque planche existe', () => {
    for (const camp of ['moi', 'rival'] as const) {
      for (const nom of NOMS_CLIPS) {
        const c = anime[camp][nom]
        expect(surDisque(c.src), c.src).toBe(true)
        expect(c.cols * c.rows).toBeGreaterThanOrEqual(c.n)
        expect(c.l).toBeGreaterThan(0)
        expect(c.h).toBeGreaterThan(0)
        // Le cadre contient l'ancre en largeur et monte au-dessus des pieds.
        expect(c.x).toBeLessThan(0)
        expect(c.y).toBeLessThan(0)
      }
      expect(anime[camp].attente.boucle).toBe(true)
      expect(anime[camp].ko.boucle).toBe(false)
    }
    expect(imagesAnime(anime)).toHaveLength(8)
  })
})
