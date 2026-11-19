import { notFound, redirect } from 'next/navigation'
import LecteurChapitre from '@/components/chronique/LecteurChapitre'
import { chapitreParId, estOuvert } from '@/lib/lore/chronique'
import { lireChronique } from '@/lib/lore/chronique-server'
import { getServerAuth } from '@/lib/supabase/user'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const chapitre = chapitreParId((await params).id)
  return { title: chapitre ? `${chapitre.titre} — La Chronique — Studuel` : 'La Chronique — Studuel' }
}

/**
 * UN CHAPITRE DE LA CHRONIQUE (19/11/2026) — plein écran (`lib/quiz-chrome`,
 * préfixe `/chronique/`). Un chapitre encore fermé renvoie à la liste, qui dit
 * ce qu'il faut pour l'ouvrir. `?lettre=1` rouvre directement la lettre.
 */
export default async function ChapitrePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ lettre?: string }>
}) {
  const { id } = await params
  const chapitre = chapitreParId(id)
  if (!chapitre) notFound()
  const { supabase, user } = await getServerAuth()
  if (!user) redirect(`/login?next=/chronique/${chapitre.id}`)
  const { etat } = await lireChronique(supabase, user.id)
  if (!estOuvert(chapitre.condition, etat)) redirect('/chronique')
  const { lettre } = await searchParams
  return <LecteurChapitre id={chapitre.id} lettreDAbord={lettre === '1'} />
}
