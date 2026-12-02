'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import XpIcon from '@/components/ui/XpIcon'
import { cn } from '@/lib/utils'

/**
 * LA BARRE DE LA MANCHE (30/11/2026, d'après Wilgo) : une barrette par
 * question — verte cochée si elle est juste, corail barrée si elle est ratée,
 * neutre si elle reste à jouer — puis la pastille violette.
 *
 * 02/12/2026, Lucas : la pastille ne dit plus « 4/6 » (les barrettes le disent
 * déjà) mais LE TOTAL D'XP DE LA MANCHE, « ⚡ 25 XP ». Au tap sur « Continuer »,
 * le gain de la réponse y vole en ÉCLAIRS — la vague d'une quête encaissée
 * (`volerVers` de `RecompensesProvider`, lancée par `QuizPlayer`) — et le
 * total monte éclair par éclair : `xpTotal` ne compte que ce qui s'est posé.
 * Ce total n'est versé qu'à la fin de la manche.
 *
 * Sur une manche qui ne compte pas (`xpTotal` nul : entraînement, rejeu), la
 * pastille garde « 1/5 » et rien ne vole — on ne promet pas d'XP qui ne
 * viendront pas.
 *
 * Au-delà de 12 questions les barrettes deviendraient des points : la barre
 * redevient une jauge continue.
 */
export default function BarreManche({
  total,
  resultats,
  courante,
  xpTotal = null,
}: {
  total: number
  /** Une entrée par question corrigée, dans l'ordre : juste ou non. */
  resultats: readonly boolean[]
  /** L'index de la question à l'écran (0 = la première). */
  courante: number
  /** L'XP déjà POSÉE dans la pastille ; `null` si la manche ne compte pas. */
  xpTotal?: number | null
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
                  'relative grid h-5 min-w-0 flex-1 place-items-center rounded-full transition-colors duration-300',
                  r === true
                    ? 'bg-success text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]'
                    : r === false
                      ? 'bg-destructive text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]'
                      : i === courante
                        ? 'bg-muted ring-2 ring-primary/35 ring-inset'
                        : 'bg-muted ring-1 ring-black/5 ring-inset',
                )}
              >
                {r === undefined ? (
                  i === courante ? (
                    // La barrette en cours RESPIRE : un voile violet qui pulse
                    // (opacité seule), pour qu'on voie où l'on en est.
                    <span className="absolute inset-0 animate-pulse rounded-full bg-primary/25 motion-reduce:animate-none" />
                  ) : null
                ) : (
                  // Le verdict CLAQUE : la coche (ou la croix) arrive en ressort.
                  <motion.span
                    key={r ? 'juste' : 'faux'}
                    className="grid place-items-center"
                    initial={reduce ? false : { scale: 0, rotate: -40 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 14 }}
                  >
                    {r ? (
                      <Check className="size-3.5" strokeWidth={4} />
                    ) : (
                      <X className="size-3.5" strokeWidth={4} />
                    )}
                  </motion.span>
                )}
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

      {/* La pastille : le total d'XP de la manche (ou « 1/5 » si elle ne
          compte pas). Les éclairs la visent par `data-pastille-manche`. */}
      <span data-pastille-manche className="relative shrink-0">
        {/* À chaque éclair posé : un halo doré s'ouvre, la pastille rebondit. */}
        {xpTotal !== null && xpTotal > 0 && !reduce ? (
          <motion.span
            key={`halo-${xpTotal}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-highlight"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        ) : null}
        <motion.span
          key={`pastille-${xpTotal ?? 'rang'}`}
          className="font-heading relative inline-flex h-9 min-w-16 items-center justify-center gap-1 rounded-full bg-primary px-3 text-base font-extrabold text-primary-foreground tabular-nums shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)]"
          initial={xpTotal !== null && xpTotal > 0 && !reduce ? { scale: 1.16 } : false}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 16 }}
          {...(xpTotal !== null
            ? { role: 'status', 'aria-label': `${xpTotal} XP dans cette manche`, title: 'XP de la manche, versés à la fin' }
            : {})}
        >
          {xpTotal !== null ? (
            <>
              <XpIcon className="size-4" />
              {xpTotal}
              <span className="text-xs">XP</span>
            </>
          ) : (
            <>
              {Math.min(courante + 1, total)}/{total}
            </>
          )}
        </motion.span>
      </span>
    </>
  )
}
