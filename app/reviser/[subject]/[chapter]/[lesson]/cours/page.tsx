import LessonCompleteButton from '@/components/LessonCompleteButton'
import LessonPrintButton from '@/components/LessonPrintButton'
import LessonRichContent from '@/components/LessonRichContent'
import ModeMemoire from '@/components/ModeMemoire'
import PrechargeAuRepos from '@/components/PrechargeAuRepos'
import EcouterCours from '@/components/cours/EcouterCours'
import SuiviLecture from '@/components/cours/SuiviLecture'
import EnTetePage from '@/components/reviser/EnTetePage'
import SupportChips from '@/components/reviser/SupportChips'
import { compterMots } from '@/lib/lecture'
import { pagesAuRepos } from '@/lib/precharge-repos'
import { estPrimaire, lectureVoix } from '@/lib/primaire'
import { typographie } from '@/lib/typographie'
import { loadLessonContext } from '../data'
import { loadChapterSupports } from '../../supports'

export const dynamic = 'force-dynamic'

// Support « Cours » : la leçon rédigée, mise en page cahier (parties
// numérotées, puces ✱, idées clés fléchées). Terminer le cours pose le
// plancher de 30 % du chapitre et remplit l'anneau de la leçon.
export default async function CoursPage({
  params,
}: {
  params: Promise<{ subject: string; chapter: string; lesson: string }>
}) {
  const { subject: slug, chapter: chapterId, lesson: lessonId } = await params
  const { supabase, user, subject, chapter, lesson } = await loadLessonContext(
    slug,
    chapterId,
    lessonId,
  )

  const [{ data: completion }, supports] = await Promise.all([
    supabase
      .from('lesson_completions')
      .select('id')
      .eq('user_id', user.id)
      .eq('lesson_id', lesson.id)
      .maybeSingle<{ id: string }>(),
    loadChapterSupports(supabase, user.id, subject.slug, chapter, lesson.id),
  ])

  const primaire = estPrimaire(chapter.level)

  // Une feuille imprimée quitte l'app : sans la matière sous le titre, l'élève
  // retrouve un titre nu au fond de son classeur, sans savoir d'où il vient. À
  // l'écran, la ligne situe la leçon dans sa fiche — utile par un lien direct.
  const sousTitre =
    lesson.title.trim() !== chapter.title.trim()
      ? `${subject.name} · ${lesson.title}`
      : subject.name

  return (
    // `feuille-impression` : le repère qu'attend le bloc `@media print` de
    // globals.css pour ne garder QUE le cours sur le papier. Le cours est posé
    // sur le mur crème de l'app, sans bandeau coloré ni feuille opaque (audit
    // du 23/09/2026) : l'en-tête est celui de toutes les pages de Réviser.
    <div className="feuille-impression mx-auto w-full max-w-2xl">
      {/* Pendant la lecture (des minutes, sans réseau), la suite se prépare :
          le quiz, la leçon suivante, le cahier (lib/precharge-repos). */}
      <PrechargeAuRepos pages={pagesAuRepos(supports.filter((c) => c.kind !== 'cours' || !c.href.endsWith(`/${lesson.id}/cours`)))} tempsMort="lecture" />
      {/* `entete-cours` : sur papier, le bloc print remplace l'en-tête par un
          filet sous le titre. Le retour et l'impression se font face dans la
          rangée `sans-papier` d'EnTetePage : l'un ramène en arrière, l'autre
          emporte la feuille, aucun des deux n'a sa place sur le papier.

          LE TITRE DE LA PAGE EST CELUI DE LA FICHE — le mot sur lequel l'élève
          vient de taper (« Les noms »). Il portait le titre de la leçon
          (« Dénombrables, indénombrables, pluriels irréguliers ») : on
          atterrissait sur un intitulé qu'on n'avait pas choisi. La leçon, elle,
          se dit dessous — quand elle a son propre nom. */}
      <EnTetePage
        className="entete-cours"
        retour={{ fallback: `/reviser/${subject.slug}` }}
        droite={<LessonPrintButton />}
        titre={typographie(chapter.title)}
        sousTitre={typographie(sousTitre)}
      />

      <div className="mt-6">
        {/* Un CP ne lit pas encore : Marcel lit la leçon. */}
        {lectureVoix(chapter.level, subject.slug) ? <EcouterCours contenu={lesson.content} /> : null}
        {/* Le mode mémoire (26/10/2026) : un bouton cache les mots-clés du
            cours, un tap sur chacun le révèle. Le cours reste rendu par le
            serveur, l'enveloppe ne fait que poser le cache. */}
        {/* Le cours ENTAMÉ (28/10/2026, effet Zeigarnik) : jusqu'où l'élève a
            lu, gardé dans le navigateur, et « Reprendre où tu t'étais
            arrêté » à la réouverture. */}
        <SuiviLecture
          lecon={{
            lessonId: lesson.id,
            titre: chapter.title,
            matiere: subject.name,
            subjectSlug: subject.slug,
            href: `/reviser/${subject.slug}/${chapter.id}/${lesson.id}/cours`,
          }}
          dejaLu={Boolean(completion)}
        >
          <ModeMemoire>
            {/* Le primaire : écrit plus gros (lib/primaire). */}
            <div data-primaire={primaire ? '' : undefined}>
              <LessonRichContent
                content={lesson.content ?? 'Contenu à venir.'}
                className={primaire ? 'text-lg' : undefined}
              />
            </div>
          </ModeMemoire>
        </SuiviLecture>

        {/* Le pied de page : une invitation à continuer DANS l'app. Sur
            papier, un bouton qui ne se clique pas n'est qu'une tache. */}
        <div className="sans-papier mt-8 border-t pt-6">
          <LessonCompleteButton
            lessonId={lesson.id}
            initialDone={Boolean(completion)}
            mots={compterMots(lesson.content)}
          />

          {/* La suite, sur place. Le cours ne se terminait que par « Tester
              mes connaissances » : pour la fiche ou
              l'exercice du MÊME chapitre, il fallait remonter à la page
              matière et changer d'onglet. Les supports sont ici, rangés sous
              leurs verbes et calés sur la leçon qu'on vient de lire. */}
          {/* COMPACT, À L'HORIZONTALE (26/10/2026, Lucas : « compacte, mets les
              blocs à l'horizontale plutôt qu'à la verticale, j'aimerais limiter
              le scrolling ») : la grille de grandes tuiles sous deux verbes
              faisait deux écrans ; ici, la rangée de raccourcis de la fiche du
              programme (`layout="fiche"`), tous sur UNE ligne, et un titre d'une
              ligne. Le cours est déjà dessus : la rangée le laisse de côté. */}
          {supports.length > 0 ? (
            <section className="carte mt-6 p-3" aria-labelledby="suite-du-chapitre">
              <h2 id="suite-du-chapitre" className="titre-section px-1 text-base">
                Et maintenant ?
              </h2>
              <div className="mt-1.5">
                <SupportChips
                  chips={supports.filter((c) => c.kind !== 'cours')}
                  layout="fiche"
                  label={`S’entraîner sur ${chapter.title}`}
                />
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  )
}
