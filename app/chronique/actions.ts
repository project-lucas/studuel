'use server'

import { createClient } from '@/lib/supabase/server'
import { estChapitreId } from '@/lib/lore/chronique'

// LA CHRONIQUE — le seul geste (19/11/2026, migration 618) : retenir qu'un
// chapitre a été vu. Aucune récompense, aucune revalidation : l'écran tient
// son état, le navigateur retient aussi le chapitre (repli sans la 618).

export type ReponseMarquer = 'ok' | 'deja' | 'inconnu' | 'anonyme' | 'absent' | 'erreur'

export async function marquerChapitreVu(id: string): Promise<ReponseMarquer> {
  if (!estChapitreId(id)) return 'inconnu'
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('chronique_marquer', { p_chapitre: id })
  if (error) {
    if (error.code === 'PGRST202') return 'absent'
    console.error('[chronique] chapitre non marqué :', error.message)
    return 'erreur'
  }
  return data === 'ok' || data === 'deja' || data === 'inconnu' || data === 'anonyme' ? data : 'erreur'
}
