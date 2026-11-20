'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Ban, Flag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { bloquerJoueur, signalerJoueur } from '@/app/amis/moderation-actions'
import { RAISONS_JOUEUR, type RaisonJoueur } from '@/lib/moderation/joueur'
import { toast } from '@/lib/toast'

/**
 * « Signaler ce joueur » et « Bloquer ce joueur » (20/11/2026, migration 619) —
 * au pied de la fiche d'un joueur, donc partout où l'on ouvre un autre joueur
 * (un ami, un rival de ligue). Exigé par la règle 1.2 de l'App Store : un
 * pseudo et un avatar sont du contenu créé par les joueurs.
 *
 * Discret, comme le « Signaler » de Marcel : deux petits liens gris, puis les
 * raisons en pastilles, ou une confirmation avant de bloquer. Le joueur visé
 * n'est prévenu de rien.
 */
export default function ModerationJoueur({
  id,
  nom,
  onBloque,
}: {
  id: string
  nom: string
  /** Le joueur vient d'être bloqué : la fiche se ferme. */
  onBloque?: () => void
}) {
  const router = useRouter()
  const [vue, setVue] = useState<'repos' | 'signaler' | 'bloquer'>('repos')
  const [retour, setRetour] = useState<string | null>(null)
  const [enCours, startTransition] = useTransition()

  const signaler = (raison: RaisonJoueur) =>
    startTransition(async () => {
      try {
        const r = await signalerJoueur(id, raison)
        setRetour(r.message)
      } catch {
        setRetour('Impossible pour le moment. Réessaie dans un instant.')
      }
      setVue('repos')
    })

  const bloquer = () =>
    startTransition(async () => {
      try {
        const r = await bloquerJoueur(id)
        if (r.ok) {
          // La fiche se ferme : le message part en toast. Les onglets restent
          // montés : la liste d'amis se relit ici.
          toast(r.message)
          router.refresh()
          onBloque?.()
        } else {
          setRetour(r.message)
        }
      } catch {
        setRetour('Impossible pour le moment. Réessaie dans un instant.')
      }
      setVue('repos')
    })

  return (
    <section aria-label="Signaler ou bloquer ce joueur" className="border-t pt-3">
      {retour ? (
        <p role="status" className="text-muted-foreground mb-2 text-center text-xs font-bold">
          {retour}
        </p>
      ) : null}

      {vue === 'signaler' ? (
        <div role="group" aria-label={`Signaler ${nom}`} className="flex flex-col items-center gap-2">
          <p className="text-xs font-bold">Qu’est-ce qui ne va pas ?</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {RAISONS_JOUEUR.map((r) => (
              <button
                key={r.id}
                type="button"
                disabled={enCours}
                onClick={() => signaler(r.id)}
                className="bg-secondary min-h-11 rounded-full px-3.5 text-xs font-extrabold disabled:opacity-50"
              >
                {r.libelle}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setVue('repos')} className="text-muted-foreground min-h-11 px-3 text-xs font-bold">
            Annuler
          </button>
        </div>
      ) : vue === 'bloquer' ? (
        <div role="group" aria-label={`Bloquer ${nom}`} className="flex flex-col items-center gap-2 text-center">
          <p className="text-xs font-bold text-balance">
            Bloquer {nom} ? Il ne pourra plus t’inviter ni te défier, et il sortira de tes amis. Il n’en saura rien.
          </p>
          <div className="flex gap-2">
            <Button type="button" size="sm" variant="destructive" disabled={enCours} onClick={bloquer}>
              Bloquer
            </Button>
            <Button type="button" size="sm" variant="outline" disabled={enCours} onClick={() => setVue('repos')}>
              Annuler
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-x-4">
          <button
            type="button"
            onClick={() => {
              setRetour(null)
              setVue('signaler')
            }}
            className="text-muted-foreground inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-bold"
          >
            <Flag aria-hidden="true" className="size-3.5" />
            Signaler ce joueur
          </button>
          <button
            type="button"
            onClick={() => {
              setRetour(null)
              setVue('bloquer')
            }}
            className="text-muted-foreground inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-bold"
          >
            <Ban aria-hidden="true" className="size-3.5" />
            Bloquer ce joueur
          </button>
        </div>
      )}
    </section>
  )
}
