// LE FORMAT DES JEUX DU PRIMAIRE : des expéditions (personne n'élimine personne),
// SANS CHRONO au CP et au CE1, et jamais de chrono quand le geste demande de
// poser, de ranger ou de retourner plusieurs choses.
import { estPrimaire } from '@/lib/primaire'
import type { JeuPrimaireId } from '@/lib/jeux/catalog'
import type { GameFormat, GameLexicon, GameTheme, GameTimbre, UltimeParams } from '@/lib/jeux/formats'
import { palierFloor, type PalierLevel } from '@/lib/jeux/paliers'
import type { GradeLevel } from '@/lib/types'

type Reglage = {
  theme: GameTheme
  timbre: GameTimbre
  emoji: string
  rule: string
  lexicon: GameLexicon
  /** Manches par palier (1 → 5). */
  manches: readonly [number, number, number, number, number]
  /** Vrai si une manche tient en UN geste : à partir du CE2, un chrono large. */
  chrono: boolean
}

const mots = (verb: string, step: string, steps: string, hit: string, win: string): GameLexicon => ({ verb, step, steps, hit, win, lose: 'Presque ! On recommence ?' })
const COURT = [6, 8, 10, 10, 12] as const
const GESTE = [4, 5, 6, 6, 7] as const

const REGLAGES: Record<JeuPrimaireId, Reglage> = {
  'calcul-primaire': { theme: 'circuit', timbre: 'metal', emoji: '⚡', rule: 'Trouve le résultat et touche-le. Prends ton temps !', lexicon: mots('Combien ça fait ?', 'calcul', 'calculs', 'calcul juste', 'Quel cerveau !'), manches: COURT, chrono: true },
  marchande: { theme: 'marche', timbre: 'cuivre', emoji: '🪙', rule: 'Pose les pièces et les billets pour payer juste.', lexicon: mots('À la caisse', 'client', 'clients', 'compte juste', 'La caisse est bonne !'), manches: GESTE, chrono: false },
  'dictee-marcel': { theme: 'dictee', timbre: 'cristal', emoji: '📣', rule: 'Marcel dit un mot : écris-le avec les étiquettes.', lexicon: mots('La dictée de Marcel', 'mot', 'mots', 'mot bien écrit', 'Zéro faute, bravo !'), manches: GESTE, chrono: false },
  'tri-mots': { theme: 'paniers', timbre: 'bois', emoji: '🧺', rule: 'Range chaque étiquette dans le bon panier.', lexicon: mots('Dans quel panier ?', 'mot', 'mots', 'mot bien rangé', 'Tout est rangé !'), manches: COURT, chrono: true },
  'conjugaison-primaire': { theme: 'foudre', timbre: 'cristal', emoji: '⚡', rule: 'Choisis la bonne terminaison du verbe.', lexicon: mots('Complète', 'verbe', 'verbes', 'verbe juste', 'Les verbes t’obéissent !'), manches: COURT, chrono: true },
  'faute-primaire': { theme: 'loupe', timbre: 'velours', emoji: '🔎', rule: 'Un mot est mal écrit dans la phrase : touche-le.', lexicon: mots('Cherche l’erreur', 'phrase', 'phrases', 'faute trouvée', 'Quel détective !'), manches: [5, 6, 8, 8, 8], chrono: true },
  'ecoute-touche': { theme: 'union', timbre: 'cristal', emoji: '👂', rule: 'Écoute le mot en anglais et touche la bonne image.', lexicon: mots('Listen!', 'mot', 'mots', 'mot reconnu', 'Well done!'), manches: COURT, chrono: false },
  'phrase-primaire': { theme: 'grammaire', timbre: 'bois', emoji: '🧩', rule: 'Remets les mots anglais dans le bon ordre.', lexicon: mots('Dis-le en anglais', 'phrase', 'phrases', 'phrase juste', 'Well done!'), manches: [4, 4, 5, 6, 7], chrono: false },
  'classe-primaire': { theme: 'jungle', timbre: 'bois', emoji: '🌿', rule: 'Range chaque image dans la bonne famille.', lexicon: mots('Dans quelle famille ?', 'image', 'images', 'bien classée', 'Vrai savant !'), manches: COURT, chrono: true },
  'corps-humain': { theme: 'squelette', timbre: 'bois', emoji: '🦴', rule: 'Touche la bonne partie du corps.', lexicon: mots('Montre-moi', 'partie', 'parties', 'bien trouvée', 'Tu connais ton corps !'), manches: COURT, chrono: true },
  'frise-primaire': { theme: 'frise', timbre: 'bois', emoji: '⏳', rule: 'Touche les images dans l’ordre, de la première à la dernière.', lexicon: mots('Dans l’ordre', 'frise', 'frises', 'frise remise en ordre', 'Maître du temps !'), manches: [4, 4, 5, 5, 6], chrono: false },
  'pointe-carte': { theme: 'atlas', timbre: 'bois', emoji: '📍', rule: 'Touche le bon endroit sur la carte.', lexicon: mots('Où est-ce ?', 'lieu', 'lieux', 'bien pointé', 'Grand explorateur !'), manches: COURT, chrono: true },
  'bon-reflexe': { theme: 'reflexe', timbre: 'cuivre', emoji: '👍', rule: 'Regarde la scène et choisis quoi faire.', lexicon: mots('Que faire ?', 'scène', 'scènes', 'bon réflexe', 'On peut compter sur toi !'), manches: [5, 6, 7, 8, 9], chrono: false },
  panneaux: { theme: 'route', timbre: 'metal', emoji: '🚸', rule: 'Trouve ce que disent les panneaux de la rue.', lexicon: mots('Dans la rue', 'panneau', 'panneaux', 'panneau reconnu', 'Roi de la route !'), manches: [5, 6, 8, 8, 9], chrono: true },
  'melange-couleurs': { theme: 'palette', timbre: 'cristal', emoji: '🎨', rule: 'Mélange les pots pour faire la bonne couleur.', lexicon: mots('À tes pinceaux', 'couleur', 'couleurs', 'couleur réussie', 'Quel artiste !'), manches: [4, 5, 6, 7, 8], chrono: false },
  'oreille-dor': { theme: 'oreille', timbre: 'velours', emoji: '🎵', rule: 'Écoute bien, monte le son, et trouve !', lexicon: mots('Écoute…', 'son', 'sons', 'son reconnu', 'Tu as l’oreille d’or !'), manches: [6, 6, 8, 8, 10], chrono: false },
  memory: { theme: 'memoire', timbre: 'cristal', emoji: '⭐', rule: 'Retourne deux cartes et retrouve toutes les paires.', lexicon: mots('Retrouve les paires', 'table', 'tables', 'table réussie', 'Quelle mémoire !'), manches: [4, 4, 4, 4, 4], chrono: false },
}

/** Le chrono d'une manche à un geste : aucun au CP ni au CE1, large ensuite. */
const CHRONO: Record<PalierLevel, number | null> = { 1: null, 2: null, 3: 25, 4: 20, 5: 18 }

function formatAu(id: JeuPrimaireId, palier: PalierLevel): GameFormat {
  const r = REGLAGES[id]
  return {
    id,
    theme: r.theme,
    timbre: r.timbre,
    layout: 'grille',
    rule: r.rule,
    emoji: r.emoji,
    lexicon: r.lexicon,
    params: { mechanic: 'expedition', expedition: { stops: r.manches[palier - 1], questionSeconds: r.chrono ? CHRONO[palier] : null } },
  }
}

/** La promesse d'un palier : ici personne ne court, et personne n'est éliminé. */
const PROMESSES: Record<PalierLevel, string> = {
  1: 'Les premiers pas',
  2: 'Un peu plus loin',
  3: 'Ça se corse',
  4: 'Pour les costauds',
  5: 'Presque au collège',
}

export function promessePrimaire(id: string, palier: PalierLevel): string | null {
  return estJeuPrimaire(id) ? PROMESSES[palier] : null
}

export const JEUX_PRIMAIRE = Object.keys(REGLAGES) as JeuPrimaireId[]

export function estJeuPrimaire(id: string): id is JeuPrimaireId {
  return Object.hasOwn(REGLAGES, id)
}

/** Le format d'un jeu du primaire, réglé sur un palier (3 = celui du billet). */
export function formatPrimaire(id: string, palier: PalierLevel = 3): GameFormat | null {
  return estJeuPrimaire(id) ? formatAu(id, palier) : null
}

/** Cinq paliers, cinq classes : chacun commence au sien, ceux du dessous restent ouverts. */
export function plancherPrimaire(classe: string | null | undefined): PalierLevel {
  const i = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'].indexOf((classe ?? '').trim())
  return (i >= 0 ? i + 1 : estPrimaire(classe) ? 1 : 5) as PalierLevel
}

/** Le palier ouvert d'office : la classe au primaire, l'échelle du collège ailleurs. */
export function plancherDuJeu(id: string, classe: string | null | undefined): PalierLevel {
  return estJeuPrimaire(id) ? plancherPrimaire(classe) : palierFloor((classe ?? null) as GradeLevel | null)
}

/** L'épreuve ultime d'un enfant : le temps fond aussi, mais il en reste. */
export function ultimePrimaireParams(id: JeuPrimaireId): UltimeParams {
  return REGLAGES[id].chrono
    ? { perLevel: 3, startSeconds: 25, decaySeconds: 0.8, minSeconds: 8 }
    : { perLevel: 2, startSeconds: 75, decaySeconds: 2, minSeconds: 30 }
}
