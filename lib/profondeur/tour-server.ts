import { aUneFigure } from '@/lib/figures/question'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getGradeChaptersCached, getGradeQuizzesCached, getLessonChapterPairsCached, getSubjectsCached } from '@/lib/catalog'
import type { ModeQuestion } from '@/lib/defi-modes'
import { permuteQuizOptions } from '@/lib/quiz-shuffle'
import { HORS_NIVEAU, type QuizQuestion } from '@/lib/types'
import { matieresProposees, repartirChapitres, type MatiereTour } from './tour'

// LA TOUR DE LA MATIÈRE DU MOIS, CÔTÉ SERVEUR (656, 03/12/2026) : les
// matières qu'elle propose, les chapitres de chaque étage et le vivier d'un
// étage. Tout vient du catalogue en cache serveur (le même pour toute la
// classe) ; seules les questions des quiz tirés sont lues.

export type ChapitreTour = { id: string; titre: string; quizIds: string[] }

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

/** Les chapitres de la classe qui ont au moins un quiz, dans l'ordre du programme, avec leurs quiz. */
async function chapitresJouables(grade: string): Promise<(ChapitreTour & { subject_id: string })[]> {
  const [chapitres, quiz, lecons] = await Promise.all([
    getGradeChaptersCached(grade),
    getGradeQuizzesCached(grade, HORS_NIVEAU),
    getLessonChapterPairsCached(),
  ])
  const chapitreDeLaLecon = new Map(lecons)
  const quizParChapitre = new Map<string, string[]>()
  for (const q of quiz) {
    const chapitre = q.lesson_id ? chapitreDeLaLecon.get(q.lesson_id) : undefined
    if (!chapitre) continue
    const liste = quizParChapitre.get(chapitre) ?? []
    liste.push(q.id)
    quizParChapitre.set(chapitre, liste)
  }
  return chapitres
    .filter((c) => (quizParChapitre.get(c.id)?.length ?? 0) > 0)
    .map((c) => ({ id: c.id, titre: c.title, subject_id: c.subject_id, quizIds: quizParChapitre.get(c.id) ?? [] }))
}

/** Les matières que l'élève peut choisir pour sa Tour du mois. */
export async function matieresDeLaTour(grade: string, suivies: readonly string[] | null): Promise<MatiereTour[]> {
  const [matieres, jouables] = await Promise.all([getSubjectsCached(), chapitresJouables(grade)])
  return matieresProposees(matieres, jouables, suivies)
}

/** La matière du mois et ses chapitres, étage par étage (12 listes). null : matière inconnue. */
export async function etagesDeLaMatiere(
  grade: string,
  slug: string,
): Promise<{ matiere: { slug: string; nom: string }; etages: ChapitreTour[][] } | null> {
  const [matieres, jouables] = await Promise.all([getSubjectsCached(), chapitresJouables(grade)])
  const matiere = matieres.find((m) => m.slug === slug)
  if (!matiere) return null
  const siens = jouables.filter((c) => c.subject_id === matiere.id).map(({ id, titre, quizIds }) => ({ id, titre, quizIds }))
  return { matiere: { slug: matiere.slug, nom: matiere.name }, etages: repartirChapitres(siens) }
}

/** Les questions d'un étage : seize quiz au plus de ses chapitres, soixante questions au plus. */
export async function vivierDeLEtage(
  supabase: SupabaseClient,
  chapitres: readonly ChapitreTour[],
  nomMatiere: string,
): Promise<ModeQuestion[]> {
  const tires = melange(chapitres.flatMap((c) => c.quizIds)).slice(0, QUIZ_TIRES)
  if (tires.length === 0) return []
  const { data } = await supabase
    .from('quiz_questions')
    .select('id, quiz_id, question, kind, options, correct_index, explanation, position')
    .in('quiz_id', tires)
    .order('id')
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
        subject: nomMatiere,
      }
    })
}
