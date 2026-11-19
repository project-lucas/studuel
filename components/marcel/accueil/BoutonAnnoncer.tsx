'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CalendarPlus } from 'lucide-react'
import AddExamSheet from '@/components/AddExamSheet'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'

export type DonneesAnnonce = {
  matieres: { slug: string; name: string; icon: string }[]
  chapitres: Record<string, { id: string; title: string }[]>
  dejaAnnonces: string[]
  objectifMinutes: number
}

/**
 * ANNONCER UN CONTRÔLE SANS QUITTER MARCEL (19/11/2026, soir). Avant, la carte
 * « Aucun contrôle annoncé » montrait un gros « + » qui n'ajoutait rien et
 * renvoyait vers Réviser ; ce bouton ouvre ici la même feuille « Nouveau
 * contrôle » que Réviser (AddExamSheet : matière, chapitres, date, plan), puis
 * l'écran se rafraîchit pour montrer le contrôle et la phrase de Marcel.
 */
export default function BoutonAnnoncer({
  annonce,
  aujourdhui,
  variante = 'pilule',
}: {
  annonce: DonneesAnnonce
  aujourdhui: string
  /** `pilule` : le bouton de la ligne vide ; `lien` : sous les contrôles annoncés. */
  variante?: 'pilule' | 'lien'
}) {
  const [ouvert, setOuvert] = useState(false)
  const router = useRouter()

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          sfx.tap()
          setOuvert(true)
        }}
        className={cn(
          'inline-flex shrink-0 items-center gap-1.5 font-extrabold transition active:translate-y-px',
          variante === 'pilule'
            ? 'bg-card text-primary min-h-11 rounded-full px-4 text-[14px] shadow-[inset_0_0_0_1.5px_color-mix(in_oklch,var(--primary),transparent_70%)]'
            : 'text-primary min-h-11 px-1 text-[13px]',
        )}
      >
        <CalendarPlus aria-hidden="true" className="size-4" strokeWidth={2.4} />
        {variante === 'pilule' ? 'Annoncer' : 'Annoncer un autre contrôle'}
      </button>

      {ouvert ? (
        <AddExamSheet
          subjects={annonce.matieres}
          chaptersBySubject={annonce.chapitres}
          existing={new Set(annonce.dejaAnnonces)}
          today={aujourdhui}
          goalMinutes={annonce.objectifMinutes}
          onCreated={() => router.refresh()}
          onClose={() => setOuvert(false)}
        />
      ) : null}
    </>
  )
}
