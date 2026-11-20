'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import bienvenueImage from '@/public/images/onboarding/bienvenue.webp'
import { cn } from '@/lib/utils'
import {
  FRUSTRATIONS,
  GOAL_HEADLINE,
  GRADE_LABELS,
  placementFeedback,
  premiereMission,
  type OnboardingAnswers,
} from '@/lib/welcome'
import type { PlacementQuestion } from '@/lib/placement'
import { portraitSrc, type PortraitKey } from '@/lib/portraits'
import { souscrirePush } from '@/lib/push-client'
import { HEURE_RAPPEL_SOIR, programmerRappelQuotidien, rappelsNatifsDisponibles } from '@/lib/natif/coque'
import { useAppliIos } from '@/components/natif/useAppliIos'
import ConfettiRain from '@/components/ConfettiRain'
import PaywallStuduelPlus, {
  CreationPlanLoader,
  ProjectionProgrammeStep,
} from '@/components/plus/PaywallConversion'
import MarcelParle from './MarcelParle'
import OnbButton from './OnbButton'
import {
  IllustrationCircle,
  ProgressHeader,
  StepHead,
  usePressFx,
} from './OnbBits'
import { playPop } from './onbSound'

// ---------------------------------------------------------------------------
// Écran 9 — Placement (intro)
// ---------------------------------------------------------------------------
export function PlacementIntroStep({
  loading,
  onStart,
  onSkip,
}: {
  loading?: boolean
  onStart: () => void
  onSkip: () => void
}) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <MarcelParle
          grand
          pose="loupe"
          titre="On évalue ton niveau ?"
          sous="5 questions rapides pour caler ton plan pile au bon niveau. Aucune mauvaise réponse, promis."
        />
      </div>
      <div className="mt-auto flex flex-col gap-2.5 pt-4">
        <OnbButton disabled={loading} onClick={onStart}>
          {loading ? 'Préparation…' : 'Commencer le test'}
        </OnbButton>
        <OnbButton variant="ghost" disabled={loading} onClick={onSkip}>
          Je débute, passer
        </OnbButton>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Écran 10 — Mini-quiz de placement (réel, corrigé, avec vies)
// ---------------------------------------------------------------------------

// Ce qu'on dit après la vérification. Une bonne réponse est saluée, une
// mauvaise est DÉDRAMATISÉE et corrigée : l'écran d'intro a promis « aucune
// mauvaise réponse », la correction doit le tenir — on montre la bonne réponse
// sans jamais compter la faute contre l'élève.
const FEEDBACK_OK = ['Bien joué !', 'Exact !', 'Et de une !', 'Tu gères !']
const FEEDBACK_KO = ['Pas grave, on continue.', 'C’était piégeux.', 'Tu la connaîtras au prochain quiz.']

export function PlacementQuizStep({
  progress,
  questions,
  onBack,
  onDone,
}: {
  progress: number
  questions: PlacementQuestion[]
  onBack: () => void
  onDone: (correct: number, total: number) => void
}) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [lives, setLives] = useState(3)
  const [correct, setCorrect] = useState(0)

  const q = questions[index]
  // Sécurité : aucune question (liste vide) → on sort proprement. L'appel à
  // onDone (qui met à jour l'état du PARENT) doit passer par un effet, jamais
  // depuis le corps du rendu (mise à jour d'un autre composant pendant le rendu).
  useEffect(() => {
    if (!q) onDone(correct, 0)
  }, [q, correct, onDone])
  if (!q) return null
  const isRight = selected === q.correctIndex

  function check() {
    if (selected === null) return
    setChecked(true)
    if (isRight) {
      setCorrect((c) => c + 1)
      playPop(1.25)
    } else {
      setLives((l) => l - 1)
      playPop(0.8)
    }
  }

  function advance() {
    const answered = index + 1
    // `check()` a déjà décrémenté `lives` (state à jour ici) : ne pas le
    // re-décompter, sinon le test s'arrête une mauvaise réponse trop tôt.
    const isLast = index >= questions.length - 1
    if (isLast || lives <= 0) {
      onDone(correct, answered)
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
    setChecked(false)
  }

  const feedback = checked
    ? isRight
      ? FEEDBACK_OK[index % FEEDBACK_OK.length]
      : FEEDBACK_KO[index % FEEDBACK_KO.length]
    : null

  return (
    <div className="flex flex-1 flex-col">
      <ProgressHeader progress={progress} onBack={onBack} lives={lives} />
      <div className="flex flex-1 flex-col px-[22px] pt-2">
        <p
          className="surtitre mt-1.5 mb-2.5"
          style={{ color: 'var(--onb-mut)' }}
        >
          {q.subject ? `${q.subject} · ` : ''}Question {index + 1}/{questions.length}
        </p>
        <div
          className="mb-4 rounded-[18px] border-2 bg-white p-[18px] text-center text-[20px] leading-[1.3] font-extrabold"
          style={{ borderColor: 'var(--onb-line)' }}
        >
          {q.question}
        </div>
        <div className="mt-auto flex flex-col gap-[11px] pt-6">
          {q.options.map((opt, i) => (
            <QuizOption
              key={i}
              index={i}
              option={opt}
              isSelected={selected === i}
              checked={checked}
              correctIndex={q.correctIndex}
              onSelect={() => setSelected(i)}
            />
          ))}
        </div>
      </div>
      <div className="px-[22px] pt-3 pb-[22px]">
        {/* Le verdict, au-dessus du bouton : lu au lecteur d'écran, et posé
            là où l'œil arrive après avoir tapé. */}
        <p
          aria-live="polite"
          className="mb-2 min-h-[20px] text-center text-[14px] font-extrabold"
          style={{ color: isRight ? '#2AA36B' : 'var(--onb-mut)' }}
        >
          {feedback}
        </p>
        {checked ? (
          <OnbButton onClick={advance}>
            {isRight ? 'Continuer' : 'On continue'}
          </OnbButton>
        ) : (
          <OnbButton disabled={selected === null} onClick={check}>
            Vérifier
          </OnbButton>
        )}
      </div>
    </div>
  )
}

function answerBorder(
  checked: boolean,
  i: number,
  correctIndex: number,
  isSelected: boolean,
): string {
  if (!checked) return isSelected ? 'var(--onb-pp)' : 'var(--onb-line)'
  if (i === correctIndex) return '#2AA36B'
  if (isSelected) return 'var(--onb-co)'
  return 'var(--onb-line)'
}

function answerBg(
  checked: boolean,
  i: number,
  correctIndex: number,
  isSelected: boolean,
): string {
  if (!checked) return isSelected ? 'var(--onb-pps)' : '#fff'
  if (i === correctIndex) return 'rgba(42,163,107,0.12)'
  if (isSelected) return 'rgba(241,86,108,0.12)'
  return '#fff'
}

// Une réponse du mini-quiz : socle 3D, rebond + son au clic (avant vérification).
function QuizOption({
  index,
  option,
  isSelected,
  checked,
  correctIndex,
  onSelect,
}: {
  index: number
  option: string
  isSelected: boolean
  checked: boolean
  correctIndex: number
  onSelect: () => void
}) {
  const { pop, onPress, onAnimationEnd } = usePressFx()
  const border = answerBorder(checked, index, correctIndex, isSelected)
  const bg = answerBg(checked, index, correctIndex, isSelected)
  return (
    <button
      type="button"
      disabled={checked}
      onClick={() => {
        onPress()
        onSelect()
      }}
      onAnimationEnd={onAnimationEnd}
      className={cn(
        'onb-card flex items-center gap-3 p-[15px] text-left text-[15px] font-extrabold',
        pop && 'onb-pop',
      )}
      style={{ borderColor: border, background: bg }}
    >
      <span
        className="flex shrink-0 items-center justify-center rounded-lg border-2 text-[13px] font-extrabold"
        style={{
          width: 26,
          height: 26,
          borderColor: isSelected ? 'var(--onb-pp)' : 'var(--onb-line)',
          color: isSelected ? 'var(--onb-pp)' : 'var(--onb-mut)',
        }}
      >
        {index + 1}
      </span>
      <span className="min-w-0 flex-1">{option}</span>
    </button>
  )
}

// ---------------------------------------------------------------------------
// Écran 10ter — Le résultat du placement (ajouté le 22/09/2026)
//
// Le quiz est la démonstration ; l'écran d'après en est la RÉCOMPENSE. Avant,
// la dernière réponse validée ouvrait directement la grille des blasons : le
// score n'était jamais dit, le niveau jamais nommé, et l'élève ne savait pas
// ce que ces cinq questions avaient changé. Ici : le score en grand, le niveau
// en pastille, une phrase qui relie le score au plan — et des confettis quand
// c'est mérité. Le crayon ne juge pas : un 1/5 s'appelle « On part des bases ».
// ---------------------------------------------------------------------------
export function PlacementResultStep({
  answers,
  onContinue,
}: {
  answers: OnboardingAnswers
  onContinue: () => void
}) {
  const fb = placementFeedback(answers.placement)
  // Sans résultat (quiz sauté, écran atteint par un brouillon incohérent), on
  // n'affiche rien de vide : on passe.
  useEffect(() => {
    if (!fb) onContinue()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fb === null])
  if (!fb) return null

  return (
    <div className="relative flex flex-1 flex-col">
      {fb.celebration ? <ConfettiRain /> : null}
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p
          className="surtitre"
          style={{ color: 'var(--onb-mut)' }}
        >
          Ton placement
        </p>
        <p
          className="onb-word mt-2 text-[64px] leading-none tabular-nums"
          style={{ color: 'var(--onb-pp)' }}
          aria-label={`Score ${fb.score}`}
        >
          {fb.score}
        </p>
        <span
          className="mt-4 inline-block rounded-full px-[14px] py-[6px] text-[13px] font-extrabold tracking-[0.06em] uppercase"
          style={{
            background: fb.level === 'avance' ? 'var(--onb-yl)' : 'var(--onb-pps)',
            color: fb.level === 'avance' ? '#5a3d00' : 'var(--onb-pp)',
          }}
        >
          Niveau {fb.levelLabel}
        </span>
        <div className="mt-5 max-w-[300px]">
          <StepHead center title={fb.titre} subtitle={fb.phrase} />
        </div>
      </div>
      <div className="mt-auto pt-4">
        <OnbButton onClick={onContinue}>Continuer</OnbButton>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Écran 11 — Défie tes amis (invitation par partage natif)
// ---------------------------------------------------------------------------
function HeroMedaillon({
  avatarKey,
  nom,
  ringColor,
}: {
  avatarKey: string
  nom: string
  ringColor: string
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span
        className="relative grid size-[96px] place-items-center overflow-hidden rounded-full border-[3px] bg-white shadow-[0_4px_0_var(--onb-line-d)]"
        style={{ borderColor: ringColor }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portraitSrc(avatarKey as PortraitKey)}
          alt={nom}
          width={384}
          height={384}
          className="size-full object-cover"
        />
      </span>
      <span className="text-[12.5px] font-extrabold" style={{ color: 'var(--onb-ink)' }}>
        {nom}
      </span>
    </div>
  )
}

export function FriendsStep({
  onInvited,
  onSkip,
}: {
  onInvited: () => void
  onSkip: () => void
}) {
  async function invite() {
    const url = typeof window !== 'undefined' ? window.location.origin : ''
    const shareData = {
      title: 'Studuel',
      text: 'Rejoins-moi sur Studuel : on révise en se défiant en duel 1v1 💪',
      url,
    }
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share(shareData)
      } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareData.text} ${url}`)
      }
    } catch {
      // Partage annulé par l'utilisateur : on n'interrompt pas le parcours.
    }
    onInvited()
  }

  return (
    <div className="flex flex-1 flex-col">
      <MarcelParle
        pose="jeu"
        titre="Réviser, c’est mieux en duel"
        sous="Défie tes amis ou des rivaux en 1v1. Le premier à tout juste remporte la manche… et les XP."
      />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="onb-card flex w-full items-center justify-around px-5 py-6">
          <HeroMedaillon
            avatarKey="demi-elfe-mage"
            nom="Mage de feu"
            ringColor="var(--onb-pp)"
          />
          <span
            className="onb-word grid size-12 place-items-center rounded-full border-2 text-[20px]"
            style={{
              background: '#FFF7E0',
              borderColor: 'var(--onb-yl)',
              color: '#A86B00',
              boxShadow: '0 3px 0 var(--onb-yld)',
            }}
          >
            VS
          </span>
          <HeroMedaillon
            avatarKey="elfe-rodeur"
            nom="Rôdeur des neiges"
            ringColor="var(--onb-yl)"
          />
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-2.5 pt-4">
        <OnbButton onClick={invite}>Inviter mes amis</OnbButton>
        <OnbButton variant="ghost" onClick={onSkip}>
          Plus tard
        </OnbButton>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Écran 12 — Notifications (abonnement push RÉEL, cf. lib/push-client)
//
// L'écran demandait la permission de l'OS et rien d'autre : `notify_opt_in`
// passait à vrai, et aucun rappel ne pouvait partir (pas de worker, pas
// d'abonnement). Il passe désormais par le même chemin que la carte
// « Rappels » du compte. Un refus ou une panne ne bloque jamais : on note la
// réponse et on avance — le compte permet de réessayer.
//
// Dans l'app iPhone (20/11/2026), le push web n'existe pas : « Activer »
// programme le rappel LOCAL du soir (lib/natif/coque), comme la carte du
// compte. iOS pose sa question à cet appui, jamais avant ; un refus avance
// pareil.
// ---------------------------------------------------------------------------
export function NotificationsStep({
  onDecided,
}: {
  onDecided: (enabled: boolean) => void
}) {
  const [busy, setBusy] = useState(false)
  const ios = useAppliIos()

  async function enable() {
    setBusy(true)
    const resultat = rappelsNatifsDisponibles()
      ? await programmerRappelQuotidien(HEURE_RAPPEL_SOIR.heure, HEURE_RAPPEL_SOIR.minute)
      : await souscrirePush()
    setBusy(false)
    onDecided(resultat === 'on')
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <MarcelParle
          grand
          pose="flamme"
          titre="On te rappelle de réviser ?"
          sous={
            ios
              ? 'Un rappel chaque soir à 18 h 30 pour garder ta série. Rien d’autre.'
              : 'Un rappel le matin quand des cartes t’attendent, un coup de pouce le soir pour garder ta série. Rien d’autre.'
          }
        />
      </div>
      <div className="mt-auto flex flex-col gap-2.5 pt-4">
        <OnbButton disabled={busy} onClick={enable}>
          {busy ? 'Un instant…' : 'Activer les rappels'}
        </OnbButton>
        <OnbButton variant="ghost" disabled={busy} onClick={() => onDecided(false)}>
          Non merci
        </OnbButton>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Écran 14 — « Bienvenue à l'académie » (la fin du parcours)
//
// Il a été une carte de joueur à trois lignes (classe, objectif, duels), puis
// un récapitulatif du plan ; depuis le 13/10/2026 c'est le pendant de
// l'accueil : l'académie plein écran, le joueur qu'on vient de créer, et UNE
// première mission, celle qui découle de l'objectif (cf. premiereMission).
// ---------------------------------------------------------------------------
export function PlanStep({
  answers,
  subjectCount,
  onFinish,
  finishing,
  sansOffre = false,
}: {
  answers: OnboardingAnswers
  subjectCount: number
  onFinish: () => void
  finishing: boolean
  /** La version d'un store ne montre aucune offre en euros (lib/canal.ts) :
   *  la projection mène droit à la première mission. */
  sansOffre?: boolean
}) {
  // Séquence de conversion en 4 temps inspirée des meilleures apps (Duolingo, Shinobi) :
  //   1. 'calcul'     — « Je crée ton plan personnalisé ! » (Labor Illusion, Image 1)
  //   2. 'projection' — « Ton programme personnalisé est prêt ! » + Courbe (Image 2)
  //   3. 'paywall'    — Paywall Studuel+ 7 jours gratuits + Exit-Intent -42 % sur la croix (Images 3 & 4)
  //   4. 'mission'    — Bienvenue à l'académie & lancement de la première mission
  const [sousEtape, setSousEtape] = useState<'calcul' | 'projection' | 'paywall' | 'mission'>('calcul')

  const gradeLabel = answers.grade
    ? (GRADE_LABELS[answers.grade] ?? answers.grade)
    : '—'
  const mission = premiereMission(answers)
  const frustrationInfo = FRUSTRATIONS.find((f) => f.value === answers.frustration)
  const headline = answers.goal ? GOAL_HEADLINE[answers.goal] : 'Ton programme sur-mesure est prêt !'

  if (sousEtape !== 'mission') {
    return (
      <div className="flex flex-1 flex-col">
        {sousEtape === 'calcul' ? (
          <CreationPlanLoader
            answers={answers}
            onReady={() => setSousEtape('projection')}
          />
        ) : sousEtape === 'projection' ? (
          <ProjectionProgrammeStep
            answers={answers}
            onContinue={() => setSousEtape(sansOffre ? 'mission' : 'paywall')}
          />
        ) : (
          <PaywallStuduelPlus
            answers={answers}
            ctaGratuitLabel="Découvrir ma première mission"
            onCloseFinal={() => setSousEtape('mission')}
          />
        )}
      </div>
    )
  }

  return (
    // Pas de `relative` ici : le fond `absolute inset-0` se cale sur l'écran
    // entier (le conteneur fixe du flux), pas sur la colonne à marges.
    <div className="flex flex-1 flex-col">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image src={bienvenueImage} alt="" fill priority sizes="100vw" className="object-cover object-[50%_30%]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(43,35,80,0) 20%, rgba(43,35,80,0.65) 50%, rgba(43,35,80,0.95) 100%)',
          }}
        />
      </div>
      <ConfettiRain />
      {/* Marcel, le prof particulier, livre son bilan personnalisé. */}
      <div className="relative flex flex-1 flex-col justify-center pt-5">
        <MarcelParle
          grand
          clair
          pose="fete"
          titre={headline}
          sous="Moi, Marcel, ton prof particulier, j’ai préparé ton plan sur-mesure."
        />
      </div>

      <div className="relative mt-auto pt-4">
        {/* Le joueur : son blason, sa classe, son âge, son rythme. */}
        <div className="mb-2.5 flex items-center gap-3 rounded-[18px] bg-white/95 px-3.5 py-2.5">
          {answers.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={portraitSrc(answers.avatar)}
              alt=""
              width={384}
              height={384}
              className="size-12 shrink-0 rounded-full object-cover ring-2 ring-[var(--onb-yl)]"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-tight font-extrabold">Ton profil élève est prêt</p>
            <p className="text-[12.5px] font-bold" style={{ color: 'var(--onb-mut)' }}>
              {gradeLabel}
              {answers.age ? ` · ${answers.age} ans` : ''} · {subjectCount} matière{subjectCount > 1 ? 's' : ''} · {answers.dailyGoalMinutes} min/j
            </p>
          </div>
        </div>
        {frustrationInfo ? (
          <div
            className="mb-2.5 rounded-[16px] border-2 px-3.5 py-2.5"
            style={{ borderColor: 'var(--onb-pp)', background: 'rgba(243, 238, 255, 0.96)' }}
          >
            <p className="text-[11px] font-black tracking-wider uppercase" style={{ color: 'var(--onb-pp)' }}>
              Plan d’action de Marcel · Ton prof particulier
            </p>
            <p className="mt-0.5 text-[13px] leading-snug font-bold" style={{ color: 'var(--onb-ink)' }}>
              {frustrationInfo.solutionMarcel}
            </p>
          </div>
        ) : null}
        {/* La première mission : un geste concret. */}
        <div
          className="rounded-[18px] border-2 p-3.5"
          style={{ borderColor: 'var(--onb-yl)', background: '#FFF7E0' }}
        >
          <p className="surtitre" style={{ color: '#a06d00' }}>
            Ta première mission
          </p>
          <p className="mt-0.5 text-[15.5px] leading-tight font-extrabold">{mission.titre}</p>
          <p className="mt-0.5 text-[13px] leading-[1.35] font-semibold" style={{ color: 'var(--onb-mut)' }}>
            {mission.detail}
          </p>
        </div>
        <div className="pt-3">
          <OnbButton disabled={finishing} onClick={onFinish}>
            {finishing ? 'Un instant…' : 'C’est parti'}
          </OnbButton>
        </div>
      </div>
    </div>
  )
}
