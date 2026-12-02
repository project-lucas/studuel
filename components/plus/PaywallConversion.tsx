'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  BookOpen,
  Check,
  Crown,
  MessageCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import { toast } from '@/lib/toast'
import { declarerInteret } from '@/app/tresor/actions'
import { ouvrirPaiement } from '@/app/plus/paiement-actions'
import { offreDuPaywall, TEXTE_RENONCIATION } from '@/lib/stripe/catalogue'
import MarcelParle from '@/components/welcome/MarcelParle'
import OnbButton from '@/components/welcome/OnbButton'
import type { OnboardingAnswers } from '@/lib/welcome'
import {
  AVIS_PAYWALL,
  OFFRES_PAYWALL,
  OFFRE_UNIQUE_EXIT,
  dateDans30JoursLabel,
  estProfilMineur,
  etapesCreationPlan,
  messagePourParents,
  promessesProgramme,
  type OffrePaywallId,
} from '@/lib/paywall/conversion'

// -----------------------------------------------------------------------------
// ÉCRAN 1 — « Je crée ton plan personnalisé ! » (Labor Illusion dans la DA Studuel)
// -----------------------------------------------------------------------------
export function CreationPlanLoader({
  answers,
  onReady,
}: {
  answers: Partial<OnboardingAnswers>
  onReady: () => void
}) {
  const etapes = etapesCreationPlan(answers)
  const [faites, setFaites] = useState(1)
  const pct = Math.min(100, Math.round((faites / etapes.length) * 100))

  useEffect(() => {
    const t1 = window.setTimeout(() => setFaites(2), 650)
    const t2 = window.setTimeout(() => setFaites(3), 1350)
    const t3 = window.setTimeout(() => setFaites(4), 2050)
    const t4 = window.setTimeout(() => onReady(), 2650)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
    }
  }, [onReady])

  return (
    <div className="flex flex-1 flex-col justify-between py-2" style={{ color: 'var(--onb-ink)' }}>
      <div>
        <MarcelParle
          pose="plan"
          titre="Je crée ton plan personnalisé !"
          sous="Moi, Marcel, ton prof particulier, je calibre ton parcours sur-mesure…"
        />

        {/* Barre de progression animée + compteur % */}
        <div className="mt-4 flex items-center gap-3">
          <div
            className="h-3 flex-1 overflow-hidden rounded-full"
            style={{ background: 'var(--onb-track, #ddd4be)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, var(--onb-pp) 0%, #2AA36B 100%)',
              }}
            />
          </div>
          <span
            className="onb-word min-w-[44px] text-right text-[15px] tabular-nums"
            style={{ color: 'var(--onb-pp)' }}
          >
            {pct} %
          </span>
        </div>

        <ul className="mt-3.5 flex w-full flex-col gap-3">
          {etapes.map((texte, idx) => {
            const terminee = idx < faites
            const enCours = idx === faites
            return (
              <li
                key={`${texte}-${terminee ? 'ok' : 'wait'}`}
                className={cn(
                  'onb-card flex items-center gap-3.5 px-4 py-3.5 transition-all duration-300',
                  enCours && 'onb-card-on',
                  terminee && 'onb-pop',
                )}
                style={{
                  borderColor: terminee
                    ? '#2AA36B'
                    : enCours
                      ? 'var(--onb-pp)'
                      : 'var(--onb-line)',
                  background: terminee
                    ? '#F1FBF6'
                    : enCours
                      ? 'var(--onb-pps)'
                      : '#FFFFFF',
                  opacity: terminee || enCours ? 1 : 0.65,
                }}
              >
                <span
                  className="grid size-7 shrink-0 place-items-center rounded-full transition-all"
                  style={{
                    background: terminee ? '#2AA36B' : enCours ? '#FFFFFF' : 'var(--onb-cream, #ede7d6)',
                    border: terminee
                      ? '2px solid #2AA36B'
                      : enCours
                        ? '2px solid var(--onb-pp)'
                        : '2px solid var(--onb-line-d)',
                    color: terminee ? '#FFFFFF' : 'var(--onb-pp)',
                  }}
                >
                  {terminee ? (
                    <Check className="size-4" strokeWidth={3.2} />
                  ) : enCours ? (
                    <span
                      className="size-2.5 animate-ping rounded-full"
                      style={{ background: 'var(--onb-pp)' }}
                    />
                  ) : null}
                </span>
                <span className="text-[14.5px] leading-snug font-extrabold">{texte}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="pt-4 text-center">
        <button
          type="button"
          onClick={onReady}
          className="cursor-pointer text-xs font-extrabold underline underline-offset-4"
          style={{ color: 'var(--onb-mut)' }}
        >
          Voir mon programme maintenant
        </button>
      </div>
    </div>
  )
}

// -----------------------------------------------------------------------------
// ÉCRAN 2 — « Ton programme personnalisé est prêt ! » + Courbe dans la DA Studuel
// -----------------------------------------------------------------------------
export function ProjectionProgrammeStep({
  answers,
  onContinue,
}: {
  answers: Partial<OnboardingAnswers>
  onContinue: () => void
}) {
  const minutes = answers.dailyGoalMinutes ?? 10
  const dateCible = dateDans30JoursLabel()
  const promesses = promessesProgramme(answers)

  return (
    <div className="flex flex-1 flex-col justify-between py-1" style={{ color: 'var(--onb-ink)' }}>
      <div>
        <MarcelParle
          pose="trophee"
          titre="Ton programme personnalisé est prêt !"
          sous="Voici ta progression estimée en travaillant à mes côtés."
        />

        {/* Carte graphique dans le style Cahier / Carte 3D Studuel */}
        <div className="onb-card mt-3.5 p-3.5">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span style={{ color: 'var(--onb-mut)' }}>Projection de maîtrise & moyenne</span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
              style={{ background: 'var(--onb-pps)', color: 'var(--onb-pp)' }}
            >
              {dateCible}
            </span>
          </div>

          <div className="relative mt-1.5 h-32 w-full">
            <svg viewBox="0 0 320 120" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="marcelStuduelCurve" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7B4DFF" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#7B4DFF" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Lignes repères horizontales */}
              <line x1="12" y1="22" x2="306" y2="22" stroke="#E5DEC9" strokeDasharray="3 3" />
              <line x1="12" y1="62" x2="306" y2="62" stroke="#E5DEC9" strokeDasharray="3 3" />
              <line x1="12" y1="100" x2="306" y2="100" stroke="#D5CCB4" />
              {/* Ligne verticale d'objectif à J+30 */}
              <line x1="302" y1="16" x2="302" y2="100" stroke="#7B4DFF" strokeOpacity="0.4" strokeDasharray="3 3" />

              {/* Courbe grise : Seul / Applis classiques */}
              <path
                d="M 14 98 Q 160 93 302 83"
                fill="none"
                stroke="#B5AD99"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="302" cy="83" r="4" fill="#B5AD99" />

              {/* Aire sous la courbe Avec Marcel */}
              <path
                d="M 14 98 C 105 91, 205 64, 302 18 L 302 100 L 14 100 Z"
                fill="url(#marcelStuduelCurve)"
                className="pop-in"
                style={{ animationDelay: '180ms' }}
              />
              {/* Courbe violette Studuel : Avec Marcel (tracé progressif) */}
              <path
                d="M 14 98 C 105 91, 205 64, 302 18"
                fill="none"
                stroke="#7B4DFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="340"
                strokeDashoffset="0"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="340"
                  to="0"
                  dur="0.85s"
                  fill="freeze"
                />
              </path>
              <circle cx="14" cy="98" r="4" fill="#7B4DFF" />
              <circle
                cx="302"
                cy="18"
                r="6.5"
                fill="#FFC940"
                stroke="#7B4DFF"
                strokeWidth="2.5"
                className="pop-in"
                style={{ animationDelay: '450ms' }}
              />
            </svg>
          </div>

          <div
            className="mt-1 flex justify-between text-[11px] font-extrabold"
            style={{ color: 'var(--onb-mut)' }}
          >
            <span>Aujourd’hui</span>
            <span>J+7</span>
            <span>J+15</span>
            <span style={{ color: 'var(--onb-pp)' }}>+3,5 pts ({dateCible})</span>
          </div>

          <div
            className="mt-2.5 flex flex-wrap items-center gap-4 border-t pt-2 text-[11.5px] font-extrabold"
            style={{ borderColor: 'var(--onb-line)' }}
          >
            <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--onb-pp)' }}>
              <span className="size-2.5 rounded-full" style={{ background: 'var(--onb-pp)' }} />
              Avec Marcel (Prof particulier)
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--onb-mut)' }}>
              <span className="size-2.5 rounded-full bg-[#B5AD99]" />
              Seul / Applis classiques
            </span>
          </div>
        </div>

        {/* Liste des acquis concrets dans le style Studuel */}
        <div className="mt-3.5">
          <h2 className="onb-title text-[16.5px] leading-snug">
            Avec{' '}
            <span
              className="rounded-lg px-1.5 py-0.5"
              style={{ background: 'var(--onb-pps)', color: 'var(--onb-pp)' }}
            >
              {minutes} min/jour
            </span>
            , tu seras capable de :
          </h2>
          <ul className="mt-2 flex flex-col gap-2">
            {promesses.map((p, i) => {
              const palettes = [
                { bg: 'var(--onb-pps)', fg: 'var(--onb-pp)' },
                { bg: '#FFF7E0', fg: '#A86B00' },
                { bg: '#E8F7F0', fg: '#1F8254' },
              ]
              const pal = palettes[i % palettes.length]
              return (
                <li
                  key={p.texte}
                  className="pop-in flex items-center gap-2.5 rounded-[14px] border bg-white px-3 py-2 text-[13px] leading-snug font-bold"
                  style={{ borderColor: 'var(--onb-line)', animationDelay: `${i * 75}ms` }}
                >
                  <span
                    className="grid size-7 shrink-0 place-items-center rounded-[10px]"
                    style={{ background: pal.bg, color: pal.fg }}
                  >
                    {p.icone === 'chat' ? (
                      <MessageCircle className="size-4" />
                    ) : p.icone === 'book' ? (
                      <BookOpen className="size-4" />
                    ) : p.icone === 'bolt' ? (
                      <Zap className="size-4" />
                    ) : p.icone === 'shield' ? (
                      <ShieldCheck className="size-4" />
                    ) : (
                      <Star className="size-4" />
                    )}
                  </span>
                  <span>{p.texte}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="mt-3 pt-1">
        <OnbButton
          onClick={() => {
            sfx.correct()
            onContinue()
          }}
        >
          Continuer
        </OnbButton>
      </div>
    </div>
  )
}

// -----------------------------------------------------------------------------
// ÉCRANS 3 & 4 — Paywall Studuel+ 7 jours gratuits + Offre Unique -42 % sur ✕
// 100 % intégré à la Direction Artistique Studuel (Crème, Violet Royal, Or, Marcel)
// -----------------------------------------------------------------------------
export function PaywallStuduelPlus({
  answers,
  onCloseFinal,
  ctaGratuitLabel = 'Continuer vers mon espace',
}: {
  answers?: Partial<OnboardingAnswers>
  /** Appelé quand l'élève ferme définitivement le paywall (après l'offre -42 %) ou valide sa demande. */
  onCloseFinal: () => void
  ctaGratuitLabel?: string
}) {
  const [offreChoisie, setOffreChoisie] = useState<OffrePaywallId>('annuel')
  const [avisIndex, setAvisIndex] = useState(0)
  const [afficherExitOffer, setAfficherExitOffer] = useState(false)
  const [exitDejaVue, setExitDejaVue] = useState(false)
  const [afficherFormParent, setAfficherFormParent] = useState(false)
  const [contactParent, setContactParent] = useState('')
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [demandeEnregistree, setDemandeEnregistree] = useState(false)
  // PAIEMENT WEB (27/11/2026) : la case de renonciation au droit de
  // rétractation, exigée avant Stripe (et revérifiée par le serveur). Si le
  // paiement n'est pas possible (pas connecté, Stripe pas configuré), l'écran
  // retombe sur la demande que l'admin confirme.
  const [renonce, setRenonce] = useState(false)
  const paiementWeb = true

  const mineur = estProfilMineur(answers ?? {})

  useEffect(() => {
    const id = window.setInterval(() => {
      setAvisIndex((i) => (i + 1) % AVIS_PAYWALL.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [])

  function handleClickCroix() {
    sfx.tap()
    if (!exitDejaVue) {
      setExitDejaVue(true)
      setAfficherExitOffer(true)
      return
    }
    onCloseFinal()
  }

  async function partagerAuxParents(typeOffre: 'annuel' | 'exit_42') {
    sfx.correct()
    const msg = messagePourParents({ grade: answers?.grade, offre: typeOffre })
    const url = typeof window !== 'undefined' ? window.location.origin : 'https://studuel.fr'
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: msg.titre,
          text: msg.texte,
          url,
        })
        toast('Message envoyé à tes parents !', 'success')
        return
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(`${msg.texte} ${url}`)
        toast('Message copié ! Colle-le dans WhatsApp ou par SMS à tes parents.', 'success')
      }
    } catch {
      // Partage annulé par l'utilisateur
    }
  }

  async function payerEnLigne(idOffre: OffrePaywallId): Promise<boolean> {
    const offre = offreDuPaywall(idOffre)
    if (!offre || !paiementWeb) return false
    if (!renonce) {
      toast('Coche la case pour continuer vers le paiement.', 'error')
      return true
    }
    setEnvoiEnCours(true)
    try {
      const r = await ouvrirPaiement(offre, true)
      if (r.statut === 'ok') {
        window.location.assign(r.url)
        return true
      }
      if (r.statut === 'deja-abonne') {
        toast('Ton compte a déjà Studuel+.', 'success')
        setEnvoiEnCours(false)
        return true
      }
      if (r.statut === 'connexion') {
        // Session expirée : on reconnecte, puis l'élève revient sur /plus.
        toast('Connecte-toi pour payer, puis reviens sur Studuel+.', 'error')
        window.location.assign('/login')
        return true
      }
      if (r.statut === 'renonciation') {
        toast('Coche la case pour continuer vers le paiement.', 'error')
        setEnvoiEnCours(false)
        return true
      }
    } catch {
      // erreur réseau : message ci-dessous
    }
    // 01/12/2026 : plus de repli sur la demande « préviens-moi ». Un client
    // qui veut payer doit pouvoir réessayer le paiement, pas laisser un contact.
    toast('Le paiement ne s’ouvre pas. Réessaie dans un instant.', 'error')
    setEnvoiEnCours(false)
    return true
  }

  async function demarrer(idOffre: OffrePaywallId) {
    sfx.correct()
    if (await payerEnLigne(idOffre)) return
    setAfficherFormParent(true)
  }

  async function soumettreActivation(idOffre: OffrePaywallId) {
    sfx.correct()
    if (offreDuPaywall(idOffre) && paiementWeb && (await payerEnLigne(idOffre))) return
    setEnvoiEnCours(true)
    const tier = idOffre === 'famille' ? 'tier3' : 'tier1'
    const note = `Paywall ${idOffre} (${answers?.grade ?? 'sans-classe'}, age=${answers?.age ?? '?'}, blocage=${answers?.frustration ?? '?'})`
    try {
      const r = await declarerInteret(tier, contactParent || null, note)
      if (r.statut === 'invalide') {
        toast(r.raison, 'error')
        setEnvoiEnCours(false)
        return
      }
      setDemandeEnregistree(true)
      toast('Ton essai Studuel+ est réservé !', 'success')
    } catch {
      setDemandeEnregistree(true)
    } finally {
      setEnvoiEnCours(false)
    }
  }

  const avisActuel = AVIS_PAYWALL[avisIndex]

  return (
    <div className="relative flex flex-1 flex-col justify-between" style={{ color: 'var(--onb-ink)' }}>
      {/* Barre supérieure : Croix (déclenche -42 %), Badge Or Studuel+, Restaurer */}
      <div className="flex items-center justify-between pb-1.5">
        <button
          type="button"
          onClick={handleClickCroix}
          aria-label="Fermer l’offre Studuel+"
          className="grid size-9 cursor-pointer place-items-center rounded-full border-2 bg-white transition active:translate-y-px"
          style={{ borderColor: 'var(--onb-line)', color: 'var(--onb-ink)' }}
        >
          <X className="size-4.5" strokeWidth={2.6} />
        </button>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase"
          style={{
            borderColor: 'var(--onb-yl)',
            background: '#FFF7E0',
            color: '#7A5200',
          }}
        >
          <Crown className="size-3.5" style={{ color: '#D99000' }} />
          Studuel+ · Marcel 24h/24
        </span>
        <button
          type="button"
          onClick={() => toast('Aucun abonnement actif trouvé sur ce compte.', 'success')}
          className="cursor-pointer text-xs font-extrabold underline-offset-2 hover:underline"
          style={{ color: 'var(--onb-mut)' }}
        >
          Restaurer
        </button>
      </div>

      {/* Marcel s'adresse à l'élève dans sa bulle signature avec sa couronne Studuel+ */}
      <MarcelParle
        pose="couronne"
        titre={
          <>
            Ton prof particulier 24h/24.{' '}
            <span className="block" style={{ color: 'var(--onb-pp)' }}>
              Gratuit pendant 7 jours.
            </span>
          </>
        }
        sous="★ 4,9/5 · Plébiscité par les élèves et leurs parents"
      />

      {/* 3 badges de valeur Studuel+ */}
      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
        <div
          className="rounded-[12px] border bg-white px-2 py-1 text-center"
          style={{ borderColor: 'var(--onb-line)' }}
        >
          <span
            className="block text-[9px] font-extrabold uppercase"
            style={{ color: 'var(--onb-pp)' }}
          >
            Illimité
          </span>
          <span className="text-[11px] leading-tight font-extrabold">Fiches & Quiz</span>
        </div>
        <div
          className="rounded-[12px] border-2 px-2 py-1 text-center"
          style={{ borderColor: 'var(--onb-yl)', background: '#FFFDF5' }}
        >
          <span className="block text-[9px] font-extrabold uppercase" style={{ color: '#A86B00' }}>
            Coach 24h/24
          </span>
          <span className="text-[11px] leading-tight font-extrabold">Marcel illimité</span>
        </div>
        <div
          className="rounded-[12px] border bg-white px-2 py-1 text-center"
          style={{ borderColor: 'var(--onb-line)' }}
        >
          <span className="block text-[9px] font-extrabold uppercase" style={{ color: '#1F8254' }}>
            Examens
          </span>
          <span className="text-[11px] leading-tight font-extrabold">Brevet & Bac</span>
        </div>
      </div>

      {/* Carte d'avis client + ancrage de prix 35 €/h vs 0,92 €/sem */}
      <div className="onb-card mt-1.5 p-2.5">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span className="text-xs font-black text-amber-500">★★★★★</span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-extrabold"
            style={{ background: '#E8F7F0', color: '#1F8254' }}
          >
            1h de vrai prof = 35 € · Marcel = 0,92 €/sem
          </span>
        </div>
        <div key={avisIndex} className="pop-in">
          <p className="mt-1 text-[11.5px] leading-snug font-bold italic">
            {avisActuel.texte}
          </p>
          <p className="mt-0.5 text-[10px] font-extrabold" style={{ color: 'var(--onb-mut)' }}>
            {avisActuel.auteur} · {avisActuel.profil}
          </p>
        </div>
      </div>

      {/* Frise chronologique des 7 jours d'essai rassurante */}
      <div className="onb-card mt-1.5 px-3 py-1.5">
        <div className="relative flex items-center justify-between">
          <div
            className="absolute top-2 right-10 left-10 h-0.5"
            style={{ background: 'var(--onb-line)' }}
          />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span
              className="size-4 rounded-full"
              style={{
                background: 'var(--onb-pp)',
                boxShadow: '0 0 0 3px var(--onb-pps)',
              }}
            />
            <span className="mt-0.5 text-[10.5px] font-extrabold" style={{ color: 'var(--onb-pp)' }}>
              Aujourd’hui
            </span>
            <span className="text-[9.5px] font-bold" style={{ color: 'var(--onb-mut)' }}>
              Accès complet (0 €)
            </span>
          </div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <span
              className="size-4 rounded-full border-2 bg-white"
              style={{ borderColor: 'var(--onb-pp)' }}
            />
            <span className="mt-0.5 text-[10.5px] font-extrabold">Jour 5</span>
            <span className="text-[9.5px] font-bold" style={{ color: 'var(--onb-mut)' }}>
              Rappel envoyé
            </span>
          </div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <span
              className="size-4 rounded-full border-2 bg-white"
              style={{ borderColor: 'var(--onb-line-d)' }}
            />
            <span className="mt-0.5 text-[10.5px] font-extrabold">Jour 7</span>
            <span className="text-[9.5px] font-bold" style={{ color: 'var(--onb-mut)' }}>
              Fin de l’essai
            </span>
          </div>
        </div>
      </div>

      {/* Sélecteur d'offres en cartes 3D Studuel (.onb-card / .onb-card-on) */}
      <div className="mt-1.5 flex flex-col gap-1.5">
        {/* Seules les offres qui ont un prix Stripe : Famille n'en a pas
            encore, elle ne mènerait qu'à une demande (01/12/2026). */}
        {OFFRES_PAYWALL.filter((o) => offreDuPaywall(o.id) !== null).map((offre) => {
          const active = offreChoisie === offre.id
          return (
            <button
              key={offre.id}
              type="button"
              onClick={() => {
                sfx.tap()
                setOffreChoisie(offre.id)
              }}
              className={cn(
                'onb-card relative flex w-full cursor-pointer flex-col overflow-hidden p-0 text-left transition-all',
                active && 'onb-card-on',
              )}
            >
              {offre.recommandee ? (
                <div
                  className="flex items-center justify-between px-3 py-0.5 text-[9.5px] font-extrabold tracking-wider text-white uppercase"
                  style={{ background: 'var(--onb-pp)' }}
                >
                  <span>7 JOURS GRATUITS · LE CHOIX DES ÉLÈVES</span>
                  {offre.badgeReduction ? (
                    <span
                      className="rounded-full px-2 py-0.2 text-[9.5px] font-black"
                      style={{ background: 'var(--onb-yl)', color: '#5A3D00' }}
                    >
                      {offre.badgeReduction}
                    </span>
                  ) : null}
                </div>
              ) : null}
              <div className="flex items-center justify-between px-3 py-1.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="grid size-5 shrink-0 place-items-center rounded-full border-2"
                    style={{
                      borderColor: active ? 'var(--onb-pp)' : 'var(--onb-line-d)',
                      background: active ? 'var(--onb-pp)' : '#FFFFFF',
                      color: '#FFFFFF',
                    }}
                  >
                    {active ? <Check className="size-3.5" strokeWidth={3.5} /> : null}
                  </span>
                  <div>
                    <p className="text-[13px] leading-tight font-extrabold">{offre.titre}</p>
                    <p className="text-[10.5px] font-bold" style={{ color: 'var(--onb-mut)' }}>
                      {offre.sousTitre}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className="font-heading text-[15.5px] leading-none font-black tabular-nums"
                    style={{ color: active ? 'var(--onb-pp)' : 'var(--onb-ink)' }}
                  >
                    {offre.prixSemaineLabel}
                  </p>
                  <p className="text-[9.5px] font-bold" style={{ color: 'var(--onb-mut)' }}>
                    par semaine
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Zone d'action : Bouton principal Studuel + Partage Parents en 1 clic */}
      <div className="mt-2 flex flex-col gap-1.5">
        {demandeEnregistree ? (
          <div
            className="onb-card p-3 text-center"
            style={{ borderColor: '#2AA36B', background: '#F1FBF6' }}
          >
            <p className="text-sm font-extrabold" style={{ color: '#1F8254' }}>
              ✓ Ta demande d’essai gratuit Studuel+ est enregistrée !
            </p>
            <div className="mt-2">
              <OnbButton onClick={onCloseFinal}>{ctaGratuitLabel}</OnbButton>
            </div>
          </div>
        ) : (
          <>
            {afficherFormParent ? (
              <div className="onb-card onb-card-on p-3">
                <label className="block text-xs font-extrabold" style={{ color: 'var(--onb-ink)' }}>
                  Email ou téléphone (le tien ou celui d’un parent) pour activer les 7 jours gratuits :
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={contactParent}
                    onChange={(e) => setContactParent(e.target.value)}
                    placeholder="parent@email.fr ou 06..."
                    className="h-10 flex-1 rounded-xl border-2 bg-white px-3 text-sm font-bold"
                    style={{ borderColor: 'var(--onb-line)', color: 'var(--onb-ink)' }}
                  />
                  <button
                    type="button"
                    disabled={envoiEnCours}
                    onClick={() => void soumettreActivation(offreChoisie)}
                    className="cursor-pointer rounded-xl px-4 text-xs font-black text-white"
                    style={{ background: 'var(--onb-pp)' }}
                  >
                    {envoiEnCours ? '...' : 'Valider'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {offreDuPaywall(offreChoisie) && paiementWeb ? (
                  <CaseRenonciation coche={renonce} onChange={setRenonce} />
                ) : null}
                <OnbButton disabled={envoiEnCours} onClick={() => void demarrer(offreChoisie)}>
                  {envoiEnCours ? '...' : 'Commencer mon essai gratuit (0 €)'}
                </OnbButton>
              </>
            )}

            {/* Argument décisif pour les mineurs : envoyer le pitch tout prêt aux parents */}
            <button
              type="button"
              onClick={() => void partagerAuxParents('annuel')}
              className="onb-card flex w-full cursor-pointer items-center justify-center gap-2 py-2 text-[12.5px] font-extrabold transition active:translate-y-px"
            >
              <Share2 className="size-4" style={{ color: 'var(--onb-pp)' }} />
              {mineur
                ? 'Demander à mes parents en 1 clic (WhatsApp / SMS)'
                : 'Partager cette offre à un proche'}
            </button>
          </>
        )}

        <div
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 pt-0.5 text-[10.5px] font-extrabold"
          style={{ color: 'var(--onb-mut)' }}
        >
          <span className="inline-flex items-center gap-1">
            <Check className="size-3.5 text-[#2AA36B]" strokeWidth={3} /> Aucun paiement aujourd’hui
          </span>
          <span className="inline-flex items-center gap-1">
            <Check className="size-3.5 text-[#2AA36B]" strokeWidth={3} /> Annulable à tout moment
          </span>
        </div>

        <div
          className="flex items-center justify-center gap-4 text-[10px] font-bold"
          style={{ color: 'var(--onb-mut)' }}
        >
          <Link href="/cgu" className="underline">
            Conditions
          </Link>
          <Link href="/confidentialite" className="underline">
            Confidentialité
          </Link>
          <button type="button" onClick={handleClickCroix} className="cursor-pointer underline">
            Continuer en version limitée
          </button>
        </div>
      </div>

      {/* =====================================================================
          FEUILLE BASSE EXIT-INTENT : s'ouvre quand on clique sur ✕ !
          100 % dans la DA Studuel (fond crème parchemin, Marcel pose='cle', carte 3D)
         ===================================================================== */}
      {afficherExitOffer ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-offer-titre"
          className="fixed inset-0 z-50 flex flex-col justify-end bg-[#1E2440]/60 backdrop-blur-xs"
        >
          <div
            className="pop-in mx-auto w-full max-w-md rounded-t-[28px] border-t-[3px] px-5 pt-3.5 pb-6 text-left shadow-[0_-12px_36px_rgba(30,36,64,0.28)]"
            style={{
              background: 'var(--onb-cream, #ede7d6)',
              borderColor: 'var(--onb-ink)',
              color: 'var(--onb-ink)',
            }}
          >
            <div
              className="mx-auto mb-3 h-1.5 w-12 rounded-full"
              style={{ background: 'var(--onb-line-d)' }}
            />

            <div className="mb-2 flex justify-center">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-0.5 text-[11px] font-extrabold tracking-wider uppercase"
                style={{
                  borderColor: 'var(--onb-co)',
                  background: '#FFF0F2',
                  color: 'var(--onb-co)',
                }}
              >
                <Sparkles className="size-3.5" />
                Offre unique · Bourse élève
              </span>
            </div>

            <div id="exit-offer-titre">
              <MarcelParle
                pose="cle"
                titre={
                  <>
                    Attends ! <span style={{ color: 'var(--onb-co)' }}>-42 %</span> sur Studuel+
                  </>
                }
                sous="C’est mon tarif secret Bourse Élève. Il n’est affiché qu’une seule fois !"
              />
            </div>

            {/* Encadré 3D du prix -42 % : 47,99 € barré -> 27,99 €/an = 0,53 € par semaine */}
            <div className="onb-card onb-card-on mt-3.5 flex items-center justify-between px-4 py-3.5">
              <div>
                <span
                  className="inline-block rounded-md px-2 py-0.5 text-[10px] font-black uppercase"
                  style={{ background: 'var(--onb-yl)', color: '#5A3D00' }}
                >
                  7 jours d’essai gratuit
                </span>
                <p className="mt-1 text-[15px] font-extrabold">Annuel · Bourse Élève</p>
                <p className="mt-0.5 text-[13px] font-extrabold">
                  <span className="mr-2 line-through" style={{ color: 'var(--onb-mut)' }}>
                    {OFFRE_UNIQUE_EXIT.prixBarreLabel}
                  </span>
                  <span style={{ color: 'var(--onb-co)' }}>{OFFRE_UNIQUE_EXIT.prixTotalLabel}</span>
                </p>
              </div>
              <div className="text-right">
                <p
                  className="font-heading text-[22px] leading-none font-black tabular-nums"
                  style={{ color: 'var(--onb-pp)' }}
                >
                  {OFFRE_UNIQUE_EXIT.prixSemaineLabel}
                </p>
                <p className="mt-0.5 text-[11px] font-bold" style={{ color: 'var(--onb-mut)' }}>
                  par semaine
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-2">
              {paiementWeb ? <CaseRenonciation coche={renonce} onChange={setRenonce} /> : null}
              <OnbButton
                disabled={envoiEnCours}
                onClick={() => void soumettreActivation('exit_42')}
              >
                J’en profite : -42 % (0,53 €/sem)
              </OnbButton>

              <button
                type="button"
                onClick={() => void partagerAuxParents('exit_42')}
                className="onb-card flex w-full cursor-pointer items-center justify-center gap-2 py-2.5 text-xs font-extrabold transition active:translate-y-px"
              >
                <Share2 className="size-3.5" style={{ color: 'var(--onb-pp)' }} />
                Envoyer cette offre unique (0,53 €/sem) à mes parents
              </button>

              <button
                type="button"
                onClick={() => {
                  setAfficherExitOffer(false)
                  onCloseFinal()
                }}
                className="mt-1 block w-full cursor-pointer text-center text-[12.5px] font-extrabold underline underline-offset-2"
                style={{ color: 'var(--onb-mut)' }}
              >
                Non merci, je renonce à -42 % pour toujours
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default PaywallStuduelPlus

/**
 * La case de renonciation au droit de rétractation (art. L221-28 13° du Code de
 * la consommation) : Studuel+ est un contenu numérique fourni tout de suite.
 * Son texte est gardé tel quel dans les métadonnées Stripe.
 */
function CaseRenonciation({ coche, onChange }: { coche: boolean; onChange: (v: boolean) => void }) {
  return (
    <label
      className="flex cursor-pointer items-start gap-2 text-left text-[10.5px] leading-snug font-bold"
      style={{ color: 'var(--onb-mut)' }}
    >
      <input
        type="checkbox"
        checked={coche}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-4 shrink-0 accent-[var(--onb-pp)]"
      />
      <span>
        {TEXTE_RENONCIATION} J’accepte les{' '}
        <Link href="/cgu#achats" className="underline" target="_blank">
          conditions de vente
        </Link>
        . Paiement sécurisé par Stripe, résiliable à tout moment.
      </span>
    </label>
  )
}
