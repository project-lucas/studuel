'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Check, ChevronRight, Lock } from 'lucide-react'
import EnTetePage from '@/components/reviser/EnTetePage'
import BossPortrait from '@/components/defi/BossPortrait'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import XpIcon from '@/components/ui/XpIcon'
import { Button } from '@/components/ui/button'
import { useVersionStore } from '@/components/canal/CanalStore'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import { bossById } from '@/lib/bosses'
import { objetParId } from '@/lib/profondeur/objets'
import { imageRelique } from '@/lib/profondeur/reliques'
import type { ButinVerse } from '@/lib/profondeur/gardiens'
import {
  BAREME_RAID,
  BAREME_SAISON,
  BUTIN_RAID,
  joursAvantLundi,
  nomDeLaSaison,
  normaliserRecompenseVersee,
  paliersRaid,
  palierAtteint,
  piste,
  pointsDansLePalier,
  quetesAReclamer,
  casesAReclamer,
  butinsRaidAReclamer,
  type AmiRaid,
  type CasePalier,
  type EtatQuetesHebdo,
  type EtatRaid,
  type EtatSaison,
  type Recompense,
} from '@/lib/profondeur/saison'
import { joursAvantRemise } from '@/lib/profondeur/tour'
import { reclamerButinRaid, reclamerPalierSaison, reclamerQueteHebdo } from '@/app/atelier/actions'
import { Feuille } from './FicheRelique'
import { Barre, RangeeButin, VignetteObjet } from './Vignettes'
import { useGeste } from './useGeste'
import s from './profondeur.module.css'

import { ONGLETS_SAISON, type OngletSaison } from '@/lib/profondeur/onglets'
const NOMS: Record<OngletSaison, string> = { semaine: 'Défis', carnet: 'Carnet', proviseur: 'Proviseur' }

/** Une récompense PROMISE : sa vignette et, dessous, sa quantité. */
function VignetteRecompense({ recompense, className }: { recompense: Recompense; className?: string }) {
  if (recompense.type === 'gemmes') {
    return (
      <span className={cn(s.vignette, s.q3, className)} title={`${recompense.gemmes} gemmes`}>
        <CristalIcon className="size-3/5 shrink-0" />
        <span className={s.compte}>{recompense.gemmes}</span>
      </span>
    )
  }
  if (recompense.type === 'relique') {
    return (
      <span className={cn(s.vignette, recompense.rarete === 5 ? s.r5 : s.r4, className)} title={`Relique ${recompense.rarete} étoiles`}>
        <Image src={imageRelique('medaillon')} alt="" width={96} height={96} aria-hidden="true" />
        <span className={s.compte}>{recompense.rarete}★</span>
        <span className="sr-only">Relique {recompense.rarete} étoiles</span>
      </span>
    )
  }
  const o = objetParId(recompense.objet)
  return o ? <VignetteObjet objet={o} quantite={recompense.quantite} className={className} /> : null
}

/** `relique_4` (la quête « tout boucler ») ou un objet du sac. */
function recompenseDeQuete(objet: string, quantite: number): Recompense {
  const m = /^relique_([45])$/.exec(objet)
  return m ? { type: 'relique', rarete: Number(m[1]) as 4 | 5 } : { type: 'objet', objet, quantite }
}

/** Ce que la base vient de verser, remis au format du butin (les gemmes à part). */
function versement(raw: unknown): { butin: ButinVerse[]; gemmes: number } {
  const liste = Array.isArray(raw) ? raw : [raw]
  const butin: ButinVerse[] = []
  let gemmes = 0
  for (const r of liste) {
    const v = normaliserRecompenseVersee(r)
    if (v.relique) butin.push({ relique: v.relique })
    else if (v.objet) butin.push({ objet: v.objet, quantite: v.quantite ?? 1 })
    gemmes += v.gemmes ?? 0
  }
  return { butin, gemmes }
}

/**
 * LA SAISON (25/11/2026, migration 629) — trois rendez-vous :
 *   · LA SEMAINE : huit défis, remises à zéro le lundi ;
 *   · LE CARNET : trente paliers sur le mois, une voie pour tous, une voie
 *     Studuel+ ; les points viennent des journées bouclées, des quêtes de la
 *     semaine et des étoiles de la Tour ;
 *   · LE PROVISEUR DU MOIS : 12 000 PV que tout ce qu'on fait entame, quatre
 *     butins, et la part de chaque ami.
 */
export default function EcranSaison({
  onglet: ongletInitial,
  jour,
  quetes,
  saison,
  raid,
  amis,
}: {
  onglet: OngletSaison
  /** Aujourd'hui, 'AAAA-MM-JJ' UTC (lu par la page). */
  jour: string
  quetes: EtatQuetesHebdo | null
  saison: EtatSaison | null
  raid: EtatRaid | null
  amis: AmiRaid[]
}) {
  const [onglet, setOnglet] = useState<OngletSaison>(ongletInitial)
  const [verse, setVerse] = useState<{ butin: ButinVerse[]; gemmes: number; xp: number } | null>(null)
  const geste = useGeste()
  const pastilles: Record<OngletSaison, number> = {
    semaine: quetesAReclamer(quetes),
    carnet: casesAReclamer(saison),
    proviseur: butinsRaidAReclamer(raid),
  }
  const feter = (data: Record<string, unknown>, cle: string) => {
    sfx.treasure()
    const v = versement(data[cle] ?? data)
    setVerse({ ...v, xp: Math.max(0, Number(data.xp) || 0) })
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
      <EnTetePage retour={{ fallback: '/defi' }} titre={saison ? nomDeLaSaison(saison.saison) : 'La saison'} enLigne>
        <div role="tablist" aria-label="Rendez-vous de la saison" className={s.onglets}>
          {ONGLETS_SAISON.map((o) => (
            <button
              key={o}
              type="button"
              role="tab"
              aria-selected={o === onglet}
              className={s.onglet}
              onClick={() => {
                sfx.tap()
                geste.effacer()
                setOnglet(o)
              }}
            >
              {NOMS[o]}
              {pastilles[o] > 0 ? <span className={s.pastille} aria-label={`${pastilles[o]} à récupérer`} /> : null}
            </button>
          ))}
        </div>
      </EnTetePage>

      {geste.message ? (
        <p role="alert" className="rounded-2xl bg-destructive/10 px-3 py-2 text-sm font-bold text-destructive">
          {geste.message}
        </p>
      ) : null}

      {onglet === 'semaine' ? (
        quetes ? (
          <>
            <p className="text-sm font-bold text-muted-foreground">
              Remise à zéro dans {joursAvantLundi(quetes.lundi, jour)} jour{joursAvantLundi(quetes.lundi, jour) > 1 ? 's' : ''}.
            </p>
            <ul className="flex flex-col gap-2.5">
              {quetes.quetes.map((q) => (
                <li key={q.id} className={cn('carte flex items-center gap-3 p-3', q.reclamee && 'opacity-60')}>
                  <VignetteRecompense recompense={recompenseDeQuete(q.objet, q.quantite)} className="w-12 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-tight font-extrabold">{q.titre}</p>
                    <Barre part={q.fait / q.cible} ton={q.finie ? 'or' : undefined} label={q.titre} className="mt-1.5" />
                    <p className="mt-1 flex items-center gap-2 text-xs font-bold text-muted-foreground">
                      {Math.min(q.fait, q.cible)} / {q.cible}
                      {q.xp > 0 ? (
                        <span className="flex items-center gap-0.5">
                          <XpIcon className="size-3.5" /> +{q.xp}
                        </span>
                      ) : null}
                    </p>
                  </div>
                  {q.reclamee ? (
                    <Check className="size-6 shrink-0 text-success" strokeWidth={3} aria-label="Récupérée" />
                  ) : q.finie ? (
                    <Button
                      size="sm"
                      shine
                      disabled={geste.enCours}
                      onClick={() => geste.faire('quete', () => reclamerQueteHebdo(q.id), (d) => feter(d, 'verse'))}
                    >
                      Prendre
                    </Button>
                  ) : (
                    <Link
                      href={q.lien}
                      onClick={() => sfx.tap()}
                      aria-label={`Y aller : ${q.titre}`}
                      className="olympe-press flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                    >
                      <ChevronRight className="size-5" strokeWidth={2.8} aria-hidden="true" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="carte p-4 text-sm font-bold">Les défis de la semaine arrivent très bientôt.</p>
        )
      ) : null}

      {onglet === 'carnet' ? (
        saison ? (
          <Carnet saison={saison} jour={jour} enCours={geste.enCours} onReclamer={(c) => geste.faire('saison', () => reclamerPalierSaison(c.palier, c.voie), (d) => feter(d, 'recompense'))} />
        ) : (
          <p className="carte p-4 text-sm font-bold">Le carnet de saison arrive très bientôt.</p>
        )
      ) : null}

      {onglet === 'proviseur' ? (
        raid ? (
          <Proviseur raid={raid} amis={amis} jour={jour} enCours={geste.enCours} onReclamer={(p) => geste.faire('raid', () => reclamerButinRaid(p), (d) => feter(d, 'butin'))} />
        ) : (
          <p className="carte p-4 text-sm font-bold">Le Proviseur du mois arrive très bientôt.</p>
        )
      ) : null}

      {verse ? (
        <Feuille titre="Récompense" onFermer={() => setVerse(null)}>
          <RangeeButin butin={verse.butin} />
          {verse.gemmes > 0 || verse.xp > 0 ? (
            <p className="mt-3 flex items-center justify-center gap-4 font-heading text-lg font-extrabold">
              {verse.gemmes > 0 ? (
                <span className="flex items-center gap-1">
                  <CristalIcon className="size-5 shrink-0" /> +{verse.gemmes}
                </span>
              ) : null}
              {verse.xp > 0 ? (
                <span className="flex items-center gap-1">
                  <XpIcon className="size-5" /> +{verse.xp}
                </span>
              ) : null}
            </p>
          ) : null}
          <Button size="xl" className="mt-4 w-full" onClick={() => setVerse(null)}>
            Continuer
          </Button>
        </Feuille>
      ) : null}
    </div>
  )
}

// ---------------------------------------------------------------------- carnet

function Case({ c, enCours, onReclamer }: { c: CasePalier; enCours: boolean; onReclamer: (c: CasePalier) => void }) {
  const libelle = `Palier ${c.palier}, voie ${c.voie === 'plus' ? 'Studuel+' : 'libre'}`
  const vignette = <VignetteRecompense recompense={c.recompense} className="w-full" />
  if (c.statut === 'a_reclamer') {
    return (
      <button type="button" disabled={enCours} aria-label={`${libelle} : récupérer`} onClick={() => onReclamer(c)} className={cn(s.case, s.caseAReclamer, 'olympe-press block')}>
        {vignette}
      </button>
    )
  }
  return (
    <span className={cn(s.case, 'block')} aria-label={`${libelle}${c.statut === 'reclame' ? ', récupéré' : c.statut === 'verrouille' ? ', réservé à Studuel+' : ''}`}>
      <span className={cn('block', c.statut === 'reclame' && s.casePrise, c.statut === 'verrouille' && 'opacity-60')}>{vignette}</span>
      {c.statut === 'reclame' ? (
        <span className={s.coche}>
          <Check className="size-7" strokeWidth={3.2} aria-hidden="true" />
        </span>
      ) : c.statut === 'verrouille' ? (
        <span className={s.coche}>
          <Lock className="size-5 text-foreground" strokeWidth={2.8} aria-hidden="true" />
        </span>
      ) : null}
    </span>
  )
}

function Carnet({
  saison,
  jour,
  enCours,
  onReclamer,
}: {
  saison: EtatSaison
  jour: string
  enCours: boolean
  onReclamer: (c: CasePalier) => void
}) {
  const atteint = palierAtteint(saison.points)
  const cases = piste(saison)
  const fini = atteint >= BAREME_SAISON.paliers
  // Version d'un store (lib/canal, règles 3.1.1 et 3.1.3) : un compte sans
  // Studuel+ ne voit que la voie libre, sans nom d'offre, cadenas ni lien.
  // Un abonné (payé sur le web) garde ses deux voies.
  const versionStore = useVersionStore()
  const voiePlus = saison.abonne || !versionStore
  return (
    <>
      <section className="carte flex flex-col gap-2 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="titre-section">
            Palier {atteint} sur {BAREME_SAISON.paliers}
          </h2>
          <p className="text-xs font-bold text-muted-foreground">
            {joursAvantRemise(jour)} jour{joursAvantRemise(jour) > 1 ? 's' : ''} restant{joursAvantRemise(jour) > 1 ? 's' : ''}
          </p>
        </div>
        <Barre part={fini ? 1 : pointsDansLePalier(saison.points) / BAREME_SAISON.pointsParPalier} ton="or" label="Avancée dans le palier" />
        <p className="text-xs font-bold text-muted-foreground">
          {fini ? 'Carnet bouclé.' : `${pointsDansLePalier(saison.points)} / ${BAREME_SAISON.pointsParPalier} points`}
        </p>
        <ul className="mt-1 grid grid-cols-3 gap-2 text-center text-[0.7rem] font-bold text-muted-foreground">
          <li className="rounded-xl bg-muted px-1 py-1.5">
            <span className="block font-heading text-base text-foreground">+{BAREME_SAISON.pointsJour}</span>journée bouclée
          </li>
          <li className="rounded-xl bg-muted px-1 py-1.5">
            <span className="block font-heading text-base text-foreground">+{BAREME_SAISON.pointsQueteHebdo}</span>défi de la semaine
          </li>
          <li className="rounded-xl bg-muted px-1 py-1.5">
            <span className="block font-heading text-base text-foreground">+{BAREME_SAISON.pointsEtoileTour}</span>étoile de la Tour
          </li>
        </ul>
      </section>

      <section className="carte p-3" aria-label="Les trente paliers">
        <div className="mb-1 flex items-center justify-between px-1 text-xs font-extrabold">
          <span>Voie libre</span>
          {!voiePlus ? null : saison.abonne ? (
            <span className="text-primary">Voie Studuel+</span>
          ) : (
            <Link href="/plus" onClick={() => sfx.tap()} className="flex items-center gap-1 text-primary">
              <Lock className="size-3" aria-hidden="true" /> Voie Studuel+
            </Link>
          )}
        </div>
        <ol className={s.piste}>
          {cases.map((p) => (
            <li key={p.palier} className={s.colonnePalier}>
              <Case c={p.libre} enCours={enCours} onReclamer={onReclamer} />
              <span className={cn(s.palier, p.palier <= atteint && s.palierAtteint)}>{p.palier}</span>
              {voiePlus ? <Case c={p.plus} enCours={enCours} onReclamer={onReclamer} /> : null}
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

// ------------------------------------------------------------------- proviseur

function Proviseur({
  raid,
  amis,
  jour,
  enCours,
  onReclamer,
}: {
  raid: EtatRaid
  amis: AmiRaid[]
  jour: string
  enCours: boolean
  onReclamer: (palier: number) => void
}) {
  const proviseur = bossById('nox')
  const reste = raid.pv - raid.degats
  const paliers = paliersRaid(raid)
  const meilleur = Math.max(1, ...amis.map((a) => a.degats))
  return (
    <>
      <section className={s.scene}>
        {proviseur ? <BossPortrait boss={proviseur} priority className="absolute inset-0 size-full" fondu="from-black/80" sizes="34rem" /> : null}
        <div className={s.sceneVoile} style={{ minHeight: '16rem' }}>
          <p className="text-xs font-extrabold tracking-wide text-highlight uppercase">
            Le Proviseur du mois · {joursAvantRemise(jour)} jour{joursAvantRemise(jour) > 1 ? 's' : ''}
          </p>
          <h2 className="font-heading text-2xl leading-tight font-extrabold">
            {reste > 0 ? `${reste.toLocaleString('fr-FR')} PV` : 'Vaincu ce mois-ci'}
          </h2>
          <Barre part={reste / raid.pv} ton="rouge" label="Points de vie du Proviseur" />
        </div>
      </section>

      {/* Tout ce qu'on fait le frappe : quatre gestes, quatre chiffres. */}
      <ul className="grid grid-cols-4 gap-2 text-center">
        {[
          { n: raid.gestes.jours, d: BAREME_RAID.degatsJour, nom: 'jours bouclés' },
          { n: raid.gestes.quetes, d: BAREME_RAID.degatsQuete, nom: 'défis' },
          { n: raid.gestes.etoiles, d: BAREME_RAID.degatsEtoile, nom: 'étoiles de Tour' },
          { n: raid.gestes.rangs, d: BAREME_RAID.degatsRang, nom: 'rangs de profs' },
        ].map((g) => (
          <li key={g.nom} className="carte flex flex-col items-center px-1 py-2.5">
            <span className="font-heading text-lg leading-none font-extrabold">{g.n}</span>
            <span className="text-[0.62rem] leading-tight font-bold text-muted-foreground">{g.nom}</span>
            <span className="mt-0.5 text-[0.62rem] font-extrabold text-destructive">−{g.d} PV</span>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-2.5">
        <h2 className="titre-section">Le butin</h2>
        <ul className="flex flex-col gap-2.5">
          {paliers.map((p) => (
            <li key={p.palier} className={cn('carte flex items-center gap-3 p-3', p.reclame && 'opacity-60')}>
              <span className={cn(s.palier, p.atteint && s.palierAtteint, 'shrink-0')}>{p.palier * 25}%</span>
              <div className="flex min-w-0 flex-1 gap-2">
                {BUTIN_RAID[p.palier - 1].map((r, i) => (
                  <VignetteRecompense key={i} recompense={r} className="w-11" />
                ))}
              </div>
              {p.reclame ? (
                <Check className="size-6 shrink-0 text-success" strokeWidth={3} aria-label="Récupéré" />
              ) : p.atteint ? (
                <Button size="sm" shine disabled={enCours} onClick={() => onReclamer(p.palier)}>
                  Prendre
                </Button>
              ) : (
                <span className="shrink-0 text-xs font-bold text-muted-foreground">{Math.round(p.seuil).toLocaleString('fr-FR')}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {amis.length > 1 ? (
        <section className="flex flex-col gap-2.5">
          <h2 className="titre-section">Tes amis face à lui</h2>
          <ol className="carte flex flex-col gap-2.5 p-3">
            {amis.map((a, i) => (
              <li key={a.id} className="flex items-center gap-3">
                <span className="w-5 shrink-0 text-center text-sm font-extrabold text-muted-foreground">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className={cn('truncate text-sm font-extrabold', a.moi && 'text-primary')}>{a.moi ? 'Toi' : a.pseudo}</p>
                  <Barre part={a.degats / meilleur} label={`Dégâts de ${a.pseudo}`} className="mt-1" />
                </div>
                <span className="shrink-0 text-sm font-extrabold">{a.degats.toLocaleString('fr-FR')}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <p className="text-sm text-muted-foreground">
          Ajoute des amis pour comparer vos coups.{' '}
          <Link href="/amis" className="font-extrabold text-primary">
            Mes amis
          </Link>
        </p>
      )}
    </>
  )
}
