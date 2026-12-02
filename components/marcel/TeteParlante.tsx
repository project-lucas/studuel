import Image from 'next/image'
import bouches from '@/public/images/marcel/parle/bouches.webp'
import bouchesAutocollant from '@/public/images/marcel/parle/bouches-autocollant.webp'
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
 * - `detoure` (02/12/2026, Lucas sur le quiz : « retire le fond blanc », puis
 *   « pas propre, c'est coupé en haut et en bas ») : plus de médaillon — Marcel
 *   en AUTOCOLLANT (`bouches-autocollant.webp`, fabriquée par
 *   `scripts/marcel-autocollant.mjs`) : la tête entière, cheveux compris, le
 *   buste fermé en rond, un liseré blanc et une ombre cuits dans l'image.
 *   `taille` reste la LARGEUR ; la hauteur suit (308 × 370).
 *
 * Purement décorative : le fil dit déjà « Marcel » par sa bulle.
 */
export default function TeteParlante({
  parle = false,
  vivant = false,
  taille = 48,
  detoure = false,
  className,
}: {
  parle?: boolean
  vivant?: boolean
  taille?: number
  detoure?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(s.tete, className)}
      // L'autocollant est plus haut que large (308 × 370) : les cheveux entiers.
      style={{ width: taille, height: detoure ? Math.round((taille * 370) / 308) : taille }}
      data-parle={parle ? '' : undefined}
      data-vivant={vivant || parle ? '' : undefined}
      data-detoure={detoure ? '' : undefined}
    >
      <span className={s.hublot}>
        <Image src={detoure ? bouchesAutocollant : bouches} alt="" unoptimized draggable={false} className={s.bande} />
        <Image src={cligne} alt="" unoptimized draggable={false} className={s.yeux} />
      </span>
    </span>
  )
}
