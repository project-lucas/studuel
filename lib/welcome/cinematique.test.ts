import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import path from 'node:path'
import {
  CINEMATIQUE,
  MS_APPARITION_MOT,
  MS_AUTO_AVANCE,
  MS_MOUVEMENT,
  MS_PAR_MOT,
  dureeEcriture,
  indexDepuisParametre,
  mots,
} from './cinematique'

describe('la cinématique d’ouverture', () => {
  // C'est le PROLOGUE DE LA CHRONIQUE (lib/lore/chronique), revu le 19/11/2026
  // au soir : cinq tableaux — l'arrivée des élèves, le duel, les profs, Marcel,
  // l'entrée de l'élève.
  it('a cinq tableaux, un id chacun, et s’ouvre sur l’arrivée des élèves', () => {
    expect(CINEMATIQUE).toHaveLength(5)
    expect(new Set(CINEMATIQUE.map((t) => t.id)).size).toBe(5)
    expect(CINEMATIQUE[0].id).toBe('arrivee')
  })

  it('a ses images livrées sur le disque', () => {
    for (const t of CINEMATIQUE) {
      expect(existsSync(path.join(process.cwd(), 'public', t.image)), t.image).toBe(true)
    }
  })

  it('a un texte et une description d’image non vides sur chaque tableau', () => {
    for (const t of CINEMATIQUE) {
      expect(t.texte.trim().length).toBeGreaterThan(0)
      expect(t.alt.trim().length).toBeGreaterThan(0)
    }
  })

  it('ne répète jamais le même mouvement de caméra deux tableaux de suite', () => {
    for (let i = 1; i < CINEMATIQUE.length; i++) {
      expect(CINEMATIQUE[i].mouvement).not.toBe(CINEMATIQUE[i - 1].mouvement)
    }
  })

  it('dit la promesse du jeu avant de présenter Marcel, sans médaillon en double', () => {
    const promesse = CINEMATIQUE.findIndex((t) => t.texte.includes('On se bat avec ce qu’on sait'))
    const marcel = CINEMATIQUE.findIndex((t) => t.id === 'marcel')
    expect(promesse).toBeGreaterThan(0)
    expect(marcel).toBeGreaterThan(promesse)
    expect(CINEMATIQUE[marcel].texte).toContain('Marcel')
    expect(CINEMATIQUE[marcel].voix).toBeNull()
  })

  it('finit en parlant à l’élève, sans question administrative', () => {
    const fin = CINEMATIQUE[CINEMATIQUE.length - 1].texte
    expect(fin).toContain('recrue')
    expect(fin).not.toMatch(/classe/i)
  })

  it('n’emploie plus le vocabulaire du premier lore (brume, pages, veilleurs)', () => {
    const tout = CINEMATIQUE.map((t) => t.texte).join(' ')
    expect(tout).not.toMatch(/Oubli|brume|veilleur|pâli|ravive|Aurélande/i)
  })

  it('finit d’écrire chaque phrase bien avant l’avance automatique', () => {
    for (const t of CINEMATIQUE) {
      // Au moins la moitié du tableau reste pour LIRE la phrase finie.
      expect(dureeEcriture(t.texte)).toBeLessThan(MS_AUTO_AVANCE / 2)
    }
    expect(MS_MOUVEMENT).toBeGreaterThan(MS_AUTO_AVANCE)
  })

  it('mots() découpe sur les blancs et ignore les vides', () => {
    expect(mots('Moi, c’est  Marcel. ')).toEqual(['Moi,', 'c’est', 'Marcel.'])
    expect(mots('')).toEqual([])
    expect(mots('   ')).toEqual([])
  })

  it('dureeEcriture() = le dernier mot commence après (n − 1) × 70 ms et finit d’apparaître', () => {
    expect(dureeEcriture('')).toBe(0)
    expect(dureeEcriture('Un')).toBe(MS_APPARITION_MOT)
    expect(dureeEcriture('Un deux trois')).toBe(2 * MS_PAR_MOT + MS_APPARITION_MOT)
  })

  it('indexDepuisParametre() : ?tableau=3 ouvre le troisième, le reste ouvre le premier', () => {
    expect(indexDepuisParametre('3')).toBe(2)
    expect(indexDepuisParametre('1')).toBe(0)
    expect(indexDepuisParametre('5')).toBe(4)
    expect(indexDepuisParametre('6')).toBe(0)
    expect(indexDepuisParametre('0')).toBe(0)
    expect(indexDepuisParametre('-2')).toBe(0)
    expect(indexDepuisParametre('abc')).toBe(0)
    expect(indexDepuisParametre(undefined)).toBe(0)
    expect(indexDepuisParametre(['3'])).toBe(0)
  })
})
