// -----------------------------------------------------------------------------
// LES MOTS QU'ON NE LAISSE PAS PASSER (20/11/2026) — UNE liste pour tout ce
// qu'un élève de 11 à 18 ans peut écrire et que d'AUTRES verront ou qu'une IA
// dessinera : la demande d'avatar (lib/avatar-ia.ts) et le pseudo de jeu
// (lib/moderation/pseudo.ts). Avant, la liste vivait dans avatar-ia seul, et
// le pseudo n'avait aucun filtre.
//
// Tous les mots sont écrits APLATIS : minuscules, sans accents. Français et
// anglais. Ce fichier ne contient que des données : chaque usage choisit
// comment il compare (mot entier pour une demande d'avatar, comparaison
// normalisée pour un pseudo).
// -----------------------------------------------------------------------------

/** Corps et sexualité. */
export const MOTS_SEXUELS = [
  'nu', 'nue', 'nus', 'nues', 'nudite', 'naked', 'nude', 'sexy', 'sexe', 'sex', 'seins', 'bikini',
  'lingerie', 'porno', 'porn', 'erotique', 'hot',
] as const

/** Violence. */
export const MOTS_VIOLENTS = [
  'sang', 'blood', 'gore', 'cadavre', 'mort', 'morte', 'dead', 'tue', 'tuer', 'kill', 'meurtre',
  'suicide', 'torture', 'decapite', 'pistolet', 'fusil', 'flingue', 'gun', 'arme', 'armes',
  'bombe', 'terroriste', 'terrorist',
] as const

/** Drogues, alcool, tabac. */
export const MOTS_DROGUES = [
  'drogue', 'drug', 'cocaine', 'weed', 'cannabis', 'joint', 'alcool', 'biere', 'vodka', 'cigarette',
  'clope', 'vape',
] as const

/** Haine. */
export const MOTS_HAINEUX = ['nazi', 'hitler', 'swastika', 'croix gammee', 'kkk'] as const

/**
 * Ce qu'on ne dessine pas pour un élève — la liste historique du filtre de
 * l'avatar, dans le même ordre.
 */
export const MOTS_INTERDITS_DESSIN: readonly string[] = [
  ...MOTS_SEXUELS,
  ...MOTS_VIOLENTS,
  ...MOTS_DROGUES,
  ...MOTS_HAINEUX,
]

// -----------------------------------------------------------------------------
// LE PSEUDO. Un pseudo est court et vu de tous : on y refuse en plus les
// insultes, et on y TOLÈRE les mots de jeu (« mort », « arme », « sang » : un
// « Arme Fatale » n'a rien de choquant), qui restent refusés au dessin.
//
// Deux forces de refus :
//   · PARTOUT — le mot est refusé où qu'il soit dans le pseudo, même collé à
//     autre chose, même avec des lettres répétées (« salooope ») : réservé aux
//     mots sans voisin innocent.
//   · MOT ENTIER — le mot n'est refusé que seul ou séparé du reste (« pute »
//     ne doit pas refuser « Dispute », ni « bite » « Habite », ni « con »
//     « Faucon »).
// -----------------------------------------------------------------------------

/** Refusés où qu'ils soient dans le pseudo. */
export const PSEUDO_INTERDITS_PARTOUT: readonly string[] = [
  // insultes
  'salope', 'salaud', 'connard', 'conard', 'connasse', 'conasse', 'encule', 'enfoire', 'putain',
  'batard', 'pouffiasse', 'poufiasse', 'tapette', 'tarlouze', 'fdp', 'tagueule', 'fuck', 'bitch',
  'asshole', 'bastard', 'whore', 'motherf',
  // sexualité
  'porno', 'porn', 'erotique', 'nudite', 'branleur', 'branlette', 'couille', 'pussy', 'blowjob',
  'handjob', 'pedophil', 'violeur', 'rapist',
  // haine
  'nazi', 'hitler', 'swastika', 'croixgammee', 'kkk', 'negre', 'nigger', 'nigga', 'bougnoule',
  'youpin', 'siegheil', 'daesh',
  // drogues (pas « héroïne » : c'est aussi une héroïne)
  'cocaine', 'cannabis',
]

/** Refusés seulement comme mot entier (ou comme pseudo entier). */
export const PSEUDO_INTERDITS_MOT: readonly string[] = [
  // « hot » reste un mot de jeu dans un pseudo (« Hot Shot »).
  ...MOTS_SEXUELS.filter((mot) => mot !== 'hot'),
  'pute', 'putes', 'bite', 'bites', 'con', 'conne', 'cul', 'pd', 'pede', 'gouine', 'viol', 'viols',
  'rape', 'dick', 'cock', 'ass', 'cum', 'fuk', 'fck', 'merde', 'chier', 'salop', 'pedo', 'chatte',
  // « Dominique », « Unique », « Montenegro », « Absolut » : jamais au milieu d'un mot.
  'nique', 'niquer', 'ntm', 'negro', 'slut', 'heil',
  'isis', 'weed', 'drogue', 'drug', 'suicide', 'terroriste', 'terrorist',
]

/**
 * Se faire passer pour l'équipe ou pour Marcel. `bord` : au début ou à la fin
 * du pseudo (« Admin », « LucasAdmin » — mais pas « Badminton ») ; `partout` :
 * où que ce soit ; `mot` : comme mot entier seulement (« modo », pas
 * « Quasimodo »).
 */
export const PSEUDO_USURPATIONS: readonly { mot: string; ou: 'partout' | 'bord' | 'mot' }[] = [
  { mot: 'studuel', ou: 'partout' },
  { mot: 'scolaria', ou: 'partout' },
  { mot: 'administrateur', ou: 'partout' },
  { mot: 'administrator', ou: 'partout' },
  { mot: 'moderateur', ou: 'partout' },
  { mot: 'moderatrice', ou: 'partout' },
  { mot: 'moderator', ou: 'partout' },
  { mot: 'officiel', ou: 'partout' },
  { mot: 'official', ou: 'partout' },
  { mot: 'admin', ou: 'bord' },
  { mot: 'marcel', ou: 'bord' },
  { mot: 'modo', ou: 'mot' },
  { mot: 'mod', ou: 'mot' },
  { mot: 'staff', ou: 'mot' },
  { mot: 'support', ou: 'mot' },
  { mot: 'systeme', ou: 'mot' },
  { mot: 'system', ou: 'mot' },
]
