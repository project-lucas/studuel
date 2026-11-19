import type { SupabaseClient } from '@supabase/supabase-js'
import { normaliserEtatSemaine, type EtatSemaine } from '@/lib/quetes-semaine'

/**
 * L'état du coffre de la semaine (617) : les jours bouclés, le coffre ouvert
 * ou non, les étoiles de la constellation. `null` tant que la migration dort
 * ou sans session — l'écran dit alors « bientôt », rien ne casse.
 */
export async function lireEtatSemaine(supabase: SupabaseClient): Promise<EtatSemaine | null> {
  try {
    const { data, error } = await supabase.rpc('quete_semaine_etat')
    if (error) return null
    return normaliserEtatSemaine(data)
  } catch {
    return null
  }
}
