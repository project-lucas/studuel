import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import BoutonHistorique from '../BoutonHistorique'
import CompteurCafes from '../CompteurCafes'

/**
 * L'EN-TÊTE DE MARCEL (19/11/2026, revu le soir même — Lucas : « le décor
 * devrait être retiré »). Plus de bureau peint recadré à 96 px ni de Marcel en
 * buste minuscule : une barre simple sur le fond de l'écran — le retour, le nom
 * « Marcel » en titre, puis les cafés (avec le mot, pas un nombre seul) et
 * l'historique. Marcel lui-même vit en grand dans sa carte, juste dessous
 * (CarteMarcel).
 */
export default function EnTeteMarcel({
  titre = 'Marcel',
  avecHistorique = true,
  cafes = null,
}: {
  titre?: string
  /** L'historique des conversations (absent de l'aperçu sans compte). */
  avecHistorique?: boolean
  /** Les cafés restants de l'abonné (mois + recharge) ; `null` : gratuit, rien. */
  cafes?: number | null
}) {
  return (
    <header className="flex min-h-14 shrink-0 items-center gap-2 pt-[calc(0.5rem+env(safe-area-inset-top))] md:pt-3">
      <Link
        href="/reviser"
        aria-label="Revenir à Réviser"
        className="bg-card text-primary grid size-10 shrink-0 place-items-center rounded-full shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary),transparent_88%),var(--carte-ombre)] transition active:scale-95"
      >
        <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={2.6} />
      </Link>
      <div className="min-w-0 flex-1">
        <h1 className="font-heading truncate text-[22px] leading-none font-extrabold">{titre}</h1>
        <p className="text-muted-foreground mt-0.5 text-[12.5px] font-bold">Ton coach</p>
      </div>
      {cafes !== null ? (
        <CompteurCafes cafes={cafes} taille="inline" className="bg-card h-10 rounded-full pr-3 pl-1.5 text-[14px] shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary),transparent_88%),var(--carte-ombre)]" />
      ) : null}
      {avecHistorique ? <BoutonHistorique /> : null}
    </header>
  )
}
