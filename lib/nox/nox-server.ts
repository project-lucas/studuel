import { aUneFigure } from '@/lib/figures/question'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { ModeQuestion } from '@/lib/defi-modes'
import { permuteQuizOptions } from '@/lib/quiz-shuffle'
import type { QuizQuestion } from '@/lib/types'

// LES ERREURS QUE NOX A RETENUES (03/12/2026) : les questions de l'élève en
// Revanche (`review_items.in_revanche`, la pile « à venger » de Mes erreurs),
// avec leur matière lue sur leur QUIZ — l'étiquette `review_items.subject`
// porte tantôt le slug, tantôt le nom, selon le joueur qui l'a écrite.

const LIMITE = 200
const LOT = 150

function lots<T>(liste: readonly T[]): T[][] {
  const out: T[][] = []
  for (let i = 0; i < liste.length; i += LOT) out.push(liste.slice(i, i + LOT))
  return out
}

/** Les erreurs jouables, prêtes pour le combat (matière = nom de la matière du quiz). */
export async function lireErreursDeNox(supabase: SupabaseClient, userId: string): Promise<ModeQuestion[]> {
  const { data: items, error } = await supabase
    .from('review_items')
    .select('item_id, subject, due_date')
    .eq('user_id', userId)
    .eq('item_kind', 'question')
    .eq('in_revanche', true)
    .order('due_date', { ascending: true })
    .limit(LIMITE)
    .returns<{ item_id: string; subject: string | null; due_date: string }[]>()
  if (error) console.error('[nox] erreurs indisponibles:', error.message)
  const ids = (items ?? []).map((i) => i.item_id)
  if (ids.length === 0) return []

  const questions = (
    await Promise.all(
      lots(ids).map((lot) =>
        supabase
          .from('quiz_questions')
          .select('id, quiz_id, question, kind, options, correct_index, explanation, position')
          .in('id', lot)
          .returns<QuizQuestion[]>(),
      ),
    )
  ).flatMap((r) => r.data ?? [])
  const quizIds = [...new Set(questions.map((q) => q.quiz_id))]
  const matiereDuQuiz = new Map(
    (
      await Promise.all(
        lots(quizIds).map((lot) => supabase.from('quizzes').select('id, subject').in('id', lot).returns<{ id: string; subject: string | null }[]>()),
      )
    )
      .flatMap((r) => r.data ?? [])
      .map((q) => [q.id, q.subject] as const),
  )

  const parId = new Map(questions.map((q) => [q.id, q]))
  const etiquette = new Map((items ?? []).map((i) => [i.item_id, i.subject]))
  return ids.flatMap((id): ModeQuestion[] => {
    const q = parId.get(id)
    if (!q || aUneFigure(q.question) || !Array.isArray(q.options) || q.options.length < 2 || q.correct_index < 0 || q.correct_index >= q.options.length) return []
    const m = permuteQuizOptions(q.kind, q.options, q.correct_index, q.id)
    return [
      {
        id: q.id,
        prompt: q.question,
        options: m.options,
        correctIndex: m.correctIndex,
        explanation: q.explanation,
        subject: matiereDuQuiz.get(q.quiz_id) ?? etiquette.get(id) ?? null,
      },
    ]
  })
}
