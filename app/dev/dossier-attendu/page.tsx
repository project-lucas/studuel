import { notFound } from 'next/navigation'
import BanniereAttendue from '@/components/reviser/BanniereAttendue'

export const dynamic = 'force-dynamic'

// L'APERÇU DE LA BANNIÈRE AU TAP — en développement seulement (02/12/2026).
//
// Ce que le squelette d'un dossier peint quand l'élève vient de toucher sa
// carte (components/reviser/BanniereAttendue), au-dessus de la plaque neutre
// d'une arrivée par adresse directe :
//
//   /dev/dossier-attendu              Maths
//   /dev/dossier-attendu?m=francais   une autre matière

const MATIERES: Record<string, { name: string; color: string }> = {
  maths: { name: 'Mathématiques', color: '#3b82f6' },
  francais: { name: 'Français', color: '#ec4899' },
  svt: { name: 'SVT', color: '#22c55e' },
  'histoire-geo': { name: 'Histoire-géographie', color: '#f59e0b' },
}

export default async function ApercuDossierAttendu({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { m = 'maths' } = await searchParams
  const matiere = MATIERES[m] ?? MATIERES.maths
  return (
    <div className="mx-auto max-w-md px-4 pb-10">
      <p className="text-muted-foreground mt-4 text-sm">Au tap, depuis la grille :</p>
      <BanniereAttendue apercu={{ slug: m in MATIERES ? m : 'maths', ...matiere }} />
      <p className="text-muted-foreground mt-8 text-sm">Par une adresse directe :</p>
      <BanniereAttendue />
    </div>
  )
}
