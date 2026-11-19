import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CINEMATIQUE, MS_AUTO_AVANCE, dureeEcriture } from '@/lib/welcome/cinematique'
import {
  CHAPITRE_IDS,
  CHRONIQUE,
  chapitreAJouer,
  conditionEnMots,
  estOuvert,
  etatChronique,
  jourEnMots,
  nouveauxChapitres,
  prochainVerrouille,
  vusDepuis,
  type EtatJoueur,
} from './chronique'

const DEBUTANT: EtatJoueur = { niveau: 1, gardiensVaincus: 0, aujourdhui: '2026-11-19' }
const VETERAN: EtatJoueur = { niveau: 12, gardiensVaincus: 3, aujourdhui: '2027-06-02' }

describe('le catalogue de la Chronique', () => {
  it('a un chapitre par id, dans l’ordre, numérotés de 1 à N', () => {
    expect(CHRONIQUE.map((c) => c.id)).toEqual([...CHAPITRE_IDS])
    expect(CHRONIQUE.map((c) => c.numero)).toEqual(CHRONIQUE.map((_, i) => i + 1))
  })

  it('chaque chapitre a des tableaux, une lettre complète et une suite interne', () => {
    for (const c of CHRONIQUE) {
      expect(c.tableaux.length).toBeGreaterThanOrEqual(3)
      for (const t of c.tableaux) {
        expect(t.image.startsWith('/images/')).toBe(true)
        expect(t.alt.length).toBeGreaterThan(10)
        expect(t.texte.length).toBeLessThanOrEqual(130)
      }
      expect(c.lettre.corps.length).toBeGreaterThan(0)
      expect(c.lettre.ps.length).toBeGreaterThan(0)
      expect(c.suite.href.startsWith('/')).toBe(true)
    }
  })

  it('chaque phrase finit de s’écrire bien avant l’avance automatique, sans deux mouvements pareils de suite', () => {
    for (const c of CHRONIQUE) {
      c.tableaux.forEach((t, i) => {
        expect(dureeEcriture(t.texte), `${c.id}/${t.id}`).toBeLessThan(MS_AUTO_AVANCE / 2)
        if (i > 0) expect(t.mouvement, `${c.id}/${t.id}`).not.toBe(c.tableaux[i - 1].mouvement)
      })
    }
  })

  it('le prologue est la cinématique d’ouverture et s’ouvre sans condition', () => {
    expect(CINEMATIQUE).toBe(CHRONIQUE[0].tableaux)
    expect(estOuvert(CHRONIQUE[0].condition, DEBUTANT)).toBe(true)
  })

  it('les ids sont recopiés dans le CHECK de chronique_marquer (618)', () => {
    const sql = readFileSync(join(process.cwd(), 'supabase/schema/618_chronique.sql'), 'utf8')
    const bloc = /NOT IN \(([^)]*)\)/.exec(sql)?.[1] ?? ''
    const ids = [...bloc.matchAll(/'([^']+)'/g)].map((m) => m[1])
    expect(ids).toEqual([...CHAPITRE_IDS])
  })

  it('aucun texte ne reproche ni ne fait peur', () => {
    const tout = CHRONIQUE.flatMap((c) => [...c.tableaux.map((t) => t.texte), ...c.lettre.corps, c.lettre.ps]).join(' ')
    expect(tout).not.toMatch(/tu as laissé|tu as oublié|honte|mourir|monstre/i)
  })

  it('n’emploie plus le vocabulaire du premier lore (19/11/2026 au soir)', () => {
    const tout = CHRONIQUE.flatMap((c) => [
      c.titre,
      c.accroche,
      c.suite.libelle,
      c.lettre.titre,
      ...c.tableaux.flatMap((t) => [t.texte, t.alt]),
      ...c.lettre.corps,
      c.lettre.ps,
    ]).join(' ')
    expect(tout).not.toMatch(/l’Oubli|veilleur|pâli|ravive|Aurélande|Grande Bibliothèque/i)
  })

  it('la brume n’est qu’un mystère qui monte : jamais dans le générique, et la saison finit sur elle', () => {
    const texteDe = (i: number) => CHRONIQUE[i].tableaux.map((t) => t.texte).join(' ')
    expect(texteDe(0)).not.toMatch(/brume/i)
    const fin = CHRONIQUE[CHRONIQUE.length - 1]
    expect(fin.tableaux[fin.tableaux.length - 1].texte).toMatch(/brume/i)
    expect(fin.lettre.ps).toMatch(/saison prochaine/i)
  })
})

describe('l’ouverture des chapitres', () => {
  it('un débutant n’a que le prologue', () => {
    const etat = etatChronique(DEBUTANT, new Set())
    expect(etat.map((c) => c.statut)).toEqual(['nouveau', 'verrouille', 'verrouille', 'verrouille', 'verrouille'])
    expect(chapitreAJouer(DEBUTANT, new Set())?.id).toBe('page-blanche')
    expect(nouveauxChapitres(DEBUTANT, new Set())).toBe(1)
  })

  it('un chapitre vu n’est plus à jouer ; le suivant ouvert prend sa place', () => {
    const niv4 = { ...DEBUTANT, niveau: 4 }
    expect(chapitreAJouer(niv4, new Set(['page-blanche']))?.id).toBe('ailes')
    expect(chapitreAJouer(niv4, new Set(['page-blanche', 'ailes']))).toBeNull()
  })

  it('les ruines demandent le niveau 9 ET un gardien vaincu', () => {
    const ruines = CHRONIQUE.find((c) => c.id === 'ruines')!
    expect(estOuvert(ruines.condition, { ...DEBUTANT, niveau: 9 })).toBe(false)
    expect(estOuvert(ruines.condition, { ...DEBUTANT, niveau: 9, gardiensVaincus: 1 })).toBe(true)
  })

  it('le dernier chapitre attend sa date', () => {
    const nuit = CHRONIQUE.find((c) => c.id === 'nuit')!
    expect(estOuvert(nuit.condition, { ...VETERAN, aujourdhui: '2027-05-31' })).toBe(false)
    expect(estOuvert(nuit.condition, VETERAN)).toBe(true)
  })

  it('un vétéran a tout ouvert', () => {
    expect(etatChronique(VETERAN, new Set(CHAPITRE_IDS)).every((c) => c.statut === 'vu')).toBe(true)
  })

  it('le prochain verrouillé est le teaser', () => {
    expect(prochainVerrouille(DEBUTANT, new Set())?.chapitre.id).toBe('ailes')
  })
})

describe('la condition en mots', () => {
  it('ne dit que ce qui manque', () => {
    expect(conditionEnMots({ niveau: 9, gardiensVaincus: 1 }, { ...DEBUTANT, niveau: 9 })).toBe('Après ton premier gardien vaincu')
    expect(conditionEnMots({ niveau: 9, gardiensVaincus: 1 }, DEBUTANT)).toBe('Au niveau 9, après ton premier gardien vaincu')
    expect(conditionEnMots({ niveau: 4 }, { ...DEBUTANT, niveau: 5 })).toBe('')
  })

  it('écrit la date en français', () => {
    expect(jourEnMots('2027-06-01')).toBe('le 1er juin')
    expect(jourEnMots('2027-03-12')).toBe('le 12 mars')
    expect(conditionEnMots({ depuis: '2027-06-01' }, DEBUTANT)).toBe('Le 1er juin')
  })
})

describe('les vus relus sans rien croire', () => {
  it('accepte les ids seuls et les lignes de ma_chronique, rejette le reste', () => {
    expect([...vusDepuis(['ailes', { chapitre: 'nuit' }, 'pirate', 42, null])]).toEqual(['ailes', 'nuit'])
    expect(vusDepuis('ailes').size).toBe(0)
  })
})
