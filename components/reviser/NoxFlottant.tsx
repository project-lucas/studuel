'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronRight, X } from 'lucide-react'
import { useFermeAuMasquage } from '@/components/useFermeAuMasquage'
import { useSortieAnimee } from '@/components/useSortieAnimee'
import { NOX, NOX_MAX_ERREURS, phraseDeNox, type ErreursParMatiere } from '@/lib/nox/nox'
import { sfx } from '@/lib/sounds'
import { useDialogFocus } from '@/lib/use-dialog'

type Pile = { total: number; matieres: ErreursParMatiere[] }

/**
 * NOX QUI FLOTTE SUR L'ACCUEIL RÉVISER (03/12/2026, au soir — Lucas : « un
 * icône flottant et animé ici », entre la classe et les réglages de la grille).
 *
 * Une CRÉATURE, pas un quatrième bouton : l'encre détourée, sans disque blanc,
 * qui flotte (transform seul) et porte le nombre d'erreurs retenues. Absent
 * quand il n'a rien contre l'élève.
 *
 * Un tap ouvre une FEUILLE PAR-DESSUS Réviser (on voit l'app derrière) : le
 * choix « Toutes mes erreurs » ou une matière. Le combat, lui, reste une page
 * pleine dans son repaire (`/reviser/nox?matiere=…`). Les matières arrivent par
 * `GET /api/reviser/nox` au premier tap.
 */
export default function NoxFlottant({ erreurs }: { erreurs: number }) {
  const [ouvert, setOuvert] = useState(false)
  // La liste est gardée avec le compte pour lequel elle a été lue : si le
  // compte bouge (un combat vient de vider la pile), elle est relue.
  const [lue, setLue] = useState<{ pour: number; pile: Pile } | null>(null)
  const pile = lue && lue.pour === erreurs ? lue.pile : null
  useFermeAuMasquage(setOuvert, false)

  useEffect(() => {
    if (!ouvert || pile) return
    let vivant = true
    fetch('/api/reviser/nox')
      .then((r) => (r.ok ? (r.json() as Promise<Pile>) : null))
      .then((p) => {
        if (vivant && p) setLue({ pour: erreurs, pile: p })
      })
      .catch(() => {})
    return () => {
      vivant = false
    }
  }, [ouvert, pile, erreurs])

  if (erreurs <= 0) return null
  const libelle = `Nox, ton ombre : ${erreurs} erreur${erreurs > 1 ? 's' : ''} à venger`

  return (
    <>
      <button
        type="button"
        onClick={() => {
          sfx.tap()
          setOuvert(true)
        }}
        aria-haspopup="dialog"
        aria-label={libelle}
        title="Nox, ton ombre"
        className="relative -my-2 mr-1 flex h-14 w-16 shrink-0 cursor-pointer items-center justify-center transition-transform active:scale-90"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- l'encre détourée, servie telle quelle */}
        <img src={NOX.image} alt="" width={128} height={128} draggable={false} className="nox-flotte size-16 max-w-none object-contain select-none" />
        <span className="absolute -top-0.5 -right-0.5 min-w-5 rounded-full bg-destructive px-1.5 text-center text-[11px] leading-5 font-extrabold text-white tabular-nums shadow-sm">
          {erreurs > 99 ? '99+' : erreurs}
        </span>
      </button>
      <FeuilleNox open={ouvert} onClose={() => setOuvert(false)} total={pile?.total ?? erreurs} matieres={pile?.matieres ?? null} />
    </>
  )
}

function FeuilleNox({
  open,
  onClose,
  total,
  matieres,
}: {
  open: boolean
  onClose: () => void
  total: number
  /** `null` tant que la route n'a pas répondu. */
  matieres: readonly ErreursParMatiere[] | null
}) {
  const panneau = useRef<HTMLDivElement>(null)
  useDialogFocus(panneau, open)
  const { monte, etat, onAnimationEnd } = useSortieAnimee(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (typeof document === 'undefined' || !monte) return null
  // Une seule matière : pas de liste à choisir, « Toutes » suffit.
  const lignes = matieres && matieres.length > 1 ? matieres : []

  return createPortal(
    <div
      data-etat={etat}
      className="modale-voile fixed inset-0 z-[70] flex items-end justify-center bg-black/55 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nox, ton ombre"
      onClick={onClose}
    >
      {/* Le panneau ne coupe rien : Nox dépasse de son bord haut, par-dessus
          Réviser. Le contenu défile dans le bloc du dessous. */}
      <div
        ref={panneau}
        data-etat={etat}
        onAnimationEnd={onAnimationEnd}
        onClick={(e) => e.stopPropagation()}
        className="modale-panneau relative w-full max-w-md rounded-t-3xl bg-card shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] outline-none sm:rounded-3xl"
      >
        <div className="pointer-events-none absolute inset-x-0 -top-[84px] flex justify-center" aria-hidden="true">
          {/* Un halo clair, fixe : l'encre noire se détache du voile sombre. */}
          <span className="absolute top-1 size-40 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--highlight),white_35%)_0%,transparent_100%)] opacity-70" />
          {/* eslint-disable-next-line @next/next/no-img-element -- l'encre détourée, servie telle quelle */}
          <img src={NOX.image} alt="" width={176} height={176} draggable={false} className="nox-flotte relative size-44 max-w-none object-contain select-none" />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-3 right-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-card text-primary shadow-[0_3px_0_color-mix(in_oklch,var(--border),black_14%)] ring-1 ring-border transition active:translate-y-0.5"
        >
          <X className="size-5" strokeWidth={2.6} aria-hidden="true" />
        </button>

        <div className="max-h-[78svh] overflow-y-auto overscroll-contain px-4 pt-[72px] pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="text-center">
            <h2 className="font-heading text-2xl leading-none font-extrabold">Nox</h2>
            <p className="surtitre text-muted-foreground mt-1">ton ombre</p>
            <p className="mt-2 text-base font-semibold text-balance">{`${phraseDeNox(total)}. Sur quoi veux-tu l’affronter ?`}</p>
          </div>

          <ul className="mt-4 grid grid-cols-2 gap-2">
            <li className="col-span-2">
              <LigneChoix href="/reviser/nox?matiere=tout" titre="Toutes mes erreurs" n={total} principale />
            </li>
            {lignes.map((m) => (
              <li key={m.matiere}>
                <LigneChoix href={`/reviser/nox?matiere=${encodeURIComponent(m.matiere)}`} titre={m.matiere} n={m.n} />
              </li>
            ))}
          </ul>
          {total > NOX_MAX_ERREURS ? (
            <p className="text-muted-foreground mt-3 text-center text-xs font-semibold">
              Un combat en prend {NOX_MAX_ERREURS} au plus : les plus anciennes d’abord.
            </p>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  )
}

function LigneChoix({ href, titre, n, principale = false }: { href: string; titre: string; n: number; principale?: boolean }) {
  return (
    <Link
      href={href}
      onClick={() => sfx.tap()}
      className={
        principale
          ? 'bg-primary text-primary-foreground flex min-h-14 items-center gap-3 rounded-2xl px-4 py-2.5 shadow-[0_4px_0_0_color-mix(in_oklab,var(--primary),black_25%)] transition-transform active:translate-y-0.5'
          : 'flex min-h-12 items-center gap-1.5 rounded-2xl bg-muted py-2 pr-2 pl-3 transition-transform active:scale-[0.98]'
      }
    >
      <span className={`font-heading min-w-0 flex-1 truncate font-extrabold ${principale ? 'text-base' : 'text-sm'}`}>{titre}</span>
      <span
        className={`rounded-full px-2.5 py-0.5 text-sm font-extrabold tabular-nums ${principale ? 'bg-white/20 text-white' : 'bg-destructive/12 text-destructive'}`}
      >
        {n}
      </span>
      <ChevronRight className={`size-4 shrink-0 ${principale ? 'text-white/80' : 'text-muted-foreground'}`} aria-hidden="true" />
    </Link>
  )
}
