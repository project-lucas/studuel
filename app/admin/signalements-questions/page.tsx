import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { RAISONS_QUESTION } from '@/lib/quiz-aide'
import { marquerQuestionTraiteeAction, supprimerSignalementQuestionAction } from './actions'

export const dynamic = 'force-dynamic'

// LES QUESTIONS DE QUIZ SIGNALÉES (30/11/2026, migration 653) : l'énoncé, ses
// choix, la bonne réponse, la raison. Les non traitées en tête. Le nom de
// l'élève n'est pas affiché : la question suffit à juger.
const formatDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Paris' })

type Signalement = {
  id: number
  cree_le: string
  raison: string
  note: string
  traite_le: string | null
  question_id: string
  quiz_questions: {
    question: string
    options: string[]
    correct_index: number
    explanation: string | null
    quiz_id: string
  } | null
}

const LIBELLE_RAISON = Object.fromEntries(RAISONS_QUESTION.map((r) => [r.id, r.libelle]))

export default async function AdminSignalementsQuestionsPage() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('question_signalements')
    .select('id, cree_le, raison, note, traite_le, question_id, quiz_questions(question, options, correct_index, explanation, quiz_id)')
    .order('traite_le', { ascending: false, nullsFirst: true })
    .order('cree_le', { ascending: false })
    .limit(200)
    .returns<Signalement[]>()

  if (error) {
    return (
      <div className="space-y-4">
        <h1 className="font-heading text-3xl font-extrabold">Questions signalées</h1>
        <p className="text-muted-foreground rounded-2xl border border-dashed p-6 text-sm">
          La table ne répond pas ({error.code ?? 'erreur'}) : la migration <strong>653</strong>{' '}
          (<code>schema/653_questions_signalements.sql</code>) n’est sans doute pas exécutée.
        </p>
      </div>
    )
  }

  const lignes = data ?? []
  const aTraiter = lignes.filter((l) => l.traite_le === null).length

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-heading text-3xl font-extrabold">Questions signalées</h1>
        <p className="text-muted-foreground text-sm">
          {aTraiter === 0 ? 'Rien à traiter.' : `${aTraiter} à traiter`} · {lignes.length} au total
        </p>
      </div>

      {lignes.length === 0 ? (
        <p className="text-muted-foreground rounded-2xl border border-dashed p-6 text-sm">
          Aucune question n’a été signalée.
        </p>
      ) : (
        <ul className="space-y-3">
          {lignes.map((l) => {
            const q = l.quiz_questions
            return (
              <li key={l.id} className={`carte space-y-2 p-4 ${l.traite_le ? 'opacity-60' : ''}`}>
                <p className="text-xs font-bold">
                  <span className={l.raison === 'faux' ? 'text-destructive' : ''}>
                    {LIBELLE_RAISON[l.raison] ?? l.raison}
                  </span>
                  <span className="text-muted-foreground"> · {formatDate.format(new Date(l.cree_le))}</span>
                  {l.traite_le ? <span className="text-muted-foreground"> · traité</span> : null}
                </p>
                {q ? (
                  <div className="bg-secondary/60 rounded-xl px-3 py-2 text-sm">
                    <p className="font-bold">{q.question}</p>
                    <ol className="mt-1 list-[upper-alpha] pl-5">
                      {q.options.map((o, i) => (
                        <li key={i} className={i === q.correct_index ? 'text-success font-extrabold' : ''}>
                          {o}
                        </li>
                      ))}
                    </ol>
                    {q.explanation ? <p className="text-muted-foreground mt-1 text-xs">{q.explanation}</p> : null}
                    <p className="text-muted-foreground mt-1 font-mono text-[11px]">
                      question {l.question_id} · quiz {q.quiz_id}
                    </p>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">Question introuvable ({l.question_id}).</p>
                )}
                {l.note ? <p className="bg-primary/10 rounded-xl px-3 py-2 text-sm">{l.note}</p> : null}
                <div className="flex gap-2">
                  {l.traite_le ? null : (
                    <form action={marquerQuestionTraiteeAction}>
                      <input type="hidden" name="id" value={l.id} />
                      <Button type="submit" size="sm">Traité</Button>
                    </form>
                  )}
                  <form action={supprimerSignalementQuestionAction}>
                    <input type="hidden" name="id" value={l.id} />
                    <Button type="submit" size="sm" variant="outline">Supprimer</Button>
                  </form>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
