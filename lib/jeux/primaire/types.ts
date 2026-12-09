// LES JEUX DU PRIMAIRE (09/12/2026) — ce qu'une partie sert, en manches typées.
//
// Lucas : « presque pas de lecture (voix de Marcel et images), un geste autre
// que le QCM (poser, toucher, trier), pas de chrono qui punit au CP-CE1 ».
// Une seule table (components/jeux/primaire/TablePrimaire) joue tous ces jeux ;
// chaque type de manche a son plateau. Tout est en données (aucune fonction) :
// la page serveur les passe telles quelles au composant client.

/** Le cran de la banque : 1 → 5 = CP → CM2 ; 6 et plus = la 6e et la 5e (épreuve ultime). */
export type Cran = number

/** Les neuf instruments que l'app sait jouer (lib/jeux/primaire/instruments). */
export type InstrumentId =
  | 'guitare'
  | 'piano'
  | 'trompette'
  | 'tambour'
  | 'violon'
  | 'flute'
  | 'maracas'
  | 'xylophone'
  | 'cloche'

/** Une note : sa hauteur MIDI (null = un silence), sa durée en temps, sa force (0 → 1). */
export type Note = readonly [midi: number | null, temps: number, force?: number]

export type Son = { instrument: InstrumentId; notes: readonly Note[]; tempo?: number }

/** Une carte qu'on touche, qu'on pose ou qu'on retourne. */
export type Carte = {
  texte?: string
  /** Le nom d'une image (lib/jeux/primaire/images). */
  image?: string
  /** Une couleur de peinture (lib/jeux/primaire/couleurs). */
  couleur?: string
  /** Un panneau routier (components/jeux/primaire/Panneau). */
  panneau?: string
}

type Commun = {
  consigne: string
  /** Ce que la voix dit, quand ce n'est pas la consigne. `[en] ` devant : voix anglaise. */
  dire?: readonly string[]
  /** Ce que la correction apprend. */
  explication?: string
}

export type MancheChoix = Commun & {
  type: 'choix'
  /** `images` : deux par ligne ; `nombres` : quatre gros boutons ; `liste` : des phrases ; `phrase` : les mots d'une phrase à toucher. */
  affichage: 'images' | 'nombres' | 'liste' | 'phrase'
  /** Ce qu'on regarde avant de répondre. */
  modele?: Carte
  son?: Son
  /** La voix EST la question : elle part toujours, et son texte ne s'écrit qu'à défaut de voix. */
  ecoute?: string
  cartes: readonly Carte[]
  bonne: number
}

export type MancheTri = Commun & {
  type: 'tri'
  carte: Carte
  paniers: readonly string[]
  bonne: number
}

export type MancheMonnaie = Commun & {
  type: 'monnaie'
  articles: readonly { image: string; prix: number }[]
  /** Ce qu'il faut poser, en centimes. */
  cible: number
  /** Le client a donné cette somme : on lui rend la monnaie. */
  recu?: number
  /** Les pièces et billets du tiroir, en centimes. */
  tiroir: readonly number[]
}

export type MancheLettres = Commun & {
  type: 'lettres'
  mot: string
  /** Le mot coupé comme on le pose : syllabes au CP, lettres ensuite. */
  solution: readonly string[]
  tuiles: readonly string[]
  image?: string
  /** La phrase qui porte le mot, avec `___` à sa place. */
  phrase?: string
}

export type MancheOrdre = Commun & {
  type: 'ordre'
  /** Dans le BON ordre ; `melange` dit comment elles se présentent. */
  cartes: readonly (Carte & { repere?: string })[]
  melange: readonly number[]
  /** `mots` : des étiquettes en ligne ; `frise` : des vignettes. */
  affichage: 'mots' | 'frise'
}

export type PlancheZone = 'enfant' | 'os' | 'organes' | 'monde' | 'fleuves' | 'villes' | 'reliefs' | 'regions' | 'europe'

export type MancheZone = Commun & {
  type: 'zone'
  planche: PlancheZone
  cible: string
}

export type MancheCouleurs = Commun & {
  type: 'couleurs'
  cible: string
  pots: readonly string[]
}

export type MancheRythme = Commun & { type: 'rythme'; son: Son }

export type MancheMemory = Commun & {
  type: 'memory'
  paires: readonly { a: Carte; b: Carte }[]
  /** L'ordre des cartes : `2 × paire` pour `a`, `+ 1` pour `b`. */
  melange: readonly number[]
  /** Essais ratés au-delà desquels la table n'est plus « réussie ». */
  erreurs: number
}

export type Manche =
  | MancheChoix
  | MancheTri
  | MancheMonnaie
  | MancheLettres
  | MancheOrdre
  | MancheZone
  | MancheCouleurs
  | MancheRythme
  | MancheMemory

/** Une banque : `n` manches du cran demandé, toujours les mêmes pour une même graine. */
export type Banque = (graine: string, n: number, cran: Cran) => Manche[]
