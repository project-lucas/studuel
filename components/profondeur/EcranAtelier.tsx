'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Crosshair, Heart, Lock, Sparkles, Sprout, Swords } from 'lucide-react'
import EnTetePage from '@/components/reviser/EnTetePage'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import { useClock } from '@/lib/use-clock'
import { HEROS_ELEVES, herosEleve, herosSceneSrc, herosVisageSrc, isHerosKey, type HerosKey } from '@/lib/heros/eleves'
import {
  FAMILLES,
  INFOS_FAMILLES,
  OBJETS,
  idEssence,
  manque,
  objetParId,
  peutPayer,
  quantite,
  type Cout,
  type Famille,
  type Objet,
  type Sac,
} from '@/lib/profondeur/objets'
import {
  BAREME_HEROS,
  affinite,
  barreDeNiveau,
  coutElevation,
  coutTalent,
  essencesUtiles,
  forceDuHeros,
  nomElevation,
  progresDe,
  talentVerrouille,
  valeurEssence,
} from '@/lib/profondeur/heros'
import {
  EMPLACEMENTS,
  NOMS_EMPLACEMENTS,
  SERIES,
  bonusDeSeries,
  coutForge,
  imageRelique,
  normaliserRelique,
  type Emplacement,
  type Relique,
} from '@/lib/profondeur/reliques'
import { BAREME_JARDIN, BAREME_RECOLTE, fleursMures, normaliserCueillette, raisonSansPlanter, tempsRestant } from '@/lib/profondeur/recolte'
import type { Atelier } from '@/lib/profondeur/server'
import {
  cueillir,
  eleverHeros,
  equiperRelique,
  forgerRelique,
  fusionner,
  monterTalent,
  nourrirHeros,
  planter,
  recyclerReliques,
  renforcerRelique,
  transmuter,
} from '@/app/atelier/actions'
import CeremonieElevation from './CeremonieElevation'
import FicheRelique, { Feuille } from './FicheRelique'
import { Barre, Etoiles, RangeeButin, VignetteObjet, VignetteRelique } from './Vignettes'
import { useGeste } from './useGeste'
import s from './profondeur.module.css'

import { ONGLETS_ATELIER, type OngletAtelier } from '@/lib/profondeur/onglets'

const NOMS_ONGLETS: Record<OngletAtelier, string> = { heros: 'Héros', reliques: 'Reliques', sac: 'Sac', jardin: 'Jardin' }

type Geste = ReturnType<typeof useGeste>

/** Un coût en vignettes : ce qu'il faut, et ce que l'élève en a (rouge s'il en manque). */
function LigneCout({ cout, sac }: { cout: Cout; sac: Sac }) {
  const reste = manque(sac, cout)
  return (
    <ul className="flex flex-wrap gap-3">
      {Object.entries(cout).map(([id, q]) => {
        const o = objetParId(id)
        if (!o) return null
        return (
          <li key={id} className="flex w-14 flex-col items-center gap-1">
            <VignetteObjet objet={o} className="w-12" estompe={quantite(sac, id) === 0} />
            <span className={cn('text-xs font-extrabold', reste[id] ? 'text-destructive' : 'text-foreground')}>
              {quantite(sac, id)}/{q}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

function Alerte({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <p role="alert" className="rounded-2xl bg-destructive/10 px-3 py-2 text-sm font-bold text-destructive">
      {message}
    </p>
  )
}

/**
 * L'ATELIER (25/11/2026, migrations 626 → 627) — là où tout ce qu'on gagne en
 * révisant devient de la force : le HÉROS grandit (essences), s'élève (fleurs
 * du jardin, insignes des profs), apprend son talent ; les RELIQUES s'équipent
 * et se renforcent ; le SAC se trie (fusion, change) ; le JARDIN pousse.
 * Bible : docs/CADRAGE-PROFONDEUR.md.
 */
export default function EcranAtelier({ atelier, onglet: ongletInitial }: { atelier: Atelier; onglet: OngletAtelier }) {
  const [onglet, setOnglet] = useState<OngletAtelier>(ongletInitial)
  const [heros, setHeros] = useState<HerosKey>(() =>
    atelier.actif && isHerosKey(atelier.actif) ? atelier.actif : HEROS_ELEVES[0].cle,
  )
  const geste = useGeste()
  const mures = fleursMures(atelier.jardin)

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
      <EnTetePage retour={{ fallback: '/moi' }} titre="L’Atelier" enLigne>
        <div role="tablist" aria-label="Rayons de l’Atelier" className={s.onglets}>
          {ONGLETS_ATELIER.map((o) => (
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
              {NOMS_ONGLETS[o]}
              {o === 'jardin' && mures > 0 ? <span className={s.pastille} aria-label={`${mures} à cueillir`} /> : null}
            </button>
          ))}
        </div>
      </EnTetePage>

      {onglet === 'heros' ? <OngletHeros atelier={atelier} heros={heros} onHeros={setHeros} geste={geste} /> : null}
      {onglet === 'reliques' ? <OngletReliques atelier={atelier} heros={heros} geste={geste} /> : null}
      {onglet === 'sac' ? <OngletSac sac={atelier.sac} geste={geste} /> : null}
      {onglet === 'jardin' ? <OngletJardin atelier={atelier} geste={geste} /> : null}
    </div>
  )
}

// ---------------------------------------------------------------------- héros

function OngletHeros({
  atelier,
  heros,
  onHeros,
  geste,
}: {
  atelier: Atelier
  heros: HerosKey
  onHeros: (h: HerosKey) => void
  geste: Geste
}) {
  const fiche = herosEleve(heros)
  const progres = progresDe(atelier.heros, heros)
  const portees = atelier.reliques.filter((r) => r.heros === heros)
  const force = forceDuHeros(progres, portees)
  const barre = barreDeNiveau(progres)
  const famille = affinite(heros)
  const [essence, setEssence] = useState<string | null>(null)
  const [emplacement, setEmplacement] = useState<Emplacement | null>(null)
  const [ficheRelique, setFicheRelique] = useState<string | null>(null)
  // Le rang qu'on vient d'atteindre : la cérémonie plein écran.
  const [ceremonie, setCeremonie] = useState<{ heros: HerosKey; elevation: number } | null>(null)

  // Les essences du sac, celles de sa famille d'abord (elles valent ×1,5).
  const essences = OBJETS.filter((o) => o.sorte === 'essence' && quantite(atelier.sac, o.id) > 0).sort(
    (a, b) => Number(b.famille === famille) - Number(a.famille === famille) || b.rang - a.rang,
  )
  const choisie = essences.find((o) => o.id === essence) ?? essences[0] ?? null
  const utiles = choisie ? Math.min(quantite(atelier.sac, choisie.id), essencesUtiles(progres, choisie.id)) : 0

  const elevation = coutElevation(progres)
  const talent = coutTalent(progres)
  const series = bonusDeSeries(portees)
  const ouverte = ficheRelique ? atelier.reliques.find((r) => r.id === ficheRelique) ?? null : null

  return (
    <>
      {ceremonie ? (
        <CeremonieElevation heros={ceremonie.heros} elevation={ceremonie.elevation} onFermer={() => setCeremonie(null)} />
      ) : null}
      {/* Les quinze héros : chacun garde son niveau, on en change d'un tap. */}
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="Tes héros">
        {HEROS_ELEVES.map((h) => {
          const p = progresDe(atelier.heros, h.cle)
          return (
            <li key={h.cle} className="shrink-0">
              <button
                type="button"
                aria-pressed={h.cle === heros}
                aria-label={`${h.titre}, niveau ${barreDeNiveau(p).niveau}${h.cle === atelier.actif ? ', ton héros' : ''}`}
                onClick={() => {
                  sfx.tap()
                  geste.effacer()
                  setEssence(null)
                  onHeros(h.cle)
                }}
                className={cn(
                  'olympe-press relative block size-14 overflow-hidden rounded-full border-[3px] bg-card',
                  h.cle === heros ? 'border-primary' : 'border-transparent opacity-80',
                )}
              >
                <Image src={herosVisageSrc(h.cle)} alt="" width={56} height={56} className="size-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-foreground/75 text-center text-[0.6rem] leading-4 font-extrabold text-background">
                  {barreDeNiveau(p).niveau}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <section className={s.scene} aria-label={fiche.titre}>
        <Image src={herosSceneSrc(heros)} alt="" width={540} height={960} priority style={{ objectPosition: fiche.cadrageScene }} />
        <div className={s.sceneVoile} style={{ minHeight: '15rem' }}>
          <p className="text-xs font-extrabold tracking-wide text-highlight uppercase">
            {nomElevation(progres.elevation)}
            {heros === atelier.actif ? ' · ton héros' : ''}
          </p>
          <h2 className="font-heading text-2xl leading-tight font-extrabold">{fiche.titre}</h2>
          <p className="text-sm font-bold opacity-90">
            Niveau {barre.niveau} sur {barre.niveauPlafond}
            {famille ? ` · ${INFOS_FAMILLES[famille].nom}` : ''}
          </p>
          <Barre part={barre.dans / barre.pas} ton="or" label={`Niveau ${barre.niveau}`} className="mt-1" />
        </div>
      </section>

      {/* Sa force au combat, en quatre chiffres. */}
      <ul className="grid grid-cols-4 gap-2 text-center">
        {[
          { icone: <Swords className="size-5 text-primary" aria-hidden="true" />, valeur: force.attaque, nom: 'Attaque' },
          { icone: <Heart className="size-5 fill-destructive text-destructive" aria-hidden="true" />, valeur: force.coeurs, nom: 'Cœurs' },
          { icone: <Crosshair className="size-5 text-destructive" aria-hidden="true" />, valeur: `${(force.critique / 10).toLocaleString('fr-FR')} %`, nom: 'Critique' },
          { icone: <Sparkles className="size-5 text-primary" aria-hidden="true" />, valeur: force.puissance, nom: 'Puissance' },
        ].map((c) => (
          <li key={c.nom} className="carte flex flex-col items-center gap-0.5 px-1 py-2.5">
            {c.icone}
            <span className="font-heading text-lg leading-none font-extrabold">{c.valeur}</span>
            <span className="text-[0.65rem] font-bold text-muted-foreground">{c.nom}</span>
          </li>
        ))}
      </ul>

      <Alerte message={geste.message} />

      {/* GRANDIR : les essences. Au plafond, la carte devient l'élévation. */}
      {barre.auPlafond ? (
        elevation ? (
          <section className="carte flex flex-col gap-3 p-4">
            <h3 className="titre-section">Élever en {nomElevation(progres.elevation + 1)}</h3>
            <LigneCout cout={elevation} sac={atelier.sac} />
            <Button
              size="xl"
              shine
              className="w-full"
              disabled={geste.enCours || !peutPayer(atelier.sac, elevation)}
              onClick={() => geste.faire('elever', () => eleverHeros(heros), () => {
                  sfx.levelUp()
                  setCeremonie({ heros, elevation: progres.elevation + 1 })
                })}
            >
              Élever
            </Button>
          </section>
        ) : (
          <p className="carte p-4 text-center text-sm font-bold">Grand maître, niveau {BAREME_HEROS.niveauMax} : ce héros est au sommet.</p>
        )
      ) : (
        <section className="carte flex flex-col gap-3 p-4">
          <h3 className="titre-section">Faire grandir</h3>
          {essences.length === 0 || !choisie ? (
            <p className="text-sm text-muted-foreground">
              Pas d’essence au sac. Révise une leçon ou un quiz : chaque matière en fait tomber.
            </p>
          ) : (
            <>
              <ul className="grid grid-cols-5 gap-2.5">
                {essences.map((o) => (
                  <li key={o.id}>
                    <button
                      type="button"
                      aria-pressed={o.id === choisie.id}
                      aria-label={`${o.nom}, ${quantite(atelier.sac, o.id)}`}
                      onClick={() => {
                        sfx.tap()
                        setEssence(o.id)
                      }}
                      className="olympe-press block w-full"
                    >
                      <VignetteObjet objet={o} quantite={quantite(atelier.sac, o.id)} className={cn('w-full', o.id === choisie.id && s.choisie)} />
                    </button>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-bold">
                {choisie.nom} : +{valeurEssence(heros, choisie.id)} XP
                {choisie.famille === famille ? <span className="text-success"> · sa famille, ×1,5</span> : null}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  size="lg"
                  variant="secondary"
                  disabled={geste.enCours || utiles < 1}
                  onClick={() => geste.faire('nourrir', () => nourrirHeros(heros, choisie.id, 1), () => sfx.coin())}
                >
                  Donner 1
                </Button>
                <Button
                  size="lg"
                  disabled={geste.enCours || utiles < 1}
                  onClick={() => geste.faire('nourrir', () => nourrirHeros(heros, choisie.id, utiles), () => sfx.levelUp())}
                >
                  Donner {utiles}
                </Button>
              </div>
            </>
          )}
        </section>
      )}

      {/* LE TALENT : son super frappe plus fort à chaque niveau. */}
      <section className="carte flex flex-col gap-3 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="titre-section">Talent</h3>
          <p className="text-sm font-extrabold text-primary">
            {progres.talent} sur {BAREME_HEROS.talentMax} · super ×{(force.superMultiple / 100).toFixed(1).replace('.', ',')}
          </p>
        </div>
        {talent === null ? (
          <p className="text-sm font-bold text-muted-foreground">Talent au maximum.</p>
        ) : talentVerrouille(progres) ? (
          <p className="flex items-center gap-2 text-sm font-bold text-muted-foreground">
            <Lock className="size-4 shrink-0" aria-hidden="true" />
            S’ouvre quand ton héros devient {nomElevation(progres.talent)}.
          </p>
        ) : (
          <>
            <LigneCout cout={talent} sac={atelier.sac} />
            <Button
              size="lg"
              className="w-full"
              disabled={geste.enCours || !peutPayer(atelier.sac, talent)}
              onClick={() => geste.faire('talent', () => monterTalent(heros), () => sfx.unlock())}
            >
              Monter le talent
            </Button>
          </>
        )}
      </section>

      {/* SES RELIQUES : quatre emplacements. */}
      <section className="carte flex flex-col gap-3 p-4">
        <h3 className="titre-section">Reliques portées</h3>
        <ul className="grid grid-cols-4 gap-3">
          {EMPLACEMENTS.map((e) => {
            const portee = portees.find((r) => r.emplacement === e)
            return (
              <li key={e} className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  className="olympe-press block w-full"
                  aria-label={portee ? `${NOMS_EMPLACEMENTS[e]} portée, voir` : `${NOMS_EMPLACEMENTS[e]} : choisir une relique`}
                  onClick={() => {
                    sfx.open()
                    geste.effacer()
                    if (portee) setFicheRelique(portee.id)
                    else setEmplacement(e)
                  }}
                >
                  {portee ? (
                    <VignetteRelique relique={portee} className="w-full" />
                  ) : (
                    <span className={cn(s.vignette, 'w-full border-dashed')}>
                      <Image src={imageRelique(e)} alt="" width={96} height={96} className="opacity-25 grayscale" aria-hidden="true" />
                    </span>
                  )}
                </button>
                <span className="text-[0.65rem] font-bold text-muted-foreground">{NOMS_EMPLACEMENTS[e]}</span>
              </li>
            )
          })}
        </ul>
        {series.length > 0 ? (
          <ul className="flex flex-col gap-1 text-sm">
            {series.map((b) => (
              <li key={b.serie}>
                <span className="font-extrabold">
                  {SERIES[b.serie].nom} ×{b.pieces}
                </span>{' '}
                <span className="text-muted-foreground">
                  · {SERIES[b.serie].deux}
                  {b.quatre ? ` · ${SERIES[b.serie].quatre}` : ''}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {emplacement ? (
        <Feuille titre={`Choisir : ${NOMS_EMPLACEMENTS[emplacement].toLowerCase()}`} onFermer={() => setEmplacement(null)}>
          <GrilleReliques
            reliques={atelier.reliques.filter((r) => r.emplacement === emplacement && r.heros !== heros)}
            vide="Aucune relique pour cet emplacement. Les profs en laissent tomber dès le rang II, la Tour aussi."
            onChoisir={(r) => {
              geste.faire('equiper', () => equiperRelique(r.id, heros), () => sfx.unlock())
              setEmplacement(null)
            }}
          />
        </Feuille>
      ) : null}

      {ouverte ? (
        <FicheRelique
          relique={ouverte}
          sac={atelier.sac}
          heros={heros}
          enCours={geste.enCours}
          message={geste.message}
          onRenforcer={() => geste.faire('renforcer', () => renforcerRelique(ouverte.id), () => sfx.scintillement())}
          onEquiper={(h) => {
            geste.faire('equiper', () => equiperRelique(ouverte.id, h), () => sfx.unlock())
            setFicheRelique(null)
          }}
          onRecycler={() => {
            geste.faire('recycler', () => recyclerReliques([ouverte.id]), () => sfx.coin())
            setFicheRelique(null)
          }}
          onFermer={() => setFicheRelique(null)}
        />
      ) : null}
    </>
  )
}

function GrilleReliques({
  reliques,
  vide,
  onChoisir,
}: {
  reliques: readonly Relique[]
  vide: string
  onChoisir: (r: Relique) => void
}) {
  if (reliques.length === 0) return <p className="text-sm text-muted-foreground">{vide}</p>
  const triees = [...reliques].sort((a, b) => b.rarete - a.rarete || b.niveau - a.niveau)
  return (
    <ul className="grid grid-cols-4 gap-3">
      {triees.map((r) => (
        <li key={r.id} className="flex flex-col items-center gap-1">
          <button type="button" className="olympe-press block w-full" onClick={() => onChoisir(r)}>
            <VignetteRelique relique={r} className="w-full" />
          </button>
          <Etoiles n={r.rarete} />
        </li>
      ))}
    </ul>
  )
}

// -------------------------------------------------------------------- reliques

function OngletReliques({ atelier, heros, geste }: { atelier: Atelier; heros: HerosKey; geste: Geste }) {
  const [filtre, setFiltre] = useState<Emplacement | 'toutes'>('toutes')
  const [fiche, setFiche] = useState<string | null>(null)
  const [serie, setSerie] = useState<Famille>('lettres')
  const [forgee, setForgee] = useState<Relique | null>(null)
  const visibles = atelier.reliques.filter((r) => filtre === 'toutes' || r.emplacement === filtre)
  const ouverte = fiche ? atelier.reliques.find((r) => r.id === fiche) ?? null : null
  const cout = coutForge(serie)
  const poussiere = objetParId('poussiere')

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-muted-foreground">
          {atelier.reliques.length} relique{atelier.reliques.length > 1 ? 's' : ''}
        </p>
        {poussiere ? (
          <p className="flex items-center gap-2 text-sm font-extrabold">
            <VignetteObjet objet={poussiere} className="w-8" />
            {quantite(atelier.sac, 'poussiere')}
          </p>
        ) : null}
      </div>

      <div role="tablist" aria-label="Emplacement" className={s.onglets}>
        {(['toutes', ...EMPLACEMENTS] as const).map((e) => (
          <button
            key={e}
            type="button"
            role="tab"
            aria-selected={e === filtre}
            className={cn(s.onglet, 'text-xs')}
            onClick={() => {
              sfx.tap()
              setFiltre(e)
            }}
          >
            {e === 'toutes' ? 'Toutes' : NOMS_EMPLACEMENTS[e]}
          </button>
        ))}
      </div>

      <GrilleReliques
        reliques={visibles}
        vide="Pas encore de relique. Bats un prof au rang II, grimpe la Tour, ou forge-en une ci-dessous."
        onChoisir={(r) => {
          sfx.open()
          geste.effacer()
          setFiche(r.id)
        }}
      />

      <Alerte message={ouverte ? null : geste.message} />

      {/* LA FORGE : trois essences d'or et deux edelweiss, une relique de la série choisie. */}
      <section className="carte flex flex-col gap-3 p-4">
        <h3 className="titre-section">La forge</h3>
        <div className="grid grid-cols-3 gap-2">
          {FAMILLES.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === serie}
              onClick={() => {
                sfx.tap()
                setSerie(f)
              }}
              className={cn(
                'olympe-press rounded-2xl border-2 px-2 py-2 text-xs font-extrabold',
                f === serie ? 'border-primary bg-primary/10 text-primary' : 'border-transparent bg-muted text-muted-foreground',
              )}
            >
              {SERIES[f].nom}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          4 pièces : {SERIES[serie].quatre}. Une relique 4 étoiles, 5 une fois sur dix.
        </p>
        <LigneCout cout={cout} sac={atelier.sac} />
        <Button
          size="lg"
          className="w-full"
          disabled={geste.enCours || !peutPayer(atelier.sac, cout)}
          onClick={() =>
            geste.faire('forger', () => forgerRelique(serie), (data) => {
              sfx.treasure()
              setForgee(normaliserRelique(data.relique))
            })
          }
        >
          Forger
        </Button>
      </section>

      {forgee ? (
        <Feuille titre="Relique forgée" onFermer={() => setForgee(null)}>
          <RangeeButin butin={[{ relique: forgee }]} />
          <Button size="xl" className="mt-4 w-full" onClick={() => setForgee(null)}>
            Continuer
          </Button>
        </Feuille>
      ) : null}

      {ouverte ? (
        <FicheRelique
          relique={ouverte}
          sac={atelier.sac}
          heros={heros}
          enCours={geste.enCours}
          message={geste.message}
          onRenforcer={() => geste.faire('renforcer', () => renforcerRelique(ouverte.id), () => sfx.scintillement())}
          onEquiper={(h) => {
            geste.faire('equiper', () => equiperRelique(ouverte.id, h), () => sfx.unlock())
            setFiche(null)
          }}
          onRecycler={() => {
            geste.faire('recycler', () => recyclerReliques([ouverte.id]), () => sfx.coin())
            setFiche(null)
          }}
          onFermer={() => setFiche(null)}
        />
      ) : null}
    </>
  )
}

// ------------------------------------------------------------------------- sac

function OngletSac({ sac, geste }: { sac: Sac; geste: Geste }) {
  const [ouvert, setOuvert] = useState<string | null>(null)
  const objet = ouvert ? objetParId(ouvert) : null
  const groupes = useMemo(
    () =>
      [
        { titre: 'Essences', objets: OBJETS.filter((o) => o.sorte === 'essence') },
        { titre: 'Fleurs du jardin', objets: OBJETS.filter((o) => o.sorte === 'fleur') },
        { titre: 'Insignes des profs', objets: OBJETS.filter((o) => o.sorte === 'insigne' || o.sorte === 'poussiere') },
      ] as const,
    [],
  )
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Chaque leçon, quiz ou carte révisée fait tomber les essences de sa matière. Touche un objet pour voir à quoi il sert.
      </p>
      {groupes.map((g) => (
        <section key={g.titre} className="flex flex-col gap-2.5">
          <h3 className="titre-section">{g.titre}</h3>
          <ul className={cn('grid gap-2.5', g.titre === 'Essences' ? 'grid-cols-6' : 'grid-cols-5')}>
            {g.objets.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  className="olympe-press block w-full"
                  aria-label={`${o.nom}, ${quantite(sac, o.id)}`}
                  onClick={() => {
                    sfx.open()
                    geste.effacer()
                    setOuvert(o.id)
                  }}
                >
                  <VignetteObjet objet={o} quantite={quantite(sac, o.id)} estompe={quantite(sac, o.id) === 0} className="w-full" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {objet ? <FicheObjet objet={objet} sac={sac} geste={geste} onFermer={() => setOuvert(null)} /> : null}
    </>
  )
}

function FicheObjet({ objet, sac, geste, onFermer }: { objet: Objet; sac: Sac; geste: Geste; onFermer: () => void }) {
  const [vers, setVers] = useState<Famille | null>(null)
  const en = quantite(sac, objet.id)
  const superieure = objet.sorte === 'essence' && objet.famille && objet.rang < 3 ? objetParId(idEssence(objet.famille, (objet.rang + 1) as 2 | 3)) : null
  const fusions = Math.floor(en / BAREME_RECOLTE.fusion)
  const autres = objet.sorte === 'essence' ? FAMILLES.filter((f) => f !== objet.famille) : []
  const cible = vers ?? autres[0] ?? null
  return (
    <Feuille titre={objet.nom} onFermer={onFermer}>
      <div className="flex items-center gap-4">
        <VignetteObjet objet={objet} quantite={en} className="w-20 shrink-0" />
        <div>
          <p className="text-sm font-bold">{objet.usage}</p>
          {objet.famille ? <p className="text-xs text-muted-foreground">{INFOS_FAMILLES[objet.famille].matieres}</p> : null}
        </div>
      </div>

      {geste.message ? <div className="mt-3"><Alerte message={geste.message} /></div> : null}

      {superieure ? (
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-sm font-bold">
            {BAREME_RECOLTE.fusion} {objet.nom.toLowerCase()} → 1 {superieure.nom.toLowerCase()}
          </p>
          <Button
            size="lg"
            className="w-full"
            disabled={geste.enCours || fusions < 1}
            onClick={() => geste.faire('fusionner', () => fusionner(objet.id, fusions), () => sfx.scintillement())}
          >
            {fusions > 0 ? `Fusionner (${fusions})` : 'Fusionner'}
          </Button>
        </div>
      ) : null}

      {objet.sorte === 'essence' && cible ? (
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-sm font-bold">Changer {BAREME_RECOLTE.transmutation} contre 1 d’une autre famille</p>
          <div className="grid grid-cols-5 gap-2">
            {autres.map((f) => {
              const o = objetParId(idEssence(f, objet.rang))
              return o ? (
                <button key={f} type="button" aria-pressed={f === cible} aria-label={o.nom} onClick={() => setVers(f)} className="olympe-press block">
                  <VignetteObjet objet={o} className={cn('w-full', f === cible && s.choisie)} />
                </button>
              ) : null
            })}
          </div>
          <Button
            size="lg"
            variant="secondary"
            className="w-full"
            disabled={geste.enCours || en < BAREME_RECOLTE.transmutation}
            onClick={() => geste.faire('transmuter', () => transmuter(objet.id, idEssence(cible, objet.rang), 1), () => sfx.coin())}
          >
            Changer
          </Button>
        </div>
      ) : null}
    </Feuille>
  )
}

// ---------------------------------------------------------------------- jardin

const IMAGES_PARCELLE = {
  libre: '/images/profondeur/jardin-libre.webp',
  pousse: '/images/profondeur/jardin-pousse.webp',
  mure: '/images/profondeur/jardin-mure.webp',
  fermee: '/images/profondeur/jardin-libre.webp',
} as const

function OngletJardin({ atelier, geste }: { atelier: Atelier; geste: Geste }) {
  const now = useClock(30_000)
  const [cueillies, setCueillies] = useState<string[] | null>(null)
  const jardin = atelier.jardin
  if (!jardin) return <p className="carte p-4 text-sm font-bold">Le jardin ouvre très bientôt.</p>
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Une graine met {BAREME_JARDIN.pousseMinutes / 60} heures à fleurir et donne {BAREME_JARDIN.fleurs} fleurs. Elles servent à élever tes héros.
      </p>

      {jardin.aTravaille ? null : (
        <div className="carte flex items-center gap-3 p-3">
          <Sprout className="size-6 shrink-0 text-success" aria-hidden="true" />
          <p className="min-w-0 flex-1 text-sm font-bold">Révise aujourd’hui pour pouvoir planter.</p>
          <Button size="sm" asChild>
            <Link href="/reviser">Réviser</Link>
          </Button>
        </div>
      )}

      <Alerte message={geste.message} />

      <ul className={s.parcelles}>
        {jardin.parcelles.map((p) => {
          // L'horloge fait mûrir la fleur sous les yeux, sans recharger la page.
          const mure = p.etat === 'mure' || (p.etat === 'pousse' && now !== null && p.preteLe !== null && p.preteLe <= now)
          const etat = mure ? 'mure' : p.etat
          const raison = raisonSansPlanter(jardin, p)
          return (
            <li key={p.numero} className={cn(s.parcelle, etat === 'fermee' && s.parcelleFermee, etat === 'mure' && s.mure)}>
              <Image src={IMAGES_PARCELLE[etat]} alt="" width={160} height={160} className={etat === 'fermee' ? 'opacity-30 grayscale' : ''} aria-hidden="true" />
              {etat === 'fermee' ? (
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-muted-foreground">
                  <Lock className="size-3.5" aria-hidden="true" /> Niveau {p.niveauRequis}
                </p>
              ) : etat === 'mure' ? (
                <Button
                  size="sm"
                  shine
                  disabled={geste.enCours}
                  onClick={() =>
                    geste.faire('cueillir', () => cueillir(p.numero), (data) => {
                      sfx.treasure()
                      setCueillies(normaliserCueillette(data).map((f) => `fleur_${f}`))
                    })
                  }
                >
                  Cueillir
                </Button>
              ) : etat === 'pousse' ? (
                <p className="text-xs font-extrabold">
                  {p.preteLe !== null && now !== null ? tempsRestant(p.preteLe, now) : 'Elle pousse'}
                </p>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={geste.enCours || raison !== null}
                  onClick={() => geste.faire('planter', () => planter(p.numero), () => sfx.coin())}
                >
                  {raison === 'plafond' ? 'Demain' : 'Planter'}
                </Button>
              )}
            </li>
          )
        })}
      </ul>

      {cueillies ? (
        <Feuille titre="Cueillette" onFermer={() => setCueillies(null)}>
          <RangeeButin butin={regrouper(cueillies)} />
          <Button size="xl" className="mt-4 w-full" onClick={() => setCueillies(null)}>
            Continuer
          </Button>
        </Feuille>
      ) : null}
    </>
  )
}

/** ['fleur_lys', 'fleur_lys'] → [{ objet: 'fleur_lys', quantite: 2 }]. */
function regrouper(ids: readonly string[]): { objet: string; quantite: number }[] {
  const compte = new Map<string, number>()
  for (const id of ids) compte.set(id, (compte.get(id) ?? 0) + 1)
  return [...compte].map(([objet, q]) => ({ objet, quantite: q }))
}
