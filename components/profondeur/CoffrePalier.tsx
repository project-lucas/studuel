'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import CoffreDessin from '@/components/amis/CoffreDessin'
import Feuille from '@/components/boutique/Feuille'
import { Button } from '@/components/ui/button'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { ouvrirCoffreTour } from '@/app/atelier/actions'
import { normaliserButin, type ButinVerse } from '@/lib/profondeur/gardiens'
import { messageDeRaison } from '@/lib/profondeur/messages'
import { ETAGES_PAR_PALIER, type PalierTour } from '@/lib/profondeur/tour'
import { sfx } from '@/lib/sounds'
import { toast } from '@/lib/toast'
import { cn } from '@/lib/utils'
import { RangeeButin } from './Vignettes'

/** Le dessin du coffre d'un palier : de plus en plus riche, du 1er au 3e. */
const NIVEAU_DU_DESSIN = [2, 3, 5] as const

/**
 * LE COFFRE D'UN PALIER (656) : il s'ouvre au PERFECT, ses quatre étages à
 * trois étoiles (Lucas : « la Tour, il faut faire du perfect »). Fermé, il dit
 * où l'on en est (« 2/4 en 3★ ») ; parfait, il se touche pour s'ouvrir.
 */
export default function CoffrePalier({ palier }: { palier: PalierTour }) {
  const router = useRouter()
  const [enCours, startTransition] = useTransition()
  const [ouvert, setOuvert] = useState<{ butin: ButinVerse[]; gemmes: number } | null>(null)
  const dessin = NIVEAU_DU_DESSIN[palier.numero - 1] ?? 2
  const pret = palier.parfait && !palier.coffreOuvert

  const ouvrir = () => {
    if (enCours) return
    sfx.tap()
    startTransition(async () => {
      const r = await ouvrirCoffreTour(palier.numero)
      if (!r.ok) {
        toast(messageDeRaison('tour', r.raison), 'error')
        return
      }
      sfx.complete()
      setOuvert({ butin: normaliserButin(r.data.butin), gemmes: Math.max(0, Number(r.data.gemmes) || 0) })
    })
  }

  return (
    <>
      {pret ? (
        <Button type="button" size="sm" disabled={enCours} onClick={ouvrir} className="shrink-0 bg-highlight text-foreground hover:bg-highlight/90">
          <CoffreDessin niveau={dessin} className="-my-2 size-8" />
          Ouvrir
        </Button>
      ) : (
        <span
          className={cn('flex shrink-0 items-center gap-1 text-xs font-extrabold', palier.coffreOuvert ? 'text-success' : 'text-muted-foreground')}
          aria-label={
            palier.coffreOuvert
              ? 'Coffre du palier ouvert'
              : `Coffre du palier : ${palier.parfaits} étage${palier.parfaits > 1 ? 's' : ''} sur ${ETAGES_PAR_PALIER} à trois étoiles`
          }
        >
          <CoffreDessin niveau={dessin} ouvert={palier.coffreOuvert} className={cn('size-8', !palier.coffreOuvert && 'opacity-70')} />
          {palier.coffreOuvert ? 'Ouvert' : `${palier.parfaits}/${ETAGES_PAR_PALIER} ★★★`}
        </span>
      )}

      <Feuille
        open={ouvert !== null}
        onClose={() => {
          setOuvert(null)
          router.refresh()
        }}
        label={`Coffre du palier ${palier.numero}`}
        format="popup"
      >
        {ouvert ? (
          <div className="flex flex-col items-center gap-3 px-2 pt-8 pb-4 text-center">
            <CoffreDessin niveau={dessin} ouvert className="size-28" />
            <p className="font-heading text-xl font-extrabold">Palier {palier.numero} parfait !</p>
            <RangeeButin butin={ouvert.butin} />
            {ouvert.gemmes > 0 ? (
              <p className="flex items-center gap-1 font-heading text-lg font-extrabold">
                <CristalIcon className="size-5 shrink-0" /> +{ouvert.gemmes}
              </p>
            ) : null}
          </div>
        ) : null}
      </Feuille>
    </>
  )
}
