'use client'

import type { CSSProperties } from 'react'
import type { SceneBoss } from '@/lib/combat/boss-scene'
import s from './RepaireBoss.module.css'

// LE REPAIRE D'UN PROF-BOSS (12/11/2026) — le pendant de `AreneRonde` pour la
// Traque. Lucas : « tous les boss doivent avoir leur fond d'écran légèrement
// animé ». La plaque est peinte dans Google Flow à la géométrie EXACTE de
// l'arène ronde (1170 × 2096, cadrée par le bas : le sol tombe sous les pieds
// des combattants comme le sable du duel). La vue est FIXE ; ce qui vit est
// posé par-dessus, en `transform` et `opacity` seulement, valeurs littérales :
//   · les LUEURS du dessin (le feu vacille, les lampes respirent) ;
//   · ce qui FLOTTE dans l'air (les lettres de Grammatork, des braises…) ;
//   · la SECOUSSE à chaque coup qui porte, le gros plan du K.O. ;
//   · la RAGE : le boss au dernier tiers de ses PV, le repaire rougeoie.
// Les fiches (plaque, lueurs, particules) : lib/combat/boss-scene.ts.

type Props = {
  scene: SceneBoss
  /** Le dernier coup qui a PORTÉ : le repaire tremble (plus fort sur un super). */
  impact?: { id: number; fort: boolean } | null
  /** Le camp mis K.O. : le décor suit le gros plan de la caméra sur lui. */
  ko?: 'moi' | 'rival' | null
  /** Le boss est au dernier tiers de ses PV. */
  rage?: boolean
}

/** D'où partent les particules (en % de la plaque), leur durée, leur avance. */
const PARTICULES = [
  { x: 8, y: 58, duree: 11, avance: -1.5, taille: 1 },
  { x: 19, y: 44, duree: 13, avance: -8.2, taille: 0.8 },
  { x: 31, y: 63, duree: 12, avance: -4.4, taille: 1.15 },
  { x: 44, y: 40, duree: 14, avance: -10.6, taille: 0.85 },
  { x: 56, y: 60, duree: 11.5, avance: -6.1, taille: 1 },
  { x: 68, y: 46, duree: 13.5, avance: -2.7, taille: 0.9 },
  { x: 80, y: 57, duree: 12.5, avance: -9.3, taille: 1.1 },
  { x: 91, y: 42, duree: 14.5, avance: -5.2, taille: 0.8 },
  { x: 25, y: 78, duree: 10.5, avance: -3.6, taille: 1.2 },
  { x: 74, y: 80, duree: 11, avance: -7.7, taille: 1.05 },
]

/** Le rythme d'une lueur, tiré de son rang : jamais deux lampes au même souffle. */
function styleLueur(l: SceneBoss['lueurs'][number], k: number): CSSProperties {
  const base = l.sorte === 'feu' ? 1.3 : l.sorte === 'magie' ? 2.4 : 3.6
  return {
    left: `${l.x}%`,
    top: `${l.y}%`,
    width: `${l.r * 2}%`,
    animationDuration: `${base + ((k * 37) % 9) / 10}s`,
    animationDelay: `${-((k * 53) % 17) / 10}s`,
  }
}

export default function RepaireBoss({ scene, impact = null, ko = null, rage = false }: Props) {
  // Deux noms pour les mêmes images-clés : changer de nom relance l'animation.
  const parite = impact ? (impact.id % 2 === 0 ? 'a' : 'b') : undefined
  const fort = impact?.fort ? 'true' : undefined
  const glyphes = scene.particules === 'lettres' ? (scene.glyphes ?? []) : []

  return (
    <div
      className={s.plaque}
      data-secousse={parite}
      data-fort={fort}
      data-ko={ko ?? undefined}
      data-rage={rage ? 'true' : undefined}
      aria-hidden="true"
    >
      <div className={s.cadre}>
        {/* eslint-disable-next-line @next/next/no-img-element -- la plaque peinte, servie telle quelle */}
        <img src={scene.repaire} alt="" className={s.image} draggable={false} />

        {scene.lueurs.map((l, k) => (
          <span key={`l${k}`} className={s.lueur} data-sorte={l.sorte} style={styleLueur(l, k)} />
        ))}

        {PARTICULES.map((p, k) => {
          const style: CSSProperties = {
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDuration: `${p.duree}s`,
            animationDelay: `${p.avance}s`,
            fontSize: `${p.taille * 4.2}cqw`,
          }
          const variante = k % 2 === 0 ? 'a' : 'b'
          return glyphes.length > 0 ? (
            <span key={`p${k}`} className={s.glyphe} data-variante={variante} style={style}>
              {glyphes[k % glyphes.length]}
            </span>
          ) : (
            <span key={`p${k}`} className={s.braise} data-sorte={scene.particules} data-variante={variante} style={style} />
          )
        })}
      </div>

      {/* La rage : un voile rouge qui bat aux bords de l'écran. */}
      <span className={s.rage} />
    </div>
  )
}
