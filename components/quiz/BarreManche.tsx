'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import XpIcon from '@/components/ui/XpIcon'
import { cn } from '@/lib/utils'

/** Un gain qui vole au-dessus de la pastille : `id` change à chaque réponse. */
export type EnvolXp = { id: number; montant: number; juste: boolean }

/**
 * LA BARRE DE LA MANCHE (30/11/2026, d'après Wilgo) : une barrette par
 * question — verte cochée si elle est juste, corail barrée si elle est ratée,
 * neutre si elle reste à jouer — puis la pastille violette « 1/5 ».
 *
 * À chaque réponse, l'XP de la réponse (« +10 » juste, « +5 » faux, barème
 * `xpReponseQuiz`) JAILLIT de la pastille et s'efface en montant : on voit ce
 * qu'on vient de gagner sans quitter la question des yeux. Le bilan, lui,
 * montre toujours ce que la base a versé.
 *
 * Au-delà de 12 questions les barrettes deviendraient des points : la barre
 * redevient une jauge continue, la pastille garde le compte.
 */
export default function BarreManche({
  total,
  resultats,
  courante,
  envol,
}: {
  total: number
  /** Une entrée par question corrigée, dans l'ordre : juste ou non. */
  resultats: readonly boolean[]
  /** L'index de la question à l'écran (0 = la première). */
  courante: number
  envol: EnvolXp | null
}) {
  const reduce = useReducedMotion()
  const enBarrettes = total <= 12
  const faites = resultats.length

  return (
    <>
      {enBarrettes ? (
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={faites}
          aria-label={`Question ${Math.min(courante + 1, total)} sur ${total}`}
          className="flex min-w-0 flex-1 gap-1.5"
        >
          {Array.from({ length: total }, (_, i) => {
            const r = resultats[i]
            return (
              <span
                key={i}
                aria-hidden="true"
                className={cn(
                  'grid h-5 min-w-0 flex-1 place-items-center rounded-full transition-colors duration-300',
                  r === true
                    ? 'bg-success text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]'
                    : r === false
                      ? 'bg-destructive text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]'
                      : i === courante
                        ? 'bg-muted ring-2 ring-primary/35 ring-inset'
                        : 'bg-muted ring-1 ring-black/5 ring-inset',
                )}
              >
                {r === true ? (
                  <Check className="size-3.5" strokeWidth={4} />
                ) : r === false ? (
                  <X className="size-3.5" strokeWidth={4} />
                ) : null}
              </span>
            )
          })}
        </div>
      ) : (
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={faites}
          aria-label={`Question ${Math.min(courante + 1, total)} sur ${total}`}
          className="h-4 min-w-0 flex-1 overflow-hidden rounded-full bg-muted ring-1 ring-black/5 ring-inset"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
            style={{ width: `${(faites / Math.max(1, total)) * 100}%` }}
          />
        </div>
      )}

      {/* La pastille « 1/5 », d'où jaillit l'XP. */}
      <span className="relative shrink-0">
        <motion.span
          key={envol?.id ?? 'repos'}
          className="font-heading inline-flex h-9 min-w-16 items-center justify-center rounded-full bg-primary px-4 text-base font-extrabold text-primary-foreground tabular-nums shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)]"
          initial={envol && !reduce ? { scale: 1.18 } : false}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
        >
          {Math.min(courante + 1, total)}/{total}
        </motion.span>
        <AnimatePresence>
          {envol ? (
            <motion.span
              key={envol.id}
              aria-live="polite"
              className={cn(
                'font-heading pointer-events-none absolute top-full left-1/2 z-20 mt-1 inline-flex -translate-x-1/2 items-center gap-1 rounded-full px-2.5 py-1 text-sm font-extrabold whitespace-nowrap shadow-md',
                envol.juste ? 'bg-highlight text-foreground' : 'bg-card text-foreground ring-1 ring-black/10',
              )}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.6 }}
              animate={
                reduce
                  ? { opacity: [0, 1, 1, 0] }
                  : { opacity: [0, 1, 1, 0], y: [10, 0, -4, -18], scale: [0.6, 1.1, 1, 1] }
              }
              transition={{ duration: 1.4, times: [0, 0.2, 0.7, 1], ease: 'easeOut' }}
            >
              <XpIcon className="size-4" />+{envol.montant} XP
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </>
  )
}
