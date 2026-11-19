import { chapitreAJouer, nouveauxChapitres } from '@/lib/lore/chronique'
import { lireChronique } from '@/lib/lore/chronique-server'
import { getServerAuth } from '@/lib/supabase/user'

// LA CHRONIQUE, POUR LA VEILLE (19/11/2026) : ce qu'il faut pour proposer un
// nouveau chapitre — l'état du joueur et les chapitres déjà vus en base (618).
// Comme `/api/courrier` : une route GET et pas une Server Action (Next exécute
// les actions une par une, une relecture ferait la queue devant les vraies
// actions de l'écran). Relue au lancement et au retour dans l'app
// (components/chronique/VeilleChronique), jamais en boucle. Le client y ajoute
// ce que son navigateur a déjà vu (repli sans la 618).
export async function GET(): Promise<Response> {
  const { supabase, user } = await getServerAuth()
  if (!user) return new Response(null, { status: 401 })
  const { etat, vus, disponible } = await lireChronique(supabase, user.id)
  const aJouer = chapitreAJouer(etat, vus)
  return Response.json(
    {
      etat,
      vus: [...vus],
      disponible,
      nouveaux: nouveauxChapitres(etat, vus),
      aJouer: aJouer ? aJouer.id : null,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
