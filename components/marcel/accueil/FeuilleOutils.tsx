'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Camera, Crown, FileUp, ImagePlus, Moon, Sparkles, type LucideIcon } from 'lucide-react'
import BottomSheet from '@/components/carnet/BottomSheet'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import { HorsStore, TexteCanal, useVersionStore } from '@/components/canal/CanalStore'
import { VERROU_STORE } from '@/lib/canal'
import { PHRASE_CAFES_GRATUIT, motCafes } from '@/lib/coach/credits'
import { FAMILLES, OUTILS, coutOutil, libelleCoutOutil, outilsDe, type Outil } from '@/lib/coach/catalogue-outils'
import { useCoachFil } from '../CoachFil'
import CompteurCafes, { Dosette } from '../CompteurCafes'
import styles from './FeuilleOutils.module.css'

/** Qui ouvre la feuille : l'abonné éveillé, le gratuit (tout couronné), ou Marcel endormi. */
export type AccesOutils = 'ouvert' | 'gratuit' | 'endormi'

/** Ce qu'on peut joindre à sa demande (l'ancien menu du « + »). */
export type EntreeJointe = 'photo' | 'image' | 'fichier' | 'phrases'

const ENTREES: { cle: EntreeJointe; Icone: LucideIcon; titre: string; vision?: true }[] = [
  { cle: 'photo', Icone: Camera, titre: 'Photo', vision: true },
  { cle: 'image', Icone: ImagePlus, titre: 'Galerie', vision: true },
  { cle: 'fichier', Icone: FileUp, titre: 'Fichier' },
  { cle: 'phrases', Icone: Sparkles, titre: 'Phrases prêtes' },
]

/**
 * LES OUTILS DE MARCEL, DANS UNE FEUILLE (19/11/2026, Lucas : « le bouton + du
 * champ ouvre une feuille qui monte depuis le bas et contient tous les
 * outils ») — l'ancien onglet « Outils ».
 *
 * En tête, le coût UNE fois : « Il te reste N cafés · une demande = 1 café ».
 * Plus de badge « 1 café » sur chaque bloc ; « Offert » reste sur les cinq
 * outils qui ouvrent une page. Puis ce qu'on joint à sa demande (photo,
 * galerie, fichier, phrases toutes prêtes — l'ancien menu du « + »), puis les
 * vingt-quatre outils par verbe (lib/coach/catalogue-outils), en plaques
 * crème à bord lavande (FeuilleOutils.module.css, le dessin qui déborde).
 *
 * Le comportement ne change pas : un outil « mode » arme le champ et lui donne
 * le focus (c'est l'élève qui envoie, un café), un outil « page » ouvre son
 * écran (offert). Le gratuit voit tout, couronné, chaque bloc menant à
 * Studuel+ ; Marcel endormi laisse ouvertes les pages offertes.
 */
export default function FeuilleOutils({
  open,
  onClose,
  acces,
  cafes,
  vision = false,
  onJoindre,
}: {
  open: boolean
  onClose: () => void
  acces: AccesOutils
  /** Les cafés restants de l'abonné ; `null` pour le gratuit. */
  cafes: number | null
  /** Un modèle sait-il lire une photo ? (lib/coach/ia-vision) */
  vision?: boolean
  /** Joindre à la demande : absent, la rangée « Joindre » n'est pas montrée. */
  onJoindre?: (cle: EntreeJointe) => void
}) {
  const entrees = ENTREES.filter((e) => !e.vision || vision)

  return (
    <BottomSheet open={open} onClose={onClose} title="Les outils de Marcel">
      <EnTeteCout acces={acces} cafes={cafes} />

      {acces === 'ouvert' && onJoindre ? (
        <section className="mt-3" aria-labelledby="outils-joindre">
          <h3 id="outils-joindre" className="titre-section px-1 text-[15px]">
            Joindre à ta demande
          </h3>
          <ul className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(${entrees.length}, minmax(0, 1fr))` }}>
            {entrees.map(({ cle, Icone, titre }) => (
              <li key={cle} className="flex">
                <button
                  type="button"
                  onClick={() => {
                    sfx.tap()
                    onJoindre(cle)
                  }}
                  className="bg-secondary/70 active:bg-secondary flex min-h-[4.25rem] w-full flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-center transition active:scale-[.97]"
                >
                  <span className="bg-card text-primary grid size-8 place-items-center rounded-full">
                    <Icone aria-hidden="true" className="size-[17px]" strokeWidth={2.4} />
                  </span>
                  <span className="text-[11.5px] leading-tight font-extrabold">{titre}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {FAMILLES.map((f) => (
        <section key={f.id} className="mt-3" aria-labelledby={`outils-${f.id}`}>
          <h3 id={`outils-${f.id}`} className="titre-section px-1 text-[15px]">
            {f.label}
          </h3>
          {/* Les dessins débordent du haut de leur plaque (14 px) : la grille
              leur laisse la place entre les rangées. */}
          <ul className="mt-3 grid grid-cols-3 gap-x-2 gap-y-2 px-0.5">
            {outilsDe(f.id).map((o) => (
              <li key={o.id} className="flex">
                <Bloc outil={o} acces={acces} fermer={onClose} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </BottomSheet>
  )
}

function EnTeteCout({ acces, cafes }: { acces: AccesOutils; cafes: number | null }) {
  if (acces === 'ouvert' && cafes !== null) {
    return (
      <p className="flex flex-wrap items-center gap-x-1 px-1 text-[13px] font-bold">
        <span>Il te reste</span>
        <CompteurCafes cafes={cafes} taille="inline" className="text-primary" />
        <span className="text-muted-foreground">· une demande = {motCafes(1)}</span>
      </p>
    )
  }
  if (acces === 'endormi') {
    return (
      <p className="bg-secondary flex items-center gap-2 rounded-2xl px-3 py-2 text-[12.5px] leading-snug font-bold">
        <Moon aria-hidden="true" className="text-primary size-4 shrink-0" />
        Marcel dort : les outils à un café reviennent avec lui. Les pages offertes restent ouvertes.
      </p>
    )
  }
  return (
    <div className="flex items-center gap-2 px-1 text-[13px] font-bold">
      <Dosette taille={26} />
      <p className="min-w-0 flex-1 leading-snug">
        {/* Version d'un store : ni nom d'offre, ni lien vers elle (lib/canal). */}
        <span className="block">
          <TexteCanal web={PHRASE_CAFES_GRATUIT} neutre="Les outils de Marcel ne sont pas ouverts sur ton compte." />
        </span>
        <HorsStore>
          <span className="text-muted-foreground block text-[12px]">
            {OUTILS.length} outils t’attendent.{' '}
            <Link href="/plus" className="text-primary inline-flex items-center gap-0.5 font-extrabold underline-offset-4 hover:underline">
              Découvrir
              <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={2.8} />
            </Link>
          </span>
        </HorsStore>
      </p>
    </div>
  )
}

function Bloc({ outil, acces, fermer }: { outil: Outil; acces: AccesOutils; fermer: () => void }) {
  const { proposer } = useCoachFil()
  const page = outil.cible.type === 'page'
  // Couronné pour le gratuit ; éteint pour un outil à café quand Marcel dort.
  const couronne = acces === 'gratuit'
  const versionStore = useVersionStore()
  const eteint = couronne || (acces === 'endormi' && !page)
  const classe = cn(styles.bloc, eteint && styles.ferme, 'mt-3.5 px-1 pb-1.5 text-center')
  const description = `${outil.label} : ${outil.mots} — ${libelleCoutOutil(outil)}`

  const contenu = (
    <>
      {couronne ? (
        <span
          className="bg-highlight absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full shadow-[0_2px_0_color-mix(in_oklch,var(--highlight),black_25%)]"
          aria-hidden="true"
        >
          <Crown className="size-3" strokeWidth={2.6} />
        </span>
      ) : null}
      {/* Le dessin déborde du haut de la plaque, comme un objet posé dessus. */}
      <Image
        src={outil.image}
        alt=""
        aria-hidden="true"
        width={64}
        height={64}
        unoptimized
        className={cn(
          '-mt-3.5 size-[52px] shrink-0 object-contain drop-shadow-[0_4px_3px_rgba(36,48,79,.22)]',
          eteint && 'opacity-70 grayscale-[30%]',
        )}
      />
      <span
        className={cn(
          'font-heading mt-0.5 line-clamp-2 min-h-[2.2em] text-[13px] leading-[1.1] font-extrabold',
          eteint && 'text-muted-foreground',
        )}
      >
        {outil.label}
      </span>
      {/* Le coût est dit une fois, en tête ; seul « Offert » reste au bloc. */}
      {coutOutil(outil).type === 'offert' ? (
        <span
          aria-hidden="true"
          className="bg-success/12 text-success font-heading mt-1 inline-flex h-5 items-center rounded-full px-1.5 text-[11px] leading-none font-extrabold"
        >
          Offert
        </span>
      ) : null}
    </>
  )

  if (couronne && versionStore) {
    return (
      <div className={classe} role="img" aria-label={`${description} — ${VERROU_STORE.toLowerCase()}`}>
        {contenu}
      </div>
    )
  }
  if (couronne) {
    return (
      <Link href="/plus" onClick={fermer} className={classe} aria-label={`${description} — avec Studuel+`}>
        {contenu}
      </Link>
    )
  }
  if (outil.cible.type === 'page') {
    return (
      <Link href={outil.cible.href} onClick={fermer} className={classe} aria-label={description}>
        {contenu}
      </Link>
    )
  }
  if (acces === 'endormi') {
    return (
      <span className={classe} aria-disabled="true" aria-label={`${description} — quand Marcel sera réveillé`}>
        {contenu}
      </span>
    )
  }
  const { mode } = outil.cible
  return (
    <button
      type="button"
      className={classe}
      aria-label={description}
      onClick={() => {
        sfx.tap()
        proposer(mode)
        fermer()
      }}
    >
      {contenu}
    </button>
  )
}
