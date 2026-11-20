import { notFound } from 'next/navigation'
import { PARCOURS_PORTAIL } from '@/lib/welcome/portail'
import ApercuPortail from './Apercu'

export const dynamic = 'force-dynamic'

// L'APERÇU DU PORTAIL DE STUDUEL — en développement seulement, sans compte.
// Le modèle de l'entrée de l'app (19/11/2026) : la grille de métal fermée sur
// un soleil éblouissant, un tap l'ouvre, blanc. Rien n'est branché sur
// /bienvenue ni sur le lancement tant que Lucas n'a pas tranché.
//
//   /dev/portail            un NOUVEL élève : Marcel l'accueille et questionne
//   /dev/portail?rang=10   droit dans le parcours, à ce rang (10 = le blocage)
//   /dev/portail?retour=1   un élève qui a déjà un compte : il arrive dans l'app
export default async function ApercuPortailPage({
  searchParams,
}: {
  searchParams: Promise<{ retour?: string; rang?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { retour, rang } = await searchParams
  const depart = Number(rang)
  const valide = rang !== undefined && Number.isInteger(depart) && depart >= 0 && depart < PARCOURS_PORTAIL.length
  return <ApercuPortail retour={retour === '1'} rang={valide ? depart : undefined} />
}
