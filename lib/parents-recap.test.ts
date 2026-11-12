import { describe, expect, it } from 'vitest'
import type { ChildDashboard } from '@/lib/parents'
import {
  chiffresCles,
  historiqueDeRepli,
  jourLisible,
  lignesRecap,
  lireHistorique,
  lundiDeCle,
  plageSemaine,
  tendance,
} from '@/lib/parents-recap'

const TODAY = '2026-11-11' // un mercredi

const dashboard = (extra: Partial<ChildDashboard> = {}): ChildDashboard => ({
  full_name: 'Léa',
  work_seconds: 9 * 3600,
  week_seconds: 0,
  week_active_days: 0,
  active_days: [],
  sessions_total: 10,
  sessions_7: 2,
  avg_ratio: 0.7,
  per_subject: [
    { subject: 'Anglais', ratio: 0.7, attempts: 3 },
    { subject: 'Mathématiques', ratio: 0.5, attempts: 8 },
  ],
  ...extra,
})

const brut = {
  record_jour: { day: '2026-10-21', seconds: 3120 },
  semaines: [
    { start: '2026-10-26', seconds: 3600, active_days: 3, meilleur_jour: null, focus: null },
    {
      start: '2026-11-09',
      seconds: 4920,
      active_days: 2,
      meilleur_jour: { day: '2026-11-10', seconds: 3000 },
      focus: { subject: 'Mathématiques', quiz: 5 },
    },
    { start: '2026-11-02', seconds: 2400, active_days: 4, meilleur_jour: null, focus: { subject: 'SVT', quiz: 2 } },
  ],
}

describe('dates', () => {
  it('trouve le lundi de la semaine', () => {
    expect(lundiDeCle(TODAY)).toBe('2026-11-09')
    expect(lundiDeCle('2026-11-09')).toBe('2026-11-09')
    expect(lundiDeCle('2026-11-15')).toBe('2026-11-09')
  })
  it('écrit un jour et une semaine', () => {
    expect(jourLisible('2026-11-10')).toBe('mardi 10 nov.')
    expect(plageSemaine('2026-11-09')).toBe('9 – 15 nov.')
    expect(plageSemaine('2026-10-26')).toBe('26 oct. – 1 nov.')
  })
})

describe('lireHistorique', () => {
  it('trie de la plus récente à la plus ancienne', () => {
    const h = lireHistorique(brut)
    expect(h?.semaines.map((s) => s.start)).toEqual(['2026-11-09', '2026-11-02', '2026-10-26'])
    expect(h?.complet).toBe(true)
  })
  it('rejette un JSON illisible', () => {
    expect(lireHistorique(null)).toBeNull()
    expect(lireHistorique({ semaines: 'x' })).toBeNull()
  })
  it('ignore une ligne sans date et un focus vide', () => {
    const h = lireHistorique({ semaines: [{ start: 'x' }, { start: '2026-11-09', seconds: 60, focus: { subject: '', quiz: 1 } }] })
    expect(h?.semaines).toHaveLength(1)
    expect(h?.semaines[0].focus).toBeNull()
  })
})

describe('chiffresCles', () => {
  it('lit la semaine en cours, son focus et le record', () => {
    const c = chiffresCles(dashboard(), lireHistorique(brut)!, TODAY)
    expect(c.totalSeconds).toBe(9 * 3600)
    expect(c.semaineSeconds).toBe(4920)
    expect(c.joursSemaine).toBe(2)
    expect(c.focus).toEqual({ matiere: 'Mathématiques', detail: '5 quiz cette semaine' })
    expect(c.record).toEqual({ seconds: 3120, jour: 'mercredi 21 oct.' })
  })
  it('sans la 612, se replie sur la matière la plus travaillée et sans record', () => {
    const h = historiqueDeRepli(dashboard({ weeks: [{ start: '2026-11-09', seconds: 600, active_days: 1 }] }))
    const c = chiffresCles(dashboard(), h, TODAY)
    expect(c.focus).toEqual({ matiere: 'Mathématiques', detail: 'La plus travaillée' })
    expect(c.record).toBeNull()
    expect(c.semaineSeconds).toBe(600)
  })
  it('une semaine sans travail vaut zéro', () => {
    const h = lireHistorique({ semaines: [{ start: '2026-11-02', seconds: 600 }] })!
    expect(chiffresCles(dashboard(), h, TODAY).semaineSeconds).toBe(0)
  })
})

describe('tendance', () => {
  it('ne donne pas de sens au bruit', () => {
    expect(tendance(1000, 950)).toBe('stable')
    expect(tendance(2000, 1000)).toBe('hausse')
    expect(tendance(500, 1000)).toBe('baisse')
    expect(tendance(500, 0)).toBe('hausse')
    expect(tendance(0, 0)).toBeNull()
    expect(tendance(500, null)).toBeNull()
  })
})

describe('lignesRecap', () => {
  it('une ligne par semaine, sans tendance pour la semaine en cours', () => {
    const lignes = lignesRecap(lireHistorique(brut)!, TODAY)
    expect(lignes.map((l) => l.libelle)).toEqual(['Cette semaine', 'Semaine dernière', 'Semaine du 26 oct.'])
    expect(lignes[0].tendance).toBeNull()
    expect(lignes[0].duree).toBe('1 h 22')
    expect(lignes[1].tendance).toBe('baisse')
    expect(lignes[1].focus).toBe('SVT')
    expect(lignes[2].tendance).toBeNull()
  })
  it('une semaine vide s’écrit d’un tiret', () => {
    const lignes = lignesRecap(lireHistorique({ semaines: [{ start: '2026-11-02', seconds: 0 }] })!, TODAY)
    expect(lignes[0].duree).toBe('—')
    expect(lignes[0].vide).toBe(true)
  })
})
