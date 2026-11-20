'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { isMissingSchemaObject } from '@/lib/schema-fallback'
import {
  estIdJoueur,
  estRaisonJoueur,
  lireBloques,
  lireCode,
  messageBlocage,
  messageSignalementJoueur,
  nettoyerDetail,
  type CodeModeration,
  type JoueurBloque,
} from '@/lib/moderation/joueur'

// -----------------------------------------------------------------------------
// SIGNALER ET BLOQUER UN JOUEUR (20/11/2026, migration 619). La base revérifie
// tout (raison, limite du jour, cible) : ici, on valide la forme et on relaie.
// Tant que la 619 n'est pas en base, chaque action répond « bientôt » — jamais
// une erreur à l'écran.
// -----------------------------------------------------------------------------

export type ResultatModeration = { ok: boolean; message: string }

type ErreurRpc = { code?: string | null; message: string } | null

function codeDe(data: unknown, error: ErreurRpc, journal: string): CodeModeration {
  if (!error) return lireCode(data)
  if (isMissingSchemaObject(error)) return 'absent'
  console.error(`[moderation] ${journal} :`, error.message)
  return 'panne'
}

/** « Signaler ce joueur » : la raison, et un détail facultatif. */
export async function signalerJoueur(cibleId: string, raison: string, detail?: string): Promise<ResultatModeration> {
  if (!estIdJoueur(cibleId) || !estRaisonJoueur(raison)) {
    return { ok: false, message: messageSignalementJoueur('invalide') }
  }
  const user = await getCurrentUser()
  if (!user) return { ok: false, message: messageSignalementJoueur('anonyme') }

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('joueur_signaler', {
    p_cible: cibleId,
    p_raison: raison,
    p_detail: nettoyerDetail(String(detail ?? '')),
  })
  const code = codeDe(data, error, 'signalement impossible')
  // « Déjà signalé » est une bonne nouvelle pour l'élève : l'équipe l'a.
  return { ok: code === 'ok' || code === 'deja', message: messageSignalementJoueur(code) }
}

/** « Bloquer ce joueur » : plus d'invitation ni de défi, il sort de la liste d'amis. */
export async function bloquerJoueur(cibleId: string): Promise<ResultatModeration> {
  if (!estIdJoueur(cibleId)) return { ok: false, message: messageBlocage('invalide') }
  const user = await getCurrentUser()
  if (!user) return { ok: false, message: messageBlocage('anonyme') }

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('joueur_bloquer', { p_cible: cibleId })
  const code = codeDe(data, error, 'blocage impossible')
  if (code === 'ok') {
    revalidatePath('/amis')
    revalidatePath('/compte')
  }
  return { ok: code === 'ok', message: messageBlocage(code) }
}

/** « Débloquer », depuis Mon compte. */
export async function debloquerJoueur(cibleId: string): Promise<ResultatModeration> {
  if (!estIdJoueur(cibleId)) return { ok: false, message: messageBlocage('invalide') }
  const user = await getCurrentUser()
  if (!user) return { ok: false, message: messageBlocage('anonyme') }

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('joueur_debloquer', { p_cible: cibleId })
  const code = codeDe(data, error, 'déblocage impossible')
  if (code === 'ok') revalidatePath('/compte')
  return { ok: code === 'ok', message: code === 'ok' ? 'Ce joueur est débloqué.' : messageBlocage(code) }
}

/**
 * Les joueurs que j'ai bloqués. `null` : la migration 619 n'est pas en base
 * (ou la lecture a échoué) — l'écran ne montre alors pas la liste.
 */
export async function lireJoueursBloques(): Promise<JoueurBloque[] | null> {
  const user = await getCurrentUser()
  if (!user) return null
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('mes_blocages')
  if (error) {
    if (!isMissingSchemaObject(error)) console.error('[moderation] liste des blocages illisible :', error.message)
    return null
  }
  return lireBloques(data)
}
