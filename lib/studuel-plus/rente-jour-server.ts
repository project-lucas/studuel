import type { SupabaseClient } from '@supabase/supabase-js'
import { isMissingSchemaObject } from '@/lib/schema-fallback'
import { lireEtatRenteJour, type EtatRenteJour } from './rente-jour'

// LA RENTE DU JOUR, CÔTÉ SERVEUR (migration 616). La règle est dans
// ./rente-jour (pure) ; ici on lit l'état et on demande le versement.
// `null` / « indisponible » tant que la 616 n'est pas passée : rien ne s'ouvre.

export async function lireRenteJour(supabase: SupabaseClient): Promise<EtatRenteJour | null> {
  const { data, error } = await supabase.rpc('rente_jour_etat')
  if (error) {
    if (!isMissingSchemaObject(error) && error.code !== 'PGRST202') {
      console.error('[rente du jour] état illisible :', error.message)
    }
    return null
  }
  return lireEtatRenteJour(data)
}

export type Reception =
  | { ok: true; gemmes: number; solde: number }
  | { ok: false; raison: 'anonyme' | 'abonnement' | 'deja' | 'indisponible' | 'erreur' }

export async function recevoirRenteJour(supabase: SupabaseClient): Promise<Reception> {
  const { data, error } = await supabase.rpc('rente_jour_recevoir')
  if (error) {
    if (isMissingSchemaObject(error) || error.code === 'PGRST202') return { ok: false, raison: 'indisponible' }
    console.error('[rente du jour] versement impossible :', error.message)
    return { ok: false, raison: 'erreur' }
  }
  const d = (data ?? {}) as Record<string, unknown>
  if (d.ok === true) return { ok: true, gemmes: Number(d.gemmes) || 0, solde: Number(d.solde) || 0 }
  const raison = d.raison
  return {
    ok: false,
    raison: raison === 'anonyme' || raison === 'abonnement' || raison === 'deja' ? raison : 'erreur',
  }
}
