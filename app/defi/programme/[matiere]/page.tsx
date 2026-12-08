import { redirect } from 'next/navigation'
import DuelCourse from '@/components/duel/DuelCourse'
import { SALONS } from '@/lib/jeux/catalog'
import { programmeSlug, subjectFromProgrammeSlug } from '@/lib/jeux/programme'
import { getSubjectsCached } from '@/lib/catalog'
import { questionsDuDuel } from '@/lib/duel/pool-server'
import { MATIERES_SUP } from '@/lib/superieur/cursus'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { subjectTotal, type GameTrophyRow } from '@/lib/trophy-road'
import { normalizeAvatarConfig } from '@/lib/avatar'
import { toDayKey } from '@/lib/streak'
import { graineALAllure } from '@/lib/duel/allure'
import { COURSE_QUESTION_BUFFER } from '@/lib/duel/course'
import { botOpponent, type Opponent } from '@/lib/duel/opponent'
import { chooseOpponent, fetchReplayCandidates } from '@/lib/duel/opponent-server'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { herosDuPortrait, herosDuRival } from '@/lib/combat/combattants'
import { lireEchelonDuRival, lireMaPlace } from '@/lib/ligue-server'
import { rangDeCombat } from '@/lib/ligue-place'

export const metadata = { title: 'Duel classé — Studuel' }
export const dynamic = 'force-dynamic'

/** En dessous, la course reposerait les mêmes questions à chaque manche. */
const MIN_QUESTIONS = 8

/**
 * Route /defi/programme/[matiere] — LE DUEL CLASSÉ d'une matière, devenu une
 * COURSE (components/duel). C'est ce que lance le bouton DUEL de l'arène.
 *
 * La page décide trois choses, et rien d'autre :
 *   1. LES QUESTIONS — celles de la matière, à la classe de l'élève, jamais vues
 *      d'abord (lib/duel/pool) ; en maths, du calcul mental tiré à chaque course.
 *   2. L'ADVERSAIRE — un vrai élève du même niveau, à portée de trophées, dont
 *      on rejoue la course (migration 351) ; sinon un robot du banc, marqué
 *      comme tel. `?vs=` demande la revanche contre le même, `?sans=` écarte le
 *      robot d'avant.
 *   3. LA GRAINE — elle change à chaque `?n=`, donc la question dorée, l'ordre
 *      et le rival aussi. Deux courses ne se ressemblent jamais.
 *
 * Sous `MIN_QUESTIONS`, on renvoie à l'arène : jamais une autre matière à la place.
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
    MATIERES_SUP.find((m) => m.slug === wantedSlug)?.nom ??
    (await getSubjectsCached()).find((m) => m.slug === wantedSlug)?.name ??
    null
  if (!subject) redirect('/defi')

  const [supabase, user] = await Promise.all([createClient(), getCurrentUser()])

  // Le slug du contenu : celui de l'adresse, sauf pour une matière nommée autrement.
  const wanted = subjectFromProgrammeSlug(matiere) ? programmeSlug(subject) : wantedSlug
  const round = Number.isFinite(Number(n)) ? Math.max(0, Math.floor(Number(n))) : 0
  const today = toDayKey(new Date())
  // La graine : un élève (ou visiteur), une matière, un jour, un tour. Le tour
  // change à chaque « Revanche » ou « Nouvel adversaire » (?n=), donc la course entière.
  const graine = `${user?.id ?? 'visiteur'}#${wanted}#${today}#${round}`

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
      seed: graine,
      myName: profile?.full_name ?? null,
      vs,
      sans,
    }),
  )
  // Les questions, dès que la classe est connue.
  const poolP = profileP.then(({ data: profile }) =>
    questionsDuDuel({
      supabase,
      userId: user?.id ?? null,
      slug: wanted,
      matiere: subject,
      classe: profile?.grade_level || '3e',
      count: COURSE_QUESTION_BUFFER,
      seed: graine,
    }),
  )
  // Rien ne reste en l'air si la page s'arrête avant de les attendre.
  opponentP.catch(() => {})
  poolP.catch(() => {})

  // LES RANGS DES DEUX COMBATTANTS (12/11/2026) : ma division de ligue, et
  // celle du rival — un élève rejoué a la sienne (562), un robot est réglé sur moi.
  const maPlaceP = user ? lireMaPlace(supabase) : Promise.resolve(null)
  const echelonRivalP = opponentP.then((op) =>
    op.kind === 'replay' ? lireEchelonDuRival(supabase, op.replayId) : null,
  )
  maPlaceP.catch(() => {})
  echelonRivalP.catch(() => {})

  const [{ data: profile }, myTrophies, pool, maPlace] = await Promise.all([
    profileP,
    myTrophiesP,
    poolP,
    maPlaceP,
  ])
  if (pool.length < MIN_QUESTIONS) redirect('/defi')

  // Au primaire, le robot est ralenti : l'allure voyage dans la graine (lib/duel/allure).
  const seed = graineALAllure(graine, profile?.grade_level)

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
      pool={pool}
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
