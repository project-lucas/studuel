'use client'

import { useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Lock } from 'lucide-react'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { useRecompenses } from '@/components/recompenses/RecompensesProvider'
import { ouvrirCoffreSemaine } from '@/app/defi/hebdo-actions'
import {
  BAREME_SEMAINE,
  normaliserEtatSemaine,
  vueSemaine,
  type EtatSemaine,
  type ReponseCoffreSemaine,
  type VueConstellation,
} from '@/lib/quetes-semaine'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import CoffreDuJourDessin from './CoffreDuJourDessin'
import s from './CoffreSemaine.module.css'

/**
 * LES QUÊTES DE LA SEMAINE (19/11/2026, migration 617) — la feuille ouverte
 * depuis le menu de l'arène. Lucas : « compléter les quêtes journalières au
 * moins 5 fois pour gagner la grosse récompense de la fin de semaine, et ainsi
 * de suite » (Genshin Impact, ses journalières et ses constellations).
 *
 * Trois blocs : la règle en une ligne ; la SEMAINE (sept médaillons L → D, le
 * coffre et son compte « 3 / 5 ») ; la CONSTELLATION (huit étoiles, une par
 * coffre de semaine, 200 gemmes au bout). Le serveur seul compte et verse :
 * l'écran fait voler ce que `quete_semaine_reclamer` a VERSÉ, par le ruban.
 *
 * `initial` vient du rendu de l'arène ; l'onglet restant monté, la feuille
 * relit l'état à chaque ouverture (`GET /api/quetes-semaine`) — un coffre du
 * jour ouvert entre-temps doit allumer son médaillon.
 *
 * `porte` (aperçu `/dev/quetes-semaine`) remplace le serveur : l'écran ne sait
 * pas qui lui répond.
 */
export type PorteSemaine = {
  relire: () => Promise<EtatSemaine | null>
  ouvrir: () => Promise<ReponseCoffreSemaine>
}

const PORTE_SERVEUR: PorteSemaine = {
  relire: async () => {
    try {
      const r = await fetch('/api/quetes-semaine', { cache: 'no-store' })
      if (!r.ok) return null
      return normaliserEtatSemaine(((await r.json()) as { etat?: unknown }).etat)
    } catch {
      return null
    }
  },
  ouvrir: ouvrirCoffreSemaine,
}

export default function CoffreSemaine({
  initial,
  porte = PORTE_SERVEUR,
}: {
  initial: EtatSemaine | null
  porte?: PorteSemaine
}) {
  const router = useRouter()
  const { ouvrirRuban } = useRecompenses()
  const [etat, setEtat] = useState<EtatSemaine | null>(initial)
  const [pending, start] = useTransition()
  const [refus, setRefus] = useState<string | null>(null)

  useEffect(() => {
    let vivant = true
    void porte.relire().then((frais) => {
      if (vivant && frais) setEtat(frais)
    })
    return () => {
      vivant = false
    }
  }, [porte])

  if (!etat) {
    return (
      <div className="flex flex-col gap-3 p-4">
        <Regle />
        <p className="carte p-4 text-center text-sm font-bold text-muted-foreground">
          Le coffre de la semaine arrive très bientôt.
        </p>
      </div>
    )
  }

  const vue = vueSemaine(etat)

  const ouvrir = () => {
    if (pending || !vue.ouvrable) return
    sfx.tap()
    setRefus(null)
    start(async () => {
      const r = await porte.ouvrir()
      if (r.ok) {
        sfx.coin()
        setEtat((e) => (e ? { ...e, ouvert: true, etoiles: r.etoiles } : e))
        const complete = r.constellation > 0
        ouvrirRuban([{ unite: 'gemme', montant: r.gemmes + r.constellation }], {
          titre: complete ? 'Constellation complète !' : 'Coffre de la semaine',
          sousTitre: complete
            ? `Ta ${r.etoiles / BAREME_SEMAINE.etoiles === 1 ? 'première' : 'nouvelle'} constellation est complète`
            : 'Une étoile de plus dans ta constellation',
          onFerme: () => router.refresh(),
        })
        return
      }
      if (r.raison === 'deja') {
        const frais = await porte.relire()
        if (frais) setEtat(frais)
        return
      }
      setRefus(
        r.raison === 'jours'
          ? `Il faut ${BAREME_SEMAINE.joursRequis} jours bouclés pour l’ouvrir.`
          : 'Le coffre n’a pas pu s’ouvrir. Réessaie dans un instant.',
      )
    })
  }

  const statut = vue.ouvert
    ? 'Ouvert ! Le prochain t’attend lundi.'
    : vue.ouvrable
      ? 'Tes cinq jours sont bouclés : ouvre-le !'
      : !vue.atteignable
        ? 'Cette semaine, il t’échappe : il revient lundi.'
        : `Encore ${vue.manque} jour${vue.manque > 1 ? 's' : ''} pour l’ouvrir`

  return (
    <div className="flex flex-col gap-3 p-4">
      <Regle />

      {/* LA SEMAINE : sept médaillons, puis le coffre. */}
      <section aria-label="Ta semaine" className={cn('carte', s.bloc)}>
        <ol className={s.semaine} aria-label={`${vue.faits} jours bouclés sur ${vue.requis} demandés`}>
          {vue.medaillons.map((m) => (
            <li
              key={m.cle}
              className={s.jour}
              data-fait={m.fait ? '' : undefined}
              data-rate={m.rate ? '' : undefined}
              data-aujourdhui={m.aujourdhui ? '' : undefined}
            >
              <span className={s.medaillon} aria-hidden="true">
                {m.fait ? <Check className="size-4" strokeWidth={3.5} /> : null}
              </span>
              <span className={cn(s.lettre, 'font-heading font-extrabold')} aria-hidden="true">
                {m.court}
              </span>
              <span className="sr-only">
                {m.nom} : {m.fait ? 'bouclé' : m.rate ? 'manqué' : m.aujourdhui ? 'aujourd’hui' : 'à venir'}
              </span>
            </li>
          ))}
        </ol>

        <div className={s.coffre}>
          <div className={s.coffreDessin} data-appel={vue.ouvrable ? '' : undefined}>
            <CoffreDuJourDessin ouvert={vue.ouvert} className="size-16" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[15px] leading-tight font-extrabold">Coffre de la semaine</p>
            <p className={cn(s.compte, 'font-heading font-extrabold tabular-nums')}>
              {Math.min(vue.faits, vue.requis)}
              <span className={s.compteSur}> / {vue.requis} jours</span>
            </p>
            <p className="text-[12.5px] leading-snug font-bold" aria-live="polite">
              {statut}
            </p>
          </div>
          <span className={cn(s.prix, 'font-heading font-extrabold tabular-nums')} aria-label={`${BAREME_SEMAINE.gemmes} gemmes`}>
            <CristalIcon className="size-5 shrink-0" />
            {BAREME_SEMAINE.gemmes}
          </span>
        </div>

        {vue.ouvrable ? (
          <button
            type="button"
            onClick={ouvrir}
            disabled={pending}
            className={cn(s.ouvrir, 'olympe-press font-heading font-extrabold')}
          >
            Ouvrir le coffre
          </button>
        ) : null}
        {refus ? (
          <p role="alert" className="text-center text-[12px] font-bold text-destructive">
            {refus}
          </p>
        ) : null}
        <p className={s.aide}>Un jour compte quand tu ouvres le coffre du jour : toutes tes quêtes encaissées.</p>
      </section>

      <Constellation vue={vue.constellation} />
    </div>
  )
}

function Regle() {
  return (
    <p className="px-0.5 text-[0.8rem] leading-snug font-bold text-muted-foreground">
      Boucle tes quêtes du jour <strong className="text-foreground">5 jours sur 7</strong> : le coffre de la
      semaine est à toi, et il allume une étoile de ta constellation.
    </p>
  )
}

// Les huit étoiles, en zigzag de constellation (repère 300 × 110).
const ETOILES: readonly (readonly [number, number])[] = [
  [22, 72],
  [60, 38],
  [100, 62],
  [140, 24],
  [180, 54],
  [216, 30],
  [250, 74],
  [282, 40],
]

/** Une étoile à cinq branches centrée en (0, 0). */
function brancheEtoile(r: number): string {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rayon = i % 2 === 0 ? r : r * 0.45
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${(Math.cos(a) * rayon).toFixed(2)},${(Math.sin(a) * rayon).toFixed(2)}`)
  }
  return pts.join(' ')
}

const ETOILE = brancheEtoile(11)

function Constellation({ vue }: { vue: VueConstellation }) {
  return (
    <section aria-label="Ta constellation" className={cn('carte', s.bloc)}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-heading text-[15px] leading-tight font-extrabold">Ta constellation</p>
        <p className="font-heading text-[13px] font-extrabold text-primary tabular-nums">
          {vue.allumees} / {vue.total} étoiles
        </p>
      </div>
      <svg
        viewBox="0 0 304 100"
        className={s.ciel}
        role="img"
        aria-label={`${vue.allumees} étoiles allumées sur ${vue.total}`}
      >
        {ETOILES.slice(1).map(([x, y], i) => {
          const [x0, y0] = ETOILES[i]
          const allume = i + 1 < vue.allumees
          return (
            <line
              key={`trait-${i}`}
              x1={x0}
              y1={y0}
              x2={x}
              y2={y}
              className={allume ? s.traitAllume : s.trait}
            />
          )
        })}
        {ETOILES.map(([x, y], i) => {
          const allumee = i < vue.allumees
          return (
            <g key={`etoile-${i}`} transform={`translate(${x} ${y})`}>
              {allumee ? <circle r={16} className={s.halo} /> : null}
              <polygon points={ETOILE} className={allumee ? s.etoileAllumee : s.etoile} />
            </g>
          )
        })}
      </svg>
      <div className={s.recompense}>
        <span className="text-[12.5px] leading-snug font-bold">
          Chaque coffre de la semaine allume une étoile. À la huitième :
        </span>
        <span className={cn(s.prix, 'font-heading font-extrabold tabular-nums')}>
          <CristalIcon className="size-5 shrink-0" />
          {BAREME_SEMAINE.gemmesConstellation}
        </span>
      </div>
      {vue.completes > 0 ? (
        <p className={s.aide}>
          {vue.completes === 1 ? 'Une constellation complétée' : `${vue.completes} constellations complétées`} :
          celle-ci est la suivante.
        </p>
      ) : (
        <p className={cn(s.aide, 'inline-flex items-center gap-1')}>
          <Lock className="size-3" aria-hidden="true" />
          Une semaine manquée n’éteint rien : la constellation attend.
        </p>
      )}
    </section>
  )
}
