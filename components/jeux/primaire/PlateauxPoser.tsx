'use client'

import { useEffect, useRef, useState } from 'react'
import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { euros } from '@/lib/jeux/primaire/outils'
import { gouttesPour, melange, PEINTURES } from '@/lib/jeux/primaire/couleurs'
import type { MancheCouleurs, MancheLettres, MancheMonnaie } from '@/lib/jeux/primaire/types'
import { Argent, Pot, Tache, VueCarte } from './Dessins'
import type { Plateau } from './plateau'
import s from './Primaire.module.css'

/** Des minuteries qui meurent avec le plateau. */
export function useMinuterie(): (f: () => void, ms: number) => void {
  const ids = useRef<number[]>([])
  useEffect(() => {
    const liste = ids.current
    return () => liste.forEach((i) => window.clearTimeout(i))
  }, [])
  return (f, ms) => {
    ids.current.push(window.setTimeout(f, ms))
  }
}

// --------------------------------------------------------------- la marchande

/** La somme en peu de pièces, pour la montrer à la correction. */
function appoint(cible: number, tiroir: readonly number[]): number[] {
  const sortie: number[] = []
  let reste = cible
  for (const v of [...tiroir].sort((a, b) => b - a)) {
    while (reste >= v) {
      sortie.push(v)
      reste -= v
    }
  }
  return sortie
}

export function PlateauMonnaie({ manche, issue, onFini, onGeste }: Plateau<MancheMonnaie>) {
  const [poses, setPoses] = useState<number[]>([])
  const [mot, setMot] = useState('')
  const essais = useRef(0)
  const total = poses.reduce((t, v) => t + v, 0)
  const rate = issue !== null && issue !== 'bon'
  const montres = rate ? appoint(manche.cible, manche.tiroir) : poses
  const payer = () => {
    if (total === manche.cible) return onFini(true)
    essais.current += 1
    if (essais.current >= 3) return onFini(false)
    onGeste(false)
    // L'aide vient avec l'erreur : le total s'écrit, et le sens où corriger.
    setMot(`Tu as posé ${euros(total)} : ${total > manche.cible ? 'c’est trop' : 'il en manque'}.`)
  }
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-end justify-center gap-4">
        {manche.articles.map((a, i) => (
          <span key={i} className="grid place-items-center">
            <VueCarte carte={{ image: a.image }} taille={manche.articles.length > 1 ? 80 : 104} />
            <span className="font-heading -mt-2 rounded-full bg-highlight px-3 py-0.5 text-lg font-extrabold text-foreground shadow-sm">
              {euros(a.prix)}
            </span>
          </span>
        ))}
        {manche.recu ? (
          <span className="grid place-items-center gap-1 text-sm font-bold text-muted-foreground">
            On te donne
            <span className="font-heading rounded-2xl border-2 border-border bg-card px-4 py-2 text-2xl font-extrabold text-foreground">
              {euros(manche.recu)}
            </span>
          </span>
        ) : null}
      </div>
      <div
        className={cn(
          'mb-2 flex min-h-24 flex-wrap content-center items-center justify-center gap-1.5 rounded-3xl border-2 border-dashed border-primary/40 bg-card/80 p-2',
          issue === 'bon' && 'border-success',
          rate && 'border-destructive',
        )}
        role="group"
        aria-label="Le comptoir"
      >
        {montres.length === 0 ? <span className="text-sm font-bold text-muted-foreground">Pose l’argent ici</span> : null}
        {montres.map((v, i) => (
          <button
            key={i}
            type="button"
            disabled={issue !== null}
            aria-label={`Reprendre ${euros(v)}`}
            onClick={() => {
              setPoses((l) => l.filter((_, k) => k !== i))
              setMot('')
            }}
            className="jeu-monte cursor-pointer rounded-xl active:scale-95"
          >
            <Argent valeur={v} petit={montres.length > 6} />
          </button>
        ))}
      </div>
      <p role="status" className="mb-2 min-h-6 text-center font-bold text-destructive">
        {issue ? '' : mot}
      </p>
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {manche.tiroir.map((v) => (
          <button
            key={v}
            type="button"
            disabled={issue !== null || poses.length >= 24}
            aria-label={`Poser ${euros(v)}`}
            onClick={() => {
              setPoses((l) => [...l, v])
              setMot('')
              onGeste(true)
            }}
            className={cn(s.tuile, 'min-h-0 p-1.5')}
          >
            <Argent valeur={v} />
          </button>
        ))}
      </div>
      {issue ? null : (
        <Button type="button" size="xl" className="w-full" disabled={poses.length === 0} onClick={payer}>
          {manche.recu ? 'Rendre la monnaie' : 'Payer'}
        </Button>
      )}
    </div>
  )
}

// ------------------------------------------------------------------ la dictée

export function PlateauLettres({
  manche,
  issue,
  onFini,
  onGeste,
  sansVoix,
}: Plateau<MancheLettres> & { sansVoix: boolean }) {
  const apres = useMinuterie()
  const [poses, setPoses] = useState<number[]>([])
  const [secoue, setSecoue] = useState(0)
  // Sans voix, le mot se montre puis se cache : une dictée pour les yeux.
  const [montre, setMontre] = useState(true)
  const essais = useRef(0)
  const lettres = manche.solution.every((x) => [...x].length === 1)
  const rate = issue !== null && issue !== 'bon'
  const poser = (t: number) => {
    if (issue || poses.includes(t) || poses.length >= manche.solution.length) return
    setMontre(false)
    const suite = [...poses, t]
    setPoses(suite)
    if (suite.length < manche.solution.length) return onGeste(true)
    const ecrit = suite.map((i) => manche.tuiles[i])
    if (ecrit.join('') === manche.solution.join('')) return onFini(true)
    essais.current += 1
    if (essais.current >= 3) return onFini(false)
    onGeste(false)
    // Ce qui est juste au début reste posé : on repart de la première faute.
    const faute = Math.max(0, ecrit.findIndex((x, i) => x !== manche.solution[i]))
    apres(() => {
      setPoses(suite.slice(0, faute))
      setSecoue((n) => n + 1)
    }, 420)
  }
  const cases = manche.solution.map((bon, i) => (rate ? bon : poses[i] !== undefined ? manche.tuiles[poses[i]] : ''))
  return (
    <div>
      {manche.image ? (
        <div className="mb-3 grid place-items-center">
          <VueCarte carte={{ image: manche.image }} taille={128} />
        </div>
      ) : null}
      {manche.phrase ? (
        <p className="font-heading mb-4 rounded-2xl bg-card p-4 text-center text-xl font-bold text-balance shadow-sm">
          {manche.phrase.split('___')[0]}
          <span className="mx-1 inline-block min-w-16 border-b-4 border-primary" aria-label="le mot qui manque">
            &nbsp;
          </span>
          {manche.phrase.split('___')[1]}
        </p>
      ) : null}
      {sansVoix && !issue ? (
        <div className="mb-3 flex items-center justify-center gap-3">
          {montre ? <span className="font-heading text-2xl font-extrabold">{manche.mot}</span> : null}
          <Button type="button" variant="secondary" size="sm" onClick={() => setMontre((m) => !m)}>
            <Eye className="size-4" aria-hidden="true" />
            {montre ? 'Cacher' : 'Revoir le mot'}
          </Button>
        </div>
      ) : null}
      <div
        key={secoue}
        role="group"
        className={cn('mb-2 flex flex-wrap justify-center gap-1.5', secoue > 0 && !issue && 'jeu-secousse')}
        aria-label={`Mot écrit : ${cases.join('') || 'rien encore'}`}
      >
        {cases.map((x, i) => (
          <button
            key={i}
            type="button"
            disabled={issue !== null || i !== poses.length - 1}
            aria-label={x ? `Enlever ${x}` : `Case ${i + 1}`}
            onClick={() => setPoses((l) => l.slice(0, -1))}
            className={cn(
              'font-heading grid h-14 place-items-center rounded-xl border-2 border-dashed border-primary/40 bg-card/60 px-1 text-2xl font-extrabold',
              lettres ? (cases.length > 8 ? 'w-8' : 'w-10') : 'min-w-16',
              x && 'border-solid border-primary bg-card',
              issue === 'bon' && 'border-success text-success',
              rate && 'border-destructive',
            )}
          >
            {x}
          </button>
        ))}
      </div>
      <p className="mb-4 min-h-4 text-center text-xs font-semibold text-muted-foreground">
        {poses.length > 0 && !issue ? 'Touche la dernière étiquette pour l’enlever' : ''}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {manche.tuiles.map((t, i) => (
          <button
            key={i}
            type="button"
            disabled={issue !== null || poses.includes(i)}
            onClick={() => poser(i)}
            className={cn(
              s.tuile,
              'font-heading font-extrabold',
              lettres ? 'size-14 text-2xl' : 'min-w-20 px-4 text-2xl',
              poses.includes(i) && 'opacity-25',
            )}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}

// --------------------------------------------------------------- les couleurs

/** « du vert », « de l'orange », « de la boue ». */
function partitif(couleur: string): string {
  if (couleur === 'boue') return 'de la boue'
  const nom = PEINTURES[couleur]?.nom ?? couleur
  return /^[aeio]/.test(nom) ? `de l’${nom}` : `du ${nom}`
}

export function PlateauCouleurs({ manche, issue, onFini, onGeste }: Plateau<MancheCouleurs>) {
  const apres = useMinuterie()
  const gouttes = gouttesPour(manche.cible, manche.pots)
  const [poses, setPoses] = useState<string[]>([])
  const [mot, setMot] = useState('')
  const essais = useRef(0)
  const verser = (pot: string) => {
    if (issue || poses.includes(pot) || poses.length >= gouttes) return
    const suite = [...poses, pot]
    setPoses(suite)
    setMot('')
    onGeste(true)
    if (suite.length < gouttes) return
    const fait = melange(suite)
    apres(() => {
      if (fait === manche.cible) return onFini(true)
      essais.current += 1
      if (essais.current >= 2) return onFini(false)
      onGeste(false)
      // Se tromper apprend un mélange : on dit ce qu'on vient d'inventer.
      setMot(`Tu as fait ${partitif(fait)} ! Essaie encore.`)
      apres(() => setPoses([]), 1300)
    }, 650)
  }
  const actuelle = issue ? manche.cible : poses.length > 0 ? melange(poses) : null
  return (
    <div>
      <div className="mb-3 flex items-center justify-center gap-5">
        <span className="grid place-items-center gap-1 text-sm font-extrabold">
          <Tache couleur={manche.cible} taille={112} />
          Le modèle
        </span>
        <span className="grid place-items-center gap-1 text-sm font-extrabold">
          <span key={actuelle} className="jeu-monte grid size-28 place-items-center">
            {actuelle ? (
              <Tache couleur={actuelle} taille={112} />
            ) : (
              <span className="size-24 rounded-full border-4 border-dashed border-border" />
            )}
          </span>
          {issue && issue !== 'bon' ? 'La recette' : 'Ta couleur'}
        </span>
      </div>
      <div className="mb-1 flex justify-center gap-2" aria-hidden="true">
        {issue && issue !== 'bon' ? null : Array.from({ length: gouttes }, (_, i) => (
          <span
            key={i}
            className="size-5 rounded-full border-2 border-border bg-card"
            style={poses[i] ? { background: PEINTURES[poses[i]]?.vue } : undefined}
          />
        ))}
      </div>
      <p role="status" className="mb-3 min-h-6 text-center font-bold text-primary">
        {issue ? '' : mot}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {manche.pots.map((p) => (
          <button
            key={p}
            type="button"
            disabled={issue !== null || poses.includes(p)}
            onClick={() => verser(p)}
            className={cn(s.tuile, 'w-24 flex-col gap-1 px-3 py-2', poses.includes(p) && 'opacity-40')}
          >
            <Pot couleur={p} />
            <span className="text-xs font-extrabold">{PEINTURES[p]?.nom}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
