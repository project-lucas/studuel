// L'ÉVOLUTION DU HÉROS — LE FAMILIER (13/11/2026, docs/CADRAGE-EVOLUTION-HEROS.md § 5).
// Un œuf au premier jour ; il éclot au 3e jour de série, puis grandit jusqu'à
// sa forme adulte à 30 jours. Le stade se lit sur la MEILLEURE série atteinte :
// une série cassée ne le fait jamais reculer. Sans série en cours, il
// s'ENDORT (jamais il ne meurt) ; l'œuf, lui, attend.

export type EspeceFamilier = 'braise' | 'hibou' | 'renard'
export type StadeFamilier = 'oeuf' | 'bebe' | 'jeune' | 'adulte'

export const ESPECES: readonly { cle: EspeceFamilier; nom: string; dit: string }[] = [
  { cle: 'braise', nom: 'Braise', dit: 'un petit dragon de feu' },
  { cle: 'hibou', nom: 'Plume', dit: 'une chouette des étoiles' },
  { cle: 'renard', nom: 'Givre', dit: 'un renard des neiges' },
]

/** Jours de série (meilleure atteinte) où chaque stade commence. */
export const SEUILS_FAMILIER: readonly { stade: StadeFamilier; jours: number; nom: string }[] = [
  { stade: 'oeuf', jours: 0, nom: 'Œuf' },
  { stade: 'bebe', jours: 3, nom: 'Bébé' },
  { stade: 'jeune', jours: 10, nom: 'Jeune' },
  { stade: 'adulte', jours: 30, nom: 'Adulte' },
]

export type EtatFamilier = {
  stade: StadeFamilier
  /** Il dort : plus de série en cours, mais il est déjà éclos. */
  endormi: boolean
  /** Le stade suivant et les jours de série qui manquent (sur la meilleure série). */
  prochain: { stade: StadeFamilier; nom: string; jours: number } | null
}

function jours(n: number): number {
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0
}

export function stadeFamilier(meilleureSerie: number): StadeFamilier {
  const m = jours(meilleureSerie)
  let s: StadeFamilier = 'oeuf'
  for (const seuil of SEUILS_FAMILIER) if (m >= seuil.jours) s = seuil.stade
  return s
}

export function etatFamilier(meilleureSerie: number, serieActuelle: number): EtatFamilier {
  // La série en cours compte aussi : la meilleure ne peut pas être plus petite.
  const meilleure = Math.max(jours(meilleureSerie), jours(serieActuelle))
  const stade = stadeFamilier(meilleure)
  const suivant = SEUILS_FAMILIER.find((s) => s.jours > meilleure)
  return {
    stade,
    endormi: stade !== 'oeuf' && jours(serieActuelle) === 0,
    prochain: suivant ? { stade: suivant.stade, nom: suivant.nom, jours: suivant.jours - meilleure } : null,
  }
}

/** La phrase sous le familier. */
export function phraseFamilier(etat: EtatFamilier, nom: string): string {
  if (etat.stade === 'oeuf') {
    const j = etat.prochain?.jours ?? 0
    return j <= 1 ? 'Ton œuf éclot demain si tu reviens' : `Ton œuf éclot dans ${j} jours de série`
  }
  if (etat.endormi) return `${nom} dort. Reviens réviser pour le réveiller`
  if (!etat.prochain) return `${nom} a atteint sa forme adulte`
  return `${nom} grandit encore dans ${etat.prochain.jours} jour${etat.prochain.jours > 1 ? 's' : ''}`
}

export function imageFamilier(espece: EspeceFamilier, stade: StadeFamilier): string {
  return `/images/evolution/${espece}-${stade}.webp`
}
