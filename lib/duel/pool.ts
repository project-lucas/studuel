// -----------------------------------------------------------------------------
// LES QUESTIONS D'UN DUEL (08/12/2026) — la bonne matière, la bonne classe, du neuf.
//
// Ce que Lucas a vu : « quand on fait de l'art plastique, on a des questions de
// français […] on revient vite sur les mêmes questions ». L'ancien tirage servait
// toujours une banque de 160 questions AVANT la base, et toute matière qu'elle ne
// connaissait pas y devenait « Français ».
//
// Les règles, maintenant :
//   1. UNE MATIÈRE, JAMAIS UNE AUTRE : on ne complète qu'avec la même matière ;
//   2. SA CLASSE D'ABORD, puis celles d'en dessous (déjà vues en cours), et celle
//      d'au-dessus en tout dernier ;
//   3. LE JAMAIS-VU D'ABORD, puis ce qu'on a vu il y a le plus longtemps ;
//   4. UNE QUESTION QUI TIENT TOUTE SEULE : courte, sans dessin, sans « ce texte »
//      ni « selon le cours » ;
//   5. les maths restent 100 % calcul mental (lib/duel/calculs).
//
// Pur : la lecture de la base est dans pool-server.ts.
// -----------------------------------------------------------------------------

import type { ModeQuestion } from '@/lib/defi-modes'
import { estQuestionCalibreePvp } from '@/lib/duel/questions-pvp'
import { empreinte } from '@/lib/duel/vues'
import { aUneFigure } from '@/lib/figures/question'
import { contentLevelFor, isTechno } from '@/lib/grades'
import { shuffleWith } from '@/lib/jeux/shuffle'
import { classeSup, infoClasseSup } from '@/lib/superieur/cursus'

const SCOLAIRE = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e', '2de', '1re', 'Tle'] as const

/**
 * Les niveaux où chercher, du plus proche au plus lointain : sa classe, les deux
 * d'en dessous, puis celle d'au-dessus. On ne passe jamais du primaire au collège.
 */
export function niveauxDuDuel(classe: string | null | undefined): string[] {
  const niveau = contentLevelFor(classe)
  const sup = infoClasseSup(niveau)
  if (sup) {
    const annees = sup.cursus.annees
    const i = annees.indexOf(sup.annee)
    return [niveau, ...annees.slice(0, i).reverse().map((a) => classeSup(sup.cursus, a))]
  }
  const i = (SCOLAIRE as readonly string[]).indexOf(niveau)
  if (i === -1) return ['3e', '4e']
  const ordre = [i, i - 1, i - 2, i + 1].filter((k) => k >= 0 && k < SCOLAIRE.length)
  // Le CP n'a personne en dessous : son CE1 de complément serait trop dur.
  const primaire = i <= 4
  return ordre.filter((k) => (primaire ? k <= i : true)).map((k) => SCOLAIRE[k])
}

/** En voie technologique, la matière a parfois son propre programme. */
const VOIE_TECHNO: Record<string, string> = {
  maths: 'maths-techno',
  'histoire-geo': 'histoire-geo-techno',
  philosophie: 'philosophie-techno',
}

/** Les slugs de contenu d'une matière pour cette classe, le plus juste d'abord. */
export function slugsDuDuel(slug: string, classe: string | null | undefined): string[] {
  const techno = isTechno(classe) ? VOIE_TECHNO[slug] : undefined
  return techno ? [techno, slug] : [slug]
}

/** Elle renvoie à un cours, un texte ou un dessin que le joueur n'a pas sous les yeux. */
const HORS_CONTEXTE_RE =
  /\b(selon|dans|d['’]après) (le|ce) (cours|chapitre|th[eè]me)|\bcit[eé]e?s? (dans|en|par) le cours|\ble cours\b|\bdu cours\b|\bla le[çc]on\b|\bci-dess(us|ous)|\bdans (l['’]exemple|cet exemple)|\b(le th[eè]me|le chapitre) (retient|montre|pr[eé]sente)|\b(cet extrait|ce texte|ce document|ce passage|ce sch[eé]ma|ce graphique|cette image|cette photo|cette carte|ce tableau)\b/i

/** Le français : une question sur « la pièce » ou « le recueil » sans dire lesquels. */
const OEUVRE_SANS_NOM_RE =
  /\b(la pi[eè]ce|le roman|le recueil|le conte|la nouvelle|le r[eé]cit|du r[eé]cit|du roman|du recueil|du conte|le po[eè]me|le texte|le livre|le narrateur|la fable|ce roman|ce recueil|cette pi[eè]ce|ces po[eè]mes|ces romans|ces textes|ce livre|ce r[eé]cit|ce conte|ces images|ces vers|l['’]auteur|le h[eé]ros|l['’]h[eé]ro[iï]ne)\b|(?:^|[\s«])l['’][œo]e?uvre\b/i

/** Cette question peut-elle tomber en duel, toute seule ? */
export function estQuestionDeDuel(q: ModeQuestion, slug: string): boolean {
  if (!estQuestionCalibreePvp(q)) return false
  if (aUneFigure(q.prompt) || q.image) return false
  if (HORS_CONTEXTE_RE.test(q.prompt)) return false
  if (slug === 'francais' && OEUVRE_SANS_NOM_RE.test(q.prompt)) return false
  return new Set(q.options.map((o) => o.trim().toLowerCase())).size === q.options.length
}

/** Le duel n'a pas d'italique : les étoiles du cours s'y verraient. */
export function sansEtoiles(q: ModeQuestion): ModeQuestion {
  const net = (s: string) => s.replace(/\*{1,2}([^*]+)\*{1,2}/g, '$1')
  return { ...q, prompt: net(q.prompt), options: q.options.map(net), explanation: q.explanation ? net(q.explanation) : q.explanation }
}

const cle = (q: ModeQuestion) => empreinte(q.prompt)
const estVraiFaux = (q: ModeQuestion) => q.options.length === 2

/** Un vrai/faux sur quatre au plus, tant qu'il reste autre chose. */
function espacerVraiFaux(qs: readonly ModeQuestion[]): ModeQuestion[] {
  const devant: ModeQuestion[] = []
  const fin: ModeQuestion[] = []
  let vf = 0
  for (const q of qs) {
    if (!estVraiFaux(q)) devant.push(q)
    else if ((vf + 1) * 4 <= devant.length + 1) {
      vf++
      devant.push(q)
    } else fin.push(q)
  }
  return [...devant, ...fin]
}

export type SourcesDuel = {
  /** Les questions de la base, niveau par niveau, du plus proche au plus lointain. */
  niveaux: readonly (readonly ModeQuestion[])[]
  /** La banque écrite pour le duel, à sa classe. */
  banque?: readonly ModeQuestion[]
  /** Les questions des jeux de la matière : du sel, jamais le plat. */
  salon?: readonly ModeQuestion[]
  /** Ce que l'élève a déjà vu (id ou empreinte), du plus récent au plus ancien. */
  vues?: readonly string[]
  count: number
  rng: () => number
}

/** La part des jeux de salon dans un duel. */
export const PART_SALON = 0.2
/** La part de la banque écrite pour le duel, quand la matière en a une. */
export const PART_BANQUE = 0.6

/**
 * Compose le paquet d'un duel. Un duel ne pose qu'une douzaine de questions sur les
 * trente préparées : c'est donc la TÊTE du paquet qui compte — que du jamais vu.
 */
export function composerDuel({ niveaux, banque = [], salon = [], vues = [], count, rng }: SourcesDuel): ModeQuestion[] {
  const rang = new Map<string, number>()
  vues.forEach((v, i) => {
    if (!rang.has(v)) rang.set(v, i)
  })
  const rangDe = (q: ModeQuestion) => {
    const r = [rang.get(q.id), rang.get(cle(q))].filter((x): x is number => x !== undefined)
    return r.length ? Math.min(...r) : null
  }

  const prises = new Set<string>()
  const uniques = (qs: readonly ModeQuestion[]) =>
    qs.filter((q) => {
      const k = cle(q)
      if (prises.has(k)) return false
      prises.add(k)
      return true
    })

  const dejaVues: ModeQuestion[] = []
  const neuves = (qs: readonly ModeQuestion[]) => {
    const out: ModeQuestion[] = []
    for (const q of shuffleWith(rng, uniques(qs))) (rangDe(q) === null ? out : dejaVues).push(q)
    return out
  }

  const [saClasse = [], ...autres] = niveaux
  const deBanque = neuves(banque)
  const deClasse = neuves(saClasse)
  const sel = neuves(salon)
  const nbSel = Math.min(sel.length, Math.floor(count * PART_SALON))
  // La banque, écrite pour le duel, mène ; sans cette part, les 1 600 questions
  // très pointues du français de 1re l'auraient noyée.
  const aPrendre = count - nbSel
  const nbBanque = Math.min(deBanque.length, Math.max(Math.ceil(aPrendre * PART_BANQUE), aPrendre - deClasse.length))
  const coeur = [
    ...deBanque.slice(0, nbBanque),
    ...deClasse.slice(0, aPrendre - nbBanque),
    ...deBanque.slice(nbBanque),
    ...deClasse.slice(aPrendre - nbBanque),
  ]
  // Le sel se mêle au cœur ; le surplus ne sert que si le cœur est court.
  const tete = shuffleWith(rng, [...coeur.slice(0, count - nbSel), ...sel.slice(0, nbSel)])
  const suite = [...coeur.slice(count - nbSel), ...sel.slice(nbSel)]
  const voisins = autres.flatMap((qs) => neuves(qs))
  const anciennes = dejaVues.sort((a, b) => (rangDe(b) ?? 0) - (rangDe(a) ?? 0))

  return [...espacerVraiFaux(tete), ...suite, ...espacerVraiFaux(voisins), ...anciennes].slice(0, count)
}

/** Un mélange équilibré de plusieurs matières : une de chaque, à tour de rôle. */
export function melangerMatieres(parMatiere: readonly (readonly ModeQuestion[])[], count: number, rng: () => number): ModeQuestion[] {
  const files = shuffleWith(rng, parMatiere.map((qs) => [...qs]).filter((qs) => qs.length > 0))
  const out: ModeQuestion[] = []
  const prises = new Set<string>()
  while (out.length < count && files.some((f) => f.length > 0)) {
    for (const f of files) {
      const q = f.shift()
      if (!q || prises.has(cle(q))) continue
      prises.add(cle(q))
      out.push(q)
      if (out.length >= count) break
    }
  }
  return out
}
