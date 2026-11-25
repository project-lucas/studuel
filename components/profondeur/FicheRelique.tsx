'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { sfx } from '@/lib/sounds'
import { herosEleve, isHerosKey } from '@/lib/heros/eleves'
import { objetParId, quantite, type Sac } from '@/lib/profondeur/objets'
import {
  NOMS_EMPLACEMENTS,
  NOMS_STATS,
  SERIES,
  coutRenfort,
  libelleValeur,
  niveauMax,
  nomRelique,
  poussiereRecyclage,
  valeurPrincipale,
  type Relique,
} from '@/lib/profondeur/reliques'
import { Etoiles, VignetteObjet, VignetteRelique } from './Vignettes'
import s from './profondeur.module.css'

/** Une feuille qui monte du bas : fond sombre, fermeture au tap dehors ou à Échap. */
export function Feuille({
  titre,
  onFermer,
  children,
}: {
  titre: string
  onFermer: () => void
  children: React.ReactNode
}) {
  useEffect(() => {
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFermer()
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [onFermer])
  return (
    <div className={s.fond} onClick={onFermer}>
      <div role="dialog" aria-modal="true" aria-label={titre} className={s.feuille} onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-extrabold text-balance">{titre}</h2>
          <button
            type="button"
            onClick={() => {
              sfx.back()
              onFermer()
            }}
            aria-label="Fermer"
            className="olympe-press flex size-10 shrink-0 items-center justify-center rounded-full bg-card shadow-carte"
          >
            <X className="size-5" strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

/**
 * LA FICHE D'UNE RELIQUE : ce qu'elle donne, sa série, et les trois gestes —
 * renforcer (poussière d'étoile), équiper sur le héros choisi ou retirer,
 * recycler (rend de la poussière ; jamais une relique portée).
 */
export default function FicheRelique({
  relique,
  sac,
  heros,
  enCours,
  message,
  onRenforcer,
  onEquiper,
  onRecycler,
  onFermer,
}: {
  relique: Relique
  sac: Sac
  /** Le héros choisi dans l'Atelier : celui qui la portera. */
  heros: string
  enCours: boolean
  message: string | null
  onRenforcer: () => void
  onEquiper: (heros: string | null) => void
  onRecycler: () => void
  onFermer: () => void
}) {
  const max = niveauMax(relique.rarete)
  const auMax = relique.niveau >= max
  const cout = coutRenfort(relique)
  const poussiere = objetParId('poussiere')
  const portee = relique.heros !== null
  const porteeIci = relique.heros === heros
  const serie = SERIES[relique.serie]
  return (
    <Feuille titre={nomRelique(relique)} onFermer={onFermer}>
      <div className="flex items-center gap-4">
        <VignetteRelique relique={relique} className="w-20 shrink-0" />
        <div className="min-w-0">
          <Etoiles n={relique.rarete} />
          <p className="text-sm font-bold text-muted-foreground">
            {NOMS_EMPLACEMENTS[relique.emplacement]} · niveau {relique.niveau} sur {max}
          </p>
          {portee && relique.heros && isHerosKey(relique.heros) ? (
            <p className="text-xs font-bold text-primary">Portée par {herosEleve(relique.heros).titre}</p>
          ) : null}
        </div>
      </div>

      <dl className="carte mt-3 flex flex-col gap-1.5 p-3 text-sm">
        <div className="flex items-baseline justify-between gap-3">
          <dt className="font-extrabold">{NOMS_STATS[relique.principale]}</dt>
          <dd className="font-heading text-lg font-extrabold text-primary">
            {libelleValeur(relique.principale, valeurPrincipale(relique.principale, relique.rarete, relique.niveau))}
          </dd>
        </div>
        {relique.sous.map((sous, i) => (
          <div key={i} className="flex items-baseline justify-between gap-3 text-muted-foreground">
            <dt className="font-bold">{NOMS_STATS[sous.stat]}</dt>
            <dd className="font-extrabold">{libelleValeur(sous.stat, sous.valeur)}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-3 text-sm">
        <span className="font-extrabold">{serie.nom}</span>{' '}
        <span className="text-muted-foreground">
          · 2 pièces : {serie.deux} · 4 pièces : {serie.quatre}
        </span>
      </p>

      {message ? (
        <p role="alert" className="mt-3 rounded-2xl bg-destructive/10 px-3 py-2 text-sm font-bold text-destructive">
          {message}
        </p>
      ) : null}

      <div className="mt-4 flex flex-col gap-2.5">
        {auMax ? null : (
          <Button size="xl" className="w-full" disabled={enCours || quantite(sac, 'poussiere') < cout} onClick={onRenforcer}>
            Renforcer
            {poussiere ? <VignetteObjet objet={poussiere} className="w-7 border-0 shadow-none" /> : null}
            {cout}
          </Button>
        )}
        {porteeIci ? (
          <Button variant="secondary" size="lg" className="w-full" disabled={enCours} onClick={() => onEquiper(null)}>
            Retirer
          </Button>
        ) : isHerosKey(heros) ? (
          <Button variant="secondary" size="lg" className="w-full" disabled={enCours} onClick={() => onEquiper(heros)}>
            Équiper sur {herosEleve(heros).titre}
          </Button>
        ) : null}
        {portee ? null : (
          <Button variant="ghost" size="lg" className="w-full" disabled={enCours} onClick={onRecycler}>
            Recycler contre {poussiereRecyclage(relique)} de poussière
          </Button>
        )}
      </div>
    </Feuille>
  )
}
