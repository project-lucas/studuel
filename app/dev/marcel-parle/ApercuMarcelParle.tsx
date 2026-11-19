'use client'

import { useEffect, useState } from 'react'
import RepliqueMarcel, { MarcelLit } from '@/components/marcel/RepliqueMarcel'
import TeteParlante from '@/components/marcel/TeteParlante'
import { Button } from '@/components/ui/button'

const QUESTION_COURTE = 'C’est quoi la différence entre « a » et « à » ?'
const REPONSE_COURTE =
  'Bonne question ! « a » vient du verbe avoir : tu peux le remplacer par « avait ». « à » est une préposition, et là ça ne marche pas. Exemple : « Il a faim » (il avait faim), mais « Je vais à Paris ». Tu veux trois phrases pour t’entraîner ?'

const QUESTION_FICHE = 'Fais-moi une fiche sur la photosynthèse'
const REPONSE_FICHE = `# La photosynthèse
## L'essentiel
- Les plantes vertes fabriquent leur matière organique grâce à la lumière.
- Elles absorbent du dioxyde de carbone et de l'eau, et rejettent du dioxygène.
## L'équation
- 6 CO2 + 6 H2O → C6H12O6 + 6 O2, en présence de lumière et de chlorophylle.
## Où ça se passe
- Dans les chloroplastes, surtout dans les cellules des feuilles.
## Le piège classique
- La plante respire AUSSI, jour et nuit : la photosynthèse n'est pas sa respiration.`

const ATTENTE_MS = 1800

export default function ApercuMarcelParle({ fiche }: { fiche: boolean }) {
  const [tour, setTour] = useState(0)
  const [attend, setAttend] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setAttend(false), ATTENTE_MS)
    return () => window.clearTimeout(t)
  }, [tour])

  const rejouer = () => {
    setAttend(true)
    setTour((t) => t + 1)
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-5 px-4 py-6">
      <section className="carte flex flex-col gap-3 p-4">
        <p className="font-heading text-[15px] font-extrabold">La tête de Marcel</p>
        <div className="flex items-end justify-around">
          <Etat legende="Fixe (vieille réponse)">
            <TeteParlante taille={88} />
          </Etat>
          <Etat legende="Vivant (il cligne)">
            <TeteParlante vivant taille={88} />
          </Etat>
          <Etat legende="Il parle">
            <TeteParlante parle taille={88} />
          </Etat>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="font-heading text-[15px] font-extrabold">Dans le fil</p>
          <Button size="sm" className="rounded-full" onClick={rejouer}>
            Rejouer
          </Button>
        </div>
        <p className="bg-primary/12 ml-auto max-w-[85%] rounded-[18px] rounded-br-md px-3.5 py-2.5 text-[13.5px] leading-relaxed font-semibold">
          {fiche ? QUESTION_FICHE : QUESTION_COURTE}
        </p>
        {attend ? (
          <MarcelLit />
        ) : (
          <RepliqueMarcel
            key={tour}
            texte={fiche ? REPONSE_FICHE : REPONSE_COURTE}
            question={fiche ? QUESTION_FICHE : QUESTION_COURTE}
            dire
            vivant
          />
        )}
      </section>
    </main>
  )
}

function Etat({ legende, children }: { legende: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <span className="text-muted-foreground text-center text-[11px] font-bold">{legende}</span>
    </div>
  )
}
