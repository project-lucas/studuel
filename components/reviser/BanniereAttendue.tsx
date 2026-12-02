'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Skeleton } from '@/components/ui/skeleton'
import SubjectIcon from '@/components/SubjectIcon'
import { subjectVignette } from '@/lib/subject-style'
import { teinteMatiere } from '@/lib/reviser/teinte'
import { dossierTouchePour, type DossierTouche } from '@/lib/reviser/dossier-touche'
import { tailleDuNom } from './BanniereMatiere'
import s from './BanniereMatiere.module.css'

/**
 * LA BANNIÈRE DU DOSSIER, AVANT LE DOSSIER (02/12/2026, chantier latence).
 *
 * Le squelette du dossier (`loading.tsx`) ne sait pas quelle matière arrive.
 * Quand l'élève vient de toucher sa carte dans la grille (lib/reviser/
 * dossier-touche), on peint tout de suite la VRAIE plaque — sa teinte, son
 * objet, son nom — avec les mêmes classes que `BanniereMatiere` : au tap, le
 * dossier a déjà l'air ouvert, et seules la barre et le bouton attendent.
 * Sans matière connue (adresse ouverte directement), la plaque lavande neutre.
 */
export default function BanniereAttendue({ apercu = null }: { apercu?: DossierTouche | null } = {}) {
  const pathname = usePathname()
  // Lu une fois, au montage : le squelette ne vit que le temps d'un rendu serveur.
  // `apercu` : la matière imposée, pour l'aperçu /dev/dossier-attendu.
  const [dossier] = useState(() => apercu ?? (typeof window === 'undefined' ? null : dossierTouchePour(pathname)))

  if (!dossier) {
    return (
      <div className="mt-4 rounded-[1.75rem] bg-secondary p-3">
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-10 rounded-full bg-card" />
          <Skeleton className="h-8 w-36 bg-card" />
        </div>
        <Skeleton className="mt-3 ml-[3.125rem] h-4 w-32 bg-card" />
        <Skeleton className="mt-3 h-[1.375rem] w-full rounded-full bg-card" />
        <Skeleton className="mt-3.5 h-[5.5rem] w-full rounded-[1.25rem] bg-card" />
      </div>
    )
  }

  const vignette = subjectVignette(dossier.slug)
  return (
    <header className={s.banniere} data-teinte={teinteMatiere(dossier.slug, dossier.color)} aria-hidden="true">
      <span className={s.fond} aria-hidden="true" />
      {vignette ? (
        // eslint-disable-next-line @next/next/no-img-element -- la vignette de la carte touchée, déjà en cache
        <img src={vignette} alt="" width={320} height={320} fetchPriority="high" className={s.heros} />
      ) : (
        <span className={s.herosIcone} aria-hidden="true">
          <SubjectIcon slug={dossier.slug} className="size-9" strokeWidth={2.25} />
        </span>
      )}
      <div className={s.ligne1}>
        <span className={`${s.retour} size-11 shrink-0 rounded-full bg-card`} />
        <p className={s.titre} data-taille={tailleDuNom(dossier.name)}>
          {dossier.name}
        </p>
      </div>
      <Skeleton className="mt-1 h-4 w-32 bg-card/70" />
      <Skeleton className="mt-3 h-[1.375rem] w-full rounded-full bg-card/70" />
      <Skeleton className="mt-3.5 h-[5.5rem] w-full rounded-[1.25rem] bg-card/70" />
    </header>
  )
}
