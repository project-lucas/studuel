'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo } from 'react'
import { Lock } from 'lucide-react'
import EnTetePage from '@/components/reviser/EnTetePage'
import { etatChronique, type ChapitreDansLaChronique, type EtatJoueur } from '@/lib/lore/chronique'
import { reunirVus } from '@/lib/lore/chronique-vus'
import { SAISON } from '@/lib/lore/monde'
import { relireChronique, useChronique } from './store'
import Grimoire from './Grimoire'
import s from './chronique.module.css'

const ETIQUETTES = { nouveau: 'Nouveau', vu: 'Revoir', verrouille: 'Bientôt' } as const

/**
 * LA CHRONIQUE DE HAUTECIME (19/11/2026) — l'histoire de l'Académie, saison
 * par saison : les chapitres (une `.carte` par chapitre : vignette du premier
 * tableau, statut, ce qu'il faut pour ouvrir le suivant), puis le GRIMOIRE
 * des gardiens. Les chapitres vus viennent de la base (618) ET du navigateur
 * (repli), réunis après le montage.
 */
export default function EcranChronique({
  etat,
  vusServeur,
  gardiensVaincus,
}: {
  etat: EtatJoueur
  vusServeur: string[]
  gardiensVaincus: string[]
}) {
  // Rendu serveur sur les vus de la base ; le magasin y ajoute ceux du
  // navigateur (repli sans la 618) une fois relu — et la pastille du menu de
  // l'arène suit.
  const magasin = useChronique()
  useEffect(() => {
    void relireChronique()
  }, [])
  const vusNavigateur = magasin?.vus
  const chapitres = useMemo(
    () => etatChronique(etat, reunirVus(vusServeur, vusNavigateur ?? [])),
    [etat, vusServeur, vusNavigateur],
  )
  const vaincus = useMemo(() => new Set(gardiensVaincus), [gardiensVaincus])

  const ouverts = chapitres.filter((c) => c.statut !== 'verrouille').length
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-6">
      <EnTetePage
        retour={{ fallback: '/defi' }}
        titre="La Chronique"
        sousTitre={`Saison ${SAISON.numero} · ${SAISON.titre} · ${ouverts} chapitre${ouverts > 1 ? 's' : ''} sur ${chapitres.length}`}
        enLigne
      />

      <section aria-labelledby="titre-chapitres" className="flex flex-col gap-3">
        <h2 id="titre-chapitres" className="titre-section">
          Les chapitres
        </h2>
        <ol className="flex flex-col gap-3">
          {chapitres.map((c) => (
            <li key={c.chapitre.id}>
              <CarteChapitre entree={c} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="titre-grimoire" className="flex flex-col gap-3">
        <div>
          <h2 id="titre-grimoire" className="titre-section">
            Le grimoire des profs
          </h2>
          <p className="text-sm text-muted-foreground">
            {vaincus.size > 0
              ? `${vaincus.size} page${vaincus.size > 1 ? 's' : ''} gagnée${vaincus.size > 1 ? 's' : ''}. Bats un prof pour lire la sienne.`
              : 'Chaque prof vaincu t’ouvre sa page : son histoire, et comment le battre.'}
          </p>
        </div>
        <Grimoire vaincus={vaincus} />
      </section>
    </div>
  )
}

function CarteChapitre({ entree }: { entree: ChapitreDansLaChronique }) {
  const { chapitre, statut, condition } = entree
  const contenu = (
    <>
      <span className={s.vignette} aria-hidden="true">
        <Image src={chapitre.tableaux[0].image} alt="" fill sizes="100px" />
      </span>
      <span className={s.texteChapitre}>
        <span className={s.etiquette} data-statut={statut}>
          {ETIQUETTES[statut]}
        </span>
        <span className="text-xs font-bold text-muted-foreground">Chapitre {chapitre.numero}</span>
        <span className="font-heading text-lg leading-tight font-extrabold">{chapitre.titre}</span>
        {statut === 'verrouille' ? (
          <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground">
            <Lock className="size-3.5" aria-hidden="true" />
            {condition}
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">{chapitre.accroche}</span>
        )}
      </span>
    </>
  )
  if (statut === 'verrouille') {
    return (
      <div className={s.chapitre} data-statut={statut} aria-label={`Chapitre ${chapitre.numero}, ${chapitre.titre} : ${condition.toLowerCase()}`}>
        {contenu}
      </div>
    )
  }
  return (
    <Link href={`/chronique/${chapitre.id}`} className={s.chapitre} data-statut={statut}>
      {contenu}
    </Link>
  )
}
