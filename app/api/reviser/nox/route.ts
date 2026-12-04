import { grouperParMatiere } from '@/lib/nox/nox'
import { lireErreursDeNox } from '@/lib/nox/nox-server'
import { getServerAuth } from '@/lib/supabase/user'

// LES ERREURS DE NOX PAR MATIÈRE, lues quand l'élève touche Nox sur l'accueil
// Réviser (components/reviser/NoxFlottant) : la feuille s'ouvre tout de suite
// sur « Toutes mes erreurs », les matières arrivent par cette route — rien de
// plus dans la vague de l'onglet.
export async function GET(): Promise<Response> {
  const { supabase, user } = await getServerAuth()
  if (!user) return new Response(null, { status: 401 })
  const erreurs = await lireErreursDeNox(supabase, user.id)
  return Response.json(
    { total: erreurs.length, matieres: grouperParMatiere(erreurs) },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
