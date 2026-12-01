'use client'

import { School as SchoolIcon, Trophy } from 'lucide-react'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'

type Vue = 'ligue' | 'etablissement'

/**
 * « LIGUE | ÉTABLISSEMENT » en tête de l'onglet Amis (30/11/2026, d'après
 * Wilgo) : deux pilules dans un rail, la vue choisie en plaque blanche.
 */
export default function ChoixClassement({ vue, onChange }: { vue: Vue; onChange: (v: Vue) => void }) {
  const options: { id: Vue; libelle: string; Icone: typeof Trophy }[] = [
    { id: 'ligue', libelle: 'Ligue', Icone: Trophy },
    { id: 'etablissement', libelle: 'Établissement', Icone: SchoolIcon },
  ]
  return (
    <div role="tablist" aria-label="Classement" className="grid grid-cols-2 gap-1 rounded-2xl bg-muted p-1">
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
            'font-heading inline-flex min-h-11 items-center justify-center gap-2 rounded-xl text-base font-extrabold transition-colors',
            vue === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground',
          )}
        >
          <Icone aria-hidden="true" className={cn('size-5', vue === id ? 'text-primary' : '')} />
          {libelle}
        </button>
      ))}
    </div>
  )
}
