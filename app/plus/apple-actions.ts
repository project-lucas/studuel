'use server'

import { getCurrentUser } from '@/lib/supabase/user'
import { estAppIos } from '@/lib/canal-server'
import { appliquerAbonneRevenueCat } from '@/lib/revenuecat/revenuecat-server'

// STUDUEL+ PAR L'APP STORE (27/11/2026) — après un achat ou une restauration
// dans l'app iPhone, l'écran demande au serveur de relire l'abonné chez
// RevenueCat et d'ouvrir l'accès sans attendre le webhook. Le serveur ne croit
// pas l'app : il relit, pour le SEUL compte connecté.

export type SynchroApple =
  | { statut: 'ok'; abonne: boolean }
  | { statut: 'connexion' }
  | { statut: 'indisponible' }
  | { statut: 'erreur' }

export async function synchroniserAchatsApple(): Promise<SynchroApple> {
  if (!(await estAppIos())) return { statut: 'indisponible' }
  const user = await getCurrentUser()
  if (!user) return { statut: 'connexion' }
  try {
    const r = await appliquerAbonneRevenueCat(user.id)
    if (r.ok) return { statut: 'ok', abonne: r.acces }
    if (r.raison === 'non-configure') return { statut: 'indisponible' }
    console.error(`[revenuecat] synchro ${user.id} : ${r.raison} ${r.detail ?? ''}`)
    return { statut: 'erreur' }
  } catch (e) {
    console.error('[revenuecat] synchro :', e instanceof Error ? e.message : String(e))
    return { statut: 'erreur' }
  }
}
