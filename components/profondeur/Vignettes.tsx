import Image from 'next/image'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { objetParId, type Objet } from '@/lib/profondeur/objets'
import { imageRelique, nomRelique, normaliserRelique, type Relique } from '@/lib/profondeur/reliques'
import type { ButinVerse } from '@/lib/profondeur/gardiens'
import { herosVisageSrc, isHerosKey } from '@/lib/heros/eleves'
import s from './profondeur.module.css'

// LA PROFONDEUR — les vignettes : un objet du sac, une relique, un butin.
// Composants sans état, rendus aussi bien côté serveur que client.

const CLASSE_QUALITE = { 1: '', 2: s.q2, 3: s.q3 } as const

/** Un objet du sac : son image sur une plaque, la quantité en pastille. */
export function VignetteObjet({
  objet,
  quantite,
  className,
  estompe = false,
}: {
  objet: Objet
  /** Absente : pas de pastille (une récompense promise se lit avec son libellé). */
  quantite?: number
  className?: string
  /** L'élève n'en a pas : la vignette s'efface. */
  estompe?: boolean
}) {
  return (
    <span
      className={cn(s.vignette, objet.sorte === 'poussiere' ? '' : CLASSE_QUALITE[objet.rang], estompe && s.vide, className)}
      title={objet.nom}
    >
      <Image src={objet.image} alt="" width={96} height={96} aria-hidden="true" />
      {quantite !== undefined ? <span className={s.compte}>{quantite > 999 ? '999+' : quantite}</span> : null}
      <span className="sr-only">
        {objet.nom}
        {quantite !== undefined ? ` : ${quantite}` : ''}
      </span>
    </span>
  )
}

/** Les étoiles d'une rareté ou d'un étage : pleines jusqu'à `n`. */
export function Etoiles({ n, sur, className }: { n: number; sur?: number; className?: string }) {
  const total = sur ?? n
  return (
    <span className={cn('inline-flex items-center gap-0.5', className)} aria-label={`${n} étoile${n > 1 ? 's' : ''}${sur ? ` sur ${sur}` : ''}`}>
      {Array.from({ length: total }, (_, i) => (
        <Star
          key={i}
          className={cn('size-3.5', i < n ? 'fill-highlight text-highlight' : 'fill-transparent text-current opacity-35')}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}

/** Une relique : son emplacement en image, sa rareté au liseré, son niveau, qui la porte. */
export function VignetteRelique({
  relique,
  className,
  choisie = false,
}: {
  relique: Relique
  className?: string
  choisie?: boolean
}) {
  return (
    <span
      className={cn(s.vignette, relique.rarete === 5 ? s.r5 : relique.rarete === 4 ? s.r4 : '', choisie && s.choisie, className)}
      title={nomRelique(relique)}
    >
      <Image src={imageRelique(relique.emplacement)} alt="" width={96} height={96} aria-hidden="true" />
      {relique.niveau > 0 ? <span className={s.niveau}>+{relique.niveau}</span> : null}
      {relique.heros && isHerosKey(relique.heros) ? (
        <span className={s.porteur}>
          <Image src={herosVisageSrc(relique.heros)} alt="" width={24} height={24} aria-hidden="true" />
        </span>
      ) : null}
      <span className={cn(s.serie, s[relique.serie])} aria-hidden="true" />
      <span className="sr-only">
        {nomRelique(relique)}, {relique.rarete} étoiles, niveau {relique.niveau}
      </span>
    </span>
  )
}

/** Ce qu'un combat, un étage ou un palier vient de verser : objets et reliques, en rangée. */
export function RangeeButin({ butin, className }: { butin: readonly ButinVerse[]; className?: string }) {
  if (butin.length === 0) return null
  return (
    <ul className={cn('flex flex-wrap items-start justify-center gap-3', className)}>
      {butin.map((b, i) => {
        if ('relique' in b) {
          const r = normaliserRelique(b.relique)
          if (!r) return null
          return (
            <li key={i} className="flex w-16 flex-col items-center gap-1 text-center">
              <VignetteRelique relique={r} className="w-14" />
              <Etoiles n={r.rarete} />
            </li>
          )
        }
        const o = objetParId(b.objet)
        if (!o) return null
        return (
          <li key={i} className="flex w-16 flex-col items-center gap-1 text-center">
            <VignetteObjet objet={o} quantite={b.quantite} className="w-14" />
            <span className="text-[0.65rem] leading-tight font-bold text-balance">{o.nom}</span>
          </li>
        )
      })}
    </ul>
  )
}

/** Une barre de progression (0 à 1). `ton` : violet par défaut, or, rouge (les PV d'un gardien). */
export function Barre({
  part,
  ton,
  label,
  className,
}: {
  part: number
  ton?: 'or' | 'rouge'
  label: string
  className?: string
}) {
  const pc = Math.round(Math.max(0, Math.min(1, part)) * 100)
  return (
    <div
      className={cn(s.barre, ton === 'or' && s.barreOr, ton === 'rouge' && s.barreRouge, className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pc}
    >
      <span style={{ width: `${pc}%` }} />
    </div>
  )
}
