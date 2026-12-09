'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Volume2 } from 'lucide-react'
import ModeStage from '@/components/defi/ModeStage'
import GameHud from '@/components/jeux/GameHud'
import GameOutcome from '@/components/jeux/GameOutcome'
import { GameCountdown, GameIntro, GameQuitLink } from '@/components/jeux/GameShell'
import MatiereChip from '@/components/jeux/MatiereChip'
import { MECHANIC_ICON } from '@/components/jeux/icons'
import TeteParlante from '@/components/marcel/TeteParlante'
import { Button } from '@/components/ui/button'
import { useVoixHaute } from '@/components/voix/useVoixHaute'
import { gameTalon } from '@/lib/defi/modes-catalog'
import type { GameFormat } from '@/lib/jeux/formats'
import type { GameGhost } from '@/lib/jeux/ghost-server'
import { taire } from '@/lib/jeux/primaire/instruments'
import type { Manche } from '@/lib/jeux/primaire/types'
import { avecXpPalier } from '@/lib/jeux/palier-gemmes'
import type { PalierRun } from '@/lib/jeux/paliers'
import { readGameBest, writeGameBest } from '@/lib/jeux/records'
import { answer, questionSeconds, startRun, timeout, type GameRun } from '@/lib/jeux/run'
import { useGameReport } from '@/lib/jeux/use-game-report'
import { usePalierRun } from '@/lib/jeux/use-palier-run'
import { useUltimeRun } from '@/lib/jeux/use-ultime-run'
import { EN_ANGLAIS } from '@/lib/primaire'
import { buzz, gameSfx, sfx } from '@/lib/sounds'
import { Etoiles } from './Dessins'
import { PlateauChoix, PlateauRythme, PlateauTri } from './PlateauxChoix'
import { PlateauCouleurs, PlateauLettres, PlateauMonnaie } from './PlateauxPoser'
import { PlateauMemory, PlateauOrdre, PlateauZone } from './PlateauxRanger'
import type { Issue } from './plateau'

type Phase = 'intro' | 'countdown' | 'playing' | 'done'

const TICK_MS = 100
const URGENT_FROM = 4
/** Juste : on enchaîne. Raté : on attend que l'enfant ait lu, et touche « Continuer ». */
const ENCHAINE_MS = 1500

/** Ce que Marcel dit d'une manche, et s'il doit le dire quoi qu'il arrive. */
function parole(m: Manche): { phrases: string[]; toujours: boolean } {
  if (m.type === 'choix' && m.ecoute) return { phrases: [`${EN_ANGLAIS}${m.ecoute}`], toujours: true }
  return { phrases: [...(m.dire ?? [m.consigne.replaceAll('**', '')])], toujours: m.type === 'lettres' }
}

/**
 * LA TABLE DES JEUX DU PRIMAIRE (09/12/2026) : une seule pour les dix-sept jeux,
 * chaque type de manche a son plateau. Marcel dit la consigne, rien n'élimine
 * (hors épreuve ultime), et une erreur s'explique avant qu'on passe à la suite.
 */
export default function TablePrimaire({
  format,
  palier,
  manches,
  niveaux,
  name,
  subject,
  subjectEmoji,
  subjectVignette = null,
  scene = null,
  voix,
  ghost,
}: {
  format: GameFormat
  palier: PalierRun | null
  manches: Manche[]
  /** L'épreuve ultime : un paquet de manches par niveau. */
  niveaux?: Manche[][] | null
  name: string
  subject: string
  subjectEmoji: string
  subjectVignette?: string | null
  scene?: string | null
  /** `auto` : Marcel lit chaque consigne (CP, CE1) ; `bouton` : à la demande. */
  voix: 'auto' | 'bouton'
  ghost?: GameGhost | null
}) {
  const router = useRouter()
  const audio = useMemo(() => gameSfx(format.timbre), [format.timbre])
  const ultime = format.params.mechanic === 'ultime'

  const [phase, setPhase] = useState<Phase>('intro')
  const [count, setCount] = useState(3)
  const [run, setRun] = useState<GameRun>(() => startRun(format))
  const [index, setIndex] = useState(0)
  const [manche, setManche] = useState<Manche | null>(null)
  const [issue, setIssue] = useState<Issue | null>(null)
  const [best, setBest] = useState(0)
  const [isRecord, setIsRecord] = useState(false)
  const [left, setLeft] = useState<number | null>(null)

  const palierRun = usePalierRun(format.id, palier)
  const ultimeRun = useUltimeRun(format.id, ultime)
  const { saved, gains, trophies, bilan, report, reset } = useGameReport(subject, format.id)
  const { possible: voixPossible, anglais: voixAnglaise, parle, dire, couper } = useVoixHaute()

  const runRef = useRef(run)
  const leftRef = useRef<number | null>(null)
  const bipRef = useRef(-1)
  const verrou = useRef(false)
  const fini = useRef(false)
  const debut = useRef(0)
  const suite = useRef(0)

  useEffect(() => {
    const charger = () => setBest(readGameBest(format.id))
    charger()
  }, [format.id])
  useEffect(
    () => () => {
      window.clearTimeout(suite.current)
      taire()
    },
    [],
  )

  const tirer = useCallback(
    (r: GameRun, i: number): Manche | null => {
      if (niveaux?.length) {
        const paquet = niveaux[Math.min(r.step, niveaux.length - 1)]
        return paquet[r.inWave % Math.max(1, paquet.length)] ?? null
      }
      return manches.length > 0 ? manches[i % manches.length] : null
    },
    [manches, niveaux],
  )

  const { record: recordPalier, reset: resetPalier } = palierRun
  const { record: recordUltime, reset: resetUltime } = ultimeRun

  const finish = useCallback(
    (final: GameRun) => {
      if (fini.current) return
      fini.current = true
      couper()
      setRun(final)
      setPhase('done')
      if (final.status === 'won') audio.win()
      else audio.lose()
      const avant = readGameBest(format.id)
      if (writeGameBest(format.id, final.score)) setIsRecord(true)
      setBest(Math.max(avant, final.score))
      const elapsedMs = debut.current ? Date.now() - debut.current : null
      recordPalier(final, null)
      recordUltime(final, elapsedMs)
      report(final, { classe: !ultime, elapsedMs })
    },
    [audio, couper, format.id, recordPalier, recordUltime, report, ultime],
  )

  const poser = useCallback(
    (r: GameRun, i: number) => {
      setIndex(i)
      setManche(tirer(r, i))
      setIssue(null)
      bipRef.current = -1
      leftRef.current = questionSeconds(format, r)
      setLeft(leftRef.current)
      verrou.current = false
    },
    [format, tirer],
  )

  const continuer = useCallback(() => {
    window.clearTimeout(suite.current)
    const r = runRef.current
    if (r.status !== 'playing') finish(r)
    else poser(r, index + 1)
  }, [finish, index, poser])

  const trancher = useCallback(
    (verdict: Issue) => {
      if (verrou.current) return
      verrou.current = true
      const bon = verdict === 'bon'
      const r = verdict === 'temps' ? timeout(format, runRef.current) : answer(format, runRef.current, { good: bon, elapsedMs: 0 })
      runRef.current = r
      setRun(r)
      setIssue(verdict)
      buzz(bon, r.streak)
      if (bon) {
        audio.correct(r.streak)
        suite.current = window.setTimeout(continuer, ENCHAINE_MS)
      } else {
        audio.wrong()
        if (manche?.explication && voix === 'auto') dire([manche.explication])
      }
    },
    [audio, continuer, dire, format, manche, voix],
  )

  // Le chrono, quand le palier en a un.
  useEffect(() => {
    if (phase !== 'playing') return
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible' || leftRef.current === null || verrou.current) return
      const reste = Math.max(0, leftRef.current - TICK_MS / 1000)
      leftRef.current = reste
      setLeft(reste)
      const entier = Math.ceil(reste)
      if (reste > 0 && entier <= URGENT_FROM && entier !== bipRef.current) {
        bipRef.current = entier
        audio.tick(1 - (entier - 1) / URGENT_FROM)
      }
      if (reste === 0) trancher('temps')
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [phase, audio, trancher])

  // Marcel dit la consigne dès que la manche se pose.
  useEffect(() => {
    if (phase !== 'playing' || !manche || !voixPossible) return
    const { phrases, toujours } = parole(manche)
    if (!toujours && (voix !== 'auto' || (manche.type === 'choix' && manche.son) || manche.type === 'rythme')) return
    const id = window.setTimeout(() => dire(phrases), 250)
    return () => {
      window.clearTimeout(id)
      couper()
    }
  }, [phase, manche, voix, voixPossible, dire, couper])

  const launch = useCallback(() => {
    const frais = startRun(format)
    fini.current = false
    runRef.current = frais
    setRun(frais)
    reset()
    resetPalier()
    resetUltime()
    setIsRecord(false)
    debut.current = Date.now()
    poser(frais, index + 1)
    setPhase('playing')
  }, [format, index, poser, reset, resetPalier, resetUltime])

  useEffect(() => {
    if (phase !== 'countdown') return
    audio.countdown(count)
    const id = window.setTimeout(count <= 0 ? launch : () => setCount((n) => n - 1), count <= 0 ? 350 : 700)
    return () => window.clearTimeout(id)
    // `launch` change avec l'index : le décompte, lui, ne repart pas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, count, audio])

  const startCountdown = () => {
    sfx.tap()
    setCount(3)
    setPhase('countdown')
  }
  const exit = () => router.push(`/defi/jeux/${format.id}`)

  const onFini = (bon: boolean) => trancher(bon ? 'bon' : 'rate')
  const onGeste = (bon: boolean) => {
    if (bon) sfx.tap()
    else {
      audio.wrong()
      buzz(false)
    }
  }
  const commun = { issue, onFini, onGeste }
  const sansVoix = !voixPossible
  const rate = issue !== null && issue !== 'bon'

  return (
    <ModeStage
      title={name}
      Icon={MECHANIC_ICON[format.params.mechanic]}
      illustration={gameTalon(format.id) ?? null}
      theme={format.theme}
      scene={scene}
      onExit={exit}
      backLabel="Retour aux paliers"
      headerRight={<MatiereChip nom={subject} vignette={subjectVignette} emoji={subjectEmoji} />}
    >
      <div className="min-h-[70dvh] pt-1 pb-6">
        {phase === 'intro' ? (
          <GameIntro format={format} best={best} empty={manches.length === 0} onStart={startCountdown} onExit={exit} />
        ) : phase === 'countdown' ? (
          <GameCountdown n={count} />
        ) : phase === 'done' ? (
          <GameOutcome
            format={format}
            palier={palier?.level ?? null}
            palierOutcome={palierRun.outcome}
            palierStanding={palierRun.standing}
            ultime={ultimeRun.result}
            run={run}
            best={best}
            isRecord={isRecord}
            saved={saved}
            gains={avecXpPalier(gains, palierRun.xpEtoiles)}
            trophies={trophies}
            bilan={bilan}
            ghost={ghost}
            onReplay={startCountdown}
            onExit={exit}
          />
        ) : manche ? (
          <div>
            <GameHud format={format} run={run} questionLeft={left} questionTotal={questionSeconds(format, run)} globalLeft={null} />

            <div className="mt-4 mb-4 flex items-center gap-2">
              <TeteParlante taille={64} detoure vivant parle={parle} className="shrink-0" />
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border-2 border-border bg-card px-3 py-2">
                <h2 className="font-heading min-w-0 flex-1 text-xl leading-snug font-extrabold text-balance">
                  {/* « Le soir » ou « Il a les yeux bleus » ne disent pas quoi faire : le verbe du jeu, au-dessus. */}
                  {manche.type === 'ordre' || manche.type === 'memory' ? (
                    <span className="block font-sans text-xs font-extrabold text-primary">{format.lexicon.verb}</span>
                  ) : null}
                  <Etoiles texte={manche.consigne.replace(/ ([:?!;»])/g, ' $1').replace(/« /g, '« ')} />
                </h2>
                {voixPossible && manche.type !== 'rythme' ? (
                  <Button
                    type="button"
                    size="icon"
                    className="shrink-0 rounded-full"
                    aria-label="Écouter"
                    onClick={() => dire(parole(manche).phrases)}
                  >
                    <Volume2 className="size-5" aria-hidden="true" />
                  </Button>
                ) : null}
              </div>
            </div>

            <div key={index}>
              {manche.type === 'choix' ? <PlateauChoix manche={manche} sansVoix={!voixAnglaise} {...commun} /> : null}
              {manche.type === 'tri' ? <PlateauTri manche={manche} {...commun} /> : null}
              {manche.type === 'monnaie' ? <PlateauMonnaie manche={manche} {...commun} /> : null}
              {manche.type === 'lettres' ? <PlateauLettres manche={manche} sansVoix={sansVoix} {...commun} /> : null}
              {manche.type === 'ordre' ? <PlateauOrdre manche={manche} {...commun} /> : null}
              {manche.type === 'zone' ? <PlateauZone manche={manche} {...commun} /> : null}
              {manche.type === 'couleurs' ? <PlateauCouleurs manche={manche} {...commun} /> : null}
              {manche.type === 'rythme' ? <PlateauRythme manche={manche} {...commun} /> : null}
              {manche.type === 'memory' ? <PlateauMemory manche={manche} {...commun} /> : null}
            </div>

            <div role="status" aria-live="polite" className="mt-4">
              {issue === 'bon' ? (
                <p className="jeu-monte font-heading text-center text-2xl font-extrabold text-success">Bravo !</p>
              ) : rate ? (
                <div className="jeu-monte carte p-4">
                  <p className="font-heading text-lg font-extrabold">
                    {issue === 'temps' ? 'Le temps est passé !' : manche.type === 'memory' || manche.type === 'ordre' ? 'Tu y es arrivé !' : 'Presque !'}
                  </p>
                  <p className="mt-1 font-semibold text-muted-foreground">
                    {manche.explication ??
                      (manche.type === 'memory' || manche.type === 'ordre'
                        ? 'Avec moins d’essais, la manche compte.'
                        : 'Regarde bien la bonne réponse.')}
                  </p>
                </div>
              ) : null}
            </div>
            {rate ? (
              <Button type="button" size="xl" className="sticky bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-10 mt-3 w-full" onClick={continuer}>
                Continuer
              </Button>
            ) : (
              <GameQuitLink onExit={exit} />
            )}
          </div>
        ) : null}
      </div>
    </ModeStage>
  )
}
