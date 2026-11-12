import { describe, expect, test } from 'vitest'
import { COURSE_MAX_MS } from '@/lib/duel/course'
import type { RivalTimeline } from '@/lib/duel/rival'
import { ETOURDI_MS, etourdir, superPret, supersValides } from './super'

const juste = (at: number) => ({ at, good: true })
const faux = (at: number) => ({ at, good: false })

describe('supersValides', () => {
  test('trois bonnes réponses d’affilée chargent UN super', () => {
    const pas = [juste(1000), juste(2000), juste(3000)]
    expect(supersValides(pas, [3500])).toEqual([3500])
    expect(supersValides(pas, [3500, 3600])).toEqual([3500])
  })

  test('un super lancé avant la charge est écarté', () => {
    const pas = [juste(1000), juste(2000), juste(3000)]
    expect(supersValides(pas, [2500])).toEqual([])
  })

  test('une erreur casse la série', () => {
    const pas = [juste(1000), juste(2000), faux(3000), juste(4000)]
    expect(supersValides(pas, [5000])).toEqual([])
  })

  test('la charge ne se cumule pas : six d’affilée sans tirer = un seul super', () => {
    const pas = [1, 2, 3, 4, 5, 6].map((k) => juste(k * 1000))
    expect(supersValides(pas, [7000, 7100])).toEqual([7000])
  })

  test('tirer entre deux séries recharge', () => {
    const pas = [1, 2, 3, 4, 5, 6].map((k) => juste(k * 1000))
    expect(supersValides(pas, [3500, 6500])).toEqual([3500, 6500])
  })

  test('une entrée malformée ne vaut rien', () => {
    const pas = [juste(1000), juste(2000), juste(3000)]
    expect(supersValides(pas, 'x')).toEqual([])
    expect(supersValides(pas, [Number.NaN, -5, COURSE_MAX_MS + 1])).toEqual([])
  })
})

describe('etourdir', () => {
  const tl: RivalTimeline = {
    events: [
      { atMs: 2000, good: true, answerMs: 2000, total: 300 },
      { atMs: 5000, good: true, answerMs: 2400, total: 600 },
      { atMs: 8000, good: true, answerMs: 2400, total: 1000 },
    ],
    finalScore: 1000,
    goalAtMs: 8000,
  }

  test('sans super, rien ne bouge', () => {
    expect(etourdir(tl, [])).toBe(tl)
  })

  test('les frappes postérieures au super sont repoussées', () => {
    const e = etourdir(tl, [4000])
    expect(e.events.map((x) => x.atMs)).toEqual([2000, 5000 + ETOURDI_MS, 8000 + ETOURDI_MS])
    expect(e.goalAtMs).toBe(8000 + ETOURDI_MS)
  })

  test('une frappe repoussée au-delà de la course n’a pas lieu', () => {
    const fin: RivalTimeline = {
      events: [{ atMs: COURSE_MAX_MS - 500, good: true, answerMs: 2000, total: 1000 }],
      finalScore: 1000,
      goalAtMs: COURSE_MAX_MS - 500,
    }
    const e = etourdir(fin, [COURSE_MAX_MS - 1000])
    expect(e.events).toEqual([])
    expect(e.finalScore).toBe(0)
    expect(e.goalAtMs).toBeNull()
  })
})

describe('superPret', () => {
  test('prêt après la troisième, plus après l’avoir tiré', () => {
    const pas = [juste(1000), juste(2000), juste(3000)]
    expect(superPret(pas, [], 3100)).toBe(true)
    expect(superPret(pas, [3100], 3200)).toBe(false)
    expect(superPret(pas.slice(0, 2), [], 2100)).toBe(false)
  })
})
