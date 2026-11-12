// -----------------------------------------------------------------------------
// LE SUPER DU DUEL CLASSÉ (12/11/2026, demande de Lucas).
//
// Trois bonnes réponses d'affilée CHARGENT le super (une charge au plus, elle
// attend qu'on s'en serve). L'élève le lance d'un bouton rond posé sur le côté :
// son héros frappe (SUPER_DEGATS points arrachés) et l'adversaire est ÉTOURDI
// ETOURDI_MS — il ne peut pas répondre pendant ce temps. C'est une attaque
// stratégique : la garder pour couper l'élan du rival juste avant qu'il marque.
//
// Le rival est une trace rejouée ou un robot : l'étourdir, c'est DÉCALER toutes
// ses frappes à venir d'ETOURDI_MS. Le serveur refait exactement la même chose
// (lib/duel/fin-course-server) avec les supers qu'il a VALIDÉS contre mes pas :
// un super lancé sans charge est écarté, jamais cru sur parole.
//
// Une trace enregistrée garde ses pas (lib/duel/replay) : celui qui affrontera
// ma course plus tard ne subira pas mes supers, et mes points de super ne s'y
// rejouent pas — ma trace court un peu moins vite que moi, jamais plus.
//
// Pur : aucun accès au réseau ni à l'horloge.
// -----------------------------------------------------------------------------
import { COURSE_MAX_MS, hasReachedGoal } from '@/lib/duel/course'
import type { RivalEvent, RivalTimeline } from '@/lib/duel/rival'

/** Bonnes réponses d'affilée pour charger le super. */
export const SUPER_SERIE = 3
/** Les points (dégâts) du super : trois quarts de cœur. */
export const SUPER_DEGATS = 150
/** Combien de temps l'adversaire reste étourdi, en ms. */
export const ETOURDI_MS = 2000
/** Une charge au plus : le super ne se cumule pas. */
export const SUPER_CHARGES_MAX = 1
/** Le plafond de supers d'une course (50 réponses, une charge par série de trois). */
export const MAX_SUPERS = Math.floor(50 / SUPER_SERIE)

/** Un de mes pas, tel que le serveur le relit : quand, juste ou faux. */
type Pas = { at: number; good: boolean }

/**
 * Les supers RECEVABLES : chacun doit tomber pendant la course et trouver une
 * charge gagnée avant lui (la troisième bonne réponse d'affilée, puis la
 * sixième…). Un super sans charge est écarté. Rend les instants triés.
 */
export function supersValides(pas: readonly Pas[], supers: unknown): number[] {
  if (!Array.isArray(supers)) return []
  const instants = supers
    .filter((t): t is number => typeof t === 'number' && Number.isFinite(t) && t >= 0 && t <= COURSE_MAX_MS)
    .map((t) => Math.round(t))
    .sort((a, b) => a - b)
    .slice(0, MAX_SUPERS)
  const gardes: number[] = []
  let charge = 0
  let serie = 0
  let i = 0
  for (const t of instants) {
    // Les pas joués avant (ou à l'instant de) ce super chargent la jauge.
    while (i < pas.length && pas[i].at <= t) {
      serie = pas[i].good ? serie + 1 : 0
      if (pas[i].good && serie % SUPER_SERIE === 0) charge = Math.min(SUPER_CHARGES_MAX, charge + 1)
      i += 1
    }
    if (charge > 0) {
      charge -= 1
      gardes.push(t)
    }
  }
  return gardes
}

/**
 * Le rival ÉTOURDI : chacune de ses frappes postérieure à un super arrive
 * ETOURDI_MS plus tard (les étourdissements se cumulent). Une frappe repoussée
 * après la fin de la course n'a pas lieu ; l'arrivée (barre pleine) suit sa
 * frappe.
 */
export function etourdir(timeline: RivalTimeline, supers: readonly number[]): RivalTimeline {
  if (supers.length === 0) return timeline
  const tries = [...supers].sort((a, b) => a - b)
  const events: RivalEvent[] = []
  for (const ev of timeline.events) {
    // Chaque super lancé avant la frappe (déjà repoussée) la repousse encore.
    // Deux supers ne se chevauchent jamais : il faut trois réponses pour recharger.
    let atMs = ev.atMs
    for (const t of tries) if (t < atMs) atMs += ETOURDI_MS
    if (atMs > COURSE_MAX_MS) break
    events.push(atMs === ev.atMs ? ev : { ...ev, atMs })
  }
  const dernier = events[events.length - 1]
  const finalScore = dernier ? dernier.total : 0
  const arrivee = dernier && hasReachedGoal(dernier.total) ? dernier.atMs : null
  return { events, finalScore, goalAtMs: arrivee }
}

/** Le super est-il prêt, d'après ma série et les supers déjà lancés ? */
export function superPret(pas: readonly Pas[], supersLances: readonly number[], maintenant: number): boolean {
  return supersValides(pas, [...supersLances, maintenant]).length > supersLances.length
}
