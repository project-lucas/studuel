'use client'

import { useEffect } from 'react'
import foule from '@/lib/combat/foule-arene.json'
import { sfx } from '@/lib/sounds'
import s from './AreneRonde.module.css'

// L'ARÈNE RONDE DE L'ACADÉMIE (pilote du 11/11/2026, troisième essai) — LA
// même arène que celle qu'on aperçoit en bas à droite de la fenêtre du Défi,
// vue cette fois de l'intérieur, les pieds dans le sable : le mur de pierre
// crème et ses bannières à couronne, les gradins pleins d'élèves, les fanions,
// et le château de l'Académie au loin. Dessinée dans Google Flow (Nano Banana
// Pro) à partir de trois recadrages de la fenêtre vivante, donc dans SA DA :
// trait d'encre, aplats pastel, plein jour. Sources :
// assets-sources/arene-ronde/.
//
// La vue est FIXE (ni dérive ni parallaxe). Ce qui vit ici est posé par-dessus,
// en `transform` et `opacity` seulement, valeurs littérales : la FOULE des
// gradins, la poussière du sable, les confettis.
//
// LA FOULE (11/11/2026) : les élèves des gradins ne sont plus peints dans la
// plaque (elle est servie gradins VIDES). Chaque groupe de spectateurs est
// une bande de trois poses dessinées — assis bras levés, ils applaudissent,
// poings en l'air — que l'écran fait défiler image par image, chacun à son
// rythme, avec un petit saut. Découpe et atlas : assets-sources/arene-ronde/
// foule.py → public/…/foule.webp + lib/combat/foule-arene.json.

const PLAQUE = '/images/combat3d/arene-ronde/plaque-vide.webp'
const FOULE = '/images/combat3d/arene-ronde/foule.webp'
const CIEL = '/images/combat3d/arene-ronde/ciel-haut.webp'
const POSES = 3
/** Où poser un groupe (en % de la plaque) et où lire sa bande dans l'atlas. */
type Groupe = { x: number; y: number; l: number; h: number; ax: number; ay: number }

/** `background-position` en % : la part du débord de l'atlas qu'il faut sauter. */
function partDuDebord(decalage: number, atlas: number, bande: number): number {
  return atlas === bande ? 0 : (decalage / (atlas - bande)) * 100
}

/** Le rythme d'un groupe, tiré de son rang : jamais deux voisins au même pas. */
function rythme(k: number) {
  return {
    variante: k % 3,
    duree: 1.9 + ((k * 37) % 11) / 10,
    avance: -((k * 53) % 23) / 10,
    saut: 0.52 + ((k * 29) % 5) * 0.06,
  }
}

function styleDuGroupe(g: Groupe, k: number) {
  const { plaque, atlas } = foule
  const r = rythme(k)
  return {
    r,
    cadre: {
      left: `${(g.x / plaque.l) * 100}%`,
      top: `${(g.y / plaque.h) * 100}%`,
      width: `${(g.l / plaque.l) * 100}%`,
      height: `${(g.h / plaque.h) * 100}%`,
      animationDuration: `${r.saut}s`,
      animationDelay: `${r.avance}s`,
    },
    poses: {
      backgroundImage: `url(${FOULE})`,
      backgroundSize: `${(atlas.l / (POSES * g.l)) * 100}% ${(atlas.h / g.h) * 100}%`,
      backgroundPosition: `${partDuDebord(g.ax, atlas.l, POSES * g.l)}% ${partDuDebord(g.ay, atlas.h, g.h)}%`,
      animationDuration: `${r.duree}s`,
      animationDelay: `${r.avance}s`,
    },
  }
}

/** Les confettis : d'où ils partent (en % de la plaque, le long des gradins), leur durée, leur avance. */
const CONFETTIS = [
  { x: 6, y: 31, duree: 7.5, avance: -0.5, variante: 0, or: false },
  { x: 16, y: 34, duree: 9, avance: -4.2, variante: 1, or: true },
  { x: 27, y: 36, duree: 8, avance: -6.8, variante: 0, or: false },
  { x: 39, y: 37, duree: 10, avance: -2.1, variante: 1, or: false },
  { x: 50, y: 37, duree: 8.5, avance: -7.4, variante: 0, or: true },
  { x: 61, y: 37, duree: 9.5, avance: -1.3, variante: 1, or: false },
  { x: 72, y: 36, duree: 7.8, avance: -5.6, variante: 0, or: false },
  { x: 83, y: 34, duree: 9.2, avance: -3.3, variante: 1, or: true },
  { x: 94, y: 31, duree: 8.3, avance: -8.1, variante: 0, or: false },
]

/** La poussière du sable : des grains clairs qui montent et dérivent, au ras du sol. */
const POUSSIERES = [
  { x: 12, y: 74, duree: 9, avance: -2 },
  { x: 31, y: 66, duree: 11, avance: -7 },
  { x: 48, y: 81, duree: 10, avance: -4.5 },
  { x: 66, y: 70, duree: 12, avance: -9 },
  { x: 84, y: 78, duree: 9.5, avance: -1 },
  { x: 57, y: 90, duree: 13, avance: -6 },
]

type Props = {
  /**
   * `lice` (le duel) : la plaque cadrée par le bas, le sable sous les pieds.
   * `tribune` (l'écran de fin) : la plaque descendue, les gradins et leur foule
   * au milieu de l'écran, du ciel au-dessus pour le verdict et les deux joueurs.
   */
  cadrage?: 'lice' | 'tribune'
  /**
   * Le dernier coup qui a PORTÉ : à l'impact, l'arène tremble et toute la
   * tribune bondit (plus fort sur un critique ou un super).
   */
  impact?: { id: number; fort: boolean } | null
  /** Le combat est fini : la tribune ne tient plus en place, les confettis pleuvent. */
  fete?: boolean
  /** Le camp mis K.O. : le décor suit le gros plan de la caméra sur lui. */
  ko?: 'moi' | 'rival' | null
  /**
   * LA LUMIÈRE DE STUDIO (22/11/2026, scène studio du pilote) : le soleil entre
   * par le haut à gauche (trois rais qui respirent), une nappe claire éclaire le
   * sable sous les combattants, les bords de l'image s'assombrissent — le regard
   * tombe sur le duel. Des calques fixes ; seuls les rais changent d'opacité.
   */
  lumiere?: boolean
}

/** La salve de confettis de la fin : d'où ils partent (en % de la plaque), durée et retard. */
const SALVE = Array.from({ length: 16 }, (_, k) => ({
  x: 4 + ((k * 61) % 92),
  y: 26 + ((k * 37) % 12),
  duree: 2.2 + ((k * 13) % 9) / 10,
  retard: ((k * 29) % 14) / 10,
  variante: k % 2,
  or: k % 3 === 0,
}))

export default function AreneRonde({ cadrage = 'lice', impact = null, fete = false, ko = null, lumiere = false }: Props) {
  // Deux noms pour les mêmes images-clés : changer de nom relance l'animation
  // sans rien remonter (la parité du coup).
  const parite = impact ? (impact.id % 2 === 0 ? 'a' : 'b') : undefined
  const fort = impact?.fort ? 'true' : undefined

  // LE SON DE LA TRIBUNE : son brouhaha pendant le duel et son ovation quand le
  // combat est fini. Plus de cri à chaque coup (12/11/2026, Lucas : « pénible ») —
  // la foule réagit à l'impact par l'image seulement.
  useEffect(() => {
    if (cadrage !== 'lice') return
    return sfx.fouleAmbiance()
  }, [cadrage])
  useEffect(() => {
    if (fete) sfx.fouleOvation()
  }, [fete])
  return (
    <div className={s.plaque} data-secousse={parite} data-fort={fort} data-ko={ko ?? undefined} aria-hidden="true">
      {/* Le cadre a la géométrie EXACTE de la plaque (cadrée par le bas) : tout
          ce qui s'y pose en % tombe au pixel sur le dessin. */}
      <div className={s.cadre} data-cadrage={cadrage}>
        {cadrage === 'tribune' ? (
          // eslint-disable-next-line @next/next/no-img-element -- le ciel prolongé, servi tel quel
          <img src={CIEL} alt="" className={s.ciel} draggable={false} />
        ) : null}
        {/* eslint-disable-next-line @next/next/no-img-element -- la plaque peinte, servie telle quelle */}
        <img src={PLAQUE} alt="" className={s.image} draggable={false} />
        {/* LA TRIBUNE : tous les groupes ensemble — elle bondit à l'impact, elle
            ne tient plus en place quand le combat est fini. */}
        <div className={s.tribune} data-bond={parite} data-fort={fort} data-fete={fete ? 'true' : undefined}>
          {(foule.groupes as Groupe[]).map((g, k) => {
            const st = styleDuGroupe(g, k)
            return (
              <span key={`groupe-${k}`} className={s.groupe} style={st.cadre}>
                <span className={s.poses} data-variante={st.r.variante} style={st.poses} />
              </span>
            )
          })}
        </div>
        {fete
          ? SALVE.map((c, k) => (
              <span
                key={`salve-${k}`}
                className={s.confetti}
                data-salve="true"
                data-variante={c.variante}
                data-or={c.or ? 'true' : undefined}
                style={{ left: `${c.x}%`, top: `${c.y}%`, animationDuration: `${c.duree}s`, animationDelay: `${c.retard}s` }}
              />
            ))
          : null}
        {CONFETTIS.map((c, k) => (
          <span
            key={`confetti-${k}`}
            className={s.confetti}
            data-variante={c.variante}
            data-or={c.or ? 'true' : undefined}
            style={{ left: `${c.x}%`, top: `${c.y}%`, animationDuration: `${c.duree}s`, animationDelay: `${c.avance}s` }}
          />
        ))}
        {lumiere ? (
          <>
            <span className={s.nappe} />
            <span className={s.rais}>
              <span className={s.rai} data-rang="0" />
              <span className={s.rai} data-rang="1" />
              <span className={s.rai} data-rang="2" />
            </span>
            <span className={s.vignette} />
          </>
        ) : null}
        {POUSSIERES.map((p, k) => (
          <span
            key={`poussiere-${k}`}
            className={s.poussiere}
            style={{ left: `${p.x}%`, top: `${p.y}%`, animationDuration: `${p.duree}s`, animationDelay: `${p.avance}s` }}
          />
        ))}
      </div>
    </div>
  )
}

/** Les images à précharger avant d'entrer dans l'arène. */
export const IMAGES_ARENE_RONDE = [PLAQUE, FOULE]
