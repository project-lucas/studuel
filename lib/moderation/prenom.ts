// -----------------------------------------------------------------------------
// LE FILTRE DU PRÉNOM (20/11/2026, règle 1.2 de l'App Store) — sans pseudo,
// c'est le prénom (`profiles.full_name`) que les autres joueurs voient en
// ligue, chez les amis et en duel. Il passe donc par le même filtre que le
// pseudo (lib/moderation/pseudo.ts), CÔTÉ SERVEUR, là où l'élève l'écrit :
// l'inscription (app/login/actions.ts, app/bienvenue/actions.ts).
//
// Une seule différence : « Marcel » est réservé comme pseudo (c'est le
// professeur de l'app) mais c'est aussi un vrai prénom, comme Marcelle ou
// Marcelin. Un mot du nom qui commence par « marcel » est donc mis de côté
// avant le contrôle ; le reste (« Marcel Officiel ») est jugé comme un pseudo.
// -----------------------------------------------------------------------------

import { AUTRES_PRENOM, MESSAGE_ALPHABET, canoniser, horsAlphabet } from './alphabet'
import { motsDuPseudo, refusMots, type RefusPseudo } from './pseudo'

/** Pourquoi un prénom (et nom) est refusé, ou null s'il passe. Vide = accepté. */
export function refusPrenom(nom: string): RefusPseudo | null {
  const canon = canoniser(nom)
  return refusMotsPrenom(canon) ?? (horsAlphabet(canon, AUTRES_PRENOM) ? 'alphabet' : null)
}

function refusMotsPrenom(nom: string): RefusPseudo | null {
  const refus = refusMots(nom)
  if (refus !== 'usurpation') return refus
  const sansMarcel = motsDuPseudo(nom).filter((mot) => !mot.startsWith('marcel'))
  return sansMarcel.length === 0 ? null : refusMots(sansMarcel.join(' '))
}

/**
 * Le prénom tel qu'on l'enregistre : forme canonique (NFKC), sans espaces
 * autour. Écriture latine seulement, sans chiffres (lib/moderation/alphabet.ts,
 * et le déclencheur de la migration 621 qui nettoie ce qui lui arrive).
 */
export function canoniserPrenom(nom: string): string {
  return canoniser(nom)
}

const MESSAGES: Record<RefusPseudo, { tu: string; vous: string }> = {
  choquant: {
    tu: 'Ce prénom ne passe pas : écris le tien, les autres joueurs le verront.',
    vous: 'Ce nom ne passe pas : merci d’indiquer le vôtre.',
  },
  usurpation: {
    tu: 'Ce nom est réservé à l’équipe de Studuel. Écris ton vrai prénom !',
    vous: 'Ce nom est réservé à l’équipe de Studuel. Merci d’indiquer le vôtre.',
  },
  alphabet: {
    tu: `${MESSAGE_ALPHABET} Pas de chiffres ni de signes dans ton prénom.`,
    vous: 'Merci d’utiliser seulement des lettres de notre alphabet, sans chiffres ni signes.',
  },
}

/** Le message à montrer, tutoyé pour un élève, vouvoyé pour un parent. */
export function messageRefusPrenom(refus: RefusPseudo, vouvoie = false): string {
  return MESSAGES[refus][vouvoie ? 'vous' : 'tu']
}
