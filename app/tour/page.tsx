import { redirect } from 'next/navigation'
import Bientot from '@/components/profondeur/Bientot'
import EcranTour from '@/components/profondeur/EcranTour'
import { forceDansLAtelier, lireAtelier, lireTour } from '@/lib/profondeur/server'
import { libelleEtage } from '@/lib/profondeur/tour'
import { etagesDeLaMatiere, matieresDeLaTour } from '@/lib/profondeur/tour-server'
import { toDayKey } from '@/lib/streak'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'La Tour — Studuel' }
export const dynamic = 'force-dynamic'

function aujourdhui(): string {
  return toDayKey(new Date())
}

/**
 * LA TOUR (25/11/2026, migration 628) : les douze étages du mois et la force
 * du héros incarné. Avec la 656 (03/12/2026), la MATIÈRE DU MOIS : son choix,
 * puis le chapitre de chaque étage.
 */
export default async function TourPage() {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/tour')
  const [tour, atelier, { data: profile }] = await Promise.all([
    lireTour(supabase),
    lireAtelier(supabase, 0),
    supabase
      .from('profiles')
      .select('grade_level, selected_subjects')
      .eq('id', user.id)
      .maybeSingle<{ grade_level: string | null; selected_subjects: unknown }>(),
  ])
  if (!tour) return <Bientot titre="La Tour" retour="/defi" />
  const grade = profile?.grade_level ?? null
  const suivies = Array.isArray(profile?.selected_subjects)
    ? (profile.selected_subjects as unknown[]).filter((x): x is string => typeof x === 'string')
    : null

  // La matière du mois, ses étages, et les matières pour la choisir (ou en changer).
  const [matieres, plan] =
    tour.v2 && grade
      ? await Promise.all([matieresDeLaTour(grade, suivies), tour.matiere ? etagesDeLaMatiere(grade, tour.matiere) : null])
      : [[], null]

  return (
    <EcranTour
      tour={tour}
      force={forceDansLAtelier(atelier, atelier?.actif ?? null)}
      jour={aujourdhui()}
      matieres={matieres}
      matiereNom={plan?.matiere.nom ?? null}
      chapitres={plan ? plan.etages.map((c, i) => libelleEtage(i + 1, c.map((x) => x.titre))) : []}
    />
  )
}
