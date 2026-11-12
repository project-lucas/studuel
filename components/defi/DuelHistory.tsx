import Image from 'next/image'
import Link from 'next/link'
import {
  duelHistorySummary,
  dayLabelFr,
  type DuelHistoryEntry,
} from '@/lib/defi/history'
import { ChevronRight } from 'lucide-react'
import TropheeIcone from '@/components/ui/TropheeIcone'

interface DuelHistoryProps {
  entries: DuelHistoryEntry[]
  /** Nombre d'items dans la file « À revoir » (SRS + Revanche). */
  reviewCount: number
  /** Clé de jour UTC du jour courant (pour les libellés relatifs). */
  todayKey: string
}

/**
 * « Historique » (pop-up de l'écran Défi, format="popup") : les derniers
 * matchs classés — victoire/défaite, adversaire, trophées gagnés/perdus — puis
 * le pont pédagogique : « Revoir mes erreurs », qui rejoue la file SRS
 * alimentée par les questions ratées en défi. Harmonisé avec le style crème et
 * les illustrations 3D des autres pop-ups de l'Arène (La Traque, Classement).
 */
export default function DuelHistory({
  entries,
  reviewCount,
  todayKey,
}: DuelHistoryProps) {
  const summary = duelHistorySummary(entries)

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Bilan compact des derniers matchs. */}
      {summary.total > 0 ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl bg-secondary px-3 py-2 text-center text-sm font-extrabold text-foreground">
          <span>
            {summary.wins} victoire{summary.wins > 1 ? 's' : ''} ·{' '}
            {summary.losses} défaite{summary.losses > 1 ? 's' : ''}
          </span>
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-extrabold text-primary-foreground tabular-nums">
            {summary.winRate} %
          </span>
        </div>
      ) : (
        <div className="carte flex flex-col items-center gap-2.5 px-4 py-5 text-center">
          <Image
            src="/images/defi/jeux/mode-duel-talon.webp"
            alt=""
            width={64}
            height={64}
            className="size-14 object-contain drop-shadow-[0_3px_5px_rgba(20,10,40,0.28)]"
            aria-hidden="true"
          />
          <p className="text-sm font-bold text-muted-foreground">
            Aucun match classé pour l&apos;instant.
            <br />
            <span className="font-semibold">
              Lance ton premier duel — tes matchs s&apos;afficheront ici.
            </span>
          </p>
        </div>
      )}

      {/* La liste des matchs, du plus récent au plus ancien. */}
      {entries.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {entries.map((e) => (
            <li
              key={e.id}
              className="carte flex items-center gap-3 px-3 py-2.5"
            >
              <span
                className={`font-heading grid size-9 shrink-0 place-items-center rounded-xl text-sm font-extrabold ${
                  e.won
                    ? 'bg-[oklch(0.55_0.14_155)]/20 text-[oklch(0.42_0.14_155)]'
                    : 'bg-destructive/15 text-destructive'
                }`}
                aria-label={e.won ? 'Victoire' : 'Défaite'}
              >
                {e.won ? 'V' : 'D'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-extrabold text-foreground">
                  {e.opponent}
                </span>
                <span className="block text-xs font-semibold text-muted-foreground">
                  {dayLabelFr(e.dayKey, todayKey)}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-extrabold tabular-nums ${
                  e.delta >= 0
                    ? 'bg-[oklch(0.55_0.14_155)]/20 text-[oklch(0.42_0.14_155)]'
                    : 'bg-destructive/15 text-destructive'
                }`}
              >
                {e.delta >= 0 ? `+${e.delta}` : e.delta}
              </span>
              <span className="flex shrink-0 items-center gap-1 text-xs font-extrabold text-foreground tabular-nums">
                <TropheeIcone className="size-4" />
                {e.trophies}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {/* Le pont pédagogique : rejouer ses erreurs alimente la maîtrise. */}
      <Link
        href="/reviser/revoir"
        className="carte defi2-press flex items-center gap-3 border-2 border-primary/25 bg-secondary/55 px-3.5 py-3 focus-visible:ring-4 focus-visible:ring-primary/40 focus-visible:outline-none"
      >
        <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-card shadow-sm">
          <Image
            src="/images/defi/jeux/mode-duel-talon.webp"
            alt=""
            width={48}
            height={48}
            className="size-8 object-contain drop-shadow-[0_2px_3px_rgba(20,10,40,0.3)]"
            aria-hidden="true"
          />
          {reviewCount > 0 ? (
            <span className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-white bg-destructive px-1 text-[0.62rem] font-extrabold text-white shadow-sm tabular-nums">
              {reviewCount > 99 ? '99+' : reviewCount}
            </span>
          ) : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className="font-heading block text-sm leading-tight font-extrabold text-foreground">
            Revoir mes erreurs
          </span>
          <span className="block text-xs font-semibold text-muted-foreground">
            {reviewCount > 0
              ? `${reviewCount} question${reviewCount > 1 ? 's' : ''} à retravailler`
              : 'Rien à revoir, bravo !'}
          </span>
        </span>
        <span className="font-heading inline-flex shrink-0 items-center gap-0.5 rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-primary-foreground shadow-[0_2px_0_color-mix(in_oklch,var(--primary),black_35%)]">
          Aller
          <ChevronRight className="size-3.5" strokeWidth={2.8} aria-hidden="true" />
        </span>
      </Link>
    </div>
  )
}
