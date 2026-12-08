import Link from 'next/link'
import { notFound } from 'next/navigation'
import LessonRichContent from '@/components/LessonRichContent'
import EcouterCours from '@/components/cours/EcouterCours'
import EnTetePage from '@/components/reviser/EnTetePage'
import { Button } from '@/components/ui/button'
import { lectureVoix } from '@/lib/primaire'
import { modelePrimaire } from './modeles'

// L'APERÇU DU PRIMAIRE — en développement seulement (08/12/2026).
// Les modèles à valider, lus dans leur module : rien n'est en base.
// `?classe=cp` montre le CP ; sans rien, le CM2.
//
//   /dev/primaire                             la leçon, lue par Marcel
//   /dev/primaire/quiz                        le quiz Débutant (sans chrono)
//   /dev/primaire/quiz?niveau=intermediaire
export const dynamic = 'force-dynamic'

export default async function ApercuPrimaire({
  searchParams,
}: {
  searchParams: Promise<{ classe?: string; n?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { cle, classe, matiere, chapitre } = modelePrimaire((await searchParams).classe, (await searchParams).n)

  return (
    <div className="mx-auto w-full max-w-2xl">
      <EnTetePage
        retour={{ fallback: '/dev' }}
        titre={chapitre.titre}
        sousTitre={`${matiere.nom} · ${classe} · ${chapitre.lecon.titre}`}
      />
      <div className="mt-6">
        {lectureVoix(classe) ? <EcouterCours contenu={chapitre.lecon.cours} /> : null}
        <div data-primaire="">
          <LessonRichContent content={chapitre.lecon.cours} className="text-lg" />
        </div>
        <Button asChild size="lg" className="mt-8 w-full">
          <Link href={`/dev/primaire/quiz?classe=${cle}`}>Jouer le quiz</Link>
        </Button>
      </div>
    </div>
  )
}
