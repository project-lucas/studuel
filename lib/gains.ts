// LES GAINS — ce qu'une fin de partie a rapporté, et comment ça vole vers le
// bandeau du haut.
//
// LE GESTE VIENT DE CLASH ROYALE. Quand on améliore une carte, on ne lit pas
// « −4000 or » dans un tableau : une poignée de pièces JAILLIT de la carte,
// décrit un arc vers le compteur du haut, et le compteur monte à mesure
// qu'elles y tombent. Le joueur voit d'où vient la récompense, où elle va, et
// que son solde a changé — trois informations, un seul geste, aucun texte.
//
// Studuel avait le contraire : les récompenses étaient versées en base et le
// compteur du bandeau les découvrait au prochain rendu, sans que rien ne relie
// les deux. Un élève finissait un quiz, remontait, et son solde avait changé
// tout seul. Ce module donne le vocabulaire du trajet ; le vol lui-même est
// dans `components/recompenses/`.
//
// TOUT CE QUI EST CALCULABLE VIT ICI, pur et testé : combien de jetons pour un
// montant, comment on répartit le montant entre eux, quand chacun part. Le
// composant ne fait que jouer ce que ce module a décidé — sinon la seule façon
// de vérifier une animation serait de la regarder.

/** Les unités qu'une fin de partie peut rapporter. */
// PLUS D'ÉCU (Lucas, 16/09/2026 : « supprime cette monnaie — le joueur gagne
// de l'XP en faisant des quiz, monte des niveaux et parfois gagne des gemmes,
// et voilà »). La pièce a quitté le bandeau, la carte de profil et les écrans
// de fin ; il ne reste que l'XP et la gemme comme unités qui volent.
export type UniteGain = 'xp' | 'gemme' | 'couronne' | 'trophee'

/** Un gain : une unité, un montant positif. */
export type Gain = {
  unite: UniteGain
  montant: number
}

export type DefinitionUnite = {
  unite: UniteGain
  /** Nom au singulier, tel qu'on le dit à l'élève. */
  un: string
  /** Nom au pluriel. */
  plusieurs: string
  /**
   * La pastille du bandeau qui reçoit le vol, repérée par `data-hud-cible`.
   *
   * `null` = cette unité n'a AUCUN compteur permanent à l'écran. Elle s'affiche
   * alors dans le panneau et ne vole pas : faire converger des trophées vers un
   * coin vide serait une promesse que l'interface ne tient pas.
   */
  cible: string | null
}

/**
 * Le catalogue, dans l'ORDRE D'AFFICHAGE du panneau — et cet ordre est un
 * choix : du plus fréquent (l'XP, gagnée à chaque acquisition) au plus rare
 * (la gemme). On lit la ligne de gauche à droite comme on lit une phrase, et
 * la rareté arrive en fin de phrase, là où elle s'entend.
 */
export const UNITES: readonly DefinitionUnite[] = [
  { unite: 'xp', un: 'XP', plusieurs: 'XP', cible: 'xp' },
  { unite: 'couronne', un: 'couronne', plusieurs: 'couronnes', cible: null },
  { unite: 'trophee', un: 'trophée', plusieurs: 'trophées', cible: null },
  { unite: 'gemme', un: 'gemme', plusieurs: 'gemmes', cible: 'gemme' },
] as const

const RANG = new Map(UNITES.map((d, i) => [d.unite, i]))

/** La définition d'une unité (jamais `undefined` : le catalogue est exhaustif). */
export function definition(unite: UniteGain): DefinitionUnite {
  return UNITES[RANG.get(unite) ?? 0]
}

/** « 1 écu », « 12 écus » — le libellé lu par les lecteurs d'écran. */
export function libelleGain(gain: Gain): string {
  const def = definition(gain.unite)
  return `${gain.montant} ${gain.montant > 1 ? def.plusieurs : def.un}`
}

/**
 * Met les gains en forme pour l'affichage : les montants d'une même unité sont
 * ADDITIONNÉS, les montants nuls ou négatifs disparaissent, et le tout revient
 * dans l'ordre du catalogue.
 *
 * L'addition n'est pas un confort. Une fin de quiz peut verser l'XP de la 2e
 * couronne puis celle de la 3e : deux appels, deux gains, une seule chose du
 * point de vue de l'élève. Deux pastilles « +40 XP » et « +60 XP » côte à côte
 * lui feraient chercher la différence.
 *
 * Les montants négatifs (un trophée perdu) sortent : ce panneau annonce des
 * RÉCOMPENSES. Une perte se dit ailleurs, et pas avec une fanfare.
 */
export function agregerGains(gains: readonly Gain[] | null | undefined): Gain[] {
  // ⚠️ TOLÈRE L'ABSENCE. Ces gains traversent une Server Action, et une page
  // encore chargée pendant un déploiement peut appeler une version qui ne les
  // renvoyait pas : `gains` arrive alors `undefined`. Un écran de fin ne doit
  // pas tomber parce que sa décoration manque — il n'affiche rien.
  if (!Array.isArray(gains)) return []
  const totaux = new Map<UniteGain, number>()
  for (const g of gains) {
    if (!g || !RANG.has(g.unite)) continue
    const montant = Number(g.montant)
    if (!Number.isFinite(montant) || montant <= 0) continue
    totaux.set(g.unite, (totaux.get(g.unite) ?? 0) + Math.floor(montant))
  }
  return [...totaux.entries()]
    .map(([unite, montant]) => ({ unite, montant }))
    .sort((a, b) => (RANG.get(a.unite) ?? 0) - (RANG.get(b.unite) ?? 0))
}

/** Y a-t-il quoi que ce soit à fêter ? */
export function aDesGains(gains: readonly Gain[]): boolean {
  return agregerGains(gains).length > 0
}

// ------------------------------------------------------------------ les jetons

/** Jamais moins de trois jetons : un seul objet qui vole n'est pas une pluie. */
export const JETONS_MIN = 3
/** Jamais plus de douze : au-delà l'œil ne compte plus, il voit du bruit. */
export const JETONS_MAX = 12

/**
 * Combien de jetons pour un montant.
 *
 * PAS UN PAR UNITÉ. Clash Royale ne fait pas voler 4 000 pièces pour 4 000 or :
 * il en fait voler une douzaine. Le nombre de jetons dit l'ORDRE DE GRANDEUR du
 * gain, pas sa valeur — la valeur, c'est le compteur qui la dit en montant.
 *
 * La racine carrée donne exactement cette courbe : elle sépare bien les petits
 * gains (5 XP → 3 jetons, 30 → 6) et sature poliment sur les gros (250 → 12).
 * Une échelle linéaire aurait fait voler 5 jetons pour 5 XP puis buté sur le
 * plafond dès 12, où tout se serait mis à se ressembler.
 */
export function jetonsPour(montant: number): number {
  const m = Number(montant)
  if (!Number.isFinite(m) || m <= 0) return 0
  return Math.min(JETONS_MAX, Math.max(JETONS_MIN, Math.ceil(Math.sqrt(m))))
}

/**
 * Découpe un montant en `n` parts entières dont la somme fait EXACTEMENT le
 * montant — c'est ce qui permet au compteur de monter jeton après jeton et de
 * finir juste.
 *
 * ⚠️ LA SOMME EXACTE EST TOUT L'ENJEU. Répartir 5 XP sur 3 jetons avec un
 * arrondi naïf (`Math.round(5/3)` × 3) donnerait 6 : le compteur afficherait un
 * point de plus que la base, jusqu'au prochain rafraîchissement qui le ferait
 * redescendre tout seul. Un solde qui recule sans raison, c'est un bug que
 * l'élève voit et que personne ne reproduit.
 *
 * Les restes vont aux DERNIERS jetons : la fin du vol est le moment où le
 * regard est déjà sur le compteur.
 */
export function repartir(montant: number, n: number): number[] {
  const m = Math.max(0, Math.floor(Number(montant) || 0))
  const parts = Math.max(0, Math.floor(Number(n) || 0))
  if (parts === 0) return []
  const base = Math.floor(m / parts)
  const reste = m - base * parts
  return Array.from({ length: parts }, (_, i) =>
    // Les `reste` derniers jetons portent une unité de plus.
    i >= parts - reste ? base + 1 : base,
  )
}

// -------------------------------------------------------------------- le vol

/** Écart maximal entre deux départs (ms) — au-delà, la pluie se disperse. */
export const ECART_MAX = 55
/** Toute la volée est partie en moins de ça (ms). */
export const SALVE_MAX = 460

export type VolJeton = {
  /** Départ, en ms après le début de la volée. */
  retard: number
  /** Durée du trajet, en ms. */
  duree: number
  /** Décalage horizontal au départ, en px (négatif = vers la gauche). */
  ecartX: number
  /** Hauteur de l'arc, en px — le jeton monte avant de tomber sur la cible. */
  arc: number
  /**
   * LE JAILLISSEMENT, façon Clash Royale : avant de filer vers le bandeau, le
   * jeton est projeté autour de son point de départ (px), s'y suspend un
   * instant, puis part. Sans ce temps, la volée se lit comme un glissement.
   */
  sautX: number
  sautY: number
}

/**
 * Le trajet du jeton `i` d'une volée de `n`.
 *
 * TROIS IRRÉGULARITÉS VOULUES, et aucune tirée au sort. Un tirage rendrait le
 * rendu impossible à tester, et surtout impossible à corriger : on ne peut pas
 * régler une animation dont on ne peut pas rejouer une image. Les trois motifs
 * ci-dessous sont périodiques, donc reproductibles à l'identique.
 *
 *  · les jetons ne partent pas ensemble (`retard`) — une salve simultanée se lit
 *    comme UN objet qui grossit, pas comme une poignée de pièces ;
 *  · ils ne mettent pas le même temps (`duree`, période 3) — sinon ils arrivent
 *    en rang, et le compteur monte d'un coup au lieu de s'égrener ;
 *  · ils s'écartent en éventail (`ecartX`) puis se rejoignent sur la cible,
 *    ce qui donne l'entonnoir caractéristique du geste.
 */
/** L'angle d'or (rad) : la répartition la plus régulière d'une gerbe. */
const ANGLE_OR = Math.PI * (3 - Math.sqrt(5))

export function volJeton(i: number, n: number): VolJeton {
  const total = Math.max(1, Math.floor(n))
  const index = Math.min(Math.max(0, Math.floor(i)), total - 1)
  const ecart = total > 1 ? Math.min(ECART_MAX, SALVE_MAX / (total - 1)) : 0

  return {
    retard: Math.round(index * ecart),
    duree: 980 + (index % 3) * 70,
    // Éventail centré : le jeton du milieu part droit, les autres s'écartent.
    ecartX: Math.round((index - (total - 1) / 2) * 22),
    // L'arc alterne haut/bas d'un jeton à l'autre pour que les trajectoires ne
    // se superposent pas en une seule courbe épaisse.
    arc: 54 + (index % 4) * 16,
    // L'angle d'or répartit les jetons autour du départ sans tirage au sort :
    // aucun ne tombe sur un autre, et l'image se rejoue à l'identique.
    sautX: Math.round(Math.cos(index * ANGLE_OR) * (46 + (index % 3) * 14)),
    sautY: Math.round(Math.sin(index * ANGLE_OR) * (34 + (index % 3) * 10) - 18),
  }
}

/**
 * LA VAGUE, FAÇON CLASH ROYALE (14/10/2026, Lucas : « une belle animation des
 * éclairs qui s'ajoutent en vague vers la barre de niveau, il faut que ce soit
 * satisfaisant »). Une volée ordinaire fait partir ses jetons l'un après
 * l'autre, du jaillissement à l'arrivée. La vague, elle, les fait JAILLIR TOUS
 * ENSEMBLE en gerbe autour du point de départ, les laisse flotter un instant,
 * puis les décroche un par un, à intervalle régulier, en file vers la barre :
 * on voit la récompense entière, puis on la regarde rentrer — et chaque
 * atterrissage tinte une note plus haute que la précédente.
 */
export type VolVague = VolJeton & {
  /** Les repères du trajet, en fractions de la durée : jailli, décroché, au sommet. */
  reperes: readonly [number, number, number]
}

/**
 * Combien d'éclairs pour une vague : un pour 1,5 XP, de 14 à 32 (15/10/2026,
 * Lucas : « je veux voir plus d'éclairs d'XP qui apparaissent une fois que
 * l'on valide une quête » — une quête de 30 XP en lançait 10, elle en lance 20).
 */
export function jetonsVague(montant: number): number {
  const m = Number(montant)
  if (!Number.isFinite(m) || m <= 0) return 0
  return Math.min(VAGUE_MAX, Math.max(VAGUE_MIN, Math.round(m / 1.5)))
}

export const VAGUE_MIN = 14
export const VAGUE_MAX = 32
/** Le temps de la gerbe (ms) : tous les éclairs jaillissent ensemble. */
export const VAGUE_JAILLI = 280
/** Le temps où la gerbe flotte avant que le premier éclair ne se décroche (ms). */
export const VAGUE_FLOTTE = 260
/**
 * L'intervalle entre deux départs (ms) : le rythme de la file. Resserré quand
 * la gerbe a doublé, pour qu'une vague pleine rentre toujours en moins de 3 s.
 */
export const VAGUE_CADENCE = 50
/** La traversée d'un éclair jusqu'à la barre (ms). */
export const VAGUE_TRAJET = 620

export function volVague(i: number, n: number): VolVague {
  const total = Math.max(1, Math.floor(n))
  const index = Math.min(Math.max(0, Math.floor(i)), total - 1)
  const decroche = VAGUE_JAILLI + VAGUE_FLOTTE + index * VAGUE_CADENCE
  const trajet = VAGUE_TRAJET + (index % 3) * 40
  const duree = decroche + trajet
  // Une gerbe plus large qu'une volée : trois couronnes, l'angle d'or dedans.
  const rayon = 46 + (index % 3) * 28
  return {
    retard: 0,
    duree,
    ecartX: 0,
    arc: 40 + (index % 4) * 14,
    sautX: Math.round(Math.cos(index * ANGLE_OR) * rayon),
    sautY: Math.round(Math.sin(index * ANGLE_OR) * rayon * 0.8 - 26),
    reperes: [VAGUE_JAILLI / duree, decroche / duree, (decroche + trajet * 0.5) / duree],
  }
}

/** Quand la vague entière est rentrée (ms). */
/**
 * LA VAGUE COURTE du quiz (02/12/2026, Lucas : « l'animation doit aller plus
 * vite, j'ai l'impression qu'on attend la fin ») : la même gerbe d'éclairs
 * qu'une quête encaissée, mais sans temps de flottement — elle jaillit et
 * rentre aussitôt, la dernière posée en moins de 0,7 s. Moins d'éclairs, pour
 * que chacun se voie.
 */
export function jetonsVagueCourte(montant: number): number {
  const m = Number(montant)
  if (!Number.isFinite(m) || m <= 0) return 0
  return Math.min(8, Math.max(3, Math.round(m / 1.6)))
}

export function volVagueCourte(i: number, n: number): VolVague {
  const total = Math.max(1, Math.floor(n))
  const index = Math.min(Math.max(0, Math.floor(i)), total - 1)
  const jailli = 130
  const decroche = jailli + index * 32
  const trajet = 340
  const duree = decroche + trajet
  const rayon = 30 + (index % 3) * 16
  return {
    retard: 0,
    duree,
    ecartX: 0,
    arc: 26 + (index % 3) * 10,
    sautX: Math.round(Math.cos(index * ANGLE_OR) * rayon),
    sautY: Math.round(Math.sin(index * ANGLE_OR) * rayon * 0.8 - 20),
    reperes: [jailli / duree, decroche / duree, (decroche + trajet * 0.5) / duree],
  }
}

export function dureeVague(n: number): number {
  if (n <= 0) return 0
  let fin = 0
  for (let i = 0; i < n; i += 1) fin = Math.max(fin, volVague(i, n).duree)
  return fin
}

/** Quand la volée entière est arrivée (ms) — le moment de resynchroniser. */
export function dureeVolee(n: number): number {
  if (n <= 0) return 0
  let fin = 0
  for (let i = 0; i < n; i += 1) {
    const v = volJeton(i, n)
    fin = Math.max(fin, v.retard + v.duree)
  }
  return fin
}

// ------------------------------------------------------------------ le ruban

/**
 * LE RUBAN DE RÉCOMPENSES (25/10/2026, cadrage « le jeu vivant » § B) : la
 * phrase que le lecteur d'écran entend quand le ruban s'ouvre — les cartes,
 * elles, sont muettes. « Tu as gagné 40 XP et 5 gemmes. » Les gains passent
 * par `agregerGains` : même ordre, mêmes montants que les cartes affichées.
 * Rien à annoncer : chaîne vide (le ruban ne s'ouvre pas).
 */
export function phraseGains(gains: readonly Gain[] | null | undefined): string {
  const propres = agregerGains(gains)
  if (propres.length === 0) return ''
  const libelles = propres.map((g) => libelleGain(g))
  const liste =
    libelles.length === 1
      ? libelles[0]
      : `${libelles.slice(0, -1).join(', ')} et ${libelles[libelles.length - 1]}`
  return `Tu as gagné ${liste}.`
}

// ---------------------------------------------------------- la pluie de gemmes

/** Les cristaux qui tombent d'un coffre de palier ouvert : dix, toujours. */
export const PLUIE_GEMMES = 10
/** Le temps entre deux gouttes (ms) : une pluie, pas une salve. */
export const PLUIE_CADENCE = 70
/** La chute d'un cristal (ms), la plus courte ; les autres traînent un peu. */
export const PLUIE_CHUTE = 760

export type GoutteGemme = {
  /** Écart horizontal au départ, en px (négatif = vers la gauche). */
  x: number
  /** Départ, en ms après l'ouverture du coffre. */
  retard: number
  /** Durée de la chute, en ms. */
  duree: number
  /** Le sens de la rotation en tombant : alterne d'une goutte à l'autre. */
  sens: 'gauche' | 'droite'
  /** La taille relative du cristal (0,7 → 1,1) : tous ne sont pas au même plan. */
  echelle: number
}

/**
 * Le trajet de la goutte `i` d'une pluie de `n`.
 *
 * Comme les jetons, RIEN N'EST TIRÉ AU SORT : la pluie se rejoue à l'identique,
 * donc se teste et se règle. L'écart horizontal suit l'angle d'or (aucune goutte
 * ne tombe sur une autre), les durées tournent sur trois valeurs pour que les
 * cristaux n'atterrissent pas en rang, et la taille alterne sur quatre plans.
 */
export function goutteGemme(i: number, n: number): GoutteGemme {
  const total = Math.max(1, Math.floor(n))
  const index = Math.min(Math.max(0, Math.floor(i)), total - 1)
  return {
    x: Math.round(Math.cos(index * ANGLE_OR) * (28 + (index % 3) * 18)),
    retard: index * PLUIE_CADENCE,
    duree: PLUIE_CHUTE + (index % 3) * 90,
    sens: index % 2 === 0 ? 'droite' : 'gauche',
    echelle: 0.7 + (index % 4) * 0.13,
  }
}

/** Quand la dernière goutte a touché le sol (ms) : le moment d'ouvrir le ruban. */
export function dureePluie(n: number): number {
  if (n <= 0) return 0
  let fin = 0
  for (let i = 0; i < n; i += 1) {
    const g = goutteGemme(i, n)
    fin = Math.max(fin, g.retard + g.duree)
  }
  return fin
}
