// Pool de questions d'une PARTIE RAPIDE (duel live lancé par QR code) et
// calibrage PvP de tous les duels de l'arène.
import { permuteQuizOptions } from '@/lib/quiz-shuffle'
import type { ModeQuestion } from '@/lib/defi-modes'
import {
  estQuestionCalibreePvp,
  questionsPvpPour,
} from '@/lib/duel/questions-pvp'

// Ligne brute de quiz_questions telle que lue par la page.
export type QuickQuestionRow = {
  id: string
  quiz_id: string
  question: string
  kind: 'mcq' | 'true_false'
  options: unknown
  correct_index: number
  explanation: string | null
}

// Ne garde que les questions jouables (≥ 2 options, bonne réponse dans les
// bornes) et les convertit en ModeQuestion. `subjectOf` résout la matière du
// quiz d'origine (Map quiz_id → subject côté appelant).
export function toModeQuestions(
  rows: QuickQuestionRow[] | null | undefined,
  subjectOf: (quizId: string) => string | null,
): ModeQuestion[] {
  return (rows ?? []).flatMap((r) => {
    const options = Array.isArray(r.options)
      ? r.options.filter((o): o is string => typeof o === 'string')
      : []
    if (
      options.length < 2 ||
      !Number.isInteger(r.correct_index) ||
      r.correct_index < 0 ||
      r.correct_index >= options.length
    ) {
      return []
    }
    const shuffled = permuteQuizOptions(r.kind, options, r.correct_index, r.id)
    return [
      {
        id: r.id,
        prompt: r.question,
        options: shuffled.options,
        correctIndex: shuffled.correctIndex,
        explanation: r.explanation,
        subject: subjectOf(r.quiz_id),
        kind: r.kind,
      },
    ]
  })
}

/**
 * Calibre un pool de questions pour l'espace Duel PvP :
 *   1. Priorise TOUJOURS la banque PvP dédiée (`questionsPvpPour`), calibrée au
 *      niveau exact de l'élève (6e → Terminale & Supérieur) : calcul mental pur
 *      en Maths et questions réflexes de 2 secondes dans toutes les matières ;
 *   2. Filtre strictement les questions de la base (`estQuestionCalibreePvp`)
 *      pour écarter tout énoncé long ou exercice calculatoire (ex. second degré)
 *      et ne les utilise qu'en complément si `targetCount` dépasse la banque.
 */
export function preparerPoolPvp(
  dbQuestions: readonly ModeQuestion[],
  {
    subject,
    grade,
    targetCount = 30,
    seed = 'pvp',
  }: {
    subject?: string | null
    grade?: string | null
    targetCount?: number
    seed?: string
  },
): ModeQuestion[] {
  const banquePrioritaire = questionsPvpPour({
    subject,
    grade,
    count: targetCount,
    seed,
  })

  // Les questions sans suffixe de répétition (`#r2`) passent toujours devant,
  // suivies des éventuelles questions courtes et simples de la base, puis du
  // rebouclage de la banque si nécessaire.
  const uniquesBanque = banquePrioritaire.filter((q) => !q.id.includes('#r'))
  const calibreesBase = dbQuestions
    .filter(estQuestionCalibreePvp)
    .slice()
    .sort((a, b) => a.prompt.length - b.prompt.length)
  const rebouclageBanque = banquePrioritaire.filter((q) => q.id.includes('#r'))

  const resultat: ModeQuestion[] = []
  const promptsVus = new Set<string>()

  for (const q of [...uniquesBanque, ...calibreesBase]) {
    const cle = q.prompt.trim().toLowerCase()
    if (promptsVus.has(cle)) continue
    promptsVus.add(cle)
    resultat.push(q)
    if (resultat.length >= targetCount) return resultat
  }

  for (const q of rebouclageBanque) {
    resultat.push(q)
    if (resultat.length >= targetCount) break
  }

  return resultat
}
