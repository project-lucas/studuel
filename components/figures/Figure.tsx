import { rendreFigure } from '@/lib/figures/figures'
import { cn } from '@/lib/utils'

/**
 * Une figure du primaire (lib/figures) : le HTML est calculé par nous, texte
 * échappé, jamais venu d'un élève — d'où l'injection directe.
 */
export default function Figure({ source, className }: { source: string | null | undefined; className?: string }) {
  const html = rendreFigure(source)
  if (!html) return null
  return (
    <div
      className={cn('font-heading my-1 rounded-2xl border-2 border-border bg-card px-3 py-4 text-foreground', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
