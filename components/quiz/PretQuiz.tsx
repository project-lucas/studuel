'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkle } from 'lucide-react'
import XpIcon from '@/components/ui/XpIcon'
import { gameSfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import { useTempsMort } from '@/lib/temps-morts-client'

/** Une seconde par chiffre : 3 · 2 · 1, puis la première question. */
const PAS_MS = 1000
const DEPART = 3

/**
 * « PRÊT ? » — LE DÉCOMPTE AVANT LA MANCHE (30/11/2026, d'après Wilgo).
 *
 * Le quiz démarrait à froid sur sa première question. Un plein écran violet
 * annonce la manche : « Prêt ? », un grand disque blanc où tombent 3, 2, 1
 * (son anneau se remplit à chaque chiffre), l'étiquette « N questions » et
 * celle de l'XP promise au minimum (« 25+ XP » : une erreur rapporte déjà 5).
 * Les barrettes du bas sont les questions de la manche. Un tap n'importe où
 * lance tout de suite — le décompte ne doit jamais retenir un élève pressé.
 *
 * Le chrono de la manche ne tourne pas pendant ce temps (le player ne le lance
 * qu'une fois l'écran levé).
 */
export default function PretQuiz({
  total,
  xpMin,
  niveau = null,
  onFini,
}: {
  total: number
  /** L'XP qu'une manche de `total` questions rapporte au moins ; 0 = pas d'étiquette. */
  xpMin: number
  /** « Débutant » ou « Intermédiaire » quand le quiz est coupé en deux (02/12/2026). */
  niveau?: string | null
  onFini: () => void
}) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(DEPART)
  const finiRef = useRef(false)
  const sonRef = useRef(gameSfx('cristal'))
  // Trois secondes où l'élève regarde un chiffre : le quiz est déjà chargé,
  // le réseau est libre — le moteur des temps morts en profite (lib/temps-morts).
  useTempsMort('pret-quiz')

  const finir = () => {
    if (finiRef.current) return
    finiRef.current = true
    sonRef.current.countdown(0)
    onFini()
  }
  // `finir` change d'identité à chaque rendu : le minuteur lit la dernière.
  const finirRef = useRef(finir)
  useEffect(() => {
    finirRef.current = finir
  })

  useEffect(() => {
    sonRef.current.countdown(n)
    const t = setTimeout(() => {
      if (n <= 1) finirRef.current()
      else setN(n - 1)
    }, PAS_MS)
    return () => clearTimeout(t)
  }, [n])

  const barrettes = Math.min(total, 10)
  // Part de l'anneau déjà remplie : 1/3 au « 3 », 2/3 au « 2 », pleine au « 1 ».
  const part = (DEPART - n + 1) / DEPART

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Prêt ? La manche de ${total} questions commence dans ${n}`}
      className="fixed inset-0 z-[70] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-primary px-4 text-primary-foreground select-none"
      onClick={finir}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') finir()
      }}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Les étincelles du décor : posées, elles ne clignotent pas. */}
      <Sparkle aria-hidden="true" className="absolute top-[18%] left-[12%] size-7 fill-current opacity-40" />
      <Sparkle aria-hidden="true" className="absolute top-[28%] right-[11%] size-6 fill-highlight text-highlight opacity-80" />
      <Sparkle aria-hidden="true" className="absolute bottom-[32%] left-[14%] size-5 fill-current opacity-50" />

      {niveau ? (
        <p className="surtitre mb-2 opacity-80">Niveau {niveau}</p>
      ) : null}
      <h2 className="font-heading text-5xl font-extrabold tracking-tight">Prêt ?</h2>

      <div className="relative mt-8">
        {/* L'étiquette du nombre de questions, penchée à gauche. */}
        <span className="font-heading absolute -top-3 -left-16 z-10 -rotate-6 rounded-xl bg-card px-3.5 py-1.5 text-base font-extrabold whitespace-nowrap text-foreground shadow-[0_4px_0_0] shadow-black/15 ring-1 ring-black/5">
          {total} question{total > 1 ? 's' : ''}
        </span>
        {xpMin > 0 ? (
          <span className="font-heading absolute top-10 -right-16 z-10 inline-flex rotate-6 items-center gap-1 rounded-xl bg-highlight px-3 py-1.5 text-base font-extrabold whitespace-nowrap text-foreground shadow-[0_4px_0_0] shadow-black/15">
            <XpIcon className="size-5" />
            {xpMin}+ XP
          </span>
        ) : null}

        {/* Le disque : un anneau pâle, le remplissage violet, le chiffre. */}
        <div className="relative grid size-56 place-items-center rounded-full bg-card shadow-[0_10px_0_0] shadow-black/15 ring-8 ring-white/25">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="none" strokeWidth="6" className="stroke-primary/15" />
            <motion.circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              className="stroke-primary"
              initial={false}
              animate={{ pathLength: part }}
              transition={{ duration: reduce ? 0 : 0.5, ease: 'easeOut' }}
            />
          </svg>
          <motion.span
            key={n}
            aria-hidden="true"
            className="font-heading text-[7rem] leading-none font-extrabold text-primary"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          >
            {n}
          </motion.span>
        </div>
      </div>

      {/* Les questions de la manche, en barrettes qui s'éclairent au décompte. */}
      <div aria-hidden="true" className="mt-10 flex gap-2">
        {Array.from({ length: barrettes }, (_, i) => (
          <span
            key={i}
            className={cn(
              'h-3 w-8 rounded-full bg-white transition-opacity duration-500',
              i / barrettes < part ? 'opacity-100' : 'opacity-40',
            )}
          />
        ))}
      </div>

      <p className="absolute inset-x-4 bottom-[max(2.5rem,env(safe-area-inset-bottom))] text-center text-base font-bold opacity-90">
        Touche pour commencer tout de suite
      </p>
    </motion.div>
  )
}
