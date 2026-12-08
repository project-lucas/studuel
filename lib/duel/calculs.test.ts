import { describe, expect, it } from 'vitest'
import { FABRIQUES, calculsDuDuel, classeDeCalcul, type ClasseCalcul } from '@/lib/duel/calculs'
import { MAX_PVP_OPTION_CHARS, MAX_PVP_PROMPT_CHARS } from '@/lib/duel/questions-pvp'

const CLASSES = Object.keys(FABRIQUES) as ClasseCalcul[]

/** Le résultat d'un énoncé « a op b = ? » simple, sinon null. */
function calcule(q: string): number | null {
  const m = /^(−?[\d ]+(?:,\d+)?) ([+−×÷]) \(?(−?[\d ]+(?:,\d+)?)\)? = \?$/.exec(q)
  if (!m) return null
  const lit = (s: string) => Number(s.replace(/ /g, '').replace('−', '-').replace(',', '.'))
  const [a, b] = [lit(m[1]), lit(m[3])]
  return m[2] === '+' ? a + b : m[2] === '−' ? a - b : m[2] === '×' ? a * b : a / b
}

describe('les calculs du duel', () => {
  it.each(CLASSES)('%s : des dizaines de questions propres, toutes différentes', (classe) => {
    const qs = calculsDuDuel('graine', classe, 80)
    expect(qs.length).toBeGreaterThanOrEqual(60)
    expect(new Set(qs.map((q) => q.id)).size).toBe(qs.length)
    for (const q of qs) {
      expect(q.prompt.length, q.prompt).toBeLessThanOrEqual(MAX_PVP_PROMPT_CHARS)
      expect(q.options, q.prompt).toHaveLength(4)
      expect(new Set(q.options).size, `${q.prompt} ${q.options}`).toBe(4)
      for (const o of q.options) {
        expect(o.length, `${q.prompt} → ${o}`).toBeLessThanOrEqual(MAX_PVP_OPTION_CHARS)
        expect(o, q.prompt).not.toMatch(/NaN|Infinity|undefined/)
      }
      expect(q.prompt).not.toMatch(/NaN|undefined/)
    }
  })

  it('la réponse annoncée est la bonne', () => {
    let controles = 0
    for (const classe of CLASSES)
      for (const graine of ['a', 'b', 'c'])
        for (const q of calculsDuDuel(graine, classe, 80)) {
          const attendu = calcule(q.prompt)
          if (attendu === null) continue
          controles++
          const dit = Number(q.options[q.correctIndex].replace(/ /g, '').replace('−', '-').replace(',', '.'))
          expect(dit, q.prompt).toBeCloseTo(attendu, 5)
        }
    expect(controles).toBeGreaterThan(300)
  })

  it('pas de nombre négatif au primaire', () => {
    for (const classe of ['CP', 'CE1', 'CE2', 'CM1', 'CM2'])
      for (const q of calculsDuDuel('x', classe, 80))
        expect([...q.options].some((o) => o.startsWith('−')), q.prompt).toBe(false)
  })

  it('deux graines donnent deux feuilles', () => {
    const a = calculsDuDuel('a', 'CM2', 20).map((q) => q.prompt)
    const b = calculsDuDuel('b', 'CM2', 20).map((q) => q.prompt)
    expect(a).not.toEqual(b)
    expect(calculsDuDuel('a', 'CM2', 20).map((q) => q.prompt)).toEqual(a)
  })

  it('chaque classe trouve ses calculs', () => {
    expect(classeDeCalcul('CP')).toBe('CP')
    expect(classeDeCalcul('1re techno')).toBe('1re')
    expect(classeDeCalcul('L1 droit')).toBe('Tle')
    expect(classeDeCalcul(null)).toBe('4e')
  })
})
