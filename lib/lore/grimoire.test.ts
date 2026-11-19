import { describe, expect, it } from 'vitest'
import { ALL_BOSSES, bossById } from '@/lib/bosses'
import { GRIMOIRE, grimoireDe } from './grimoire'

describe('le grimoire des gardiens', () => {
  it('chaque page désigne un gardien qui existe, une seule fois', () => {
    const ids = GRIMOIRE.map((p) => p.bossId)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(bossById(id), id).toBeDefined()
  })

  it('chaque gardien du catalogue a sa page', () => {
    const ids = new Set(GRIMOIRE.map((p) => p.bossId))
    for (const b of ALL_BOSSES) expect(ids.has(b.id), b.id).toBe(true)
  })

  it('une page est ouverte seulement si le gardien a été vaincu, et passe devant', () => {
    const g = grimoireDe(new Set(['imperator']))
    expect(g[0].boss.id).toBe('imperator')
    expect(g[0].ouverte).toBe(true)
    expect(g.slice(1).every((e) => !e.ouverte)).toBe(true)
  })

  it('les textes restent courts', () => {
    for (const p of GRIMOIRE) {
      expect(p.recit.length, p.bossId).toBeLessThanOrEqual(170)
      expect(p.pourLeBattre.length, p.bossId).toBeLessThanOrEqual(130)
    }
  })

  it('ne parle plus de l’Oubli : chaque page dit comment battre le prof', () => {
    for (const p of GRIMOIRE) {
      expect(`${p.peuple} ${p.aile} ${p.recit} ${p.pourLeBattre}`, p.bossId).not.toMatch(/l’Oubli|brume|veilleur|pâli|ravive|Bibliothèque/i)
      expect(p.pourLeBattre.length, p.bossId).toBeGreaterThan(30)
    }
  })
})
