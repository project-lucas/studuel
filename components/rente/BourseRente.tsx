'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { emettreGain, premierCentreVisible, selecteurCible } from '@/lib/hud-gains'
import {
  nombreGemmesFontaine,
  passageVersCompteur,
  repartirGemmes,
  trajetsFontaine,
} from '@/lib/studuel-plus/rente-jour'
import type { Reception } from '@/lib/studuel-plus/rente-jour-server'
import { verrouillerDefilement } from '@/lib/scroll-lock'
import { sfx } from '@/lib/sounds'
import { toast } from '@/lib/toast'
import styles from './BourseRente.module.css'

/**
 * LA BOURSE DU RENTIER — la rente du jour de Studuel+ (11/11/2026, 616).
 *
 * Lucas : « une animation qui s'affiche chaque jour pour les abonnés […]
 * super satisfaisante ». La recette est celle de Genshin (« Touchez pour
 * obtenir… », puis « Obtenu ») dans la DA de l'Académie (maquettes Flow B) :
 *
 *   1. ATTENTE   la bourse de velours se balance au centre de deux orbites,
 *                des étincelles ; « Touche pour recevoir tes gemmes
 *                d’aujourd’hui » (Lucas, 11/11 : pas de jours restants, il
 *                la reçoit chaque jour).
 *   2. LE TAP    la bourse s'écrase, tremble (on entend l'attente), puis
 *                s'ouvre dans un éclair et une onde légère ;
 *   3. LA GERBE  les gemmes jaillissent de la bouche, puis filent une à une
 *                vers la pastille des gemmes du BANDEAU, passé devant la
 *                scène : chaque arrivée y dépose sa part (`emettreGain`) et
 *                sonne la note suivante d'une gamme qui monte (sons Ocular) ;
 *   4. OBTENU    le récapitulatif : la carte « +9 » devant des rayons ;
 *   5. LA SUITE  un tap : la scène s'efface, le solde est relu en base.
 *
 * Lucas, 11/11/2026 : « elle va être vue chaque jour » — gestes légers ; et
 * les gemmes ne retournent plus dans le sac, elles vont au compteur.
 *
 * Le montant affiché est celui que la BASE a versé (réponse de `recevoir`),
 * jamais celui que l'écran croyait. Le versement part dès le tap, pendant que
 * la bourse tremble : l'élève n'attend jamais le réseau.
 */

type Etape = 'attente' | 'ouverture' | 'obtenu' | 'sortie'

type Props = {
  /** Le montant annoncé par l'état du jour (la carte dira celui versé). */
  montant: number
  /** Demande le versement à la base. */
  recevoir: () => Promise<Reception>
  /** La scène est partie (après la volée, ou sur un refus). */
  onFin: () => void
}

/** Petites gemmes posées sur les orbites, en degrés. */
const PERLES_ORBITE = [18, 132, 251]
const RONDS_ORBITE = [70, 200, 312]
/** Les étincelles autour de la bourse : position (%), retard (s). */
const ETINCELLES = [
  { x: 18, y: 30, d: 0 },
  { x: 82, y: 26, d: 0.7 },
  { x: 88, y: 62, d: 1.4 },
  { x: 12, y: 66, d: 1.9 },
  { x: 50, y: 10, d: 1.1 },
]
const BOKEH = [
  { x: 14, y: 22, t: 46, d: 0 },
  { x: 78, y: 16, t: 30, d: 0.8 },
  { x: 86, y: 58, t: 54, d: 1.6 },
  { x: 10, y: 70, t: 36, d: 2.2 },
  { x: 60, y: 80, t: 26, d: 1.2 },
]

// LÉGÈRE (11/11/2026, Lucas : « il va la voir chaque jour ») : chaque geste
// est adouci et un peu plus court que la première version — le détail plutôt
// que l'explosion.
const DUREE_TREMBLE_MS = 340
/** Le vol d'une gemme : jaillir, un souffle en l'air, filer au compteur. */
const DUREE_VOL_MS = 1250
/** Les gemmes partent l'une après l'autre : on les voit arriver une à une. */
const ECART_VOLS_MS = 60
/** Le temps de la gerbe, le bandeau passe DEVANT la scène (components/TopHud). */
const CLASSE_BANDEAU_DEVANT = 'rente-bandeau-devant'

function Etoile() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c.6 5.6 2.6 9.6 12 12-9.4 2.4-11.4 6.4-12 12-.6-5.6-2.6-9.6-12-12C9.4 9.6 11.4 5.6 12 0z"
        fill="currentColor"
      />
    </svg>
  )
}

function mouvementReduit(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

function vibrer(motif: number | number[]) {
  try {
    navigator.vibrate?.(motif)
  } catch {
    // pas de vibreur : rien
  }
}

const attendre = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export default function BourseRente({ montant, recevoir, onFin }: Props) {
  const [etape, setEtape] = useState<Etape>('attente')
  const [verse, setVerse] = useState(montant)
  const [suiteVisible, setSuiteVisible] = useState(false)
  const [ouverte, setOuverte] = useState(false)
  const router = useRouter()
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const scene = useRef<HTMLDivElement>(null)
  const corps = useRef<HTMLDivElement>(null)
  const flash = useRef<HTMLDivElement>(null)
  const onde = useRef<HTMLDivElement>(null)
  const gerbe = useRef<HTMLDivElement>(null)
  const textes = useRef<HTMLDivElement>(null)
  const coeur = useRef<HTMLDivElement>(null)
  const titre = useRef<HTMLParagraphElement>(null)
  const carte = useRef<HTMLDivElement>(null)
  const eclat = useRef<HTMLDivElement>(null)
  const enCours = useRef(false)
  const vivant = useRef(true)

  const nbGemmes = nombreGemmesFontaine(montant)
  const trajets = useMemo(() => trajetsFontaine(nbGemmes, 124), [nbGemmes])

  // L'écran du dessous ne défile pas ; les sons sont prêts avant le tap.
  useEffect(() => {
    vivant.current = true
    const liberer = verrouillerDefilement()
    sfx.scintillement()
    const enAttente = timers.current
    return () => {
      vivant.current = false
      liberer()
      for (const t of enAttente) clearTimeout(t)
      document.documentElement.classList.remove(CLASSE_BANDEAU_DEVANT)
    }
  }, [])

  // « Obtenu » : l'invitation à continuer arrive après la carte.
  useEffect(() => {
    if (etape !== 'obtenu') return
    const t = setTimeout(() => setSuiteVisible(true), 700)
    return () => clearTimeout(t)
  }, [etape])

  // « Obtenu » est rendu : la carte saute, l'éclat, le titre (avant la
  // peinture, pour qu'aucune image ne montre la carte immobile).
  useLayoutEffect(() => {
    if (etape !== 'obtenu') return
    if (mouvementReduit()) {
      for (const el of [titre.current, carte.current]) el?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'forwards' })
      return
    }
    titre.current?.animate(
      [
        { transform: 'translateY(-12px) scale(0.86)', opacity: 0 },
        { transform: 'translateY(2px) scale(1.03)', opacity: 1, offset: 0.6 },
        { transform: 'translateY(0) scale(1)', opacity: 1 },
      ],
      { duration: 380, delay: 100, easing: 'ease-out', fill: 'both' },
    )
    carte.current?.animate(
      [
        { transform: 'scale(0.72) rotate(-3deg)', opacity: 0 },
        { transform: 'scale(1.06) rotate(1deg)', opacity: 1, offset: 0.55 },
        { transform: 'scale(0.98) rotate(0deg)', opacity: 1, offset: 0.78 },
        { transform: 'scale(1) rotate(0deg)', opacity: 1 },
      ],
      { duration: 480, easing: 'ease-out', fill: 'both' },
    )
    eclat.current?.animate(
      [
        { transform: 'scale(0.6)', opacity: 0 },
        { transform: 'scale(1.12)', opacity: 0.8, offset: 0.3 },
        { transform: 'scale(1.3)', opacity: 0 },
      ],
      { duration: 640, easing: 'ease-out' },
    )
    flash.current?.animate([{ opacity: 0 }, { opacity: 0.22, offset: 0.2 }, { opacity: 0 }], { duration: 360 })
  }, [etape])

  /** Le tap sur la bourse : tremble, s'ouvre, gerbe, carte. */
  const ouvrir = async () => {
    if (enCours.current) return
    enCours.current = true
    setEtape('ouverture')
    const reduit = mouvementReduit()
    const versement = recevoir()

    // 1. L'attente s'entend et se voit : la bourse s'écrase et tremble.
    sfx.coffreTremble()
    if (!reduit) {
      corps.current?.animate(
        [
          { transform: 'scale(1, 1) rotate(0deg)' },
          { transform: 'scale(1.07, 0.92) rotate(0deg)', offset: 0.22 },
          { transform: 'scale(0.97, 1.04) rotate(-4deg)', offset: 0.42 },
          { transform: 'scale(0.98, 1.03) rotate(4deg)', offset: 0.58 },
          { transform: 'scale(0.99, 1.02) rotate(-2.5deg)', offset: 0.74 },
          { transform: 'scale(1.03, 0.97) rotate(1.5deg)', offset: 0.88 },
          { transform: 'scale(1, 1) rotate(0deg)' },
        ],
        { duration: DUREE_TREMBLE_MS, easing: 'ease-in-out' },
      )
    }
    const [r] = await Promise.all([versement, attendre(reduit ? 0 : DUREE_TREMBLE_MS)])
    if (!vivant.current) return

    if (!r.ok) {
      if (r.raison === 'deja') toast('Ta rente du jour est déjà dans ta bourse.', 'success')
      else if (r.raison === 'abonnement') toast('La rente du jour fait partie de Studuel+.', 'error')
      else toast('La bourse résiste… Réessaie dans un instant.', 'error')
      partir(false)
      return
    }
    setVerse(r.gemmes)

    // 2. Elle s'ouvre : éclair, onde de choc, le couvercle de son du coffre.
    sfx.treasure()
    vibrer([18, 40, 26])
    setOuverte(true)
    if (!reduit) {
      flash.current?.animate([{ opacity: 0 }, { opacity: 0.4, offset: 0.18 }, { opacity: 0 }], {
        duration: 440,
        easing: 'ease-out',
      })
      onde.current?.animate(
        [
          { transform: 'scale(0.4)', opacity: 0.7 },
          { transform: 'scale(2)', opacity: 0 },
        ],
        { duration: 560, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
      )
      corps.current?.animate(
        [
          { transform: 'scale(1.08, 0.94)' },
          { transform: 'scale(0.97, 1.04)', offset: 0.4 },
          { transform: 'scale(1, 1)' },
        ],
        { duration: 320, easing: 'ease-out' },
      )
    }
    textes.current?.classList.add(styles.masque)

    // 3. La gerbe : les gemmes jaillissent de la bouche… puis filent, l'une
    // après l'autre, vers la pastille des gemmes du bandeau (passé devant la
    // scène). Chaque arrivée y dépose sa part et sonne la note suivante de la
    // gamme : le solde monte sous les yeux de l'élève.
    const parts = repartirGemmes(r.gemmes, trajets.length)
    document.documentElement.classList.add(CLASSE_BANDEAU_DEVANT)
    if (!reduit && gerbe.current) {
      const enfants = Array.from(gerbe.current.children) as HTMLElement[]
      const depart = gerbe.current.getBoundingClientRect()
      const compteur = premierCentreVisible(document.querySelectorAll(selecteurCible('gemme'))) ?? {
        x: window.innerWidth - 44,
        y: 38,
      }
      const cible = { x: compteur.x - depart.left, y: compteur.y - depart.top }
      const vols = enfants.map((el, i) => {
        const t = trajets[i]
        if (!t) return Promise.resolve()
        const sommet = { x: t.sommetX, y: t.sommetY }
        const passage = passageVersCompteur(sommet, cible)
        const retard = i * ECART_VOLS_MS
        const a = el.animate(
          [
            // Le lancer (qui freine), un souffle en l'air, puis l'aspiration
            // vers le compteur (qui accélère) ; la gemme rapetisse en arrivant.
            { transform: 'translate(0px, 0px) scale(0.3) rotate(0deg)', opacity: 0, easing: 'cubic-bezier(0.15, 0.7, 0.35, 1)' },
            { transform: `translate(${sommet.x}px, ${sommet.y}px) scale(${t.echelle}) rotate(${t.rotation * 0.4}deg)`, opacity: 1, offset: 0.34, easing: 'ease-in-out' },
            { transform: `translate(${sommet.x}px, ${sommet.y - 8}px) scale(${t.echelle}) rotate(${t.rotation * 0.5}deg)`, opacity: 1, offset: 0.46, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
            { transform: `translate(${passage.x}px, ${passage.y}px) scale(${t.echelle * 0.8}) rotate(${t.rotation * 0.8}deg)`, opacity: 1, offset: 0.74, easing: 'cubic-bezier(0.3, 0.4, 0.8, 1)' },
            { transform: `translate(${cible.x}px, ${cible.y}px) scale(0.42) rotate(${t.rotation}deg)`, opacity: 1, offset: 0.97 },
            { transform: `translate(${cible.x}px, ${cible.y}px) scale(0.3) rotate(${t.rotation}deg)`, opacity: 0 },
          ],
          { duration: DUREE_VOL_MS, delay: retard, fill: 'forwards' },
        )
        const enLAir = setTimeout(() => sfx.gemmeTombe(i), retard + DUREE_VOL_MS * 0.34)
        const arrivee = setTimeout(() => {
          emettreGain({ unite: 'gemme', montant: parts[i] ?? 0 })
          sfx.gemmeCompte(i + 1, trajets.length)
        }, retard + DUREE_VOL_MS * 0.97)
        timers.current.push(enLAir, arrivee)
        return a.finished.catch(() => {})
      })
      await Promise.all(vols)
      if (!vivant.current) return
      coeur.current?.animate([{ opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%, -50%) scale(0.92)' }], {
        duration: 260,
        easing: 'ease-in',
        fill: 'forwards',
      })
      await attendre(220)
      if (!vivant.current) return
    } else {
      // Mouvement réduit : rien ne vole, mais le compteur monte quand même.
      emettreGain({ unite: 'gemme', montant: r.gemmes })
      coeur.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' })
    }

    // 4. « Obtenu » : le récapitulatif, la carte, l'éclat, les rayons.
    setEtape('obtenu')
    sfx.scintillement()
    vibrer(14)
    enCours.current = false
  }

  /** La scène s'efface ; `onFin` quand elle a disparu. */
  const partir = (verseeEnBase: boolean) => {
    setEtape('sortie')
    document.documentElement.classList.remove(CLASSE_BANDEAU_DEVANT)
    // Le compteur a monté de façon optimiste : on va relire le vrai solde.
    if (verseeEnBase) router.refresh()
    setTimeout(() => {
      if (vivant.current) onFin()
    }, 330)
  }

  /** Après « Obtenu », un tap : la scène s'en va (les gemmes sont déjà au compteur). */
  const encaisser = () => {
    if (enCours.current) return
    enCours.current = true
    partir(true)
  }

  const toucher = () => {
    if (etape === 'attente') void ouvrir()
    else if (etape === 'obtenu') encaisser()
  }

  const obtenu = etape === 'obtenu' || etape === 'sortie'

  return (
    <div
      ref={scene}
      className={styles.scene}
      role="dialog"
      aria-modal="true"
      aria-label="Ta rente du jour de Studuel+"
      data-sortie={etape === 'sortie' ? '' : undefined}
      onClick={toucher}
    >
      <div className={styles.decor} aria-hidden="true" />
      <div className={styles.voile} aria-hidden="true" />

      {/* Les rayons et les bulles de lumière de « Obtenu ». */}
      <div className={styles.rayons} data-visible={obtenu ? '' : undefined} aria-hidden="true" />
      {BOKEH.map((b, i) => (
        <span
          key={i}
          className={styles.bokeh}
          data-visible={obtenu ? '' : undefined}
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.t, height: b.t, animationDelay: `${b.d}s` }}
          aria-hidden="true"
        />
      ))}

      <div ref={coeur} className={styles.coeur} aria-hidden="true">
        <div className={styles.halo} />
        <div className={styles.orbite}>
          {PERLES_ORBITE.map((a) => (
            <span
              key={a}
              className={styles.perle}
              style={{ left: `${50 + 50 * Math.cos((a * Math.PI) / 180)}%`, top: `${50 + 50 * Math.sin((a * Math.PI) / 180)}%` }}
            />
          ))}
        </div>
        <div className={`${styles.orbite} ${styles.orbite2}`}>
          {RONDS_ORBITE.map((a) => (
            <span
              key={a}
              className={styles.perleRond}
              style={{ left: `${50 + 50 * Math.cos((a * Math.PI) / 180)}%`, top: `${50 + 50 * Math.sin((a * Math.PI) / 180)}%` }}
            />
          ))}
        </div>
        {ETINCELLES.map((e, i) => (
          <span
            key={i}
            className={styles.etincelle}
            style={{ left: `${e.x}%`, top: `${e.y}%`, animationDelay: `${e.d}s` }}
          >
            <Etoile />
          </span>
        ))}
        <div className={styles.bourse} data-ouverte={ouverte ? '' : undefined}>
          <div ref={corps} className={styles.bourseCorps}>
            {/* eslint-disable-next-line @next/next/no-img-element -- deux calques échangés à l'instant du tap, préchargés ensemble */}
            <img className={`${styles.bourseImg} ${styles.bourseFermee}`} src="/images/rente/bourse-fermee.webp" alt="" draggable={false} />
            {/* eslint-disable-next-line @next/next/no-img-element -- idem */}
            <img className={`${styles.bourseImg} ${styles.bourseOuverte}`} src="/images/rente/bourse-ouverte.webp" alt="" draggable={false} />
          </div>
        </div>
        <div ref={onde} className={styles.onde} />
      </div>

      <div ref={gerbe} className={styles.gerbe} aria-hidden="true">
        {trajets.map((_, i) => (
          <span key={i} className={styles.gemmeVol} />
        ))}
      </div>

      <div ref={textes} className={styles.textes}>
        <p className={`${styles.invite} font-heading font-extrabold`}>Touche pour recevoir tes gemmes d’aujourd’hui</p>
      </div>

      {obtenu ? (
        <div className={styles.obtenu}>
          <div className={styles.carteBloc}>
            <p ref={titre} className={`${styles.titre} font-heading font-extrabold`}>
              Obtenu
            </p>
            <div ref={carte} className={styles.carte}>
              <div ref={eclat} className={styles.carteEclat} aria-hidden="true" />
              <div className={styles.carteGemme} aria-hidden="true" />
              <p className={`${styles.montant} font-heading font-extrabold`} aria-live="polite">
                +{verse}
                <span className="sr-only"> gemmes</span>
              </p>
            </div>
          </div>
          <p className={styles.suite} data-visible={suiteVisible ? '' : undefined}>
            Touche l’écran pour continuer
          </p>
        </div>
      ) : null}

      <div ref={flash} className={styles.flash} aria-hidden="true" />

      {/* Clavier et lecteurs d'écran : le même geste qu'un tap. */}
      <button
        type="button"
        className="sr-only"
        onClick={(e) => {
          e.stopPropagation()
          toucher()
        }}
        autoFocus
      >
        {etape === 'attente' ? 'Recevoir mes gemmes d’aujourd’hui' : 'Continuer'}
      </button>
    </div>
  )
}
