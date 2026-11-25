import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Chapter, Subject } from '@/lib/types'
import {
  MATIERE_MAX,
  OBJETS_D_ETUDE,
  PLAFOND_LIGNES,
  TITRE_MAX,
  avancee,
  bilan,
  examenDuTableau,
  lignesParDefaut,
  matieresFixes,
  nettoyer,
  nomDuDegre,
  normaliserTableau,
  sections,
  type Ligne,
} from './tableau-revision'

const SQL = readFileSync(join(process.cwd(), 'supabase/schema/630_tableau_revision.sql'), 'utf8')

function ligne(p: Partial<Ligne> & { id: string }): Ligne {
  return { matiere: 'Maths', matierePosition: 0, titre: 't', maitrise: 0, position: 0, chapterId: null, ...p }
}

const matiere = (slug: string, name: string, extra: Partial<Subject> = {}): Subject => ({
  id: `id-${slug}`,
  slug,
  name,
  icon: '',
  color: '',
  category: 'tronc' as Subject['category'],
  levels: ['3e', 'Tle'],
  ...extra,
})
const chapitre = (id: string, subject: string, position: number, title: string): Chapter =>
  ({ id, subject_id: `id-${subject}`, level: '3e', title, position }) as Chapter

describe('tableau de révision — miroir de la 630', () => {
  it('garde les bornes de la base', () => {
    expect(SQL).toContain(`char_length(titre) BETWEEN 1 AND ${TITRE_MAX}`)
    expect(SQL).toContain(`char_length(matiere) BETWEEN 1 AND ${MATIERE_MAX}`)
    expect(SQL).toContain(`SELECT ${PLAFOND_LIGNES} $$`)
    expect(SQL).toContain(`maitrise BETWEEN 0 AND 4`)
    expect(SQL).toContain(`examen IN ('brevet', 'bac-francais', 'bac')`)
  })
})

describe('examenDuTableau', () => {
  it('ouvre en 3e, 1re et Terminale seulement', () => {
    expect(examenDuTableau('3e')).toBe('brevet')
    expect(examenDuTableau('1re')).toBe('bac-francais')
    expect(examenDuTableau('1re techno')).toBe('bac-francais')
    expect(examenDuTableau('Tle')).toBe('bac')
    expect(examenDuTableau('2de')).toBeNull()
    expect(examenDuTableau(null)).toBeNull()
  })
})

describe('nettoyer', () => {
  it('resserre les espaces et borne la longueur', () => {
    expect(nettoyer('  Le   Dormeur \n du val ', 140)).toBe('Le Dormeur du val')
    expect(nettoyer('   ', 140)).toBe('')
    expect(nettoyer('x'.repeat(200), 140)).toHaveLength(140)
  })
})

describe('sections et bilan', () => {
  const lignes = [
    ligne({ id: 'a', matiere: 'Français', matierePosition: 1, position: 1, maitrise: 4 }),
    ligne({ id: 'b', matiere: 'Maths', matierePosition: 0, position: 1, maitrise: 2 }),
    ligne({ id: 'c', matiere: 'Maths', matierePosition: 0, position: 0, maitrise: 0 }),
    ligne({ id: 'd', matiere: 'Français', matierePosition: 1, position: 0, maitrise: 4 }),
  ]

  it('range les matières puis les lignes par position', () => {
    const s = sections(lignes)
    expect(s.map((x) => x.matiere)).toEqual(['Maths', 'Français'])
    expect(s[0].lignes.map((l) => l.id)).toEqual(['c', 'b'])
    expect(s[1].lignes.map((l) => l.id)).toEqual(['d', 'a'])
  })

  it('compte l’avancée sur le maximum possible', () => {
    const s = sections(lignes)
    expect(s[0].avancee).toBe(2 / 8)
    expect(s[1].avancee).toBe(1)
    expect(s[1].maitrisees).toBe(2)
    expect(avancee([])).toBe(0)
  })

  it('garde les matières fixes même vides, après les autres', () => {
    const s = sections([ligne({ id: 'a', matiere: 'Le théâtre' })], OBJETS_D_ETUDE)
    expect(s.map((x) => x.matiere)).toEqual(['Le théâtre', 'La poésie', 'La littérature d’idées', 'Le roman et le récit'])
    expect(s[1].lignes).toEqual([])
  })

  it('dresse le bilan par degré', () => {
    const b = bilan(lignes)
    expect(b.total).toBe(4)
    expect(b.parDegre).toEqual({ 0: 1, 1: 0, 2: 1, 3: 0, 4: 2 })
    expect(b.avancee).toBe(10 / 16)
    expect(nomDuDegre(4)).toBe('Maîtrisé')
    expect(nomDuDegre(0)).toBe('Pas noté')
  })
})

describe('normaliserTableau', () => {
  it('revalide ce que rend la base', () => {
    const t = normaliserTableau(
      {
        initialise: true,
        lignes: [
          { id: 'x', matiere: 'Maths', matiere_position: 2, titre: 'Thalès', maitrise: 9, position: 3, chapter_id: 'c1' },
          { id: 1, matiere: 'Maths', titre: 'cassée' },
        ],
      },
      'brevet',
    )
    expect(t?.initialise).toBe(true)
    expect(t?.lignes).toEqual([
      { id: 'x', matiere: 'Maths', matierePosition: 2, titre: 'Thalès', maitrise: 4, position: 3, chapterId: 'c1' },
    ])
    expect(normaliserTableau(null, 'bac')).toBeNull()
  })
})

describe('lignesParDefaut', () => {
  const matieres = [matiere('maths', 'Maths'), matiere('francais', 'Français'), matiere('latin', 'Latin'), matiere('philosophie', 'Philosophie')]
  const chapitres = [
    chapitre('c2', 'maths', 2, 'Pythagore'),
    chapitre('c1', 'maths', 1, '  Thalès '),
    chapitre('c3', 'francais', 1, 'Le récit'),
    chapitre('c4', 'latin', 1, 'Rosa'),
  ]

  it('pose, en 3e, les chapitres des matières du brevet dans l’ordre des épreuves', () => {
    const l = lignesParDefaut('3e', null, matieres, chapitres)
    expect(l.map((x) => `${x.matiere}/${x.titre}`)).toEqual(['Français/Le récit', 'Maths/Thalès', 'Maths/Pythagore'])
    expect(l[0]).toMatchObject({ matiere_position: 0, position: 0, chapter_id: 'c3' })
    expect(l[2]).toMatchObject({ matiere_position: 1, position: 1, chapter_id: 'c2' })
  })

  it('ne pose rien en Première : les textes sont ceux de l’élève', () => {
    expect(lignesParDefaut('1re', null, matieres, chapitres)).toEqual([])
    expect(matieresFixes('bac-francais')).toEqual(OBJETS_D_ETUDE)
    expect(matieresFixes('brevet')).toEqual([])
  })

  it('pose, en Terminale, la philosophie', () => {
    const l = lignesParDefaut('Tle', [], matieres, [chapitre('p1', 'philosophie', 1, 'La conscience')])
    expect(l).toEqual([{ matiere: 'Philosophie', matiere_position: 0, titre: 'La conscience', position: 0, chapter_id: 'p1' }])
  })
})
