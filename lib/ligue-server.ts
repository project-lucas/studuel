import type { SupabaseClient } from '@supabase/supabase-js'
import { lireEtatLigue, type EtatLigue } from '@/lib/ligue'
import { lireMaPlaceLigue, type MaPlaceLigue } from '@/lib/ligue-place'
import { isMissingSchemaObject } from '@/lib/schema-fallback'
import { masquerBloques } from '@/lib/ligue-blocages'
import { lireBloques } from '@/lib/moderation/joueur'

// -----------------------------------------------------------------------------
// La ligue de la semaine, lue en UN appel (`ligue_etat`, migration 376) : la
// clôture de la semaine passée, l'entrée dans celle-ci, le groupe classé, les
// amis et le bilan en attente. Séparé de lib/ligue.ts, qui reste pur et
// importable par les composants clients.
//
// TOLÉRANT : tant que la 376 n'est pas exécutée, la fonction est absente et on
// rend `null` — l'onglet affiche « La ligue ouvre bientôt », rien ne casse.
// -----------------------------------------------------------------------------

/**
 * Le nombre d'amis acceptés — ce qui règle le multiplicateur d'XP du bandeau
 * (+0,1 par ami, lib/ligue et migration 380). Une requête `head` : rien ne
 * descend que le compte. Filtrée explicitement, jamais confiée à la seule RLS.
 * `null` en cas de panne : le bandeau n'affiche alors pas le multiplicateur.
 */
export async function compterAmis(supabase: SupabaseClient, userId: string): Promise<number | null> {
  const { count, error } = await supabase
    .from('friendships')
    .select('requester_id', { count: 'exact', head: true })
    .eq('status', 'accepted')
    .or(`requester_id.eq.${userId},addressee_id.eq.${userId}`)
  if (error || count === null) return null
  return Math.max(0, count)
}

export async function lireLigue(supabase: SupabaseClient): Promise<EtatLigue | null> {
  const { data, error } = await supabase.rpc('ligue_etat')
  if (error) {
    if (!isMissingSchemaObject(error)) console.error('[ligue] état illisible :', error.message)
    return null
  }
  return lireEtatLigue(data)
}

/**
 * La ligue telle que JE la vois à l'écran : les joueurs que j'ai bloqués
 * (`mes_blocages`, migration 619) y sont anonymes — lib/ligue-blocages. Les
 * deux lectures partent ensemble. Tant que la 619 dort, ou si la liste est
 * illisible, la ligue s'affiche comme avant.
 */
export async function lireLigueSansBloques(supabase: SupabaseClient): Promise<EtatLigue | null> {
  const [etat, blocages] = await Promise.all([lireLigue(supabase), supabase.rpc('mes_blocages')])
  if (!etat) return null
  if (blocages.error) {
    if (!isMissingSchemaObject(blocages.error)) {
      console.error('[ligue] blocages illisibles :', blocages.error.message)
    }
    return etat
  }
  return masquerBloques(
    etat,
    lireBloques(blocages.data).map((j) => j.id),
  )
}

/**
 * Ma division et ma place, en UNE lecture légère (`ligue_ma_place`, migration
 * 562) — pour les écrans qui n'ont besoin que du rang : le Classement de
 * l'arène, la fiche de profil, la page de garde de Moi. Null tant que la 562
 * dort : ces écrans montrent alors « Bronze 4 », sans place.
 */
export async function lireMaPlace(supabase: SupabaseClient): Promise<MaPlaceLigue | null> {
  const { data, error } = await supabase.rpc('ligue_ma_place')
  if (error) {
    if (!isMissingSchemaObject(error)) console.error('[ligue] place illisible :', error.message)
    return null
  }
  return lireMaPlaceLigue(data)
}

/**
 * La division d'un élève REJOUÉ (`ligue_echelon_du_rival`, 562), pour l'anneau
 * de sa plaque pendant le duel ; null si illisible (migration absente, trace
 * inconnue).
 */
export async function lireEchelonDuRival(supabase: SupabaseClient, replayId: string): Promise<number | null> {
  const { data, error } = await supabase.rpc('ligue_echelon_du_rival', { p_replay: replayId })
  if (error) {
    if (!isMissingSchemaObject(error)) console.error('[ligue] échelon du rival illisible :', error.message)
    return null
  }
  const n = Number(data)
  return data !== null && Number.isFinite(n) ? Math.max(0, Math.trunc(n)) : null
}
