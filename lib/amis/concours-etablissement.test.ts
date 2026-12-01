import { describe, expect, it } from 'vitest'
import { finDuConcours, lireConcours, phraseEcole, rangFr } from '@/lib/amis/concours-etablissement'

const brut = {
  niveau: 'college',
  semaine: '2026-11-30',
  ecole: { id: 'e1', nom: 'Collège Jean Moulin', ville: 'Meaux' },
  eleves_total: 3,
  mon_rang: 2,
  mon_xp: 120,
  eleves: [
    { prenom: 'Lina', xp: 300, rang: 1, moi: false },
    { prenom: 'Lucas', xp: 120, rang: 2, moi: true },
    { prenom: 'Sam', xp: 0, rang: 3, moi: false },
  ],
  ecoles_total: 4,
  mon_ecole_rang: 2,
  ecoles: [
    { nom: 'Collège Pasteur', ville: 'Chelles', xp: 900, eleves: 12, actifs: 6, rang: 1, moi: false },
    { nom: 'Collège Jean Moulin', ville: 'Meaux', xp: 420, eleves: 3, actifs: 2, rang: 2, moi: true },
  ],
}

describe('le concours des établissements', () => {
  it('lit la réponse de la RPC', () => {
    const c = lireConcours(brut)!
    expect(c.ecole?.nom).toBe('Collège Jean Moulin')
    expect(c.monRang).toBe(2)
    expect(c.eleves.map((e) => e.prenom)).toEqual(['Lina', 'Lucas', 'Sam'])
    expect(c.ecoles[1].moi).toBe(true)
  })

  it('reste lisible sans établissement, et rend null sur n’importe quoi', () => {
    expect(lireConcours({ niveau: 'lycee', semaine: '2026-11-30', ecole: null })?.ecole).toBeNull()
    expect(lireConcours(null)).toBeNull()
    expect(lireConcours('x')).toBeNull()
    expect(lireConcours({ niveau: 'fac' })?.niveau).toBe('college')
  })

  it('dit l’écart avec l’établissement de devant', () => {
    expect(phraseEcole(lireConcours(brut)!)).toBe('2e sur 4 · 480 XP pour passer devant Collège Pasteur.')
    expect(phraseEcole(lireConcours({ ...brut, mon_ecole_rang: 1 })!)).toMatch(/mène/)
    expect(phraseEcole(lireConcours({ ...brut, ecoles_total: 1, mon_ecole_rang: 1 })!)).toMatch(/premier inscrit/)
  })

  it('compte le temps jusqu’à lundi', () => {
    expect(finDuConcours('2026-11-30', new Date('2026-11-30T22:00:00Z'))).toBe('encore 6 j')
    expect(finDuConcours('2026-11-30', new Date('2026-12-06T20:00:00Z'))).toBe('encore 4 h')
    expect(finDuConcours('2026-11-30', new Date('2026-12-08T00:00:00Z'))).toBe('se termine')
    expect(rangFr(1)).toBe('1er')
  })
})
