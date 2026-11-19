// LES CHAPITRES VUS, DANS LE NAVIGATEUR (19/11/2026) — le repli de la
// migration 618 : tant qu'elle n'est pas exécutée (ou hors ligne), le
// navigateur retient les chapitres vus pour ne pas les reproposer. Écrit
// TOUJOURS, même quand la base répond : c'est ce qui rend la pastille juste
// tout de suite, sans attendre un aller-retour. Aucune lecture réseau ici
// (module importé côté client : ni `lib/supabase` ni `lib/catalog`).

import { vusDepuis, type ChapitreId } from './chronique'

const CLE = 'studuel-chronique-vus'

export function lireVusLocaux(): Set<ChapitreId> {
  try {
    const brut = window.localStorage.getItem(CLE)
    return brut ? vusDepuis(JSON.parse(brut)) : new Set()
  } catch {
    return new Set()
  }
}

export function noterVuLocal(id: ChapitreId): void {
  try {
    const vus = lireVusLocaux()
    vus.add(id)
    window.localStorage.setItem(CLE, JSON.stringify([...vus]))
  } catch {
    // Stockage refusé (navigation privée) : la base, si elle est là, suffit.
  }
}

/** Les vus de la base et du navigateur, réunis. */
export function reunirVus(serveur: Iterable<string>, local: Iterable<string>): Set<ChapitreId> {
  return vusDepuis([...serveur, ...local])
}
