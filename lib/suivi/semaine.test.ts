import { describe, expect, it } from 'vitest'
import { joursActifsSemaine, semaineEnCours, tempsDeuxSemaines } from './semaine'

// Le 2026-11-11 est un mercredi.
const MERCREDI = '2026-11-11'

describe('semaineEnCours', () => {
  it('rend sept jours du lundi au dimanche', () => {
    const jours = semaineEnCours(new Set(), MERCREDI)
    expect(jours.map((j) => j.cle)).toEqual([
      '2026-11-09', '2026-11-10', '2026-11-11', '2026-11-12', '2026-11-13', '2026-11-14', '2026-11-15',
    ])
    expect(jours.map((j) => j.initiale).join('')).toBe('LMMJVSD')
  })

  it('marque aujourd’hui, les jours actifs et les jours à venir', () => {
    const jours = semaineEnCours(new Set(['2026-11-09', '2026-11-11', '2026-11-02']), MERCREDI)
    expect(jours.filter((j) => j.actif).map((j) => j.cle)).toEqual(['2026-11-09', '2026-11-11'])
    expect(jours.find((j) => j.aujourdhui)?.cle).toBe(MERCREDI)
    expect(jours.filter((j) => j.futur)).toHaveLength(4)
    expect(joursActifsSemaine(jours)).toBe(2)
  })

  it('commence au lundi même un dimanche', () => {
    expect(semaineEnCours(new Set(), '2026-11-15')[0].cle).toBe('2026-11-09')
  })
})

describe('tempsDeuxSemaines', () => {
  it('sépare la semaine en cours de la précédente', () => {
    const journal = [
      { day: '2026-11-09', seconds: 600 },
      { day: '2026-11-11', seconds: 1200 },
      { day: '2026-11-08', seconds: 300 },
      { day: '2026-11-02', seconds: 100 },
      { day: '2026-11-01', seconds: 999 }, // il y a deux semaines : ignoré
    ]
    expect(tempsDeuxSemaines(journal, MERCREDI)).toEqual({ cetteSemaine: 1800, semaineDerniere: 400 })
  })

  it('ignore les valeurs illisibles', () => {
    expect(tempsDeuxSemaines([{ day: MERCREDI, seconds: Number.NaN }], MERCREDI).cetteSemaine).toBe(0)
  })
})
