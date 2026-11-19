import { notFound } from 'next/navigation'
import EcranChronique from '@/components/chronique/EcranChronique'
import { CHAPITRE_IDS, estChapitreId } from '@/lib/lore/chronique'
import ApercuChapitre from './Apercu'

export const dynamic = 'force-dynamic'

// L'APERÇU DE LA CHRONIQUE (19/11/2026) — en développement seulement, sans
// compte, rien n'est écrit en base.
//
//   /dev/chronique                          la liste, joueur de niveau 6
//   /dev/chronique?niveau=12&gardiens=imperator,sphinx&vus=page-blanche
//   /dev/chronique?chapitre=ailes           le film puis la lettre
//   /dev/chronique?chapitre=ruines&lettre=1 la lettre seule
export default async function ApercuChroniquePage({
  searchParams,
}: {
  searchParams: Promise<{ niveau?: string; gardiens?: string; vus?: string; jour?: string; chapitre?: string; lettre?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const p = await searchParams
  if (estChapitreId(p.chapitre)) return <ApercuChapitre id={p.chapitre} lettre={p.lettre === '1'} />
  const gardiens = (p.gardiens ?? 'imperator').split(',').filter(Boolean)
  const vus = (p.vus ?? 'page-blanche').split(',').filter((v) => (CHAPITRE_IDS as readonly string[]).includes(v))
  return (
    <EcranChronique
      etat={{ niveau: Number(p.niveau) || 6, gardiensVaincus: gardiens.length, aujourdhui: p.jour ?? '2026-11-19' }}
      vusServeur={vus}
      gardiensVaincus={gardiens}
    />
  )
}
