'use client'

import { useEffect, type CSSProperties } from 'react'
import Image from 'next/image'
import AvatarRang from '@/components/AvatarRang'
import type { AvatarAffiche } from '@/lib/avatar-affiche'
import { coeursAvant, SUPER_TOUTES, type Camp, type Coup } from '@/lib/combat/coup'
import type { RoleDansLeCoup } from '@/lib/combat/anime'
import { dernierCoeur, type Coeurs } from '@/lib/combat/coeurs'
import { ECLAT_CRITIQUE, type CleDePose, type Combattant, type HumeurPortrait } from '@/lib/combat/combattants'
import { PORTRAIT_FACE_CROP } from '@/lib/portraits'
import { blasonDeRang } from '@/lib/rang-visuel'
import type { RankTierId } from '@/lib/rank'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import RangeeCoeurs from './Coeurs'
import HerosAnime, { estDessine } from './HerosAnime'
import s from './ArenaCombat.module.css'

// L'ARÈNE DU COMBAT (02/11/2026) — docs/CADRAGE-COMBAT-HEROS.md.
//
// UNE arène pour trois combats : le duel classé, le défi d'un ami, le combat
// de gardien. Moi en bas à gauche, vu de DOS ; l'adversaire (un héros, ou le
// prof-boss) en haut à droite, vu de FACE ; chacun sa plaque et sa rangée de
// CŒURS. Le composant n'a pas de fond (la page pose le décor) et ne décide de
// rien : il JOUE le dernier coup que l'appelant lui passe.
//
// La grammaire d'un coup, réglée sur MS_IMPACT :
//   0 ms      l'attaquant passe en pose d'attaque et fond en avant ;
//   100 ms    le projectile de son attaque fétiche part de sa main ;
//   MS_IMPACT l'impact éclate sur la cible, qui recule (pose « touché » ou
//             flash blanc), le chiffre des dégâts jaillit, ses cœurs perdent
//             leur quart ou se brisent ;
//   critique  l'éclat d'or, « Coup critique ! », l'arène tremble ;
//   super     le projectile en grand, la caméra qui pousse vers la cible.
//
// Tout est CSS : chaque animation existe en deux exemplaires (_a / _b) et la
// parité de l'id du coup choisit le sien — un nouveau coup rejoue tout sans
// remonter une image. Transform et opacité seulement, valeurs littérales.

/** L'instant de l'impact après le début du coup (ms). */
export const MS_IMPACT = 440
/** L'instant où la corde est lâchée, dans le clip du tir d'un héros animé. */
const MS_ARC = 230
/** Dans la scène studio, le tir lâche sa flèche à la 6e image de son clip (24 i/s). */
const MS_ARC_STUDIO = 250

/** Qui se bat : son nom, son avatar, son rang (un élève) ou son rang de gardien. */
export type JoueurCombat = {
  nom: string
  photo: AvatarAffiche
  /** Le rang de ligue ; `null` : un anneau blanc (avant la 1re XP, ou un gardien). */
  rang: { id: RankTierId; division: number | null } | null
  /** « Bronze II », « Rang I », ou `null`. */
  rangLabel: string | null
}

export type CampCombat = { joueur: JoueurCombat; combattant: Combattant; coeurs: Coeurs }

/** Une réplique façon Pokémon, écrite lettre à lettre en bas de l'arène. */
export type Replique = { id: number; texte: string }

export default function ArenaCombat({
  moi,
  rival,
  coup,
  ko,
  fin = 'ko',
  entree,
  recherche = false,
  sansVs = false,
  serie,
  replique = null,
  variante = 'duel',
  etourdi = null,
}: {
  moi: CampCombat
  rival: CampCombat
  /** Le dernier coup : il porte, ou il est esquivé (`coup.rate`). */
  coup: Coup | null
  /** Le camp mis K.O., ou null. */
  ko: Camp | null
  /** Barre vide, ou chrono à zéro (le tampon ne ment pas sur les cœurs). */
  fin?: 'ko' | 'temps'
  /** L'écran VS : les deux combattants entrent en scène. */
  entree: boolean
  /** On cherche encore un adversaire : la lice n'a que mon héros. */
  recherche?: boolean
  /** Le décompte : Marcel arbitre prend le centre de la lice, le « VS » lui laisse la place. */
  sansVs?: boolean
  /** Mes bonnes réponses d'affilée : la jauge du super sur ma plaque (le gardien) ; absente, pas de jauge (le duel a son bouton). */
  serie?: number
  replique?: Replique | null
  /** `boss` : l'adversaire est un prof-boss, plus grand, sur le seuil de sa tanière. */
  variante?: 'duel' | 'boss'
  /** Le camp ÉTOURDI par un super (lib/duel/super) : des étoiles lui tournent autour de la tête. */
  etourdi?: Camp | null
}) {
  const parite = coup ? (coup.id % 2 === 0 ? 'a' : 'b') : null
  const cible: Camp | null = coup ? (coup.camp === 'moi' ? 'rival' : 'moi') : null
  const perteDe = (camp: Camp, coeurs: Coeurs) =>
    coup && cible === camp ? { id: coup.id, avant: coeursAvant(coeurs, coup) } : null
  const alerte = !ko && !recherche && dernierCoeur(moi.coeurs)

  // Le son de l'impact, calé sur l'image (MS_IMPACT) : un coup franc, ou le
  // coup lourd et cristallin du critique et du super. Une esquive ne tape rien.
  const coupId = coup?.id ?? null
  const coupSonore = coup && !coup.rate ? (coup.critique || coup.super ? 'fort' : 'franc') : null
  useEffect(() => {
    if (coupId === null || coupSonore === null) return
    const m = window.setTimeout(() => sfx.impact(coupSonore === 'fort'), MS_IMPACT)
    return () => window.clearTimeout(m)
  }, [coupId, coupSonore])

  // L'arc d'un héros ANIMÉ : la corde claque quand la flèche part (un peu avant l'impact).
  const tireur = coup ? (coup.camp === 'moi' ? moi : rival).combattant : null
  const tireALArc = Boolean(tireur?.anime)
  // LA SCÈNE STUDIO (22/11/2026) : les deux combattants ont leurs repères mesurés
  // dans le rendu — plaques en haut, héros dégagés, flèche sur sa vraie trajectoire.
  const reperes = moi.combattant.studio && rival.combattant.studio ? { moi: moi.combattant.studio.moi, rival: rival.combattant.studio.rival } : null
  const msArc = reperes ? MS_ARC_STUDIO : MS_ARC
  useEffect(() => {
    if (coupId === null || !tireALArc) return
    const m = window.setTimeout(() => sfx.arc(), msArc)
    return () => window.clearTimeout(m)
  }, [coupId, tireALArc, msArc])
  const styleStudio = reperes
    ? ({
        '--m-dx': reperes.moi.depart.x,
        '--m-dy': reperes.moi.depart.y,
        '--m-cx': reperes.moi.coeur.x,
        '--m-cy': reperes.moi.coeur.y,
        '--r-dx': reperes.rival.depart.x,
        '--r-dy': reperes.rival.depart.y,
        '--r-cx': reperes.rival.coeur.x,
        '--r-cy': reperes.rival.coeur.y,
      } as CSSProperties)
    : undefined

  return (
    <section
      className={s.arene}
      data-variante={variante}
      data-rendu={moi.combattant.anime ? '3d' : undefined}
      data-scene={reperes ? 'studio' : undefined}
      style={styleStudio}
      data-entree={entree ? 'true' : undefined}
      data-replique={replique ? 'true' : undefined}
      aria-label={recherche ? 'Recherche d’un adversaire' : `Combat : ${moi.joueur.nom} contre ${rival.joueur.nom}`}
    >
      {/* La caméra : elle tremble au critique et pousse au super. */}
      <div
        data-ko={ko ?? undefined}
        className={cn(
          s.camera,
          coup && parite && coup.critique && s[`secousse_${parite}`],
          // Chaque coup qui porte fait trembler la lice ; le critique la secoue.
          coup && parite && !coup.rate && !coup.critique && !coup.super && s[`tremble_${parite}`],
          coup && parite && coup.super && s[`pousse_${coup.camp}_${parite}`],
        )}
      >
        {recherche ? null : rival.combattant.anime ? (
          <CombattantAnime camp="rival" c={rival.combattant} ko={ko === 'rival'} vainqueur={ko === 'moi'} coup={coup} parite={parite} />
        ) : (
          <Combattant camp="rival" c={rival.combattant} ko={ko === 'rival'} vainqueur={ko === 'moi'} coup={coup} parite={parite} etourdi={etourdi === 'rival' && !ko} />
        )}
        {moi.combattant.anime ? (
          <CombattantAnime camp="moi" c={moi.combattant} ko={ko === 'moi'} vainqueur={ko === 'rival'} coup={coup} parite={parite} />
        ) : (
          <Combattant camp="moi" c={moi.combattant} ko={ko === 'moi'} coup={coup} parite={parite} etourdi={etourdi === 'moi' && !ko} />
        )}
        {coup && parite ? (
          <Attaque coup={coup} parite={parite} c={(coup.camp === 'moi' ? moi : rival).combattant} studio={Boolean(reperes)} />
        ) : null}
        {coup && parite && coup.rate ? <MotEsquive camp={coup.camp === 'moi' ? 'rival' : 'moi'} parite={parite} /> : null}
      </div>

      {alerte ? <span className={s.alerte} aria-hidden="true" /> : null}

      {recherche ? null : (
        <Plaque camp="rival" camp_={rival} perte={perteDe('rival', rival.coeurs)} humeur={humeurDe('rival', ko)} />
      )}
      <Plaque camp="moi" camp_={moi} perte={perteDe('moi', moi.coeurs)} serie={serie} humeur={humeurDe('moi', ko)} />

      {/* LE SUPER : un bandeau traverse la lice, le portrait du tireur dedans. */}
      {coup && parite && coup.super && tireur?.portraits ? (
        <span className={cn(s.cutin, s[`cutin_${parite}`])} data-camp={coup.camp} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- portrait dessiné, servi tel quel */}
          <img src={tireur.portraits.garde} alt="" draggable={false} className={s.cutinPortrait} />
          <span className={cn(s.cutinMot, 'font-heading font-extrabold')}>{(tireur.superAttaque ?? tireur.attaque).nom}</span>
        </span>
      ) : null}

      {entree && !recherche && !sansVs ? (
        <span className={s.vs} aria-hidden="true">
          VS
        </span>
      ) : null}

      {replique ? <BoiteReplique replique={replique} /> : null}

      {/* Le K.O. : un éclair blanc à l'impact, avant le gros plan. */}
      {ko ? <span className={s.eclairKo} aria-hidden="true" /> : null}
      {ko ? (
        <span className={s.ko} data-camp={ko} role="status">
          {fin === 'temps' ? 'Temps !' : 'K.O. !'}
        </span>
      ) : null}
    </section>
  )
}

// --- la plaque : avatar dans l'anneau de rang, nom, cœurs, jauge du super -----

/** L'humeur du portrait d'un camp : le vaincu pleure, le vainqueur exulte. */
function humeurDe(camp: Camp, ko: Camp | null): HumeurPortrait {
  return ko === null ? 'garde' : ko === camp ? 'defaite' : 'victoire'
}

function Plaque({
  camp,
  camp_: { joueur, combattant, coeurs },
  perte,
  serie,
  humeur = 'garde',
}: {
  camp: Camp
  camp_: CampCombat
  perte: { id: number; avant: Coeurs } | null
  /** Ma série : la jauge du super (seulement sur ma plaque). */
  serie?: number
  /** Un héros qui a ses portraits dessinés en change avec l'issue du combat. */
  humeur?: HumeurPortrait
}) {
  const photo = combattant.portraits ? (
    // eslint-disable-next-line @next/next/no-img-element -- portrait dessiné du héros, carré, servi tel quel
    <img src={combattant.portraits[humeur]} alt="" draggable={false} className="size-full object-cover" />
  ) : joueur.photo.visage ? (
    // eslint-disable-next-line @next/next/no-img-element -- portrait servi tel quel, cadré sur le visage
    <img src={joueur.photo.src} alt="" draggable={false} className="absolute max-w-none object-contain" style={PORTRAIT_FACE_CROP} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element -- avatar composé (data-URI) ou dessiné
    <img src={joueur.photo.src} alt="" draggable={false} className="size-full object-cover" />
  )
  const charge = serie === undefined ? null : serie % SUPER_TOUTES
  return (
    <div className={s.plaque} data-camp={camp}>
      <AvatarRang photo={photo} rang={joueur.rang} className={s.avatar} />
      <div className={s.corps}>
        <div className={s.plaqueHaut}>
          <span className={cn(s.nom, 'font-heading font-extrabold')}>{joueur.nom}</span>
          {joueur.rangLabel ? (
            <span className={s.rang} data-rang={joueur.rang?.id}>
              {joueur.rang ? (
                // eslint-disable-next-line @next/next/no-img-element -- blason de division, servi tel quel
                <img src={blasonDeRang(joueur.rang.id, joueur.rang.division)} alt="" draggable={false} className={s.rangBlason} />
              ) : null}
              {joueur.rangLabel}
            </span>
          ) : null}
        </div>
        <RangeeCoeurs
          coeurs={coeurs}
          perte={perte}
          delaiMs={MS_IMPACT}
          taille={coeurs.max > 5 ? 'sm' : 'md'}
          nom={`${joueur.nom} (${combattant.nom})`}
        />
        {charge !== null ? (
          <span className={s.super} aria-label={`Super : ${charge} sur ${SUPER_TOUTES}`} role="img">
            {Array.from({ length: SUPER_TOUTES }, (_, i) => (
              <span key={i} className={s.cran} data-plein={i < charge ? 'true' : undefined} />
            ))}
            <span className={s.superMot}>Super</span>
          </span>
        ) : null}
      </div>
    </div>
  )
}

// --- un combattant : ses poses empilées, la bascule est une opacité ----------

/** Moi de dos, l'adversaire de face. */
const POSES: Record<Camp, { repos: CleDePose; attaque: CleDePose; touche: CleDePose | null }> = {
  moi: { repos: 'dos', attaque: 'attaqueDos', touche: 'toucheDos' },
  rival: { repos: 'face', attaque: 'attaqueFace', touche: 'toucheFace' },
}

/** Moi, je regarde à droite (l'adversaire est en haut à droite) ; lui, à gauche. */
const REGARD: Record<Camp, 'gauche' | 'droite'> = { moi: 'droite', rival: 'gauche' }

function Combattant({
  camp,
  c,
  ko,
  vainqueur = false,
  coup,
  parite,
  etourdi = false,
}: {
  camp: Camp
  c: Combattant
  ko: boolean
  /** L'autre est K.O. : un boss qui a sa pose de victoire la prend. */
  vainqueur?: boolean
  coup: Coup | null
  parite: 'a' | 'b' | null
  /** Étourdi par un super : il chancelle, des étoiles lui tournent autour de la tête. */
  etourdi?: boolean
}) {
  const cles = POSES[camp]
  // Un boss n'a pas de dos : s'il était de mon côté (jamais), il garderait sa face.
  const src = (cle: CleDePose | null) => (cle ? c.poses[cle] : undefined) ?? c.poses.face
  const miroir = (cle: CleDePose) => (c.regards[cle] ?? REGARD[camp]) !== REGARD[camp]
  const attaque = !ko && coup && parite && coup.camp === camp
  const touche = !ko && coup && parite && coup.camp !== camp && !coup.rate
  const toucheDessinee = cles.touche !== null && Boolean(c.poses[cles.touche])
  // LE SUPER D'UN BOSS (12/11/2026) : sa pose dessinée remplace celle de l'attaque.
  const superDessine = camp === 'rival' && Boolean(c.poses.superFace)
  const enSuper = Boolean(attaque && coup?.super && superDessine)
  // SA VICTOIRE : l'élève est à terre, il triomphe.
  const triomphe = !ko && vainqueur && camp === 'rival' && Boolean(c.poses.victoireFace)
  // Visé par une attaque ratée : il l'esquive d'un pas de côté.
  const pEsq = !ko && coup && parite && coup.rate && coup.camp !== camp ? parite : null

  const calque = (cle: CleDePose | null, classe: string | false | undefined | null, alt: string) => {
    const vraieCle = cle && c.poses[cle] ? cle : camp === 'moi' ? 'dos' : 'face'
    return (
      <span className={cn(s.calque, miroir(vraieCle) && s.miroir)}>
        <Image
          unoptimized
          src={src(cle) as string}
          alt={alt}
          aria-hidden={alt ? undefined : true}
          fill
          sizes="(max-width: 640px) 60vw, 360px"
          className={cn(s.sprite, classe)}
        />
      </span>
    )
  }

  return (
    <div
      className={s.combattant}
      data-camp={camp}
      data-famille={c.famille}
      data-pose={ko ? 'ko' : 'repos'}
      data-etourdi={etourdi ? 'true' : undefined}
    >
      <span className={s.plateau} aria-hidden="true" />
      {etourdi ? (
        <span className={s.etourdi} role="status" aria-label={`${c.nom} est étourdi`}>
          <span className={s.etoiles} aria-hidden="true">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className={s.etoile} style={{ transform: `rotate(${k * 90}deg)` }}>
                <span className={s.etoileDessin}>★</span>
              </span>
            ))}
          </span>
          <span className={cn(s.etourdiMot, 'font-heading font-extrabold')} aria-hidden="true">
            Étourdi !
          </span>
        </span>
      ) : null}
      <div className={cn(s.esquive, pEsq && s[`esquive_${camp}_${pEsq}`])}>
        <div className={s.souffle}>
          <div
            className={cn(
              s.geste,
              enSuper && s.superLong,
              attaque && s[`fente_${camp}_${parite}`],
              touche && s[`recul_${camp}_${parite}`],
            )}
          >
            {ko ? (
              calque('ko', cn(s.visible, s.chute), `${c.nom}, K.O.`)
            ) : (
              <>
                {/* Les poses restent montées : la bascule est une opacité, jamais un chargement. */}
                {calque(
                  cles.repos,
                  cn(
                    !triomphe && s.visible,
                    attaque && s[`cacheAttaque_${parite}`],
                    touche && toucheDessinee && s[`cacheTouche_${parite}`],
                  ),
                  c.nom,
                )}
                {calque(cles.attaque, cn(s.pose, attaque && !enSuper && s[`montreAttaque_${parite}`]), '')}
                {superDessine ? calque('superFace', cn(s.pose, enSuper && s[`montreAttaque_${parite}`]), '') : null}
                {camp === 'rival' && c.poses.victoireFace ? calque('victoireFace', cn(s.pose, triomphe && s.visible, triomphe && s.triomphe), '') : null}
                {toucheDessinee ? calque(cles.touche, cn(s.pose, touche && s[`montreTouche_${parite}`]), '') : null}
                {/* Le voile blanc du coup encaissé, sur la pose de repos de qui n'a pas de « touché » dessiné. */}
                {touche && !toucheDessinee ? calque(cles.repos, cn(s.pose, s.flash, s[`flash_${parite}`]), '') : null}
                {/* Le ko reste chargé, invisible, pour tomber sans attendre son image. */}
                {calque('ko', s.pose, '')}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// --- un combattant ANIMÉ (pilote du 11/11/2026) : ses clips rendus par Blender --

/**
 * Le héros animé prend la place des poses peintes. Ce qui était une bascule de
 * poses et un geste CSS (la fente, le recul, la chute) est maintenant DANS le
 * clip : il arme et tire, encaisse, tombe. Il ne garde du CSS que le pas de
 * côté de l'esquive et son ombre au sol.
 */
function CombattantAnime({
  camp,
  c,
  ko,
  vainqueur = false,
  coup,
  parite,
}: {
  camp: Camp
  c: Combattant
  ko: boolean
  /** L'autre est K.O. : il lève son arc (sa pose de victoire dessinée, s'il en a une). */
  vainqueur?: boolean
  coup: Coup | null
  parite: 'a' | 'b' | null
}) {
  if (!c.anime) return null
  const role: RoleDansLeCoup = !coup ? null : coup.camp === camp ? 'attaque' : coup.rate ? null : 'touche'
  const pEsq = !ko && coup && parite && coup.rate && coup.camp !== camp ? parite : null
  const dessine = estDessine(c.anime[camp])
  const poseVictoire = vainqueur && Boolean(c.victoire)
  return (
    <div className={s.combattantAnime} data-camp={camp}>
      <div className={cn(s.esquive, pEsq && s[`esquive_${camp}_${pEsq}`])}>
        <div className={s.pieds} data-camp={camp}>
          <span className={s.ombreAuSol} aria-hidden="true" />
          {/* Un héros DESSINÉ n'a que quelques dessins-clés : l'élan du tir et le
              recul du coup reçu reviennent au CSS (comme pour les poses peintes). */}
          <div
            className={cn(
              s.gesteAnime,
              dessine && !ko && role === 'attaque' && parite && s[`elan_${camp}_${parite}`],
              dessine && !ko && role === 'touche' && parite && s[`recul_${camp}_${parite}`],
              // Scène studio : le corps ENCAISSE (un tassement bref à l'impact), en plus du clip.
              Boolean(c.studio) && !ko && role === 'touche' && parite && s[`choc_${parite}`],
            )}
          >
            <div className={s.voileVainqueur} data-vainqueur={poseVictoire ? 'true' : undefined}>
              <HerosAnime
                planches={c.anime[camp]}
                role={role}
                coupId={coup?.id ?? null}
                ko={ko}
                impactMs={MS_IMPACT}
                decalageMs={camp === 'moi' ? 0 : 900}
                alt={ko ? `${c.nom}, K.O.` : c.nom}
              />
            </div>
          </div>
          {/* LA VICTOIRE : une fois l'autre à terre, il lève son arc. L'image est
              montée dès le début (invisible) : elle n'attend pas le réseau. */}
          {c.victoire ? (
            // eslint-disable-next-line @next/next/no-img-element -- pose dessinée, servie telle quelle
            <img
              src={c.victoire[camp].src}
              alt=""
              draggable={false}
              className={s.poseVictoire}
              data-montre={poseVictoire ? 'true' : undefined}
              style={{
                left: `${c.victoire[camp].x * 100}%`,
                top: `${(1 + c.victoire[camp].y) * 100}%`,
                width: `${c.victoire[camp].l * 100}%`,
                height: `${c.victoire[camp].h * 100}%`,
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}

// --- l'attaque : le projectile, l'impact, les dégâts, le critique ------------

function Attaque({ coup, parite, c, studio = false }: { coup: Coup; parite: 'a' | 'b'; c: Combattant; studio?: boolean }) {
  // Le super d'un boss refait a SON effet, son nom, son cri (lib/combat/boss-scene).
  const fetiche = coup.super && c.superAttaque ? c.superAttaque : c.attaque
  const { projectile, projectileVers = 'droite', impact } = fetiche.effet
  const cible: Camp = coup.camp === 'moi' ? 'rival' : 'moi'
  // Le projectile file vers la droite quand c'est moi qui frappe, vers la
  // gauche sinon : on retourne celui qui est dessiné dans l'autre sens.
  const versDessin = coup.camp === 'moi' ? 'droite' : 'gauche'
  return (
    <>
      {studio ? <TirStudio key={`tir-${coup.id}`} coup={coup} /> : null}
      {projectile && !studio ? (
        <span className={cn(s.trajet, s[`vol_${coup.camp}${coup.rate ? '_rate' : ''}_${parite}`])} data-camp={coup.camp} aria-hidden="true">
          <span className={cn(s.projectile, coup.super && s.projectileSuper)} data-camp={coup.camp}>
            <span className={cn(s.dessin, projectileVers !== versDessin && s.miroir)}>
              <Image unoptimized src={projectile} alt="" fill sizes="40vw" className={s.vfx} />
            </span>
          </span>
        </span>
      ) : null}
      {coup.rate ? null : (
        <span
          className={cn(s.impact, s[`impact_${parite}`], (coup.critique || coup.super) && s.impactFort)}
          data-cible={cible}
          aria-hidden="true"
        >
          <Image unoptimized src={impact} alt="" fill sizes="40vw" className={s.vfx} />
        </span>
      )}
      {coup.rate ? null : <Eclat key={coup.id} cible={cible} fort={coup.critique || coup.super} />}
      {coup.critique ? (
        <span className={cn(s.impact, s.eclatCritique, s[`impact_${parite}`])} data-cible={cible} aria-hidden="true">
          <Image unoptimized src={ECLAT_CRITIQUE} alt="" fill sizes="40vw" className={s.vfx} />
        </span>
      ) : null}
      {coup.degats !== null ? (
        <span
          className={cn(s.degats, s[`degats_${parite}`], (coup.critique || coup.super) && s.degatsFort, 'font-heading font-extrabold tabular-nums')}
          data-cible={cible}
        >
          −{coup.degats}
        </span>
      ) : null}
      {/* Le super d'un héros à portraits est annoncé par son bandeau (le nom y est écrit). */}
      {coup.critique || (coup.super && !c.portraits) ? (
        <span className={cn(s.annonce, s[`annonce_${parite}`], 'font-heading font-extrabold')} data-super={coup.super ? 'true' : undefined} aria-hidden="true">
          {coup.critique ? 'Coup critique !' : fetiche.nom}
          <small>{fetiche.cri}</small>
        </span>
      ) : null}
    </>
  )
}

/**
 * LE TIR DE LA SCÈNE STUDIO (22/11/2026) — la flèche de givre du Rôdeur, de la
 * pointe de SA flèche en joue au buste de l'autre (repères mesurés dans le
 * rendu : la géométrie est écrite par la feuille de style, en unités de
 * conteneur). Quatre temps, calés sur le clip : le givre se CHARGE à la pointe
 * pendant qu'il arme, la corde claque (un anneau), la flèche FILE avec sa
 * traînée, et son sillage reste une fraction de seconde dans l'air.
 * Remonté à chaque coup (`key`) : une seule copie des images-clés.
 */
function TirStudio({ coup }: { coup: Coup }) {
  return (
    <span
      className={s.tir}
      data-camp={coup.camp}
      data-rate={coup.rate ? 'true' : undefined}
      data-fort={coup.super || coup.critique ? 'true' : undefined}
      aria-hidden="true"
    >
      <span className={s.tirCharge} />
      <span className={s.tirDetente} />
      <span className={s.tirSillage} />
      <span className={s.tirCourse}>
        <span className={s.tirEchelle}>
          <span className={s.tirTrainee} />
          <span className={s.tirFleche}>
            <span className={s.tirPlumes} />
            <span className={s.tirPointe} />
          </span>
          <span className={s.tirLueur} />
        </span>
      </span>
    </span>
  )
}

/** Les directions des étincelles (degrés) : huit, un peu décalées de l'axe. */
const ANGLES_ETINCELLES = [20, 65, 110, 155, 200, 245, 290, 335]

/**
 * L'ÉCLAT DE L'IMPACT (05/11/2026, Lucas : « les animations des attaques,
 * celle qui touche l'adversaire », d'après une référence de jeu mobile) : une
 * boule de lumière qui gonfle, une onde, huit étincelles qui fusent — par-dessus
 * la peinture de l'impact. Tout en CSS, transform et opacité ; remonté à chaque
 * coup (`key`), il rejoue sans le jeu de parité.
 */
function Eclat({ cible, fort }: { cible: Camp; fort: boolean }) {
  return (
    <span className={cn(s.eclat, fort && s.eclatFort)} data-cible={cible} aria-hidden="true">
      <span className={s.boule} />
      <span className={s.onde} />
      {ANGLES_ETINCELLES.map((a) => (
        <span key={a} className={s.rayon} style={{ transform: `rotate(${a}deg)` }}>
          <span className={s.etincelle} />
        </span>
      ))}
    </span>
  )
}

/** « Esquivé ! » au-dessus de celui qui a évité l'attaque. */
function MotEsquive({ camp, parite }: { camp: Camp; parite: 'a' | 'b' }) {
  return (
    <span className={cn(s.motEsquive, s[`motEsquive_${parite}`], 'font-heading font-extrabold')} data-camp={camp} aria-hidden="true">
      Esquivé !
    </span>
  )
}

// --- la boîte de réplique, façon Pokémon -------------------------------------

/** L'écart entre deux lettres qui s'écrivent (ms). */
const MS_LETTRE = 28

function BoiteReplique({ replique }: { replique: Replique }) {
  const lettres = Array.from(replique.texte)
  return (
    <p key={replique.id} className={cn(s.replique, 'font-heading font-extrabold')} role="status" aria-label={replique.texte}>
      {lettres.map((l, i) => (
        <span key={i} className={s.lettre} style={{ animationDelay: `${i * MS_LETTRE}ms` }} aria-hidden="true">
          {l}
        </span>
      ))}
      <span className={s.suite} style={{ animationDelay: `${lettres.length * MS_LETTRE + 200}ms` }} aria-hidden="true" />
    </p>
  )
}
