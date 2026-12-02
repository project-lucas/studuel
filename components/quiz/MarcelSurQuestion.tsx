'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUp } from 'lucide-react'
import { demanderAMarcel } from '@/app/marcel/actions'
import RepliqueMarcel, { MarcelLit } from '@/components/marcel/RepliqueMarcel'
import PoseMarcel from '@/components/marcel/PoseMarcel'
import st from './MarcelSurQuestion.module.css'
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
  revele,
  matiereSlug,
}: {
  ouvert: boolean
  onFermer: () => void
  question: QuestionPourMarcel
  juste: boolean
  /** La réponse est-elle validée ? Avant : un indice, jamais la solution (01/12/2026). */
  revele: boolean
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
      const res = await demanderAMarcel(demandeSurQuestion(question, propre, revele), matiereSlug, fil, {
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

  // L'accueil, en deux bulles au-dessus de Marcel (01/12/2026, d'après Wilgo).
  const [salut, relance] = !revele
    ? ['Salut !', 'Besoin d’un coup de pouce ?']
    : juste
      ? ['Bien joué !', 'Je t’explique pourquoi ?']
      : ['Pas grave !', 'Qu’est-ce qui te bloque ?']
  const vide = tours.length === 0 && !enCours && !refus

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
      {/* ÉPURÉ (01/12/2026, Lucas d'après Wilgo) : plus de barre ni de carte
          de rappel. Un rond blanc pour REVENIR AU QUIZ, et c'est tout. */}
      <div className="shrink-0 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={() => {
            sfx.back()
            onFermer()
          }}
          aria-label="Revenir au quiz"
          className="grid size-12 place-items-center rounded-full bg-card text-foreground shadow-md ring-1 ring-black/5 active:scale-95"
        >
          <ArrowLeft className="size-5" strokeWidth={2.6} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {vide ? (
          // L'ACCUEIL : deux bulles, Marcel qui tend la main, une flèche
          // dessinée vers le champ.
          <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center gap-2 pb-6 text-center">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-2xl bg-card px-4 py-2 text-base font-bold shadow-sm ring-1 ring-black/5"
            >
              {salut}
            </motion.p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="rounded-2xl bg-card px-4 py-2 text-base font-bold shadow-sm ring-1 ring-black/5"
            >
              {relance}
            </motion.p>
            <div className={st.marcel}>
              <PoseMarcel pose="invite" hauteur={170} priority />
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 40 80"
              className="mt-2 h-16 w-8 text-primary/40"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 4c8 8 6 16-4 20s-10 14 2 18 8 16-2 30" />
              <path d="M10 64l8 10 8-11" />
            </svg>
          </div>
        ) : (
          <div className="mx-auto flex max-w-xl flex-col gap-3">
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
            <div ref={basRef} />
          </div>
        )}
      </div>

      {/* Le champ : une grande carte arrondie, la flèche d'envoi en bas à droite. */}
      <form
        className="shrink-0 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault()
          demander(texte)
        }}
      >
        <div className="mx-auto max-w-xl">
          {/* Les demandes toutes prêtes, tant que rien n'est parti. */}
          {tours.length === 0 && !enCours ? (
            <div className="mb-2 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {suggestionsMarcel(revele ? juste : null).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => demander(s)}
                  className="min-h-10 shrink-0 rounded-full bg-card px-3.5 text-sm font-bold text-foreground ring-1 ring-black/10 active:scale-[0.98]"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}
          <div className="rounded-[1.75rem] bg-card p-3 shadow-sm ring-1 ring-black/10">
            <textarea
              value={texte}
              onChange={(e) => setTexte(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  demander(texte)
                }
              }}
              rows={2}
              maxLength={500}
              placeholder="Demander à Marcel"
              aria-label="Ta question à Marcel"
              className="block max-h-32 min-h-12 w-full resize-none bg-transparent px-2 py-1 text-base outline-none placeholder:text-muted-foreground"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={texte.trim().length === 0 || enCours}
                aria-label="Envoyer"
                className={cn(
                  'grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity',
                  (texte.trim().length === 0 || enCours) && 'opacity-40',
                )}
              >
                <ArrowUp className="size-6" strokeWidth={2.8} />
              </button>
            </div>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Marcel est un coach IA. Il peut se tromper : vérifie les infos importantes.
          </p>
        </div>
      </form>
    </motion.div>,
    document.body,
  )
}
