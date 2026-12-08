// -----------------------------------------------------------------------------
// BANQUE ET FILTRE DE QUESTIONS PVP PAR NIVEAU (6e → Terminale & Supérieur).
//
// Pourquoi ce module existe :
// En duel PvP (90 secondes, grille 2×2 façon Pokémon), les questions issues des
// quiz de cours sont trop longues ou demandent de poser des calculs (ex.
// fonctions du second degré, dérivées, tableaux de variations). Personne ne
// résout une équation du second degré en 2 secondes : l'élève finit par cliquer
// au hasard.
//
// Ce module impose trois règles d'or à tout l'espace Duel :
//   1. CONCISION EXTRÊME : énoncé ultra-court (≤ 85 car.) et 4 réponses brèves
//      (≤ 34 car.) qui se lisent d'un seul coup d'œil dans la grille 2×2.
//   2. CALCUL MENTAL EN MATHS : de la 6e au supérieur, les duels de maths
//      reposent à 100 % sur le calcul mental rapide (multiplications, doubles,
//      moitiés, pourcentages, carrés, racines simples, fractions de tête).
//   3. QUESTIONS ACCESSIBLES PARTOUT : dans toutes les matières (Français,
//      Histoire-Géo, SVT, Physique-Chimie, Langues, Philo, SES, Supérieur),
//      chaque question appelle un réflexe de 2 secondes — zéro exercice lourd.
// -----------------------------------------------------------------------------

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { calculsDuDuel } from '@/lib/duel/calculs'
import { cycleOf } from '@/lib/grades'
import { shuffleWith } from '@/lib/jeux/shuffle'
import { infoClasseSup } from '@/lib/superieur/cursus'

/** Plafond d'énoncé pour qu'une question de la base soit retenue en duel PvP. */
export const MAX_PVP_PROMPT_CHARS = 90
/** Plafond par option pour tenir proprement dans la grille 2×2 du duel. */
export const MAX_PVP_OPTION_CHARS = 36

/** Plafond strict de notre banque PvP dédiée (lecture en < 1,5 seconde). */
export const BANQUE_MAX_PROMPT_CHARS = 90
export const BANQUE_MAX_OPTION_CHARS = 36

export type NiveauPvp = '6e' | '5e' | '4e' | '3e' | '2de' | '1re' | 'Tle' | 'sup'

export type FamilleMatierePvp =
  | 'Maths'
  | 'Français'
  | 'Histoire-Géo'
  | 'Anglais'
  | 'Espagnol'
  | 'SVT'
  | 'Physique-Chimie'
  | 'Philosophie'
  | 'SES'
  | 'Droit'
  | 'Économie-gestion'
  | 'Psychologie'
  | 'STAPS'
  | 'Santé'

export type QuestionPvpItem = {
  id: string
  niveau: NiveauPvp
  famille: FamilleMatierePvp
  prompt: string
  /** La première option est TOUJOURS la bonne réponse avant mélange déterministe. */
  options: readonly [string, string, string, string]
  explanation: string
}

/**
 * Motifs d'exercices scolaires lourds (fonctions du second degré, dérivées,
 * intégrales, tableaux de variations…) qui demandent un brouillon et n'ont pas
 * leur place dans un duel réflexe de 2 secondes.
 */
const MOTIFS_EXERCICES_LOURDS_RE =
  /second degr[eé]|polyn[oô]me|canonique|discriminant|d[eé]riv[eé]e|primitive|int[eé]grale|logarithme|exponentielle|tableau de variation|tableau de signe|in[eé]quation|vecteur|colin[eé]aire|affixe|suite g[eé]om[eé]trique|suite arithm[eé]tique|f\(x\)|g\(x\)|u_n|u₀|↦/i

/**
 * Une question issue de la base est-elle adaptée au rythme d'un duel PvP ?
 * Écarte les énoncés-fleuves, les options verbeuses, le LaTeX et tout exercice
 * calculatoire à plusieurs étapes (ex. second degré).
 */
export function estQuestionCalibreePvp(q: ModeQuestion): boolean {
  const prompt = q.prompt.trim()
  if (prompt.length < 6 || prompt.length > MAX_PVP_PROMPT_CHARS) return false
  if (q.options.length < 2 || q.options.length > 4) return false
  if (q.options.some((o) => !o.trim() || o.trim().length > MAX_PVP_OPTION_CHARS)) return false
  if (prompt.includes('\\frac') || prompt.includes('\\int') || prompt.includes('\n')) return false
  if (MOTIFS_EXERCICES_LOURDS_RE.test(prompt)) return false
  if (q.options.some((o) => MOTIFS_EXERCICES_LOURDS_RE.test(o))) return false
  return true
}

/** Résout le palier PvP (`6e` → `Tle` ou `sup`) depuis la classe du profil. */
export function niveauPvpDe(grade: string | null | undefined): NiveauPvp {
  const g = (grade ?? '').trim()
  if (g === '6e' || g === '5e' || g === '4e' || g === '3e' || g === '2de' || g === '1re' || g === 'Tle') {
    return g
  }
  if (g === '1re techno') return '1re'
  if (g === 'Tle techno') return 'Tle'
  const cycle = cycleOf(g)
  if (cycle === 'primaire') return '6e'
  if (cycle === 'superieur') return 'sup'
  return '3e'
}

/**
 * La famille de matière PvP d'un nom ou d'un slug de matière. `null` quand la banque
 * ne la connaît pas (arts plastiques, sport, musique…) : elle retombait sur
 * « Français », et l'élève jouait une autre matière que la sienne (08/12/2026).
 */
export function familleMatierePvp(
  subject: string | null | undefined,
  grade?: string | null,
): FamilleMatierePvp | null {
  const s = (subject ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

  const sup = grade ? infoClasseSup(grade) : null
  if (!s || s === 'duel en direct') {
    if (sup?.cursus.id === 'droit') return 'Droit'
    if (sup?.cursus.id === 'eco') return 'Économie-gestion'
    if (sup?.cursus.id === 'psycho') return 'Psychologie'
    if (sup?.cursus.id === 'staps') return 'STAPS'
    if (sup?.cursus.id === 'sante') return 'Santé'
  }

  if (/droit|juridi|penal|civil|constitution|administratif|fiscal|procedure|libertes/.test(s)) {
    return 'Droit'
  }
  if (/microeco|macroeco|econometrie|comptabilite|marketing|finance|monetaire|controle-de-gestion|gestion/.test(s)) {
    return 'Économie-gestion'
  }
  if (/psycho|neuroscience|cogniti/.test(s)) {
    return 'Psychologie'
  }
  if (/staps|biomecanique|entrainement|moteur|apa|physiologie-exercice|anatomie-fonctionnelle/.test(s)) {
    return 'STAPS'
  }
  if (/biochimie|cellulaire|genetique|biophysique|histologie|biostat|pharmacologie|sante|anatomie|physiologie/.test(s)) {
    if (sup?.cursus.id === 'sante' || /sante|pharmacologie|histologie|biostat|biochimie/.test(s)) {
      return 'Santé'
    }
  }
  if (/math/.test(s)) return 'Maths'
  if (/franc|lettre|grammaire|orthographe|hlp/.test(s)) return 'Français'
  if (/hist|geo|hggsp|emc/.test(s)) return 'Histoire-Géo'
  if (/angl|llcer/.test(s)) return 'Anglais'
  if (/espa/.test(s)) return 'Espagnol'
  if (/svt|biolog|vie|terre/.test(s)) return 'SVT'
  if (/phys|chim|scientifique|techno|nsi|snt|\bsi\b/.test(s)) return 'Physique-Chimie'
  if (/philo/.test(s)) return 'Philosophie'
  if (/\bses\b|econom|social/.test(s)) return 'SES'
  return null
}

/** Ordre de proximité des niveaux scolaires pour compléter un pool sans saut brutal. */
const VOISINS_NIVEAU: Record<NiveauPvp, readonly NiveauPvp[]> = {
  // En dessous d'abord (déjà vu en cours), une classe au-dessus en dernier : un
  // élève de 6e ne reçoit plus une question de Terminale.
  '6e': ['6e', '5e'],
  '5e': ['5e', '6e', '4e'],
  '4e': ['4e', '5e', '6e', '3e'],
  '3e': ['3e', '4e', '5e', '6e', '2de'],
  '2de': ['2de', '3e', '4e', '5e', '1re'],
  '1re': ['1re', '2de', '3e', '4e', 'Tle'],
  Tle: ['Tle', '1re', '2de', '3e', '4e'],
  sup: ['sup', 'Tle', '1re', '2de', '3e'],
}

// -----------------------------------------------------------------------------
// LA BANQUE PVP : questions courtes, accessibles, 2 secondes de réflexion.
// -----------------------------------------------------------------------------

export const BANQUE_QUESTIONS_PVP: readonly QuestionPvpItem[] = [
  // ===================== MATHS : 100 % CALCUL MENTAL =========================
  // --- 6e ---
  {
    id: 'pvp-math-6e-1',
    niveau: '6e',
    famille: 'Maths',
    prompt: 'Combien vaut 8 × 7 ?',
    options: ['56', '54', '63', '48'],
    explanation: 'Table de 8 : 8 × 7 = 56.',
  },
  {
    id: 'pvp-math-6e-2',
    niveau: '6e',
    famille: 'Maths',
    prompt: 'Quelle est la moitié de 90 ?',
    options: ['45', '40', '50', '35'],
    explanation: '90 divisé par 2 donne 45.',
  },
  {
    id: 'pvp-math-6e-3',
    niveau: '6e',
    famille: 'Maths',
    prompt: 'Combien vaut le double de 35 ?',
    options: ['70', '65', '75', '60'],
    explanation: '35 + 35 = 70.',
  },
  {
    id: 'pvp-math-6e-4',
    niveau: '6e',
    famille: 'Maths',
    prompt: 'Combien vaut 100 − 30 ?',
    options: ['70', '60', '80', '75'],
    explanation: '10 dizaines moins 3 dizaines donnent 7 dizaines, soit 70.',
  },
  {
    id: 'pvp-math-6e-5',
    niveau: '6e',
    famille: 'Maths',
    prompt: 'Dans 1 heure et demie, combien y a-t-il de minutes ?',
    options: ['90 min', '60 min', '80 min', '100 min'],
    explanation: '60 minutes + 30 minutes = 90 minutes.',
  },
  {
    id: 'pvp-math-6e-6',
    niveau: '6e',
    famille: 'Maths',
    prompt: 'Combien vaut 9 × 6 ?',
    options: ['54', '56', '45', '63'],
    explanation: 'Table de 9 : 9 × 6 = 54.',
  },

  // --- 5e ---
  {
    id: 'pvp-math-5e-1',
    niveau: '5e',
    famille: 'Maths',
    prompt: 'Combien vaut 3 + 4 × 2 ?',
    options: ['11', '14', '10', '24'],
    explanation: 'La multiplication est prioritaire : 4 × 2 = 8, puis 3 + 8 = 11.',
  },
  {
    id: 'pvp-math-5e-2',
    niveau: '5e',
    famille: 'Maths',
    prompt: 'Combien vaut 50 % de 80 ?',
    options: ['40', '20', '30', '50'],
    explanation: '50 % est la moitié : la moitié de 80 vaut 40.',
  },
  {
    id: 'pvp-math-5e-3',
    niveau: '5e',
    famille: 'Maths',
    prompt: 'Combien vaut 12 × 5 ?',
    options: ['60', '50', '65', '70'],
    explanation: '10 × 5 = 50 et 2 × 5 = 10, soit 60.',
  },
  {
    id: 'pvp-math-5e-4',
    niveau: '5e',
    famille: 'Maths',
    prompt: 'Combien vaut 60 ÷ 3 ?',
    options: ['20', '15', '30', '25'],
    explanation: '6 ÷ 3 = 2, donc 60 ÷ 3 = 20.',
  },
  {
    id: 'pvp-math-5e-5',
    niveau: '5e',
    famille: 'Maths',
    prompt: 'Combien vaut 10 − 3 ?',
    options: ['7', '6', '8', '13'],
    explanation: '10 − 3 = 7.',
  },
  {
    id: 'pvp-math-5e-6',
    niveau: '5e',
    famille: 'Maths',
    prompt: 'Combien vaut 10 % de 300 ?',
    options: ['30', '3', '60', '10'],
    explanation: 'Prendre 10 % revient à diviser par 10 : 300 ÷ 10 = 30.',
  },

  // --- 4e ---
  {
    id: 'pvp-math-4e-1',
    niveau: '4e',
    famille: 'Maths',
    prompt: 'Combien vaut 9 × 9 ?',
    options: ['81', '18', '72', '90'],
    explanation: '9 × 9 = 81.',
  },
  {
    id: 'pvp-math-4e-2',
    niveau: '4e',
    famille: 'Maths',
    prompt: 'Combien vaut 4 × 5 ?',
    options: ['20', '25', '15', '9'],
    explanation: '4 × 5 = 20.',
  },
  {
    id: 'pvp-math-4e-3',
    niveau: '4e',
    famille: 'Maths',
    prompt: 'Combien vaut la moitié de 140 ?',
    options: ['70', '60', '80', '75'],
    explanation: 'La moitié de 14 est 7, donc la moitié de 140 est 70.',
  },
  {
    id: 'pvp-math-4e-4',
    niveau: '4e',
    famille: 'Maths',
    prompt: 'Combien vaut 7 × 5 ?',
    options: ['35', '30', '40', '45'],
    explanation: 'Table de 5 : 7 × 5 = 35.',
  },
  {
    id: 'pvp-math-4e-5',
    niveau: '4e',
    famille: 'Maths',
    prompt: 'Combien vaut le quart de 40 (40 ÷ 4) ?',
    options: ['10', '20', '8', '15'],
    explanation: '40 divisé par 4 donne 10.',
  },
  {
    id: 'pvp-math-4e-6',
    niveau: '4e',
    famille: 'Maths',
    prompt: 'Combien vaut 100 − 40 ?',
    options: ['60', '50', '70', '40'],
    explanation: '100 − 40 = 60.',
  },

  // --- 3e ---
  {
    id: 'pvp-math-3e-1',
    niveau: '3e',
    famille: 'Maths',
    prompt: 'Combien vaut 10 % de 150 ?',
    options: ['15', '30', '10', '50'],
    explanation: 'Pour trouver 10 %, on divise par 10 : 150 ÷ 10 = 15.',
  },
  {
    id: 'pvp-math-3e-2',
    niveau: '3e',
    famille: 'Maths',
    prompt: 'Combien vaut 6 × 6 ?',
    options: ['36', '12', '30', '42'],
    explanation: '6 × 6 = 36.',
  },
  {
    id: 'pvp-math-3e-3',
    niveau: '3e',
    famille: 'Maths',
    prompt: 'Combien vaut 5 × 8 ?',
    options: ['40', '35', '45', '48'],
    explanation: '5 × 8 = 40.',
  },
  {
    id: 'pvp-math-3e-4',
    niveau: '3e',
    famille: 'Maths',
    prompt: 'Quel nombre multiplié par lui-même donne 64 ?',
    options: ['8', '6', '7', '9'],
    explanation: 'Car 8 × 8 = 64.',
  },
  {
    id: 'pvp-math-3e-5',
    niveau: '3e',
    famille: 'Maths',
    prompt: 'Un t-shirt à 50 € est à moitié prix (−50 %). Il coûte :',
    options: ['25 €', '20 €', '30 €', '15 €'],
    explanation: 'La moitié de 50 € est 25 €.',
  },
  {
    id: 'pvp-math-3e-6',
    niveau: '3e',
    famille: 'Maths',
    prompt: 'Combien vaut 9 × 5 ?',
    options: ['45', '40', '50', '35'],
    explanation: 'Table de 5 : 9 × 5 = 45.',
  },

  // --- 2de (Calcul mental ultra-rapide et intuitif) ---
  {
    id: 'pvp-math-2de-1',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut 6 × 7 ?',
    options: ['42', '48', '36', '49'],
    explanation: 'Table de multiplication : 6 × 7 = 42.',
  },
  {
    id: 'pvp-math-2de-2',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut la moitié de 60 ?',
    options: ['30', '20', '40', '25'],
    explanation: '60 divisé par 2 vaut 30.',
  },
  {
    id: 'pvp-math-2de-3',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut 5 × 5 ?',
    options: ['25', '20', '30', '10'],
    explanation: '5 × 5 = 25.',
  },
  {
    id: 'pvp-math-2de-4',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut le double de 25 ?',
    options: ['50', '45', '60', '40'],
    explanation: '25 + 25 = 50.',
  },
  {
    id: 'pvp-math-2de-5',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut 25 + 35 ?',
    options: ['60', '50', '65', '55'],
    explanation: '25 + 35 = 60.',
  },
  {
    id: 'pvp-math-2de-6',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut 8 × 9 ?',
    options: ['72', '64', '81', '63'],
    explanation: 'Table de 9 : 8 × 9 = 72.',
  },
  {
    id: 'pvp-math-2de-7',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut 10 % de 200 ?',
    options: ['20', '10', '40', '25'],
    explanation: 'Prendre 10 % revient à diviser par 10 : 200 ÷ 10 = 20.',
  },
  {
    id: 'pvp-math-2de-8',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut 100 − 25 ?',
    options: ['75', '65', '85', '70'],
    explanation: '100 − 25 = 75.',
  },
  {
    id: 'pvp-math-2de-9',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut 40 + 35 ?',
    options: ['75', '65', '85', '70'],
    explanation: '40 + 30 = 70, plus 5 = 75.',
  },
  {
    id: 'pvp-math-2de-10',
    niveau: '2de',
    famille: 'Maths',
    prompt: 'Combien vaut le triple de 20 (3 × 20) ?',
    options: ['60', '50', '80', '40'],
    explanation: '3 × 20 = 60.',
  },

  // --- 1re (Calcul mental rapide et accessible) ---
  {
    id: 'pvp-math-1re-1',
    niveau: '1re',
    famille: 'Maths',
    prompt: 'Combien vaut 7 × 9 ?',
    options: ['63', '56', '72', '54'],
    explanation: 'Table de 9 : 7 × 9 = 63.',
  },
  {
    id: 'pvp-math-1re-2',
    niveau: '1re',
    famille: 'Maths',
    prompt: 'Combien vaut 8 × 8 ?',
    options: ['64', '56', '72', '48'],
    explanation: '8 × 8 = 64.',
  },
  {
    id: 'pvp-math-1re-3',
    niveau: '1re',
    famille: 'Maths',
    prompt: 'Combien vaut 50 % de 120 ?',
    options: ['60', '50', '70', '40'],
    explanation: '50 % correspond à la moitié : la moitié de 120 est 60.',
  },
  {
    id: 'pvp-math-1re-4',
    niveau: '1re',
    famille: 'Maths',
    prompt: 'Combien vaut le double de 45 ?',
    options: ['90', '80', '85', '95'],
    explanation: '45 + 45 = 90.',
  },
  {
    id: 'pvp-math-1re-5',
    niveau: '1re',
    famille: 'Maths',
    prompt: 'Combien vaut 90 ÷ 3 ?',
    options: ['30', '20', '40', '25'],
    explanation: '9 ÷ 3 = 3, donc 90 ÷ 3 = 30.',
  },
  {
    id: 'pvp-math-1re-6',
    niveau: '1re',
    famille: 'Maths',
    prompt: 'Combien vaut 50 + 45 ?',
    options: ['95', '85', '90', '105'],
    explanation: '50 + 45 = 95.',
  },

  // --- Tle & Sup (Calcul mental rapide et accessible) ---
  {
    id: 'pvp-math-tle-1',
    niveau: 'Tle',
    famille: 'Maths',
    prompt: 'Combien vaut 9 × 4 ?',
    options: ['36', '32', '40', '28'],
    explanation: 'Table de 9 : 9 × 4 = 36.',
  },
  {
    id: 'pvp-math-tle-2',
    niveau: 'Tle',
    famille: 'Maths',
    prompt: 'Combien vaut 10 × 10 ?',
    options: ['100', '20', '90', '110'],
    explanation: '10 × 10 = 100.',
  },
  {
    id: 'pvp-math-tle-3',
    niveau: 'Tle',
    famille: 'Maths',
    prompt: 'Combien vaut 10 % de 400 ?',
    options: ['40', '20', '4', '80'],
    explanation: '10 % de 400 revient à diviser par 10 : 40.',
  },
  {
    id: 'pvp-math-tle-4',
    niveau: 'Tle',
    famille: 'Maths',
    prompt: 'Combien vaut 7 × 8 ?',
    options: ['56', '54', '48', '64'],
    explanation: 'Table de 7 et 8 : 7 × 8 = 56.',
  },
  {
    id: 'pvp-math-tle-5',
    niveau: 'Tle',
    famille: 'Maths',
    prompt: 'Combien vaut 80 ÷ 4 ?',
    options: ['20', '15', '25', '30'],
    explanation: '8 ÷ 4 = 2, donc 80 ÷ 4 = 20.',
  },
  {
    id: 'pvp-math-tle-6',
    niveau: 'Tle',
    famille: 'Maths',
    prompt: 'Combien vaut 70 + 50 ?',
    options: ['120', '110', '130', '100'],
    explanation: '7 dizaines + 5 dizaines = 12 dizaines, soit 120.',
  },
  {
    id: 'pvp-math-sup-1',
    niveau: 'sup',
    famille: 'Maths',
    prompt: 'Combien vaut 25 × 4 ?',
    options: ['100', '80', '90', '120'],
    explanation: '4 fois 25 vaut 100.',
  },
  {
    id: 'pvp-math-sup-2',
    niveau: 'sup',
    famille: 'Maths',
    prompt: 'Combien vaut 50 % de 300 ?',
    options: ['150', '100', '200', '125'],
    explanation: 'La moitié de 300 est 150.',
  },

  // ========================== FRANÇAIS (6e → Tle) ============================
  {
    id: 'pvp-fr-6e-1',
    niveau: '6e',
    famille: 'Français',
    prompt: 'Complète : « Il a ___ son vélo au garage. »',
    options: ['vendu', 'vendre', 'vendus', 'vendue'],
    explanation: 'On peut remplacer par « mordu » : c’est le participe passé « vendu ».',
  },
  {
    id: 'pvp-fr-6e-2',
    niveau: '6e',
    famille: 'Français',
    prompt: 'Dans « Les oiseaux chantent », quel est le sujet ?',
    options: ['Les oiseaux', 'chantent', 'oiseaux', 'Les'],
    explanation: '« Qui est-ce qui chante ? » → « Les oiseaux ».',
  },
  {
    id: 'pvp-fr-6e-3',
    niveau: '6e',
    famille: 'Français',
    prompt: 'Complète : « Elle ___ levée tôt ce matin. »',
    options: ['s’est', 'c’est', 'sait', 'ces'],
    explanation: 'Devant un verbe pronominal (« se lever »), on écrit « s’est ».',
  },
  {
    id: 'pvp-fr-6e-4',
    niveau: '6e',
    famille: 'Français',
    prompt: 'Quel est le pluriel de « un cheval » ?',
    options: ['des chevaux', 'des chevals', 'des chevaus', 'des chevales'],
    explanation: 'Les noms en -al font leur pluriel en -aux (sauf bal, carnaval, festival…).',
  },
  {
    id: 'pvp-fr-5e-1',
    niveau: '5e',
    famille: 'Français',
    prompt: 'Complète : « Je leur ___ donné rendez-vous. »',
    options: ['ai', 'es', 'est', 'ais'],
    explanation: 'Le sujet est « Je » : au passé composé, « J’ai donné ».',
  },
  {
    id: 'pvp-fr-5e-2',
    niveau: '5e',
    famille: 'Français',
    prompt: 'Complète : « Ils ont pris ___ affaires. »',
    options: ['leurs', 'leur', 'leures', 'l’heure'],
    explanation: 'Devant un nom pluriel (« affaires »), « leurs » prend un s.',
  },
  {
    id: 'pvp-fr-5e-3',
    niveau: '5e',
    famille: 'Français',
    prompt: 'Complète : « Tu veux du thé ___ du café ? »',
    options: ['ou', 'où', 'houx', 'août'],
    explanation: 'Quand on peut remplacer par « ou bien », on écrit « ou » sans accent.',
  },
  {
    id: 'pvp-fr-4e-1',
    niveau: '4e',
    famille: 'Français',
    prompt: 'Complète : « Les lettres que j’ai ___ hier. »',
    options: ['écrites', 'écrit', 'écrits', 'écrite'],
    explanation: 'Le COD « les lettres » (féminin pluriel) est placé avant « avoir » : on accorde !',
  },
  {
    id: 'pvp-fr-4e-2',
    niveau: '4e',
    famille: 'Français',
    prompt: 'Quelle figure de style dit : « Je meurs de faim » ?',
    options: ['Une hyperbole', 'Une comparaison', 'Un oxymore', 'Une anaphore'],
    explanation: 'Exagérer fortement une idée est une hyperbole.',
  },
  {
    id: 'pvp-fr-4e-3',
    niveau: '4e',
    famille: 'Français',
    prompt: 'Complète : « Mes amis ___ arrivés en avance. »',
    options: ['sont', 'son', 'sons', 'soit'],
    explanation: 'C’est le verbe être (« étaient arrivés ») : on écrit « sont ».',
  },
  {
    id: 'pvp-fr-3e-1',
    niveau: '3e',
    famille: 'Français',
    prompt: 'Dans « Fort comme un lion », quelle est la figure de style ?',
    options: ['Une comparaison', 'Une métaphore', 'Une hyperbole', 'Une litote'],
    explanation: 'La présence de l’outil comparatif « comme » signe une comparaison.',
  },
  {
    id: 'pvp-fr-3e-2',
    niveau: '3e',
    famille: 'Français',
    prompt: 'Complète au futur : « Demain, je ___ de mon mieux. »',
    options: ['ferai', 'ferais', 'faisais', 'fera'],
    explanation: 'Au futur simple avec « je », la terminaison est -ai sans s (« je ferai »).',
  },
  {
    id: 'pvp-fr-3e-3',
    niveau: '3e',
    famille: 'Français',
    prompt: 'Quel est l’antonyme (le contraire) du mot « éphémère » ?',
    options: ['Éternel / durable', 'Court', 'Fragile', 'Rapide'],
    explanation: 'Ce qui est éphémère ne dure qu’un instant ; son contraire est durable ou éternel.',
  },
  {
    id: 'pvp-fr-2de-1',
    niveau: '2de',
    famille: 'Français',
    prompt: 'Qui a écrit la pièce « Le Malade imaginaire » ?',
    options: ['Molière', 'Victor Hugo', 'Émile Zola', 'Voltaire'],
    explanation: 'Molière est le grand dramaturge de la comédie française au XVIIe siècle.',
  },
  {
    id: 'pvp-fr-2de-2',
    niveau: '2de',
    famille: 'Français',
    prompt: 'Qui est l’auteur du roman « Les Misérables » ?',
    options: ['Victor Hugo', 'Balzac', 'Flaubert', 'Camus'],
    explanation: 'Victor Hugo publie « Les Misérables » (Jean Valjean, Cosette, Gavroche) en 1862.',
  },
  {
    id: 'pvp-fr-2de-3',
    niveau: '2de',
    famille: 'Français',
    prompt: 'Complète : « Elle a ___ une belle robe. »',
    options: ['mis', 'mise', 'mit', 'mises'],
    explanation: 'Avec l’auxiliaire avoir, quand le COD (« une belle robe ») est après, on n’accorde pas.',
  },
  {
    id: 'pvp-fr-2de-4',
    niveau: '2de',
    famille: 'Français',
    prompt: 'Dire « La terre est un ballon bleu » (sans « comme »), c’est :',
    options: ['Une métaphore', 'Une comparaison', 'Une litote', 'Un pléonasme'],
    explanation: 'Une image directe sans mot comparatif (« comme », « tel ») est une métaphore.',
  },
  {
    id: 'pvp-fr-1re-1',
    niveau: '1re',
    famille: 'Français',
    prompt: 'Qui a écrit les célèbres « Fables » (« Le Corbeau et le Renard ») ?',
    options: ['Jean de La Fontaine', 'Racine', 'Corneille', 'Baudelaire'],
    explanation: 'Jean de La Fontaine est l’auteur des Fables au XVIIe siècle.',
  },
  {
    id: 'pvp-fr-1re-2',
    niveau: '1re',
    famille: 'Français',
    prompt: 'Au théâtre, comment appelle-t-on une longue réplique dite sans interruption ?',
    options: ['Une tirade', 'Un aparté', 'Une didascalie', 'Un entracte'],
    explanation: 'Une longue prise de parole d’un personnage est une tirade.',
  },
  {
    id: 'pvp-fr-tle-1',
    niveau: 'Tle',
    famille: 'Français',
    prompt: 'Complète : « Bien qu’il ___ tard, il révise encore. »',
    options: ['soit', 'est', 'serait', 'sera'],
    explanation: 'Après « bien que », on utilise toujours le subjonctif : « bien qu’il soit ».',
  },

  // ======================== HISTOIRE-GÉO (6e → Tle) ==========================
  {
    id: 'pvp-hg-6e-1',
    niveau: '6e',
    famille: 'Histoire-Géo',
    prompt: 'Quelle invention marque le début de l’Histoire (après la Préhistoire) ?',
    options: ['L’écriture', 'Le feu', 'La roue', 'L’avion'],
    explanation: 'L’apparition de l’écriture (vers 3300 av. J.-C.) marque l’entrée dans l’Histoire.',
  },
  {
    id: 'pvp-hg-6e-2',
    niveau: '6e',
    famille: 'Histoire-Géo',
    prompt: 'Dans quel pays actuel se trouvent les pyramides de Gizeh ?',
    options: ['En Égypte', 'En Grèce', 'En Italie', 'En Inde'],
    explanation: 'Les grandes pyramides des pharaons se trouvent en Égypte, près du Caire.',
  },
  {
    id: 'pvp-hg-6e-3',
    niveau: '6e',
    famille: 'Histoire-Géo',
    prompt: 'Quel est le plus grand océan de la planète ?',
    options: ['L’océan Pacifique', 'L’océan Atlantique', 'L’océan Indien', 'L’océan Arctique'],
    explanation: 'L’océan Pacifique couvre à lui seul près d’un tiers de la surface terrestre.',
  },
  {
    id: 'pvp-hg-5e-1',
    niveau: '5e',
    famille: 'Histoire-Géo',
    prompt: 'En quelle année Christophe Colomb arrive-t-il en Amérique ?',
    options: ['1492', '1789', '1515', '1914'],
    explanation: 'Christophe Colomb traverse l’Atlantique et atteint l’Amérique en 1492.',
  },
  {
    id: 'pvp-hg-5e-2',
    niveau: '5e',
    famille: 'Histoire-Géo',
    prompt: 'Quelle est la capitale de l’Espagne ?',
    options: ['Madrid', 'Barcelone', 'Lisbonne', 'Rome'],
    explanation: 'Madrid est la capitale de l’Espagne (Lisbonne est celle du Portugal).',
  },
  {
    id: 'pvp-hg-4e-1',
    niveau: '4e',
    famille: 'Histoire-Géo',
    prompt: 'En quelle année a débuté la Révolution française (prise de la Bastille) ?',
    options: ['1789', '1815', '1715', '1848'],
    explanation: 'La prise de la Bastille a lieu le 14 juillet 1789.',
  },
  {
    id: 'pvp-hg-4e-2',
    niveau: '4e',
    famille: 'Histoire-Géo',
    prompt: 'Quelle est la capitale de l’Italie ?',
    options: ['Rome', 'Milan', 'Venise', 'Athènes'],
    explanation: 'Rome est la capitale de l’Italie.',
  },
  {
    id: 'pvp-hg-3e-1',
    niveau: '3e',
    famille: 'Histoire-Géo',
    prompt: 'Quelles sont les dates de la Première Guerre mondiale ?',
    options: ['1914 – 1918', '1939 – 1945', '1870 – 1871', '1947 – 1991'],
    explanation: 'La Première Guerre mondiale dure de 1914 à l’armistice du 11 novembre 1918.',
  },
  {
    id: 'pvp-hg-3e-2',
    niveau: '3e',
    famille: 'Histoire-Géo',
    prompt: 'Quelles sont les dates de la Seconde Guerre mondiale ?',
    options: ['1939 – 1945', '1914 – 1918', '1929 – 1939', '1945 – 1962'],
    explanation: 'La Seconde Guerre mondiale oppose les Alliés à l’Axe de 1939 à 1945.',
  },
  {
    id: 'pvp-hg-3e-3',
    niveau: '3e',
    famille: 'Histoire-Géo',
    prompt: 'Quel mur célèbre est tombé le 9 novembre 1989 en Allemagne ?',
    options: ['Le mur de Berlin', 'La muraille de Chine', 'Le mur de l’Atlantique', 'Le mur d’Hadrien'],
    explanation: 'La chute du mur de Berlin en 1989 symbolise la fin de la guerre froide.',
  },
  {
    id: 'pvp-hg-2de-1',
    niveau: '2de',
    famille: 'Histoire-Géo',
    prompt: 'Quel roi de France était surnommé le « Roi-Soleil » ?',
    options: ['Louis XIV', 'Louis XVI', 'François Ier', 'Henri IV'],
    explanation: 'Louis XIV, qui a fait construire le château de Versailles, est le Roi-Soleil.',
  },
  {
    id: 'pvp-hg-2de-2',
    niveau: '2de',
    famille: 'Histoire-Géo',
    prompt: 'Sur quel continent se trouvent le Brésil et l’Argentine ?',
    options: ['L’Amérique du Sud', 'L’Europe', 'L’Afrique', 'L’Asie'],
    explanation: 'Le Brésil et l’Argentine sont les deux plus grands pays d’Amérique du Sud.',
  },
  {
    id: 'pvp-hg-2de-3',
    niveau: '2de',
    famille: 'Histoire-Géo',
    prompt: 'Quelle est la capitale de l’Allemagne ?',
    options: ['Berlin', 'Munich', 'Vienne', 'Bruxelles'],
    explanation: 'Berlin est la capitale de l’Allemagne.',
  },
  {
    id: 'pvp-hg-2de-4',
    niveau: '2de',
    famille: 'Histoire-Géo',
    prompt: 'Quel fleuve traverse la ville de Paris ?',
    options: ['La Seine', 'La Loire', 'Le Rhône', 'La Garonne'],
    explanation: 'La Seine traverse Paris avant de se jeter dans la Manche.',
  },
  {
    id: 'pvp-hg-1re-1',
    niveau: '1re',
    famille: 'Histoire-Géo',
    prompt: 'Quelle est la devise de la République française ?',
    options: ['Liberté, Égalité, Fraternité', 'Unité, Force, Progrès', 'Paix, Travail, Patrie', 'Ordre et Progrès'],
    explanation: '« Liberté, Égalité, Fraternité » est la devise issue de la Révolution française.',
  },
  {
    id: 'pvp-hg-1re-2',
    niveau: '1re',
    famille: 'Histoire-Géo',
    prompt: 'Quelle est la capitale du Japon ?',
    options: ['Tokyo', 'Pékin', 'Séoul', 'Bangkok'],
    explanation: 'Tokyo est la capitale et la plus grande métropole du Japon.',
  },
  {
    id: 'pvp-hg-tle-1',
    niveau: 'Tle',
    famille: 'Histoire-Géo',
    prompt: 'Qui a fondé la Ve République française en 1958 ?',
    options: ['Charles de Gaulle', 'Jean Moulin', 'Napoléon', 'Jules Ferry'],
    explanation: 'Le général de Gaulle fait adopter la Constitution de la Ve République en 1958.',
  },
  {
    id: 'pvp-hg-tle-2',
    niveau: 'Tle',
    famille: 'Histoire-Géo',
    prompt: 'Quels étaient les deux grands rivaux de la guerre froide ?',
    options: ['États-Unis et URSS', 'France et Royaume-Uni', 'Chine et Japon', 'Espagne et Italie'],
    explanation: 'Les États-Unis (bloc de l’Ouest) et l’URSS (bloc de l’Est) se sont opposés de 1947 à 1991.',
  },

  // ============================= SVT (6e → Tle) ==============================
  {
    id: 'pvp-svt-6e-1',
    niveau: '6e',
    famille: 'SVT',
    prompt: 'De quoi sont composés tous les êtres vivants ?',
    options: ['De cellules', 'De plumes', 'De feuilles', 'De roches'],
    explanation: 'Tous les êtres vivants (animaux, végétaux, bactéries) sont faits de cellules.',
  },
  {
    id: 'pvp-svt-6e-2',
    niveau: '6e',
    famille: 'SVT',
    prompt: 'De quoi une plante verte a-t-elle besoin pour pousser ?',
    options: ['D’eau et de lumière', 'De viande', 'D’obscurité totale', 'De plastique'],
    explanation: 'Les plantes utilisent l’eau, les sels minéraux, le CO₂ et la lumière du soleil.',
  },
  {
    id: 'pvp-svt-5e-1',
    niveau: '5e',
    famille: 'SVT',
    prompt: 'Quel gaz notre corps absorbe-t-il quand on respire pour vivre ?',
    options: ['Le dioxygène (O₂)', 'Le CO₂', 'L’hélium', 'La vapeur d’eau'],
    explanation: 'Nos poumons font passer le dioxygène (O₂) de l’air vers le sang.',
  },
  {
    id: 'pvp-svt-5e-2',
    niveau: '5e',
    famille: 'SVT',
    prompt: 'Quel organe fait circuler le sang dans tout le corps ?',
    options: ['Le cœur', 'L’estomac', 'Le foie', 'La rate'],
    explanation: 'Le cœur agit comme une pompe qui propulse le sang dans les vaisseaux.',
  },
  {
    id: 'pvp-svt-4e-1',
    niveau: '4e',
    famille: 'SVT',
    prompt: 'Comment appelle-t-on la roche en fusion qui sort d’un volcan ?',
    options: ['La lave', 'Le calcaire', 'Le charbon', 'Le glacier'],
    explanation: 'Le magma arrivé en surface lors d’une éruption volcanique s’appelle la lave.',
  },
  {
    id: 'pvp-svt-4e-2',
    niveau: '4e',
    famille: 'SVT',
    prompt: 'Quel organe commande nos mouvements via les nerfs ?',
    options: ['Le cerveau', 'Les poumons', 'Les reins', 'L’intestin'],
    explanation: 'Le cerveau et la moelle épinière forment le centre nerveux qui commande les muscles.',
  },
  {
    id: 'pvp-svt-3e-1',
    niveau: '3e',
    famille: 'SVT',
    prompt: 'Où se trouve l’ADN dans nos cellules ?',
    options: ['Dans le noyau', 'À l’extérieur du corps', 'Uniquement dans les os', 'Dans l’air'],
    explanation: 'Le noyau de chaque cellule contient l’ADN (porté par les chromosomes).',
  },
  {
    id: 'pvp-svt-3e-2',
    niveau: '3e',
    famille: 'SVT',
    prompt: 'À quoi sert un vaccin ?',
    options: ['À préparer nos défenses', 'À endormir le patient', 'À casser la fièvre', 'À remplacer l’eau'],
    explanation: 'Le vaccin entraîne le système immunitaire à reconnaître un microbe pour nous protéger.',
  },
  {
    id: 'pvp-svt-2de-1',
    niveau: '2de',
    famille: 'SVT',
    prompt: 'Grâce à quel phénomène les plantes produisent-elles du dioxygène à la lumière ?',
    options: ['La photosynthèse', 'La digestion', 'L’érosion', 'La fermentation'],
    explanation: 'Par la photosynthèse, les végétaux chlorophylliens captent la lumière et libèrent de l’O₂.',
  },
  {
    id: 'pvp-svt-2de-2',
    niveau: '2de',
    famille: 'SVT',
    prompt: 'Combien de paires de chromosomes possède l’être humain ?',
    options: ['23 paires (46)', '10 paires (20)', '50 paires (100)', '2 paires (4)'],
    explanation: 'Une cellule humaine compte 23 paires de chromosomes, soit 46 chromosomes au total.',
  },
  {
    id: 'pvp-svt-2de-3',
    niveau: '2de',
    famille: 'SVT',
    prompt: 'Quelle planète du système solaire est surnommée la « planète bleue » ?',
    options: ['La Terre', 'Mars', 'Jupiter', 'Vénus'],
    explanation: 'La Terre est appelée la planète bleue car les océans recouvrent 71 % de sa surface.',
  },
  {
    id: 'pvp-svt-1re-1',
    niveau: '1re',
    famille: 'SVT',
    prompt: 'Comment appelle-t-on les globules blancs qui défendent notre organisme ?',
    options: ['Les leucocytes', 'Les plaquettes', 'Les neurones', 'Les globules rouges'],
    explanation: 'Les leucocytes (globules blancs) sont les cellules de l’immunité.',
  },
  {
    id: 'pvp-svt-tle-1',
    niveau: 'Tle',
    famille: 'SVT',
    prompt: 'Quel pigment donne leur couleur verte aux feuilles des plantes ?',
    options: ['La chlorophylle', 'La mélanine', 'L’hémoglobine', 'La kératine'],
    explanation: 'La chlorophylle est le pigment vert qui capte l’énergie lumineuse dans les feuilles.',
  },

  // ======================= PHYSIQUE-CHIMIE (6e → Tle) ========================
  {
    id: 'pvp-pc-6e-1',
    niveau: '6e',
    famille: 'Physique-Chimie',
    prompt: 'À quelle température l’eau pure gèle-t-elle (devient glace) ?',
    options: ['0 °C', '100 °C', '−50 °C', '37 °C'],
    explanation: 'L’eau pure gèle à 0 °C et bout à 100 °C.',
  },
  {
    id: 'pvp-pc-6e-2',
    niveau: '6e',
    famille: 'Physique-Chimie',
    prompt: 'À quelle température l’eau pure bout-elle à pression normale ?',
    options: ['100 °C', '0 °C', '50 °C', '200 °C'],
    explanation: 'L’ébullition de l’eau pure a lieu à 100 °C.',
  },
  {
    id: 'pvp-pc-5e-1',
    niveau: '5e',
    famille: 'Physique-Chimie',
    prompt: 'Parmi ces matériaux, lequel laisse passer le courant électrique ?',
    options: ['Le cuivre (métal)', 'Le bois sec', 'Le plastique', 'Le verre'],
    explanation: 'Les métaux comme le cuivre sont des conducteurs électriques ; le plastique et le bois sont isolants.',
  },
  {
    id: 'pvp-pc-5e-2',
    niveau: '5e',
    famille: 'Physique-Chimie',
    prompt: 'Comment s’appelle le passage de l’eau de l’état solide (glace) à liquide ?',
    options: ['La fusion', 'La solidification', 'La vaporisation', 'La condensation'],
    explanation: 'Quand un glaçon fond, il passe de l’état solide à l’état liquide : c’est la fusion.',
  },
  {
    id: 'pvp-pc-4e-1',
    niveau: '4e',
    famille: 'Physique-Chimie',
    prompt: 'Quelle est la formule chimique de la molécule d’eau ?',
    options: ['H₂O', 'CO₂', 'O₂', 'NaCl'],
    explanation: 'Une molécule d’eau est formée de 2 atomes d’hydrogène (H) et 1 atome d’oxygène (O).',
  },
  {
    id: 'pvp-pc-4e-2',
    niveau: '4e',
    famille: 'Physique-Chimie',
    prompt: 'Pendant un orage, pourquoi voit-on l’éclair avant d’entendre le tonnerre ?',
    options: ['La lumière va plus vite que le son', 'Le son va plus vite', 'L’éclair est plus proche', 'C’est une illusion'],
    explanation: 'La lumière voyage à 300 000 km/s (quasi instantané) alors que le son va à ~340 m/s.',
  },
  {
    id: 'pvp-pc-3e-1',
    niveau: '3e',
    famille: 'Physique-Chimie',
    prompt: 'Une solution dont le pH vaut 2 (comme le jus de citron) est :',
    options: ['Acide', 'Basique', 'Neutre', 'Sucrée'],
    explanation: 'Un pH inférieur à 7 est acide, égal à 7 est neutre, et supérieur à 7 est basique.',
  },
  {
    id: 'pvp-pc-3e-2',
    niveau: '3e',
    famille: 'Physique-Chimie',
    prompt: 'Quel est le pH de l’eau pure (solution neutre) ?',
    options: ['7', '0', '14', '1'],
    explanation: 'Sur l’échelle de pH (de 0 à 14), la neutralité correspond exactement à pH = 7.',
  },
  {
    id: 'pvp-pc-2de-1',
    niveau: '2de',
    famille: 'Physique-Chimie',
    prompt: 'Quel est le symbole chimique de l’élément Fer ?',
    options: ['Fe', 'F', 'Fr', 'Fi'],
    explanation: 'Le symbole du fer est Fe (F est le fluor).',
  },
  {
    id: 'pvp-pc-2de-2',
    niveau: '2de',
    famille: 'Physique-Chimie',
    prompt: 'En quelle unité mesure-t-on la tension électrique (ex. une pile de 9 V) ?',
    options: ['Le volt (V)', 'Le mètre (m)', 'Le gramme (g)', 'La seconde (s)'],
    explanation: 'La tension électrique se mesure en volts (V) à l’aide d’un voltmètre.',
  },
  {
    id: 'pvp-pc-2de-3',
    niveau: '2de',
    famille: 'Physique-Chimie',
    prompt: 'Quelle particule de l’atome porte une charge électrique négative (−) ?',
    options: ['L’électron', 'Le proton', 'Le neutron', 'Le noyau'],
    explanation: 'Les électrons sont négatifs (−), les protons sont positifs (+) et les neutrons sont neutres.',
  },
  {
    id: 'pvp-pc-1re-1',
    niveau: '1re',
    famille: 'Physique-Chimie',
    prompt: 'Une voiture roule à 80 km/h pendant 2 heures. Quelle distance parcourt-elle ?',
    options: ['160 km', '40 km', '82 km', '240 km'],
    explanation: 'Distance = vitesse × temps : 80 × 2 = 160 km.',
  },
  {
    id: 'pvp-pc-tle-1',
    niveau: 'Tle',
    famille: 'Physique-Chimie',
    prompt: 'Quel gaz est majoritaire (environ 78 %) dans l’air que nous respirons ?',
    options: ['Le diazote (N₂)', 'Le dioxygène (O₂)', 'Le CO₂', 'L’hélium'],
    explanation: 'L’air contient environ 78 % de diazote (N₂) et 21 % de dioxygène (O₂).',
  },

  // =========================== ANGLAIS (6e → Tle) ============================
  {
    id: 'pvp-en-6e-1',
    niveau: '6e',
    famille: 'Anglais',
    prompt: 'Complète : « She ___ fifteen years old. »',
    options: ['is', 'has', 'have', 'are'],
    explanation: 'En anglais, on utilise le verbe BE (être) pour dire son âge : « She is 15 ».',
  },
  {
    id: 'pvp-en-6e-2',
    niveau: '6e',
    famille: 'Anglais',
    prompt: 'Comment dit-on « merci » en anglais ?',
    options: ['Thank you', 'Please', 'Sorry', 'Hello'],
    explanation: '« Thank you » (ou « Thanks ») signifie « merci ».',
  },
  {
    id: 'pvp-en-5e-1',
    niveau: '5e',
    famille: 'Anglais',
    prompt: 'Complète : « ___ you speak English? »',
    options: ['Do', 'Are', 'Have', 'Is'],
    explanation: 'Au présent simple avec « you », on pose la question avec l’auxiliaire « Do ».',
  },
  {
    id: 'pvp-en-5e-2',
    niveau: '5e',
    famille: 'Anglais',
    prompt: 'Que signifie le mot anglais « always » ?',
    options: ['Toujours', 'Jamais', 'Parfois', 'Demain'],
    explanation: '« Always » signifie « toujours » (« never » = jamais, « sometimes » = parfois).',
  },
  {
    id: 'pvp-en-4e-1',
    niveau: '4e',
    famille: 'Anglais',
    prompt: 'Quel est le passé (prétérit) du verbe « to go » (aller) ?',
    options: ['went', 'goed', 'gone', 'going'],
    explanation: 'To go est un verbe irrégulier : go → went → gone.',
  },
  {
    id: 'pvp-en-4e-2',
    niveau: '4e',
    famille: 'Anglais',
    prompt: 'Quel est le pluriel irrégulier de « one child » (un enfant) ?',
    options: ['two children', 'two childs', 'two childrens', 'two child'],
    explanation: 'Au pluriel, « child » devient « children ».',
  },
  {
    id: 'pvp-en-3e-1',
    niveau: '3e',
    famille: 'Anglais',
    prompt: 'Que signifie le faux ami anglais « library » ?',
    options: ['Une bibliothèque', 'Une librairie', 'La liberté', 'Un cahier'],
    explanation: '« A library » est une bibliothèque (une librairie où l’on achète se dit « a bookshop »).',
  },
  {
    id: 'pvp-en-3e-2',
    niveau: '3e',
    famille: 'Anglais',
    prompt: 'Comment dit-on « hier » en anglais ?',
    options: ['Yesterday', 'Tomorrow', 'Today', 'Tonight'],
    explanation: 'Yesterday = hier ; Today = aujourd’hui ; Tomorrow = demain.',
  },
  {
    id: 'pvp-en-2de-1',
    niveau: '2de',
    famille: 'Anglais',
    prompt: 'Que signifie le faux ami anglais « actually » ?',
    options: ['En fait / réellement', 'Actuellement', 'Demain', 'Vite'],
    explanation: '« Actually » veut dire « en fait ». Pour dire « actuellement », on dit « currently ».',
  },
  {
    id: 'pvp-en-2de-2',
    niveau: '2de',
    famille: 'Anglais',
    prompt: 'Complète le comparatif : « This car is ___ than mine. » (plus rapide)',
    options: ['faster', 'more fast', 'fastest', 'fast'],
    explanation: 'Pour un adjectif court comme « fast », le comparatif se forme avec -er : « faster ».',
  },
  {
    id: 'pvp-en-1re-1',
    niveau: '1re',
    famille: 'Anglais',
    prompt: 'Complète : « I am interested ___ music. »',
    options: ['in', 'on', 'at', 'for'],
    explanation: 'On dit toujours « to be interested IN something ».',
  },
  {
    id: 'pvp-en-tle-1',
    niveau: 'Tle',
    famille: 'Anglais',
    prompt: 'Que signifie le mot de liaison « However » ?',
    options: ['Cependant / toutefois', 'De plus', 'Par conséquent', 'Par exemple'],
    explanation: '« However » exprime l’opposition : « cependant / toutefois ».',
  },

  // =========================== ESPAGNOL (6e → Tle) ===========================
  {
    id: 'pvp-es-6e-1',
    niveau: '6e',
    famille: 'Espagnol',
    prompt: 'Comment dit-on « Bonjour » en espagnol ?',
    options: ['Hola / Buenos días', 'Adiós', 'Gracias', 'Por favor'],
    explanation: '« Hola » (salut/bonjour) et « Buenos días » servent à saluer.',
  },
  {
    id: 'pvp-es-5e-1',
    niveau: '5e',
    famille: 'Espagnol',
    prompt: 'Comment dit-on « J’ai 15 ans » en espagnol ?',
    options: ['Tengo quince años', 'Soy quince años', 'Estoy quince años', 'Hay quince años'],
    explanation: 'On utilise le verbe « tener » (avoir) : « Tengo quince años ».',
  },
  {
    id: 'pvp-es-4e-1',
    niveau: '4e',
    famille: 'Espagnol',
    prompt: 'Complète : « Madrid ___ en España. » (situer un lieu)',
    options: ['está', 'es', 'tiene', 'hace'],
    explanation: 'Pour localiser une ville ou un objet dans l’espace, on emploie toujours « estar ».',
  },
  {
    id: 'pvp-es-3e-1',
    niveau: '3e',
    famille: 'Espagnol',
    prompt: 'Que signifie « Muchas gracias » ?',
    options: ['Merci beaucoup', 'S’il te plaît', 'À demain', 'Excuse-moi'],
    explanation: '« Muchas gracias » signifie « Merci beaucoup ».',
  },
  {
    id: 'pvp-es-2de-1',
    niveau: '2de',
    famille: 'Espagnol',
    prompt: 'Complète : « Me ___ las películas. » (J’aime les films)',
    options: ['gustan', 'gusta', 'gusto', 'gustas'],
    explanation: 'Avec un nom pluriel (« las películas »), le verbe gustar prend un n : « Me gustan ».',
  },
  {
    id: 'pvp-es-2de-2',
    niveau: '2de',
    famille: 'Espagnol',
    prompt: 'Que signifie le mot espagnol « mañana » ?',
    options: ['Demain (ou le matin)', 'Hier', 'Jamais', 'Toujours'],
    explanation: '« Mañana » signifie « demain » (et « la mañana » signifie « le matin »).',
  },
  {
    id: 'pvp-es-1re-1',
    niveau: '1re',
    famille: 'Espagnol',
    prompt: 'Que signifie le faux ami « estar embarazada » ?',
    options: ['Être enceinte', 'Être gênée', 'Être en retard', 'Être ravie'],
    explanation: 'Faux ami célèbre : « embarazada » veut dire « enceinte » !',
  },
  {
    id: 'pvp-es-tle-1',
    niveau: 'Tle',
    famille: 'Espagnol',
    prompt: 'Que signifie le connecteur « Sin embargo » ?',
    options: ['Cependant / pourtant', 'Donc', 'Car', 'Ensuite'],
    explanation: '« Sin embargo » est le connecteur d’opposition « cependant / toutefois ».',
  },

  // ======================== PHILOSOPHIE & SES (Lycée) ========================
  {
    id: 'pvp-philo-tle-1',
    niveau: 'Tle',
    famille: 'Philosophie',
    prompt: 'Quel philosophe a écrit « Je pense, donc je suis » ?',
    options: ['René Descartes', 'Platon', 'Karl Marx', 'Aristote'],
    explanation: 'C’est la célèbre formule du cogito de René Descartes.',
  },
  {
    id: 'pvp-philo-tle-2',
    niveau: 'Tle',
    famille: 'Philosophie',
    prompt: 'À quel philosophe grec associe-t-on la devise « Connais-toi toi-même » ?',
    options: ['Socrate', 'Descartes', 'Nietzsche', 'Sartre'],
    explanation: 'Socrate invite chacun à examiner ses propres croyances par le dialogue.',
  },
  {
    id: 'pvp-philo-tle-3',
    niveau: 'Tle',
    famille: 'Philosophie',
    prompt: 'Agir « par devoir » morale (et non par intérêt personnel), c’est la morale de :',
    options: ['Kant', 'Épicure', 'Freud', 'Machiavel'],
    explanation: 'Pour Emmanuel Kant, une action est morale si elle est accomplie par devoir.',
  },
  {
    id: 'pvp-philo-tle-4',
    niveau: 'Tle',
    famille: 'Philosophie',
    prompt: 'Quel auteur a développé la théorie de l’inconscient et la psychanalyse ?',
    options: ['Sigmund Freud', 'Jean-Jacques Rousseau', 'Platon', 'Montesquieu'],
    explanation: 'Sigmund Freud fonde la psychanalyse autour de l’hypothèse de l’inconscient psychique.',
  },
  {
    id: 'pvp-ses-2de-1',
    niveau: '2de',
    famille: 'SES',
    prompt: 'Comment appelle-t-on la hausse générale et durable des prix ?',
    options: ['L’inflation', 'La croissance', 'L’épargne', 'La productivité'],
    explanation: 'L’inflation est l’augmentation générale et durable du niveau des prix.',
  },
  {
    id: 'pvp-ses-2de-2',
    niveau: '2de',
    famille: 'SES',
    prompt: 'La partie du revenu qui n’est pas dépensée mais mise de côté s’appelle :',
    options: ['L’épargne', 'La consommation', 'L’impôt', 'Le chiffre d’affaires'],
    explanation: 'Le revenu disponible se partage entre la consommation et l’épargne.',
  },
  {
    id: 'pvp-ses-1re-1',
    niveau: '1re',
    famille: 'SES',
    prompt: 'Sur un marché, si un produit devient très rare et très demandé, son prix :',
    options: ['Augmente', 'Baisse', 'Devient gratuit', 'Ne bouge jamais'],
    explanation: 'Loi de l’offre et de la demande : ce qui est rare et très demandé voit son prix monter.',
  },
  {
    id: 'pvp-ses-tle-1',
    niveau: 'Tle',
    famille: 'SES',
    prompt: 'Comment appelle-t-on une situation où une seule entreprise vend sur un marché ?',
    options: ['Un monopole', 'Une concurrence', 'Une faillite', 'Une coopérative'],
    explanation: 'Un monopole désigne un marché où il n’y a qu’un seul vendeur face aux acheteurs.',
  },

  // =================== SUPÉRIEUR (L1 → M2, par filière) ======================
  // --- DROIT ---
  {
    id: 'pvp-sup-droit-1',
    niveau: 'sup',
    famille: 'Droit',
    prompt: 'Quel texte est au sommet de la hiérarchie des normes en France ?',
    options: ['La Constitution', 'Le décret', 'L’arrêté municipal', 'Le règlement intérieur'],
    explanation: 'La Constitution de 1958 est la norme suprême de l’ordre juridique interne.',
  },
  {
    id: 'pvp-sup-droit-2',
    niveau: 'sup',
    famille: 'Droit',
    prompt: 'Quelle juridiction juge les crimes les plus graves en France ?',
    options: ['La cour d’assises', 'Le tribunal de police', 'Le conseil de prud’hommes', 'Le tribunal de commerce'],
    explanation: 'Les contraventions vont au tribunal de police, les délits au correctionnel et les crimes aux assises.',
  },
  {
    id: 'pvp-sup-droit-3',
    niveau: 'sup',
    famille: 'Droit',
    prompt: 'Quel tribunal règle les litiges entre un salarié et son employeur ?',
    options: ['Le conseil de prud’hommes', 'La cour d’assises', 'Le tribunal administratif', 'Le juge des enfants'],
    explanation: 'Le conseil de prud’hommes est compétent pour les litiges liés au contrat de travail privé.',
  },
  {
    id: 'pvp-sup-droit-4',
    niveau: 'sup',
    famille: 'Droit',
    prompt: 'En France, qui vote les lois au Parlement ?',
    options: ['L’Assemblée nationale et le Sénat', 'Les maires', 'Les préfets', 'La police'],
    explanation: 'Le pouvoir législatif appartient au Parlement, composé de l’Assemblée nationale et du Sénat.',
  },

  // --- ÉCONOMIE-GESTION ---
  {
    id: 'pvp-sup-eco-1',
    niveau: 'sup',
    famille: 'Économie-gestion',
    prompt: 'Que mesure le PIB (Produit Intérieur Brut) d’un pays ?',
    options: ['La richesse produite', 'Le nombre d’habitants', 'La superficie', 'La dette seule'],
    explanation: 'Le PIB mesure la valeur totale des biens et services produits dans un pays sur un an.',
  },
  {
    id: 'pvp-sup-eco-2',
    niveau: 'sup',
    famille: 'Économie-gestion',
    prompt: 'Quand les recettes d’une entreprise dépassent ses charges, elle réalise :',
    options: ['Un bénéfice', 'Une perte', 'Un impôt', 'Un emprunt'],
    explanation: 'Résultat = Produits (recettes) − Charges (coûts). S’il est positif, c’est un bénéfice.',
  },
  {
    id: 'pvp-sup-eco-3',
    niveau: 'sup',
    famille: 'Économie-gestion',
    prompt: 'Quel organisme émet les billets en euros et fixe les taux directeurs ?',
    options: ['La Banque centrale européenne', 'Le FMI', 'L’ONU', 'L’INSEE'],
    explanation: 'La BCE (à Francfort) conduit la politique monétaire de la zone euro.',
  },
  {
    id: 'pvp-sup-eco-4',
    niveau: 'sup',
    famille: 'Économie-gestion',
    prompt: 'En marketing, les « 4P » désignent : Produit, Prix, Place (distribution) et :',
    options: ['Promotion (communication)', 'Personnel', 'Plafond', 'Prêt'],
    explanation: 'Le mix-marketing de McCarthy repose sur Product, Price, Place, Promotion.',
  },

  // --- PSYCHOLOGIE ---
  {
    id: 'pvp-sup-psycho-1',
    niveau: 'sup',
    famille: 'Psychologie',
    prompt: 'Quelle mémoire garde quelques secondes un numéro de téléphone qu’on vient d’entendre ?',
    options: ['La mémoire à court terme', 'La mémoire à long terme', 'L’oubli', 'Le réflexe'],
    explanation: 'La mémoire à court terme (ou mémoire de travail) retient une info quelques secondes.',
  },
  {
    id: 'pvp-sup-psycho-2',
    niveau: 'sup',
    famille: 'Psychologie',
    prompt: 'Dans l’expérience de Pavlov avec son chien, la cloche déclenche :',
    options: ['Un réflexe conditionné', 'Le sommeil profond', 'La parole', 'L’amnésie'],
    explanation: 'En associant la cloche à la nourriture, le chien finit par saliver au seul son de la cloche.',
  },
  {
    id: 'pvp-sup-psycho-3',
    niveau: 'sup',
    famille: 'Psychologie',
    prompt: 'Comment s’appelle la peur intense et irrationnelle d’un objet ou d’une situation ?',
    options: ['Une phobie', 'Une euphorie', 'Une empathie', 'Une nostalgie'],
    explanation: 'Une phobie (ex. arachnophobie, claustrophobie) est une peur irraisonnée et persistante.',
  },
  {
    id: 'pvp-sup-psycho-4',
    niveau: 'sup',
    famille: 'Psychologie',
    prompt: 'Quelle capacité permet de comprendre et ressentir les émotions d’autrui ?',
    options: ['L’empathie', 'L’amnésie', 'L’apathie', 'L’impulsivité'],
    explanation: 'L’empathie est la faculté de se mettre à la place d’autrui pour percevoir ce qu’il ressent.',
  },

  // --- STAPS ---
  {
    id: 'pvp-sup-staps-1',
    niveau: 'sup',
    famille: 'STAPS',
    prompt: 'Quel muscle situé à l’avant du bras permet de plier le coude ?',
    options: ['Le biceps', 'Le mollet', 'Les abdominaux', 'Le fessier'],
    explanation: 'Le biceps brachial fléchit l’avant-bras sur le bras (le triceps l’étend).',
  },
  {
    id: 'pvp-sup-staps-2',
    niveau: 'sup',
    famille: 'STAPS',
    prompt: 'Quel grand muscle forme le devant de la cuisse et permet d’étendre le genou ?',
    options: ['Le quadriceps', 'Le trapèze', 'Le pectoral', 'Le deltoïde'],
    explanation: 'Le quadriceps (4 chefs musculaires) est l’extenseur principal du genou.',
  },
  {
    id: 'pvp-sup-staps-3',
    niveau: 'sup',
    famille: 'STAPS',
    prompt: 'Lors d’un marathon (effort long), quelle filière énergétique domine ?',
    options: ['La filière aérobie (avec O₂)', 'Le sprint pur sans O₂', 'L’apnée', 'L’immobilité'],
    explanation: 'Les efforts d’endurance utilisent le dioxygène (filière aérobie).',
  },
  {
    id: 'pvp-sup-staps-4',
    niveau: 'sup',
    famille: 'STAPS',
    prompt: 'Que relie un tendon dans le corps humain ?',
    options: ['Un muscle à un os', 'Deux os entre eux', 'Deux poumons', 'La peau au sang'],
    explanation: 'Le tendon attache le muscle à l’os (tandis que le ligament relie deux os d’une articulation).',
  },

  // --- SANTÉ / PASS ---
  {
    id: 'pvp-sup-sante-1',
    niveau: 'sup',
    famille: 'Santé',
    prompt: 'Quel vaisseau sanguin transporte le sang qui part du cœur vers les organes ?',
    options: ['Une artère', 'Une veine', 'Un nerf', 'Une bronche'],
    explanation: 'Les artères partent du cœur vers les organes ; les veines ramènent le sang vers le cœur.',
  },
  {
    id: 'pvp-sup-sante-2',
    niveau: 'sup',
    famille: 'Santé',
    prompt: 'Quelle est la température normale moyenne du corps humain au repos ?',
    options: ['37 °C', '42 °C', '25 °C', '50 °C'],
    explanation: 'L’homéostasie maintient la température corporelle humaine autour de 37 °C.',
  },
  {
    id: 'pvp-sup-sante-3',
    niveau: 'sup',
    famille: 'Santé',
    prompt: 'Quel organe filtre le sang pour fabriquer l’urine ?',
    options: ['Le rein', 'L’estomac', 'Le poumon', 'Le pancréas'],
    explanation: 'Les deux reins filtrent le sang en continu et éliminent les déchets dans l’urine.',
  },
  {
    id: 'pvp-sup-sante-4',
    niveau: 'sup',
    famille: 'Santé',
    prompt: 'Quelle hormone produite par le pancréas fait baisser le taux de sucre dans le sang ?',
    options: ['L’insuline', 'L’adrénaline', 'La mélatonine', 'La kératine'],
    explanation: 'L’insuline est l’hormone hypoglycémiante qui régule la glycémie.',
  },
]

function itemVersModeQuestion(
  item: QuestionPvpItem,
  rng: () => number,
  subjectLabel: string,
  suffix: string = '',
): ModeQuestion {
  const bonne = item.options[0]
  const options = shuffleWith(rng, [...item.options])
  return {
    id: suffix ? `${item.id}${suffix}` : item.id,
    prompt: item.prompt,
    options,
    correctIndex: options.indexOf(bonne),
    explanation: item.explanation,
    subject: subjectLabel,
  }
}

/**
 * Construit un pool de questions PvP courtes et réflexives pour une matière et
 * une classe données. Priorise la matière et le niveau exacts de l'élève, puis
 * élargit aux niveaux voisins de LA MÊME MATIÈRE pour garantir que le duel
 * reste 100 % dans sa matière (ex. 100 % calcul mental en Maths).
 */
export function questionsPvpPour({
  subject,
  grade,
  count = 30,
  seed = 'pvp',
}: {
  subject?: string | null
  grade?: string | null
  count?: number
  seed?: string
}): ModeQuestion[] {
  const rng = seededRng(`pvp:${seed}:${subject ?? ''}:${grade ?? ''}`)
  const niveau = niveauPvpDe(grade)
  const famille = familleMatierePvp(subject, grade)
  const ordreNiveaux = VOISINS_NIVEAU[niveau]
  const label = subject?.trim() || famille || 'Duel'
  // Une matière que la banque ne connaît pas se joue en mélange.
  const estDuelGeneral =
    !famille || !subject?.trim() || subject.trim().toLowerCase() === 'duel en direct'

  // Les maths se fabriquent (lib/duel/calculs). Le primaire n'a rien d'autre ici :
  // la banque commence en 6e.
  if (famille === 'Maths' || cycleOf(grade) === 'primaire') {
    return calculsDuDuel(`${seed}:${subject ?? ''}`, grade, count)
  }

  // 1. Questions de la famille de matière de l'élève, triées par proximité de niveau.
  const deLaFamille = ordreNiveaux.flatMap((niv) =>
    shuffleWith(
      rng,
      BANQUE_QUESTIONS_PVP.filter((q) => q.famille === famille && q.niveau === niv),
    ),
  )

  const choisis: { item: QuestionPvpItem; suffix: string }[] = []
  const vus = new Set<string>()

  for (const item of deLaFamille) {
    if (vus.has(item.id)) continue
    vus.add(item.id)
    choisis.push({ item, suffix: '' })
    if (choisis.length >= count) break
  }

  // 2. Si c'est un duel général (« Duel en direct »), on ouvre aux autres
  //    matières du niveau de l'élève. Si c'est un duel de matière spécifique,
  //    on re-mélange les questions de la matière avant tout pour ne JAMAIS
  //    injecter du Droit ou de la SVT dans un duel de Maths !
  if (choisis.length < count) {
    if (!estDuelGeneral && deLaFamille.length > 0) {
      let passe = 2
      while (choisis.length < count) {
        const remelange = shuffleWith(rng, [...deLaFamille])
        for (const item of remelange) {
          choisis.push({ item, suffix: `#r${passe}` })
          if (choisis.length >= count) break
        }
        passe++
      }
    } else {
      const autresDuNiveau = ordreNiveaux.flatMap((niv) =>
        shuffleWith(
          rng,
          BANQUE_QUESTIONS_PVP.filter((q) => q.famille !== famille && q.niveau === niv),
        ),
      )
      for (const item of autresDuNiveau) {
        if (vus.has(item.id)) continue
        vus.add(item.id)
        choisis.push({ item, suffix: '' })
        if (choisis.length >= count) break
      }
    }
  }

  return choisis.map(({ item, suffix }) => itemVersModeQuestion(item, rng, label, suffix))
}
