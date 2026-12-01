import { redirect } from 'next/navigation'
import EcranAppel from '@/components/marcel/appel/EcranAppel'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { lireEtatAppel } from '@/lib/coach/appel'

export const metadata = { title: 'Appeler Marcel' }

/**
 * APPELER MARCEL (30/11/2026) : l'écran plein de l'appel vocal. Le serveur
 * lit seulement les minutes qui restent (655) ; tout le reste se joue dans
 * `EcranAppel` et passe par `/api/marcel/appel`. Sans la 655, l'état est
 * illisible et l'écran dit que l'appel n'est pas encore ouvert.
 */
export default async function AppelMarcelPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  const supabase = await createClient()
  const { data } = await supabase.rpc('marcel_appel_etat')
  return <EcranAppel etatInitial={lireEtatAppel(data)} prenom={null} />
}
