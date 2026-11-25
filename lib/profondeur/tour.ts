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

export type Tour = {
  mois: string
  etages: Etage[]
  etoiles: number
  /** Le plus haut étage ouvert : là où reprendre. */
  courant: number
}

/** Revalide `tour_etat()` et déroule les douze étages. */
export function normaliserTour(raw: unknown): Tour | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o.mois !== 'string') return null
  const lignes = Array.isArray(o.etages) ? (o.etages as Record<string, unknown>[]) : []
  const etoilesDe = (n: number) =>
    Math.max(0, Math.min(3, Math.floor(Number(lignes.find((l) => Number(l?.etage) === n)?.etoiles) || 0)))
  const etages: Etage[] = []
  for (let numero = 1; numero <= ETAGES; numero++) {
    etages.push({
      numero,
      etoiles: etoilesDe(numero),
      ouvert: numero === 1 || etoilesDe(numero - 1) >= 1,
      gardien: gardienDeLEtage(numero),
    })
  }
  const ouverts = etages.filter((e) => e.ouvert)
  return {
    mois: o.mois,
    etages,
    etoiles: etages.reduce((a, e) => a + e.etoiles, 0),
    courant: (ouverts.find((e) => e.etoiles === 0) ?? ouverts[ouverts.length - 1]).numero,
  }
}

/** Jours avant que la Tour reparte de zéro (aujourd'hui compris). `jour` = 'AAAA-MM-JJ' UTC. */
export function joursAvantRemise(jour: string): number {
  const [a, m, j] = jour.split('-').map(Number)
  if (!a || !m || !j) return 0
  return new Date(Date.UTC(a, m, 0)).getUTCDate() - j + 1
}
