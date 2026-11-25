'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { sfx } from '@/lib/sounds'
import { herosEleve, herosSceneSrc, type HerosKey } from '@/lib/heros/eleves'
import { BAREME_HEROS, nomElevation } from '@/lib/profondeur/heros'
import s from './profondeur.module.css'

/**
 * LA CÉRÉMONIE D'ÉLÉVATION (25/11/2026) — le moment où dix niveaux de travail
 * deviennent un rang. Plein écran : les rayons tournent derrière le héros, le
 * nom du rang tombe sous le sceau animé de l'école, le nouveau plafond s'annonce. Tout en `transform` et
 * `opacity` (règle des animations en continu).
 */
export default function CeremonieElevation({
  heros,
  elevation,
  onFermer,
}: {
  heros: HerosKey
  /** Le rang ATTEINT (1 = Initié … 5 = Grand maître). */
  elevation: number
  onFermer: () => void
}) {
  const fiche = herosEleve(heros)
  const plafond = Math.min(BAREME_HEROS.niveauMax, (elevation + 1) * BAREME_HEROS.niveauxParElevation)
  return (
    <div className={s.ceremonie} role="dialog" aria-modal="true" aria-label={`${fiche.titre} devient ${nomElevation(elevation)}`}>
      {/* Le décor du héros lui-même, assombri : pas d’aplat violet derrière une scène de jeu. */}
      <Image src={herosSceneSrc(heros)} alt="" width={540} height={960} className={s.ceremonieDecor} style={{ objectPosition: fiche.cadrageScene }} />
      <div className={s.ceremonieRayons} aria-hidden="true" />
      <div className={s.ceremonieHalo} aria-hidden="true" />
      <div className={s.ceremoniePortrait}>
        <Image src={herosSceneSrc(heros)} alt="" width={540} height={960} style={{ objectPosition: fiche.cadrageScene }} />
      </div>
      <div className={s.ceremonieTexte}>
        {/* LE SCEAU DE HAUTECIME, ANIMÉ (Higgsfield FLUX 3 Video, la même image
            au début et à la fin : la boucle se referme) — l'éclat court sur
            l'or, des étincelles naissent autour. En <img> nu : l'optimiseur
            de next/image figerait un WebP animé. Mouvement réduit : l'image fixe. */}
        <picture className={s.ceremonieSceau}>
          <source media="(prefers-reduced-motion: reduce)" srcSet="/images/profondeur/sceau-anime-fixe.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/profondeur/sceau-anime.webp" alt="" width={192} height={192} />
        </picture>
        <p className="text-xs font-extrabold tracking-widest text-highlight uppercase">Élévation</p>
        <h2 className={s.ceremonieRang}>{nomElevation(elevation)}</h2>
        <p className="text-sm font-bold opacity-90">
          {fiche.titre} peut maintenant monter jusqu’au niveau {plafond}.
        </p>
        <ul className={s.ceremonieEtoiles} aria-label={`Rang ${elevation} sur 5`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <li key={n} data-pleine={n <= elevation} style={{ animationDelay: `${0.5 + n * 0.12}s` }} />
          ))}
        </ul>
      </div>
      <Button
        size="xl"
        shine
        className={s.ceremonieBouton}
        autoFocus
        onClick={() => {
          sfx.tap()
          onFermer()
        }}
      >
        Continuer
      </Button>
    </div>
  )
}
