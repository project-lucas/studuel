'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { coupesDeParole, rythmeParole } from '@/lib/coach/parole'
import { cn } from '@/lib/utils'
import ReponseMarcel from './ReponseMarcel'
import SignalerReponse from './SignalerReponse'
import TeteParlante from './TeteParlante'
import s from './RepliqueMarcel.module.css'

/** La taille de la tête de Marcel dans le fil (le retrait des boutons qui la suivent en dépend). */
export const TAILLE_TETE_FIL = 46

function mouvementReduit(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * UNE RÉPONSE DE MARCEL DANS LE FIL (19/11/2026, Lucas : « une tête de Marcel
 * animée en continu comme s'il parle […] améliore l'expérience d'échange »).
 *
 * Une réponse qui vient d'arriver (`dire`) s'écrit MOT À MOT pendant que la
 * tête parle (`lib/coach/parole` : quatre secondes et demie au plus), puis
 * Marcel se tait et reste là, il cligne des yeux (`vivant`). Une réponse
 * relue (un fil rouvert, une réponse plus haute) s'affiche d'un coup.
 *
 * Le lecteur d'écran lit la réponse ENTIÈRE dès son arrivée (copie `sr-only`) :
 * l'écriture mot à mot est un spectacle pour les yeux (`aria-hidden`), elle ne
 * doit pas faire répéter le fil `aria-live` à chaque pas.
 *
 * `onAvance` est appelé à chaque pas avec la bulle, pour que le fil la suive.
 */
export default function RepliqueMarcel({
  texte,
  question,
  dire = false,
  vivant = false,
  onAvance,
}: {
  texte: string
  question: string
  dire?: boolean
  vivant?: boolean
  onAvance?: (bulle: HTMLElement | null) => void
}) {
  const coupes = useMemo(() => coupesDeParole(texte), [texte])
  // Lu au premier rendu seulement : une réponse ne se dit qu'une fois.
  const [dits, setDits] = useState(() => (dire && !mouvementReduit() ? Math.min(1, coupes.length) : coupes.length))
  const parle = dits < coupes.length
  const refBulle = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!parle) return
    const { pasMs, motsParPas } = rythmeParole(coupes.length)
    const minuteur = window.setInterval(() => {
      setDits((d) => Math.min(coupes.length, d + motsParPas))
    }, pasMs)
    return () => window.clearInterval(minuteur)
  }, [parle, coupes.length])

  useEffect(() => {
    if (dire) onAvance?.(refBulle.current)
  }, [dits, dire, onAvance])

  const visible = parle ? texte.slice(0, coupes[dits - 1] ?? 0) : texte

  return (
    <div className="flex items-start gap-2.5">
      <TeteParlante parle={parle} vivant={vivant} taille={TAILLE_TETE_FIL} />
      <div className="max-w-[85%] min-w-0">
        <div ref={refBulle} className={s.bulle}>
          {/* La réponse est mise en page (titres, sections, puces) par
              ReponseMarcel : une fiche affichée en texte brut montrerait ses
              dièses et ses tirets. */}
          <div aria-hidden="true">
            <ReponseMarcel texte={visible} />
          </div>
          <div className="sr-only">
            <ReponseMarcel texte={texte} />
          </div>
        </div>
        {/* Signaler la réponse (597) : exigé par Google Play pour une IA. Il
            arrive quand Marcel a fini de parler. */}
        {parle ? null : <SignalerReponse question={question} reponse={texte} />}
      </div>
    </div>
  )
}

/**
 * MARCEL LIT TA DEMANDE — l'attente, à la place exacte où la réponse va
 * arriver : la même tête (elle cligne, elle ne parle pas encore) et une bulle
 * à trois points. Le 16/10/2026 la pose « lit » avait déjà chassé le texte gris
 * qui se lisait comme une panne ; la tête garde le fil d'un seul visage.
 */
export function MarcelLit({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-start gap-2.5', className)} role="status">
      <TeteParlante vivant taille={TAILLE_TETE_FIL} />
      <div className={cn(s.bulle, 'flex items-center gap-2.5 py-2.5')}>
        <span className={s.points} aria-hidden="true">
          <span className={s.point} />
          <span className={s.point} />
          <span className={s.point} />
        </span>
        <span className="text-muted-foreground text-[12.5px] font-bold">Marcel lit ta demande…</span>
      </div>
    </div>
  )
}
