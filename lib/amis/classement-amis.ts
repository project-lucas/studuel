import { amiDevant, nombreFr, type JoueurAmi } from '@/lib/ligue'

// -----------------------------------------------------------------------------
// LE CLASSEMENT DES AMIS, CŒUR DE L'ONGLET (refonte du 03/12/2026 — Lucas :
// « on doit absolument avoir le côté compétition entre les amis, on doit le
// voir tout de suite, qui est passé devant, qui a révisé le plus »).
//
// Deux lectures pures du classement de la semaine (`classerAmis`) :
//   · LE MOT DU RIVAL, sous ma ligne : « 32 XP pour doubler Léa » — il
//     remplace la carte du rival ;
//   · LES MOUVEMENTS depuis ma dernière visite : qui est monté, qui est
//     descendu. Le serveur ne garde pas l'histoire des rangs : l'appareil
//     retient les rangs vus (un instantané par semaine de ligue).
// -----------------------------------------------------------------------------

type Ligne = JoueurAmi & { rang: number }

/**
 * Ce qui me sépare du voisin : l'ami juste devant, ou, si je mène, mon avance
 * sur le deuxième. null sans ami, ou tant que personne n'a d'XP.
 */
export function motDuRival(lignes: readonly Ligne[]): string | null {
  const moi = lignes.find((l) => l.moi)
  if (!moi || lignes.length < 2) return null
  const devant = amiDevant(lignes)
  if (devant) {
    const ecart = devant.xp - moi.xp
    // À égalité, l'ami passe devant : il faut le DÉPASSER.
    return ecart <= 0
      ? `À égalité avec ${devant.nom} : passe devant`
      : `${nombreFr(ecart)} XP pour doubler ${devant.nom}`
  }
  const second = lignes.find((l) => l.rang === moi.rang + 1)
  if (!second || moi.xp <= 0) return null
  return `En tête, +${nombreFr(moi.xp - second.xp)} XP sur ${second.nom}`
}

export type Mouvement = 'monte' | 'descend'

/**
 * Qui a bougé depuis les rangs retenus. Un joueur que l'instantané ne connaît
 * pas (nouvel ami) n'a pas de mouvement.
 */
export function mouvementsDepuis(
  avant: Readonly<Record<string, number>> | null,
  lignes: readonly Ligne[],
): Record<string, Mouvement> {
  const mouvements: Record<string, Mouvement> = {}
  if (!avant) return mouvements
  for (const l of lignes) {
    const rangAvant = avant[l.id]
    if (typeof rangAvant !== 'number' || rangAvant === l.rang) continue
    mouvements[l.id] = l.rang < rangAvant ? 'monte' : 'descend'
  }
  return mouvements
}

/** L'instantané à retenir : les rangs d'une semaine, en texte. */
export function ecrireInstantane(semaine: string, lignes: readonly Ligne[]): string {
  return JSON.stringify({ semaine, rangs: Object.fromEntries(lignes.map((l) => [l.id, l.rang])) })
}

/**
 * L'instantané relu : les rangs retenus, s'ils sont bien de CETTE semaine
 * (un classement repart de zéro chaque lundi). null sinon, ou s'il est abîmé.
 */
export function lireInstantane(brut: string | null, semaine: string): Record<string, number> | null {
  if (!brut) return null
  try {
    const lu = JSON.parse(brut) as { semaine?: unknown; rangs?: unknown }
    if (lu.semaine !== semaine || !lu.rangs || typeof lu.rangs !== 'object') return null
    const rangs: Record<string, number> = {}
    for (const [id, rang] of Object.entries(lu.rangs as Record<string, unknown>)) {
      if (typeof rang === 'number' && Number.isFinite(rang)) rangs[id] = rang
    }
    return rangs
  } catch {
    return null
  }
}
