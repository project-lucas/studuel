'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { gameSfx, duelSfx, sfx, buzz } from '@/lib/sounds'
import { nowMs, type ModeQuestion } from '@/lib/defi-modes'
import type { ReviewAnswer } from '@/lib/srs'
import {
  COURSE_MAX_MS,
  courseOutcome,
  fillRatio,
  goldenIndex,
  hasReachedGoal,
  isSprint,
  overtake,
  pointsForAnswer,
  type Camp,
  type CourseOutcome,
  type CourseStats,
} from '@/lib/duel/course'
import {
  rivalFinal,
  rivalScoreAtEnd,
  rivalStateAt,
  type RivalEvent,
  type RivalSnapshot,
  type RivalTimeline,
} from '@/lib/duel/rival'
import { heartbeatIntervalMs } from '@/lib/duel/audio'
import {
  bulleRival,
  commentaire,
  rivalParle,
  type Commentaire,
  type RivalMood,
} from '@/lib/duel/commentaire'
import { stepsFromEvents } from '@/lib/duel/replay'
import { ETOURDI_MS, SUPER_DEGATS, SUPER_SERIE, etourdir } from '@/lib/duel/super'
import { opponentTemperament, opponentTimeline, type Opponent } from '@/lib/duel/opponent'
import type {
  DuelCourseInput,
  DuelCourseOutcome,
  OpponentClaim,
} from '@/lib/duel/fin-course'
import { envoyerAvecRelances, posterJson } from '@/lib/duel/envoi'
import { marquerCoursePassee } from '@/lib/apres-course'
import { noterVues } from '@/lib/duel/vues'

/** La route qui enregistre la fin d'une course (cf. app/api/duel/fin). */
const ROUTE_FIN = '/api/duel/fin'

/** Un identifiant de course, tiré au départ (navigateurs anciens compris). */
function nouvelIdCourse(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  const hex = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16))
  hex[12] = '4'
  hex[16] = ((parseInt(hex[16], 16) & 0x3) | 0x8).toString(16)
  const s = hex.join('')
  return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`
}

// -----------------------------------------------------------------------------
// LE MOTEUR REACT DE LA COURSE — l'horloge, le rival rejoué, les événements.
//
// Tout ce qui est RÈGLE vit dans lib/duel (pur) ; ce hook ne fait que tenir le
// temps et relier : à chaque tic, il lit où en est le rival, compare à l'instant
// d'avant, et en tire les sons, les bulles et les bandeaux. Les composants ne
// font qu'afficher ce qu'il rend.
//
// Les cadences sont celles de l'écran de duel existant : un tic à 100 ms (la
// barre du rival glisse sans réveiller le téléphone 60 fois par seconde), et
// l'arrière-plan est MESURÉ, jamais deviné — cf. le commentaire de Duel90Mode.
// -----------------------------------------------------------------------------

export type Phase = 'vs' | 'countdown' | 'playing' | 'finish' | 'result'

export const VS_MS = 2400
export const COUNTDOWN_STEP_MS = 700
export const TICK_MS = 100
/** Délai avant la question suivante — le même que la révélation du rival. */
export const NEXT_QUESTION_MS = 650
/** Le gel de l'arrivée : la barre pleine se regarde avant le verdict. */
export const FINISH_FREEZE_MS = 1500
export const FLOATER_MS = 900
export const BANDEAU_MS = 1600
export const BULLE_MS = 1500
export const LAST_SECONDS = 10

export type MeState = {
  score: number
  combo: number
  bestCombo: number
  correct: number
  answered: number
  goalAtMs: number | null
}

export type Bulle = { id: number; texte: string; humeur: 'juste' | 'faux' | 'parle' }

export type CourseView = {
  phase: Phase
  count: number
  msLeft: number
  elapsedMs: number
  me: MeState
  rival: RivalSnapshot
  /** Le score du rival à l'arrêt de la course (écran de fin). */
  rivalEndScore: number
  question: ModeQuestion | null
  qIndex: number
  golden: boolean
  selected: number | null
  revealed: boolean
  floater: { id: number; points: number } | null
  bandeau: { id: number; commentaire: Commentaire } | null
  bulle: Bulle | null
  sprint: boolean
  /** Le couloir qui vient de prendre la tête. */
  flash: Camp | null
  /** Compteur de secousses (une erreur = +1) : sert de clé d'animation. */
  shake: number
  outcome: CourseOutcome | null
  server: DuelCourseOutcome | null
  recorded: boolean
  /** L'envoi a échoué après ses relances : rien n'est écrit, l'élève peut réessayer. */
  envoiEchoue: boolean
  /** Renvoie la même course (même identifiant : jamais payée deux fois). */
  reessayer: () => void
  answer: (index: number) => void
  /** LE SUPER (12/11/2026, lib/duel/super) : chargé par trois bonnes réponses d'affilée. */
  superPret: boolean
  /** Combien de supers j'ai lancés (clé d'animation du coup). */
  supers: number
  /** Jusqu'à quand (horloge de la course, ms) le rival est étourdi ; null sinon. */
  etourdiJusqua: number | null
  /** Lance le super : dégâts, et le rival étourdi ETOURDI_MS. */
  lancerSuper: () => void
}

export function useCourse(input: {
  pool: ModeQuestion[]
  subjectSlug: string
  seed: string
  opponent: Opponent
}): CourseView {
  const { pool, subjectSlug, seed, opponent } = input

  // La course sonne CUIVRE — la fanfare, le seul timbre qui dise « compétition ».
  const audio = useMemo(() => gameSfx('cuivre'), [])
  const duel = useMemo(() => duelSfx(), [])
  const timelineBase = useMemo<RivalTimeline>(
    () => opponentTimeline(opponent, seed) ?? { events: [], finalScore: 0, goalAtMs: null },
    [opponent, seed],
  )
  // Mes supers lancés : chacun repousse les frappes à venir du rival (étourdi).
  const [supersLances, setSupersLances] = useState<number[]>([])
  const timeline = useMemo(() => etourdir(timelineBase, supersLances), [timelineBase, supersLances])
  const temperament = useMemo(() => opponentTemperament(opponent), [opponent])
  const golden = useMemo(() => goldenIndex(seed), [seed])

  const [phase, setPhase] = useState<Phase>('vs')
  const [count, setCount] = useState(3)
  const [msLeft, setMsLeft] = useState(COURSE_MAX_MS)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [me, setMe] = useState<MeState>({
    score: 0,
    combo: 0,
    bestCombo: 0,
    correct: 0,
    answered: 0,
    goalAtMs: null,
  })
  const [rival, setRival] = useState<RivalSnapshot>(() => rivalStateAt(timeline, 0))
  const [qIndex, setQIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [floater, setFloater] = useState<{ id: number; points: number } | null>(null)
  const [bandeau, setBandeau] = useState<{ id: number; commentaire: Commentaire } | null>(null)
  const [bulle, setBulle] = useState<Bulle | null>(null)
  const [sprint, setSprint] = useState(false)
  // Le couloir qui vient de prendre la tête s'allume ; la carte tremble sur une erreur.
  const [flash, setFlash] = useState<{ id: number; camp: Camp } | null>(null)
  const [shake, setShake] = useState(0)
  const [outcome, setOutcome] = useState<CourseOutcome | null>(null)
  const [server, setServer] = useState<DuelCourseOutcome | null>(null)
  const [recorded, setRecorded] = useState(false)
  const [envoiEchoue, setEnvoiEchoue] = useState(false)
  const [superPret, setSuperPret] = useState(false)
  const [etourdiJusqua, setEtourdiJusqua] = useState<number | null>(null)
  const superPretRef = useRef(false)
  const supersRef = useRef<number[]>([])
  // L'identifiant de CETTE course : il suit l'envoi et ses relances.
  const [courseId] = useState(nouvelIdCourse)
  // Le dernier envoi préparé, gardé pour « Réessayer ».
  const envoiRef = useRef<DuelCourseInput | null>(null)

  // Miroirs synchrones : les callbacks d'horloge ne voient pas les states frais.
  const meRef = useRef<MeState>(me)
  const rivalRef = useRef<RivalSnapshot>(rival)
  const startedAtRef = useRef(0)
  const shownAtRef = useRef(0)
  const finishedRef = useRef(false)
  const lockRef = useRef(false)
  const eventsRef = useRef<RivalEvent[]>([])
  const answersRef = useRef<ReviewAnswer[]>([])
  const idRef = useRef(0)
  const sprintRef = useRef(false)
  const lastSecondRef = useRef<number>(Number.POSITIVE_INFINITY)
  const bulleCountRef = useRef<Record<RivalMood, number>>({
    marque: 0,
    rate: 0,
    double: 0,
    'double-par': 0,
    serie: 0,
    arrivee: 0,
  })
  const timersRef = useRef<number[]>([])

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
    return id
  }, [])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      for (const id of timers) window.clearTimeout(id)
    }
  }, [])

  const nextId = () => {
    idRef.current += 1
    return idRef.current
  }

  const showBandeau = useCallback(
    (c: Commentaire) => {
      const id = nextId()
      setBandeau({ id, commentaire: c })
      later(() => setBandeau((b) => (b?.id === id ? null : b)), BANDEAU_MS)
    },
    [later],
  )

  const showBulle = useCallback(
    (texte: string, humeur: Bulle['humeur']) => {
      const id = nextId()
      setBulle({ id, texte, humeur })
      later(() => setBulle((b) => (b?.id === id ? null : b)), BULLE_MS)
    },
    [later],
  )

  const showFlash = useCallback(
    (camp: Camp) => {
      const id = nextId()
      setFlash({ id, camp })
      later(() => setFlash((f) => (f?.id === id ? null : f)), 750)
    },
    [later],
  )

  const rivalSays = useCallback(
    (mood: RivalMood) => {
      const n = bulleCountRef.current[mood]
      bulleCountRef.current[mood] = n + 1
      if (!rivalParle(mood, n)) return false
      showBulle(bulleRival(seed, temperament, mood, n), 'parle')
      return true
    },
    [seed, temperament, showBulle],
  )

  const rivalName = opponent.identity.name

  // L'envoi de la fin, patient (délai maximal, deux relances) et rejouable.
  const envoyer = useCallback(() => {
    const corps = envoiRef.current
    if (!corps) return
    setEnvoiEchoue(false)
    setRecorded(false)
    envoyerAvecRelances((signal) => posterJson<DuelCourseOutcome>(ROUTE_FIN, corps, signal))
      .then((o) => {
        setServer(o)
        setRecorded(true)
        // L'arène et les onglets se relisent en sortant de la course.
        marquerCoursePassee()
      })
      .catch(() => {
        setServer(null)
        setRecorded(true)
        setEnvoiEchoue(true)
      })
  }, [])

  // ------------------------------------------------------------------ l'arrivée
  const finish = useCallback(
    (meGoalAtMs: number | null) => {
      if (finishedRef.current) return
      finishedRef.current = true
      lockRef.current = true

      const mine = { ...meRef.current, goalAtMs: meGoalAtMs }
      meRef.current = mine
      setMe(mine)
      // Le rival tel que mes supers l'ont laissé (lu au ref : un super qui
      // termine la course vient de changer la frise).
      const theirs = rivalFinal(etourdir(timelineBase, supersRef.current))
      const verdict = courseOutcome({ score: mine.score, goalAtMs: mine.goalAtMs }, theirs)
      setOutcome(verdict)
      setPhase('finish')
      duel.finish(verdict !== 'loss')
      if (verdict === 'loss') audio.lose()
      later(() => setPhase('result'), FINISH_FREEZE_MS)

      const stats: CourseStats = {
        score: mine.score,
        correct: mine.correct,
        answered: mine.answered,
        bestCombo: mine.bestCombo,
        goalAtMs: mine.goalAtMs,
      }
      const claim: OpponentClaim =
        opponent.kind === 'bot'
          ? { kind: 'bot', botId: opponent.botId, trophiesRef: opponent.trophiesRef }
          : { kind: 'replay', replayId: opponent.replayId, version: opponent.version ?? null }
      envoiRef.current = {
        courseId,
        subjectSlug,
        seed,
        opponent: claim,
        stats,
        steps: stepsFromEvents(eventsRef.current),
        answers: answersRef.current,
        supers: supersRef.current,
      }
      envoyer()
    },
    [audio, duel, later, opponent, seed, subjectSlug, timelineBase, courseId, envoyer],
  )

  // ------------------------------------------------------------- l'écran VS
  useEffect(() => {
    if (phase !== 'vs') return
    duel.vs()
    const id = window.setTimeout(() => {
      setCount(3)
      setPhase('countdown')
    }, VS_MS)
    return () => window.clearTimeout(id)
  }, [phase, duel])

  // ------------------------------------------------------------ le décompte
  useEffect(() => {
    if (phase !== 'countdown') return
    audio.countdown(count)
    if (count <= 0) {
      const id = window.setTimeout(() => {
        startedAtRef.current = nowMs()
        shownAtRef.current = nowMs()
        lockRef.current = false
        setPhase('playing')
        showBandeau(commentaire('depart', rivalName))
        if (golden === 0) {
          duel.golden()
        }
      }, 350)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(() => setCount((n) => n - 1), COUNTDOWN_STEP_MS)
    return () => window.clearTimeout(id)
  }, [phase, count, audio, duel, golden, rivalName, showBandeau])

  // ------------------------------------------------------------- la course
  useEffect(() => {
    if (phase !== 'playing') return
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      if (finishedRef.current) return
      const elapsed = nowMs() - startedAtRef.current
      const left = Math.max(0, COURSE_MAX_MS - elapsed)
      setElapsedMs(elapsed)
      setMsLeft(left)

      // Le rival, à cet instant. Chaque frappe nouvelle depuis le tic précédent
      // se joue : son, bulle, et le dépassement s'il y en a un.
      const before = rivalRef.current
      const snap = rivalStateAt(timeline, elapsed)
      if (snap.answered > before.answered) {
        const fresh = timeline.events.slice(before.answered, snap.answered)
        for (const ev of fresh) {
          if (ev.good) {
            duel.rivalGood()
            if (!rivalSays(snap.combo >= 3 ? 'serie' : 'marque')) showBulle('✓', 'juste')
          } else {
            duel.rivalWrong()
            if (!rivalSays('rate')) showBulle('✗', 'faux')
          }
        }
        const mine = meRef.current.score
        const who = overtake({ me: mine, rival: before.total }, { me: mine, rival: snap.total })
        if (who === 'rival') {
          duel.overtake(false)
          showFlash('rival')
          showBandeau(commentaire('rival-double', rivalName))
          rivalSays('double')
        }
      }
      rivalRef.current = snap
      setRival(snap)

      // Le sprint s'ouvre une seule fois.
      if (!sprintRef.current && isSprint(meRef.current.score, snap.total)) {
        sprintRef.current = true
        setSprint(true)
        duel.sprint()
        showBandeau(commentaire('sprint', rivalName))
      }

      // Les dix dernières secondes s'entendent.
      const sec = Math.ceil(left / 1000)
      if (sec !== lastSecondRef.current) {
        if (sec === LAST_SECONDS) showBandeau(commentaire('dernieres-secondes', rivalName))
        if (sec <= LAST_SECONDS && sec > 0) audio.tick(1 - sec / LAST_SECONDS)
        lastSecondRef.current = sec
      }

      // Le rival vient de finir : la course s'arrête là.
      if (snap.finished) {
        showBandeau(commentaire('rival-arrivee', rivalName))
        rivalSays('arrivee')
        finish(null)
        return
      }
      if (left === 0) finish(null)
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [phase, timeline, audio, duel, finish, rivalName, rivalSays, showBandeau, showBulle, showFlash])

  // Le cœur du sprint : un battement dont le tempo suit la barre la plus avancée.
  useEffect(() => {
    if (phase !== 'playing' || !sprint) return
    let cancelled = false
    let id = 0
    const beat = () => {
      if (cancelled || finishedRef.current) return
      if (document.visibilityState === 'visible') duel.heartbeat()
      const ratio = Math.max(fillRatio(meRef.current.score), fillRatio(rivalRef.current.total))
      id = window.setTimeout(beat, heartbeatIntervalMs(ratio))
    }
    id = window.setTimeout(beat, 200)
    return () => {
      cancelled = true
      window.clearTimeout(id)
    }
  }, [phase, sprint, duel])

  // L'arrière-plan ne consomme pas la course : on mesure l'absence et on décale
  // le coup d'envoi d'autant (même mécanique que le Duel 90 s).
  useEffect(() => {
    if (phase !== 'playing') return
    let hiddenAt = document.visibilityState === 'hidden' ? nowMs() : 0
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        hiddenAt = nowMs()
        return
      }
      if (hiddenAt === 0) return
      const away = nowMs() - hiddenAt
      hiddenAt = 0
      startedAtRef.current += away
      shownAtRef.current += away
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [phase])

  // Une nouvelle question s'affiche : on arme son chrono, et on annonce la dorée.
  useEffect(() => {
    if (phase !== 'playing') return
    shownAtRef.current = nowMs()
    lockRef.current = false
    if (qIndex !== golden || qIndex === 0) return
    // Différé d'un tour : l'annonce est un événement de la course, pas un
    // effet de rendu (react-hooks/set-state-in-effect).
    const id = window.setTimeout(() => {
      duel.golden()
      showBandeau(commentaire('doree', rivalName))
    }, 0)
    return () => window.clearTimeout(id)
  }, [qIndex, phase, golden, duel, rivalName, showBandeau])

  const question = pool.length > 0 ? pool[qIndex % pool.length] : null
  const isGolden = qIndex === golden

  // ------------------------------------------------------------- ma réponse
  const answer = useCallback(
    (i: number) => {
      if (!question || phase !== 'playing' || lockRef.current || finishedRef.current) return
      lockRef.current = true
      setSelected(i)
      setRevealed(true)

      const good = i === question.correctIndex
      const now = nowMs()
      const answerMs = Math.max(0, now - shownAtRef.current)
      const elapsed = now - startedAtRef.current
      const prev = meRef.current
      const points = pointsForAnswer({ good, comboBefore: prev.combo, answerMs, golden: isGolden })
      const combo = good ? prev.combo + 1 : 0
      const next: MeState = {
        score: prev.score + points,
        combo,
        bestCombo: Math.max(prev.bestCombo, combo),
        correct: prev.correct + (good ? 1 : 0),
        answered: prev.answered + 1,
        goalAtMs: prev.goalAtMs,
      }
      meRef.current = next
      setMe(next)
      eventsRef.current.push({ atMs: elapsed, good, answerMs, total: next.score })
      answersRef.current.push({ kind: 'question', id: question.id, subject: subjectSlug, good })
      // La prochaine course posera d'abord ce que celle-ci n'a pas posé.
      noterVues([question.prompt])

      if (good) {
        audio.correct(combo)
        duel.fill(fillRatio(next.score))
        buzz(true, combo)
        setFloater({ id: nextId(), points })
        later(() => setFloater(null), FLOATER_MS)
        // Chaque troisième d'affilée charge le super (une charge au plus).
        if (combo % SUPER_SERIE === 0 && !superPretRef.current) {
          superPretRef.current = true
          setSuperPret(true)
        }
        if (combo === 3) showBandeau(commentaire('serie-3', rivalName))
        else if (combo === 6) showBandeau(commentaire('serie-6', rivalName))
      } else {
        if (prev.combo >= 3) {
          audio.lifeLost()
          showBandeau(commentaire('serie-cassee', rivalName))
        } else {
          audio.wrong()
        }
        buzz(false, prev.combo)
        setShake((n) => n + 1)
      }

      // Le dépassement, vu de mon côté.
      const theirs = rivalRef.current.total
      const who = overtake({ me: prev.score, rival: theirs }, { me: next.score, rival: theirs })
      if (who === 'moi') {
        duel.overtake(true)
        showFlash('moi')
        showBandeau(commentaire('me-double', rivalName))
        rivalSays('double-par')
      }

      if (hasReachedGoal(next.score)) {
        showBandeau(commentaire('me-arrivee', rivalName))
        later(() => finish(elapsed), 250)
        return
      }

      later(() => {
        setQIndex((n) => n + 1)
        setSelected(null)
        setRevealed(false)
      }, NEXT_QUESTION_MS)
    },
    [question, phase, isGolden, subjectSlug, audio, duel, later, showBandeau, showFlash, rivalName, rivalSays, finish],
  )

  // ------------------------------------------------------------- mon super
  const lancerSuper = useCallback(() => {
    if (phase !== 'playing' || finishedRef.current || !superPretRef.current) return
    superPretRef.current = false
    setSuperPret(false)
    const elapsed = nowMs() - startedAtRef.current
    supersRef.current = [...supersRef.current, elapsed]
    setSupersLances(supersRef.current)
    setEtourdiJusqua(elapsed + ETOURDI_MS)
    const prev = meRef.current
    const next: MeState = { ...prev, score: prev.score + SUPER_DEGATS }
    meRef.current = next
    setMe(next)
    duel.fill(fillRatio(next.score))
    buzz(true, SUPER_SERIE)
    setFloater({ id: nextId(), points: SUPER_DEGATS })
    later(() => setFloater(null), FLOATER_MS)
    const theirs = rivalRef.current.total
    if (overtake({ me: prev.score, rival: theirs }, { me: next.score, rival: theirs }) === 'moi') {
      duel.overtake(true)
      showFlash('moi')
      showBandeau(commentaire('me-double', rivalName))
    }
    if (hasReachedGoal(next.score)) {
      showBandeau(commentaire('me-arrivee', rivalName))
      later(() => finish(elapsed), 250)
    }
  }, [phase, duel, later, showBandeau, showFlash, rivalName, finish])

  // Le premier tap sur l'écran VS réveille l'audio (autoplay) : un `sfx.tap`
  // vaut un geste utilisateur pour le navigateur.
  useEffect(() => {
    if (phase !== 'vs') return
    const wake = () => sfx.flip()
    window.addEventListener('pointerdown', wake, { once: true })
    return () => window.removeEventListener('pointerdown', wake)
  }, [phase])

  return {
    phase,
    count,
    msLeft,
    elapsedMs,
    me,
    rival,
    rivalEndScore: rivalScoreAtEnd(timeline, me.goalAtMs),
    question,
    qIndex,
    golden: isGolden,
    selected,
    revealed,
    floater,
    bandeau,
    bulle,
    sprint,
    flash: flash?.camp ?? null,
    shake,
    outcome,
    server,
    recorded,
    envoiEchoue,
    reessayer: envoyer,
    answer,
    superPret,
    supers: supersLances.length,
    etourdiJusqua,
    lancerSuper,
  }
}
