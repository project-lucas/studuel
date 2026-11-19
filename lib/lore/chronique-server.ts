// LA CHRONIQUE, CÔTÉ SERVEUR (19/11/2026) : ce qu'il faut savoir du joueur
// pour ouvrir les chapitres (`lib/lore/chronique.ts`), lu en UNE vague — le
// portefeuille (niveau), les jauges de gardien (victoires, 212) et les
// chapitres déjà vus (618, `ma_chronique`). Sans la 618, `disponible` est
// faux et les chapitres vus ne viennent que du navigateur.

import type { SupabaseClient } from '@supabase/supabase-js'
import { levelFromXp } from '@/lib/wallet'
import { toDayKey } from '@/lib/streak'
import { vusDepuis, type ChapitreId, type EtatJoueur } from './chronique'

export type LectureChronique = {
  etat: EtatJoueur
  vus: Set<ChapitreId>
  /** Les gardiens vaincus au moins une fois (ids de `lib/bosses`) : le grimoire. */
  gardiens: Set<string>
  /** Faux tant que la migration 618 n'est pas exécutée. */
  disponible: boolean
}

export async function lireChronique(supabase: SupabaseClient, userId: string): Promise<LectureChronique> {
  const [wallet, gardiens, vus] = await Promise.all([
    supabase.from('user_wallet').select('xp').eq('user_id', userId).maybeSingle<{ xp: number | null }>(),
    supabase.from('boss_gauges').select('boss_id').eq('user_id', userId).gt('victories', 0),
    supabase.rpc('ma_chronique'),
  ])

  const xp = Math.max(0, Number(wallet.data?.xp) || 0)
  const ids = new Set((gardiens.data ?? []).map((g: { boss_id: string }) => g.boss_id))
  if (vus.error && vus.error.code !== 'PGRST202') console.error('[chronique] chapitres vus non lus :', vus.error.message)

  return {
    etat: { niveau: levelFromXp(xp), gardiensVaincus: ids.size, aujourdhui: toDayKey(new Date()) },
    vus: vus.error ? new Set() : vusDepuis(vus.data),
    gardiens: ids,
    disponible: !vus.error,
  }
}

