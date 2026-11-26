'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Flame, Users } from 'lucide-react'
import BossMode from '@/components/BossMode'
import DecorTraque from '@/components/defi/DecorTraque'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import type { JoueurCombat } from '@/components/combat/ArenaCombat'
import { sfx } from '@/lib/sounds'
import type { Boss } from '@/lib/bosses'
import type { ModeQuestion } from '@/lib/defi-modes'
import type { HerosKey } from '@/lib/heros/eleves'
import { normaliserButin, type ButinVerse } from '@/lib/profondeur/gardiens'
import {
  GEMMES_DE_SERIE,
  REGLES_DU_DEFI,
  bonusParfaitDuJour,
  butinDeLEtoileDuJour,
  joursAvantGemmes,
  type DefiJour,
} from '@/lib/profondeur/defi-jour'
import { etoilesDuCombat } from '@/lib/profondeur/tour'
import { validerDefiJour } from '@/app/atelier/actions'
import { Etoiles, RangeeButin } from './Vignettes'

type Bilan = { etoiles: number; nouvelles: number; butin: ButinVerse[]; gemmes: number; serie: number }

/**
 * LE DÉFI DU JOUR (25/11/2026, migration 638) : le prof du jour, la même
 * grille pour toute la classe, à force égale (`REGLES_DU_DEFI` : dix bonnes
 * réponses, trois cœurs). L'issue part au serveur (`defi_jour_valider`) : il
 * compte les étoiles NOUVELLES du jour et verse leur butin.
 */
export default function DefiJourCombat({
  defi,
  boss,
  pool,
  heros,
}: {
  defi: DefiJour
  boss: Boss
  pool: ModeQuestion[]
  heros: { moi: JoueurCombat; cle: HerosKey }
}) {
  const router = useRouter()
  const [bilan, setBilan] = useState<Bilan | null>(null)
  const reste = joursAvantGemmes(defi)
  const parEtoile = butinDeLEtoileDuJour(defi.jour)

  const rewardSlot = bilan ? (
    <div className="carte flex w-full max-w-sm flex-col items-center gap-2 p-3">
      <Etoiles n={bilan.etoiles} sur={3} className="[&_svg]:size-6" />
      {bilan.butin.length > 0 ? <RangeeButin butin={bilan.butin} /> : null}
      {bilan.gemmes > 0 ? (
        <p className="flex items-center gap-1 font-heading text-lg font-extrabold">
          <CristalIcon className="size-5 shrink-0" /> +{bilan.gemmes}
        </p>
      ) : null}
      <p className="flex items-center gap-1.5 text-sm font-extrabold">
        <Flame className="size-4 text-highlight" aria-hidden="true" />
        {bilan.serie} jour{bilan.serie > 1 ? 's' : ''} d’affilée
      </p>
      {bilan.nouvelles === 0 ? (
        <p className="text-xs font-bold text-muted-foreground">
          {bilan.etoiles >= 3 ? 'Défi parfait. Reviens demain.' : 'Fais moins d’erreurs pour une étoile de plus.'}
        </p>
      ) : null}
    </div>
  ) : null

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
      <DecorTraque boss={boss} />
      <BossMode
        variant="traque"
        boss={boss}
        rank={1}
        pool={pool}
        heros={heros}
        regles={REGLES_DU_DEFI}
        titreLice="Défi du jour"
        rewardSlot={rewardSlot}
        canRetry
        // L'AFFICHE ÉPURÉE (25/11/2026, revue « à la place d'un élève ») : plus
        // de phrases de règle par-dessus la peinture (« Les mêmes questions pour
        // toute ta classe… », « Par étoile nouvelle… ») — des chiffres à leur
        // place, sur une pastille sombre qui se lit sur n'importe quel tableau.
        introSlot={
          <div className="flex w-full max-w-sm flex-col items-center gap-2 text-center text-sm font-bold text-white">
            {defi.etoiles > 0 ? (
              <p className="flex items-center gap-2">
                Aujourd’hui <Etoiles n={defi.etoiles} sur={3} />
              </p>
            ) : null}
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl bg-black/45 px-3 py-1.5 text-xs">
              <li className="flex items-center gap-1">
                <Flame className="size-3.5 text-highlight" aria-hidden="true" />
                {defi.serie} jour{defi.serie > 1 ? 's' : ''} d’affilée
              </li>
              <li className="flex items-center gap-1">
                +{GEMMES_DE_SERIE} <CristalIcon className="size-3.5 shrink-0" /> dans {reste} jour{reste > 1 ? 's' : ''}
              </li>
              {defi.joueurs > 0 ? (
                <li className="flex items-center gap-1">
                  <Users className="size-3.5" aria-hidden="true" />
                  {defi.joueurs} de ta classe, {defi.parfaits} sans faute
                </li>
              ) : null}
            </ul>
            <RangeeButin butin={[...parEtoile, bonusParfaitDuJour(defi.jour)]} />
          </div>
        }
        onOutcome={(issue, detail) => {
          if (issue !== 'won') return
          setBilan(null)
          validerDefiJour(etoilesDuCombat(detail.erreurs), detail.erreurs)
            .then((r) => {
              if (!r.ok) return
              sfx.complete()
              setBilan({
                etoiles: Math.max(0, Number(r.data.etoiles) || 0),
                nouvelles: Math.max(0, Number(r.data.nouvelles) || 0),
                butin: normaliserButin(r.data.butin),
                gemmes: Math.max(0, Number(r.data.gemmes) || 0),
                serie: Math.max(0, Number(r.data.serie) || 0),
              })
            })
            .catch(() => {})
        }}
        onExit={() => {
          sfx.back()
          router.push('/defi')
          router.refresh()
        }}
      />
    </div>
  )
}

