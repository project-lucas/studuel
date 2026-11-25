// LA PROFONDEUR — LES RELIQUES (25/11/2026, migration 627).
//
// Quatre reliques par héros (plume, grimoire, sablier, médaillon), en six
// SÉRIES (une par famille de matières), de 3 à 5 étoiles. Une statistique
// principale qui grandit avec le niveau, des sous-statistiques tirées par le
// serveur. Deux pièces d'une série donnent un bonus, quatre un second.
//
// Les valeurs sont en DIXIÈMES de pour-cent (120 = 12 %), sauf « pv », compté
// en QUARTS de cœur. Aucune relique ne compte en duel classé.
//
// Module PUR : miroir d'affichage de la 627 (le test relit le SQL).

import { FAMILLES, INFOS_FAMILLES, type Famille } from './objets'

export const EMPLACEMENTS = ['plume', 'grimoire', 'sablier', 'medaillon'] as const
export type Emplacement = (typeof EMPLACEMENTS)[number]

export const STATS = ['atq', 'crit', 'super', 'recolte', 'pv'] as const
export type Stat = (typeof STATS)[number]

export type Rarete = 3 | 4 | 5

export type Relique = {
  id: string
  serie: Famille
  emplacement: Emplacement
  rarete: Rarete
  niveau: number
  principale: Stat
  sous: { stat: Stat; valeur: number }[]
  /** La clé du héros qui la porte, ou null (au sac). */
  heros: string | null
}

/** MIROIR de `relique_bareme()` (627). */
export const BAREME_RELIQUES = {
  sacMax: 200,
  niveauxParEtoile: 4,
  renfortBase: 10,
  recyclageBase: 15,
  recyclageRenduPourCent: 80,
  forgeEssences: 3,
  forgeFleurs: 2,
  forge5EtoilesPourCent: 10,
} as const

export const NOMS_EMPLACEMENTS: Record<Emplacement, string> = {
  plume: 'Plume',
  grimoire: 'Grimoire',
  sablier: 'Sablier',
  medaillon: 'Médaillon',
}

export const NOMS_STATS: Record<Stat, string> = {
  atq: 'Attaque',
  crit: 'Coup critique',
  super: 'Dégâts du super',
  recolte: 'Récolte',
  pv: 'Cœurs',
}

/** Les séries : leur nom, et ce que donnent 2 puis 4 pièces portées. */
export const SERIES: Record<Famille, { nom: string; deux: string; quatre: string }> = {
  lettres: { nom: 'Le Calame', deux: '+12 % d’attaque', quatre: '+1 cœur' },
  nombres: { nom: 'L’Abaque', deux: '+12 % d’attaque', quatre: '+20 % de coup critique' },
  nature: { nom: 'L’Herbier', deux: '+12 % d’attaque', quatre: '+25 % de récolte' },
  monde: { nom: 'L’Atlas', deux: '+12 % d’attaque', quatre: '+15 % d’attaque en plus' },
  langues: { nom: 'Babel', deux: '+12 % d’attaque', quatre: 'Le super se charge en 2 bonnes réponses' },
  arts: { nom: 'Les Lauriers', deux: '+12 % d’attaque', quatre: 'La première erreur ne coûte pas de cœur' },
}

export function nomRelique(r: Pick<Relique, 'serie' | 'emplacement'>): string {
  const serie = SERIES[r.serie].nom.replace(/^(Le |La |Les |L’)/, '')
  const de = /^[AEIOUH]/.test(serie) ? 'de l’' : r.serie === 'arts' ? 'des ' : r.serie === 'langues' ? 'de ' : 'du '
  return `${NOMS_EMPLACEMENTS[r.emplacement]} ${de}${serie}`
}

export function niveauMax(rarete: Rarete): number {
  return (rarete - 2) * BAREME_RELIQUES.niveauxParEtoile
}

/** MIROIR de `relique_valeur_principale` (627). */
export function valeurPrincipale(stat: Stat, rarete: number, niveau: number): number {
  switch (stat) {
    case 'atq':
      return 60 + 20 * (rarete - 3) + 15 * niveau
    case 'crit':
      return 30 + 10 * (rarete - 3) + 8 * niveau
    case 'super':
      return 80 + 20 * (rarete - 3) + 20 * niveau
    case 'recolte':
      return 50 + 20 * (rarete - 3) + 15 * niveau
    case 'pv':
      return 1 + (rarete === 5 ? 1 : 0) + Math.floor(niveau / 4)
  }
}

/** La poussière que coûte le passage au niveau suivant. */
export function coutRenfort(r: Pick<Relique, 'rarete' | 'niveau'>): number {
  return BAREME_RELIQUES.renfortBase * (r.niveau + 1) * (r.rarete - 2)
}

/** La poussière que rend une relique recyclée (miroir de `relique_recycler`). */
export function poussiereRecyclage(r: Pick<Relique, 'rarete' | 'niveau'>): number {
  const investi = (BAREME_RELIQUES.renfortBase * r.niveau * (r.niveau + 1)) / 2 * (r.rarete - 2)
  return (
    BAREME_RELIQUES.recyclageBase * (r.rarete - 2) * (r.rarete - 2) +
    Math.floor((BAREME_RELIQUES.recyclageRenduPourCent * investi) / 100)
  )
}

/** « 12 % », « 7,5 % », « +¼ cœur » : une valeur de statistique, lisible. */
export function libelleValeur(stat: Stat, valeur: number): string {
  if (stat === 'pv') {
    const entiers = Math.floor(valeur / 4)
    const quarts = valeur % 4
    const fraction = ['', '¼', '½', '¾'][quarts]
    return `+${entiers > 0 ? entiers : ''}${fraction} cœur${valeur > 4 ? 's' : ''}`.replace('+ ', '+')
  }
  const pc = valeur / 10
  return `+${Number.isInteger(pc) ? pc : pc.toFixed(1).replace('.', ',')} %`
}

function estFamille(s: unknown): s is Famille {
  return typeof s === 'string' && (FAMILLES as readonly string[]).includes(s)
}
function estStat(s: unknown): s is Stat {
  return typeof s === 'string' && (STATS as readonly string[]).includes(s)
}

/** Revalide une relique rendue par la base ; null si elle est illisible. */
export function normaliserRelique(raw: unknown): Relique | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const rarete = Number(o.rarete)
  if (typeof o.id !== 'string' || !estFamille(o.serie) || !estStat(o.principale)) return null
  if (!(EMPLACEMENTS as readonly string[]).includes(String(o.emplacement))) return null
  if (rarete !== 3 && rarete !== 4 && rarete !== 5) return null
  const sous = Array.isArray(o.sous)
    ? o.sous.flatMap((s) => {
        const x = s as Record<string, unknown> | null
        const v = Math.floor(Number(x?.valeur))
        return x && estStat(x.stat) && Number.isFinite(v) && v > 0 ? [{ stat: x.stat, valeur: v }] : []
      })
    : []
  return {
    id: o.id,
    serie: o.serie,
    emplacement: o.emplacement as Emplacement,
    rarete,
    niveau: Math.max(0, Math.min(niveauMax(rarete), Math.floor(Number(o.niveau) || 0))),
    principale: o.principale,
    sous,
    heros: typeof o.heros === 'string' && o.heros ? o.heros : null,
  }
}

export function normaliserReliques(raw: unknown): Relique[] {
  return Array.isArray(raw) ? raw.flatMap((r) => normaliserRelique(r) ?? []) : []
}

/** Les bonus de série actifs pour un jeu de reliques portées. */
export type BonusSerie = { serie: Famille; pieces: number; deux: boolean; quatre: boolean }

export function bonusDeSeries(portees: readonly Relique[]): BonusSerie[] {
  return FAMILLES.flatMap((serie) => {
    const pieces = portees.filter((r) => r.serie === serie).length
    return pieces >= 2 ? [{ serie, pieces, deux: true, quatre: pieces >= 4 }] : []
  })
}

/** La somme de ce que donnent les reliques portées, bonus de série compris. */
export type TotalReliques = {
  atq: number
  crit: number
  super: number
  recolte: number
  pv: number
  /** Babel ×4 : le super se charge en deux bonnes réponses. */
  superRapide: boolean
  /** Lauriers ×4 : la première erreur du combat ne coûte pas de cœur. */
  premiereErreurOfferte: boolean
}

export function totalReliques(portees: readonly Relique[]): TotalReliques {
  const t: TotalReliques = { atq: 0, crit: 0, super: 0, recolte: 0, pv: 0, superRapide: false, premiereErreurOfferte: false }
  for (const r of portees) {
    t[r.principale] += valeurPrincipale(r.principale, r.rarete, r.niveau)
    for (const s of r.sous) t[s.stat] += s.valeur
  }
  for (const b of bonusDeSeries(portees)) {
    t.atq += 120
    if (!b.quatre) continue
    if (b.serie === 'lettres') t.pv += 4
    if (b.serie === 'nombres') t.crit += 200
    if (b.serie === 'nature') t.recolte += 250
    if (b.serie === 'monde') t.atq += 150
    if (b.serie === 'langues') t.superRapide = true
    if (b.serie === 'arts') t.premiereErreurOfferte = true
  }
  return t
}

/** Le coût de la forge d'une relique de cette série. */
export function coutForge(serie: Famille): Record<string, number> {
  return { [`ess_${serie}_3`]: BAREME_RELIQUES.forgeEssences, fleur_edelweiss: BAREME_RELIQUES.forgeFleurs }
}

/** L'image d'une relique : une par emplacement, la série se lit à sa teinte. */
export function imageRelique(emplacement: Emplacement): string {
  return `/images/profondeur/relique-${emplacement}.webp`
}

export function matieresDeLaSerie(serie: Famille): string {
  return INFOS_FAMILLES[serie].matieres
}
