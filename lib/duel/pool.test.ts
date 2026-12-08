import { describe, expect, it } from 'vitest'
import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { composerDuel, estQuestionDeDuel, melangerMatieres, niveauxDuDuel, sansEtoiles, slugsDuDuel } from '@/lib/duel/pool'
import { empreinte } from '@/lib/duel/vues'

const q = (id: string, plus: Partial<ModeQuestion> = {}): ModeQuestion => ({
  id,
  prompt: `Question ${id} ?`,
  options: ['a', 'b', 'c', 'd'],
  correctIndex: 0,
  explanation: null,
  subject: 'Arts plastiques',
  ...plus,
})
const serie = (p: string, n: number, plus: Partial<ModeQuestion> = {}) => Array.from({ length: n }, (_, i) => q(`${p}${i}`, plus))
const rng = () => seededRng('test')

describe('où chercher les questions', () => {
  it('sa classe, puis en dessous, puis au-dessus', () => {
    expect(niveauxDuDuel('4e')).toEqual(['4e', '5e', '6e', '3e'])
    expect(niveauxDuDuel('6e')).toEqual(['6e', 'CM2', 'CM1', '5e'])
    expect(niveauxDuDuel('1re techno')).toEqual(['1re', '2de', '3e', 'Tle'])
    expect(niveauxDuDuel('Tle')).toEqual(['Tle', '1re', '2de'])
  })
  it('le primaire ne monte jamais d’une classe', () => {
    expect(niveauxDuDuel('CP')).toEqual(['CP'])
    expect(niveauxDuDuel('CM2')).toEqual(['CM2', 'CM1', 'CE2'])
  })
  it('le supérieur reste dans son cursus', () => {
    expect(niveauxDuDuel('L2 droit')).toEqual(['L2 droit', 'L1 droit'])
  })
  it('la voie techno a ses matières à elle', () => {
    expect(slugsDuDuel('histoire-geo', 'Tle techno')).toEqual(['histoire-geo-techno', 'histoire-geo'])
    expect(slugsDuDuel('histoire-geo', 'Tle')).toEqual(['histoire-geo'])
    expect(slugsDuDuel('anglais', 'Tle techno')).toEqual(['anglais'])
  })
})

describe('quelles questions tiennent toutes seules', () => {
  it('écarte ce qui renvoie au cours, au texte, au dessin', () => {
    expect(estQuestionDeDuel(q('1', { prompt: 'Quel récit fonde Rome, selon le cours ?' }), 'hlp')).toBe(false)
    expect(estQuestionDeDuel(q('2', { prompt: 'Que montre ce document ?' }), 'svt')).toBe(false)
    expect(estQuestionDeDuel(q('3', { prompt: 'Quelle fraction ?\n% fraction disque 3/4' }), 'maths')).toBe(false)
    expect(estQuestionDeDuel(q('4', { options: ['Oui', 'oui', 'a', 'b'] }), 'svt')).toBe(false)
    expect(estQuestionDeDuel(q('5', { prompt: 'Quel thème traverse la pièce ?' }), 'francais')).toBe(false)
  })
  it('garde une question complète', () => {
    expect(estQuestionDeDuel(q('1', { prompt: 'Qui a composé Les Quatre Saisons ?' }), 'musique')).toBe(true)
    expect(estQuestionDeDuel(q('2', { prompt: 'Comment appelle-t-on le poème lyrique de la plainte ?' }), 'histoire-geo')).toBe(true)
  })
  it('retire les étoiles du cours', () => {
    expect(sansEtoiles(q('1', { prompt: 'Qui a présenté *Fontaine* en 1917 ?' })).prompt).toBe('Qui a présenté Fontaine en 1917 ?')
  })
})

describe('composer un duel', () => {
  it('rien que sa classe quand elle suffit', () => {
    const pool = composerDuel({ niveaux: [serie('a', 80), serie('b', 80)], count: 30, rng: rng() })
    expect(pool).toHaveLength(30)
    expect(pool.every((x) => x.id.startsWith('a'))).toBe(true)
  })

  it('le jamais-vu d’abord, puis le plus ancien', () => {
    const base = serie('a', 20)
    const vues = base.slice(0, 15).map((x) => x.id)
    const pool = composerDuel({ niveaux: [base], vues, count: 20, rng: rng() })
    expect(pool.slice(0, 5).every((x) => !vues.includes(x.id))).toBe(true)
    // a14 a été vue il y a le plus longtemps : elle revient avant a0.
    expect(pool.slice(5).map((x) => x.id)).toEqual([...vues].reverse())
  })

  it('reconnaît une question vue par son empreinte', () => {
    const base = serie('a', 12)
    const pool = composerDuel({ niveaux: [base], vues: [empreinte(base[3].prompt)], count: 12, rng: rng() })
    expect(pool.at(-1)?.id).toBe('a3')
  })

  it('les voisins passent avant les déjà-vues, jamais avant le jamais-vu', () => {
    const base = serie('a', 10)
    const pool = composerDuel({ niveaux: [base, serie('b', 10)], vues: base.slice(0, 8).map((x) => x.id), count: 20, rng: rng() })
    expect(pool.slice(0, 2).every((x) => x.id.startsWith('a'))).toBe(true)
    expect(pool.slice(2, 12).every((x) => x.id.startsWith('b'))).toBe(true)
  })

  it('les jeux de salon ne sont que du sel', () => {
    const pool = composerDuel({ niveaux: [serie('a', 80)], salon: serie('s', 50), count: 30, rng: rng() })
    expect(pool.filter((x) => x.id.startsWith('s'))).toHaveLength(6)
  })

  it('jamais deux fois le même énoncé', () => {
    const base = [...serie('a', 10), ...serie('a', 10)]
    expect(composerDuel({ niveaux: [base], count: 30, rng: rng() })).toHaveLength(10)
  })

  it('les vrai/faux s’espacent', () => {
    const base = [...serie('a', 20), ...serie('v', 40, { options: ['Vrai', 'Faux'] })]
    const tete = composerDuel({ niveaux: [base], count: 30, rng: rng() }).slice(0, 8)
    expect(tete.filter((x) => x.options.length === 2).length).toBeLessThanOrEqual(2)
  })

  it('le mélange prend une matière à tour de rôle', () => {
    const m = melangerMatieres([serie('a', 5), serie('b', 5), []], 4, rng())
    expect(m.filter((x) => x.id.startsWith('a'))).toHaveLength(2)
    expect(m).toHaveLength(4)
  })
})
