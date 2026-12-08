'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'
import type { OnboardingAnswers } from '@/lib/welcome'
import { estPrimaire } from '@/lib/primaire'
import { auMoinsUnePorteOAuth, type PortesOAuth } from '@/lib/auth-portes'
import { signUpWelcome } from '@/app/bienvenue/actions'
import BoutonsOAuth from '@/components/auth/BoutonsOAuth'
import { useAppliIos } from '@/components/natif/useAppliIos'
import MarcelParle from './MarcelParle'
import OnbButton from './OnbButton'

// Écran 13 — Créer un compte. Jusqu'à trois portes : Apple, Google (OAuth
// réel, SEULEMENT si le fournisseur est activé côté Supabase), e-mail.
// Sur session ouverte → on enchaîne sur le plan (14). Sur confirmation d'email
// requise → message d'attente (pas de session immédiate).
export default function SignUpStep({
  answers,
  portes,
  onSignedUp,
  initialError = null,
}: {
  answers: OnboardingAnswers
  /** Les fournisseurs OAuth réellement activés. Sans aucun, l'e-mail est la
   *  seule porte : on la montre d'emblée au lieu de la cacher derrière un
   *  bouton « Continuer avec un e-mail » qui n'aurait plus rien à départager. */
  portes: PortesOAuth
  onSignedUp: () => void
  /** Erreur venue de la redirection (échec du lancement OAuth), à afficher
   *  d'entrée : sans elle, l'élève revenait sur un écran muet. */
  initialError?: string | null
}) {
  const oauthDisponible = auMoinsUnePorteOAuth(portes)
  // Un PARENT ne « sauvegarde » aucune progression : il ouvre un espace pour
  // suivre son enfant. Le même écran, tutoyé et parlant de série et d'XP, lui
  // disait qu'il s'était trompé de porte. Les textes, le vouvoiement et le
  // placeholder suivent le profil ; la mécanique ne change pas.
  const parent = answers.profileType === 'parent'
  // Du CP au CM2, c'est un parent qui tient le téléphone à cet écran.
  const petit = !parent && estPrimaire(answers.grade)
  const [emailOuvert, setShowEmail] = useState(!oauthDisponible)
  // Dans l'app iPhone, les portes Apple / Google ne sont pas rendues
  // (BoutonsOAuth) : l'e-mail est la seule porte, on la montre d'emblée.
  const ios = useAppliIos()
  const showEmail = emailOuvert || ios
  const [showPassword, setShowPassword] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(initialError)
  const [message, setMessage] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function submitEmail(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setMessage(null)
    startTransition(async () => {
      const res = await signUpWelcome({ fullName, email, password, answers })
      if (res.status === 'session') onSignedUp()
      else if (res.status === 'confirm') setMessage(res.message)
      else setError(res.error)
    })
  }

  return (
    <div className="flex flex-1 flex-col pt-1 text-center">
      {/* Marcel garde la progression au chaud avec sa bulle signature */}
      <MarcelParle
        pose="cle"
        titre={
          parent ? 'Créez votre espace parent' : petit ? 'Parents, c’est à vous !' : 'Sauvegarde ta progression'
        }
        sous={
          parent
            ? 'Un compte pour suivre les progrès de votre enfant, semaine après semaine.'
            : petit
              ? 'Créez le compte de votre enfant avec votre adresse e-mail. Le prénom suffit : il sera vu des autres joueurs.'
              : 'Crée ton compte pour garder ta série, tes XP et retrouver tes duels partout.'
        }
      />

      <div className="mt-5 flex flex-col gap-[11px] text-left">
        {/* Apple / Google : OAuth réel via Server Action (redirection). Au
            retour, ?finish=1 applique le brouillon local au profil. */}
        <BoutonsOAuth
          portes={portes}
          next="/bienvenue?finish=1"
          retour="/bienvenue?erreur=oauth"
          monde="onb"
          className="contents"
        />

        {showEmail ? (
          <form onSubmit={submitEmail} className="flex flex-col gap-2.5">
            <OnbField
              placeholder={parent ? 'Votre prénom et nom' : petit ? 'Le prénom de votre enfant' : 'Prénom et nom'}
              autoComplete="name"
              value={fullName}
              onChange={setFullName}
            />
            <OnbField
              type="email"
              placeholder={parent || petit ? 'parent@exemple.fr' : 'eleve@exemple.fr'}
              autoComplete="email"
              required
              value={email}
              onChange={setEmail}
            />
            <div className="relative">
              <OnbField
                type={showPassword ? 'text' : 'password'}
                placeholder="Mot de passe (6 caractères min.)"
                autoComplete="new-password"
                required
                minLength={6}
                value={password}
                onChange={setPassword}
                className="pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center"
                style={{ color: 'var(--onb-mut)' }}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            <OnbButton type="submit" disabled={pending}>
              {pending ? 'Un instant…' : petit ? 'Créer son compte' : 'Créer mon compte'}
            </OnbButton>
          </form>
        ) : (
          <OnbButton onClick={() => setShowEmail(true)}>
            Continuer avec un e-mail
          </OnbButton>
        )}
      </div>

      <div aria-live="polite" className="mt-3 empty:hidden">
        {error ? (
          <p role="alert" className="text-[13px] font-bold" style={{ color: 'var(--onb-co)' }}>
            {error}
          </p>
        ) : null}
        {message ? (
          <p className="text-[13px] font-bold text-success">
            {message}
          </p>
        ) : null}
      </div>

      <p className="mt-3.5 text-[13px] font-bold" style={{ color: 'var(--onb-mut)' }}>
        {parent ? 'En continuant, vous acceptez les ' : 'En continuant, tu acceptes les '}
        <Link href="/cgu" className="font-extrabold underline" style={{ color: 'var(--onb-pp)' }}>
          CGU
        </Link>
        {' et la '}
        <Link href="/confidentialite" className="font-extrabold underline" style={{ color: 'var(--onb-pp)' }}>
          politique de confidentialité
        </Link>
        .
      </p>
      <p className="mt-2 text-[13px] font-semibold" style={{ color: 'var(--onb-mut)' }}>
        {parent ? 'Déjà un compte ? ' : 'Déjà inscrit ? '}
        <Link href="/login" className="font-extrabold underline" style={{ color: 'var(--onb-pp)' }}>
          Se connecter
        </Link>
      </p>
    </div>
  )
}

function OnbField({
  value,
  onChange,
  className,
  ...props
}: Omit<React.ComponentProps<'input'>, 'onChange'> & {
  onChange: (v: string) => void
}) {
  return (
    <input
      {...props}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full rounded-2xl border-2 bg-white px-4 py-3 text-[15px] font-semibold outline-none ${className ?? ''}`}
      style={{ borderColor: 'var(--onb-line)' }}
    />
  )
}
