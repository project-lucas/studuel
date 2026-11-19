import { lireEtatSemaine } from '@/lib/quetes-semaine-server'
import { getServerAuth } from '@/lib/supabase/user'

// LE COFFRE DE LA SEMAINE, RELU À L'OUVERTURE DE SA FEUILLE (19/11/2026,
// migration 617). Une route GET et pas une Server Action, comme `/api/courrier` :
// une relecture ne doit pas faire la queue devant les vraies actions. L'onglet
// Défi restant monté, c'est elle qui allume le médaillon d'un coffre du jour
// ouvert depuis le dernier rendu.
export async function GET(): Promise<Response> {
  const { supabase, user } = await getServerAuth()
  if (!user) return new Response(null, { status: 401 })
  const etat = await lireEtatSemaine(supabase)
  return Response.json({ etat }, { headers: { 'Cache-Control': 'no-store' } })
}
