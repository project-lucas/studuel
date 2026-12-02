'use client'

// -----------------------------------------------------------------------------
// LE MOTEUR DES TEMPS MORTS, côté navigateur (la règle : lib/temps-morts.ts).
//
// Une file de chargements à faire « quand ça ne gêne pas ». N'importe quel
// écran peut :
//   · y déposer des tâches (`deposer`) — elles attendent leur tour ;
//   · ouvrir un temps mort (`useTempsMort`) le temps de son écran d'attente —
//     le moteur passe alors à plusieurs chargements en parallèle.
// Hors temps mort, il avance d'une tâche à la fois, à l'oisiveté du navigateur.
//
// Un module, pas un contexte React : les écrans qui déposent et ceux qui
// ouvrent un temps mort ne sont pas dans le même arbre (quiz, combat, onglets).
// -----------------------------------------------------------------------------

import { useEffect } from 'react'
import { estPleinEcran } from './quiz-chrome'
import type { Connexion } from './precharge-repos'
import {
  estPerimee,
  prochainesTaches,
  type GenreTache,
  type Moment,
  type Tache,
} from './temps-morts'

type TacheVivante = Tache & { lancer: () => Promise<unknown> }

const enAttente = new Map<string, TacheVivante>()
const faites = new Map<string, { genre: GenreTache; a: number }>()
const enCours = new Set<string>()
const moments: Moment[] = []
let ordre = 0
let oisif = false
let attenteOisive: number | null = null

function connexion(): Connexion {
  return (navigator as Navigator & { connection?: Connexion }).connection ?? null
}

function contexte() {
  return {
    moments,
    oisif,
    visible: document.visibilityState === 'visible',
    pleinEcran: estPleinEcran(window.location.pathname),
    connexion: connexion(),
  }
}

/** Avance la file : lance ce que le contexte permet, puis attend l'oisiveté. */
function pomper(): void {
  if (typeof window === 'undefined') return
  const aLancer = prochainesTaches([...enAttente.values()], enCours.size, contexte())
  for (const tache of aLancer) {
    const vivante = enAttente.get(tache.cle)
    if (!vivante) continue
    enAttente.delete(tache.cle)
    enCours.add(tache.cle)
    // `oisif` est un jeton : il vaut pour UNE tâche, la suivante attend la
    // prochaine plage oisive (le navigateur reste fluide entre deux).
    oisif = false
    vivante
      .lancer()
      .catch(() => {})
      .finally(() => {
        enCours.delete(tache.cle)
        faites.set(tache.cle, { genre: tache.genre, a: Date.now() })
        pomper()
      })
  }
  attendreOisivete()
}

function attendreOisivete(): void {
  if (attenteOisive !== null || enAttente.size === 0) return
  const rappel = () => {
    attenteOisive = null
    oisif = true
    pomper()
  }
  // Une pause avant de guetter l'oisiveté : la file peut contenir des tâches
  // que l'écran courant interdit (une page depuis un quiz), et la guetter en
  // continu coûterait plus qu'elle ne rapporte.
  attenteOisive = window.setTimeout(() => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(rappel, { timeout: 4000 })
    } else {
      rappel()
    }
  }, 1500)
}

/**
 * Dépose des tâches dans la file. Une tâche déjà en attente ou en cours est
 * ignorée ; une tâche déjà faite n'est reprise que si elle a expiré (une page
 * préchargée vit 5 min dans le routeur, une image ne se recharge jamais).
 */
export function deposer(
  taches: Array<{ cle: string; genre: GenreTache; priorite: number; lancer: () => Promise<unknown> }>,
): void {
  if (typeof window === 'undefined') return
  const maintenant = Date.now()
  for (const t of taches) {
    if (enAttente.has(t.cle) || enCours.has(t.cle)) continue
    const faite = faites.get(t.cle)
    if (faite && !estPerimee(faite.genre, faite.a, maintenant)) continue
    enAttente.set(t.cle, { ...t, ordre: ordre++ })
  }
  pomper()
}

/** Ouvre un temps mort ; la fonction rendue le referme. */
export function ouvrirTempsMort(moment: Moment): () => void {
  moments.push(moment)
  pomper()
  let ferme = false
  return () => {
    if (ferme) return
    ferme = true
    const i = moments.indexOf(moment)
    if (i >= 0) moments.splice(i, 1)
  }
}

/** Tient un temps mort ouvert tant que l'écran d'attente est monté (et `actif`). */
export function useTempsMort(moment: Moment, actif = true): void {
  useEffect(() => {
    if (!actif) return
    return ouvrirTempsMort(moment)
  }, [moment, actif])
}

/** Une image mise en cache HTTP, sans priorité sur ce que l'écran affiche. */
export function chargerImage(url: string): Promise<unknown> {
  return fetch(url, { priority: 'low', credentials: 'same-origin' } as RequestInit).then((r) => r.blob())
}

/** Pour les tests. */
export function viderTempsMorts(): void {
  enAttente.clear()
  faites.clear()
  enCours.clear()
  moments.length = 0
  oisif = false
}
