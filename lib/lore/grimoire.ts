// LE GRIMOIRE DES PROFS (19/11/2026, revu le soir même) — une page par
// professeur-gardien, gagnée la première fois qu'on le bat. Chaque prof garde
// une AILE de l'Académie ; sa page dit d'où il vient, son petit travers, et
// COMMENT LE BATTRE : un vrai conseil de méthode dans sa matière, dit à sa
// façon (à Hautecime, on se bat avec ce qu'on sait — `docs/CADRAGE-LORE.md`).
// Les ids sont ceux de `lib/bosses.ts` (et de `boss_gauges.boss_id`) ; le
// portrait et le nom viennent de là, jamais recopiés ici.
//
// TON : humour doux, respect des peuples (orcs, gobelins, trolls sont des
// profs comme les autres), rien d'effrayant. Une page = trois phrases courtes.

import { bossById, type Boss } from '@/lib/bosses'

export type PageGrimoire = {
  /** Id du gardien dans `lib/bosses.ts`. */
  bossId: string
  /** Son peuple et son origine. */
  peuple: string
  /** L'aile qu'il garde. */
  aile: string
  /** Qui il est, son travers — deux phrases. */
  recit: string
  /** Comment le battre : un conseil de méthode dans sa matière — une phrase. */
  pourLeBattre: string
}

export const GRIMOIRE: readonly PageGrimoire[] = [
  {
    bossId: 'grammatork',
    peuple: 'Ogre lettré des collines',
    aile: 'L’aile des Lettres',
    recit: 'Grammatork a lu tous les livres de son aile, deux fois, une tasse de thé à la main. Il distribue les zéros avec une politesse exquise.',
    pourLeBattre: 'Cherche le sujet avant d’accorder le verbe. Il ne pardonne rien, mais toujours poliment.',
  },
  {
    bossId: 'delta',
    peuple: 'Elfe des glaces',
    aile: 'L’aile des Nombres',
    recit: 'Mme Guerre gèle la classe d’un regard quand un calcul est faux. Les orcs du premier rang n’osent plus bouger.',
    pourLeBattre: 'Vérifie l’ordre de grandeur de ton résultat avant de répondre : un signe oublié, et la salle gèle.',
  },
  {
    bossId: 'chronos',
    peuple: 'Tortue millénaire, capitaine au long cours',
    aile: 'L’aile du Monde et de son Histoire',
    recit: 'Atlas raconte les grandes batailles comme s’il y était. Sur la tapisserie derrière lui, on le reconnaît, jeune, au milieu de la mêlée.',
    pourLeBattre: 'Range chaque événement sur une frise : avec lui, l’ordre des dates compte autant que les dates.',
  },
  {
    bossId: 'imperator',
    peuple: 'Dernier légionnaire de l’Empire',
    aile: 'L’aile des Langues anciennes',
    recit: 'Imperator mange du raisin en regardant les élèves jouer à la guerre dans les ruines. Il ne parle pas beaucoup, mais il se souvient de tout.',
    pourLeBattre: 'Récite tes déclinaisons comme une marche au pas : il entend tout de suite quand un cas manque.',
  },
  {
    bossId: 'bigben',
    peuple: 'Garde des Îles de la Pluie',
    aile: 'L’aile de l’Anglais',
    recit: 'Big Ben reste au garde-à-vous, impassible, pendant que les élèves font des grimaces devant lui. Il ne cligne jamais des yeux.',
    pourLeBattre: 'Lis la phrase jusqu’au bout : ses pièges se cachent dans les petits mots, « since », « for », « ago ».',
  },
  {
    bossId: 'eltoro',
    peuple: 'Seigneur des Terres du Soleil',
    aile: 'L’aile de l’Espagnol',
    recit: 'El Toro lisse sa moustache avant chaque question. Quand un élève hésite, on entend souffler derrière la porte.',
    pourLeBattre: 'Ser ou estar ? Décide avant qu’il souffle : il adore les hésitants.',
  },
  {
    bossId: 'kaiser-fang',
    peuple: 'Seigneur nain des Monts du Nord',
    aile: 'L’aile de l’Allemand',
    recit: 'Kaiser Fang arrive toujours à l’heure, monté sur son loup blanc, un sablier à la ceinture. Le retardataire glisse sur le parquet ciré.',
    pourLeBattre: 'Le verbe conjugué en deuxième place, toujours. Il te le fera réciter jusqu’à ce que ce soit gravé.',
  },
  {
    bossId: 'plasma',
    peuple: 'Alchimiste de la tour aux fioles',
    aile: 'L’aile de la Physique et de la Chimie',
    recit: 'Dr Plasma bondit devant chaque explosion avec un enthousiasme inquiétant. Ses lunettes de laiton ont survécu à tout.',
    pourLeBattre: 'Écris l’unité à chaque ligne : chez lui, un résultat sans unité part en fumée.',
  },
  {
    bossId: 'mitochondrix',
    peuple: 'Druide sylvain des serres',
    aile: 'L’aile du Vivant',
    recit: 'Sylvarok s’absorbe si fort dans une fleur qu’il ne voit pas la plante qui grignote un élève derrière lui.',
    pourLeBattre: 'Fais le schéma avant de répondre : il pose ses questions organe par organe, de la racine aux feuilles.',
  },
  {
    bossId: 'bugzilla',
    peuple: 'Gobelin bricoleur',
    aile: 'L’aile des Machines à calculer',
    recit: 'Glitch passe ses journées à tirer des insectes des machines à calculer des nains. Il leur donne des noms.',
    pourLeBattre: 'Déroule le programme ligne par ligne, comme une machine : le piège est presque toujours dans la boucle.',
  },
  {
    bossId: 'mecatron',
    peuple: 'Automate forgé par les nains',
    aile: 'L’aile des Techniques',
    recit: 'Mécatron explique au tableau à minuit, persuadé que la classe est encore là. Ses engrenages font tic-tac quand il réfléchit.',
    pourLeBattre: 'Dis d’abord à quoi sert l’objet, puis comment il marche : il interroge toujours dans cet ordre.',
  },
  {
    bossId: 'krach',
    peuple: 'Corbeau de la guilde des marchands',
    aile: 'L’aile des Échanges et des Sociétés',
    recit: 'Krach mène les ventes aux enchères de l’Académie d’une voix rauque. Il compte plus vite que son ombre.',
    pourLeBattre: 'Définis chaque notion avant de calculer : pour lui, un chiffre sans définition ne vaut rien.',
  },
  {
    bossId: 'sphinx',
    peuple: 'Ermite du cloître',
    aile: 'L’aile des Questions',
    recit: 'Socratus répond à chaque question par une autre question. Les élèves ressortent de son aile plus perdus, et plus malins.',
    pourLeBattre: 'Réponds à sa question, pas à une autre. Et méfie-toi de ses « tous » et de ses « jamais ».',
  },
  {
    bossId: 'nova',
    peuple: 'Astronome de la tour de l’Académie',
    aile: 'L’aile du Ciel et des Sciences',
    recit: 'Nova passe ses nuits à la lunette. L’élève qui regarde par le mauvais bout lui arrache toujours un soupir.',
    pourLeBattre: 'Observe avant de conclure : il donne toujours un indice dans l’énoncé, à qui prend le temps de le lire.',
  },
  {
    bossId: 'coach-turbo',
    peuple: 'Maître d’armes de la cour d’honneur',
    aile: 'La cour d’honneur',
    recit: 'Coach Turbo siffle avant même que la course commence. Il connaît le nom de chaque muscle et de chaque élève.',
    pourLeBattre: 'Apprends chaque muscle avec son mouvement, deux par deux : il siffle à la moindre confusion.',
  },
  {
    bossId: 'fiscus',
    peuple: 'Percepteur de la guilde',
    aile: 'L’aile des Comptes',
    recit: 'Fiscus tient les registres de l’Académie à la plume, sans une rature. Il compte même les rêves des élèves.',
    pourLeBattre: 'Recompte toujours ton total : lui le vérifie deux fois, et il adore trouver l’erreur.',
  },
  {
    bossId: 'nox',
    peuple: 'Très vieux dragon, Proviseur de l’Académie',
    aile: 'La porte du Cœur',
    recit: 'Le Proviseur ne dort jamais : il lit tous les bulletins à la fois. On dit qu’il a vu naître l’Académie.',
    pourLeBattre: 'Révise toute ta semaine : il a lu ton bulletin, il sait exactement où frapper.',
  },
]

export type EntreeGrimoire = {
  page: PageGrimoire
  boss: Boss
  /** Vaincu au moins une fois : la page est lisible. */
  ouverte: boolean
}

/** Le grimoire du joueur, pages ouvertes d'abord, dans l'ordre du catalogue. */
export function grimoireDe(vaincus: ReadonlySet<string>): EntreeGrimoire[] {
  const entrees: EntreeGrimoire[] = []
  for (const page of GRIMOIRE) {
    const boss = bossById(page.bossId)
    if (!boss) continue
    entrees.push({ page, boss, ouverte: vaincus.has(page.bossId) })
  }
  return [...entrees.filter((e) => e.ouverte), ...entrees.filter((e) => !e.ouverte)]
}
