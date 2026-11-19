'use client'

import LecteurChapitre from '@/components/chronique/LecteurChapitre'
import type { ChapitreId } from '@/lib/lore/chronique'

const rienAEcrire = async () => undefined

// Un chapitre rejoué sans rien écrire en base. Posé AU-DESSUS du chrome de
// l'app (l'aperçu n'est pas une route plein écran).
export default function ApercuChapitre({ id, lettre }: { id: ChapitreId; lettre: boolean }) {
  return (
    <div className="fixed inset-0 z-[60]">
      <LecteurChapitre id={id} lettreDAbord={lettre} marquer={rienAEcrire} />
    </div>
  )
}
