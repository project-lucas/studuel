'use client'

import { useEffect, useState } from 'react'
import { onAppReady } from '@/lib/app-ready'
import { verrouillerDefilement } from '@/lib/scroll-lock'
import { leverRideau } from '@/lib/rideau'
import {
  CLE_LANCEMENT,
  SPLASH_READY_CAP_MS,
  depuisLancement,
  formatSplashPercent,
  isSplashReady,
  splashProgress,
} from '@/lib/splash'

/**
 * Classe posée sur <body> le temps de la levée : elle déclenche l'arrivée du
 * hub (globals.css). Le rideau ne fait pas que disparaître — la scène entre.
 */
const HUB_ENTERING_CLASS = 'hub-entering'
/** Durée de l'entrée du hub (doit rester alignée sur @keyframes hub-enter). */
const HUB_ENTER_MS = 560

/**
 * Le nom du jeu. Écrit une fois : le wordmark le rend en deux couches (le
 * contour est dessiné par `::before`, qui relit le mot dans `data-mot`).
 */
const WORDMARK = 'Studuel'
/** Baseline du logo — la promesse de l'app en trois temps. */
const BASELINE = 'Apprends · Teste-toi · Progresse'

type Props = {
  /** Astuce du jour, calculée sur le serveur : même texte des deux côtés. */
  tip: string
}

/**
 * Écran de chargement au lancement de l'app (09/11/2026) : Marcel adossé à
 * l'arche de la cour d'honneur, l'Académie de la fenêtre du Défi au fond
 * (`/images/splash-ecole.webp`), le wordmark en haut et, en bas, la PLAQUE DE
 * PIERRE qui porte l'astuce du jour et la barre d'or (globals.css, `.splash-*`).
 *
 * La barre ne mesure rien de réel — le navigateur ne publie pas de « % de
 * l'app chargée ». Elle monte selon une courbe qui s'aplatit (lib/splash) et
 * n'atteint 100 % qu'une fois la page réellement chargée : elle ne recule
 * jamais et ne ment pas sur la fin.
 */
export default function SplashScreen({ tip }: Props) {
  const [progress, setProgress] = useState(0)
  const [gone, setGone] = useState(false)
  // Tant que le JavaScript n'est pas arrivé, `globals.css` anime la barre et
  // le compteur en CSS pur (`.splash:not([data-hydrated])`) sur la même courbe.
  const hydrated = progress > 0

  useEffect(() => {
    let documentLoaded = document.readyState === 'complete'
    const onLoad = () => {
      documentLoaded = true
    }
    window.addEventListener('load', onLoad)

    let appReady = false
    const unsubscribe = onAppReady(() => {
      appReady = true
    })

    let noteLancement: string | null = null
    try {
      noteLancement = window.sessionStorage.getItem(CLE_LANCEMENT)
      window.sessionStorage.removeItem(CLE_LANCEMENT)
    } catch {
      // stockage indisponible : on compte depuis cette page, comme avant
    }
    const ecartLancement = depuisLancement(noteLancement, Date.now())
    const avance =
      ecartLancement === null ? 0 : Math.max(0, ecartLancement - performance.now())

    let raf = 0
    let fadeTimer: ReturnType<typeof setTimeout> | undefined
    let termine = false

    const lever = () => {
      if (termine) return
      termine = true
      cancelAnimationFrame(raf)
      setProgress(100)
      fadeTimer = setTimeout(() => setGone(true), 420)
    }

    const tick = () => {
      const elapsedMs = performance.now()
      const value = splashProgress(
        elapsedMs + avance,
        isSplashReady({ documentLoaded, appReady, elapsedMs }),
      )
      setProgress(value)
      if (value >= 100) {
        lever()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const filet = setTimeout(
      lever,
      Math.max(0, SPLASH_READY_CAP_MS + 200 - performance.now()),
    )

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(filet)
      if (fadeTimer) clearTimeout(fadeTimer)
      window.removeEventListener('load', onLoad)
      unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!gone) return
    // La rente du jour de Studuel+ attend ce signal pour entrer (lib/rideau).
    leverRideau()
    document.body.classList.add(HUB_ENTERING_CLASS)
    const timer = setTimeout(
      () => document.body.classList.remove(HUB_ENTERING_CLASS),
      HUB_ENTER_MS,
    )
    return () => {
      clearTimeout(timer)
      document.body.classList.remove(HUB_ENTERING_CLASS)
    }
  }, [gone])

  const [unmounted, setUnmounted] = useState(false)
  useEffect(() => {
    if (!gone) return
    const timer = setTimeout(() => setUnmounted(true), 460)
    return () => clearTimeout(timer)
  }, [gone])

  useEffect(() => {
    if (unmounted) return
    const libererDefilement = verrouillerDefilement()
    return () => {
      libererDefilement()
    }
  }, [unmounted])

  if (unmounted) return null

  return (
    <SplashVue tip={tip} progress={progress} gone={gone} hydrated={hydrated} />
  )
}

type VueProps = {
  tip: string
  progress: number
  gone?: boolean
  hydrated?: boolean
}

/**
 * Le rideau tel qu'il se peint, sans sa mécanique : partagé avec l'aperçu
 * `/dev/splash`. Toute retouche ici se recopie dans `public/lancement.html`
 * (mêmes cotes, sans texte).
 */
export function SplashVue({ tip, progress, gone = false, hydrated = true }: VueProps) {
  return (
    <div
      className="splash"
      data-gone={gone ? 'true' : 'false'}
      data-hydrated={hydrated ? 'true' : undefined}
      style={{
        opacity: gone ? 0 : 1,
        pointerEvents: gone ? 'none' : 'auto',
      }}
      role="status"
      aria-live="polite"
      aria-label="Chargement de Studuel"
    >
      <div className="splash-art" aria-hidden />
      <div className="splash-veil" aria-hidden />

      {/* Wordmark — posé sur la pierre de l'arche, au-dessus du ciel */}
      <div className="relative z-10 px-6 pt-[env(safe-area-inset-top)]">
        <p className="splash-wordmark mt-9" data-mot={WORDMARK}>
          {WORDMARK}
        </p>
        <p className="splash-baseline">{BASELINE}</p>
      </div>

      {/* La plaque de pierre : l'astuce, puis la barre d'or gravée dedans */}
      <div className="splash-bas">
        <div className="splash-socle">
          <p className="splash-astuce">{tip}</p>
          <div
            className="splash-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Chargement"
          >
            <div className="splash-fill" style={{ width: `${progress}%` }} />
            <p className="splash-pct" aria-hidden>
              <span>{formatSplashPercent(progress)}</span>
            </p>
          </div>
        </div>
      </div>

      <noscript>
        <style>{`.splash { display: none }`}</style>
      </noscript>
    </div>
  )
}
