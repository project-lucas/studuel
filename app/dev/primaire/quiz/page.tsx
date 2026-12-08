import { notFound } from 'next/navigation'
import QuizPlayer from '@/components/QuizPlayer'
import { permuteQuizOptions } from '@/lib/quiz-shuffle'
import { LIBELLE_NIVEAU, lireNiveau, questionsDuNiveau } from '@/lib/quiz-niveaux'
import type { QuizQuestion } from '@/lib/types'
import { modelePrimaire } from '../modeles'

// Le quiz du modèle du primaire (voir ../page.tsx), en plein écran comme /test.
export const dynamic = 'force-dynamic'

type QuestionBrute = [string, string[], number, string, string?]

const QUIZ_ID = '00000000-0000-4000-8000-0000000000c9'

export default async function ApercuQuizPrimaire({
  searchParams,
}: {
  searchParams: Promise<{ niveau?: string; classe?: string; n?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const params = await searchParams
  const niveau = lireNiveau(params.niveau)
  const { cle, classe, matiere, chapitre } = modelePrimaire(params.classe, params.n)
  const toutes = (chapitre.questions as unknown as QuestionBrute[]).map(
    ([question, options, bonne, explanation], i): QuizQuestion => {
      const kind = options.length === 2 ? 'true_false' : 'mcq'
      const p = permuteQuizOptions(kind, options, bonne, `primaire-${i}`)
      return {
        id: `primaire-${i}`,
        quiz_id: QUIZ_ID,
        question,
        kind,
        options: p.options,
        correct_index: p.correctIndex,
        explanation,
        position: i + 1,
      }
    },
  )

  return (
    <QuizPlayer
      key={`${cle}-${niveau}`}
      quizId={QUIZ_ID}
      title={chapitre.lecon.titre}
      questions={questionsDuNiveau(toutes, niveau)}
      subject={matiere.nom}
      subjectSlug={matiere.slug}
      backHref={`/dev/primaire?classe=${cle}`}
      record={false}
      gradeLevel={classe}
      chrono={false}
      niveau={LIBELLE_NIVEAU[niveau]}
    />
  )
}
