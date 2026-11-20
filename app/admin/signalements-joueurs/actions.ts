'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { estIdJoueur } from '@/lib/moderation/joueur'

// Les policies de la 619 ne laissent passer que l'admin ; la mise en page
// /admin a déjà fermé la porte aux autres.
const PAGE = '/admin/signalements-joueurs'

function idSignalement(formData: FormData): number | null {
  const id = Number(formData.get('id'))
  return Number.isInteger(id) && id > 0 ? id : null
}

export async function marquerTraiteAction(formData: FormData): Promise<void> {
  const id = idSignalement(formData)
  if (id === null) return
  const supabase = await createClient()
  const { error } = await supabase.from('joueur_signalements').update({ traite_le: new Date().toISOString() }).eq('id', id)
  if (error) console.error('[admin] signalement non marqué :', error.message)
  revalidatePath(PAGE)
}

export async function supprimerSignalementAction(formData: FormData): Promise<void> {
  const id = idSignalement(formData)
  if (id === null) return
  const supabase = await createClient()
  const { error } = await supabase.from('joueur_signalements').delete().eq('id', id)
  if (error) console.error('[admin] signalement non supprimé :', error.message)
  revalidatePath(PAGE)
}

/** Retire le pseudo ou l'avatar du joueur signalé (`joueur_moderer`), puis marque le signalement traité. */
export async function modererJoueurAction(formData: FormData): Promise<void> {
  const id = idSignalement(formData)
  const cible = formData.get('cible')
  const quoi = formData.get('quoi')
  if (id === null || !estIdJoueur(cible) || (quoi !== 'pseudo' && quoi !== 'avatar')) return
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('joueur_moderer', { p_user: cible, p_quoi: quoi })
  if (error || data !== 'ok') {
    console.error('[admin] modération impossible :', error?.message ?? data)
    return
  }
  await supabase.from('joueur_signalements').update({ traite_le: new Date().toISOString() }).eq('id', id)
  revalidatePath(PAGE)
}
