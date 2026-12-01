'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUp } from 'lucide-react'
import { demanderAMarcel } from '@/app/marcel/actions'
import RepliqueMarcel, { MarcelLit } from '@/components/marcel/RepliqueMarcel'
import TeteParlante from '@/components/marcel/TeteParlante'
import { HorsStore, useVersionStore } from '@/components/canal/CanalStore'
import { texteCanal } from '@/lib/canal'
import { demandeSurQuestion, suggestionsMarcel, type QuestionPourMarcel } from '@/lib/quiz-aide'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'

type Tour = { id: number; role: 'eleve' | 'marcel'; texte: string; neuf?: boolean }

/**
 * MARCEL SUR CETTE QUESTION (30/11/2026, d'après Wilgo) : la tête de Marcel au
 * « ? », en bas de la feuille de retour, ouvre un fil EN PLEIN ÉCRAN PAR-DESSUS
 * le quiz. Il connaît la question (énoncé, choix, bonne réponse, la mienne,
 * le corrigé — `demandeSurQuestion`), on lui demande ce qu'on veut, et la
 * flèche du haut REVIENT AU QUIZ, à la même feuille : la manche ne se quitte
 * jamais (rien n'est démonté, le chrono est arrêté tant que la feuille est là).
 *
 * Le fil vit le temps de la question : `conversationId` se garde d'un tour à
 * l'autre (Marcel se souvient de ce qu'il vient de dire), et chaque demande
 * se paie comme dans le fil de Marcel (un café). Le fil est aussi rangé dans
 * l'historique de Marcel, comme tout échange.
 */
export default function MarcelSurQuestion({
  ouvert,
  onFermer,
  question,
  juste,
  matiereSlug,
}: {
  ouvert: boolean
  onFermer: () => void
  question: QuestionPourMarcel
  juste: boolean
  matiereSlug: string | null
}) {
  const reduce = useReducedMotion()
  const versionStore = useVersionStore()
  const [tours, setTours] = useState<Tour[]>([])
  const [texte, setTexte] = useState('')
  const [fil, setFil] = useState<string | null>(null)
  const [refus, setRefus] = useState<{ message: string; abonnement?: boolean } | null>(null)
  const [enCours, start] = useTransition()
  const basRef = useRef<HTMLDivElement>(null)
  const prochainId = useRef(1)

  useEffect(() => {
    basRef.current?.scrollIntoView({ block: 'end', behavior: reduce ? 'auto' : 'smooth' })
  }, [tours.length, enCours, reduce])

  // Échap ferme, comme la flèche.
  useEffect(() => {
    if (!ouvert) return
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFermer()
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [ouvert, onFermer])

  const demander = (demande: string) => {
    const propre = demande.trim()
    if (propre.length === 0 || enCours) return
    sfx.tap()
    setRefus(null)
    setTexte('')
    setTours((t) => [...t, { id: prochainId.current++, role: 'eleve', texte: propre }])
    start(async () => {
      const res = await demanderAMarcel(demandeSurQuestion(question, propre), matiereSlug, fil, {
        mode: 'explique',
      }).catch(() => ({ ok: false as const }))
      if (res.ok && 'reponse' in res && res.reponse) {
        if (res.conversationId) setFil(res.conversationId)
        setTours((t) => [...t, { id: prochainId.current++, role: 'marcel', texte: res.reponse!, neuf: true }])
        return
      }
      const r = res as Awaited<ReturnType<typeof demanderAMarcel>>
      setRefus(
        r.erreur
          ? { message: r.erreur }
          : r.abonnement
            ? {
                message: texteCanal(
                  versionStore,
                  'Marcel fait partie de Studuel+.',
                  'Marcel n’est pas ouvert sur ton compte.',
                ),
                abonnement: true,
              }
            : r.quota
              ? { message: 'Marcel s’est endormi : il n’a plus de café.' }
              : r.plafond
                ? { message: 'Tu as beaucoup travaillé aujourd’hui. On reprend demain.' }
                : { message: 'Marcel ne peut pas répondre pour le moment.' },
      )
    })
  }

  if (!ouvert || typeof document === 'undefined') return null

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Demander à Marcel sur cette question"
      className="fixed inset-0 z-[80] flex flex-col bg-background"
      initial={reduce ? { opacity: 0 } : { x: '100%' }}
      animate={reduce ? { opacity: 1 } : { x: 0 }}
      transition={{ type: 'tween', duration: 0.24, ease: 'easeOut' }}
    >
      {/* La barre : la flèche qui REVIENT AU QUIZ, et Marcel. */}
      <div className="flex shrink-0 items-center gap-2 border-b border-black/5 bg-card px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2">
        <button
          type="button"
          onClick={() => {
            sfx.back()
            onFermer()
          }}
          aria-label="Revenir au quiz"
          className="grid size-11 place-items-center rounded-full text-foreground hover:bg-muted"
        >
          <ArrowLeft className="size-6" />
        </button>
        <TeteParlante vivant taille={36} />
        <div className="min-w-0">
          <p className="font-heading text-base leading-tight font-extrabold">Marcel</p>
          <p className="truncate text-xs font-bold text-muted-foreground">Sur cette question</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <div className="mx-auto flex max-w-xl flex-col gap-3">
          {/* La question, rappelée en carte. */}
          <div className="carte px-4 py-3 text-sm">
            <p className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
              {question.matiere ?? 'La question'}
            </p>
            <p className="mt-1 font-bold">{question.enonce}</p>
            <p className="mt-1.5 text-xs font-bold text-success">
              Bonne réponse : {question.options[question.bonne]}
            </p>
          </div>

          <RepliqueMarcel
            texte={
              juste
                ? 'Bien joué ! Tu veux que je t’explique pourquoi, ou qu’on aille plus loin ?'
                : 'Pas grave, c’est comme ça qu’on apprend. Qu’est-ce qui te bloque ?'
            }
            question=""
            vivant
          />

          {tours.map((t) =>
            t.role === 'eleve' ? (
              <p
                key={t.id}
                className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                {t.texte}
              </p>
            ) : (
              <RepliqueMarcel key={t.id} texte={t.texte} question={question.enonce} dire={t.neuf} vivant={t.neuf} />
            ),
          )}

          {enCours ? <MarcelLit /> : null}

          {refus ? (
            <div role="alert" className="carte px-4 py-3 text-sm font-bold">
              {refus.message}
              {refus.abonnement ? (
                <HorsStore>
                  <Link href="/plus" className="mt-1 block font-extrabold text-primary underline-offset-4 hover:underline">
                    Découvrir Studuel+
                  </Link>
                </HorsStore>
              ) : null}
            </div>
          ) : null}

          {/* Les demandes toutes prêtes, tant que rien n'est parti. */}
          {tours.length === 0 && !enCours ? (
            <div className="flex flex-wrap gap-2">
              {suggestionsMarcel(juste).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => demander(s)}
                  className="min-h-10 rounded-full bg-card px-3.5 text-sm font-extrabold text-foreground ring-1 ring-black/10 active:scale-[0.98]"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}
          <div ref={basRef} />
        </div>
      </div>

      {/* Le champ. */}
      <form
        className="shrink-0 border-t border-black/5 bg-card px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault()
          demander(texte)
        }}
      >
        <div className="mx-auto flex max-w-xl items-end gap-2">
          <textarea
            value={texte}
            onChange={(e) => setTexte(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                demander(texte)
              }
            }}
            rows={1}
            maxLength={500}
            placeholder="Demande à Marcel…"
            aria-label="Ta question à Marcel"
            className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl bg-muted px-4 py-2.5 text-base outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          <button
            type="submit"
            disabled={texte.trim().length === 0 || enCours}
            aria-label="Envoyer"
            className={cn(
              'grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity',
              (texte.trim().length === 0 || enCours) && 'opacity-40',
            )}
          >
            <ArrowUp className="size-5" strokeWidth={2.8} />
          </button>
        </div>
      </form>
    </motion.div>,
    document.body,
  )
}
