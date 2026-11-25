import { notFound } from 'next/navigation'
import { PARCOURS_PORTAIL } from '@/lib/welcome/portail'
import ApercuPortail from './Apercu'

export const dynamic = 'force-dynamic'

// L'APERÇU DE L'ENTRÉE DE STUDUEL — en développement seulement, sans compte.
// La même entrée que /bienvenue (23/11/2026) : le paysage vivant, « Entrer »,
// Marcel adossé au mur qui accueille et questionne, le choix du héros.
//
//   /dev/portail            depuis le paysage
//   /dev/portail?rang=10   droit chez Marcel, à ce rang (10 = le blocage)
export default async function ApercuPortailPage({
  searchParams,
}: {
  searchParams: Promise<{ rang?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { rang } = await searchParams
  const depart = Number(rang)
  const valide = rang !== undefined && Number.isInteger(depart) && depart >= 0 && depart < PARCOURS_PORTAIL.length
  return <ApercuPortail rang={valide ? depart : undefined} />
}
