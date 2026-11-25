// LA PROFONDEUR — LA RÉCOLTE ET LE JARDIN (25/11/2026, migration 626).
//
// LA RÉCOLTE : réviser une matière fait tomber les essences de sa famille —
// une tous les 10 points de travail (les points de la Traque : carte 4, bonne
// réponse 2, leçon 15, quiz 25), 120 points au plus par jour et par famille,
// et une essence d'argent à 60 puis à 120 points.
//
// LE JARDIN : on plante le jour où l'on a travaillé ; 4 heures plus tard, on
// cueille 2 fleurs. Deux plantations par parcelle et par jour ; la 3e parcelle
// s'ouvre au niveau 8, la 4e au niveau 15.
//
// Module PUR : miroirs d'affichage de la 626 (le test relit le SQL).

import { FLEURS, type Famille, type Fleur } from './objets'

/** MIROIR de `recolte_bareme()` (626). */
export const BAREME_RECOLTE = {
  pointsParEssence: 10,
  plafondPoints: 120,
  pointsRare: 60,
  fusion: 3,
  transmutation: 2,
} as const

/** MIROIR de `jardin_bareme()` (626). */
export const BAREME_JARDIN = {
  pousseMinutes: 240,
  fleurs: 2,
  plantationsJour: 2,
  niveauParcelle3: 8,
  niveauParcelle4: 15,
  parcelles: 4,
} as const

/** Ce que la révision vient de faire tomber, pour le dire à l'élève. */
export type Recolte = { famille: Famille; essences: number; rares: number }

export function normaliserRecolte(raw: unknown): Recolte | null {
  const o = raw as Record<string, unknown> | null
  if (!o || o.ok !== true || typeof o.famille !== 'string') return null
  const essences = Math.max(0, Math.floor(Number(o.essences) || 0))
  const rares = Math.max(0, Math.floor(Number(o.rares) || 0))
  return essences + rares > 0 ? { famille: o.famille as Famille, essences, rares } : null
}

export type EtatParcelle = 'fermee' | 'libre' | 'pousse' | 'mure'

export type Parcelle = {
  numero: number
  etat: EtatParcelle
  /** Ms epoch où la fleur sera mûre (en pousse ou mûre). */
  preteLe: number | null
  /** Plantations déjà faites aujourd'hui. */
  plantations: number
  /** Le niveau de compte qui l'ouvre, quand elle est fermée. */
  niveauRequis: number | null
}

export type Jardin = {
  aTravaille: boolean
  ouvertes: number
  parcelles: Parcelle[]
}

function niveauRequis(numero: number): number | null {
  if (numero === 3) return BAREME_JARDIN.niveauParcelle3
  if (numero === 4) return BAREME_JARDIN.niveauParcelle4
  return null
}

/** Revalide `jardin_etat()` et pose les quatre parcelles, à l'instant `maintenant`. */
export function normaliserJardin(raw: unknown, maintenant: number): Jardin | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o !== 'object') return null
  const ouvertes = Math.max(2, Math.min(BAREME_JARDIN.parcelles, Math.floor(Number(o.ouvertes) || 2)))
  const lignes = Array.isArray(o.parcelles) ? (o.parcelles as Record<string, unknown>[]) : []
  const parcelles: Parcelle[] = []
  for (let numero = 1; numero <= BAREME_JARDIN.parcelles; numero++) {
    const ligne = lignes.find((l) => Number(l?.parcelle) === numero)
    const prete = typeof ligne?.prete_le === 'string' ? Date.parse(ligne.prete_le) : NaN
    const plantee = typeof ligne?.plante_le === 'string' && Number.isFinite(prete)
    const etat: EtatParcelle =
      numero > ouvertes ? 'fermee' : !plantee ? 'libre' : prete <= maintenant ? 'mure' : 'pousse'
    parcelles.push({
      numero,
      etat,
      preteLe: plantee ? prete : null,
      plantations: Math.max(0, Math.floor(Number(ligne?.plantations) || 0)),
      niveauRequis: etat === 'fermee' ? niveauRequis(numero) : null,
    })
  }
  return { aTravaille: o.a_travaille === true, ouvertes, parcelles }
}

/** Peut-on planter cette parcelle ? Et sinon, pourquoi. */
export function raisonSansPlanter(jardin: Jardin, p: Parcelle): 'travail' | 'plafond' | null {
  if (p.etat !== 'libre') return null
  if (p.plantations >= BAREME_JARDIN.plantationsJour) return 'plafond'
  if (!jardin.aTravaille) return 'travail'
  return null
}

/** « 3 h 12 », « 48 min », « moins d'une minute » : le temps avant la cueillette. */
export function tempsRestant(preteLe: number, maintenant: number): string {
  const min = Math.ceil((preteLe - maintenant) / 60000)
  if (min <= 0) return 'prête'
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const reste = min % 60
  return reste === 0 ? `${h} h` : `${h} h ${String(reste).padStart(2, '0')}`
}

/** Les parcelles mûres : de quoi poser une pastille sur l'entrée du jardin. */
export function fleursMures(jardin: Jardin | null): number {
  return jardin ? jardin.parcelles.filter((p) => p.etat === 'mure').length : 0
}

export function normaliserCueillette(raw: unknown): Fleur[] {
  const o = raw as Record<string, unknown> | null
  if (!o || o.ok !== true || !Array.isArray(o.fleurs)) return []
  return o.fleurs.flatMap((f) => {
    const cle = String(f).replace(/^fleur_/, '')
    return (FLEURS as readonly string[]).includes(cle) ? [cle as Fleur] : []
  })
}
