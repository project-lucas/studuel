'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import {
  Award,
  Backpack,
  BookOpen,
  Brain,
  Briefcase,
  CalendarClock,
  Camera,
  ChevronLeft,
  Compass,
  Ellipsis,
  GraduationCap,
  HeartPulse,
  Hourglass,
  Music2,
  PenLine,
  Play,
  Rocket,
  Sparkles,
  Swords,
  Target,
  ThumbsUp,
  TrendingUp,
  Users,
  Volume2,
  VolumeX,
  type LucideIcon,
} from 'lucide-react'
import ChoixHeros from '@/components/heros/ChoixHeros'
import { herosEleve, type HerosKey } from '@/lib/heros/eleves'
import { sfx } from '@/lib/sounds'
import { getMusiqueOnServer, isMusiqueOn, setMusiqueOn, subscribeMusique } from '@/lib/musique'
import { useMusique } from '@/components/son/MusiqueDeFond'
import {
  ACCUEIL_MARCEL,
  ARCHE_SOLEIL,
  GRILLE,
  MS_PAR_MOT,
  PARCOURS_PORTAIL,
  PEINTURE,
  POSES_MARCEL,
  RANG_PREMIERE_QUESTION,
  REPERES,
  TEMPS_PASSAGE,
  TEMPS_PORTAIL,
  avancement,
  decoupeOuverture,
  dureeDeParole,
  finOuverture,
  jalonPrecedent,
  paroleDeMarcel,
  repliqueAuRang,
  reponsesDuPortail,
  type Boite,
  type ChoixDuPortail,
  type IconePortail,
  type PoseMarcel,
  type QuestionPortail,
  type ReponsesPortail,
} from '@/lib/welcome/portail'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import s from './portail.module.css'

/**
 * LE PORTAIL DE STUDUEL (19/11/2026, modèle) — l'entrée de l'app.
 *
 *  1. `attente`   la grille de métal fermée, le soleil éblouissant derrière
 *                 (rayons qui tournent, halo qui respire, poussières d'or,
 *                 pétales) jusqu'à ce que l'élève la touche ;
 *  2. `ouverture` les deux vantaux tournent, la lumière déborde, blanc ;
 *  3. la suite, selon `mode` :
 *       `nouveau`  → `marcel` : du blanc sort Marcel adossé à l'arche, il
 *                    accueille puis il questionne ;
 *       `retour`   → `leve` : le blanc se lève sur l'app, déjà là dessous.
 *
 * La grille est UNE image détourée, montrée deux fois (moitié gauche, moitié
 * droite), chaque moitié tournant autour de son montant ; ce qui dépasse du
 * cintre de pierre est coupé par `clip-path` (lib/welcome/portail).
 *
 * Marcel PARLE : tant qu'il dit sa phrase, une boucle vidéo muette de la pose
 * (bouche, yeux, tête, main — décor figé) joue en pastille fondue sur la
 * peinture ; puis elle s'efface sur la pose peinte, bouche fermée — c'est à
 * l'élève (lib/welcome/portail, `paroleDeMarcel`).
 *
 * Tout ce qui tourne en continu n'anime que `transform` et `opacity`.
 */

const POSES = Object.keys(POSES_MARCEL) as PoseMarcel[]

/** Les icônes au trait des réponses (lib/welcome/portail donne leur nom). */
const ICONES: Record<IconePortail, LucideIcon> = {
  appareil: Camera,
  note: Music2,
  pouce: ThumbsUp,
  lecture: Play,
  etincelles: Sparkles,
  amis: Users,
  points: Ellipsis,
  cartable: Backpack,
  livre: BookOpen,
  plume: PenLine,
  diplome: GraduationCap,
  mallette: Briefcase,
  sablier: Hourglass,
  cerveau: Brain,
  coeur: HeartPulse,
  boussole: Compass,
  agenda: CalendarClock,
  cible: Target,
  courbe: TrendingUp,
  medaille: Award,
  fusee: Rocket,
  epees: Swords,
}

type Phase = 'attente' | 'ouverture' | 'marcel' | 'leve'

type Props =
  | {
      mode: 'nouveau'
      /** Marcel a tout demandé, le héros est choisi : la suite est le compte. */
      onFin: (reponses: ReponsesPortail) => void
      /** Développement : entrer droit dans le parcours, à ce rang (captures). */
      rangInitial?: number
      lienCompte?: string
    }
  | {
      mode: 'retour'
      /** Le blanc s'est levé : le portail peut être retiré, l'app est dessous. */
      onEntrer: () => void
    }

export default function Portail(props: Props) {
  const rangInitial = props.mode === 'nouveau' ? props.rangInitial : undefined
  const [phase, setPhase] = useState<Phase>(rangInitial === undefined ? 'attente' : 'marcel')
  const minuteries = useRef<number[]>([])
  const nouveau = props.mode === 'nouveau'
  // LA MUSIQUE DE L'ACCUEIL : demandée dès le portail, elle ne part qu'au
  // premier tap (lib/musique attend le geste) et s'arrête quand le portail se
  // démonte — l'élève entre dans l'app. Un élève qui revient n'en a pas.
  useMusique('accueil', true, nouveau)
  const musiqueOn = useSyncExternalStore(subscribeMusique, isMusiqueOn, getMusiqueOnServer)
  const onEntrer = props.mode === 'retour' ? props.onEntrer : null

  useEffect(() => {
    // Les poses de Marcel se chargent pendant que l'élève regarde le portail.
    if (nouveau) {
      const bouches = POSES.map((pose) => paroleDeMarcel(pose).fermee)
      for (const src of [...Object.values(POSES_MARCEL), ...bouches]) {
        const image = new window.Image()
        image.src = src
      }
    }
    const aNettoyer = minuteries.current
    return () => aNettoyer.forEach((m) => window.clearTimeout(m))
  }, [nouveau])

  const ouvrir = useCallback(() => {
    if (phase !== 'attente') return
    // Le premier tap de l'élève : le son a le droit de commencer ici.
    sfx.scintillement()
    setPhase('ouverture')
    const sansMouvement = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fin = sansMouvement ? 500 : finOuverture()
    minuteries.current.push(
      window.setTimeout(() => sfx.flash(), sansMouvement ? 0 : TEMPS_PORTAIL.blancDebut),
      window.setTimeout(() => setPhase(nouveau ? 'marcel' : 'leve'), fin),
    )
    if (onEntrer) {
      minuteries.current.push(window.setTimeout(onEntrer, fin + TEMPS_PORTAIL.levee))
    }
  }, [phase, nouveau, onEntrer])

  const variables = {
    '--ratio': `${PEINTURE.largeur} / ${PEINTURE.hauteur}`,
    '--ratio-nombre': PEINTURE.largeur / PEINTURE.hauteur,
    '--gauche': `${REPERES.gauche}%`,
    '--droite': `${REPERES.droite}%`,
    '--jointure': `${REPERES.jointure}%`,
    '--sommet': `${REPERES.sommet}%`,
    '--seuil': `${REPERES.seuil}%`,
    '--haut-grille': `${REPERES.hautGrille}%`,
    '--soleil-x': `${REPERES.soleilX}%`,
    '--soleil-y': `${REPERES.soleilY}%`,
    '--t-vantaux': `${TEMPS_PORTAIL.vantaux}ms`,
    '--t-blanc-debut': `${TEMPS_PORTAIL.blancDebut}ms`,
    '--t-blanc': `${TEMPS_PORTAIL.blancPlein - TEMPS_PORTAIL.blancDebut}ms`,
    '--t-levee': `${TEMPS_PORTAIL.levee}ms`,
    '--t-passage-montee': `${TEMPS_PASSAGE.montee}ms`,
    '--t-passage-levee': `${TEMPS_PASSAGE.levee}ms`,
  } as CSSProperties

  const devantLePortail = phase === 'attente' || phase === 'ouverture'
  const decoupe = decoupeOuverture()
  const grille = { backgroundImage: `url(${GRILLE.src})` }

  return (
    <div className={s.racine} data-phase={phase} style={variables}>
      {devantLePortail ? (
        <>
          <div className={s.scene}>
            <div className={s.zoom}>
              {/* L'arche ouverte sur la cour ; la lumière n'y monte qu'à l'ouverture. */}
              <div className={s.peinture} style={{ backgroundImage: `url(${ARCHE_SOLEIL})` }} />
              <div className={s.ciel} style={{ clipPath: decoupe }} aria-hidden="true">
                <div className={s.rayons} />
                <div className={s.coeur} />
              </div>
              {/* La grille de métal : deux vantaux. */}
              <div className={s.porte} style={{ clipPath: decoupe }}>
                <div className={cn(s.vantail, s.vantailGauche)} style={grille} />
                <div className={cn(s.vantail, s.vantailDroit)} style={grille} />
              </div>
              {/* Le soleil passe DEVANT les barreaux : c'est lui qui éblouit. */}
              <div className={s.eblouissement} aria-hidden="true" />
              <div className={s.poussieres} aria-hidden="true">
                {Array.from({ length: 9 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
              <div className={s.petales} aria-hidden="true">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className={s.toucher}
            onClick={ouvrir}
            aria-label="Entrer à Studuel, l’académie de duel"
          >
            <span className={s.haut}>
              <span className={s.mot}>Studuel</span>
              <span className={s.devise}>L’académie de duel</span>
            </span>
            <span className={s.invite}>Entrer</span>
          </button>

          {props.mode === 'nouveau' ? (
            <Link href={props.lienCompte ?? '/login'} className={s.dejaCompte}>
              J’ai déjà un compte
            </Link>
          ) : null}
        </>
      ) : null}

      {phase === 'marcel' && props.mode === 'nouveau' ? <MarcelALArche rangInitial={rangInitial ?? 0} onFin={props.onFin} /> : null}

      {nouveau ? (
        <button
          type="button"
          className={s.son}
          onClick={() => setMusiqueOn(!musiqueOn)}
          aria-pressed={!musiqueOn}
          aria-label={musiqueOn ? 'Couper la musique' : 'Remettre la musique'}
        >
          {musiqueOn ? (
            <Volume2 className="size-5" strokeWidth={2.4} aria-hidden="true" />
          ) : (
            <VolumeX className="size-5" strokeWidth={2.4} aria-hidden="true" />
          )}
        </button>
      ) : null}

      {/* Le blanc : il monte pendant l'ouverture, il se lève sur la suite. */}
      <div className={s.blanc} aria-hidden="true" />
    </div>
  )
}

// ---------------------------------------------------------------------------
// MARCEL À L'ARCHE — tout le parcours, du blanc du portail au compte
// (lib/welcome/portail, `PARCOURS_PORTAIL`) : il accueille, il questionne et
// il répond à chaque choix ; l'élève passe l'arche pour choisir son héros,
// revient, règle son rythme, et Marcel lui ouvre le registre.
// ---------------------------------------------------------------------------

/** Où l'on est : devant Marcel, ou de l'autre côté de l'arche avec les héros. */
type Lieu = 'arche' | 'heros'

/** Le voile blanc des passages : il monte, on change de lieu dessous, il se lève. */
type Voile = 'aucun' | 'monte' | 'leve'

function MarcelALArche({
  rangInitial,
  onFin,
}: {
  rangInitial: number
  onFin: (reponses: ReponsesPortail) => void
}) {
  const [rang, setRang] = useState(rangInitial)
  const [choix, setChoix] = useState<ChoixDuPortail>({})
  const [avatar, setAvatar] = useState<HerosKey | null>(null)
  const [voile, setVoile] = useState<Voile>('aucun')
  const minuteries = useRef<number[]>([])
  useEffect(() => {
    const aNettoyer = minuteries.current
    return () => aNettoyer.forEach((m) => window.clearTimeout(m))
  }, [])

  const etape = PARCOURS_PORTAIL[rang]
  const lieu: Lieu = etape.genre === 'heros' ? 'heros' : 'arche'
  const question = etape.genre === 'question' ? etape.question : null
  const choisi = question ? choix[question.cle] : undefined

  const replique = repliqueAuRang(rang, choix, avatar ? herosEleve(avatar).titre : null) ?? ACCUEIL_MARCEL[0]

  /** Changer de lieu : le blanc monte, le rang change dessous, le blanc se lève. */
  const passer = useCallback((vers: number) => {
    const sansMouvement = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    sfx.flash()
    setVoile('monte')
    minuteries.current.push(
      window.setTimeout(
        () => {
          setRang(vers)
          setVoile('leve')
        },
        sansMouvement ? 120 : TEMPS_PASSAGE.montee,
      ),
    )
  }, [])

  const aller = (vers: number) => {
    if (voile === 'monte') return
    if (vers >= PARCOURS_PORTAIL.length) {
      onFin(reponsesDuPortail(choix, avatar))
      return
    }
    const change = (PARCOURS_PORTAIL[vers].genre === 'heros') !== (lieu === 'heros')
    if (change) passer(vers)
    else setRang(vers)
  }

  const precedent = jalonPrecedent(rang)
  const retour = () => {
    if (precedent !== null) aller(precedent)
  }

  // Sa bouche bouge tant que la phrase se dit ; elle se ferme dès que c'est à
  // l'élève (de toucher pour la suite, ou de répondre).
  const [dite, setDite] = useState<string | null>(null)
  useEffect(() => {
    const fin = window.setTimeout(() => setDite(replique.texte), dureeDeParole(replique.texte))
    return () => window.clearTimeout(fin)
  }, [replique.texte])
  const parle = lieu === 'arche' && voile !== 'monte' && dite !== replique.texte

  const enQuestions = rang >= RANG_PREMIERE_QUESTION

  return (
    <div
      className={s.marcel}
      data-mode={question ? 'question' : 'accueil'}
      data-forme={question?.forme}
      data-voile={voile}
      data-parle={parle ? '' : undefined}
    >
      {lieu === 'heros' ? (
        <div className={s.heros}>
          <ChoixHeros
            choisi={avatar}
            onChoisir={setAvatar}
            onConfirmer={() => aller(rang + 1)}
            onRetour={retour}
          />
        </div>
      ) : (
        <>
          <div className={s.arche}>
            {POSES.map((pose) => (
              <PoseDeMarcel key={pose} pose={pose} active={pose === replique.pose} parle={parle} />
            ))}
          </div>

          <div className={s.bulle}>
            <p className="sr-only" aria-live="polite">
              {replique.texte}
            </p>
            <p className={s.phrase} aria-hidden="true" key={replique.texte}>
              {replique.texte.split(' ').map((mot, i) => (
                <span key={i} style={{ animationDelay: `${i * MS_PAR_MOT}ms` }}>
                  {mot}{' '}
                </span>
              ))}
            </p>
            <span className={s.queue} aria-hidden="true" />
          </div>

          {question ? (
            <div className={s.panneau}>
              {/* Le contenu se rejoue à chaque question ; le panneau, lui, reste. */}
              <div key={question.cle} className={s.contenu}>
                <ChoixDeLaQuestion
                  question={question}
                  choisi={choisi}
                  onChoisir={(valeur) => {
                    sfx.tap()
                    setChoix((c) => ({ ...c, [question.cle]: valeur }))
                  }}
                />
                <Button
                  type="button"
                  size="xl"
                  className="mt-4 w-full"
                  disabled={choisi === undefined}
                  onClick={() => aller(rang + 1)}
                >
                  Continuer
                </Button>
              </div>
            </div>
          ) : (
            <button type="button" className={s.suite} onClick={() => aller(rang + 1)} aria-label="Continuer">
              <span className={s.suiteMot}>Touche pour continuer</span>
            </button>
          )}

          {enQuestions ? (
            <div className={s.chemin}>
              {precedent !== null ? (
                <button type="button" className={s.retour} onClick={retour} aria-label="Étape précédente">
                  <ChevronLeft className="size-6" strokeWidth={2.8} aria-hidden="true" />
                </button>
              ) : (
                <span className={s.retourVide} aria-hidden="true" />
              )}
              <div
                className={s.barre}
                role="progressbar"
                aria-label="Avancement"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(avancement(rang) * 100)}
              >
                <span style={{ transform: `scaleX(${Math.max(0.04, avancement(rang))})` }} />
              </div>
            </div>
          ) : (
            <button type="button" className={s.passer} onClick={() => aller(RANG_PREMIERE_QUESTION)}>
              Passer
            </button>
          )}
        </>
      )}

      <div className={s.voile} aria-hidden="true" />
    </div>
  )
}

/** Les réponses d'une question, rangées selon sa forme. */
function ChoixDeLaQuestion({
  question,
  choisi,
  onChoisir,
}: {
  question: QuestionPortail
  choisi: string | undefined
  onChoisir: (valeur: string) => void
}) {
  return (
    <div
      className={s.grille}
      data-forme={question.forme}
      data-serre={(question.colonnes ?? 1) >= 3 ? '' : undefined}
      style={{ '--colonnes': question.colonnes ?? 1 } as CSSProperties}
      role="radiogroup"
      aria-label={question.question}
    >
      {question.choix.map((c, i) => {
        const coche = choisi === c.valeur
        const Icone = c.icone ? ICONES[c.icone] : null
        return (
          <button
            key={c.valeur}
            type="button"
            role="radio"
            aria-checked={coche}
            className={cn('onb-card', s.choix, coche && 'onb-card-on')}
            style={{ animationDelay: `${90 + i * 45}ms` }}
            onClick={() => onChoisir(c.valeur)}
          >
            {Icone ? <Icone className={s.choixIcone} strokeWidth={2.2} aria-hidden="true" /> : null}
            {c.image ? (
              // eslint-disable-next-line @next/next/no-img-element -- petite flamme servie telle quelle
              <img src={c.image} alt="" className={s.choixImage} draggable={false} />
            ) : null}
            <span className={s.choixMots}>
              <span>{c.libelle}</span>
              {c.detail ? <span className={s.choixDetail}>{c.detail}</span> : null}
            </span>
            {c.conseille ? <span className={s.conseille}>Conseillé</span> : null}
          </button>
        )
      })}
    </div>
  )
}

function enPourcent(boite: Boite): CSSProperties {
  return {
    left: `${boite.gauche}%`,
    top: `${boite.haut}%`,
    width: `${boite.largeur}%`,
    height: `${boite.hauteur}%`,
  }
}

/**
 * Une pose : la peinture, la pastille « bouche fermée » du repos, et la boucle
 * où il parle. La boucle ne joue que pour la pose à l'écran, tant qu'il parle ;
 * elle reprend où elle s'était arrêtée (jamais deux répliques qui commencent
 * par la même grimace).
 */
function PoseDeMarcel({ pose, active, parle }: { pose: PoseMarcel; active: boolean; parle: boolean }) {
  const parole = paroleDeMarcel(pose)
  const video = useRef<HTMLVideoElement>(null)
  const [pret, setPret] = useState(false)
  const joue = active && parle

  // ÉCHAUFFEMENT : la boucle démarre une fois, cachée, dès que la pose est
  // montée — quand Marcel prend cette pose, elle est déjà décodée et sa
  // bouche part au premier mot (avant : un trou, le temps du chargement).
  const joueRef = useRef(joue)
  useEffect(() => {
    joueRef.current = joue
  }, [joue])
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.play()
      .then(() => {
        if (!joueRef.current) v.pause()
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (joue) {
      // Muette et en ligne : le navigateur la laisse partir sans geste. S'il
      // refuse (économie d'énergie), Marcel reste sur sa pose peinte.
      v.play().catch(() => setPret(false))
      return
    }
    // Elle s'arrête une fois effacée, pas avant : pas d'image gelée à l'écran.
    const arret = window.setTimeout(() => v.pause(), 260)
    return () => window.clearTimeout(arret)
  }, [joue])

  return (
    <div
      className={s.pose}
      data-active={active}
      style={{ backgroundImage: `url(${POSES_MARCEL[pose]})` }}
    >
      <span
        className={s.bouche}
        style={{ ...enPourcent(parole.boiteBouche), backgroundImage: `url(${parole.fermee})` }}
      />
      <video
        ref={video}
        className={s.parole}
        data-visible={joue && pret ? '' : undefined}
        style={enPourcent(parole.boiteVideo)}
        src={parole.video}
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setPret(true)}
      />
    </div>
  )
}
