import { describe, it, expect } from 'vitest'
import { coupesDeParole, dureeParole, rythmeParole, PAROLE } from './parole'

// MARCEL QUI PARLE (19/11/2026) : la réponse de Marcel arrive mot à mot
// pendant que sa tête parle. Où l'on coupe le texte, et à quel rythme.

describe('coupesDeParole', () => {
  it('coupe à la fin de chaque mot, la dernière coupe est la fin du texte', () => {
    const t = 'Bonjour toi, ça va ?'
    const coupes = coupesDeParole(t)
    expect(coupes.map((c) => t.slice(0, c))).toEqual(['Bonjour', 'Bonjour toi,', 'Bonjour toi, ça', 'Bonjour toi, ça va', t])
  })

  it('un texte vide ou blanc ne coupe nulle part', () => {
    expect(coupesDeParole('')).toEqual([])
    expect(coupesDeParole('   \n ')).toEqual([])
  })

  it('ne coupe jamais juste après une marque de début de ligne (titre, puce, numéro)', () => {
    const t = '## Le titre\n- une puce\n* autre\n1. premier\n• rond'
    const morceaux = coupesDeParole(t).map((c) => t.slice(0, c))
    for (const m of morceaux) {
      const derniere = m.split('\n').at(-1) ?? ''
      expect(derniere.trim()).not.toMatch(/^(#{1,6}|[-*•▪]|\d{1,2}[.)])$/)
    }
    expect(morceaux).toContain('## Le')
    expect(morceaux).toContain('## Le titre\n- une')
    expect(morceaux.at(-1)).toBe(t)
  })

  it('un tiret au milieu d’une phrase reste un mot', () => {
    const t = 'avant - après'
    expect(coupesDeParole(t).map((c) => t.slice(0, c))).toEqual(['avant', 'avant -', t])
  })

  it('une marque seule en fin de texte finit quand même le texte', () => {
    const t = 'Fin\n-'
    expect(coupesDeParole(t).at(-1)).toBe(t.length)
  })
})

describe('rythmeParole', () => {
  it('une réponse courte se dit lentement, mot par mot', () => {
    expect(rythmeParole(12)).toEqual({ pasMs: PAROLE.pasMaxMs, motsParPas: 1 })
  })

  it('une longue fiche se dit vite, plusieurs mots à la fois', () => {
    const r = rythmeParole(600)
    expect(r.pasMs).toBe(PAROLE.pasMinMs)
    expect(r.motsParPas).toBeGreaterThan(1)
  })

  it('jamais plus de 4,5 s, quelle que soit la longueur', () => {
    for (const n of [1, 5, 20, 60, 100, 150, 250, 400, 800, 2000]) {
      expect(dureeParole(n)).toBeLessThanOrEqual(4500)
    }
  })

  it('une réponse moyenne se dit en une à quatre secondes', () => {
    for (const n of [20, 60, 120, 300]) {
      const d = dureeParole(n)
      expect(d).toBeGreaterThanOrEqual(1000)
      expect(d).toBeLessThanOrEqual(4500)
    }
  })

  it('zéro mot : rien à dire', () => {
    expect(dureeParole(0)).toBe(0)
  })
})
