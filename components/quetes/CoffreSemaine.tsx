'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Check } from 'lucide-react'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { useRecompenses } from '@/components/recompenses/RecompensesProvider'
import { ouvrirCoffreSemaine } from '@/app/defi/hebdo-actions'
import {
  BAREME_SEMAINE,
  CEREMONIE_SEMAINE,
  eclats,
  normaliserEtatSemaine,
  trajetCle,
  vueConstellation,
  vueSemaine,
  type Eclat,
  type EtatSemaine,
  type ReponseCoffreSemaine,
} from '@/lib/quetes-semaine'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import cle from '@/public/images/semaine/cle.webp'
import megaFerme from '@/public/images/semaine/mega-coffre-ferme.webp'
import megaOuvert from '@/public/images/semaine/mega-coffre-ouvert.webp'
import salleTresor from '@/public/images/semaine/salle-tresor.webp'
import CoffreSemaineDessin from './CoffreSemaineDessin'
import s from './CoffreSemaine.module.css'

/**
 * LES QUÊTES DE LA SEMAINE (19/11/2026, migration 617 ; refaites le 03/12/2026).
 *
 * Lucas, le 03/12 : « l'ouverture est basique, du déjà-vu ; trop de phrases
 * explicatives » et « au lieu des constellations, des clés qui ouvrent un méga
 * coffre, ce serait plus clair ». Deux blocs, presque sans texte :
 *  - LE COFFRE DE LA SEMAINE : le coffre à l'étoile dans son écrin, la jauge des
 *    cinq jours, les sept jours de la semaine en pièces d'or ;
 *  - LE MÉGA COFFRE : sur sa scène, ses huit serrures. Chaque coffre de la
 *    semaine donne UNE CLÉ, la huitième l'ouvre (200 gemmes).
 * Côté serveur rien ne change : une « étoile » de la 617 EST une clé.
 *
 * L'ouverture est une cérémonie (`CEREMONIE_SEMAINE`) : le coffre tremble le
 * temps que le serveur réponde, éclate, la clé en jaillit, plane, puis vole se
 * loger dans sa serrure ; la huitième ouvre le méga coffre ; le ruban des
 * gemmes ne vient qu'après (il couvrirait tout). Animations en transform et
 * opacité seulement.
 *
 * `initial` vient du rendu de l'arène ; la feuille relit l'état à chaque
 * ouverture (`GET /api/quetes-semaine`). `porte` (aperçu `/dev/quetes-semaine`)
 * remplace le serveur.
 */
export type PorteSemaine = {
  relire: () => Promise<EtatSemaine | null>
  ouvrir: () => Promise<ReponseCoffreSemaine>
}

const PORTE_SERVEUR: PorteSemaine = {
  relire: async () => {
    try {
      const r = await fetch('/api/quetes-semaine', { cache: 'no-store' })
      if (!r.ok) return null
      return normaliserEtatSemaine(((await r.json()) as { etat?: unknown }).etat)
    } catch {
      return null
    }
  },
  ouvrir: ouvrirCoffreSemaine,
}

/** Où en est la cérémonie. */
type Phase = 'tremble' | 'eclat' | 'vol' | 'pose' | 'mega'
type Scene = { phase: Phase; cible: number }

const ECLATS_COFFRE = eclats(12, 64)
const ECLATS_MEGA = eclats(16, 110)

const attendre = (ms: number) => new Promise<void>((fini) => setTimeout(fini, ms))

export default function CoffreSemaine({
  initial,
  porte = PORTE_SERVEUR,
}: {
  initial: EtatSemaine | null
  porte?: PorteSemaine
}) {
  const router = useRouter()
  const { ouvrirRuban } = useRecompenses()
  const [etat, setEtat] = useState<EtatSemaine | null>(initial)
  const [scene, setScene] = useState<Scene | null>(null)
  const [refus, setRefus] = useState<string | null>(null)
  const racine = useRef<HTMLDivElement>(null)
  const ecrin = useRef<HTMLDivElement>(null)
  const plateau = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let vivant = true
    void porte.relire().then((frais) => {
      if (vivant && frais) setEtat(frais)
    })
    return () => {
      vivant = false
    }
  }, [porte])

  if (!etat) {
    return (
      <div className="flex flex-col gap-3 p-4">
        <p className="carte p-4 text-center text-sm font-bold text-muted-foreground">
          Le coffre de la semaine arrive très bientôt.
        </p>
      </div>
    )
  }

  const vue = vueSemaine(etat)
  const phase = scene?.phase ?? null

  const ouvrir = async () => {
    if (scene || !vue.ouvrable) return
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    sfx.tap()
    setRefus(null)
    setScene({ phase: 'tremble', cible: 0 })
    if (!calme) sfx.coffreTremble()
    // Le tremblement couvre l'attente du serveur, et dure au moins son temps.
    const [r] = await Promise.all([porte.ouvrir(), attendre(calme ? 0 : CEREMONIE_SEMAINE.tremble)])
    if (!r.ok) {
      setScene(null)
      if (r.raison === 'deja') {
        const frais = await porte.relire()
        if (frais) setEtat(frais)
        return
      }
      setRefus(
        r.raison === 'jours'
          ? `Il faut ${BAREME_SEMAINE.joursRequis} jours bouclés pour l’ouvrir.`
          : 'Le coffre n’a pas pu s’ouvrir. Réessaie dans un instant.',
      )
      return
    }

    const cible = vueConstellation(r.etoiles - 1).allumees
    const complete = r.constellation > 0
    const avance = (p: Phase) => setScene({ phase: p, cible })
    setEtat((e) => (e ? { ...e, ouvert: true, etoiles: r.etoiles } : e))

    if (!calme) {
      avance('eclat')
      sfx.treasure()
      plateau.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      await attendre(CEREMONIE_SEMAINE.cle)
      avance('vol')
      sfx.scintillement()
      await attendre(CEREMONIE_SEMAINE.vol)
    }
    avance('pose')
    sfx.unlock()
    await attendre(CEREMONIE_SEMAINE.pose)
    if (complete) {
      avance('mega')
      sfx.weekComplete()
      await attendre(CEREMONIE_SEMAINE.mega)
    }
    ouvrirRuban([{ unite: 'gemme', montant: r.gemmes + r.constellation }], {
      titre: complete ? 'Méga coffre ouvert !' : 'Coffre de la semaine',
      sousTitre: complete ? 'Tes huit clés ont ouvert le méga coffre' : 'Une clé de plus pour le méga coffre',
      onFerme: () => {
        setScene(null)
        router.refresh()
      },
    })
  }

  // Pendant la cérémonie, la serrure visée reste vide tant que la clé vole ;
  // posée, elle reste pleine jusqu'à la fermeture du ruban (la huitième se voit).
  const posee = phase === 'pose' || phase === 'mega'
  const cles = scene ? (phase === 'tremble' ? vue.constellation.allumees : scene.cible + (posee ? 1 : 0)) : vue.constellation.allumees
  const coffreOuvert = vue.ouvert && phase !== 'tremble'
  const statut = vue.ouvert
    ? 'Ouvert · le prochain arrive lundi'
    : !vue.atteignable
      ? 'Manqué cette semaine · il revient lundi'
      : null

  return (
    <div ref={racine} className="relative flex flex-col gap-3 p-4">
      {/* ───── LE COFFRE DE LA SEMAINE ───── */}
      <section aria-label="Coffre de la semaine" className={cn('carte', s.bloc)}>
        <div className={s.tete}>
          <div
            ref={ecrin}
            className={s.ecrin}
            data-phase={phase ?? undefined}
            data-appel={vue.ouvrable && !scene ? '' : undefined}
          >
            {phase === 'eclat' || phase === 'vol' ? <span aria-hidden="true" className={s.rayons} /> : null}
            {phase === 'eclat' ? <span aria-hidden="true" className={s.onde} /> : null}
            <span
              key={coffreOuvert ? 'ouvert' : 'ferme'}
              className={s.coffreBouge}
              data-pop={phase === 'eclat' ? '' : undefined}
            >
              <CoffreSemaineDessin ouvert={coffreOuvert} className={s.coffreImg} />
            </span>
            {phase === 'eclat' ? <Eclats liste={ECLATS_COFFRE} /> : null}
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-heading text-[16px] leading-tight font-extrabold">Coffre de la semaine</p>
            <div className={s.jaugeLigne}>
              <ol className={s.jauge} aria-label={`${Math.min(vue.faits, vue.requis)} jours sur ${vue.requis}`}>
                {Array.from({ length: vue.requis }, (_, i) => (
                  <li key={i} className={s.cran} data-plein={i < vue.faits ? '' : undefined} />
                ))}
              </ol>
              <span className={cn(s.compte, 'font-heading font-extrabold tabular-nums')}>
                {Math.min(vue.faits, vue.requis)}
                <span className={s.compteSur}>/{vue.requis}</span>
              </span>
            </div>
            {statut ? (
              <p className="text-muted-foreground mt-0.5 text-[12px] leading-snug font-bold" aria-live="polite">
                {statut}
              </p>
            ) : null}
          </div>

          <span
            className={cn(s.prix, 'font-heading font-extrabold tabular-nums')}
            aria-label={`${BAREME_SEMAINE.gemmes} gemmes`}
          >
            <CristalIcon className="size-[18px] shrink-0" />
            {BAREME_SEMAINE.gemmes}
          </span>
        </div>

        <ol className={s.semaine} aria-label="Ta semaine">
          {vue.medaillons.map((m) => (
            <li
              key={m.cle}
              className={s.jour}
              data-fait={m.fait ? '' : undefined}
              data-rate={m.rate ? '' : undefined}
              data-aujourdhui={m.aujourdhui ? '' : undefined}
            >
              <span className={s.jeton} aria-hidden="true">
                {m.fait ? (
                  <Check className="size-4" strokeWidth={3.6} />
                ) : m.aujourdhui ? (
                  <span className={s.point} />
                ) : null}
              </span>
              <span className={cn(s.lettre, 'font-heading font-extrabold')} aria-hidden="true">
                {m.court}
              </span>
              <span className="sr-only">
                {m.nom} : {m.fait ? 'bouclé' : m.rate ? 'manqué' : m.aujourdhui ? 'aujourd’hui' : 'à venir'}
              </span>
            </li>
          ))}
        </ol>

        {vue.ouvrable || phase === 'tremble' ? (
          <button
            type="button"
            onClick={() => void ouvrir()}
            disabled={scene !== null}
            className={cn(s.ouvrir, 'olympe-press font-heading font-extrabold')}
          >
            <span className={s.reflet} aria-hidden="true" />
            <span className="relative">Ouvrir le coffre</span>
          </button>
        ) : null}
        {refus ? (
          <p role="alert" className="text-center text-[12px] font-bold text-destructive">
            {refus}
          </p>
        ) : null}
      </section>

      {/* ───── LE MÉGA COFFRE ───── */}
      <section aria-label="Méga coffre" className={cn('carte', s.bloc)}>
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-heading text-[16px] leading-tight font-extrabold">Méga coffre</p>
          <p
            key={cles}
            className={cn(s.compteCles, 'font-heading font-extrabold tabular-nums')}
            data-bond={posee ? '' : undefined}
          >
            {cles} / {BAREME_SEMAINE.etoiles} clés
          </p>
        </div>

        <div ref={plateau} className={s.plateau}>
          {/* La salle du trésor peinte (Flow) : le méga coffre se pose sur son socle. */}
          <Image src={salleTresor} alt="" aria-hidden="true" fill sizes="400px" className={s.salle} />
          {phase === 'mega' ? <span aria-hidden="true" className={s.rayonsMega} /> : null}
          <span
            className={cn(s.prix, s.prixMega, 'font-heading font-extrabold tabular-nums')}
            aria-label={`${BAREME_SEMAINE.gemmesConstellation} gemmes`}
          >
            <CristalIcon className="size-[18px] shrink-0" />
            {BAREME_SEMAINE.gemmesConstellation}
          </span>
          <div className={s.megaFlotte}>
            <div
              key={posee ? (phase ?? 'repos') : 'repos'}
              className={s.megaBouge}
              data-secoue={phase === 'pose' ? '' : undefined}
              data-pop={phase === 'mega' ? '' : undefined}
            >
              <Image
                src={phase === 'mega' ? megaOuvert : megaFerme}
                alt=""
                aria-hidden="true"
                width={384}
                height={384}
                draggable={false}
                priority
                className={s.megaImg}
              />
            </div>
            {phase === 'mega' ? <Eclats liste={ECLATS_MEGA} /> : null}
          </div>
        </div>

          <ol className={s.serrures} aria-label={`${cles} clés sur ${BAREME_SEMAINE.etoiles}`}>
            {Array.from({ length: BAREME_SEMAINE.etoiles }, (_, i) => {
              const nouvelle = posee && scene !== null && i === scene.cible
              return (
                <li key={i} data-serrure={i} className={s.serrure} data-pleine={i < cles ? '' : undefined}>
                  {nouvelle ? <span aria-hidden="true" className={s.flash} /> : null}
                  <Image
                    src={cle}
                    alt=""
                    aria-hidden="true"
                    width={64}
                    height={64}
                    draggable={false}
                    className={cn(s.cleSerrure, nouvelle && s.clePosee)}
                  />
                </li>
              )
            })}
          </ol>
      </section>

      {phase === 'vol' && scene ? <CleEnVol cible={scene.cible} racine={racine} ecrin={ecrin} /> : null}

      {/* Le méga coffre ouvert, chargé d'avance : il s'affiche sans attendre. */}
      <Image src={megaOuvert} alt="" aria-hidden="true" width={384} height={384} className="hidden" />
    </div>
  )
}

/** Les éclats d'or qui jaillissent d'un coffre qui s'ouvre (transform et opacité). */
function Eclats({ liste }: { liste: Eclat[] }) {
  const zone = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = zone.current
    if (!el) return
    const anims = Array.from(el.children, (enfant, i) => {
      const e = liste[i]
      return (enfant as HTMLElement).animate(
        [
          { transform: 'translate(0px, 0px) rotate(45deg) scale(0.3)', opacity: 1 },
          {
            transform: `translate(${e.dx}px, ${e.dy}px) rotate(${45 + e.tour}deg) scale(${e.taille})`,
            opacity: 1,
            offset: 0.6,
          },
          {
            transform: `translate(${Math.round(e.dx * 1.1)}px, ${Math.round(e.dy * 1.1) + 18}px) rotate(${45 + e.tour * 1.3}deg) scale(0)`,
            opacity: 0,
          },
        ],
        { duration: 950, delay: e.retard, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)', fill: 'both' },
      )
    })
    return () => anims.forEach((a) => a.cancel())
  }, [liste])
  return (
    <span ref={zone} aria-hidden="true" className={s.eclats}>
      {liste.map((_, i) => (
        <span key={i} className={cn(s.eclat, i % 3 === 0 && s.eclatGemme)} />
      ))}
    </span>
  )
}

/** La clé qui jaillit du coffre ouvert, plane, et vole jusqu'à sa serrure. */
function CleEnVol({
  cible,
  racine,
  ecrin,
}: {
  cible: number
  racine: RefObject<HTMLDivElement | null>
  ecrin: RefObject<HTMLDivElement | null>
}) {
  const vol = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const base = racine.current
    const serrure = base?.querySelector<HTMLElement>(`[data-serrure="${cible}"]`)
    if (!base || !serrure || !ecrin.current || !vol.current) return
    const r = base.getBoundingClientRect()
    const centre = (el: Element) => {
      const b = el.getBoundingClientRect()
      return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top }
    }
    const depart = centre(ecrin.current)
    const arrivee = centre(serrure)
    const taille = serrure.querySelector('img')?.getBoundingClientRect().width || 24
    const trajet = trajetCle(depart, arrivee)
    const anims = Array.from(vol.current.children, (el, i) => {
      const morceau = el as HTMLElement
      morceau.style.width = morceau.style.height = `${taille}px`
      const traine = i > 0
      return morceau.animate(
        trajet.map((p) => ({
          offset: p.offset,
          opacity: traine ? (p.offset < 0.34 || p.offset === 1 ? 0 : 0.45 - i * 0.1) : p.opacite,
          transform: `translate(${p.x - taille / 2}px, ${p.y - taille / 2}px) rotate(${p.angle}deg) scale(${p.echelle * (1 - i * 0.16)})`,
        })),
        { duration: CEREMONIE_SEMAINE.vol, delay: i * 55, fill: 'both' },
      )
    })
    return () => anims.forEach((a) => a.cancel())
  }, [cible, racine, ecrin])

  return (
    <div ref={vol} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={cn(s.cleVol, i === 0 && s.cleVolTete)} style={{ zIndex: 40 - i }}>
          <Image src={cle} alt="" width={64} height={64} draggable={false} className="size-full" />
        </span>
      ))}
    </div>
  )
}
