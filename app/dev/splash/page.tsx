'use client'

import { useState } from 'react'
import { SplashVue } from '@/components/SplashScreen'
import { SPLASH_TIPS } from '@/lib/splash'

/**
 * Aperçu de l'écran de chargement : le VRAI rendu (`SplashVue`), figé, avec
 * de quoi changer d'astuce et rejouer la barre. `?p=` fixe la progression.
 */
export default function DevSplashPage() {
  const [tipIndex, setTipIndex] = useState(0)
  const [progress, setProgress] = useState(() => {
    if (typeof window === 'undefined') return 64
    const p = Number(new URLSearchParams(window.location.search).get('p'))
    return Number.isFinite(p) && p >= 0 && p <= 100 ? p : 64
  })

  const tip = SPLASH_TIPS[tipIndex % SPLASH_TIPS.length]

  const rejouer = () => {
    setProgress(0)
    let p = 0
    const id = window.setInterval(() => {
      p += 4
      if (p >= 100) {
        setProgress(100)
        window.clearInterval(id)
      } else {
        setProgress(p)
      }
    }, 60)
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="fixed top-2 right-2 left-2 z-[120] mx-auto flex max-w-md flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-black/70 px-3 py-2 text-xs text-white">
        <button
          type="button"
          onClick={() => setTipIndex((i) => i + 1)}
          className="cursor-pointer rounded-full bg-white/15 px-2.5 py-1 font-extrabold"
        >
          Autre astuce
        </button>
        <button
          type="button"
          onClick={rejouer}
          className="cursor-pointer rounded-full bg-white/15 px-2.5 py-1 font-extrabold"
        >
          Rejouer la barre
        </button>
      </div>
      <SplashVue tip={tip} progress={progress} />
    </div>
  )
}
