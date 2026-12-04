'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import BossMode from '@/components/BossMode'
import DecorTraque from '@/components/defi/DecorTraque'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import type { JoueurCombat } from '@/components/combat/ArenaCombat'
import { sfx } from '@/lib/sounds'
import type { Boss } from '@/lib/bosses'
import type { ModeQuestion } from '@/lib/defi-modes'
import type { HerosKey } from '@/lib/heros/eleves'
import { normaliserButin, type ButinVerse } from '@/lib/profondeur/gardiens'
import type { ForceHeros } from '@/lib/profondeur/heros'
import { ETAGES, etoilesDuCombat, reglesDeLEtage } from '@/lib/profondeur/tour'
import { appliquerMutateur, type Mutateur } from '@/lib/profondeur/mutateur'
import { validerEtage } from '@/app/atelier/actions'
import { Etoiles, RangeeButin } from './Vignettes'

type Bilan = { etoiles: number; nouvelles: number; butin: ButinVerse[]; gemmes: number }

/**
 * UN ÉTAGE DE LA TOUR : le combat de gardien (BossMode, à la force du héros),
 * sur les chapitres de l'étage dans la matière du mois (656) — l'affiche dit
 * lesquels, avec « Réviser d'abord » —, ou, sans la 656, sur tout le programme. L'issue part au serveur
 * (`tour_valider`) : il compte les étoiles NOUVELLES et verse leur butin.
 * 3 étoiles sans erreur, 2 avec une seule, 1 sinon.
 */
export default function TourCombat({
  etage,
  etoilesAvant,
  boss,
  pool,
  sujet = null,
  force,
  heros,
  mutateur,
}: {
  etage: number
  etoilesAvant: number
  boss: Boss
  pool: ModeQuestion[]
  /** Ce que l'étage interroge (656) : la matière du mois et le chapitre. */
  sujet?: { matiere: string; slug: string; chapitre: string; chapitreId: string | null } | null
  force: ForceHeros
  heros: { moi: JoueurCombat; cle: HerosKey }
  /** La règle de la semaine (lib/profondeur/mutateur.ts). */
  mutateur: Mutateur | null
}) {
  const router = useRouter()
  const [bilan, setBilan] = useState<Bilan | null>(null)

  const rewardSlot = bilan ? (
    <div className="carte flex w-full max-w-sm flex-col items-center gap-2 p-3">
      <Etoiles n={bilan.etoiles} sur={3} className="[&_svg]:size-6" />
      {bilan.butin.length > 0 ? <RangeeButin butin={bilan.butin} /> : null}
      {bilan.gemmes > 0 ? (
        <p className="flex items-center gap-1 font-heading text-lg font-extrabold">
          <CristalIcon className="size-5 shrink-0" /> +{bilan.gemmes}
        </p>
      ) : null}
      {bilan.nouvelles === 0 ? (
        <p className="text-xs font-bold text-muted-foreground">
          {bilan.etoiles >= 3 ? 'Étage parfait.' : 'Sans faute, tu prends la troisième étoile.'}
        </p>
      ) : null}
      {etage < ETAGES ? (
        <Link href={`/tour/${etage + 1}`} onClick={() => sfx.tap()} className="text-sm font-extrabold text-primary">
          Étage {etage + 1}
        </Link>
      ) : null}
    </div>
  ) : null

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
      <DecorTraque boss={boss} />
      <BossMode
        variant="traque"
        boss={boss}
        rank={1}
        pool={pool}
        heros={heros}
        regles={appliquerMutateur(reglesDeLEtage(etage, force), mutateur)}
        titreLice={`La Tour · Étage ${etage}`}
        rewardSlot={rewardSlot}
        canRetry
        introSlot={
          <div className="flex flex-col items-center gap-1 text-sm font-bold text-white">
            {sujet ? (
              // CE SUR QUOI ON VA ÊTRE INTERROGÉ (Lucas, 03/12/2026) : la matière
              // et le chapitre, avant « C'est parti », et de quoi les revoir.
              <div className="flex flex-col items-center gap-1 rounded-2xl bg-black/45 px-3 py-2 text-center">
                <p className="text-[11px] font-extrabold tracking-wide text-highlight uppercase">{sujet.matiere}</p>
                <p className="font-heading text-base leading-tight font-extrabold text-balance">{sujet.chapitre}</p>
                <Link
                  href={sujet.chapitreId ? `/reviser/${sujet.slug}/${sujet.chapitreId}` : `/reviser/${sujet.slug}`}
                  onClick={() => sfx.tap()}
                  className="text-xs font-extrabold text-white underline underline-offset-2"
                >
                  Réviser d’abord
                </Link>
              </div>
            ) : null}
            {etoilesAvant > 0 ? (
              <p className="flex items-center gap-2">
                Déjà <Etoiles n={etoilesAvant} sur={3} />
              </p>
            ) : null}
            {mutateur ? (
              // Sur une pastille sombre : la règle se lit sur n'importe quel tableau.
              <p className="rounded-2xl bg-black/45 px-3 py-1.5 text-center text-xs">
                <span className="font-extrabold text-highlight">{mutateur.nom}.</span> {mutateur.effet}
              </p>
            ) : null}
          </div>
        }
        onOutcome={(issue, detail) => {
          if (issue !== 'won') return
          setBilan(null)
          validerEtage(etage, etoilesDuCombat(detail.erreurs))
            .then((r) => {
              if (!r.ok) return
              sfx.complete()
              setBilan({
                etoiles: Math.max(0, Number(r.data.etoiles) || 0),
                nouvelles: Math.max(0, Number(r.data.nouvelles) || 0),
                butin: normaliserButin(r.data.butin),
                gemmes: Math.max(0, Number(r.data.gemmes) || 0),
              })
            })
            .catch(() => {})
        }}
        onExit={() => {
          sfx.back()
          router.push('/tour')
          router.refresh()
        }}
      />
    </div>
  )
}
