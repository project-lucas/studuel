// -----------------------------------------------------------------------------
// LA PROFONDEUR (25/11/2026, docs/CADRAGE-PROFONDEUR.md) — LES OBJETS DU SAC.
//
// Lucas : « fais le maximum pour la profondeur et la durée de vie du jeu
// (Genshin en a une grosse : artefacts, farm, récolte de fleurs, élévation…) ».
// Tout ce qui se récolte, se cueille ou se gagne tient dans UN sac, en quatre
// sortes d'objets :
//   · les ESSENCES, tombées en révisant, une par FAMILLE de matières et en
//     trois qualités (grise, d'argent, d'or) ;
//   · les FLEURS du jardin de l'Académie ;
//   · les INSIGNES arrachés aux profs (bronze, argent, or) ;
//   · la POUSSIÈRE, ce que rend une relique recyclée.
//
// Module PUR : il n'importe que le catalogue des gardiens. Les ids sont ceux
// de la base (`sac_objet_valide`, supabase/schema/626) — le test relit le SQL.
// -----------------------------------------------------------------------------

import { bossForSubject } from '@/lib/bosses'

/** MIROIR de `profondeur_familles()` (626) — l'ordre compte (Tour, saison). */
export const FAMILLES = ['lettres', 'nombres', 'nature', 'monde', 'langues', 'arts'] as const
export type Famille = (typeof FAMILLES)[number]

export type Qualite = 1 | 2 | 3

export type InfoFamille = {
  cle: Famille
  /** Le nom de la famille, lu sur un filtre ou un titre. */
  nom: string
  /** Le nom de son essence, au singulier (« Plume »). */
  essence: string
  /** Féminin : « Plume grise » mais « Laurier gris ». */
  feminin: boolean
  /** Les matières qu'elle couvre, dites à l'élève. */
  matieres: string
}

export const INFOS_FAMILLES: Record<Famille, InfoFamille> = {
  lettres: { cle: 'lettres', nom: 'Lettres', essence: 'Plume', feminin: true, matieres: 'Français, philosophie, latin et grec' },
  nombres: { cle: 'nombres', nom: 'Nombres', essence: 'Rune', feminin: true, matieres: 'Maths, numérique, technologie' },
  nature: { cle: 'nature', nom: 'Nature', essence: 'Fiole', feminin: true, matieres: 'SVT, physique-chimie, santé' },
  monde: { cle: 'monde', nom: 'Monde', essence: 'Carte', feminin: true, matieres: 'Histoire-géo, EMC, économie, droit' },
  langues: { cle: 'langues', nom: 'Langues', essence: 'Ruban', feminin: false, matieres: 'Anglais, espagnol, allemand' },
  arts: { cle: 'arts', nom: 'Arts et sport', essence: 'Laurier', feminin: false, matieres: 'Sport, musique, arts plastiques' },
}

/** MIROIR de `gardien_famille()` (628), relu par lib/profondeur/gardiens.test.ts. */
export const FAMILLE_DU_GARDIEN: Readonly<Record<string, Famille>> = {
  delta: 'nombres',
  bugzilla: 'nombres',
  mecatron: 'nombres',
  grammatork: 'lettres',
  imperator: 'lettres',
  sphinx: 'lettres',
  chronos: 'monde',
  krach: 'monde',
  fiscus: 'monde',
  themistor: 'monde',
  psyche: 'monde',
  bigben: 'langues',
  eltoro: 'langues',
  'kaiser-fang': 'langues',
  plasma: 'nature',
  mitochondrix: 'nature',
  nova: 'nature',
  asclepion: 'nature',
  'coach-turbo': 'arts',
}

function sansAccent(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

/**
 * La famille d'une matière (son nom ou son slug). Les arts n'ont pas de
 * gardien : ils se reconnaissent d'abord au nom ; le reste suit le gardien de
 * la matière ; une matière sans gardien propre tombe dans « monde ».
 */
export function familleDeLaMatiere(matiere: string | null | undefined): Famille {
  const nom = sansAccent(matiere ?? '')
  if (/\bart|musi|plastique|sport|\beps\b|theatre|cinema|danse/.test(nom)) return 'arts'
  return FAMILLE_DU_GARDIEN[bossForSubject(matiere ?? null).id] ?? 'monde'
}

export const FLEURS = ['lys', 'campanule', 'edelweiss', 'givre'] as const
export type Fleur = (typeof FLEURS)[number]

export type SorteObjet = 'essence' | 'fleur' | 'insigne' | 'poussiere'

export type Objet = {
  id: string
  sorte: SorteObjet
  nom: string
  /** 1 à 3 : la qualité de l'essence, le métal de l'insigne, la rareté de la fleur. */
  rang: Qualite
  /** La famille d'une essence. */
  famille?: Famille
  image: string
  /** À quoi il sert, en une ligne. */
  usage: string
}

const DOSSIER = '/images/profondeur'

const QUALITES: Record<Qualite, { masculin: string; feminin: string }> = {
  1: { masculin: 'gris', feminin: 'grise' },
  2: { masculin: 'd’argent', feminin: 'd’argent' },
  3: { masculin: 'd’or', feminin: 'd’or' },
}

const INFOS_FLEURS: Record<Fleur, { nom: string; rang: Qualite }> = {
  lys: { nom: 'Lys des cimes', rang: 1 },
  campanule: { nom: 'Campanule bleue', rang: 1 },
  edelweiss: { nom: 'Edelweiss', rang: 2 },
  givre: { nom: 'Rose de givre', rang: 3 },
}

const NOMS_INSIGNES: Record<Qualite, string> = {
  1: 'Insigne de bronze',
  2: 'Insigne d’argent',
  3: 'Insigne d’or',
}

export function idEssence(famille: Famille, qualite: Qualite): string {
  return `ess_${famille}_${qualite}`
}

function essence(famille: Famille, qualite: Qualite): Objet {
  const info = INFOS_FAMILLES[famille]
  return {
    id: idEssence(famille, qualite),
    sorte: 'essence',
    nom: `${info.essence} ${info.feminin ? QUALITES[qualite].feminin : QUALITES[qualite].masculin}`,
    rang: qualite,
    famille,
    image: `${DOSSIER}/ess-${famille}.webp`,
    usage: 'Fait grandir ton héros, forge des reliques',
  }
}

/** Tout le catalogue, dans l'ordre d'affichage du sac. */
export const OBJETS: readonly Objet[] = [
  ...FAMILLES.flatMap((f) => ([1, 2, 3] as const).map((q) => essence(f, q))),
  ...FLEURS.map(
    (f): Objet => ({
      id: `fleur_${f}`,
      sorte: 'fleur',
      nom: INFOS_FLEURS[f].nom,
      rang: INFOS_FLEURS[f].rang,
      image: `${DOSSIER}/fleur-${f}.webp`,
      usage: 'Sert à l’élévation de ton héros',
    }),
  ),
  ...([1, 2, 3] as const).map(
    (q): Objet => ({
      id: `insigne_${q}`,
      sorte: 'insigne',
      nom: NOMS_INSIGNES[q],
      rang: q,
      image: `${DOSSIER}/insigne-${q}.webp`,
      usage: 'Gagné sur les profs : élévation et talent',
    }),
  ),
  {
    id: 'poussiere',
    sorte: 'poussiere',
    nom: 'Poussière d’étoile',
    rang: 1,
    image: `${DOSSIER}/poussiere.webp`,
    usage: 'Renforce les reliques',
  },
]

const PAR_ID = new Map(OBJETS.map((o) => [o.id, o]))

export function objetParId(id: string): Objet | null {
  return PAR_ID.get(id) ?? null
}

export function estObjet(id: string): boolean {
  return PAR_ID.has(id)
}

/** Le sac tel que le rend la base, revalidé : {objet: quantité > 0}. */
export type Sac = Readonly<Record<string, number>>

export function normaliserSac(raw: unknown): Sac {
  const sac: Record<string, number> = {}
  if (!raw || typeof raw !== 'object') return sac
  for (const [id, q] of Object.entries(raw as Record<string, unknown>)) {
    const n = Math.floor(Number(q))
    if (estObjet(id) && Number.isFinite(n) && n > 0) sac[id] = n
  }
  return sac
}

export function quantite(sac: Sac, id: string): number {
  return sac[id] ?? 0
}

/** Un coût : {objet: quantité}. */
export type Cout = Readonly<Record<string, number>>

/** Ce qui manque au sac pour payer un coût ({} = tout y est). */
export function manque(sac: Sac, cout: Cout): Record<string, number> {
  const reste: Record<string, number> = {}
  for (const [id, q] of Object.entries(cout)) {
    const m = q - quantite(sac, id)
    if (m > 0) reste[id] = m
  }
  return reste
}

export function peutPayer(sac: Sac, cout: Cout): boolean {
  return Object.keys(manque(sac, cout)).length === 0
}

/** « 3 Plumes grises » : un objet et sa quantité, au pluriel simple. */
export function libelleQuantite(id: string, n: number): string {
  const o = objetParId(id)
  if (!o) return `${n}`
  if (n < 2 || o.sorte === 'poussiere' || /^(Lys|Edelweiss)/.test(o.nom)) return `${n} ${o.nom}`
  const [tete, ...suite] = o.nom.split(' ')
  const accorde = suite.map((m) => (/^(gris|grise|bleue)$/.test(m) ? (m === 'gris' ? m : `${m}s`) : m))
  return `${n} ${tete}s ${accorde.join(' ')}`.trim()
}
