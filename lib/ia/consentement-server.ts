import type { SupabaseClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { isMissingSchemaObject } from '@/lib/schema-fallback'
import { COOKIE_IA, COOKIE_IA_DUREE_S, cookieIaVautPour, iaFermeeA } from '@/lib/ia/consentement'

// -----------------------------------------------------------------------------
// L'ACCORD AVANT L'IA, CÔTÉ SERVEUR (20/11/2026, migration 620). Chaque action
// qui envoie quelque chose à un prestataire d'IA appelle `iaConsentie` AVANT de
// dépenser un quota ou d'appeler le modèle : l'écran demande l'accord, le
// serveur le vérifie.
//
// ⚠️ SERVEUR SEULEMENT. Tant que la colonne `profiles.ia_consentement_le`
// n'existe pas, l'accord vit dans un cookie de l'appareil — jamais une erreur.
// Ce cookie porte l'id du compte (un autre élève sur le même appareil n'en
// hérite pas) ; il est effacé au retrait de l'accord et à la déconnexion.
// -----------------------------------------------------------------------------

/** L'élève a-t-il donné son accord ? Sans réponse lisible de la base : non. Au primaire : jamais. */
export async function iaConsentie(supabase: SupabaseClient, userId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('profiles')
    .select('ia_consentement_le, grade_level')
    .eq('id', userId)
    .maybeSingle<{ ia_consentement_le: string | null; grade_level: string | null }>()
  if (!error) return Boolean(data?.ia_consentement_le) && !iaFermeeA(data?.grade_level)
  if (isMissingSchemaObject(error)) return cookieIaVautPour((await cookies()).get(COOKIE_IA)?.value, userId)
  console.error('[ia] accord illisible :', error.message)
  return false
}

/** Pose ou retire l'accord. `false` : rien n'a pu être enregistré. */
export async function poserAccordIa(supabase: SupabaseClient, userId: string, accepte: boolean): Promise<boolean> {
  const { error } = await supabase
    .from('profiles')
    .update({ ia_consentement_le: accepte ? new Date().toISOString() : null })
    .eq('id', userId)
  const jarre = await cookies()
  if (!error) {
    // Le cookie de repli d'avant la migration ne doit pas survivre à un retrait.
    if (!accepte) jarre.delete(COOKIE_IA)
    return true
  }
  if (!isMissingSchemaObject(error)) {
    console.error('[ia] accord non enregistré :', error.message)
    return false
  }
  if (accepte) {
    jarre.set(COOKIE_IA, userId, { path: '/', maxAge: COOKIE_IA_DUREE_S, sameSite: 'lax', httpOnly: true, secure: true })
  } else {
    jarre.delete(COOKIE_IA)
  }
  return true
}

/** À la déconnexion : l'accord gardé sur l'appareil ne survit pas à la session. */
export async function oublierCookieIa(): Promise<void> {
  ;(await cookies()).delete(COOKIE_IA)
}
