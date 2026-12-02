// -----------------------------------------------------------------------------
// LES DEUX NIVEAUX D'UN QUIZ — logique pure (convention projet).
//
// 02/12/2026, Lucas : « 12 questions c'est beaucoup, il faudrait diviser par
// deux (passer à 5-6) et faire deux quiz débutant et intermédiaire (on en crée
// rien de plus on divise et catégorise) », découpage PAR L'ORDRE.
//
// Aucune question n'est écrite ni déplacée en base : un quiz assez long se
// joue en deux manches, la première moitié de ses questions (dans l'ordre de
// `position`) en « Débutant », la seconde en « Intermédiaire ». Un quiz trop
// court pour être coupé se joue entier, sans niveau.
//
// L'adresse porte le niveau : `/test/<id>` (Débutant) et
// `/test/<id>?niveau=intermediaire`.
// -----------------------------------------------------------------------------

export type NiveauQuiz = 'debutant' | 'intermediaire'

export const LIBELLE_NIVEAU: Record<NiveauQuiz, string> = {
  debutant: 'Débutant',
  intermediaire: 'Intermédiaire',
}

/**
 * À partir de combien de questions un quiz se coupe en deux. Sous ce seuil,
 * chaque moitié tomberait sous 4 questions : une manche trop maigre pour
 * valoir un niveau. Le catalogue tourne autour de 10-12 questions par quiz.
 */
export const SEUIL_DECOUPAGE = 8

/** Le quiz se joue-t-il en deux niveaux ? */
export function estDecoupe(total: number): boolean {
  return total >= SEUIL_DECOUPAGE
}

/** Lit le paramètre `?niveau=` ; tout ce qui n'est pas reconnu vaut Débutant. */
export function lireNiveau(valeur: string | string[] | undefined | null): NiveauQuiz {
  const v = Array.isArray(valeur) ? valeur[0] : valeur
  return v === 'intermediaire' ? 'intermediaire' : 'debutant'
}

/**
 * Les questions d'un niveau, dans l'ordre reçu (celui de `position`).
 * Débutant = la première moitié (arrondie au-dessus : 11 questions → 6 + 5),
 * Intermédiaire = le reste. Un quiz non découpé rend toutes ses questions.
 */
export function questionsDuNiveau<T>(questions: readonly T[], niveau: NiveauQuiz): T[] {
  if (!estDecoupe(questions.length)) return [...questions]
  const coupe = Math.ceil(questions.length / 2)
  return niveau === 'debutant' ? questions.slice(0, coupe) : questions.slice(coupe)
}

/** L'adresse d'un niveau de quiz. */
export function hrefNiveau(quizId: string, niveau: NiveauQuiz): string {
  return niveau === 'intermediaire' ? `/test/${quizId}?niveau=intermediaire` : `/test/${quizId}`
}
