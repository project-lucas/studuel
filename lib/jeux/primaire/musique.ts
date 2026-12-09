// L'OREILLE D'OR : quel instrument ? ça monte ou ça descend ? refais le rythme.
// Les airs sont de petites phrases inventées pour le jeu.
import { choisir, cranEcrit, entre, melanger, rngDe, un, type Rng } from '@/lib/jeux/primaire/outils'
import type { Banque, InstrumentId, Manche, Note, Son } from '@/lib/jeux/primaire/types'

export const NOMS_INSTRUMENTS: Record<InstrumentId, string> = {
  guitare: 'la guitare', piano: 'le piano', trompette: 'la trompette', tambour: 'le tambour', violon: 'le violon',
  flute: 'la flûte', maracas: 'les maracas', xylophone: 'le xylophone', cloche: 'la cloche',
}
const TOUS = Object.keys(NOMS_INSTRUMENTS) as InstrumentId[]

/** La famille de chaque instrument. */
export const FAMILLE: Record<InstrumentId, 'Cordes' | 'Vents' | 'Percussions'> = {
  guitare: 'Cordes', piano: 'Cordes', violon: 'Cordes', trompette: 'Vents', flute: 'Vents',
  tambour: 'Percussions', maracas: 'Percussions', xylophone: 'Percussions', cloche: 'Percussions',
}

/** Le registre où chaque instrument sonne bien. */
const BASE: Record<InstrumentId, number> = { guitare: 52, piano: 60, trompette: 60, tambour: 60, violon: 64, flute: 72, maracas: 60, xylophone: 72, cloche: 67 }
const AIRS: readonly (readonly (readonly [number, number])[])[] = [
  [[0, 1], [4, 1], [7, 1], [4, 1], [0, 2]],
  [[0, 0.5], [2, 0.5], [4, 1], [7, 1], [5, 0.5], [4, 0.5], [0, 2]],
  [[7, 1], [4, 1], [5, 1], [2, 1], [0, 2]],
  [[0, 1], [0, 1], [7, 1], [9, 1], [7, 2]],
]

function air(r: Rng, instrument: InstrumentId): Son {
  if (instrument === 'cloche') return { instrument, notes: [[67, 2], [67, 2], [67, 2]], tempo: 100 }
  return { instrument, tempo: 138, notes: un(r, AIRS).map(([d, t]): Note => [BASE[instrument] + d, t]) }
}

// Ceux qu'un enfant pourrait confondre de bonne foi (la guitare et le piano
// synthétisés, le xylophone et la cloche) ne se rencontrent qu'à partir du CM1.
const PROCHES: readonly (readonly InstrumentId[])[] = [['guitare', 'piano', 'xylophone', 'cloche'], ['tambour', 'maracas'], ['violon', 'trompette', 'flute']]
const proches = (a: InstrumentId, b: InstrumentId) => PROCHES.some((g) => g.includes(a) && g.includes(b))

function instrument(r: Rng, parmi: readonly InstrumentId[], facile: boolean, choix: number): Manche {
  const bon = un(r, parmi)
  const leurres: InstrumentId[] = []
  for (const x of melanger(r, TOUS)) {
    if (leurres.length < choix - 1 && x !== bon && !(facile && [bon, ...leurres].some((y) => proches(x, y)))) leurres.push(x)
  }
  return {
    type: 'choix', affichage: 'images', consigne: 'Quel instrument joue ?', son: air(r, bon),
    explication: `C’est ${NOMS_INSTRUMENTS[bon]}.`,
    ...choisir(r, { image: bon }, leurres.map((image) => ({ image }))),
  }
}

function oui(r: Rng, consigne: string, son: Son, bonne: string, autres: readonly string[], explication: string): Manche {
  return { type: 'choix', affichage: 'liste', consigne, son, explication, ...choisir(r, { texte: bonne }, autres.map((texte) => ({ texte }))) }
}

const monte = (r: Rng): Manche => {
  const haut = r() < 0.5
  const i = un(r, ['piano', 'flute', 'xylophone'] as const)
  const notes = [0, 2, 4, 5, 7].map((d): Note => [BASE[i] + (haut ? d : 7 - d), 0.75])
  return oui(r, 'Ça monte ou ça descend ?', { instrument: i, notes }, haut ? 'Ça monte' : 'Ça descend', [haut ? 'Ça descend' : 'Ça monte'], haut ? 'Du grave vers l’aigu.' : 'De l’aigu vers le grave.')
}
const grave = (r: Rng): Manche => {
  const g = r() < 0.5
  return oui(r, 'Grave ou aigu ?', { instrument: 'piano', notes: Array.from({ length: 3 }, (): Note => [g ? 40 : 88, 1]) }, g ? 'Grave' : 'Aigu', [g ? 'Aigu' : 'Grave'], g ? 'Grave, comme un ours.' : 'Aigu, comme une souris.')
}
const force = (r: Rng): Manche => {
  const f = r() < 0.5
  return oui(r, 'Fort ou doux ?', { instrument: 'trompette', tempo: 138, notes: [0, 4, 7, 4].map((d): Note => [60 + d, 1, f ? 1.4 : 0.16]) }, f ? 'Fort' : 'Doux', [f ? 'Doux' : 'Fort'], f ? 'Fort se dit « forte ».' : 'Doux se dit « piano ».')
}
const vitesse = (r: Rng): Manche => {
  const v = r() < 0.5
  return oui(r, 'Rapide ou lent ?', { instrument: 'piano', tempo: v ? 220 : 62, notes: [0, 4, 7, 4, 0].map((d): Note => [60 + d, 1]) }, v ? 'Rapide' : 'Lent', [v ? 'Lent' : 'Rapide'], v ? 'Rapide se dit « allegro ».' : 'Lent se dit « adagio ».')
}
const compte = (r: Rng): Manche => {
  const n = entre(r, 3, 6)
  return oui(r, 'Combien de notes ?', { instrument: 'xylophone', tempo: 110, notes: Array.from({ length: n }, (): Note => [72 + un(r, [0, 2, 4, 7]), 1]) }, String(n), [String(n + 1), String(n - 1)], `Il y en avait ${n}.`)
}
const famille = (r: Rng): Manche => {
  const i = un(r, TOUS.filter((x) => x !== 'piano' && x !== 'xylophone'))
  const f = FAMILLE[i]
  return oui(r, 'Quelle famille d’instruments ?', air(r, i), f, ['Cordes', 'Vents', 'Percussions'].filter((x) => x !== f), `C’est ${NOMS_INSTRUMENTS[i]}.`)
}
const mode = (r: Rng): Manche => {
  const gai = r() < 0.5
  const i = un(r, ['piano', 'guitare'] as const)
  const t = gai ? 4 : 3
  return oui(r, 'Majeur ou mineur ?', { instrument: i, tempo: 100, notes: [0, t, 7, t, 0].map((d): Note => [BASE[i] + d, 1]) }, gai ? 'Majeur (gai)' : 'Mineur (triste)', [gai ? 'Mineur (triste)' : 'Majeur (gai)'], gai ? 'Le majeur sonne gai.' : 'Le mineur sonne triste.')
}
const mesure = (r: Rng): Manche => {
  const n = un(r, [2, 3, 4])
  return oui(r, 'À combien de temps ?', { instrument: 'tambour', tempo: 132, notes: Array.from({ length: n * 3 }, (_, k): Note => [60, 1, k % n === 0 ? 1.4 : 0.35]) }, `${n} temps`, [2, 3, 4].filter((x) => x !== n).map((x) => `${x} temps`), 'Le premier temps est le plus fort.')
}

// ---------------------------------------------------------------- le rythme

const RYTHMES: Record<number, readonly (readonly number[])[]> = {
  1: [[1, 1], [1, 1, 1], [1, 0.5, 1]],
  2: [[1, 1, 1, 1], [0.5, 0.5, 1], [1, 0.5, 0.5]],
  3: [[0.5, 0.5, 1, 1], [1, 0.5, 0.5, 1], [1, 1, 0.5, 0.5]],
  4: [[0.5, 0.5, 1, 0.5, 0.5], [1, 0.5, 0.5, 1, 1], [1.5, 0.5, 1, 1]],
  5: [[0.5, 0.5, 0.5, 0.5, 1, 1], [1.5, 0.5, 0.5, 0.5, 1], [1, 0.5, 1, 0.5, 1]],
  6: [[0.5, 1, 0.5, 1, 1, 0.5], [1.5, 0.5, 1, 0.5, 0.5, 1], [0.5, 0.5, 1, 0.5, 1, 0.5, 1]],
}
const rythme = (r: Rng, c: number): Manche => ({
  type: 'rythme',
  consigne: 'Écoute, puis refais le rythme',
  explication: 'Réécoute-le dans ta tête : court, long…',
  son: { instrument: 'tambour', tempo: 92, notes: un(r, RYTHMES[c]).map((t): Note => [60, t]) },
})

/**
 * L'enfant a-t-il refait le rythme ? Même nombre de coups, et des écarts de même
 * proportion : on ne juge pas la vitesse, seulement le dessin.
 */
export function jugerRythme(attendu: readonly number[], taps: readonly number[], tolerance = 0.4): boolean {
  if (taps.length !== attendu.length) return false
  const ecarts = (l: readonly number[]) => l.slice(1).map((v, i) => v - l[i])
  const a = ecarts(attendu)
  const b = ecarts(taps)
  const total = (l: readonly number[]) => l.reduce((s, v) => s + v, 0)
  const ta = total(a)
  const tb = total(b)
  if (tb <= 0) return false
  // Trois fois trop vite ou trop lent : ce n'est plus le même rythme.
  if (tb / ta > 2.2 || tb / ta < 0.45) return false
  return a.every((v, i) => Math.abs(b[i] * (ta / tb) - v) <= v * tolerance + 60)
}

const FACILES: readonly InstrumentId[] = ['tambour', 'guitare', 'flute', 'trompette', 'cloche', 'piano', 'violon']

export const banqueOreille: Banque = (graine, n, cran) => {
  const r = rngDe(`oreille:${graine}`)
  const c = cranEcrit(cran)
  const recette: readonly (() => Manche)[] = {
    1: [() => instrument(r, FACILES, true, 3), () => instrument(r, FACILES, true, 3), () => rythme(r, 1)],
    2: [() => instrument(r, TOUS, true, 3), () => grave(r), () => rythme(r, 2)],
    3: [() => instrument(r, TOUS, true, 3), () => monte(r), () => rythme(r, 3), () => grave(r)],
    4: [() => instrument(r, TOUS, false, 4), () => force(r), () => rythme(r, 4), () => monte(r)],
    5: [() => instrument(r, TOUS, false, 4), () => famille(r), () => rythme(r, 5), () => compte(r), () => vitesse(r)],
    6: [() => famille(r), () => mode(r), () => rythme(r, 6), () => mesure(r), () => instrument(r, TOUS, false, 4)],
  }[c]!
  let dernier = ''
  return Array.from({ length: n }, (_, i) => {
    let m = recette[i % recette.length]()
    // Pas deux fois de suite le même instrument.
    for (let k = 0; k < 6 && m.explication === dernier && m.type === 'choix'; k++) m = recette[i % recette.length]()
    dernier = m.explication ?? ''
    return m
  })
}
