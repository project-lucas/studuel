'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { ArrowLeft, type LucideIcon } from 'lucide-react'
import WorldBackdrop from '@/components/WorldBackdrop'
import { usePathname } from 'next/navigation'
import { useHudAuDefilement } from '@/components/useHudAuDefilement'
import { useMusique } from '@/components/son/MusiqueDeFond'
import { estPleinEcran } from '@/lib/quiz-chrome'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'

/**
 * La « scène » d'un mode de jeu : une PAGE plein cadre et OPAQUE qui recouvre le
 * décor d'arène pendant qu'on joue, avec un en-tête constant (nom du mode +
 * fermeture). Avant cette scène, chaque mode s'affichait à même le fond d'arène
 * (l'image du colisée), ce qui rendait les questions illisibles — surtout les
 * modes « clairs » (texte encre sur crème) posés sur une image sombre.
 *
 * Deux teintes, selon la palette d'origine du mode (aucun mode n'est repeint) :
 * - `light` : fond crème `bg-background`, encre marine. Pour les modes conçus
 *   clairs (Blitz, Chrono, Survie, Boss, Duel, Duel en direct) — leur éventuel
 *   texte blanc vit dans des panneaux colorés autonomes, jamais à même la page.
 * - `dark` : fond violet profond UNI (`.mode-stage-dark`), texte blanc. Pour les
 *   modes conçus sombres (Match classé, Coop).
 *
 * Full-bleed hors du `padding` de <main> par la même technique que /defi (marges
 * négatives), pour que la page couvre toute la largeur sans laisser transparaître
 * l'arène sur les côtés. La barre du haut et la barre d'onglets (z-50) restent
 * au-dessus ; l'en-tête colle sous la barre du haut sur mobile.
 *
 * LA PIÈCE DU MODE (22/09/2026). Sur un téléphone la scène couvre tout l'écran ;
 * mais sur un écran large, et le temps du chargement, c'était le château de
 * l'arène qui dépassait autour d'un « labo » ou d'un « atlas » — deux mondes
 * superposés. La scène pose donc aussi SON fond plein écran (`WorldBackdrop`,
 * porté sur <body>, au-dessus de l'arène) : `.jeu-monde`, la recette de la
 * course classée — le violet profond éclairé dans l'accent de la robe, et la
 * scène du billet en filigrane. L'arène garde son décor pour elle seule.
 */
export default function ModeStage({
  title,
  Icon,
  illustration = null,
  tone = 'light',
  theme,
  scene,
  onExit,
  backLabel,
  headerRight,
  children,
}: {
  title: string
  Icon: LucideIcon
  /**
   * L'ILLUSTRATION du mode à la place du pictogramme (26/10/2026, Lucas :
   * « nous avons les icônes, les illustrations — les icônes du mode de jeu et
   * de la matière doivent être changées ») : le talon du billet du jeu
   * (`/images/defi/jeux/<id>-talon.webp`), posé sur une plaque blanche.
   * Sans elle, le pictogramme Lucide d'avant.
   */
  illustration?: string | null
  tone?: 'light' | 'dark'
  /**
   * Robe du mode : le nom d'une classe `.jeu-*` de globals.css (sans le préfixe).
   * Elle pose `--jeu-accent` / `--jeu-surface` / `--jeu-glow`, et la scène prend
   * alors l'atmosphère du mode au lieu du crème commun à tous.
   *
   * Sans thème, on garde le fond `bg-background` d'origine — un mode qui n'a pas
   * encore sa robe ne doit pas devenir illisible pour autant.
   */
  theme?: string
  /**
   * La scène du billet du mode (`/images/defi/...-scene.webp`), posée en
   * filigrane dans la pièce. Sans scène, la pièce est la robe seule.
   */
  scene?: string | null
  onExit: () => void
  /**
   * Ce que dit la flèche retour. Par défaut « Retour à l'Arène », qui était vrai
   * tant que toutes les scènes s'ouvraient depuis l'arène ; une table de jeu de
   * salon s'ouvre désormais depuis la carte des paliers de son jeu, et sa flèche
   * y revient — le libellé doit dire où elle mène, sans quoi le lecteur d'écran
   * annonce une destination fausse.
   */
  backLabel?: string
  /** Emplacement optionnel à droite du titre (score, adversaire compact…). */
  headerRight?: ReactNode
  children: ReactNode
}) {
  const dark = tone === 'dark'
  const themed = !dark && !!theme
  // Le bandeau du haut s'efface dès qu'on défile, revient en haut de page ;
  // l'en-tête du mode monte alors à sa place (classes `[html.hud-replie_&]`).
  useHudAuDefilement()
  // PAS DE MUSIQUE DE FOND PENDANT UNE PARTIE (05/11/2026, Lucas : « sauf pour
  // mode de jeu ou duel, évidemment ») : la scène demande le silence, qui passe
  // devant le fond de l'app (lib/musique) ; la musique revient en la quittant.
  useMusique(null)
  // EN PLEIN ÉCRAN (une partie de jeu de salon, 05/11/2026 — lib/quiz-chrome) :
  // ni bandeau ni barre d'onglets, et <main> ne pose plus ses marges. Les
  // marges négatives qui couvraient le gabarit, le décalage sous le bandeau et
  // la réserve de la barre du bas tomberaient alors à faux : l'en-tête se colle
  // en haut de l'écran (sous l'encoche), le bas ne garde que la zone sûre.
  const pleinEcran = estPleinEcran(usePathname() ?? '')
  const back = backLabel ?? 'Retour à l’Arène'
  return (
    <>
      {/* La pièce : la robe du mode doit être SUR le fond lui-même (le portal
          le sort de cet arbre), d'où `jeu-<theme>` répété ici. La scène en
          filigrane n'est chargée que sur écran large : sur un téléphone la
          scène du mode la recouvre entièrement. */}
      <WorldBackdrop className={cn('jeu-monde', theme && `jeu-${theme}`)}>
        {scene ? (
          <span className="jeu-monde-scene hidden md:block" aria-hidden="true">
            <Image src={scene} alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
          </span>
        ) : null}
      </WorldBackdrop>
    <div
      className={cn(
        pleinEcran
          ? 'flex min-h-dvh flex-col'
          : '-mx-4 -mt-[calc(5.5rem+env(safe-area-inset-top))] -mb-[calc(6rem+env(safe-area-inset-bottom))] flex min-h-dvh flex-col pt-[calc(5.25rem+env(safe-area-inset-top))] md:-mx-8 md:-my-10 md:pt-0',
        dark
          ? 'mode-stage-dark text-white'
          : themed
            ? `jeu-${theme} jeu-table text-foreground`
            : 'bg-background text-foreground',
      )}
    >
      {/* L'EN-TÊTE RESTE EN PLACE (Lucas, 24/09/2026 : « laisse-le fixe, et
          cache la barre de niveau, série et gemmes durant le défilement »).
          Collé sous le bandeau tant qu'on est en haut ; dès qu'on défile, le
          bandeau s'efface et l'en-tête MONTE à sa place (translation de
          5,25 rem, la valeur de `top-[5.25rem]`) — un seul bandeau à l'écran,
          jamais deux. 26/10/2026 (Lucas : « ça se superpose presque, descends
          un peu le tout ») : la gélule du 15/10 fait 4,75 rem, l'en-tête
          collait à `top-12` (3 rem) dessous — il se pose désormais 0,5 rem sous
          elle, et la scène remonte d'autant (`-mt-[5.5rem]`, la marge de
          `AppMain`) pour que rien ne change ailleurs.
          Au-dessus du contenu (z-30) : la carte des paliers pose son contenu en
          `relative z-10` ; à égalité, il passait PAR-DESSUS l'en-tête au
          défilement (« Drapeau affiché… » lu à travers, 24/09/2026).
          OPAQUE et sans flou : un `backdrop-blur` sur un élément collé se
          recalcule à chaque image du défilement (saccades), et le texte qui
          passait dessous se lisait à travers. */}
      <header
        className={cn(
          pleinEcran
            ? 'sticky top-0 z-30 flex items-center gap-3 px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3'
            : [
                'sticky top-[5.25rem] z-30 flex items-center gap-3 px-4 py-3 transition-transform duration-200 ease-out motion-reduce:transition-none md:top-0',
                '[html.hud-replie_&]:-translate-y-[5.25rem] md:[html.hud-replie_&]:translate-y-0',
              ],
          dark
            ? 'border-b border-white/10 bg-[color-mix(in_oklch,var(--primary),black_44%)]'
            : themed
              ? 'border-b border-black/5 bg-[color:var(--jeu-surface)]'
              : 'border-b border-black/5 bg-background',
        )}
      >
        {/* Quitter le mode : une FLÈCHE RETOUR (pastille ronde) à GAUCHE, seul et
            unique accès de sortie de la scène — elle remplace l'ancienne croix à
            droite et rend inutiles les boutons-texte « Retour à l'Arène » que
            chaque mode répétait en bas d'écran. */}
        <button
          type="button"
          onClick={() => {
            sfx.back()
            onExit()
          }}
          aria-label={back}
          title={back}
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-full transition-transform active:scale-90',
            dark
              ? 'bg-white/12 text-white hover:bg-white/20'
              : themed
                ? 'bg-[color:var(--jeu-accent)] text-[color:var(--jeu-ink)] hover:brightness-95'
                : 'bg-primary/10 text-primary hover:bg-primary/15',
          )}
        >
          <ArrowLeft className="size-5" strokeWidth={2.4} aria-hidden="true" />
        </button>
        {illustration ? (
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-card shadow-sm ring-1 ring-black/5"
          >
            <Image src={illustration} alt="" width={80} height={80} className="size-9 object-contain" />
          </span>
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-xl',
              dark
                ? 'bg-white/12 text-white'
                : themed
                  ? 'bg-[color:var(--jeu-accent)] text-[color:var(--jeu-ink)]'
                  : 'bg-primary/10 text-primary',
            )}
          >
            <Icon className="size-5" />
          </span>
        )}
        <h1 className="font-heading min-w-0 flex-1 truncate text-base font-extrabold tracking-wide uppercase italic">
          {title}
        </h1>
        {headerRight}
      </header>

      {/* Le contenu du mode, centré, avec la marge basse qui dégage la barre
          d'onglets (safe-area comprise). */}
      <div
        className={cn(
          'mx-auto w-full max-w-xl flex-1 px-4 pt-3',
          pleinEcran ? 'pb-[calc(1.5rem+env(safe-area-inset-bottom))]' : 'pb-[calc(6rem+env(safe-area-inset-bottom))]',
        )}
      >
        {children}
      </div>
    </div>
    </>
  )
}
