// -----------------------------------------------------------------------------
// SIGNALER ET BLOQUER UN JOUEUR (20/11/2026, migration 619, règle 1.2 de
// l'App Store). Les règles pures : les raisons proposées, les messages de
// retour, la lecture de la liste des joueurs bloqués. Le serveur :
// app/amis/moderation-actions.ts. L'écran : components/amis/ModerationJoueur.
// -----------------------------------------------------------------------------

export type RaisonJoueur = 'pseudo' | 'avatar' | 'comportement' | 'autre'

export const RAISONS_JOUEUR: readonly { id: RaisonJoueur; libelle: string }[] = [
  { id: 'pseudo', libelle: 'Pseudo choquant' },
  { id: 'avatar', libelle: 'Avatar choquant' },
  { id: 'comportement', libelle: 'Comportement' },
  { id: 'autre', libelle: 'Autre chose' },
]

export function estRaisonJoueur(valeur: string): valeur is RaisonJoueur {
  return RAISONS_JOUEUR.some((r) => r.id === valeur)
}

/** Le détail facultatif d'un signalement, borné comme en base. */
export const DETAIL_MAX = 500

export function nettoyerDetail(texte: string): string {
  return texte
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, DETAIL_MAX)
}

/** `absent` : la migration 619 n'est pas encore en base. */
export type CodeModeration = 'ok' | 'deja' | 'trop' | 'invalide' | 'anonyme' | 'absent' | 'panne'

const CODES: readonly CodeModeration[] = ['ok', 'deja', 'trop', 'invalide', 'anonyme', 'absent', 'panne']

export function lireCode(valeur: unknown): CodeModeration {
  return CODES.includes(valeur as CodeModeration) ? (valeur as CodeModeration) : 'panne'
}

const SIGNALEMENT: Record<CodeModeration, string> = {
  ok: 'Merci, c’est noté : l’équipe va regarder ce joueur.',
  deja: 'Tu as déjà signalé ce joueur aujourd’hui : l’équipe s’en occupe.',
  trop: 'Tu as déjà beaucoup signalé aujourd’hui : écris-nous si quelque chose ne va pas.',
  invalide: 'Ce joueur ne peut pas être signalé.',
  anonyme: 'Reconnecte-toi pour signaler ce joueur.',
  absent: 'Le signalement arrive très bientôt. En attendant, écris-nous.',
  panne: 'Impossible pour le moment. Réessaie dans un instant.',
}

export function messageSignalementJoueur(code: CodeModeration): string {
  return SIGNALEMENT[code]
}

const BLOCAGE: Record<CodeModeration, string> = {
  ok: 'C’est fait : ce joueur ne peut plus t’inviter ni te défier.',
  deja: 'Ce joueur est déjà bloqué.',
  trop: 'Ta liste de joueurs bloqués est pleine : débloques-en un dans Mon compte.',
  invalide: 'Ce joueur ne peut pas être bloqué.',
  anonyme: 'Reconnecte-toi pour bloquer ce joueur.',
  absent: 'Le blocage arrive très bientôt. En attendant, écris-nous.',
  panne: 'Impossible pour le moment. Réessaie dans un instant.',
}

export function messageBlocage(code: CodeModeration): string {
  return BLOCAGE[code]
}

export type JoueurBloque = { id: string; nom: string; pseudo: string | null }

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function estIdJoueur(valeur: unknown): valeur is string {
  return typeof valeur === 'string' && UUID.test(valeur)
}

/** La réponse de `mes_blocages()` : tout ce qui n'a pas la bonne forme est écarté. */
export function lireBloques(brut: unknown): JoueurBloque[] {
  if (!Array.isArray(brut)) return []
  return brut.flatMap((x): JoueurBloque[] => {
    if (!x || typeof x !== 'object') return []
    const l = x as Record<string, unknown>
    if (!estIdJoueur(l.id)) return []
    return [
      {
        id: l.id,
        nom: typeof l.nom === 'string' && l.nom.trim() ? l.nom.trim() : 'Élève',
        pseudo: typeof l.pseudo === 'string' && l.pseudo.trim() ? l.pseudo.trim() : null,
      },
    ]
  })
}

/** Le nom montré pour un joueur bloqué : son pseudo s'il en a un, sinon son prénom. */
export function nomBloque(j: JoueurBloque): string {
  return j.pseudo ?? j.nom
}
