'use client'

import { SUPER_SERIE } from '@/lib/duel/super'
import { cn } from '@/lib/utils'
import s from './BoutonSuper.module.css'

/**
 * LE BOUTON DU SUPER (12/11/2026, Lucas, d'après un bouton rond de jeu mobile) :
 * un rond posé sur le côté de la lice, à portée du pouce mais loin des réponses.
 * Il se remplit en trois crans (trois bonnes réponses d'affilée) ; plein, il
 * s'allume d'or et pulse. Un tap lance l'attaque fétiche en grand : des dégâts,
 * et l'adversaire étourdi un instant (lib/duel/super).
 */
export default function BoutonSuper({
  pret,
  charge,
  icone,
  nomAttaque,
  actif,
  onLancer,
}: {
  pret: boolean
  /** Les crans pleins (0 à 2) tant qu'il n'est pas prêt. */
  charge: number
  /** L'impact de l'attaque fétiche du héros, au cœur du bouton. */
  icone: string
  nomAttaque: string
  /** La course est en cours (sinon le bouton est éteint). */
  actif: boolean
  onLancer: () => void
}) {
  const crans = pret ? SUPER_SERIE : Math.max(0, Math.min(SUPER_SERIE - 1, charge))
  return (
    <button
      type="button"
      className={s.bouton}
      data-pret={pret ? 'true' : undefined}
      disabled={!pret || !actif}
      onClick={onLancer}
      aria-label={pret ? `Lancer le super : ${nomAttaque}` : `Super : ${crans} sur ${SUPER_SERIE}`}
    >
      <span className={s.halo} aria-hidden="true" />
      <span className={s.anneau} aria-hidden="true">
        {Array.from({ length: SUPER_SERIE }, (_, i) => (
          <span
            key={i}
            className={s.cran}
            data-plein={i < crans ? 'true' : undefined}
            style={{ transform: `rotate(${i * (360 / SUPER_SERIE)}deg)` }}
          />
        ))}
      </span>
      <span className={s.coeur} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- l'impact détouré de l'attaque, servi tel quel */}
        <img src={icone} alt="" draggable={false} className={s.icone} />
      </span>
      <span className={cn(s.mot, 'font-heading font-extrabold')} aria-hidden="true">
        Super
      </span>
    </button>
  )
}
