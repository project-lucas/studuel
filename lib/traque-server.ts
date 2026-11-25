import type { SupabaseClient } from '@supabase/supabase-js'
import { bossById, bossForSubject, type Boss } from '@/lib/bosses'
import {
  getLessonChapterPairsCached,
  getQuizLessonPairsCached,
} from '@/lib/catalog'
import { toDayKey } from '@/lib/streak'
import { crediterRecolte } from '@/lib/profondeur/server'
import type { Recolte } from '@/lib/profondeur/recolte'
import {
  chaptersBySubject,
  emptyGauge,
  gaugeStatus,
  normalizeGauge,
  pointsFor,
  poolChapters,
  sortCards,
  traqueCard,
  windowEndMs,
  type TraqueCard,
  type TraqueEvent,
  type TraqueGauge,
} from '@/lib/traque'

// Accès serveur à « La Traque » (migration 212).
//
// Les règles (barème, seuil, fenêtre d'une heure, calendrier de la chasse,
// gemmes) vivent dans `lib/traque.ts`, pur et testé, et sont MIROITÉES en SQL —
// c'est le serveur qui décide du débusquage et du montant versé. Ce module ne
// fait que relier les deux depuis les Server Actions, et TOLÈRE une base où la
// 212 n'est pas encore passée : la traque n'avance pas, la révision qui l'a
// déclenchée reste valide. Même contrat que lib/quests-server.

/** Ce qu'une activité vient de produire, pour UNE matière. */
export type TraqueContribution = {
  /** Matière travaillée (le gardien en est déduit). */
  subject: string | null
  /** Les gestes réalisés (cartes, bonnes réponses, leçons, quiz). */
  event: TraqueEvent
  /** Chapitres travaillés — ils composeront le pool du combat. */
  chapterIds?: readonly string[]
}

export type TraqueCredit = {
  boss: Boss
  /** La matière créditée — le rideau d'apparition l'affiche telle quelle. */
  subject: string
  points: number
  /** Le boss vient de SORTIR à l'instant : de quoi déclencher l'éclair. */
  justDebusque: boolean
  /** Heure de sortie (ms epoch), d'où se déduit la fin de la fenêtre. */
  debusqueAt: number | null
  /** LA RÉCOLTE (626) : les essences que ce travail vient de faire tomber, ou null. */
  recolte?: Recolte | null
}

/**
 * Crédite la jauge du gardien d'une matière. Le client n'envoie que des gestes ;
 * les points sont calculés ici et re-bornés par la RPC (plafond quotidien).
 * Renvoie null si rien n'a été crédité (visiteur, matière inconnue, 212 absente).
 */
export async function creditTraque(
  supabase: SupabaseClient,
  contribution: TraqueContribution,
): Promise<TraqueCredit | null> {
  const points = pointsFor(contribution.event)
  if (points <= 0) return null

  const boss = bossForSubject(contribution.subject)
  // LA RÉCOLTE (25/11/2026) : là où la Traque avance, on récolte les essences
  // de la famille de la matière. Même geste, mêmes points, re-bornés par la 626.
  const [{ data, error }, recolte] = await Promise.all([
    supabase.rpc('traque_credit', {
      p_boss_id: boss.id,
      p_points: points,
      p_chapters: poolChapters(contribution.chapterIds ?? [], 5),
    }),
    crediterRecolte(supabase, contribution.subject, points),
  ])
  if (error) {
    // Migration 212 pas encore passée : la session reste valide, seule la
    // traque n'avance pas. On ne fait jamais échouer le travail pour ça.
    console.error('[traque] jauge non créditée:', error.message)
    return null
  }
  const row = data as {
    points?: unknown
    just_debusque?: unknown
    debusque_at?: unknown
  } | null
  const debusqueAt =
    typeof row?.debusque_at === 'string' ? Date.parse(row.debusque_at) : NaN
  return {
    boss,
    subject: contribution.subject ?? '',
    points: Math.max(0, Number(row?.points) || 0),
    justDebusque: row?.just_debusque === true,
    debusqueAt: Number.isFinite(debusqueAt) ? debusqueAt : null,
    recolte,
  }
}

/**
 * Crédite plusieurs matières d'un coup (une session « À revoir » brasse
 * volontiers trois matières). Les appels partent en parallèle : chaque jauge
 * est une ligne distincte, elles ne se bloquent pas entre elles.
 */
export async function creditTraqueMany(
  supabase: SupabaseClient,
  contributions: readonly TraqueContribution[],
): Promise<TraqueCredit[]> {
  const results = await Promise.all(
    contributions.map((c) => creditTraque(supabase, c)),
  )
  return results.filter((r): r is TraqueCredit => r !== null)
}

/**
 * Regroupe des réponses par matière et crédite chaque gardien. Sert aux
 * sessions qui mélangent les matières (file « À revoir », examen blanc) : une
 * carte révisée en Maths ne doit pas remplir la jauge du boss de Français.
 */
export async function creditTraqueFromAnswers(
  supabase: SupabaseClient,
  answers: readonly { kind?: string; id?: string; subject: string | null; good: boolean }[],
  geste: 'carte' | 'bonne_reponse' = 'carte',
): Promise<TraqueCredit[]> {
  const bySubject = new Map<string, number>()
  for (const a of answers) {
    const subject = a.subject ?? ''
    if (!subject) continue
    bySubject.set(subject, (bySubject.get(subject) ?? 0) + 1)
  }
  const chapitres = await chaptersOfAnswers(supabase, answers)
  return creditTraqueMany(
    supabase,
    [...bySubject].map(([subject, count]) => ({
      subject,
      event: { [geste]: count } as TraqueEvent,
      chapterIds: chapitres.get(subject) ?? [],
    })),
  )
}

/**
 * Les chapitres derrière des items de révision, par matière.
 *
 * Sans eux, une jauge remplie par la SEULE file « À revoir » n'aurait aucun
 * chapitre : le combat de traque perdrait sa promesse (« le gardien interroge
 * ce que tu viens de réviser ») et retomberait sur le repli par matière. Les
 * items de type `question` sont des questions de quiz : quiz → leçon →
 * chapitre, les deux derniers sauts sortant du cache de catalogue. Les cartes
 * (`card`) ne sont rattachées à aucun chapitre — elles ne contribuent pas.
 *
 * Une lecture qui échoue ne fait rien échouer : on rend ce qu'on a.
 */
async function chaptersOfAnswers(
  supabase: SupabaseClient,
  answers: readonly { kind?: string; id?: string; subject: string | null }[],
): Promise<Map<string, string[]>> {
  const out = new Map<string, string[]>()
  const questionIds = [
    ...new Set(
      answers
        .filter((a) => a.kind === 'question' && typeof a.id === 'string')
        .map((a) => a.id as string),
    ),
  ]
  if (questionIds.length === 0) return out

  const { data } = await supabase
    .from('quiz_questions')
    .select('id, quiz_id')
    .in('id', questionIds)
    .returns<{ id: string; quiz_id: string }[]>()
  if (!data || data.length === 0) return out

  const [quizLesson, lessonChapter] = await Promise.all([
    getQuizLessonPairsCached(),
    getLessonChapterPairsCached(),
  ])
  const lessonOfQuiz = new Map(quizLesson)
  const chapterOfLesson = new Map(lessonChapter)
  const chapterOfQuestion = new Map<string, string>()
  for (const row of data) {
    const lesson = lessonOfQuiz.get(row.quiz_id)
    const chapter = lesson ? chapterOfLesson.get(lesson) : undefined
    if (chapter) chapterOfQuestion.set(row.id, chapter)
  }

  // Le regroupement lui-même est PUR et testé (lib/traque.chaptersBySubject) :
  // ce module ne fait que lui apporter la résolution question → chapitre.
  return chaptersBySubject(answers, chapterOfQuestion)
}

// --------------------------------------------- de quoi savoir QUELLE matière
// Les gestes arrivent avec un id de leçon ou de quiz, pas avec une matière.
// Deux résolveurs, une requête chacun : sans matière, on ne saurait pas quel
// gardien nourrir, et sans chapitre, le combat ne porterait pas sur ce qui
// vient d'être révisé. Un échec ne casse rien — la traque n'avance pas.

export type TraqueContext = { subject: string | null; chapterId: string | null }

const EMPTY_CONTEXT: TraqueContext = { subject: null, chapterId: null }

/** Matière + chapitre d'une leçon. */
export async function lessonContext(
  supabase: SupabaseClient,
  lessonId: string,
): Promise<TraqueContext> {
  type Row = {
    chapter_id: string | null
    chapters: { subjects: { name: string | null } | null } | null
  }
  const { data } = await supabase
    .from('lessons')
    .select('chapter_id, chapters!inner(subjects!inner(name))')
    .eq('id', lessonId)
    .maybeSingle<Row>()
  if (!data) return EMPTY_CONTEXT
  return {
    subject: data.chapters?.subjects?.name ?? null,
    chapterId: data.chapter_id ?? null,
  }
}

/** Matière + chapitre d'un quiz (la matière est portée par le quiz lui-même). */
export async function quizContext(
  supabase: SupabaseClient,
  quizId: string,
): Promise<TraqueContext> {
  type Row = { subject: string | null; lessons: { chapter_id: string | null } | null }
  const { data } = await supabase
    .from('quizzes')
    .select('subject, lessons(chapter_id)')
    .eq('id', quizId)
    .maybeSingle<Row>()
  if (!data) return EMPTY_CONTEXT
  return {
    subject: data.subject ?? null,
    chapterId: data.lessons?.chapter_id ?? null,
  }
}

/**
 * Toutes les jauges de l'élève, indexées par id de boss. `null` quand la
 * migration 212 n'est pas passée — et c'est une distinction qui compte : une
 * carte vide veut dire « personne n'a encore commencé à traquer », tandis que
 * `null` veut dire « le système n'existe pas ». Afficher des jauges qui ne
 * monteront jamais serait un mensonge poli.
 */
export async function fetchGauges(
  supabase: SupabaseClient,
  userId: string,
): Promise<Map<string, TraqueGauge> | null> {
  // `day_key` (212) : le jour du dernier crédit — la jauge repart de zéro
  // chaque nuit (576), le client doit savoir si les points lus sont d'aujourd'hui.
  const BASE = 'boss_id, points, chapters, victories, debusque_at, day_key'
  const read = (columns: string) =>
    supabase
      .from('boss_gauges')
      .select(columns)
      .eq('user_id', userId)
      .returns<Record<string, unknown>[]>()

  // `attempts` arrive avec la 213. Tant qu'elle n'est pas exécutée, la colonne
  // n'existe pas et la lecture échouerait : on relit sans elle plutôt que de
  // faire disparaître toute la traque pour un compteur d'affichage.
  let { data, error } = await read(`${BASE}, attempts`)
  if (error) ({ data, error } = await read(BASE))
  if (error) return null
  if (!data) return new Map()
  const out = new Map<string, TraqueGauge>()
  for (const row of data) {
    const g = normalizeGauge(row)
    if (g) out.set(g.bossId, g)
  }
  return out
}

/**
 * La carte du gardien d'UNE matière — celle de sa page.
 *
 * Distincte de `fetchTraqueBoard` sur un point : le plateau de l'arène ÉCARTE
 * les matières qui retombent sur Nox (le filet de sécurité), pour ne pas
 * afficher dix fois la même carte. Ici on veut la carte de CETTE matière quoi
 * qu'il arrive : sa page montre déjà son gardien, et un dossier sans écusson
 * pendant que le voisin en a un se lirait comme un bug.
 *
 * Renvoie null quand les jauges sont illisibles (migration 212 pas exécutée,
 * visiteur) : la page matière n'affiche alors pas d'écusson, et le billet du
 * gardien garde sa forme d'avant. Rien ne casse.
 */
export async function fetchGardienCard(
  supabase: SupabaseClient,
  userId: string,
  subject: { name: string; slug: string },
  dayKey: string = toDayKey(new Date()),
  nowMs: number = Date.now(),
): Promise<TraqueCard | null> {
  const gauges = await fetchGauges(supabase, userId)
  if (gauges === null) return null
  const boss = bossForSubject(subject.name)
  return traqueCard(
    gauges.get(boss.id) ?? emptyGauge(boss.id),
    boss,
    subject.name,
    dayKey,
    nowMs,
    subject.slug,
  )
}

/**
 * LES GARDIENS SORTIS, par slug de matière → nom du boss.
 *
 * ⚠️ CE N'EST PAS `buildTraqueBoard`, ET C'EST TOUT L'ENJEU. Le plateau de
 * l'arène compose une carte par GARDIEN : il écarte les matières qui retombent
 * sur Nox (le filet de sécurité) et n'en garde qu'une par boss, pour ne pas
 * afficher dix fois la même carte. Deux règles justes là-bas, fausses ici :
 *
 *   · une matière sous Nox n'aurait JAMAIS son dossier en alerte, alors que sa
 *     propre page lui montre bien un gardien (cf. `fetchGardienCard`, qui a
 *     déjà tranché ce point : « un dossier sans écusson pendant que le voisin
 *     en a un se lirait comme un bug ») ;
 *   · deux matières qui PARTAGENT un boss (Physique et Chimie) n'en verraient
 *     qu'une s'allumer — alors que la jauge est commune et que réviser l'une ou
 *     l'autre la nourrit.
 *
 * On raisonne donc matière par matière, exactement comme la page d'une matière.
 * Pur : aucune requête, les jauges sont déjà lues.
 */
export type GardienSorti = {
  /** Nom du gardien (« Big Ben »). */
  boss: string
  /**
   * Fin de la fenêtre d'une heure, en ms epoch.
   *
   * Rendue au client PLUTÔT QUE le temps restant : un « il reste 38 min »
   * calculé au rendu serveur se périme à la seconde suivante. Le client repart
   * de cette borne et l'égrène lui-même — même geste que la bannière de
   * l'arène (`TraqueCard.endsAt`).
   */
  endsAt: number
}

export function gardiensSortis(
  gauges: Map<string, TraqueGauge> | null,
  subjects: readonly { name: string; slug: string }[],
  nowMs: number = Date.now(),
): Record<string, GardienSorti> {
  const out: Record<string, GardienSorti> = {}
  if (gauges === null) return out
  for (const { name, slug } of subjects) {
    const boss = bossForSubject(name)
    const gauge = gauges.get(boss.id) ?? emptyGauge(boss.id)
    if (gaugeStatus(gauge, nowMs) !== 'debusque') continue
    const fin = windowEndMs(gauge)
    if (fin === null) continue
    out[slug] = { boss: boss.name, endsAt: fin }
  }
  return out
}

/**
 * La feuille Boss, prête à afficher : une carte par matière suivie par l'élève,
 * triée (ce qui se joue maintenant d'abord). Les matières sans gardien
 * identifiable retombent sur Nox — on les écarte plutôt que d'afficher dix
 * fois la même carte.
 */
export async function fetchTraqueBoard(
  supabase: SupabaseClient,
  userId: string,
  subjects: readonly { name: string; slug: string }[],
  dayKey: string = toDayKey(new Date()),
  nowMs: number = Date.now(),
): Promise<TraqueCard[]> {
  return buildTraqueBoard(
    await fetchGauges(supabase, userId),
    subjects,
    dayKey,
    nowMs,
  )
}

/** Le plateau, ou [] tant que la migration 212 n'a pas été exécutée. */

/**
 * La composition seule, sans requête : l'arène lit déjà les jauges dans sa
 * première vague (elles ne dépendent pas de la classe), et son catalogue de
 * matières est servi par le cache. Rien ne justifierait une vague de plus.
 */
export function buildTraqueBoard(
  gauges: Map<string, TraqueGauge> | null,
  subjects: readonly { name: string; slug: string }[],
  dayKey: string = toDayKey(new Date()),
  nowMs: number = Date.now(),
): TraqueCard[] {
  if (gauges === null) return []

  // Une matière par gardien : deux matières qui partagent un boss (Physique et
  // Chimie) ne doivent pas produire deux cartes concurrentes sur la même jauge.
  type Entry = { boss: Boss; name: string; slug: string }
  const byBoss = new Map<string, Entry>()
  for (const { name, slug } of subjects) {
    const boss = bossForSubject(name)
    if (boss.id === 'nox') continue // filet de sécurité, pas une matière
    if (!byBoss.has(boss.id)) byBoss.set(boss.id, { boss, name, slug })
  }

  // Une jauge déjà entamée sur un gardien absent de la sélection reste visible :
  // l'élève a travaillé cette matière, sa traque ne doit pas disparaître.
  for (const [bossId] of gauges) {
    if (byBoss.has(bossId)) continue
    const boss = bossById(bossId)
    if (boss) byBoss.set(bossId, { boss, name: boss.epithet, slug: '' })
  }

  return sortCards(
    [...byBoss.values()].map(({ boss, name, slug }) =>
      traqueCard(
        gauges.get(boss.id) ?? emptyGauge(boss.id),
        boss,
        name,
        dayKey,
        nowMs,
        slug,
      ),
    ),
  )
}
