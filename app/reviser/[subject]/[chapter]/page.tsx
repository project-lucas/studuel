import { notFound, redirect } from 'next/navigation'
import EnTetePage from '@/components/reviser/EnTetePage'
import SupportChips from '@/components/reviser/SupportChips'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { CHAPTER_COLUMNS, type Chapter, type Subject } from '@/lib/types'
import { BIENTOT_LABEL, SUPPORT_LABELS, type SupportChip } from '@/lib/subject-template'
import { MATIERES_SUP, chercherChapitreSup } from '@/lib/superieur/cursus'
import { loadChapterSupports } from './supports'

export const dynamic = 'force-dynamic'

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>
}) {
  const { subject: slug, chapter: rawChapterId } = await params
  const chapterId = decodeURIComponent(rawChapterId)
  const supabase = await createClient()
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const sup = chercherChapitreSup(slug, chapterId)
  if (sup) {
    const matiereSup = MATIERES_SUP.find((m) => m.slug === slug)
    const supports: SupportChip[] = [
      {
        kind: 'cours',
        label: SUPPORT_LABELS.cours,
        meta: sup.title,
        badge: null,
        href: `/reviser/${slug}/${encodeURIComponent(sup.id)}/${encodeURIComponent(sup.lessonId)}/cours`,
        done: false,
      },
      {
        kind: 'quiz',
        label: SUPPORT_LABELS.quiz,
        meta: 'Duel PvP',
        badge: 'PvP',
        href: `/defi/programme/${slug}`,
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
    return (
      <div className="mx-auto w-full max-w-2xl">
        <EnTetePage
          retour={{ fallback: `/reviser/${slug}` }}
          titre={sup.title}
          sousTitre={matiereSup?.nom ?? slug}
        />

        <div className="mt-6">
          <h2 className="titre-section text-center">
            Par quoi tu commences ?
          </h2>
          <p className="mt-0.5 mb-5 text-center text-sm text-muted-foreground">
            Tout ce chapitre, dans le format qui te va.
          </p>
          <SupportChips
            chips={supports}
            layout="grid"
            label={`Travailler ${sup.title}`}
          />
        </div>
      </div>
    )
  }

  type Row = Chapter & { subject: Subject | null }
  const { data: row } = await supabase
    .from('chapters')
    .select(`${CHAPTER_COLUMNS}, subject:subjects!inner(*)`)
    .eq('id', chapterId)
    .eq('subjects.slug', slug)
    .maybeSingle<Row>()
  if (!row?.subject) notFound()

  const { subject, ...chapter } = row
  const supports = await loadChapterSupports(
    supabase,
    user.id,
    subject.slug,
    chapter as Chapter,
  )

  if (supports.length === 0) redirect(`/reviser/${slug}`)

  return (
    <div className="mx-auto w-full max-w-2xl">
      <EnTetePage
        retour={{ fallback: `/reviser/${subject.slug}` }}
        titre={chapter.title}
        sousTitre={subject.name}
      />

      <div className="mt-6">
        <h2 className="titre-section text-center">
          Par quoi tu commences ?
        </h2>
        <p className="mt-0.5 mb-5 text-center text-sm text-muted-foreground">
          Tout ce chapitre, dans le format qui te va.
        </p>
        <SupportChips
          chips={supports}
          layout="grid"
          label={`Travailler ${chapter.title}`}
        />
      </div>
    </div>
  )
}
