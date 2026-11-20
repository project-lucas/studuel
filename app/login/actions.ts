'use server'

import { canoniserPrenom, messageRefusPrenom, refusPrenom } from '@/lib/moderation/prenom'
import { oublierCookieIa } from '@/lib/ia/consentement-server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { claimPendingReferral } from '@/lib/referral-claim'
import { claimPendingCoachCode } from '@/lib/coach-claim'
import { GRADE_LEVELS } from '@/lib/types'
import { destinationApresConnexion } from '@/lib/auth-portes'
import { siteOrigin } from '@/lib/supabase/site-origin'

export type AuthState = {
  error: string | null
  message?: string | null
}

// Messages d'erreur Supabase les plus courants, traduits.
function toFrench(message: string): string {
  const map: Record<string, string> = {
    'Invalid login credentials': 'Email ou mot de passe incorrect.',
    'Email not confirmed':
      'Adresse email non confirmée — vérifie ta boîte mail.',
    'User already registered': 'Un compte existe déjà avec cet email.',
    'Password should be at least 6 characters.':
      'Le mot de passe doit contenir au moins 6 caractères.',
    'New password should be different from the old password.':
      "Le nouveau mot de passe doit être différent de l'ancien.",
  }
  return map[message] ?? message
}

export async function signIn(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  if (!email || !password) {
    return { error: 'Email et mot de passe requis.' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  if (error) return { error: toFrench(error.message) }

  // Dernier filet du parrainage : l'élève qui s'est inscrit par email avec
  // confirmation arrive ici après avoir validé son adresse. Le cookie du lien
  // d'invitation vit 7 jours, donc il est encore là. Sans cet appel, un
  // parcours d'inscription entier perdait le parrainage silencieusement.
  await claimPendingReferral()
  // Même filet pour le code de coach saisi sur l'intro (560).
  await claimPendingCoachCode()

  // Première connexion (ou config jamais faite) → onboarding.
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarded, profile_type')
    .eq('id', data.user.id)
    .maybeSingle<{ onboarded: boolean | null; profile_type: string | null }>()

  revalidatePath('/', 'layout')
  // Parent → son espace, compte jamais configuré → onboarding, sinon l'arène.
  // La règle est partagée avec le retour OAuth (/login/suite), qui ne passe
  // pas par ici : voir `destinationApresConnexion`.
  redirect(destinationApresConnexion(profile))
}

export async function signUp(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const fullName = canoniserPrenom(String(formData.get('full_name') ?? ''))
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  if (!email || !password) {
    return { error: 'Email et mot de passe requis.' }
  }
  // Sans pseudo, ce nom est vu des autres joueurs : même filtre (lib/moderation).
  const refusNom = refusPrenom(fullName)
  if (refusNom) return { error: messageRefusPrenom(refusNom) }

  // Réponses du parcours d'accueil « façon Duolingo » (page /bienvenue),
  // transmises en champs cachés. Absentes quand l'inscription vient de la
  // page /login classique → on retombe sur l'onboarding après connexion.
  const grade = String(formData.get('grade_level') ?? '')
  const hasWelcome = (GRADE_LEVELS as readonly string[]).includes(grade)

  // Ces réponses voyagent dans le metadata utilisateur : le trigger
  // handle_new_user les recopie dans le profil dès la création du compte,
  // donc même si la confirmation d'email est active (pas de session ici).
  const meta: Record<string, unknown> = { full_name: fullName }
  if (hasWelcome) {
    const goalRaw = Number(formData.get('daily_goal') ?? 1)
    const subjects = Array.from(
      new Set(
        formData
          .getAll('subjects')
          .map((s) => String(s))
          .filter((s) => s.length > 0 && s.length < 64),
      ),
    )
    meta.grade_level = grade
    meta.daily_goal = [1, 2, 3].includes(goalRaw) ? goalRaw : 1
    meta.selected_subjects = subjects
    meta.onboarded = true
    // Conservées pour comprendre nos élèves (pas de colonne dédiée).
    meta.motivation = String(formData.get('motivation') ?? '')
    meta.source = String(formData.get('source') ?? '')
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: meta },
  })
  if (error) return { error: toFrench(error.message) }

  // Confirmation d'email activée côté Supabase : pas de session immédiate.
  if (!data.session) {
    return {
      error: null,
      message:
        'Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse, puis connecte-toi.',
    }
  }

  // Inscription depuis /login avec session immédiate : c'est aussi un chemin
  // par lequel un filleul peut arriver.
  await claimPendingReferral()
  await claimPendingCoachCode()

  revalidatePath('/', 'layout')
  // Parcours d'accueil déjà fait → le bilan de capacités ; sinon l'onboarding.
  redirect(hasWelcome ? '/moi?bilan=1' : '/onboarding')
}

// Mot de passe oublié, étape 1 : envoi de l'email de réinitialisation.
// Le lien passe par /auth/callback (échange du code contre une session)
// puis atterrit sur /reset-password pour choisir le nouveau mot de passe.
export async function requestPasswordReset(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim()
  if (!email) return { error: 'Adresse email requise.' }

  const supabase = await createClient()
  const origin = await siteOrigin()
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  })
  // Rate limit Supabase mis à part, on répond pareil que le compte existe ou
  // non : impossible de sonder les emails inscrits depuis ce formulaire.
  if (error && error.status === 429) {
    return {
      error: 'Trop de demandes rapprochées — réessaie dans quelques minutes.',
    }
  }
  return {
    error: null,
    message:
      'Si un compte existe avec cette adresse, un email de réinitialisation vient de partir. Vérifie ta boîte mail (et les spams).',
  }
}

// Mot de passe oublié, étape 2 : nouveau mot de passe (l'élève arrive ici
// connecté par le lien email).
export async function updatePassword(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const password = String(formData.get('password') ?? '')
  const confirm = String(formData.get('confirm') ?? '')
  if (password.length < 6) {
    return { error: 'Le mot de passe doit contenir au moins 6 caractères.' }
  }
  if (password !== confirm) {
    return { error: 'Les deux mots de passe ne correspondent pas.' }
  }

  const supabase = await createClient()
  const user = await getCurrentUser()
  if (!user) {
    return {
      error:
        'Le lien de réinitialisation a expiré — redemande un email depuis « Mot de passe oublié ».',
    }
  }

  const { error } = await supabase.auth.updateUser({ password })
  if (error) return { error: toFrench(error.message) }

  // Même règle qu'à la connexion : un parent qui vient de changer son mot de
  // passe atterrissait sur l'arène des élèves, sans issue vers /parents.
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarded, profile_type')
    .eq('id', user.id)
    .maybeSingle<{ onboarded: boolean | null; profile_type: string | null }>()

  revalidatePath('/', 'layout')
  redirect(destinationApresConnexion(profile))
}

export async function signOut(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  // L'accord IA gardé sur l'appareil (repli de la 620) part avec la session.
  await oublierCookieIa()
  revalidatePath('/', 'layout')
  redirect('/login')
}
