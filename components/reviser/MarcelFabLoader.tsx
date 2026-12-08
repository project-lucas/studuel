import MarcelFab from '@/components/reviser/MarcelFab'
import { iaFermeeA } from '@/lib/ia/consentement'
import { createClient } from '@/lib/supabase/server'

/**
 * La tête de Marcel mène à son chat, donc à une IA : elle ne se montre pas du CP
 * au CM2 (08/12/2026). Sous un <Suspense> de la mise en page : rien n'attend.
 */
export default async function MarcelFabLoader({ userId }: { userId: string }) {
  const supabase = await createClient()
  const { data } = await supabase
    .from('profiles')
    .select('grade_level')
    .eq('id', userId)
    .maybeSingle<{ grade_level: string | null }>()
  return iaFermeeA(data?.grade_level) ? null : <MarcelFab />
}
