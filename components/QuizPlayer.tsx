'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import PrechargeAuRepos from '@/components/PrechargeAuRepos'
import Link from 'next/link'
import Image from 'next/image'
import { recordTestSession } from '@/app/test/actions'
import { recordReviewAnswers } from '@/app/reviser/actions'
import type { ReviewAnswer } from '@/lib/srs'
import { sfx, buzz, isSoundOn } from '@/lib/sounds'
import { bestStreak } from '@/lib/juice'
import { missedQuestions, canRetryMissed } from '@/lib/quiz-retry'
import { verdictFor, verdictSrc } from '@/lib/verdict'
import ComboBadge from '@/components/ComboBadge'
import { formatDureeTotale } from '@/lib/quiz-bilan'
import {
  budgetChrono,
  chronoApresReponse,
  chronoEnAlerte,
  chronoRatio,
  chronoTick,
  formatChrono,
  tempsEcoule,
} from '@/lib/quiz-chrono'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import PretQuiz from '@/components/quiz/PretQuiz'
import BarreManche from '@/components/quiz/BarreManche'
import SignalerQuestion from '@/components/quiz/SignalerQuestion'
import MarcelSurQuestion from '@/components/quiz/MarcelSurQuestion'
import BoutonMarcelQuestion from '@/components/quiz/BoutonMarcelQuestion'
import { xpMancheQuiz, xpMinimumQuiz, xpReponseQuiz } from '@/lib/economie'
import { compteAcquises, type QuizSuivant } from '@/lib/quiz-suivant'
import {
  chronoDeReprise,
  copieEncoreValable,
  creerBrouillon,
  estFrais,
  plusRecent,
  reconstruirePaquet,
  type BrouillonQuiz,
} from '@/lib/quiz-brouillon'
import {
  oublierBrouillon,
  poserBrouillon,
  recopierBrouillon,
  stockBrouillons,
  stockCloses,
} from '@/lib/quiz-brouillon-local'
import { UNITES, plusQue } from '@/lib/boucle-ouverte'
import RepriseManche from '@/components/quiz/RepriseManche'
import {
  preparerCelebration,
  type Celebration,
} from '@/lib/serie-celebration'
import SerieCelebration from '@/components/quiz/SerieCelebration'
import EnonceATrou from '@/components/quiz/EnonceATrou'
import { consigneTrou, estTexteATrou } from '@/lib/quiz-trous'
import { separerFigure } from '@/lib/figures/question'
import FigureDeQuestion from '@/components/figures/FigureDeQuestion'
import IconeUnite from '@/components/recompenses/IconeUnite'
import {
  origineUnique,
  useRecompenses,
} from '@/components/recompenses/RecompensesProvider'
import { agregerGains, libelleGain, type Gain } from '@/lib/gains'
import { useWorkTimer } from '@/components/useWorkTimer'
import BackButton from '@/components/BackButton'
import QuitGuardButton from '@/components/QuitGuardButton'
import AnswerBoard from '@/components/jeux/AnswerBoard'
import { layoutForQuestion } from '@/lib/quiz-layout'
import BossApparition from '@/components/defi/BossApparition'
import QuizFeedbackMascotte from '@/components/QuizFeedbackMascotte'
import { feedbackTitle, reactionSrc } from '@/lib/quiz-feedback'
import type { TraqueApparition } from '@/lib/traque'
import {
  Check,
  CircleCheck,
  CircleX,
  Clock,
  ListChecks,
  Play,
  RefreshCw,
  RotateCcw,
  TimerOff,
  ArrowLeft,
  X,
  Volume2,
} from 'lucide-react'
import XpIcon from '@/components/ui/XpIcon'
import SheetShell from '@/components/defi/SheetShell'
import { Button } from '@/components/ui/button'
import TeteParlante from '@/components/marcel/TeteParlante'
import { useVoixHaute } from '@/components/voix/useVoixHaute'
import { estPrimaire, lectureVoix, phrasesDeCorrection, phrasesDeQuestion } from '@/lib/primaire'
import TexteRiche from '@/components/encyclopedie/TexteRiche'
import { cn } from '@/lib/utils'
import type { QuizQuestion } from '@/lib/types'

/**
 * LA ROBE DE LA SESSION : le violet de l'app, toujours.
 *
 * Elle prenait la couleur de la matière (`subjectRobe`) — un lavis rouge pour
 * l'allemand, bleu pour les maths — et cette teinte remontait jusque sur
 * « Valider » et la barre de progression. Depuis le 23/09/2026, la teinte d'une
 * matière est une IDENTITÉ (la vignette dans l'angle la dit), jamais un rôle :
 * le quiz se joue sur le mur crème de l'app, et ce qui se clique est violet.
 * La robe reste posée pour `AnswerBoard`, qui lit `--jeu-accent` pour cerner
 * la réponse choisie : violet, donc, comme partout ailleurs.
 */
const ROBE_QUIZ = 'robe-purple'

/**
 * La réponse d'une question passée sans que l'élève en propose une. Jamais
 * égale à un index d'option, donc toujours comptée ratée — par le score, par
 * `missedQuestions` et par la répétition espacée.
 *
 * Le bouton « Je ne sais pas » qui l'empruntait a été retiré ; le garde-fou
 * reste, parce que `valider` accepte toujours `null` et que le jour où une
 * question se solde sans choix (un chrono, un abandon), elle doit compter
 * ratée plutôt que de passer pour la première option.
 */
const SANS_REPONSE = -1

/** Le bilan de fin : une case (chiffre en Baloo, légende dessous) et un geste discret. */
const CASE_BILAN = 'flex min-w-0 flex-1 flex-col items-center gap-1 px-2 text-foreground'
const CHIFFRE_BILAN = 'font-heading text-3xl leading-none font-extrabold tabular-nums'
const LEGENDE_BILAN = 'text-xs font-bold text-foreground/60'
const GESTE_BILAN =
  'font-heading flex min-h-12 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-card px-3 text-sm font-extrabold text-foreground ring-1 ring-black/5 transition active:translate-y-px'

// Session de quiz (template « structure des cours ») : à chaque réponse, l'élève
// voit tout de suite si c'est juste ou faux, la bonne réponse et l'explication,
// puis passe à la suivante d'un tap. Le score + le récap complet restent à la
// fin. (L'examen blanc, lui, garde la correction différée — autre composant.)

// Message de la mascotte selon le score.
export default function QuizPlayer({
  quizId,
  title,
  questions: allQuestions,
  deck = null,
  subject = null,
  subjectSlug = null,
  tempsTotalSecondes = 0,
  backHref = '/reviser',
  record = true,
  gradeLevel = null,
  maitrise = null,
  quizSuivant = null,
  chrono = true,
  brouillonServeur = null,
  niveau = null,
  reserveReprise = null,
}: {
  quizId: string
  title: string
  questions: QuizQuestion[]
  /**
   * Le paquet RÉELLEMENT SERVI, quand il est plus court que le quiz : la
   * session d'entraînement composée par le moteur de sélection pour un élève
   * qui a déjà passé ce quiz une fois (cf. `app/test/[id]/page.tsx`).
   *
   * `questions` reste le quiz ENTIER — c'est lui qui donne le dénominateur.
   * Une session plus courte est donc `isPartial`, exactement comme un rejeu des
   * erreurs : elle ne recompte pas dans la maîtrise du chapitre, mais elle
   * nourrit la répétition espacée. Tout le mécanisme existait déjà ; il ne lui
   * manquait qu'une seconde façon d'être déclenché.
   */
  deck?: QuizQuestion[] | null
  /** « Débutant » / « Intermédiaire » : le quiz est coupé en deux manches (lib/quiz-niveaux). */
  niveau?: string | null
  /**
   * TOUTES les questions du quiz, quand `questions` n'en est qu'un niveau :
   * une manche gardée (brouillon) se reconstruit dans ce vivier, même si elle
   * vient de l'autre niveau ou d'avant le découpage. Nul : `questions`.
   */
  reserveReprise?: QuizQuestion[] | null
  subject?: string | null
  /**
   * Couleur de la matière (`subjects.color`). Elle donnait sa ROBE à la
   * session ; depuis le 23/09/2026 le quiz se joue en violet sur le mur crème
   * (cf. `ROBE_QUIZ`). Toujours acceptée pour ne rien casser chez les pages qui
   * la passent — elle n'habille plus rien.
   */
  subjectColor?: string | null
  /**
   * Identifiant de la matière (`subjects.slug`) — il donne son ILLUSTRATION
   * (`subjectVignette`). Sans elle, l'écran n'a que sa teinte de fond : la
   * matière se devine, elle ne se voit pas.
   */
  subjectSlug?: string | null
  /** Temps de révision DÉJÀ accumulé (`profiles.work_seconds`), en secondes. */
  tempsTotalSecondes?: number
  backHref?: string
  // `false` pour un quiz PERSONNEL (bibliothèque) : on ne l'enregistre pas comme
  // une session de catalogue (quiz_id absent de `quizzes` → violerait la FK) et
  // il ne doit pas gonfler l'XP / la file « À revoir ».
  record?: boolean
  // Classe du quiz : règle le TON du bilan (« Aïeee… » convient à un 6e, pas à
  // un Terminale qui prépare le bac). Absente pour un quiz personnel.
  gradeLevel?: string | null
  /**
   * Ce que le chapitre a DÉJÀ acquis parmi les questions du quiz entier, lu en
   * base avant la manche (cf. lib/quiz-suivant) : la carte « Questions
   * maîtrisées » y ajoute les réussites du jour. Nul sans mémoire à lire.
   */
  maitrise?: { acquisesIds: string[]; total: number } | null
  /** Le quiz d'après, et l'XP qu'il promet — la tentation de l'écran de fin. */
  quizSuivant?: QuizSuivant | null
  /**
   * LE CHRONO DE LA MANCHE (lib/quiz-chrono) — allumé par défaut. Un budget
   * pour tout le paquet, une bonne réponse rend du temps, et à zéro la manche
   * est ABANDONNÉE : rien n'est écrit. C'est le quiz « à la manière du duel »
   * demandé le 16/09/2026 : on s'entraîne à répondre vite ET bien, sur le
   * rythme de la course. `false` pour un écran qui n'en veut pas.
   */
  chrono?: boolean
  /**
   * LA MANCHE INACHEVÉE gardée en base (migration 604), lue par la page : elle
   * sert quand l'élève a commencé sur un autre appareil. Le brouillon du
   * navigateur, s'il est plus récent, passe devant (lib/quiz-brouillon).
   */
  brouillonServeur?: BrouillonQuiz | null
}) {
  // L'illustration du dossier de la matière — absente pour un quiz détaché.

  // Le paquet EN COURS. Il vaut le quiz complet, sauf après « Revoir mes
  // erreurs », où il ne contient plus que les questions ratées.
  const [questions, setQuestions] = useState<QuizQuestion[]>(
    deck && deck.length > 0 ? deck : allQuestions,
  )
  const [index, setIndex] = useState(0)
  // Choix de l'élève, question par question — la correction se lit dedans.
  const [choices, setChoices] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  // LA CORRECTION EST-ELLE DÉVOILÉE ? Le tap sur une réponse la dévoile
  // (02/12/2026 : plus de bouton « Valider »). L'état reste distinct de
  // `selected` : une question soldée sans choix (`valider(null)`) est
  // corrigée sans réponse désignée.
  const [valide, setValide] = useState(false)
  // Bonnes réponses d'affilée (remise à zéro à la première erreur).
  const [streak, setStreak] = useState(0)
  // Le miroir : erreurs d'affilée, remises à zéro à la première bonne réponse.
  // C'est ce compteur qui fait tomber les cheveux de la mascotte — et sa remise
  // à zéro qui les fait repousser, ce qui est tout le sel du gag.
  const [missStreak, setMissStreak] = useState(0)
  // Meilleure série de la session : sans elle, un « Inarrêtable ×8 » atteint en
  // cours de route ne laisse aucune trace sur l'écran de fin.
  const [, setBest] = useState(0)
  const [finished, setFinished] = useState(false)
  const [saved, setSaved] = useState<boolean | null>(null)
  // La fête de série, quand cette session est la PREMIÈRE du jour. Elle se pose
  // par-dessus tout, avant même l'écran de score : c'est le moment où la case
  // du jour se remplit, et il ne doit pas passer derrière un bilan chiffré.
  const [celebration, setCelebration] = useState<Celebration | null>(null)
  // Le temps de révision de CETTE session. Le hook est monté ici plutôt que via
  // le `<WorkTimer />` de la page : c'est le même compteur, la même écriture
  // vers /api/work-time — mais sa valeur devient AFFICHABLE, et on ne peut pas
  // en avoir deux sans compter le temps en double.
  const secondesTravail = useWorkTimer()
  // Le chrono du hook ne s'arrête PAS à la fin du quiz — et c'est voulu :
  // l'élève qui lit la correction travaille encore, et ces minutes doivent
  // continuer d'aller au total du profil (c'est ce que faisait déjà le
  // `<WorkTimer />` de la page). Mais le chiffre AFFICHÉ, lui, annonce « le
  // temps que tu viens de faire » sur CETTE manche : il doit se figer au
  // moment du bilan, sinon il grimpe sous les yeux de l'élève et ne veut plus
  // rien dire.
  // Le chiffre est CUMULATIF sur toute la visite, et figé à chaque bilan.
  //
  // Il a d'abord compté par manche, remis à zéro au rejeu : le second bilan
  // affichait alors le temps du seul rejeu, comme si les minutes du quiz
  // d'avant avaient été perdues. Or refaire ses erreurs est du travail EN PLUS,
  // pas du travail à la place — et c'est déjà ainsi que le total du profil le
  // compte (le chrono ne s'arrête jamais). Les deux chiffres disent maintenant
  // la même chose.
  //
  // Le temps passé à LIRE la correction entre deux manches y est inclus, et
  // c'est voulu : relire ses erreurs est de la révision, et ces secondes sont
  // de toute façon déjà versées au total.
  const [, setSecondesAffichees] = useState<number | null>(
    null,
  )
  // La Traque : ce quiz vient-il de faire sortir un gardien de sa tanière ? Le
  // serveur le dit en enregistrant la session ; le rideau s'ouvre par-dessus
  // l'écran de fin, jamais au milieu d'une question.
  const [apparition, setApparition] = useState<TraqueApparition | null>(null)
  // Ce que la session a RAPPORTÉ, tel que la base l'a écrit. Vide sur un rejeu
  // (l'XP d'un chapitre déjà maîtrisé ne se repaye pas) : le panneau ne
  // s'affiche alors pas, plutôt que d'annoncer un gain qui n'existe pas.
  const [gains, setGains] = useState<Gain[]>([])
  // La correction est REPLIÉE à l'arrivée : elle se consulte, elle ne s'impose
  // pas (cf. l'écran de fin, plus bas).
  const [correctionOuverte, setCorrectionOuverte] = useState(false)
  // LE CHRONO DE LA MANCHE. Le temps qui reste, en secondes, et son miroir en
  // ref pour que l'intervalle et `valider` lisent la même valeur sans attendre
  // un rendu. Le budget est celui du PAQUET SERVI (un rejeu des erreurs, plus
  // court, a un budget plus court).
  const [secondesRestantes, setSecondesRestantes] = useState(() =>
    budgetChrono(questions.length),
  )
  const secondesRef = useRef(secondesRestantes)
  const [budget, setBudget] = useState(secondesRestantes)
  // Le chrono est tombé à zéro : la manche est abandonnée, rien n'est écrit.
  const [horsDelai, setHorsDelai] = useState(false)
  // « PRÊT ? » (30/11/2026) : le décompte 3 · 2 · 1 avant la première
  // question. Le chrono attend qu'il soit levé.
  const [pret, setPret] = useState(false)
  // MARCEL DIT LA QUESTION : ses lèvres bougent le temps de la phrase (à peu
  // près le débit d'une lecture à voix haute), puis il se tait et attend.
  // La clé de la dernière question qu'il a FINI de dire : il parle tant que
  // la question affichée n'est pas celle-là (aucun setState hors du minuteur).
  const [ditJusquA, setDitJusquA] = useState<string | null>(null)
  // L'XP des éclairs encore EN VOL vers la pastille du haut : elle ne compte
  // que ce qui s'y est posé.
  const [xpEnVol, setXpEnVol] = useState(0)
  // Marcel sur la question, par-dessus la manche (la flèche y ramène).
  const [marcelOuvert, setMarcelOuvert] = useState(false)
  // La case « Gagné » du bilan sert de point de DÉPART aux jetons : c'est d'elle
  // qu'ils jaillissent pour rejoindre le bandeau du haut.
  const caseGainRef = useRef<HTMLLIElement>(null)
  const { celebrer, volerVers } = useRecompenses()
  // Le bouton « Quiz suivant » respire en boucle — sauf en mouvement réduit.
  const reduce = useReducedMotion()
  // Le vol ne se joue qu'une fois. Ces écrans reçoivent une seconde réponse
  // serveur en retard (le bilan des cartes) : sans ce verrou, chaque re-rendu
  // relancerait la volée et le compteur monterait deux fois.
  const envoleRef = useRef(false)

  const question = questions[index]
  // Marcel dit chaque nouvelle question, une fois « Prêt ? » passé : ~280 ms
  // par mot, entre 1,2 et 4 s. Rien à dire tant que l'écran de départ couvre
  // la question, ni sur la feuille de correction.
  const texteQuestion = question?.question ?? ''
  const cleParole = `${index}:${question?.id ?? ''}`
  const marcelParle = pret && texteQuestion.length > 0 && ditJusquA !== cleParole
  useEffect(() => {
    if (!pret || !texteQuestion) return
    const mots = texteQuestion.split(/\s+/).filter(Boolean).length
    const duree = Math.min(4000, Math.max(1200, mots * 280))
    const t = setTimeout(() => setDitJusquA(cleParole), duree)
    return () => clearTimeout(t)
  }, [pret, cleParole, texteQuestion])
  // Rejeu partiel : le paquet en cours ne couvre plus tout le quiz.
  const isPartial = questions.length < allQuestions.length
  // La manche rapporte-t-elle de l'XP ? Sinon ni envol ni total en haut.
  const mancheCompte = record && !isPartial

  // ---------------------------------------------------------------------------
  // LA MANCHE INACHEVÉE (effet Zeigarnik, 28/10/2026 — lib/quiz-brouillon).
  //
  // Chaque réponse validée garde la manche dans le navigateur ; à l'ouverture,
  // une manche gardée de moins d'un jour est PROPOSÉE (« Reprendre à la
  // question 7 ») par-dessus la première question, chrono suspendu. Seuls les
  // quiz du catalogue (`record`) sont gardés : un quiz personnel n'a pas
  // d'adresse où revenir. Le serveur, lui, ne voit rien de neuf — il juge la
  // manche à la fin, comme avant.
  // ---------------------------------------------------------------------------
  const stockLocal = useSyncExternalStore(
    stockBrouillons.abonner,
    stockBrouillons.lire,
    stockBrouillons.serveur,
  )
  // Les manches closes ICI : la copie de la base ne les ressuscite pas.
  const closes = useSyncExternalStore(
    stockCloses.abonner,
    stockCloses.lire,
    stockCloses.serveur,
  )
  // L'heure d'ouverture, figée : « moins d'un jour » se juge une fois.
  const [ouverture] = useState(() => Date.now())
  // L'élève a tranché (reprendre ou recommencer), ou a déjà répondu.
  const [repriseTranchee, setRepriseTranchee] = useState(false)
  const candidatReprise =
    record && !repriseTranchee && index === 0 && choices.length === 0 && !valide && !finished
      ? plusRecent(stockLocal[quizId] ?? null, copieEncoreValable(brouillonServeur, closes))
      : null
  const brouillonARepris =
    candidatReprise && estFrais(candidatReprise, ouverture) ? candidatReprise : null
  const paquetRepris = brouillonARepris
    ? reconstruirePaquet(brouillonARepris, reserveReprise ?? allQuestions)
    : null
  const propositionOuverte = paquetRepris !== null
  // Ce qui reste à recopier en base quand l'élève quittera l'écran : la manche
  // à jour, ou `null` pour l'effacer. Rien tant que rien n'a changé.
  const aRecopierRef = useRef<{ brouillon: BrouillonQuiz | null } | null>(null)

  useEffect(() => {
    if (!record) return
    const envoyer = () => {
      const r = aRecopierRef.current
      if (!r) return
      aRecopierRef.current = null
      recopierBrouillon(quizId, r.brouillon)
    }
    const surMasquage = () => {
      if (document.visibilityState === 'hidden') envoyer()
    }
    document.addEventListener('visibilitychange', surMasquage)
    window.addEventListener('pagehide', envoyer)
    return () => {
      document.removeEventListener('visibilitychange', surMasquage)
      window.removeEventListener('pagehide', envoyer)
      envoyer()
    }
  }, [record, quizId])

  /** La manche est close (finie, abandonnée, recommencée) : on l'oublie partout. */
  const oublierManche = () => {
    if (!record) return
    oublierBrouillon(quizId)
    aRecopierRef.current = { brouillon: null }
  }

  // Réponses de la session pour la répétition espacée (SRS + Revanche) —
  // envoyées en une fois à la fin, en « fire and forget ».
  const reviewsRef = useRef<ReviewAnswer[]>([])
  // Garde anti-double-soumission : un double-tap rapide sur « Continuer » de la
  // dernière question pourrait franchir le garde `selected` (state périmé) et
  // enregistrer la session deux fois.
  const finishedRef = useRef(false)

  // LE VOL DES RÉCOMPENSES (cf. components/recompenses). Une poignée de jetons
  // jaillit de la case « Gagné » et file vers le bandeau, où le compteur monte
  // à mesure qu'ils y tombent.
  //
  // ⚠️ ON ATTEND QUE LE RIDEAU DU GARDIEN SOIT REFERMÉ. Sous une apparition
  // plein écran, les jetons voleraient derrière elle, donc pour personne.
  // `gains` et `apparition` arrivent dans la MÊME réponse : le vol part donc
  // soit tout de suite, soit à la fermeture du rideau, jamais deux fois.
  useEffect(() => {
    if (envoleRef.current || !finished || apparition !== null) return
    if (agregerGains(gains).length === 0) return
    envoleRef.current = true
    // Le délai laisse la case se poser : des jetons qui partent d'un élément
    // encore en train d'apparaître volent depuis un point qui a déjà bougé.
    const t = setTimeout(
      () => celebrer(gains, origineUnique(caseGainRef.current, gains)),
      560,
    )
    return () => clearTimeout(t)
  }, [finished, apparition, gains, celebrer])
  // LE DÉCOMPTE. Il ne court que PENDANT qu'une question attend sa réponse :
  // suspendu pendant la lecture de la correction (`valide`), sinon lire
  // l'explication coûterait des secondes et l'élève apprendrait à ne pas la
  // lire — l'inverse du but. Suspendu aussi quand l'onglet est caché, comme
  // le Contre-la-montre du salon. À zéro : `horsDelai`, et l'écran d'abandon.
  // Suspendu aussi tant que la manche inachevée est proposée : le choix
  // « reprendre ou recommencer » ne coûte pas de secondes.
  useEffect(() => {
    if (!chrono || !pret || finished || valide || horsDelai || propositionOuverte || marcelOuvert) return
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible')
        return
      secondesRef.current = chronoTick(secondesRef.current)
      setSecondesRestantes(secondesRef.current)
      if (tempsEcoule(secondesRef.current)) {
        sfx.wrong()
        setHorsDelai(true)
        // À zéro la manche est abandonnée : la garder pour plus tard
        // contournerait la règle du chrono.
        if (record) {
          oublierBrouillon(quizId)
          aRecopierRef.current = { brouillon: null }
        }
      }
    }, 1000)
    return () => clearInterval(id)
  }, [chrono, pret, finished, valide, horsDelai, propositionOuverte, marcelOuvert, record, quizId])

  // LE PRIMAIRE (08/12/2026, lib/primaire) : Marcel LIT la question et ses
  // réponses, puis la correction. Seul au CP et au CE1 (son coupé : il se tait),
  // au bouton de la bulle au CE2 (et en anglais jusqu'au CM2).
  const lecture = lectureVoix(gradeLevel, subjectSlug)
  const { possible: voixPossible, parle: voixParle, dire, couper } = useVoixHaute()
  useEffect(() => {
    if (lecture !== 'auto' || !voixPossible || !question) return
    if (!pret || finished || horsDelai || propositionOuverte || marcelOuvert) return
    if (!isSoundOn()) return
    dire(
      valide
        ? phrasesDeCorrection(selected === question.correct_index, question)
        : phrasesDeQuestion(question),
    )
    return couper
  }, [lecture, voixPossible, question, pret, finished, horsDelai, propositionOuverte, marcelOuvert, valide, selected, dire, couper])

  // Verrou synchrone anti double-tap sur une option : `selected` (state) ne se
  // met à jour qu'au prochain rendu ; sans ce ref, deux taps rapprochés
  // pousseraient une réponse en double dans reviewsRef. Relâché à la suivante.
  const lockedRef = useRef(false)
  // Verrou d'avancement, relâché au changement d'`index` (donc après re-rendu).
  const advancingRef = useRef(false)

  const finish = (allChoices: number[]) => {
    if (finishedRef.current) return
    finishedRef.current = true
    const score = allChoices.reduce(
      (s, choice, i) => s + (choice === questions[i].correct_index ? 1 : 0),
      0,
    )
    setFinished(true)
    setSecondesAffichees(secondesTravail)
    sfx.complete()
    // La manche est bouclée : plus rien à reprendre.
    oublierManche()
    // Quiz personnel (bibliothèque) : on ne persiste rien (ni session, ni SRS).
    if (!record) return

    // ⚠️ Un REJEU DES ERREURS n'est PAS une session de quiz. `lib/mastery.ts`
    // agrège le MEILLEUR RATIO par quiz : enregistrer un 2/2 obtenu sur les
    // seules questions ratées ferait passer le chapitre à 100 % — donc
    // « maîtrisé », couronne comprise — alors que l'élève avait fait 8/10.
    // On garde donc l'entraînement (SRS, ci-dessous) sans la comptabilité.
    if (!isPartial) {
      recordTestSession(quizId, score, questions.length)
        .then((r) => {
          setSaved(r.saved)
          setApparition(r.apparition)
          setGains(r.gains)
          // L'état de la série lu AVANT l'écriture : c'est lui qui sait si la
          // case du jour était encore vide, donc s'il y a quelque chose à
          // remplir à l'écran.
          if (r.serieAvant) {
            const fete = preparerCelebration(
              r.serieAvant.semaine,
              r.serieAvant.serie,
            )
            if (fete.celebrer) setCelebration(fete)
          }
        })
        .catch(() => setSaved(false))
    }
    // La file « À revoir » est reprogrammée dans TOUS les cas : elle raisonne
    // par question, pas par session — retravailler une erreur est justement
    // l'information la plus utile qu'on puisse lui donner.
    // Le scope, c'est le QUIZ ENTIER : l'avancement et l'ancrage se lisent sur
    // lui, pas sur le paquet servi ce jour-là (une séance d'entraînement de 5
    // questions sur 8 ne fait pas « 100 % du chapitre »).
    // ⚠️ PLUS DE SECOND ARGUMENT. Il demandait au serveur de RELIRE l'état de
    // toutes les questions du quiz après l'écriture — une requête de plus à
    // chaque fin de quiz — pour alimenter les cases « Avancement » et
    // « Ancrage ». Elles ont été supprimées ; la lecture avec elles.
    recordReviewAnswers(reviewsRef.current).catch(() => {})
  }

  // RÉPONDRE EN UN TAP (02/12/2026, Lucas : « on clique sur la réponse et la
  // bonne ou mauvaise réponse s'affiche tout de suite, pas besoin de valider
  // derrière […] ça m'ennuie de valider deux fois »). Le bouton « Valider »
  // avait dédoublé le geste pour qu'un doigt qui ripe ne coûte pas la
  // question ; au chrono, ce second tap pesait plus que le risque — et le
  // « pourquoi » arrive de toute façon sur la feuille de correction. Le tap
  // sur une réponse appelle donc `valider` directement, qui porte le verrou
  // anti-double-tap.

  /**
   * Corrige. `choix` vaut `null` pour « Je ne sais pas » : la question est
   * comptée ratée, et la bonne réponse dévoilée sans en désigner une comme
   * « la tienne » — l'élève n'en a proposé aucune.
   */
  const valider = (choix: number | null) => {
    if (valide || lockedRef.current) return
    lockedRef.current = true
    setSelected(choix)
    setValide(true)
    const good = choix === question.correct_index
    // Série en cours : la récompense MONTE tant qu'on enchaîne, et retombe net
    // à la première erreur. C'est ce qui donne envie de continuer.
    const nextStreak = good ? streak + 1 : 0
    setStreak(nextStreak)
    setMissStreak(good ? 0 : missStreak + 1)
    setBest((b) => bestStreak(b, nextStreak))
    if (good) sfx.correctCombo(nextStreak)
    else sfx.wrong()
    // LE GAIN PART À LA RÉPONSE (02/12/2026, Lucas : « la récompense doit
    // partir dès Valider […] si erreur animation aussi : une erreur = XP =
    // expérience, on doit diminuer le "je me suis trompé, aïe" »). Juste ou
    // faux, les éclairs quittent la réponse pour la pastille du haut — la vague
    // courte d'une quête encaissée (`volerVers`), plus petite sur une erreur
    // (+5) : se tromper rapporte aussi de l'expérience, et ça se voit.
    if (mancheCompte) {
      const montant = xpReponseQuiz(good)
      const pastille = document.querySelector('[data-pastille-manche]')?.getBoundingClientRect()
      if (pastille && pastille.width > 0) {
        // Ils partent de la réponse TAPÉE (à défaut, du bas de l'écran).
        const tapee =
          choix !== null
            ? document
                .querySelectorAll('[data-reponses-quiz] button')
                [choix]?.getBoundingClientRect()
            : undefined
        setXpEnVol((v) => v + montant)
        volerVers(
          montant,
          tapee && tapee.width > 0
            ? { x: tapee.left + tapee.width / 2, y: tapee.top + tapee.height / 2 }
            : { x: window.innerWidth * 0.42, y: window.innerHeight - 96 },
          { x: pastille.left + pastille.width / 2, y: pastille.top + pastille.height / 2 },
          (part) => setXpEnVol((v) => Math.max(0, v - part)),
        )
      }
    }
    buzz(good, nextStreak)
    // Une bonne réponse rend du temps ; une erreur n'en retire pas (elle a
    // déjà coûté le point). Cf. lib/quiz-chrono.
    if (chrono) {
      secondesRef.current = chronoApresReponse(secondesRef.current, good)
      setSecondesRestantes(secondesRef.current)
    }
    reviewsRef.current.push({
      kind: 'question',
      id: question.id,
      subject,
      good,
    })
    setRepriseTranchee(true)
    // LA MANCHE GARDÉE, réponse après réponse. Pas sur la dernière question :
    // l'élève qui la quitte avant « Continuer » retrouvera la manche à
    // l'avant-dernière plutôt qu'un brouillon déjà complet, que rien ne sait
    // reprendre.
    const choixApres = [...choices, choix ?? SANS_REPONSE]
    if (record && choixApres.length < questions.length) {
      const b = creerBrouillon({
        quizId,
        titre: title,
        matiere: subject,
        subjectSlug,
        questionIds: questions.map((q) => q.id),
        choix: choixApres,
        secondes: chrono ? secondesRef.current : null,
        maintenant: new Date(),
      })
      poserBrouillon(b)
      aRecopierRef.current = { brouillon: b }
    }
  }

  /**
   * REPRENDRE LA MANCHE : le paquet du brouillon, ses réponses, et la question
   * suivante. Les réponses déjà données repartent dans la file de répétition
   * espacée (elles n'avaient pas été envoyées : tout part à la fin).
   */
  const reprendre = (b: BrouillonQuiz, paquet: QuizQuestion[]) => {
    setRepriseTranchee(true)
    setPret(true)
    setQuestions(paquet)
    setChoices(b.choix)
    setIndex(b.choix.length)
    setSelected(null)
    setValide(false)
    setStreak(0)
    setMissStreak(0)
    setBest(0)
    reviewsRef.current = b.choix.map((c, i) => ({
      kind: 'question' as const,
      id: paquet[i].id,
      subject,
      good: c === paquet[i].correct_index,
    }))
    lockedRef.current = false
    const secondes = chronoDeReprise(b.secondes) ?? budgetChrono(paquet.length - b.choix.length)
    secondesRef.current = secondes
    setSecondesRestantes(secondes)
    setBudget(Math.max(budgetChrono(paquet.length), secondes))
    // La manche reprise redevient celle de cet appareil.
    if (record) {
      poserBrouillon(b)
      aRecopierRef.current = { brouillon: b }
    }
  }

  const recommencerSansReprise = () => {
    setRepriseTranchee(true)
    oublierManche()
  }

  // Passer à la suite (ou terminer) une fois le feedback lu.
  const advance = () => {
    // Verrou synchrone : `selected` (state) est en retard d'un rendu, donc deux
    // taps rapprochés sur « Continuer » franchissent tous deux la garde. Or
    // `setIndex` est un updater FONCTIONNEL : il s'applique deux fois (index+2)
    // alors qu'une SEULE réponse est poussée dans `choices` — tout le reste de
    // la session lit alors `choices[i]` face à la mauvaise question (score,
    // pastilles de correction et « Revoir mes erreurs » faussés). `choose()` et
    // `finish()` avaient déjà leur verrou, pas celui-ci.
    if (!valide || advancingRef.current) return
    advancingRef.current = true
    // `SANS_REPONSE` : jamais égal à `correct_index`,
    // donc compté raté par le score comme par `missedQuestions`.
    const next = [...choices, selected ?? SANS_REPONSE]
    setChoices(next)
    setSelected(null)
    if (next.length >= questions.length) finish(next)
    else {
      setIndex((i) => i + 1)
      setValide(false)
      setMarcelOuvert(false)
      lockedRef.current = false
    }
  }

  // Toujours la DERNIÈRE version d'`advance` (elle capture `choices`/`selected`).
  // Mise à jour dans un effet, jamais pendant le rendu : écrire un ref pendant
  // le rendu casse les garanties du rendu concurrent de React.
  useEffect(() => {
    advancingRef.current = false
  }, [index])

  // PLUS D'ENCHAÎNEMENT AUTOMATIQUE. Il existait pour les bonnes réponses sans
  // explication à lire, où le tap « Continuer » ne servait à rien. Il se
  // retourne contre la feuille de la mascotte : elle monterait et repartirait
  // avant d'avoir été vue. La feuille étant désormais servie à TOUTES les
  // matières, il n'y a plus un seul cas où enchaîner seul — le tap EST le
  // rythme (c'est le geste de Duolingo). `autoAdvanceDelay` reste dans
  // `lib/juice.ts`, testé, si on veut le rebrancher un jour.

  // Repart sur un paquet donné (le quiz entier, ou seulement les erreurs).
  const replay = (deck: QuizQuestion[]) => {
    // Une manche abandonnée (« Réessayer ») ou rejouée repart de zéro.
    oublierManche()
    setRepriseTranchee(true)
    setQuestions(deck)
    setIndex(0)
    setChoices([])
    setSelected(null)
    setValide(false)
    setStreak(0)
    setBest(0)
    setFinished(false)
    setSaved(null)
    // Le gardien reste sorti, mais son rideau a déjà été joué : le rejeu ne le
    // rouvre pas (la bannière de l'arène prend le relais pendant l'heure).
    setApparition(null)
    reviewsRef.current = []
    finishedRef.current = false
    lockedRef.current = false
    // Le chiffre se rafraîchira au prochain bilan, en repartant du total.
    setSecondesAffichees(null)
    // Le chrono repart, au budget du paquet qu'on va jouer.
    const nouveauBudget = budgetChrono(deck.length)
    secondesRef.current = nouveauBudget
    setSecondesRestantes(nouveauBudget)
    setBudget(nouveauBudget)
    setHorsDelai(false)
    setXpEnVol(0)
    setMarcelOuvert(false)
    setPret(false)
  }

  const restart = () => replay(allQuestions)

  // LES TOUCHES (02/12/2026) : 1 à 4 RÉPONDENT (un tap, comme au doigt),
  // Entrée continue. Ref : l'écouteur lit toujours l'état du
  // dernier rendu sans se réabonner à chaque frappe.
  const clavierRef = useRef({ valider, advance, valide, nb: question?.options.length ?? 0 })
  useEffect(() => {
    clavierRef.current = { valider, advance, valide, nb: question?.options.length ?? 0 }
  })
  useEffect(() => {
    if (!pret || finished) return
    const surTouche = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const cible = e.target as HTMLElement | null
      if (cible && (cible.tagName === 'INPUT' || cible.tagName === 'TEXTAREA' || cible.isContentEditable)) return
      const c = clavierRef.current
      const n = Number(e.key)
      if (!c.valide && Number.isInteger(n) && n >= 1 && n <= c.nb) {
        c.valider(n - 1)
      } else if (e.key === 'Enter' && c.valide) {
        c.advance()
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [pret, finished])

  // ---------------------------------------------------------------------------
  // Temps écoulé : la manche est ABANDONNÉE. Rien n'a été écrit — ni session,
  // ni note, ni répétition espacée — et rien ne le sera : `finish()` n'a pas
  // été appelé, `reviewsRef` part à la poubelle au rejeu. C'est la règle du
  // duel (« pas de fausse session en route »), et c'est ce qui fait qu'un
  // quiz laissé à moitié ne gonfle jamais la maîtrise du chapitre.
  // ---------------------------------------------------------------------------
  if (horsDelai) {
    return (
      <div
        key="quiz-hors-delai"
        className="relative flex min-h-svh flex-col items-center justify-center px-4 py-10 text-center text-foreground md:px-8"
      >
        <span
          aria-hidden="true"
          className="grid size-20 place-items-center rounded-3xl bg-destructive text-white shadow-[0_6px_0_0] shadow-black/15"
        >
          <TimerOff className="size-10" strokeWidth={2.4} />
        </span>
        <h2 className="font-heading mt-5 text-3xl font-extrabold">Temps écoulé !</h2>
        <p className="mt-2 max-w-sm text-sm font-medium text-foreground/70">
          La manche s’arrête là, et rien n’est enregistré : {index} question
          {index > 1 ? 's' : ''} sur {questions.length}. En duel non plus, le chrono
          n’attend pas — reprends, plus vite.
        </p>
        <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
          <Button type="button" size="xl" onClick={() => replay(questions)} className="w-full">
            <RotateCcw aria-hidden="true" /> Réessayer
          </Button>
          <Button variant="outline" size="lg" asChild className="w-full">
            <Link href={backHref}>
              <ArrowLeft /> Quitter
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  // ---------------------------------------------------------------------------
  // Écran final : score + correction complète, scrollable (template).
  // ---------------------------------------------------------------------------
  if (finished) {
    const score = choices.reduce(
      (s, choice, i) => s + (choice === questions[i].correct_index ? 1 : 0),
      0,
    )
    const ratio = questions.length > 0 ? score / questions.length : 0
    const missed = missedQuestions(questions, choices)
    const v = verdictFor(ratio, gradeLevel)
    // Y a-t-il des erreurs à revoir ? La réponse commande le LIBELLÉ comme le
    // relief de « Continuer » (contour ou violet) : calculée une fois, pas trois.
    const peutRevoir = canRetryMissed(questions.length, missed.length)
    // Ce que la manche a RAPPORTÉ, tel que la base l'a écrit — jamais le barème
    // espéré. Vide sur un rejeu : l'XP d'un chapitre déjà maîtrisé ne se repaye
    // pas, et la case « Gagné » disparaît alors au lieu d'annoncer « +0 ».
    const gagne = agregerGains(gains)
    const xpGagnee = gagne.find((g) => g.unite === 'xp')?.montant ?? 0
    const autresGains = gagne.filter((g) => g.unite !== 'xp')
    // LA MAÎTRISE DU CHAPITRE : les acquises en base + les réussites de cette
    // manche, sans doublon. Sans mémoire (visiteur), la manche seule.
    const reussiesIds = questions
      .filter((q, i) => choices[i] === q.correct_index)
      .map((q) => q.id)
    const totalMaitrise = maitrise ? maitrise.total : questions.length
    const acquises = maitrise
      ? compteAcquises(maitrise.acquisesIds, reussiesIds, maitrise.total)
      : score
    const quizValide = totalMaitrise > 0 && acquises >= totalMaitrise

    // LA FÊTE DE SÉRIE PASSE DEVANT LE BILAN. Elle est montée par-dessus tout
    // (position fixe) tant que l'élève ne l'a pas refermée : le score l'attend
    // derrière. L'ordre compte — voir « 3/8 » puis une fête sonne comme une
    // consolation ; voir la série se remplir puis son score, c'est la journée
    // qui commence bien.
    if (celebration) {
      return (
        <SerieCelebration
          celebration={celebration}
          onContinue={() => setCelebration(null)}
        />
      )
    }

    return (
      // `key` explicite : sans elle, le démontage de l'écran de question (et
      // donc de l'état de ComboBadge) ne tient qu'à l'alignement positionnel
      // des deux arbres JSX — une coïncidence qu'un simple <div> ajouté plus
      // tard casserait, en faisant réapparaître un badge fantôme.
      //
      // ─────────────────────────────────────────────────────────────────────
      // L'ÉCRAN DE FIN, REPRIS DE DUOLINGO. Il empilait onze blocs : score,
      // pastilles, récompenses, temps, meilleure série, trois lectures du
      // chapitre, mot de la mascotte, note de séance, note d'enregistrement,
      // reprises, puis la correction ENTIÈRE dépliée. Sur un téléphone il
      // fallait faire défiler deux écrans avant d'atteindre le bouton qu'on
      // cherchait, et la mascotte — le seul personnage de l'app — y tenait
      // 112 px dans un coin, en concurrence avec un chiffre de 48 px.
      //
      // La forme de Duolingo tient en quatre temps, et c'est celle-ci :
      //   1. le personnage, GRAND et seul, au centre ;
      //   2. un titre de deux mots, qu'on lit d'un coup d'œil ;
      //   3. trois cases de bilan côte à côte (gagné · temps · justesse) ;
      //   4. des boutons pleine largeur.
      // Le reste — les trois lectures du chapitre et la correction — descend
      // sous un volet REPLIÉ. Rien n'est perdu ; ce qui n'était pas la réponse
      // à « comment je m'en suis sorti ? » cesse simplement de la couvrir.
      // ─────────────────────────────────────────────────────────────────────
      <div
        key="quiz-fin"
        className="min-h-svh px-4 pt-6 pb-16 text-foreground md:px-8 md:pt-8"
      >
        {/* Pendant la vague des récompenses, la suite se prépare : le quiz
            suivant, puis la page d'où l'on vient (lib/precharge-repos). */}
        <PrechargeAuRepos pages={quizSuivant ? [quizSuivant.href, backHref] : [backHref]} />
        {/* La Traque : si ce quiz a fait déborder la jauge, le gardien surgit
            PAR-DESSUS le bilan. Il se monte en portail (document.body), donc sa
            position dans cet arbre n'a aucune incidence sur la mise en page. */}
        {apparition ? (
          <BossApparition
            apparition={apparition}
            onClose={() => setApparition(null)}
          />
        ) : null}

        <div className="mx-auto flex w-full max-w-md flex-col items-center">
          <BackButton
            fallback={backHref}
            label="Quitter le quiz"
            className="mb-1 self-start"
          >
            <X className="size-5" aria-hidden="true" />
          </BackButton>

          {/* L'ÉCRAN DE FIN, REFAIT LE 02/12/2026 (Lucas : « chargée, on ne sait
              pas où cliquer […] il faut faire simple, beau, clair »). Il
              empilait une carte de maîtrise, trois pilules, une note, deux gros
              boutons violets, deux liens gris et un volet de correction en bas
              de page. Il tient désormais en quatre temps, SANS défilement :
                1. Marcel et le verdict, avec UNE phrase : ce qu'il reste à
                   maîtriser pour valider le quiz ;
                2. UNE carte : les barrettes de la manche (les mêmes qu'en
                   haut du quiz), le score, l'XP versée ;
                3. UN bouton évident — revoir ses erreurs s'il y en a, sinon
                   la suite — et au plus un second, en contour ;
                4. deux gestes discrets mais LISIBLES : la correction (qui
                   s'ouvre en feuille, par-dessus) et rejouer. */}
          <Image
            src={verdictSrc(ratio)}
            alt=""
            aria-hidden="true"
            width={500}
            height={360}
            sizes="(min-width: 640px) 224px, 48vw"
            priority
            className="pop-in h-auto w-44 max-w-[48%] sm:w-56"
          />

          <h1 className="font-heading mt-1 text-center text-3xl font-extrabold text-balance">
            {v.titre}
          </h1>
          <p className="mt-1 max-w-xs text-center text-sm font-semibold text-balance text-foreground/70">
            {isPartial
              ? record
                ? 'Séance d’entraînement : tes erreurs sont reprogrammées.'
                : 'Séance d’entraînement sur tes erreurs.'
              : quizValide
                ? 'Quiz validé ! Toutes les questions sont maîtrisées.'
                : (() => {
                    // La boucle ouverte (28/10/2026) : passé la moitié, on dit
                    // ce qui MANQUE — « plus que 3 » tire plus fort qu'un score.
                    const reste = plusQue(acquises, totalMaitrise, UNITES.question)
                    return reste ? `${reste} à maîtriser pour valider ce quiz.` : v.message
                  })()}
          </p>

          {/* LA CARTE DU BILAN. Les barrettes sont celles de la barre du quiz :
              on retrouve sa manche d'un coup d'œil. Dessous, le score et ce
              que la base a VERSÉ — jamais le barème espéré. La case XP est le
              point de DÉPART du vol des jetons vers le bandeau (`caseGainRef`). */}
          <section
            aria-label="Ton résultat"
            className="mt-5 w-full rounded-3xl bg-card p-4 ring-1 ring-black/5"
          >
            {questions.length <= 12 ? (
              <div className="flex gap-1.5" aria-hidden="true">
                {questions.map((q, i) => {
                  const juste = choices[i] === q.correct_index
                  return (
                    <span
                      key={q.id}
                      className={cn(
                        'grid h-5 min-w-0 flex-1 place-items-center rounded-full text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]',
                        juste ? 'bg-success' : 'bg-destructive',
                      )}
                    >
                      {juste ? (
                        <Check className="size-3.5" strokeWidth={4} />
                      ) : (
                        <X className="size-3.5" strokeWidth={4} />
                      )}
                    </span>
                  )
                })}
              </div>
            ) : null}

            <ul
              className={cn(
                'flex items-stretch justify-center divide-x divide-black/8',
                questions.length <= 12 && 'mt-4',
              )}
              aria-label={`${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} sur ${questions.length}`}
            >
              <li className={CASE_BILAN}>
                <span className={CHIFFRE_BILAN}>
                  {score}/{questions.length}
                </span>
                <span className={LEGENDE_BILAN}>
                  bonne{score > 1 ? 's' : ''} réponse{score > 1 ? 's' : ''}
                </span>
              </li>

              {/* L'XP : ce que la manche a rapporté. Un rejeu ne verse rien
                  (le chapitre est déjà acquis) : la case le dit, en retrait.
                  Enregistrement raté : la case s'efface, l'encart dessous
                  explique. */}
              {mancheCompte && saved !== false ? (
                <li
                  ref={caseGainRef}
                  aria-label={
                    saved === null && xpGagnee === 0
                      ? 'XP en cours de calcul'
                      : xpGagnee > 0
                        ? `${xpGagnee} XP gagnés`
                        : 'Aucun XP : chapitre déjà acquis'
                  }
                  className={cn(CASE_BILAN, saved !== null && xpGagnee === 0 && 'opacity-70')}
                >
                  <span className={cn(CHIFFRE_BILAN, 'inline-flex items-center gap-1')}>
                    <XpIcon className="size-6" />
                    {saved === null && xpGagnee === 0 ? '…' : xpGagnee > 0 ? `+${xpGagnee}` : '0'}
                    <span className="text-base">XP</span>
                  </span>
                  <span className={LEGENDE_BILAN}>
                    {saved !== null && xpGagnee === 0 ? 'déjà acquis' : 'gagnés'}
                  </span>
                </li>
              ) : null}

              {autresGains.map((g) => (
                <li key={g.unite} aria-label={libelleGain(g)} className={CASE_BILAN}>
                  <span className={cn(CHIFFRE_BILAN, 'inline-flex items-center gap-1')}>
                    <IconeUnite unite={g.unite} className="size-6 shrink-0" />+{g.montant}
                  </span>
                  <span className={LEGENDE_BILAN}>en plus</span>
                </li>
              ))}
            </ul>
          </section>

          {/* La récompense, dite en une phrase : « +30 » à côté d'un dessin ne
              s'entend pas. */}
          {gagne.length > 0 ? (
            <p className="sr-only">
              Tu as gagné {gagne.map((g) => libelleGain(g)).join(', ')}.
            </p>
          ) : null}

          {/* L'ENREGISTREMENT NE SE DIT QUE QUAND IL A ÉCHOUÉ — et alors il se
              LIT : c'était une ligne grise de 12 px, presque invisible. Un
              encart doré, toute la ligne se tape. */}
          {saved === false ? (
            <Link
              href="/login"
              onClick={() => sfx.tap()}
              className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-highlight/25 px-4 py-3 text-foreground ring-1 ring-black/5 transition active:translate-y-px"
            >
              <span className="min-w-0 flex-1 text-sm font-bold text-pretty">
                Connecte-toi pour garder tes XP et ta progression.
              </span>
              <span className="font-heading shrink-0 rounded-full bg-card px-3 py-1.5 text-sm font-extrabold text-primary">
                Se connecter
              </span>
            </Link>
          ) : null}

          {/* LES BOUTONS : UN évident, au plus un second en contour.
              · des erreurs → « Revoir mes N erreurs » d'abord (le seul contenu
                utile qui reste après un quiz), la suite en contour dessous ;
              · sans erreur → la suite en violet : « Quiz suivant » et l'XP
                qu'il promet (il respire, seul objet qui bouge), sinon
                « Continuer ». */}
          <div className="mt-5 flex w-full flex-col gap-2.5">
            {peutRevoir ? (
              <Button size="xl" onClick={() => replay(missed)} className="w-full">
                <RotateCcw aria-hidden="true" />
                Revoir mes {missed.length} erreur{missed.length > 1 ? 's' : ''}
              </Button>
            ) : null}

            {quizSuivant ? (
              <motion.div
                className="w-full"
                animate={reduce || peutRevoir ? undefined : { scale: [1, 1.03, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Button
                  asChild
                  size="xl"
                  variant={peutRevoir ? 'outline' : 'default'}
                  className="w-full"
                >
                  <Link
                    href={quizSuivant.href}
                    aria-label={`Quiz suivant : ${quizSuivant.titre}${quizSuivant.xp > 0 ? `, +${quizSuivant.xp} XP` : ''}`}
                  >
                    <Play className="fill-current" aria-hidden="true" />
                    Quiz suivant
                    {quizSuivant.xp > 0 ? (
                      <span
                        aria-hidden="true"
                        className={cn(
                          'ml-1 rounded-full px-2.5 py-1 text-sm font-extrabold tabular-nums',
                          peutRevoir ? 'bg-primary/10 text-primary' : 'bg-white/20',
                        )}
                      >
                        +{quizSuivant.xp} XP
                      </span>
                    ) : null}
                  </Link>
                </Button>
              </motion.div>
            ) : (
              <Button
                asChild
                size="xl"
                variant={peutRevoir ? 'outline' : 'default'}
                className="w-full"
              >
                <Link href={backHref}>Continuer</Link>
              </Button>
            )}
          </div>

          {/* LES DEUX GESTES DISCRETS, côte à côte, à l'encre pleine : la
              correction (elle s'ouvre en feuille — plus de volet à aller
              chercher en bas de page) et le rejeu du quiz entier. */}
          <div className="mt-3 flex w-full gap-2.5">
            <button
              type="button"
              onClick={() => {
                sfx.tap()
                setCorrectionOuverte(true)
              }}
              aria-expanded={correctionOuverte}
              aria-haspopup="dialog"
              className={GESTE_BILAN}
            >
              <ListChecks className="size-4.5 shrink-0 text-primary" strokeWidth={2.6} aria-hidden="true" />
              Voir la correction
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.tap()
                restart()
              }}
              aria-label="Rejouer ce quiz"
              className={GESTE_BILAN}
            >
              <RefreshCw className="size-4.5 shrink-0 text-primary" strokeWidth={2.6} aria-hidden="true" />
              Rejouer
            </button>
          </div>

          {quizSuivant && !peutRevoir ? (
            <Link
              href={backHref}
              onClick={() => sfx.tap()}
              className="font-heading mt-2 flex min-h-11 items-center justify-center px-4 text-sm font-extrabold text-foreground/70 transition active:translate-y-px"
            >
              Pas maintenant
            </Link>
          ) : null}
        </div>

        {/* LA CORRECTION, EN FEUILLE (pop-up crème, elle défile DEDANS). Elle
            vivait dans un volet replié tout en bas : il fallait le trouver,
            l'ouvrir, puis faire défiler la page. Elle est précieuse, mais elle
            se CONSULTE — un tap l'ouvre par-dessus le bilan, un tap la referme. */}
        {correctionOuverte
          ? createPortal(
              <SheetShell
                label="Correction du quiz"
                reduce={reduce}
                format="popup"
                onClose={() => setCorrectionOuverte(false)}
                header={
                  <h2 className="font-heading min-w-0 flex-1 text-lg font-extrabold">
                    La correction
                    <span className="ml-2 rounded-full bg-primary/10 px-2.5 py-0.5 text-sm text-primary tabular-nums">
                      {score}/{questions.length}
                    </span>
                  </h2>
                }
              >
                <ol id="quiz-correction" className="flex flex-col gap-3 p-4">
                  {questions.map((q, i) => {
                    const chosen = choices[i]
                    const good = chosen === q.correct_index
                    return (
                      <li key={q.id} className="rounded-3xl bg-card p-4 ring-1 ring-black/5">
                        <p className="flex gap-3 font-semibold">
                          <span
                            className={cn(
                              'flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white',
                              good ? 'bg-success' : 'bg-destructive',
                            )}
                          >
                            {i + 1}
                          </span>
                          <span className="min-w-0">{separerFigure(q.question).enonce}</span>
                        </p>

                        <div className="mt-3 flex flex-col gap-2">
                          {/* La bonne réponse, toujours montrée */}
                          <p className="flex items-center gap-2.5 rounded-2xl bg-success/10 px-4 py-2.5 text-sm font-medium text-success">
                            <CircleCheck
                              className="size-5 shrink-0 fill-success text-white"
                              aria-hidden="true"
                            />
                            <span className="min-w-0">
                              <span className="sr-only">Bonne réponse : </span>
                              {q.options[q.correct_index]}
                            </span>
                          </p>
                          {/* Le choix de l'élève, seulement s'il était faux */}
                          {!good && chosen !== undefined && q.options[chosen] !== undefined ? (
                            <p className="flex items-center gap-2.5 rounded-2xl bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive">
                              <CircleX
                                className="size-5 shrink-0 fill-destructive text-white"
                                aria-hidden="true"
                              />
                              <span className="min-w-0">
                                <span className="sr-only">Ta réponse : </span>
                                {q.options[chosen]}
                              </span>
                            </p>
                          ) : null}
                        </div>

                        {q.explanation ? (
                          <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                            <span className="sr-only">Explication : </span>
                            {q.explanation}
                          </p>
                        ) : null}
                      </li>
                    )
                  })}
                </ol>
              </SheetShell>,
              document.body,
            )
          : null}
      </div>
    )
  }

  // ---------------------------------------------------------------------------
  // Écran de question : plein écran, feedback immédiat à la réponse.
  // ---------------------------------------------------------------------------
  const answered = valide
  const isCorrect = selected === question.correct_index
  const isLast = index + 1 >= questions.length
  // Série en cours DANS LE SENS de la réponse qu'on vient de donner : c'est elle
  // qui choisit l'illustration et le titre. Les deux compteurs sont déjà à jour
  // ici (`choose` les a posés), et l'un des deux vaut forcément 0.
  const run = isCorrect ? streak : missStreak
  // La question se lit-elle comme un texte à trous ? Décidé à la FORME de
  // l'énoncé (« ___ »), jamais à la matière — même doctrine que
  // `lib/quiz-layout` pour la disposition des réponses.
  const { enonce } = separerFigure(question.question)
  const trou = estTexteATrou(enonce)
  return (
    <div
      key="quiz-session"
      // Au primaire, « 3/4 » s'écrit à l'étage (components/ui/TexteFractions).
      data-primaire={estPrimaire(gradeLevel) ? '' : undefined}
      className={cn(
        // Le mur crème de l'app (`.tab-bg`, posé par le layout) : plus de
        // table ni de lavis de matière — la vignette dans l'angle suffit à
        // dire ce qu'on révise. La robe ne sert qu'à `AnswerBoard`.
        ROBE_QUIZ,
        'relative flex min-h-svh flex-col overflow-hidden px-4 pt-3 text-foreground md:px-8',
      )}
      // La feuille de la mascotte se pose PAR-DESSUS le bas de l'écran : sans
      // cette marge, la dernière réponse disparaîtrait sous elle. Elle tient
      // compte de la mascotte, qui dépasse du panneau de toute sa moitié haute.
      //
      // Hors feuille, la marge du bas est la BARRE SYSTÈME SEULE, exactement
      // comme celle de la feuille — c'est ce qui met « Valider » et
      // « Continuer » au même pixel (le confort d'1 rem est porté par le bloc
      // des boutons, des deux côtés). En ligne, et sans `calc()` autour de
      // `env()` : jsdom ne sait pas le réduire et casse dans getComputedStyle,
      // ce qui ferait tomber toute requête par rôle dans les tests.
      style={
        answered
          ? { paddingBottom: '21rem' }
          : { paddingBottom: 'env(safe-area-inset-bottom)' }
      }
    >
      {brouillonARepris && paquetRepris ? (
        <RepriseManche
          brouillon={brouillonARepris}
          onReprendre={() => reprendre(brouillonARepris, paquetRepris)}
          onRecommencer={recommencerSansReprise}
        />
      ) : null}
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col">
        {/* LA RANGÉE DU HAUT : quitter · progression · son.
            L'anneau « Question 4/8 » vivait au MILIEU de l'écran, entre le
            compteur et la question, et poussait tout le reste vers le bas. Une
            barre qui se remplit vers la droite dit la même chose en une ligne,
            se lit sans être regardée, et rend au contenu la hauteur qu'elle
            occupait. */}
        <div data-rangee-manche className="flex shrink-0 items-center gap-2.5">
          <QuitGuardButton
            fallback={backHref}
            label="Quitter le quiz"
            className="shrink-0 shadow-sm"
            // Une manche du catalogue est GARDÉE depuis le 28/10/2026 : dire
            // « tu perdras ta progression » serait faux — et la vraie phrase
            // est celle qui fait revenir.
            {...(record && choices.length + (valide ? 1 : 0) > 0
              ? {
                  title: 'Tu fais une pause ?',
                  body: `Ta manche est gardée : ${choices.length + (valide ? 1 : 0)}/${questions.length}. Tu la reprendras là où tu t’arrêtes, jusqu’à demain.`,
                }
              : {})}
          >
            <X className="size-5" aria-hidden="true" />
          </QuitGuardButton>
          <span className="sr-only">{title}</span>

          {/* LA BARRE DE LA MANCHE (30/11/2026, d'après Wilgo) : une barrette
              par question, verte cochée ou corail barrée dès qu'elle est
              corrigée, puis la pastille violette. Depuis le 02/12/2026 elle
              porte le TOTAL D'XP de la manche, et le gain de la réponse
              (« +10 » juste, « +5 » faux — `xpReponseQuiz`) y vole en éclairs
              dès « Valider », juste ou faux, comme une quête encaissée. Manche qui ne compte pas : « 1/5 », rien ne vole. */}
          <BarreManche
            total={questions.length}
            resultats={
              valide
                ? [...choices.map((c, i) => c === questions[i]?.correct_index), selected === question.correct_index]
                : choices.map((c, i) => c === questions[i]?.correct_index)
            }
            courante={index}
            xpTotal={
              mancheCompte
                ? Math.max(
                    0,
                    xpMancheQuiz([
                      ...choices.map((c, i) => c === questions[i]?.correct_index),
                      ...(valide ? [selected === question.correct_index] : []),
                    ]) - xpEnVol,
                  )
                : null
            }
          />
        </div>

        {/* LA JAUGE DU TEMPS, sous la rangée : elle fond en continu, à la
            couleur de la récompense (or) puis en corail sous 10 s, le compte
            des secondes à son bout (il quittait sa pilule de la rangée du haut
            le 30/11/2026, pour laisser la place à la pastille « 1/5 »). Sans
            chrono, le temps de révision total s'y lit. */}
        {/* 02/12/2026 : le compte en chiffres quitte l'écran (il reste lu par
            les lecteurs d'écran) — la rangée du haut portait trois indicateurs
            pour une seule info. La barre seule dit le temps, et vire au corail
            sous 10 s. */}
        {chrono ? (
          <div className="mt-2.5 flex items-center">
            <div aria-hidden="true" className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-black/10">
              <div
                className={cn(
                  'h-full rounded-full transition-[width] duration-1000 ease-linear',
                  chronoEnAlerte(secondesRestantes) ? 'bg-destructive' : 'bg-highlight',
                )}
                style={{ width: `${chronoRatio(secondesRestantes, budget) * 100}%` }}
              />
            </div>
            <span
              role="timer"
              aria-live="off"
              aria-label={`${secondesRestantes} secondes restantes`}
              title="Temps restant pour la manche"
              className="sr-only"
            >
              {formatChrono(secondesRestantes)}
            </span>
          </div>
        ) : estPrimaire(gradeLevel) ? null : (
          <p
            className="font-heading mt-2 inline-flex items-center gap-1 self-end text-sm font-extrabold text-foreground/70 tabular-nums"
            title="Ton temps de révision total"
          >
            <Clock aria-hidden="true" className="size-3.5" strokeWidth={2.6} />
            {formatDureeTotale(tempsTotalSecondes + secondesTravail)}
            <span className="sr-only">de révision au total</span>
          </p>
        )}

        {/* Badge de SÉRIE : n'apparaît qu'à partir de 2 bonnes réponses
            d'affilée, grossit avec le palier, et disparaît net à la première
            erreur. C'est la récompense visible qui accompagne la montée du son. */}
        {/* La région `aria-live` reste TOUJOURS montée : un lecteur d'écran
            n'annonce que les CHANGEMENTS d'une région déjà présente. Si elle
            apparaissait en même temps que son texte, l'annonce serait ratée. */}
        <div className="mt-2 flex min-h-7 shrink-0 justify-center" aria-live="polite">
          <ComboBadge streak={streak} variant="clair" />
        </div>

        {/* LA CONSIGNE, puis L'ÉNONCÉ — en haut, l'un sous l'autre.
            Précédemment l'énoncé était centré dans la hauteur libre : il
            creusait DEUX vides, un au-dessus de lui et un entre lui et les
            réponses, et l'écran n'était plus qu'une carte blanche flottant dans
            du bleu pâle. Le vide se rassemble maintenant en UN seul endroit,
            sous l'énoncé, là où il sert de respiration avant les réponses.

            Et l'énoncé quitte sa CARTE : une boîte blanche au-dessus de boîtes
            blanches, c'était trois fois la même surface pour trois rôles
            différents. Posé à même le fond, en grand, il n'a plus besoin d'un
            cadre pour se distinguer — ce sont les réponses qui en portent un. */}
        {/* LA RESPIRATION DU HAUT. L'énoncé était collé sous la barre de
            progression, tout en haut de l'écran, tandis que les réponses
            tenaient le bas : entre les deux, deux cent cinquante pixels de
            vide, et un aller-retour du regard à chaque question.

            Il descend d'un tiers. Le vide ne disparaît pas — il se partage, et
            l'énoncé se rapproche de ce qu'il commande.

            Les trois respirations valent 0,8 (ici) · 0,7 (avant les réponses) ·
            0,3 (sous elles). L'énoncé se pose donc JUSTE AU-DESSUS du milieu —
            assez bas pour tomber dans l'axe du regard, assez haut pour que les
            réponses restent sous le pouce. Aucun des trois creux ne domine :
            c'est ce qui évite de retomber sur la carte blanche flottante. */}
        {/* L'AGENCEMENT (25/09/2026, Lucas : « on peut faire mieux »). Trois
            creux se partageaient l'écran — sous la barre, entre l'énoncé et
            les réponses, sous les réponses — et l'illustration, rognée dans
            l'angle, se lisait comme une tache derrière le bouton « quitter ».
            Désormais UN seul bloc, qui part du HAUT : l'illustration ENTIÈRE,
            l'énoncé, puis les réponses juste dessous, à écarts fixes. Tout le
            vide va sous les réponses, et « Valider » reste seul en bas. (Un
            creux flexible AU-DESSUS du bloc a été essayé le même jour : sur un
            vrai/faux, il laissait un tiers d'écran vide sous la barre.) */}
        {/* L'ÉCRAN FAÇON DUOLINGO (02/12/2026, Lucas : « je ne veux plus de
            question posée à la verticale, je veux le côté Duolingo […] prendre
            la tête de Marcel, animer ses lèvres pour simuler qu'il pose la
            question »). Calqué sur la grammaire de Duolingo :
            1. la CONSIGNE en titre, en gras, alignée à gauche ;
            2. le PERSONNAGE à gauche qui DIT la question — Marcel, lèvres
               animées (`TeteParlante`, bouches peintes dans Flow) le temps de
               la phrase, puis il cligne et attend — et sa BULLE à droite, la
               pointe tournée vers lui ;
            3. les RÉPONSES dessous, en cartes numérotées (1 · 2 · 3 · 4, et
               les touches du clavier) ;
            4. le vide en bas, au-dessus de « Valider ».
            Le bloc part du haut, comme chez Duolingo : l'illustration de la
            matière (le drapeau) quitte l'écran, Marcel prend sa place. */}
        <div className="h-5 shrink-0" aria-hidden="true" />

        <div className="shrink-0">
          {/* LA CONSIGNE DIT LA FORME (trois formes, trois consignes). */}
          <h2 className="font-heading text-xl leading-tight font-extrabold text-foreground">
            {trou
              ? consigneTrou(enonce)
              : question.kind === 'true_false'
                ? 'Vrai ou faux ?'
                : 'Choisis la bonne réponse'}
          </h2>

          <div className="mt-4 flex items-end gap-2">
            {/* La place de Marcel : sa tête qui parle pendant la question,
                puis SA RÉACTION peinte (joie, dépit, triomphe…) une fois la
                réponse corrigée — comme le personnage de Duolingo, qui réagit
                là où il a parlé. Elle surgissait au-dessus de la feuille de
                correction et cachait la bonne réponse sur un téléphone. */}
            <div className="relative h-[108px] w-[92px] shrink-0">
              {answered ? (
                <motion.img
                  key={`${question.id}-${reactionSrc(isCorrect, run)}`}
                  src={reactionSrc(isCorrect, run)}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  width={150}
                  height={108}
                  initial={reduce ? false : { scale: 0.85, y: 8 }}
                  animate={reduce ? undefined : { scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="absolute bottom-0 left-1/2 h-[108px] w-auto max-w-none -translate-x-1/2"
                />
              ) : (
                <TeteParlante
                  key={question.id}
                  taille={88}
                  parle={marcelParle || voixParle}
                  vivant
                  // Sans médaillon blanc : Marcel en autocollant, tête entière.
                  detoure
                  className="absolute bottom-1 left-0"
                />
              )}
            </div>
            <div className="relative z-10 min-w-0 flex-1 rounded-2xl border-2 border-black/10 bg-card px-4 py-3.5 shadow-[0_3px_0_0_rgba(0,0,0,0.06)]">
              {trou ? (
                <EnonceATrou
                  enonce={enonce}
                  options={question.options}
                  choisi={selected}
                  correctIndex={question.correct_index}
                  revele={answered}
                  className={cn(
                    'font-heading leading-snug font-extrabold text-pretty text-foreground',
                    enonce.length > 70 ? 'text-lg' : 'text-xl',
                  )}
                />
              ) : (
                <p
                  className={cn(
                    'font-heading leading-snug font-extrabold text-pretty text-foreground',
                    enonce.length > 90 ? 'text-base' : enonce.length > 50 ? 'text-lg' : 'text-xl',
                  )}
                >
                  {/* L'italique du catalogue (« *however* ») rendu, pas ses
                      astérisques. */}
                  <TexteRiche texte={enonce} />
                </p>
              )}
              {lecture && voixPossible && !answered ? (
                <button
                  type="button"
                  aria-label="Écouter la question"
                  onClick={() => dire(phrasesDeQuestion(question))}
                  className="absolute -top-5 -right-2 grid size-11 cursor-pointer place-items-center rounded-full border-2 border-card bg-primary text-primary-foreground transition active:scale-95"
                >
                  <Volume2 className="size-5" strokeWidth={2.4} aria-hidden="true" />
                </button>
              ) : null}
              {/* La pointe, tournée vers Marcel, en bas à gauche de la bulle. */}
              <span
                aria-hidden="true"
                className="absolute bottom-7 -left-[9px] size-4 rotate-45 border-b-2 border-l-2 border-black/10 bg-card"
              />
            </div>
          </div>
        </div>

        {/* La figure de la question (primaire) : fraction, horloge, phrase… */}
        <FigureDeQuestion texte={question.question} className="mt-4 shrink-0" />

        <div className="h-6 shrink-0" aria-hidden="true" />

        {/* LES RÉPONSES. Le plateau est celui des jeux de salon (un seul
            verdict dans toute l'app) ; le quiz les NUMÉROTE, comme Duolingo. */}
        <div data-reponses-quiz className="shrink-0" role="group" aria-label="Réponses">
          <AnswerBoard
            options={question.options}
            correctIndex={question.correct_index}
            selected={selected}
            revealed={answered}
            // La disposition suit la FORME de la question (cf. lib/quiz-layout).
            layout={layoutForQuestion(question)}
            numerote
            // Un tap = une réponse, corrigée sur-le-champ.
            onAnswer={valider}
          />
        </div>

        {/* Le vide se rassemble sous les réponses. */}
        <div className="min-h-3 flex-1" aria-hidden="true" />

        {/* PLUS DE « VALIDER » (02/12/2026) : le tap sur une réponse corrige.
            Reste Marcel « ? », seul en bas à droite, au même pixel que sous
            « Continuer » — l'indice se demande AVANT de répondre.

            ⚠️ « JE NE SAIS PAS » A ÉTÉ RETIRÉ (01/09, à la demande). Ce qu'on
            perd : l'élève qui ne sait pas doit tenter au hasard, et un coup de
            chance apprend à la répétition espacée que la carte est SUE. */}
        {!answered && !estPrimaire(gradeLevel) ? (
          <div className="mt-3 mb-4 flex shrink-0 items-center justify-end">
            <BoutonMarcelQuestion
              onClick={() => {
                sfx.open()
                setMarcelOuvert(true)
              }}
            />
          </div>
        ) : null}

        {/* Feedback + explication + bouton pour continuer. La feuille porte
            désormais TOUT le retour après réponse, pour toutes les matières :
            l'ancien bandeau en ligne (« ✅ Bonne réponse ! ») n'avait plus
            aucun cas d'usage une fois le pilote généralisé. */}
        <QuizFeedbackMascotte
          open={answered}
          good={isCorrect}
          title={feedbackTitle(isCorrect, run, question.id)}
          correctAnswer={question.options[question.correct_index]}
          explanation={question.explanation}
          ctaLabel={isLast ? 'Voir mon score' : 'Continuer'}
          onContinue={advance}
          signaler={record ? <SignalerQuestion key={question.id} questionId={question.id} /> : null}
          onMarcel={
            estPrimaire(gradeLevel)
              ? undefined
              : () => {
                  sfx.open()
                  setMarcelOuvert(true)
                }
          }
        />
        <MarcelSurQuestion
          key={question.id}
          ouvert={marcelOuvert}
          revele={answered}
          onFermer={() => setMarcelOuvert(false)}
          juste={isCorrect}
          matiereSlug={subjectSlug}
          question={{
            matiere: subject,
            // Sans la ligne « % … » d'une figure : Marcel lit des mots, pas un dessin.
            enonce,
            options: question.options,
            bonne: question.correct_index,
            choisie: selected,
            explication: question.explanation,
          }}
        />
        <AnimatePresence>
          {!pret && !propositionOuverte ? (
            <PretQuiz
              total={questions.length}
              xpMin={record && !isPartial ? xpMinimumQuiz(questions.length) : 0}
              niveau={niveau}
              onFini={() => setPret(true)}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}
