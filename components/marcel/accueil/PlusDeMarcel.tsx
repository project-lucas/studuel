'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ChevronRight, GraduationCap, IdCard } from 'lucide-react'
import BottomSheet from '@/components/carnet/BottomSheet'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import styles from './accueil.module.css'

const LIGNE = 'flex min-h-14 w-full items-center gap-3 px-3.5 text-left active:opacity-80'
const ICONE = 'bg-secondary text-primary grid size-9 shrink-0 place-items-center rounded-xl'

/**
 * LE BAS DE L'ÉCRAN DE MARCEL, À PLAT (19/11/2026, soir) : ce qui se cherche
 * mais ne s'impose pas. « Ce que Marcel sait de toi » s'ouvrait en touchant
 * son buste, signalé par une pastille de carte d'identité que personne ne
 * devinait : c'est maintenant une ligne qui le dit. Le mode examen (3e, 1re,
 * terminale) a la sienne.
 */
export default function PlusDeMarcel({ toi, examen }: { toi: ReactNode; examen: boolean }) {
  const [toiOuverte, setToiOuverte] = useState(false)

  return (
    <>
      <ul className={cn(styles.plat, 'divide-foreground/8 divide-y')}>
        <li>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              sfx.tap()
              setToiOuverte(true)
            }}
            className={LIGNE}
          >
            <span className={ICONE}>
              <IdCard aria-hidden="true" className="size-[18px]" strokeWidth={2.4} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] leading-tight font-extrabold">Ce que Marcel sait de toi</span>
              <span className="text-muted-foreground block text-[12.5px] font-semibold">Seuls toi et Marcel le voyez</span>
            </span>
            <ChevronRight aria-hidden="true" className="text-primary/50 size-5 shrink-0" strokeWidth={2.6} />
          </button>
        </li>
        {examen ? (
          <li>
            <Link href="/marcel?onglet=examen" className={LIGNE}>
              <span className={ICONE}>
                <GraduationCap aria-hidden="true" className="size-[18px]" strokeWidth={2.4} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] leading-tight font-extrabold">Mode examen</span>
                <span className="text-muted-foreground block text-[12.5px] font-semibold">Brevet ou bac, pas à pas</span>
              </span>
              <ChevronRight aria-hidden="true" className="text-primary/50 size-5 shrink-0" strokeWidth={2.6} />
            </Link>
          </li>
        ) : null}
      </ul>

      <BottomSheet open={toiOuverte} onClose={() => setToiOuverte(false)} title="Ce que Marcel sait de toi">
        {toi}
      </BottomSheet>
    </>
  )
}
