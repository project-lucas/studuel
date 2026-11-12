import { redirect } from 'next/navigation'
import { contentLevelFor } from '@/lib/grades'
import DuelCourse from '@/components/duel/DuelCourse'
import { SALONS } from '@/lib/jeux/catalog'
import {
  MIN_PROGRAMME_QUESTIONS,
  orderQuizzesByWeakness,
  programmeSlug,
  subjectFromProgrammeSlug,
} from '@/lib/jeux/programme'
import { preparerPoolPvp, toModeQuestions, type QuickQuestionRow } from '@/lib/defi/quick-pool'
import { MATIERES_SUP } from '@/lib/superieur/cursus'
import { getChapterMastery } from '@/lib/mastery-server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { drawSubjectSession } from '@/lib/questions/server-draw'
import { subjectTotal, type GameTrophyRow } from '@/lib/trophy-road'
import { normalizeAvatarConfig } from '@/lib/avatar'
import { toDayKey } from '@/lib/streak'
import { COURSE_QUESTION_BUFFER } from '@/lib/duel/course'
import { botOpponent, type Opponent } from '@/lib/duel/opponent'
import { chooseOpponent, fetchReplayCandidates } from '@/lib/duel/opponent-server'
import type { ModeQuestion } from '@/lib/defi-modes'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { herosDuPortrait, herosDuRival } from '@/lib/combat/combattants'
import { lireEchelonDuRival, lireMaPlace } from '@/lib/ligue-server'
import { rangDeCombat } from '@/lib/ligue-place'
import { QUESTIONS_DEMO } from '@/app/dev/duel-heros/questions'

export const metadata = { title: 'Duel classé — Studuel' }
export const dynamic = 'force-dynamic'

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Route /defi/programme/[matiere] — LE DUEL CLASSÉ d'une matière, devenu une
 * COURSE (components/duel). C'est ce que lance le bouton DUEL de l'arène.
 *
 * La page décide trois choses, et rien d'autre :
 *   1. LES QUESTIONS — celles du programme de la classe, servies par le moteur
 *      de sélection (60 % d'échues, 30 % d'inédites, fenêtre anti-répétition),
 *      avec le classement par faiblesse de chapitre en repli tant que la 239
 *      n'est pas passée. Une course consomme jusqu'à trente questions.
 *   2. L'ADVERSAIRE — un vrai élève du même niveau, à portée de trophées, dont
 *      on rejoue la course (migration 351) ; sinon un robot du banc, marqué
 *      comme tel. `?vs=` demande la revanche contre le même, `?sans=` écarte le
 *      robot d'avant.
 *   3. LA GRAINE — elle change à chaque `?n=`, donc la question dorée, l'ordre
 *      et le rival aussi. Deux courses ne se ressemblent jamais.
 *
 * Sous `MIN_PROGRAMME_QUESTIONS`, on renvoie à l'arène : un trophée gagné sur
 * une banque trop courte ne mesure plus rien.
 */
export default async function ProgrammePage({
  params,
  searchParams,
}: {
  params: Promise<{ matiere: string }>
  searchParams: Promise<{ n?: string; vs?: string; sans?: string }>
}) {
  const [{ matiere }, { n, vs, sans }] = await Promise.all([params, searchParams])
  const wantedSlug = programmeSlug(matiere)
  const subject =
    subjectFromProgrammeSlug(matiere) ??
    (wantedSlug === 'philosophie' ? 'Philosophie' : null) ??
    MATIERES_SUP.find((m) => m.slug === wantedSlug)?.nom ??
    null
  if (!subject) redirect('/defi')

  const [supabase, user] = await Promise.all([createClient(), getCurrentUser()])

  const wanted = programmeSlug(subject)
  const round = Number.isFinite(Number(n)) ? Math.max(0, Math.floor(Number(n))) : 0
  const today = toDayKey(new Date())
  // La graine : un élève (ou visiteur), une matière, un jour, un tour. Le tour
  // change à chaque « Revanche » ou « Nouvel adversaire » (?n=), donc la course entière.
  const seed = `${user?.id ?? 'visiteur'}#${wanted}#${today}#${round}`

  // TOUT EN PARALLÈLE, CHAÎNÉ SUR CE DONT ÇA DÉPEND (19/09/2026). La page
  // enchaînait cinq vagues avant de rendre la course : profil, puis quiz +
  // trophées + tirage, puis états, puis questions, puis l'adversaire. Or
  // l'adversaire ne dépend que de mes trophées et de mon prénom, le tirage que
  // de ma classe : chacun part dès que SA donnée arrive.
  const profileP: Promise<{
    data: { grade_level: string | null; full_name: string | null; avatar: unknown } | null
    error: { message: string } | null
  }> = user
    ? Promise.resolve(
        supabase
          .from('profiles')
          .select('grade_level, full_name, avatar')
          .eq('id', user.id)
          .maybeSingle(),
      )
    : Promise.resolve({ data: null, error: null })
  const myTrophiesP: Promise<number> = user
    ? Promise.resolve(
        supabase
          .from('game_trophies')
          .select('subject_slug, game_id, trophies')
          .eq('user_id', user.id)
          .then(({ data, error }) => {
            if (error) return 0
            const rows: GameTrophyRow[] = (Array.isArray(data) ? data : []).flatMap((row) => {
              const value = Number(row?.trophies)
              if (!row?.subject_slug || !row?.game_id || !Number.isFinite(value)) return []
              return [{ subject: String(row.subject_slug), gameId: String(row.game_id), trophies: value }]
            })
            return subjectTotal(rows, wanted)
          }),
      )
    : Promise.resolve(0)
  const opponentP = Promise.all([profileP, myTrophiesP]).then(([{ data: profile }, myTrophies]) =>
    resolveOpponent({
      supabase,
      wanted,
      myTrophies,
      seed,
      myName: profile?.full_name ?? null,
      vs,
      sans,
    }),
  )
  // Le tirage du moteur, puis les questions tirées — dès que la classe est connue.
  const engineP = profileP.then(async ({ data: profile }): Promise<ModeQuestion[]> => {
    if (!user) return []
    const niveau = profile?.grade_level ?? '3e'
    const drawn = await drawSubjectSession({
      supabase,
      userId: user.id,
      subjectSlug: wanted,
      level: niveau,
      count: COURSE_QUESTION_BUFFER,
    })
    if (drawn.length < MIN_PROGRAMME_QUESTIONS) return []
    const { data: engineRows } = await supabase
      .from('quiz_questions')
      .select('id, quiz_id, question, kind, options, correct_index, explanation')
      .in('id', drawn.map((ref) => ref.questionId))
      .returns<QuickQuestionRow[]>()
    // `.in()` rend les lignes dans un ordre arbitraire : on rejoue l'ordre du
    // moteur, sinon le mélange qui empêche de lire les buckets serait perdu.
    const parId = new Map((engineRows ?? []).map((row) => [row.id, row]))
    return toModeQuestions(
      drawn.flatMap((ref) => {
        const row = parId.get(ref.questionId)
        return row ? [row] : []
      }),
      () => subject,
    )
  })
  // Rien ne reste en l'air si la page s'arrête avant de les attendre.
  opponentP.catch(() => {})
  engineP.catch(() => {})

  // LES RANGS DES DEUX COMBATTANTS (12/11/2026) : ma division de ligue, et
  // celle du rival — un élève rejoué a la sienne (562), un robot est réglé sur moi.
  const maPlaceP = user ? lireMaPlace(supabase) : Promise.resolve(null)
  const echelonRivalP = opponentP.then((op) =>
    op.kind === 'replay' ? lireEchelonDuRival(supabase, op.replayId) : null,
  )
  maPlaceP.catch(() => {})
  echelonRivalP.catch(() => {})

  const [{ data: profile }, myTrophies, enginePool, maPlace] = await Promise.all([
    profileP,
    myTrophiesP,
    engineP,
    maPlaceP,
  ])
  const grade = profile?.grade_level || '3e'

  // ------------------------------------------------------------ LES QUESTIONS
  let pool: ModeQuestion[] = enginePool

  // LE REPLI, tant que la 239 n'est pas passée (ou pour un visiteur) :
  // lecture des quiz de la matière au niveau de l'élève (ou tous niveaux si vide).
  if (pool.length < MIN_PROGRAMME_QUESTIONS) {
    const { data: allQuizzes } = await supabase
      .from('quizzes')
      .select('id, subject, lesson_id')
      .eq('grade_level', contentLevelFor(grade))
    let quizzes = (allQuizzes ?? []).filter(
      (q) => programmeSlug(String(q.subject ?? '')) === wanted,
    )
    if (quizzes.length === 0) {
      const { data: anyGradeQuizzes } = await supabase
        .from('quizzes')
        .select('id, subject, lesson_id')
        .limit(80)
      quizzes = (anyGradeQuizzes ?? []).filter(
        (q) => programmeSlug(String(q.subject ?? '')) === wanted,
      )
    }
    if (quizzes.length > 0) {
      const lessonIds = quizzes.map((q) => q.lesson_id).filter((id): id is string => !!id)
      const [mastery, { data: lessons }] = await Promise.all([
        user ? getChapterMastery(supabase, user.id) : Promise.resolve(new Map()),
        lessonIds.length > 0
          ? supabase.from('lessons').select('id, chapter_id').in('id', lessonIds)
          : Promise.resolve({ data: null }),
      ])
      const chapterByLesson = new Map<string, string>()
      for (const lesson of lessons ?? []) {
        chapterByLesson.set(String(lesson.id), String(lesson.chapter_id))
      }
      const ordered = orderQuizzesByWeakness(
        shuffle(quizzes),
        chapterByLesson,
        (chapterId) => mastery.get(chapterId)?.value,
      )
      const picked = ordered.slice(0, Math.max(8, Math.ceil(COURSE_QUESTION_BUFFER / 4)))
      const { data: fallbackRows } = await supabase
        .from('quiz_questions')
        .select('id, quiz_id, question, kind, options, correct_index, explanation')
        .in('quiz_id', picked.map((q) => q.id))
        .returns<QuickQuestionRow[]>()
      const rankOfQuiz = new Map(picked.map((q, index) => [q.id, index]))
      const sortedRows = shuffle(fallbackRows ?? [])
        .map((row, index) => ({
          row,
          index,
          rank: rankOfQuiz.get(row.quiz_id) ?? Number.MAX_SAFE_INTEGER,
        }))
        .sort((a, b) => a.rank - b.rank || a.index - b.index)
        .map((entry) => entry.row)
      pool = toModeQuestions(sortedRows, () => subject).slice(0, COURSE_QUESTION_BUFFER)
    }
  }
  // Calibrage PvP : on écarte les énoncés-fleuves ou les options trop longues
  // qui poussaient à répondre au hasard, et on complète avec la banque PvP
  // réflexive calibrée au niveau exact de l'élève (6e → Tle & Supérieur).
  pool = preparerPoolPvp(pool, {
    subject,
    grade,
    targetCount: COURSE_QUESTION_BUFFER,
    seed,
  })
  if (pool.length < MIN_PROGRAMME_QUESTIONS) {
    pool = shuffle(QUESTIONS_DEMO).map((q) => ({ ...q, subject }))
  }

  // ------------------------------------------------------------ L'ADVERSAIRE
  const opponent = await opponentP
  const monEchelon = maPlace?.echelon ?? null
  const echelonRival = opponent.kind === 'bot' ? monEchelon : await echelonRivalP.catch(() => null)

  const emoji = SALONS.find((s) => s.subject === subject)?.emoji ?? '📘'
  const firstName = (profile?.full_name ?? '').trim().split(' ')[0] || 'Toi'
  const base = `/defi/programme/${wanted}`
  const revancheVs = opponent.kind === 'bot' ? `bot:${opponent.botId}` : `replay:${opponent.replayId}`

  // LE COMBAT DES HÉROS : mon héros est celui de mon portrait ; un élève
  // rejoué garde le sien, un robot en reçoit un fixe (sa graine = son id).
  const monAvatar = normalizeAvatarConfig(profile?.avatar)
  const monHeros = herosDuPortrait(monAvatar.portrait)
  const rival = opponent.identity
  const heros = {
    moi: {
      heros: monHeros,
      joueur: { nom: firstName, photo: avatarAffiche(monAvatar, 160), ...rangDeCombat(monEchelon) },
    },
    rival: {
      heros: herosDuRival(rival.avatar.portrait, revancheVs, monHeros),
      joueur: {
        nom: rival.name,
        photo: avatarAffiche(rival.avatar, 160),
        ...rangDeCombat(echelonRival),
      },
    },
  }

  return (
    <DuelCourse
      pool={pool.slice(0, COURSE_QUESTION_BUFFER)}
      subject={subject}
      subjectSlug={wanted}
      subjectEmoji={emoji}
      seed={seed}
      opponent={opponent}
      heros={heros}
      me={{
        name: firstName,
        avatar: monAvatar,
        trophies: myTrophies,
      }}
      hrefs={{
        revanche: `${base}?n=${round + 1}&vs=${encodeURIComponent(revancheVs)}`,
        // « Nouvel adversaire » écarte celui qu'on vient d'affronter, robot OU
        // élève — sans quoi l'appariement rendait le même replay.
        nouveau: `${base}?n=${round + 1}&sans=${encodeURIComponent(revancheVs)}`,
        arene: '/defi',
      }}
    />
  )
}

// L'adversaire de la course. La REVANCHE (`?vs=`) rend le même rival — le
// robot par son id, le replay par le sien s'il est toujours à portée du
// vivier ; sinon on retombe sur l'appariement normal, qui préfère toujours un
// vrai élève et écarte le robot d'avant (`?sans=`).
async function resolveOpponent(input: {
  supabase: Awaited<ReturnType<typeof createClient>>
  wanted: string
  myTrophies: number
  seed: string
  myName: string | null
  vs?: string
  sans?: string
}): Promise<Opponent> {
  const { supabase, wanted, myTrophies, seed, myName, vs, sans } = input
  // `sans` : « bot:<id> » ou « replay:<id> » ; un id nu (liens d'avant) = un robot.
  const lastReplayId = sans?.startsWith('replay:') ? sans.slice(7) : null
  const lastBotId = sans?.startsWith('bot:') ? sans.slice(4) : lastReplayId ? null : (sans ?? null)
  if (vs?.startsWith('bot:')) {
    const bot = botOpponent(vs.slice(4), myTrophies)
    if (bot) return bot
  }
  if (vs?.startsWith('replay:')) {
    const id = vs.slice(7)
    const candidates = await fetchReplayCandidates(supabase, wanted)
    const found = candidates.find((c) => c.replayId === id)
    if (found) {
      return {
        kind: 'replay',
        replayId: found.replayId,
        version: found.version,
        steps: found.steps,
        range: Math.abs(found.trophies - myTrophies) <= 150 ? 150 : null,
        identity: {
          name: found.name,
          avatar: normalizeAvatarConfig(found.avatar),
          trophies: found.trophies,
          isBot: false,
          tagline: 'A vraiment joué cette matière',
        },
      }
    }
  }
  return chooseOpponent({
    supabase,
    subjectSlug: wanted,
    myTrophies,
    seed,
    myName,
    lastBotId,
    lastReplayId,
  })
}
