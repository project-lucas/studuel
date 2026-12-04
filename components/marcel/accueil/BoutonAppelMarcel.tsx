'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { Phone } from 'lucide-react'
import PortailFixe from '@/components/PortailFixe'
import { sfx } from '@/lib/sounds'

/** Classe posée sur <html> tant que la pastille est à l'écran : le courrier flottant monte d'un cran. */
const CLASSE_APPEL = 'appel-marcel'

/**
 * « Appeler Marcel » (30/11/2026) : la porte de l'appel vocal.
 *
 * PASTILLE FLOTTANTE DEPUIS LE 03/12/2026 (Lucas : « Appeler Marcel prend
 * toujours toute l'horizontale, je préfère une icône flottante » ; l'écran de
 * Marcel doit tenir sans défiler). Un rond vert avec le combiné, posé en bas à
 * droite JUSTE AU-DESSUS du champ : il suit sa hauteur par `--champ-marcel`
 * (components/marcel/useHauteurChamp). Vert comme un téléphone ; le violet
 * plein reste à l'action de la carte de Marcel.
 */
export default function BoutonAppelMarcel() {
  useEffect(() => {
    document.documentElement.classList.add(CLASSE_APPEL)
    return () => document.documentElement.classList.remove(CLASSE_APPEL)
  }, [])

  return (
    <PortailFixe>
      <Link
        href="/marcel/appel"
        onClick={() => sfx.tap()}
        aria-label="Appeler Marcel : réviser à voix haute avec lui"
        title="Appeler Marcel"
        className="bg-success text-primary-foreground ring-card fixed right-4 bottom-24 z-40 grid size-14 place-items-center rounded-full shadow-[0_4px_0_color-mix(in_oklch,var(--success),black_28%),0_8px_18px_color-mix(in_oklch,var(--foreground),transparent_80%)] ring-[3px] transition active:translate-y-px md:bottom-8 [html.champ-marcel_&]:bottom-[calc(var(--champ-marcel)+0.75rem)]"
      >
        <Phone aria-hidden="true" className="size-6" fill="currentColor" strokeWidth={1.8} />
      </Link>
    </PortailFixe>
  )
}
