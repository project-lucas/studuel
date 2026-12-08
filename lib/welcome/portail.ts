// L'ENTRÉE DE STUDUEL — ce que voit tout NOUVEL élève (branchée sur
// /bienvenue le 23/11/2026).
//
// Lucas, le 23/11/2026 : « toute personne nouvelle qui installe l'app verra ce
// paysage animé en continu, proprement, puis Marcel adossé au mur après le
// portail, qui pose les questions, avec derrière lui un paysage cohérent ; on
// oublie la section où l'élève clique sur le portail. Un élève habitué : écran
// de chargement de Marcel, puis l'interface, rapide, comme Clash Royale. »
//
//  1. le PAYSAGE : l'académie au soir rose, le chemin aux lanternes, la brume
//     (le premier tableau de la cinématique, étiré en 9:16), vivant en boucle ;
//  2. « Entrer » : on file le long du chemin vers la porte du château, blanc ;
//  3. MARCEL, adossé au mur de la cour, accueille puis questionne (même ciel
//     rose, mêmes lanternes) ; l'élève passe l'arche pour son héros ; puis le
//     compte.
//
// (19-20/11/2026 : la grille de fer qu'on touchait pour l'ouvrir — retirée le
// 23/11 à la demande de Lucas ; ses peintures sont dans
// assets-sources/portail/retire/.) L'élève qui a déjà un compte ne passe
// jamais ici : l'écran de chargement le mène droit dans l'app.
//
// Tout ce qui se mesure est ICI, pur et testé : la porte dans la peinture, les
// temps de l'entrée, les répliques de Marcel. Le composant ne fait que jouer.

import {
  AGES,
  DAILY_GOALS,
  EMPTY_ANSWERS,
  FRUSTRATIONS,
  GOALS,
  SOURCES,
  isDailyGoalMinutes,
  type AgeRange,
  type DailyGoalMinutes,
  type Frustration,
  type Goal,
  type OnboardingAnswers,
  type Source,
} from '@/lib/welcome'
import { GRADE_CYCLES } from '@/lib/grades'
import { isPortraitKey } from '@/lib/portraits'
import { estPrimaire } from '@/lib/primaire'
import { courtClasseSup } from '@/lib/superieur/cursus'

const DOSSIER = '/images/onboarding/portail'

/** Les peintures de Marcel ont la même taille : elles se superposent au pixel. */
export const PEINTURE = { largeur: 768, hauteur: 1376 } as const

/**
 * LE PAYSAGE de l'entrée : l'académie au soir rose (`public/images/cinematique/01.webp`,
 * premier tableau de la cinématique), étirée en 9:16 dans Google Flow (même
 * peinture, plus de ciel au-dessus, plus de chemin dessous — sources dans
 * assets-sources/accueil-paysage/). La BOUCLE est la même peinture qui vit :
 * brume qui dérive, flammes des lanternes, oiseaux, fanions, feuillages —
 * caméra fixe, première et dernière image identiques (Flow, mode « Images »),
 * donc sans couture. La peinture fixe est l'affiche : elle est là avant la
 * vidéo, et seule en mouvement réduit.
 */
export const PAYSAGE = {
  /** L'affiche : la première image de la boucle (aucun saut quand la vidéo part). */
  image: `${DOSSIER}/paysage.webp`,
  /**
   * 8,5 s, 720 × 1280, muette, ≈ 600 Ko : la boucle A de Flow (Omni 1.2
   * Flash), sa dernière demi-seconde fondue dans la première
   * (assets-sources/accueil-paysage/LISEZMOI.md).
   */
  boucle: `${DOSSIER}/paysage-boucle.mp4`,
  largeur: 720,
  hauteur: 1280,
  /** La porte du château, en pixels : là où l'on file quand l'élève entre. */
  porte: { x: 445, y: 880 },
  /**
   * Où caler la peinture quand l'écran est plus étroit qu'elle (de 0, bord
   * gauche, à 1, bord droit) : le château est à droite du chemin, la grande
   * lanterne à gauche — 0,6 garde les deux.
   */
  ancre: 0.6,
} as const

/** La porte du château en % de la peinture (l'origine du zoom de l'entrée). */
export function porteDuPaysage(): { x: number; y: number } {
  return { x: pct(PAYSAGE.porte.x, PAYSAGE.largeur), y: pct(PAYSAGE.porte.y, PAYSAGE.hauteur) }
}

function pct(valeur: number, total: number): number {
  return Math.round((valeur / total) * 10000) / 100
}

/**
 * Les temps de l'ENTRÉE, en millisecondes depuis le tap sur « Entrer » : on
 * file le long du chemin vers la porte (le zoom accélère), le blanc monte
 * avant la fin du zoom — on n'arrive jamais devant une porte arrêtée —, puis
 * il se lève sur Marcel.
 */
export const TEMPS_ENTREE = {
  /** Le zoom vers la porte. */
  zoom: 1500,
  /** Le blanc commence à monter. */
  blancDebut: 700,
  /** Le blanc est plein : Marcel se monte dessous. */
  blancPlein: 1300,
  /** Le blanc tient, puis se lève. */
  tenue: 260,
  /** La levée du blanc sur Marcel. */
  levee: 750,
} as const

/**
 * Un PASSAGE (devant Marcel ↔ de l'autre côté de l'arche, avec les héros) : on
 * avance vers l'arche, le blanc monte, on change de lieu dessous, il se lève.
 */
export const TEMPS_PASSAGE = { montee: 620, levee: 620 } as const

/** L'entrée est finie (blanc plein + tenue) : Marcel peut paraître. */
export function finEntree(): number {
  return TEMPS_ENTREE.blancPlein + TEMPS_ENTREE.tenue
}

// ---------------------------------------------------------------------------
// MARCEL À L'ARCHE : il accueille, puis il questionne. Une réplique par écran,
// une pose par réplique — c'est ici qu'on commence à l'aimer.
// ---------------------------------------------------------------------------

export type PoseMarcel = 'salut' | 'cafe' | 'pouce'

/**
 * Trois peintures de la même arche, alignées au pixel : seul Marcel change.
 *
 * AU COUCHER DE SOLEIL depuis le 23/11/2026 (Lucas : « Marcel accolé au mur
 * qui pose des questions avec derrière lui un paysage cohérent avec ce
 * paysage ») : le ciel rose, les lanternes, la brume et le château aux
 * crayons croisés du paysage d'accueil, vus sous l'arche. Repeintes dans Flow
 * (Nano Banana Pro) depuis les poses du 19/11, BOUCHE FERMÉE : la peinture est
 * le repos, il n'y a plus de pastille « bouche fermée ». Même arche au pixel
 * que les anciennes (mesuré) : le cadrage de `.arche` tient. Sources et
 * variantes : assets-sources/portail/soir/.
 */
export const POSES_MARCEL: Record<PoseMarcel, string> = {
  salut: `${DOSSIER}/marcel-salut-soir.webp`,
  cafe: `${DOSSIER}/marcel-cafe-soir.webp`,
  pouce: `${DOSSIER}/marcel-pouce-soir.webp`,
}

/**
 * MARCEL PARLE (Lucas : « une animation de bouche en continu pour laisser
 * l'impression qu'il parle, qui s'interrompt dès que le user doit répondre »).
 *
 * v1 : trois dessins de bouche qui se relayaient — Lucas : « c'est bof, on voit
 * que ce n'est pas fluide ». Trois formes ne font pas une bouche qui parle.
 * v2 (19/11 au soir) : une VRAIE animation par pose, 24 images par seconde,
 * faite dans Google Flow avec la pose en image de début ET de fin (elle boucle
 * sans couture) : la bouche articule, les yeux clignent, la tête et la main
 * vivent, le décor ne bouge pas. On n'en garde que la zone de Marcel, posée en
 * pastille fondue sur la peinture (assets-sources/portail/parle/decouper.py,
 * qui donne aussi les boîtes ci-dessous).
 *
 * Au repos, la vidéo s'efface : reste la pose peinte, bouche fermée.
 * Boucles du soir (23/11/2026) : `decouper.py --soir salut cafe pouce`.
 */
const ZONE_PAROLE: Record<PoseMarcel, { x: number; y: number; largeur: number; hauteur: number }> = {
  salut: { x: 11, y: 526, largeur: 700, hauteur: 514 },
  cafe: { x: 0, y: 475, largeur: 715, hauteur: 570 },
  pouce: { x: 3, y: 523, largeur: 708, hauteur: 521 },
}

/** Une boîte en % de la peinture. */
export type Boite = { gauche: number; haut: number; largeur: number; hauteur: number }

export type ParoleMarcel = {
  /** La boucle muette où il parle. */
  video: string
  boiteVideo: Boite
}

export function paroleDeMarcel(pose: PoseMarcel): ParoleMarcel {
  const zone = ZONE_PAROLE[pose]
  return {
    video: `${DOSSIER}/marcel-${pose}-soir-parle.mp4`,
    boiteVideo: {
      gauche: pct(zone.x, PEINTURE.largeur),
      haut: pct(zone.y, PEINTURE.hauteur),
      largeur: pct(zone.largeur, PEINTURE.largeur),
      hauteur: pct(zone.hauteur, PEINTURE.hauteur),
    },
  }
}

export type Replique = { pose: PoseMarcel; texte: string }

/** Ce que Marcel dit avant la première question — un tap passe à la suivante. */
export const ACCUEIL_MARCEL: readonly Replique[] = [
  { pose: 'salut', texte: 'Ah, te voilà ! Pile à l’heure.' },
  { pose: 'cafe', texte: 'Bon… moi j’étais en avance. J’en suis à mon troisième café.' },
  { pose: 'salut', texte: 'Moi, c’est Marcel. Ici, je suis le coach de tout le monde.' },
  { pose: 'pouce', texte: 'Et ça, derrière moi, c’est Studuel : l’académie de duel.' },
  { pose: 'cafe', texte: 'La règle est simple : ici, on se bat avec ce qu’on sait.' },
  { pose: 'pouce', texte: 'Plus tu apprends, plus tu frappes fort. Malin, non ?' },
  { pose: 'salut', texte: 'Et si tu sèches, je suis là. Avec du café pour deux.' },
]

export type CleQuestion = 'grade' | 'source' | 'age' | 'frustration' | 'goal' | 'dailyGoalMinutes'

/** Comment les réponses se rangent dans le panneau. */
export type FormeChoix = 'grille' | 'liste' | 'rythme'

/**
 * Les icônes au trait des réponses (Lucas, 20/11 : « des icônes légères sur
 * les propositions »). Ici, seulement leur NOM : le composant les dessine. Pas
 * de logo de marque — un picto neutre par réseau.
 */
export type IconePortail =
  | 'appareil'
  | 'note'
  | 'pouce'
  | 'lecture'
  | 'etincelles'
  | 'amis'
  | 'points'
  | 'cartable'
  | 'livre'
  | 'plume'
  | 'diplome'
  | 'mallette'
  | 'sablier'
  | 'cerveau'
  | 'coeur'
  | 'boussole'
  | 'agenda'
  | 'cible'
  | 'courbe'
  | 'medaille'
  | 'fusee'
  | 'epees'

export type ChoixPortail = {
  valeur: string
  libelle: string
  /** L'icône au trait devant le libellé. */
  icone?: IconePortail
  /** Une ligne sous le libellé (les rythmes). */
  detail?: string
  /** Une image devant le libellé (la flamme d'un rythme). */
  image?: string
  conseille?: boolean
  /** Ce que Marcel répond à CE choix ; sinon la réponse de la question. */
  reponse?: string
}

export type GroupeDeChoix = {
  id: string
  libelle: string
  colonnes: number
  choix: readonly ChoixPortail[]
}

/** Le groupe à montrer : celui du choix déjà fait, sinon celui ouvert d'office. */
export function groupeAMontrer(q: QuestionPortail, choisi: string | undefined): string | null {
  if (!q.groupes) return null
  return q.groupes.find((g) => g.choix.some((c) => c.valeur === choisi))?.id ?? q.groupeOuvert ?? q.groupes[0].id
}

export type QuestionPortail = {
  cle: CleQuestion
  pose: PoseMarcel
  /** La question, dans la bulle de Marcel. */
  question: string
  forme: FormeChoix
  /** Le nombre de colonnes d'une grille. */
  colonnes?: number
  choix: readonly ChoixPortail[]
  /** Les mêmes choix rangés en groupes, un seul ouvert à la fois (les classes par cycle). */
  groupes?: readonly GroupeDeChoix[]
  /** Le groupe ouvert tant que rien n'est choisi. */
  groupeOuvert?: string
  /** Ce que Marcel répond une fois le choix fait (`{choix}` = le libellé). */
  reponse: Replique
}

/**
 * La première question : la classe, rangée par cycle (08/12/2026). Le panneau
 * ouvre sur le collège ; un tap sur « Primaire », « Lycée » ou « Études sup » montre
 * les autres. Les valeurs sont celles de `GRADE_LEVELS`, sans exception : jusqu'au
 * 08/12 la Terminale partait en « tle » et le supérieur en « superieur », deux classes
 * inconnues — l'élève arrivait dans l'app SANS classe.
 */
const NOM_DE_CLASSE: Record<string, string> = { Tle: 'Terminale', 'Tle techno': 'Term. techno' }

const GROUPES_DE_CLASSES: readonly GroupeDeChoix[] = [
  { id: 'primaire', libelle: 'Primaire', colonnes: 3 },
  { id: 'college', libelle: 'Collège', colonnes: 4 },
  { id: 'lycee', libelle: 'Lycée', colonnes: 3 },
  { id: 'superieur', libelle: 'Études sup', colonnes: 2 },
].map((groupe) => ({
  ...groupe,
  choix: (GRADE_CYCLES.find((c) => c.id === groupe.id)?.grades ?? []).map((g) => ({
    valeur: g,
    libelle: NOM_DE_CLASSE[g] ?? (groupe.id === 'superieur' ? courtClasseSup(g) : g),
  })),
}))

export const QUESTION_CLASSE: QuestionPortail = {
  cle: 'grade',
  pose: 'cafe',
  question: 'Avant d’entrer, dis-moi : tu es en quelle classe ?',
  forme: 'grille',
  groupes: GROUPES_DE_CLASSES,
  groupeOuvert: 'college',
  choix: GROUPES_DE_CLASSES.flatMap((g) => g.choix),
  reponse: { pose: 'pouce', texte: '{choix} ? Parfait. J’ai exactement ce qu’il te faut.' },
}

// LA SUITE DU PARCOURS (20/11/2026, Lucas : « toutes les étapes après, les
// animations, les changements, le choix du perso »). Les mêmes questions que
// le chemin de /bienvenue (`FAST_PATH` de lib/welcome : source, âge, blocage,
// objectif, héros, rythme), mais posées par Marcel, une par bulle — et il
// RÉPOND à ce qu'on lui dit : c'est une conversation, pas un formulaire. Les
// valeurs viennent des catalogues de lib/welcome ; seuls les mots sont d'ici.

const ICONE_SOURCE: Record<Source, IconePortail> = {
  instagram: 'appareil',
  tiktok: 'note',
  facebook: 'pouce',
  youtube: 'lecture',
  ia: 'etincelles',
  ami: 'amis',
  app_store: 'points',
  autre: 'points',
}

const ICONE_AGE: Record<AgeRange, IconePortail> = {
  '11-13': 'cartable',
  '14-15': 'livre',
  '16-17': 'plume',
  '18-20': 'diplome',
  '21+': 'mallette',
}

const ICONE_BLOCAGE: Record<Frustration, IconePortail> = {
  procrastination: 'sablier',
  oubli: 'cerveau',
  stress: 'coeur',
  methode: 'boussole',
  temps: 'agenda',
}

const ICONE_OBJECTIF: Record<Goal, IconePortail> = {
  controles: 'cible',
  moyenne: 'courbe',
  examen: 'medaille',
  avance: 'fusee',
  defi: 'epees',
}

const REPONSE_SOURCE: Partial<Record<Source, string>> = {
  ami: 'Un ami ? Garde-le, celui-là. Tu pourras même le défier.',
  ia: 'Une IA ? Elle a bon goût. Je lui dois un café.',
  autre: 'Mystérieux… Ça me plaît. L’important, c’est que tu sois là.',
}

export const QUESTION_SOURCE: QuestionPortail = {
  cle: 'source',
  pose: 'salut',
  question: 'Au fait, qui t’a parlé de nous ?',
  forme: 'grille',
  colonnes: 2,
  choix: SOURCES.map((s) => ({
    valeur: s.value,
    libelle: s.value === 'ia' ? 'Une IA' : s.label,
    icone: ICONE_SOURCE[s.value],
    reponse: REPONSE_SOURCE[s.value],
  })),
  reponse: { pose: 'pouce', texte: '{choix} ? Je savais bien que ça servait à quelque chose.' },
}

export const QUESTION_AGE: QuestionPortail = {
  cle: 'age',
  pose: 'cafe',
  question: 'Et tu as quel âge ? Promis, ça reste entre nous.',
  forme: 'grille',
  colonnes: 3,
  choix: AGES.map((a) => ({ valeur: a.value, libelle: a.label, icone: ICONE_AGE[a.value] })),
  reponse: { pose: 'salut', texte: 'Noté. Le mien ? On ne demande pas ça à un coach.' },
}

const REPONSE_BLOCAGE: Record<Frustration, string> = {
  procrastination: 'Classique. Ici, une partie dure trois minutes. Tu t’y mettras.',
  oubli: 'Normal : relire ne suffit pas. Ici, on te réinterroge au bon moment.',
  stress: 'Le chrono, on va l’apprivoiser. Le jour J, ce sera un réflexe.',
  methode: 'Alors je te découpe tout : une fiche, l’essentiel, et on avance.',
  temps: 'Ça tombe bien : je te fais un plan jour par jour. Tu suis, c’est tout.',
}

export const QUESTION_BLOCAGE: QuestionPortail = {
  cle: 'frustration',
  pose: 'salut',
  question: 'Sois honnête : qu’est-ce qui te bloque le plus ?',
  forme: 'liste',
  choix: FRUSTRATIONS.map((f) => ({
    valeur: f.value,
    libelle: f.label,
    icone: ICONE_BLOCAGE[f.value],
    reponse: REPONSE_BLOCAGE[f.value],
  })),
  reponse: { pose: 'cafe', texte: 'Je vois. On va régler ça ensemble.' },
}

const OBJECTIF: Record<Goal, { libelle: string; reponse: string }> = {
  controles: {
    libelle: 'Réussir mon prochain contrôle',
    reponse: 'Le prochain contrôle ? On s’en occupe dès cette semaine.',
  },
  moyenne: {
    libelle: 'Remonter ma moyenne',
    reponse: 'Des points en plus, c’est ma spécialité. Après le café.',
  },
  examen: {
    libelle: 'Décrocher mon examen',
    reponse: 'Alors on commence maintenant. Le jour J, tu arrives serein.',
  },
  avance: {
    libelle: 'Prendre de l’avance',
    reponse: 'En avance sur le cours ? Toi, tu me plais.',
  },
  defi: {
    libelle: 'Battre mes amis en duel',
    reponse: 'Ah, un duelliste. Tes amis ne savent pas ce qui les attend.',
  },
}

export const QUESTION_OBJECTIF: QuestionPortail = {
  cle: 'goal',
  pose: 'cafe',
  question: 'Et cette année, tu vises quoi ?',
  forme: 'liste',
  choix: GOALS.map((g) => ({ valeur: g.value, icone: ICONE_OBJECTIF[g.value], ...OBJECTIF[g.value] })),
  reponse: { pose: 'pouce', texte: 'Beau programme. On y va ensemble.' },
}

const REPONSE_RYTHME: Record<DailyGoalMinutes, string> = {
  3: 'Trois minutes, le temps d’un café. Ça me va.',
  10: 'Dix minutes. Assez pour progresser, assez court pour tenir.',
  15: 'Un quart d’heure par jour ? Tes notes vont le sentir.',
  30: 'Trente minutes ! Doucement, champion. Enfin… non, continue.',
}

export const QUESTION_RYTHME: QuestionPortail = {
  cle: 'dailyGoalMinutes',
  pose: 'cafe',
  question: 'Dernière chose : on s’entraîne combien de temps par jour ?',
  forme: 'rythme',
  choix: DAILY_GOALS.map((d) => ({
    valeur: String(d.minutes),
    libelle: d.label,
    detail: d.hint,
    image: d.flamme,
    conseille: d.conseille,
    reponse: REPONSE_RYTHME[d.minutes],
  })),
  reponse: { pose: 'pouce', texte: 'Parfait. On tient ce rythme-là.' },
}

/** Avant de passer l'arche : Marcel envoie l'élève choisir son héros. */
export const VERS_LE_HEROS: readonly Replique[] = [
  { pose: 'salut', texte: 'Bien. Maintenant, la vraie question : qui seras-tu, ici ?' },
  { pose: 'pouce', texte: 'À Studuel, chaque élève a son héros. Passe l’arche, choisis le tien.' },
]

/** Au retour (`{heros}` = le surnom du héros choisi). */
export const RETOUR_DU_HEROS: Replique = { pose: 'pouce', texte: '{heros} ! Excellent choix. Ça te va bien.' }

/** Les derniers mots avant le compte. */
export const ADIEU_MARCEL: readonly Replique[] = [
  { pose: 'salut', texte: 'Tout est prêt : ton plan, ton héros, ta place.' },
  { pose: 'pouce', texte: 'Il ne reste qu’à inscrire ton nom au registre. Bienvenue à Studuel.' },
]

export type EtapePortail =
  | { genre: 'replique'; replique: Replique; seulement?: 'primaire' }
  | { genre: 'question'; question: QuestionPortail }
  /** L'élève passe l'arche et choisit son héros (components/heros/ChoixHeros). */
  | { genre: 'heros' }

function repliques(liste: readonly Replique[]): EtapePortail[] {
  return liste.map((replique) => ({ genre: 'replique', replique }))
}

function question(q: QuestionPortail): EtapePortail {
  return { genre: 'question', question: q }
}

/**
 * LE PARCOURS D'UN PETIT (08/12/2026) : du CP au CM2, Marcel ne demande ni l'âge
 * (les tranches commencent à 11 ans), ni le blocage, ni l'examen visé — et il
 * appelle un parent avant le compte, que l'enfant ne crée pas seul.
 */
const PAS_POUR_LE_PRIMAIRE: readonly CleQuestion[] = ['age', 'frustration', 'goal']

/** Cette étape concerne-t-elle l'élève qui a fait ces choix ? */
export function etapeConcerne(etape: EtapePortail, choix: ChoixDuPortail): boolean {
  const petit = estPrimaire(choix.grade)
  if (etape.genre === 'question') return !petit || !PAS_POUR_LE_PRIMAIRE.includes(etape.question.cle)
  if (etape.genre === 'replique') return etape.seulement !== 'primaire' || petit
  return true
}

/** Le rang de l'étape d'après, en sautant celles qui ne le concernent pas. */
export function rangSuivant(rang: number, choix: ChoixDuPortail): number {
  let i = rang + 1
  while (i < PARCOURS_PORTAIL.length && !etapeConcerne(PARCOURS_PORTAIL[i], choix)) i++
  return i
}

/** Tout ce qui se passe entre le blanc du portail et la création du compte. */
export const PARCOURS_PORTAIL: readonly EtapePortail[] = [
  ...repliques(ACCUEIL_MARCEL),
  question(QUESTION_CLASSE),
  question(QUESTION_SOURCE),
  question(QUESTION_AGE),
  question(QUESTION_BLOCAGE),
  question(QUESTION_OBJECTIF),
  ...repliques(VERS_LE_HEROS),
  { genre: 'heros' },
  ...repliques([RETOUR_DU_HEROS]),
  question(QUESTION_RYTHME),
  {
    genre: 'replique',
    seulement: 'primaire',
    replique: { pose: 'cafe', texte: 'Va chercher un parent : c’est lui qui crée ton compte.' },
  },
  ...repliques(ADIEU_MARCEL),
]

/** Un JALON : une étape où l'élève décide quelque chose. */
function estJalon(etape: EtapePortail): boolean {
  return etape.genre !== 'replique'
}

/** Le rang de la première question : « Passer » y mène, la barre y commence. */
export const RANG_PREMIERE_QUESTION = PARCOURS_PORTAIL.findIndex(estJalon)

/** La part du chemin déjà faite au rang `rang`, de 0 à 1 (les jalons seuls comptent). */
export function avancement(rang: number, choix: ChoixDuPortail = {}): number {
  const compte = (e: EtapePortail) => estJalon(e) && etapeConcerne(e, choix)
  const total = PARCOURS_PORTAIL.filter(compte).length
  const faits = PARCOURS_PORTAIL.slice(0, Math.max(0, rang)).filter(compte).length
  return Math.min(1, faits / total)
}

/** Le jalon d'avant (pour le bouton retour), ou null s'il n'y en a pas. */
export function jalonPrecedent(rang: number, choix: ChoixDuPortail = {}): number | null {
  for (let i = Math.min(rang, PARCOURS_PORTAIL.length) - 1; i >= 0; i--) {
    if (estJalon(PARCOURS_PORTAIL[i]) && etapeConcerne(PARCOURS_PORTAIL[i], choix)) return i
  }
  return null
}

export type ChoixDuPortail = Partial<Record<CleQuestion, string>>

/** La réponse de Marcel à un choix : la sienne s'il en a une, sinon celle de la question. */
export function reponseDeMarcel(q: QuestionPortail, valeur: string): Replique {
  const choix = q.choix.find((c) => c.valeur === valeur)
  return {
    pose: q.reponse.pose,
    texte: choix?.reponse ?? q.reponse.texte.replace('{choix}', choix ? choix.libelle : ''),
  }
}

/**
 * Ce que Marcel dit au rang `rang` : la réplique, la question, ou — le choix
 * fait — sa réponse. Rien pendant le choix du héros.
 */
export function repliqueAuRang(
  rang: number,
  choix: ChoixDuPortail,
  nomDuHeros: string | null,
): Replique | null {
  const etape = PARCOURS_PORTAIL[rang]
  if (!etape || etape.genre === 'heros') return null
  if (etape.genre === 'replique') {
    const { pose, texte } = etape.replique
    return { pose, texte: texte.replace('{heros}', nomDuHeros ?? 'Ton héros') }
  }
  const q = etape.question
  const valeur = choix[q.cle]
  return valeur === undefined ? { pose: q.pose, texte: q.question } : reponseDeMarcel(q, valeur)
}

/** Les réponses du portail, dans la forme de l'onboarding (`OnboardingAnswers`). */
export type ReponsesPortail = Pick<
  OnboardingAnswers,
  'grade' | 'source' | 'age' | 'frustration' | 'goal' | 'dailyGoalMinutes' | 'avatar'
>

function parmi<T extends string>(valeur: string | undefined, catalogue: readonly { value: T }[]): T | null {
  return catalogue.find((c) => c.value === valeur)?.value ?? null
}

/** Les choix de l'élève, vérifiés contre les catalogues — jamais une valeur inconnue. */
export function reponsesDuPortail(choix: ChoixDuPortail, avatar: string | null): ReponsesPortail {
  const minutes = Number(choix.dailyGoalMinutes)
  // Un élève revenu en arrière choisir CE2 ne garde pas ses réponses de collégien.
  const petit = estPrimaire(choix.grade)
  return {
    grade: QUESTION_CLASSE.choix.some((c) => c.valeur === choix.grade) ? (choix.grade ?? null) : null,
    source: parmi(choix.source, SOURCES),
    age: petit ? null : parmi(choix.age, AGES),
    frustration: petit ? null : parmi(choix.frustration, FRUSTRATIONS),
    goal: petit ? null : parmi(choix.goal, GOALS),
    dailyGoalMinutes: isDailyGoalMinutes(minutes) ? minutes : EMPTY_ANSWERS.dailyGoalMinutes,
    avatar: isPortraitKey(avatar) ? avatar : null,
  }
}

/**
 * Le chemin inverse : les réponses déjà données, remises dans les mains de
 * Marcel. Sert quand l'élève revient du compte vers Marcel (bouton retour) —
 * il retrouve ses choix au lieu d'une page blanche.
 */
export function choixDesReponses(reponses: Partial<ReponsesPortail>): ChoixDuPortail {
  const choix: ChoixDuPortail = {}
  if (reponses.grade) choix.grade = reponses.grade
  if (reponses.source) choix.source = reponses.source
  if (reponses.age) choix.age = reponses.age
  if (reponses.frustration) choix.frustration = reponses.frustration
  if (reponses.goal) choix.goal = reponses.goal
  if (reponses.dailyGoalMinutes) choix.dailyGoalMinutes = String(reponses.dailyGoalMinutes)
  return choix
}

/** Le dernier jalon (le rythme) : là où l'on revient depuis le compte. */
export const RANG_DERNIER_JALON = jalonPrecedent(PARCOURS_PORTAIL.length) ?? 0

/** Entrer droit chez Marcel, sans le paysage : retour depuis le compte, captures. */
export type DepartPortail = {
  rang: number
  choix?: ChoixDuPortail
  avatar?: string | null
}

/** Le rythme de la phrase qui s'écrit, mot à mot (le même que la cinématique). */
export const MS_PAR_MOT = 70

/** Le temps que met le dernier mot à paraître. */
const MS_DERNIER_MOT = 240

/**
 * Le débit d'une voix posée : trois mots et demi par seconde. (230 ms jusqu'au
 * 20/11 — Lucas : « les animations de bouche ont diminué » : sa bouche se
 * fermait avant qu'on ait fini de lire.)
 */
const MS_DE_VOIX_PAR_MOT = 285

/** Personne n'attend plus longtemps que ça la fin d'une réplique. */
export const PAROLE_MAX_MS = 5200

/**
 * Combien de temps Marcel parle pour dire `texte` : le temps de le DIRE (et
 * jamais moins que le temps que la phrase met à s'écrire). Une bouche qui
 * s'arrête au bout d'une demi-seconde n'a rien dit. Ensuite elle se ferme —
 * c'est à l'élève.
 */
export function dureeDeParole(texte: string): number {
  const mots = texte.split(' ').filter(Boolean).length
  if (mots === 0) return 0
  const ecriture = (mots - 1) * MS_PAR_MOT + MS_DERNIER_MOT
  return Math.min(PAROLE_MAX_MS, Math.max(ecriture, mots * MS_DE_VOIX_PAR_MOT))
}
