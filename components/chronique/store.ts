'use client'

import { useSyncExternalStore } from 'react'
import { chapitreAJouer, nouveauxChapitres, type ChapitreId, type EtatJoueur } from '@/lib/lore/chronique'
import { lireVusLocaux, reunirVus } from '@/lib/lore/chronique-vus'

// LA CHRONIQUE, CÔTÉ NAVIGATEUR (19/11/2026) : une seule copie de l'état pour
// tout l'écran — la pastille de l'entrée « La Chronique » du menu de l'arène
// et la bulle d'invitation la lisent. Remplie par `relireChronique` (route GET
// `/api/chronique`, au lancement et au retour dans l'app — jamais en boucle),
// corrigée sur place quand un chapitre est vu. `null` : pas encore lu, ou pas
// de session.

export type EtatChronique = {
  etat: EtatJoueur
  vus: ChapitreId[]
  /** Le chapitre à proposer maintenant, ou null. */
  aJouer: ChapitreId | null
  /** Combien de chapitres ouverts restent à voir (la pastille). */
  nouveaux: number
}

let courant: EtatChronique | null = null
const abonnes = new Set<() => void>()

function publier(suite: EtatChronique | null): void {
  courant = suite
  for (const f of abonnes) f()
}

function abonner(f: () => void): () => void {
  abonnes.add(f)
  return () => abonnes.delete(f)
}

export function useChronique(): EtatChronique | null {
  return useSyncExternalStore(abonner, () => courant, () => null)
}

/** Recalcule l'état à partir de l'état du joueur et des vus réunis. */
export function calculerEtat(etat: EtatJoueur, vusServeur: Iterable<string>): EtatChronique {
  const vus = reunirVus(vusServeur, lireVusLocaux())
  return {
    etat,
    vus: [...vus],
    aJouer: chapitreAJouer(etat, vus)?.id ?? null,
    nouveaux: nouveauxChapitres(etat, vus),
  }
}

/** Un chapitre vient d'être vu : la pastille baisse tout de suite. */
export function chapitreVuSurPlace(id: ChapitreId): void {
  if (!courant) return
  publier(calculerEtat(courant.etat, [...courant.vus, id]))
}

let enCours: Promise<EtatChronique | null> | null = null

/** Relit l'état. Deux demandes simultanées n'en font qu'une. */
export function relireChronique(): Promise<EtatChronique | null> {
  if (enCours) return enCours
  enCours = fetch('/api/chronique', { cache: 'no-store' })
    .then(async (r) => {
      if (r.status === 401) {
        publier(null)
        return null
      }
      if (!r.ok) return courant
      const corps = (await r.json()) as { etat?: EtatJoueur; vus?: unknown }
      if (!corps.etat) return courant
      const suite = calculerEtat(corps.etat, Array.isArray(corps.vus) ? corps.vus.map(String) : [])
      publier(suite)
      return suite
    })
    .catch(() => courant)
    .finally(() => {
      enCours = null
    })
  return enCours
}
