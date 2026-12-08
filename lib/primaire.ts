// -----------------------------------------------------------------------------
// LE PRIMAIRE (CP → CM2) — ce qui change pour un élève de 6 à 10 ans.
//
// 08/12/2026, Lucas : « lance le chantier du primaire ». Deux règles :
//
//   1. MARCEL LIT À VOIX HAUTE. Un CP ne lit pas encore : sans voix, l'app est
//      un mur. Au CP et au CE1 la voix part d'elle-même ; au CE2 elle attend le
//      bouton (l'élève lit, la voix dépanne). Au CM1 et au CM2, pas de voix :
//      l'élève lit seul (Lucas, 08/12 : « c'est nécessaire ? »).
//   2. PAS DE CHRONO au quiz. Douze secondes par question, manche jetée à zéro
//      (lib/quiz-chrono) : le temps d'entendre l'énoncé, un CP a déjà perdu.
//
// Et le texte à DIRE n'est pas le texte à LIRE : « 7 + ___ = 10 » se dit
// « 7 plus combien égale 10 », les ronds à compter ne se disent pas.
//
// Pur et testé. La voix elle-même est dans components/voix/useVoixHaute.
// -----------------------------------------------------------------------------

import { separerFigure } from '@/lib/figures/question'
import { cycleOf } from '@/lib/grades'

export function estPrimaire(classe: string | null | undefined): boolean {
  return cycleOf(classe) === 'primaire'
}

/** `auto` : la voix part seule ; `bouton` : elle attend un tap ; `null` : pas de voix. */
export type LectureVoix = 'auto' | 'bouton'

export function lectureVoix(classe: string | null | undefined, matiere?: string | null): LectureVoix | null {
  if (!estPrimaire(classe)) return null
  const c = (classe ?? '').trim()
  if (c === 'CP' || c === 'CE1') return 'auto'
  // Une langue s'apprend à l'oreille : en anglais, le bouton reste jusqu'au CM2.
  return c === 'CE2' || matiere === 'anglais' ? 'bouton' : null
}

/**
 * L'ANGLAIS SE DIT AVEC UNE VOIX ANGLAISE. Dans le contenu, l'anglais s'écrit
 * entre guillemets anglais : « Que veut dire “cat” ? ». Le morceau part alors
 * avec cette marque, que components/voix/useVoixHaute lit et retire.
 */
export const EN_ANGLAIS = '[en] '

/** Un texte → ses phrases françaises et ses morceaux anglais, dans l'ordre. */
function morceaux(texte: string): string[] {
  return texte
    .split(/(“[^”]+”)/)
    .flatMap((m) => (m.startsWith('“') ? [EN_ANGLAIS + m.slice(1, -1).replace(/\*+/g, '').replace(/_{3,}/g, ' … ').trim()] : enPhrases(prononcable(m))))
}

/** Les réponses sont-elles en anglais ? L'énoncé le dit : « en anglais », « Complète ». */
export function reponsesEnAnglais(question: string): boolean {
  return /en anglais|Complète “|Que réponds-tu|Quelle phrase anglaise/.test(separerFigure(question).enonce)
}

const PARTS: Record<string, string> = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 7: 'septième', 8: 'huitième', 9: 'neuvième', 10: 'dixième', 12: 'douzième', 100: 'centième' }

/** « 3/4 » se dit « trois quarts », pas « trois barre quatre ». */
function direFraction(tout: string, haut: string, bas: string): string {
  const part = PARTS[bas]
  if (!part) return tout
  return `${haut === '1' ? 'un' : haut} ${part}${haut === '1' || part === 'tiers' ? '' : 's'}`
}

/** Le texte tel qu'une voix doit le dire : ni étoiles, ni symboles, ni ronds. */
export function prononcable(texte: string): string {
  const calcul = /\d/.test(texte) && /[+×÷=−]/.test(texte)
  return texte
    .replace(/\*+/g, '')
    // « 1 000 » : sans l'espace, sinon la voix dit « un, zéro zéro zéro ».
    .replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1')
    .replace(/(\d+)\/(\d+)/g, direFraction)
    .replace(/_{3,}/g, calcul ? ' combien ' : ' quelque chose ')
    // Les ronds et carrés à compter : c'est à l'élève de les compter.
    .replace(/[●○■□▲△]+/g, ' ')
    .replace(/[«»“”]/g, ' ')
    .replace(/(\d)\s+[-–]\s+(?=\d)/g, '$1 moins ')
    .replace(/−/g, ' moins ')
    .replace(/\+/g, ' plus ')
    .replace(/×/g, ' fois ')
    .replace(/÷/g, ' divisé par ')
    .replace(/=/g, ' égale ')
    .replace(/</g, ' est plus petit que ')
    .replace(/>/g, ' est plus grand que ')
    .replace(/\s*[→·]\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
}

const aDire = (s: string) => /[\p{L}\p{N}]/u.test(s)

/** Découpe en phrases : Chrome coupe une synthèse trop longue. */
function enPhrases(texte: string): string[] {
  return (texte.match(/[^.!?…]+[.!?…]*/g) ?? []).map((p) => p.trim()).filter(aDire)
}

type QuestionDite = {
  question: string
  kind?: string | null
  options: readonly string[]
}

/**
 * Les réponses à LIRE SOI-MÊME : « Quel est ce mot ? » devant l'image d'un lapin,
 * « Comment on écrit… ? », « Tu ___ un vélo. » (as, a, ai). Les dire donnerait la
 * solution, ou quatre fois le même son : le français du CP et du CE1 en vit.
 */
export function reponsesMuettes(question: string): boolean {
  const { enonce, figure } = separerFigure(question)
  if (/^(image|mot)\s/.test(figure ?? '')) return true
  if (/^(Lis|Comment (on|ça s’)\s?écrit)/.test(enonce)) return true
  return /_{3,}/.test(enonce) && !/\d/.test(enonce)
}

/** La question, puis ses réponses : « 3, 2, 4, ou 5 ? » */
export function phrasesDeQuestion(q: QuestionDite): string[] {
  const enonce = morceaux(separerFigure(q.question).enonce)
  if (q.kind === 'true_false') return [...enonce, 'Vrai, ou faux ?']
  if (reponsesEnAnglais(q.question)) return [...enonce, ...q.options.map((o) => EN_ANGLAIS + o.replace(/[“”]/g, ''))]
  if (reponsesMuettes(q.question)) return enonce
  const options = q.options.map(prononcable).filter(aDire)
  if (options.length < 2) return enonce
  return [...enonce, `${options.slice(0, -1).join(', ')}, ou ${options[options.length - 1]} ?`]
}

/** Le verdict et son pourquoi, quand la réponse est corrigée. */
export function phrasesDeCorrection(
  juste: boolean,
  q: { question?: string; options: readonly string[]; correct_index: number; explanation?: string | null },
): string[] {
  const suite = morceaux(q.explanation ?? '')
  if (juste) return ['Bravo !', ...suite]
  const bonne = q.options[q.correct_index] ?? ''
  if (reponsesEnAnglais(q.question ?? '')) return ['La bonne réponse, c’est', EN_ANGLAIS + bonne.replace(/[“”]/g, ''), ...suite]
  return [`La bonne réponse, c’est ${prononcable(bonne)}.`, ...suite]
}

/** Un cours (le sous-ensemble Markdown de scripts/contenu/README) en phrases à dire. */
export function phrasesDuCours(contenu: string | null | undefined): string[] {
  const phrases: string[] = []
  for (const brute of (contenu ?? '').split('\n')) {
    const ligne = brute.trim()
    // Une figure (`% horloge 3:30`) se regarde, elle ne se dit pas.
    if (!ligne || ligne.startsWith('% ')) continue
    if (/^\|.*\|$/.test(ligne)) {
      if (ligne.includes('“')) {
        phrases.push(...ligne.slice(1, -1).split('|').flatMap(morceaux))
        continue
      }
      const cases = ligne.slice(1, -1).split('|').map(prononcable).filter(aDire)
      if (cases.length > 0) phrases.push(`${cases.join(', ')}.`)
      continue
    }
    // Le marqueur de tête part AVANT `prononcable`, qui lirait « > » comme
    // « est plus grand que » et « = » comme « égale ».
    const nue = ligne.replace(/^(#{1,4}|!>|>|=|~|@|-|\d+\.)\s+/, '')
    phrases.push(...morceaux(nue))
  }
  return phrases
}
