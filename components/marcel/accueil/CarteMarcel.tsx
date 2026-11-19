import Link from 'next/link'
import { ChevronDown, ChevronRight, Play } from 'lucide-react'
import type { Seance } from '@/lib/coach/bureau'
import PoseMarcel, { type Pose } from '../PoseMarcel'
import VignetteMatiere from './VignetteMatiere'
import styles from './accueil.module.css'

/** Marcel déborde de sa carte par le haut de cette hauteur (px). */
const DEBORD = 48
/** La hauteur de Marcel : le buste (`salut`) ou la pose en pied. */
const HAUTEUR_MARCEL = 150

/**
 * LA CARTE DE MARCEL, AU PREMIER PLAN (19/11/2026, soir — Lucas : « de la
 * profondeur », « ici on n'y comprend rien »). Elle remplace l'en-tête peint
 * (le décor recadré à 96 px, Marcel coupé en buste minuscule, sa phrase en
 * 12,5 px) ET la carte « Ta séance du jour » : Marcel EN GRAND qui sort de la
 * carte par le haut, SA phrase en vrai titre, puis UNE action — le premier
 * geste de la séance, en billet, dont le bas passe devant Marcel.
 *
 * Le billet dit le verbe et la durée (« Reprendre · 5 min »), le chapitre en
 * titre, la matière ; plus de guillemets ni de « à 50 % » (on ne savait pas de
 * quoi). La suite de la séance est repliée sous « Ta séance : 3 étapes ·
 * 15 min » ; la ligne « Demain » n'existe plus.
 *
 * `data-tour="marcel-bureau"` : l'ancre de la première bulle du mini-tour
 * « Marcel » (découverte progressive, lib/decouverte/catalogue.ts).
 */
export default function CarteMarcel({ bulle, pose, seance }: { bulle: string; pose: Pose; seance: Seance }) {
  const [premier, ...ensuite] = seance.gestes

  return (
    <section
      className={`${styles.heros} px-3 pb-3`}
      style={{ marginTop: DEBORD + 4 }}
      aria-labelledby="marcel-phrase"
      data-tour="marcel-bureau"
    >
      <div className="flex items-center gap-1.5">
        <div className="relative w-[6.5rem] shrink-0" style={{ height: HAUTEUR_MARCEL, marginTop: -DEBORD }}>
          <PoseMarcel
            pose={pose}
            hauteur={HAUTEUR_MARCEL}
            priority
            className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 object-contain drop-shadow-[0_10px_12px_color-mix(in_oklch,var(--primary),transparent_70%)]"
          />
        </div>
        <p
          id="marcel-phrase"
          className="font-heading min-w-0 flex-1 pt-2 pr-1 text-[18px] leading-[1.25] font-extrabold text-balance"
        >
          {bulle}
        </p>
      </div>

      {premier ? (
        <Link href={premier.href} className={`${styles.ticket} -mt-3 py-2.5 pr-2.5 pl-2.5`}>
          <VignetteMatiere slug={premier.slug} taille="size-12" />
          <span className="min-w-0 flex-1">
            <span className="text-primary block text-[12.5px] font-extrabold">
              {premier.verbe} · {premier.minutes} min
            </span>
            <span className="font-heading line-clamp-2 block text-[16.5px] leading-tight font-extrabold">
              {premier.chapitre}
            </span>
            <span className="text-muted-foreground block truncate text-[12.5px] font-bold">{premier.matiere}</span>
          </span>
          <span className={styles.jouer} aria-hidden="true">
            <Play className="size-5 translate-x-px" fill="currentColor" strokeWidth={0} />
          </span>
        </Link>
      ) : (
        <Link
          href="/reviser"
          className={`${styles.ticket} -mt-3 min-h-14 justify-between px-4 text-[14.5px] font-extrabold`}
        >
          Choisir un chapitre dans Réviser
          <ChevronRight aria-hidden="true" className="text-primary size-5" strokeWidth={2.6} />
        </Link>
      )}

      {ensuite.length > 0 ? (
        <details className={`${styles.suite} mt-1`}>
          <summary className="text-muted-foreground flex min-h-11 cursor-pointer items-center justify-between gap-2 px-1.5 text-[13px] font-bold">
            <span>
              Ta séance : {seance.gestes.length} étapes · {seance.minutes} min
            </span>
            <ChevronDown aria-hidden="true" className={`${styles.chevron} text-primary size-5`} strokeWidth={2.6} />
          </summary>
          <ul className="border-foreground/8 border-t px-1">
            {ensuite.map((g) => (
              <li key={g.cle}>
                <Link href={g.href} className="flex min-h-14 items-center gap-2.5 py-1.5 active:opacity-80">
                  <VignetteMatiere slug={g.slug} taille="size-9" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] leading-tight font-extrabold">{g.chapitre}</span>
                    <span className="text-muted-foreground block truncate text-[12.5px] font-semibold">
                      {g.verbe} · {g.matiere} · {g.minutes} min
                    </span>
                  </span>
                  <ChevronRight aria-hidden="true" className="text-primary/50 size-5 shrink-0" strokeWidth={2.6} />
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  )
}
