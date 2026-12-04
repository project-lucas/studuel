'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import SubjectIcon from '@/components/SubjectIcon'
import { Button } from '@/components/ui/button'
import { choisirMatiereTour } from '@/app/atelier/actions'
import { messageDeRaison } from '@/lib/profondeur/messages'
import type { MatiereTour } from '@/lib/profondeur/tour'
import { subjectVignette } from '@/lib/subject-style'
import { sfx } from '@/lib/sounds'
import { toast } from '@/lib/toast'
import { cn } from '@/lib/utils'

/**
 * « QUELLE MATIÈRE CE MOIS-CI ? » (656, 03/12/2026 — Lucas : « un choix par
 * mois de la Tour »). Toute la Tour interroge sur la matière choisie, dans
 * l'ordre de son programme. En CHANGEMENT (une fois par mois), un second tap
 * confirme : la Tour repart de l'étage 1.
 */
export default function ChoixMatiereTour({
  matieres,
  actuelle = null,
  onFini,
}: {
  matieres: readonly MatiereTour[]
  /** La matière déjà choisie : on est en train d'en CHANGER. */
  actuelle?: string | null
  onFini?: () => void
}) {
  const router = useRouter()
  const [enCours, startTransition] = useTransition()
  const [aConfirmer, setAConfirmer] = useState<string | null>(null)
  const changement = actuelle !== null

  const choisir = (slug: string) => {
    if (enCours || slug === actuelle) return
    if (changement && aConfirmer !== slug) {
      sfx.tap()
      setAConfirmer(slug)
      return
    }
    sfx.tap()
    startTransition(async () => {
      const r = await choisirMatiereTour(slug)
      if (!r.ok) {
        toast(messageDeRaison('tour', r.raison), 'error')
        return
      }
      onFini?.()
      router.refresh()
    })
  }

  if (matieres.length === 0) {
    return (
      <p className="carte p-4 text-center text-sm font-semibold text-muted-foreground">
        Ta classe n’a pas encore assez de chapitres pour monter une Tour. Reviens bientôt.
      </p>
    )
  }

  return (
    <section aria-labelledby="choix-matiere-tour" className="flex flex-col gap-3">
      <div className="text-center">
        <h2 id="choix-matiere-tour" className="titre-section">
          {changement ? 'Changer de matière' : 'Quelle matière ce mois-ci ?'}
        </h2>
        <p className="mt-1 text-sm font-semibold text-balance text-muted-foreground">
          {changement
            ? 'Une seule fois par mois : ta Tour repart de l’étage 1.'
            : 'Douze étages, un chapitre par étage, dans l’ordre du programme.'}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-2.5">
        {matieres.map((m) => {
          const vignette = subjectVignette(m.slug)
          const confirme = aConfirmer === m.slug
          return (
            <li key={m.slug}>
              <button
                type="button"
                disabled={enCours || m.slug === actuelle}
                onClick={() => choisir(m.slug)}
                className={cn(
                  'carte flex h-full w-full cursor-pointer flex-col items-center gap-1.5 p-3 text-center transition-transform active:scale-[0.97] disabled:cursor-default disabled:opacity-50',
                  confirme && 'ring-2 ring-primary',
                )}
              >
                {vignette ? (
                  // eslint-disable-next-line @next/next/no-img-element -- vignette de matière, déjà à sa taille
                  <img src={vignette} alt="" aria-hidden="true" width={56} height={56} className="size-12 object-contain" />
                ) : (
                  <SubjectIcon slug={m.slug} className="size-8 text-primary" aria-hidden="true" />
                )}
                <span className="font-heading text-sm leading-tight font-extrabold text-balance">{m.nom}</span>
                <span className="text-xs font-semibold text-muted-foreground">
                  {m.slug === actuelle ? 'Ta matière' : `${m.nbChapitres} chapitres`}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {aConfirmer ? (
        <Button type="button" size="lg" disabled={enCours} onClick={() => choisir(aConfirmer)}>
          Changer pour {matieres.find((m) => m.slug === aConfirmer)?.nom}
        </Button>
      ) : null}
    </section>
  )
}
