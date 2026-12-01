'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

// Les policies de 653 ne laissent passer que l'admin ; la mise en page /admin
// a déjà fermé la porte aux autres.
export async function marquerQuestionTraiteeAction(formData: FormData): Promise<void> {
  const id = Number(formData.get('id'))
  if (!Number.isInteger(id) || id <= 0) return
  const supabase = await createClient()
  await supabase.from('question_signalements').update({ traite_le: new Date().toISOString() }).eq('id', id)
  revalidatePath('/admin/signalements-questions')
}

export async function supprimerSignalementQuestionAction(formData: FormData): Promise<void> {
  const id = Number(formData.get('id'))
  if (!Number.isInteger(id) || id <= 0) return
  const supabase = await createClient()
  await supabase.from('question_signalements').delete().eq('id', id)
  revalidatePath('/admin/signalements-questions')
}
