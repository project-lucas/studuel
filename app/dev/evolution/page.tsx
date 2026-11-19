import { notFound } from 'next/navigation'
import { blasonDeLigue } from '@/lib/ligue-place'
import ApercuEvolution from './ApercuEvolution'

export const dynamic = 'force-dynamic'

// L'ÉVOLUTION DU HÉROS — LE MODÈLE (13/11/2026, docs/CADRAGE-EVOLUTION-HEROS.md).
// En développement seulement, sans compte : ce que Lucas juge AVANT la série.
//
//   /dev/evolution                  la chambre des exploits (vitrine + familier)
//   /dev/evolution?vue=familier     les trois familiers, quatre stades chacun
//   /dev/evolution?vue=tenue        les quatre tenues du Rôdeur, en pied et en vignette
//   /dev/evolution?vue=garde-robe   les couvre-chefs posés sur le visage

const VUES = ['chambre', 'familier', 'tenue', 'garde-robe'] as const
type Vue = (typeof VUES)[number]

export default async function ApercuEvolutionPage({ searchParams }: { searchParams: Promise<{ vue?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const q = await searchParams
  const vue: Vue = (VUES as readonly string[]).includes(q.vue ?? '') ? (q.vue as Vue) : 'chambre'
  const blason = blasonDeLigue(10)
  return <ApercuEvolution vueInitiale={vue} blason={{ src: blason.tier.image, label: blason.label }} />
}
