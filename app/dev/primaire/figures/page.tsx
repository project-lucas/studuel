import { notFound } from 'next/navigation'
import Figure from '@/components/figures/Figure'
import { EXEMPLES_DE_FIGURES } from '@/lib/figures/exemples'

// Toutes les figures du primaire (lib/figures), pour les juger d'un coup d'œil.

export default function ApercuFigures() {
  if (process.env.NODE_ENV === 'production') notFound()
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-4 pb-10 sm:grid-cols-2">
      {EXEMPLES_DE_FIGURES.map((e) => (
        <div key={e}>
          <p className="mb-1 text-xs text-foreground/60">{e}</p>
          <Figure source={e} />
        </div>
      ))}
    </div>
  )
}
