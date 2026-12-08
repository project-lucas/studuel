import { aUneFigure } from '@/lib/figures/question'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getGradeQuizzesCached } from '@/lib/catalog'
import type { ModeQuestion } from '@/lib/defi-modes'
import { permuteQuizOptions } from '@/lib/quiz-shuffle'
import { HORS_NIVEAU, type QuizQuestion } from '@/lib/types'
import { QUESTIONS_DU_DEFI, QUIZ_DU_DEFI, graineDeLaGrille, tirerEnCommun } from './defi-jour'

// LE VIVIER DE LA TOUR : des questions de TOUT le programme de l'élève, toutes
// matières mêlées. Le catalogue des quiz de la classe sort du cache serveur
// (le même que l'arène) ; seules les questions des quiz tirés sont lues.

const QUIZ_TIRES = 16
const QUESTIONS = 60

function melange<T>(liste: readonly T[]): T[] {
  const a = [...liste]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Soixante questions au plus, tirées de seize quiz de la classe. [] si la classe n'a rien. */
export async function vivierToutProgramme(supabase: SupabaseClient, grade: string): Promise<ModeQuestion[]> {
  const catalogue = await getGradeQuizzesCached(grade, HORS_NIVEAU)
  const tires = melange(catalogue).slice(0, QUIZ_TIRES)
  if (tires.length === 0) return []
  const matiere = new Map(tires.map((q) => [q.id, q.subject]))
  const { data } = await supabase
    .from('quiz_questions')
    .select('id, quiz_id, question, kind, options, correct_index, explanation, position')
    .in('quiz_id', tires.map((q) => q.id))
    .returns<QuizQuestion[]>()
  const valides = (data ?? []).filter(
    (q) => !aUneFigure(q.question) && Array.isArray(q.options) && q.options.length >= 2 && q.correct_index >= 0 && q.correct_index < q.options.length,
  )
  return melange(valides)
    .slice(0, QUESTIONS)
    .map((q) => {
      const m = permuteQuizOptions(q.kind, q.options, q.correct_index, q.id)
      return {
        id: q.id,
        prompt: q.question,
        options: m.options,
        correctIndex: m.correctIndex,
        explanation: q.explanation,
        subject: matiere.get(q.quiz_id) ?? null,
      }
    })
}

/**
 * LA GRILLE DU DÉFI DU JOUR : les mêmes questions, dans le même ordre, pour
 * toute la classe. Les quiz puis les questions sont tirés par la graine du
 * jour et de la classe (lib/profondeur/defi-jour.ts), jamais par Math.random.
 */
export async function vivierDuJour(supabase: SupabaseClient, grade: string, jour: string): Promise<ModeQuestion[]> {
  const catalogue = await getGradeQuizzesCached(grade, HORS_NIVEAU)
  const g = graineDeLaGrille(jour, grade)
  const tires = tirerEnCommun(catalogue, QUIZ_DU_DEFI, (q) => q.id, g)
  if (tires.length === 0) return []
  const matiere = new Map(tires.map((q) => [q.id, q.subject]))
  const { data } = await supabase
    .from('quiz_questions')
    .select('id, quiz_id, question, kind, options, correct_index, explanation, position')
    .in('quiz_id', tires.map((q) => q.id))
    .order('id')
    .returns<QuizQuestion[]>()
  const valides = (data ?? []).filter(
    (q) => !aUneFigure(q.question) && Array.isArray(q.options) && q.options.length >= 2 && q.correct_index >= 0 && q.correct_index < q.options.length,
  )
  return tirerEnCommun(valides, QUESTIONS_DU_DEFI, (q) => q.id, g ^ 0x9e3779b9).map((q) => {
    const m = permuteQuizOptions(q.kind, q.options, q.correct_index, q.id)
    return {
      id: q.id,
      prompt: q.question,
      options: m.options,
      correctIndex: m.correctIndex,
      explanation: q.explanation,
      subject: matiere.get(q.quiz_id) ?? null,
    }
  })
}
