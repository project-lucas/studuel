import { redirect } from 'next/navigation'
import EcranChronique from '@/components/chronique/EcranChronique'
import { lireChronique } from '@/lib/lore/chronique-server'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'La Chronique — Studuel' }
export const dynamic = 'force-dynamic'

/**
 * LA CHRONIQUE DE HAUTECIME (19/11/2026, saison 1 « La première année ») : les
 * chapitres de l'histoire et le grimoire des gardiens, lus en UNE vague
 * (`lireChronique` : niveau, gardiens vaincus, chapitres vus). Bible :
 * `docs/CADRAGE-LORE.md`.
 */
export default async function ChroniquePage() {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/chronique')
  const { etat, vus, gardiens } = await lireChronique(supabase, user.id)
  return <EcranChronique etat={etat} vusServeur={[...vus]} gardiensVaincus={[...gardiens]} />
}
