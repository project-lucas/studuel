// -----------------------------------------------------------------------------
// « MA SEMAINE » DE MON SUIVI (09/11/2026) — logique pure, testée.
//
// Sept pastilles du lundi au dimanche (la semaine commence lundi, clés UTC
// `YYYY-MM-DD`, cf. lib/time) et le temps de travail de la semaine en cours
// face à la précédente, lus dans `work_daily` (084).
// -----------------------------------------------------------------------------

import { lundiDe, type JourTravail } from '@/lib/moi/temps'

export const INITIALES_JOURS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as const

export type JourSemaine = {
  cle: string
  initiale: string
  actif: boolean
  /** Aujourd'hui. */
  aujourdhui: boolean
  /** Un jour qui n'est pas encore arrivé : ni actif ni manqué. */
  futur: boolean
}

function decaler(cle: string, jours: number): string {
  const d = new Date(`${cle}T00:00:00.000Z`)
  d.setUTCDate(d.getUTCDate() + jours)
  return d.toISOString().slice(0, 10)
}

/** Les sept jours de la semaine d'`today`, du lundi au dimanche. */
export function semaineEnCours(joursActifs: ReadonlySet<string>, today: string): JourSemaine[] {
  const lundi = lundiDe(today)
  return INITIALES_JOURS.map((initiale, i) => {
    const cle = decaler(lundi, i)
    return {
      cle,
      initiale,
      actif: joursActifs.has(cle),
      aujourdhui: cle === today,
      futur: cle > today,
    }
  })
}

/** Le nombre de jours travaillés cette semaine. */
export function joursActifsSemaine(jours: readonly JourSemaine[]): number {
  return jours.filter((j) => j.actif).length
}

/** Le temps de travail (secondes) de la semaine d'`today` et de la précédente. */
export function tempsDeuxSemaines(
  journal: readonly JourTravail[],
  today: string,
): { cetteSemaine: number; semaineDerniere: number } {
  const lundi = lundiDe(today)
  const lundiAvant = decaler(lundi, -7)
  let cetteSemaine = 0
  let semaineDerniere = 0
  for (const j of journal) {
    const s = Math.max(0, Number(j.seconds) || 0)
    if (j.day >= lundi && j.day <= today) cetteSemaine += s
    else if (j.day >= lundiAvant && j.day < lundi) semaineDerniere += s
  }
  return { cetteSemaine, semaineDerniere }
}
