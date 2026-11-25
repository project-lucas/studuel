import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { SupabaseClient } from '@supabase/supabase-js'
import Bientot from '@/components/profondeur/Bientot'
import EnTetePage from '@/components/reviser/EnTetePage'
import TableauRevision from '@/components/examen/TableauRevision'
import { Button } from '@/components/ui/button'
import { getGradeChaptersCached, getSubjectsCached } from '@/lib/catalog'
import { getServerAuth } from '@/lib/supabase/user'
import { examenDuTableau, lignesParDefaut, normaliserTableau, type ExamenTableau, type Tableau } from '@/lib/tableau-revision'

export const metadata = { title: 'Mon tableau de révision — Studuel' }
export const dynamic = 'force-dynamic'

async function lire(supabase: SupabaseClient, examen: ExamenTableau): Promise<Tableau | null> {
  try {
    const { data, error } = await supabase.rpc('tableau_revision_etat', { p_examen: examen })
    if (error || data === null) return null
    return normaliserTableau(data, examen)
  } catch {
    return null
  }
}

/**
 * LE TABLEAU DE RÉVISION (25/11/2026, migration 630) : les matières d'examen
 * de l'élève, leurs chapitres, et le degré de maîtrise qu'il se donne. La
 * PREMIÈRE ouverture pose les chapitres du catalogue (3e, Terminale) ; en
 * Première, les quatre objets d'étude attendent les textes de sa liste d'oral.
 */
export default async function TableauPage() {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/examen/tableau')

  const { data: profil } = await supabase
    .from('profiles')
    .select('grade_level, selected_subjects')
    .eq('id', user.id)
    .maybeSingle<{ grade_level: string | null; selected_subjects: unknown }>()
  const classe = profil?.grade_level ?? null
  const examen = examenDuTableau(classe)

  if (!classe || !examen) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
        <EnTetePage retour={{ fallback: '/reviser' }} titre="Tableau de révision" enLigne />
        <section className="carte p-5 text-center">
          <p className="text-sm font-bold text-balance">
            Le tableau de révision s’ouvre l’année d’un examen : en 3e (le brevet), en 1re (le bac de français) et en Terminale (le bac).
          </p>
          <Button asChild size="lg" className="mt-4 w-full">
            <Link href="/reviser">Réviser</Link>
          </Button>
        </section>
      </div>
    )
  }

  let tableau = await lire(supabase, examen)
  if (!tableau) return <Bientot titre="Tableau de révision" retour="/reviser" />

  if (!tableau.initialise) {
    const [matieres, chapitres] = await Promise.all([getSubjectsCached(), getGradeChaptersCached(classe)])
    const choisies = Array.isArray(profil?.selected_subjects) ? (profil.selected_subjects as string[]) : null
    const lignes = lignesParDefaut(classe, choisies, matieres, chapitres)
    // En Première rien n'est posé : on n'initialise pas, l'élève ajoutera ses textes.
    if (lignes.length > 0) {
      await supabase.rpc('tableau_revision_initialiser', { p_examen: examen, p_lignes: lignes })
      tableau = (await lire(supabase, examen)) ?? tableau
    }
  }

  return <TableauRevision tableau={tableau} />
}
