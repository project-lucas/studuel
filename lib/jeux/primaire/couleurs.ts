// LE MÉLANGE DES COULEURS : une couleur à obtenir, des pots, deux ou trois
// gouttes de peinture. Les mélanges sont ceux de la peinture (le bleu et le
// jaune font du vert), écrits à la main : la lumière les ferait gris.
import { cranEcrit, melanger, rngDe, tirer } from '@/lib/jeux/primaire/outils'
import type { Banque, Manche } from '@/lib/jeux/primaire/types'

/** Teinte de peinture : nom dit, couleur vue (oklch, comme les tokens de l'app). */
export const PEINTURES: Record<string, { nom: string; vue: string }> = {
  rouge: { nom: 'rouge', vue: 'oklch(0.6 0.23 27)' },
  jaune: { nom: 'jaune', vue: 'oklch(0.88 0.18 95)' },
  bleu: { nom: 'bleu', vue: 'oklch(0.52 0.2 260)' },
  blanc: { nom: 'blanc', vue: 'oklch(0.99 0.005 90)' },
  noir: { nom: 'noir', vue: 'oklch(0.22 0.02 300)' },
  orange: { nom: 'orange', vue: 'oklch(0.73 0.18 55)' },
  vert: { nom: 'vert', vue: 'oklch(0.62 0.18 145)' },
  violet: { nom: 'violet', vue: 'oklch(0.5 0.2 305)' },
  rose: { nom: 'rose', vue: 'oklch(0.8 0.12 5)' },
  gris: { nom: 'gris', vue: 'oklch(0.68 0.01 300)' },
  'bleu-clair': { nom: 'bleu clair', vue: 'oklch(0.8 0.1 240)' },
  'jaune-pale': { nom: 'jaune pâle', vue: 'oklch(0.96 0.08 98)' },
  'vert-clair': { nom: 'vert clair', vue: 'oklch(0.83 0.14 145)' },
  'vert-fonce': { nom: 'vert foncé', vue: 'oklch(0.38 0.1 150)' },
  mauve: { nom: 'mauve', vue: 'oklch(0.76 0.12 310)' },
  abricot: { nom: 'abricot', vue: 'oklch(0.86 0.09 60)' },
  marron: { nom: 'marron', vue: 'oklch(0.42 0.09 50)' },
  bordeaux: { nom: 'bordeaux', vue: 'oklch(0.38 0.14 22)' },
  marine: { nom: 'bleu marine', vue: 'oklch(0.32 0.12 265)' },
  ocre: { nom: 'ocre', vue: 'oklch(0.68 0.12 75)' },
  beige: { nom: 'beige', vue: 'oklch(0.87 0.05 75)' },
  turquoise: { nom: 'turquoise', vue: 'oklch(0.72 0.12 190)' },
  magenta: { nom: 'magenta', vue: 'oklch(0.62 0.25 350)' },
  cyan: { nom: 'cyan', vue: 'oklch(0.76 0.13 220)' },
  boue: { nom: 'couleur boue', vue: 'oklch(0.48 0.04 80)' },
}

/** Les mélanges de deux pots (dans n'importe quel ordre). */
const DEUX: Record<string, string> = {
  'jaune+rouge': 'orange', 'bleu+jaune': 'vert', 'bleu+rouge': 'violet', 'blanc+rouge': 'rose', 'blanc+noir': 'gris',
  'blanc+bleu': 'bleu-clair', 'blanc+jaune': 'jaune-pale', 'blanc+vert': 'vert-clair', 'blanc+violet': 'mauve',
  'blanc+orange': 'abricot', 'noir+vert': 'vert-fonce', 'rouge+vert': 'marron', 'noir+rouge': 'bordeaux',
  'bleu+noir': 'marine', 'bleu+orange': 'marron', 'jaune+violet': 'ocre', 'blanc+marron': 'beige', 'bleu+vert': 'turquoise',
  'cyan+magenta': 'bleu', 'cyan+jaune': 'vert', 'jaune+magenta': 'rouge',
}
/** Les mélanges de trois pots des primaires : une goutte de chaque. */
const TROIS: Record<string, string> = {
  'bleu+jaune+rouge': 'marron', 'blanc+bleu+jaune': 'vert-clair', 'blanc+bleu+rouge': 'mauve', 'blanc+jaune+rouge': 'abricot',
  'bleu+jaune+noir': 'vert-fonce', 'blanc+cyan+magenta': 'bleu-clair', 'cyan+jaune+magenta': 'noir', 'blanc+jaune+magenta': 'rose',
}

const cle = (pots: readonly string[]) => [...new Set(pots)].sort().join('+')

/** La couleur que donnent ces pots ; un mélange qu'on ne connaît pas fait de la boue. */
export function melange(pots: readonly string[]): string {
  const k = cle(pots)
  if (!k.includes('+')) return k
  return DEUX[k] ?? TROIS[k] ?? 'boue'
}

const CRANS: Record<number, { recettes: readonly string[]; pots: readonly string[] }> = {
  1: { recettes: ['jaune+rouge', 'bleu+jaune', 'bleu+rouge'], pots: ['rouge', 'jaune', 'bleu'] },
  2: { recettes: ['jaune+rouge', 'bleu+jaune', 'bleu+rouge', 'blanc+rouge', 'blanc+bleu', 'blanc+noir'], pots: ['rouge', 'jaune', 'bleu', 'blanc', 'noir'] },
  3: { recettes: ['blanc+rouge', 'blanc+bleu', 'noir+rouge', 'bleu+noir', 'blanc+vert', 'blanc+orange', 'blanc+violet', 'noir+vert'], pots: ['rouge', 'bleu', 'blanc', 'noir', 'vert', 'orange', 'violet'] },
  4: { recettes: ['rouge+vert', 'bleu+orange', 'bleu+vert', 'jaune+violet', 'noir+vert', 'blanc+violet', 'blanc+marron', 'blanc+orange'], pots: ['rouge', 'bleu', 'jaune', 'blanc', 'vert', 'orange', 'violet', 'marron', 'noir'] },
  5: { recettes: ['bleu+jaune+rouge', 'blanc+bleu+jaune', 'blanc+bleu+rouge', 'blanc+jaune+rouge', 'bleu+jaune+noir'], pots: ['rouge', 'jaune', 'bleu', 'blanc', 'noir'] },
  6: { recettes: ['cyan+magenta', 'cyan+jaune', 'jaune+magenta', 'cyan+jaune+magenta', 'blanc+cyan+magenta', 'blanc+jaune+magenta'], pots: ['cyan', 'magenta', 'jaune', 'blanc'] },
}

export const banqueCouleurs: Banque = (graine, n, cran) => {
  const r = rngDe(`couleurs:${graine}`)
  const { recettes, pots } = CRANS[cranEcrit(cran)]
  return tirer(r, recettes, n).map((recette): Manche => {
    const utiles = recette.split('+')
    const autres = melanger(r, pots.filter((p) => !utiles.includes(p))).slice(0, Math.max(1, 5 - utiles.length))
    const montres = pots.filter((p) => utiles.includes(p) || autres.includes(p))
    const cible = melange(utiles)
    const noms = utiles.map((u) => PEINTURES[u].nom)
    return {
      type: 'couleurs',
      cible,
      pots: montres,
      consigne: `Fabrique ${/^[aeio]/.test(PEINTURES[cible].nom) ? 'de l’' : 'du '}${PEINTURES[cible].nom}`,
      explication: `${noms.join(' + ')} = ${PEINTURES[cible].nom}`,
    }
  })
}

/** Le nombre de gouttes d'une recette de ce cran (2, ou 3 quand une recette en demande 3). */
export function gouttesPour(cible: string, pots: readonly string[]): number {
  const deux = pots.some((a) => pots.some((b) => a !== b && melange([a, b]) === cible))
  return deux ? 2 : 3
}
