// LA PROFONDEUR — LA TOUR (25/11/2026, migration 628).
//
// Douze étages par mois (le 1er, elle repart à zéro). À chaque étage, un prof
// de l'Académie barre l'escalier : même combat que contre un gardien (une
// bonne réponse frappe de l'attaque du héros, une erreur coûte un cœur), sur
// des questions de TOUT le programme de l'élève. Trois étoiles par étage :
// vaincre, vaincre en ayant perdu un cœur au plus, vaincre sans une erreur.
// Un étage s'ouvre quand le précédent a une étoile.
//
// Module PUR : miroir d'affichage de la 628 (le test relit le SQL).

import { FAMILLES, idEssence, type Famille, type Qualite } from './objets'
import type { ForceHeros } from './heros'
import type { ReglesCombat } from './gardiens'

export const ETAGES = 12

/** Les profs de la Tour, dans l'ordre des étages (ids de lib/bosses.ts). */
export const GARDIENS_DE_LA_TOUR = [
  'mecatron',
  'bigben',
  'mitochondrix',
  'chronos',
  'eltoro',
  'plasma',
  'grammatork',
  'delta',
  'krach',
  'sphinx',
  'imperator',
  'nox',
] as const

export function gardienDeLEtage(etage: number): string {
  return GARDIENS_DE_LA_TOUR[Math.max(1, Math.min(ETAGES, etage)) - 1]
}

/** Les points de vie du prof d'un étage, et la puissance conseillée. */
export function statsEtage(etage: number): { pv: number; puissance: number } {
  const e = Math.max(1, Math.min(ETAGES, etage))
  return { pv: 700 + 300 * e, puissance: e <= 2 ? 0 : 120 + 35 * e }
}

export function reglesDeLEtage(etage: number, force: ForceHeros): ReglesCombat {
  return {
    pv: statsEtage(etage).pv,
    coeurs: force.coeurs,
    attaque: force.attaque,
    critique: force.critique,
    premiereErreurOfferte: force.premiereErreurOfferte,
    libelle: `Étage ${etage}`,
  }
}

/** Les étoiles d'une victoire : 3 sans erreur, 2 avec un cœur perdu au plus, 1 sinon. */
export function etoilesDuCombat(erreurs: number): 1 | 2 | 3 {
  if (erreurs <= 0) return 3
  return erreurs === 1 ? 2 : 1
}

/** La famille des essences d'un étage (miroir de `tour_valider`). */
export function familleDeLEtage(etage: number): Famille {
  return FAMILLES[(etage - 1) % 6]
}

/** Ce que paie UNE étoile nouvelle de cet étage (miroir de `tour_valider`). */
export function butinDeLEtoile(etage: number): { objet: string; quantite: number }[] {
  const qualite = (1 + Math.floor((etage - 1) / 4)) as Qualite
  return [
    { objet: idEssence(familleDeLEtage(etage), qualite), quantite: etage <= 4 ? 4 : etage <= 8 ? 2 : 1 },
    { objet: 'poussiere', quantite: 10 },
  ]
}

/** Le prix des trois étoiles : la rareté d'une relique et/ou des gemmes. */
export function prixTroisEtoiles(etage: number): { relique: 4 | 5 | null; gemmes: number } {
  return {
    relique: etage % 3 === 0 ? (etage >= 9 ? 5 : 4) : null,
    gemmes: etage % 4 === 0 ? 5 : 0,
  }
}

export type Etage = {
  numero: number
  etoiles: number
  ouvert: boolean
  gardien: string
}

/** Un palier de quatre étages (656) : il s'ouvre avec sa semaine, son coffre au perfect. */
export type PalierTour = {
  numero: number
  /** Sa semaine est arrivée (toujours vrai sans la 656). */
  ouvert: boolean
  /** Jours avant son ouverture (0 s'il est ouvert). */
  joursAvant: number
  /** Les quatre étages à trois étoiles. */
  parfait: boolean
  /** Étages du palier déjà à trois étoiles (0 à 4). */
  parfaits: number
  coffreOuvert: boolean
}

export type Tour = {
  mois: string
  etages: Etage[]
  etoiles: number
  /** Le plus haut étage ouvert : là où reprendre. */
  courant: number
  /**
   * LA TOUR DE LA MATIÈRE DU MOIS (656, 03/12/2026) est-elle en base ? Sans
   * elle, la Tour d'avant : tout le programme, aucun palier par semaine.
   */
  v2: boolean
  /** Le jour du serveur (AAAA-MM-JJ, UTC) : c'est lui qui ouvre les paliers. */
  jour: string | null
  /** La matière choisie pour le mois (slug), null tant qu'elle ne l'est pas. */
  matiere: string | null
  /** Changements de matière déjà faits ce mois (un seul permis). */
  changements: number
  paliers: PalierTour[]
}

/** Revalide `tour_etat()` et déroule les douze étages et leurs trois paliers. */
export function normaliserTour(raw: unknown): Tour | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o.mois !== 'string') return null
  const v2 = Number(o.version) >= 2
  const jour = v2 && typeof o.jour === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.jour) ? o.jour : null
  const lignes = Array.isArray(o.etages) ? (o.etages as Record<string, unknown>[]) : []
  const coffres = new Set(
    (Array.isArray(o.coffres) ? o.coffres : []).map((p) => Math.floor(Number(p))).filter((p) => p >= 1 && p <= PALIERS),
  )
  const etoilesDe = (n: number) =>
    Math.max(0, Math.min(3, Math.floor(Number(lignes.find((l) => Number(l?.etage) === n)?.etoiles) || 0)))
  const palierOuvert = (p: number) => !jour || palierOuvertLe(p, jour)
  const etages: Etage[] = []
  for (let numero = 1; numero <= ETAGES; numero++) {
    etages.push({
      numero,
      etoiles: etoilesDe(numero),
      ouvert: palierOuvert(palierDeLEtage(numero)) && (numero === 1 || etoilesDe(numero - 1) >= 1),
      gardien: gardienDeLEtage(numero),
    })
  }
  const paliers: PalierTour[] = []
  for (let numero = 1; numero <= PALIERS; numero++) {
    const siens = etages.filter((e) => palierDeLEtage(e.numero) === numero)
    const parfaits = siens.filter((e) => e.etoiles >= 3).length
    paliers.push({
      numero,
      ouvert: palierOuvert(numero),
      joursAvant: jour ? joursAvantPalier(numero, jour) : 0,
      parfait: parfaits === ETAGES_PAR_PALIER,
      parfaits,
      coffreOuvert: coffres.has(numero),
    })
  }
  const ouverts = etages.filter((e) => e.ouvert)
  return {
    mois: o.mois,
    etages,
    etoiles: etages.reduce((a, e) => a + e.etoiles, 0),
    courant: (ouverts.find((e) => e.etoiles === 0) ?? ouverts[ouverts.length - 1] ?? etages[0]).numero,
    v2,
    jour,
    matiere: v2 && typeof o.matiere === 'string' && o.matiere.length > 0 ? o.matiere : null,
    changements: v2 ? Math.max(0, Math.floor(Number(o.changements) || 0)) : 0,
    paliers,
  }
}

// ------------------------------------------- les paliers de la semaine (656)
//
// Lucas, 03/12/2026 : « les paliers se débloquent chaque semaine — paliers 1
// à 4 la semaine 1 du mois (les 7 premiers jours), 5 à 8 la semaine 2 ; le
// but : pousser à la reconnexion ». Trois paliers de quatre étages, ouverts
// les 1er, 8 et 15 du mois (UTC) ; la fin du mois sert au rattrapage. Le
// COFFRE d'un palier s'ouvre au PERFECT : ses quatre étages à trois étoiles
// (« la Tour, il faut faire du perfect »). Miroir de la 656.

export const ETAGES_PAR_PALIER = 4
export const PALIERS = 3

export function palierDeLEtage(etage: number): number {
  return Math.ceil(Math.max(1, Math.min(ETAGES, etage)) / ETAGES_PAR_PALIER)
}

/** Le jour du mois où s'ouvre un palier : 1, 8, 15. */
export function jourDOuverture(palier: number): number {
  return 1 + 7 * (Math.max(1, Math.min(PALIERS, palier)) - 1)
}

function jourDuMois(jour: string): number {
  return Number(jour.slice(8, 10)) || 1
}

export function palierOuvertLe(palier: number, jour: string): boolean {
  return jourDuMois(jour) >= jourDOuverture(palier)
}

/** Jours avant l'ouverture d'un palier (0 s'il est ouvert). */
export function joursAvantPalier(palier: number, jour: string): number {
  return Math.max(0, jourDOuverture(palier) - jourDuMois(jour))
}

/** Le coffre d'un palier parfait : une relique (4★, 4★, 5★) et 5 gemmes. Miroir de `tour_coffre_ouvrir`. */
export function coffreDuPalier(palier: number): { relique: 4 | 5; gemmes: number } {
  return { relique: palier >= 3 ? 5 : 4, gemmes: 5 }
}

/**
 * LES CHAPITRES DE CHAQUE ÉTAGE : la matière du mois se gravit dans l'ordre
 * du programme. Les onze premiers étages se partagent les chapitres en
 * tranches qui se suivent (un chapitre peut servir deux étages voisins quand
 * la matière en a moins de onze) ; le douzième, le Proviseur, reprend tout.
 */
export function repartirChapitres<T>(chapitres: readonly T[]): T[][] {
  const n = chapitres.length
  const tranches: T[][] = []
  const parts = ETAGES - 1
  for (let i = 1; i <= parts; i++) {
    if (n === 0) {
      tranches.push([])
      continue
    }
    const debut = Math.floor(((i - 1) * n) / parts)
    const fin = Math.floor((i * n) / parts)
    tranches.push(fin > debut ? chapitres.slice(debut, fin) : [chapitres[Math.min(debut, n - 1)]])
  }
  tranches.push([...chapitres])
  return tranches
}

/** Jours avant que la Tour reparte de zéro (aujourd'hui compris). `jour` = 'AAAA-MM-JJ' UTC. */
export function joursAvantRemise(jour: string): number {
  const [a, m, j] = jour.split('-').map(Number)
  if (!a || !m || !j) return 0
  return new Date(Date.UTC(a, m, 0)).getUTCDate() - j + 1
}

// --------------------------------------------- la matière du mois (656)

/** Il faut de quoi garnir onze étages : une matière plus maigre n'est pas proposée. */
export const MIN_CHAPITRES_TOUR = 3

export type MatiereTour = { slug: string; nom: string; nbChapitres: number }

/**
 * Les matières que la Tour peut proposer : celles de la classe qui ont au
 * moins `MIN_CHAPITRES_TOUR` chapitres jouables (un quiz au moins), réduites
 * aux matières suivies par l'élève quand il en a choisi (et qu'il en reste).
 */
export function matieresProposees(
  matieres: readonly { id: string; slug: string; name: string }[],
  chapitresJouables: readonly { subject_id: string }[],
  suivies: readonly string[] | null,
): MatiereTour[] {
  const parMatiere = new Map<string, number>()
  for (const c of chapitresJouables) parMatiere.set(c.subject_id, (parMatiere.get(c.subject_id) ?? 0) + 1)
  const toutes = matieres
    .map((m) => ({ slug: m.slug, nom: m.name, nbChapitres: parMatiere.get(m.id) ?? 0 }))
    .filter((m) => m.nbChapitres >= MIN_CHAPITRES_TOUR)
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
  const choisies = suivies && suivies.length > 0 ? toutes.filter((m) => suivies.includes(m.slug)) : []
  return choisies.length > 0 ? choisies : toutes
}

/** Ce qu'un étage interroge, en clair : « Fractions », « Fractions + 1 », ou tout le programme au 12e. */
export function libelleEtage(etage: number, titres: readonly string[]): string {
  if (etage >= ETAGES) return 'Tout le programme du mois'
  if (titres.length === 0) return ''
  return titres.length === 1 ? titres[0] : `${titres[0]} + ${titres.length - 1}`
}
