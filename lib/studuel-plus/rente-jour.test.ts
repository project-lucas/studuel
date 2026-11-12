import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  FICHES_PAR_SEMAINE_JOUR,
  GEMMES_FONTAINE_MAX,
  GEMMES_FONTAINE_MIN,
  RENTE_JOUR_GEMMES,
  RENTE_JOUR_SEMAINE,
  bourseAOuvrir,
  compteAffiche,
  lireEtatRenteJour,
  nombreGemmesFontaine,
  passageVersCompteur,
  repartirGemmes,
  trajetsFontaine,
} from './rente-jour'

const SQL = readFileSync(join(process.cwd(), 'supabase/schema/616_rente_du_jour.sql'), 'utf8')

describe('la rente du jour', () => {
  it('verse le même montant que la base (rente_jour_montant, 616)', () => {
    const m = SQL.match(/rente_jour_montant\(\)\s*RETURNS INTEGER[\s\S]*?\$\$ SELECT (\d+) \$\$/)
    expect(m).not.toBeNull()
    expect(Number(m?.[1])).toBe(RENTE_JOUR_GEMMES)
  })

  it('rapporte environ deux fiches par semaine', () => {
    expect(RENTE_JOUR_SEMAINE).toBe(RENTE_JOUR_GEMMES * 7)
    expect(FICHES_PAR_SEMAINE_JOUR).toBe(Math.floor(RENTE_JOUR_SEMAINE / 30))
  })

  it('lit l’état rendu par rente_jour_etat()', () => {
    expect(
      lireEtatRenteJour({ abonne: true, jour: '2026-11-11', recue: false, montant: 9, restants: 23, total: 90 }),
    ).toEqual({ abonne: true, jour: '2026-11-11', recue: false, montant: 9, restants: 23, total: 90 })
    expect(lireEtatRenteJour({ abonne: true, jour: '2026-11-11', montant: 9, restants: null })?.restants).toBeNull()
    expect(lireEtatRenteJour({ abonne: true, jour: 'demain' })).toBeNull()
    expect(lireEtatRenteJour(null)).toBeNull()
    expect(lireEtatRenteJour({ jour: '2026-11-11', restants: -3 })?.restants).toBeNull()
  })

  it('n’ouvre la bourse qu’à un abonné qui n’a pas encore reçu sa rente', () => {
    const base = { abonne: true, jour: '2026-11-11', recue: false, montant: 9, restants: null, total: 0 }
    expect(bourseAOuvrir(base)).toBe(true)
    expect(bourseAOuvrir({ ...base, recue: true })).toBe(false)
    expect(bourseAOuvrir({ ...base, abonne: false })).toBe(false)
    expect(bourseAOuvrir({ ...base, montant: 0 })).toBe(false)
    expect(bourseAOuvrir(null)).toBe(false)
  })

})

describe('la fontaine de gemmes', () => {
  it('dessine assez de gemmes pour « plein », jamais trop', () => {
    expect(nombreGemmesFontaine(1)).toBe(GEMMES_FONTAINE_MIN)
    expect(nombreGemmesFontaine(9)).toBe(9)
    expect(nombreGemmesFontaine(500)).toBe(GEMMES_FONTAINE_MAX)
    expect(nombreGemmesFontaine(Number.NaN)).toBe(GEMMES_FONTAINE_MIN)
  })

  it('lance une gerbe reproductible, en éventail, vers le haut', () => {
    const a = trajetsFontaine(9, 160)
    expect(a).toEqual(trajetsFontaine(9, 160))
    expect(a).toHaveLength(9)
    for (const t of a) {
      expect(t.sommetY).toBeLessThan(0)
      expect(t.finY).toBeLessThan(80)
      expect(t.sommetY).toBeLessThan(t.finY)
      expect(Math.abs(t.finX)).toBeLessThanOrEqual(160)
      expect(t.echelle).toBeGreaterThanOrEqual(0.7)
      expect(t.echelle).toBeLessThanOrEqual(1.1)
    }
    // De gauche à droite : la première part à gauche, la dernière à droite.
    expect(a[0].finX).toBeLessThan(0)
    expect(a[a.length - 1].finX).toBeGreaterThan(0)
  })

  it('partage le montant entre les gemmes dessinées, sans en perdre une', () => {
    expect(repartirGemmes(9, 9)).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 1])
    expect(repartirGemmes(20, 9).reduce((a, b) => a + b, 0)).toBe(20)
    expect(repartirGemmes(20, 9)[0]).toBe(3)
    expect(repartirGemmes(4, 6)).toEqual([1, 1, 1, 1, 0, 0])
    expect(repartirGemmes(Number.NaN, 3)).toEqual([0, 0, 0])
  })

  it('passe au-dessus de la ligne droite en filant vers le compteur', () => {
    const sommet = { x: 0, y: -150 }
    const cible = { x: 160, y: -260 }
    const p = passageVersCompteur(sommet, cible)
    expect(p.x).toBeGreaterThan(sommet.x)
    expect(p.x).toBeLessThan(cible.x)
    const surLaDroite = sommet.y + ((cible.y - sommet.y) * (p.x - sommet.x)) / (cible.x - sommet.x)
    expect(p.y).toBeLessThan(surLaDroite)
  })

  it('compte jusqu’au montant sans le dépasser', () => {
    expect(compteAffiche(0, 9)).toBe(0)
    expect(compteAffiche(1, 9)).toBe(9)
    expect(compteAffiche(2, 9)).toBe(9)
    expect(compteAffiche(0.5, 9)).toBeGreaterThan(4)
  })
})
