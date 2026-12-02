'use client'

import { MessageCircleQuestion } from 'lucide-react'
import Image from 'next/image'
import interroge from '@/public/images/marcel/poses/interroge-autocollant.webp'
import s from './BoutonMarcelQuestion.module.css'

/**
 * LE MARCEL « ? » DU QUIZ (01/12/2026, Lucas d'après Wilgo) : la tête de Marcel
 * À DROITE du bouton du bas, visible DÈS LA QUESTION (avant de répondre : un
 * indice, sans la réponse ; après : l'explication). Il est au même pixel sous
 * « Valider » et sous « Continuer » — le bouton se raccourcit d'autant, et ne
 * bouge plus d'un écran à l'autre.
 */
export default function BoutonMarcelQuestion({
  onClick,
  variante = 'tete',
}: {
  onClick: () => void
  /**
   * `bulle` (02/12/2026, Lucas : « trois têtes de Marcel, ça fait pas trop ? ») :
   * sur la feuille de correction, la réaction peinte de Marcel est déjà là —
   * le bouton y devient une bulle « ? » ronde, au même pixel, sans visage.
   */
  variante?: 'tete' | 'bulle'
}) {
  if (variante === 'bulle') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Demander à Marcel sur cette question"
        className="grid size-14 shrink-0 place-items-center rounded-full bg-card text-primary shadow-[0_3px_0_0_rgba(0,0,0,0.08)] ring-2 ring-primary/25 transition-transform active:scale-95"
      >
        <span className={s.marcel}>
          <MessageCircleQuestion aria-hidden="true" className="size-7" strokeWidth={2.4} />
        </span>
      </button>
    )
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Demander à Marcel sur cette question"
      className="grid h-[74px] w-[62px] shrink-0 place-items-center transition-transform active:scale-95"
    >
      <span className={s.marcel}>
        {/* MARCEL QUI S'INTERROGE (02/12/2026, Lucas : « une autre tête type
            question, un visage qui s'interroge ») : sourcil levé, doigt au
            menton, peint dans Google Flow sur le visage canon
            (`assets-sources/marcel/interroge/`). La tête qui PARLE reste
            celle d'en haut, qui pose la question. */}
        {/* DE LA PROFONDEUR (02/12/2026, Lucas : « qu'on ait l'impression que
            ce soit par-dessus et non posé dessus », puis « pas convaincu, on
            voit le cercle bleu derrière ») : ni fond blanc ni disque — Marcel
            en AUTOCOLLANT, tête entière, liseré blanc et ombre portée cuits
            dans l'image (`scripts/marcel-autocollant.mjs`). Il dépasse du
            bouton par le haut ; seul le balancement s'anime. */}
        <Image
          src={interroge}
          alt=""
          width={62}
          height={74}
          sizes="62px"
          className="block h-[74px] w-[62px] max-w-none"
        />
        <span
          aria-hidden="true"
          className={`${s.bulle} font-heading grid size-6 place-items-center rounded-full bg-card text-xs font-extrabold text-foreground shadow-md ring-1 ring-black/10`}
        >
          ?
        </span>
      </span>
    </button>
  )
}
