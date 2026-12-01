import Link from 'next/link'
import { Phone } from 'lucide-react'

/**
 * « Appeler Marcel » (30/11/2026) : sous la carte de Marcel, la porte de
 * l'appel vocal. Vert comme un téléphone ; le violet plein reste à l'action
 * de la carte.
 */
export default function BoutonAppelMarcel() {
  return (
    <Link
      href="/marcel/appel"
      className="carte flex min-h-16 items-center gap-3 p-3.5"
      aria-label="Appeler Marcel : réviser à voix haute avec lui"
    >
      <span className="bg-success text-primary-foreground flex size-11 shrink-0 items-center justify-center rounded-full">
        <Phone className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-heading block text-[16px] leading-tight font-extrabold">Appeler Marcel</span>
        <span className="text-muted-foreground block text-[12.5px] leading-snug font-semibold">
          Révise à voix haute : il t’interroge, t’explique, parle anglais avec toi.
        </span>
      </span>
    </Link>
  )
}
