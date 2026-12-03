import Image from 'next/image'
import { cn } from '@/lib/utils'
import coffreFerme from '@/public/images/niveau/coffre-palier-ferme.webp'
import coffreOuvert from '@/public/images/niveau/coffre-palier-ouvert.webp'

/**
 * LE COFFRE DE LA SEMAINE, DESSINÉ (03/12/2026) — le coffre À L'ÉTOILE (le même
 * dessin que le coffre de palier de la fête de niveau). Lucas : un coffre de la
 * semaine ouvert, c'est une étoile de plus (une clé du méga coffre depuis le
 * même soir), et le coffre doit le dire. Le coffre du jour garde le sien (`CoffreDuJourDessin`).
 */
export default function CoffreSemaineDessin({ ouvert = false, className }: { ouvert?: boolean; className?: string }) {
  return (
    <Image
      src={ouvert ? coffreOuvert : coffreFerme}
      alt=""
      aria-hidden="true"
      width={256}
      height={256}
      draggable={false}
      className={cn('select-none object-contain', className)}
    />
  )
}
