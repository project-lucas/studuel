'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Ban } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { debloquerJoueur } from '@/app/amis/moderation-actions'
import { nomBloque, type JoueurBloque } from '@/lib/moderation/joueur'

/**
 * « Joueurs bloqués » (20/11/2026, migration 619) — dans Mon compte : la liste
 * des joueurs que j'ai bloqués depuis leur fiche, et le bouton pour revenir en
 * arrière. La carte n'est pas rendue tant que la migration n'est pas en base
 * (`bloques` null, décidé par la page).
 */
export default function JoueursBloques({ bloques }: { bloques: JoueurBloque[] }) {
  const router = useRouter()
  const [liste, setListe] = useState(bloques)
  const [message, setMessage] = useState<string | null>(null)
  const [enCours, startTransition] = useTransition()

  const debloquer = (id: string) =>
    startTransition(async () => {
      try {
        const r = await debloquerJoueur(id)
        setMessage(r.message)
        if (r.ok) {
          setListe((l) => l.filter((j) => j.id !== id))
          router.refresh()
        }
      } catch {
        setMessage('Impossible pour le moment. Réessaie dans un instant.')
      }
    })

  return (
    <section aria-labelledby="joueurs-bloques" className="carte mx-auto mt-4 w-full max-w-md p-4">
      <h2 id="joueurs-bloques" className="titre-section flex items-center gap-2">
        <Ban className="size-5" aria-hidden="true" />
        Joueurs bloqués
      </h2>
      {liste.length === 0 ? (
        <p className="text-muted-foreground mt-1 text-sm font-semibold">
          Personne. Pour bloquer un joueur, ouvre sa fiche dans l’onglet Amis.
        </p>
      ) : (
        <ul className="mt-2 flex flex-col gap-1.5">
          {liste.map((j) => (
            <li key={j.id} className="flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate text-sm font-bold">{nomBloque(j)}</span>
              <Button type="button" size="sm" variant="outline" disabled={enCours} onClick={() => debloquer(j.id)}>
                Débloquer
              </Button>
            </li>
          ))}
        </ul>
      )}
      {message ? (
        <p role="status" className="text-muted-foreground mt-2 text-xs font-bold">
          {message}
        </p>
      ) : null}
    </section>
  )
}
