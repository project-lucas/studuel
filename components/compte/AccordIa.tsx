'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { repondreConsentementIa } from '@/app/compte/ia-actions'
import { oublierAccordIa } from '@/components/ia/ConsentementIa'
import { resumePrestatairesIa } from '@/lib/ia/consentement'

/**
 * « Marcel et l'IA » (20/11/2026, migration 620) — dans Mon compte : où en est
 * l'accord donné avant le premier envoi à une IA, et le bouton pour le
 * retirer (ou le donner). Sans accord, Marcel, la lecture de photo, les
 * exercices corrigés et l'avatar dessiné redemandent avant d'envoyer quoi que
 * ce soit ; le reste de l'app ne change pas.
 */
export default function AccordIa({ accorde }: { accorde: boolean }) {
  const [oui, setOui] = useState(accorde)
  const [message, setMessage] = useState<string | null>(null)
  const [enCours, startTransition] = useTransition()

  const changer = (accepte: boolean) =>
    startTransition(async () => {
      try {
        const r = await repondreConsentementIa(accepte)
        if (!r.ok) {
          setMessage('Impossible pour le moment. Réessaie dans un instant.')
          return
        }
        if (!accepte) oublierAccordIa()
        setOui(accepte)
        setMessage(accepte ? 'C’est noté : ton accord est enregistré.' : 'Ton accord est retiré : plus rien ne part vers une IA.')
      } catch {
        setMessage('Impossible pour le moment. Réessaie dans un instant.')
      }
    })

  return (
    <section aria-labelledby="accord-ia" className="carte mx-auto mt-4 w-full max-w-md p-4">
      <h2 id="accord-ia" className="titre-section flex items-center gap-2">
        <Bot className="size-5" aria-hidden="true" />
        Marcel et l’IA
      </h2>
      <p className="text-muted-foreground mt-1 text-sm font-semibold">
        {oui
          ? 'Tu as donné ton accord : tes demandes à Marcel, tes photos à lire et la description de ton avatar partent chez nos prestataires d’IA.'
          : 'Tu n’as pas donné ton accord : rien ne part vers une IA. Marcel te le redemandera avant de répondre.'}{' '}
        {resumePrestatairesIa()}.{' '}
        <Link href="/confidentialite" className="underline">
          En savoir plus
        </Link>
      </p>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="mt-2"
        disabled={enCours}
        onClick={() => changer(!oui)}
      >
        {oui ? 'Retirer mon accord' : 'Donner mon accord'}
      </Button>
      {message ? (
        <p role="status" className="text-muted-foreground mt-2 text-xs font-bold">
          {message}
        </p>
      ) : null}
    </section>
  )
}
