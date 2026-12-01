'use client'

import { useState, useTransition } from 'react'
import { Flag } from 'lucide-react'
import { signalerQuestion } from '@/app/test/signalement-actions'
import { RAISONS_QUESTION, type RaisonQuestion } from '@/lib/quiz-aide'
import { toast } from '@/lib/toast'

/**
 * « Signaler » dans la feuille de retour du quiz (30/11/2026, d'après Wilgo,
 * migration 653). Le drapeau à droite du verdict ; au tap, trois raisons en
 * pastilles sous le titre. Le retour part en toast : la feuille reste telle
 * quelle et « Continuer » ne bouge pas d'un pixel.
 *
 * Monté avec `key={questionId}` : chaque question repart fermée.
 */
export default function SignalerQuestion({ questionId }: { questionId: string }) {
  const [ouvert, setOuvert] = useState(false)
  const [fait, setFait] = useState(false)
  const [enCours, startTransition] = useTransition()

  const envoyer = (raison: RaisonQuestion) =>
    startTransition(async () => {
      const r = await signalerQuestion(questionId, raison, '')
      toast(r.message, r.ok ? 'success' : 'error')
      if (r.ok) setFait(true)
      setOuvert(false)
    })

  return (
    <>
      <button
        type="button"
        disabled={fait}
        aria-expanded={ouvert}
        onClick={() => setOuvert((o) => !o)}
        className="font-heading -mr-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 px-2 text-base font-extrabold disabled:opacity-60"
        style={{ color: 'inherit' }}
      >
        <Flag aria-hidden="true" className="size-5" strokeWidth={2.4} />
        {fait ? 'Signalé' : 'Signaler'}
      </button>
      {ouvert ? (
        <div
          role="group"
          aria-label="Pourquoi signaler cette question ?"
          className="order-last flex w-full flex-wrap gap-1.5 pt-1"
        >
          {RAISONS_QUESTION.map((r) => (
            <button
              key={r.id}
              type="button"
              disabled={enCours}
              onClick={() => envoyer(r.id)}
              className="min-h-9 rounded-full bg-card px-3 text-xs font-extrabold text-foreground ring-1 ring-black/10 disabled:opacity-50"
            >
              {r.libelle}
            </button>
          ))}
        </div>
      ) : null}
    </>
  )
}
