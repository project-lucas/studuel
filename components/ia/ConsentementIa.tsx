'use client'

import { useCallback, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Feuille from '@/components/boutique/Feuille'
import { lireConsentementIa, repondreConsentementIa } from '@/app/compte/ia-actions'
import { AGE_ACCORD_SEUL, prestatairesIaEleve } from '@/lib/ia/consentement'

/**
 * L'ACCORD AVANT L'IA (20/11/2026, migration 620, règle 5.1.2(i) de l'App
 * Store) — avant le premier envoi à une IA, une feuille dit ce qui part, chez
 * qui et dans quel pays. « J'accepte » : on n'en reparle plus (une fois par
 * compte). « Non merci » : rien ne part, et tout le reste de l'app marche.
 *
 * Un seul usage, partout où l'app appelle une IA :
 *
 *   const { assurer, feuille } = useConsentementIa()
 *   …
 *   if (!(await assurer())) return   // avant l'appel
 *   …
 *   {feuille}                        // dans le rendu
 */

// L'accord déjà constaté dans cet onglet : on ne relit pas la base à chaque
// question. Remis à zéro quand l'élève le retire (Mon compte).
let acquis = false

export function oublierAccordIa(): void {
  acquis = false
}

/** L'accord est-il déjà constaté dans cet onglet ? (sans appel au serveur) */
export function accordIaAcquis(): boolean {
  return acquis
}

/** Relit l'accord en avance, pour que le premier envoi ne l'attende pas. */
export function prechargerAccordIa(): void {
  if (acquis) return
  lireConsentementIa()
    .then((oui) => {
      if (oui) acquis = true
    })
    .catch(() => {})
}

export function useConsentementIa(): { assurer: () => Promise<boolean>; feuille: ReactNode } {
  const [ouverte, setOuverte] = useState(false)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)
  const attente = useRef<((ok: boolean) => void) | null>(null)

  const assurer = useCallback(async (): Promise<boolean> => {
    if (acquis) return true
    try {
      if (await lireConsentementIa()) {
        acquis = true
        return true
      }
    } catch {
      // Lecture impossible : on demande, c'est le sens sûr.
    }
    return new Promise<boolean>((resolve) => {
      attente.current = resolve
      setErreur(null)
      setOuverte(true)
    })
  }, [])

  const conclure = (ok: boolean) => {
    setOuverte(false)
    attente.current?.(ok)
    attente.current = null
  }

  const accepter = async () => {
    setEnvoi(true)
    setErreur(null)
    try {
      const r = await repondreConsentementIa(true)
      if (r.ok) {
        acquis = true
        conclure(true)
      } else {
        setErreur('Ton accord n’a pas pu être enregistré. Réessaie dans un instant.')
      }
    } catch {
      setErreur('Ton accord n’a pas pu être enregistré. Réessaie dans un instant.')
    }
    setEnvoi(false)
  }

  const feuille = (
    <Feuille open={ouverte} onClose={() => conclure(false)} label="Ton accord avant d’utiliser l’IA" format="popup">
      <div className="flex flex-col gap-3 p-5">
        <h2 className="font-heading text-xl font-extrabold text-balance">Avant de continuer : ton accord</h2>
        <p className="text-sm font-semibold">
          Marcel est une intelligence artificielle. Pour te répondre, ce que tu lui envoies part chez des entreprises
          qui font tourner l’IA pour nous :
        </p>
        <ul className="flex flex-col gap-2 text-sm">
          {prestatairesIaEleve().map((p) => (
            <li key={p.nom} className="bg-secondary/60 rounded-xl px-3 py-2">
              <strong>
                {p.nom} — {p.lieu}
              </strong>
              <span className="block">Pour : {p.role}.</span>
              <span className="text-muted-foreground block">Ce qui est envoyé : {p.donnees}.</span>
            </li>
          ))}
        </ul>
        <p className="text-sm font-semibold">
          Nous n’envoyons jamais ton nom ni ton e-mail. N’écris rien de personnel (adresse, téléphone, nom de
          famille) dans tes demandes.
        </p>
        <p className="text-sm font-bold">
          Tu as moins de {AGE_ACCORD_SEUL} ans ? Demande d’abord à l’un de tes parents, et décidez ensemble.
        </p>
        <p className="text-muted-foreground text-xs font-semibold">
          Tu peux retirer ton accord quand tu veux dans Mon compte. Le détail est dans la{' '}
          <Link href="/confidentialite" className="underline">
            politique de confidentialité
          </Link>
          .
        </p>
        {erreur ? (
          <p role="alert" className="text-destructive text-sm font-bold">
            {erreur}
          </p>
        ) : null}
        <div className="flex flex-col gap-2">
          <Button type="button" size="lg" disabled={envoi} onClick={accepter}>
            J’accepte
          </Button>
          <Button type="button" size="lg" variant="outline" disabled={envoi} onClick={() => conclure(false)}>
            Non merci
          </Button>
        </div>
      </div>
    </Feuille>
  )

  return { assurer, feuille }
}

/** Ce que l'écran dit quand l'élève a répondu « Non merci ». */
export const SANS_ACCORD_IA = 'D’accord, rien n’a été envoyé. Tu peux changer d’avis quand tu veux.'
