'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronRight, X } from 'lucide-react'
import BossMode from '@/components/BossMode'
import type { JoueurCombat } from '@/components/combat/ArenaCombat'
import type { ModeQuestion } from '@/lib/defi-modes'
import type { HerosKey } from '@/lib/heros/eleves'
import { NOX, NOX_MAX_ERREURS, NOX_REPAIRE, phraseDeNox, reglesDeNox, type ErreursParMatiere } from '@/lib/nox/nox'
import { sfx } from '@/lib/sounds'

/** Le portrait de Nox : l'ombre peinte, sur un halo sombre. */
function PortraitNox({ className = 'size-40' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- illustration détourée, servie telle quelle
    <img src={NOX.image} alt="" aria-hidden="true" width={320} height={320} className={`${className} select-none object-contain`} draggable={false} />
  )
}

/**
 * LE REPAIRE DE NOX, derrière tout l'écran (choix et combat) : la salle d'étude
 * peinte, voilée d'encre vers le bas pour que le texte blanc se lise. Jamais
 * de fond violet ni crème (règle du 12/11).
 */
function RepaireNox() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- décor peint, déjà en WebP léger */}
      <img src={NOX_REPAIRE} alt="" className="absolute inset-0 size-full max-w-none object-cover object-top select-none" draggable={false} />
      <span className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/55 to-black/90" />
    </div>
  )
}

/**
 * NOX, TON OMBRE (03/12/2026). Deux temps : LE CHOIX (toutes mes erreurs, ou
 * une matière — la plus chargée d'abord), puis LE COMBAT (BossMode, une erreur
 * corrigée = un coup ; chaque réponse part dans la répétition espacée, une
 * bonne réponse lève la Revanche). Sans erreur, Nox se tait.
 */
export default function NoxCombat({
  total,
  matieres,
  matiere,
  pool,
  heros,
}: {
  /** Toutes les erreurs que Nox a retenues. */
  total: number
  matieres: readonly ErreursParMatiere[]
  /** La matière du combat (null : toutes). */
  matiere: string | null
  /** Les erreurs du combat ; vide = l'écran de choix. */
  pool: ModeQuestion[]
  heros: { moi: JoueurCombat; cle: HerosKey }
}) {
  const router = useRouter()
  const quitter = () => {
    sfx.back()
    router.push('/reviser')
    router.refresh()
  }

  if (pool.length > 0) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
        <RepaireNox />
        <BossMode
          variant="traque"
          boss={NOX}
          rank={1}
          pool={pool}
          heros={heros}
          regles={reglesDeNox(pool.length)}
          titreLice={matiere ? `Nox · ${matiere}` : 'Nox · ton ombre'}
          canRetry
          afficheLibre
          introSlot={
            <p className="rounded-2xl bg-black/45 px-3 py-1.5 text-center text-xs font-bold text-white">
              <span className="font-extrabold text-highlight">
                {pool.length} erreur{pool.length > 1 ? 's' : ''}
                {matiere ? ` en ${matiere}` : ''}.
              </span>{' '}
              Chaque erreur corrigée le frappe et quitte ta pile.
            </p>
          }
          rewardSlot={
            <p className="carte w-full max-w-sm p-3 text-center text-sm font-bold">
              Tes erreurs corrigées ont quitté la pile de Nox.
            </p>
          }
          onExit={quitter}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[80dvh] w-full max-w-md flex-col gap-4 text-white">
      <RepaireNox />
      <div className="flex justify-end">
        <button
          type="button"
          onClick={quitter}
          aria-label="Retour à Réviser"
          className="flex size-11 items-center justify-center rounded-full bg-white/10 transition-transform active:scale-90"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <PortraitNox />
        <h1 className="font-heading text-3xl leading-none font-extrabold">Nox</h1>
        <p className="text-sm font-bold text-white/75">ton ombre</p>
        <p className="mt-1 text-base font-semibold text-balance">
          {total > 0 ? `${phraseDeNox(total)}. Sur quoi veux-tu l’affronter ?` : `${phraseDeNox(0)} Reviens quand tu te seras trompé.`}
        </p>
      </div>

      {total > 0 ? (
        // « Toutes » sur toute la largeur, les matières deux par rangée : la
        // liste tient dans l'écran sans défiler.
        <ul className="grid grid-cols-2 gap-2">
          <li className="col-span-2">
            <LigneChoix href="/reviser/nox?matiere=tout" titre="Toutes mes erreurs" n={total} />
          </li>
          {matieres.map((m) => (
            <li key={m.matiere}>
              <LigneChoix href={`/reviser/nox?matiere=${encodeURIComponent(m.matiere)}`} titre={m.matiere} n={m.n} compacte />
            </li>
          ))}
        </ul>
      ) : null}
      {total > NOX_MAX_ERREURS ? (
        <p className="text-center text-xs font-semibold text-white/70">
          Un combat en prend {NOX_MAX_ERREURS} au plus : les plus anciennes d’abord.
        </p>
      ) : null}
    </div>
  )
}

function LigneChoix({ href, titre, n, compacte = false }: { href: string; titre: string; n: number; compacte?: boolean }) {
  return (
    <Link
      href={href}
      onClick={() => sfx.tap()}
      className={`carte flex items-center text-foreground transition-transform active:scale-[0.98] ${compacte ? 'min-h-12 gap-1.5 py-2 pr-2 pl-3' : 'min-h-14 gap-3 px-4 py-2.5'}`}
    >
      <span className={`font-heading min-w-0 flex-1 truncate font-extrabold ${compacte ? 'text-sm' : 'text-base'}`}>{titre}</span>
      <span className="rounded-full bg-destructive/12 px-2.5 py-0.5 text-sm font-extrabold text-destructive tabular-nums">{n}</span>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </Link>
  )
}
