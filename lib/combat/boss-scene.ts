// -----------------------------------------------------------------------------
// LE COMBAT DE BOSS, À LA MANIÈRE DU DUEL (12/11/2026).
//
// Lucas : « on s'inspire du modèle du duel PvP pour le combat de boss — tous
// les boss doivent avoir leur fond d'écran légèrement animé, leur posture,
// leur attaque et leur super, une musique et leurs bruitages ».
//
// Ce module dit, pour chaque prof-boss, ce que la PEAU de son combat ajoute :
//   · son REPAIRE — une plaque peinte à la géométrie exacte de l'arène ronde
//     du duel (1170 × 2096, le sol à partir de 60 %), dessinée dans Google
//     Flow (projet « Studuel - Combat des boss ») et animée en CSS par
//     `RepaireBoss` : ses LUEURS (le feu, les lampes, en % de la plaque) qui
//     respirent, ses PARTICULES qui dérivent ;
//   · ses BRUITAGES — cri d'entrée, attaque, super, K.O., rire de victoire
//     (scripts/sons-boss.mjs → public/sounds/boss/<id>/) ;
//   · quand il lance son SUPER et quand il ENRAGE.
//
// Un boss sans fiche ici garde la tanière d'avant (sa scène floutée) : la
// série se fait boss par boss, sans jamais casser un combat.
//
// La règle de la peau, toujours : rien ici ne change un point. BossMode décide
// des PV et des vies, le serveur paie la victoire ; la scène raconte.
// -----------------------------------------------------------------------------

/** Les cinq moments sonores d'un boss (les fichiers de scripts/sons-boss.mjs). */
export const MOMENTS_SON_BOSS = ['cri', 'attaque', 'super', 'ko', 'victoire'] as const
export type MomentSonBoss = (typeof MOMENTS_SON_BOSS)[number]

/** Une source de lumière peinte dans le repaire, en % de la plaque. */
export type Lueur = {
  x: number
  y: number
  /** Rayon du halo, en % de la LARGEUR de la plaque. */
  r: number
  /** `feu` vacille vite, `lampe` respire lentement, `magie` pulse. */
  sorte: 'feu' | 'lampe' | 'magie'
}

/** Ce qui flotte dans l'air du repaire. */
export type Particules = 'lettres' | 'braises' | 'poussiere'

/**
 * Les trois moments hors combat d'un boss : son AFFICHE (il te défie), et
 * l'écran de fin — VAINQUEUR (il t'a eu, il se moque), VAINCU (tu l'as eu,
 * il est déçu).
 */
export type MomentBoss = 'garde' | 'vainqueur' | 'vaincu'

export type SceneBoss = {
  /** La plaque du repaire (public/), 1170 × 2096. */
  repaire: string
  lueurs: readonly Lueur[]
  particules: Particules
  /** Les caractères qui flottent, pour `lettres`. */
  glyphes?: readonly string[]
  /** Ses bruitages sont servis (public/sounds/boss/<id>/). */
  sons: boolean
  /**
   * LES TABLEAUX (12/11/2026, Lucas : « pas un boss détouré sur un fond, une
   * illustration pleine du boss, qui sourit ou qui machin, avec PV, cœurs,
   * XP et C'est parti par-dessus ») : une peinture 9:16 par moment, le boss
   * DANS son repaire, la tête vers 28 % de la hauteur, le plancher libre en
   * bas pour les tuiles et les boutons. Absents : il se tient détouré
   * devant son repaire (BossEnPied).
   */
  tableaux?: Readonly<Record<MomentBoss, string>>
  /**
   * LA SCÈNE DE FIN (12/11/2026, Lucas, le soir : « j'imagine juste la scène
   * de l'onglet Boss, en version victoire et en version défaite — il boit avec
   * le sourire, un œil ouvert ; défaite, il boit mais les yeux grands ouverts,
   * étonné »). LA scène de sa carte (`boss.scene`, 16:9) repeinte à
   * l'identique, seule son humeur change : VAINQUEUR (il t'a eu), VAINCU (tu
   * l'as eu). Présente, elle remplace le tableau sur l'écran de fin.
   */
  scenesFin?: Readonly<Record<'vainqueur' | 'vaincu', string>>
}

const DOSSIER = '/images/combat/boss'

/** Les fiches de scène — une par boss refait (Grammatork est le modèle). */
export const SCENES_BOSS: Readonly<Record<string, SceneBoss>> = {
  grammatork: {
    repaire: `${DOSSIER}/grammatork-v2/repaire.webp`,
    lueurs: [
      { x: 50, y: 46, r: 30, sorte: 'feu' },
      { x: 22, y: 12.5, r: 12, sorte: 'lampe' },
      { x: 35, y: 11, r: 9, sorte: 'lampe' },
      { x: 65, y: 19, r: 9, sorte: 'lampe' },
      { x: 78, y: 14, r: 12, sorte: 'lampe' },
    ],
    particules: 'lettres',
    glyphes: ['A', 'é', 'ç', 'B', '?', 'è', 'Œ', ';', 'à', 'S', '!', 'ê'],
    sons: true,
    tableaux: {
      // Le lettré raffiné qui boit son thé dans son bureau (12/11/2026, Lucas :
      // « Grammatork est raffiné, il boit du thé dans son bureau »).
      garde: `${DOSSIER}/grammatork-v2/tableau-defi-the.webp`,
      vainqueur: `${DOSSIER}/grammatork-v2/tableau-moqueur-the.webp`,
      vaincu: `${DOSSIER}/grammatork-v2/tableau-decu-the.webp`,
    },
    scenesFin: {
      vainqueur: '/images/boss/grammatork-prof-v2-scene-victoire.webp',
      vaincu: '/images/boss/grammatork-prof-v2-scene-defaite.webp',
    },
  },

  // LA SÉRIE (12/11/2026, le soir même) : les seize autres profs dans LEUR
  // repaire, peint à la géométrie de l'arène ronde (768 × 1376, même rapport
  // que 1170 × 2096), avec leurs trois tableaux. Ce qui flotte dans l'air dit
  // la matière ; les lueurs sont posées sur les lampes et les feux PEINTS.
  // Pas encore de bruitages à eux (`sons: false`) : la musique de boss suffit.
  delta: serie('delta', {
    carte: 'delta-prof-v2',
    // Mme Guerre, la règle de glace : la salle gelée, le tableau de géométrie.
    lueurs: [
      { x: 50, y: 39, r: 30, sorte: 'magie' },
      { x: 6, y: 50, r: 12, sorte: 'magie' },
      { x: 94, y: 50, r: 12, sorte: 'magie' },
    ],
    glyphes: ['π', '√', '∑', '∞', '÷', 'x²', '∆', '±', 'θ', '='],
  }),
  imperator: serie('imperator', {
    carte: 'imperator-prof',
    // L'amphithéâtre romain au couchant : les chiffres de Rome dans l'air.
    lueurs: [{ x: 50, y: 6, r: 42, sorte: 'lampe' }],
    glyphes: ['XII', 'V', 'IV', 'M', 'X', 'SPQR', 'L', 'IX', 'C', 'III'],
  }),
  chronos: serie('chronos', {
    carte: 'atlas-prof-v4',
    // Atlas, le capitaine : le hublot sur la mer, les points cardinaux.
    lueurs: [
      { x: 50, y: 17, r: 26, sorte: 'lampe' },
      { x: 13, y: 26, r: 8, sorte: 'lampe' },
      { x: 82, y: 24, r: 8, sorte: 'lampe' },
    ],
    glyphes: ['N', 'E', 'S', 'O', '°', 'N', '45°', 'E', 'S', 'O'],
  }),
  bigben: serie('bigben', {
    carte: 'bigben-prof-v2',
    // La Garde à la Tour : l'anglais de tous les jours et la fanfare.
    lueurs: [
      { x: 19, y: 43, r: 8, sorte: 'lampe' },
      { x: 82, y: 43, r: 8, sorte: 'lampe' },
    ],
    glyphes: ['the', '♪', 'is', '?', '’s', '♫', '-ing', '!', 'W', 'a'],
  }),
  eltoro: serie('eltoro', {
    carte: 'eltoro-prof',
    // La plaza de toros en plein soleil : les signes de l'espagnol.
    lueurs: [{ x: 50, y: 6, r: 44, sorte: 'lampe' }],
    glyphes: ['ñ', '¡', '¿', 'á', 'olé', 'é', '¡', 'ó', '¿', 'ü'],
  }),
  plasma: serie('plasma', {
    carte: 'plasma-prof-v2',
    // Le laboratoire : le four, l'alambic, les fioles qui luisent.
    lueurs: [
      { x: 88, y: 46, r: 14, sorte: 'feu' },
      { x: 50, y: 40, r: 14, sorte: 'magie' },
      { x: 8, y: 38, r: 10, sorte: 'magie' },
      { x: 94, y: 38, r: 9, sorte: 'magie' },
    ],
    glyphes: ['H₂O', 'Na', 'O', 'CO₂', '→', 'Fe', 'Cl', '+', 'H', 'C'],
  }),
  mitochondrix: serie('mitochondrix', {
    carte: 'sylvarok-prof',
    // Sylvarok, la serre : le pollen dans la lumière du dôme.
    lueurs: [
      { x: 50, y: 12, r: 44, sorte: 'lampe' },
      { x: 50, y: 49, r: 10, sorte: 'magie' },
    ],
    particules: 'poussiere',
  }),
  bugzilla: serie('bugzilla', {
    carte: 'glitch-prof',
    // Glitch, l'atelier de la machine : le code qui s'échappe.
    lueurs: [
      { x: 45, y: 40, r: 18, sorte: 'magie' },
      { x: 15, y: 47, r: 7, sorte: 'lampe' },
      { x: 82, y: 47, r: 7, sorte: 'lampe' },
    ],
    glyphes: ['0', '1', '{', '}', '1', '</>', '0', ';', '#', '1'],
  }),
  mecatron: serie('mecatron', {
    carte: 'mecatron-prof',
    // L'atelier des engrenages : la forge et ses braises.
    lueurs: [
      { x: 26, y: 47, r: 13, sorte: 'feu' },
      { x: 50, y: 42, r: 16, sorte: 'magie' },
      { x: 37, y: 22, r: 7, sorte: 'lampe' },
      { x: 63, y: 22, r: 7, sorte: 'lampe' },
      { x: 9, y: 18, r: 8, sorte: 'lampe' },
      { x: 91, y: 18, r: 8, sorte: 'lampe' },
    ],
    particules: 'braises',
  }),
  krach: serie('krach', {
    carte: 'krach-prof-v2',
    // La salle du trésor : le lustre, les écus et les cours qui bougent.
    lueurs: [
      { x: 50, y: 17, r: 16, sorte: 'lampe' },
      { x: 9, y: 8, r: 8, sorte: 'lampe' },
      { x: 91, y: 8, r: 8, sorte: 'lampe' },
    ],
    glyphes: ['€', '%', '$', '↑', '£', '↓', '€', '¥', '+', '−'],
  }),
  sphinx: serie('sphinx', {
    carte: 'socratus-prof',
    // Socratus, le jardin du cloître sous la lune : les questions.
    lueurs: [
      { x: 47, y: 6, r: 18, sorte: 'lampe' },
      { x: 60, y: 41, r: 6, sorte: 'lampe' },
      { x: 83, y: 40, r: 6, sorte: 'lampe' },
    ],
    glyphes: ['?', '…', '¿', 'Φ', '?', '!', '?', 'Ψ', '…', '?'],
  }),
  nova: serie('nova', {
    carte: 'nova-prof-v2',
    // La terrasse aux étoiles : la lune, la comète, le télescope.
    lueurs: [
      { x: 25, y: 9, r: 16, sorte: 'lampe' },
      { x: 76, y: 8, r: 12, sorte: 'magie' },
      { x: 3, y: 45, r: 6, sorte: 'lampe' },
      { x: 93, y: 41, r: 6, sorte: 'lampe' },
    ],
    glyphes: ['✦', '·', '★', '✧', '·', '✦', '☾', '✧', '·', '★'],
  }),
  'coach-turbo': serie('coach-turbo', {
    carte: 'coach-turbo-prof-v2',
    // Le stade au soleil couchant : la poussière de la piste.
    lueurs: [{ x: 50, y: 12, r: 44, sorte: 'lampe' }],
    particules: 'poussiere',
  }),
  'kaiser-fang': serie('kaiser-fang', {
    carte: 'kaiser-fang-prof-v2',
    // La salle du loup sous la neige : les torches, les lettres de l'allemand.
    lueurs: [
      { x: 3, y: 47, r: 6, sorte: 'feu' },
      { x: 35, y: 47, r: 6, sorte: 'feu' },
      { x: 66, y: 47, r: 6, sorte: 'feu' },
      { x: 97, y: 47, r: 6, sorte: 'feu' },
    ],
    glyphes: ['ß', 'ä', 'der', 'ö', 'ü', 'die', 'Ä', 'das', 'Ü', '!'],
  }),
  fiscus: serie('fiscus', {
    carte: 'fiscus-prof',
    // Le cabinet du percepteur : les chandelles, les comptes.
    lueurs: [
      { x: 50, y: 26, r: 30, sorte: 'lampe' },
      { x: 64, y: 44, r: 5, sorte: 'feu' },
      { x: 96, y: 44, r: 5, sorte: 'feu' },
    ],
    glyphes: ['€', '%', '§', '=', '€', '‰', '+', '×', '€', '%'],
  }),
  nox: serie('proviseur', {
    carte: 'proviseur-prof',
    // Le Proviseur-dragon dans son bureau : le vitrail, l'emblème, les braises.
    lueurs: [
      { x: 55, y: 26, r: 30, sorte: 'lampe' },
      { x: 50, y: 7, r: 14, sorte: 'magie' },
      { x: 75, y: 55, r: 6, sorte: 'lampe' },
    ],
    particules: 'braises',
  }),
}

/**
 * Une fiche de la série : repaire et tableaux sous `<dossier>-v2/`, des lettres par défaut.
 * `carte` = l'image de sa carte dans l'onglet Boss (`/images/boss/<carte>.webp`) : ses
 * scènes de fin en sont la repeinte (`<carte>-scene-victoire` / `-defaite`).
 */
function serie(
  dossier: string,
  fiche: { carte: string; lueurs: readonly Lueur[]; particules?: Particules; glyphes?: readonly string[] },
): SceneBoss {
  const d = `${DOSSIER}/${dossier}-v2`
  return {
    scenesFin: {
      vainqueur: `/images/boss/${fiche.carte}-scene-victoire.webp`,
      vaincu: `/images/boss/${fiche.carte}-scene-defaite.webp`,
    },
    repaire: `${d}/repaire.webp`,
    lueurs: fiche.lueurs,
    particules: fiche.particules ?? 'lettres',
    glyphes: fiche.glyphes,
    sons: false,
    tableaux: {
      garde: `${d}/tableau-defi.webp`,
      vainqueur: `${d}/tableau-moqueur.webp`,
      vaincu: `${d}/tableau-decu.webp`,
    },
  }
}

/** La fiche de scène d'un boss, ou `null` : il garde la tanière d'avant. */
export function sceneDuBoss(bossId: string): SceneBoss | null {
  return SCENES_BOSS[bossId] ?? null
}

/** Le tableau d'un boss pour ce moment, ou `null` s'il n'en a pas. */
export function tableauDuBoss(bossId: string, moment: MomentBoss): string | null {
  return sceneDuBoss(bossId)?.tableaux?.[moment] ?? null
}

/** La scène de fin d'un boss (sa carte, dans l'humeur de l'issue), ou `null`. */
export function sceneDeFin(bossId: string, moment: MomentBoss): string | null {
  if (moment === 'garde') return null
  return sceneDuBoss(bossId)?.scenesFin?.[moment] ?? null
}

/** L'adresse d'un bruitage de boss (public/). */
export function adresseSonBoss(bossId: string, moment: MomentSonBoss): string {
  return `/sounds/boss/${bossId}/${moment}.mp3`
}

/** Les bruitages d'un boss à précharger pendant l'entrée ; aucun s'il n'en a pas. */
export function sonsDuBoss(bossId: string): string[] {
  return sceneDuBoss(bossId)?.sons ? MOMENTS_SON_BOSS.map((m) => adresseSonBoss(bossId, m)) : []
}

/**
 * LA RAGE : le boss qui n'a plus qu'un tiers de ses PV enrage — son repaire
 * rougeoie, il le dit. Jamais à zéro (c'est le K.O.).
 */
export function enRage(pv: number, pvMax: number): boolean {
  if (!Number.isFinite(pv) || !Number.isFinite(pvMax) || pvMax <= 0) return false
  return pv > 0 && pv <= Math.ceil(pvMax / 3)
}

/**
 * LE SUPER DU BOSS : quand l'élève se trompe DEUX fois d'affilée, ou quand
 * le coup lui prend son dernier cœur, le boss frappe en grand (sa pose de
 * super, son effet, son cri). Il retire exactement ce qu'aurait retiré son
 * attaque : un cœur.
 */
export function superDuGardien(input: { erreursDAffilee: number; viesApres: number }): boolean {
  const erreurs = Number.isFinite(input.erreursDAffilee) ? input.erreursDAffilee : 0
  return erreurs >= 2 || input.viesApres <= 0
}
