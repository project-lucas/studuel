import Image from 'next/image'
import Link from 'next/link'
import { Lock, Swords } from 'lucide-react'
import EnTetePage from '@/components/reviser/EnTetePage'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { cn } from '@/lib/utils'
import { bossById } from '@/lib/bosses'
import type { ForceHeros } from '@/lib/profondeur/heros'
import { ETAGES, joursAvantRemise, prixTroisEtoiles, statsEtage, type Tour } from '@/lib/profondeur/tour'
import { joursAvantMutateur, mutateurDeLaSemaine } from '@/lib/profondeur/mutateur'
import { Etoiles } from './Vignettes'
import s from './profondeur.module.css'

/**
 * LA TOUR (25/11/2026, migration 628) : douze étages par mois, un prof par
 * étage, trois étoiles à prendre sur chacun. L'étage à jouer cerné de violet.
 *
 * REVUE « À LA PLACE D'UN ÉLÈVE » (25/11/2026, au soir) :
 *   · la liste se lit de HAUT EN BAS, l'étage 1 en tête : de bas en haut,
 *     l'élève ouvrait la Tour sur huit étages fermés (« Le Proviseur ·
 *     Puissance 540 » en rouge) et devait défiler jusqu'en bas pour trouver
 *     le seul qu'il pouvait jouer ;
 *   · la règle de la semaine tient en une ligne dans l'affiche, plus un bloc ;
 *   · le carnet de chasse est reparti avec les gardiens (feuille de la Traque) :
 *     la Tour ne joue pas aux rangs qu'il compte.
 */
export default function EcranTour({ tour, force, jour }: { tour: Tour; force: ForceHeros; jour: string }) {
  const jours = joursAvantRemise(jour)
  const mutateur = mutateurDeLaSemaine(jour)
  const resteMutateur = joursAvantMutateur(jour)
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
      <EnTetePage retour={{ fallback: '/defi' }} titre="La Tour" enLigne />

      <section className={s.scene}>
        <Image src="/images/profondeur/tour.webp" alt="" width={720} height={480} priority />
        <div className={s.sceneVoile}>
          <p className="text-xs font-extrabold tracking-wide text-highlight uppercase">
            Repart de zéro dans {jours} jour{jours > 1 ? 's' : ''}
          </p>
          <p className="flex items-center gap-2 font-heading text-2xl font-extrabold">
            {tour.etoiles} <span className="text-base opacity-80">/ {ETAGES * 3}</span>
            <Etoiles n={1} />
          </p>
          <p className="flex items-center gap-1.5 text-sm font-bold opacity-90">
            <Swords className="size-4" aria-hidden="true" /> Puissance de ton héros : {force.puissance}
          </p>
          {/* La règle de la semaine (elle change chaque lundi, à la Tour comme à
              la Traque), en une ligne dans l'affiche. */}
          <p
            className="mt-1 text-xs leading-snug font-bold opacity-90"
            aria-label={`Règle de la semaine, encore ${resteMutateur} jour${resteMutateur > 1 ? 's' : ''} : ${mutateur.nom}. ${mutateur.effet}`}
          >
            <span className="text-highlight font-extrabold">{mutateur.nom}.</span> {mutateur.effet}
          </p>
        </div>
      </section>

      <ol className={s.etages}>
        {tour.etages.map((e) => {
          const prof = bossById(e.gardien)
          const prix = prixTroisEtoiles(e.numero)
          const conseillee = statsEtage(e.numero).puissance
          const contenu = (
            <>
              <span className={s.numero}>{e.ouvert ? e.numero : <Lock className="size-4" aria-hidden="true" />}</span>
              {prof?.image ? (
                <Image src={prof.image} alt="" width={44} height={44} className="size-11 shrink-0 object-contain" aria-hidden="true" />
              ) : null}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-extrabold">{prof?.name ?? `Étage ${e.numero}`}</span>
                <span className="flex flex-wrap items-center gap-x-2 text-xs font-bold text-muted-foreground">
                  {conseillee > 0 ? (
                    <span className={force.puissance >= conseillee ? 'text-success' : 'text-destructive'}>Puissance {conseillee}</span>
                  ) : (
                    <span>Pour débuter</span>
                  )}
                  {prix.relique ? <span>· relique {prix.relique}★</span> : null}
                  {prix.gemmes > 0 ? (
                    <span className="flex items-center gap-0.5">
                      · {prix.gemmes} <CristalIcon className="size-3 shrink-0" />
                    </span>
                  ) : null}
                </span>
              </span>
              <Etoiles n={e.etoiles} sur={3} />
            </>
          )
          return (
            <li key={e.numero}>
              {e.ouvert ? (
                <Link
                  href={`/tour/${e.numero}`}
                  aria-label={`Étage ${e.numero}, ${e.etoiles} étoile${e.etoiles > 1 ? 's' : ''} sur 3`}
                  className={cn(s.etage, 'olympe-press', e.numero === tour.courant && s.etageCourant)}
                >
                  {contenu}
                </Link>
              ) : (
                <div className={cn(s.etage, s.etageFerme)} aria-label={`Étage ${e.numero}, fermé`}>
                  {contenu}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
