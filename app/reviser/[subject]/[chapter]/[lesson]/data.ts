import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import {
  CHAPTER_COLUMNS,
  LESSON_COLUMNS,
  type Subject,
  type Chapter,
  type Lesson,
} from '@/lib/types'
import {
  MATIERES_SUP,
  chercherChapitreSup,
  classesDeMatiere,
  cursusDeMatiere,
  classeSup,
} from '@/lib/superieur/cursus'

// Contexte commun du hub de leçon et de ses supports (cours, révision,
// studygram) : élève connecté + triplet matière/chapitre/leçon cohérent.
export async function loadLessonContext(
  slug: string,
  rawChapterId: string,
  rawLessonId: string,
) {
  const chapterId = decodeURIComponent(rawChapterId)
  const lessonId = decodeURIComponent(rawLessonId)
  const supabase = await createClient()
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const sup = chercherChapitreSup(slug, chapterId)
  if (sup && sup.lessonId === lessonId) {
    const matiereSup = MATIERES_SUP.find((m) => m.slug === slug)
    const cursus = cursusDeMatiere(slug)
    if (!matiereSup || !cursus) notFound()
    const subject: Subject = {
      id: `sup-subj:${matiereSup.slug}`,
      slug: matiereSup.slug,
      name: matiereSup.nom,
      icon: '🎓',
      color: matiereSup.couleur,
      category: 'tronc_commun',
      levels: classesDeMatiere(matiereSup.slug),
    }
    const chapter: Chapter = {
      id: sup.id,
      subject_id: subject.id,
      level: classeSup(cursus, sup.annee),
      title: sup.title,
      position: sup.position,
      theme: sup.theme,
      has_mind_map: false,
    }
    const lesson: Lesson = {
      id: sup.lessonId,
      chapter_id: sup.id,
      title: sup.lessonTitle,
      thumbnail_url: null,
      content: sup.lessonContent,
      position: 1,
      studygram_url: null,
      has_revision_sheet: false,
    }
    return { supabase, user, subject, chapter, lesson }
  }

  type Row = Lesson & { chapter: (Chapter & { subject: Subject }) | null }
  const { data: row } = await supabase
    .from('lessons')
    .select(
      `${LESSON_COLUMNS}, chapter:chapters!inner(${CHAPTER_COLUMNS}, subject:subjects!inner(*))`,
    )
    .eq('id', lessonId)
    .eq('chapter_id', chapterId)
    .maybeSingle<Row>()

  if (!row?.chapter?.subject || row.chapter.subject.slug !== slug) notFound()
  const { chapter: chapterRow, ...lesson } = row
  const { subject, ...chapter } = chapterRow

  return { supabase, user, subject, chapter, lesson: lesson as Lesson }
}
