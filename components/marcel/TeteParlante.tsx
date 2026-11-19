import Image from 'next/image'
import bouches from '@/public/images/marcel/parle/bouches.webp'
import cligne from '@/public/images/marcel/parle/cligne.webp'
import { cn } from '@/lib/utils'
import s from './TeteParlante.module.css'

/**
 * MARCEL QUI PARLE (19/11/2026, Lucas : « une tête de Marcel animée en
 * continu comme s'il parle, on le voit bouger les lèvres ») — la tête ronde de
 * Marcel à côté de ses réponses.
 *
 * - `parle` : les lèvres bougent (quatre bouches peintes dans Google Flow sur
 *   le visage canon, recollées sur la base — `assets-sources/marcel/parle/`)
 *   et la tête hoche un peu ;
 * - `vivant` : il cligne des yeux et respire ; sans lui, la tête est une image
 *   fixe, bouche fermée (les vieilles réponses du fil ne s'animent pas toutes).
 *
 * Purement décorative : le fil dit déjà « Marcel » par sa bulle.
 */
export default function TeteParlante({
  parle = false,
  vivant = false,
  taille = 48,
  className,
}: {
  parle?: boolean
  vivant?: boolean
  taille?: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(s.tete, className)}
      style={{ width: taille, height: taille }}
      data-parle={parle ? '' : undefined}
      data-vivant={vivant || parle ? '' : undefined}
    >
      <span className={s.hublot}>
        <Image src={bouches} alt="" unoptimized draggable={false} className={s.bande} />
        <Image src={cligne} alt="" unoptimized draggable={false} className={s.yeux} />
      </span>
    </span>
  )
}
