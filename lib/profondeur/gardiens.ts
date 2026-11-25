// LA PROFONDEUR — LES RANGS DES GARDIENS, LE CARNET DE CHASSE, LE COMBAT À LA
// FORCE DU HÉROS (25/11/2026, migration 628).
//
// Un gardien se combat du rang I au rang V. Le rang n + 1 s'ouvre en le
// battant au rang n. Plus le rang est haut, plus il a de points de vie — et
// c'est la FORCE DU HÉROS (lib/profondeur/heros.ts) qui les entame : une
// bonne réponse frappe de son attaque, un critique ×1,5, une erreur coûte un
// cœur. Un héros de niveau 1 sans relique bat le rang I en dix bonnes
// réponses, comme avant.
//
// Module PUR. `FAMILLE_DU_GARDIEN` (lib/profondeur/objets.ts) et le butin
// sont les miroirs de la 628 — le test relit le SQL.

import type { ForceHeros } from './heros'

export type Rang = 1 | 2 | 3 | 4 | 5
export const RANG_MAX: Rang = 5
export const RANGS: readonly Rang[] = [1, 2, 3, 4, 5]

export const LIBELLES_RANGS: Record<Rang, string> = {
  1: 'Rang I',
  2: 'Rang II',
  3: 'Rang III',
  4: 'Rang IV',
  5: 'Rang V',
}

/** Les points de vie d'un gardien à chaque rang, et la puissance conseillée. */
export const STATS_RANGS: Record<Rang, { pv: number; puissance: number }> = {
  1: { pv: 1000, puissance: 0 },
  2: { pv: 1600, puissance: 190 },
  3: { pv: 2400, puissance: 280 },
  4: { pv: 3400, puissance: 390 },
  5: { pv: 4600, puissance: 520 },
}

/** MIROIR des insignes de `traque_victoire_rang` (628). */
export const BUTIN_DU_RANG: Record<Rang, readonly { objet: string; quantite: number }[]> = {
  1: [{ objet: 'insigne_1', quantite: 1 }],
  2: [{ objet: 'insigne_1', quantite: 2 }],
  3: [
    { objet: 'insigne_1', quantite: 1 },
    { objet: 'insigne_2', quantite: 1 },
  ],
  4: [{ objet: 'insigne_2', quantite: 2 }],
  5: [
    { objet: 'insigne_2', quantite: 1 },
    { objet: 'insigne_3', quantite: 1 },
  ],
}

/** La relique promise par un rang, dite à l'élève avant le combat. */
export const RELIQUE_DU_RANG: Record<Rang, string | null> = {
  1: null,
  2: 'Une relique 3 étoiles la première fois',
  3: 'Une relique 4 étoiles la première fois',
  4: 'Une relique 4 étoiles, parfois 5',
  5: 'Une relique 5 étoiles la première fois',
}

export function borneRang(n: unknown): Rang {
  return Math.max(1, Math.min(RANG_MAX, Math.floor(Number(n) || 1))) as Rang
}

/** Le plus haut rang que l'élève peut défier : le dernier battu + 1. */
export function rangOuvert(rangBattu: number): Rang {
  return borneRang(Math.max(0, Math.floor(rangBattu || 0)) + 1)
}

/** Le carnet de chasse : {boss_id: plus haut rang battu}. */
export type CarnetChasse = Readonly<Record<string, number>>

export function normaliserCarnet(raw: unknown): CarnetChasse {
  const carnet: Record<string, number> = {}
  if (!raw || typeof raw !== 'object') return carnet
  for (const [boss, rang] of Object.entries(raw as Record<string, unknown>)) {
    const n = Math.floor(Number(rang))
    if (n >= 1) carnet[boss] = Math.min(RANG_MAX, n)
  }
  return carnet
}

export type Medaille = 'bronze' | 'argent' | 'or'

/** Bronze au rang I, argent au rang III, or au rang V. */
export function medaille(rangBattu: number): Medaille | null {
  if (rangBattu >= 5) return 'or'
  if (rangBattu >= 3) return 'argent'
  if (rangBattu >= 1) return 'bronze'
  return null
}

export const NOMS_MEDAILLES: Record<Medaille, string> = { bronze: 'Bronze', argent: 'Argent', or: 'Or' }

/** Le bilan du carnet : gardiens battus, et médailles de chaque métal. */
export function bilanCarnet(carnet: CarnetChasse, gardiens: readonly string[]) {
  const rangs = gardiens.map((g) => carnet[g] ?? 0)
  return {
    battus: rangs.filter((r) => r >= 1).length,
    total: gardiens.length,
    argent: rangs.filter((r) => r >= 3).length,
    or: rangs.filter((r) => r >= 5).length,
    /** La somme des rangs battus : la progression d'ensemble, sur 5 × total. */
    rangs: rangs.reduce((a, r) => a + r, 0),
  }
}

// ------------------------------------------------------------ le combat

/** Ce qu'il faut à l'écran de combat pour jouer à la force du héros. */
export type ReglesCombat = {
  pv: number
  coeurs: number
  attaque: number
  /** Chance de critique, en pour-mille. */
  critique: number
  premiereErreurOfferte: boolean
  libelle: string
}

export function reglesDuRang(rang: Rang, force: ForceHeros): ReglesCombat {
  return {
    pv: STATS_RANGS[rang].pv,
    coeurs: force.coeurs,
    attaque: force.attaque,
    critique: force.critique,
    premiereErreurOfferte: force.premiereErreurOfferte,
    libelle: LIBELLES_RANGS[rang],
  }
}

export type EtatCombat = { pv: number; coeurs: number; erreurs: number }

export function debutCombat(regles: ReglesCombat): EtatCombat {
  return { pv: regles.pv, coeurs: regles.coeurs, erreurs: 0 }
}

/**
 * Le coup d'une réponse. `tirage` (0 ≤ t < 1) décide du critique : l'écran le
 * tire, le test le fixe. Rend l'état suivant et ce qui s'est passé.
 */
export function apresReponse(
  etat: EtatCombat,
  regles: ReglesCombat,
  bonne: boolean,
  tirage: number,
): { etat: EtatCombat; degats: number; critique: boolean; offerte: boolean } {
  if (bonne) {
    const critique = tirage * 1000 < regles.critique
    const degats = Math.round(regles.attaque * (critique ? 1.5 : 1))
    return { etat: { ...etat, pv: Math.max(0, etat.pv - degats) }, degats, critique, offerte: false }
  }
  const offerte = regles.premiereErreurOfferte && etat.erreurs === 0
  return {
    etat: { ...etat, erreurs: etat.erreurs + 1, coeurs: offerte ? etat.coeurs : Math.max(0, etat.coeurs - 1) },
    degats: 0,
    critique: false,
    offerte,
  }
}

export function issueCombat(etat: EtatCombat): 'won' | 'lost' | null {
  if (etat.pv <= 0) return 'won'
  if (etat.coeurs <= 0) return 'lost'
  return null
}

/** Bonnes réponses qu'il faut à ce héros pour ce rang (sans critique). */
export function coupsNecessaires(rang: Rang, force: ForceHeros): number {
  return Math.ceil(STATS_RANGS[rang].pv / Math.max(1, force.attaque))
}

/** Le combat est-il à la portée du héros ? Pour colorer la puissance conseillée. */
export function aLaPortee(rang: Rang, force: ForceHeros): 'facile' | 'juste' | 'dur' {
  const conseillee = STATS_RANGS[rang].puissance
  if (force.puissance >= conseillee) return 'facile'
  return force.puissance >= conseillee * 0.75 ? 'juste' : 'dur'
}

/** Ce qu'a rendu `traque_victoire_rang`, revalidé pour l'écran de fin. */
export type ButinVerse = { objet: string; quantite: number } | { relique: unknown }

export function normaliserButin(raw: unknown): ButinVerse[] {
  if (!Array.isArray(raw)) return []
  return raw.flatMap((b): ButinVerse[] => {
    const o = b as Record<string, unknown> | null
    if (!o) return []
    if (o.relique && typeof o.relique === 'object') return [{ relique: o.relique }]
    const q = Math.floor(Number(o.quantite))
    return typeof o.objet === 'string' && q > 0 ? [{ objet: o.objet, quantite: q }] : []
  })
}
