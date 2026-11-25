// LA PROFONDEUR — LES QUÊTES DE LA SEMAINE, LE CARNET DE SAISON, LE PROVISEUR
// DU MOIS (25/11/2026, migration 629).
//
// LES QUÊTES DE LA SEMAINE : sept quêtes à gros compteur, comptées par le
// serveur, du lundi au dimanche ; six réclamées ouvrent le prix de la semaine.
// LE CARNET DE SAISON : un mois = une saison, 30 paliers de 140 points, deux
// voies (libre, Studuel+). Les points se DÉRIVENT de ce qui est fait.
// LE PROVISEUR DU MOIS : 12 000 points de vie qu'entame chaque geste du mois ;
// un butin à 25, 50, 75 et 100 %.
//
// Rien à voir avec l'ancien Pass de `lib/saison.ts` (207, sans porte depuis le
// 17/09/2026) : ce carnet-ci paie en matériaux et en reliques.
//
// Module PUR : miroirs d'affichage de la 629 (le test relit le SQL).

import { FAMILLES, idEssence } from './objets'

// ------------------------------------------------- les quêtes de la semaine

export type QueteHebdoId =
  | 'h_quiz'
  | 'h_duels'
  | 'h_jeux'
  | 'h_gardiens'
  | 'h_recolte'
  | 'h_jardin'
  | 'h_tour'
  | 'h_tout'

export type QueteHebdoModele = {
  id: QueteHebdoId
  titre: string
  cible: number
  xp: number
  objet: string
  quantite: number
  /** Où aller pour l'avancer. */
  lien: string
}

/** MIROIR de `quetes_hebdo_catalogue()` (629). */
export const QUETES_HEBDO: readonly QueteHebdoModele[] = [
  { id: 'h_quiz', titre: 'Finir 15 quiz', cible: 15, xp: 40, objet: 'poussiere', quantite: 30, lien: '/reviser' },
  { id: 'h_duels', titre: 'Jouer 8 duels', cible: 8, xp: 40, objet: 'insigne_1', quantite: 1, lien: '/defi' },
  { id: 'h_jeux', titre: 'Jouer 6 parties de jeux', cible: 6, xp: 30, objet: 'fleur_lys', quantite: 2, lien: '/defi' },
  { id: 'h_gardiens', titre: 'Vaincre 2 gardiens', cible: 2, xp: 60, objet: 'insigne_2', quantite: 1, lien: '/defi' },
  { id: 'h_recolte', titre: 'Récolter 40 essences', cible: 40, xp: 30, objet: 'fleur_campanule', quantite: 2, lien: '/reviser' },
  { id: 'h_jardin', titre: 'Cueillir 6 fois au jardin', cible: 6, xp: 30, objet: 'poussiere', quantite: 30, lien: '/atelier?onglet=jardin' },
  { id: 'h_tour', titre: 'Gagner 3 étoiles dans la Tour', cible: 3, xp: 50, objet: 'fleur_edelweiss', quantite: 2, lien: '/tour' },
  { id: 'h_tout', titre: 'Boucler 6 défis de la semaine', cible: 6, xp: 0, objet: 'relique_4', quantite: 1, lien: '/saison' },
]

export type QueteHebdo = QueteHebdoModele & { fait: number; reclamee: boolean; finie: boolean }

export type EtatQuetesHebdo = { lundi: string; quetes: QueteHebdo[] }

export function normaliserQuetesHebdo(raw: unknown): EtatQuetesHebdo | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o.lundi !== 'string' || !Array.isArray(o.quetes)) return null
  const lignes = o.quetes as Record<string, unknown>[]
  return {
    lundi: o.lundi,
    quetes: QUETES_HEBDO.map((m) => {
      const l = lignes.find((x) => x?.id === m.id)
      const fait = Math.max(0, Math.min(m.cible, Math.floor(Number(l?.fait) || 0)))
      return { ...m, fait, reclamee: l?.reclamee === true, finie: fait >= m.cible }
    }),
  }
}

/** Les quêtes finies et pas encore réclamées : la pastille de l'entrée. */
export function quetesAReclamer(etat: EtatQuetesHebdo | null): number {
  return etat ? etat.quetes.filter((q) => q.finie && !q.reclamee).length : 0
}

/** Jours avant lundi prochain (aujourd'hui compris). `jour` et `lundi` = 'AAAA-MM-JJ'. */
export function joursAvantLundi(lundi: string, jour: string): number {
  const ecart = Math.round((Date.parse(`${jour}T00:00:00Z`) - Date.parse(`${lundi}T00:00:00Z`)) / 86400000)
  return Number.isFinite(ecart) ? Math.max(1, 7 - ecart) : 7
}

// ------------------------------------------------------ le carnet de saison

/** MIROIR de `carnet_saison_bareme()` (629). */
export const BAREME_SAISON = {
  paliers: 30,
  pointsParPalier: 140,
  pointsJour: 60,
  pointsQueteHebdo: 150,
  pointsEtoileTour: 40,
} as const

export type Voie = 'libre' | 'plus'

export type Recompense =
  | { type: 'objet'; objet: string; quantite: number }
  | { type: 'relique'; rarete: 4 | 5 }
  | { type: 'gemmes'; gemmes: number }

/** MIROIR de `carnet_saison_recompense()` (629), relu palier par palier par le test. */
export function recompenseDuPalier(palier: number, voie: Voie): Recompense | null {
  if (palier < 1 || palier > BAREME_SAISON.paliers) return null
  const objet = (o: string, quantite: number): Recompense => ({ type: 'objet', objet: o, quantite })
  const famille = FAMILLES[palier % 6]
  if (voie === 'libre') {
    if (palier % 10 === 0) return { type: 'relique', rarete: palier === 30 ? 5 : 4 }
    if (palier % 5 === 0) return { type: 'gemmes', gemmes: 5 }
    if (palier % 4 === 0) return objet('poussiere', 40)
    if (palier % 4 === 1) return objet(idEssence(famille, 1), 4)
    if (palier % 4 === 2) return objet(['fleur_lys', 'fleur_campanule', 'fleur_edelweiss'][palier % 3], 2)
    return objet(palier > 15 ? 'insigne_2' : 'insigne_1', 1)
  }
  if (palier % 10 === 0) return { type: 'relique', rarete: palier === 10 ? 4 : 5 }
  if (palier % 5 === 0) return objet(idEssence(famille, 3), 2)
  if (palier % 4 === 0) return objet('poussiere', 80)
  if (palier % 4 === 1) return objet(idEssence(famille, 2), 2)
  if (palier % 4 === 2) return palier % 8 === 2 ? objet('fleur_givre', 1) : objet('fleur_edelweiss', 2)
  return objet(palier > 15 ? 'insigne_3' : 'insigne_2', 1)
}

export type EtatSaison = {
  /** 'AAAA-MM'. */
  saison: string
  points: number
  abonne: boolean
  reclames: { palier: number; voie: Voie }[]
}

export function normaliserSaison(raw: unknown): EtatSaison | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o.saison !== 'string') return null
  const reclames = Array.isArray(o.reclames)
    ? (o.reclames as Record<string, unknown>[]).flatMap((r) => {
        const palier = Math.floor(Number(r?.palier))
        return palier >= 1 && (r?.voie === 'libre' || r?.voie === 'plus') ? [{ palier, voie: r.voie as Voie }] : []
      })
    : []
  return { saison: o.saison, points: Math.max(0, Math.floor(Number(o.points) || 0)), abonne: o.abonne === true, reclames }
}

/** Le palier atteint (0 → 30) avec ces points. */
export function palierAtteint(points: number): number {
  return Math.max(0, Math.min(BAREME_SAISON.paliers, Math.floor(points / BAREME_SAISON.pointsParPalier)))
}

/** Les points dans le palier en cours, sur 140 (140 / 140 au sommet). */
export function pointsDansLePalier(points: number): number {
  return palierAtteint(points) >= BAREME_SAISON.paliers
    ? BAREME_SAISON.pointsParPalier
    : points % BAREME_SAISON.pointsParPalier
}

export type StatutPalier = 'reclame' | 'a_reclamer' | 'verrouille' | 'a_venir'

export type CasePalier = {
  palier: number
  voie: Voie
  recompense: Recompense
  statut: StatutPalier
}

/** La piste : pour chaque palier, ses deux cases et où elles en sont. */
export function piste(etat: EtatSaison): { palier: number; libre: CasePalier; plus: CasePalier }[] {
  const atteint = palierAtteint(etat.points)
  const fait = (palier: number, voie: Voie) => etat.reclames.some((r) => r.palier === palier && r.voie === voie)
  const caseDe = (palier: number, voie: Voie): CasePalier => ({
    palier,
    voie,
    recompense: recompenseDuPalier(palier, voie)!,
    statut: fait(palier, voie)
      ? 'reclame'
      : palier > atteint
        ? 'a_venir'
        : voie === 'plus' && !etat.abonne
          ? 'verrouille'
          : 'a_reclamer',
  })
  return Array.from({ length: BAREME_SAISON.paliers }, (_, i) => ({
    palier: i + 1,
    libre: caseDe(i + 1, 'libre'),
    plus: caseDe(i + 1, 'plus'),
  }))
}

export function casesAReclamer(etat: EtatSaison | null): number {
  if (!etat) return 0
  return piste(etat).reduce(
    (n, p) => n + (p.libre.statut === 'a_reclamer' ? 1 : 0) + (p.plus.statut === 'a_reclamer' ? 1 : 0),
    0,
  )
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

/** « Saison de novembre » : le nom lisible d'une saison 'AAAA-MM'. */
export function nomDeLaSaison(saison: string): string {
  const m = Number(saison.slice(5, 7))
  const mois = MOIS[m - 1]
  if (!mois) return 'Saison'
  return `Saison ${/^[aeiouyéèêô]/.test(mois) ? 'd’' : 'de '}${mois}`
}

// ----------------------------------------------------- le Proviseur du mois

/** MIROIR de `raid_bareme()` (629). */
export const BAREME_RAID = {
  pv: 12000,
  degatsRang: 200,
  degatsEtoile: 150,
  degatsQuete: 100,
  degatsJour: 50,
  paliers: 4,
} as const

/** MIROIR de `raid_butin()` (629) : le butin des paliers 1 (25 %) à 4 (100 %). */
export const BUTIN_RAID: readonly (readonly Recompense[])[] = [
  [
    { type: 'objet', objet: 'poussiere', quantite: 100 },
    { type: 'objet', objet: 'insigne_1', quantite: 3 },
  ],
  [
    { type: 'relique', rarete: 4 },
    { type: 'objet', objet: 'fleur_edelweiss', quantite: 3 },
  ],
  [
    { type: 'objet', objet: 'insigne_3', quantite: 2 },
    { type: 'objet', objet: 'fleur_givre', quantite: 2 },
  ],
  [
    { type: 'relique', rarete: 5 },
    { type: 'gemmes', gemmes: 10 },
  ],
]

export type EtatRaid = {
  mois: string
  degats: number
  pv: number
  reclames: number[]
  gestes: { jours: number; quetes: number; etoiles: number; rangs: number }
}

export function normaliserRaid(raw: unknown): EtatRaid | null {
  const o = raw as Record<string, unknown> | null
  if (!o || typeof o.mois !== 'string') return null
  const g = (o.gestes ?? {}) as Record<string, unknown>
  const n = (v: unknown) => Math.max(0, Math.floor(Number(v) || 0))
  const pv = n(o.pv) || BAREME_RAID.pv
  return {
    mois: o.mois,
    degats: Math.min(pv, n(o.degats)),
    pv,
    reclames: Array.isArray(o.reclames) ? o.reclames.map((p) => n(p)).filter((p) => p >= 1 && p <= 4) : [],
    gestes: { jours: n(g.jours), quetes: n(g.quetes), etoiles: n(g.etoiles), rangs: n(g.rangs) },
  }
}

/** Les quatre paliers du Proviseur : atteints, réclamés, et le seuil de chacun. */
export function paliersRaid(etat: EtatRaid): { palier: number; seuil: number; atteint: boolean; reclame: boolean }[] {
  return [1, 2, 3, 4].map((palier) => {
    const seuil = (etat.pv * palier) / BAREME_RAID.paliers
    return { palier, seuil, atteint: etat.degats >= seuil, reclame: etat.reclames.includes(palier) }
  })
}

export function butinsRaidAReclamer(etat: EtatRaid | null): number {
  return etat ? paliersRaid(etat).filter((p) => p.atteint && !p.reclame).length : 0
}

export type AmiRaid = { id: string; pseudo: string; degats: number; moi: boolean }

export function normaliserAmisRaid(raw: unknown): AmiRaid[] {
  if (!Array.isArray(raw)) return []
  return (raw as Record<string, unknown>[]).flatMap((a) =>
    a && typeof a.id === 'string'
      ? [{ id: a.id, pseudo: String(a.pseudo ?? 'Joueur'), degats: Math.max(0, Math.floor(Number(a.degats) || 0)), moi: a.moi === true }]
      : [],
  )
}

/** Une récompense telle que la base l'a versée ({objet…} | {relique: {…}} | {gemmes}). */
export function normaliserRecompenseVersee(raw: unknown): { objet?: string; quantite?: number; gemmes?: number; relique?: unknown } {
  const o = raw as Record<string, unknown> | null
  if (!o) return {}
  if (o.relique && typeof o.relique === 'object') return { relique: o.relique }
  if (Number(o.gemmes) > 0) return { gemmes: Math.floor(Number(o.gemmes)) }
  if (typeof o.objet === 'string') return { objet: o.objet, quantite: Math.max(1, Math.floor(Number(o.quantite) || 1)) }
  return {}
}
