// LE CONCOURS DES ÉTABLISSEMENTS (30/11/2026, migration 654) : la lecture
// pure de `etablissement_concours()` et les phrases de l'écran. Rien ici ne
// touche Supabase : la route GET /api/classement-etablissement relaie la RPC.

import { isSchoolLevel, type SchoolLevel } from '@/lib/clan'

export type EleveConcours = { prenom: string; xp: number; rang: number; moi: boolean }
export type EcoleConcours = {
  nom: string
  ville: string | null
  xp: number
  eleves: number
  actifs: number
  rang: number
  moi: boolean
}

export type Concours = {
  niveau: SchoolLevel
  /** Le lundi de la semaine du concours (YYYY-MM-DD, UTC). */
  semaine: string
  ecole: { id: string; nom: string; ville: string | null } | null
  elevesTotal: number
  monRang: number | null
  monXp: number
  eleves: EleveConcours[]
  ecolesTotal: number
  monEcoleRang: number | null
  ecoles: EcoleConcours[]
}

const nombre = (v: unknown, defaut = 0): number => {
  const n = Number(v)
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : defaut
}
const texte = (v: unknown): string | null => (typeof v === 'string' && v.trim().length > 0 ? v.trim() : null)
const rangOuNul = (v: unknown): number | null => {
  const n = Number(v)
  return v !== null && v !== undefined && Number.isFinite(n) && n > 0 ? Math.floor(n) : null
}

/** Lit la réponse de la RPC, sans jamais lever : null si elle est illisible. */
export function lireConcours(brut: unknown): Concours | null {
  if (!brut || typeof brut !== 'object') return null
  const r = brut as Record<string, unknown>
  const niveau = isSchoolLevel(r.niveau) ? r.niveau : 'college'
  const e = r.ecole as Record<string, unknown> | null | undefined
  const ecole = e && typeof e === 'object' && texte(e.id) && texte(e.nom)
    ? { id: String(e.id), nom: String(texte(e.nom)), ville: texte(e.ville) }
    : null
  const eleves = (Array.isArray(r.eleves) ? r.eleves : []).flatMap((x): EleveConcours[] => {
    if (!x || typeof x !== 'object') return []
    const o = x as Record<string, unknown>
    const rang = rangOuNul(o.rang)
    return rang ? [{ prenom: texte(o.prenom) ?? 'Élève', xp: nombre(o.xp), rang, moi: o.moi === true }] : []
  })
  const ecoles = (Array.isArray(r.ecoles) ? r.ecoles : []).flatMap((x): EcoleConcours[] => {
    if (!x || typeof x !== 'object') return []
    const o = x as Record<string, unknown>
    const rang = rangOuNul(o.rang)
    const nom = texte(o.nom)
    return rang && nom
      ? [{ nom, ville: texte(o.ville), xp: nombre(o.xp), eleves: nombre(o.eleves), actifs: nombre(o.actifs), rang, moi: o.moi === true }]
      : []
  })
  return {
    niveau,
    semaine: texte(r.semaine) ?? '',
    ecole,
    elevesTotal: nombre(r.eleves_total),
    monRang: rangOuNul(r.mon_rang),
    monXp: nombre(r.mon_xp),
    eleves: eleves.sort((a, b) => a.rang - b.rang),
    ecolesTotal: nombre(r.ecoles_total),
    monEcoleRang: rangOuNul(r.mon_ecole_rang),
    ecoles: ecoles.sort((a, b) => a.rang - b.rang),
  }
}

/** « 1er », « 2e »… */
export function rangFr(n: number): string {
  return n === 1 ? '1er' : `${n}e`
}

/** La phrase de tête : où en est mon établissement dans le concours. */
export function phraseEcole(c: Concours): string {
  if (!c.ecole || c.monEcoleRang === null) return ''
  if (c.ecolesTotal <= 1) return 'Ton établissement est le premier inscrit : invite tes camarades !'
  if (c.monEcoleRang === 1) return `Ton établissement mène le concours sur ${c.ecolesTotal}.`
  const devant = c.ecoles.find((e) => e.rang === c.monEcoleRang! - 1)
  const moi = c.ecoles.find((e) => e.moi)
  if (devant && moi) {
    const ecart = devant.xp - moi.xp
    if (ecart > 0) return `${rangFr(c.monEcoleRang)} sur ${c.ecolesTotal} · ${ecart} XP pour passer devant ${devant.nom}.`
  }
  return `${rangFr(c.monEcoleRang)} sur ${c.ecolesTotal} établissements cette semaine.`
}

/** Le temps qu'il reste avant lundi 00:00 UTC (« 3 j », « 5 h »). */
export function finDuConcours(semaine: string, maintenant: Date): string {
  const lundi = Date.parse(`${semaine}T00:00:00Z`)
  if (!Number.isFinite(lundi)) return ''
  const reste = lundi + 7 * 86_400_000 - maintenant.getTime()
  if (reste <= 0) return 'se termine'
  const heures = Math.ceil(reste / 3_600_000)
  return heures >= 48 ? `encore ${Math.floor(heures / 24)} j` : `encore ${heures} h`
}
