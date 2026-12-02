import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { getGradeChaptersCached, getSubjectsCached } from '@/lib/catalog'
import { composerPack } from '@/lib/reviser/pack'

// LE PAQUET DE LA CLASSE (02/12/2026) : les dossiers et les images que le
// moteur des temps morts prépare d'avance (components/ChargeurTempsMorts).
//
// Une lecture du profil ; le reste sort du catalogue en cache serveur. Le
// navigateur garde la réponse 10 min : le moteur la redemande à chaque ronde
// sans repasser par ici.
export async function GET(): Promise<Response> {
  const user = await getCurrentUser()
  if (!user) return new Response(null, { status: 401 })

  const supabase = await createClient()
  const [{ data: profil }, matieres] = await Promise.all([
    supabase
      .from('profiles')
      .select('grade_level, selected_subjects')
      .eq('id', user.id)
      .maybeSingle<{ grade_level: string | null; selected_subjects: unknown }>(),
    getSubjectsCached(),
  ])
  const grade = profil?.grade_level
  if (!grade) return Response.json({ dossiers: [], images: [] })

  const chapitres = await getGradeChaptersCached(grade)
  const suivies = Array.isArray(profil.selected_subjects)
    ? (profil.selected_subjects as unknown[]).filter((s): s is string => typeof s === 'string')
    : null

  return Response.json(composerPack({ matieres, chapitres, grade, suivies }), {
    headers: { 'Cache-Control': 'private, max-age=600' },
  })
}
