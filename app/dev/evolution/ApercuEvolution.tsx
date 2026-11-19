'use client'

import { useState } from 'react'
import { ESPECES, etatFamilier, imageFamilier, phraseFamilier, SEUILS_FAMILIER, type EspeceFamilier } from '@/lib/evolution/familier'
import { phraseProchaineTenue, tenueDuNiveau, TENUES } from '@/lib/evolution/tenue'
import { imageExploit, legendeExploit, rangerVitrine, type Exploit } from '@/lib/evolution/vitrine'
import { FEUILLE_BUREAU_JOUR } from '@/lib/joueur'
import { cn } from '@/lib/utils'
import s from './evolution.module.css'

// L'ÉVOLUTION DU HÉROS — LE MODÈLE (13/11/2026). Quatre vues que Lucas juge
// avant la série : la chambre des exploits, les familiers, les tenues, la
// garde-robe. Rien n'est lu en base : les exploits et les jours sont fixés ici.

type Vue = 'chambre' | 'familier' | 'tenue' | 'garde-robe'
const ONGLETS: readonly { vue: Vue; nom: string }[] = [
  { vue: 'chambre', nom: 'Chambre' },
  { vue: 'familier', nom: 'Familier' },
  { vue: 'tenue', nom: 'Tenue' },
  { vue: 'garde-robe', nom: 'Garde-robe' },
]

const EXPLOITS_DEMO: readonly Exploit[] = [
  { type: 'trophee', gardien: 'grammatork', nom: 'Grammatork', le: '2026-11-08' },
  { type: 'trophee', gardien: 'delta', nom: 'Mme Guerre', le: '2026-10-21' },
  { type: 'trophee', gardien: 'plasma', nom: 'Plasma', le: '2026-11-02' },
  { type: 'fanion', division: 'Or II', le: '2026-11-09' },
  { type: 'coupe', jours: 21, le: '2026-11-01' },
  { type: 'livre', matiere: 'Français', le: '2026-10-30' },
  { type: 'diplome', matiere: 'Histoire-géo', le: '2026-11-11' },
]

/** Centre des quatre colonnes et plancher des deux rangées, en % de la vitrine (mesurés sur la peinture). */
const COLONNES_X = [17.4, 39.4, 60.6, 82.8]
const RANGEES_BAS = [50.3, 13.2]

/** Couvre-chefs : largeur et bas en % du visage (calage à la main, le modèle). */
const CHEFS: readonly { cle: string; nom: string; largeur: number; bas: number }[] = [
  { cle: 'aucun', nom: 'Aucun', largeur: 0, bas: 0 },
  { cle: 'bonnet', nom: 'Bonnet', largeur: 62, bas: 70 },
  { cle: 'chapeau-mage', nom: 'Chapeau de mage', largeur: 92, bas: 66 },
  { cle: 'tricorne', nom: 'Tricorne', largeur: 92, bas: 68 },
  { cle: 'couronne', nom: 'Couronne', largeur: 64, bas: 72 },
  { cle: 'laurier', nom: 'Laurier', largeur: 80, bas: 66 },
  { cle: 'lunettes', nom: 'Lunettes', largeur: 66, bas: 38.5 },
]

type Props = { vueInitiale: Vue; blason: { src: string; label: string } }

export default function ApercuEvolution({ vueInitiale, blason }: Props) {
  const [vue, setVue] = useState<Vue>(vueInitiale)
  return (
    <div className="mx-auto w-full max-w-md px-4 pt-4 pb-28">
      <h1 className="font-heading text-2xl font-extrabold">L’évolution du héros</h1>
      <p className="text-muted-foreground mb-3 text-sm">Le modèle, avant la série.</p>
      <div className="bg-card sticky top-2 z-10 mb-4 grid grid-cols-4 gap-1 rounded-full p-1 shadow-sm" role="tablist">
        {ONGLETS.map((o) => (
          <button
            key={o.vue}
            type="button"
            role="tab"
            aria-selected={vue === o.vue}
            onClick={() => setVue(o.vue)}
            className={cn(
              'min-h-11 rounded-full text-sm font-bold',
              vue === o.vue ? 'bg-primary text-primary-foreground' : 'text-foreground',
            )}
          >
            {o.nom}
          </button>
        ))}
      </div>
      {vue === 'chambre' && <VueChambre blason={blason} />}
      {vue === 'familier' && <VueFamilier />}
      {vue === 'tenue' && <VueTenue />}
      {vue === 'garde-robe' && <VueGardeRobe />}
    </div>
  )
}

function VueChambre({ blason }: { blason: Props['blason'] }) {
  const [choisi, setChoisi] = useState<number | null>(null)
  const [avecFeuille, setAvecFeuille] = useState(true)
  const [jours, setJours] = useState(12)
  const { cases, enPlus } = rangerVitrine(EXPLOITS_DEMO)
  const familier = etatFamilier(jours, jours)
  const legende = choisi === null ? null : legendeExploit(cases[choisi].exploit)
  return (
    <>
      <div className={s.scene}>
        {/* eslint-disable-next-line @next/next/no-img-element -- banc d'essai, images déjà à la taille */}
        <img className={s.fond} src="/images/joueur/bureau/elfe-rodeur-jour.webp" alt="" />
        {avecFeuille && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={s.feuille} src={FEUILLE_BUREAU_JOUR} alt="" />
        )}
        <div className={cn(s.familier, familier.endormi && s.dort)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageFamilier('renard', familier.stade)} alt={`Givre, ${familier.stade}`} />
          {familier.endormi && <span className={cn(s.zzz, 'text-primary')}>z</span>}
        </div>
        <div className={s.vitrine}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/evolution/vitrine.webp" alt="" />
          {cases.map((c, i) => (
            <button
              key={i}
              type="button"
              className={s.objet}
              aria-pressed={choisi === i}
              aria-label={legendeExploit(c.exploit)}
              onClick={() => setChoisi(choisi === i ? null : i)}
              style={{ left: `${COLONNES_X[c.colonne]}%`, bottom: `${RANGEES_BAS[c.rangee]}%` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageExploit(c.exploit)} alt="" />
              {c.exploit.type === 'fanion' && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={s.fanionBlason} src={blason.src} alt="" />
              )}
            </button>
          ))}
          {enPlus > 0 && <span className={cn(s.enPlus, 'bg-primary text-primary-foreground')}>+{enPlus}</span>}
        </div>
        {legende && <p className={cn(s.legende, 'bg-card text-foreground shadow')}>{legende}</p>}
      </div>
      <div className="carte mt-4 space-y-3 p-4 text-sm">
        <label className="flex items-center justify-between gap-3 font-bold">
          La feuille punaisée
          <input type="checkbox" checked={avecFeuille} onChange={(e) => setAvecFeuille(e.target.checked)} className="size-5" />
        </label>
        <label className="block font-bold">
          Série du familier : {jours} jour{jours > 1 ? 's' : ''}
          <input type="range" min={0} max={40} value={jours} onChange={(e) => setJours(Number(e.target.value))} className="mt-2 w-full" />
        </label>
        <p className="text-muted-foreground">{phraseFamilier(familier, 'Givre')} · touche un objet de la vitrine.</p>
      </div>
    </>
  )
}

function VueFamilier() {
  const [meilleure, setMeilleure] = useState(14)
  const [enCours, setEnCours] = useState(true)
  return (
    <div className="space-y-4">
      {ESPECES.map((e) => (
        <LigneFamilier key={e.cle} espece={e.cle} nom={e.nom} dit={e.dit} />
      ))}
      <div className="carte space-y-3 p-4 text-sm">
        <p className="titre-section">Ce que dit l’écran</p>
        <label className="block font-bold">
          Meilleure série : {meilleure} jours
          <input type="range" min={0} max={40} value={meilleure} onChange={(e) => setMeilleure(Number(e.target.value))} className="mt-2 w-full" />
        </label>
        <label className="flex items-center justify-between gap-3 font-bold">
          Série en cours
          <input type="checkbox" checked={enCours} onChange={(e) => setEnCours(e.target.checked)} className="size-5" />
        </label>
        <p>{phraseFamilier(etatFamilier(meilleure, enCours ? Math.max(meilleure, 1) : 0), 'Braise')}</p>
      </div>
    </div>
  )
}

function LigneFamilier({ espece, nom, dit }: { espece: EspeceFamilier; nom: string; dit: string }) {
  return (
    <section className="carte p-4">
      <p className="font-heading text-lg font-extrabold">
        {nom} <span className="text-muted-foreground text-sm font-bold">· {dit}</span>
      </p>
      <div className={cn(s.stades, 'mt-2')}>
        {SEUILS_FAMILIER.map((seuil) => (
          <figure key={seuil.stade} className="m-0 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageFamilier(espece, seuil.stade)} alt={`${nom}, ${seuil.nom}`} />
            <figcaption className="text-xs font-bold">
              {seuil.nom}
              <span className="text-muted-foreground block font-semibold">{seuil.jours === 0 ? 'jour 1' : `${seuil.jours} j`}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function VueTenue() {
  const [niveau, setNiveau] = useState(9)
  const tenue = tenueDuNiveau(niveau)
  return (
    <div className="space-y-4">
      <div className={s.vignettes}>
        {TENUES.map((t) => (
          <figure key={t.cle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/evolution/rodeur-${t.cle}.webp`} alt={`Le Rôdeur en tenue ${t.nom}`} />
            <figcaption className="mt-1 text-center text-sm font-bold">
              {t.nom} · niveau {t.niveau}
            </figcaption>
          </figure>
        ))}
      </div>
      <section className="carte p-4">
        <p className="titre-section">En vignette (bandeau, ligue, amis)</p>
        <div className="mt-3 flex items-end justify-around">
          {TENUES.map((t) => (
            <div key={t.cle} className="flex flex-col items-center gap-2">
              <div className={cn(s.rond, 'size-14')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/evolution/rodeur-${t.cle}-visage.webp`} alt={t.nom} />
              </div>
              <div className={cn(s.rond, 'size-9')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/evolution/rodeur-${t.cle}-visage.webp`} alt="" />
              </div>
              <span className="text-xs font-bold">{t.nom}</span>
            </div>
          ))}
        </div>
      </section>
      <div className="carte space-y-2 p-4 text-sm">
        <label className="block font-bold">
          Niveau {niveau} · tenue {tenue.nom}
          <input type="range" min={1} max={30} value={niveau} onChange={(e) => setNiveau(Number(e.target.value))} className="mt-2 w-full" />
        </label>
        <p>{phraseProchaineTenue(niveau)}</p>
      </div>
    </div>
  )
}

function VueGardeRobe() {
  const [chef, setChef] = useState(CHEFS[1])
  return (
    <div className="space-y-4">
      <div className={s.tete}>
        <div className={s.rond}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/evolution/rodeur-recrue-visage.webp" alt="Le Rôdeur" />
        </div>
        {chef.cle !== 'aucun' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={s.chef} src={`/images/evolution/${chef.cle}.webp`} alt={chef.nom} style={{ width: `${chef.largeur}%`, bottom: `${chef.bas}%` }} />
        )}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {CHEFS.map((c) => (
          <button
            key={c.cle}
            type="button"
            aria-pressed={chef.cle === c.cle}
            onClick={() => setChef(c)}
            className={cn('carte flex min-h-20 flex-col items-center justify-center gap-1 p-2 text-xs font-bold', chef.cle === c.cle && 'ring-primary ring-2')}
          >
            {c.cle === 'aucun' ? (
              <span className="text-muted-foreground text-2xl">∅</span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/images/evolution/${c.cle}.webp`} alt="" className="h-10 w-auto" />
            )}
            {c.nom}
          </button>
        ))}
      </div>
      <p className="text-muted-foreground text-sm">
        Les couleurs (cape, cheveux) viendront par masques tirés par script : pas dans ce modèle.
      </p>
    </div>
  )
}
