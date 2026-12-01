'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, BookOpenCheck, Crown, GraduationCap, Landmark, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import EnTetePage from '@/components/reviser/EnTetePage'
import CarteRenteJour from '@/components/plus/CarteRenteJour'
import AchatApple from '@/components/plus/AchatApple'
import { PaywallStuduelPlus } from '@/components/plus/PaywallConversion'
import { Button } from '@/components/ui/button'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { PILIERS, type PilierId } from '@/lib/studuel-plus/formule'
import { promesseRenteJour, type EtatRenteJour } from '@/lib/studuel-plus/rente-jour'
import { sfx } from '@/lib/sounds'

/**
 * STUDUEL+ — L'ÉCRAN DE L'ABONNEMENT (15/10/2026, Lucas : « les gens veulent
 * être suivis, guidés, que l'on pense pour eux, avant eux »).
 *
 * Deux visages : l'ABONNÉ y trouve ce que son abonnement lui rapporte
 * AUJOURD'HUI (sa rente du jour, les cafés de Marcel, son jour J), le
 * GRATUIT y lit les cinq piliers et peut ouvrir directement le Paywall
 * d'essai 7 jours (avec l'offre secrète -42 % s'il referme).
 */

const ICONES: Record<PilierId, LucideIcon> = {
  marcel: Sparkles,
  examen: GraduationCap,
  annales: BookOpenCheck,
  rente: Crown,
  prepa: Landmark,
}

export type DonneesEcranPlus = {
  abonne: boolean
  /** Ce que chaque pilier dit à CET élève, aujourd'hui (abonné). */
  etatDe: Record<PilierId, string>
  /** La rente du jour lue en base (616) ; `null` : la migration n'est pas passée. */
  rente: EtatRenteJour | null
  /** Aperçu `/dev/plus` seulement : la bourse verse pour de faux. */
  renteApercu?: boolean
  /** L'app Android du Play Store ne vend pas Studuel+ (lib/canal). */
  achatPossible: boolean
  /**
   * L'app iPhone vend Studuel+ par l'App Store (27/11/2026) : la clé publique
   * RevenueCat et le compte acheteur. `null` partout ailleurs.
   */
  achatApple?: { cle: string; userId: string } | null
}

export default function EcranPlus({
  abonne,
  etatDe,
  rente,
  renteApercu = false,
  achatPossible,
  achatApple = null,
}: DonneesEcranPlus) {
  const [paywallOuvert, setPaywallOuvert] = useState(false)
  const router = useRouter()

  return (
    <div className="pb-10">
      <EnTetePage
        retour={{ fallback: '/tresor' }}
        titre="Studuel+"
        sousTitre={
          abonne
            ? 'Ce que ton abonnement fait pour toi'
            : achatApple
              ? 'Ton prof particulier 24h/24.'
              : 'Ton prof particulier 24h/24 · Gratuit pendant 7 jours.'
        }
      />

      <div className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 pt-3">
        {abonne ? (
          rente ? (
            <CarteRenteJour etat={rente} apercu={renteApercu} />
          ) : (
            <section className="carte flex items-center gap-3 p-4">
              <CristalIcon className="size-10 shrink-0" />
              <p className="text-sm font-semibold text-balance">
                Ta rente de gemmes arrive très bientôt : {promesseRenteJour()}.
              </p>
            </section>
          )
        ) : null}

        <section aria-labelledby="piliers-titre" className="flex flex-col gap-2.5">
          <h2 id="piliers-titre" className="titre-section px-1">
            {abonne ? 'Ton abonnement' : 'Ce que comprend Studuel+'}
          </h2>
          <ul className="flex flex-col gap-2.5">
            {/* La version d'un store ne montre que ce qui est ouvert : pas de
                pilier « Bientôt » sous le bouton de l'App Store ni chez l'abonné
                de l'iPhone (règle 2.1 d'Apple). */}
            {PILIERS.filter(
              (p) => !(abonne && p.id === 'rente') && !((achatApple || !achatPossible) && p.statut === 'bientot'),
            ).map((p) => {
              const Icone = ICONES[p.id]
              return (
                <li key={p.id}>
                  <Link href={p.href} className="carte flex items-start gap-3 p-4 transition active:translate-y-px">
                    <span className="bg-secondary text-primary grid size-11 shrink-0 place-items-center rounded-2xl">
                      <Icone aria-hidden="true" className="size-5" strokeWidth={2.4} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="font-heading text-[16px] leading-tight font-extrabold">{p.titre}</span>
                        {p.statut === 'bientot' ? (
                          <span className="bg-secondary text-primary rounded-full px-2 py-0.5 text-[10.5px] font-extrabold">
                            Bientôt
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug font-semibold">{p.promesse}</span>
                      <span className="text-muted-foreground mt-1 block text-[12px] leading-snug font-semibold">
                        {abonne ? etatDe[p.id] : p.detail}
                      </span>
                      {!abonne ? (
                        <span className="text-muted-foreground mt-1.5 block text-[11.5px] font-bold">
                          Sans Studuel+ : {p.gratuit.charAt(0).toLowerCase()}
                          {p.gratuit.slice(1)}
                        </span>
                      ) : null}
                    </span>
                    <ArrowRight aria-hidden="true" className="text-muted-foreground mt-1 size-4 shrink-0" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        {!abonne && achatApple ? <AchatApple cle={achatApple.cle} userId={achatApple.userId} /> : null}

        {!abonne && achatPossible ? (
          <div className="flex flex-col gap-2">
            <Button
              size="xl"
              shine
              className="w-full"
              onClick={() => {
                sfx.correct()
                setPaywallOuvert(true)
              }}
            >
              <Crown aria-hidden="true" />
              Essayer 7 jours gratuitement (dès 0,92 €/sem)
            </Button>
            <p className="text-muted-foreground text-center text-xs font-bold">
              ✓ 0 € aujourd&apos;hui · ✓ Rappel envoyé au Jour 5 · ✓ Annulable en 1 clic
            </p>
          </div>
        ) : null}
      </div>

      {paywallOuvert ? (
        <div className="onb fixed inset-0 z-50 overflow-y-auto px-4 py-4">
          <div className="mx-auto flex min-h-full max-w-md flex-col">
            <PaywallStuduelPlus
              answers={{
                age: '14-15',
                grade: '2de',
                goal: 'moyenne',
                frustration: 'procrastination',
              }}
              onCloseFinal={() => {
                setPaywallOuvert(false)
                router.refresh()
              }}
              ctaGratuitLabel="Revenir sur Studuel+"
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}
