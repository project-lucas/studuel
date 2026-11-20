// COPIER SANS JAMAIS CASSER L'ÉCRAN — un code de duel, un lien d'ami.
//
// `navigator.clipboard.writeText` peut être absent ou REFUSER (WebView de
// l'app iPhone, page sans HTTPS, permission retirée). Un refus non attrapé
// laissait un appui sans effet, ou pire un « Copié ! » mensonger. Ici : on
// essaie le presse-papier ; s'il manque ou refuse, la feuille de partage de
// l'iPhone prend le relais dans l'app (lib/natif/coque) ; sinon `echec`.
// Rien ne lève. L'appelant n'affiche « Copié ! » que sur `copie`.

import { partagerNatif } from './coque'

export type IssueCopie =
  /** Le texte est dans le presse-papier. */
  | 'copie'
  /** Presse-papier refusé : la feuille de partage de l'iPhone s'est ouverte. */
  | 'partage'
  /** Rien n'a pu être fait : le texte reste lisible à l'écran. */
  | 'echec'

async function ecrirePressePapier(texte: string): Promise<boolean> {
  try {
    if (typeof navigator === 'undefined' || typeof navigator.clipboard?.writeText !== 'function') return false
    await navigator.clipboard.writeText(texte)
    return true
  } catch {
    return false
  }
}

export async function copierTexte(texte: string): Promise<IssueCopie> {
  if (!texte) return 'echec'
  if (await ecrirePressePapier(texte)) return 'copie'
  try {
    return (await partagerNatif({ texte })) ? 'partage' : 'echec'
  } catch {
    return 'echec'
  }
}
