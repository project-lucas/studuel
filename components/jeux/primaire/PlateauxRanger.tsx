'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { jugerDoigt, PLANCHES_PRIMAIRE } from '@/lib/jeux/primaire/planches'
import type { MancheMemory, MancheOrdre, MancheZone } from '@/lib/jeux/primaire/types'
import { VueCarte } from './Dessins'
import { useMinuterie } from './PlateauxPoser'
import type { Plateau } from './plateau'
import s from './Primaire.module.css'

// ------------------------------------------------------- la frise, la phrase

export function PlateauOrdre({ manche, issue, onFini, onGeste }: Plateau<MancheOrdre>) {
  const apres = useMinuterie()
  const [poses, setPoses] = useState<number[]>([])
  const [rejet, setRejet] = useState<number | null>(null)
  const erreurs = useRef(0)
  const mots = manche.affichage === 'mots'
  const n = manche.cartes.length
  const toucher = (i: number) => {
    if (issue || poses.includes(i)) return
    const attendu = manche.cartes[poses.length]
    // Deux étiquettes au même mot se valent.
    const juste = i === poses.length || (mots && manche.cartes[i].texte === attendu.texte)
    if (!juste) {
      erreurs.current += 1
      onGeste(false)
      setRejet(i)
      apres(() => setRejet(null), 350)
      return
    }
    const suite = [...poses, i]
    setPoses(suite)
    if (suite.length === n) onFini(erreurs.current <= (n > 2 ? 1 : 0))
    else onGeste(true)
  }
  const visibles = issue ? manche.cartes.map((_, i) => i) : poses
  const reste = manche.melange.filter((i) => !visibles.includes(i))
  return (
    <div>
      <ol
        className={cn(
          'mb-5 min-h-20 rounded-3xl border-2 border-dashed border-primary/40 bg-card/60 p-2',
          mots
            ? 'flex flex-wrap content-center justify-center gap-2'
            : cn('grid gap-2', n > 4 ? 'grid-cols-5' : n === 3 ? 'grid-cols-3' : 'grid-cols-4'),
        )}
      >
        {visibles.map((i, rang) => (
          <li
            key={i}
            className={cn(
              'jeu-monte rounded-2xl bg-card text-center shadow-sm',
              mots ? 'font-heading px-3 py-2 text-xl font-extrabold' : 'flex min-w-0 flex-col items-center p-1',
            )}
          >
            {mots ? (
              manche.cartes[i].texte
            ) : (
              <>
                <span className="grid min-h-14 max-w-full place-items-center text-[0.7rem] leading-tight font-extrabold break-words hyphens-auto [&>span]:inline-block [&>span]:first-letter:uppercase">
                  <VueCarte carte={manche.cartes[i]} taille={52} />
                </span>
                <span className="text-[0.7rem] leading-tight font-bold text-primary">
                  {manche.cartes[i].repere ?? rang + 1}
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
      <div className={mots ? 'flex flex-wrap justify-center gap-2' : cn('grid gap-3', n > 4 ? 'grid-cols-3' : 'grid-cols-2')}>
        {reste.map((i) => (
          <button
            key={i}
            type="button"
            disabled={issue !== null}
            onClick={() => toucher(i)}
            aria-label={manche.cartes[i].texte ?? `Image : ${manche.cartes[i].image ?? ''}`}
            data-etat={rejet === i ? 'rate' : undefined}
            className={cn(
              s.tuile,
              'font-heading font-extrabold',
              mots ? 'px-4 text-xl' : 'min-h-28 px-2 py-2 text-base leading-snug [&>span]:first-letter:uppercase [&>span]:inline-block',
              rejet === i && 'jeu-secousse',
            )}
          >
            <VueCarte carte={manche.cartes[i]} taille={96} />
          </button>
        ))}
      </div>
    </div>
  )
}

// ------------------------------------------------------ le corps et la carte

export function PlateauZone({ manche, issue, onFini }: Plateau<MancheZone>) {
  const planche = PLANCHES_PRIMAIRE[manche.planche]
  const cible = planche.cibles[manche.cible]
  const [doigt, setDoigt] = useState<readonly [number, number] | null>(null)
  const [x0, y0, w, h] = planche.vue
  // Une épingle de la même taille à l'écran, quelle que soit la planche.
  const k = (Math.max(w, h) / 360) * (w > h * 1.6 ? 0.7 : 1)
  const toucher = (e: React.PointerEvent<SVGSVGElement>) => {
    if (issue) return
    const m = e.currentTarget.getScreenCTM()
    if (!m) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    const verdict = jugerDoigt(manche.planche, manche.cible, p.x, p.y)
    // Un doigt posé à côté de tout n'est pas une réponse.
    if (verdict === 'vide') return
    setDoigt([p.x, p.y])
    onFini(verdict === 'bon')
  }
  return (
    <div className="overflow-hidden rounded-3xl border-2 border-border bg-card">
      <svg
        viewBox={`${x0} ${y0} ${w} ${h}`}
        role="img"
        aria-label={`Planche à toucher : ${manche.consigne}`}
        className="mx-auto block max-h-[48dvh] w-full cursor-pointer touch-manipulation select-none"
        onPointerUp={toucher}
      >
        <image href={planche.image} x={x0} y={y0} width={w} height={h} preserveAspectRatio="none" />
        {issue && doigt && issue !== 'bon' ? (
          <g transform={`translate(${doigt[0]} ${doigt[1]}) scale(${k})`} className="stroke-destructive" strokeWidth="5" strokeLinecap="round">
            <path d="M-9-9 9 9M9-9-9 9" />
          </g>
        ) : null}
        {issue && cible ? (
          <g transform={`translate(${cible.ancre[0]} ${cible.ancre[1]}) scale(${k})`}>
            <g className={s.epingle}>
              <path
                d="M0 0C-5-11-15-17-15-28a15 15 0 0 1 30 0C15-17 5-11 0 0z"
                className={cn('stroke-white', issue === 'bon' ? 'fill-success' : 'fill-primary')}
                strokeWidth="3"
              />
              <circle cy="-28" r="5.5" className="fill-white" />
            </g>
          </g>
        ) : null}
      </svg>
    </div>
  )
}

// ------------------------------------------------------------------ le Memory

export function PlateauMemory({ manche, issue, onFini, onGeste }: Plateau<MancheMemory>) {
  const apres = useMinuterie()
  const [ouvertes, setOuvertes] = useState<number[]>([])
  const [gagnees, setGagnees] = useState<number[]>([])
  const vues = useRef(new Set<number>())
  const erreurs = useRef(0)
  const occupe = useRef(false)
  const n = manche.melange.length

  const retourner = (c: number) => {
    if (issue || occupe.current || ouvertes.includes(c) || gagnees.includes(c)) return
    const suite = [...ouvertes, c]
    setOuvertes(suite)
    if (suite.length < 2) return onGeste(true)
    occupe.current = true
    const [a, b] = suite
    const paire = Math.floor(a / 2) === Math.floor(b / 2)
    // Se tromper sur deux cartes jamais vues, c'est de la malchance, pas un oubli.
    if (!paire && suite.some((x) => vues.current.has(x))) erreurs.current += 1
    for (const x of suite) vues.current.add(x)
    apres(
      () => {
        occupe.current = false
        setOuvertes([])
        if (!paire) return
        const tout = [...gagnees, a, b]
        setGagnees(tout)
        if (tout.length === n) onFini(erreurs.current <= manche.erreurs)
        else onGeste(true)
      },
      paire ? 450 : 1150,
    )
  }
  return (
    <div className={cn('mx-auto grid gap-2.5', n <= 6 ? 'max-w-80 grid-cols-3' : n <= 8 ? 'max-w-96 grid-cols-4' : 'grid-cols-4')}>
      {manche.melange.map((c, place) => {
        const p = manche.paires[Math.floor(c / 2)]
        const carte = c % 2 === 0 ? p.a : p.b
        const gagnee = gagnees.includes(c)
        const vue = gagnee || ouvertes.includes(c) || issue !== null
        const long = carte.texte?.length ?? 0
        return (
          <button
            key={c}
            type="button"
            className={s.retourne}
            data-vue={vue ? '' : undefined}
            data-gagne={gagnee ? '' : undefined}
            aria-label={vue ? `Carte ${place + 1} : ${carte.texte ?? carte.image ?? ''}` : `Carte ${place + 1}, cachée`}
            onClick={() => retourner(c)}
          >
            <span className={s.faces}>
              <span className={s.dos}>
                <Image src="/images/primaire/jeux/dos-carte.webp" alt="" fill sizes="110px" className="object-fill" draggable={false} />
              </span>
              <span className={s.face}>
                <span
                  className={cn(
                    'font-heading max-w-full text-center leading-tight font-extrabold break-words',
                    long > 9 ? 'text-xs' : long > 5 ? 'text-sm' : 'text-xl',
                  )}
                >
                  <VueCarte carte={carte} taille={62} />
                </span>
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
