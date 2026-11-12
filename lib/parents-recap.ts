// -----------------------------------------------------------------------------
// LE SUIVI DU PARENT EN UN CLIC (10/11/2026) — logique pure, testée.
//
// Lucas : « mets en valeur ce que veut savoir le parent en un clic : un temps
// de travail total qui s'actualise chaque semaine, le temps de la semaine, sa
// matière en focus, le record d'une journée — puis un récap de la semaine plus
// bas, concis, clair, ligne par ligne, historisé ».
//
// Deux sources : `child_dashboard` (319/560, toujours là) et `child_semaines`
// (612 : 12 semaines, meilleure journée, matière en focus). Sans la 612, tout
// se replie sur les 4 semaines du tableau de bord, sans record ni focus par
// semaine — l'écran le montre par un tiret, jamais par un faux chiffre.
//
// Dates : clés UTC `YYYY-MM-DD`, semaine du lundi (règle du projet).
// -----------------------------------------------------------------------------

import { formatWorkDuration, type ChildDashboard } from '@/lib/parents'
import { TREND_STABLE_RATIO, controleViews, type ControleView } from '@/lib/parents-suivi'
import { semaineEnCours, type JourSemaine } from '@/lib/suivi/semaine'
import { JOURS_FR, MOIS_FR } from '@/lib/time'

export type JourChiffre = { day: string; seconds: number }

export type SemaineSuivi = {
  /** Lundi de la semaine, clé UTC. */
  start: string
  seconds: number
  active_days: number
  meilleur_jour: JourChiffre | null
  focus: { subject: string; quiz: number } | null
}

export type HistoriqueEnfant = {
  record_jour: JourChiffre | null
  /** De la plus RÉCENTE à la plus ancienne. */
  semaines: SemaineSuivi[]
  /** Faux = repli sur `child_dashboard` (612 absente) : ni focus ni record par semaine. */
  complet: boolean
}

export type Tendance = 'hausse' | 'baisse' | 'stable' | null

export type ChiffresCles = {
  totalSeconds: number
  semaineSeconds: number
  joursSemaine: number
  /** Matière en focus et sa précision (« 5 quiz cette semaine »). */
  focus: { matiere: string; detail: string } | null
  record: { seconds: number; jour: string } | null
}

export type LigneRecap = {
  cle: string
  libelle: string
  /** « 3 – 9 nov. » sous « Cette semaine » / « Semaine dernière ». */
  dates: string
  duree: string
  jours: string
  focus: string | null
  tendance: Tendance
  enCours: boolean
  vide: boolean
}

function entier(v: unknown): number {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 0
}

function estCle(v: unknown): v is string {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)
}

function jourChiffre(v: unknown): JourChiffre | null {
  if (!v || typeof v !== 'object') return null
  const o = v as { day?: unknown; seconds?: unknown }
  if (!estCle(o.day)) return null
  const seconds = entier(o.seconds)
  return seconds > 0 ? { day: o.day, seconds } : null
}

/** Le JSON de `child_semaines`, vérifié champ par champ ; null s'il est illisible. */
export function lireHistorique(brut: unknown): HistoriqueEnfant | null {
  if (!brut || typeof brut !== 'object') return null
  const o = brut as { record_jour?: unknown; semaines?: unknown }
  if (!Array.isArray(o.semaines)) return null
  const semaines: SemaineSuivi[] = []
  for (const s of o.semaines) {
    if (!s || typeof s !== 'object') continue
    const w = s as Record<string, unknown>
    if (!estCle(w.start)) continue
    const f = w.focus as { subject?: unknown; quiz?: unknown } | null | undefined
    semaines.push({
      start: w.start,
      seconds: entier(w.seconds),
      active_days: Math.min(7, entier(w.active_days)),
      meilleur_jour: jourChiffre(w.meilleur_jour),
      focus:
        f && typeof f.subject === 'string' && f.subject.trim() && entier(f.quiz) > 0
          ? { subject: f.subject.trim(), quiz: entier(f.quiz) }
          : null,
    })
  }
  semaines.sort((a, b) => b.start.localeCompare(a.start))
  return { record_jour: jourChiffre(o.record_jour), semaines, complet: true }
}

/** Le repli sans la 612 : les 4 semaines du tableau de bord, sans focus ni record. */
export function historiqueDeRepli(dashboard: ChildDashboard): HistoriqueEnfant {
  const semaines = (dashboard.weeks ?? [])
    .filter((w) => w && estCle(w.start))
    .map((w) => ({
      start: w.start,
      seconds: entier(w.seconds),
      active_days: Math.min(7, entier(w.active_days)),
      meilleur_jour: null,
      focus: null,
    }))
    .sort((a, b) => b.start.localeCompare(a.start))
  return { record_jour: null, semaines, complet: false }
}

function dateDe(cle: string): Date {
  return new Date(`${cle}T00:00:00.000Z`)
}

function decaler(cle: string, jours: number): string {
  const d = dateDe(cle)
  d.setUTCDate(d.getUTCDate() + jours)
  return d.toISOString().slice(0, 10)
}

/** Le lundi de la semaine d'un jour (clé UTC). */
export function lundiDeCle(cle: string): string {
  const jour = (dateDe(cle).getUTCDay() + 6) % 7
  return decaler(cle, -jour)
}

const MOIS_COURTS = [
  'janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin',
  'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.',
] as const satisfies readonly string[] & { length: typeof MOIS_FR.length }

/** « mardi 4 nov. » */
export function jourLisible(cle: string): string {
  const d = dateDe(cle)
  return `${JOURS_FR[d.getUTCDay()].toLowerCase()} ${d.getUTCDate()} ${MOIS_COURTS[d.getUTCMonth()]}`
}

/** « 3 – 9 nov. », « 27 oct. – 2 nov. » */
export function plageSemaine(lundi: string): string {
  const a = dateDe(lundi)
  const b = dateDe(decaler(lundi, 6))
  const ma = MOIS_COURTS[a.getUTCMonth()]
  const mb = MOIS_COURTS[b.getUTCMonth()]
  return ma === mb
    ? `${a.getUTCDate()} – ${b.getUTCDate()} ${mb}`
    : `${a.getUTCDate()} ${ma} – ${b.getUTCDate()} ${mb}`
}

/** La matière la plus travaillée depuis toujours (repli du focus de la semaine). */
function matiereLaPlusTravaillee(dashboard: ChildDashboard): string | null {
  const liste = (dashboard.per_subject ?? []).filter((s) => s && s.attempts > 0)
  if (liste.length === 0) return null
  return [...liste].sort((a, b) => b.attempts - a.attempts || a.subject.localeCompare(b.subject))[0].subject
}

/** Les quatre chiffres du haut de l'écran. */
export function chiffresCles(
  dashboard: ChildDashboard,
  historique: HistoriqueEnfant,
  today: string,
): ChiffresCles {
  const lundi = lundiDeCle(today)
  const cetteSemaine = historique.semaines.find((s) => s.start === lundi) ?? null

  let focus: ChiffresCles['focus'] = null
  if (cetteSemaine?.focus) {
    const n = cetteSemaine.focus.quiz
    focus = { matiere: cetteSemaine.focus.subject, detail: `${n} quiz cette semaine` }
  } else {
    const repli = matiereLaPlusTravaillee(dashboard)
    if (repli) focus = { matiere: repli, detail: 'La plus travaillée' }
  }

  const recordBrut =
    historique.record_jour ??
    historique.semaines
      .map((s) => s.meilleur_jour)
      .filter((j): j is JourChiffre => j !== null)
      .sort((a, b) => b.seconds - a.seconds)[0] ??
    null

  return {
    totalSeconds: entier(dashboard.work_seconds),
    semaineSeconds: cetteSemaine ? cetteSemaine.seconds : 0,
    joursSemaine: cetteSemaine ? cetteSemaine.active_days : 0,
    focus,
    record: recordBrut ? { seconds: recordBrut.seconds, jour: jourLisible(recordBrut.day) } : null,
  }
}

/** Hausse, baisse ou stable face à la semaine d'avant ; null sans base de comparaison. */
export function tendance(seconds: number, avant: number | null): Tendance {
  if (avant === null) return null
  if (avant <= 0) return seconds > 0 ? 'hausse' : null
  const delta = (seconds - avant) / avant
  if (Math.abs(delta) < TREND_STABLE_RATIO) return 'stable'
  return delta > 0 ? 'hausse' : 'baisse'
}

/**
 * Le récap semaine par semaine, de la plus récente à la plus ancienne. La
 * semaine EN COURS ne porte pas de tendance : comparer un mardi à une semaine
 * pleine ferait toujours « baisse ».
 */
export function lignesRecap(historique: HistoriqueEnfant, today: string): LigneRecap[] {
  const lundi = lundiDeCle(today)
  const lundiAvant = decaler(lundi, -7)
  const liste = historique.semaines.filter((s) => s.start <= lundi)
  return liste.map((s, i) => {
    const enCours = s.start === lundi
    const precedente = liste[i + 1] ?? null
    const libelle = enCours
      ? 'Cette semaine'
      : s.start === lundiAvant
        ? 'Semaine dernière'
        : `Semaine du ${jourLisible(s.start).replace(/^lundi /, '')}`
    return {
      cle: s.start,
      libelle,
      dates: plageSemaine(s.start),
      duree: s.seconds > 0 ? formatWorkDuration(s.seconds) : '—',
      jours: `${s.active_days} j / 7`,
      focus: s.focus?.subject ?? null,
      tendance: enCours ? null : tendance(s.seconds, precedente ? precedente.seconds : null),
      enCours,
      vide: s.seconds <= 0,
    }
  })
}

/** Tout ce que l'écran du parent montre pour un enfant, en un appel. */
export function vueSuiviEnfant(
  dashboard: ChildDashboard,
  semainesBrutes: unknown,
  subjectNames: Readonly<Record<string, string>>,
  today: string,
): {
  chiffres: ChiffresCles
  jours: JourSemaine[]
  lignes: LigneRecap[]
  controles: ControleView[]
} {
  const historique = lireHistorique(semainesBrutes) ?? historiqueDeRepli(dashboard)
  const jours = semaineEnCours(new Set(dashboard.active_days ?? []), today)
  // Le compte « N / 7 » est celui des pastilles allumées : un même écran ne
  // dit pas « 5 / 7 » au-dessus de deux pastilles.
  const chiffres = { ...chiffresCles(dashboard, historique, today), joursSemaine: jours.filter((j) => j.actif).length }
  return {
    chiffres,
    jours,
    // La ligne « Cette semaine » reprend le même compte que les pastilles.
    lignes: lignesRecap(historique, today).map((l) => (l.enCours ? { ...l, jours: `${chiffres.joursSemaine} j / 7` } : l)),
    controles: controleViews(dashboard.controles, subjectNames, today),
  }
}
