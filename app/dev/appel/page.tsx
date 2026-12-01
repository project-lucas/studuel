import { notFound } from 'next/navigation'
import EcranAppel from '@/components/marcel/appel/EcranAppel'

export const dynamic = 'force-dynamic'

// L'APERÇU D'« APPELER MARCEL » (30/11/2026) — en développement seulement,
// sans base ni compte : l'écran « Que veux-tu réviser ? ».
//   /dev/appel              gratuit, 5 min d'essai
//   /dev/appel?etat=plus    Studuel+, 30 min cette semaine
//   /dev/appel?etat=fini    essai terminé
export default async function ApercuAppelPage({ searchParams }: { searchParams: Promise<{ etat?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { etat } = await searchParams
  const e =
    etat === 'plus'
      ? { abonne: true, plafond: 1800, utilise: 300, restant: 1500 }
      : etat === 'fini'
        ? { abonne: false, plafond: 300, utilise: 300, restant: 0 }
        : { abonne: false, plafond: 300, utilise: 0, restant: 300 }
  return <EcranAppel etatInitial={e} prenom={null} />
}
