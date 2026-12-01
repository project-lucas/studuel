'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { School as SchoolIcon, X } from 'lucide-react'
import SchoolPicker from '@/components/SchoolPicker'
import XpIcon from '@/components/ui/XpIcon'
import TeteParlante from '@/components/marcel/TeteParlante'
import { Button } from '@/components/ui/button'
import { useFermeAuMasquage } from '@/components/useFermeAuMasquage'
import { useDialogFocus } from '@/lib/use-dialog'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import { SCHOOL_LEVEL_LABEL } from '@/lib/clan'
import {
  finDuConcours,
  lireConcours,
  phraseEcole,
  rangFr,
  type Concours,
} from '@/lib/amis/concours-etablissement'

type Etat =
  | { kind: 'chargement' }
  | { kind: 'pret'; concours: Concours }
  | { kind: 'indisponible' }
  | { kind: 'panne' }

type Vue = 'eleves' | 'ecoles'

/**
 * « ÉTABLISSEMENT » — LE CONCOURS DES ÉCOLES (30/11/2026, d'après Wilgo,
 * migration 654). Deuxième vue de l'onglet Amis, à côté de la ligue.
 *
 * Sans établissement : Marcel demande « Quel est ton établissement ? » et la
 * feuille de recherche s'ouvre (`SchoolPicker` : l'annuaire, ou l'ajout si
 * l'école manque — « Je ne trouve pas mon établissement »).
 * Avec : la carte de l'établissement (sa place dans le concours, l'écart avec
 * celui de devant), puis deux classements de la SEMAINE, à l'XP comme la
 * ligue — les élèves de mon établissement, et les établissements entre eux.
 *
 * Lu À LA DEMANDE (route GET, au premier affichage de la vue) : l'onglet Amis
 * ne paie rien tant qu'on reste sur la ligue.
 */
async function lireConcoursDistant(): Promise<Etat> {
  try {
    const r = await fetch('/api/classement-etablissement', { cache: 'no-store' })
    if (!r.ok) return { kind: 'panne' }
    const corps = (await r.json()) as { concours?: unknown; indisponible?: boolean }
    if (corps.indisponible) return { kind: 'indisponible' }
    const concours = lireConcours(corps.concours)
    return concours ? { kind: 'pret', concours } : { kind: 'panne' }
  } catch {
    return { kind: 'panne' }
  }
}

export default function ConcoursEtablissement({
  maintenantIso,
  apercu,
}: {
  maintenantIso: string
  /** Aperçu de développement (`/dev/concours`) : pas de lecture réseau. */
  apercu?: Concours
}) {
  const [etat, setEtat] = useState<Etat>(apercu ? { kind: 'pret', concours: apercu } : { kind: 'chargement' })
  const [vue, setVue] = useState<Vue>('eleves')
  const [choix, setChoix] = useState(false)
  useFermeAuMasquage(setChoix, false)
  const panneau = useRef<HTMLDivElement>(null)
  useDialogFocus(panneau, choix)

  const charger = useCallback(() => {
    void lireConcoursDistant().then(setEtat)
  }, [])

  useEffect(() => {
    // La lecture se fait au montage de la vue (le setState arrive dans la promesse).
    if (apercu) return
    let vivant = true
    void lireConcoursDistant().then((e) => {
      if (vivant) setEtat(e)
    })
    return () => {
      vivant = false
    }
  }, [apercu])

  const ouvrirChoix = () => {
    sfx.tap()
    setChoix(true)
  }
  const fermerChoix = () => {
    sfx.back()
    setChoix(false)
  }

  if (etat.kind === 'chargement') {
    return (
      <div className="carte flex min-h-40 items-center justify-center p-6" role="status">
        <span className="text-sm font-bold text-muted-foreground">Chargement du classement…</span>
      </div>
    )
  }
  if (etat.kind === 'indisponible' || etat.kind === 'panne') {
    return (
      <div className="carte p-6 text-center text-sm font-bold text-muted-foreground">
        {etat.kind === 'indisponible'
          ? 'Le concours des établissements ouvre bientôt.'
          : 'Le classement ne répond pas. Réessaie dans un instant.'}
        {etat.kind === 'panne' ? (
          <Button variant="outline" size="sm" className="mt-3" onClick={() => charger()}>
            Réessayer
          </Button>
        ) : null}
      </div>
    )
  }

  const c = etat.concours
  const niveauLabel = SCHOOL_LEVEL_LABEL[c.niveau].toLowerCase()

  const feuille = choix ? (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Choisir mon établissement"
      onClick={fermerChoix}
    >
      <div
        ref={panneau}
        tabIndex={-1}
        className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl outline-none sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-1 flex items-start justify-between gap-3">
          <h2 className="font-heading text-xl font-extrabold text-foreground">Quel est ton établissement ?</h2>
          <button
            type="button"
            onClick={fermerChoix}
            aria-label="Fermer"
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground ring-1 ring-black/10 transition-colors hover:bg-muted"
          >
            <X className="size-5" strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
        <p className="mb-4 text-sm font-medium text-muted-foreground">
          Retrouve tes camarades et défiez les autres établissements chaque semaine.
        </p>
        <SchoolPicker
          level={c.niveau}
          current={c.ecole ? { id: c.ecole.id, name: c.ecole.nom, city: c.ecole.ville, level: c.niveau } : null}
          onChange={() => {
            setChoix(false)
            setEtat({ kind: 'chargement' })
            charger()
          }}
        />
        <p className="mt-3 text-xs font-medium text-muted-foreground">
          Tu ne trouves pas ton {niveauLabel} ? Tape son nom en entier : tu pourras l’ajouter.
        </p>
      </div>
    </div>
  ) : null

  // ── Sans établissement : l'invitation de Marcel.
  if (!c.ecole) {
    return (
      <>
        <div className="carte flex flex-col items-center gap-3 p-6 text-center">
          <TeteParlante vivant taille={84} />
          <h2 className="font-heading text-xl font-extrabold text-balance">Quel est ton établissement ?</h2>
          <p className="text-sm font-medium text-muted-foreground text-balance">
            Ajoute ton {niveauLabel} pour voir ton classement face à tes camarades, et faire gagner ton établissement
            chaque semaine.
          </p>
          <Button size="lg" className="w-full" onClick={ouvrirChoix}>
            Ajouter mon établissement
          </Button>
        </div>
        {feuille}
      </>
    )
  }

  const fin = finDuConcours(c.semaine, new Date(maintenantIso))

  return (
    <>
      {/* La carte de MON établissement : sa place dans le concours. */}
      <div className="carte p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
            <SchoolIcon className="size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-heading line-clamp-2 text-lg leading-tight font-extrabold">{c.ecole.nom}</p>
            <p className="text-xs font-bold text-muted-foreground">
              {[c.ecole.ville, fin ? `Concours de la semaine · ${fin}` : null].filter(Boolean).join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={ouvrirChoix}
            className="shrink-0 rounded-full px-3 py-2 text-xs font-extrabold text-primary ring-1 ring-primary/25"
          >
            Changer
          </button>
        </div>
        {phraseEcole(c) ? <p className="mt-2.5 text-sm font-bold text-foreground/80">{phraseEcole(c)}</p> : null}
      </div>

      {/* Deux classements : mes camarades, les établissements. */}
      <div role="tablist" aria-label="Classement" className="mt-4 grid grid-cols-2 gap-1 rounded-2xl bg-muted p-1">
        {(
          [
            ['eleves', `Mon ${niveauLabel}`],
            ['ecoles', 'Établissements'],
          ] as const
        ).map(([id, libelle]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={vue === id}
            onClick={() => {
              sfx.tap()
              setVue(id)
            }}
            className={cn(
              'font-heading min-h-10 rounded-xl text-sm font-extrabold transition-colors',
              vue === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground',
            )}
          >
            {libelle}
          </button>
        ))}
      </div>

      <ol className="carte mt-3 divide-y divide-black/5 p-1" role="tabpanel">
        {vue === 'eleves'
          ? c.eleves.map((e) => (
              <Ligne key={`${e.rang}-${e.prenom}`} rang={e.rang} titre={e.moi ? `${e.prenom} (toi)` : e.prenom} xp={e.xp} moi={e.moi} />
            ))
          : c.ecoles.map((e) => (
              <Ligne
                key={`${e.rang}-${e.nom}`}
                rang={e.rang}
                titre={e.nom}
                sousTitre={[e.ville, `${e.actifs}/${e.eleves} élève${e.eleves > 1 ? 's' : ''} actif${e.actifs > 1 ? 's' : ''}`]
                  .filter(Boolean)
                  .join(' · ')}
                xp={e.xp}
                moi={e.moi}
              />
            ))}
      </ol>
      {vue === 'eleves' && c.elevesTotal <= 1 ? (
        <p className="mt-2 text-center text-sm font-bold text-muted-foreground text-balance">
          Tu es le premier de ton {niveauLabel} sur Studuel : invite tes camarades pour monter au classement.
        </p>
      ) : null}
      {feuille}
    </>
  )
}

function Ligne({
  rang,
  titre,
  sousTitre,
  xp,
  moi,
}: {
  rang: number
  titre: string
  sousTitre?: string
  xp: number
  moi: boolean
}) {
  return (
    <li className={cn('flex items-center gap-3 rounded-xl px-3 py-2.5', moi && 'bg-primary/8 ring-1 ring-primary/20')}>
      <span
        className={cn(
          'font-heading grid size-8 shrink-0 place-items-center rounded-full text-sm font-extrabold tabular-nums',
          rang === 1 ? 'bg-highlight text-foreground' : rang <= 3 ? 'bg-primary/15 text-primary' : 'text-muted-foreground',
        )}
        aria-label={rangFr(rang)}
      >
        {rang}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-extrabold">{titre}</span>
        {sousTitre ? <span className="block truncate text-xs font-semibold text-muted-foreground">{sousTitre}</span> : null}
      </span>
      <span className="font-heading inline-flex shrink-0 items-center gap-1 text-sm font-extrabold tabular-nums">
        <XpIcon className="size-4" />
        {xp}
      </span>
    </li>
  )
}
