import { toDayKey } from '@/lib/streak'
import { normaliserDefiJour, type DefiJour } from './defi-jour'
import { mutateurDeLaSemaine, type Mutateur } from './mutateur'
import type { SupabaseClient } from '@supabase/supabase-js'
import { familleDeLaMatiere, normaliserSac, type Sac } from './objets'
import { FORCE_NEUVE, forceDuHeros, normaliserProgres, progresDe, type ForceHeros, type ProgresHeros } from './heros'
import { normaliserReliques, type Relique } from './reliques'
import { fleursMures, normaliserJardin, normaliserRecolte, type Jardin, type Recolte } from './recolte'
import { normaliserCarnet, type CarnetChasse } from './gardiens'
import { normaliserTour, type Tour } from './tour'
import {
  butinsRaidAReclamer,
  casesAReclamer,
  quetesAReclamer,
  normaliserAmisRaid,
  normaliserQuetesHebdo,
  normaliserRaid,
  normaliserSaison,
  type AmiRaid,
  type EtatQuetesHebdo,
  type EtatRaid,
  type EtatSaison,
} from './saison'

// Accès serveur à LA PROFONDEUR (migrations 626 → 629).
//
// Même contrat que lib/quetes-semaine-server et lib/traque-server : ce module
// TOLÈRE une base où les migrations ne sont pas passées. Chaque lecture rend
// `null` (l'écran dit « bientôt »), chaque crédit échoue en silence — on ne
// fait jamais échouer une révision parce qu'une essence n'a pas pu tomber.

async function lire<T>(supabase: SupabaseClient, fn: string, normaliser: (raw: unknown) => T | null): Promise<T | null> {
  try {
    const { data, error } = await supabase.rpc(fn)
    if (error || data === null) return null
    return normaliser(data)
  } catch {
    return null
  }
}

export type Atelier = {
  sac: Sac
  heros: ProgresHeros[]
  reliques: Relique[]
  jardin: Jardin | null
  /** La clé du héros incarné (profiles.avatar.portrait), ou null. */
  actif: string | null
}

/** Le sac, les héros, les reliques et le jardin, en UNE lecture (627). */
export function lireAtelier(supabase: SupabaseClient, maintenant: number): Promise<Atelier | null> {
  return lire(supabase, 'atelier_etat', (raw) => {
    const o = raw as Record<string, unknown>
    if (!o || typeof o !== 'object') return null
    return {
      sac: normaliserSac(o.sac),
      heros: normaliserProgres(o.heros),
      reliques: normaliserReliques(o.reliques),
      jardin: normaliserJardin(o.jardin, maintenant),
      actif: typeof o.actif === 'string' && o.actif ? o.actif : null,
    }
  })
}

/** La force au combat d'un héros de l'Atelier (reliques portées comprises). */
export function forceDansLAtelier(atelier: Atelier | null, heros: string | null): ForceHeros {
  if (!atelier || !heros) return FORCE_NEUVE
  return forceDuHeros(
    progresDe(atelier.heros, heros),
    atelier.reliques.filter((r) => r.heros === heros),
  )
}

/** La force du héros INCARNÉ : ce que lisent les écrans de combat. */
export async function lireForceActive(supabase: SupabaseClient): Promise<ForceHeros> {
  const atelier = await lireAtelier(supabase, 0)
  return forceDansLAtelier(atelier, atelier?.actif ?? null)
}

export function lireCarnetChasse(supabase: SupabaseClient): Promise<CarnetChasse | null> {
  return lire(supabase, 'carnet_chasse', (raw) => normaliserCarnet(raw))
}

export function lireTour(supabase: SupabaseClient): Promise<Tour | null> {
  return lire(supabase, 'tour_etat', normaliserTour)
}

/** Le défi du jour (638) : null tant que la migration dort. */
export function lireDefiJour(supabase: SupabaseClient): Promise<DefiJour | null> {
  return lire(supabase, 'defi_jour_etat', normaliserDefiJour)
}

export function lireQuetesHebdo(supabase: SupabaseClient): Promise<EtatQuetesHebdo | null> {
  return lire(supabase, 'quetes_hebdo_etat', normaliserQuetesHebdo)
}

export function lireSaison(supabase: SupabaseClient): Promise<EtatSaison | null> {
  return lire(supabase, 'carnet_saison_etat', normaliserSaison)
}

export function lireRaid(supabase: SupabaseClient): Promise<EtatRaid | null> {
  return lire(supabase, 'raid_etat', normaliserRaid)
}

export function lireAmisRaid(supabase: SupabaseClient): Promise<AmiRaid[] | null> {
  return lire(supabase, 'raid_amis', (raw) => normaliserAmisRaid(raw))
}

/**
 * LA RÉCOLTE : crédite le travail d'une matière et rend les essences tombées
 * (null s'il n'en tombe pas, si la 626 dort ou sans session). Appelée par
 * `creditTraque` avec les mêmes points : là où la Traque avance, on récolte.
 */
export async function crediterRecolte(
  supabase: SupabaseClient,
  matiere: string | null,
  points: number,
): Promise<Recolte | null> {
  if (!matiere || points <= 0) return null
  try {
    const { data, error } = await supabase.rpc('recolte_crediter', {
      p_famille: familleDeLaMatiere(matiere),
      p_points: Math.floor(points),
    })
    if (error) return null
    return normaliserRecolte(data)
  } catch {
    return null
  }
}

/** Ce qui attend l'élève : de quoi poser les pastilles du menu de l'arène. */
export type Dus = {
  /** Défis de la semaine finis, paliers du carnet et butins du Proviseur à prendre. */
  saison: number
  /** Fleurs mûres au jardin. */
  jardin: number
}

/** Les dus, en UNE lecture (`profondeur_dus`, 629). null si la migration dort. */
export function lireDus(supabase: SupabaseClient, maintenant: number = Date.now()): Promise<Dus | null> {
  return lire(supabase, 'profondeur_dus', (raw) => {
    const o = raw as Record<string, unknown>
    if (!o || typeof o !== 'object') return null
    return {
      saison:
        quetesAReclamer(normaliserQuetesHebdo(o.quetes)) +
        casesAReclamer(normaliserSaison(o.saison)) +
        butinsRaidAReclamer(normaliserRaid(o.raid)),
      jardin: fleursMures(normaliserJardin(o.jardin, maintenant)),
    }
  })
}

/** La règle de la semaine en cours (clé de jour UTC) : la Traque et la Tour l'appliquent. */
export function mutateurDuMoment(maintenant: Date = new Date()): Mutateur {
  return mutateurDeLaSemaine(toDayKey(maintenant))
}

/** Le jour UTC en cours, pour une page serveur. */
export function jourDuMoment(maintenant: Date = new Date()): string {
  return toDayKey(maintenant)
}
