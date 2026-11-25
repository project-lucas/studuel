'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Sparkles } from 'lucide-react'
import PanneauRecompenses from '@/components/recompenses/PanneauRecompenses'
import { useRecompenses } from '@/components/recompenses/RecompensesProvider'
import BossMode from '@/components/BossMode'
import DecorTraque from '@/components/defi/DecorTraque'
import type { JoueurCombat } from '@/components/combat/ArenaCombat'
import type { HerosKey } from '@/lib/heros/eleves'
import { sfx } from '@/lib/sounds'
import { accorde, type Boss, type BossRank } from '@/lib/bosses'
import type { ModeQuestion } from '@/lib/defi-modes'
import { GEM_COST_CHAPTER } from '@/lib/gems'
import { countdownLabel } from '@/lib/traque'
import { CLOCK_STEP_MS, useClock } from '@/lib/use-clock'
import { Hourglass } from 'lucide-react'
import {
  claimTraqueVictory,
  claimTraqueVictoryRang,
  recordTraqueDefeat,
  type TraqueVictory,
} from '@/app/defi/traque-actions'
import ChoixDuRang from '@/components/profondeur/ChoixDuRang'
import { RangeeButin } from '@/components/profondeur/Vignettes'
import { rangOuvert, reglesDuRang, type Rang } from '@/lib/profondeur/gardiens'
import type { ForceHeros } from '@/lib/profondeur/heros'
import { appliquerMutateur, type Mutateur } from '@/lib/profondeur/mutateur'

/**
 * Le combat de LA TRAQUE. La mécanique (PV, cœurs, SRS, XP) est celle de
 * l'Arène — on ne la réécrit pas —, mais l'issue part au SERVEUR : c'est lui
 * qui détient le rang du gardien, vérifie que la fenêtre d'une heure court
 * encore et fixe les gemmes.
 *
 * Et surtout : l'écran de victoire ne propose pas « Continuer ». Il propose
 * d'OUVRIR LA FICHE du chapitre travaillé. C'est là que la boucle se referme —
 * réviser fait sortir le boss, battre le boss paie en gemmes, les gemmes
 * ouvrent de quoi mieux réviser.
 *
 * La fenêtre d'une heure, elle, SURVIT à la défaite (migration 213) : c'est
 * elle qu'on égrène ici, et c'est elle qui décide si l'écran de fin propose la
 * revanche. Un élève qui perd à 3 PV près doit pouvoir reprendre tout de suite.
 */
export default function TraqueCombat({
  boss,
  rank,
  subject,
  pool,
  chapter,
  endsAt,
  heros,
  profondeur = null,
}: {
  boss: Boss
  rank: BossRank
  subject: string
  pool: ModeQuestion[]
  /** Fin de la fenêtre de combat (ms epoch) — null si le gardien s'est recouché. */
  endsAt: number | null
  /** Combats déjà perdus sur cette sortie de tanière (plus affiché depuis le 04/10/2026). */
  attempts?: number
  /**
   * Le chapitre le plus récemment révisé — celui dont la fiche s'ouvrira. Son
   * lien est composé côté serveur (il lui faut le slug de la matière) : le
   * combat n'a pas à connaître la carte des routes de Réviser.
   */
  chapter: { title: string; href: string } | null
  /** L'élève et son héros : le combat se joue dans la lice (CombatGardien). */
  heros?: { moi: JoueurCombat; cle: HerosKey }
  /**
   * LA PROFONDEUR (25/11/2026, migration 628) : la force du héros incarné et
   * le plus haut rang déjà battu. Présente, l'élève choisit son rang (I à V)
   * et le combat se joue à la force du héros. `null` (628 pas passée) : le
   * combat d'avant, au rang de la Traque.
   */
  profondeur?: { force: ForceHeros; rangBattu: number; mutateur?: Mutateur | null } | null
}) {
  const router = useRouter()
  const [rang, setRang] = useState<Rang>(() => rangOuvert(profondeur?.rangBattu ?? 0))
  const [rangBattu, setRangBattu] = useState(profondeur?.rangBattu ?? 0)
  const { ouvrirRuban } = useRecompenses()
  const [result, setResult] = useState<TraqueVictory | null>(null)

  // Le compte à rebours rendu par le serveur se périme à la seconde suivante :
  // on repart de la borne de fin et on l'égrène ici (même pattern que l'éclair
  // de l'arène). `null` au premier rendu = pas d'écart d'hydratation.
  const now = useClock(CLOCK_STEP_MS)
  const remaining = endsAt !== null && now !== null ? Math.max(0, endsAt - now) : null
  const windowOpen = endsAt !== null && (now === null || now < endsAt)

  const onOutcome = (outcome: 'won' | 'lost') => {
    if (outcome === 'lost') {
      // La défaite ne coûte que le temps : le serveur ne fait que compter
      // l'essai et confirme que la fenêtre court toujours.
      recordTraqueDefeat(boss.id).catch(() => {})
      return
    }
    ;(profondeur ? claimTraqueVictoryRang(boss.id, rang) : claimTraqueVictory(boss.id))
      .then((r) => {
        setResult(r)
        if (r.won && r.rangJoue) setRangBattu((n) => Math.max(n, r.rangJoue ?? 0))
        if (r.xp > 0) {
          sfx.complete()
          // Le ruban « Récompenses » (25/10/2026) : un gardien abattu se fête
          // plein écran ; la vague part au tap, le panneau de fin ne revole pas.
          ouvrirRuban([{ unite: 'xp', montant: r.xp }], { sousTitre: `${boss.name} ${accorde(boss, 'vaincu', 'vaincue')}` })
        }
      })
      .catch(() => {})
  }

  // Le bandeau de récompense de l'écran de fin. Tant que le serveur n'a pas
  // répondu, on n'annonce RIEN : promettre de l'XP puis la retirer serait
  // pire que d'attendre une seconde.
  const rewardSlot = result?.won ? (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <PanneauRecompenses gains={[{ unite: 'xp', montant: result.xp }]} titre="Gagné" className="w-full" sansVol />
      {/* Le butin du rang : insignes et, parfois, une relique (628). */}
      {result.butin && result.butin.length > 0 ? (
        <div className="carte flex w-full flex-col items-center gap-2 p-3">
          <RangeeButin butin={result.butin} />
          <Link href="/atelier" onClick={() => sfx.tap()} className="text-xs font-extrabold text-primary underline-offset-2 hover:underline">
            Voir à l’Atelier
          </Link>
        </div>
      ) : null}

      {/* LE geste qui referme la boucle : la gemme ouvre les supports écrits
          d'un chapitre, à vie. On le propose là, à chaud, sur le chapitre que
          le combat vient d'interroger. */}
      {chapter ? (
        <Link
          href={chapter.href}
          onClick={() => sfx.tap()}
          className="olympe-press flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-center font-heading text-sm font-extrabold text-primary-foreground shadow-[0_4px_0_#2e1b54]"
        >
          <Sparkles className="size-4 shrink-0" strokeWidth={2.6} aria-hidden="true" />
          Ouvrir « {chapter.title} » — {GEM_COST_CHAPTER} 💎
        </Link>
      ) : null}
    </div>
  ) : null

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
      {/* Le repaire du gardien derrière l'affiche et l'écran de fin (plus de voile violet). */}
      <DecorTraque boss={boss} />
      {/* Le sablier de la traque : il reste À L'ÉCRAN pendant tout le combat.
          C'est la règle du jeu (« une heure, autant d'essais que tu veux »)
          rendue visible — sans lui, perdre ressemble à une porte qui se ferme. */}
      {result === null ? (
        <p
          className={
            'traque-sablier mx-auto flex items-center gap-2 rounded-full px-4 py-1.5 ' +
            'text-[0.72rem] font-extrabold tracking-wide'
          }
          role="status"
        >
          <Hourglass className="size-3.5 shrink-0" strokeWidth={2.8} aria-hidden="true" />
          {windowOpen
            ? `${boss.name} reste défiable ${remaining === null ? 'encore un moment' : countdownLabel(remaining)}`
            : `${boss.name} s’est ${accorde(boss, 'recouché — il faudra le', 'recouchée — il faudra la')} redébusquer en révisant.`}
        </p>
      ) : null}

      <BossMode
        variant="traque"
        boss={boss}
        rank={rank}
        pool={pool}
        onOutcome={onOutcome}
        heros={heros}
        regles={profondeur ? appliquerMutateur(reglesDuRang(rang, profondeur.force), profondeur.mutateur ?? null) : undefined}
        introSlot={
          profondeur ? (
            <ChoixDuRang rang={rang} rangBattu={rangBattu} force={profondeur.force} mutateur={profondeur.mutateur ?? null} onChoisir={setRang} />
          ) : null
        }
        rewardSlot={rewardSlot}
        // Perdre ne consomme plus la fenêtre : tant qu'elle court, la revanche
        // est là, tout de suite, sans repasser par l'arène.
        canRetry={windowOpen && result === null}
        onExit={() => {
          sfx.back()
          router.push('/defi')
        }}
        key={subject}
      />
    </div>
  )
}
