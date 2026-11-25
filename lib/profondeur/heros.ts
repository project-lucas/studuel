// LA PROFONDEUR — LE NIVEAU DU HÉROS, SON ÉLÉVATION, SON TALENT (25/11/2026,
// migration 627).
//
// Chaque héros du catalogue a SON niveau (1 → 60), nourri d'essences. Tous
// les 10 niveaux, le plafond : il faut l'ÉLEVER (fleurs, insignes, essences)
// pour continuer. Le TALENT (1 → 6) renforce son super.
//
// CE QUE ÇA CHANGE : la force du héros ne compte QUE contre les gardiens,
// dans la Tour et face au Proviseur du mois. Jamais en duel classé (« la peau
// ne décide d'aucun point », docs/CADRAGE-EVOLUTION-HEROS.md, règle 6).
//
// La TENUE (Recrue → Légende, lib/evolution/tenue.ts) reste celle du COMPTE ;
// le niveau de héros, lui, appartient à CHAQUE héros : en changer au
// vestiaire, c'est en retrouver un autre à faire grandir.
//
// Module PUR : miroir d'affichage de la 627 (le test relit le SQL).

import { HEROS_ELEVES } from '@/lib/heros/eleves'
import { idEssence, type Cout, type Famille, type Qualite } from './objets'
import { totalReliques, type Relique, type TotalReliques } from './reliques'

/** MIROIR de `heros_bareme()` (627). */
export const BAREME_HEROS = {
  niveauMax: 60,
  niveauxParElevation: 10,
  xpBase: 40,
  xpPas: 12,
  essence: { 1: 10, 2: 40, 3: 160 } as Record<Qualite, number>,
  affinitePourMille: 1500,
  talentMax: 6,
  elevationMax: 5,
} as const

/** MIROIR de `heros_affinite()` (627) : la famille de matières de chaque héros. */
export const AFFINITES: Readonly<Record<string, Famille>> = {
  'elfe-rodeur': 'nature',
  'demi-elfe-mage': 'nombres',
  'nain-forge': 'nombres',
  'demi-elfe-orage': 'nature',
  'elfe-ombre': 'lettres',
  'elfe-harpon': 'monde',
  'troll-pont': 'arts',
  'orc-classe': 'langues',
  'orc-chien': 'arts',
  'gobeline-mur': 'monde',
  'naine-poney': 'monde',
  'elfe-cerf-volant': 'nature',
  'humaine-luth': 'arts',
  'gobeline-lectrice': 'lettres',
  'elfe-course': 'langues',
}

export function affinite(heros: string): Famille | null {
  return AFFINITES[heros] ?? null
}

export function estHeros(cle: string): boolean {
  return HEROS_ELEVES.some((h) => h.cle === cle)
}

/** L'XP cumulée qu'il faut pour ÊTRE au niveau n (miroir de `heros_xp_cumule`). */
export function xpCumule(niveau: number): number {
  const n = Math.max(1, Math.floor(niveau))
  return BAREME_HEROS.xpBase * (n - 1) + (BAREME_HEROS.xpPas / 2) * n * (n - 1)
}

export function niveauDuHeros(xp: number): number {
  let n = 1
  while (n < BAREME_HEROS.niveauMax && xpCumule(n + 1) <= xp) n++
  return n
}

/** Le niveau où s'arrête un héros à cette élévation. */
export function plafond(elevation: number): number {
  return (elevation + 1) * BAREME_HEROS.niveauxParElevation
}

export type ProgresHeros = { heros: string; xp: number; elevation: number; talent: number }

export const PROGRES_NEUF = { xp: 0, elevation: 0, talent: 1 } as const

export function normaliserProgres(raw: unknown): ProgresHeros[] {
  if (!Array.isArray(raw)) return []
  return raw.flatMap((r) => {
    const o = r as Record<string, unknown> | null
    if (!o || typeof o.heros !== 'string' || !estHeros(o.heros)) return []
    return [
      {
        heros: o.heros,
        xp: Math.max(0, Math.floor(Number(o.xp) || 0)),
        elevation: Math.max(0, Math.min(BAREME_HEROS.elevationMax, Math.floor(Number(o.elevation) || 0))),
        talent: Math.max(1, Math.min(BAREME_HEROS.talentMax, Math.floor(Number(o.talent) || 1))),
      },
    ]
  })
}

export function progresDe(tous: readonly ProgresHeros[], heros: string): ProgresHeros {
  return tous.find((p) => p.heros === heros) ?? { heros, ...PROGRES_NEUF }
}

/** Où en est la barre de niveau : niveau, XP dans le niveau, XP du niveau, plafond atteint. */
export function barreDeNiveau(p: Pick<ProgresHeros, 'xp' | 'elevation'>): {
  niveau: number
  dans: number
  pas: number
  auPlafond: boolean
  niveauPlafond: number
} {
  const niveau = niveauDuHeros(p.xp)
  const niveauPlafond = plafond(p.elevation)
  const auPlafond = niveau >= niveauPlafond
  const debut = xpCumule(niveau)
  const pas = xpCumule(niveau + 1) - debut
  return { niveau, dans: auPlafond ? pas : p.xp - debut, pas, auPlafond, niveauPlafond }
}

/** L'XP de héros que vaut une essence (×1,5 si elle est de sa famille). */
export function valeurEssence(heros: string, objet: string): number {
  const m = /^ess_([a-z]+)_([123])$/.exec(objet)
  if (!m) return 0
  const base = BAREME_HEROS.essence[Number(m[2]) as Qualite]
  return m[1] === affinite(heros) ? Math.floor((base * BAREME_HEROS.affinitePourMille) / 1000) : base
}

/** Combien d'essences il faut au plus pour toucher le plafond (jamais de gâchis). */
export function essencesUtiles(p: ProgresHeros, objet: string): number {
  const valeur = valeurEssence(p.heros, objet)
  const manque = xpCumule(plafond(p.elevation)) - p.xp
  return valeur > 0 && manque > 0 ? Math.ceil(manque / valeur) : 0
}

type CoutGenerique = Readonly<Record<string, number>>

/** MIROIR de `heros_cout_elevation` (627). « ess_N » = l'essence de sa famille. */
export const COUTS_ELEVATION: readonly CoutGenerique[] = [
  { fleur_lys: 3, insigne_1: 2, ess_1: 5 },
  { fleur_campanule: 6, insigne_1: 4, ess_2: 4 },
  { fleur_edelweiss: 6, insigne_2: 3, ess_2: 8 },
  { fleur_edelweiss: 9, fleur_givre: 1, insigne_2: 6, ess_3: 4 },
  { fleur_givre: 3, insigne_3: 4, ess_3: 8 },
]

/** MIROIR de `heros_cout_talent` (627) : le coût DEPUIS le talent 1, 2… 5. */
export const COUTS_TALENT: readonly CoutGenerique[] = [
  { insigne_1: 3, ess_1: 6 },
  { insigne_1: 6, ess_2: 4 },
  { insigne_2: 4, ess_2: 8 },
  { insigne_2: 8, ess_3: 4 },
  { insigne_3: 6, ess_3: 9 },
]

function resoudre(cout: CoutGenerique, heros: string): Cout {
  const famille = affinite(heros)
  const resolu: Record<string, number> = {}
  for (const [id, q] of Object.entries(cout)) {
    const m = /^ess_([123])$/.exec(id)
    resolu[m && famille ? idEssence(famille, Number(m[1]) as Qualite) : id] = q
  }
  return resolu
}

/** Le coût de la prochaine élévation, ou null au sommet. */
export function coutElevation(p: ProgresHeros): Cout | null {
  const c = COUTS_ELEVATION[p.elevation]
  return c ? resoudre(c, p.heros) : null
}

/** Le coût du prochain niveau de talent, ou null au sommet. */
export function coutTalent(p: ProgresHeros): Cout | null {
  const c = COUTS_TALENT[p.talent - 1]
  return c ? resoudre(c, p.heros) : null
}

/** Le talent n ne s'apprend qu'à l'élévation n − 1 (miroir de `heros_talent_monter`). */
export function talentVerrouille(p: ProgresHeros): boolean {
  return p.talent < BAREME_HEROS.talentMax && p.talent > p.elevation
}

/** Ce que vaut un héros au combat (gardiens, Tour), reliques comprises. */
export type ForceHeros = {
  niveau: number
  /** Dégâts d'une bonne réponse. 100 = un héros de niveau 1 sans relique. */
  attaque: number
  /** Cœurs pleins au départ du combat. */
  coeurs: number
  /** Chance de coup critique, en pour-mille. Un critique frappe ×1,5. */
  critique: number
  /** Dégâts du super, en multiple de l'attaque ×100 (300 = ×3). */
  superMultiple: number
  /** Bonnes réponses d'affilée qui chargent le super. */
  superCharge: number
  premiereErreurOfferte: boolean
  /** Le bonus de récolte, en pour-mille. */
  recolte: number
  /** UN chiffre, pour comparer d'un coup d'œil. */
  puissance: number
  reliques: TotalReliques
}

export const COEURS_DE_BASE = 3

export function forceDuHeros(p: ProgresHeros, portees: readonly Relique[]): ForceHeros {
  const niveau = niveauDuHeros(p.xp)
  const r = totalReliques(portees)
  const base = 100 + 5 * (niveau - 1) + 20 * p.elevation
  const attaque = Math.round((base * (1000 + r.atq)) / 1000)
  const coeurs = COEURS_DE_BASE + (p.elevation >= 2 ? 1 : 0) + (p.elevation >= 4 ? 1 : 0) + Math.floor(r.pv / 4)
  const critique = Math.min(800, 50 + r.crit)
  const superMultiple = 300 + 30 * (p.talent - 1) + Math.round((300 * r.super) / 1000)
  const puissance = Math.round(attaque * (1 + critique / 2000) + coeurs * 20 + (superMultiple - 300) / 4)
  return {
    niveau,
    attaque,
    coeurs,
    critique,
    superMultiple,
    superCharge: r.superRapide ? 2 : 3,
    premiereErreurOfferte: r.premiereErreurOfferte,
    recolte: r.recolte,
    puissance,
    reliques: r,
  }
}

/** La force d'un héros neuf : ce qu'on applique quand la 627 n'est pas passée. */
export const FORCE_NEUVE: ForceHeros = forceDuHeros({ heros: 'elfe-rodeur', ...PROGRES_NEUF }, [])

export const NOMS_ELEVATIONS = ['Novice', 'Initié', 'Adepte', 'Expert', 'Maître', 'Grand maître'] as const

export function nomElevation(elevation: number): string {
  return NOMS_ELEVATIONS[Math.max(0, Math.min(5, elevation))]
}
