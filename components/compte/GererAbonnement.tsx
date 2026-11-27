'use client'

import { useState } from 'react'
import { ouvrirPortail } from '@/app/plus/paiement-actions'
import { toast } from '@/lib/toast'

/**
 * « Gérer mon abonnement » : le portail client Stripe (carte, factures,
 * résiliation). Monté par /compte seulement pour un abonnement payé sur le
 * site, et jamais dans la version d'un store.
 */
export default function GererAbonnement() {
  const [enCours, setEnCours] = useState(false)

  async function ouvrir() {
    setEnCours(true)
    const r = await ouvrirPortail().catch(() => ({ statut: 'erreur' as const }))
    if (r.statut === 'ok') {
      window.location.assign(r.url)
      return
    }
    setEnCours(false)
    toast(
      r.statut === 'aucun'
        ? 'Aucun abonnement payé sur le site pour ce compte.'
        : 'La gestion de l’abonnement ne s’ouvre pas. Réessaie dans un instant.',
      'error',
    )
  }

  return (
    <p>
      <button
        type="button"
        onClick={() => void ouvrir()}
        disabled={enCours}
        className="-my-2 inline-block cursor-pointer py-2 font-medium text-primary underline underline-offset-4"
      >
        {enCours ? 'Ouverture…' : 'Gérer mon abonnement (carte, factures, résiliation)'}
      </button>
    </p>
  )
}
