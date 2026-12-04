'use client'

import { useState } from 'react'
import Feuille from '@/components/boutique/Feuille'
import { useFermeAuMasquage } from '@/components/useFermeAuMasquage'
import type { MatiereTour } from '@/lib/profondeur/tour'
import { sfx } from '@/lib/sounds'
import ChoixMatiereTour from './ChoixMatiereTour'

/** « Changer » sous le nom de la matière : une fois par mois, la Tour repart de l'étage 1. */
export default function ChangerMatiereTour({ matieres, actuelle }: { matieres: readonly MatiereTour[]; actuelle: string }) {
  const [ouvert, setOuvert] = useState(false)
  useFermeAuMasquage(setOuvert, false)
  return (
    <>
      <button
        type="button"
        onClick={() => {
          sfx.tap()
          setOuvert(true)
        }}
        aria-haspopup="dialog"
        className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-extrabold text-white transition-transform active:scale-95"
      >
        Changer
      </button>
      <Feuille open={ouvert} onClose={() => setOuvert(false)} label="Changer de matière">
        <div className="px-1 pt-10 pb-4">
          <ChoixMatiereTour matieres={matieres} actuelle={actuelle} onFini={() => setOuvert(false)} />
        </div>
      </Feuille>
    </>
  )
}
