import { cn } from '@/lib/utils'
import { subjectVignette } from '@/lib/subject-style'

/** Le médaillon d’une matière (son identité, jamais un fond) — contrôles et tuiles de l’écran de Marcel. */
export default function VignetteMatiere({ slug, taille }: { slug: string | null; taille: string }) {
  const src = slug ? subjectVignette(slug) : null
  return (
    <span className={cn('bg-card grid shrink-0 place-items-center overflow-hidden rounded-xl border', taille)}>
      {src ? (
        // Petite vignette WebP déjà au bon format : pas d'optimiseur.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" aria-hidden="true" className="size-[85%] object-contain" />
      ) : (
        <span className="bg-secondary size-full" aria-hidden="true" />
      )}
    </span>
  )
}
