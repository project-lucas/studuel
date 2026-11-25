// LA PROFONDEUR — LE DÉFI DU JOUR (25/11/2026, migration 638).
//
// Un prof par jour, et LA MÊME GRILLE de questions pour toute la classe : la
// graine vient du jour et de la classe, pas du joueur. Le combat se joue À
// FORCE ÉGALE (ni niveau, ni relique, ni mutateur) : dix bonnes réponses pour
// vaincre, trois cœurs. Trois étoiles comme à la Tour ; chaque étoile NOUVELLE
// du jour paie des essences de la famille du jour, et sept jours d'affilée
// rendent trois gemmes.
//
// Module PUR : miroir d'affichage de la 638 (le test relit le SQL).

import { FAMILLES, idEssence, type Famille } from './objets'
import type { ReglesCombat } from './gardiens'
import { GARDIENS_DE_LA_TOUR } from './tour'

export const QUESTIONS_DU_DEFI = 16
export const QUIZ_DU_DEFI = 8
export const SERIE_DU_DEFI = 7
export const GEMMES_DE_SERIE = 3

/** Les règles, les mêmes pour tous : dix coups pour vaincre, trois cœurs, pas de critique. */
export const REGLES_DU_DEFI: ReglesCombat = {
  pv: 1000,
  coeurs: 3,
  attaque: 100,
  critique: 0,
  premiereErreurOfferte: false,
  libelle: 'Défi du jour',
}

/** Le numéro du jour depuis le 1er janvier 1970 (UTC). 0 si le jour est illisible. */
export function numeroDuJour(jour: string): number {
  const t = Date.parse(`${jour}T00:00:00Z`)
  return Number.isFinite(t) ? Math.floor(t / 86_400_000) : 0
}

/** Le prof qui lance le défi ce jour-là (ids de lib/bosses.ts). */
export function profDuJour(jour: string): string {
  return GARDIENS_DE_LA_TOUR[numeroDuJour(jour) % GARDIENS_DE_LA_TOUR.length]
}

/** La famille des essences du jour (miroir de `defi_jour_valider`). */
export function familleDuJour(jour: string): Famille {
  return FAMILLES[numeroDuJour(jour) % 6]
}

/** Ce que paie UNE étoile nouvelle (miroir de `defi_jour_valider`). */
export function butinDeLEtoileDuJour(jour: string): { objet: string; quantite: number }[] {
  return [
    { objet: idEssence(familleDuJour(jour), 1), quantite: 3 },
    { objet: 'poussiere', quantite: 5 },
  ]
}

/** Le bonus des trois étoiles : une essence d'argent de la famille du jour. */
export function bonusParfaitDuJour(jour: string): { objet: string; quantite: number } {
  return { objet: idEssence(familleDuJour(jour), 2), quantite: 1 }
}

// ------------------------------------------------------------ grille commune

/** Une graine entière tirée d'un texte (FNV-1a, 32 bits). */
export function graine(texte: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < texte.length; i++) {
    h ^= texte.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** Un générateur déterministe (mulberry32) : même graine, même suite. */
export function generateur(g: number): () => number {
  let a = g >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * `n` éléments tirés d'une liste, les mêmes pour tous : la liste est d'abord
 * triée par sa clé (l'ordre d'arrivée de la base ne compte pas), puis mêlée
 * par le générateur de la graine.
 */
export function tirerEnCommun<T>(liste: readonly T[], n: number, cle: (x: T) => string, g: number): T[] {
  const a = [...liste].sort((x, y) => (cle(x) < cle(y) ? -1 : cle(x) > cle(y) ? 1 : 0))
  const alea = generateur(g)
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, Math.max(0, n))
}

/** La graine de la grille : le jour et la classe, jamais le joueur. */
export function graineDeLaGrille(jour: string, classe: string): number {
  return graine(`defi-du-jour|${jour}|${classe}`)
}

// --------------------------------------------------------------------- état

export type DefiJour = {
  jour: string
  /** Les étoiles déjà prises aujourd'hui (0 : pas encore relevé). */
  etoiles: number
  /** Jours d'affilée (aujourd'hui compris s'il est fait, sinon jusqu'à hier). */
  serie: number
  /** Élèves de la même classe qui l'ont relevé aujourd'hui, et ceux qui ont les trois étoiles. */
  joueurs: number
  parfaits: number
}

/** Revalide `defi_jour_etat()`. null si la migration dort. */
export function normaliserDefiJour(raw: unknown): DefiJour | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o.jour !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.jour)) return null
  const entier = (v: unknown, max: number) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)))
  const joueurs = entier(o.joueurs, 10_000_000)
  return {
    jour: o.jour,
    etoiles: entier(o.etoiles, 3),
    serie: entier(o.serie, 100_000),
    joueurs,
    parfaits: Math.min(joueurs, entier(o.parfaits, 10_000_000)),
  }
}

/** Jours qu'il reste avant les gemmes de série (0 : c'est aujourd'hui si le défi est relevé). */
export function joursAvantGemmes(defi: DefiJour): number {
  const faits = defi.serie % SERIE_DU_DEFI
  if (defi.etoiles > 0) return faits === 0 ? SERIE_DU_DEFI : SERIE_DU_DEFI - faits
  return SERIE_DU_DEFI - faits
}
