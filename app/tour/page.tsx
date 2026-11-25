import { redirect } from 'next/navigation'
import Bientot from '@/components/profondeur/Bientot'
import EcranTour from '@/components/profondeur/EcranTour'
import { forceDansLAtelier, lireAtelier, lireTour } from '@/lib/profondeur/server'
import { toDayKey } from '@/lib/streak'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'La Tour — Studuel' }
export const dynamic = 'force-dynamic'

function aujourdhui(): string {
  return toDayKey(new Date())
}

/** LA TOUR (25/11/2026, migration 628) : les douze étages du mois et la force du héros incarné. */
export default async function TourPage() {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/tour')
  const [tour, atelier] = await Promise.all([lireTour(supabase), lireAtelier(supabase, 0)])
  if (!tour) return <Bientot titre="La Tour" retour="/defi" />
  return <EcranTour tour={tour} force={forceDansLAtelier(atelier, atelier?.actif ?? null)} jour={aujourdhui()} />
}
