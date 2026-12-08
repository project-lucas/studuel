'use client'

import { Square, Volume2 } from 'lucide-react'
import TeteParlante from '@/components/marcel/TeteParlante'
import { useVoixHaute } from '@/components/voix/useVoixHaute'
import { phrasesDuCours } from '@/lib/primaire'

/**
 * « ÉCOUTER LA LEÇON » (08/12/2026, le primaire) — Marcel lit le cours à voix
 * haute, ses lèvres bougent. Toute la carte est le bouton : un CP vise large.
 * Rien ne s'affiche sans voix française sur l'appareil.
 */
export default function EcouterCours({ contenu }: { contenu: string | null }) {
  const { possible, parle, dire, couper } = useVoixHaute()
  if (!possible || !contenu) return null

  return (
    <button
      type="button"
      onClick={() => (parle ? couper() : dire(phrasesDuCours(contenu)))}
      className="carte sans-papier mb-6 flex w-full cursor-pointer items-center gap-3 p-3 text-left transition active:scale-[0.98]"
    >
      <TeteParlante taille={56} parle={parle} vivant detoure />
      <span className="font-heading min-w-0 flex-1 text-lg font-extrabold text-foreground">
        {parle ? 'Marcel te lit la leçon' : 'Écouter la leçon'}
      </span>
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
      >
        {parle ? <Square className="size-4 fill-current" /> : <Volume2 className="size-5" strokeWidth={2.4} />}
      </span>
    </button>
  )
}
