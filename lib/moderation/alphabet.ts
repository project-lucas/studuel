// -----------------------------------------------------------------------------
// L'ALPHABET D'UN PSEUDO ET D'UN PRÉNOM (20/11/2026, migration 621) — écriture
// LATINE seulement. Un « о » cyrillique ou un « ο » grec ressemblent trait pour
// trait à notre « o » : mêlés à des lettres latines, ils faisaient passer un
// gros mot sous le filtre (lib/moderation/pseudo.ts). On ne les traduit pas :
// on les refuse, avec un mot gentil.
//
// ⚠️ La même liste de lettres est recopiée dans la base :
// `public.lettres_latines()` de supabase/schema/621_noms_proteges.sql, qui sert
// au déclencheur de `profiles`. Un test (alphabet.test.ts) casse si les deux
// divergent — on ne change jamais l'une sans l'autre.
// -----------------------------------------------------------------------------

const plage = (de: number, a: number): string =>
  Array.from({ length: a - de + 1 }, (_, i) => String.fromCharCode(de + i)).join('')

/**
 * A–Z, a–z, puis les lettres accentuées du français et des langues voisines :
 * À–Ö, Ø–ö, ø–ÿ (donc sans « × » ni « ÷ »), Œ et œ.
 */
export const LETTRES_LATINES: string =
  plage(0x41, 0x5a) + plage(0x61, 0x7a) + plage(0xc0, 0xd6) + plage(0xd8, 0xf6) + plage(0xf8, 0xff) + 'Œœ'

/** En plus des lettres, dans un pseudo : chiffres, espace, underscore, tiret. */
export const AUTRES_PSEUDO = '0123456789 _-'

/** En plus des lettres, dans un prénom : espace, tiret, apostrophe (droite ou courbe). */
export const AUTRES_PRENOM = ' -\'’'

export const PSEUDO_MIN = 3
export const PSEUDO_MAX = 16
/** La base coupe un prénom et nom au-delà (déclencheur de la 621). */
export const PRENOM_MAX = 60

/**
 * La forme canonique avant tout contrôle et avant d'enregistrer : NFKC (les
 * lettres « pleine largeur » et les ligatures redeviennent des lettres
 * ordinaires), sans espaces autour.
 */
export function canoniser(texte: string): string {
  return String(texte ?? '').normalize('NFKC').trim()
}

/** Vrai si le texte contient un caractère hors des lettres latines et des `autres` permis. */
export function horsAlphabet(texte: string, autres: string): boolean {
  const permis = new Set([...LETTRES_LATINES, ...autres])
  return [...texte].some((c) => !permis.has(c))
}

/** Un pseudo bien formé : 3 à 16 caractères de l'alphabet du pseudo. */
export function pseudoBienForme(pseudo: string): boolean {
  const n = [...pseudo].length
  return n >= PSEUDO_MIN && n <= PSEUDO_MAX && !horsAlphabet(pseudo, AUTRES_PSEUDO)
}

export const MESSAGE_ALPHABET = 'Utilise seulement des lettres de notre alphabet.'
