// Types du module Test (miroir des tables supabase/schema/002_quizzes.sql).

export type Quiz = {
  id: string
  title: string
  subject: string
  grade_level: string | null
  chapter: string | null
  is_free: boolean
}

// Classes proposées à l'onboarding, du CP à la Terminale, dans l'ordre
// scolaire. Le lycée se dédouble au cycle terminal : la voie GÉNÉRALE et la
// voie TECHNOLOGIQUE ne suivent ni les mêmes matières ni les mêmes programmes,
// et sont donc deux classes distinctes ici. Leur regroupement par cycle et
// l'endroit où vit leur contenu se lisent dans `lib/grades.ts`.
export const GRADE_LEVELS = [
  'CP',
  'CE1',
  'CE2',
  'CM1',
  'CM2',
  '6e',
  '5e',
  '4e',
  '3e',
  '2de',
  '1re',
  '1re techno',
  'Tle',
  'Tle techno',
  // LE SUPÉRIEUR (03/11/2026, étendu L1 → M2) : une classe par cursus et par
  // année, comme la voie techno — le cursus et ses matières vivent dans
  // lib/superieur/cursus.ts, qui doit redonner exactement cette liste (un test
  // le vérifie).
  'L1 droit',
  'L2 droit',
  'L3 droit',
  'M1 droit',
  'M2 droit',
  'PASS',
  'L2 sante',
  'L3 sante',
  'M1 sante',
  'M2 sante',
  'L1 staps',
  'L2 staps',
  'L3 staps',
  'M1 staps',
  'M2 staps',
  'L1 psycho',
  'L2 psycho',
  'L3 psycho',
  'M1 psycho',
  'M2 psycho',
  'L1 eco',
  'L2 eco',
  'L3 eco',
  'M1 eco',
  'M2 eco',
  'L1 sportbiz',
  'L2 sportbiz',
  'L3 sportbiz',
  'L1 bio',
  'L2 bio',
  'L3 bio',
  'L1 info',
  'L2 info',
  'L3 info',
  'L1 histoire',
  'L2 histoire',
  'L3 histoire',
  'L1 lea',
  'L2 lea',
  'L3 lea',
  'L1 aes',
  'L2 aes',
  'L3 aes',
  'L1 socio',
  'L2 socio',
  'L3 socio',
] as const
export type GradeLevel = (typeof GRADE_LEVELS)[number]
/** Les classes du supérieur (« L1 droit », « M2 droit », « PASS »…), sous-ensemble de GradeLevel. */
export type ClasseSup = Extract<GradeLevel, 'PASS' | `${'L' | 'M'}${1 | 2 | 3} ${string}`>

// Réviser : matières → chapitres → leçons (migration 008).
export type SubjectCategory =
  | 'college'
  | 'tronc_commun'
  | 'specialite'
  | 'option'
  | 'culture'

export type Subject = {
  id: string
  slug: string
  name: string
  icon: string
  color: string
  category: SubjectCategory
  levels: string[]
  // Matière HORS-NIVEAU (ex. Culture générale) : quand défini, ses chapitres
  // (« thèmes ») sont lus à CE niveau fixe (« tous ») au lieu de la classe de
  // l'élève. Optionnel tant que la migration 150 n'est pas exécutée.
  fixed_level?: string | null
}

// Le niveau des contenus HORS-PROGRAMME, communs à toutes les classes
// (Culture générale). Valeur portée par `chapters.level`, `quizzes.grade_level`
// et `subjects.fixed_level` — d'où la constante partagée plutôt qu'un littéral
// recopié : une requête qui l'oublie rend le contenu invisible sans rien casser.
export const HORS_NIVEAU = 'tous'

// Carte mentale d'un chapitre (chapters.mind_map, migration 029).
// Réservée aux abonnés : les gratuits voient la tuile mais ne peuvent pas l'ouvrir.
export type MindMapBranch = { titre: string; enfants: string[] }
export type MindMapData = { centre: string; branches: MindMapBranch[] }

export type Chapter = {
  id: string
  subject_id: string
  level: string
  title: string
  position: number
  /** Le chapitre officiel du programme (migration des thèmes) — présent quand
   *  la lecture l'a demandé (le catalogue de la classe, pour la loupe globale). */
  theme?: string | null
  // EXISTENCE de la carte mentale (colonne générée, migration 181). Le CONTENU
  // (`chapters.mind_map`) n'est PAS dans ce type : il est révoqué pour anon et
  // authenticated, et ne se lit que par la RPC `chapter_mind_map`, qui vérifie
  // l'abonnement. Cf. `lib/mind-map-access.ts`.
  has_mind_map?: boolean
}

// Colonnes de `chapters` lisibles par tout le monde. À utiliser à la place d'un
// `select('*')` : après la migration 182, `*` inclut `mind_map` (contenu payant,
// révoqué) et PostgREST répond « permission denied » — ce qui casserait Réviser
// en entier. Ajouter ici toute colonne publique future.
//
// `has_mind_map` en fait partie : elle est publique (la migration 182 la
// ré-accorde explicitement) et le type `Chapter` la déclare. Sans elle ici,
// le champ arrivait toujours à `undefined` sur les objets issus de ces
// requêtes — un champ mort qui piégeait quiconque s'y fierait.
export const CHAPTER_COLUMNS =
  'id, subject_id, level, title, position, has_mind_map'

export type Lesson = {
  id: string
  chapter_id: string
  title: string
  thumbnail_url: string | null
  content: string | null
  position: number
  // Supports du template « structure des cours » (migration 025) — optionnels
  // tant que la migration n'est pas exécutée partout.
  studygram_url?: string | null
  // EXISTENCE de la fiche de révision (colonne générée, migration 184). Son
  // CONTENU n'est plus jamais transporté ici : il est payant, et se lit par la
  // RPC `lesson_revision_sheet` (cf. lib/revision-access.ts).
  has_revision_sheet?: boolean
}

// Colonnes de `lessons` lisibles par tout le monde. Même raison d'être que
// CHAPTER_COLUMNS : après la migration 185, un `select('*')` inclurait
// `revision_sheet` (contenu payant, révoqué) et PostgREST répondrait
// « permission denied », ce qui casserait Réviser en entier.
//
// `content` (le cours) est volontairement DANS la liste : `lib/premium.ts`
// annonce « Cours & quiz de base » dans l'offre gratuite. Seule la fiche est
// payante. Ajouter ici toute colonne publique future — et dans la 185.
export const LESSON_COLUMNS =
  'id, chapter_id, title, thumbnail_url, content, position, studygram_url, has_revision_sheet'

// Support consulté d'une leçon (table lesson_activities, migration 025).
export type LessonActivityKind = 'revision' | 'studygram'

// Onglet Moi : habitudes, badges, trajets (migration 010).
export type HabitValidationType = 'auto_revision' | 'auto_commute' | 'manual'

export type HabitCatalogEntry = {
  id: string
  title: string
  icon: string
  rationale: string
  validation_type: HabitValidationType
  default_target: Record<string, unknown>
}

export type Habit = {
  id: string
  catalog_id: string
  target: Record<string, unknown>
  created_at: string
  habit_catalog: HabitCatalogEntry | null
}

export type HabitLog = {
  id: string
  habit_id: string
  date: string // 'YYYY-MM-DD'
  completed: boolean
  auto_validated: boolean
}

export type Badge = {
  id: string
  slug: string
  title: string
  description: string
  icon: string
  condition: Record<string, unknown>
}

export type CommuteSlot = { start: string; end: string } // 'HH:MM'

// Flashcards du programme (Studio).
export type FlashcardDeck = {
  id: string
  title: string
  subject: string
  grade_level: string | null
  is_free: boolean
  deck_cards: { count: number }[]
}

export type DeckCard = {
  id: string
  deck_id: string
  front: string
  back: string
  position: number
}

export type StudySession = {
  id: string
  deck_id: string | null
  cards_count: number
  created_at: string
  flashcard_decks: { title: string } | null
}

// Tableau de révision (classes à examen : 3e, 1re, Tle).
export type RevisionPriority = 'normale' | 'prioritaire' | 'critique'
export type RevisionStatus = 'a_faire' | 'en_cours' | 'a_revoir' | 'maitrise'
export type RevisionKind = 'chapitre' | 'texte'

export type RevisionItem = {
  id: string
  subject_id: string
  title: string
  kind: RevisionKind
  status: RevisionStatus
  created_at: string
}

export type RevisionSubject = {
  id: string
  name: string
  exam: string | null
  exam_date: string | null // 'YYYY-MM-DD'
  priority: RevisionPriority
  created_at: string
  revision_items: RevisionItem[]
}

export type TestSession = {
  id: string
  quiz_id: string | null
  score: number
  total: number
  created_at: string
  quizzes: { title: string } | null
}

export type QuizQuestion = {
  id: string
  quiz_id: string
  question: string
  kind: 'mcq' | 'true_false'
  options: string[]
  correct_index: number
  explanation: string | null
  position: number
}
