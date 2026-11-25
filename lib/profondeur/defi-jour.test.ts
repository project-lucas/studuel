import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { bossById } from '@/lib/bosses'
import {
  GEMMES_DE_SERIE,
  REGLES_DU_DEFI,
  SERIE_DU_DEFI,
  bonusParfaitDuJour,
  butinDeLEtoileDuJour,
  familleDuJour,
  generateur,
  graine,
  graineDeLaGrille,
  joursAvantGemmes,
  normaliserDefiJour,
  numeroDuJour,
  profDuJour,
  tirerEnCommun,
} from './defi-jour'
import { FAMILLES, estObjet } from './objets'
import { apresReponse, debutCombat, issueCombat } from './gardiens'
import {
  MUTATEURS,
  appliquerMutateur,
  joursAvantMutateur,
  lundiDe,
  mutateurDeLaSemaine,
  numeroDeSemaine,
} from './mutateur'

const SQL = readFileSync(join(process.cwd(), 'supabase/schema/638_defi_du_jour.sql'), 'utf8')

describe('le défi du jour', () => {
  it('le jour donne un prof et une famille, les mêmes pour tous', () => {
    expect(numeroDuJour('1970-01-01')).toBe(0)
    expect(numeroDuJour('1970-01-08')).toBe(7)
    expect(numeroDuJour('pas un jour')).toBe(0)
    expect(familleDuJour('1970-01-01')).toBe(FAMILLES[0])
    expect(familleDuJour('1970-01-08')).toBe(FAMILLES[1])
    for (const jour of ['2026-11-25', '2026-11-26', '2027-02-28', '2028-02-29']) {
      expect(bossById(profDuJour(jour)), jour).toBeTruthy()
    }
    expect(profDuJour('2026-11-25')).not.toBe(profDuJour('2026-11-26'))
  })

  it('dix bonnes réponses suffisent, trois erreurs perdent', () => {
    let etat = debutCombat(REGLES_DU_DEFI)
    for (let i = 0; i < 9; i++) etat = apresReponse(etat, REGLES_DU_DEFI, true, 0).etat
    expect(issueCombat(etat)).toBeNull()
    etat = apresReponse(etat, REGLES_DU_DEFI, true, 0).etat
    expect(issueCombat(etat)).toBe('won')
    let perdu = debutCombat(REGLES_DU_DEFI)
    for (let i = 0; i < 3; i++) perdu = apresReponse(perdu, REGLES_DU_DEFI, false, 0).etat
    expect(issueCombat(perdu)).toBe('lost')
  })

  it('le butin est fait d’objets du sac', () => {
    for (const jour of ['2026-11-25', '2026-11-26', '2026-11-27', '2026-11-28', '2026-11-29', '2026-11-30']) {
      for (const l of [...butinDeLEtoileDuJour(jour), bonusParfaitDuJour(jour)]) {
        expect(estObjet(l.objet), `${jour} ${l.objet}`).toBe(true)
        expect(l.quantite).toBeGreaterThan(0)
      }
    }
  })

  it('la grille est la même pour toute la classe, quel que soit l’ordre d’arrivée', () => {
    const liste = Array.from({ length: 40 }, (_, i) => ({ id: `q${String(i).padStart(2, '0')}` }))
    const g = graineDeLaGrille('2026-11-25', '3e')
    const a = tirerEnCommun(liste, 10, (x) => x.id, g)
    const b = tirerEnCommun([...liste].reverse(), 10, (x) => x.id, g)
    expect(a).toEqual(b)
    expect(new Set(a.map((x) => x.id)).size).toBe(10)
    expect(tirerEnCommun(liste, 10, (x) => x.id, graineDeLaGrille('2026-11-26', '3e'))).not.toEqual(a)
    expect(tirerEnCommun(liste, 10, (x) => x.id, graineDeLaGrille('2026-11-25', '4e'))).not.toEqual(a)
    expect(tirerEnCommun(liste, 99, (x) => x.id, g)).toHaveLength(40)
    expect(tirerEnCommun([], 5, (x: { id: string }) => x.id, g)).toEqual([])
  })

  it('le générateur est déterministe et reste dans [0, 1[', () => {
    const a = generateur(graine('x'))
    const b = generateur(graine('x'))
    for (let i = 0; i < 200; i++) {
      const v = a()
      expect(v).toBe(b())
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
    expect(graine('a')).not.toBe(graine('b'))
  })

  it('revalide l’état rendu par la base', () => {
    expect(normaliserDefiJour(null)).toBeNull()
    expect(normaliserDefiJour({ jour: 'demain' })).toBeNull()
    expect(normaliserDefiJour({ jour: '2026-11-25', etoiles: 9, serie: -2, joueurs: 4, parfaits: 12 })).toEqual({
      jour: '2026-11-25',
      etoiles: 3,
      serie: 0,
      joueurs: 4,
      parfaits: 4,
    })
  })

  it('compte les jours avant les gemmes de série', () => {
    const base = { jour: '2026-11-25', joueurs: 0, parfaits: 0 }
    expect(joursAvantGemmes({ ...base, etoiles: 0, serie: 0 })).toBe(7)
    expect(joursAvantGemmes({ ...base, etoiles: 0, serie: 6 })).toBe(1)
    expect(joursAvantGemmes({ ...base, etoiles: 1, serie: 7 })).toBe(7)
    expect(joursAvantGemmes({ ...base, etoiles: 2, serie: 3 })).toBe(4)
  })

  it('la migration 638 tient le même barème', () => {
    expect(SQL).toContain('3 * v_neuves')
    expect(SQL).toContain('5 * v_neuves')
    expect(SQL).toContain(`v_serie % ${SERIE_DU_DEFI} = 0`)
    expect(SQL).toMatch(new RegExp(`to_char\\(v_jour, 'YYYY-MM-DD'\\), ${GEMMES_DE_SERIE}\\)`))
    expect(SQL).toContain("(v_jour - DATE '1970-01-01') % 6")
    expect(butinDeLEtoileDuJour('2026-11-25').map((l) => l.quantite)).toEqual([3, 5])
    expect(SQL).toContain('ON DELETE CASCADE')
  })
})

describe('le mutateur de la semaine', () => {
  it('la semaine commence le lundi', () => {
    expect(lundiDe('2026-11-25')).toBe('2026-11-23')
    expect(lundiDe('2026-11-23')).toBe('2026-11-23')
    expect(lundiDe('2026-11-29')).toBe('2026-11-23')
    expect(lundiDe('2026-11-30')).toBe('2026-11-30')
    expect(lundiDe('n’importe quoi')).toBe('')
  })

  it('un mutateur par semaine, qui change le lundi', () => {
    expect(mutateurDeLaSemaine('2026-11-23')).toBe(mutateurDeLaSemaine('2026-11-29'))
    expect(mutateurDeLaSemaine('2026-11-30')).not.toBe(mutateurDeLaSemaine('2026-11-29'))
    expect(numeroDeSemaine('2026-11-30') - numeroDeSemaine('2026-11-23')).toBe(1)
    const vus = new Set<string>()
    for (let s = 0; s < MUTATEURS.length; s++) {
      const d = new Date(Date.UTC(2026, 10, 23 + 7 * s)).toISOString().slice(0, 10)
      vus.add(mutateurDeLaSemaine(d).id)
    }
    expect(vus.size).toBe(MUTATEURS.length)
    expect(joursAvantMutateur('2026-11-23')).toBe(7)
    expect(joursAvantMutateur('2026-11-29')).toBe(1)
  })

  it('chaque mutateur change la règle sans la casser', () => {
    const base = { pv: 1000, coeurs: 3, attaque: 100, critique: 50, premiereErreurOfferte: false, libelle: 'Rang I' }
    expect(appliquerMutateur(base, null)).toBe(base)
    for (const m of MUTATEURS) {
      const r = appliquerMutateur(base, m)
      expect(r, m.id).not.toEqual(base)
      expect(r.coeurs).toBeGreaterThanOrEqual(2)
      expect(r.attaque).toBeGreaterThan(0)
      expect(r.pv).toBeGreaterThan(0)
      expect(r.critique).toBeLessThanOrEqual(1000)
      expect(r.libelle).toBe(base.libelle)
      expect(m.effet.length).toBeGreaterThan(10)
    }
    expect(base.coeurs).toBe(3)
    expect(appliquerMutateur({ ...base, coeurs: 2 }, MUTATEURS[0]).coeurs).toBe(2)
  })
})
