// LE TABLEAU DE RÉVISION (25/11/2026, migration 630).
//
// Lucas : « la liste des matières, verticales, avec leurs chapitres et une
// notation par l'élève de son degré de maîtrise, avec la possibilité de
// supprimer des chapitres, d'en ajouter, de changer le nom d'un chapitre —
// une vue visuelle de l'avancée sur ses examens : 3e, Terminale et Première
// (Première = les textes de français). »
//
// Module PUR : ce que l'écran affiche et ce que la première ouverture pose.
//   · 3e (brevet) et Terminale (bac) : les matières d'examen de l'élève
//     (lib/exams), chacune avec les chapitres du catalogue de sa classe ;
//   · Première (bac de français) : les quatre objets d'étude, vides — c'est
//     l'élève qui y inscrit les textes de SA liste d'oral.
// Ensuite le tableau lui appartient : la base ne re-pose jamais rien.

import { examsForProfile } from '@/lib/exams'
import type { Chapter, Subject } from '@/lib/types'

export type ExamenTableau = 'brevet' | 'bac-francais' | 'bac'

/** L'examen du tableau pour une classe, ou null hors classe à examen. */
export function examenDuTableau(classe: string | null | undefined): ExamenTableau | null {
  if (classe === '3e') return 'brevet'
  if (classe === '1re' || classe === '1re techno') return 'bac-francais'
  if (classe === 'Tle' || classe === 'Tle techno') return 'bac'
  return null
}

export const NOMS_EXAMENS: Record<ExamenTableau, string> = {
  brevet: 'Le brevet',
  'bac-francais': 'Le bac de français',
  bac: 'Le bac',
}

/** Ce qu'est une ligne, dit à l'élève : un chapitre, ou un texte en Première. */
export function nomDeLigne(examen: ExamenTableau): { un: string; le: string; pluriel: string } {
  return examen === 'bac-francais'
    ? { un: 'un texte', le: 'le texte', pluriel: 'textes' }
    : { un: 'un chapitre', le: 'le chapitre', pluriel: 'chapitres' }
}

/** Les quatre objets d'étude du bac de français : les « matières » du tableau de Première. */
export const OBJETS_D_ETUDE = [
  'La poésie',
  'La littérature d’idées',
  'Le roman et le récit',
  'Le théâtre',
] as const

export const MAITRISE_MAX = 4
export type Maitrise = 0 | 1 | 2 | 3 | 4

/** Les quatre degrés que l'élève se donne (0 = pas encore noté). */
export const DEGRES: readonly { note: Exclude<Maitrise, 0>; nom: string; ton: 'rouge' | 'orange' | 'jaune' | 'vert' }[] = [
  { note: 1, nom: 'À apprendre', ton: 'rouge' },
  { note: 2, nom: 'Fragile', ton: 'orange' },
  { note: 3, nom: 'Presque', ton: 'jaune' },
  { note: 4, nom: 'Maîtrisé', ton: 'vert' },
]

export function nomDuDegre(note: number): string {
  return DEGRES.find((d) => d.note === note)?.nom ?? 'Pas noté'
}

export const TITRE_MAX = 140
export const MATIERE_MAX = 80
export const PLAFOND_LIGNES = 400

/** Un texte saisi, nettoyé comme le fait la base ; '' s'il est vide. */
export function nettoyer(texte: string, max: number): string {
  return texte.replace(/\s+/g, ' ').trim().slice(0, max)
}

export type Ligne = {
  id: string
  matiere: string
  matierePosition: number
  titre: string
  maitrise: Maitrise
  position: number
  chapterId: string | null
}

export type Tableau = { examen: ExamenTableau; initialise: boolean; lignes: Ligne[] }

function note(n: unknown): Maitrise {
  return Math.max(0, Math.min(MAITRISE_MAX, Math.floor(Number(n) || 0))) as Maitrise
}

export function normaliserLigne(raw: unknown): Ligne | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o.id !== 'string' || typeof o.matiere !== 'string' || typeof o.titre !== 'string') return null
  return {
    id: o.id,
    matiere: o.matiere,
    matierePosition: Math.floor(Number(o.matiere_position) || 0),
    titre: o.titre,
    maitrise: note(o.maitrise),
    position: Math.floor(Number(o.position) || 0),
    chapterId: typeof o.chapter_id === 'string' ? o.chapter_id : null,
  }
}

/** Revalide `tableau_revision_etat()`. */
export function normaliserTableau(raw: unknown, examen: ExamenTableau): Tableau | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o !== 'object') return null
  const lignes = Array.isArray(o.lignes) ? o.lignes.flatMap((l) => normaliserLigne(l) ?? []) : []
  return { examen, initialise: o.initialise === true, lignes }
}

export type Section = {
  matiere: string
  lignes: Ligne[]
  /** L'avancée de la matière, de 0 à 1 (une ligne non notée compte pour 0). */
  avancee: number
  maitrisees: number
}

/** L'avancée d'un lot de lignes : la somme des notes sur le maximum possible. */
export function avancee(lignes: readonly Pick<Ligne, 'maitrise'>[]): number {
  if (lignes.length === 0) return 0
  return lignes.reduce((a, l) => a + l.maitrise, 0) / (lignes.length * MAITRISE_MAX)
}

/**
 * Les matières en colonnes, dans l'ordre du tableau. `matieresVides` ajoute
 * les matières connues qui n'ont pas (ou plus) de ligne — les objets d'étude
 * de Première restent affichés même sans texte.
 */
export function sections(lignes: readonly Ligne[], matieresVides: readonly string[] = []): Section[] {
  const ordre = new Map<string, number>()
  const parMatiere = new Map<string, Ligne[]>()
  for (const l of lignes) {
    if (!parMatiere.has(l.matiere)) parMatiere.set(l.matiere, [])
    parMatiere.get(l.matiere)!.push(l)
    ordre.set(l.matiere, Math.min(ordre.get(l.matiere) ?? l.matierePosition, l.matierePosition))
  }
  const noms = [...parMatiere.keys()].sort((a, b) => ordre.get(a)! - ordre.get(b)! || a.localeCompare(b, 'fr'))
  for (const m of matieresVides) if (!parMatiere.has(m)) noms.push(m)
  return noms.map((matiere) => {
    const ls = [...(parMatiere.get(matiere) ?? [])].sort((a, b) => a.position - b.position)
    return { matiere, lignes: ls, avancee: avancee(ls), maitrisees: ls.filter((l) => l.maitrise === MAITRISE_MAX).length }
  })
}

/** Le bilan d'ensemble : l'avancée, et combien de lignes à chaque degré. */
export function bilan(lignes: readonly Ligne[]): { total: number; avancee: number; parDegre: Record<Maitrise, number> } {
  const parDegre: Record<Maitrise, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }
  for (const l of lignes) parDegre[l.maitrise]++
  return { total: lignes.length, avancee: avancee(lignes), parDegre }
}

/** Une ligne à poser à la première ouverture (le format de `tableau_revision_initialiser`). */
export type LigneAPoser = {
  matiere: string
  matiere_position: number
  titre: string
  position: number
  chapter_id: string | null
}

/**
 * Ce que la première ouverture pose : les chapitres du catalogue pour chaque
 * matière d'examen de l'élève. Rien en Première : les textes sont les siens.
 */
export function lignesParDefaut(
  classe: string,
  choisies: string[] | null,
  matieres: Subject[],
  chapitres: readonly Chapter[],
): LigneAPoser[] {
  if (examenDuTableau(classe) === 'bac-francais') return []
  const lignes: LigneAPoser[] = []
  examsForProfile(classe, choisies, matieres).forEach((epreuve, i) => {
    chapitres
      .filter((c) => c.subject_id === epreuve.subject.id)
      .sort((a, b) => a.position - b.position)
      .forEach((c, j) => {
        if (lignes.length >= PLAFOND_LIGNES) return
        lignes.push({
          matiere: epreuve.subject.name,
          matiere_position: i,
          titre: nettoyer(c.title, TITRE_MAX),
          position: j,
          chapter_id: c.id,
        })
      })
  })
  return lignes.filter((l) => l.titre.length > 0)
}

/** Les matières toujours affichées, même vides (les objets d'étude en Première). */
export function matieresFixes(examen: ExamenTableau): readonly string[] {
  return examen === 'bac-francais' ? OBJETS_D_ETUDE : []
}
