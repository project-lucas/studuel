'use client'

import { useEffect, useRef, useState } from 'react'
import BourseRente from '@/components/rente/BourseRente'
import { Button } from '@/components/ui/button'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { ecouterGains } from '@/lib/hud-gains'
import type { Reception } from '@/lib/studuel-plus/rente-jour-server'

const SOLDE_DEPART = 120

/** La porte de démo : répond comme `POST /api/rente-du-jour`. */
function porte(montant: number, e: string) {
  return async (): Promise<Reception> => {
    await new Promise((r) => setTimeout(r, e === 'lent' ? 2000 : 250))
    if (e === 'deja') return { ok: false, raison: 'deja' }
    return { ok: true, gemmes: montant, solde: SOLDE_DEPART + montant }
  }
}

/**
 * Le compteur de gemmes du bandeau, pour l'aperçu seulement (le vrai bandeau
 * n'est pas monté sans compte) : même cible (`data-hud-cible="gemme"`), même
 * passage devant la scène, il monte à chaque gemme qui arrive.
 */
function CompteurDemo() {
  const [solde, setSolde] = useState(SOLDE_DEPART)
  const pastille = useRef<HTMLDivElement>(null)

  useEffect(
    () =>
      ecouterGains((g) => {
        if (g.unite !== 'gemme') return
        setSolde((s) => s + g.montant)
        pastille.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], {
          duration: 220,
          easing: 'ease-out',
        })
      }),
    [],
  )

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-end px-3 pt-3 [html.rente-bandeau-devant_&]:z-[86]">
      <div
        ref={pastille}
        data-hud-cible="gemme"
        className="bg-card text-foreground flex items-center gap-1 rounded-full px-3 py-1.5 font-extrabold tabular-nums shadow-sm"
      >
        <CristalIcon className="size-5" />
        {solde}
      </div>
    </div>
  )
}

export default function ApercuRente({ montant, e }: { montant: number; e: string }) {
  const [tour, setTour] = useState(0)
  const [ouverte, setOuverte] = useState(true)

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 p-6 text-center">
      <CompteurDemo key={`compteur-${tour}`} />
      <p className="font-heading text-xl font-extrabold">La rente du jour</p>
      <p className="text-muted-foreground text-sm">L’écran derrière la bourse : un onglet de l’app.</p>
      <Button
        onClick={() => {
          setTour((t) => t + 1)
          setOuverte(true)
        }}
      >
        Rejouer
      </Button>
      {ouverte ? (
        <BourseRente
          key={`bourse-${tour}`}
          montant={montant}
          recevoir={porte(montant, e)}
          onFin={() => setOuverte(false)}
        />
      ) : null}
    </div>
  )
}
