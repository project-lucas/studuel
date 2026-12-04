'use server'

import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { normaliserResultat, type ResultatAction } from '@/lib/profondeur/messages'
import { isHerosKey } from '@/lib/heros/eleves'
import { FAMILLES } from '@/lib/profondeur/objets'

// LA PROFONDEUR — les gestes de l'Atelier, du jardin, de la Tour, des quêtes
// de la semaine, du carnet de saison et du Proviseur du mois (626 → 629).
//
// Le client ne déclare qu'une INTENTION (« nourris ce héros de 3 plumes ») :
// chaque RPC revérifie tout (sac, plafonds, délais) et répond `{ ok, raison }`.
// Une base où la migration dort répond « bientôt », jamais une erreur.

const BIENTOT: ResultatAction = { ok: false, raison: 'bientot' }
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

async function appeler(fn: string, args: Record<string, unknown>): Promise<ResultatAction> {
  const user = await getCurrentUser()
  if (!user) return { ok: false, raison: 'anonyme' }
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.rpc(fn, args)
    if (error) return BIENTOT
    return normaliserResultat(data)
  } catch {
    return BIENTOT
  }
}

function entier(n: unknown, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.floor(Number(n) || min)))
}

function objet(id: unknown): string {
  return typeof id === 'string' ? id.slice(0, 40) : ''
}

// ------------------------------------------------------------------ héros

export async function nourrirHeros(heros: string, essence: string, quantite: number): Promise<ResultatAction> {
  if (!isHerosKey(heros)) return { ok: false, raison: 'heros' }
  return appeler('heros_nourrir', { p_heros: heros, p_objet: objet(essence), p_quantite: entier(quantite, 1, 999) })
}

export async function eleverHeros(heros: string): Promise<ResultatAction> {
  if (!isHerosKey(heros)) return { ok: false, raison: 'heros' }
  return appeler('heros_elever', { p_heros: heros })
}

export async function monterTalent(heros: string): Promise<ResultatAction> {
  if (!isHerosKey(heros)) return { ok: false, raison: 'heros' }
  return appeler('heros_talent_monter', { p_heros: heros })
}

// ---------------------------------------------------------------- reliques

/** `heros` null : la relique retourne au sac. */
export async function equiperRelique(relique: string, heros: string | null): Promise<ResultatAction> {
  if (!UUID.test(relique)) return { ok: false, raison: 'relique' }
  if (heros !== null && !isHerosKey(heros)) return { ok: false, raison: 'heros' }
  return appeler('relique_equiper', { p_relique: relique, p_heros: heros })
}

export async function renforcerRelique(relique: string): Promise<ResultatAction> {
  if (!UUID.test(relique)) return { ok: false, raison: 'relique' }
  return appeler('relique_renforcer', { p_relique: relique })
}

export async function recyclerReliques(reliques: string[]): Promise<ResultatAction> {
  const ids = (Array.isArray(reliques) ? reliques : []).filter((r) => UUID.test(r)).slice(0, 200)
  if (ids.length === 0) return { ok: false, raison: 'relique' }
  return appeler('relique_recycler', { p_reliques: ids })
}

export async function forgerRelique(serie: string): Promise<ResultatAction> {
  if (!(FAMILLES as readonly string[]).includes(serie)) return { ok: false, raison: 'serie' }
  return appeler('relique_forger', { p_serie: serie })
}

// --------------------------------------------------------------------- sac

export async function fusionner(essence: string, fois: number): Promise<ResultatAction> {
  return appeler('sac_fusionner', { p_objet: objet(essence), p_fois: entier(fois, 1, 99) })
}

export async function transmuter(de: string, vers: string, fois: number): Promise<ResultatAction> {
  return appeler('sac_transmuter', { p_de: objet(de), p_vers: objet(vers), p_fois: entier(fois, 1, 99) })
}

// ------------------------------------------------------------------ jardin

export async function planter(parcelle: number): Promise<ResultatAction> {
  return appeler('jardin_planter', { p_parcelle: entier(parcelle, 1, 4) })
}

export async function cueillir(parcelle: number): Promise<ResultatAction> {
  return appeler('jardin_cueillir', { p_parcelle: entier(parcelle, 1, 4) })
}

// -------------------------------------------------------------------- tour

export async function validerEtage(etage: number, etoiles: number): Promise<ResultatAction> {
  return appeler('tour_valider', { p_etage: entier(etage, 1, 12), p_etoiles: entier(etoiles, 1, 3) })
}

/** La matière de la Tour pour le mois (656) ; le second choix remet la Tour à l'étage 1. */
export async function choisirMatiereTour(slug: string): Promise<ResultatAction> {
  const propre = typeof slug === 'string' && /^[a-z0-9-]{1,64}$/.test(slug) ? slug : ''
  if (!propre) return { ok: false, raison: 'matiere' }
  return appeler('tour_matiere_choisir', { p_matiere: propre })
}

/** Le coffre d'un palier parfait (656) : une relique et 5 gemmes. */
export async function ouvrirCoffreTour(palier: number): Promise<ResultatAction> {
  return appeler('tour_coffre_ouvrir', { p_palier: entier(palier, 1, 3) })
}

// ------------------------------------------------------------ défi du jour

export async function validerDefiJour(etoiles: number, erreurs: number): Promise<ResultatAction> {
  return appeler('defi_jour_valider', { p_etoiles: entier(etoiles, 1, 3), p_erreurs: entier(erreurs, 0, 99) })
}

// ------------------------------------------------------------------ saison

export async function reclamerQueteHebdo(id: string): Promise<ResultatAction> {
  return appeler('quete_hebdo_reclamer', { p_id: objet(id) })
}

export async function reclamerPalierSaison(palier: number, voie: 'libre' | 'plus'): Promise<ResultatAction> {
  return appeler('carnet_saison_reclamer', { p_palier: entier(palier, 1, 30), p_voie: voie === 'plus' ? 'plus' : 'libre' })
}

export async function reclamerButinRaid(palier: number): Promise<ResultatAction> {
  return appeler('raid_reclamer', { p_palier: entier(palier, 1, 4) })
}
