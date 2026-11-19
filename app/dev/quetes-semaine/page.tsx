import { notFound } from 'next/navigation'
import ApercuQuetesSemaine from './ApercuQuetesSemaine'

export const dynamic = 'force-dynamic'

// L'APERÇU DES QUÊTES DE LA SEMAINE (19/11/2026, migration 617) — en
// développement seulement. La feuille du menu de l'arène sur une semaine
// d'exemple, sans base : la porte de démo répond comme le serveur.
//
//   /dev/quetes-semaine                 3 jours sur 5, trois étoiles
//   /dev/quetes-semaine?e=pret          5 jours : le coffre s'ouvre
//   /dev/quetes-semaine?e=ouvert        déjà ouvert cette semaine
//   /dev/quetes-semaine?e=constellation la 8e étoile tombe à l'ouverture
//   /dev/quetes-semaine?e=rate          plus atteignable cette semaine
//   /dev/quetes-semaine?e=absente       la migration 617 n'est pas en base
export default async function ApercuQuetesSemainePage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { e = 'encours' } = await searchParams
  return <ApercuQuetesSemaine e={e} />
}
