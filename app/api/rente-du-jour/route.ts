import { getServerAuth } from '@/lib/supabase/user'
import { lireRenteJour, recevoirRenteJour } from '@/lib/studuel-plus/rente-jour-server'

// LA RENTE DU JOUR DE STUDUEL+ (11/11/2026, migration 616). Comme `/api/quetes`
// et `/api/courrier` : des routes et pas des Server Actions — Next exécute les
// actions une par une, et la bourse s'ouvre au lancement, pendant que l'écran
// d'accueil lance les siennes. Lue UNE fois après l'écran de chargement (et au
// retour dans l'app un autre jour) par components/rente/RenteDuJour.

/** L'état du jour : abonné ? déjà reçue ? combien ? */
export async function GET(): Promise<Response> {
  const { supabase, user } = await getServerAuth()
  if (!user) return new Response(null, { status: 401 })
  const etat = await lireRenteJour(supabase)
  return Response.json({ etat }, { headers: { 'Cache-Control': 'no-store' } })
}

/** Le versement. Le client n'annonce aucun montant : la base le fixe. */
export async function POST(): Promise<Response> {
  const { supabase, user } = await getServerAuth()
  if (!user) return new Response(null, { status: 401 })
  const r = await recevoirRenteJour(supabase)
  return Response.json(r, { headers: { 'Cache-Control': 'no-store' } })
}
