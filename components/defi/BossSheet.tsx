'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ChevronRight, Hourglass, Moon, Swords } from 'lucide-react'
import XpIcon from '@/components/ui/XpIcon'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import { lancerEntreeCombat } from '@/lib/entree-combat'
import { CLOCK_STEP_MS, useClock } from '@/lib/use-clock'
import { accorde, RANK_LABELS, MAX_BOSS_RANK, SCENE_POSITION_DEFAUT } from '@/lib/bosses'
import {
  countdownLabel,
  departLabel,
  estJourDeRattrapage,
  filterCardsByWeekday,
  finDuJourCourant,
  gardiensDuJour,
  gestesPourTraquer,
  JOURS_TRAQUE,
  libelleReviser,
  sortCards,
  weekdayIndexFromMs,
  type TraqueCard,
} from '@/lib/traque'
import type { BossRank } from '@/lib/bosses'
import s from './BossSheet.module.css'

/**
 * La feuille « Boss » de l'arène — la carte de LA TRAQUE, en TANIÈRES
 * (13/10/2026, maquette « B » choisie par Lucas : « le fond violet c'est
 * froid… il faut que ça donne envie de les affronter » ; puis « je veux le
 * titre du boss et rien d'autre, la bannière doit être épurée »).
 *
 * On n'y choisit pas un combat : on y lit où en est chaque gardien. Une jauge
 * par matière, remplie par le travail réel (cartes révisées, bonnes réponses,
 * leçons, quiz). À 100 %, le gardien sort de sa tanière et reste défiable UNE
 * HEURE — sa carte se cercle d'or, avec son compte à rebours.
 *
 * Chaque gardien est SA SCÈNE (la bannière du mode Boss et du billet de la
 * porte Jeux) et n'y porte que son nom, cerné. Dessous, la bande blanche.
 * Celui qui rôde est une ombre — sa scène s'assombrit —, celui du jour reste
 * en pleine lumière.
 *
 * L'AFFICHE (25/10/2026, « Le jeu vivant » § C, Lucas : « inspire-toi et
 * trouve le juste milieu pour Studuel pour les boss des matières ») : la
 * tanière du JOUR est un AVIS DE RECHERCHE. Un bandeau parchemin « RECHERCHÉ ·
 * aujourd'hui seulement » (« DÉBUSQUÉ ! » quand il est sorti) au-dessus de la
 * scène, dans la bande blanche le compte à rebours jusqu'à la fin du jour de
 * traque (« Il part dans 6 h 12 », vivant), la jauge, puis TROIS GESTES
 * calculés par `gestesPourTraquer` — Lire 1 cours · Finir 1 quiz · Réviser N
 * cartes —, chacun avec son « Aller » vers Réviser filtré sur la matière,
 * cochés quand la jauge dit qu'ils sont faits ; la RÉCOMPENSE en grand, en or.
 * La règle du jeu tient en une ligne en tête de feuille : l'affiche dit le
 * reste.
 *
 * Le point clé ne change pas : le CTA d'une carte non pleine renvoie sur
 * RÉVISER, filtré sur la matière. Le boss est un moteur de trafic vers le
 * travail, pas un mode de jeu de plus. La feuille s'ouvre en grand pop-up
 * crème (SheetShell `format="popup"`), pas en page.
 *
 * LA RARETÉ (576, 14/10/2026) : un gardien n'est disponible que SES jours
 * (le week-end, tous ; Nox le dimanche), sa jauge ne monte que ces jours-là et
 * repart de zéro chaque nuit — « pas de boss rempli à l'avance ». Un gardien
 * indisponible garde son RUBAN par-dessus sa scène (Lucas : « une bannière
 * par-dessus les bannières de boss pour signaler qu'il n'est pas disponible
 * aujourd'hui »), sa scène s'éteint, sa jauge disparaît, et l'affiche ne dit
 * que « Revient mardi ». Le gain est de l'XP fixe ET des gemmes (5 · 8 · 10
 * par rang, Nox 20, 40 par semaine).
 *
 * Les cartes arrivent résolues du serveur (lib/traque-server.fetchTraqueBoard) ;
 * ce composant ne recalcule QUE les comptes à rebours, qui se périmeraient
 * sinon dès la seconde suivant le rendu.
 */
/** La largeur de la scène de l'affiche : le préchargement demande la MÊME
 *  variante à l'optimiseur d'images (components/PrechargeAuRepos). */
export const TAILLES_SCENE_GARDIEN = '(max-width: 448px) 100vw, 420px'

/** Le sceau des gardiens (la tuile Boss de l'arène) : le week-end, ils sortent tous. */
const SCEAU_GARDIENS = '/images/defi/icones/boss-v3.webp'

export default function BossSheet({ cards }: { cards: TraqueCard[] }) {
  // Une horloge unique pour toute la feuille : le rendu serveur est figé, la
  // fenêtre d'une heure et le jour, eux, s'écoulent. On égrène à la demi-minute
  // — assez pour que « 12 min » ne mente jamais de plus de 30 s, sans réveiller
  // le téléphone toutes les secondes.
  const now = useClock(CLOCK_STEP_MS)
  const [jourInitial] = useState(() => weekdayIndexFromMs(Date.now()))
  const jourAujourdHui = now !== null ? weekdayIndexFromMs(now) : jourInitial
  const [jourSelectionne, setJourSelectionne] = useState<number | null>(null)
  const jourActif = jourSelectionne ?? jourAujourdHui

  if (cards.length === 0) {
    return (
      <div className="p-6 text-center">
        <p className="font-heading text-base font-extrabold text-foreground">
          Aucun gardien en vue
        </p>
        <p className="mt-1 text-sm font-semibold text-muted-foreground">
          Choisis tes matières sur Réviser : chacune a son boss, et il se
          débusque en travaillant.
        </p>
        <Link
          href="/reviser"
          onClick={() => sfx.tap()}
          className="olympe-press mt-4 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 font-heading text-sm font-extrabold text-primary-foreground"
        >
          Aller réviser
        </Link>
      </div>
    )
  }

  const triees = sortCards(cards, now ?? undefined)
  const affichees =
    jourSelectionne === null
      ? triees
      : filterCardsByWeekday(triees, jourSelectionne, jourAujourdHui)

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* La règle du jeu, en UNE ligne : l'affiche de chaque tanière dit le reste
          (le jour, les gestes, le gain). */}
      <p className="px-0.5 text-[0.78rem] leading-snug font-bold text-muted-foreground">
        Remplis la jauge du gardien du jour : il sort, et tu as{' '}
        <strong className="text-foreground">une heure</strong>
        {' '}pour le battre.
      </p>

      {/* LA SEMAINE DE CHASSE : Lundi → Dimanche. Chaque jour montre le VISAGE
          de son gardien (19/11/2026, Lucas : les icônes lune, flamme, étoile…
          ne disaient rien) — « +2 » s'il en garde d'autres ; le week-end, le
          sceau des gardiens : ils sortent tous. Activé par défaut sur
          aujourd'hui ; toucher un autre jour filtre ses gardiens. */}
      <nav className={s.semaine} aria-label="Jours de chasse de la semaine">
        {JOURS_TRAQUE.map((jour) => {
          const actif = jourActif === jour.index
          const estAujourdHui = jourAujourdHui === jour.index
          const rattrapage = estJourDeRattrapage(jour.index)
          const duJour = gardiensDuJour(triees, jour.index)
          const visage = rattrapage ? null : (duJour[0]?.boss ?? null)
          const autres = rattrapage ? 0 : Math.max(0, duJour.length - 1)
          const noms = rattrapage ? 'tous les gardiens' : duJour.map((c) => c.boss.name).join(', ')
          return (
            <button
              key={jour.index}
              type="button"
              onClick={() => {
                sfx.tap()
                setJourSelectionne((prev) =>
                  prev === jour.index && jour.index === jourAujourdHui ? null : jour.index,
                )
              }}
              aria-pressed={actif}
              aria-label={`${jour.nom}${estAujourdHui ? ' (aujourd’hui)' : ''}${noms ? ` : ${noms}` : ''}`}
              data-actif={actif ? '' : undefined}
              data-aujourdhui={estAujourdHui ? '' : undefined}
              data-vide={!rattrapage && duJour.length === 0 ? '' : undefined}
              className={cn(s.jourBtn, 'olympe-press font-heading font-extrabold')}
            >
              <span className={s.jourMedaillon} aria-hidden="true">
                <span className={s.jourCadre}>
                  {visage?.image ? (
                    <Image src={visage.image} alt="" width={128} height={128} sizes="80px" className={s.jourVisage} />
                  ) : (
                    <Image src={SCEAU_GARDIENS} alt="" width={64} height={64} sizes="40px" className={s.jourSceau} />
                  )}
                </span>
                {autres > 0 ? <span className={cn(s.jourPlus, 'tabular-nums')}>+{autres}</span> : null}
              </span>
              <span className={s.jourNom}>{jour.court}</span>
            </button>
          )
        })}
      </nav>

      {/* LE PREMIER BLOC EST LE GARDIEN LE PLUS PROCHE D'ÊTRE DÉFIÉ (Lucas,
          13/10/2026 : « pour éviter le scrolling ») : le débusqué, sinon la
          jauge la plus pleine. Le serveur range déjà ainsi ; la feuille le
          garantit elle-même, à l'heure du client — un gardien recouché sous
          les yeux de l'élève redescend. */}
      <ul className="flex flex-col gap-3">
        {affichees.map((card) => (
          <li key={card.boss.id}>
            <Taniere card={card} now={now} epure />
          </li>
        ))}
      </ul>

      {/* LE CARNET DE CHASSE (628) : le plus haut rang battu de chaque gardien.
          Il vivait sur l'écran de la Tour, qui ne joue pas aux rangs : il est
          revenu ici, avec les gardiens qu'il compte (25/11/2026). */}
      <Link
        href="/chasse"
        onClick={() => sfx.tap()}
        className="carte olympe-press flex min-h-12 items-center justify-between gap-3 px-4 py-2.5 font-heading text-sm font-extrabold"
      >
        Mon carnet de chasse
        <ChevronRight className="size-4.5 text-muted-foreground" strokeWidth={2.8} aria-hidden="true" />
      </Link>
    </div>
  )
}

/**
 * L'AFFICHE D'UN GARDIEN — une tanière de la feuille, et depuis le 01/11/2026
 * le contenu de la porte « Boss » du dossier de matière (Lucas : la porte doit
 * dire la progression, dans combien de temps, et POURQUOI l'affronter).
 *
 * `versProgramme` : posée sur la page de la matière, l'affiche n'y renvoie pas
 * par un lien (ce serait la même page) — les gestes « Lire 1 cours », « Finir 1
 * quiz » et le bouton « Réviser » ouvrent la porte Programme.
 *
 * `epure` : la feuille Boss de l'accueil (19/11/2026, Lucas : « seule la barre
 * et les récompenses doivent être visibles ») — ni les trois gestes ni la
 * ligne du rang suivant ; la porte Boss du dossier de matière les garde.
 */
export function Taniere({
  card,
  now,
  versProgramme,
  epure = false,
}: {
  card: TraqueCard
  now: number | null
  versProgramme?: () => void
  epure?: boolean
}) {
  const ready = card.status === 'debusque'
  // LA RARETÉ (576) : pas son jour — un ruban sur la scène, pas de jauge.
  const repos = card.status === 'indisponible'
  // Compte à rebours vivant : recalculé depuis la borne de fin. Tant que le
  // client n'a pas pris la main (SSR), on affiche la valeur du serveur.
  const remaining =
    now !== null && card.endsAt !== null ? Math.max(0, card.endsAt - now) : card.remainingMs
  // La fenêtre s'est refermée sous les yeux de l'élève : on cesse de proposer
  // un combat qui serait refusé par le serveur.
  const expired = ready && remaining <= 0
  const libre = ready && !expired
  // Recouché : la fenêtre est passée (vu par le serveur, ou à l'instant).
  const recouche = expired || card.status === 'expire'
  // Le gardien indisponible n'est qu'une ombre ; ceux du jour restent en lumière.
  const ombre = !libre && (repos || !card.enChasse)
  // L'AFFICHE : la tanière du jour, tant qu'il n'est pas sorti — le bandeau
  // « Recherché », le compte à rebours du jour et les trois gestes. Un gardien
  // sorti garde le bandeau (« Débusqué ! ») mais plus de gestes : c'est fait.
  const affiche = !repos && !libre
  // Le compte à rebours de l'affiche vise la FIN DU JOUR DE TRAQUE (minuit
  // UTC, la clé du jour de la 576). Avant que le client ne prenne la main :
  // « aujourd'hui seulement », qui dit la même chose sans heure.
  const depart = now === null ? null : finDuJourCourant(now) - now
  // Pas de gestes sur une carte pleine qui vient d'expirer sous les yeux de
  // l'élève (ses 100 points seraient tous cochés) : le serveur la redescend à
  // la moitié au prochain rendu.
  const gestes = affiche && !expired && !epure ? gestesPourTraquer(card) : []
  const { boss } = card
  const dossier = card.subjectSlug ? `/reviser/${card.subjectSlug}` : '/reviser'
  const reviser = libelleReviser(card)
  // Ce qu'une victoire change : le rang suivant, plus coriace et mieux payé.
  const rangSuivant = card.rank < MAX_BOSS_RANK ? RANK_LABELS[(card.rank + 1) as BossRank] : null

  return (
    <article
      className={s.taniere}
      data-libre={libre ? '' : undefined}
      data-ombre={ombre ? '' : undefined}
      data-repos={repos ? '' : undefined}
    >
      {/* LE BANDEAU PARCHEMIN de l'avis de recherche, épinglé au-dessus de la
          scène — déchiré en bas, le rang tamponné à droite. */}
      {affiche || libre ? (
        <div className={s.parcheminCadre}>
          <div className={cn(s.parchemin, 'font-heading font-extrabold')} data-or={libre ? '' : undefined}>
            <span className={s.parcheminTitre}>{libre ? accorde(boss, 'Débusqué', 'Débusquée') : accorde(boss, 'Recherché', 'Recherchée')}</span>
            <span className={s.parcheminSous}>{libre ? 'à battre maintenant' : 'aujourd’hui seulement'}</span>
            <span className={s.tampon}>{RANK_LABELS[card.rank]}</span>
          </div>
        </div>
      ) : null}

      {/* LA SCÈNE : le nom, et rien d'autre. */}
      <div className={s.scene}>
        {boss.scene ? (
          <Image
            src={boss.scene}
            alt=""
            aria-hidden="true"
            fill
            sizes={TAILLES_SCENE_GARDIEN}
            className="object-cover"
            style={{ objectPosition: boss.scenePosition ?? SCENE_POSITION_DEFAUT }}
          />
        ) : boss.image ? (
          // Un boss sans scène (il n'y en a plus, mais le type le permet) :
          // son buste à droite, sur la robe prune.
          <Image
            src={boss.image}
            alt=""
            aria-hidden="true"
            fill
            sizes="160px"
            className="object-contain object-right-bottom"
          />
        ) : null}
        <h3 className={cn(s.nom, 'font-heading font-extrabold')}>{boss.name}</h3>
        {/* LE RUBAN (576) : barré par-dessus la scène quand ce n'est pas son jour. */}
        {repos ? (
          <span className={cn(s.ruban, 'font-heading font-extrabold')}>Indisponible aujourd’hui</span>
        ) : null}
      </div>

      <div className={s.bas}>
        {/* La légende de la jauge : le TEMPS qui reste (sa fenêtre d'une heure,
            ou son jour), et le pourcentage exact à droite, pour qui le veut. */}
        <div className={s.legende}>
          <span
            className={cn(s.etat, 'font-heading font-extrabold')}
            data-or={libre ? '' : undefined}
          >
            {libre ? (
              <>
                <Hourglass className="size-3.5 shrink-0" strokeWidth={2.6} aria-hidden="true" />
                {accorde(boss, 'Il', 'Elle')} disparaît dans {countdownLabel(remaining)}
              </>
            ) : repos ? (
              <>
                <Moon className="size-3.5 shrink-0" strokeWidth={2.6} aria-hidden="true" />
                Revient {card.backOn ?? 'bientôt'} · à traquer ce jour-là
              </>
            ) : (
              <>
                <Hourglass className="size-3.5 shrink-0" strokeWidth={2.6} aria-hidden="true" />
                {depart === null ? 'Aujourd’hui seulement' : departLabel(depart, boss.feminin)}
              </>
            )}
          </span>
          {repos ? null : (
            <span className={cn(s.pct, 'font-heading font-extrabold tabular-nums')}>
              {card.percent} %
            </span>
          )}
        </div>
        {/* Pas de jauge pour un gardien indisponible : elle ne bougerait pas. */}
        {repos ? null : (
          <div
            className={s.piste}
            role="progressbar"
            aria-label={`Traque de ${boss.name} : ${card.percent} %`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={card.percent}
          >
            <div className={s.remplissage} style={{ width: `${Math.max(4, card.percent)}%` }} />
          </div>
        )}
        {recouche && !epure ? (
          <p className={s.note}>Il s’est recouché — sa jauge repart de la moitié</p>
        ) : null}

        {/* LES TROIS GESTES : un bouton chacun, cochés quand la jauge le dit. */}
        {gestes.length > 0 ? (
          <ol className={s.gestes} aria-label={`Trois gestes pour débusquer ${boss.name}`}>
            {gestes.map((geste) => (
              <li key={geste.cle} className={s.geste} data-fait={geste.fait ? '' : undefined}>
                <span className={s.coche} aria-hidden="true">
                  {geste.fait ? <Check className="size-3.5" strokeWidth={3.5} /> : null}
                </span>
                <span className={s.gesteLibelle}>
                  {geste.libelle}
                  {geste.fait ? <span className="sr-only"> — fait</span> : null}
                </span>
                <span className={cn(s.gestePoints, 'tabular-nums')} aria-label={`${geste.points} % de la jauge`}>
                  +{geste.points} %
                </span>
                {geste.fait ? null : versProgramme && geste.href === dossier ? (
                  <button
                    type="button"
                    onClick={() => {
                      sfx.tap()
                      versProgramme()
                    }}
                    className={cn(s.aller, 'olympe-press font-heading font-extrabold')}
                    aria-label={`${geste.libelle} : aller`}
                  >
                    Aller
                    <ChevronRight className="size-4" strokeWidth={2.8} aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    href={geste.href}
                    onClick={() => sfx.tap()}
                    className={cn(s.aller, 'olympe-press font-heading font-extrabold')}
                    aria-label={`${geste.libelle} : aller`}
                  >
                    Aller
                    <ChevronRight className="size-4" strokeWidth={2.8} aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        ) : null}

        {/* LA RÉCOMPENSE, en grand : de l'XP et des GEMMES (576) — en or tant
            que le gardien est à prendre aujourd'hui, éteinte quand il se repose.
            DEUX BLOCS SÉPARÉS (19/11/2026, Lucas : « dissocie les blocs des
            récompenses, un rendu plus propre ») : l'éclair dans sa plaque
            jaune, la gemme dans sa plaque lavande. Les icônes disent ce que
            c'est (02/11/2026) : ni titre, ni « XP », ni « gemmes ». */}
        <div
          className={s.gains}
          role="group"
          data-or={!repos && !expired ? '' : undefined}
          aria-label={`${card.xp} XP et ${card.gemmes} gemmes en cas de victoire`}
        >
          <span className={cn(s.gain, 'font-heading font-extrabold tabular-nums')} data-sorte="xp">
            <XpIcon className={s.gainIcone} />
            {card.xp}
          </span>
          <span className={cn(s.gain, 'font-heading font-extrabold tabular-nums')} data-sorte="gemmes">
            <CristalIcon className={s.gainIcone} />
            {card.gemmes}
          </span>
        </div>

        {/* POURQUOI L'AFFRONTER, la suite : la victoire le fait monter de rang. */}
        {!repos && !epure && rangSuivant ? (
          <p className={s.note}>
            {accorde(boss, 'Vaincu, il', 'Vaincue, elle')} passe au {rangSuivant} : plus coriace, mieux payé.
          </p>
        ) : null}

        <div className={s.actions}>
          {libre ? (
            <Link
              href={`/defi/traque/${boss.id}`}
              onClick={(e) => {
                e.preventDefault()
                lancerEntreeCombat(`/defi/traque/${boss.id}`)
              }}
              className={cn(s.btn, s.btnOr, 'olympe-press font-heading font-extrabold')}
            >
              <Swords className="size-4" strokeWidth={2.6} aria-hidden="true" />
              Défier {boss.name}
            </Link>
          ) : versProgramme ? (
            <button
              type="button"
              onClick={() => {
                sfx.tap()
                versProgramme()
              }}
              className={cn(s.btn, s.btnViolet, 'olympe-press font-heading font-extrabold')}
            >
              {reviser}
              <ChevronRight className="size-4.5" strokeWidth={2.8} aria-hidden="true" />
            </button>
          ) : (
            <Link
              href={dossier}
              onClick={() => sfx.tap()}
              className={cn(s.btn, s.btnViolet, 'olympe-press font-heading font-extrabold')}
            >
              {reviser}
              <ChevronRight className="size-4.5" strokeWidth={2.8} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Le rituel hebdomadaire : « le mardi c'est Grammatork » — et jusqu'où il monte. */}
        {repos ? (
          <p className={s.note}>Rang max {RANK_LABELS[MAX_BOSS_RANK]} · le week-end, tous les gardiens sortent</p>
        ) : null}
      </div>
    </article>
  )
}
