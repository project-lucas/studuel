'use client'

import { Lock, Swords } from 'lucide-react'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import {
  LIBELLES_RANGS,
  RANGS,
  STATS_RANGS,
  aLaPortee,
  coupsNecessaires,
  medaille,
  NOMS_MEDAILLES,
  rangOuvert,
  type Rang,
} from '@/lib/profondeur/gardiens'
import type { ForceHeros } from '@/lib/profondeur/heros'
import type { Mutateur } from '@/lib/profondeur/mutateur'

const CHIFFRES: Record<Rang, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' }

const TON = {
  facile: 'text-success',
  juste: 'text-highlight',
  dur: 'text-destructive',
} as const

/**
 * LE CHOIX DU RANG (25/11/2026) : cinq pastilles, du rang I au rang V. On
 * défie jusqu'au dernier rang battu + 1 ; les autres sont sous clé. Dessous,
 * UNE ligne : la puissance du héros face à celle que le rang conseille, et le
 * nombre de bonnes réponses qu'il faudra. Posé sur le repaire sombre du
 * gardien (Traque) : l'encre est claire.
 */
export default function ChoixDuRang({
  rang,
  rangBattu,
  force,
  mutateur = null,
  onChoisir,
}: {
  rang: Rang
  rangBattu: number
  force: ForceHeros
  /** La règle de la semaine : une ligne sous le choix. */
  mutateur?: Mutateur | null
  onChoisir: (rang: Rang) => void
}) {
  const ouvert = rangOuvert(rangBattu)
  const portee = aLaPortee(rang, force)
  const metal = medaille(rangBattu)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-2">
      <div role="radiogroup" aria-label="Rang du combat" className="grid w-full grid-cols-5 gap-1.5">
        {RANGS.map((r) => {
          const ferme = r > ouvert
          return (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={r === rang}
              aria-label={`${LIBELLES_RANGS[r]}${ferme ? ', fermé' : r <= rangBattu ? ', déjà battu' : ''}`}
              disabled={ferme}
              onClick={() => {
                sfx.tap()
                onChoisir(r)
              }}
              className={cn(
                'olympe-press flex h-11 items-center justify-center rounded-2xl border-2 font-heading text-base font-extrabold',
                r === rang
                  ? 'border-highlight bg-highlight text-foreground'
                  : ferme
                    ? 'border-white/20 bg-white/5 text-white/40'
                    : 'border-white/60 bg-card text-foreground',
              )}
            >
              {ferme ? <Lock className="size-4" aria-hidden="true" /> : CHIFFRES[r]}
            </button>
          )
        })}
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-2 text-xs font-bold text-white/85">
        <span className="flex items-center gap-1">
          <Swords className="size-3.5" aria-hidden="true" />
          Puissance <span className={cn('font-extrabold', TON[portee])}>{force.puissance}</span>
          {STATS_RANGS[rang].puissance > 0 ? <span>/ {STATS_RANGS[rang].puissance} conseillée</span> : null}
        </span>
        <span>· {coupsNecessaires(rang, force)} bonnes réponses</span>
        {metal ? <span>· {NOMS_MEDAILLES[metal]}</span> : null}
      </p>
      {mutateur ? (
        <p className="text-center text-xs font-bold text-white/85">
          <span className="font-extrabold text-highlight">{mutateur.nom}.</span> {mutateur.effet}
        </p>
      ) : null}
    </div>
  )
}
