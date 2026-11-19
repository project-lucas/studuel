// MARCEL QUI PARLE (19/11/2026, Lucas : « une tête de Marcel animée en continu
// comme s'il parle, on le voit bouger les lèvres ») — la réponse de Marcel
// arrive MOT À MOT pendant que sa tête parle (`TeteParlante`), puis il se tait.
//
// Deux décisions pures, testées ici :
//   - OÙ couper le texte : à la fin d'un mot, jamais juste après une marque de
//     début de ligne (« ## », « - », « 1. ») — `ReponseMarcel` lirait sinon la
//     marque seule comme un paragraphe le temps d'un pas ;
//   - à quel RYTHME : une réponse courte se dit posément, une longue fiche ne
//     fait pas attendre (quatre secondes et demie au plus).

export const PAROLE = {
  /** La durée visée pour dire toute une réponse. */
  dureeCibleMs: 3500,
  /** Le pas le plus court entre deux affichages (un pas peut porter plusieurs mots). */
  pasMinMs: 40,
  /** Le pas le plus long : une réponse courte ne se traîne pas. */
  pasMaxMs: 70,
} as const

const MARQUE = /^(#{1,6}|[-*•▪]|\d{1,2}[.)])$/

/**
 * Les positions où l'on peut couper `texte` : la fin de chaque mot, sauf d'une
 * marque posée en début de ligne (elle part avec le mot qui la suit). La
 * dernière coupe est toujours la fin du texte.
 */
export function coupesDeParole(texte: string): number[] {
  const coupes: number[] = []
  const mot = /\S+/g
  let m: RegExpExecArray | null
  while ((m = mot.exec(texte)) !== null) {
    const debutLigne = texte.lastIndexOf('\n', m.index - 1) + 1
    const enTete = texte.slice(debutLigne, m.index).trim().length === 0
    if (enTete && MARQUE.test(m[0])) continue
    coupes.push(m.index + m[0].length)
  }
  if (texte.trim().length > 0 && coupes.at(-1) !== texte.length) coupes.push(texte.length)
  return coupes
}

/** Le pas d'affichage et le nombre de mots qu'il porte, pour `nMots` mots. */
export function rythmeParole(nMots: number): { pasMs: number; motsParPas: number } {
  const n = Math.max(1, nMots)
  const pasMs = Math.round(Math.min(PAROLE.pasMaxMs, Math.max(PAROLE.pasMinMs, PAROLE.dureeCibleMs / n)))
  const motsParPas = Math.max(1, Math.ceil((n * pasMs) / PAROLE.dureeCibleMs))
  return { pasMs, motsParPas }
}

/** Combien de temps Marcel met à dire `nMots` mots. */
export function dureeParole(nMots: number): number {
  if (nMots <= 0) return 0
  const { pasMs, motsParPas } = rythmeParole(nMots)
  return Math.ceil(nMots / motsParPas) * pasMs
}
