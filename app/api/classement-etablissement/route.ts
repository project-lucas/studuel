import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { lireConcours } from '@/lib/amis/concours-etablissement'

// LE CONCOURS DES ÉTABLISSEMENTS (migration 654), lu À LA DEMANDE : à
// l'ouverture de « Établissement » dans l'onglet Amis, jamais au montage de
// l'onglet (la RPC agrège la semaine de tout le cycle). Route GET plutôt
// qu'action : elle ne fait pas la queue devant les actions de l'écran.
//
// Rien à falsifier : `etablissement_concours()` ne prend aucun paramètre.
export async function GET(): Promise<Response> {
  const supabase = await createClient()
  const user = await getCurrentUser()
  if (!user) return new Response(null, { status: 401 })

  const { data, error } = await supabase.rpc('etablissement_concours')
  // 654 pas encore exécutée : l'écran le dit, sans planter.
  if (error) return Response.json({ indisponible: true }, { headers: { 'Cache-Control': 'no-store' } })

  return Response.json({ concours: lireConcours(data) }, { headers: { 'Cache-Control': 'no-store' } })
}
