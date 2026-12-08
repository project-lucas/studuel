'use client'

import Link from 'next/link'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react'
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
  LogIn,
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
import { herosEleve, isHerosKey, type HerosKey } from '@/lib/heros/eleves'
import { sfx } from '@/lib/sounds'
import { getMusiqueOnServer, isMusiqueOn, setMusiqueOn, subscribeMusique } from '@/lib/musique'
import { useMusique } from '@/components/son/MusiqueDeFond'
import {
  ACCUEIL_MARCEL,
  MS_PAR_MOT,
  PARCOURS_PORTAIL,
  PAYSAGE,
  PEINTURE,
  POSES_MARCEL,
  RANG_PREMIERE_QUESTION,
  TEMPS_ENTREE,
  TEMPS_PASSAGE,
  avancement,
  dureeDeParole,
  finEntree,
  groupeAMontrer,
  jalonPrecedent,
  rangSuivant,
  paroleDeMarcel,
  porteDuPaysage,
  repliqueAuRang,
  reponsesDuPortail,
  type Boite,
  type ChoixDuPortail,
  type DepartPortail,
  type IconePortail,
  type PoseMarcel,
  type QuestionPortail,
  type ReponsesPortail,
} from '@/lib/welcome/portail'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import s from './portail.module.css'

/**
 * L'ENTRÉE DE STUDUEL (23/11/2026) — ce que voit tout nouvel élève, à
 * l'ouverture de /bienvenue.
 *
 *  1. `paysage`  l'académie au soir rose, vivante en boucle (une vidéo muette
 *                de la peinture : brume, lanternes, oiseaux, fanions ; la
 *                peinture fixe dessous en affiche), le nom, « Entrer » ;
 *  2. `entree`   on file le long du chemin vers la porte du château (zoom qui
 *                accélère), le blanc monte ;
 *  3. `marcel`   du blanc sort Marcel adossé au mur de la cour : il accueille,
 *                questionne, envoie choisir le héros, puis rend la main au
 *                compte (`onFin`).
 *
 * Marcel PARLE : tant qu'il dit sa phrase, une boucle vidéo muette de la pose
 * (bouche, yeux, tête, main — décor figé) joue en pastille fondue sur la
 * peinture ; puis elle s'efface sur la pose peinte — c'est à l'élève
 * (lib/welcome/portail, `paroleDeMarcel`).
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

type Phase = 'paysage' | 'entree' | 'marcel'

type Props = {
  /** Marcel a tout demandé, le héros est choisi : la suite est le compte. */
  onFin: (reponses: ReponsesPortail) => void
  /** Entrer droit chez Marcel, sans le paysage (retour depuis le compte, captures). */
  depart?: DepartPortail
  /** Où mène « J'ai déjà un compte ». */
  lienCompte?: string
  /** « Je suis parent », le troisième bouton du paysage. */
  onParent: () => void
  /** Le badge « Tu rejoins … » de l'élève venu par le lien d'un coach. */
  badge?: ReactNode
}

export default function Portail({ onFin, depart, lienCompte = '/login', onParent, badge }: Props) {
  const [phase, setPhase] = useState<Phase>(depart ? 'marcel' : 'paysage')
  const minuteries = useRef<number[]>([])
  // LA MUSIQUE DE L'ACCUEIL : demandée dès le paysage, elle ne part qu'au
  // premier tap (lib/musique attend le geste) et s'arrête quand l'entrée se
  // démonte — l'élève passe au compte.
  useMusique('accueil', true, true)
  const musiqueOn = useSyncExternalStore(subscribeMusique, isMusiqueOn, getMusiqueOnServer)

  useEffect(() => {
    // Les poses de Marcel se chargent pendant que l'élève regarde le paysage.
    for (const src of Object.values(POSES_MARCEL)) {
      const image = new window.Image()
      image.src = src
    }
    const aNettoyer = minuteries.current
    return () => aNettoyer.forEach((m) => window.clearTimeout(m))
  }, [])

  const entrer = useCallback(() => {
    if (phase !== 'paysage') return
    // Le premier tap de l'élève : le son a le droit de commencer ici.
    sfx.scintillement()
    setPhase('entree')
    const sansMouvement = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    minuteries.current.push(
      window.setTimeout(() => sfx.flash(), sansMouvement ? 0 : TEMPS_ENTREE.blancDebut),
      window.setTimeout(() => setPhase('marcel'), sansMouvement ? 500 : finEntree()),
    )
  }, [phase])

  const porte = porteDuPaysage()
  const variables = {
    '--paysage-ratio': `${PAYSAGE.largeur} / ${PAYSAGE.hauteur}`,
    '--paysage-ratio-nombre': PAYSAGE.largeur / PAYSAGE.hauteur,
    '--ancre': PAYSAGE.ancre,
    '--porte-x': `${porte.x}%`,
    '--porte-y': `${porte.y}%`,
    '--ratio': `${PEINTURE.largeur} / ${PEINTURE.hauteur}`,
    '--ratio-nombre': PEINTURE.largeur / PEINTURE.hauteur,
    '--t-zoom': `${TEMPS_ENTREE.zoom}ms`,
    '--t-blanc-debut': `${TEMPS_ENTREE.blancDebut}ms`,
    '--t-blanc': `${TEMPS_ENTREE.blancPlein - TEMPS_ENTREE.blancDebut}ms`,
    '--t-levee': `${TEMPS_ENTREE.levee}ms`,
    '--t-passage-montee': `${TEMPS_PASSAGE.montee}ms`,
    '--t-passage-levee': `${TEMPS_PASSAGE.levee}ms`,
  } as CSSProperties

  return (
    <div className={s.racine} data-phase={phase} style={variables}>
      {phase === 'marcel' ? (
        <MarcelALArche
          rangInitial={depart?.rang ?? 0}
          choixInitiaux={depart?.choix ?? {}}
          avatarInitial={isHerosKey(depart?.avatar) ? depart.avatar : null}
          onFin={onFin}
        />
      ) : (
        <>
          <div className={s.scene} aria-hidden="true">
            <div className={s.zoom}>
              <div className={s.respire}>
                <div className={s.peinture} style={{ backgroundImage: `url(${PAYSAGE.image})` }} />
                <BoucleDuPaysage />
              </div>
            </div>
          </div>
          <div className={s.voileBas} aria-hidden="true" />

          <button
            type="button"
            className={s.toucher}
            onClick={entrer}
            aria-label="Entrer à Studuel, l’académie de duel"
          >
            <span className={s.haut}>
              <span className={s.mot}>Studuel</span>
              <span className={s.devise}>L’académie de duel</span>
            </span>
            <span className={s.invite}>Entrer</span>
          </button>

          <div className={s.bas}>
            {badge ? <div className={s.badge}>{badge}</div> : null}
            <Link href={lienCompte} className={s.dejaCompte}>
              <LogIn strokeWidth={2.6} aria-hidden="true" />
              J’ai déjà un compte
            </Link>
            <button type="button" className={s.parent} onClick={onParent}>
              <Users strokeWidth={2.6} aria-hidden="true" />
              Je suis parent
            </button>
          </div>
        </>
      )}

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

      {/* Le blanc : il monte pendant l'entrée, il se lève sur Marcel. */}
      <div className={s.blanc} aria-hidden="true" />
    </div>
  )
}

/**
 * LA BOUCLE DU PAYSAGE : muette et en ligne, le navigateur la laisse partir
 * sans geste ; elle paraît en fondu sur l'affiche dès qu'elle joue vraiment.
 * En mouvement réduit, ou si le navigateur refuse (économie d'énergie), reste
 * la peinture fixe — la même image, au pixel.
 */
function BoucleDuPaysage() {
  const video = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.play().catch(() => setVisible(false))
  }, [])
  return (
    <video
      ref={video}
      className={s.boucle}
      data-visible={visible ? '' : undefined}
      src={PAYSAGE.boucle}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setVisible(true)}
    />
  )
}

// ---------------------------------------------------------------------------
// MARCEL À L'ARCHE — tout le parcours, du blanc de l'entrée au compte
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
  choixInitiaux,
  avatarInitial,
  onFin,
}: {
  rangInitial: number
  /** Les réponses déjà données (retour depuis le compte) : Marcel les a en tête. */
  choixInitiaux: ChoixDuPortail
  avatarInitial: HerosKey | null
  onFin: (reponses: ReponsesPortail) => void
}) {
  const [rang, setRang] = useState(rangInitial)
  const [choix, setChoix] = useState<ChoixDuPortail>(choixInitiaux)
  const [avatar, setAvatar] = useState<HerosKey | null>(avatarInitial)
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

  const precedent = jalonPrecedent(rang, choix)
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
            onConfirmer={() => aller(rangSuivant(rang, choix))}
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
                  onClick={() => aller(rangSuivant(rang, choix))}
                >
                  Continuer
                </Button>
              </div>
            </div>
          ) : (
            <button type="button" className={s.suite} onClick={() => aller(rangSuivant(rang, choix))} aria-label="Continuer">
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
                aria-valuenow={Math.round(avancement(rang, choix) * 100)}
              >
                <span style={{ transform: `scaleX(${Math.max(0.04, avancement(rang, choix))})` }} />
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
  // Les classes sont rangées par cycle : un cycle ouvert à la fois.
  const [ouvert, setOuvert] = useState(() => groupeAMontrer(question, choisi))
  const groupe = question.groupes?.find((g) => g.id === ouvert)
  const colonnes = groupe?.colonnes ?? question.colonnes ?? 1
  const choix = groupe?.choix ?? question.choix
  return (
    <>
    {question.groupes ? (
      <div className={s.groupes} role="group" aria-label="Choisis ton école">
        {question.groupes.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={g.id === ouvert}
            className={s.groupe}
            onClick={() => {
              sfx.tap()
              setOuvert(g.id)
            }}
          >
            {g.libelle}
          </button>
        ))}
      </div>
    ) : null}
    <div
      key={ouvert ?? 'tout'}
      className={s.grille}
      data-forme={question.forme}
      data-serre={colonnes >= 3 ? '' : undefined}
      data-longue={choix.length > 12 ? '' : undefined}
      style={{ '--colonnes': colonnes } as CSSProperties}
      role="radiogroup"
      aria-label={question.question}
    >
      {choix.map((c, i) => {
        const coche = choisi === c.valeur
        const Icone = c.icone ? ICONES[c.icone] : null
        return (
          <button
            key={c.valeur}
            type="button"
            role="radio"
            aria-checked={coche}
            className={cn('onb-card', s.choix, coche && 'onb-card-on')}
            style={{ animationDelay: `${90 + Math.min(i, 8) * 45}ms` }}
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
    </>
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
 * Une pose : la peinture (bouche fermée : c'est le repos) et la boucle où il
 * parle. La boucle ne joue que pour la pose à l'écran, tant qu'il parle ;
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
