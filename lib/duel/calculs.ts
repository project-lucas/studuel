// -----------------------------------------------------------------------------
// LES CALCULS DU DUEL (08/12/2026) — un générateur, du CP au supérieur.
//
// Lucas : « on revient vite sur les mêmes questions ». La banque écrite n'avait
// que six questions de maths par classe. Ici, chaque classe a ses FABRIQUES (une
// par savoir-faire du programme) et chaque fabrique tire ses nombres : deux
// duels de maths ne se ressemblent plus jamais.
//
// Règles : un énoncé qui se lit d'un coup d'œil, un calcul qui se fait de tête,
// et des leurres qui sont de vraies erreurs (retenue oubliée, rang décalé, signe
// perdu). Au lycée aussi, on reste au réflexe : ni dérivée, ni suite, ni f(x)
// (la règle de questions-pvp.ts). Pur et déterministe : même graine, mêmes questions.
// -----------------------------------------------------------------------------

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { contentLevelFor, cycleOf } from '@/lib/grades'
import { ecrireNombre as fr } from '@/lib/figures/figures'
import { intBetween, shuffleWith } from '@/lib/jeux/shuffle'

type Tirage = {
  q: string
  /** La bonne réponse, telle qu'elle s'affiche. */
  r: string | number
  /** Les erreurs plausibles, de la plus crédible à la moins crédible. */
  faux: (string | number)[]
  /** Le calcul, pour la correction. */
  e: string
}

type Alea = {
  /** Un entier de [a, b]. */
  n: (a: number, b: number) => number
  /** Un élément au hasard. */
  un: <T>(xs: readonly T[]) => T
}

type Fabrique = (t: Alea) => Tirage

const ecrit = (x: string | number) => (typeof x === 'number' ? fr(x) : x)
const signe = (x: number) => (x < 0 ? `(${fr(x)})` : fr(x))
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b))
const frac = (a: number, b: number) => {
  const d = pgcd(Math.abs(a), b)
  return b / d === 1 ? fr(a / d) : `${fr(a / d)}/${b / d}`
}

// --- Les briques, réutilisées d'une classe à l'autre ---------------------------

const plus = (min: number, max: number, somme = Infinity): Fabrique => ({ n }) => {
  const a = n(min, max)
  const b = n(min, Math.min(max, somme - a) >= min ? Math.min(max, somme - a) : min)
  return { q: `${fr(a)} + ${fr(b)} = ?`, r: a + b, faux: [a + b - 10, a + b + 1, a + b - 1, a + b + 10, a + b + 2], e: `${fr(a)} + ${fr(b)} = ${fr(a + b)}.` }
}
const moins = (min: number, max: number, retire: [number, number]): Fabrique => ({ n }) => {
  const a = n(min, max)
  const b = n(retire[0], Math.min(retire[1], a))
  return { q: `${fr(a)} − ${fr(b)} = ?`, r: a - b, faux: [a - b + 10, a - b + 1, a - b - 1, a - b - 10, a - b + 2], e: `${fr(a)} − ${fr(b)} = ${fr(a - b)}.` }
}
const table = (tables: readonly number[], max = 10, min = 2): Fabrique => ({ n, un }) => {
  const a = un(tables)
  const b = n(min, max)
  return { q: `${a} × ${b} = ?`, r: a * b, faux: [a * (b + 1), a * (b - 1), a * b + 2, a * b - 1, a + b], e: `${a} × ${b} = ${fr(a * b)}.` }
}
const division = (tables: readonly number[], max = 10): Fabrique => ({ n, un }) => {
  const a = un(tables)
  const b = n(2, max)
  return { q: `${fr(a * b)} ÷ ${a} = ?`, r: b, faux: [b + 1, b - 1, b + 2, a], e: `${a} × ${b} = ${fr(a * b)}, donc ${fr(a * b)} ÷ ${a} = ${b}.` }
}
const manque = (cible: number, pas = 1): Fabrique => ({ n }) => {
  const a = n(1, cible / pas - 1) * pas
  return { q: `${fr(a)} + ? = ${fr(cible)}`, r: cible - a, faux: [cible - a + pas, cible - a - pas, cible - a + 2 * pas, a], e: `${fr(a)} + ${fr(cible - a)} = ${fr(cible)}.` }
}
const double = (min: number, max: number): Fabrique => ({ n }) => {
  const a = n(min, max)
  return { q: `Le double de ${fr(a)} ?`, r: 2 * a, faux: [2 * a + 2, 2 * a - 2, a + 2, 2 * a + 10], e: `${fr(a)} + ${fr(a)} = ${fr(2 * a)}.` }
}
const moitie = (min: number, max: number): Fabrique => ({ n }) => {
  const a = n(min, max)
  return { q: `La moitié de ${fr(2 * a)} ?`, r: a, faux: [a + 1, a - 1, a + 5, 2 * a - 2], e: `${fr(a)} + ${fr(a)} = ${fr(2 * a)}, donc la moitié est ${fr(a)}.` }
}
const foisDix = (facteurs: readonly number[], min: number, max: number, div = 1): Fabrique => ({ n, un }) => {
  const a = n(min, max) / div
  const k = un(facteurs)
  return { q: `${fr(a)} × ${fr(k)} = ?`, r: a * k, faux: [a * k * 10, (a * k) / 10, a * k * 100, a + k], e: `${fr(a)} × ${fr(k)} = ${fr(a * k)}.` }
}
const diviseDix = (facteurs: readonly number[], min: number, max: number): Fabrique => ({ n, un }) => {
  const a = n(min, max)
  const k = un(facteurs)
  return { q: `${fr(a)} ÷ ${fr(k)} = ?`, r: a / k, faux: [a / k / 10, (a / k) * 10, (a / k) * 100, a * k], e: `${fr(a)} ÷ ${fr(k)} = ${fr(a / k)}.` }
}
const rangs = (noms: readonly string[]): Fabrique => ({ n }) => {
  const c = noms.map((_, i) => (i === 0 ? n(1, 9) : n(0, 9)))
  const val = Number(c.join(''))
  const envers = Number([...c].reverse().join(''))
  return {
    q: `${noms.map((nom, i) => (c[i] === 0 ? '' : `${c[i]} ${c[i] > 1 ? nom : nom.replace(/s$/, '')}`)).filter(Boolean).join(', ').replace(/, (?=[^,]*$)/, ' et ')}, ça fait ?`,
    r: val,
    faux: [envers, c.reduce((a, b) => a + b, 0), val + 10, val * 10],
    e: `C’est ${fr(val)}.`,
  }
}
const apresAvant = (max: number): Fabrique => ({ n, un }) => {
  const a = n(1, Math.floor(max / 10) - 1) * 10
  if (un([true, false])) return { q: `Juste après ${fr(a - 1)}, il y a ?`, r: a, faux: [a - 2, a + 1, a + 9], e: `Après ${fr(a - 1)}, on dit ${fr(a)}.` }
  return { q: `Juste avant ${fr(a)}, il y a ?`, r: a - 1, faux: [a + 1, a - 10, a - 2], e: `Avant ${fr(a)}, il y a ${fr(a - 1)}.` }
}
const plusGrand = (min: number, max: number): Fabrique => ({ n, un }) => {
  const s = new Set<number>()
  while (s.size < 4) s.add(n(min, max))
  const grand = un([true, false])
  const t = [...s].sort((a, b) => (grand ? b - a : a - b))
  return { q: grand ? 'Le plus grand nombre ?' : 'Le plus petit nombre ?', r: t[0], faux: t.slice(1), e: `${grand ? 'Le plus grand' : 'Le plus petit'}, c’est ${fr(t[0])}.` }
}
const fractionDe = (dens: readonly number[], max: number, unitaires = false): Fabrique => ({ n, un }) => {
  const b = un(dens)
  const k = n(2, max)
  const a = unitaires ? 1 : n(1, b - 1)
  const noms: Record<string, string> = { '1/2': 'La moitié', '1/3': 'Le tiers', '1/4': 'Le quart', '3/4': 'Les trois quarts', '2/3': 'Les deux tiers', '1/5': 'Un cinquième', '1/6': 'Un sixième', '1/7': 'Un septième', '1/8': 'Un huitième', '1/10': 'Un dixième' }
  return { q: `${noms[`${a}/${b}`] ?? `Les ${a}/${b}`} de ${fr(b * k)} ?`, r: a * k, faux: [k, (a + 1) * k, a * k + b, b * k - 1, a * k + 1], e: `${fr(b * k)} ÷ ${b} = ${fr(k)}${a > 1 ? `, puis × ${a} = ${fr(a * k)}` : ''}.` }
}
const pourcent = (ps: readonly number[], pas: number, max: number): Fabrique => ({ n, un }) => {
  const p = un(ps)
  const x = n(1, max) * pas
  const r = (p * x) / 100
  return { q: `${p} % de ${fr(x)} ?`, r, faux: [r * 2, r / 2, x - r, r + 10, x / p], e: `${p} % de ${fr(x)} = ${fr(r)}.` }
}
const CONVERSIONS: Record<string, [string, number, string][]> = {
  ce: [['cm', 100, 'm'], ['m', 1000, 'km'], ['g', 1000, 'kg'], ['min', 60, 'h'], ['mm', 10, 'cm']],
  cm: [['cm', 100, 'm'], ['m', 1000, 'km'], ['g', 1000, 'kg'], ['min', 60, 'h'], ['mm', 10, 'cm'], ['cL', 100, 'L'], ['s', 60, 'min'], ['kg', 1000, 't'], ['mL', 1000, 'L']],
}
const conversion = (cle: 'ce' | 'cm', max: number, demis = false): Fabrique => ({ n, un }) => {
  const [petit, k, grand] = un(CONVERSIONS[cle])
  const a = demis ? n(2, max * 2) / 2 : n(2, max)
  const texte = grand === 'h' && !Number.isInteger(a) ? `${Math.floor(a)} h 30` : `${fr(a)} ${grand}`
  return { q: `${texte} = ? ${petit}`, r: `${fr(a * k)} ${petit}`, faux: [`${fr(a * k * 10)} ${petit}`, `${fr((a * k) / 10)} ${petit}`, `${fr(a * k + k / 2)} ${petit}`, `${fr(a * 100 + (k === 100 ? 10 : 0))} ${petit}`], e: `1 ${grand} = ${fr(k)} ${petit}, donc ${texte} = ${fr(a * k)} ${petit}.` }
}
const decimaux = (op: '+' | '−'): Fabrique => ({ n }) => {
  const a = n(11, 79) / 10
  const b = n(2, 49) / 10
  const [x, y] = a >= b ? [a, b] : [b, a]
  const r = op === '+' ? x + y : x - y
  return { q: `${fr(x)} ${op} ${fr(y)} = ?`, r, faux: [r + 1, r - 1, r + 0.1, r * 10, r - 0.1], e: `${fr(x)} ${op} ${fr(y)} = ${fr(r)}.` }
}
const egalFraction: Fabrique = ({ un }) => {
  const [f, d] = un([['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/10', '0,1'], ['1/5', '0,2'], ['2/5', '0,4'], ['3/10', '0,3'], ['7/100', '0,07'], ['3/5', '0,6'], ['9/10', '0,9']] as const)
  return { q: `${f} = ?`, r: d, faux: [f.replace('/', ','), '0,5', '0,25', '0,7', '0,15'], e: `${f} = ${d}.` }
}
const perimetre: Fabrique = ({ n, un }) => {
  if (un([true, false])) {
    const c = n(3, 15)
    return { q: `Périmètre d’un carré de côté ${c} cm ?`, r: `${4 * c} cm`, faux: [`${c * c} cm`, `${2 * c} cm`, `${4 * c + 2} cm`, `${4 * c - 4} cm`], e: `4 × ${c} = ${4 * c} cm.` }
  }
  const a = n(5, 12)
  const b = n(2, 4)
  return { q: `Périmètre d’un rectangle de ${a} cm sur ${b} cm ?`, r: `${2 * (a + b)} cm`, faux: [`${a * b} cm`, `${a + b} cm`, `${2 * a + b} cm`, `${2 * (a + b) + 2} cm`], e: `2 × (${a} + ${b}) = ${2 * (a + b)} cm.` }
}
const aire: Fabrique = ({ n, un }) => {
  const a = n(4, 12)
  const b = un([true, false]) ? a : n(2, 9)
  return { q: a === b ? `Aire d’un carré de côté ${a} cm ?` : `Aire d’un rectangle de ${a} cm sur ${b} cm ?`, r: `${a * b} cm²`, faux: [`${2 * (a + b)} cm²`, `${a + b} cm²`, `${a * b + a} cm²`, `${a * (b - 1)} cm²`], e: `${a} × ${b} = ${a * b} cm².` }
}
const priorite: Fabrique = ({ n, un }) => {
  const [a, b, c] = [n(2, 12), n(2, 9), n(2, 9)]
  if (un([true, false])) return { q: `${a} + ${b} × ${c} = ?`, r: a + b * c, faux: [(a + b) * c, a + b + c, a * b + c, a + b * c + 1], e: `La multiplication d’abord : ${a} + ${b * c} = ${a + b * c}.` }
  const g = b * c + a
  return { q: `${g} − ${b} × ${c} = ?`, r: a, faux: [(g - b) * c, a + b, g - b - c, a + 1], e: `La multiplication d’abord : ${g} − ${b * c} = ${a}.` }
}
const astuce: Fabrique = ({ n, un }) => {
  const [k, pourquoi] = un([[5, '× 10, puis la moitié'], [50, '× 100, puis la moitié'], [25, '× 100, puis le quart'], [9, '× 10, moins une fois'], [11, '× 10, plus une fois'], [99, '× 100, moins une fois'], [101, '× 100, plus une fois']] as const)
  const a = k === 25 ? n(2, 9) * 4 : k === 5 || k === 50 ? n(3, 24) * 2 : n(6, 25)
  return { q: `${a} × ${k} = ?`, r: a * k, faux: [a * k + a, a * k - a, a * k * 10, a * k + 10, a * k - 10], e: `${pourquoi[0].toUpperCase()}${pourquoi.slice(1)} : ${fr(a * k)}.` }
}

// --- Collège et lycée ---------------------------------------------------------

const relatifsPlus: Fabrique = ({ n }) => {
  // Au moins un des deux est négatif : sinon, ce n'est qu'une addition.
  const a = -n(1, 12)
  const b = n(-12, 15) || 7
  return { q: `${fr(a)} + ${signe(b)} = ?`, r: a + b, faux: [a - b, -a - b, -(a - b), a + b + 2, Math.abs(a) + Math.abs(b)], e: `${fr(a)} + ${signe(b)} = ${fr(a + b)}.` }
}
const relatifsMoins: Fabrique = ({ n }) => {
  const a = n(-12, 12)
  const b = -n(2, 12)
  return { q: `${fr(a)} − ${signe(b)} = ?`, r: a - b, faux: [a + b, -(a - b), b - a + 2, a - b - 2], e: `Soustraire ${fr(b)}, c’est ajouter ${fr(-b)} : ${fr(a - b)}.` }
}
const relatifsFois: Fabrique = ({ n, un }) => {
  const a = -n(2, 11)
  const b = un([-1, 1]) * n(2, 11)
  return { q: `${fr(a)} × ${signe(b)} = ?`, r: a * b, faux: [-a * b, a + b, -(a + b), a * b + a], e: `${a * b > 0 ? 'Deux signes pareils : positif' : 'Deux signes différents : négatif'}. ${fr(a * b)}.` }
}
const troisiemeAngle: Fabrique = ({ n }) => {
  const a = n(3, 11) * 10
  const b = n(2, Math.min(6, 17 - a / 10 - 1)) * 10
  return { q: `Un triangle a deux angles de ${a}° et ${b}°. Le 3e ?`, r: `${180 - a - b}°`, faux: [`${a + b}°`, `${360 - a - b}°`, `${190 - a - b}°`, `${Math.abs(90 - a)}°`], e: `180 − ${a} − ${b} = ${180 - a - b}°.` }
}
const carre: Fabrique = ({ n }) => {
  const a = n(2, 15)
  return { q: `${a}² = ?`, r: a * a, faux: [2 * a, a * a + a, (a - 1) * (a - 1), a * a + 1], e: `${a} × ${a} = ${a * a}.` }
}
const simplifie: Fabrique = ({ n }) => {
  const [a, b] = [n(1, 6), n(7, 11)]
  const d = pgcd(a, b)
  const [p, q] = [a / d, b / d]
  const k = n(2, 6)
  return { q: `${p * k}/${q * k} = ?`, r: `${p}/${q}`, faux: [`${p + 1}/${q}`, `${q}/${p}`, `${p}/${q + 1}`, `${p * 2}/${q + 2}`], e: `On divise en haut et en bas par ${k} : ${p}/${q}.` }
}
const fracMemeDen: Fabrique = ({ n, un }) => {
  const d = un([3, 5, 7, 9, 11])
  const [a, b] = [n(1, d - 1), n(1, d - 1)]
  return { q: `${a}/${d} + ${b}/${d} = ?`, r: `${a + b}/${d}`, faux: [`${a + b}/${2 * d}`, `${a * b}/${d}`, `${a + b + 1}/${d}`, `${a + b}/${d + 1}`], e: `Même dénominateur : on ajoute le haut. ${a + b}/${d}.` }
}
const fracFois: Fabrique = ({ n }) => {
  const [b, d] = [n(3, 7), n(3, 7)]
  const [a, c] = [n(1, b - 1), n(1, d - 1)]
  return { q: `${a}/${b} × ${c}/${d} = ?`, r: frac(a * c, b * d), faux: [frac(a + c, b + d), frac(a * d, b * c), frac(a * c, b + d), frac(a * c + 1, b * d)], e: `On multiplie en haut et en bas : ${frac(a * c, b * d)}.` }
}
const puissance: Fabrique = ({ un }) => {
  const [a, p] = un([[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [5, 3], [4, 3], [10, 4], [2, 7], [2, 10]] as const)
  const r = a ** p
  return { q: `${a} puissance ${p} = ?`, r, faux: [a * p, r * a, r / a, r + a], e: `${Array(p).fill(a).join(' × ')} = ${fr(r)}.` }
}
const dixPuissance: Fabrique = ({ n, un }) => {
  const [a, b] = [n(2, 7), n(2, 7)]
  const exp = (k: number) => `10${[...String(k)].map((c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)])).join('')}`
  if (un([true, false])) return { q: `${exp(a)} × ${exp(b)} = ?`, r: exp(a + b), faux: [exp(a * b), exp(Math.abs(a - b) + 1), `20${exp(a + b).slice(2)}`, exp(a + b + 1)], e: `On ajoute les exposants : ${a} + ${b} = ${a + b}.` }
  const g = a + b
  return { q: `${exp(g)} ÷ ${exp(a)} = ?`, r: exp(b), faux: [exp(g + a), exp(b + 1), exp(b - 1), '1'], e: `On soustrait les exposants : ${g} − ${a} = ${b}.` }
}
const equationPlus: Fabrique = ({ n }) => {
  const x = n(-9, 12)
  const a = n(2, 15)
  return { q: `x + ${a} = ${fr(x + a)}. x = ?`, r: x, faux: [x + 2 * a, -x - 1, x + 1, x - 2], e: `x = ${fr(x + a)} − ${a} = ${fr(x)}.` }
}
const equationFois: Fabrique = ({ n }) => {
  const x = n(2, 12)
  const a = n(2, 9)
  return { q: `${a}x = ${a * x}. x = ?`, r: x, faux: [a * x - a, x + 1, x - 1, a * x * a], e: `x = ${a * x} ÷ ${a} = ${x}.` }
}
const equationDeux: Fabrique = ({ n }) => {
  const x = n(-5, 9) || 3
  const a = n(2, 6)
  const b = n(1, 12)
  return { q: `${a}x + ${b} = ${fr(a * x + b)}. x = ?`, r: x, faux: [a * x, x + b, -x, x + 1, x - 1], e: `${a}x = ${fr(a * x)}, donc x = ${fr(x)}.` }
}
const reduire: Fabrique = ({ n, un }) => {
  const [a, b] = [n(2, 9), n(2, 9)]
  if (un([true, false])) return { q: `${a}x + ${b}x = ?`, r: `${a + b}x`, faux: [`${a + b}x²`, `${a * b}x`, `${a * b}x²`, `${a + b}`], e: `${a} x et ${b} x, ça fait ${a + b} x.` }
  return { q: `${a}x × ${b}x = ?`, r: `${a * b}x²`, faux: [`${a * b}x`, `${a + b}x²`, `${a + b}x`, `${2 * a * b}x`], e: `${a} × ${b} = ${a * b} et x × x = x².` }
}
const developper: Fabrique = ({ n, un }) => {
  const [a, b] = [n(2, 9), n(2, 9)]
  const s = un(['+', '−'] as const)
  return { q: `${a}(x ${s} ${b}) = ?`, r: `${a}x ${s} ${a * b}`, faux: [`${a}x ${s} ${b}`, `${a}x ${s} ${a + b}`, `x ${s} ${a * b}`, `${a}x ${s === '+' ? '−' : '+'} ${a * b}`], e: `On distribue ${a} : ${a}x ${s} ${a * b}.` }
}
const pythagore: Fabrique = ({ un }) => {
  const [a, b, c] = un([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [15, 20, 25]] as const)
  return { q: `Triangle rectangle : côtés de l’angle droit ${a} et ${b}. Hypoténuse ?`, r: c, faux: [a + b, c + 1, c - 1, c * c], e: `${a}² + ${b}² = ${c * c}, et ${c}² = ${c * c}.` }
}
const racine: Fabrique = ({ n }) => {
  const a = n(2, 15)
  return { q: `√${a * a} = ?`, r: a, faux: [a + 1, a - 1, (a * a) / 2, 2 * a], e: `${a} × ${a} = ${a * a}.` }
}
const hausse = (ps: readonly number[]): Fabrique => ({ n, un }) => {
  const p = un(ps)
  const x = n(1, 12) * 20
  const up = un([true, false])
  const r = up ? x + (x * p) / 100 : x - (x * p) / 100
  return { q: `${fr(x)} € ${up ? 'augmentés' : 'baissés'} de ${p} % ?`, r: `${fr(r)} €`, faux: [`${fr(up ? x + p : x - p)} €`, `${fr(up ? 2 * x - r : 2 * x - r)} €`, `${fr((x * p) / 100)} €`, `${fr(r + 2)} €`], e: `${p} % de ${fr(x)} = ${fr((x * p) / 100)}. ${fr(x)} ${up ? '+' : '−'} ${fr((x * p) / 100)} = ${fr(r)}.` }
}
const coefficient: Fabrique = ({ un }) => {
  const p = un([5, 8, 10, 12, 15, 20, 25, 30, 40])
  const up = un([true, false])
  const k = up ? 1 + p / 100 : 1 - p / 100
  return { q: `${up ? 'Augmenter' : 'Baisser'} de ${p} %, c’est multiplier par ?`, r: k, faux: [p / 100, up ? 1 - p / 100 : 1 + p / 100, up ? 1 + p / 10 : p / 10, up ? 1 + p / 1000 : 1 - p / 1000], e: `1 ${up ? '+' : '−'} ${fr(p / 100)} = ${fr(k)}.` }
}
const identite: Fabrique = ({ n, un }) => {
  const a = n(2, 9)
  const cas = un([0, 1, 2])
  if (cas === 2) return { q: `(x + ${a})(x − ${a}) = ?`, r: `x² − ${a * a}`, faux: [`x² + ${a * a}`, `x² − ${2 * a}`, `x² − ${2 * a}x`, `x² − ${a}`], e: `C’est a² − b² : x² − ${a * a}.` }
  const s = cas === 0 ? '+' : '−'
  return { q: `(x ${s} ${a})² = ?`, r: `x² ${s} ${2 * a}x + ${a * a}`, faux: [`x² ${s} ${a * a}`, `x² ${s} ${a}x + ${a * a}`, `x² ${s} ${2 * a}x ${s === '+' ? '−' : '−'} ${a * a}`, `x² + ${a * a}`], e: `Le double produit fait ${2 * a}x : x² ${s} ${2 * a}x + ${a * a}.` }
}
const proba: Fabrique = ({ n }) => {
  const [a, b] = [n(1, 6), n(2, 8)]
  const t = a + b
  return { q: `Un sac : ${a} rouge${a > 1 ? 's' : ''}, ${b} bleues. Probabilité de tirer rouge ?`, r: `${a}/${t}`, faux: [`${a}/${b}`, `${b}/${t}`, `1/${t}`, `${t}/${a}`, `1/${a + 1}`], e: `${a} rouge${a > 1 ? 's' : ''} sur ${t} boules.` }
}
const racineSimple: Fabrique = ({ un }) => {
  const [c, r, f] = un([['√8', '2√2', ['4√2', '√4', '2√4']], ['√12', '2√3', ['3√2', '4√3', '6']], ['√18', '3√2', ['2√3', '9√2', '6√3']], ['√20', '2√5', ['5√2', '4√5', '10']], ['√27', '3√3', ['9√3', '2√3', '3√9']], ['√32', '4√2', ['2√4', '16√2', '8√2']], ['√45', '3√5', ['5√3', '9√5', '3√15']], ['√50', '5√2', ['2√5', '25√2', '10√5']], ['√75', '5√3', ['3√5', '25√3', '15√5']]] as const)
  return { q: `${c} = ?`, r, faux: [...f], e: `${c} = ${r} : on sort le carré.` }
}
const carreEgal: Fabrique = ({ n }) => {
  const a = n(2, 12)
  return { q: `Les solutions de x² = ${a * a} ?`, r: `${a} et −${a}`, faux: [`${a} seulement`, `${a * a} et −${a * a}`, 'aucune', `${fr((a * a) / 2)} et −${fr((a * a) / 2)}`], e: `${a}² = ${a * a} et (−${a})² = ${a * a}.` }
}
const moyenne: Fabrique = ({ n }) => {
  const m = n(8, 15)
  const d = n(1, 5)
  const e2 = n(0, 3)
  return { q: `Moyenne de ${m - d}, ${m + d + e2} et ${m - e2} ?`, r: m, faux: [m + 1, m - 1, 3 * m, m + 2], e: `La somme fait ${3 * m}, divisée par 3 : ${m}.` }
}
const trigo: Fabrique = ({ un }) => {
  const [q, r, faux] = un([
    ['cos(0)', '1', ['0', '−1', '1/2']],
    ['sin(0)', '0', ['1', '−1', '1/2']],
    ['cos(π)', '−1', ['1', '0', '1/2']],
    ['sin(π/2)', '1', ['0', '−1', '1/2']],
    ['cos(π/2)', '0', ['1', '−1', '1/2']],
    ['cos(π/3)', '1/2', ['√3/2', '√2/2', '1']],
    ['sin(π/6)', '1/2', ['√3/2', '√2/2', '0']],
    ['cos(π/4)', '√2/2', ['1/2', '√3/2', '1']],
    ['sin(π/3)', '√3/2', ['1/2', '√2/2', '1']],
  ] as [string, string, string[]][])
  return { q: `${q} = ?`, r, faux, e: `${q} = ${r}.` }
}
const expo = (ln: boolean): Fabrique => ({ n, un }) => {
  const [a, b] = [n(2, 6), n(2, 6)]
  const sup = (k: number) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[k] ?? `¹${'⁰¹²³'[k - 10]}`
  const [q, r, faux] = un([
    ['e⁰', '1', ['0', 'e', '−1']],
    ...(ln ? [['ln(1)', '0', ['1', 'e', '−1']], ['ln(e)', '1', ['0', 'e', '2']], [`ln(e${sup(a)})`, `${a}`, [`e${sup(a)}`, '1', `${a + 1}`]], [`ln(${a}) + ln(${b})`, `ln(${a * b})`, [`ln(${a + b})`, `ln(${a}) × ln(${b})`, `${a + b}`]]] : []),
    [`(e${sup(a)})²`, `e${sup(2 * a)}`, [`e${sup(a + 2)}`, `2e${sup(a)}`, `e${sup(a)}`]],
    ['e¹', 'e', ['1', '0', '10']],
    [`e${sup(a)} × e${sup(b)}`, `e${sup(a + b)}`, [`e${sup(a * b > 13 ? 1 : a * b)}`, `2e${sup(a + b)}`, `e${sup(Math.abs(a - b) + 1)}`]],
  ] as [string, string, string[]][])
  return { q: `${q} = ?`, r, faux, e: `${q} = ${r}.` }
}
// --- Les classes --------------------------------------------------------------

export type ClasseCalcul = 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2' | '6e' | '5e' | '4e' | '3e' | '2de' | '1re' | 'Tle'

const T = [2, 3, 4, 5, 6, 7, 8, 9] as const

export const FABRIQUES: Record<ClasseCalcul, readonly Fabrique[]> = {
  CP: [plus(1, 6, 10), plus(2, 9, 20), moins(3, 10, [1, 5]), manque(10), double(1, 10), moitie(1, 10), rangs(['dizaines', 'unités']), apresAvant(70), plusGrand(1, 69), plus(1, 9, 10)],
  CE1: [plus(5, 45, 100), plus(8, 60, 100), moins(20, 99, [2, 9]), table([2, 3, 4, 5, 10]), manque(100, 10), double(5, 50), moitie(5, 50), rangs(['centaines', 'dizaines', 'unités']), apresAvant(990), plusGrand(100, 999), foisDix([10], 2, 30)],
  CE2: [table(T), table(T, 9, 3), division([2, 3, 4, 5, 6, 8], 10), foisDix([10, 100], 2, 60), plus(60, 400), moins(100, 600, [9, 99]), manque(100, 5), manque(1000, 100), double(20, 150), moitie(15, 150), conversion('ce', 9), fractionDe([2, 3, 4], 12, true), rangs(['milliers', 'centaines', 'dizaines', 'unités'])],
  CM1: [table(T, 9, 3), division(T, 10), foisDix([10, 100, 1000], 3, 250), diviseDix([10, 100], 20, 900), fractionDe([2, 3, 4, 5], 12), decimaux('+'), conversion('cm', 12), astuce, egalFraction, double(60, 450), moitie(40, 400), perimetre, moins(300, 1000, [45, 199])],
  CM2: [table([6, 7, 8, 9], 12, 3), division(T, 12), foisDix([10, 100, 1000], 11, 999, 100), diviseDix([10, 100, 1000], 25, 4000), fractionDe([3, 4, 5, 6, 8], 12), decimaux('+'), decimaux('−'), conversion('cm', 12, true), pourcent([10, 25, 50], 20, 15), astuce, egalFraction, perimetre, aire, moyenne],
  '6e': [table([6, 7, 8, 9, 11, 12], 12, 3), division(T, 12), foisDix([10, 100, 1000], 11, 999, 100), foisDix([0.1, 0.01], 5, 400), fractionDe([3, 4, 5, 6, 8, 10], 12), decimaux('+'), decimaux('−'), conversion('cm', 12, true), pourcent([10, 20, 25, 50, 75], 20, 15), priorite, astuce, egalFraction, perimetre, aire],
  '5e': [relatifsPlus, relatifsPlus, priorite, simplifie, fracMemeDen, pourcent([5, 10, 15, 20, 25, 30, 50, 75], 20, 15), troisiemeAngle, carre, astuce, fractionDe([3, 4, 5, 6, 7, 8], 12), aire, moyenne, equationPlus],
  '4e': [relatifsPlus, relatifsMoins, relatifsFois, dixPuissance, puissance, carre, fracFois, simplifie, equationPlus, equationFois, reduire, developper, pythagore, hausse([10, 20, 25, 50])],
  '3e': [relatifsFois, relatifsMoins, racine, puissance, dixPuissance, equationDeux, equationFois, reduire, developper, proba, coefficient, hausse([5, 10, 15, 20, 30]), pythagore, fracFois, moyenne, astuce],
  '2de': [racine, racineSimple, coefficient, hausse([5, 15, 30, 40]), identite, developper, equationDeux, carreEgal, proba, dixPuissance, puissance, fracFois, relatifsMoins, carre, astuce, pourcent([12, 15, 35, 45, 60], 50, 10)],
  '1re': [trigo, identite, carreEgal, coefficient, racineSimple, racine, proba, expo(false), dixPuissance, puissance, hausse([5, 15, 30, 40]), relatifsFois, fracFois, carre, astuce, developper, pourcent([12, 15, 35, 45, 60], 50, 10)],
  Tle: [expo(true), expo(true), trigo, identite, coefficient, racineSimple, racine, carreEgal, dixPuissance, puissance, proba, hausse([5, 15, 30, 40]), relatifsMoins, fracFois, carre, astuce, pourcent([12, 15, 35, 45, 60], 50, 10)],
}

/** La classe dont les calculs conviennent à cet élève. */
export function classeDeCalcul(classe: string | null | undefined): ClasseCalcul {
  const c = contentLevelFor(classe)
  if (Object.hasOwn(FABRIQUES, c)) return c as ClasseCalcul
  const cycle = cycleOf(c)
  return cycle === 'superieur' ? 'Tle' : cycle === 'lycee' ? '2de' : cycle === 'primaire' ? 'CE2' : '4e'
}

/** La valeur d'une option (« 2/6 », « 0,5 », « 12 cm »), pour refuser un leurre qui serait juste. */
function valeur(s: string): number | null {
  const m = /^(−?[\d\s]+(?:,\d+)?)(?:\/(\d+))?(?: ?(?:€|°|[a-zA-Z²]+))?$/.exec(s)
  if (!m || /^[\d]+x/.test(s)) return null
  const x = Number(m[1].replace(/\s/g, '').replace('−', '-').replace(',', '.'))
  return m[2] ? x / Number(m[2]) : x
}

/** Voisins du bon nombre, quand les erreurs plausibles ne suffisent pas. */
function voisins(r: string | number): (string | number)[] {
  if (typeof r !== 'number') return []
  const pas = Math.abs(r) >= 1000 ? 100 : Math.abs(r) >= 100 ? 10 : Number.isInteger(r) ? 1 : 0.1
  return [r + pas, r - pas, r + 2 * pas, r - 2 * pas, r + 3 * pas, r + 4 * pas]
}

/**
 * `count` questions de calcul pour cette classe : chaque fabrique passe à son
 * tour (pas cinq tables de suite), jamais deux fois le même énoncé.
 */
export function calculsDuDuel(seed: string, classe: string | null | undefined, count: number): ModeQuestion[] {
  const niveau = classeDeCalcul(classe)
  const rng = seededRng(`calculs:${niveau}:${seed}`)
  const alea: Alea = {
    n: (a, b) => intBetween(rng, a, b),
    un: (xs) => xs[Math.floor(rng() * xs.length)],
  }
  const petit = cycleOf(niveau) === 'primaire'
  const questions: ModeQuestion[] = []
  const vus = new Set<string>()
  for (let tour = 0; questions.length < count && tour < count * 4; tour++) {
    for (const fabrique of shuffleWith(rng, FABRIQUES[niveau])) {
      if (questions.length >= count) break
      const t = fabrique(alea)
      const bonne = ecrit(t.r)
      const cle = `${t.q}|${bonne}`
      if (vus.has(cle)) continue
      const leurres: string[] = []
      for (const f of [...t.faux, ...voisins(t.r)]) {
        // Au primaire, un nombre négatif n'existe pas encore.
        if (typeof f === 'number' && (!Number.isFinite(f) || (petit && f < 0))) continue
        const s = ecrit(f)
        if (valeur(s) !== null && valeur(s) === valeur(bonne)) continue
        if (s !== bonne && !leurres.includes(s) && !(petit && s.startsWith('−'))) leurres.push(s)
        if (leurres.length === 3) break
      }
      if (leurres.length < 3) continue
      vus.add(cle)
      const options = shuffleWith(rng, [bonne, ...leurres])
      questions.push({
        id: `calc-${niveau}-${cle}`,
        prompt: t.q,
        options,
        correctIndex: options.indexOf(bonne),
        explanation: t.e,
        subject: 'Maths',
      })
    }
  }
  return questions
}
