'use client'

import { School as SchoolIcon, Trophy, Users } from 'lucide-react'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'

export type VueAmis = 'amis' | 'ligue' | 'etablissement'

/**
 * « AMIS | LIGUE | ÉTABLISSEMENT » en tête de l'onglet Amis : trois pilules
 * dans un rail, la vue choisie en plaque blanche. Deux vues depuis le
 * 30/11/2026 (d'après Wilgo) ; la vue « Amis », ouverte par défaut, depuis la
 * refonte du 03/12/2026 (Lucas : la compétition entre amis d'abord, sans
 * défiler).
 */
export default function ChoixClassement({ vue, onChange }: { vue: VueAmis; onChange: (v: VueAmis) => void }) {
  const options: { id: VueAmis; libelle: string; Icone: typeof Trophy }[] = [
    { id: 'amis', libelle: 'Amis', Icone: Users },
    { id: 'ligue', libelle: 'Ligue', Icone: Trophy },
    { id: 'etablissement', libelle: 'Établissement', Icone: SchoolIcon },
  ]
  return (
    <div role="tablist" aria-label="Classement" className="grid grid-cols-[1fr_1fr_1.5fr] gap-1 rounded-2xl bg-muted p-1">
      {options.map(({ id, libelle, Icone }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={vue === id}
          onClick={() => {
            if (vue === id) return
            sfx.tap()
            onChange(id)
          }}
          className={cn(
            'font-heading inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-xl text-[15px] font-extrabold transition-colors',
            vue === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground',
          )}
        >
          <Icone aria-hidden="true" className={cn('size-[18px] shrink-0', vue === id ? 'text-primary' : '')} />
          {libelle}
        </button>
      ))}
    </div>
  )
}
