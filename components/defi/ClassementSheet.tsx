'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createPortal } from 'react-dom'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronDown, Lock } from 'lucide-react'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import { verrouillerDefilement } from '@/lib/scroll-lock'
import RankBadge from '@/components/defi/RankBadge'
import SheetShell from '@/components/defi/SheetShell'
import TropheeIcone from '@/components/ui/TropheeIcone'
import TrophyRules from '@/components/defi/TrophyRules'
import { useDuelSubject } from '@/components/defi/DuelSubjectProvider'
import { formatTrophees } from '@/components/defi/CompteTropheesArene'
import { bestNextGame, type RosterGame } from '@/lib/defi/roster'
import {
  duelTarget,
  rankedBlockedReason,
  type DuelSubject,
} from '@/lib/defi/duel-board'
import { subjectRankFor, SUBJECT_DIVISION_SPAN } from '@/lib/subject-rank'
import { nbPromus } from '@/lib/ligue'
import { blasonDeLigue, libellePlace, type MaPlaceLigue } from '@/lib/ligue-place'
import { libelleTop, topPourcent } from '@/lib/defi/classement-arene'
import { ordinal, type Standing } from '@/lib/percentile'
import { epreuve, epreuveHref, isArenaEpreuveId } from '@/lib/palmares/epreuves'
import {
  casesJeux,
  casesPalmares,
  type CasePalmares,
  type LignePalmares,
} from '@/lib/palmares/palmares'
import { modeImage, modeScene } from '@/lib/defi-modes'
import { useFermeAuMasquage } from '@/components/useFermeAuMasquage'
import { gameScene, gameTalon, vignetteMatiere } from '@/lib/defi/modes-catalog'
import s from './ClassementSheet.module.css'

type OngletClassement = 'matieres' | 'jeux' | 'arene'

/**
 * LE CLASSEMENT — la plaque de l'angle droit de l'arène, sous Studuel+, et
 * le pop-up qu'elle ouvre (`SheetShell format="popup"`, laissant voir l'arène
 * en arrière-plan, avec l'icône du classement en en-tête).
 *
 * Deux filtres principaux en haut du pop-up :
 *   1. « Par matière » (défaut) : mon rang et mes trophées par matière (grille
 *      2 colonnes façon Brawl Stars + focus sur la matière sélectionnée) ;
 *   2. « Par jeu » : mon classement en % (« Top 1 % », « Top 5 % », « 1er »…)
 *      et mes records sur les épreuves de l'Arène et les jeux par matière.
 */
export default function ClassementSheet({
  trophees,
  classement = null,
  ligue = null,
  palmares = [],
  ouvertAuDepart = false,
}: {
  /**
   * Le total de trophées du profil. À défaut, la somme du plateau — ce que
   * l'écran affiche en tête de toute façon.
   */
  trophees?: number
  /** Mon rang parmi tous les élèves (`national_ranking`), ou null. */
  classement?: { rank: number | null; total: number } | null
  /** Ma division et ma place dans la ligue (`ligue_ma_place`, 562), ou null. */
  ligue?: MaPlaceLigue | null
  /** Mon palmarès des épreuves et jeux (`my_mode_palmares`, 352/355). */
  palmares?: readonly LignePalmares[]
  /** Ouvert dès le montage (aperçu /dev/classement). */
  ouvertAuDepart?: boolean
}) {
  const { board, active } = useDuelSubject()
  const [open, setOpen] = useState(ouvertAuDepart)
  const [onglet, setOnglet] = useState<OngletClassement>('matieres')
  const [slugChoisi, setSlugChoisi] = useState<string | null>(null)
  const [matiereJeuChoisie, setMatiereJeuChoisie] = useState<string | null>(null)
  const monte = useSyncExternalStore(abonnerRien, () => true, () => false)
  useFermeAuMasquage(setOpen, false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const libererDefilement = verrouillerDefilement()
    return () => {
      window.removeEventListener('keydown', onKey)
      libererDefilement()
    }
  }, [open])

  const total = board.reduce((sum, entry) => sum + entry.trophies, 0)
  const compte = trophees ?? total
  const division = blasonDeLigue(ligue?.echelon ?? 0)
  const place = ligue ? libellePlace(ligue) : null
  const top = topPourcent(classement?.rank, classement?.total)
  const conseil = bestNextGame(board)

  // Tri intelligent : 1. Matière du duel ; 2. Trophées > 0 ; 3. Matière conseillée ; 4. Ordre initial.
  const matieresTriees = [...board].sort((a, b) => {
    const aActif = active?.slug === a.slug ? 1 : 0
    const bActif = active?.slug === b.slug ? 1 : 0
    if (aActif !== bActif) return bActif - aActif
    if (b.trophies !== a.trophies) return b.trophies - a.trophies
    const aConseil = conseil?.subject.slug === a.slug ? 1 : 0
    const bConseil = conseil?.subject.slug === b.slug ? 1 : 0
    return bConseil - aConseil
  })

  const matiereSelectionnee =
    matieresTriees.find((m) => m.slug === slugChoisi) ??
    (active ? matieresTriees.find((m) => m.slug === active.slug) : undefined) ??
    matieresTriees[0] ??
    null

  const cible = matiereSelectionnee ? duelTarget(matiereSelectionnee) : null
  const jeuCible = matiereSelectionnee?.games.find((g) => g.name === cible?.label) ?? null

  const libelle = `Classement — ligue ${division.label}${place ? `, ${place}` : ''}, ${compte} trophées${
    top !== null ? `, top ${top} % de tous les élèves` : ''
  } — tes matières et le barème`

  return (
    <>
      <button
        type="button"
        onClick={() => {
          sfx.tap()
          setOpen(true)
        }}
        aria-haspopup="dialog"
        aria-label={libelle}
        title="Classement"
        className="arena-plaque arena-plaque--claire arena-plaque--ronde defi2-press relative grid size-[68px] cursor-pointer place-items-center focus-visible:ring-4 focus-visible:ring-highlight/60 focus-visible:outline-none"
      >
        <Image
          src="/images/defi/icones/classement-v3.webp"
          alt=""
          aria-hidden="true"
          width={116}
          height={116}
          className="size-[58px] object-contain drop-shadow-[0_3px_4px_rgba(23,16,48,0.55)]"
        />
      </button>

      {monte
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <SheetShell
                  label="Classement"
                  reduce={reduce}
                  onClose={() => {
                    sfx.back()
                    setOpen(false)
                  }}
                  format="popup"
                  header={
                    <>
                      <Image
                        src="/images/defi/icones/classement-v3.webp"
                        alt=""
                        width={36}
                        height={36}
                        className="size-9 shrink-0 object-contain"
                        aria-hidden="true"
                      />
                      <h2 className="font-heading min-w-0 flex-1 truncate text-lg font-extrabold text-foreground">
                        Classement
                      </h2>
                    </>
                  }
                >
                  <div className="flex flex-col gap-2.5 p-3">
                    <CarteMoi
                      compte={compte}
                      ligue={ligue}
                      top={top}
                      classement={classement}
                      reduce={!!reduce}
                    />

                    {/* BARRE DE FILTRE PRINCIPALE : Matières | Jeux (% Top) | Modes Arène */}
                    <nav className={s.barreFiltres} aria-label="Filtres du classement">
                      <button
                        type="button"
                        onClick={() => {
                          sfx.tap()
                          setOnglet('matieres')
                        }}
                        aria-pressed={onglet === 'matieres'}
                        data-actif={onglet === 'matieres' ? '' : undefined}
                        className={cn(s.filtreBtn, 'olympe-press font-heading font-extrabold')}
                      >
                        <Image
                          src="/images/defi/icones/trophees-v3.webp"
                          alt=""
                          width={36}
                          height={36}
                          className="size-4.5 shrink-0 object-contain drop-shadow-[0_1.5px_2px_rgba(20,10,40,0.45)]"
                          aria-hidden="true"
                        />
                        <span>Par matière</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sfx.tap()
                          setOnglet('jeux')
                        }}
                        aria-pressed={onglet === 'jeux'}
                        data-actif={onglet === 'jeux' ? '' : undefined}
                        className={cn(s.filtreBtn, 'olympe-press font-heading font-extrabold')}
                      >
                        <Image
                          src="/images/defi/icones/modes-v4.webp"
                          alt=""
                          width={36}
                          height={36}
                          className="size-4.5 shrink-0 object-contain drop-shadow-[0_1.5px_2px_rgba(20,10,40,0.45)]"
                          aria-hidden="true"
                        />
                        <span>Par jeu (% Top)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sfx.tap()
                          setOnglet('arene')
                        }}
                        aria-pressed={onglet === 'arene'}
                        data-actif={onglet === 'arene' ? '' : undefined}
                        className={cn(s.filtreBtn, 'olympe-press font-heading font-extrabold')}
                      >
                        <Image
                          src="/images/defi/jeux/mode-blitz-talon.webp"
                          alt=""
                          width={36}
                          height={36}
                          className="size-4.5 shrink-0 object-contain drop-shadow-[0_1.5px_2px_rgba(20,10,40,0.45)]"
                          aria-hidden="true"
                        />
                        <span>Modes Arène</span>
                      </button>
                    </nav>

                    {onglet === 'matieres' ? (
                      <>
                        {/* GRILLE 2 COLONNES DE MATIÈRES */}
                        <section aria-labelledby="classement-matieres">
                          <div className="mb-1.5 flex items-center justify-between px-0.5">
                            <h3
                              id="classement-matieres"
                              className="font-heading text-xs font-extrabold tracking-wider text-muted-foreground uppercase"
                            >
                              Mes matières ({board.length})
                            </h3>
                            <span className="text-[10px] font-bold text-muted-foreground">
                              Touche une matière pour voir ses jeux
                            </span>
                          </div>

                          <ol className={s.grilleMatieres}>
                            {matieresTriees.map((entry) => {
                              const estSelectionnee = matiereSelectionnee?.slug === entry.slug
                              const estDuel = active?.slug === entry.slug
                              const estRentable = conseil?.subject.slug === entry.slug
                              return (
                                <li key={entry.slug}>
                                  <TuileMatiereGrille
                                    entry={entry}
                                    selectionnee={estSelectionnee}
                                    estDuel={estDuel}
                                    estRentable={estRentable}
                                    onSelect={() => {
                                      sfx.tap()
                                      setSlugChoisi(entry.slug)
                                    }}
                                  />
                                </li>
                              )
                            })}
                          </ol>
                        </section>

                        {/* FOCUS SUR LA MATIÈRE SÉLECTIONNÉE : objectif + tuiles des jeux */}
                        {matiereSelectionnee ? (
                          <PanneauMatiereSelectionnee
                            entry={matiereSelectionnee}
                            conseil={
                              conseil?.subject.slug === matiereSelectionnee.slug
                                ? conseil.game.gameId
                                : null
                            }
                          />
                        ) : null}

                        {/* Le barème, replié en bas. */}
                        <details className="carte group px-3.5 py-2">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-2">
                            <h3 className="font-heading text-xs font-extrabold tracking-wide text-foreground uppercase">
                              Comment on gagne des trophées
                            </h3>
                            <ChevronDown
                              className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                              aria-hidden="true"
                            />
                          </summary>
                          <div className="mt-2.5">
                            <TrophyRules
                              currentTrophies={jeuCible?.trophies}
                              currentGame={jeuCible?.name}
                              sansTitre
                            />
                          </div>
                        </details>
                      </>
                    ) : onglet === 'jeux' ? (
                      <VueClassementJeux
                        board={board}
                        palmares={palmares}
                        matiereChoisie={matiereJeuChoisie}
                        onChoisirMatiere={setMatiereJeuChoisie}
                      />
                    ) : (
                      <VueClassementArene palmares={palmares} />
                    )}
                  </div>
                </SheetShell>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  )
}

const abonnerRien = () => () => {}

function useCompteur(cible: number, reduce: boolean): number {
  const [valeur, setValeur] = useState(0)
  useEffect(() => {
    if (reduce || cible <= 0) return
    let debut: number | null = null
    let raf = 0
    const pas = (t: number) => {
      if (debut === null) debut = t
      const k = Math.min(1, (t - debut) / 700)
      const ease = 1 - Math.pow(1 - k, 3)
      setValeur(Math.round(cible * ease))
      if (k < 1) raf = requestAnimationFrame(pas)
    }
    raf = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(raf)
  }, [cible, reduce])
  return reduce || cible <= 0 ? cible : valeur
}

/**
 * MOI : la plaque héros condensée.
 */
function CarteMoi({
  compte,
  ligue,
  top,
  classement,
  reduce,
}: {
  compte: number
  ligue: MaPlaceLigue | null
  top: number | null
  classement: { rank: number | null; total: number } | null
  reduce: boolean
}) {
  const affiche = useCompteur(compte, reduce)
  const division = blasonDeLigue(ligue?.echelon ?? 0)
  const place = ligue ? libellePlace(ligue) : null
  const suivant = ligue && ligue.echelon < 20 ? blasonDeLigue(ligue.echelon + 1) : null
  const promus = ligue?.inscrit && ligue.taille ? nbPromus(ligue.taille, ligue.echelon) : 0
  const rang = ligue?.rang ?? null
  const taille = ligue?.taille ?? null
  const dedans = rang !== null && promus > 0 && rang <= promus
  const pct =
    rang === null || taille === null
      ? 0
      : dedans
        ? 100
        : Math.round(((taille - rang) / Math.max(1, taille - 1 - promus)) * 100)
  const manque = rang === null ? null : Math.max(0, rang - promus)

  return (
    <section aria-label="Mon classement" className={s.plaqueMoi}>
      <span aria-hidden="true" className={s.rayons} />
      <div className="relative flex items-center gap-2.5">
        <RankBadge rank={division} size={56} className="shrink-0 drop-shadow-[0_3px_6px_rgba(20,10,40,0.45)]" />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[0.6rem] font-extrabold tracking-wider text-white/75 uppercase">
              Ma ligue
            </span>
            {top !== null ? (
              <span className="font-heading inline-flex items-center gap-1 rounded-full bg-highlight px-2 py-0.5 text-[0.6rem] font-extrabold text-foreground shadow-[0_1px_0_color-mix(in_oklch,var(--highlight),black_30%)]">
                {libelleTop(top)}
                <span className="font-bold opacity-80">de tous les élèves</span>
              </span>
            ) : null}
          </div>
          <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={cn(s.chiffre, 'text-lg')}>{division.label}</span>
            {place ? (
              <span className="text-[0.68rem] font-bold text-white/85 tabular-nums">· {place} cette semaine</span>
            ) : classement?.rank ? (
              <span className="text-[0.68rem] font-bold text-white/85 tabular-nums">
                · {ordinal(classement.rank)} sur {classement.total} élèves
              </span>
            ) : null}
          </div>
        </div>

        <div className={s.blocTropheesMoi}>
          <TropheeIcone className="size-4 drop-shadow-[0_2px_3px_rgba(20,10,40,0.45)]" />
          <span className={cn(s.chiffre, 'text-base tabular-nums')}>{formatTrophees(affiche)}</span>
        </div>
      </div>

      <div className="relative mt-2 flex items-center gap-2 rounded-xl bg-black/20 px-2.5 py-1.5">
        {!ligue || !ligue.inscrit || rang === null ? (
          <p className="text-[11px] font-bold text-white/90">
            {suivant
              ? 'Gagne ta 1re XP de la semaine pour rejoindre ta ligue de 30.'
              : 'Rang maximal — reste Maître 👑'}
          </p>
        ) : suivant ? (
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <div
              className={cn(s.gorge, 'flex-1')}
              role="progressbar"
              aria-label={`Progression vers ${suivant.label}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <span className={s.or} style={{ width: `${pct}%` }} />
            </div>
            <span className="shrink-0 text-[0.65rem] font-bold text-white/90">
              {dedans ? (
                <>
                  <strong className="text-highlight">Promu</strong> (top {promus})
                </>
              ) : (
                <>
                  +<strong className="text-white">{manque}</strong> pl. → {suivant.label}
                </>
              )}
            </span>
            <RankBadge rank={suivant} size={20} hideDivision />
          </div>
        ) : (
          <p className="text-[11px] font-bold text-white">Rang maximal — reste Maître 👑</p>
        )}
      </div>
    </section>
  )
}

/**
 * TUILE DE LA GRILLE 2 COLONNES : une carte compacte par matière.
 */
function TuileMatiereGrille({
  entry,
  selectionnee,
  estDuel,
  estRentable,
  onSelect,
}: {
  entry: DuelSubject
  selectionnee: boolean
  estDuel: boolean
  estRentable: boolean
  onSelect: () => void
}) {
  const rank = entry.rank
  const next = rank.ceiling !== null ? subjectRankFor(rank.ceiling) : null
  const cible = duelTarget(entry)
  const pct = Math.round(rank.progress * 100)

  return (
    <article
      aria-label={`${entry.subject} — ${entry.trophies} trophées, ${rank.label}`}
      className={s.tuileMatiere}
      data-active={selectionnee || undefined}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selectionnee}
        className="flex w-full cursor-pointer flex-col gap-1.5 p-2 text-left focus-visible:outline-none"
      >
        <div className="flex items-center gap-2">
          <span className={s.medaillon} style={{ background: entry.pastel }} aria-hidden="true">
            {entry.vignette ? (
              <Image
                src={entry.vignette}
                alt=""
                width={64}
                height={64}
                loading="eager"
                className="size-6 object-contain"
              />
            ) : (
              <span className="text-base leading-none">{entry.emoji}</span>
            )}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="font-heading truncate text-xs leading-tight font-extrabold text-foreground">
                {entry.subject}
              </span>
              {estDuel ? (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" title="Matière du duel" />
              ) : null}
              {estRentable ? (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-highlight" title="Le plus rentable" />
              ) : null}
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
              <RankBadge rank={rank} size={14} hideDivision />
              <span className="truncate">{rank.label}</span>
            </div>
          </div>

          <span className={s.pastilleTrophees}>
            <TropheeIcone className="size-3" />
            <span className={cn(s.chiffre, 'text-[11px] tabular-nums')}>{entry.trophies}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {next ? (
            <div
              className={cn(s.gorgeClaire, 'flex-1')}
              role="progressbar"
              aria-label={`Progression vers ${next.label} en ${entry.subject}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <span className={s.violet} style={{ width: `${pct}%` }} />
            </div>
          ) : (
            <span className="flex-1 text-[9px] font-bold text-primary">Maître 👑</span>
          )}
          {cible ? (
            <span className="shrink-0 font-heading text-[9px] font-extrabold text-primary tabular-nums">
              +{cible.nextWin}
            </span>
          ) : null}
        </div>
      </button>
    </article>
  )
}

/**
 * PANNEAU DE DÉTAIL DE LA MATIÈRE SÉLECTIONNÉE : affiche ses jeux en 3 colonnes
 * et l'état du duel classé.
 */
function PanneauMatiereSelectionnee({
  entry,
  conseil,
}: {
  entry: DuelSubject
  conseil: string | null
}) {
  const rank = entry.rank
  const next = rank.ceiling !== null ? subjectRankFor(rank.ceiling) : null
  const blocked = rankedBlockedReason(entry)
  const cible = duelTarget(entry)

  return (
    <div className={s.panneauSelection}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="font-heading text-xs font-extrabold text-foreground">
            Jeux en {entry.subject}
          </span>
          {next ? (
            <span className="text-[10px] font-bold text-muted-foreground tabular-nums">
              · encore <strong className="text-foreground">{rank.toNext}</strong> pour {next.label} ({rank.inDivision}/{SUBJECT_DIVISION_SPAN})
            </span>
          ) : null}
        </div>

        {blocked ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
            <Lock className="size-3 shrink-0" strokeWidth={2.6} aria-hidden="true" />
            {blocked}
          </span>
        ) : cible ? (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 font-heading text-[10px] font-extrabold text-primary">
            Victoire : +{cible.nextWin} 🏆
          </span>
        ) : null}
      </div>

      <ul className="grid grid-cols-3 gap-1.5">
        {entry.games.map((game) => (
          <li key={game.gameId}>
            <TuileJeu game={game} entry={entry} conseille={conseil === game.gameId} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * SECOND FILTRE : « Par jeu (% Top) » — affiche le classement en pourcentage
 * (« Top 1 % », « Top 5 % », « 1er »…) et les records sur les jeux de salon par
 * matière, avec une barre d'icônes de matières sans fond blanc autour.
 */
function VueClassementJeux({
  board,
  palmares,
  matiereChoisie,
  onChoisirMatiere,
}: {
  board: readonly DuelSubject[]
  palmares: readonly LignePalmares[]
  matiereChoisie: string | null
  onChoisirMatiere: (m: string) => void
}) {
  const nomsMatieresBoard = new Set(board.map((b) => b.subject))
  const tousGroupes = casesJeux(palmares)
  const groupes = tousGroupes.filter(
    (g) => nomsMatieresBoard.has(g.matiere) || g.cases.some((c) => c.ligne !== null),
  )
  const listeGroupes = groupes.length > 0 ? groupes : tousGroupes

  const groupeActif =
    listeGroupes.find((g) => g.matiere === matiereChoisie) ??
    listeGroupes.find((g) => g.cases.some((c) => c.ligne !== null)) ??
    listeGroupes[0] ??
    null

  return (
    <section aria-labelledby="classement-jeux-matiere" className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-0.5">
        <h3
          id="classement-jeux-matiere"
          className="font-heading text-xs font-extrabold tracking-wider text-muted-foreground uppercase"
        >
          Jeux par matière
        </h3>
        <span className="text-[10px] font-bold text-muted-foreground">
          Record & classement %
        </span>
      </div>

      {/* Barre de matières unifiée (sans boîtes blanches autour de chaque icône) */}
      <div className={s.railMatieresJeux} role="tablist" aria-label="Choisir une matière">
        {listeGroupes.map((g) => {
          const actif = groupeActif?.matiere === g.matiere
          const nbJoues = g.cases.filter((c) => c.ligne !== null).length
          const vignette = vignetteMatiere(g.matiere)
          return (
            <button
              key={g.matiere}
              type="button"
              onClick={() => {
                sfx.tap()
                onChoisirMatiere(g.matiere)
              }}
              aria-pressed={actif}
              data-actif={actif ? '' : undefined}
              className={cn(s.puceMatiereJeu, 'olympe-press font-heading font-extrabold')}
            >
              <span className={s.iconePuceMatiere} aria-hidden="true">
                {vignette ? (
                  <Image
                    src={vignette}
                    alt=""
                    width={48}
                    height={48}
                    className="size-7 object-contain drop-shadow-[0_2px_3px_rgba(20,10,40,0.32)]"
                  />
                ) : (
                  <span className="text-base leading-none">{g.emoji}</span>
                )}
                {nbJoues > 0 ? (
                  <span className={s.puceCompte} title={`${nbJoues} jeu(x) classé(s)`}>
                    {nbJoues}
                  </span>
                ) : null}
              </span>
              <span className={s.nomPuceMatiere}>{nomCourtMatiere(g.matiere)}</span>
            </button>
          )
        })}
      </div>

      {groupeActif ? (
        <ul className="grid grid-cols-2 gap-2">
          {groupeActif.cases.map((c, idx) => {
            const pleinLargeur =
              groupeActif.cases.length % 2 === 1 && idx === 0
            return (
              <li key={c.mode} className={pleinLargeur ? 'col-span-2' : undefined}>
                <CarteJeuClasse
                  c={c}
                  grand={pleinLargeur}
                  vignetteSecours={vignetteMatiere(groupeActif.matiere)}
                />
              </li>
            )
          })}
        </ul>
      ) : null}
    </section>
  )
}

/**
 * TROISIÈME FILTRE : « Modes Arène » — affiche le classement en % et les records
 * sur les 5 modes de l'Arène (Blitz 60s, Contre-la-montre, Survie, Boss, Duel fantôme).
 */
function VueClassementArene({
  palmares,
}: {
  palmares: readonly LignePalmares[]
}) {
  const epreuvesArene = [...casesPalmares(palmares)].sort(
    (a, b) => (b.ligne ? 1 : 0) - (a.ligne ? 1 : 0),
  )

  return (
    <section aria-labelledby="classement-epreuves-arene" className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-0.5">
        <h3
          id="classement-epreuves-arene"
          className="font-heading text-xs font-extrabold tracking-wider text-muted-foreground uppercase"
        >
          Modes de l’Arène
        </h3>
        <span className="text-[10px] font-bold text-muted-foreground">
          Ton % cette semaine dans ta classe
        </span>
      </div>

      <ul className="grid grid-cols-2 gap-2">
        {epreuvesArene.map((c, idx) => {
          const pleinLargeur = idx === 0
          return (
            <li key={c.mode} className={pleinLargeur ? 'col-span-2' : undefined}>
              <CarteJeuClasse c={c} grand={pleinLargeur} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function nomCourtMatiere(nom: string): string {
  if (nom === 'Histoire-Géo') return 'Hist-Géo'
  if (nom === 'Physique-Chimie') return 'Physique'
  if (nom === 'Arts plastiques') return 'Arts'
  if (nom === 'Institutions juridictionnelles') return 'Droit'
  return nom
}

/**
 * Une carte de jeu/mode ILLUSTRÉE dans l'onglet « Par jeu (% Top) » :
 *   - scène peinte plein-cadre en fond (`modeScene` ou `gameScene`) ;
 *   - objet détouré 3D à droite (`modeImage` ou `gameTalon`) ;
 *   - badge de classement (« Top 1 % », « Top 5 % », « 🏆 1er sur N ») en haut ;
 *   - titre cartoon cerné + record personnel en bas.
 */
function CarteJeuClasse({
  c,
  grand = false,
  vignetteSecours = null,
}: {
  c: CasePalmares
  grand?: boolean
  vignetteSecours?: string | null
}) {
  const e = epreuve(c.mode)
  const badge = badgeStanding(c.semaine, c.toujours)
  const scene = isArenaEpreuveId(c.mode) ? modeScene(c.mode) : gameScene(c.mode)
  const talon = isArenaEpreuveId(c.mode) ? modeImage(c.mode) : gameTalon(c.mode)

  return (
    <Link
      href={epreuveHref(c.mode)}
      onClick={() => sfx.tap()}
      data-grand={grand ? '' : undefined}
      data-joue={c.ligne ? '' : undefined}
      className={cn(s.carteJeuClasse, 'olympe-press', c.metal && s[`metal_${c.metal}`])}
    >
      {/* Décor peint plein-cadre */}
      {scene ? (
        <Image
          src={scene}
          alt=""
          fill
          sizes={grand ? '(max-width: 448px) 92vw, 400px' : '(max-width: 448px) 46vw, 200px'}
          className={s.sceneJeuClasse}
          aria-hidden="true"
        />
      ) : null}

      {/* Voile dégradé pour faire ressortir le titre et les badges */}
      <span aria-hidden="true" className={s.voileJeuClasse} />

      {/* Objet détouré 3D du mode ou du jeu à droite */}
      {talon || vignetteSecours ? (
        <span className={s.talonJeuClasse} aria-hidden="true">
          <Image
            src={(talon ?? vignetteSecours) as string}
            alt=""
            width={72}
            height={72}
            className="size-full object-contain drop-shadow-[0_4px_6px_rgba(12,6,28,0.65)]"
          />
        </span>
      ) : null}

      {/* Rangée du haut : badge % Top / Rang + compteur de parties */}
      <div className="relative z-10 flex items-center justify-between gap-1.5">
        <span
          className={cn(s.badgePctJeu, 'font-heading font-extrabold')}
          data-ton={badge.ton}
        >
          {badge.texte}
        </span>

        {c.ligne && c.ligne.weekPlays > 0 ? (
          <span className={s.pastillePartiesJeu}>
            {c.ligne.weekPlays} partie{c.ligne.weekPlays > 1 ? 's' : ''}
          </span>
        ) : null}
      </div>

      {/* Rangée du bas : nom cerné façon Brawl Stars + record personnel */}
      <div className="relative z-10 mt-auto pr-11">
        <p className={s.nomJeuClasse}>{e.nom}</p>
        <p className={s.recordJeuClasse}>
          {c.ligne ? (
            <>
              <span aria-hidden="true">🏅</span>{' '}
              <span>
                Record :{' '}
                <strong className="text-highlight">
                  {String(c.ligne.best).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}{' '}
                  {c.ligne.best === 1 ? e.unite.un : e.unite.plusieurs}
                </strong>
              </span>
            </>
          ) : (
            <span>Jouer pour te classer →</span>
          )}
        </p>
      </div>
    </Link>
  )
}

function formaterStanding(st: Standing): { texte: string; ton: 'or' | 'violet' | 'neutre' } | null {
  if (st.kind === 'pourcentage') {
    if (st.side === 'top') {
      return {
        texte: `Top ${st.value} %`,
        ton: st.value <= 10 ? 'or' : 'violet',
      }
    }
    return { texte: `Mieux que ${st.value} %`, ton: 'violet' }
  }
  if (st.kind === 'rang') {
    return {
      texte: st.rank <= 3 ? `🏆 ${ordinal(st.rank)} sur ${st.total}` : `${ordinal(st.rank)} / ${st.total}`,
      ton: st.rank <= 3 ? 'or' : 'violet',
    }
  }
  return null
}

function badgeStanding(
  semaine: Standing,
  toujours: Standing,
): { texte: string; ton: 'or' | 'violet' | 'neutre' } {
  const sem = formaterStanding(semaine)
  if (sem) return sem
  const tou = formaterStanding(toujours)
  if (tou) return { texte: `${tou.texte} (global)`, ton: tou.ton }
  return { texte: 'Non classé · Jouer', ton: 'neutre' }
}

/** Un jeu, en tuile : sa scène, son compteur, ce que vaut sa prochaine victoire. */
function TuileJeu({ game, entry, conseille }: { game: RosterGame; entry: DuelSubject; conseille: boolean }) {
  const scene = gameScene(game.gameId)
  const corps = (
    <>
      {scene ? (
        <Image src={scene} alt="" fill sizes="120px" loading="eager" className="object-cover" />
      ) : (
        <span className="absolute inset-0 grid place-items-center" style={{ background: entry.pastel }}>
          {entry.vignette ? (
            <Image src={entry.vignette} alt="" width={72} height={72} loading="eager" className="size-10 object-contain" />
          ) : (
            <span className="text-2xl">{game.emoji}</span>
          )}
        </span>
      )}
      <span aria-hidden="true" className={s.tuileVoile} />
      <span className={s.tuileCompte}>
        <TropheeIcone className="size-3" />
        <span className="font-heading text-[0.65rem] font-extrabold text-white tabular-nums">{game.trophies}</span>
      </span>
      {game.href ? <span className={s.tuileGain}>+{game.nextWin}</span> : null}
      {conseille ? <span className={s.ruban}>Top</span> : null}
      {game.href ? null : (
        <span className="absolute inset-0 grid place-items-center">
          <Lock className="size-4 text-white drop-shadow" strokeWidth={2.8} aria-hidden="true" />
        </span>
      )}
      <span className={s.tuileNom}>{game.name}</span>
    </>
  )

  if (!game.href) {
    return (
      <div className={s.tuileJeu} data-verrou aria-disabled="true" aria-label={`${game.name} — pas encore jouable`}>
        {corps}
      </div>
    )
  }

  return (
    <Link
      href={game.href}
      onClick={() => sfx.battle()}
      aria-label={`${game.name} — ${game.trophies} trophées, une victoire en rapporte ${game.nextWin}`}
      className={cn(s.tuileJeu, 'focus-visible:ring-4 focus-visible:ring-primary/40 focus-visible:outline-none')}
      data-conseil={conseille || undefined}
    >
      {corps}
    </Link>
  )
}
