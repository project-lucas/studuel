import type { CSSProperties } from 'react'
import {
  Atom,
  BookMarked,
  BookOpen,
  Brain,
  Calculator,
  Code2,
  Cog,
  Cpu,
  Crown,
  Dna,
  Drama,
  Dumbbell,
  FlaskConical,
  Globe,
  Infinity,
  Landmark,
  Languages,
  Leaf,
  Lightbulb,
  LineChart,
  Mic,
  Microscope,
  Music,
  Palette,
  PiggyBank,
  Receipt,
  Rocket,
  Scale,
  ScrollText,
  Stethoscope,
  Trophy,
  Sigma,
  TrendingUp,
  Building2,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { CURSUS, MATIERES_SUP, type IdCursus } from '@/lib/superieur/cursus'

// LE SUPÉRIEUR (03/11/2026) : l'icône de trait d'une matière est celle de son
// SECTEUR — soixante matières, cinq familles. La vignette peinte, elle, est
// propre à chaque matière (VIGNETTE_SLUGS) : c'est elle qu'on voit d'abord.
const ICONE_SECTEUR: Record<IdCursus, LucideIcon> = {
  droit: Scale,
  eco: TrendingUp,
  psycho: Brain,
  staps: Dumbbell,
  sante: Stethoscope,
  sportbiz: Trophy,
  bio: Dna,
  info: Code2,
  histoire: Landmark,
  lea: Languages,
  aes: Building2,
  socio: Users,
}

function iconesSup(): Record<string, LucideIcon> {
  return Object.fromEntries(
    CURSUS.flatMap((c) => c.matieres.map((m) => [m.slug, ICONE_SECTEUR[c.id]] as const)),
  )
}

// Icône de trait sobre par matière (clé `subjects.slug`), en remplacement des
// emojis colorés — cohérent avec le thème marine/orange.
const SUBJECT_ICONS: Record<string, LucideIcon> = {
  maths: Calculator,
  'maths-expertes': Infinity,
  francais: BookOpen,
  'histoire-geo': Landmark,
  hggsp: Globe,
  anglais: Languages,
  espagnol: Languages,
  latin: ScrollText,
  svt: Leaf,
  'physique-chimie': Atom,
  'enseignement-scientifique': Microscope,
  technologie: Cpu,
  nsi: Code2,
  ses: LineChart,
  philosophie: Brain,
  // Matières ajoutées par les migrations 191 et 193. Sans entrée ici, elles
  // retombaient toutes sur l'icône générique BookOpen — cinq matières
  // indiscernables dans les listes compactes et la recherche.
  allemand: Languages,
  'arts-plastiques': Palette,
  grec: ScrollText,
  musique: Music,
  sport: Dumbbell,
  emc: Scale,
  snt: Cpu,
  hlp: BookMarked,
  'llcer-anglais': Drama,
  si: Cog,
  'maths-complementaires': Sigma,
  // Matières ajoutées par la migration 241 (primaire + voie technologique).
  'sciences-technologie': FlaskConical,
  'grand-oral': Mic,
  // Matières « culture » (hors-programme). L'ancien dossier unique
  // 'culture-generale' garde son icône tant que la migration 190 (éclatement en
  // matières séparées) n'est pas exécutée.
  'culture-generale': Lightbulb,
  economie: TrendingUp,
  'finances-personnelles': PiggyBank,
  fiscalite: Receipt,
  entrepreneuriat: Rocket,
  'figures-historiques': Crown,
  // La voie technologique (migration 383) : l'icône de la discipline dont
  // chaque enseignement relève.
  'philosophie-techno': Brain,
  'maths-techno': Calculator,
  'histoire-geo-techno': Landmark,
  'sciences-gestion-numerique': LineChart,
  management: TrendingUp,
  'droit-economie': Scale,
  'management-sgn': TrendingUp,
  'innovation-technologique': Lightbulb,
  'ingenierie-dd': Cog,
  i2d: Cog,
  'physique-chimie-maths': Atom,
  'physique-chimie-sante': Atom,
  'biologie-physiopathologie': Microscope,
  'sciences-sanitaires-sociales': Scale,
  'chimie-biologie-physiopathologie': Microscope,
  'biochimie-biologie': Leaf,
  biotechnologies: FlaskConical,
  spcl: FlaskConical,
  'biochimie-biologie-biotechnologie': Microscope,
  ...iconesSup(),
}

export function subjectIcon(slug: string): LucideIcon {
  return SUBJECT_ICONS[slug] ?? BookOpen
}

/**
 * Cette matière a-t-elle son icône ? Même raison que `hasSubjectTheme` : sans
 * entrée, une matière retombe sur l'icône générique et devient indiscernable
 * de ses voisines dans les listes compactes et la recherche.
 */
export function hasSubjectIcon(slug: string): boolean {
  return slug in SUBJECT_ICONS
}

// Thèmes pastel par matière (clé `subjects.color`).
// Classes statiques → compatibles avec le compilateur Tailwind.

export type SubjectTheme = {
  chip: string // vignette de leçon / chapitre
  bar: string // remplissage des barres de progression
  stroke: string // anneaux de progression (SVG)
  arena: string // duo de tokens --tile-a/--tile-b (globals.css) pour la tuile « arène »
  /**
   * Barre d'accent verticale (border-left) de la carte matière sur l'accueil
   * Réviser. Remplace les deux rôles colorés d'avant — le fond pastel de la
   * carte et le socle 3D du bas : six teintes de fond sortaient de la palette
   * crème/violet/or et dispersaient l'écran. La couleur de la matière n'a pas
   * disparu, elle s'est concentrée sur 4 px à gauche.
   */
  accent: string
}

const THEMES: Record<string, SubjectTheme> = {
  blue: {
    chip: 'bg-sky-100 dark:bg-sky-900/60',
    bar: 'bg-sky-500',
    stroke: 'stroke-sky-500',
    arena: 'tile-subject-blue',
    accent: 'border-l-sky-500',
  },
  red: {
    chip: 'bg-rose-100 dark:bg-rose-900/60',
    bar: 'bg-rose-500',
    stroke: 'stroke-rose-500',
    arena: 'tile-subject-red',
    accent: 'border-l-rose-500',
  },
  orange: {
    chip: 'bg-orange-100 dark:bg-orange-900/60',
    bar: 'bg-orange-500',
    stroke: 'stroke-orange-500',
    arena: 'tile-subject-orange',
    accent: 'border-l-orange-500',
  },
  green: {
    chip: 'bg-emerald-100 dark:bg-emerald-900/60',
    bar: 'bg-emerald-500',
    stroke: 'stroke-emerald-500',
    arena: 'tile-subject-green',
    accent: 'border-l-emerald-500',
  },
  purple: {
    chip: 'bg-violet-100 dark:bg-violet-900/60',
    bar: 'bg-violet-500',
    stroke: 'stroke-violet-500',
    arena: 'tile-subject-purple',
    accent: 'border-l-violet-500',
  },
  indigo: {
    chip: 'bg-indigo-100 dark:bg-indigo-900/60',
    bar: 'bg-indigo-500',
    stroke: 'stroke-indigo-500',
    arena: 'tile-subject-indigo',
    accent: 'border-l-indigo-500',
  },
  teal: {
    chip: 'bg-teal-100 dark:bg-teal-900/60',
    bar: 'bg-teal-500',
    stroke: 'stroke-teal-500',
    arena: 'tile-subject-teal',
    accent: 'border-l-teal-500',
  },
  pink: {
    chip: 'bg-pink-100 dark:bg-pink-900/60',
    bar: 'bg-pink-500',
    stroke: 'stroke-pink-500',
    arena: 'tile-subject-pink',
    accent: 'border-l-pink-500',
  },
  yellow: {
    chip: 'bg-amber-100 dark:bg-amber-900/60',
    bar: 'bg-amber-500',
    stroke: 'stroke-amber-500',
    arena: 'tile-subject-yellow',
    accent: 'border-l-amber-500',
  },
  slate: {
    chip: 'bg-slate-200 dark:bg-slate-700/80',
    bar: 'bg-slate-500',
    stroke: 'stroke-slate-500',
    arena: 'tile-subject-slate',
    accent: 'border-l-slate-500',
  },
}

export function subjectTheme(color: string): SubjectTheme {
  return THEMES[color] ?? THEMES.blue
}

// La robe de QUIZ d'une matière (`subjectRobe`, classes `robe-*`) n'a plus
// d'appelant depuis que le quiz se joue sur le mur crème en violet (audit du
// 23/09/2026) ; les classes `robe-*` restent dans globals.css pour les jeux.

/**
 * Cette couleur a-t-elle VRAIMENT un thème ? `subjectTheme` retombe en silence
 * sur le bleu, donc une couleur mal orthographiée dans une migration passe
 * inaperçue — la matière s'affiche simplement dans la mauvaise teinte. Sert au
 * garde-fou du catalogue (lib/subject-catalogue.test.ts).
 */
export function hasSubjectTheme(color: string): boolean {
  return color in THEMES
}

// Fond pastel uni par couleur de matière (`subjects.color`) — mêmes teintes que
// les tuiles pastel de subjectTheme, en hex pour les fonds inline (bulles,
// pastilles d'initiales…).
const PASTELS: Record<string, string> = {
  blue: '#DFEBFF',
  red: '#FFE4E6',
  orange: '#FFEDD5',
  green: '#D1FAE5',
  purple: '#EFE7FB',
  indigo: '#E0E7FF',
  teal: '#CCFBF1',
  pink: '#FCE7F3',
  yellow: '#FEF3C7',
  slate: '#E2E8F0',
}

// Crème neutre (fond du médaillon de repli des illustrations).
const PASTEL_FALLBACK = '#FBF3DC'

export function subjectPastel(color: string): string {
  return PASTELS[color] ?? PASTEL_FALLBACK
}

// Sigle court par matière (clé `subjects.slug`) pour les pastilles d'initiales.
// Les sigles longs (SVT, NSI, HGGSP…) sont rendus en police réduite pour tenir
// dans le cercle de 40px ; HGGSP est le seul à 5 lettres (sigle officiel,
// aucune forme courte n'existe).
const SUBJECT_INITIALS: Record<string, string> = {
  maths: 'MA',
  'maths-expertes': 'ME',
  francais: 'FR',
  'histoire-geo': 'HG',
  hggsp: 'HGGSP',
  anglais: 'AN',
  espagnol: 'ESP',
  allemand: 'ALL',
  latin: 'LA',
  grec: 'GR',
  svt: 'SVT',
  'physique-chimie': 'PC',
  'enseignement-scientifique': 'ES',
  technologie: 'TECH',
  nsi: 'NSI',
  ses: 'SES',
  philosophie: 'PH',
  'culture-generale': 'CG',
  economie: 'ECO',
  'finances-personnelles': 'FP',
  fiscalite: 'FI',
  entrepreneuriat: 'EN',
  'figures-historiques': 'FH',
  musique: 'MU',
  sport: 'EPS',
  'arts-plastiques': 'AP',
}

// Plafond des initiales DÉRIVÉES (matière sans sigle dédié) : 4 caractères.
const INITIALS_MAX = 4

// Petits mots ignorés lors de la dérivation des initiales depuis un nom.
const INITIALS_STOP_WORDS = new Set(['de', 'des', 'du', 'la', 'le', 'les', 'et'])

export function subjectInitials(slug: string, name?: string): string {
  const known = SUBJECT_INITIALS[slug]
  if (known) return known
  const words = (name ?? slug)
    .split(/[\s\-']+/)
    .filter((w) => w.length > 0 && !INITIALS_STOP_WORDS.has(w.toLowerCase()))
  if (words.length === 0) return '?'
  const derived =
    words.length === 1 ? words[0].slice(0, 2) : words.map((w) => w[0]).join('')
  return derived.slice(0, INITIALS_MAX).toUpperCase()
}

// Décors d'ambiance par matière (public/images/matieres/<slug>.webp).
// Seules les matières dont l'image est générée sont listées — les autres
// gardent le header coloré uni. (Vide pour l'instant : le décor maths a été
// retiré ; l'identité matière passe désormais par les vignettes de carte.)
const SUBJECT_DECORS: Record<string, string> = {}

export function subjectDecor(slug: string): string | undefined {
  return SUBJECT_DECORS[slug]
}

// Vignettes illustrées des cartes matières de l'accueil Réviser : illustration
// à fond transparent, détourée et normalisée sur une toile carrée 320×320 (voir
// scripts de génération) pour que toutes les cartes portent une image de taille
// identique. Ajouter le slug ici dès que l'image est déposée dans
// public/images/matieres/vignettes/<slug>.webp — repli sur le médaillon sinon.
const VIGNETTE_SLUGS: string[] = [
  'allemand',
  'anglais',
  'arts-plastiques',
  'economie',
  'emc',
  'enseignement-scientifique',
  'entrepreneuriat',
  'espagnol',
  'figures-historiques',
  'fiscalite',
  'francais',
  'grand-oral',
  'grec',
  'hggsp',
  'histoire-geo',
  'latin',
  'maths',
  'musique',
  'nsi',
  'philosophie',
  'physique-chimie',
  'ses',
  'sport',
  'svt',
  'technologie',
  // Le supérieur (03/11/2026) : une vignette par matière, peinte sur le
  // même modèle (scripts/vignettes-superieur.mjs) ; lib/superieur/cursus.test.ts
  // vérifie que chacune a son fichier.
  ...MATIERES_SUP.map((m) => m.slug),
  // Les matières absentes de cette liste passent par VIGNETTE_ALIASES quand une
  // matière sœur peut leur prêter son dessin. Le Grand oral, dernier à n'avoir
  // ni l'un ni l'autre, a reçu le sien le 03/10/2026 (le pupitre au micro).
  // La vague 2 du supérieur (25/11/2026) : biologie, informatique, histoire, LEA, AES, sociologie.
  'bio-cellulaire',
  'bio-biochimie',
  'bio-genetique',
  'bio-moleculaire',
  'bio-physiologie-animale',
  'bio-physiologie-vegetale',
  'bio-ecologie-evolution',
  'bio-microbiologie-immunologie',
  'bio-chimie-vivant',
  'bio-statistiques',
  'info-algorithmique',
  'info-programmation',
  'info-architecture-systemes',
  'info-bases-de-donnees',
  'info-reseaux',
  'info-maths-discretes',
  'info-web',
  'info-genie-logiciel',
  'info-langages-compilation',
  'info-ia-donnees',
  'hist-ancienne',
  'hist-medievale',
  'hist-moderne',
  'hist-contemporaine',
  'hist-historiographie',
  'hist-geographie',
  'hist-art-archeologie',
  'hist-sciences-auxiliaires',
  'lea-anglais-langue',
  'lea-anglais-civilisation',
  'lea-espagnol-langue',
  'lea-espagnol-civilisation',
  'lea-economie-entreprise',
  'lea-droit-affaires',
  'lea-commerce-international',
  'lea-communication-interculturelle',
  'aes-droit',
  'aes-economie',
  'aes-gestion-comptabilite',
  'aes-science-politique',
  'aes-histoire-economique',
  'aes-statistiques',
  'aes-rh-droit-social',
  'aes-administration-publique',
  'socio-theories',
  'socio-methodes-quantitatives',
  'socio-methodes-qualitatives',
  'socio-stratification',
  'socio-famille-genre',
  'socio-travail-organisations',
  'socio-anthropologie',
  'socio-politique',
  'socio-demographie',
  'socio-education-culture',
]

// Les matières qui EMPRUNTENT l'illustration d'une autre. Ce ne sont pas des
// à-peu-près : ce sont les mêmes études sous un autre nom de bulletin. Maths
// expertes et maths complémentaires SONT des maths ; SNT est l'informatique de
// seconde ; « Sciences et technologie » est la technologie du primaire ;
// « Humanités, littérature et philosophie » est la philosophie ; LLCER anglais
// est de l'anglais ; les finances personnelles sont de l'économie. Leur donner
// le dessin de leur grande sœur vaut mieux qu'un médaillon nu au milieu de
// vingt-quatre matières illustrées — et évite d'inventer un dessin de plus.
const VIGNETTE_ALIASES: Record<string, string> = {
  'maths-expertes': 'maths',
  'maths-complementaires': 'maths',
  snt: 'nsi',
  si: 'technologie',
  'sciences-technologie': 'technologie',
  hlp: 'philosophie',
  'llcer-anglais': 'anglais',
  'finances-personnelles': 'economie',
  // La voie technologique (migration 383) : ses enseignements propres portent
  // le dessin de la discipline dont ils relèvent. Même logique : ce sont les
  // mêmes études, sous l'intitulé de la série.
  'philosophie-techno': 'philosophie',
  'maths-techno': 'maths',
  'histoire-geo-techno': 'histoire-geo',
  'sciences-gestion-numerique': 'economie',
  management: 'economie',
  'droit-economie': 'economie',
  'management-sgn': 'economie',
  'innovation-technologique': 'technologie',
  'ingenierie-dd': 'technologie',
  i2d: 'technologie',
  'physique-chimie-maths': 'physique-chimie',
  'physique-chimie-sante': 'physique-chimie',
  'biologie-physiopathologie': 'svt',
  'sciences-sanitaires-sociales': 'ses',
  'chimie-biologie-physiopathologie': 'svt',
  'biochimie-biologie': 'svt',
  biotechnologies: 'svt',
  spcl: 'physique-chimie',
  'biochimie-biologie-biotechnologie': 'svt',
}

export function subjectVignette(slug: string): string | undefined {
  const source = VIGNETTE_ALIASES[slug] ?? slug
  return VIGNETTE_SLUGS.includes(source)
    ? `/images/matieres/vignettes/${source}.webp`
    : undefined
}

/**
 * Cette matière a-t-elle son illustration ? Sert au garde-fou du catalogue
 * (lib/subject-catalogue.test.ts) : sans lui, une matière ajoutée par une
 * migration retombe en silence sur le médaillon d'icône, et c'est un dossier
 * qui n'a plus l'air d'appartenir au même jeu que ses voisins.
 */
export function hasSubjectVignette(slug: string): boolean {
  return subjectVignette(slug) !== undefined
}

// Motif grille léger pour les headers colorés.
export const GRID_PATTERN: CSSProperties = {
  backgroundImage:
    'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
  backgroundSize: '26px 26px',
}

