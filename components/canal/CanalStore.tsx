'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { PHRASE_VERROU_STORE } from '@/lib/canal'

// LA VERSION D'UN STORE, CÔTÉ ÉCRAN (20/11/2026). Le serveur lit le cookie du
// canal une fois (`estAppPlay`, app/layout.tsx) et le pose ici : tout composant
// client sait alors s'il est servi à l'app Android ou iPhone, sans relire le
// cookie lui-même (pas d'écart d'hydratation). Règle : dans la version d'un
// store, rien ne se vend en euros et rien n'y invite — voir lib/canal.ts.

const CanalStoreContext = createContext(false)

export function CanalStoreProvider({ store, children }: { store: boolean; children: ReactNode }) {
  return <CanalStoreContext.Provider value={store}>{children}</CanalStoreContext.Provider>
}

/** L'écran est-il servi à l'app d'un store (Google Play, App Store) ? */
export function useVersionStore(): boolean {
  return useContext(CanalStoreContext)
}

/**
 * Un appel à l'offre payante (bouton « Débloquer avec Studuel+ », lien vers
 * la Boutique…) : rendu tel quel sur le site, remplacé par `sinon` — rien par
 * défaut — dans la version d'un store.
 */
/** Une phrase qui nomme l'offre sur le site, et son équivalent neutre dans un store. */
export function TexteCanal({ web, neutre = PHRASE_VERROU_STORE }: { web: ReactNode; neutre?: ReactNode }) {
  return useVersionStore() ? neutre : web
}

/**
 * L'état neutre d'un contenu fermé, version store : une phrase, aucun bouton,
 * aucun nom d'offre. `children` ajoute ce qui RESTE ouvert, jamais ce qui manque.
 */
export function VerrouNeutre({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="font-heading font-semibold text-balance">{PHRASE_VERROU_STORE}</p>
      {children ? <p className="text-muted-foreground mt-2 text-sm text-balance">{children}</p> : null}
    </div>
  )
}

export function HorsStore({ children, sinon = null }: { children: ReactNode; sinon?: ReactNode }) {
  return useVersionStore() ? sinon : children
}
