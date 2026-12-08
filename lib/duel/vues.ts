// -----------------------------------------------------------------------------
// LA MÉMOIRE DES QUESTIONS DU DUEL (08/12/2026) — « on revient vite sur les mêmes
// questions » (Lucas).
//
// Les questions de la base laissent une trace dans `review_items`. Celles de la
// banque du duel et des jeux de salon n'en laissent pas : leur identifiant n'est
// pas un UUID. D'où ce petit carnet, tenu dans un cookie de l'arène : une empreinte
// de cinq lettres par question posée, les plus récentes d'abord.
//
// Pur : la page (serveur) lit, l'écran (navigateur) écrit.
// -----------------------------------------------------------------------------

export const COOKIE_VUES = 'duel-vues'
/** Cinq lettres par question : le cookie reste sous 1,5 Ko. */
export const MAX_VUES = 240
const DUREE_S = 60 * 60 * 24 * 60

/** L'empreinte d'un énoncé : cinq lettres, stables d'un appareil à l'autre. */
export function empreinte(enonce: string): string {
  let h = 5381
  const s = enonce.trim().toLowerCase()
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0
  return (h % 60466176).toString(36).padStart(5, '0')
}

/** Les empreintes du cookie, de la plus récente à la plus ancienne. */
export function lireVues(cookie: string | null | undefined): string[] {
  if (!cookie || !/^[0-9a-z]+$/.test(cookie)) return []
  const vues: string[] = []
  for (let i = 0; i + 5 <= cookie.length && vues.length < MAX_VUES; i += 5) vues.push(cookie.slice(i, i + 5))
  return vues
}

/** Le cookie d'après : les énoncés qu'on vient de poser, puis les anciens. */
export function ajouterVues(cookie: string | null | undefined, enonces: readonly string[]): string {
  const neuves = [...enonces].reverse().map(empreinte)
  return [...new Set([...neuves, ...lireVues(cookie)])].slice(0, MAX_VUES).join('')
}

/** Côté navigateur : note les questions posées. Jamais bloquant. */
export function noterVues(enonces: readonly string[]): void {
  if (typeof document === 'undefined' || enonces.length === 0) return
  const avant = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_VUES}=([0-9a-z]*)`))?.[1]
  document.cookie = `${COOKIE_VUES}=${ajouterVues(avant, enonces)}; path=/defi; max-age=${DUREE_S}; samesite=lax`
}
