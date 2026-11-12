'use client'

import { useEffect, useRef } from 'react'
import {
  caseDeLImage,
  clipDuMoment,
  imageAuTemps,
  NOMS_CLIPS,
  type NomClip,
  type PlanchesAnime,
  type RoleDansLeCoup,
} from '@/lib/combat/anime'
import s from './HerosAnime.module.css'

// LE HÉROS ANIMÉ (pilote du 11/11/2026) — un personnage modélisé, animé et
// rendu par Blender, joué en planches d'images (lib/combat/anime.ts).
//
// Le composant est un CARRÉ dont le coin bas-gauche est l'ANCRE (le point
// entre les pieds) et dont le côté vaut la hauteur du personnage : chaque clip
// s'y pose à sa place, en pourcentages. Les quatre planches restent montées,
// la bascule est une opacité — jamais un chargement en plein coup.
//
// L'image courante se règle hors de React (une boucle requestAnimationFrame
// écrit `transform` et `opacity` sur les nœuds) : douze images par seconde ne
// font pas douze rendus.

type Noeuds = Partial<Record<NomClip, HTMLElement | null>>

/** Un héros redessiné au trait : quelques dessins-clés par clip, pas un rendu image par image. */
export function estDessine(planches: PlanchesAnime): boolean {
  return planches.attente.n <= 3
}

export default function HerosAnime({
  planches,
  role,
  coupId,
  ko,
  impactMs,
  decalageMs = 0,
  alt,
}: {
  planches: PlanchesAnime
  /** Ce que fait ce combattant dans le dernier coup. */
  role: RoleDansLeCoup
  /** Le dernier coup : son changement relance le clip. */
  coupId: number | null
  ko: boolean
  /** L'instant de l'impact dans un coup (ms) : le coup reçu part de là. */
  impactMs: number
  /** Décale la respiration, pour que deux héros ne respirent pas ensemble. */
  decalageMs?: number
  alt: string
}) {
  const cadres = useRef<Noeuds>({})
  const feuilles = useRef<Noeuds>({})
  const moment = useRef<{ role: RoleDansLeCoup; coupDebut: number; koDebut: number | null }>({
    role: null,
    coupDebut: Number.NEGATIVE_INFINITY,
    koDebut: null,
  })

  useEffect(() => {
    moment.current.role = role
    moment.current.coupDebut = coupId === null ? Number.NEGATIVE_INFINITY : performance.now()
  }, [coupId, role])

  // Le K.O. tombe à l'IMPACT du coup qui l'achève, pas à son départ : la
  // flèche est encore en vol quand le verdict arrive. (Cet effet passe après
  // celui du coup : `coupDebut` est déjà à jour.)
  useEffect(() => {
    if (!ko) {
      moment.current.koDebut = null
      return
    }
    const maintenant = performance.now()
    const impact = moment.current.role === 'touche' ? moment.current.coupDebut + impactMs : maintenant
    moment.current.koDebut = Math.max(maintenant, Math.min(impact, maintenant + impactMs))
  }, [ko, impactMs])

  useEffect(() => {
    let raf = 0
    let affiche = ''
    const depart = performance.now()
    const tic = () => {
      const maintenant = performance.now()
      const m = moment.current
      const { clip, ms } = clipDuMoment(planches, {
        koDepuisMs: m.koDebut === null ? null : maintenant - m.koDebut,
        role: m.role,
        coupDepuisMs: maintenant - m.coupDebut,
        impactMs,
        horlogeMs: maintenant - depart + decalageMs,
      })
      const image = imageAuTemps(planches[clip], ms)
      const cle = `${clip}:${image}`
      if (cle !== affiche) {
        affiche = cle
        for (const nom of NOMS_CLIPS) {
          const cadre = cadres.current[nom]
          if (cadre) cadre.style.opacity = nom === clip ? '1' : '0'
        }
        const feuille = feuilles.current[clip]
        if (feuille) {
          const { col, ligne } = caseDeLImage(planches[clip], image)
          feuille.style.transform = `translate(${(-col * 100) / planches[clip].cols}%, ${(-ligne * 100) / planches[clip].rows}%)`
        }
      }
      raf = requestAnimationFrame(tic)
    }
    raf = requestAnimationFrame(tic)
    return () => cancelAnimationFrame(raf)
  }, [planches, impactMs, decalageMs])

  return (
    <div
      className={s.heros} role="img" aria-label={alt}
      // Un héros DESSINÉ n'a qu'une ou deux images de garde : c'est l'écran qui le fait respirer.
      data-respire={estDessine(planches) ? 'true' : undefined}
      style={{ animationDelay: `${-decalageMs}ms` }}
    >
      {NOMS_CLIPS.map((nom) => {
        const c = planches[nom]
        return (
          <div
            key={nom}
            ref={(n) => {
              cadres.current[nom] = n
            }}
            className={s.cadre}
            style={{
              left: `${c.x * 100}%`,
              top: `${(1 + c.y) * 100}%`,
              width: `${c.l * 100}%`,
              height: `${c.h * 100}%`,
              opacity: nom === 'attente' ? 1 : 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- une planche d'images, servie telle quelle */}
            <img
              ref={(n) => {
                feuilles.current[nom] = n
              }}
              src={c.src}
              alt=""
              draggable={false}
              className={s.planche}
              style={{ width: `${c.cols * 100}%`, height: `${c.rows * 100}%` }}
            />
          </div>
        )
      })}
    </div>
  )
}
