'use server'

import { aUneFigure } from '@/lib/figures/question'
import { canoniserPrenom, messageRefusPrenom, refusPrenom } from '@/lib/moderation/prenom'
import { revalidatePath } from 'next/cache'
import { contentLevelFor } from '@/lib/grades'
import { createClient } from '@/lib/supabase/server'
import { xpActivite } from '@/lib/wallet-server'
import { getCurrentUser } from '@/lib/supabase/user'
import { claimPendingReferral } from '@/lib/referral-claim'
import { claimPendingCoachCode } from '@/lib/coach-claim'
import { GRADE_LEVELS } from '@/lib/types'
import { schoolLevelForGrade } from '@/lib/clan'
import { isPortraitKey } from '@/lib/portraits'
import {
  ensurePlacement,
  PLACEMENT_SIZE,
  type PlacementQuestion,
} from '@/lib/placement'
import {
  AGES,
  FRUSTRATIONS,
  GOALS,
  SOURCES,
  isDailyGoalMinutes,
  minutesToSessions,
  toRevenueCatAttributes,
  type OnboardingAnswers,
} from '@/lib/welcome'

// -----------------------------------------------------------------------------
// Mini-quiz de placement (écran 10) — puise dans les quiz GRATUITS de la classe
// (lisibles par un visiteur grâce à la RLS), complété par la banque de repli
// pour toujours proposer 5 questions.
// -----------------------------------------------------------------------------
export async function fetchPlacementQuestions(
  grade: string | null,
): Promise<PlacementQuestion[]> {
  const safeGrade =
    grade && (GRADE_LEVELS as readonly string[]).includes(grade) ? grade : null

  let fromDb: PlacementQuestion[] = []
  if (safeGrade) {
    const supabase = await createClient()
    const { data } = await supabase
      .from('quizzes')
      .select(
        'subject, is_free, grade_level, quiz_questions(question, options, correct_index, position)',
      )
      .eq('is_free', true)
      .eq('grade_level', contentLevelFor(safeGrade))
      .limit(8)

    fromDb = (data ?? [])
      .flatMap((quiz) =>
        (quiz.quiz_questions ?? []).map((q, i) => ({
          id: `db-${quiz.subject}-${q.position ?? i}`,
          subject: quiz.subject as string,
          question: q.question as string,
          options: Array.isArray(q.options) ? (q.options as string[]) : [],
          correctIndex: Number(q.correct_index ?? 0),
        })),
      )
      .filter((q) => q.options.length >= 2 && !aUneFigure(q.question))
      .slice(0, PLACEMENT_SIZE)
  }

  return ensurePlacement(fromDb, safeGrade)
}

// -----------------------------------------------------------------------------
// Inscription par e-mail (écran 13). Contrairement à login/actions signUp, on ne
// redirige PAS : on renvoie un statut pour que le parcours enchaîne sur l'écran
// « plan » (14) quand une session est ouverte. Les réponses voyagent dans le
// metadata → le trigger handle_new_user (migration 048) les écrit au profil.
// -----------------------------------------------------------------------------
type SignUpWelcomeResult =
  | { status: 'session' }
  | { status: 'confirm'; message: string }
  | { status: 'error'; error: string }

function toFrench(message: string): string {
  const map: Record<string, string> = {
    'User already registered': 'Un compte existe déjà avec cet email.',
    'Password should be at least 6 characters.':
      'Le mot de passe doit contenir au moins 6 caractères.',
  }
  return map[message] ?? message
}

export async function signUpWelcome(input: {
  fullName: string
  email: string
  password: string
  answers: OnboardingAnswers
}): Promise<SignUpWelcomeResult> {
  const email = input.email.trim()
  const password = input.password
  if (!email || !password) {
    return { status: 'error', error: 'Email et mot de passe requis.' }
  }

  const a = input.answers
  // Sans pseudo, ce nom est vu des autres joueurs : même filtre (lib/moderation).
  const refusNom = refusPrenom(input.fullName)
  if (refusNom) {
    return { status: 'error', error: messageRefusPrenom(refusNom, a.profileType === 'parent') }
  }
  const grade =
    a.grade && (GRADE_LEVELS as readonly string[]).includes(a.grade)
      ? a.grade
      : null
  const minutes = isDailyGoalMinutes(a.dailyGoalMinutes) ? a.dailyGoalMinutes : 10
  const source = SOURCES.some((s) => s.value === a.source) ? a.source : null
  const age = AGES.some((item) => item.value === a.age) ? a.age : null
  const frustration = FRUSTRATIONS.some((item) => item.value === a.frustration)
    ? a.frustration
    : null
  const goal = GOALS.some((g) => g.value === a.goal) ? a.goal : null
  const subjects = Array.isArray(a.subjects)
    ? a.subjects.filter((s) => typeof s === 'string' && s.length > 0 && s.length < 64)
    : []

  const meta: Record<string, unknown> = {
    full_name: canoniserPrenom(input.fullName),
    grade_level: grade,
    daily_goal: minutesToSessions(minutes),
    daily_goal_minutes: minutes,
    selected_subjects: subjects,
    profile_type: a.profileType ?? 'eleve',
    acquisition_source: source,
    age_range: age,
    main_frustration: frustration,
    main_goal: goal,
    rc_attributes: toRevenueCatAttributes(a),
    placement_level: a.placement?.level ?? null,
    notify_opt_in: a.notificationsEnabled === true,
    onboarded: true,
    // Le blason choisi à l'écran « Ton avatar » : recopié dans profiles.avatar
    // par le trigger (migration 361), même sans session (confirmation d'e-mail).
    avatar: isPortraitKey(a.avatar) ? { portrait: a.avatar } : null,
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: meta },
  })
  if (error) return { status: 'error', error: toFrench(error.message) }

  if (!data.session) {
    return {
      status: 'confirm',
      message:
        'Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse, puis connecte-toi.',
    }
  }

  // Compte créé avec session : on enregistre le parrain s'il y en a un, puis on
  // rattache l'école-clan (le cycle découle de la classe). Les deux sont
  // best-effort — sans incidence si les migrations 183/159 ne sont pas passées.
  await claimPendingReferral()
  // Le code de coach saisi sur l'intro (« J'ai un code », 560) : même cookie,
  // même instant. Le brouillon porte le code en secours du cookie.
  await claimPendingCoachCode(a.coachCode)

  const schoolName = typeof a.schoolName === 'string' ? a.schoolName.trim() : ''
  if (grade && schoolName.length > 0) {
    const level = schoolLevelForGrade(grade)
    const city =
      typeof a.schoolCity === 'string' && a.schoolCity.trim().length > 0
        ? a.schoolCity.trim()
        : null
    const { data: schoolId } = await supabase.rpc('find_or_create_school', {
      p_name: schoolName,
      p_city: city,
      p_level: level,
    })
    if (schoolId) {
      await supabase.rpc('set_my_school', {
        p_school_id: String(schoolId),
        p_level: level,
      })
    }
  }

  revalidatePath('/', 'layout')
  return { status: 'session' }
}

// Le démarrage OAuth (écran 13) vit dans `app/auth/actions.ts` : il sert
// aussi à /login, avec une destination de retour différente.

// -----------------------------------------------------------------------------
// Application des réponses au profil pour les inscriptions OAuth (qui ne passent
// pas par le metadata de signUp / le trigger). Appelée post-connexion depuis
// l'écran « plan » quand une session existe. Écrit uniquement les colonnes
// autorisées (GRANT UPDATE, migration 048).
// -----------------------------------------------------------------------------
export async function applyOnboarding(
  answers: OnboardingAnswers,
): Promise<{ ok: boolean }> {
  const supabase = await createClient()
  const user = await getCurrentUser()
  if (!user) return { ok: false }

  const grade =
    answers.grade && (GRADE_LEVELS as readonly string[]).includes(answers.grade)
      ? answers.grade
      : null
  const minutes = isDailyGoalMinutes(answers.dailyGoalMinutes)
    ? answers.dailyGoalMinutes
    : 10
  const source = SOURCES.some((s) => s.value === answers.source)
    ? answers.source
    : null
  const goal = GOALS.some((g) => g.value === answers.goal) ? answers.goal : null
  const subjects = Array.isArray(answers.subjects)
    ? answers.subjects.filter(
        (s) => typeof s === 'string' && s.length > 0 && s.length < 64,
      )
    : []
  const placementLevel = answers.placement?.level ?? null

  // Garde anti-perte de données : les boutons OAuth de /bienvenue servent aussi
  // de CONNEXION à un compte existant. Au retour ?finish=1, on applique le
  // brouillon localStorage — vide sur un navigateur neuf. Un brouillon sans
  // classe ET non-parent = personne n'a rempli l'onboarding ici : on ne réécrit
  // rien, sinon une reconnexion Google effacerait le niveau/les matières d'un
  // compte déjà onboardé. (Élève → classe requise ; parent → profileType suffit.)
  const isParentOnboarding = answers.profileType === 'parent'
  if (!grade && !isParentOnboarding) return { ok: false }

  // …mais un brouillon VIDE n'est pas le seul cas de reconnexion. Le lien
  // « J'ai déjà un compte » est discret : un élève qui a perdu sa session
  // reclique le plus souvent sur « C'est parti » et retraverse les écrans en
  // trente secondes avant d'appuyer sur « Continuer avec Google » — croyant se
  // reconnecter. Supabase l'authentifie alors sur son compte EXISTANT, et le
  // brouillon tout neuf, lui, est bien rempli : la garde ci-dessus ne voit rien
  // passer et l'update écrasait sa vraie classe, ses vraies matières, voire son
  // `profile_type` (un parent repassé « élève » se retrouve verrouillé hors de
  // /parents).
  //
  // On demande donc à la BASE, pas au brouillon : un compte déjà onboardé ne se
  // fait jamais réécrire par ce chemin. Il ne perd rien — il voulait se
  // connecter, et c'est fait. Changer de classe passe par les réglages.
  const { data: existing } = await supabase
    .from('profiles')
    .select('onboarded')
    .eq('id', user.id)
    .maybeSingle<{ onboarded: boolean | null }>()

  if (existing?.onboarded === true) {
    // Le parrainage reste réclamé : il est porté par un cookie, pas par le
    // profil, et n'a rien à voir avec l'écrasement qu'on vient d'éviter.
    await claimPendingReferral()
    await claimPendingCoachCode(answers.coachCode)
    return { ok: true }
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      grade_level: grade,
      daily_goal: minutesToSessions(minutes),
      daily_goal_minutes: minutes,
      selected_subjects: subjects,
      profile_type: answers.profileType ?? 'eleve',
      acquisition_source: source,
      main_goal: goal,
      placement_level: placementLevel,
      notify_opt_in: answers.notificationsEnabled === true,
      onboarded: true,
      // Le blason choisi (écran « Ton avatar »). Un brouillon sans blason ne
      // touche pas la colonne : l'avatar composé par défaut reste en place.
      ...(isPortraitKey(answers.avatar) ? { avatar: { portrait: answers.avatar } } : {}),
    })
    .eq('id', user.id)

  if (error) return { ok: false }

  // Les 50 premières XP (557) : l'élève arrive avec sa barre déjà entamée — le
  // quiz de placement était sa première partie. Une fois par compte (clé fixée
  // par le serveur). Un parent n'en a pas l'usage.
  if (!isParentOnboarding) await xpActivite(supabase, 'bienvenue', 'bienvenue')

  // Chemin OAuth : la query string du lien d'invitation a été perdue dans la
  // redirection, mais le cookie a survécu — c'est ici qu'on le réclame.
  await claimPendingReferral()
  await claimPendingCoachCode(answers.coachCode)

  // École = clan : si l'élève a renseigné son établissement, on le crée/retrouve
  // et on l'y rattache (le cycle découle de sa classe). Best-effort : un échec
  // (migration 159 absente) ne compromet pas l'onboarding.
  const schoolName =
    typeof answers.schoolName === 'string' ? answers.schoolName.trim() : ''
  if (grade && schoolName.length > 0) {
    const level = schoolLevelForGrade(grade)
    const city =
      typeof answers.schoolCity === 'string' && answers.schoolCity.trim().length > 0
        ? answers.schoolCity.trim()
        : null
    const { data: schoolId } = await supabase.rpc('find_or_create_school', {
      p_name: schoolName,
      p_city: city,
      p_level: level,
    })
    if (schoolId) {
      await supabase.rpc('set_my_school', {
        p_school_id: String(schoolId),
        p_level: level,
      })
    }
  }

  revalidatePath('/', 'layout')
  return { ok: true }
}

