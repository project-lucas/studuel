'use client'

import Link from 'next/link'
import { Check, Crown } from 'lucide-react'
import { SiAchatsApple } from '@/components/canal/AchatsApple'
import { PLANS } from '@/lib/premium'
import { sfx } from '@/lib/sounds'

/**
 * STUDUEL+ EN TÊTE DE LA BOUTIQUE, DANS L'APP IPHONE (27/11/2026). Même place
 * et même carte que `CarteStudueLPlus` (le site), sans aucun prix écrit par
 * nous ni paiement par carte : elle mène à `/plus`, où l'App Store donne ses
 * prix et vend (`AchatApple`). Rendue seulement si la coque sait vendre ;
 * sinon, rien (version neutre d'un store).
 */
export default function CartePlusApple() {
  const plus = PLANS.find((p) => p.id === 'plus')
  if (!plus) return null

  return (
    <SiAchatsApple>
      <section
        aria-labelledby="studuel-plus-apple-titre"
        className="bg-primary text-primary-foreground relative overflow-hidden rounded-[28px] p-5 shadow-[0_18px_40px_-18px_color-mix(in_oklch,var(--primary),black_20%)]"
      >
        <span aria-hidden="true" className="absolute -top-12 -right-10 size-40 rounded-full bg-white/10" />
        <span aria-hidden="true" className="bg-highlight/20 absolute -bottom-16 -left-10 size-44 rounded-full" />

        <div className="relative">
          <p className="surtitre text-highlight flex items-center gap-1.5">
            <Crown className="size-4" strokeWidth={2.6} aria-hidden="true" />
            Abonnement
          </p>
          <h2 id="studuel-plus-apple-titre" className="font-heading text-3xl leading-none font-extrabold">
            Studuel+
          </h2>
          <p className="text-primary-foreground/85 mt-1 text-sm font-semibold">{plus.tagline}</p>

          <ul className="mt-4 flex flex-col gap-2">
            {plus.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm font-semibold">
                <span className="bg-highlight text-foreground mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <Link
            href="/plus"
            onClick={() => sfx.tap()}
            className="bg-highlight text-foreground mt-5 flex min-h-12 items-center justify-center rounded-full px-4 text-base font-extrabold transition active:translate-y-px"
          >
            Découvrir Studuel+
          </Link>
        </div>
      </section>
    </SiAchatsApple>
  )
}
