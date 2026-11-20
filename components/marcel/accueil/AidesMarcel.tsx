'use client'

import Image from 'next/image'
import { Crown, LayoutGrid, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import { useVersionStore } from '@/components/canal/CanalStore'
import type { Aide } from '@/lib/coach/bureau'
import { OUTILS } from '@/lib/coach/catalogue-outils'
import { useCoachFil } from '../CoachFil'
import { useChampMarcel } from './champ-contexte'
import styles from './accueil.module.css'

const OUTIL_PAR_ID = new Map(OUTILS.map((o) => [o.id, o]))

/**
 * « JE PEUX T'AIDER À… » (19/11/2026, soir) — ce que Marcel sait faire, en
 * quatre grosses tuiles illustrées au second plan, sous sa carte (`aidesDuJour`,
 * lib/coach/bureau). Elles remplacent les raccourcis coupés au-dessus du champ
 * (« Fais-moi une fiche sur « Les noms e… ») et rendent visible ce que le « + »
 * cachait. Une tuile arme l'outil et, s'il y a lieu, écrit la demande sur le
 * chapitre de la séance : c'est toujours l'élève qui envoie (un café).
 *
 * Le gratuit et Marcel endormi voient les mêmes tuiles ; elles ouvrent la
 * feuille des outils, qui dit pourquoi (couronne, ou Marcel qui dort).
 */
export default function AidesMarcel({ aides }: { aides: Aide[] }) {
  const { proposer } = useCoachFil()
  const { acces, voirOutils } = useChampMarcel()
  const ouvert = acces === 'ouvert'
  const versionStore = useVersionStore()

  return (
    <section aria-labelledby="marcel-aides">
      <div className="flex items-center justify-between gap-2 px-1">
        <h2 id="marcel-aides" className="titre-section text-[17px]">
          Je peux t’aider à…
        </h2>
        <button
          type="button"
          onClick={voirOutils}
          aria-haspopup="dialog"
          className="text-primary inline-flex min-h-10 items-center gap-1.5 px-1 text-[13px] font-extrabold"
        >
          <LayoutGrid aria-hidden="true" className="size-4" strokeWidth={2.4} />
          Tous mes outils
        </button>
      </div>

      <ul className="mt-1.5 grid grid-cols-2 gap-2.5">
        {aides.map((a) => {
          const outil = OUTIL_PAR_ID.get(a.outil)
          if (!outil) return null
          const precision = a.sur ?? outil.mots
          return (
            <li key={a.outil} className="flex">
              <button
                type="button"
                onClick={() => {
                  if (!ouvert) {
                    voirOutils()
                    return
                  }
                  sfx.tap()
                  proposer(a.mode, a.texte, a.matiere)
                }}
                aria-label={`${outil.label} : ${precision}${acces === 'gratuit' ? (versionStore ? ' — pas ouvert sur ton compte' : ' — avec Studuel+') : acces === 'endormi' ? ' — quand Marcel sera réveillé' : ''}`}
                className={cn(styles.plaque, styles.aide, 'flex w-full flex-col items-start gap-1.5 p-3 text-left')}
              >
                {acces === 'gratuit' ? (
                  <span
                    aria-hidden="true"
                    className="bg-highlight absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full"
                  >
                    <Crown className="size-3.5" strokeWidth={2.6} />
                  </span>
                ) : acces === 'endormi' ? (
                  <span
                    aria-hidden="true"
                    className="bg-secondary text-primary absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full"
                  >
                    <Moon className="size-3.5" strokeWidth={2.6} />
                  </span>
                ) : null}
                <Image
                  src={outil.image}
                  alt=""
                  aria-hidden="true"
                  width={64}
                  height={64}
                  unoptimized
                  className="size-12 object-contain drop-shadow-[0_4px_3px_color-mix(in_oklch,var(--foreground),transparent_80%)]"
                />
                <span className="font-heading text-[16px] leading-tight font-extrabold">{outil.label}</span>
                <span className="text-muted-foreground line-clamp-2 text-[12.5px] leading-snug font-semibold">
                  {precision}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
