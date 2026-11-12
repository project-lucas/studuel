import { notFound } from 'next/navigation'
import ApercuRente from './ApercuRente'

export const dynamic = 'force-dynamic'

// L'APERÇU DE LA RENTE DU JOUR — en développement seulement.
//
// La bourse du rentier (components/rente/BourseRente) sans base ni compte :
// le versement passe par une porte de démo qui répond comme le serveur, pour
// jouer toute l'animation autant de fois qu'on veut (« Rejouer »).
//
//   /dev/rente-du-jour                     9 gemmes
//   /dev/rente-du-jour?montant=30          un autre montant
//   /dev/rente-du-jour?e=deja              la base répond « déjà reçue »
//   /dev/rente-du-jour?e=lent              le réseau met 2 s à répondre
export default async function ApercuRentePage({
  searchParams,
}: {
  searchParams: Promise<{ montant?: string; e?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { montant = '9', e = 'ok' } = await searchParams
  const m = Math.max(1, Math.min(500, Math.floor(Number(montant) || 9)))
  return <ApercuRente montant={m} e={e} />
}
