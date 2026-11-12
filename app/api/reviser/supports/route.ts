import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { CHAPTER_COLUMNS, type Chapter, type Subject } from '@/lib/types'
import { loadChapterSupports } from '@/app/reviser/[subject]/[chapter]/supports'
import { chercherChapitreSup } from '@/lib/superieur/cursus'
import { BIENTOT_LABEL, SUPPORT_LABELS, type SupportChip } from '@/lib/subject-template'

// LES SUPPORTS D'UNE FICHE (Cours · Fiche · Quiz · Exercice · Mes erreurs),
// lus quand l'élève déplie sa ligne dans le sommaire — ou juste AVANT, quand
// son doigt se pose (components/reviser/useSupportsDeFiche).
export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const subjectSlug = url.searchParams.get('matiere')
  const chapterId = url.searchParams.get('fiche')
  if (!subjectSlug || !chapterId) return new Response(null, { status: 400 })

  const user = await getCurrentUser()
  if (!user) return new Response(null, { status: 401 })

  const sup = chercherChapitreSup(subjectSlug, decodeURIComponent(chapterId))
  if (sup) {
    const chips: SupportChip[] = [
      {
        kind: 'cours',
        label: SUPPORT_LABELS.cours,
        meta: sup.title,
        badge: null,
        href: `/reviser/${subjectSlug}/${encodeURIComponent(sup.id)}/${encodeURIComponent(sup.lessonId)}/cours`,
        done: false,
      },
      {
        kind: 'quiz',
        label: SUPPORT_LABELS.quiz,
        meta: 'Duel PvP',
        badge: 'PvP',
        href: `/defi/programme/${subjectSlug}`,
        done: false,
      },
      {
        kind: 'ia',
        label: SUPPORT_LABELS.ia,
        meta: BIENTOT_LABEL,
        badge: BIENTOT_LABEL,
        href: '',
        done: false,
        premium: true,
        bientot: true,
      },
    ]
    return Response.json(chips, { headers: { 'Cache-Control': 'no-store' } })
  }

  const supabase = await createClient()
  type Row = Chapter & { subject: Subject | null }
  const { data: row } = await supabase
    .from('chapters')
    .select(`${CHAPTER_COLUMNS}, subject:subjects!inner(*)`)
    .eq('id', chapterId)
    .eq('subjects.slug', subjectSlug)
    .maybeSingle<Row>()
  if (!row?.subject) return Response.json([], { headers: { 'Cache-Control': 'no-store' } })

  const { subject, ...chapter } = row
  const supports = await loadChapterSupports(supabase, user.id, subject.slug, chapter as Chapter)
  return Response.json(supports, { headers: { 'Cache-Control': 'no-store' } })
}
