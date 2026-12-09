import Image from 'next/image'
import { Bike, Bus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { imageJeu } from '@/lib/jeux/primaire/images'
import { PEINTURES } from '@/lib/jeux/primaire/couleurs'
import type { Carte } from '@/lib/jeux/primaire/types'
import s from './Primaire.module.css'

/** Une carte, quel que soit ce qu'elle montre. */
export function VueCarte({ carte, taille = 96, className }: { carte: Carte; taille?: number; className?: string }) {
  const src = carte.image ? imageJeu(carte.image) : null
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={256}
        height={256}
        sizes={`${taille * 2}px`}
        draggable={false}
        className={cn('object-contain', className)}
        style={{ width: taille, height: taille }}
      />
    )
  }
  if (carte.panneau) return <Panneau id={carte.panneau} taille={taille} />
  if (carte.couleur) return <Tache couleur={carte.couleur} taille={taille} />
  return <Etoiles texte={carte.texte ?? ''} />
}

/** Le groupe entre **étoiles** est celui qu'on regarde. */
export function Etoiles({ texte }: { texte: string }) {
  return (
    <span>
      {texte.split(/(\*\*.+?\*\*)/).map((m, i) =>
        m.startsWith('**') ? (
          <strong key={i} className="rounded-lg bg-highlight/35 px-1 font-extrabold">
            {m.slice(2, -2)}
          </strong>
        ) : (
          m
        ),
      )}
    </span>
  )
}

/** La teinte d'un pot ou d'un mélange. */
function teinte(couleur: string): string {
  return (PEINTURES as Record<string, { vue: string }>)[couleur]?.vue ?? couleur
}

/** Une tache de peinture. */
export function Tache({ couleur, taille = 96 }: { couleur: string; taille?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={taille} height={taille} aria-hidden="true">
      <path
        d="M50 6c14-3 20 8 30 10 12 3 16 16 12 26-3 8 4 14 1 24-4 13-17 12-25 18-9 7-14 12-26 8-10-3-14-9-24-13C6 74 4 62 8 52c3-8-2-16 3-25 5-10 16-8 23-13 5-3 9-7 16-8z"
        fill={teinte(couleur)}
        className={s.cerne}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M26 34c4-8 10-11 17-12" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
    </svg>
  )
}

/** Un pot de peinture. */
export function Pot({ couleur }: { couleur: string }) {
  return (
    <svg viewBox="0 0 80 84" className="h-auto w-full" aria-hidden="true">
      <path d="M14 26h52l-5 48c0 4-9 7-21 7s-21-3-21-7z" className={cn(s.metal, s.cerne)} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="40" cy="26" rx="27" ry="10" fill={teinte(couleur)} className={s.cerne} strokeWidth="4" />
      <path
        d="M24 30c0 8 1 22 5 22s3-10 6-10 3 20 7 20 3-26 7-26 4 8 7 2"
        fill={teinte(couleur)}
        className={s.cerne}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="23" rx="9" ry="3" fill="white" opacity="0.55" />
    </svg>
  )
}

/** Une pièce ou un billet, en centimes. */
export function Argent({ valeur, petit = false }: { valeur: number; petit?: boolean }) {
  const enEuros = valeur >= 100
  const texte = enEuros ? `${valeur / 100} €` : `${valeur} c`
  if (valeur >= 500) {
    return (
      <svg viewBox="0 0 92 52" width={petit ? 60 : 84} aria-hidden="true">
        <rect x="2" y="2" width="88" height="48" rx="7" className={cn(s.cerne, s[`billet${valeur / 100}`])} strokeWidth="4" />
        <rect x="9" y="9" width="74" height="34" rx="3" fill="none" stroke="white" strokeWidth="2" opacity="0.7" />
        <text x="46" y="34" textAnchor="middle" className={s.valeur} fontSize="23">
          {texte}
        </text>
      </svg>
    )
  }
  const r = enEuros ? 27 : valeur >= 50 ? 26 : valeur >= 20 ? 24 : valeur >= 10 ? 22 : 20
  return (
    <svg viewBox="0 0 60 60" width={petit ? 40 : 60} aria-hidden="true">
      <circle
        cx="30"
        cy="30"
        r={r}
        className={cn(s.cerne, valeur <= 5 ? s.cuivre : valeur === 200 ? s.argent : s.laiton)}
        strokeWidth="4"
      />
      {enEuros ? <circle cx="30" cy="30" r={r - 8} className={valeur === 200 ? s.laiton : s.argent} /> : null}
      <text x="30" y="36" textAnchor="middle" className={s.valeur} fontSize="17">
        {texte}
      </text>
    </svg>
  )
}

// ---------------------------------------------------------------- panneaux

const Rond = ({ fond, bord }: { fond: string; bord?: string }) => (
  <circle cx="50" cy="50" r={bord ? 41 : 46} className={cn(fond, bord)} strokeWidth={bord ? 11 : 0} />
)
const Triangle = () => <path d="M50 12 92 85H8z" className={cn(s.blanc, s.bordRouge)} strokeWidth="11" strokeLinejoin="round" />
const Carre = () => <rect x="5" y="5" width="90" height="90" rx="10" className={s.bleu} />
const Barre = () => <path d="M22 22 78 78" className={s.bordRouge} strokeWidth="9" strokeLinecap="round" />
const Lettre = ({ children, y = 74, taille = 66 }: { children: string; y?: number; taille?: number }) => (
  <text x="50" y={y} textAnchor="middle" fontSize={taille} className={s.lettreBlanche}>
    {children}
  </text>
)

/** Un bonhomme qui marche, dessiné d'un trait. */
const Marcheur = ({ x = 50, y = 50, k = 1, className }: { x?: number; y?: number; k?: number; className: string }) => (
  <g
    transform={`translate(${x} ${y}) scale(${k})`}
    className={className}
    fill="none"
    strokeWidth="7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="2" cy="-25" r="4.5" fill="currentColor" strokeWidth="4" />
    <path d="M1-14v16l-10 22M1 2l9 8 2 14M1-13l-10 9M1-13l12 9" />
  </g>
)
const Debout = ({ className }: { className: string }) => (
  <g className={className} fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="26" r="6" fill="currentColor" />
    <path d="M50 40v20M36 42h28M36 42v16M64 42v16M44 60v22M56 60v22" />
  </g>
)
const Feu = ({ allume }: { allume: 0 | 1 | 2 }) => (
  <>
    <rect x="28" y="4" width="44" height="92" rx="14" className={s.nuit} />
    {[s.rouge, s.orange, s.vert].map((c, i) => (
      <circle key={i} cx="50" cy={22 + i * 28} r="11.5" className={i === allume ? c : s.eteint} />
    ))}
  </>
)
const Bonhomme = ({ vert }: { vert: boolean }) => (
  <>
    <rect x="18" y="4" width="64" height="92" rx="14" className={s.nuit} />
    {vert ? <Marcheur y={54} k={1.15} className={s.traitVert} /> : <Debout className={s.traitRouge} />}
  </>
)
const Fleche = ({ d }: { d: string }) => (
  <path d={d} className={s.traitBlanc} fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
)

const PANNEAUX: Record<string, React.ReactNode> = {
  'bonhomme-vert': <Bonhomme vert />,
  'bonhomme-rouge': <Bonhomme vert={false} />,
  'feu-rouge': <Feu allume={0} />,
  'feu-orange': <Feu allume={1} />,
  'feu-vert': <Feu allume={2} />,
  'passage-pieton': (
    <>
      <Carre />
      <path d="M50 14 86 82H14z" className={s.blanc} />
      <Marcheur y={56} k={0.66} className={s.traitNuit} />
      <path d="M28 77h9M45 77h9M62 77h9" className={s.traitNuit} strokeWidth="5" />
    </>
  ),
  stop: (
    <>
      <path d="M32 5h36l27 27v36L68 95H32L5 68V32z" className={s.rouge} />
      <path d="M34 10h32l24 24v32L66 90H34L10 66V34z" fill="none" className={s.traitBlanc} strokeWidth="3" />
      <Lettre taille={27} y={60}>
        STOP
      </Lettre>
    </>
  ),
  'interdit-pieton': (
    <>
      <Rond fond={s.blanc} bord={s.bordRouge} />
      <Marcheur y={52} k={0.85} className={s.traitNuit} />
      <Barre />
    </>
  ),
  'interdit-velo': (
    <>
      <Rond fond={s.blanc} bord={s.bordRouge} />
      <Bike x="27" y="27" width="46" height="46" className={s.picto} />
    </>
  ),
  'piste-cyclable': (
    <>
      <Rond fond={s.bleu} />
      <Bike x="22" y="22" width="56" height="56" className={s.pictoBlanc} />
    </>
  ),
  'arret-bus': (
    <>
      <Carre />
      <rect x="18" y="18" width="64" height="64" rx="6" className={s.blanc} />
      <Bus x="25" y="25" width="50" height="50" className={s.picto} />
    </>
  ),
  'danger-enfants': (
    <>
      <Triangle />
      <Marcheur x={40} y={62} k={0.58} className={s.traitNuit} />
      <Marcheur x={60} y={67} k={0.44} className={s.traitNuit} />
    </>
  ),
  'danger-velo': (
    <>
      <Triangle />
      <Bike x="31" y="42" width="38" height="38" className={s.picto} />
    </>
  ),
  'danger-feux': (
    <>
      <Triangle />
      <rect x="42" y="36" width="16" height="42" rx="6" className={s.nuit} />
      <circle cx="50" cy="44" r="4.5" className={s.rouge} />
      <circle cx="50" cy="57" r="4.5" className={s.orange} />
      <circle cx="50" cy="70" r="4.5" className={s.vert} />
    </>
  ),
  danger: (
    <>
      <Triangle />
      <path d="M50 38v22" className={s.traitNuit} strokeWidth="9" strokeLinecap="round" />
      <circle cx="50" cy="74" r="5" className={s.nuit} />
    </>
  ),
  glissant: (
    <>
      <Triangle />
      <rect x="40" y="42" width="20" height="16" rx="5" className={s.nuit} />
      <path d="M42 64c-6 6 4 8-4 16M58 64c-6 6 4 8-4 16" className={s.traitNuit} fill="none" strokeWidth="4.5" strokeLinecap="round" />
    </>
  ),
  'double-sens': (
    <>
      <Triangle />
      <path
        d="M41 76V46m-6 8 6-8 6 8M60 44v30m-6-8 6 8 6-8"
        className={s.traitNuit}
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  parking: (
    <>
      <Carre />
      <Lettre>P</Lettre>
    </>
  ),
  hopital: (
    <>
      <Carre />
      <Lettre>H</Lettre>
    </>
  ),
  'sens-interdit': (
    <>
      <Rond fond={s.rouge} />
      <rect x="18" y="40" width="64" height="20" rx="3" className={s.blanc} />
    </>
  ),
  cedez: <path d="M50 90 8 15h84z" className={cn(s.blanc, s.bordRouge)} strokeWidth="12" strokeLinejoin="round" />,
  'vitesse-30': (
    <>
      <Rond fond={s.blanc} bord={s.bordRouge} />
      <text x="50" y="65" textAnchor="middle" fontSize="42" className={s.lettreNuit}>
        30
      </text>
    </>
  ),
  'aire-pietonne': (
    <>
      <Carre />
      <Marcheur x={38} y={48} k={0.95} className={s.traitBlanc} />
      <Marcheur x={68} y={60} k={0.62} className={s.traitBlanc} />
    </>
  ),
  priorite: (
    <>
      <path d="M50 4 96 50 50 96 4 50z" className={cn(s.blanc, s.traitNuit)} strokeWidth="3" strokeLinejoin="round" />
      <path d="M50 20 80 50 50 80 20 50z" className={s.jaune} />
    </>
  ),
  'tourne-droite': (
    <>
      <Rond fond={s.bleu} />
      <Fleche d="M34 76V52q0-12 12-12h24m-14-14 14 14-14 14" />
    </>
  ),
  'sens-unique': (
    <>
      <Carre />
      <Fleche d="M50 80V22M30 42l20-20 20 20" />
    </>
  ),
  interdit: <Rond fond={s.blanc} bord={s.bordRouge} />,
}

/** Les panneaux dessinés : le test vérifie que chacun de la banque y est. */
export const PANNEAUX_DESSINES = Object.keys(PANNEAUX)

export function Panneau({ id, taille = 96 }: { id: string; taille?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={taille} height={taille} aria-hidden="true">
      {PANNEAUX[id] ?? null}
    </svg>
  )
}
