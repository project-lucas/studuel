// LES MATHS DU PRIMAIRE : le Calcul mental (du CP à la 5e) et la Marchande.
import { choisir, cranEcrit, entre, euros, melanger, nombre, rngDe, un, type Rng } from '@/lib/jeux/primaire/outils'
import type { Banque, Manche, MancheMonnaie } from '@/lib/jeux/primaire/types'

// ------------------------------------------------------------- calcul mental

type Calcul = { q: string; v: number; pas?: number; dire?: string; aide?: string; leurres?: readonly number[] }

const CALCULS: Record<number, readonly ((r: Rng, plus: number) => Calcul)[]> = {
  // CP : jusqu'à 10, les compléments, retirer.
  1: [
    (r) => { const a = entre(r, 1, 8), b = entre(r, 1, 10 - a); return { q: `${a} + ${b}`, v: a + b } },
    (r) => { const a = entre(r, 1, 9); return { q: `${a} + ___ = 10`, v: 10 - a, dire: `${a} plus combien égale 10 ?`, aide: `${a} + ${10 - a} = 10` } },
    (r) => { const a = entre(r, 3, 10), b = entre(r, 1, a - 1); return { q: `${a} − ${b}`, v: a - b } },
    (r) => { const a = entre(r, 1, 5); return { q: `${a} + ${a}`, v: 2 * a, aide: `C’est le double de ${a}.` } },
  ],
  // CE1 : jusqu'à 100, les dizaines, les doubles, les tables de 2, 5 et 10.
  2: [
    (r) => { const a = entre(r, 2, 9), b = entre(r, 3, 9); return { q: `${a} + ${b}`, v: a + b } },
    (r) => { const a = entre(r, 11, 68), b = entre(r, 1, 3) * 10; return { q: `${a} + ${b}`, v: a + b, pas: 10 } },
    (r) => { const a = entre(r, 1, 9) * 10; return { q: `${a} + ___ = 100`, v: 100 - a, pas: 10, dire: `${a} plus combien égale 100 ?` } },
    (r) => { const a = entre(r, 2, 10), t = un(r, [2, 5, 10]); return { q: `${a} × ${t}`, v: a * t, pas: t } },
    (r) => { const a = entre(r, 12, 20), b = entre(r, 2, 9); return { q: `${a} − ${b}`, v: a - b } },
    (r) => { const a = entre(r, 3, 15) * 2; return { q: `La moitié de ${a}`, v: a / 2 } },
  ],
  // CE2 : toutes les tables, jusqu'à 1 000.
  3: [
    (r) => { const a = entre(r, 3, 9), b = entre(r, 3, 9); return { q: `${a} × ${b}`, v: a * b, pas: a } },
    (r) => { const a = entre(r, 15, 68), b = entre(r, 12, 29); return { q: `${a} + ${b}`, v: a + b, pas: 10 } },
    (r) => { const a = entre(r, 3, 9), b = entre(r, 2, 9); return { q: `${a * b} ÷ ${a}`, v: b, aide: `${a} × ${b} = ${a * b}` } },
    (r) => { const a = entre(r, 2, 9) * 100, b = entre(r, 1, 9) * 10; return { q: `${a} + ${b}`, v: a + b, pas: 10 } },
    (r) => { const a = entre(r, 41, 98), b = entre(r, 2, 4) * 10 - 1; return { q: `${a} − ${b}`, v: a - b, aide: `Retire ${b + 1}, puis ajoute 1.` } },
    (r) => { const a = entre(r, 12, 45); return { q: `Le double de ${a}`, v: 2 * a, pas: 2 } },
  ],
  // CM1 : multiplier par 10 et 100, les quarts, les premiers décimaux.
  4: [
    (r) => { const a = entre(r, 12, 98), t = un(r, [10, 100]); return { q: `${a} × ${t}`, v: a * t, leurres: [a * t * 10, (a * t) / 10, a + t] } },
    (r) => { const a = entre(r, 3, 25) * 4; return { q: `Le quart de ${a}`, v: a / 4, aide: 'La moitié de la moitié.' } },
    (r) => { const a = entre(r, 11, 49) / 10, b = entre(r, 2, 9) / 10; return { q: `${nombre(a)} + ${nombre(b)}`, v: a + b, pas: 0.1 } },
    (r) => { const a = entre(r, 12, 29), b = entre(r, 3, 6); return { q: `${a} × ${b}`, v: a * b, pas: b, aide: `${Math.floor(a / 10) * 10} × ${b}, plus ${a % 10} × ${b}.` } },
    (r) => { const a = entre(r, 2, 9) * 100, b = entre(r, 1, 9) * 10 + entre(r, 1, 9); return { q: `${a} − ${b}`, v: a - b, pas: 10 } },
    (r) => { const a = entre(r, 6, 9), b = entre(r, 6, 9); return { q: `${a} × ${b}`, v: a * b, pas: a } },
  ],
  // CM2 : les décimaux, les pourcentages simples, les astuces.
  5: [
    (r) => { const a = entre(r, 12, 98) / 10, t = un(r, [10, 100]); return { q: `${nombre(a)} × ${t}`, v: a * t, leurres: [a * t * 10, (a * t) / 10, a + t] } },
    (r) => { const p = un(r, [50, 25, 10]), a = entre(r, 2, 20) * (p === 25 ? 4 : 10); return { q: `${p} % de ${a}`, v: (a * p) / 100, aide: p === 50 ? 'La moitié.' : p === 25 ? 'Le quart.' : 'On divise par 10.' } },
    (r) => { const a = entre(r, 3, 24) * 4; return { q: `${a} × 25`, v: a * 25, pas: 25, aide: '× 100, puis ÷ 4.' } },
    (r) => { const a = entre(r, 12, 45); return { q: `${a} × 11`, v: a * 11, pas: 11, aide: `${a} × 10, plus ${a}.` } },
    (r) => { const a = entre(r, 25, 99) / 10, b = entre(r, 11, 24) / 10; return { q: `${nombre(a)} − ${nombre(b)}`, v: a - b, pas: 0.1 } },
    (r) => { const a = entre(r, 3, 12), b = entre(r, 12, 25); return { q: `${a * b} ÷ ${a}`, v: b } },
  ],
  // 6e et 5e : priorités, relatifs, pourcentages, fractions.
  6: [
    (r, x) => { const a = entre(r, 2, 9 + x), b = entre(r, 2, 9), c = entre(r, 2, 9); return { q: `${a} + ${b} × ${c}`, v: a + b * c, aide: 'La multiplication d’abord.' } },
    (r, x) => { const a = entre(r, 2, 12 + x), b = entre(r, a + 1, a + 14); return { q: `${a} − ${b}`, v: a - b, aide: `On passe sous zéro : ${nombre(a - b)}.` } },
    (r, x) => { const p = un(r, [5, 15, 20, 30, 40]), a = entre(r, 1, 9 + x) * 20; return { q: `${p} % de ${a}`, v: (a * p) / 100, aide: `10 % de ${a}, c’est ${a / 10}.` } },
    (r, x) => { const d = un(r, [3, 4, 5]), n = entre(r, 2, d - 1), a = entre(r, 2, 9 + x) * d; return { q: `${n}/${d} de ${a}`, v: (a / d) * n, aide: `${a} ÷ ${d}, puis × ${n}.` } },
    (r, x) => { const a = entre(r, 3, 12 + x) * un(r, [1, 10]), b = un(r, [0.5, 0.1, 0.2]); return { q: `${a} × ${nombre(b)}`, v: a * b, pas: 1 } },
    (r, x) => { const a = -entre(r, 2, 9 + x), b = entre(r, 2, 15); return { q: `${nombre(a)} + ${b}`, v: a + b } },
  ],
}

export const banqueCalcul: Banque = (graine, n, cran) => {
  const r = rngDe(`calcul:${graine}`)
  const niveau = cranEcrit(cran)
  const modeles = CALCULS[niveau]
  const vus = new Set<string>()
  const sortie: Manche[] = []
  for (let i = 0; sortie.length < n; i++) {
    const c = modeles[i % modeles.length](r, Math.max(0, cran - 6))
    // Une question déjà posée repasse seulement si les petits nombres manquent.
    if (vus.has(c.q) && i < n * 8) continue
    vus.add(c.q)
    const v = Math.round(c.v * 1000) / 1000
    const pas = c.pas ?? 1
    const leurres = melanger(r, c.leurres ?? [v + pas, v - pas, v + 2 * pas, v + 10 * (pas >= 1 ? 1 : pas), v - 2 * pas, v + 3 * pas])
      .map((x) => Math.round(x * 1000) / 1000)
      .filter((x, k, t) => x !== v && t.indexOf(x) === k && (x >= 0 || (niveau === 6 && v < 12)))
      .slice(0, 3)
    const propre = c.q.includes('=') || !/[+−×÷]/.test(c.q) ? c.q : `${c.q} = ?`
    sortie.push({
      type: 'choix',
      affichage: 'nombres',
      consigne: propre,
      dire: c.dire ? [c.dire] : [c.q.replace('−', 'moins').replace('+', 'plus').replace('×', 'fois').replace('÷', 'divisé par')],
      explication: c.aide ?? `${c.q} = ${nombre(v)}`,
      ...choisir(r, { texte: nombre(v) }, leurres.map((x) => ({ texte: nombre(x) }))),
    })
  }
  return sortie
}

// ---------------------------------------------------------------- marchande

const PETITS = ['pomme', 'banane', 'citron', 'poire', 'carotte', 'bonbon', 'cookie', 'crayon', 'oeuf', 'fraise']
const MOYENS = ['livre', 'ballon', 'chapeau', 'gateau', 'parapluie', 'cadeau', 'pain', 'lait', 'tshirt', 'jus']
const GRANDS = ['velo', 'robe', 'chaussure', 'cartable', 'pull', 'chaise', 'guitare']
const E = 100

/** L'article avec son article : « la pomme » ne sert à rien ici, le prix suffit. */
function payer(articles: MancheMonnaie['articles'], cible: number, tiroir: readonly number[], consigne = `Ça coûte ${euros(cible)}. Paie !`): MancheMonnaie {
  return { type: 'monnaie', consigne, articles, cible, tiroir, explication: `Il fallait poser ${euros(cible)}.` }
}

function rendre(articles: MancheMonnaie['articles'], recu: number, tiroir: readonly number[]): MancheMonnaie {
  const prix = articles.reduce((s, a) => s + a.prix, 0)
  return {
    type: 'monnaie',
    consigne: `Ça coûte ${euros(prix)}. On te donne ${euros(recu)}. Rends la monnaie !`,
    articles,
    cible: recu - prix,
    recu,
    tiroir,
    explication: `${euros(recu)} − ${euros(prix)} = ${euros(recu - prix)}`,
  }
}

const MARCHANDE: Record<number, readonly ((r: Rng) => MancheMonnaie)[]> = {
  1: [
    (r) => { const p = entre(r, 2, 6) * E; return payer([{ image: un(r, PETITS), prix: p }], p, [E, 2 * E]) },
    (r) => { const p = entre(r, 5, 10) * E; return payer([{ image: un(r, MOYENS), prix: p }], p, [E, 2 * E, 5 * E]) },
  ],
  2: [
    (r) => { const p = entre(r, 11, 29) * E; return payer([{ image: un(r, MOYENS), prix: p }], p, [E, 2 * E, 5 * E, 10 * E]) },
    (r) => { const p = entre(r, 24, 59) * E; return payer([{ image: un(r, GRANDS), prix: p }], p, [E, 2 * E, 5 * E, 10 * E, 20 * E]) },
    (r) => { const p = entre(r, 4, 9) * E; return rendre([{ image: un(r, PETITS), prix: p }], 10 * E, [E, 2 * E, 5 * E]) },
  ],
  3: [
    (r) => { const p = entre(r, 8, 18) * E; return rendre([{ image: un(r, MOYENS), prix: p }], 20 * E, [E, 2 * E, 5 * E, 10 * E]) },
    (r) => { const a = entre(r, 6, 19) * E, b = entre(r, 5, 18) * E; return payer([{ image: un(r, MOYENS), prix: a }, { image: un(r, PETITS), prix: b }], a + b, [E, 2 * E, 5 * E, 10 * E, 20 * E], 'Deux articles : paie le total !') },
    (r) => { const p = entre(r, 4, 18) * 50 + 50; return payer([{ image: un(r, PETITS), prix: p }], p, [50, E, 2 * E, 5 * E]) },
  ],
  4: [
    (r) => { const p = entre(r, 12, 95) * 10; return payer([{ image: un(r, PETITS), prix: p }], p, [10, 20, 50, E, 2 * E, 5 * E]) },
    (r) => { const p = entre(r, 22, 45) * 10; return rendre([{ image: un(r, PETITS), prix: p }], 5 * E, [10, 20, 50, E, 2 * E]) },
    (r) => { const a = entre(r, 12, 60) * 10, b = entre(r, 11, 60) * 10; return payer([{ image: un(r, PETITS), prix: a }, { image: un(r, MOYENS), prix: b }], a + b, [10, 20, 50, E, 2 * E, 5 * E], 'Deux articles : paie le total !') },
  ],
  5: [
    (r) => { const p = entre(r, 21, 180) * 5; return payer([{ image: un(r, PETITS), prix: p }], p, [5, 10, 20, 50, E, 2 * E, 5 * E]) },
    (r) => { const a = entre(r, 21, 90) * 10, b = entre(r, 21, 80) * 10; return rendre([{ image: un(r, MOYENS), prix: a }, { image: un(r, PETITS), prix: b }], 20 * E, [10, 20, 50, E, 2 * E, 5 * E, 10 * E]) },
    (r) => { const a = entre(r, 3, 9) * 50, n = entre(r, 3, 5); return payer(Array.from({ length: n }, () => ({ image: 'cookie', prix: a })), a * n, [10, 20, 50, E, 2 * E, 5 * E, 10 * E], `${n} cookies à ${euros(a)} : paie !`) },
    (r) => { const p = entre(r, 2, 12) * 10 * E; return { ...payer([{ image: un(r, GRANDS), prix: p }], p / 2, [E, 2 * E, 5 * E, 10 * E, 20 * E], `${euros(p)}, mais c’est moitié prix. Paie !`), explication: `La moitié de ${euros(p)}, c’est ${euros(p / 2)}.` } },
  ],
  6: [
    (r) => { const p = entre(r, 2, 12) * 10 * E, t = un(r, [10, 20, 30, 40]); return { ...payer([{ image: un(r, GRANDS), prix: p }], p - (p * t) / 100, [E, 2 * E, 5 * E, 10 * E, 20 * E], `${euros(p)}, moins ${t} %. Paie !`), explication: `${t} % de ${euros(p)}, c’est ${euros((p * t) / 100)} de moins.` } },
    (r) => { const k = un(r, [4, 5, 6]), u = entre(r, 4, 12) * 50, m = entre(r, 7, 10); return { ...payer([{ image: 'pomme', prix: u * k }], u * m, [50, E, 2 * E, 5 * E, 10 * E, 20 * E], `${k} kg coûtent ${euros(u * k)}. Paie ${m} kg !`), explication: `1 kg coûte ${euros(u)}, donc ${m} kg coûtent ${euros(u * m)}.` } },
    (r) => { const a = entre(r, 101, 190) * 5, b = entre(r, 61, 150) * 5; return rendre([{ image: un(r, MOYENS), prix: a }, { image: un(r, PETITS), prix: b }], 20 * E, [5, 10, 20, 50, E, 2 * E, 5 * E, 10 * E]) },
    (r) => { const p = entre(r, 2, 8) * 20 * E; return { ...payer([{ image: un(r, GRANDS), prix: p }], p + p / 10, [E, 2 * E, 5 * E, 10 * E, 20 * E, 50 * E], `${euros(p)}, plus 10 %. Paie !`), explication: `10 % de ${euros(p)}, c’est ${euros(p / 10)} de plus.` } },
  ],
}

export const banqueMarchande: Banque = (graine, n, cran) => {
  const r = rngDe(`marchande:${graine}`)
  const modeles = MARCHANDE[cranEcrit(cran)]
  return Array.from({ length: n }, (_, i) => modeles[i % modeles.length](r))
}
