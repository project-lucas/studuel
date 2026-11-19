'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { ArrowRight, Crown, Sparkles, Trophy } from 'lucide-react'
import ConfettiRain from '@/components/ConfettiRain'
import { Button } from '@/components/ui/button'
import XpIcon from '@/components/ui/XpIcon'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import RubanOr from '@/components/recompenses/RubanOr'
import { origineUnique, useRecompenses } from '@/components/recompenses/RecompensesProvider'
import { useSortieAnimee } from '@/components/useSortieAnimee'
import { useDialogFocus } from '@/lib/use-dialog'
import {
  annoncerBilanLigue,
  echelon,
  lignesGainsBilan,
  nombreFr,
  ordinal,
  recitBilan,
  type BilanLigue,
  type Echelon,
} from '@/lib/ligue'
import { blasonDeRang } from '@/lib/rang-visuel'
import type { Gain } from '@/lib/gains'
import { sfx } from '@/lib/sounds'
import { marquerBilanVu } from '@/app/amis/ligue-actions'
import { cn } from '@/lib/utils'
import s from './BilanSemaine.module.css'

// -----------------------------------------------------------------------------
// LA FIN DE SEMAINE DE LA LIGUE — « l'animation banger entre chaque
// changement » (Lucas, 24/09/2026 ; sublimée façon cérémonie royale). Un écran
// plein, la cour d’honneur à l’heure dorée sous un voile brun, et l’or (plus de violet depuis le 13/11/2026), qui rejoue la clôture de la semaine passée :
// le blason de division (propre à chaque marche IV → I, lib/rang-visuel), puis
// L'ÉVÉNEMENT à 1,1 s — l'ancien blason s'envole et le nouveau arrive dans une
// couronne de rayons et d'étincelles d'or, le compteur de division bascule avec
// sa piste « Avant → Après », les gemmes de division s'allument — puis la
// carte royale du verdict détaille le classement, l'XP et les gains.
//
// Tout a DÉJÀ été versé par le serveur à la clôture (migration 376) : cet
// écran ne décide de rien. « Continuer » fait voler les gains vers le bandeau
// (le geste de Clash Royale), dit au serveur que le bilan est vu, et éteint la
// pastille de l'onglet.
// -----------------------------------------------------------------------------

const sAbonner = () => () => {}

const MOMENT_EVENEMENT_MS = 1100
const MOMENT_GAINS_MS = 1850
const BRAS = Array.from({ length: 12 }, (_, i) => i * 30)
const DIVISIONS_ROMAINES = ['IV', 'III', 'II', 'I'] as const

export default function BilanSemaine({ bilan, onFini }: { bilan: BilanLigue; onFini: () => void }) {
  const [open, setOpen] = useState(true)
  const { monte, etat, onAnimationEnd } = useSortieAnimee(open)
  const scene = useRef<HTMLDivElement>(null)
  const bouton = useRef<HTMLButtonElement>(null)
  useDialogFocus(scene, open)
  const { celebrer } = useRecompenses()
  const client = useSyncExternalStore(sAbonner, () => true, () => false)

  const recit = recitBilan(bilan)
  const avant = echelon(bilan.echelonAvant)
  const apres = echelon(bilan.echelonApres)
  const lignes = lignesGainsBilan(bilan)
  const deuxBlasons = avant.index !== apres.index

  // Le son suit l'image : l'événement à 1,1 s, les gemmes quand elles tombent.
  useEffect(() => {
    const minuteurs = [
      window.setTimeout(() => {
        if (recit.mouvement === 'promu') {
          if (recit.nouveauRang) sfx.complete()
          else sfx.levelUp()
        } else if (recit.mouvement === 'maintenu') sfx.dayComplete()
      }, MOMENT_EVENEMENT_MS),
      window.setTimeout(() => {
        if (lignes.some((l) => l.unite === 'gemme' && l.montant > 0)) sfx.coin()
      }, MOMENT_GAINS_MS),
    ]
    return () => minuteurs.forEach((id) => window.clearTimeout(id))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!monte) onFini()
  }, [monte, onFini])

  const continuer = () => {
    const gains: Gain[] = [
      { unite: 'gemme', montant: lignes.filter((l) => l.unite === 'gemme').reduce((t, l) => t + l.montant, 0) },
      { unite: 'xp', montant: lignes.filter((l) => l.unite === 'xp').reduce((t, l) => t + l.montant, 0) },
    ].filter((g): g is Gain => g.montant > 0)
    celebrer(gains, origineUnique(bouton.current, gains))
    annoncerBilanLigue(false)
    void marquerBilanVu(bilan.semaine)
    setOpen(false)
  }

  if (!monte || !client) return null

  const promu = recit.mouvement === 'promu'
  const sens = recit.mouvement === 'relegue' ? 'bas' : 'haut'
  const surPodium = bilan.rang >= 1 && bilan.rang <= 3

  return createPortal(
    <div
      data-etat={etat}
      data-mouvement={recit.mouvement}
      onAnimationEnd={onAnimationEnd}
      className={s.voile}
    >
      <div className={s.projecteur} aria-hidden="true" />
      {promu ? (
        <div className={s.confettis}>
          <ConfettiRain />
        </div>
      ) : null}

      <div
        ref={scene}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bilan-titre"
        aria-describedby="bilan-phrase"
        className={cn(s.scene, 'outline-none')}
      >
        <p className={s.surtitre}>
          <Sparkles className="size-3.5 text-highlight" strokeWidth={2.6} aria-hidden="true" />
          Fin de la semaine
          <Sparkles className="size-3.5 text-highlight" strokeWidth={2.6} aria-hidden="true" />
        </p>

        {/* LE BLASON DE DIVISION : chaque division (IV → I) a son blason illustré. */}
        <div className={cn(s.embleme, recit.nouveauRang && s.rang)} aria-hidden="true">
          <span className={s.halo} />
          {promu ? (
            <>
              <span className={s.rayonsCadre}>
                <span className={cn(s.rayons, 'block')} />
              </span>
              <span className={s.onde} />
              <span className={cn(s.onde, s.onde2)} />
              {BRAS.map((angle, i) => (
                <span key={angle} className={s.bras} style={{ transform: `rotate(${angle}deg)` }}>
                  <i className={s.etincelle} data-loin={i % 2} />
                </span>
              ))}
            </>
          ) : null}
          <span className={s.socleBlason} />
          {deuxBlasons ? (
            <>
              <Blason e={avant} className={promu ? s.avant : s.avantBas} />
              <Blason e={apres} className={promu ? s.apres : s.apresDoux} />
            </>
          ) : (
            <Blason e={apres} className={s[recit.mouvement]} />
          )}
        </div>

        {/* LE NOM DE LA DIVISION + LES 4 GEMMES DE DIVISION + LE PASSAGE AVANT → APRÈS */}
        <div className={s.blocDivision}>
          <div className={s.division} data-sens={sens}>
            {avant.nom === apres.nom ? (
              <span className={cn(s.nom, promu && s.nomOr)}>{apres.nom}</span>
            ) : (
              <>
                <span aria-hidden="true" className={cn(s.nom, s.nomAvant)}>
                  {avant.nom}
                </span>
                <span className={cn(s.nom, s.nomApres, promu && s.nomOr)}>{apres.nom}</span>
              </>
            )}
          </div>

          <PointsDeDivision avant={avant} apres={apres} />

          {avant.nom !== apres.nom ? (
            <div className={s.passageDivision} aria-hidden="true">
              <span className={s.pastilleAvant}>{avant.nom}</span>
              <span className={s.pistePassage}>
                <i className={cn(!promu && s.pistePassageRelegue)} />
              </span>
              <span className={cn(s.pastilleApres, promu && s.pastilleApresOr)}>
                <ArrowRight className="size-3.5" strokeWidth={3} />
                {apres.nom}
              </span>
            </div>
          ) : null}
        </div>

        {/* LA CARTE ROYALE DU VERDICT : ruban d'or, récit, place + XP, et gains */}
        <div className={cn(s.carteVerdict, promu && s.carteVerdictOr)}>
          {promu ? (
            <div className={s.rubanVerdict} aria-hidden="true">
              <RubanOr ondule taille="moyen">
                {recit.nouveauRang ? 'Nouveau rang !' : 'Division supérieure !'}
              </RubanOr>
            </div>
          ) : null}

          <h2 id="bilan-titre" className={cn(s.titre, promu && s.titreOr)}>
            {recit.titre}
          </h2>
          <p id="bilan-phrase" className={s.phrase}>
            {recit.phrase}
          </p>

          <div className={s.statsSemaine}>
            <span className={cn(s.statPilule, surPodium && s.statPodium)} aria-hidden="true">
              {surPodium ? (
                <Crown className="size-4 text-highlight" strokeWidth={2.5} />
              ) : (
                <Trophy className="size-4 text-highlight" strokeWidth={2.4} />
              )}
              {ordinal(bilan.rang)} sur {bilan.taille}
            </span>
            <p className={s.xp}>
              <XpIcon className="size-4" />
              {nombreFr(bilan.xp)} XP gagnés
            </p>
          </div>

          {lignes.length > 0 ? (
            <ul className={s.gains} aria-label="Ce que la semaine t’a rapporté">
              {lignes.map((l, i) => (
                <li key={l.cle} className={s.gain} style={{ '--i': i } as React.CSSProperties}>
                  <span className={s.gainLibelle}>
                    <span className={s.gainPuce} aria-hidden="true">
                      {l.unite === 'gemme' ? (
                        <CristalIcon className="size-4" />
                      ) : (
                        <XpIcon className="size-4" />
                      )}
                    </span>
                    <span>{l.libelle}</span>
                  </span>
                  <span className={s.montant}>
                    +{nombreFr(l.montant)}
                    {l.unite === 'gemme' ? (
                      <CristalIcon className="-my-1 size-5" />
                    ) : (
                      <>
                        <XpIcon className="size-4" />
                        <span className="sr-only">XP</span>
                      </>
                    )}
                    {l.unite === 'gemme' ? <span className="sr-only">gemmes</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div
          className={s.suite}
          style={{ '--retard-bouton': `${1650 + lignes.length * 120}ms` } as React.CSSProperties}
        >
          <Button
            ref={bouton}
            type="button"
            size="xl"
            shine={promu}
            className={cn('w-full', promu && 'olympe-gold olympe-press border-0 text-base font-extrabold')}
            onClick={continuer}
          >
            Continuer
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function Blason({ e, className }: { e: Echelon; className?: string }) {
  return (
    <Image
      src={blasonDeRang(e.rang.id, e.division)}
      alt=""
      width={320}
      height={320}
      loading="eager"
      unoptimized
      className={cn(s.blason, className)}
    />
  )
}

/**
 * Les quatre gemmes de la division (IV → I, de gauche à droite) : autant de
 * gemmes allumées que de divisions franchies dans le rang. La gemme gagnée
 * s'allume en éclatant, la gemme perdue s'éteint ; un nouveau rang rallume sa
 * rangée depuis le début. Rien au sommet (Maître n'a pas de division).
 */
function PointsDeDivision({ avant, apres }: { avant: Echelon; apres: Echelon }) {
  if (apres.division === null) return null
  const allumes = (e: Echelon) => (e.division === null ? 4 : 5 - e.division)
  const nApres = allumes(apres)
  const memeRang = avant.rang.id === apres.rang.id
  const nAvant = memeRang ? allumes(avant) : 0
  return (
    <div className={cn(s.pips, !memeRang && s.pipsNeufs)} aria-hidden="true">
      {DIVISIONS_ROMAINES.map((romain, i) => {
        const allume = i < nApres
        const courant = i === nApres - 1
        const nouveau = memeRang && allume && i >= nAvant
        const perdu = memeRang && !allume && i < nAvant
        return (
          <span
            key={romain}
            className={cn(
              s.pip,
              allume && s.pipActif,
              courant && s.pipCourant,
              nouveau && s.pipNouveau,
              perdu && s.pipPerdu,
            )}
            style={{ '--i': i } as React.CSSProperties}
          >
            {allume || perdu ? <span className={s.lumiere} /> : null}
            <span className={s.pipTexte}>{romain}</span>
          </span>
        )
      })}
    </div>
  )
}
