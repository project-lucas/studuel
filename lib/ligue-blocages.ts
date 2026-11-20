import type { EtatLigue } from '@/lib/ligue'

// -----------------------------------------------------------------------------
// UN JOUEUR BLOQUÉ NE SE MONTRE PLUS DANS MA LIGUE (20/11/2026, règle 1.2 de
// l'App Store, migration 619). Le groupe de la semaine est tiré par le serveur
// (`ligue_etat`) : un joueur que j'ai bloqué peut y être.
//
// On le MASQUE, on ne le retire pas : la place de chacun, la taille du groupe
// et les zones de promotion et de relégation se calculent sur le groupe
// entier (lib/ligue, lib/duel/ligue-course). Retirer une ligne ferait mentir
// mon rang jusqu'à la clôture. La ligne reste donc à sa place, sans nom, sans
// portrait et sans identifiant : plus de fiche à ouvrir, plus rien de lui à
// lire.
// -----------------------------------------------------------------------------

export const NOM_JOUEUR_MASQUE = 'Joueur masqué'

/** Le même état, les joueurs bloqués rendus anonymes. Sans blocage : l'état tel quel. */
export function masquerBloques(etat: EtatLigue, idsBloques: readonly string[]): EtatLigue {
  if (idsBloques.length === 0) return etat
  const bloques = new Set(idsBloques)
  return {
    ...etat,
    groupe: etat.groupe.map((m) =>
      m.id && !m.moi && bloques.has(m.id) ? { ...m, id: null, nom: NOM_JOUEUR_MASQUE, portrait: '' } : m,
    ),
    amis: etat.amis.filter((a) => !bloques.has(a.id)),
  }
}
