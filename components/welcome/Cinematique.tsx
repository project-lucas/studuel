'use client'

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { preload } from 'react-dom'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import {
  CINEMATIQUE,
  MS_AUTO_AVANCE,
  MS_PAR_MOT,
  dureeEcriture,
  mots,
  type TableauCinematique,
  type VoixCinematique,
} from '@/lib/welcome/cinematique'
import OnbButton from './OnbButton'
import { POSES } from './MarcelParle'
import s from './cinematique.module.css'

// LA CINÉMATIQUE D'OUVERTURE (25/10/2026) — la première de Studuel, avec
// Marcel. Cinq tableaux peints qui s'enchaînent en fondu, chacun animé d'un
// lent mouvement de caméra ; en bas, sur un dégradé prune, la phrase de Marcel
// s'écrit mot à mot, son médaillon à côté pour signer la voix off.
//
// Les gestes, façon jeu mobile : un tap n'importe où finit la phrase d'un
// coup, le tap suivant passe au tableau d'après ; sans geste, le tableau
// suivant vient tout seul (MS_AUTO_AVANCE) ; « Passer » dès la première
// seconde ; le dernier tableau se termine par « C'est parti ». Aucune vidéo,
// aucun son : ≈ 320 Ko d'images en tout, préchargées pour des fondus nets.
//
// Elle s'auto-suffit (prop `onFin`) : l'onboarding la joue à l'étape `tuto`
// (WelcomeFlow), la page /dev/cinematique la rejoue à volonté. Depuis le
// 19/11/2026 elle joue aussi les chapitres de la Chronique (prop `tableaux`,
// `/chronique/<id>`) : le prologue n'est que le premier d'entre eux.

/** Le visage qui signe la voix off, et le zoom qui le cadre dans le rond. */
const MEDAILLONS: Record<VoixCinematique, { src: string | typeof POSES.salut; zoom: number; y: string }> = {
  marcel: { src: POSES.salut, zoom: 1.75, y: '28%' },
  proviseur: { src: '/images/boss/proviseur-prof.webp', zoom: 1.5, y: '18%' },
  imperator: { src: '/images/boss/imperator-prof.webp', zoom: 1.5, y: '18%' },
}

/** Précharge les tableaux en priorité basse. À poser sur l'écran d'AVANT
 *  (l'accueil) : le temps que l'élève lise l'intro, les images sont là. */
export function PrechargeCinematique({ tableaux = CINEMATIQUE }: { tableaux?: readonly TableauCinematique[] }) {
  for (const t of tableaux) preload(t.image, { as: 'image', fetchPriority: 'low' })
  return null
}

const REQUETE_MOUVEMENT_REDUIT = '(prefers-reduced-motion: reduce)'

function abonneMouvementReduit(cb: () => void) {
  const mq = window.matchMedia(REQUETE_MOUVEMENT_REDUIT)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function litMouvementReduit() {
  return window.matchMedia(REQUETE_MOUVEMENT_REDUIT).matches
}

function useMouvementReduit() {
  return useSyncExternalStore(abonneMouvementReduit, litMouvementReduit, () => false)
}

export default function Cinematique({
  onFin,
  tableauInitial = 0,
  tableaux = CINEMATIQUE,
  libelle = 'Cinématique d’ouverture',
  libelleFin = 'C’est parti',
}: {
  /** « Passer », ou le bouton de fin. */
  onFin: () => void
  /** Le tableau d'ouverture (0-based) — page de développement seulement. */
  tableauInitial?: number
  /** Les tableaux à jouer : le prologue par défaut, ou un chapitre. */
  tableaux?: readonly TableauCinematique[]
  /** Le nom de la scène pour le lecteur d'écran. */
  libelle?: string
  /** Le bouton du dernier tableau. */
  libelleFin?: string
}) {
  const DERNIER = tableaux.length - 1
  const [index, setIndex] = useState(() => Math.min(Math.max(0, tableauInitial), DERNIER))
  const reduit = useMouvementReduit()
  // Toutes les images, dès le montage (et dès le rendu serveur si la page
  // s'ouvre directement ici) : le fondu suivant ne doit jamais attendre.
  for (const t of tableaux) preload(t.image, { as: 'image' })

  const suivant = useCallback(() => setIndex((i) => Math.min(i + 1, DERNIER)), [DERNIER])
  const dernier = index === DERNIER
  const tableau = tableaux[index]
  // Le tableau précédent reste monté sous le nouveau le temps du fondu (il
  // garde son mouvement : pas de saut sous le fondu). Au tableau d'après, il
  // est retiré — couvert depuis longtemps.
  const visibles = index === 0 ? [0] : [index - 1, index]

  return (
    <div className={s.scene} role="region" aria-label={libelle}>
      {visibles.map((i) => (
        <div
          key={i}
          className={s.tableau}
          data-mouvement={tableaux[i].mouvement}
          style={{ zIndex: i === index ? 1 : 0 }}
        >
          <Image
            src={tableaux[i].image}
            alt={tableaux[i].alt}
            fill
            unoptimized
            priority
            sizes="100vw"
            draggable={false}
            className={s.image}
          />
        </div>
      ))}

      {/* Lucioles / étincelles dorées flottantes de l'Académie */}
      {!reduit ? (
        <div className={s.lucioles} aria-hidden="true">
          <span className={s.luciole} style={{ left: '14%', bottom: '28%', animationDelay: '0s', animationDuration: '4.2s' }} />
          <span className={s.luciole} style={{ left: '32%', bottom: '36%', animationDelay: '1.1s', animationDuration: '5.1s' }} />
          <span className={s.luciole} style={{ left: '54%', bottom: '24%', animationDelay: '0.5s', animationDuration: '4.6s' }} />
          <span className={s.luciole} style={{ left: '72%', bottom: '38%', animationDelay: '1.8s', animationDuration: '5.4s' }} />
          <span className={s.luciole} style={{ left: '86%', bottom: '30%', animationDelay: '0.9s', animationDuration: '4.8s' }} />
        </div>
      ) : null}

      {/* La phrase entière pour le lecteur d'écran — la version visible,
          écrite mot à mot, lui est cachée. */}
      <p className="sr-only" aria-live="polite">
        {tableau.texte}
      </p>

      <Scene
        key={index}
        tableau={tableau}
        premier={index === 0}
        dernier={dernier}
        reduit={reduit}
        onSuivant={suivant}
        onFin={onFin}
        libelleFin={libelleFin}
      />

      <div className={s.haut}>
        <div
          className={s.segments}
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={tableaux.length}
          aria-valuenow={index + 1}
          aria-label={`Tableau ${index + 1} sur ${tableaux.length}`}
        >
          {tableaux.map((t, i) => (
            <span
              key={t.id}
              className={s.segment}
              data-etat={i < index ? 'fait' : i === index ? 'en-cours' : 'a-venir'}
            >
              {i === index ? (
                <span
                  key={index}
                  className={s.remplissage}
                  style={{ animationDuration: `${MS_AUTO_AVANCE}ms` }}
                />
              ) : null}
            </span>
          ))}
        </div>
        <button type="button" className={s.passer} onClick={onFin}>
          Passer
        </button>
      </div>
    </div>
  )
}

// Un tableau : SA phrase, SES minuteurs. Remonté à chaque changement d'index
// (clé), ce qui remet l'écriture et l'avance automatique à zéro sans rien
// réinitialiser à la main.
function Scene({
  tableau,
  premier,
  dernier,
  reduit,
  onSuivant,
  onFin,
  libelleFin,
}: {
  tableau: TableauCinematique
  premier: boolean
  dernier: boolean
  reduit: boolean
  onSuivant: () => void
  onFin: () => void
  libelleFin: string
}) {
  const medaillon = tableau.voix === null ? null : MEDAILLONS[tableau.voix ?? 'marcel']
  // Mouvement réduit : la phrase est là d'un coup.
  const [texteFini, setTexteFini] = useState(reduit)
  const lesMots = mots(tableau.texte)
  const duree = reduit ? 0 : dureeEcriture(tableau.texte)

  useEffect(() => {
    const t = window.setTimeout(() => setTexteFini(true), duree)
    return () => window.clearTimeout(t)
  }, [duree])

  useEffect(() => {
    if (dernier) return
    const t = window.setTimeout(onSuivant, MS_AUTO_AVANCE)
    return () => window.clearTimeout(t)
  }, [dernier, onSuivant])

  function tap() {
    if (!texteFini) {
      setTexteFini(true)
      return
    }
    if (!dernier) onSuivant()
  }

  return (
    <>
      <button
        type="button"
        className={s.zone}
        onClick={tap}
        disabled={dernier && texteFini}
        aria-label={texteFini ? 'Tableau suivant' : 'Afficher toute la phrase'}
      />

      <div className={s.panneau}>
        <div className={s.voix}>
          {/* Le visage de la voix off ; aucun quand le personnage est déjà
              peint en grand sur le tableau (`voix: null`). */}
          {medaillon ? (
            <div className={s.medaillon} aria-hidden="true">
              <Image
                src={medaillon.src}
                alt=""
                width={108}
                height={108}
                sizes="108px"
                className={s.portrait}
                style={{ transform: `scale(${medaillon.zoom})`, transformOrigin: `50% ${medaillon.y}` }}
              />
            </div>
          ) : null}
          <p className={cn(s.texte, texteFini && s.fini)} aria-hidden="true">
            {lesMots.map((mot, i) => (
              <span key={`${i}-${mot}`}>
                <span className={s.mot} style={{ animationDelay: `${i * MS_PAR_MOT}ms` }}>
                  {mot}
                </span>{' '}
              </span>
            ))}
          </p>
        </div>

        {premier && texteFini ? (
          <p className={s.indice} aria-hidden="true">
            Touche l’écran pour continuer
          </p>
        ) : null}

        {dernier && texteFini ? (
          <div className={s.cta}>
            <OnbButton onClick={onFin}>{libelleFin}</OnbButton>
          </div>
        ) : null}
      </div>
    </>
  )
}
