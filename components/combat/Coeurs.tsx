import { useId } from 'react'
import { compteCoeurs, dernierCoeur, lectureCoeurs, pertes, remplissages, QUARTS_PAR_COEUR, type Coeurs } from '@/lib/combat/coeurs'
import { cn } from '@/lib/utils'
import s from './Coeurs.module.css'

/**
 * LA RANGÉE DE CŒURS — docs/CADRAGE-COMBAT-HEROS.md § 2.
 *
 * Chaque cœur est dessiné en SVG vectoriel net et lumineux (rubis éclatant +
 * reflet blanc sur un réceptacle lavande/ardoisé) complété d'une fine jauge de
 * PV façon Pokémon : le creux clair, le cœur plein ROGNÉ au nombre de quarts
 * qui restent, et, le temps d'un coup, le morceau perdu qui flashe puis
 * s'éteint. Un cœur vidé par le coup se BRISE : ses deux moitiés tombent en
 * tournant.
 *
 * Tout part en même temps que l'impact de l'attaque (`delaiMs`), par
 * animation CSS : la rangée affiche tout de suite son nouvel état, et le
 * morceau perdu, posé par-dessus, le cache jusqu'à l'impact. Transform et
 * opacité seulement ; la parité du coup (`perte.id`) rejoue l'animation.
 */
export default function RangeeCoeurs({
  coeurs,
  perte,
  delaiMs = 0,
  chiffre = false,
  taille = 'md',
  nom,
}: {
  coeurs: Coeurs
  /** Le dernier coup encaissé : sa clé et la rangée d'avant. */
  perte: { id: number; avant: Coeurs } | null
  /** Quand la perte se voit : à l'impact de l'attaque. */
  delaiMs?: number
  /** Écrire le compte (« 3½ ») à côté de la rangée. */
  chiffre?: boolean
  taille?: 'sm' | 'md'
  /** Qui perd ces cœurs (lecteur d'écran). */
  nom: string
}) {
  const uid = useId()
  const pleins = remplissages(coeurs)
  const { perdus, brises } = perte ? pertes(perte.avant, coeurs) : { perdus: [], brises: [] }
  const parite = perte ? (perte.id % 2 === 0 ? 'a' : 'b') : null
  const bat = dernierCoeur(coeurs)
  const maxQuarts = Math.max(1, coeurs.max * QUARTS_PAR_COEUR)
  const ratio = Math.max(0, Math.min(1, coeurs.quarts / maxQuarts))
  const etatBarre = ratio <= 0.25 ? 'critique' : ratio <= 0.5 ? 'moyen' : 'haut'

  return (
    <div
      className={s.rangee}
      data-taille={taille}
      data-bat={bat ? 'true' : undefined}
      role="meter"
      aria-label={`Cœurs de ${nom} : ${lectureCoeurs(coeurs)}`}
      aria-valuemin={0}
      aria-valuemax={coeurs.max * QUARTS_PAR_COEUR}
      aria-valuenow={coeurs.quarts}
      style={{ ['--delai' as string]: `${delaiMs}ms` }}
    >
      {/* Dégradé partagé par tous les cœurs pleins de la rangée. */}
      <svg width="0" height="0" className="sr-only" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-rubis`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="52%" stopColor="#f4254e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <linearGradient id={`${uid}-vide`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2dcf2" />
            <stop offset="100%" stopColor="#cbc2e6" />
          </linearGradient>
        </defs>
      </svg>

      <div className={s.coeursLigne}>
        {pleins.map((q, i) => {
          const perduIci = perdus[i] ?? 0
          const brise = brises.includes(i)
          const avant = q + perduIci
          return (
            <span key={i} className={cn(s.coeur, bat && q > 0 && s.battant)} aria-hidden="true">
              <span className={s.vide}>
                <CoeurVideSvg gradId={`${uid}-vide`} />
              </span>
              {q > 0 ? (
                <span className={s.plein} style={{ clipPath: rogne(0, q) }}>
                  <CoeurPleinSvg gradId={`${uid}-rubis`} />
                </span>
              ) : null}
              {parite && perduIci > 0 && !brise ? (
                <span
                  key={`p${perte?.id}`}
                  className={cn(s.plein, s.perdu, s[`perdu_${parite}`])}
                  style={{ clipPath: rogne(q, avant) }}
                >
                  <CoeurPleinSvg gradId={`${uid}-rubis`} flash />
                </span>
              ) : null}
              {parite && brise ? (
                <span key={`b${perte?.id}`} className={s.brisure}>
                  <span className={cn(s.plein, s.avantBrise, s[`avantBrise_${parite}`])} style={{ clipPath: rogne(0, avant) }}>
                    <CoeurPleinSvg gradId={`${uid}-rubis`} />
                  </span>
                  <span className={cn(s.moitie, s.gauche, s[`gauche_${parite}`])}>
                    <CoeurMoitieSvg cote="gauche" gradId={`${uid}-rubis`} />
                  </span>
                  <span className={cn(s.moitie, s.droite, s[`droite_${parite}`])}>
                    <CoeurMoitieSvg cote="droite" gradId={`${uid}-rubis`} />
                  </span>
                  <span className={cn(s.eclats, s[`eclats_${parite}`])} />
                </span>
              ) : null}
            </span>
          )
        })}
        {chiffre ? (
          <span className={cn(s.compte, 'font-heading font-extrabold tabular-nums')}>
            {compteCoeurs(coeurs)}
          </span>
        ) : null}
      </div>

      {/* Jauge PV façon Pokémon : verte, ambre sous 50 %, rouge sous 25 %. */}
      <span className={s.barrePv} data-etat={etatBarre} aria-hidden="true">
        <span className={s.barrePvEtiquette}>PV</span>
        <span className={s.barrePvPiste}>
          <span className={s.barrePvJauge} style={{ transform: `scaleX(${ratio})` }} />
        </span>
      </span>
    </div>
  )
}

const CHEMIN_COEUR =
  'M12 20.6C11.4 20.6 10.8 20.35 10.3 19.9C5.2 15.35 2 12.15 2 8.15C2 5.05 4.42 2.65 7.5 2.65C9.28 2.65 10.92 3.52 12 4.92C13.08 3.52 14.72 2.65 16.5 2.65C19.58 2.65 22 5.05 22 8.15C22 12.15 18.8 15.35 13.7 19.9C13.2 20.35 12.6 20.6 12 20.6Z'

function CoeurVideSvg({ gradId }: { gradId: string }) {
  return (
    <svg viewBox="0 0 24 23" className={s.svg} aria-hidden="true">
      <path
        d={CHEMIN_COEUR}
        fill={`url(#${gradId})`}
        stroke="#8d7fb3"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CoeurPleinSvg({ gradId, flash = false }: { gradId: string; flash?: boolean }) {
  return (
    <svg viewBox="0 0 24 23" className={s.svg} aria-hidden="true">
      <path
        d={CHEMIN_COEUR}
        fill={flash ? '#ffffff' : `url(#${gradId})`}
        stroke={flash ? '#fb7185' : '#881337'}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {!flash ? (
        <>
          <ellipse
            cx="7.3"
            cy="7.1"
            rx="2.3"
            ry="1.35"
            transform="rotate(-28 7.3 7.1)"
            fill="#ffffff"
            fillOpacity="0.65"
          />
          <circle cx="5.7" cy="9.7" r="0.8" fill="#ffffff" fillOpacity="0.45" />
        </>
      ) : null}
    </svg>
  )
}

function CoeurMoitieSvg({ cote, gradId }: { cote: 'gauche' | 'droite'; gradId: string }) {
  const clip = cote === 'gauche' ? 'polygon(0 0, 54% 0, 44% 50%, 56% 100%, 0 100%)' : 'polygon(54% 0, 100% 0, 100% 100%, 56% 100%, 44% 50%)'
  return (
    <svg viewBox="0 0 24 23" className={s.svg} style={{ clipPath: clip }} aria-hidden="true">
      <path
        d={CHEMIN_COEUR}
        fill={`url(#${gradId})`}
        stroke="#881337"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Le cœur rogné à droite : on garde de `de` à `a` quarts, comptés depuis la gauche. */
function rogne(de: number, a: number): string {
  const gauche = (de / QUARTS_PAR_COEUR) * 100
  const droite = 100 - (a / QUARTS_PAR_COEUR) * 100
  return `inset(0 ${droite}% 0 ${gauche}%)`
}
