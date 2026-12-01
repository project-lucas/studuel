'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, Crown, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { synchroniserAchatsApple } from '@/app/plus/apple-actions'
import {
  acheterApple,
  chargerOffresApple,
  preparerAchatsApple,
  restaurerAchatsApple,
  type CatalogueApple,
} from '@/lib/natif/achats'
import { essaiAnnonce, mentionsAbonnement, type OffreApple } from '@/lib/revenuecat/offres'
import { toast } from '@/lib/toast'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'

/**
 * STUDUEL+ PAR L'APP STORE — LE CHOIX ET L'ACHAT (27/11/2026). Dans l'app
 * iPhone seulement, sous les piliers de `/plus` (EcranPlus). Règle 3.1.2 d'Apple :
 * le montant facturé en premier, la durée, l'essai, le renouvellement
 * automatique et où l'arrêter, les conditions et la confidentialité, et
 * « Restaurer mes achats ». Les prix sont ceux de l'App Store, jamais les nôtres.
 */

const NOMS: Record<OffreApple['offre'], string> = { annuel: 'Studuel+ · 1 an', mensuel: 'Studuel+ · 1 mois' }

export default function AchatApple({ cle, userId }: { cle: string | null; userId: string }) {
  const router = useRouter()
  // `undefined` : en chargement ; `null` : l'App Store n'a rien servi.
  const [catalogue, setCatalogue] = useState<CatalogueApple | null | undefined>(undefined)
  const [tentative, setTentative] = useState(0)
  const [choixId, setChoixId] = useState<string | null>(null)
  const [enCours, setEnCours] = useState<'achat' | 'restauration' | 'ouverture' | null>(null)

  useEffect(() => {
    let vivant = true
    void (async () => {
      const pret = await preparerAchatsApple(cle, userId)
      const c = pret ? await chargerOffresApple() : null
      if (vivant) setCatalogue(c && c.offres.length > 0 ? c : null)
    })()
    return () => {
      vivant = false
    }
  }, [cle, userId, tentative])

  const offres = catalogue?.offres ?? []
  const choisie = offres.find((o) => o.produitId === choixId) ?? offres[0] ?? null
  const essaiDe = (o: OffreApple) => essaiAnnonce(o, catalogue?.eligibilite[o.produitId] ?? 'inconnu')

  /** L'achat est fait chez Apple : le serveur relit RevenueCat et ouvre l'accès. */
  async function ouvrirStuduelPlus() {
    setEnCours('ouverture')
    for (let essai = 0; essai < 3; essai++) {
      const r = await synchroniserAchatsApple().catch(() => ({ statut: 'erreur' as const }))
      if (r.statut === 'ok' && r.abonne) {
        sfx.unlock()
        toast('Bienvenue dans Studuel+ !')
        router.refresh()
        return
      }
      await new Promise((fin) => setTimeout(fin, 1500))
    }
    toast('Achat reçu : Studuel+ s’ouvre sur ton compte dans un instant.')
    setEnCours(null)
    router.refresh()
  }

  async function acheter() {
    if (!choisie || enCours) return
    sfx.tap()
    setEnCours('achat')
    const issue = await acheterApple(choisie)
    if (issue === 'achete') return ouvrirStuduelPlus()
    setEnCours(null)
    if (issue === 'en-attente') toast('Demande envoyée : Studuel+ s’ouvrira dès qu’un parent l’aura acceptée.')
    else if (issue === 'erreur') toast('L’achat n’a pas abouti. Réessaie dans un instant.', 'error')
  }

  async function restaurer() {
    if (enCours) return
    sfx.tap()
    setEnCours('restauration')
    const pret = await preparerAchatsApple(cle, userId)
    const issue = pret ? await restaurerAchatsApple() : 'erreur'
    if (issue === 'actif') return ouvrirStuduelPlus()
    setEnCours(null)
    toast(
      issue === 'aucun'
        ? 'Aucun abonnement Studuel+ trouvé sur ton identifiant Apple.'
        : 'La restauration n’a pas abouti. Réessaie dans un instant.',
      issue === 'aucun' ? 'success' : 'error',
    )
  }

  const liens = (
    <p className="text-muted-foreground flex flex-wrap items-center justify-center gap-x-1 text-xs font-bold">
      <Link href="/cgu" className="inline-block px-1 py-2 underline underline-offset-4">
        Conditions d’utilisation
      </Link>
      ·
      <Link href="/confidentialite" className="inline-block px-1 py-2 underline underline-offset-4">
        Confidentialité
      </Link>
      ·
      <button
        type="button"
        onClick={() => void restaurer()}
        disabled={enCours !== null}
        className="inline-block cursor-pointer px-1 py-2 underline underline-offset-4"
      >
        {enCours === 'restauration' ? 'Recherche…' : 'Restaurer mes achats'}
      </button>
    </p>
  )

  if (catalogue === undefined) {
    return (
      <section className="carte text-muted-foreground flex items-center justify-center gap-2 p-5 text-sm font-semibold">
        <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        Les formules arrivent de l’App Store…
      </section>
    )
  }

  if (catalogue === null || !choisie) {
    return (
      <section className="carte flex flex-col items-center gap-3 p-5 text-center">
        <p className="text-sm font-semibold text-balance">L’App Store ne répond pas pour l’instant.</p>
        <Button variant="outline" onClick={() => setTentative((n) => n + 1)}>
          Réessayer
        </Button>
        {liens}
      </section>
    )
  }

  const essai = essaiDe(choisie)

  return (
    <section aria-labelledby="achat-apple-titre" className="carte flex flex-col gap-3 p-4">
      <h2 id="achat-apple-titre" className="titre-section flex items-center gap-2">
        <Crown aria-hidden="true" className="text-primary size-5" strokeWidth={2.4} />
        Choisis ta formule
      </h2>

      <div role="radiogroup" aria-label="Formules Studuel+" className="flex flex-col gap-2">
        {offres.map((o) => {
          const actif = o.produitId === choisie.produitId
          const essaiOffre = essaiDe(o)
          return (
            <button
              key={o.produitId}
              type="button"
              role="radio"
              aria-checked={actif}
              disabled={enCours !== null}
              onClick={() => {
                sfx.tap()
                setChoixId(o.produitId)
              }}
              className={cn(
                'flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition active:translate-y-px',
                actif ? 'border-primary bg-secondary' : 'border-border bg-card',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'grid size-6 shrink-0 place-items-center rounded-full border-2',
                  actif ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
                )}
              >
                {actif ? <Check className="size-3.5" strokeWidth={3} /> : null}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-heading text-[15px] leading-tight font-extrabold">{NOMS[o.offre]}</span>
                  {o.offre === 'annuel' ? (
                    <span className="bg-highlight text-foreground rounded-full px-2 py-0.5 text-[10.5px] font-extrabold">
                      Le plus avantageux
                    </span>
                  ) : null}
                </span>
                {essaiOffre ? (
                  <span className="text-muted-foreground mt-0.5 block text-xs font-semibold">
                    Essai gratuit : {essaiOffre}
                  </span>
                ) : null}
              </span>
              <span className="shrink-0 text-right">
                <span className="font-heading block text-lg leading-none font-extrabold tabular-nums">{o.prix}</span>
                <span className="text-muted-foreground text-[11px] font-bold">par {o.periode}</span>
              </span>
            </button>
          )
        })}
      </div>

      <Button size="xl" shine className="w-full" disabled={enCours !== null} onClick={() => void acheter()}>
        {enCours === 'achat' || enCours === 'ouverture' ? (
          <Loader2 aria-hidden="true" className="animate-spin" />
        ) : (
          <Crown aria-hidden="true" />
        )}
        {enCours === 'ouverture'
          ? 'Ouverture de Studuel+…'
          : essai
            ? 'Commencer l’essai gratuit'
            : 'M’abonner à Studuel+'}
      </Button>

      <p className="text-muted-foreground text-[11.5px] leading-snug font-semibold">
        {mentionsAbonnement(choisie, essai)}
      </p>
      {liens}
    </section>
  )
}
