// LA PROFONDEUR — LE MUTATEUR DE LA SEMAINE (25/11/2026).
//
// Chaque semaine (du lundi au dimanche, clés UTC), une règle change les
// combats contre l'ordinateur — les gardiens de la Traque et la Tour — pour
// que le même prof ne se batte pas deux semaines de suite de la même façon.
// Jamais en duel classé, jamais sur le défi du jour (sa grille est commune).
//
// Module PUR : tout se dérive du jour, aucune base, aucune migration.

import type { ReglesCombat } from './gardiens'

export type IdMutateur = 'verre' | 'colosse' | 'precision' | 'endurance' | 'elan' | 'eclair'

export type Mutateur = {
  id: IdMutateur
  nom: string
  /** Une ligne, à l'écran, sous le nom. */
  effet: string
}

export const MUTATEURS: readonly Mutateur[] = [
  { id: 'verre', nom: 'Canon de verre', effet: 'Ton héros frappe 50 % plus fort, mais part avec un cœur de moins.' },
  { id: 'colosse', nom: 'Profs colosses', effet: 'Les profs ont 25 % de points de vie en plus ; tes coups critiques sont deux fois plus fréquents.' },
  { id: 'precision', nom: 'Semaine de précision', effet: 'La première erreur de chaque combat ne coûte rien.' },
  { id: 'endurance', nom: 'Longue haleine', effet: 'Un cœur de plus, mais ton héros frappe 15 % moins fort.' },
  { id: 'elan', nom: 'Plein élan', effet: 'Les profs ont 20 % de points de vie en moins.' },
  { id: 'eclair', nom: 'Coups d’éclat', effet: 'Aucun cœur en plus, mais un coup sur quatre au moins est critique.' },
] as const

/** Le lundi (UTC) de la semaine d'un jour 'AAAA-MM-JJ'. '' si le jour est illisible. */
export function lundiDe(jour: string): string {
  const [a, m, j] = jour.split('-').map(Number)
  if (!a || !m || !j) return ''
  const d = new Date(Date.UTC(a, m - 1, j))
  const depuisLundi = (d.getUTCDay() + 6) % 7
  d.setUTCDate(d.getUTCDate() - depuisLundi)
  return d.toISOString().slice(0, 10)
}

/** Le numéro de la semaine depuis le lundi 5 janvier 1970 : il avance de un chaque lundi. */
export function numeroDeSemaine(jour: string): number {
  const lundi = lundiDe(jour)
  if (!lundi) return 0
  const jours = Math.floor(Date.parse(`${lundi}T00:00:00Z`) / 86_400_000)
  return Math.floor((jours - 4) / 7)
}

export function mutateurDeLaSemaine(jour: string): Mutateur {
  const n = numeroDeSemaine(jour)
  return MUTATEURS[((n % MUTATEURS.length) + MUTATEURS.length) % MUTATEURS.length]
}

/** Jours avant le prochain mutateur (aujourd'hui compris). */
export function joursAvantMutateur(jour: string): number {
  const lundi = lundiDe(jour)
  if (!lundi) return 0
  const ecoules = Math.round((Date.parse(`${jour}T00:00:00Z`) - Date.parse(`${lundi}T00:00:00Z`)) / 86_400_000)
  return 7 - ecoules
}

/** Les règles d'un combat une fois le mutateur appliqué (jamais moins de 2 cœurs, 1 d'attaque, 1 PV). */
export function appliquerMutateur(regles: ReglesCombat, mutateur: Mutateur | null): ReglesCombat {
  if (!mutateur) return regles
  const r = { ...regles }
  switch (mutateur.id) {
    case 'verre':
      r.attaque = Math.round(r.attaque * 1.5)
      r.coeurs = Math.max(2, r.coeurs - 1)
      break
    case 'colosse':
      r.pv = Math.round(r.pv * 1.25)
      r.critique = Math.min(1000, r.critique * 2)
      break
    case 'precision':
      r.premiereErreurOfferte = true
      break
    case 'endurance':
      r.coeurs = r.coeurs + 1
      r.attaque = Math.max(1, Math.round(r.attaque * 0.85))
      break
    case 'elan':
      r.pv = Math.max(1, Math.round(r.pv * 0.8))
      break
    case 'eclair':
      r.critique = Math.max(250, r.critique)
      break
  }
  return r
}
