'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { departs, frapper, jouer, taire } from '@/lib/jeux/primaire/instruments'
import { jugerRythme } from '@/lib/jeux/primaire/musique'
import type { MancheChoix, MancheRythme, MancheTri, Son } from '@/lib/jeux/primaire/types'
import { VueCarte } from './Dessins'
import { etatTuile, type Plateau } from './plateau'
import s from './Primaire.module.css'

/** Le gros bouton qui joue un son, et le joue une première fois tout seul. */
function BoutonSon({ son }: { son: Son }) {
  const [joue, setJoue] = useState(false)
  const fin = useRef(0)
  const lancer = () => {
    const ms = jouer(son)
    if (ms <= 0) return
    setJoue(true)
    window.clearTimeout(fin.current)
    fin.current = window.setTimeout(() => setJoue(false), ms)
  }
  useEffect(() => {
    const id = window.setTimeout(lancer, 450)
    return () => {
      window.clearTimeout(id)
      window.clearTimeout(fin.current)
      taire()
    }
    // Une manche, un son : le plateau se remonte à chaque manche.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <button
      type="button"
      onClick={lancer}
      className={cn(s.tuile, 'mx-auto mb-4 size-28 flex-col gap-1 rounded-full', joue && s.bat)}
    >
      <Volume2 className="size-11 text-primary" aria-hidden="true" />
      <span className="text-xs font-extrabold">Réécouter</span>
    </button>
  )
}

export function PlateauChoix({ manche, issue, onFini, sansVoix }: Plateau<MancheChoix> & { sansVoix: boolean }) {
  const [choisie, setChoisie] = useState<number | null>(null)
  const choisir = (i: number) => {
    if (issue || choisie !== null) return
    setChoisie(i)
    onFini(i === manche.bonne)
  }
  const n = manche.cartes.length
  const dessins = manche.cartes.every((c) => !c.texte)
  return (
    <div>
      {manche.son ? <BoutonSon son={manche.son} /> : null}
      {/* Sans voix sur l'appareil, le mot s'écrit : le jeu reste jouable. */}
      {manche.ecoute && (sansVoix || issue) ? (
        <p lang="en" className="font-heading mb-3 text-center text-2xl font-extrabold">
          {manche.ecoute}
        </p>
      ) : null}
      {manche.modele ? (
        <div className="font-heading mb-4 grid place-items-center text-center text-2xl font-extrabold text-balance">
          <VueCarte carte={manche.modele} taille={manche.modele.panneau ? 136 : 168} />
        </div>
      ) : null}
      <div
        className={cn(
          manche.affichage === 'images' && cn('grid gap-3', n === 3 ? 'grid-cols-3' : 'grid-cols-2'),
          manche.affichage === 'nombres' && 'grid grid-cols-2 gap-3',
          manche.affichage === 'liste' && cn('gap-3', n === 2 && !dessins ? 'grid grid-cols-1' : 'flex flex-col'),
          manche.affichage === 'phrase' && 'flex flex-wrap justify-center gap-2',
        )}
      >
        {manche.cartes.map((c, i) => (
          <button
            key={i}
            type="button"
            disabled={issue !== null}
            onClick={() => choisir(i)}
            aria-label={c.texte ? undefined : `Image ${i + 1}`}
            data-etat={etatTuile(issue, i === manche.bonne, i === choisie)}
            className={cn(
              s.tuile,
              'font-heading font-extrabold',
              manche.affichage === 'images' && 'py-3',
              manche.affichage === 'nombres' && 'min-h-20 px-2 text-2xl',
              manche.affichage === 'liste' && 'px-4 py-3 text-lg leading-snug',
              manche.affichage === 'phrase' && 'px-3 py-2 text-2xl',
            )}
          >
            <VueCarte carte={c} taille={n === 3 ? 84 : 112} />
          </button>
        ))}
      </div>
    </div>
  )
}

export function PlateauTri({ manche, issue, onFini }: Plateau<MancheTri>) {
  const reduit = useReducedMotion()
  const [choisi, setChoisi] = useState<number | null>(null)
  const [vise, setVise] = useState<number | null>(null)
  const ranger = (i: number) => {
    if (issue || choisi !== null) return
    setChoisi(i)
    onFini(i === manche.bonne)
  }
  // Le panier sous le doigt, même si l'étiquette est par-dessus.
  const sous = (p: { x: number; y: number }): number | null => {
    for (const el of document.elementsFromPoint(p.x - window.scrollX, p.y - window.scrollY)) {
      const panier = el.closest<HTMLElement>('[data-panier]')
      if (panier) return Number(panier.dataset.panier)
    }
    return null
  }
  const n = manche.paniers.length
  return (
    <div>
      <div className="relative z-10 mb-12 grid min-h-40 place-items-center">
        <motion.div
          drag={!issue}
          dragSnapToOrigin
          dragElastic={0.9}
          onDrag={(_, i) => setVise(sous(i.point))}
          onDragEnd={(_, i) => {
            const p = sous(i.point)
            setVise(null)
            if (p !== null) ranger(p)
          }}
          initial={reduit ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: choisi !== null ? 0.85 : 1, opacity: choisi !== null ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={cn(
            'grid cursor-grab touch-none place-items-center rounded-3xl border-2 border-border bg-card shadow-lg select-none active:cursor-grabbing',
            manche.carte.image
              ? 'size-40'
              : 'font-heading min-h-24 max-w-full px-6 py-4 text-center text-2xl font-extrabold text-balance',
          )}
        >
          <VueCarte carte={manche.carte} taille={128} className="pointer-events-none" />
        </motion.div>
      </div>
      <div className={cn('grid gap-3', n === 2 ? 'grid-cols-2' : n === 3 ? 'grid-cols-3' : 'grid-cols-2 gap-y-10')}>
        {manche.paniers.map((p, i) => (
          <button
            key={p}
            type="button"
            data-panier={i}
            data-vise={vise === i ? '' : undefined}
            data-etat={etatTuile(issue, i === manche.bonne, i === choisi)}
            disabled={issue !== null}
            onClick={() => ranger(i)}
            className={s.panier}
          >
            <span className={cn(s.etiquette, n > 2 ? 'text-sm' : 'text-lg')}>{p}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function PlateauRythme({ manche, issue, onFini, onGeste }: Plateau<MancheRythme>) {
  const attendu = departs(manche.son)
  const [coups, setCoups] = useState<number[]>([])
  const [rate, setRate] = useState(false)
  const essais = useRef(0)
  const attente = useRef(0)
  useEffect(() => () => window.clearTimeout(attente.current), [])

  const juger = (liste: number[]) => {
    if (jugerRythme(attendu, liste)) return onFini(true)
    essais.current += 1
    if (essais.current >= 2) return onFini(false)
    onGeste(false)
    setRate(true)
    setCoups([])
  }
  const taper = (a: number) => {
    if (issue) return
    if (coups.length === 0) taire()
    frapper('tambour')
    setRate(false)
    const liste = [...coups, a]
    setCoups(liste)
    window.clearTimeout(attente.current)
    // Un tambour battu sans fin se juge aussi.
    if (liste.length > attendu.length + 3) return juger(liste)
    // Le dernier coup rendu, ou un long silence : on écoute ce qui a été joué.
    attente.current = window.setTimeout(() => juger(liste), liste.length >= attendu.length ? 550 : 2400)
  }
  return (
    <div className="text-center">
      <BoutonSon son={manche.son} />
      <div className="mb-3 flex justify-center gap-2" aria-hidden="true">
        {attendu.map((_, i) => (
          <span
            key={i}
            className={cn('size-4 rounded-full border-2 border-primary/40', i < coups.length && 'border-primary bg-primary')}
          />
        ))}
      </div>
      <button
        type="button"
        aria-label="Taper sur le tambour"
        disabled={issue !== null}
        onPointerDown={(e) => taper(e.timeStamp)}
        onKeyDown={(e) => {
          if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) taper(e.timeStamp)
        }}
        className={cn(s.tuile, 'mx-auto size-48 touch-none rounded-full')}
      >
        <VueCarte carte={{ image: 'tambour' }} taille={140} className="pointer-events-none" />
      </button>
      <p className="mt-3 min-h-6 font-bold text-muted-foreground" role="status">
        {rate ? 'Pas tout à fait : réécoute, et recommence !' : ''}
      </p>
    </div>
  )
}
