'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { iaConsentie, poserAccordIa } from '@/lib/ia/consentement-server'

// L'accord avant l'IA (20/11/2026, migration 620) : le lire, le donner, le
// retirer. La feuille : components/ia/ConsentementIa.tsx ; le retrait :
// components/compte/AccordIa.tsx.

export async function lireConsentementIa(): Promise<boolean> {
  const user = await getCurrentUser()
  if (!user) return false
  return iaConsentie(await createClient(), user.id)
}

export async function repondreConsentementIa(accepte: boolean): Promise<{ ok: boolean }> {
  const user = await getCurrentUser()
  if (!user) return { ok: false }
  const ok = await poserAccordIa(await createClient(), user.id, accepte === true)
  if (ok) revalidatePath('/compte')
  return { ok }
}
