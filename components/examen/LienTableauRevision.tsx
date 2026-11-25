import Link from 'next/link'
import { ChevronRight, ListChecks } from 'lucide-react'
import { NOMS_EXAMENS, examenDuTableau, nomDeLigne } from '@/lib/tableau-revision'

/**
 * LA PORTE DU TABLEAU DE RÉVISION sur l'accueil Réviser (25/11/2026) : une
 * ligne, sous celle du mode examen, en 3e, 1re et Terminale seulement.
 */
export default function LienTableauRevision({ classe }: { classe: string | null }) {
  const examen = examenDuTableau(classe)
  if (!examen) return null
  return (
    <Link
      href="/examen/tableau"
      className="carte flex min-h-14 items-center gap-3 px-3.5 py-2.5 transition active:translate-y-px"
      aria-label={`Mon tableau de révision : ${NOMS_EXAMENS[examen]}`}
    >
      <span className="bg-secondary text-primary grid size-10 shrink-0 place-items-center rounded-2xl">
        <ListChecks aria-hidden="true" className="size-5" strokeWidth={2.4} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-heading block text-[15px] leading-tight font-extrabold">Mon tableau de révision</span>
        <span className="text-muted-foreground block truncate text-xs font-semibold">
          Tes {nomDeLigne(examen).pluriel}, et où tu en es sur chacun
        </span>
      </span>
      <ChevronRight aria-hidden="true" className="text-muted-foreground size-5 shrink-0" />
    </Link>
  )
}
