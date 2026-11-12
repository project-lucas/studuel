// LA RENTE DU JOUR, CÔTÉ NAVIGATEUR : les deux appels à `/api/rente-du-jour`
// (616). Partagés par la bourse du lancement (components/rente/RenteDuJour)
// et la carte de la page Studuel+ (components/plus/CarteRenteJour).

import { lireEtatRenteJour, type EtatRenteJour } from './rente-jour'
import type { Reception } from './rente-jour-server'

export async function lireRenteDuJour(): Promise<EtatRenteJour | null> {
  try {
    const r = await fetch('/api/rente-du-jour', { cache: 'no-store' })
    if (!r.ok) return null
    const { etat } = (await r.json()) as { etat: unknown }
    return lireEtatRenteJour(etat)
  } catch {
    return null
  }
}

export async function recevoirRenteDuJour(): Promise<Reception> {
  try {
    const r = await fetch('/api/rente-du-jour', { method: 'POST', cache: 'no-store' })
    if (!r.ok) return { ok: false, raison: 'erreur' }
    return (await r.json()) as Reception
  } catch {
    return { ok: false, raison: 'erreur' }
  }
}

/**
 * La rente reçue ailleurs (la carte de la page Studuel+) : la bourse du
 * lancement ne doit plus s'ouvrir aujourd'hui pour dire « déjà reçue ».
 */
const EVENEMENT_RECUE = 'studuel:rente-recue'

export function annoncerRenteRecue(): void {
  window.dispatchEvent(new Event(EVENEMENT_RECUE))
}

export function quandRenteRecue(cb: () => void): () => void {
  window.addEventListener(EVENEMENT_RECUE, cb)
  return () => window.removeEventListener(EVENEMENT_RECUE, cb)
}
