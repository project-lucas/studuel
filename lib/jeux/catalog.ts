// L'espace Jeux — catalogue et déblocage, logique pure.
// Deux ailes : les SALONS (1v1 par matière, réservés à ceux qui ont fait
// leurs preuves dans la matière) et les ÉQUIPES (2v2 entre amis, ouverts à
// tous — on gagne ou on perd ensemble). Les composants ne font qu'afficher.
import { estPrimaire } from '@/lib/primaire'
import { MASTERY_THRESHOLDS, type ChapterMastery } from '@/lib/mastery'
import { MATIERES_SUP, matieresDeClasse } from '@/lib/superieur/cursus'

// ------------------------------------------------------------------ salons

// Jeux réellement jouables aujourd'hui (les autres sont annoncés « bientôt »).
// Chaque id ci-dessous a sa banque de questions dans lib/jeux et son entrée
// dans POOL_BUILDERS (app/defi/jeux/[jeu]).
export type SalonGameId =
  | 'capitales'
  | 'conjugaison-eclair'
  | 'chasse-faute'
  | 'calcul-mental'
  | 'traduction-flash'
  | 'traduccion-flash'
  | 'falsos-amigos'
  | 'classe-moi-ca'
  | 'chasse-elements'
  | 'bonne-unite'
  | 'anatomie-express'
  | 'frise-folle'
  | 'phrase-en-vrac'
  // Musique et Sport (14/10/2026, Lucas : « trouve-moi des modes de jeu pour
  // le sport, la musique »).
  | 'classe-instrument'
  | 'qui-a-compose'
  // Arts plastiques (14/10/2026) : l'histoire de l'art par les œuvres.
  | 'le-musee'
  | 'muscles-express'
  // Le supérieur (03/11/2026) : le premier jeu des étudiants, en droit.
  | 'quel-tribunal'
  // Règles de français façon Projet Voltaire (ouvert à toutes les classes) +
  // modes de jeu des cursus universitaires (droit pénal, éco, psycho, santé, STAPS).
  | 'regles-francais'
  | 'qualification-penale'
  | 'choc-economique'
  | 'qui-a-theorise'
  | 'diagnostic-express'
  | 'filiere-effort'

export type SalonGame = {
  id: string
  name: string
  emoji: string
  tagline: string
  implemented: boolean
}

export type Salon = {
  subject: string
  emoji: string
  games: SalonGame[]
}

// Un catalogue volontairement fourni : chaque matière a ses jeux, pour que
// chacun trouve le sien. Les « bientôt » affichent la promesse sans mentir.
export const SALONS: Salon[] = [
  {
    subject: 'Histoire-Géo',
    emoji: '🌍',
    games: [
      {
        id: 'capitales',
        name: 'Capitales du monde',
        emoji: '🗺️',
        tagline: 'Drapeau affiché, 4 capitales — 8 escales autour du monde',
        implemented: true,
      },
      {
        id: 'frise-folle',
        name: 'La Frise folle',
        emoji: '📜',
        tagline: '5 événements à remettre dans l’ordre chronologique',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Français',
    emoji: '✏️',
    games: [
      {
        id: 'chasse-faute',
        name: 'Chasse à la faute',
        emoji: '🔎',
        tagline: 'Quatre mots, une seule faute — débusque l’intrus',
        implemented: true,
      },
      {
        id: 'conjugaison-eclair',
        name: 'Conjugaison éclair',
        emoji: '⚡',
        tagline: '« prendre, subjonctif présent, 3e personne » — chrono court',
        implemented: true,
      },
      {
        id: 'regles-francais',
        name: 'Règles de français',
        emoji: '✒️',
        tagline: 'Conjugaison, accords et pièges façon Projet Voltaire : maîtrise la règle d’or',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Maths',
    emoji: '🔢',
    games: [
      {
        id: 'calcul-mental',
        name: 'Calcul mental éclair',
        emoji: '🧮',
        tagline: 'Les opérations s’enchaînent de plus en plus vite',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Anglais',
    emoji: '🗣️',
    games: [
      {
        id: 'traduction-flash',
        name: 'Traduction flash',
        emoji: '💬',
        tagline: 'Un mot, 4 traductions — vitesse pure',
        implemented: true,
      },
      {
        id: 'phrase-en-vrac',
        name: 'Phrase en vrac',
        emoji: '🧩',
        tagline: 'Remets les mots dans l’ordre avant la fin du chrono',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Espagnol',
    emoji: '💃',
    games: [
      {
        id: 'traduccion-flash',
        name: 'Traducción flash',
        emoji: '💬',
        tagline: 'Una palabra, 4 traductions — vitesse pure',
        implemented: true,
      },
      {
        id: 'falsos-amigos',
        name: 'Falsos amigos',
        emoji: '🎭',
        tagline: '« constipado » ≠ constipé — évite le piège',
        implemented: true,
      },
    ],
  },
  {
    subject: 'SVT',
    emoji: '🧬',
    games: [
      {
        id: 'anatomie-express',
        name: 'Anatomie express',
        emoji: '🦴',
        tagline: 'Touche l’organe demandé sur la planche d’anatomie',
        implemented: true,
      },
      {
        id: 'classe-moi-ca',
        name: 'Classe-moi ça',
        emoji: '🐾',
        tagline: 'Mammifère, reptile ou amphibien ? Tri rapide',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Physique-Chimie',
    emoji: '⚗️',
    games: [
      {
        id: 'chasse-elements',
        name: 'Chasse aux éléments',
        emoji: '🧪',
        tagline: 'Le nom de l’élément, retrouve son symbole',
        implemented: true,
      },
      {
        id: 'bonne-unite',
        name: 'La bonne unité',
        emoji: '📏',
        tagline: 'Associe grandeur et unité à toute vitesse',
        implemented: true,
      },
    ],
  },
  // --- Musique et Sport (14/10/2026) ---------------------------------------
  // Lucas : « trouve-moi des modes de jeu pour le sport, la musique », puis
  // « pour la musique oui un mode sur les instruments, un mode qui a composé ;
  // chaque mode commence doucement puis vient un palier de référence qui lui
  // donne un temps record » et « pour le sport il doit y avoir un mode proche
  // de l'anatomie, notamment sur les muscles ». Le premier de chaque matière
  // est le jeu libre ; le second va avec Studuel+ (lib/jeux/acces). Sport n'a
  // QU'UN jeu : « Classe-moi le sport » a été retiré le même jour (Lucas : « le
  // classement de sport tu peux l'oublier »).
  {
    subject: 'Musique',
    emoji: '🎵',
    games: [
      {
        id: 'classe-instrument',
        name: 'Classe-moi l’instrument',
        emoji: '🎻',
        tagline: 'Cordes, bois, cuivres, percussions ou claviers ? Range-le dans sa famille',
        implemented: true,
      },
      {
        id: 'qui-a-compose',
        name: 'Qui a composé ?',
        emoji: '🎼',
        tagline: 'Boléro, Carmen, Star Wars — une œuvre, quatre compositeurs',
        implemented: true,
      },
    ],
  },
  // --- Arts plastiques (14/10/2026) -----------------------------------------
  // Lucas : « je pense qu'on doit faire comme l'histoire de l'art […] crée un
  // mode de jeu avec plusieurs paliers de difficulté, mais complet et
  // addictif ». Un seul jeu, libre : Le Musée (lib/jeux/le-musee).
  {
    subject: 'Arts plastiques',
    emoji: '🎨',
    games: [
      {
        id: 'le-musee',
        name: 'Le Musée',
        emoji: '🖼️',
        tagline: 'Une œuvre sous tes yeux : qui, quoi, quand ?',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Sport',
    emoji: '🏃',
    games: [
      {
        id: 'muscles-express',
        name: 'Muscles express',
        emoji: '💪',
        tagline: 'Touche le muscle demandé sur l’écorché',
        implemented: true,
      },
    ],
  },
  // --- Le supérieur (03/11/2026) -----------------------------------------------
  // Lucas : « il faudra également créer les modes de jeu ». Un salon par
  // MATIÈRE d'étudiant, comme au lycée ; le modèle est celui de la L1 droit
  // (lib/jeux/quel-tribunal). Les jeux prévus pour les autres cursus sont
  // listés dans docs/CADRAGE-SUPERIEUR.md, aucun n'est annoncé « Bientôt ».
  {
    subject: 'Institutions juridictionnelles',
    emoji: '⚖️',
    games: [
      {
        id: 'quel-tribunal',
        name: 'Quel tribunal ?',
        emoji: '⚖️',
        tagline: 'Une affaire, quatre juridictions : qui est compétent ?',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Droit pénal',
    emoji: '⚖️',
    games: [
      {
        id: 'qualification-penale',
        name: 'Qualification juridique',
        emoji: '🔨',
        tagline: 'Un cas concret : qualifie l’infraction, le contrat ou le recours (L1 → M2)',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Macroéconomie',
    emoji: '📈',
    games: [
      {
        id: 'choc-economique',
        name: 'Choc économique',
        emoji: '📈',
        tagline: 'Hausse des taux, relance, élasticité, VAN : anticipe l’effet du choc (L1 → M2)',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Psychologie cognitive',
    emoji: '🧠',
    games: [
      {
        id: 'qui-a-theorise',
        name: 'Qui a théorisé ?',
        emoji: '🧠',
        tagline: 'Une expérience ou un concept clé : retrouve son auteur ou son modèle (L1 → M2)',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Physiologie',
    emoji: '🩺',
    games: [
      {
        id: 'diagnostic-express',
        name: 'Diagnostic & Physiologie',
        emoji: '🩺',
        tagline: 'Bilan clinique ou mécanisme cellulaire : pose le bon diagnostic (PASS → M2)',
        implemented: true,
      },
    ],
  },
  {
    subject: 'Physiologie de l’exercice',
    emoji: '🏃',
    games: [
      {
        id: 'filiere-effort',
        name: 'Filière de l’effort',
        emoji: '🏅',
        tagline: 'Filière énergétique, biomécanique et planification sportive (L1 → M2)',
        implemented: true,
      },
    ],
  },
]

// QUI VOIT QUEL SALON (03/11/2026). Les salons du collège et du lycée restent
// ouverts à tous, comme avant. Un salon d'une matière du SUPÉRIEUR ne se
// montre qu'aux étudiants dont l'année suit cette matière : un élève de 4e ne
// voit pas « Institutions juridictionnelles » dans sa roulette de duel. Sans
// classe connue (visiteur), il reste caché.
const SLUG_SUP_PAR_NOM = new Map(MATIERES_SUP.map((m) => [m.nom, m.slug] as const))

/**
 * LE PRIMAIRE (08/12/2026) : les matières qui ont un salon, et les seuls jeux à
 * la portée d'un enfant, classe par classe (la « Conjugaison éclair » commence au subjonctif). Le duel
 * de la matière, lui, se joue à son programme (lib/duel/pool) ;
 * celles sans salon (sciences, EMC, anglais) viennent de lib/defi/duel-matieres.
 */
const CM = ['CM1', 'CM2']
const SALONS_DU_PRIMAIRE: Record<string, Readonly<Record<string, readonly string[]>>> = {
  Maths: { 'calcul-mental': ['CE1', 'CE2', ...CM] },
  Français: {},
  'Histoire-Géo': { capitales: CM },
  Musique: { 'classe-instrument': ['CE2', ...CM] },
  'Arts plastiques': { 'le-musee': CM },
}

/** Vrai si ce salon se montre à un élève de cette classe. */
export function salonVisiblePour(subject: string, classe?: string | null): boolean {
  if (estPrimaire(classe)) return Object.hasOwn(SALONS_DU_PRIMAIRE, subject)
  const slug = SLUG_SUP_PAR_NOM.get(subject)
  if (!slug) return true
  return typeof classe === 'string' && matieresDeClasse(classe).includes(slug)
}

/** Les salons que cette classe voit, dans l'ordre du catalogue. */
export function salonsPour(classe?: string | null): Salon[] {
  const visibles = SALONS.filter((s) => salonVisiblePour(s.subject, classe))
  if (!estPrimaire(classe)) return visibles
  return visibles.map((s) => ({
    ...s,
    games: s.games.filter((g) => SALONS_DU_PRIMAIRE[s.subject]?.[g.id]?.includes(classe ?? '')),
  }))
}

// LES JEUX RETIRÉS (Lucas, 19/09/2026 : « trop de modes de jeu ») : Duel
// d'orthographe (Chasse à la faute tient la même compétence), Le compte est
// bon et Suite logique (Calcul mental reste « le banger » des maths), Faux
// amis (Phrase en vrac garde l'anglais scolaire), et la promesse « Pointe la
// carte » jamais construite. Leur code est parti ; la BASE les connaît encore
// (liste blanche des trophées, 238 ; palmarès, 355) — sans effet, aucune route
// ne les sert plus. Cette liste dit aux tests miroirs que ces restes sont voulus.
export const JEUX_RETIRES: readonly string[] = [
  'orthographe',
  'compte-est-bon',
  'suite-logique',
  'faux-amis',
]

// Jeu jouable par id (les liens profonds ne doivent ouvrir que du réel).
export function playableSalonGame(
  id: string,
): { salon: Salon; game: SalonGame } | null {
  for (const salon of SALONS) {
    const game = salon.games.find((g) => g.id === id && g.implemented)
    if (game) return { salon, game }
  }
  return null
}

// --------------------------------------------------------------- déblocage
// Un salon s'ouvre quand l'élève a fait ses preuves dans la matière : AU MOINS
// UN chapitre maîtrisé (≥ 80 %, le seuil « or » du carnet). Règle unique et
// lisible — l'élève sait exactement quoi faire pour entrer.

export const SALON_UNLOCK_VALUE = MASTERY_THRESHOLDS.mastered

export type SalonState = {
  unlocked: boolean
  // Meilleure maîtrise de chapitre dans la matière (0..1) — la jauge vers
  // l'ouverture du salon.
  best: number
}

export function salonState(chapterValues: number[]): SalonState {
  const best = chapterValues.reduce((m, v) => Math.max(m, v), 0)
  return { unlocked: best >= SALON_UNLOCK_VALUE, best }
}

// États de tous les salons à partir des chapitres par matière et de la
// maîtrise par chapitre. Une matière absente du programme (aucun chapitre)
// reste verrouillée à 0 — le salon affiche sa promesse sans être ouvrable.
export function salonStates(
  chaptersBySubject: Map<string, string[]>,
  mastery: ChapterMastery,
): Map<string, SalonState> {
  const states = new Map<string, SalonState>()
  for (const salon of SALONS) {
    const chapterIds = chaptersBySubject.get(salon.subject) ?? []
    const values = chapterIds.map((id) => mastery.get(id)?.value ?? 0)
    states.set(salon.subject, salonState(values))
  }
  return states
}

// ------------------------------------------------------------------ équipes
// Les modes 2v2 : ouverts à tous, sans condition. Le fort porte, le moins
// fort participe — les récompenses sont les mêmes pour toute l'équipe.

export type TeamGame = {
  id: string
  name: string
  emoji: string
  tagline: string
  implemented: boolean
}

export const TEAM_GAMES: TeamGame[] = [
  {
    id: 'relais-2v2',
    name: 'Relais 2v2',
    emoji: '🤝',
    tagline:
      'Vous répondez en alternance, un seul score : on gagne ou on perd ensemble',
    implemented: false,
  },
  {
    id: 'cerveau-collectif',
    name: 'Cerveau collectif',
    emoji: '🧠',
    tagline:
      '2 jetons « SOS coéquipier » chacun — être aidé fait partie du jeu',
    implemented: false,
  },
  {
    id: 'deux-contre-deux',
    name: '2v2 toutes matières',
    emoji: '🌈',
    tagline:
      'Le tirage alterne les matières : chacun a ses questions où briller',
    implemented: false,
  },
]
