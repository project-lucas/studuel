'use client'

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { JoueurCombat } from '@/components/combat/ArenaCombat'
import CombatGardien, { gardienCombattable } from '@/components/combat/CombatGardien'
import type { HerosKey } from '@/lib/heros/eleves'
import Image from 'next/image'
import { Heart, Zap, RotateCcw, Star, Swords } from 'lucide-react'
import XpIcon from '@/components/ui/XpIcon'
import { BAREME_XP } from '@/lib/economie'
import BossPortrait from '@/components/defi/BossPortrait'
import BossEnPied, { aUnePresenceEnPied } from '@/components/defi/BossEnPied'
import { useIntroAjustee } from '@/components/defi/useIntroAjustee'
import { tableauDuBoss } from '@/lib/combat/boss-scene'
import { Button } from '@/components/ui/button'
import AnswerBoard from '@/components/jeux/AnswerBoard'
import { cn } from '@/lib/utils'
import { gameSfx, sfx } from '@/lib/sounds'
import { useMusique } from '@/components/son/MusiqueDeFond'
import PanneauRecompenses from '@/components/recompenses/PanneauRecompenses'
import type { Gain } from '@/lib/gains'
import { recordChallenge } from '@/app/defi/actions'
import {
  MODE_TIMBRE,
  bossAfterAnswer,
  bossOutcome,
  nowMs,
  type BossState,
  type ModeQuestion,
} from '@/lib/defi-modes'
import ModeHero from '@/components/defi/ModeHero'
import { recordModeScore } from '@/app/defi/palmares-actions'
import FinDePartie from '@/components/palmares/FinDePartie'
import type { BilanPartie } from '@/lib/palmares/bilan'
import { bossScore } from '@/lib/palmares/epreuves'
import {
  bossForSubject,
  dominantSubject,
  currentBossRank,
  recordBossVictory,
  weeklyBoss,
  weeklyBossBeaten,
  recordWeeklyBossWin,
  WEEKLY_BOSS_STATS,
  RANK_STATS,
  RANK_LABELS,
  MAX_BOSS_RANK,
  portraitBoss,
  accorde,
  type Boss,
  type BossRank,
} from '@/lib/bosses'
import { toDayKey } from '@/lib/streak'
import { claimWeeklyTrophy } from '@/app/defi/actions'
import { recordReviewAnswers } from '@/app/reviser/actions'
import type { ReviewAnswer } from '@/lib/srs'
import { apresReponse, type ReglesCombat } from '@/lib/profondeur/gardiens'

type Phase = 'intro' | 'playing' | 'done'

// Visage du boss dans un médaillon : buste détouré si la DA est prête,
// emoji sinon. Le parent donne la taille (size-*) et le fond ; l'image
// déborde légèrement du cadre (scale) pour l'effet « portrait d'arène ».
/** Dans la lice : le temps du K.O. et de la réplique du gardien. */
const MS_KO_HEROS = 2800

function BossFace({ boss, px }: { boss: Boss; px: number }) {
  if (!boss.image) return <span aria-hidden="true">{boss.emoji}</span>
  return (
    <Image
      src={boss.image}
      alt=""
      width={px}
      height={px}
      aria-hidden="true"
      className="size-full scale-110 object-contain object-bottom"
    />
  )
}

// Boss de la semaine : un combat contre le boss de ta matière prioritaire.
// Chaque bonne réponse le frappe, chaque erreur coûte un cœur. Le pool vise
// déjà les chapitres fragiles — battre le boss, c'est réviser ce qui rapporte
// le plus. Chaque victoire le fait monter d'un rang : il revient plus fort.
export default function BossMode({
  pool,
  onExit,
  variant = 'arena',
  boss: forcedBoss,
  rank: forcedRank,
  onOutcome,
  rewardSlot,
  canRetry = false,
  scene = null,
  afficheLibre = false,
  heros,
  regles,
  introSlot,
  titreLice,
}: {
  pool: ModeQuestion[]
  onExit: () => void
  // 'subject' : combat lancé depuis l'onglet Boss d'une page matière — pas
  // d'événement hebdo (il vit dans l'Arène) et libellé de retour neutre.
  // 'traque'  : combat de LA TRAQUE (lib/traque) — le gardien a été débusqué
  //             en révisant. Pas d'événement hebdo, et c'est la BASE qui tient
  //             le rang et la victoire : une progression gagnée par du travail
  //             réel n'a rien à faire en localStorage. La scène est SOMBRE (on
  //             joue par-dessus le décor de l'arène) : l'encre du monde crème y
  //             passe en clair et le duo question/réponses se pose sur un
  //             panneau opaque, sans quoi rien n'est lisible.
  variant?: 'arena' | 'subject' | 'traque'
  /** Impose le gardien au lieu de le déduire de la matière dominante du pool. */
  boss?: Boss
  /** Impose le rang (lu en base) au lieu du compteur localStorage. */
  rank?: BossRank
  /** Issue du combat, pour que l'appelant la persiste côté serveur. */
  onOutcome?: (result: 'won' | 'lost', detail: { erreurs: number }) => void
  /** Bandeau de récompense de l'appelant, affiché sur l'écran de fin. */
  rewardSlot?: ReactNode
  /**
   * La Traque : la fenêtre d'une heure court-elle encore ? Si oui, l'écran de
   * défaite propose la revanche sur place — perdre coûte du temps, pas la
   * traque. Ignoré hors variante `traque` (les autres ont toujours « Rejouer »).
   */
  canRetry?: boolean
  /**
   * La scène du billet « Boss de la semaine » : l'accueil du combat s'ouvre
   * dessus quand on vient de la feuille « Modes de jeu » (l'ambiance du mode).
   * Absente ailleurs (Traque, onglet d'une matière), qui ont leur propre décor.
   */
  scene?: string | null
  /**
   * L'affiche SANS CARTE (03/12/2026, Nox — Lucas : « on voit la délimitation »,
   * « on peut scroller alors que je ne veux pas ») : le portrait détouré posé à
   * même le décor, sans cadre ni fondu, et l'affiche tenue dans l'écran
   * (useIntroAjustee). Pour un gardien sans pose en pied dont le décor est
   * déjà peint derrière.
   */
  afficheLibre?: boolean
  /**
   * LE COMBAT DES HÉROS (02/11/2026) : l'élève et son héros. Présent, et le
   * gardien ayant ses poses, le combat se joue dans la lice (CombatGardien) —
   * mêmes règles, autre peau. Le boss de la semaine garde l'écran d'avant.
   */
  heros?: { moi: JoueurCombat; cle: HerosKey }
  /**
   * LA PROFONDEUR (25/11/2026) : le combat à la FORCE DU HÉROS. Présentes, ce
   * sont elles qui fixent les PV du gardien, mes cœurs et ce que frappe une
   * bonne réponse (lib/profondeur/gardiens : rangs I à V, étages de la Tour).
   * Absentes (626-629 pas passées, boss de la semaine), les règles d'avant.
   */
  regles?: ReglesCombat
  /** Posé sur l'accueil, au-dessus du bouton : le choix du rang, la force du héros. */
  introSlot?: ReactNode
  /** Le titre de la lice (« Traque · Nom » par défaut) : la Tour dit son étage. */
  titreLice?: string
}) {
  // Le Boss sonne CUIVRE : fanfare courte et franche, dents de scie. Un combat
  // de boss doit s'annoncer à l'oreille comme un événement, pas comme un quiz.
  const audio = useMemo(() => gameSfx(MODE_TIMBRE.boss), [])
  // Le boss incarne la matière la plus représentée du pool (= la priorité) —
  // sauf quand l'appelant l'impose (La Traque : c'est LUI qu'on a débusqué).
  const derivedBoss = useMemo(() => bossForSubject(dominantSubject(pool)), [pool])
  const subjectBoss = forcedBoss ?? derivedBoss
  // L'événement : le boss de la semaine, plus dur, trophée exclusif à la clé.
  // BossMode n'est monté qu'après un clic (jamais en SSR) : lire la date ici
  // ne crée pas d'écart d'hydratation.
  const weekly = useMemo(() => weeklyBoss(toDayKey(new Date())), [])
  const [eventFight, setEventFight] = useState(false)
  const [weeklyDone, setWeeklyDone] = useState(false)
  const [trophy, setTrophy] = useState<boolean | null>(null)

  const character = eventFight ? weekly : subjectBoss

  // Le rang se lit après montage (localStorage) — même pattern que le record
  // du Blitz, pour éviter tout écart d'hydratation.
  const [rank, setRank] = useState<BossRank>(forcedRank ?? 1)
  useEffect(() => {
    const load = () => {
      // Rang imposé (lu en base, cf. La Traque) : rien à relire côté navigateur.
      if (forcedRank === undefined) setRank(currentBossRank(subjectBoss.id))
      setWeeklyDone(weeklyBossBeaten(toDayKey(new Date())))
    }
    load()
  }, [subjectBoss.id, forcedRank])
  const statsDe = (event: boolean) =>
    event ? WEEKLY_BOSS_STATS : regles ? { hp: regles.pv, lives: regles.coeurs } : RANK_STATS[rank]
  const stats = statsDe(eventFight)
  // À la force du héros, le rang se dit en toutes lettres (I à V) : plus d'étoiles sur 3.
  const reglesActives = eventFight ? undefined : regles
  const libelleRang = reglesActives?.libelle ?? RANK_LABELS[rank]
  const erreursRef = useRef(0)

  const [phase, setPhase] = useState<Phase>('intro')
  const [boss, setBoss] = useState<BossState>({ hp: stats.hp, lives: stats.lives })
  const [qIndex, setQIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [correct, setCorrect] = useState(0)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [outcome, setOutcome] = useState<'won' | 'lost' | null>(null)
  const [rankedUp, setRankedUp] = useState(false)
  const [saved, setSaved] = useState<boolean | null>(null)
  // Ce que le combat a rapporté, tel que la base l'a écrit.
  const [gains, setGains] = useState<Gain[]>([])
  // Le Palmarès (352) : le score de combat, son bilan, et l'instant du départ.
  const [scoreCombat, setScoreCombat] = useState(0)
  const [bilan, setBilan] = useState<BilanPartie | null>(null)
  const [enAttente, setEnAttente] = useState(false)
  const startRef = useRef(0)

  const question = pool.length > 0 ? pool[qIndex % pool.length] : null
  const enHeros = heros !== undefined && !eventFight && gardienCombattable(character.id)
  const answered = selected !== null

  // La Traque se joue SUR le décor de l'arène (voile de nuit), pas sur le fond
  // crème de Réviser : l'encre marine et les cartes transparentes y devenaient
  // invisibles. Deux rôles suffisent — l'encre claire, et le panneau opaque qui
  // porte la question et les réponses.
  const onDark = variant === 'traque'
  const inkSoft = onDark ? 'text-white/75' : 'text-muted-foreground'
  // Le gardien EN PIED dans son repaire, avant et après le combat (12/11/2026) :
  // la Traque seulement, et seulement s'il a ses poses de combat.
  const enPied = onDark && aUnePresenceEnPied(character.id)
  // Un TABLEAU peint couvre l'écran : on n'y pose que l'essentiel — la plaque
  // en bas, des pastilles icône + valeur, le bouton (12/11/2026, Lucas :
  // « beaucoup de texte par-dessus l'illustration »).
  const surTableau = enPied && tableauDuBoss(character.id, 'garde') !== null
  // L'affiche du gardien tient dans l'écran et ne défile plus (25/11/2026,
  // Lucas : « je peux déplacer le bloc ») — components/defi/useIntroAjustee.
  const introRef = useRef<HTMLDivElement>(null)
  useIntroAjustee(introRef, phase === 'intro' && (enPied || afficheLibre))
  const panel = onDark
    ? 'rounded-3xl border border-white/10 bg-card p-4 shadow-[0_20px_45px_rgba(18,8,45,0.55)]'
    : ''

  // Réponses du combat pour la répétition espacée (SRS + Revanche).
  const reviewsRef = useRef<ReviewAnswer[]>([])
  // Timer d'auto-avance : annulé au démontage pour qu'un abandon juste après
  // une réponse n'enregistre pas le combat après coup (XP, boss hebdo, trophée).
  const advanceTimerRef = useRef<number | null>(null)
  useEffect(
    () => () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current)
    },
    [],
  )
  // Verrou synchrone anti-double-tap : deux taps rapprochés franchissent sinon
  // la garde `answered` (en retard d'un rendu) → deux timers d'avance armés →
  // une question sautée + une réponse en double (SRS). Relâché au prochain
  // `qIndex` (nouvelle question) ou à `start()` (qui incrémente aussi `qIndex`).
  const answerLockRef = useRef(false)
  // Série de coups portés d'affilée : elle fait monter la récompense sonore.
  const streakRef = useRef(0)
  useEffect(() => {
    answerLockRef.current = false
  }, [qIndex])

  // Pas de son ici : tout ce qui lance un combat (« C'est parti », le boss de
  // la semaine, « Rejouer », « Revanche ») est un `Button`, qui joue déjà son clic.
  const start = (event: boolean) => {
    streakRef.current = 0
    setEventFight(event)
    const s = statsDe(event)
    erreursRef.current = 0
    setBoss({ hp: s.hp, lives: s.lives })
    setQIndex((n) => n + 1)
    setSelected(null)
    setCorrect(0)
    setAnsweredCount(0)
    setOutcome(null)
    setRankedUp(false)
    setTrophy(null)
    setSaved(null)
    setBilan(null)
    setEnAttente(false)
    reviewsRef.current = []
    startRef.current = nowMs()
    setPhase('playing')
  }

  const finish = (
    result: 'won' | 'lost',
    finalCorrect: number,
    finalAnswered: number,
    livesLeft: number,
  ) => {
    // La Traque : la victoire, le rang et les gemmes sont l'affaire du SERVEUR
    // (RPC traque_victoire, qui revérifie que la fenêtre d'une heure court
    // encore). Rien n'est écrit en localStorage — sinon changer de téléphone
    // effacerait une progression gagnée en travaillant.
    if (variant === 'traque') {
      if (result === 'won') sfx.levelUp()
      else audio.lose()
      onOutcome?.(result, { erreurs: erreursRef.current })
    } else if (result === 'won' && eventFight) {
      // Boss de la semaine vaincu : trophée exclusif + pièces, versés côté
      // serveur (l'identité du boss y est recalculée depuis la date).
      recordWeeklyBossWin(toDayKey(new Date()))
      setWeeklyDone(true)
      claimWeeklyTrophy()
        .then((r) => setTrophy(r.claimed))
        .catch(() => setTrophy(false))
      sfx.levelUp()
    } else if (result === 'won') {
      const newRank = recordBossVictory(character.id)
      const up = newRank > rank
      setRankedUp(up)
      setRank(newRank)
      // Montée de rang : l'envolée ; sinon la fanfare de victoire.
      if (up) sfx.levelUp()
      else sfx.complete()
    } else {
      audio.lose()
    }
    setOutcome(result)
    setPhase('done')
    // Le gros bonus du boss ne se gagne qu'en le battant.
    recordChallenge(
      finalCorrect,
      finalAnswered,
      result === 'won' ? 'boss' : undefined,
    )
      .then((r) => {
        setSaved(r.saved)
        setGains(r.gains)
      })
      .catch(() => setSaved(false))
    // Le Palmarès : le combat vaut un SCORE (coups, prime, cœurs restants) qui
    // entre sur l'échelle de la semaine. Pas pour la Traque, qui a son serveur.
    if (variant !== 'traque') {
      const sc = bossScore({ correct: finalCorrect, won: result === 'won', livesLeft })
      setScoreCombat(sc)
      setEnAttente(true)
      recordModeScore('boss', sc, Math.max(1, nowMs() - startRef.current))
        .then(setBilan)
        .catch(() => setBilan(null))
        .finally(() => setEnAttente(false))
    }
    // Reprogramme chaque question dans la file « À revoir ».
    recordReviewAnswers(reviewsRef.current).catch(() => {})
  }

  const answer = (i: number) => {
    if (!question || answered || answerLockRef.current) return
    answerLockRef.current = true
    setSelected(i)
    const good = i === question.correctIndex
    reviewsRef.current.push({
      kind: 'question',
      id: question.id,
      subject: question.subject,
      good,
    })
    // Chaque bonne réponse FRAPPE le boss, chaque erreur coûte un cœur : deux
    // événements de nature différente, deux sons différents. Les cuivres du
    // Boss ne s'entendent dans aucun autre mode.
    if (good) audio.correct(streakRef.current + 1)
    else audio.lifeLost()
    streakRef.current = good ? streakRef.current + 1 : 0
    // À la force du héros : la bonne réponse frappe de son attaque (critique
    // tiré ici), l'erreur coûte un cœur — sauf la première, si une série l'offre.
    let newBoss: BossState
    if (reglesActives) {
      const pas = apresReponse(
        { pv: boss.hp, coeurs: boss.lives, erreurs: erreursRef.current },
        reglesActives,
        good,
        Math.random(),
      )
      newBoss = { hp: pas.etat.pv, lives: pas.etat.coeurs }
      erreursRef.current = pas.etat.erreurs
    } else {
      newBoss = bossAfterAnswer(boss, good)
      if (!good) erreursRef.current += 1
    }
    const newCorrect = correct + (good ? 1 : 0)
    const newAnswered = answeredCount + 1
    setBoss(newBoss)
    setCorrect(newCorrect)
    setAnsweredCount(newAnswered)
    const result = bossOutcome(newBoss)
    // Dans la lice, le K.O. se joue avant l'écran de fin (sa réplique comprise).
    const delai = result && enHeros ? MS_KO_HEROS : 700
    advanceTimerRef.current = window.setTimeout(() => {
      if (result) {
        finish(result, newCorrect, newAnswered, newBoss.lives)
      } else {
        setQIndex((n) => n + 1)
        setSelected(null)
      }
    }, delai)
  }

  // Étoiles de rang — partagées entre l'intro et l'arène.
  const rankStars = reglesActives ? null : (
    <span
      className="flex items-center gap-0.5"
      aria-label={`${RANK_LABELS[rank]} sur ${MAX_BOSS_RANK}`}
    >
      {Array.from({ length: MAX_BOSS_RANK }, (_, i) => (
        <Star
          key={i}
          className={cn(
            'size-3.5',
            i < rank
              ? 'fill-highlight text-highlight'
              : 'fill-transparent text-current opacity-40',
          )}
        />
      ))}
    </span>
  )

  // Cœurs restants — partagés entre l'arène et l'intro.
  const hearts = (
    <span className="flex items-center gap-1" aria-label={`${boss.lives} cœur${boss.lives > 1 ? 's' : ''} restant${boss.lives > 1 ? 's' : ''}`}>
      {Array.from({ length: stats.lives }, (_, i) => (
        <Heart
          key={i}
          className={cn(
            'size-5',
            i < boss.lives
              ? 'fill-destructive text-destructive'
              : 'fill-muted text-muted',
          )}
        />
      ))}
    </span>
  )

  // La musique : le combat dès la tanière, la victoire ou le silence à la
  // fin (lib/musique) ; depuis le 12/11/2026, la piste « boss », plus épique
  // que celle du duel. Avant le premier retour anticipé : c'est un hook.
  const piste = phase === 'done' ? (outcome === 'won' ? 'victoire' : null) : 'boss'
  useMusique(piste, piste === 'boss')

  // ------------------------------------------------------------------- intro
  if (phase === 'intro') {
    return (
      <div
        ref={introRef}
        className={cn(
          'mx-auto flex max-w-xl flex-col items-center gap-6 pt-4 text-center',
          onDark && 'text-white',
        )}
      >
        {/* Le billet « Boss de la semaine » garde sa scène tant que le boss n'a
            pas de portrait en pied ; sinon le portrait fait l'ambiance. */}
        {scene && !portraitBoss(character) ? (
          <ModeHero scene={scene} titre="Boss de la semaine" dansIntro />
        ) : null}

        {/* LE BOSS, GRAND, EN PIED (04/10/2026, Lucas : « le boss en plus gros,
            moins de texte, plus clair dans le déroulé ») : son portrait, et
            son nom posé dans le fondu du bas. */}
        {enPied ? (
          // LE GARDIEN DANS SON REPAIRE (12/11/2026, Lucas : « la page doit
          // être plus belle avant et après le combat ») : en garde, sa
          // réplique dans une bulle, son nom sur une plaque blanche.
          <BossEnPied
            boss={character}
            moment="garde"
            titre={
              <span className="flex items-center justify-center gap-2">
                {character.name} {rankStars}
              </span>
            }
            sousTitre={surTableau ? libelleRang : `${character.epithet} · ${libelleRang}`}
            replique={character.intro}
          />
        ) : afficheLibre && character.image ? (
          // Le portrait à même le décor : il prend la place libre quand
          // l'affiche est ajustée à l'écran, 16 rem sinon.
          <div className="flex w-full max-w-sm flex-col items-center gap-1 [[data-intro-ajuste]>&]:min-h-0 [[data-intro-ajuste]>&]:flex-1">
            <div className="relative h-64 w-full [[data-intro-ajuste]_&]:h-auto [[data-intro-ajuste]_&]:min-h-28 [[data-intro-ajuste]_&]:flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element -- portrait détouré, servi tel quel */}
              <img src={character.image} alt="" draggable={false} className="absolute inset-0 size-full object-contain select-none" />
            </div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-3xl leading-none font-extrabold drop-shadow">{character.name}</h1>
              {rankStars}
            </div>
            <p className="text-xs font-extrabold tracking-wide text-highlight uppercase">
              {character.epithet} · {libelleRang}
            </p>
            <p className="font-heading mt-2 text-lg leading-snug italic text-balance">« {character.intro} »</p>
          </div>
        ) : (
          <>
            <div className="relative w-full max-w-sm">
              <BossPortrait
                boss={character}
                priority
                className="aspect-[4/5] w-full rounded-carte shadow-carte"
                fondu="from-black/80"
                sizes="24rem"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-1 px-4 pb-4 text-white">
                <div className="flex items-center gap-2">
                  <h1 className="font-heading text-3xl font-extrabold drop-shadow">{character.name}</h1>
                  {rankStars}
                </div>
                <p className="text-xs font-extrabold tracking-wide text-highlight uppercase">
                  {character.epithet} · {libelleRang}
                </p>
              </div>
            </div>

            <p className="font-heading -mt-1 text-lg italic text-balance">« {character.intro} »</p>
          </>
        )}

        {/* LE DÉROULÉ, en trois cases : ce qu'on lui retire, ce qu'on risque,
            ce qu'on gagne. Il remplace le paragraphe d'explication. */}
        <ol className={cn('grid w-full max-w-sm grid-cols-3', surTableau ? '-mt-2 gap-1.5' : 'gap-2')}>
          {[
            {
              icone: <Swords className="size-6 text-primary" strokeWidth={2.6} aria-hidden="true" />,
              valeur: `${stats.hp} PV`,
              regle: reglesActives ? `${reglesActives.attaque} par bonne réponse` : '1 bonne réponse = 1 coup',
            },
            {
              icone: <Heart className="size-6 fill-destructive text-destructive" aria-hidden="true" />,
              valeur: `${stats.lives} cœur${stats.lives > 1 ? 's' : ''}`,
              regle: '1 erreur = 1 cœur perdu',
            },
            {
              icone: <XpIcon className="size-6" />,
              valeur: `+${BAREME_XP.arene.maxPartie} XP`,
              regle: 'au plus, en tapant juste',
            },
          ].map((c) => (
            <li
              key={c.regle}
              title={c.regle}
              className={cn(
                'flex items-center rounded-2xl',
                surTableau ? 'justify-center gap-1.5 px-2 py-1.5' : 'flex-col gap-1 px-2 py-3',
                onDark ? 'border-2 border-white/70 bg-card text-foreground shadow-[0_4px_0_rgba(0,0,0,0.35)]' : 'carte',
              )}
            >
              {c.icone}
              <span className={cn('font-heading leading-none font-extrabold whitespace-nowrap', surTableau ? 'text-base' : 'text-lg')}>
                {c.valeur}
              </span>
              <span
                className={cn(
                  surTableau ? 'sr-only' : 'text-[0.7rem] leading-tight font-bold text-balance text-muted-foreground',
                )}
              >
                {c.regle}
              </span>
            </li>
          ))}
        </ol>

        {introSlot}

        {/* L'action unique de l'écran : le gros bouton de l'app, plus le rond
            « GO » maison (audit du 23/09/2026). */}
        <Button
          size="xl"
          shine
          className="w-full max-w-sm"
          onClick={() => start(false)}
          disabled={pool.length === 0}
        >
          <Swords /> C&apos;est parti
        </Button>

        {pool.length === 0 ? (
          <p className={cn('max-w-xs text-sm', inkSoft)}>
            Pas encore de questions pour ta classe — reviens bientôt !
          </p>
        ) : null}

        {/* Événement : le boss de la semaine, toutes matières, trophée
            exclusif. Disparaît lundi — vaincu ou pas. Réservé à l'Arène. */}
        {variant === 'arena' ? (
        <section className="w-full max-w-sm rounded-3xl border-2 border-highlight/60 bg-card p-4 text-left shadow-sm">
          {/* Titre de section : la recette commune de l'app, plus de petites
              capitales espacées (audit du 23/09/2026). */}
          <h2 className="titre-section flex items-center gap-1.5 text-primary">
            <Zap className="size-4 text-highlight" aria-hidden="true" />
            Événement · Boss de la semaine
          </h2>
          <div className="mt-2 flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary text-2xl">
              <BossFace boss={weekly} px={48} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-base font-extrabold leading-tight">
                {weekly.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {weekly.epithet} · {WEEKLY_BOSS_STATS.hp} PV ·{' '}
                {WEEKLY_BOSS_STATS.lives} cœurs · toutes matières
              </p>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {weeklyDone
              ? `Vaincu cette semaine — trophée en poche. Il change lundi !`
              : `Bats-le avant lundi : Trophée ${weekly.name} (carte exclusive).`}
          </p>
          <Button
            className="mt-3 w-full rounded-full"
            disabled={pool.length === 0 || weeklyDone}
            onClick={() => start(true)}
          >
            {weeklyDone ? 'Déjà vaincu cette semaine ✓' : 'Affronter le boss de la semaine'}
          </Button>
        </section>
        ) : null}

        {variant === 'arena' ? null : (
          <Button
            variant="ghost"
            onClick={onExit}
            className={onDark ? 'text-white hover:bg-white/10 hover:text-white' : ''}
          >
            Retour
          </Button>
        )}
      </div>
    )
  }

  // -------------------------------------------------------------------- done
  if (phase === 'done' && variant !== 'traque') {
    const portrait = (
      <div className="animate-in zoom-in text-6xl duration-500">
        {outcome === 'won' ? (
          '👑'
        ) : character.image ? (
          <Image
            src={character.image}
            alt=""
            width={112}
            height={112}
            aria-hidden="true"
            className="mx-auto"
          />
        ) : (
          character.emoji
        )}
      </div>
    )
    const bandeau =
      outcome === 'won' && eventFight ? (
        <p className="animate-in slide-in-from-bottom-2 flex items-center gap-2 rounded-full bg-highlight px-4 py-1.5 text-sm font-bold text-foreground duration-500">
          <span aria-hidden="true">🏆</span>
          {trophy === false
            ? 'Trophée déjà en poche cette semaine.'
            : `Trophée ${character.name} débloqué !`}
        </p>
      ) : outcome === 'won' && (rankedUp || rank === MAX_BOSS_RANK) ? (
        <p className="animate-in slide-in-from-bottom-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary duration-500">
          {rankedUp
            ? `${character.name} passe au ${RANK_LABELS[rank].toLowerCase()} — ${RANK_STATS[rank].hp} PV. Il reviendra plus fort.`
            : `Rang max — tu domines ${character.name}. 👑`}
        </p>
      ) : null
    return (
      <FinDePartie
        mode="boss"
        score={scoreCombat}
        titreAttente={
          outcome === 'won' ? `${character.name} est vaincu !` : `${character.name} t’a eu…`
        }
        detail={
          <>
            <span className="font-heading italic">
              « {outcome === 'won' ? character.defeat : character.victory} »
            </span>
            <br />
            {outcome === 'won'
              ? `${correct} coups portés en ${answeredCount} questions.`
              : `Il lui restait ${boss.hp} PV. Reviens plus fort — il t'attend.`}
          </>
        }
        bilan={bilan}
        enAttente={enAttente}
        recordLocalAvant={0}
        gains={gains}
        saved={saved}
        onRejouer={() => start(eventFight && outcome !== 'won')}
        libelleRejouer={outcome === 'won' ? 'Rejouer' : 'Revanche'}
        avant={portrait}
        apres={
          <>
            {bandeau}
            {rewardSlot}
          </>
        }
        boutons={
          variant === 'arena' ? null : (
            <Button variant="outline" size="lg" onClick={onExit} className="w-full">
              Retour
            </Button>
          )
        }
      />
    )
  }

  if (phase === 'done') {
    // La Traque (04/10/2026, Lucas : « améliore le rendu, ne compte pas le
    // nombre d'essais ; le bouton Retour à l'arène ne va pas ») : le portrait
    // du boss, le verdict et sa réplique, les PV qu'il lui restait en barre,
    // puis deux boutons pleins l'un sous l'autre.
    const pvRestants = Math.max(0, boss.hp)
    return (
      <div
        className={cn(
          'mx-auto flex w-full max-w-xl flex-col items-center gap-4 pt-2 text-center',
          onDark && 'text-white',
        )}
      >
        {enPied ? (
          // LE VERDICT DANS LE REPAIRE (12/11/2026) : assommé si on l'a eu,
          // triomphant s'il nous a eus, et sa réplique dans la bulle.
          <BossEnPied
            boss={character}
            moment={outcome === 'won' ? 'vaincu' : 'vainqueur'}
            ruban={outcome === 'won' ? { texte: 'Victoire', ton: 'or' } : { texte: 'Défaite', ton: 'corail' }}
            titre={outcome === 'won' ? `${character.name} est ${accorde(character, 'vaincu', 'vaincue')} !` : `${character.name} t’a eu…`}
            replique={outcome === 'won' ? character.defeat : character.victory}
          />
        ) : (
          <>
            <div className="animate-in zoom-in-95 relative w-full max-w-sm duration-500">
              <BossPortrait
                boss={character}
                priority
                className={cn('aspect-[5/4] w-full rounded-carte shadow-carte', outcome === 'won' && 'grayscale-[0.6]')}
                fondu="from-black/80"
                sizes="24rem"
              />
              <div className="absolute inset-x-0 bottom-0 px-4 pb-4 text-white">
                <h1 className="font-heading text-3xl leading-tight font-extrabold drop-shadow">
                  {outcome === 'won' ? `${character.name} est vaincu !` : `${character.name} t’a eu…`}
                </h1>
              </div>
            </div>

            <p className="font-heading text-lg italic text-balance">
              « {outcome === 'won' ? character.defeat : character.victory} »
            </p>
          </>
        )}

        {outcome === 'won' ? (
          <p className="rounded-full border-2 border-white/70 bg-card px-4 py-1.5 text-sm font-extrabold text-foreground shadow-[0_4px_0_rgba(0,0,0,0.35)]">
            {correct} coups portés en {answeredCount} questions
          </p>
        ) : (
          <div className="w-full max-w-sm rounded-3xl border-2 border-white/70 bg-card p-3.5 text-foreground shadow-[0_4px_0_rgba(0,0,0,0.35)]">
            <div className="mb-1.5 flex items-baseline justify-between text-sm font-extrabold">
              <span>Il lui restait</span>
              <span className="tabular-nums">
                {pvRestants} / {stats.hp} PV
              </span>
            </div>
            <div
              className="h-3 w-full overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-label={`Points de vie restants de ${character.name}`}
              aria-valuemin={0}
              aria-valuemax={stats.hp}
              aria-valuenow={pvRestants}
            >
              <div
                className="h-full rounded-full bg-destructive"
                style={{ width: `${(pvRestants / stats.hp) * 100}%` }}
              />
            </div>
            {surTableau ? null : (
              <p className="mt-2 text-sm font-bold text-muted-foreground">
                {canRetry ? 'Il est encore là : reprends-le tout de suite.' : 'Reviens plus fort, il t’attend.'}
              </p>
            )}
          </div>
        )}

        {outcome === 'won' && rankedUp ? (
          <p className="animate-in slide-in-from-bottom-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-highlight duration-500">
            {`${character.name} passe au ${RANK_LABELS[rank].toLowerCase()} — ${RANK_STATS[rank].hp} PV. Il reviendra plus fort.`}
          </p>
        ) : null}

        {/* Gemmes versées et « ouvrir la fiche » : c'est l'appelant qui a parlé
            au serveur. */}
        {rewardSlot}

        <PanneauRecompenses gains={gains} className="w-full max-w-sm" />

        {saved === true ? (
          <p className={cn('text-sm font-bold', inkSoft)}>Journée validée, ta série continue.</p>
        ) : saved === false ? (
          <p className={cn('text-sm', inkSoft)}>Combat non enregistré (connecte-toi pour garder ta progression).</p>
        ) : null}

        <div className="flex w-full max-w-sm flex-col gap-2.5">
          {/* La victoire consomme la fenêtre, la DÉFAITE non : tant que l'heure
              court, la revanche est là. C'est l'appelant qui le dit. */}
          {variant === 'traque' ? (
            canRetry ? (
              <Button size="xl" shine className="w-full" onClick={() => start(false)}>
                <RotateCcw /> Revanche
              </Button>
            ) : null
          ) : (
            <Button size="xl" className="w-full" onClick={() => start(eventFight && outcome !== 'won')}>
              <RotateCcw /> {outcome === 'won' ? 'Rejouer' : 'Revanche'}
            </Button>
          )}
          {variant === 'arena' ? null : (
            <Button variant="secondary" size="lg" className="w-full" onClick={onExit}>
              {variant === 'traque' ? 'Retour à l’arène' : 'Retour'}
            </Button>
          )}
        </div>
      </div>
    )
  }

  // ----------------------------------------------------------------- combat
  if (!question) return null

  if (enHeros && heros) {
    return (
      <CombatGardien
        gardien={character}
        rang={rank}
        libelleRang={reglesActives ? libelleRang : undefined}
        titre={titreLice}
        pv={boss.hp}
        pvMax={stats.hp}
        vies={boss.lives}
        viesMax={stats.lives}
        repondues={answeredCount}
        question={question}
        selected={selected}
        onAnswer={answer}
        onAbandon={onExit}
        moi={heros.moi}
        herosCle={heros.cle}
      />
    )
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-3">
      {/* Le boss : médaillon, barre de PV, tes cœurs en face. */}
      <div className="rounded-2xl bg-primary p-3 text-primary-foreground shadow-md">
        <div className="flex items-center gap-3">
          <span
            key={boss.hp}
            className="pop-spring flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary-foreground/15 text-2xl"
          >
            <BossFace boss={character} px={44} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5 tracking-wide uppercase">
                {character.name}{' '}
                {eventFight ? (
                  <span className="rounded-full bg-highlight px-1.5 py-px text-[9px] font-extrabold text-foreground">
                    SEMAINE
                  </span>
                ) : (
                  rankStars
                )}
              </span>
              <span className="font-mono tabular-nums">
                {boss.hp}/{stats.hp} PV
              </span>
            </div>
            <div
              className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-primary-foreground/20"
              role="progressbar"
              aria-label={`Points de vie de ${character.name} : ${boss.hp} sur ${stats.hp}`}
              aria-valuemin={0}
              aria-valuemax={stats.hp}
              aria-valuenow={boss.hp}
            >
              <div
                className="h-full rounded-full bg-destructive transition-all duration-500"
                style={{ width: `${(boss.hp / stats.hp) * 100}%` }}
              />
            </div>
          </div>
          {hearts}
        </div>
      </div>

      {/* Sur la scène sombre de La Traque, la question et les réponses se
          posent sur un PANNEAU opaque : le décor de l'arène passait à travers
          le texte et les cartes de réponse (captures du 30/07). */}
      <div className={cn('flex flex-col gap-2', panel)}>
        {question.subject ? (
          <p className="surtitre">{question.subject}</p>
        ) : null}

        <h2 className="font-heading mb-1 text-xl font-extrabold text-balance">
          {question.prompt}
        </h2>
        {/* Le plateau partagé des jeux et du quiz : juste/faux en rôles
            success/destructive, plus de liste maison en vert Tailwind (audit
            du 23/09/2026). Sur le panneau crème de La Traque, ses plaques
            gardent leur relief propre (contour net + tranche), plus besoin
            du `bg-background` d'avant. La réponse se fige au premier tap. */}
        <AnswerBoard
          options={question.options}
          correctIndex={question.correctIndex}
          selected={selected}
          revealed={answered}
          layout="liste"
          onAnswer={answer}
        />
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {answered
          ? selected === question.correctIndex
            ? `Bonne réponse, ${character.name} est touché`
            : 'Mauvaise réponse, tu perds un cœur'
          : ''}
      </p>

      <button
        type="button"
        onClick={onExit}
        className={cn(
          'mt-2 self-center text-sm underline-offset-4 hover:underline',
          inkSoft,
        )}
      >
        Abandonner le combat
      </button>
    </div>
  )
}
