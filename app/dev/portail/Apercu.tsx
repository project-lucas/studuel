'use client'

import { useState } from 'react'
import Portail from '@/components/welcome/Portail'
import type { ReponsesPortail } from '@/lib/welcome/portail'

// L'entrée rejouée à volonté. Le monde `.onb` est posé comme dans /bienvenue ;
// sur un grand écran, la colonne d'un téléphone. Au bout du parcours, l'aperçu
// montre ce que Marcel a retenu : c'est ce qui partira vers la création du
// compte.
export default function ApercuPortail({ rang }: { rang?: number }) {
  const [tour, setTour] = useState(0)
  const [reponses, setReponses] = useState<ReponsesPortail | null>(null)
  const rejouer = () => {
    setReponses(null)
    setTour((t) => t + 1)
  }
  return (
    <div className="onb fixed inset-0 z-50 flex justify-center bg-black">
      <div className="relative h-full w-full max-w-[480px]">
        {reponses ? (
          <div className="tab-bg absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="font-heading text-2xl font-extrabold">Ici, la création du compte</p>
            <pre className="carte w-full overflow-x-auto p-4 text-left text-sm">
              {JSON.stringify(reponses, null, 2)}
            </pre>
            <button type="button" className="underline" onClick={rejouer}>
              Rejouer l’entrée
            </button>
          </div>
        ) : (
          <Portail
            key={tour}
            onParent={() => undefined}
            onFin={setReponses}
            depart={tour === 0 && rang !== undefined ? { rang } : undefined}
          />
        )}
      </div>
    </div>
  )
}
