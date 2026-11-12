'use client'

import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import BourseRente from '@/components/rente/BourseRente'
import { Button } from '@/components/ui/button'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { GEM_COST_CHAPTER } from '@/lib/gems'
import { bourseAOuvrir, promesseRenteJour, type EtatRenteJour } from '@/lib/studuel-plus/rente-jour'
import { annoncerRenteRecue, recevoirRenteDuJour } from '@/lib/studuel-plus/rente-jour-client'
import type { Reception } from '@/lib/studuel-plus/rente-jour-server'

/**
 * LA RENTE DU JOUR SUR LA PAGE STUDUEL+ (11/11/2026, 616) — remplace le coffre
 * qui se remplissait en continu (580). La bourse s'ouvre d'elle-même au
 * lancement ; si l'élève l'a manquée (app ouverte hors des onglets), ce
 * bouton rejoue la MÊME scène. Reçue : la carte le dit et compte le cumul.
 */
type Props = {
  etat: EtatRenteJour
  /** Aperçu `/dev/plus` : la bourse verse pour de faux, rien ne part en base. */
  apercu?: boolean
}

const attendre = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** La réception simulée de l'aperçu. */
async function recevoirPourDeFaux(montant: number): Promise<Reception> {
  await attendre(400)
  return { ok: true, gemmes: montant, solde: 0 }
}

export default function CarteRenteJour({ etat, apercu = false }: Props) {
  const [courant, setCourant] = useState(etat)
  const [ouverte, setOuverte] = useState(false)
  const aRecevoir = bourseAOuvrir(courant)

  const recevoirEtNoter = useCallback(async () => {
    const r = apercu ? await recevoirPourDeFaux(etat.montant) : await recevoirRenteDuJour()
    if (r.ok) {
      setCourant((e) => ({ ...e, recue: true, total: e.total + r.gemmes }))
      annoncerRenteRecue()
    } else if (r.raison === 'deja') {
      setCourant((e) => ({ ...e, recue: true }))
    }
    return r
  }, [apercu, etat.montant])

  return (
    <section id="rente" aria-labelledby="rente-titre" className="carte scroll-mt-24 p-4">
      <div className="flex items-center gap-4">
        <Image
          src={aRecevoir ? '/images/rente/bourse-fermee.webp' : '/images/rente/bourse-ouverte.webp'}
          alt=""
          width={96}
          height={96}
          className="size-24 shrink-0 object-contain"
        />
        <div className="min-w-0 flex-1">
          <h2 id="rente-titre" className="titre-section">
            Ta rente du jour
          </h2>
          <p className="font-heading mt-0.5 flex items-center gap-1.5 text-3xl leading-none font-extrabold tabular-nums">
            +{courant.montant}
            <CristalIcon className="size-6" />
          </p>
          <p className="text-muted-foreground mt-1 text-xs font-semibold text-balance">
            {aRecevoir ? 'Ta bourse t’attend : un tap et elle est à toi.' : 'Reçue aujourd’hui. Reviens demain pour la suivante.'}
          </p>
        </div>
      </div>

      {aRecevoir ? (
        <Button type="button" size="xl" shine onClick={() => setOuverte(true)} className="mt-4 w-full">
          <CristalIcon className="size-5" />
          Ouvrir ma bourse
        </Button>
      ) : null}

      <p className="text-muted-foreground mt-3 text-center text-[11.5px] font-semibold text-balance">
        {promesseRenteJour()} — une fiche coûte {GEM_COST_CHAPTER} gemmes.
        {courant.total > 0 ? ` Ta rente t’a déjà versé ${courant.total} gemmes.` : ''}{' '}
        <Link href="/carnet?rayon=fiches" className="text-primary font-extrabold underline-offset-4 hover:underline">
          Mes fiches
        </Link>
      </p>

      {ouverte
        ? createPortal(
        <BourseRente
          montant={courant.montant}
          recevoir={recevoirEtNoter}
          onFin={() => setOuverte(false)}
        />,
        document.body,
      )
        : null}
    </section>
  )
}
