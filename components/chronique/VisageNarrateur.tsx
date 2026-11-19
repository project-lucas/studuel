import Image from 'next/image'
import PoseMarcel from '@/components/marcel/PoseMarcel'
import type { Voix } from '@/lib/lore/chronique'
import { cn } from '@/lib/utils'
import s from './chronique.module.css'

/** Les bustes des profs qui écrivent des lettres (`lib/bosses.ts`). */
const BUSTES: Record<Exclude<Voix, 'marcel'>, { src: string; nom: string }> = {
  proviseur: { src: '/images/boss/proviseur-prof.webp', nom: 'Le Proviseur' },
  imperator: { src: '/images/boss/imperator-prof.webp', nom: 'Imperator' },
}

/**
 * LE VISAGE DE CELUI QUI ÉCRIT (19/11/2026) : Marcel dans sa pose de lecture
 * (le buste, cadré dans un rond, comme sur les lettres du Courrier), ou le
 * buste du prof-gardien qui signe.
 */
export default function VisageNarrateur({ voix, taille = 56, className }: { voix: Voix; taille?: number; className?: string }) {
  if (voix === 'marcel') {
    return (
      <span aria-hidden="true" className={cn('relative block shrink-0 overflow-hidden rounded-full bg-secondary', className)} style={{ width: taille, height: taille }}>
        <PoseMarcel pose="lit" hauteur={taille * 2} className="absolute top-1 left-1/2 max-w-none -translate-x-1/2 select-none" />
      </span>
    )
  }
  const buste = BUSTES[voix]
  return (
    <span aria-hidden="true" className={cn(s.visage, className)} style={{ width: taille, height: taille }}>
      <Image src={buste.src} alt="" fill sizes={`${taille}px`} />
    </span>
  )
}
