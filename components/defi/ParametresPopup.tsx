'use client'

import { useId, useState, useSyncExternalStore, useTransition, type ReactNode } from 'react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import {
  BadgeCheck,
  ChevronDown,
  Compass,
  HeartHandshake,
  LogOut,
  Music,
  ShieldCheck,
  Users,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react'
import MusiqueDeFond from '@/components/son/MusiqueDeFond'
import { NAV_TABS } from '@/lib/nav-tabs'
import amisIcone from '@/public/images/nav/amis.webp'
import reviserIcone from '@/public/images/nav/reviser.webp'
import defiIcone from '@/public/images/nav/defi.webp'
import moiIcone from '@/public/images/nav/moi.webp'
import tresorIcone from '@/public/images/nav/tresor.webp'
import { getSoundOnServer, isSoundOn, setSoundOn, sfx, subscribeSound } from '@/lib/sounds'
import {
  basculerMusiqueOnglet,
  getMusiqueOnServer,
  getTheme,
  getThemeServer,
  isMusiqueOn,
  musiqueDansOnglet,
  setMusiqueOn,
  setTheme,
  subscribeMusique,
  THEMES,
  type OngletMusique,
  type Theme,
} from '@/lib/musique'
import {
  getVolume,
  getVolumeServer,
  pourcentVolume,
  setVolume,
  subscribeVolume,
  type Canal,
} from '@/lib/volumes'
import { GRADE_CYCLES, GRADE_SHORT_LABELS, isGradeLevel } from '@/lib/grades'
import { GRADE_LEVELS, type GradeLevel } from '@/lib/types'
import { saveGradeLevel } from '@/app/moi/actions'
import { basculerStuduelPlusTest } from '@/app/compte/abonnement-actions'
import { signOut } from '@/app/login/actions'
import { cn } from '@/lib/utils'
import { useVersionStore } from '@/components/canal/CanalStore'

const ICONES_ONGLETS: Record<OngletMusique, StaticImageData> = {
  amis: amisIcone,
  reviser: reviserIcone,
  defi: defiIcone,
  moi: moiIcone,
  tresor: tresorIcone,
}

const TIER_LABELS: Record<string, string> = {
  free: 'Gratuit',
  tier1: 'Studuel+',
  tier2: 'Studuel+',
  tier3: 'Studuel+ Famille',
}

export interface ParametresPopupProps {
  fullName: string | null
  email: string | null
  tier: string
  gradeLevel: string | null
  isAdmin?: boolean
  isCoach?: boolean
}

/**
 * POP-UP PARAMÈTRES (façon Clash Royale) : s'ouvre par-dessus le fond d'écran
 * de l'Arène (`SheetShell format="popup"`). Tout tient de manière ultra-compacte :
 *   1. Audio & Musique (Effets, Musique, Thème, icônes des 5 onglets) ;
 *   2. Profil & Ma classe sur une seule carte condensée ;
 *   3. Grille 2×2 de boutons d'action (Parents, Tutoriel, Compte & légal, Déconnexion) ;
 *   4. Console Admin / Coach (UNIQUEMENT pour les comptes `isAdmin` ou `isCoach`).
 */
export default function ParametresPopup({
  fullName,
  email,
  tier,
  gradeLevel,
  isAdmin = false,
  isCoach = false,
}: ParametresPopupProps) {
  const initialGrade: GradeLevel | null = GRADE_LEVELS.includes(gradeLevel as GradeLevel)
    ? (gradeLevel as GradeLevel)
    : null
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | null>(initialGrade)
  const [pendingGrade, startGradeTransition] = useTransition()
  const selectId = useId()

  const coachOuAdmin = isAdmin || isCoach
  const [plusActif, setPlusActif] = useState(tier !== 'free')
  const [enCoursPlus, startPlusTransition] = useTransition()

  const effetsOn = useSyncExternalStore(subscribeSound, isSoundOn, getSoundOnServer)
  const musiqueOn = useSyncExternalStore(subscribeMusique, isMusiqueOn, getMusiqueOnServer)

  function handleGradeChange(value: string) {
    if (!isGradeLevel(value) || value === selectedGrade || pendingGrade) return
    sfx.tap()
    setSelectedGrade(value)
    startGradeTransition(async () => {
      await saveGradeLevel(value)
    })
  }

  function handleTogglePlus() {
    const avant = plusActif
    sfx.tap()
    setPlusActif(!avant)
    startPlusTransition(async () => {
      const r = await basculerStuduelPlusTest()
      if (r.ok) setPlusActif(r.studuelPlus)
      else setPlusActif(avant)
    })
  }

  const versionStore = useVersionStore()
  const labelAbonnement = plusActif ? (TIER_LABELS[tier] === 'Gratuit' ? 'Studuel+' : (TIER_LABELS[tier] ?? 'Studuel+')) : 'Gratuit'

  return (
    <div className="flex flex-col gap-2.5 p-3">
      {/* 1. CARTE AUDIO & MUSIQUE COMPACTE (façon Clash Royale) */}
      <section aria-label="Son et musique" className="carte p-3">
        <div className="flex flex-col gap-1.5">
          <LigneSonCompacte
            canal="effets"
            nom="Effets"
            on={effetsOn}
            icone={
              effetsOn ? (
                <Volume2 className="size-4" strokeWidth={2.5} />
              ) : (
                <VolumeX className="size-4" strokeWidth={2.5} />
              )
            }
            onBasculer={() => {
              setSoundOn(!effetsOn)
              if (!effetsOn) sfx.notice('success')
            }}
          />
          <LigneSonCompacte
            canal="musique"
            nom="Musique"
            on={musiqueOn}
            icone={<Music className="size-4" strokeWidth={2.5} />}
            onBasculer={() => setMusiqueOn(!musiqueOn)}
          />
        </div>

        <div className={cn('mt-2.5 flex flex-col gap-2 border-t border-foreground/10 pt-2.5', !musiqueOn && 'opacity-40')}>
          <ChoixThemeCompact actif={musiqueOn} />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold tracking-wide text-muted-foreground uppercase">
              Onglets sonores
            </span>
            <div className="flex items-center gap-1">
              {NAV_TABS.map((t) => (
                <IconeOngletCompact key={t.icon} onglet={t.icon} nom={t.name} actif={musiqueOn} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARTE PROFIL + CLASSE CONDENSÉE */}
      <section aria-label="Mon profil et ma classe" className="carte p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="font-heading truncate text-sm font-extrabold text-foreground">
              {fullName || email || 'Mon compte'}
            </p>
            {email ? (
              <p className="truncate text-[11px] font-semibold text-muted-foreground">{email}</p>
            ) : null}
          </div>

          {/* Version d'un store : un compte gratuit n'y lit ni « Gratuit » ni
              le lien vers l'offre (lib/canal) ; un compte Studuel+ garde sa pastille. */}
          {versionStore && !plusActif ? null : (
          <Link
            href="/plus"
            onClick={() => sfx.tap()}
            className={cn(
              'font-heading inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold transition-transform active:scale-95',
              plusActif
                ? 'bg-highlight text-foreground shadow-[0_2px_0_color-mix(in_oklch,var(--highlight),black_28%)]'
                : 'bg-secondary text-primary',
            )}
          >
            <BadgeCheck className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
            {labelAbonnement}
          </Link>
          )}
        </div>

        <div className="mt-2.5 flex items-center gap-2 border-t border-foreground/10 pt-2.5">
          <label
            htmlFor={selectId}
            className="font-heading shrink-0 text-xs font-extrabold tracking-wide text-muted-foreground uppercase"
          >
            Ma classe
          </label>
          <div className="relative min-w-0 flex-1">
            <select
              id={selectId}
              value={selectedGrade ?? ''}
              disabled={pendingGrade}
              onChange={(e) => handleGradeChange(e.target.value)}
              className="font-heading w-full cursor-pointer appearance-none rounded-xl bg-secondary py-1.5 pr-8 pl-3 text-xs font-extrabold text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:opacity-60"
            >
              {selectedGrade === null ? (
                <option value="" disabled>
                  Choisis ta classe
                </option>
              ) : null}
              {GRADE_CYCLES.map((cycle) => (
                <optgroup key={cycle.id} label={cycle.label}>
                  {cycle.grades.map((grade) => (
                    <option key={grade} value={grade}>
                      {GRADE_SHORT_LABELS[grade]}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
              strokeWidth={2.6}
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* 3. GRILLE 2×2 D'ACTIONS RAPIDES (façon Clash Royale) */}
      <div className="grid grid-cols-2 gap-2">
        <Link
          href="/parents"
          onClick={() => sfx.tap()}
          className="carte defi2-press flex items-center justify-center gap-2 px-3 py-2.5 font-heading text-xs font-extrabold text-foreground"
        >
          <HeartHandshake className="size-4 shrink-0 text-primary" strokeWidth={2.4} aria-hidden="true" />
          <span>Espace parents</span>
        </Link>

        <Link
          href="/reviser?tour=1"
          onClick={() => sfx.tap()}
          className="carte defi2-press flex items-center justify-center gap-2 px-3 py-2.5 font-heading text-xs font-extrabold text-foreground"
        >
          <Compass className="size-4 shrink-0 text-primary" strokeWidth={2.4} aria-hidden="true" />
          <span>Tutoriel</span>
        </Link>

        <Link
          href="/compte"
          onClick={() => sfx.tap()}
          className="carte defi2-press flex items-center justify-center gap-2 px-3 py-2.5 font-heading text-xs font-extrabold text-foreground"
        >
          <ShieldCheck className="size-4 shrink-0 text-primary" strokeWidth={2.4} aria-hidden="true" />
          <span>Compte & infos</span>
        </Link>

        <form action={signOut} className="contents">
          <button
            type="submit"
            onClick={() => sfx.tap()}
            className="carte defi2-press flex cursor-pointer items-center justify-center gap-2 px-3 py-2.5 font-heading text-xs font-extrabold text-destructive"
          >
            <LogOut className="size-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
            <span>Déconnexion</span>
          </button>
        </form>
      </div>

      {/* 4. CONSOLE ADMIN / COACH (strictement réservée aux comptes isAdmin / isCoach) */}
      {coachOuAdmin ? (
        <section aria-label="Outils Admin et Coach" className="carte flex flex-col gap-2 border-2 border-primary/20 bg-secondary/45 p-2.5">
          <button
            type="button"
            onClick={handleTogglePlus}
            disabled={enCoursPlus}
            aria-pressed={plusActif}
            className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl bg-card px-3 py-1.5 text-left"
          >
            <span className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-primary" strokeWidth={2.5} aria-hidden="true" />
              <span className="font-heading text-xs font-extrabold text-foreground">
                Mode test Studuel+
              </span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors',
                plusActif ? 'bg-primary' : 'bg-muted-foreground/30',
              )}
            >
              <span
                className={cn(
                  'size-4 rounded-full bg-white shadow-sm transition-transform',
                  plusActif && 'translate-x-4',
                )}
              />
            </span>
          </button>

          <div className={cn('grid gap-2', isAdmin ? 'grid-cols-2' : 'grid-cols-1')}>
            {isAdmin ? (
              <Link
                href="/admin/insights"
                onClick={() => sfx.tap()}
                className="defi2-press flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 font-heading text-xs font-extrabold text-primary-foreground shadow-[0_2px_0_color-mix(in_oklch,var(--primary),black_35%)]"
              >
                <Wrench className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span>Espace admin</span>
              </Link>
            ) : null}

            <Link
              href="/coach"
              onClick={() => sfx.tap()}
              className="defi2-press flex items-center justify-center gap-1.5 rounded-xl bg-card px-3 py-2 font-heading text-xs font-extrabold text-primary ring-1 ring-primary/25"
            >
              <Users className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>Espace coach</span>
            </Link>
          </div>
        </section>
      ) : null}

      {/* Liens légaux compacts */}
      <nav
        aria-label="Informations légales"
        className="flex flex-wrap items-center justify-center gap-x-3 text-[11px] font-bold text-muted-foreground"
      >
        <Link href="/cgu" className="hover:underline">
          CGU
        </Link>
        <span>·</span>
        <Link href="/confidentialite" className="hover:underline">
          Confidentialité
        </Link>
        <span>·</span>
        <Link href="/mentions-legales" className="hover:underline">
          Mentions légales
        </Link>
      </nav>
    </div>
  )
}

function LigneSonCompacte({
  canal,
  nom,
  on,
  icone,
  onBasculer,
}: {
  canal: Canal
  nom: string
  on: boolean
  icone: ReactNode
  onBasculer: () => void
}) {
  const volume = useSyncExternalStore(subscribeVolume, () => getVolume(canal), getVolumeServer)
  const pct = pourcentVolume(volume)
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-lg',
          on ? 'bg-primary/12 text-primary' : 'bg-muted text-muted-foreground',
        )}
      >
        {icone}
      </span>
      <span className="w-14 shrink-0 text-xs font-extrabold text-foreground">{nom}</span>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={pct}
        disabled={!on}
        aria-label={`Volume ${nom === 'Effets' ? 'des effets' : 'de la musique'}`}
        aria-valuetext={`${pct} %`}
        onChange={(e) => setVolume(canal, Number(e.target.value) / 100)}
        onPointerUp={() => {
          if (canal === 'effets') sfx.notice('success')
        }}
        className="h-7 min-w-0 flex-1 cursor-pointer accent-[var(--primary)] disabled:cursor-default disabled:opacity-35"
      />
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={nom}
        onClick={onBasculer}
        className="flex shrink-0 cursor-pointer items-center justify-center py-1"
      >
        <span
          aria-hidden="true"
          className={cn(
            'flex h-5 w-9 items-center rounded-full p-0.5 transition-colors',
            on ? 'bg-primary' : 'bg-muted-foreground/30',
          )}
        >
          <span
            className={cn(
              'size-4 rounded-full bg-white shadow-sm transition-transform',
              on && 'translate-x-4',
            )}
          />
        </span>
      </button>
    </div>
  )
}

function ChoixThemeCompact({ actif }: { actif: boolean }) {
  const theme = useSyncExternalStore(subscribeMusique, getTheme, getThemeServer)
  const [apercu, setApercu] = useState(false)
  const choisir = (id: Theme) => {
    setTheme(id)
    setApercu(true)
  }
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="shrink-0 text-[11px] font-extrabold tracking-wide text-muted-foreground uppercase">
        Thème
      </span>
      <div role="radiogroup" aria-label="Thème musical" className="flex flex-1 justify-end gap-1">
        {THEMES.map((t) => {
          const choisi = t.id === theme
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={choisi}
              title={t.titre}
              disabled={!actif}
              onClick={() => choisir(t.id)}
              className={cn(
                'h-7 min-w-0 flex-1 cursor-pointer truncate rounded-full px-2 text-xs font-extrabold transition-colors disabled:cursor-default',
                choisi
                  ? 'bg-primary text-primary-foreground shadow-[0_1.5px_0_color-mix(in_oklch,var(--primary),black_35%)]'
                  : 'bg-secondary text-foreground hover:bg-secondary/75',
              )}
            >
              {t.court}
            </button>
          )
        })}
      </div>
      {apercu && actif ? <MusiqueDeFond piste="arene" /> : null}
    </div>
  )
}

function IconeOngletCompact({
  onglet,
  nom,
  actif,
}: {
  onglet: OngletMusique
  nom: string
  actif: boolean
}) {
  const on = useSyncExternalStore(subscribeMusique, () => musiqueDansOnglet(onglet), () => true)
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={`Musique dans ${nom}`}
      title={`${nom} : musique ${on ? 'allumée' : 'coupée'}`}
      disabled={!actif}
      onClick={() => {
        sfx.tap()
        basculerMusiqueOnglet(onglet)
      }}
      className={cn(
        'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-transform active:scale-90 disabled:cursor-default',
        on ? 'bg-secondary' : 'bg-muted/60',
      )}
    >
      <Image
        src={ICONES_ONGLETS[onglet]}
        alt=""
        width={32}
        height={32}
        className={cn('size-6 object-contain transition-[filter,opacity]', !on && 'opacity-40 grayscale')}
      />
    </button>
  )
}
