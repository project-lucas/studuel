import Image from 'next/image'
import Link from 'next/link'
import { Check, ChevronDown, Lock, Star, Swords } from 'lucide-react'
import EnTetePage from '@/components/reviser/EnTetePage'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { cn } from '@/lib/utils'
import { bossById } from '@/lib/bosses'
import type { ForceHeros } from '@/lib/profondeur/heros'
import {
  ETAGES,
  joursAvantRemise,
  palierDeLEtage,
  prixTroisEtoiles,
  statsEtage,
  type Etage,
  type MatiereTour,
  type Tour,
} from '@/lib/profondeur/tour'
import { joursAvantMutateur, mutateurDeLaSemaine } from '@/lib/profondeur/mutateur'
import ChangerMatiereTour from './ChangerMatiereTour'
import ChoixMatiereTour from './ChoixMatiereTour'
import CoffrePalier from './CoffrePalier'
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
 *
 * LA MATIÈRE DU MOIS (656, 03/12/2026 — Lucas : « on ne sait pas sur quoi on
 * va être interrogé ») : sans matière, l'écran est le CHOIX de la matière ;
 * ensuite, l'affiche dit « La Tour · Maths » (« Changer », une fois), et les
 * douze étages se rangent en TROIS PALIERS repliables — celui à jouer ouvert,
 * les autres en une ligne (« Ouvre dans 5 j » pour celui dont la semaine n'est
 * pas venue) —, chaque étage disant son CHAPITRE, chaque palier son COFFRE au
 * perfect. Sans la 656, la liste d'avant.
 */
export default function EcranTour({
  tour,
  force,
  jour,
  matieres = [],
  matiereNom = null,
  chapitres = [],
}: {
  tour: Tour
  force: ForceHeros
  jour: string
  /** Les matières que la Tour propose (656). */
  matieres?: readonly MatiereTour[]
  /** Le nom de la matière du mois. */
  matiereNom?: string | null
  /** Le chapitre de chaque étage, en clair (12 libellés). */
  chapitres?: readonly string[]
}) {
  const jours = joursAvantRemise(tour.jour ?? jour)
  const mutateur = mutateurDeLaSemaine(jour)
  const resteMutateur = joursAvantMutateur(jour)

  if (tour.v2 && !tour.matiere) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
        <EnTetePage retour={{ fallback: '/defi' }} titre="La Tour" enLigne />
        <ChoixMatiereTour matieres={matieres} />
      </div>
    )
  }

  const palierCourant = palierDeLEtage(tour.courant)
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
      <EnTetePage retour={{ fallback: '/defi' }} titre="La Tour" enLigne />

      {/* L'AFFICHE (03/12/2026, Lucas : « un peu bas de gamme ») : la tour peinte
          en grand, le compte à rebours sur pastille sombre, la moisson
          d'étoiles en JAUGE d'or — le mois se lit d'un coup d'œil. */}
      <section className={s.tourAffiche}>
        <Image src="/images/profondeur/tour.webp" alt="" width={720} height={480} priority />
        <div className={s.tourAfficheVoile}>
          <p className={s.tourPastille}>
            Repart de zéro dans {jours} jour{jours > 1 ? 's' : ''}
          </p>
          <div className="mt-auto flex flex-col gap-2">
            {tour.v2 && tour.matiere ? (
              <p className="flex items-center gap-2">
                <span className="font-heading text-3xl leading-none font-extrabold">{matiereNom ?? tour.matiere}</span>
                {tour.changements === 0 ? <ChangerMatiereTour matieres={matieres} actuelle={tour.matiere} /> : null}
              </p>
            ) : null}
            <div className="flex items-center gap-2.5">
              <span
                className={s.tourJauge}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={ETAGES * 3}
                aria-valuenow={tour.etoiles}
                aria-label={`${tour.etoiles} étoiles sur ${ETAGES * 3}`}
              >
                <span style={{ width: `${Math.round((tour.etoiles / (ETAGES * 3)) * 100)}%` }} />
              </span>
              <span className="flex shrink-0 items-center gap-1 font-heading text-base leading-none font-extrabold">
                {tour.etoiles}
                <span className="opacity-70">/ {ETAGES * 3}</span>
                <Star className="size-4 fill-highlight text-highlight" aria-hidden="true" />
              </span>
              <span className={s.tourPuissance} aria-label={`Puissance ${force.puissance}`}>
                <Swords className="size-3.5" aria-hidden="true" /> {force.puissance}
              </span>
            </div>
            {/* La règle de la semaine (elle change chaque lundi, à la Tour comme à
                la Traque), en une ligne dans l'affiche. */}
            <p
              className="text-xs leading-snug font-bold text-balance opacity-95"
              aria-label={`Règle de la semaine, encore ${resteMutateur} jour${resteMutateur > 1 ? 's' : ''} : ${mutateur.nom}. ${mutateur.effet}`}
            >
              <span className="font-extrabold text-highlight">{mutateur.nom}.</span> {mutateur.effet}
            </p>
          </div>
        </div>
      </section>

      {tour.v2 ? (
        <div className="flex flex-col gap-3">
          {tour.paliers.map((p) => {
            const etages = tour.etages.filter((e) => palierDeLEtage(e.numero) === p.numero)
            return (
              <details key={p.numero} open={p.numero === palierCourant} className="group carte overflow-hidden">
                <summary className="flex cursor-pointer list-none items-center gap-2 px-3.5 py-2.5 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1">
                    <span className="font-heading block text-base leading-tight font-extrabold">Palier {p.numero}</span>
                    <span className="block text-xs font-bold text-muted-foreground">
                      {p.ouvert ? `Étages ${etages[0].numero} à ${etages[etages.length - 1].numero}` : `Ouvre dans ${p.joursAvant} jour${p.joursAvant > 1 ? 's' : ''}`}
                    </span>
                  </span>
                  {p.ouvert ? <CoffrePalier palier={p} /> : <Lock className="size-4 text-muted-foreground" aria-hidden="true" />}
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ol className={cn(s.tourEtages, 'px-2.5 pb-2.5')}>
                  {etages.map((e) => (
                    <li key={e.numero}>
                      <LigneEtage etage={e} courant={e.numero === tour.courant} detail={chapitres[e.numero - 1] ?? null} />
                    </li>
                  ))}
                </ol>
              </details>
            )
          })}
          <p className="text-center text-xs font-semibold text-balance text-muted-foreground">
            Un palier s’ouvre chaque semaine. Ses quatre étages à trois étoiles ouvrent son coffre.
          </p>
        </div>
      ) : (
        <ol className={s.tourEtages}>
          {tour.etages.map((e) => (
            <li key={e.numero}>
              <LigneEtage etage={e} courant={e.numero === tour.courant} force={force} />
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

/** Une ligne d'étage : son numéro, son prof, son chapitre (ou, sans la 656, la puissance conseillée et le prix), ses étoiles. */
function LigneEtage({
  etage: e,
  courant,
  detail = null,
  force = null,
}: {
  etage: Etage
  courant: boolean
  /** Le chapitre de l'étage (656). */
  detail?: string | null
  /** Sans la 656 : la puissance du héros, pour colorer la puissance conseillée. */
  force?: ForceHeros | null
}) {
  const prof = bossById(e.gardien)
  const prix = prixTroisEtoiles(e.numero)
  const conseillee = statsEtage(e.numero).puissance
  const parfait = e.etoiles >= 3
  const sousTitre = force ? (
    <span className="flex flex-wrap items-center gap-x-2 text-xs font-bold text-muted-foreground">
      {conseillee > 0 ? (
        <span className={!e.ouvert ? undefined : force.puissance >= conseillee ? 'text-success' : 'text-destructive'}>
          Puissance {conseillee}
        </span>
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
  ) : detail ? (
    <span className="block truncate text-xs font-bold text-muted-foreground">{detail}</span>
  ) : null
  const contenu = (
    <>
      <span className={cn(s.tourNumero, parfait && s.tourNumeroOr, !e.ouvert && s.tourNumeroFerme)}>
        {!e.ouvert ? (
          <Lock className="size-4" aria-hidden="true" />
        ) : parfait ? (
          <Check className="size-5" strokeWidth={3.2} aria-hidden="true" />
        ) : (
          e.numero
        )}
      </span>
      <span className={cn(s.tourNiche, courant && s.tourNicheCourant)} aria-hidden="true">
        {prof?.image ? (
          <Image src={prof.image} alt="" width={courant ? 152 : 112} height={courant ? 152 : 112} className={cn(!e.ouvert && s.tourOmbre)} />
        ) : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] leading-none font-extrabold tracking-wide text-primary uppercase">Étage {e.numero}</span>
        <span className={cn('font-heading mt-0.5 block truncate leading-tight font-extrabold', courant ? 'text-lg' : 'text-base')}>
          {prof?.name ?? `Étage ${e.numero}`}
        </span>
        {sousTitre}
        {courant ? (
          <span className={s.tourCombattre}>
            <Swords className="size-4" aria-hidden="true" /> {e.etoiles > 0 ? 'Viser les 3 étoiles' : 'Combattre'}
          </span>
        ) : null}
      </span>
      <span className={cn(s.tourEtoiles, courant && s.tourEtoilesCourant)} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <Star key={i} className={cn(i < e.etoiles ? 'fill-highlight text-highlight' : s.tourEtoileVide)} />
        ))}
      </span>
    </>
  )
  return e.ouvert ? (
    <Link
      href={`/tour/${e.numero}`}
      aria-label={`Étage ${e.numero}${detail ? `, ${detail}` : ''}, ${e.etoiles} étoile${e.etoiles > 1 ? 's' : ''} sur 3`}
      className={cn(s.tourEtage, 'olympe-press', courant && s.tourEtageCourant)}
    >
      {contenu}
    </Link>
  ) : (
    <div className={cn(s.tourEtage, s.tourEtageFerme)} aria-label={`Étage ${e.numero}, fermé`}>
      {contenu}
    </div>
  )
}
