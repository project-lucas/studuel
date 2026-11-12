'use client'

import { useEffect, useState } from 'react'
import type { Phase } from '@/components/duel/useCourse'
import { sfx } from '@/lib/sounds'
import s from './DecompteMarcel.module.css'

// MARCEL ARBITRE DU DUEL (11/11/2026). Lucas : « que le décompte du duel soit
// animé via Marcel », puis, recadrages à l'appui : « à la suite » — la MAIN
// seule (trois doigts, deux, un), et seulement à la fin la TÊTE de Marcel au
// coup de sifflet. Un petit MÉDAILLON au-dessus des deux combattants — la
// plaque ronde à bague lavande du HUD — d'où dépassent le bout des doigts,
// puis la houppe : il compte, siffle le départ et s'efface.
//
// Quatre vignettes tirées de quatre dessins au canon de la charte
// (docs/marcel-charte.md, bibliothèque `app/arbitre-*`) par
// assets-sources/marcel/decompte/medaillon.py : le bas de chaque vignette est
// coupé par le cercle, la bague repasse sur la coupe. Les quatre restent
// montées dès l'écran VS : au décompte, aucune image n'attend le réseau.

type Pose = { compte: number; src: string }

const POSES: Pose[] = [
  { compte: 3, src: '/images/marcel/decompte/main-trois.webp' },
  { compte: 2, src: '/images/marcel/decompte/main-deux.webp' },
  { compte: 1, src: '/images/marcel/decompte/main-un.webp' },
  { compte: 0, src: '/images/marcel/decompte/tete-sifflet.webp' },
]

/** Au-delà de la sortie animée (0,95 s) : Marcel est retiré quoi qu'il arrive. */
const DELAI_SORTIE_MS = 1400

/** Les images à précharger pendant l'écran VS. */
export const IMAGES_DECOMPTE = POSES.map((p) => p.src)

type Props = {
  /** La phase de la course : Marcel attend au VS, compte au décompte, siffle puis sort quand la course part. */
  phase: Phase
  /** Le chiffre du décompte (3, 2, 1, 0 = le sifflet). */
  compte: number
}

export default function DecompteMarcel({ phase, compte }: Props) {
  const [estParti, setEstParti] = useState(false)
  const estAvantLaCourse = phase === 'vs' || phase === 'countdown'
  // Une revanche repasse par le VS : Marcel revient.
  if (estAvantLaCourse && estParti) setEstParti(false)

  // Filet : si la sortie animée ne se termine jamais (animations coupées par le
  // navigateur), Marcel ne reste pas planté devant le combat.
  useEffect(() => {
    if (phase !== 'playing') return
    const id = window.setTimeout(() => setEstParti(true), DELAI_SORTIE_MS)
    return () => window.clearTimeout(id)
  }, [phase])

  // Le coup de sifflet : au zéro du décompte.
  const siffle = phase === 'countdown' && compte <= 0
  useEffect(() => {
    if (siffle) sfx.sifflet()
  }, [siffle])

  if (phase === 'finish' || phase === 'result' || estParti) return null

  const etat = phase === 'vs' ? 'attente' : phase === 'countdown' ? 'compte' : 'sortie'
  // Le coup de sifflet tient encore un instant quand la première question arrive.
  const poseActive = etat === 'attente' ? null : etat === 'sortie' ? 0 : Math.max(0, Math.min(3, compte))

  return (
    <div
      className={s.arbitre}
      data-etat={etat}
      data-battement={poseActive === null ? undefined : poseActive % 2}
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && etat === 'sortie') setEstParti(true)
      }}
    >
      <span className={s.plaque} />
      {POSES.map((p) => (
        // eslint-disable-next-line @next/next/no-img-element -- quatre petits WebP détourés, servis tels quels
        <img
          key={p.compte}
          src={p.src}
          alt=""
          draggable={false}
          className={s.pose}
          data-actif={poseActive === p.compte ? 'true' : undefined}
        />
      ))}
      <span className={s.bague} />
    </div>
  )
}
