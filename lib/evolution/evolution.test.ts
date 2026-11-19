import { describe, expect, it } from 'vitest'
import { etatFamilier, phraseFamilier, stadeFamilier } from './familier'
import { deTenue, phraseProchaineTenue, prochaineTenue, tenueDuNiveau, tenueGagnee } from './tenue'
import { CASES_VITRINE, rangerVitrine, type Exploit } from './vitrine'

describe('la tenue suit le niveau', () => {
  it('donne la tenue de chaque palier, jamais en dessous de Recrue', () => {
    expect(tenueDuNiveau(0).cle).toBe('recrue')
    expect(tenueDuNiveau(4).cle).toBe('recrue')
    expect(tenueDuNiveau(5).cle).toBe('apprenti')
    expect(tenueDuNiveau(11).cle).toBe('apprenti')
    expect(tenueDuNiveau(12).cle).toBe('champion')
    expect(tenueDuNiveau(25).cle).toBe('legende')
    expect(tenueDuNiveau(80).cle).toBe('legende')
    expect(tenueDuNiveau(Number.NaN).cle).toBe('recrue')
  })

  it('montre toujours le prochain palier', () => {
    expect(prochaineTenue(9)).toEqual({ tenue: expect.objectContaining({ cle: 'champion' }), niveauxRestants: 3 })
    expect(prochaineTenue(30)).toBeNull()
    expect(phraseProchaineTenue(2)).toBe("Ta tenue d'Apprenti dans 3 niveaux")
    expect(phraseProchaineTenue(11)).toBe('Ta tenue de Champion au prochain niveau')
    expect(phraseProchaineTenue(25)).toBe('Tenue de Légende : la plus haute.')
  })

  it('élide devant une voyelle', () => {
    expect(deTenue('Apprenti')).toBe("d'Apprenti")
    expect(deTenue('Légende')).toBe('de Légende')
  })

  it('fête le passage d’une tenue, une seule fois', () => {
    expect(tenueGagnee(4, 5)?.cle).toBe('apprenti')
    expect(tenueGagnee(5, 6)).toBeNull()
    expect(tenueGagnee(3, 13)?.cle).toBe('champion')
  })
})

describe('le familier suit la série', () => {
  it('éclot au 3e jour et devient adulte à 30', () => {
    expect(stadeFamilier(0)).toBe('oeuf')
    expect(stadeFamilier(2)).toBe('oeuf')
    expect(stadeFamilier(3)).toBe('bebe')
    expect(stadeFamilier(10)).toBe('jeune')
    expect(stadeFamilier(29)).toBe('jeune')
    expect(stadeFamilier(30)).toBe('adulte')
  })

  it('ne recule jamais : une série cassée l’endort', () => {
    const e = etatFamilier(14, 0)
    expect(e.stade).toBe('jeune')
    expect(e.endormi).toBe(true)
    expect(phraseFamilier(e, 'Givre')).toBe('Givre dort. Reviens réviser pour le réveiller')
  })

  it('la série en cours compte même si la meilleure est en retard', () => {
    expect(etatFamilier(0, 4).stade).toBe('bebe')
  })

  it('l’œuf ne dort pas, il attend', () => {
    const e = etatFamilier(1, 0)
    expect(e.endormi).toBe(false)
    expect(e.prochain).toEqual({ stade: 'bebe', nom: 'Bébé', jours: 2 })
    expect(phraseFamilier(e, 'Braise')).toBe('Ton œuf éclot dans 2 jours de série')
    expect(phraseFamilier(etatFamilier(2, 2), 'Braise')).toBe('Ton œuf éclot demain si tu reviens')
  })

  it('dit quand il grandira et quand il a fini', () => {
    expect(phraseFamilier(etatFamilier(9, 9), 'Plume')).toBe('Plume grandit encore dans 1 jour')
    expect(phraseFamilier(etatFamilier(40, 3), 'Plume')).toBe('Plume a atteint sa forme adulte')
  })
})

describe('la vitrine des exploits', () => {
  const t = (gardien: string, le: string): Exploit => ({ type: 'trophee', gardien, nom: gardien, le })

  it('met les gardiens d’abord, du plus récent au plus ancien', () => {
    const { cases } = rangerVitrine([
      { type: 'diplome', matiere: 'Histoire', le: '2026-11-10' },
      t('delta', '2026-10-01'),
      t('plasma', '2026-11-02'),
    ])
    expect(cases.map((c) => (c.exploit.type === 'trophee' ? c.exploit.gardien : c.exploit.type))).toEqual([
      'plasma',
      'delta',
      'diplome',
    ])
    expect(cases[2]).toMatchObject({ rangee: 0, colonne: 2 })
  })

  it('ne garde qu’un fanion (le dernier) et qu’une coupe (la plus longue série)', () => {
    const { cases } = rangerVitrine([
      { type: 'fanion', division: 'Bronze', le: '2026-09-01' },
      { type: 'fanion', division: 'Argent', le: '2026-10-01' },
      { type: 'coupe', jours: 30, le: '2026-10-05' },
      { type: 'coupe', jours: 12, le: '2026-11-05' },
    ])
    expect(cases).toHaveLength(2)
    expect(cases[0].exploit).toMatchObject({ type: 'fanion', division: 'Argent' })
    expect(cases[1].exploit).toMatchObject({ type: 'coupe', jours: 30 })
  })

  it('remplit deux rangées de quatre et compte le reste', () => {
    const beaucoup = Array.from({ length: 11 }, (_, i) => t(`g${i}`, `2026-10-${String(10 + i).padStart(2, '0')}`))
    const { cases, enPlus } = rangerVitrine(beaucoup)
    expect(cases).toHaveLength(CASES_VITRINE)
    expect(cases[7]).toMatchObject({ rangee: 1, colonne: 3 })
    expect(enPlus).toBe(3)
  })

  it('ne touche pas à la liste reçue', () => {
    const liste: Exploit[] = [
      { type: 'fanion', division: 'Bronze', le: '2026-09-01' },
      { type: 'fanion', division: 'Argent', le: '2026-10-01' },
    ]
    rangerVitrine(liste)
    expect(liste).toHaveLength(2)
  })
})
