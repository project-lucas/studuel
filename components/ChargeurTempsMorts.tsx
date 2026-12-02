'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { onAppReady } from '@/lib/app-ready'
import { chargerImage, deposer } from '@/lib/temps-morts-client'
import { CADENCE_RONDE_MS } from '@/lib/precharge-onglets'
import { prechargerOnglet } from '@/components/PrechargeurOnglets'
import type { PackClasse } from '@/lib/reviser/pack'

/** Le temps laissé au routeur pour une page préchargée (sa réponse n'est pas observable). */
const DUREE_PAGE_MS = 700

/** Après le premier écran peint : les onglets passent d'abord (PrechargeurOnglets). */
const DELAI_PREMIER_PAQUET_MS = 4_000

/**
 * LE CHARGEUR DES TEMPS MORTS (02/12/2026) — monté une fois dans le layout,
 * élève connecté. Ne rend rien.
 *
 * Il demande le paquet de la classe (`GET /api/reviser/pack` : les dossiers de
 * ses matières, leurs vignettes, les scènes de leurs thèmes) et le dépose dans
 * la file du moteur (lib/temps-morts-client). Le moteur fait le reste : un
 * chargement à la fois quand le navigateur est oisif, jusqu'à trois pendant un
 * écran d'attente (« Prêt ? », recherche d'adversaire, VS, lecture d'un cours).
 *
 * Toutes les 45 s, il redépose les dossiers : le moteur ne relance que ceux
 * qui ont expiré, et le routeur ne paie rien pour un dossier encore frais.
 */
export default function ChargeurTempsMorts() {
  const router = useRouter()

  useEffect(() => {
    let arrete = false
    let cadence: ReturnType<typeof setInterval> | undefined

    const ronde = async () => {
      if (arrete || document.visibilityState !== 'visible') return
      const reponse = await fetch('/api/reviser/pack', { credentials: 'same-origin' }).catch(() => null)
      if (arrete || !reponse?.ok) return
      const pack = (await reponse.json().catch(() => null)) as PackClasse | null
      if (!pack) return
      deposer([
        // Les dossiers d'abord, les premiers de la classe en tête.
        ...pack.dossiers.map((href, i) => ({
          cle: href,
          genre: 'page' as const,
          priorite: 100 - i,
          lancer: () => {
            prechargerOnglet(router, href)
            return new Promise((fin) => setTimeout(fin, DUREE_PAGE_MS))
          },
        })),
        ...pack.images.map((url) => ({
          cle: url,
          genre: 'image' as const,
          priorite: 10,
          lancer: () => chargerImage(url),
        })),
      ])
    }

    let depart: ReturnType<typeof setTimeout> | undefined
    const desabonner = onAppReady(() => {
      depart = setTimeout(() => {
        void ronde()
        cadence = setInterval(() => void ronde(), CADENCE_RONDE_MS)
      }, DELAI_PREMIER_PAQUET_MS)
    })

    return () => {
      arrete = true
      desabonner()
      clearTimeout(depart)
      clearInterval(cadence)
    }
  }, [router])

  return null
}
