'use client'

import { useEffect } from 'react'
import { annoncerDemandesAmis } from '@/lib/amis/demandes-signal'

/**
 * Posé par l'arène (app/defi/onglet.tsx) : annonce le nombre de demandes
 * d'amis reçues à la pastille de l'onglet Amis (lib/amis/demandes-signal).
 * Ne rend rien.
 */
export default function AnnonceDemandesAmis({ nombre }: { nombre: number }) {
  useEffect(() => {
    annoncerDemandesAmis(nombre)
  }, [nombre])
  return null
}
