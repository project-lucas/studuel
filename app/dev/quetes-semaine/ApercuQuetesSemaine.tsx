'use client'

import { useMemo } from 'react'
import CoffreSemaine, { type PorteSemaine } from '@/components/quetes/CoffreSemaine'
import { BAREME_SEMAINE, type EtatSemaine } from '@/lib/quetes-semaine'

function lundiDe(d: Date): string {
  const jour = (d.getUTCDay() + 6) % 7
  const l = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - jour))
  return l.toISOString().slice(0, 10)
}

function plus(cle: string, n: number): string {
  const d = new Date(`${cle}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

function etatDemo(e: string): EtatSemaine | null {
  if (e === 'absente') return null
  const lundi = lundiDe(new Date())
  const jours = (idx: number[]) => idx.map((i) => plus(lundi, i))
  switch (e) {
    case 'pret':
      return { lundi, aujourdhui: plus(lundi, 4), jours: jours([0, 1, 2, 3, 4]), ouvert: false, etoiles: 3 }
    case 'ouvert':
      return { lundi, aujourdhui: plus(lundi, 5), jours: jours([0, 1, 2, 3, 4]), ouvert: true, etoiles: 4 }
    case 'constellation':
      return { lundi, aujourdhui: plus(lundi, 6), jours: jours([0, 2, 3, 4, 6]), ouvert: false, etoiles: 7 }
    case 'rate':
      return { lundi, aujourdhui: plus(lundi, 5), jours: jours([1]), ouvert: false, etoiles: 2 }
    default:
      return { lundi, aujourdhui: plus(lundi, 3), jours: jours([0, 1, 3]), ouvert: false, etoiles: 3 }
  }
}

export default function ApercuQuetesSemaine({ e }: { e: string }) {
  const initial = useMemo(() => etatDemo(e), [e])
  const porte = useMemo<PorteSemaine>(
    () => ({
      relire: async () => initial,
      ouvrir: async () => {
        const etoiles = (initial?.etoiles ?? 0) + 1
        return {
          ok: true,
          gemmes: BAREME_SEMAINE.gemmes,
          constellation: etoiles % BAREME_SEMAINE.etoiles === 0 ? BAREME_SEMAINE.gemmesConstellation : 0,
          etoiles,
        }
      },
    }),
    [initial],
  )
  return (
    <main className="mx-auto max-w-md py-6">
      <div className="carte overflow-hidden">
        <p className="font-heading px-4 pt-4 text-lg font-extrabold">Quêtes de la semaine</p>
        <CoffreSemaine initial={initial} porte={porte} />
      </div>
    </main>
  )
}
