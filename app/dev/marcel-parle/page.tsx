import { notFound } from 'next/navigation'
import ApercuMarcelParle from './ApercuMarcelParle'

export const dynamic = 'force-dynamic'

// L'APERÇU DE MARCEL QUI PARLE (19/11/2026) — en développement seulement.
// La tête dans ses trois états (fixe, vivante, qui parle), puis un fil
// d'exemple : la demande, l'attente « Marcel lit ta demande… », la réponse
// qui s'écrit mot à mot pendant que ses lèvres bougent. Sans compte ni base.
//
//   /dev/marcel-parle            une réponse courte
//   /dev/marcel-parle?r=fiche    une fiche (titre, sections, puces)
export default async function ApercuMarcelParlePage({ searchParams }: { searchParams: Promise<{ r?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { r = 'courte' } = await searchParams
  return <ApercuMarcelParle fiche={r === 'fiche'} />
}
