'use server'

import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { normaliserResultat, type ResultatAction } from '@/lib/profondeur/messages'
import { MATIERE_MAX, TITRE_MAX, nettoyer, type ExamenTableau } from '@/lib/tableau-revision'

// LE TABLEAU DE RÉVISION (630) : noter, renommer, supprimer, ajouter. Le
// tableau n'appartient qu'à l'élève ; chaque RPC vérifie que la ligne est la
// sienne et borne les textes. Une base sans la 630 répond « bientôt ».

const BIENTOT: ResultatAction = { ok: false, raison: 'bientot' }
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const EXAMENS: readonly string[] = ['brevet', 'bac-francais', 'bac']

async function appeler(fn: string, args: Record<string, unknown>): Promise<ResultatAction> {
  const user = await getCurrentUser()
  if (!user) return { ok: false, raison: 'anonyme' }
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.rpc(fn, args)
    if (error) return BIENTOT
    return normaliserResultat(data)
  } catch {
    return BIENTOT
  }
}

export async function noterLigne(id: string, maitrise: number): Promise<ResultatAction> {
  if (!UUID.test(id)) return { ok: false, raison: 'ligne' }
  return appeler('tableau_revision_noter', { p_id: id, p_maitrise: Math.max(0, Math.min(4, Math.floor(Number(maitrise) || 0))) })
}

export async function renommerLigne(id: string, titre: string): Promise<ResultatAction> {
  if (!UUID.test(id)) return { ok: false, raison: 'ligne' }
  const propre = nettoyer(String(titre ?? ''), TITRE_MAX)
  if (!propre) return { ok: false, raison: 'titre' }
  return appeler('tableau_revision_renommer', { p_id: id, p_titre: propre })
}

export async function supprimerLigne(id: string): Promise<ResultatAction> {
  if (!UUID.test(id)) return { ok: false, raison: 'ligne' }
  return appeler('tableau_revision_supprimer', { p_id: id })
}

export async function ajouterLigne(examen: ExamenTableau, matiere: string, titre: string): Promise<ResultatAction> {
  if (!EXAMENS.includes(examen)) return { ok: false, raison: 'examen' }
  const m = nettoyer(String(matiere ?? ''), MATIERE_MAX)
  const t = nettoyer(String(titre ?? ''), TITRE_MAX)
  if (!m) return { ok: false, raison: 'matiere' }
  if (!t) return { ok: false, raison: 'titre' }
  return appeler('tableau_revision_ajouter', { p_examen: examen, p_matiere: m, p_titre: t })
}
