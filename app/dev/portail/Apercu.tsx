'use client'

import { useState } from 'react'
import Portail from '@/components/welcome/Portail'
import type { ReponsesPortail } from '@/lib/welcome/portail'

// Le portail rejoué à volonté. Le monde `.onb` est posé comme dans /bienvenue ;
// sur un grand écran, la colonne d'un téléphone. En mode retour, une fausse
// app attend dessous : le blanc se lève dessus, puis un bouton referme tout.
// Au bout du parcours d'un nouvel élève, l'aperçu montre ce que Marcel a
// retenu : c'est ce qui partira vers la création du compte.
export default function ApercuPortail({ retour, rang }: { retour: boolean; rang?: number }) {
  const [tour, setTour] = useState(0)
  const [dedans, setDedans] = useState(false)
  const [reponses, setReponses] = useState<ReponsesPortail | null>(null)
  const rejouer = () => {
    setDedans(false)
    setReponses(null)
    setTour((t) => t + 1)
  }
  return (
    <div className="onb fixed inset-0 z-50 flex justify-center bg-black">
      <div className="relative h-full w-full max-w-[480px]">
        {retour ? (
          <>
            <div className="tab-bg absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <p className="font-heading text-2xl font-extrabold">Ici, l’app (onglet Défi)</p>
              <button type="button" className="underline" onClick={rejouer}>
                Rejouer le portail
              </button>
            </div>
            {dedans ? null : (
              <Portail key={tour} mode="retour" onEntrer={() => setDedans(true)} />
            )}
          </>
        ) : reponses ? (
          <div className="tab-bg absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="font-heading text-2xl font-extrabold">Ici, la création du compte</p>
            <pre className="carte w-full overflow-x-auto p-4 text-left text-sm">
              {JSON.stringify(reponses, null, 2)}
            </pre>
            <button type="button" className="underline" onClick={rejouer}>
              Rejouer le portail
            </button>
          </div>
        ) : (
          <Portail
            key={tour}
            mode="nouveau"
            onFin={setReponses}
            rangInitial={tour === 0 ? rang : undefined}
          />
        )}
      </div>
    </div>
  )
}
