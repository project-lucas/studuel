import { describe, expect, it } from 'vitest'
import {
  BANQUE_MAX_OPTION_CHARS,
  BANQUE_MAX_PROMPT_CHARS,
  BANQUE_QUESTIONS_PVP,
  estQuestionCalibreePvp,
  familleMatierePvp,
  niveauPvpDe,
  questionsPvpPour,
  type NiveauPvp,
} from '@/lib/duel/questions-pvp'

describe('banque de questions PvP par niveau', () => {
  it('garde chaque énoncé et chaque réponse sous le plafond de lecture rapide', () => {
    const ids = new Set<string>()
    for (const q of BANQUE_QUESTIONS_PVP) {
      expect(ids.has(q.id), `id dupliqué : ${q.id}`).toBe(false)
      ids.add(q.id)
      expect(
        q.prompt.length,
        `${q.id} : énoncé trop long (${q.prompt.length} car.)`,
      ).toBeLessThanOrEqual(BANQUE_MAX_PROMPT_CHARS)
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options).size, `${q.id} : options en double`).toBe(4)
      for (const opt of q.options) {
        expect(
          opt.length,
          `${q.id} : option « ${opt} » trop longue (${opt.length} car.)`,
        ).toBeLessThanOrEqual(BANQUE_MAX_OPTION_CHARS)
      }
      expect(q.explanation.length, `${q.id} : explication vide`).toBeGreaterThan(10)
    }
  })

  it('couvre tous les niveaux de la 6e à la Terminale ainsi que le supérieur', () => {
    const niveaux: NiveauPvp[] = ['6e', '5e', '4e', '3e', '2de', '1re', 'Tle', 'sup']
    for (const n of niveaux) {
      const duNiveau = BANQUE_QUESTIONS_PVP.filter((q) => q.niveau === n)
      expect(duNiveau.length, `niveau ${n} trop pauvre`).toBeGreaterThanOrEqual(6)
    }
  })

  it('garantit que les Maths en duel sont 100 % du calcul mental rapide (sans second degré ni fonctions)', () => {
    const maths = BANQUE_QUESTIONS_PVP.filter((q) => q.famille === 'Maths')
    expect(maths.length).toBeGreaterThanOrEqual(40)
    for (const q of maths) {
      expect(estQuestionCalibreePvp({
        id: q.id,
        prompt: q.prompt,
        options: [...q.options],
        correctIndex: 0,
        explanation: q.explanation,
        subject: 'Maths',
      })).toBe(true)
      expect(q.prompt).not.toMatch(/f\(x\)|second degr|dérivée|primitive|discriminant|ln\(|↦/i)
    }
  })

  it('résout correctement le niveau PvP et la famille de matière', () => {
    expect(niveauPvpDe('6e')).toBe('6e')
    expect(niveauPvpDe('1re techno')).toBe('1re')
    expect(niveauPvpDe('Tle techno')).toBe('Tle')
    expect(niveauPvpDe('CM2')).toBe('6e')
    expect(niveauPvpDe('L1 droit')).toBe('sup')
    expect(niveauPvpDe('PASS')).toBe('sup')

    expect(familleMatierePvp('Mathématiques')).toBe('Maths')
    expect(familleMatierePvp('droit-penal')).toBe('Droit')
    expect(familleMatierePvp('microeconomie')).toBe('Économie-gestion')
    expect(familleMatierePvp('psycho-cognitive')).toBe('Psychologie')
    expect(familleMatierePvp('physiologie-exercice')).toBe('STAPS')
    expect(familleMatierePvp('Duel en direct', 'L2 droit')).toBe('Droit')
    // Une matière inconnue de la banque n'est PAS du français.
    for (const m of ['Arts plastiques', 'Sport', 'Musique', 'Allemand']) expect(familleMatierePvp(m), m).toBeNull()
  })

  it('sert un pool complet et homogène dans chaque matière sans mélanger d’autres matières', () => {
    for (const grade of ['6e', '4e', '3e', '2de', '1re', 'Tle', 'L1 droit', 'PASS']) {
      const pool = questionsPvpPour({ subject: 'Maths', grade, count: 25, seed: 'test' })
      expect(pool).toHaveLength(25)
      for (const q of pool) {
        expect(q.id.startsWith('calc-')).toBe(true)
        expect(q.correctIndex).toBeGreaterThanOrEqual(0)
        expect(q.correctIndex).toBeLessThan(4)
      }
    }
  })

  it('le calibrage rejette les questions de second degré ou trop longues', () => {
    const secondDegre = {
      id: 'db-second-degre',
      prompt: 'Quelle est la forme canonique de la fonction du second degré f(x) = 2x² - 8x + 6 ?',
      options: ['2(x - 2)² - 2', '2(x + 2)²', '(x - 2)²', '2x²'],
      correctIndex: 0,
      explanation: 'Cours sur le second degré.',
      subject: 'Maths',
    }
    const tropLongue = {
      id: 'longue',
      prompt:
        'Soit une fonction f définie et dérivable sur un intervalle I telle que pour tout réel x appartenant à cet intervalle, on observe une variation complexe décrite par le théorème suivant :',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 0,
      explanation: 'Trop long pour 90s.',
      subject: 'Maths',
    }
    expect(estQuestionCalibreePvp(secondDegre)).toBe(false)
    expect(estQuestionCalibreePvp(tropLongue)).toBe(false)
  })

  it('un élève ne reçoit jamais une question de plus d’une classe au-dessus', () => {
    const niveauDe = new Map(BANQUE_QUESTIONS_PVP.map((q) => [q.id, q.niveau]))
    for (const q of questionsPvpPour({ subject: 'Français', grade: '6e', count: 40, seed: 'x' })) {
      expect(['6e', '5e']).toContain(niveauDe.get(q.id.replace(/#r\d+$/, '') as string))
    }
  })
})
