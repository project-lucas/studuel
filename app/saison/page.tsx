import { redirect } from 'next/navigation'
import Bientot from '@/components/profondeur/Bientot'
import EcranSaison from '@/components/profondeur/EcranSaison'
import { ongletSaison } from '@/lib/profondeur/onglets'
import { lireAmisRaid, lireQuetesHebdo, lireRaid, lireSaison } from '@/lib/profondeur/server'
import { toDayKey } from '@/lib/streak'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'La saison — Studuel' }
export const dynamic = 'force-dynamic'

/** Le jour se lit hors du composant : un rendu reste pur. */
function aujourdhui(): string {
  return toDayKey(new Date())
}

/**
 * LA SAISON (25/11/2026, migration 629) : les quêtes de la semaine, le carnet
 * du mois et le Proviseur du mois, lus en UNE vague de quatre RPC.
 */
export default async function SaisonPage({ searchParams }: { searchParams: Promise<{ onglet?: string }> }) {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/saison')
  const [{ onglet }, quetes, saison, raid, amis] = await Promise.all([
    searchParams,
    lireQuetesHebdo(supabase),
    lireSaison(supabase),
    lireRaid(supabase),
    lireAmisRaid(supabase),
  ])
  if (!quetes && !saison && !raid) return <Bientot titre="La saison" retour="/defi" />
  return <EcranSaison onglet={ongletSaison(onglet)} jour={aujourdhui()} quetes={quetes} saison={saison} raid={raid} amis={amis ?? []} />
}
