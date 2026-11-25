'use client'

import { useEffect, useRef, useState } from 'react'
import { preload } from 'react-dom'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import ArenaCombat, { type JoueurCombat, type Replique } from '@/components/combat/ArenaCombat'
import RepaireBoss from '@/components/combat/RepaireBoss'
import QuestionCard from '@/components/duel/QuestionCard'
import { RANK_LABELS, type Boss, type BossRank } from '@/lib/bosses'
import { enRage, sceneDuBoss, sonsDuBoss, superDuGardien } from '@/lib/combat/boss-scene'
import { coeursALEchelle, coeursDeVies, coeursDuBoss } from '@/lib/combat/coeurs'
import { combattantBoss, combattantHeros, imagesDuCombat } from '@/lib/combat/combattants'
import { coupDuGardien, type Camp, type Coup } from '@/lib/combat/coup'
import type { ModeQuestion } from '@/lib/defi-modes'
import type { HerosKey } from '@/lib/heros/eleves'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import d from './Lice.module.css'
import t from './Taniere.module.css'

// LE COMBAT DE GARDIEN EN COMBAT DE HÉROS (02/11/2026) —
// docs/CADRAGE-COMBAT-HEROS.md § 1 et § 11, étape 5.
//
// La PEAU de la phase de combat de BossMode (la Traque) : BossMode garde ses
// règles, ses PV, ses cœurs, la file « À revoir », et c'est toujours le
// SERVEUR qui paie la victoire (claimTraqueVictory). Ici, on ne fait que
// jouer ce qui change entre deux rendus :
//   · une réponse de plus et ses PV qui baissent → mon attaque fétiche ;
//   · une réponse de plus et mes vies qui baissent → SON attaque ;
//   · ses PV à zéro → K.O., sa réplique de défaite ; mes vies → la sienne.
// L'entrée se joue comme dans Pokémon : « X veut se battre ! », sa punchline,
// puis la première question.
//
// LE REPAIRE (12/11/2026, lib/combat/boss-scene) : un boss qui a sa fiche de
// scène se bat dans son repaire peint et animé (`RepaireBoss`, la géométrie
// de l'arène ronde du duel), avec sa voix (cri, attaque, super, K.O., rire),
// son SUPER (deux erreurs d'affilée, ou le coup qui prend le dernier cœur) et
// sa RAGE au dernier tiers de ses PV. Les autres gardent la tanière floutée.

const MS_PREMIERE_REPLIQUE = 400
const MS_PUNCHLINE = 2100
const MS_COMBAT = 4200
/** La rage s'annonce une fois l'impact passé, le temps d'être lue. */
const MS_RAGE = 900
const MS_RAGE_LUE = 2600
/** Le K.O. sonne à l'impact (440 ms) ; le rire du boss après son attaque. */
const MS_SON_KO = 440
const MS_SON_VICTOIRE = 1100

/** Le gardien a-t-il ses poses de combat ? Sinon BossMode garde son écran. */
export function gardienCombattable(bossId: string): boolean {
  return combattantBoss(bossId) !== null
}

type Suivi = {
  repondues: number
  pv: number
  vies: number
  serie: number
  erreurs: number
  /** Les erreurs d'affilée : à deux, le boss frappe en grand. */
  erreursDAffilee: number
  coup: Coup | null
}

export default function CombatGardien({
  gardien,
  rang,
  libelleRang,
  titre,
  pv,
  pvMax,
  vies,
  viesMax,
  repondues,
  question,
  selected,
  onAnswer,
  onAbandon,
  moi,
  herosCle,
}: {
  gardien: Boss
  rang: BossRank
  /**
   * LA PROFONDEUR (25/11/2026) : le combat à la force du héros. Présent, le
   * rang se dit ainsi (« Rang IV », « Étage 7 ») et les PV, qui se comptent
   * alors en centaines, se LISENT sur cinq cœurs (lib/combat/coeurs).
   */
  libelleRang?: string
  /** Le titre de la lice ; « Traque · Nom » par défaut. */
  titre?: string
  pv: number
  pvMax: number
  vies: number
  viesMax: number
  /** Le nombre de réponses données (BossMode) : chaque pas est un coup. */
  repondues: number
  question: ModeQuestion
  selected: number | null
  onAnswer: (index: number) => void
  onAbandon: () => void
  moi: JoueurCombat
  herosCle: HerosKey
}) {
  const monHeros = combattantHeros(herosCle)
  const sonCombattant = combattantBoss(gardien.id)
  const [entree, setEntree] = useState(true)
  const [replique, setReplique] = useState<Replique | null>(null)
  const [suivi, setSuivi] = useState<Suivi>({
    repondues,
    pv,
    vies,
    serie: 0,
    erreurs: 0,
    erreursDAffilee: 0,
    coup: null,
  })
  const scene = sceneDuBoss(gardien.id)
  const aSaVoix = sonsDuBoss(gardien.id).length > 0
  const rage = scene !== null && enRage(pv, pvMax)
  const rageAnnoncee = useRef(false)

  // Le coup du dernier pas, déduit pendant le rendu (« état du rendu précédent »).
  if (repondues !== suivi.repondues) {
    const bonne = pv < suivi.pv
    const serie = bonne ? suivi.serie + 1 : 0
    const erreursDAffilee = bonne ? 0 : suivi.erreursDAffilee + 1
    setSuivi({
      repondues,
      pv,
      vies,
      serie,
      erreurs: suivi.erreurs + (bonne ? 0 : 1),
      erreursDAffilee,
      coup: coupDuGardien({
        id: repondues,
        bonne,
        // À la force du héros, le coup arrache ce que la rangée a VRAIMENT perdu.
        quartsPerdus: libelleRang
          ? coeursALEchelle(suivi.pv, pvMax).quarts - coeursALEchelle(pv, pvMax).quarts
          : undefined,
        serieApres: serie,
        atMs: 0,
        // Seul un boss refait a sa pose et son effet de super.
        superBoss: scene !== null && superDuGardien({ erreursDAffilee, viesApres: vies }),
      }),
    })
  }

  // L'entrée : il veut se battre, sa punchline, puis la première question.
  useEffect(() => {
    if (aSaVoix) sfx.prechargerBoss(gardien.id)
    const t1 = window.setTimeout(() => {
      setReplique({ id: 1, texte: `${gardien.name}, ${gardien.epithet}, veut se battre !` })
      if (aSaVoix) sfx.boss(gardien.id, 'cri')
    }, MS_PREMIERE_REPLIQUE)
    const t2 = window.setTimeout(() => setReplique({ id: 2, texte: `« ${gardien.intro} »` }), MS_PUNCHLINE)
    const t3 = window.setTimeout(() => {
      setReplique(null)
      setEntree(false)
    }, MS_COMBAT)
    return () => [t1, t2, t3].forEach((x) => window.clearTimeout(x))
  }, [gardien.id, gardien.name, gardien.epithet, gardien.intro, aSaVoix])

  // SA VOIX à chacun de ses coups : l'attaque, ou le super.
  const coupId = suivi.coup?.id ?? null
  const coupDuBoss = suivi.coup?.camp === 'rival'
  const coupSuper = Boolean(suivi.coup?.super)
  useEffect(() => {
    if (!aSaVoix || coupId === null || !coupDuBoss) return
    sfx.boss(gardien.id, coupSuper ? 'super' : 'attaque')
  }, [aSaVoix, coupId, coupDuBoss, coupSuper, gardien.id])

  // LA RAGE s'annonce une fois, quand il passe sous le tiers de ses PV.
  useEffect(() => {
    if (!rage || rageAnnoncee.current) return
    rageAnnoncee.current = true
    const t1 = window.setTimeout(() => setReplique({ id: 50, texte: `${gardien.name} enrage !` }), MS_RAGE)
    const t2 = window.setTimeout(() => setReplique((r) => (r?.id === 50 ? null : r)), MS_RAGE_LUE)
    return () => [t1, t2].forEach((x) => window.clearTimeout(x))
  }, [rage, gardien.name])

  const ko: Camp | null = pv <= 0 ? 'rival' : vies <= 0 ? 'moi' : null
  // Le K.O. : il s'effondre en criant, ou il rit de ma défaite.
  useEffect(() => {
    if (!aSaVoix || !ko) return
    const id = window.setTimeout(
      () => sfx.boss(gardien.id, ko === 'rival' ? 'ko' : 'victoire'),
      ko === 'rival' ? MS_SON_KO : MS_SON_VICTOIRE,
    )
    return () => window.clearTimeout(id)
  }, [aSaVoix, ko, gardien.id])

  if (!sonCombattant) return null
  if (entree) {
    for (const src of imagesDuCombat(monHeros, sonCombattant)) preload(src, { as: 'image', fetchPriority: 'low' })
  }

  const repliqueKo: Replique | null = ko
    ? { id: 100 + repondues, texte: `« ${ko === 'rival' ? gardien.defeat : gardien.victory} »` }
    : null
  const bossJoueur: JoueurCombat = {
    nom: gardien.name,
    photo: { src: gardien.image ?? sonCombattant.poses.face, visage: false },
    rang: null,
    rangLabel: libelleRang ?? RANK_LABELS[rang],
  }

  return (
    <div className={cn(d.scene, t.plein)}>
      <header className={d.entete}>
        <button type="button" onClick={onAbandon} aria-label="Abandonner le combat" className={d.retour}>
          <ArrowLeft className="size-5" strokeWidth={2.6} aria-hidden="true" />
        </button>
        <span className={cn(d.titre, 'font-heading font-extrabold')}>{titre ?? `Traque · ${gardien.name}`}</span>
      </header>

      <div className={d.lice}>
        {scene ? (
          <div className={d.fond} aria-hidden="true">
            <RepaireBoss
              scene={scene}
              impact={suivi.coup && !suivi.coup.rate ? { id: suivi.coup.id, fort: suivi.coup.super || suivi.coup.critique } : null}
              ko={ko}
              rage={rage && !ko}
            />
          </div>
        ) : (
          <div className={t.fond} aria-hidden="true">
            {gardien.scene ? (
              <Image unoptimized src={gardien.scene} alt="" fill priority sizes="100vw" className={t.decor} />
            ) : null}
          </div>
        )}
        <ArenaCombat
          moi={{ joueur: moi, combattant: monHeros, coeurs: coeursDeVies(vies, viesMax) }}
          rival={{ joueur: bossJoueur, combattant: sonCombattant, coeurs: libelleRang ? coeursALEchelle(pv, pvMax) : coeursDuBoss(pv, pvMax) }}
          coup={suivi.coup}
          ko={ko}
          entree={entree}
          serie={suivi.serie}
          replique={repliqueKo ?? replique}
          variante="boss"
        />
      </div>

      <div className={d.bas}>
        {!entree && !ko ? (
          <QuestionCard
            question={question}
            number={repondues + (selected === null ? 1 : 0)}
            combo={suivi.serie}
            golden={false}
            selected={selected}
            revealed={selected !== null}
            shake={suivi.erreurs}
            onAnswer={onAnswer}
          />
        ) : null}
        {!entree && !ko ? (
          <button type="button" onClick={onAbandon} className={d.abandon}>
            Abandonner le combat
          </button>
        ) : null}
      </div>
    </div>
  )
}
