import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  coffreDuPalier,
  joursAvantPalier,
  matieresProposees,
  libelleEtage,
  normaliserTour,
  palierDeLEtage,
  palierOuvertLe,
  repartirChapitres,
} from './tour'

const S656 = readFileSync(join(process.cwd(), 'supabase/schema/656_tour_matiere_du_mois.sql'), 'utf8')

describe('les paliers de la semaine (miroir de la 656)', () => {
  it('trois paliers de quatre étages, ouverts les 1er, 8 et 15', () => {
    expect([1, 4, 5, 8, 9, 12].map(palierDeLEtage)).toEqual([1, 1, 2, 2, 3, 3])
    expect(palierOuvertLe(1, '2026-12-01')).toBe(true)
    expect(palierOuvertLe(2, '2026-12-07')).toBe(false)
    expect(palierOuvertLe(2, '2026-12-08')).toBe(true)
    expect(palierOuvertLe(3, '2026-12-14')).toBe(false)
    expect(palierOuvertLe(3, '2026-12-15')).toBe(true)
    expect(joursAvantPalier(2, '2026-12-03')).toBe(5)
    expect(joursAvantPalier(1, '2026-12-03')).toBe(0)
    expect(S656).toContain('IF v_jour < 1 + 7 * (v_palier - 1) THEN')
  })

  it('le coffre d’un palier parfait', () => {
    expect(coffreDuPalier(1)).toEqual({ relique: 4, gemmes: 5 })
    expect(coffreDuPalier(3)).toEqual({ relique: 5, gemmes: 5 })
    expect(S656).toContain('v_rarete := CASE WHEN p_palier >= 3 THEN 5 ELSE 4 END;')
    expect(S656).toContain("public.profondeur_gemmes(v_user, 'tour', v_mois || ':' || (4 * p_palier), 5)")
  })
})

describe('normaliserTour avec la 656', () => {
  const etat = (over: Record<string, unknown> = {}) =>
    normaliserTour({
      version: 2,
      mois: '2026-12',
      jour: '2026-12-03',
      matiere: 'maths',
      changements: 0,
      coffres: [1],
      etages: [1, 2, 3, 4].map((etage) => ({ etage, etoiles: 3 })),
      ...over,
    })!

  it('ferme le palier dont la semaine n’est pas venue, même étage précédent réussi', () => {
    const t = etat()
    expect(t.v2).toBe(true)
    expect(t.matiere).toBe('maths')
    expect(t.etages[4].ouvert).toBe(false)
    expect(t.paliers[1]).toMatchObject({ ouvert: false, joursAvant: 5 })
    expect(t.paliers[0]).toMatchObject({ parfait: true, parfaits: 4, coffreOuvert: true })
    expect(t.courant).toBe(4)
  })

  it('le 8, le palier 2 s’ouvre', () => {
    expect(etat({ jour: '2026-12-08' }).etages[4].ouvert).toBe(true)
  })

  it('sans la 656 : la Tour d’avant, aucun palier fermé', () => {
    const t = normaliserTour({ mois: '2026-12', etages: [{ etage: 4, etoiles: 1 }, { etage: 1, etoiles: 1 }, { etage: 2, etoiles: 1 }, { etage: 3, etoiles: 1 }] })!
    expect(t.v2).toBe(false)
    expect(t.matiere).toBeNull()
    expect(t.etages[4].ouvert).toBe(true)
  })
})

describe('repartirChapitres', () => {
  it('beaucoup de chapitres : onze tranches qui se suivent, le 12e reprend tout', () => {
    const c = Array.from({ length: 22 }, (_, i) => i)
    const t = repartirChapitres(c)
    expect(t).toHaveLength(12)
    expect(t[0]).toEqual([0, 1])
    expect(t[10]).toEqual([20, 21])
    expect(t.slice(0, 11).flat()).toEqual(c)
    expect(t[11]).toEqual(c)
  })

  it('peu de chapitres : chaque étage en a au moins un, dans l’ordre', () => {
    const t = repartirChapitres(['a', 'b', 'c'])
    expect(t.every((x) => x.length >= 1)).toBe(true)
    expect(t[0]).toEqual(['a'])
    expect(t[10]).toEqual(['c'])
    expect(t[11]).toEqual(['a', 'b', 'c'])
  })

  it('aucun chapitre : douze étages vides', () => {
    expect(repartirChapitres([]).every((x) => x.length === 0)).toBe(true)
  })
})

describe('matieresProposees', () => {
  const matieres = [
    { id: 'm', slug: 'maths', name: 'Mathématiques' },
    { id: 'a', slug: 'anglais', name: 'Anglais' },
    { id: 'l', slug: 'latin', name: 'Latin' },
  ]
  const chap = (subject_id: string, n: number) => Array.from({ length: n }, () => ({ subject_id }))
  const jouables = [...chap('m', 9), ...chap('a', 4), ...chap('l', 2)]

  it('garde les matières assez garnies, par ordre alphabétique', () => {
    expect(matieresProposees(matieres, jouables, null)).toEqual([
      { slug: 'anglais', nom: 'Anglais', nbChapitres: 4 },
      { slug: 'maths', nom: 'Mathématiques', nbChapitres: 9 },
    ])
  })

  it('se réduit aux matières suivies, sauf si aucune ne reste', () => {
    expect(matieresProposees(matieres, jouables, ['maths', 'latin']).map((m) => m.slug)).toEqual(['maths'])
    expect(matieresProposees(matieres, jouables, ['latin']).map((m) => m.slug)).toEqual(['anglais', 'maths'])
  })
})

describe('libelleEtage', () => {
  it('un chapitre, plusieurs, le Proviseur', () => {
    expect(libelleEtage(1, ['Fractions'])).toBe('Fractions')
    expect(libelleEtage(2, ['Fractions', 'Équations', 'Puissances'])).toBe('Fractions + 2')
    expect(libelleEtage(12, ['a', 'b'])).toBe('Tout le programme du mois')
  })
})
