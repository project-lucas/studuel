import { createClient as createAdmin, type SupabaseClient } from '@supabase/supabase-js'

// -----------------------------------------------------------------------------
// LE CLIENT « SERVICE » (20/11/2026, migration 621) — la clé qui passe outre la
// RLS et les droits de colonne. Même fabrication que l'envoi des notifications
// (app/amis/defi-actions.ts, lib/push-envoi.ts), rangée ici pour les écritures
// que l'élève n'a plus le droit de faire lui-même : son pseudo, une fois que
// la 621 a retiré le GRANT UPDATE (gamertag) — le filtre (lib/moderation) ne
// peut alors plus être contourné par une requête directe à l'API.
//
// ⚠️ SERVEUR SEULEMENT (suffixe `-server`). Trois règles pour qui s'en sert :
//   1. vérifier l'identité de l'appelant AVANT (getCurrentUser) ;
//   2. valider la valeur AVANT ;
//   3. toujours viser SA ligne (`.eq('id', user.id)`), jamais un id venu du client.
// `null` : la clé n'est pas configurée sur ce serveur — l'appelant se replie.
// -----------------------------------------------------------------------------

export function clientService(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const cle = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !cle) return null
  return createAdmin(url, cle, { auth: { persistSession: false, autoRefreshToken: false } })
}
