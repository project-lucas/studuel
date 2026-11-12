'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Crown, Send, Sparkles, Star, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PaywallStuduelPlus } from '@/components/plus/PaywallConversion'
import { declarerInteret } from '@/app/tresor/actions'
import { PLANS, formatPrice, planForTier, tierDuPlan, type PlanId } from '@/lib/premium'
import { messagePourParents } from '@/lib/paywall/conversion'
import type { Tier } from '@/lib/subscription'
import { sfx } from '@/lib/sounds'

/**
 * STUDUEL+ EN TÊTE DE LA BOUTIQUE :
 * - Ancrage hebdomadaire (0,92 € / semaine · 7 jours d'essai gratuit)
 * - Comparaison choc avec 1h de cours particulier (35 €/h vs Marcel 24h/24)
 * - Bouton "Demander à mes parents en 1 clic" pour les mineurs
 * - Ouverture du Paywall haute conversion (avec frise d'essai 7 jours et
 *   offre secrète -42 % à la fermeture ✕).
 */
export default function CarteStudueLPlus({ tier }: { tier: Tier }) {
  const plus = PLANS.find((p) => p.id === 'plus')
  const famille = PLANS.find((p) => p.id === 'famille')
  const [choix, setChoix] = useState<PlanId | null>(null)
  const [paywallOuvert, setPaywallOuvert] = useState(false)
  const [partageCopie, setPartageCopie] = useState(false)
  const actuel = planForTier(tier)
  if (!plus) return null

  const abonne = actuel !== 'gratuit'

  const partagerAuxParents = async () => {
    sfx.tap()
    const msg = messagePourParents({
      grade: '2de',
      offre: 'annuel',
    })
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: msg.titre,
          text: msg.texte,
        })
        return
      } catch {
        // Fallback copie
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(msg.texte)
      setPartageCopie(true)
      setTimeout(() => setPartageCopie(false), 3500)
    }
  }

  return (
    <>
      <section
        aria-labelledby="studuel-plus-titre"
        className="relative overflow-hidden rounded-[28px] bg-primary p-5 text-primary-foreground shadow-[0_18px_40px_-18px_color-mix(in_oklch,var(--primary),black_20%)]"
      >
        <span aria-hidden="true" className="absolute -top-12 -right-10 size-40 rounded-full bg-white/10" />
        <span aria-hidden="true" className="absolute -bottom-16 -left-10 size-44 rounded-full bg-highlight/20" />

        <div className="relative">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="surtitre flex items-center gap-1.5 text-highlight">
                <Crown className="size-4" strokeWidth={2.6} aria-hidden="true" />
                {abonne ? 'Ton abonnement' : '7 jours gratuits · Sans engagement'}
              </p>
              <h2 id="studuel-plus-titre" className="font-heading text-3xl leading-none font-extrabold">
                Studuel+
              </h2>
              <p className="mt-1 text-sm font-semibold text-primary-foreground/85">{plus.tagline}</p>
            </div>
            {abonne ? null : (
              <div className="shrink-0 rounded-2xl bg-white/12 px-3 py-2 text-right">
                <span className="block text-[10px] font-black tracking-wider text-highlight uppercase">
                  Dès
                </span>
                <span className="font-heading block text-2xl leading-none font-extrabold tabular-nums">
                  0,92 €
                </span>
                <span className="text-[11px] font-bold text-primary-foreground/80">par semaine</span>
              </div>
            )}
          </div>

          {!abonne ? (
            <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-white/12 px-3 py-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 shrink-0 text-highlight" aria-hidden="true" />
                <span>1h de prof particulier = 35 € · Marcel 24h/24 = 0,92 €/sem</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-0.5 text-highlight">
                <Star className="size-3 fill-current" aria-hidden="true" />
                4,9
              </span>
            </div>
          ) : null}

          <ul className="mt-4 flex flex-col gap-2">
            {plus.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm font-semibold">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-highlight text-foreground">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          {abonne ? (
            <Link
              href="/plus"
              className="mt-4 flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-white/12 px-3 py-2.5 text-center text-sm font-bold"
            >
              Ta rente, ton examen, Marcel : ouvrir mon Studuel+
            </Link>
          ) : (
            <div className="mt-5 flex flex-col gap-2.5">
              <Button
                size="lg"
                variant="secondary"
                shine
                className="w-full rounded-full bg-highlight font-extrabold text-foreground hover:bg-highlight/90"
                onClick={() => {
                  sfx.correct()
                  setPaywallOuvert(true)
                }}
              >
                Essayer 7 jours gratuitement (0 €)
              </Button>

              <button
                type="button"
                onClick={() => void partagerAuxParents()}
                className="flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-extrabold text-primary-foreground transition hover:bg-white/18 active:scale-[0.99]"
              >
                <Send className="size-3.5 text-highlight" aria-hidden="true" />
                {partageCopie
                  ? 'Argumentaire copié ! Colle-le à tes parents sur WhatsApp / SMS'
                  : 'Demander à mes parents en 1 clic (WhatsApp / SMS)'}
              </button>

              {famille ? (
                <button
                  type="button"
                  onClick={() => {
                    sfx.tap()
                    setChoix('famille')
                  }}
                  className="flex cursor-pointer items-center justify-center gap-1.5 text-xs font-bold text-primary-foreground/85 underline-offset-2 hover:underline"
                >
                  <Users className="size-3.5" aria-hidden="true" />
                  En famille : jusqu’à {famille.members} enfants pour {formatPrice(famille.priceMonthly)} par
                  mois (1,15 €/sem/enfant)
                </button>
              ) : null}

              <Link
                href="/plus"
                className="flex min-h-9 items-center justify-center text-xs font-bold text-primary-foreground/85 underline-offset-2 hover:underline"
              >
                Tout ce que comprend Studuel+
              </Link>
              {choix ? <DemandeAbonnement key={choix} planId={choix} /> : null}
            </div>
          )}
        </div>
      </section>

      {paywallOuvert ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0B0914] px-4 py-4">
          <div className="mx-auto flex min-h-full max-w-md flex-col">
            <PaywallStuduelPlus
              answers={{
                age: '14-15',
                grade: '2de',
                goal: 'moyenne',
                frustration: 'procrastination',
              }}
              onCloseFinal={() => setPaywallOuvert(false)}
              ctaGratuitLabel="Revenir à la boutique"
            />
          </div>
        </div>
      ) : null}
    </>
  )
}

/** La demande d'abonnement : contact facultatif d'un parent, puis « c'est noté ». */
function DemandeAbonnement({ planId }: { planId: PlanId }) {
  const [contact, setContact] = useState('')
  const [etat, setEtat] = useState<'saisie' | 'envoi' | 'enregistre' | 'deja' | 'panne'>('saisie')
  const [erreur, setErreur] = useState<string | null>(null)
  const tier = tierDuPlan(planId)
  const plan = PLANS.find((p) => p.id === planId)
  if (!tier || !plan) return null

  const envoyer = async () => {
    setEtat('envoi')
    setErreur(null)
    const r = await declarerInteret(tier, contact)
    if (r.statut === 'invalide') {
      setErreur(r.raison)
      setEtat('saisie')
      return
    }
    setEtat(r.statut === 'enregistre' ? 'enregistre' : r.statut === 'deja' ? 'deja' : 'panne')
  }

  if (etat !== 'saisie' && etat !== 'envoi') {
    return (
      <p role="status" aria-live="polite" className="mt-1 rounded-2xl bg-white px-3 py-2.5 text-center text-sm font-bold text-foreground">
        {etat === 'enregistre'
          ? 'C’est noté ! Ton essai prioritaire est réservé — on active ton accès.'
          : etat === 'deja'
            ? 'Ta demande est déjà enregistrée : on revient vers toi très vite.'
            : 'Impossible d’enregistrer la demande pour l’instant. Réessaie dans un moment.'}
      </p>
    )
  }

  return (
    <div className="mt-1 rounded-2xl bg-white p-3.5 text-foreground shadow-lg">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-extrabold">
          {plan.name} · 7 jours d&apos;essai gratuit
        </p>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
          0 € aujourd&apos;hui
        </span>
      </div>
      <label htmlFor={`contact-${planId}`} className="mt-2 block text-xs font-bold">
        Ton e-mail ou le contact d&apos;un parent pour activer l&apos;essai
      </label>
      <input
        id={`contact-${planId}`}
        type="text"
        inputMode="email"
        autoComplete="off"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="email ou téléphone (élève ou parent)"
        className="mt-1.5 h-11 w-full rounded-xl border bg-card px-3 text-sm"
      />
      {erreur ? (
        <p role="alert" className="mt-1.5 text-xs font-semibold text-destructive">
          {erreur}
        </p>
      ) : null}
      <Button
        size="lg"
        className="mt-2.5 w-full rounded-full font-extrabold"
        disabled={etat === 'envoi'}
        onClick={() => void envoyer()}
      >
        {etat === 'envoi' ? 'Activation…' : 'Démarrer mes 7 jours gratuits'}
      </Button>
      <p className="mt-2 text-center text-[11px] font-semibold text-muted-foreground">
        ✓ Aucun débit aujourd&apos;hui · ✓ Rappel 48h avant la fin · ✓ Annulable en 1 clic
      </p>
    </div>
  )
}
