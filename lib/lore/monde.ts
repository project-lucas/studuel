// LE MONDE DE STUDUEL — les noms propres et le fil rouge.
//
// LE FIL ROUGE (revu le 19/11/2026 au soir, Lucas : « je ne suis pas convaincu
// du lore actuel, du générique, des mots employés ») : À HAUTECIME, ON NE SE
// BAT PAS AVEC DES ÉPÉES, ON SE BAT AVEC CE QU'ON SAIT. C'est ce que le jeu
// fait déjà : une bonne réponse frappe en duel et contre les profs-boss, la
// ligue classe les élèves, le héros grandit de recrue à légende. Une promesse
// de puissance (la langue d'un ado), pas une morale (celle d'un parent).
//
// LA BRUME (le fil du matin du 19/11 : « l'Oubli » pâlissait les pages, les
// élèves qui révisaient étaient des « veilleurs ») n'est plus la promesse :
// c'est le MYSTÈRE de la saison 1, vu du coin de l'œil (Marcel, Imperator,
// puis le Proviseur lui-même), et l'intrigue de la saison 2.
// Bible : `docs/CADRAGE-LORE.md`.
//
// Les noms propres vivent ICI et nulle part ailleurs : les changer = changer
// une constante. UN SEUL nom propre à retenir pour l'élève : l'Académie.

/** L'Académie : « Hautecime » pour le nom, « l'Académie » dans l'usage. */
export const ACADEMIE = 'Hautecime'

/**
 * L'ÉCOLE (20/11/2026, Lucas) : Hautecime est le LIEU, Studuel est l'école —
 * « Studuel : l'académie de duel », dit Marcel au portail. On est recrue de
 * Studuel, à Hautecime. Les chapitres de la Chronique ne changent pas.
 */
export const ECOLE = 'Studuel'

/** La saison en cours de la Chronique : l'année de l'élève, jusqu'aux épreuves. */
export const SAISON = { numero: 1, titre: 'La première année' } as const

/**
 * Les règles de ton du lore, rappelées ici parce que tout texte de la
 * Chronique passe par ce dossier :
 * 1. Le sens avant le décor : un bouton reste compris sans connaître le lore.
 * 2. La promesse avant la morale : on se bat avec ce qu'on sait ; jamais
 *    « révise, sinon… ». Une défaite ne retire jamais rien.
 * 3. Aucun reproche : jamais « tu as laissé… », « tu as oublié… ».
 * 4. Pas de peur : la brume est grise et mystérieuse, sans visage, sans
 *    monstre ; le Proviseur « s'en occupe ».
 * 5. Pas de calque d'une œuvre existante. Plus de « veilleur », de page qui
 *    « pâlit » ni de « raviver ».
 */
export const REGLES_DE_TON = 5
