'use client'

import { Check } from 'lucide-react'
import { oublierCodeCoach } from '@/app/bienvenue/coach-actions'

/**
 * « TU REJOINS … » — le badge de l'élève arrivé par le lien d'invitation de
 * son coach (/bienvenue?code=…). Le champ « J'ai un code de coach » a quitté
 * l'entrée le 07/12/2026 (Lucas) : un code se saisit dans Mon compte.
 */
export default function BadgeCoach({ groupe, onRetrait }: { groupe: string; onRetrait: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left">
      <span className="flex min-w-0 items-center gap-2 text-[14px] font-extrabold" style={{ color: 'var(--onb-ink)' }}>
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
        </span>
        <span className="truncate">Tu rejoins {groupe}</span>
      </span>
      <button
        type="button"
        onClick={() => {
          onRetrait()
          void oublierCodeCoach()
        }}
        className="shrink-0 text-[13px] font-bold underline underline-offset-4"
        style={{ color: 'var(--onb-mut)' }}
      >
        Retirer
      </button>
    </div>
  )
}
