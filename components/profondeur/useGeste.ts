'use client'

import { useCallback, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { sfx } from '@/lib/sounds'
import { messageDeRaison, type Geste, type ResultatAction } from '@/lib/profondeur/messages'

/**
 * UN GESTE DE LA PROFONDEUR : appelle l'action serveur, dit pourquoi si elle
 * a été refusée, rafraîchit l'écran si elle a réussi. Un seul geste à la fois
 * (`enCours` grise les boutons) : deux taps ne dépensent pas deux fois.
 */
export function useGeste() {
  const router = useRouter()
  const [enCours, demarrer] = useTransition()
  const [message, setMessage] = useState<string | null>(null)

  const faire = useCallback(
    (
      geste: Geste,
      action: () => Promise<ResultatAction>,
      apres?: (data: Record<string, unknown>) => void,
    ) => {
      setMessage(null)
      demarrer(async () => {
        let r: ResultatAction
        try {
          r = await action()
        } catch {
          r = { ok: false, raison: 'inconnue' }
        }
        if (!r.ok) {
          sfx.wrong()
          setMessage(messageDeRaison(geste, r.raison))
          return
        }
        apres?.(r.data)
        router.refresh()
      })
    },
    [router],
  )

  return { faire, enCours, message, effacer: () => setMessage(null) }
}
