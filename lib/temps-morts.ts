// -----------------------------------------------------------------------------
// LES TEMPS MORTS (02/12/2026) — la règle, pure et testée.
//
// Lucas : « exploiter les moments où l'utilisateur est dans un ascenseur pour
// lancer un gros téléchargement… tricher pour éviter d'impacter l'expérience ».
//
// Un jeu charge pendant ses écrans d'attente. L'app en a plusieurs, où l'élève
// regarde l'écran sans rien demander au réseau :
//
//   · « Prêt ? 3·2·1 » avant un quiz (3 s, le quiz est déjà là) ;
//   · la recherche d'un adversaire (plusieurs secondes) ;
//   · l'écran VS avant un combat (il charge déjà ses poses : on y va plus doux) ;
//   · la lecture d'un cours (des minutes : la suite immédiate passe d'abord,
//     `PrechargeAuRepos`, puis le moteur prend le relais).
//
// Pendant un temps mort, le moteur lance JUSQU'À TROIS chargements en
// parallèle. Hors temps mort, il en lance UN à la fois, quand le navigateur est
// oisif, et seulement depuis un écran calme (pas en plein écran de jeu).
//
// Trois genres de chargement, qui n'ont pas les mêmes contraintes :
//   · `page`   — une page entière préchargée par le routeur (un dossier de
//                matière). Elle coûte un rendu serveur, et une action qui
//                revalide (fin de quiz) la jette : jamais depuis un plein écran,
//                où la fin de la manche l'annulerait aussitôt ;
//   · `donnee` — une réponse d'API gardée en mémoire (le cahier d'une matière) ;
//   · `image`  — une image du CDN mise en cache HTTP (scènes de thème,
//                vignettes) : ne coûte rien au serveur.
//
// Jamais rien sur une connexion économe (`saveData`) ni en 2G ; en 3G, un seul
// chargement à la fois, même pendant un temps mort.
// -----------------------------------------------------------------------------

import type { Connexion } from './precharge-repos'

export type GenreTache = 'page' | 'donnee' | 'image'

/** Les écrans d'attente qui ouvrent un temps mort, avec leur parallélisme. */
export const MOMENTS = {
  'pret-quiz': 3,
  // La course se précharge en même temps : deux places, pas trois.
  'recherche-adversaire': 2,
  vs: 2,
  lecture: 2,
} as const
export type Moment = keyof typeof MOMENTS

/** Hors temps mort : un chargement à la fois, à l'oisiveté du navigateur. */
export const PARALLELE_REPOS = 1

/** Une page préchargée vit 5 min dans le routeur (`staleTimes.dynamic`) : on la relance un peu avant. */
export const FRAICHEUR_PAGE_MS = 4 * 60_000
/** Une donnée (cahier) se relit après ce délai. */
export const FRAICHEUR_DONNEE_MS = 4 * 60_000

export type Tache = {
  /** Identifiant unique : l'adresse visée. */
  cle: string
  genre: GenreTache
  /** Plus grand = plus tôt. */
  priorite: number
  /** Ordre d'arrivée, pour départager deux priorités égales. */
  ordre: number
}

export type ContexteTempsMorts = {
  /** Les temps morts ouverts en ce moment (plusieurs peuvent se chevaucher). */
  moments: readonly Moment[]
  /** Le navigateur est-il oisif ? (hors temps mort, on n'avance qu'à l'oisiveté) */
  oisif: boolean
  /** L'app est-elle visible ? */
  visible: boolean
  /** L'écran courant est-il un plein écran de jeu (quiz, course, combat) ? */
  pleinEcran: boolean
  connexion: Connexion
}

/** Combien de chargements peuvent tourner en même temps, maintenant. */
export function parallelisme(ctx: Omit<ContexteTempsMorts, 'pleinEcran'>): number {
  if (!ctx.visible) return 0
  const c = ctx.connexion
  if (c?.saveData) return 0
  if (c?.effectiveType === 'slow-2g' || c?.effectiveType === '2g') return 0
  const plafondReseau = c?.effectiveType === '3g' ? 1 : Infinity
  if (ctx.moments.length > 0) {
    return Math.min(plafondReseau, Math.max(...ctx.moments.map((m) => MOMENTS[m])))
  }
  return ctx.oisif ? Math.min(plafondReseau, PARALLELE_REPOS) : 0
}

/** Ce genre de chargement est-il permis dans ce contexte ? */
export function genreAutorise(genre: GenreTache, ctx: ContexteTempsMorts): boolean {
  // Une page préchargée depuis un plein écran serait jetée par la fin de la
  // manche (l'action qui verse l'XP revalide) : rendu serveur pour rien.
  if (genre === 'page') return !ctx.pleinEcran
  // Hors temps mort, un plein écran garde le réseau pour lui (images du quiz,
  // poses du combat).
  if (ctx.pleinEcran && ctx.moments.length === 0) return false
  return true
}

/**
 * Les prochaines tâches à lancer : les plus prioritaires parmi celles que le
 * contexte autorise, autant qu'il reste de places.
 */
export function prochainesTaches(
  enAttente: readonly Tache[],
  enCours: number,
  ctx: ContexteTempsMorts,
): Tache[] {
  const places = parallelisme(ctx) - enCours
  if (places <= 0) return []
  return enAttente
    .filter((t) => genreAutorise(t.genre, ctx))
    .sort((a, b) => b.priorite - a.priorite || a.ordre - b.ordre)
    .slice(0, places)
}

/** Une tâche déjà faite peut-elle être reprise ? (une page expire, une image non) */
export function estPerimee(genre: GenreTache, faiteA: number, maintenant: number): boolean {
  if (genre === 'image') return false
  const fraicheur = genre === 'page' ? FRAICHEUR_PAGE_MS : FRAICHEUR_DONNEE_MS
  return maintenant - faiteA >= fraicheur
}
