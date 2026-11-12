'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import coffrePalier from '@/public/images/niveau/coffre-palier-ferme.webp'
import blasonNiveau from '@/public/images/moi/banniere/blason-niveau.webp'
import ConfettiRain from '@/components/ConfettiRain'
import { Button } from '@/components/ui/button'
import XpIcon from '@/components/ui/XpIcon'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import RubanOr from '@/components/recompenses/RubanOr'
import { CoffresPalier } from '@/components/niveau/CoffrePalier'
import RecompensesNiveau from '@/components/niveau/RecompensesNiveau'
import type { OuverturePalier } from '@/app/niveau-actions'
import { gainsDuPassage } from '@/lib/niveau-recompenses'
import { estPalier, gemmesPalier, niveauxAFeter, paliersAOuvrir, prochainPalier } from '@/lib/niveaux'
import { buzz, sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import s from './FeteNiveau.module.css'

export { CoffresPalier } from '@/components/niveau/CoffrePalier'

// -----------------------------------------------------------------------------
// LA FÊTE DE NIVEAU (03/10/2026 ; refaite le 04/10/2026 ; REFAITE FAÇON « LEVEL
// UP » LE 25/10/2026, cadrage « le jeu vivant » § B : le niveau est un
// ÉVÉNEMENT, comme dans le jeu que Lucas a montré).
//
// Le navigateur retient le dernier niveau qu'il a FÊTÉ (localStorage) : quand
// le bandeau en affiche un plus haut — juste après que les éclairs d'une fin de
// partie y ont atterri —, l'écran entier devient la fête :
//   · le ruban d'or « Niveau 7 ! » se pose et ondule ;
//   · le BLASON ROYAL du niveau arrive en tournant et en grossissant, sur ses
//     rayons, une onde, une couronne d'étincelles ;
//   · « avant → après » : Niv. 6, la barre qui se remplit, Niv. 7 ;
//   · les RÉCOMPENSES (29/10/2026, Lucas : « on ne voit pas les récompenses du
//     gain de niveau ») : une carte par gain — l'écran ouvert (avec son bouton
//     « Découvrir »), le cadre de la photo, le nouveau titre
//     (lib/niveau-recompenses) ;
//   · le coffre de palier à ouvrir (tous les 5 niveaux : la pluie de gemmes,
//     puis le ruban de récompenses), ou la distance au prochain.
// -----------------------------------------------------------------------------

const CLE_VU = 'studuel-niveau-fete'
const abonnes = new Set<() => void>()

/** Les douze bras des étincelles, en degrés : un tous les 30°. */
const BRAS = Array.from({ length: 12 }, (_, i) => i * 30)

function lireVu(): string {
  try {
    return localStorage.getItem(CLE_VU) ?? ''
  } catch {
    return ''
  }
}

function ecrireVu(niveau: number): void {
  try {
    localStorage.setItem(CLE_VU, String(niveau))
  } catch {
    // stockage indisponible : la fête pourra se rejouer, rien de plus
  }
  for (const f of abonnes) f()
}

function abonnerRien(): () => void {
  return () => {}
}

function abonner(f: () => void): () => void {
  abonnes.add(f)
  return () => abonnes.delete(f)
}

/** L'XP du niveau, telle que le bandeau la lit (TopHud → XpHud). */
export type XpDuNiveau = { actuel: number; plancher: number; prochain: number | null }

export default function FeteNiveau({
  level,
  paliersOuverts,
  xp = null,
}: {
  level: number
  paliersOuverts: number[]
  xp?: XpDuNiveau | null
}) {
  const brut = useSyncExternalStore(abonner, lireVu, () => 'serveur')
  const vu = brut === '' ? null : Number(brut)

  useEffect(() => {
    if (brut === '') ecrireVu(level)
  }, [brut, level])

  const fete = brut === 'serveur' ? [] : niveauxAFeter(vu, level)
  if (fete.length === 0) return null

  return (
    <FeteNiveauScene
      level={level}
      depuis={fete[0] - 1}
      paliersOuverts={paliersOuverts}
      xp={xp}
      onFermer={() => ecrireVu(level)}
    />
  )
}

export function FeteNiveauScene({
  level,
  depuis,
  paliersOuverts,
  xp,
  onFermer,
  ouvrirPalier,
}: {
  level: number
  depuis: number
  paliersOuverts: number[]
  xp: XpDuNiveau | null
  onFermer: () => void
  /** L'ouverture d'un coffre de palier — l'aperçu `/dev/niveau` en passe une fausse. */
  ouvrirPalier?: (palier: number) => Promise<OuverturePalier>
}) {
  const bouton = useRef<HTMLButtonElement>(null)
  const sauts = level - depuis
  const auNavigateur = useSyncExternalStore(abonnerRien, () => true, () => false)

  useEffect(() => {
    const t = setTimeout(() => {
      sfx.levelUp()
      buzz(true, 5)
    }, 300)
    bouton.current?.focus({ preventScroll: true })
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFermer()
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [onFermer])

  if (!auNavigateur) return null

  const palierAtteint = paliersAOuvrir(level, paliersOuverts).length > 0
  const suivant = prochainPalier(level)
  const part =
    xp && xp.prochain !== null && xp.prochain > xp.plancher
      ? Math.min(1, Math.max(0, (xp.actuel - xp.plancher) / (xp.prochain - xp.plancher)))
      : 0
  const reste = xp && xp.prochain !== null ? Math.max(0, xp.prochain - xp.actuel) : null
  const gains = gainsDuPassage(depuis, level)

  return createPortal(
    <div className={s.voile} role="dialog" aria-modal="true" aria-label={`Niveau ${level} atteint`}>
      <div className={s.lumiere} aria-hidden="true" />
      <div className={s.confettis}>
        <ConfettiRain />
      </div>

      <div className={s.scene}>
        <p className={s.surtitre} aria-hidden="true">
          <Sparkles className="size-3.5 text-highlight" strokeWidth={2.6} />
          Niveau supérieur
          <Sparkles className="size-3.5 text-highlight" strokeWidth={2.6} />
        </p>

        <div className={s.ruban}>
          <RubanOr ondule>{sauts > 1 ? `+${sauts} niveaux !` : `Niveau ${level} !`}</RubanOr>
        </div>
        <h2 className="sr-only">Niveau {level} atteint</h2>

        {/* LE BLASON ROYAL DU NIVEAU : il arrive en tournant et en grossissant, sur ses rayons. */}
        <div className={s.embleme} aria-hidden="true">
          <div className={s.halo} />
          <div className={s.rayonsCadre}>
            <div className={s.rayons} />
          </div>
          <div className={s.onde} />
          <div className={`${s.onde} ${s.onde2}`} />
          {BRAS.map((angle, i) => (
            <div key={angle} className={s.bras} style={{ transform: `rotate(${angle}deg)` }}>
              <span className={s.etincelle} data-loin={i % 2} />
            </div>
          ))}
          <div className={s.socleBlason} />
          <div className={s.medaille}>
            <Image
              src={blasonNiveau}
              alt=""
              width={240}
              height={288}
              loading="eager"
              unoptimized
              className={s.blasonImage}
            />
            <span className={s.chiffre}>{level}</span>
            <XpIcon className={s.fermoir} />
          </div>
        </div>

        {/* AVANT → APRÈS : l'ancien niveau, la barre qui se remplit, le nouveau. */}
        <p className={s.passage} aria-label={`Du niveau ${depuis} au niveau ${level}`}>
          <span className={s.avant}>Niv. {depuis}</span>
          <span className={s.piste} aria-hidden="true">
            <i />
          </span>
          <span className={s.apres}>Niv. {level}</span>
        </p>

        <RecompensesNiveau gains={gains} onDecouvrir={onFermer} />

        <div className={s.suite}>
          {palierAtteint ? (
            <CoffresPalier niveau={level} ouverts={paliersOuverts} sombre ouvrir={ouvrirPalier} />
          ) : (
            <div className={s.prochain}>
              <div className={s.prochainCoffreCadre} aria-hidden="true">
                <Image
                  src={coffrePalier}
                  alt=""
                  width={256}
                  height={256}
                  loading="eager"
                  unoptimized
                  className="size-12 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className={s.prochainTitre}>
                  Prochain coffre au <strong>niveau {suivant}</strong>
                  {estPalier(suivant) ? (
                    <span className={s.prochainGemmes}>
                      <CristalIcon className="size-3.5" />+{gemmesPalier(suivant)}
                    </span>
                  ) : null}
                </p>
                {reste !== null ? (
                  <>
                    <div className={s.barre} aria-hidden="true">
                      <i style={{ transform: `scaleX(${part})` }} />
                    </div>
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-white/80">
                      <XpIcon className="size-3.5 shrink-0" />
                      Encore {reste.toLocaleString('fr-FR')} XP pour le niveau {level + 1}
                    </p>
                  </>
                ) : null}
              </div>
            </div>
          )}

          <Button
            ref={bouton}
            size="xl"
            shine
            className={cn('w-full', !palierAtteint && 'olympe-gold olympe-press border-0 text-base font-extrabold')}
            onClick={onFermer}
          >
            Continuer
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
