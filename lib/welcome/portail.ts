// LE PORTAIL DE STUDUEL (19/11/2026, modèle — verdict de Lucas attendu).
//
// L'idée de Lucas : comme la porte d'un grand jeu d'aventure, l'app s'ouvre
// sur le portail FERMÉ de l'académie — une grille de métal, et derrière elle
// un soleil si éblouissant qu'on ne voit rien de l'école. Le portail vit tant
// que l'élève n'a rien touché. Un tap : les deux vantaux s'ouvrent, la lumière
// déborde, blanc.
//
//  - un NOUVEL élève sort du blanc devant Marcel, adossé à l'arche, qui
//    l'accueille (assez de répliques pour qu'on l'aime) puis pose les
//    questions de l'onboarding ;
//  - un élève qui a DÉJÀ un compte touche le portail et arrive dans l'app.
//
// Tout ce qui se mesure est ICI, pur et testé : la géométrie de l'arche dans
// la peinture, les temps de l'ouverture, les répliques de Marcel. Le composant
// ne fait que jouer.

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
import { isPortraitKey } from '@/lib/portraits'

const DOSSIER = '/images/onboarding/portail'

/** Toutes les peintures du portail ont la même taille : elles se superposent au pixel. */
export const PEINTURE = { largeur: 768, hauteur: 1376 } as const

/**
 * L'arche OUVERTE : ce qu'on découvre derrière la grille — la cour, la
 * fontaine, le château. (20/11/2026 : Lucas a écarté le soleil éblouissant
 * derrière une grille plate — « pas convaincu de sa cohérence, sa beauté » —
 * et validé le portail de fer PEINT d'un seul tenant, variante A de
 * assets-sources/portail/variantes-2026-11-20/. La scène fermée = cette
 * peinture + la grille détourée posée dessus.)
 */
export const ARCHE_SOLEIL = `${DOSSIER}/portail-ouvert.webp`

/**
 * La grille de fer forgé, détourée de sa version sur fond vert
 * (assets-sources/portail/variantes-2026-11-20/detourer.py) : le blason aux
 * crayons croisés est à cheval sur la jointure — chaque vantail emporte sa
 * moitié.
 */
export const GRILLE = { src: `${DOSSIER}/grille-fer.webp`, largeur: 596, hauteur: 788 } as const

/**
 * L'ouverture de l'arche dans la peinture, en pixels : deux montants droits et
 * un cintre en demi-ellipse. La grille est tendue dans cette boîte et tout ce
 * qui dépasse du cintre est coupé. Mesurée sur `arche-soleil.webp` — une
 * peinture redessinée se remesure (et se sert sous une adresse neuve).
 */
export const OUVERTURE = {
  gauche: 92,
  droite: 688,
  /** La jointure des deux vantaux. */
  milieu: 390,
  /** Le seuil. */
  bas: 1105,
  /** La hauteur où le cintre commence. */
  naissance: 300,
  /** Le sommet du cintre. */
  sommet: 140,
  /** Le haut de la grille (la pointe de ses lances) : elle ne remplit pas le cintre. */
  grille: 317,
} as const

/** Le cœur du soleil : là où l'œil entre quand le portail s'ouvre. */
export const SOLEIL = { x: 390, y: 650 } as const

const POINTS_DU_CINTRE = 16

function pct(valeur: number, total: number): number {
  return Math.round((valeur / total) * 10000) / 100
}

/** Le contour de l'ouverture en % de la peinture, du seuil gauche au seuil droit. */
export function contourOuverture(): [number, number][] {
  const { gauche, droite, milieu, bas, naissance, sommet } = OUVERTURE
  const ry = naissance - sommet
  const points: [number, number][] = [[gauche, bas]]
  for (let i = 0; i <= POINTS_DU_CINTRE * 2; i++) {
    // t = π : au montant gauche ; t = π/2 : au sommet ; t = 0 : au montant droit.
    const t = Math.PI - (i / (POINTS_DU_CINTRE * 2)) * Math.PI
    const rx = t > Math.PI / 2 ? milieu - gauche : droite - milieu
    points.push([milieu + rx * Math.cos(t), naissance - ry * Math.sin(t)])
  }
  points.push([droite, bas])
  return points.map(([x, y]) => [pct(x, PEINTURE.largeur), pct(y, PEINTURE.hauteur)])
}

/** Le même contour, écrit pour `clip-path`. */
export function decoupeOuverture(): string {
  return `polygon(${contourOuverture()
    .map(([x, y]) => `${x}% ${y}%`)
    .join(', ')})`
}

/** La boîte de la grille et les repères du CSS, en % de la peinture. */
export const REPERES = {
  gauche: pct(OUVERTURE.gauche, PEINTURE.largeur),
  droite: pct(OUVERTURE.droite, PEINTURE.largeur),
  jointure: pct(OUVERTURE.milieu, PEINTURE.largeur),
  sommet: pct(OUVERTURE.sommet, PEINTURE.hauteur),
  seuil: pct(OUVERTURE.bas, PEINTURE.hauteur),
  hautGrille: pct(OUVERTURE.grille, PEINTURE.hauteur),
  soleilX: pct(SOLEIL.x, PEINTURE.largeur),
  soleilY: pct(SOLEIL.y, PEINTURE.hauteur),
} as const

/**
 * Les temps de l'ouverture, en millisecondes depuis le tap. Le blanc est plein
 * AVANT la fin des vantaux : on ne voit jamais une grille arrêtée, grande
 * ouverte sur rien.
 */
export const TEMPS_PORTAIL = {
  /** Les vantaux tournent. */
  vantaux: 1400,
  /** Le blanc commence à monter. */
  blancDebut: 640,
  /** Le blanc est plein : la suite se monte dessous. */
  blancPlein: 1250,
  /** Le blanc tient, puis se lève. */
  tenue: 280,
  /** La levée du blanc. */
  levee: 750,
} as const

/**
 * Un PASSAGE (devant Marcel ↔ de l'autre côté de l'arche, avec les héros) : on
 * avance vers l'arche, le blanc monte, on change de lieu dessous, il se lève.
 */
export const TEMPS_PASSAGE = { montee: 620, levee: 620 } as const

/** L'ouverture est finie (blanc plein + tenue) : la suite peut paraître. */
export function finOuverture(): number {
  return TEMPS_PORTAIL.blancPlein + TEMPS_PORTAIL.tenue
}

// ---------------------------------------------------------------------------
// MARCEL À L'ARCHE : il accueille, puis il questionne. Une réplique par écran,
// une pose par réplique — c'est ici qu'on commence à l'aimer.
// ---------------------------------------------------------------------------

export type PoseMarcel = 'salut' | 'cafe' | 'pouce'

/** Trois peintures de la même arche, alignées au pixel : seul Marcel change. */
export const POSES_MARCEL: Record<PoseMarcel, string> = {
  salut: `${DOSSIER}/marcel-salut.webp`,
  cafe: `${DOSSIER}/marcel-cafe.webp`,
  pouce: `${DOSSIER}/marcel-pouce.webp`,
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
 * Au repos, la vidéo s'efface : reste la pose peinte (bouche ouverte) sous sa
 * pastille « bouche fermée ».
 */
const ZONE_PAROLE: Record<PoseMarcel, { x: number; y: number; largeur: number; hauteur: number }> = {
  salut: { x: 19, y: 369, largeur: 689, hauteur: 693 },
  cafe: { x: 21, y: 348, largeur: 691, hauteur: 698 },
  pouce: { x: 5, y: 340, largeur: 710, hauteur: 717 },
}

const BOUCHE = { largeur: 150, hauteur: 116 } as const

/** Le coin haut-gauche de la pastille « bouche fermée » dans chaque pose, en pixels de la peinture. */
const COIN_BOUCHE: Record<PoseMarcel, { x: number; y: number }> = {
  salut: { x: 117, y: 710 },
  cafe: { x: 130, y: 704 },
  pouce: { x: 125, y: 710 },
}

/** Une boîte en % de la peinture. */
export type Boite = { gauche: number; haut: number; largeur: number; hauteur: number }

export type ParoleMarcel = {
  /** La boucle muette où il parle. */
  video: string
  boiteVideo: Boite
  /** La pastille du repos. */
  fermee: string
  boiteBouche: Boite
}

export function paroleDeMarcel(pose: PoseMarcel): ParoleMarcel {
  const zone = ZONE_PAROLE[pose]
  const coin = COIN_BOUCHE[pose]
  return {
    video: `${DOSSIER}/marcel-${pose}-parle.mp4`,
    boiteVideo: {
      gauche: pct(zone.x, PEINTURE.largeur),
      haut: pct(zone.y, PEINTURE.hauteur),
      largeur: pct(zone.largeur, PEINTURE.largeur),
      hauteur: pct(zone.hauteur, PEINTURE.hauteur),
    },
    fermee: `${DOSSIER}/bouche-${pose}-fermee.webp`,
    boiteBouche: {
      gauche: pct(coin.x, PEINTURE.largeur),
      haut: pct(coin.y, PEINTURE.hauteur),
      largeur: pct(BOUCHE.largeur, PEINTURE.largeur),
      hauteur: pct(BOUCHE.hauteur, PEINTURE.hauteur),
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

export type QuestionPortail = {
  cle: CleQuestion
  pose: PoseMarcel
  /** La question, dans la bulle de Marcel. */
  question: string
  forme: FormeChoix
  /** Le nombre de colonnes d'une grille. */
  colonnes?: number
  choix: readonly ChoixPortail[]
  /** Ce que Marcel répond une fois le choix fait (`{choix}` = le libellé). */
  reponse: Replique
}

/**
 * La première question : la classe. Les valeurs sont celles de l'onboarding
 * (`OnboardingAnswers.grade`) ; au branchement, la liste viendra du catalogue
 * des classes, pas d'ici.
 */
export const QUESTION_CLASSE: QuestionPortail = {
  cle: 'grade',
  pose: 'cafe',
  question: 'Avant d’entrer, dis-moi : tu es en quelle classe ?',
  forme: 'grille',
  colonnes: 4,
  choix: [
    { valeur: '6e', libelle: '6e' },
    { valeur: '5e', libelle: '5e' },
    { valeur: '4e', libelle: '4e' },
    { valeur: '3e', libelle: '3e' },
    { valeur: '2de', libelle: '2de' },
    { valeur: '1re', libelle: '1re' },
    { valeur: 'tle', libelle: 'Tle' },
    { valeur: 'superieur', libelle: 'Études sup' },
  ],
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
  | { genre: 'replique'; replique: Replique }
  | { genre: 'question'; question: QuestionPortail }
  /** L'élève passe l'arche et choisit son héros (components/heros/ChoixHeros). */
  | { genre: 'heros' }

function repliques(liste: readonly Replique[]): EtapePortail[] {
  return liste.map((replique) => ({ genre: 'replique', replique }))
}

function question(q: QuestionPortail): EtapePortail {
  return { genre: 'question', question: q }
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
  ...repliques(ADIEU_MARCEL),
]

/** Un JALON : une étape où l'élève décide quelque chose. */
function estJalon(etape: EtapePortail): boolean {
  return etape.genre !== 'replique'
}

/** Le rang de la première question : « Passer » y mène, la barre y commence. */
export const RANG_PREMIERE_QUESTION = PARCOURS_PORTAIL.findIndex(estJalon)

/** La part du chemin déjà faite au rang `rang`, de 0 à 1 (les jalons seuls comptent). */
export function avancement(rang: number): number {
  const total = PARCOURS_PORTAIL.filter(estJalon).length
  const faits = PARCOURS_PORTAIL.slice(0, Math.max(0, rang)).filter(estJalon).length
  return Math.min(1, faits / total)
}

/** Le jalon d'avant (pour le bouton retour), ou null s'il n'y en a pas. */
export function jalonPrecedent(rang: number): number | null {
  for (let i = Math.min(rang, PARCOURS_PORTAIL.length) - 1; i >= 0; i--) {
    if (estJalon(PARCOURS_PORTAIL[i])) return i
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
  return {
    grade: QUESTION_CLASSE.choix.some((c) => c.valeur === choix.grade) ? (choix.grade ?? null) : null,
    source: parmi(choix.source, SOURCES),
    age: parmi(choix.age, AGES),
    frustration: parmi(choix.frustration, FRUSTRATIONS),
    goal: parmi(choix.goal, GOALS),
    dailyGoalMinutes: isDailyGoalMinutes(minutes) ? minutes : EMPTY_ANSWERS.dailyGoalMinutes,
    avatar: isPortraitKey(avatar) ? avatar : null,
  }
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
