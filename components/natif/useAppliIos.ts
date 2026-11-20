'use client'

import { useSyncExternalStore } from 'react'
import { estAppliIos } from '@/lib/natif/coque'

// La coque ne change pas en cours de route : rien à écouter.
const abonner = () => () => {}

/**
 * L'écran tourne-t-il dans l'app iPhone (lib/natif/coque) ? Toujours `false`
 * au rendu serveur et à l'hydratation, puis la vraie réponse : le site et
 * l'app Android gardent leur rendu, sans écart d'hydratation.
 */
export function useAppliIos(): boolean {
  return useSyncExternalStore(abonner, estAppliIos, () => false)
}
