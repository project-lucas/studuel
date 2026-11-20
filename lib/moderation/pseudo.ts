// -----------------------------------------------------------------------------
// LE FILTRE DU PSEUDO (20/11/2026, règle 1.2 de l'App Store) — un pseudo est
// vu par les autres joueurs (ligue, amis, duels) : il ne doit être ni
// choquant, ni se faire passer pour l'équipe ou pour Marcel.
//
// Logique pure, appliquée CÔTÉ SERVEUR par l'action qui enregistre le pseudo
// (app/defi/profile-actions.ts). Les mots : lib/moderation/mots.ts.
//
// La comparaison est NORMALISÉE, parce qu'un élève de 13 ans essaie d'abord
// « s4l0pe », « S_A_L_O_P_E » et « saloooope » :
//   · minuscules, accents retirés ;
//   · chiffres et signes du « leet » rendus à leur lettre (0→o, 1→i, 3→e,
//     4→a, 5→s, 7→t, 8→b, @→a, $→s, !→i) ;
//   · séparateurs retirés pour la comparaison « partout » ;
//   · lettres répétées tolérées : chaque lettre du mot interdit peut être
//     doublée, triplée… (mais « Niger » n'est pas « nigger » : il faut au
//     moins autant de lettres que le mot).
// -----------------------------------------------------------------------------

import { PSEUDO_INTERDITS_MOT, PSEUDO_INTERDITS_PARTOUT, PSEUDO_USURPATIONS } from './mots'
import { AUTRES_PSEUDO, MESSAGE_ALPHABET, canoniser, horsAlphabet } from './alphabet'

/** `alphabet` : une lettre d'une autre écriture (cyrillique, grec…), un signe invisible. */
export type RefusPseudo = 'choquant' | 'usurpation' | 'alphabet'

const LEET: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '8': 'b',
  '@': 'a',
  $: 's',
  '!': 'i',
}

/**
 * Minuscules, sans accents, « leet » rendu à ses lettres. Les séparateurs
 * restent. NFKC d'abord (pleine largeur → lettres ordinaires), puis les
 * marques (\p{M}) et les signes invisibles (\p{Cf}, dont l'espace sans
 * chasse) sont retirés : ils ne doivent pas couper un mot interdit en deux.
 */
function aplatir(texte: string): string {
  return texte
    .normalize('NFKC')
    .normalize('NFD')
    .replace(/[\p{M}\p{Cf}]/gu, '')
    .toLowerCase()
    .replace(/[0134578@$!]/g, (c) => LEET[c] ?? c)
}

/** Le pseudo d'un bloc : `S_a-l 0pe` → `salope`. */
export function normaliserPseudo(pseudo: string): string {
  return aplatir(pseudo).replace(/[^a-z]/g, '')
}

/** Les mots du pseudo : séparateurs ET changements de casse (`GrosCon` → gros, con). */
export function motsDuPseudo(pseudo: string): string[] {
  return pseudo
    .normalize('NFKC')
    .normalize('NFD')
    .replace(/[\p{M}\p{Cf}]/gu, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(/[\s_-]+/)
    .map((mot) => aplatir(mot).replace(/[^a-z]/g, ''))
    .filter((mot) => mot.length > 0)
}

/** `salope` → /s+a+l+o+p+e+/ : chaque lettre peut être répétée. */
function motif(mot: string): string {
  return mot
    .replace(/[^a-z]/g, '')
    .split('')
    .map((lettre) => `${lettre}+`)
    .join('')
}

const PARTOUT = new RegExp(PSEUDO_INTERDITS_PARTOUT.map(motif).join('|'))
const MOT_ENTIER = new RegExp(`^(?:${PSEUDO_INTERDITS_MOT.map(motif).join('|')})$`)

function usurpe(bloc: string, mots: readonly string[]): boolean {
  return PSEUDO_USURPATIONS.some(({ mot, ou }) => {
    const m = motif(mot)
    if (ou === 'partout') return new RegExp(m).test(bloc)
    if (ou === 'bord') return new RegExp(`^${m}|${m}$`).test(bloc) || mots.some((x) => new RegExp(`^${m}$`).test(x))
    return bloc === mot || mots.some((x) => new RegExp(`^${m}$`).test(x))
  })
}

/** La liste de mots seule (gros mots, usurpation), sans le contrôle de l'alphabet. */
export function refusMots(texte: string): Exclude<RefusPseudo, 'alphabet'> | null {
  const bloc = normaliserPseudo(texte)
  const mots = motsDuPseudo(texte)
  if (PARTOUT.test(bloc) || MOT_ENTIER.test(bloc) || mots.some((mot) => MOT_ENTIER.test(mot))) {
    return 'choquant'
  }
  if (usurpe(bloc, mots)) return 'usurpation'
  return null
}

/**
 * Pourquoi un pseudo est refusé, ou null s'il passe. La liste de mots d'abord
 * (« s@lope » est choquant avant d'être mal écrit), puis l'alphabet : une
 * lettre cyrillique ou grecque glissée dans le pseudo le fait refuser tout
 * entier (lib/moderation/alphabet.ts).
 */
export function refusPseudo(pseudo: string): RefusPseudo | null {
  const canon = canoniser(pseudo)
  return refusMots(canon) ?? (horsAlphabet(canon, AUTRES_PSEUDO) ? 'alphabet' : null)
}

const MESSAGES: Record<RefusPseudo, string> = {
  choquant: 'Ce pseudo ne passe pas : choisis-en un qui respecte tout le monde.',
  usurpation: 'Ce pseudo est réservé à l’équipe de Studuel. Trouve-en un rien qu’à toi !',
  alphabet: MESSAGE_ALPHABET,
}

export function messageRefusPseudo(refus: RefusPseudo): string {
  return MESSAGES[refus]
}
