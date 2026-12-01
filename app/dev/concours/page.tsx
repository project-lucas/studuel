import { notFound } from 'next/navigation'
import ConcoursEtablissement from '@/components/amis/ConcoursEtablissement'
import { lireConcours } from '@/lib/amis/concours-etablissement'

export const dynamic = 'force-dynamic'

// L'APERÇU DU CONCOURS DES ÉTABLISSEMENTS (30/11/2026) — en développement
// seulement, sans base ni compte. Les données ont la forme exacte que rend
// `etablissement_concours()` (654), relues par `lireConcours`.
//   /dev/concours            un collège, deux classements
//   /dev/concours?ecole=0    « Quel est ton établissement ? »
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Nathan', 'Jade', 'Louis', 'Chloé', 'Adam', 'Zoé', 'Malo']
const BRUT = {
  niveau: 'college',
  semaine: '2026-11-30',
  ecole: { id: 'e1', nom: 'Collège Jean Moulin', ville: 'Meaux' },
  eleves_total: 10,
  mon_rang: 3,
  mon_xp: 390,
  eleves: PRENOMS.map((prenom, i) => ({ prenom, xp: 520 - i * 50 - (i === 2 ? 30 : 0), rang: i + 1, moi: i === 2 })),
  ecoles_total: 4,
  mon_ecole_rang: 2,
  ecoles: [
    { nom: 'Collège Albert Camus', ville: 'Melun', xp: 4120, eleves: 31, actifs: 18, rang: 1, moi: false },
    { nom: 'Collège Jean Moulin', ville: 'Meaux', xp: 3640, eleves: 10, actifs: 9, rang: 2, moi: true },
    { nom: 'Collège Les Glycines', ville: 'Chelles', xp: 2210, eleves: 14, actifs: 7, rang: 3, moi: false },
    { nom: 'Collège Pasteur', ville: 'Lagny-sur-Marne', xp: 980, eleves: 6, actifs: 3, rang: 4, moi: false },
  ],
}

export default async function ApercuConcoursPage({ searchParams }: { searchParams: Promise<{ ecole?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { ecole } = await searchParams
  const concours = lireConcours(ecole === '0' ? { niveau: 'college', semaine: '2026-11-30', ecole: null } : BRUT)
  if (!concours) return <p className="p-6">Données illisibles.</p>
  return (
    <div className="mx-auto max-w-md p-4 pt-20">
      <ConcoursEtablissement maintenantIso="2026-12-02T18:00:00.000Z" apercu={concours} />
    </div>
  )
}
