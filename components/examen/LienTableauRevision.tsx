import Link from 'next/link'
import { ListChecks } from 'lucide-react'
import { NOMS_EXAMENS, examenDuTableau } from '@/lib/tableau-revision'

/**
 * LA PORTE DU TABLEAU DE RÉVISION sur l'accueil Réviser (25/11/2026), en 3e,
 * 1re et Terminale seulement.
 *
 * UN ROND, PLUS UNE LIGNE (25/11/2026 au soir, Lucas : « garde l'icône (to
 * do) et mets-la à côté de l'icône stylo ») : le même disque blanc que le
 * crayon et l'étoile de la rangée des commandes, posé juste à gauche du
 * crayon. Le libellé vit dans l'aria-label et le title.
 */
export default function LienTableauRevision({ classe }: { classe: string | null }) {
  const examen = examenDuTableau(classe)
  if (!examen) return null
  const libelle = `Mon tableau de révision : ${NOMS_EXAMENS[examen]}`
  return (
    <Link
      href="/examen/tableau"
      aria-label={libelle}
      title="Mon tableau de révision"
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm ring-1 ring-black/5 transition active:translate-y-px"
    >
      <ListChecks aria-hidden="true" className="size-5" strokeWidth={2.4} />
    </Link>
  )
}
