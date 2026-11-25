import { redirect } from 'next/navigation'
import Bientot from '@/components/profondeur/Bientot'
import EcranAtelier from '@/components/profondeur/EcranAtelier'
import { ongletAtelier } from '@/lib/profondeur/onglets'
import { lireAtelier } from '@/lib/profondeur/server'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'L’Atelier — Studuel' }
export const dynamic = 'force-dynamic'

/** L'heure se lit hors du composant : un rendu reste pur. */
function maintenant(): number {
  return Date.now()
}

/**
 * L'ATELIER (25/11/2026, migrations 626 → 627) : le héros, ses reliques, le
 * sac et le jardin, lus en UNE requête (`atelier_etat`). `?onglet=jardin`
 * ouvre directement un rayon (les quêtes de la semaine y mènent).
 */
export default async function AtelierPage({ searchParams }: { searchParams: Promise<{ onglet?: string }> }) {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/atelier')
  const [{ onglet }, atelier] = await Promise.all([searchParams, lireAtelier(supabase, maintenant())])
  if (!atelier) return <Bientot titre="L’Atelier" retour="/moi" />
  return <EcranAtelier atelier={atelier} onglet={ongletAtelier(onglet)} />
}
