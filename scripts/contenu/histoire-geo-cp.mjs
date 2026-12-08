// Histoire-géo — CP, les 5 chapitres (08/12/2026).
// Programme : BO n° 22 du 28/05/2026 (cycle 2), CP : les manifestations du temps, le
// calendrier, situer dans le temps ; autour de l'école, continents et océans.
// Marcel lit tout, sauf les réponses des questions à image (réponses par lettre).
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/histoire-geo-cp.mjs

export default {
  slug: 'histoire-geo',
  nom: 'Histoire-Géo',

  titreMigration: 'HISTOIRE-GÉO CP',

  motif: 'Le primaire, CP : le temps qui passe, l’école, la Terre.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Le jour, la nuit, les saisons',
          axe: 'Le temps',
          fiche: {
            accroche: 'Le temps revient toujours : c’est un cycle.',
            retenir: ['Le jour, le soleil brille. La nuit, il fait noir.', 'Matin, midi, après-midi, soir.', 'Quatre saisons : printemps, été, automne, hiver.'],
            image: 'a tree split in four parts showing spring, summer, autumn and winter',
          },
          lecon: {
            titre: 'Le temps qui revient',
            cours: `Ce matin, le soleil se lève. Ce soir, il se couche. Demain, il revient !

## Le jour et la nuit
Le jour, il fait clair. La nuit, il fait noir.

% planche jour-nuit

~ le matin → le midi → l’après-midi → le soir

## Les quatre saisons
Au **printemps**, les fleurs poussent. En **été**, il fait chaud. En **automne**, les feuilles tombent. En **hiver**, il fait froid.

% cycle printemps ; été ; automne ; hiver

Après l’hiver, le printemps revient. C’est un **cycle**.

!> En été, les jours sont longs. En hiver, il fait nuit très tôt.

> Il y a quatre saisons : printemps, été, automne, hiver.`,
          },
          questions: [
            ['Il y a combien de saisons ?', ['4', '2', '7', '12'], 0, 'Printemps, été, automne, hiver : quatre saisons.'],
            ['En quelle saison tombent les feuilles ?', ['l’automne', 'l’été', 'le printemps', 'l’hiver'], 0, 'En automne, les feuilles jaunissent et tombent.'],
            ['La nuit, le soleil brille dans le ciel.', ['Vrai', 'Faux'], 1, 'Non ! La nuit, le soleil est couché : il fait noir.'],
            ['Tu prends le petit déjeuner quand ?', ['le matin', 'le soir', 'l’après-midi', 'la nuit'], 0, 'Le petit déjeuner se prend le matin, au réveil.'],
            ['Il fait très chaud, on va à la plage. C’est…', ['l’été', 'l’hiver', 'l’automne', 'la nuit'], 0, 'L’été est la saison la plus chaude.'],
            ['Qu’est-ce qu’on voit dans le ciel la nuit ?\n% image soleil ; lune ; fleur ; arbre', ['B', 'A', 'C', 'D'], 0, 'La nuit, on voit souvent la lune.'],
            ['Quelle saison vient après l’hiver ?', ['le printemps', 'l’été', 'l’automne', 'la nuit'], 0, 'Après l’hiver, le printemps revient.'],
            ['Après l’automne vient l’été.', ['Vrai', 'Faux'], 1, 'Non, après l’automne vient l’hiver.'],
            ['Quand fait-il nuit le plus tôt ?', ['en hiver', 'en été', 'au printemps', 'à midi'], 0, 'En hiver, les jours sont courts : la nuit tombe tôt.'],
            ['Les saisons reviennent toujours dans le même ordre.', ['Vrai', 'Faux'], 0, 'Oui ! C’est un cycle : il recommence chaque année.'],
            ['Après le midi, c’est…', ['l’après-midi', 'le matin', 'hier', 'l’aube'], 0, 'Matin, midi, après-midi, soir.'],
            ['Les bourgeons s’ouvrent, les oiseaux font leur nid. C’est…', ['le printemps', 'l’automne', 'l’hiver', 'la nuit'], 0, 'Au printemps, la nature se réveille.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le calendrier',
          axe: 'Le temps',
          fiche: {
            accroche: 'Le calendrier compte les jours pour toi.',
            retenir: ['Une semaine, c’est 7 jours.', 'Une année, c’est 12 mois.', 'La date dit le jour, le mois et l’année.'],
            image: 'a big colourful wall calendar with a star on one day',
          },
          lecon: {
            titre: 'Les jours et les mois',
            cours: `« C’est quand, mon anniversaire ? » Papa regarde le **calendrier**. Il compte les jours.

## La semaine
Il y a **7 jours** dans une semaine.

~ lundi → mardi → mercredi → jeudi → vendredi → samedi → dimanche

## L’année
Il y a **12 mois** dans une année. Le premier est **janvier**. Le dernier est **décembre**.

## La date
La date dit le jour, le mois et l’année.

% texte lundi 8 décembre 2026

!> Hier est passé. Demain n’est pas encore là.

> 7 jours dans une semaine, 12 mois dans une année.`,
          },
          questions: [
            ['Il y a combien de jours dans une semaine ?', ['7', '5', '10', '12'], 0, 'De lundi à dimanche : 7 jours.'],
            ['Quel jour vient après lundi ?', ['mardi', 'jeudi', 'dimanche', 'samedi'], 0, 'Lundi, mardi, mercredi… Après lundi, c’est mardi.'],
            ['Il y a 12 mois dans une année.', ['Vrai', 'Faux'], 0, 'Oui ! De janvier à décembre : 12 mois.'],
            ['Quel est le premier mois de l’année ?', ['janvier', 'mars', 'septembre', 'décembre'], 0, 'L’année commence en janvier.'],
            ['Lequel est un jour ?', ['jeudi', 'mars', 'été', 'août'], 0, 'Jeudi est un jour. Mars et août sont des mois.'],
            ['Décembre est le premier mois de l’année.', ['Vrai', 'Faux'], 1, 'Non, décembre est le dernier mois.'],
            ['Aujourd’hui, c’est mercredi. Hier, c’était…', ['mardi', 'jeudi', 'lundi', 'vendredi'], 0, 'Hier, c’est le jour d’avant : mardi.'],
            ['Aujourd’hui, c’est samedi. Demain, ce sera…', ['dimanche', 'vendredi', 'lundi', 'jeudi'], 0, 'Demain, c’est le jour d’après : dimanche.'],
            ['Quel mois vient juste après mars ?', ['avril', 'mai', 'février', 'juin'], 0, 'Janvier, février, mars, avril…'],
            ['Après dimanche, la semaine recommence par lundi.', ['Vrai', 'Faux'], 0, 'Oui ! La semaine recommence toujours par lundi.'],
            ['Dans « mardi 3 mai », quel est le mois ?', ['mai', 'mardi', '3', 'jour'], 0, 'Mardi est le jour, 3 le numéro, mai le mois.'],
            ['Lina part deux semaines. C’est combien de jours ?', ['14', '7', '2', '12'], 0, 'Une semaine, c’est 7 jours. 7 et 7 font 14.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Avant, maintenant, après',
          axe: 'Le temps',
          fiche: {
            accroche: 'Le temps avance et ne revient pas.',
            retenir: ['Avant, c’est le passé. Après, c’est le futur.', 'On range les choses dans l’ordre du temps.', 'Le temps ne revient jamais en arrière.'],
            image: 'a baby bottle, a school bag and a pair of grown-up shoes in a row',
          },
          lecon: {
            titre: 'Dans l’ordre du temps',
            cours: `Avant, tu étais un bébé. Maintenant, tu es au CP. Après, tu seras grand !

## Les mots du temps
**Avant**, c’est le passé. **Maintenant**, c’est le présent. **Après**, c’est le futur.

% frise avant = je suis un bébé ; maintenant = je suis au CP ; après = je serai adulte

## En même temps
Tom mange. **Pendant ce temps**, le chat dort. Les deux se passent **en même temps**.

## Mesurer le temps
L’horloge, la montre et le sablier mesurent le temps.

% horloge 8:00

!> On peut grandir, mais on ne redevient pas bébé.

> Le temps avance toujours. Il ne revient pas.`,
          },
          questions: [
            ['Avant le CP, en quelle classe étais-tu ?', ['en maternelle', 'au collège', 'au CE1', 'au lycée'], 0, 'Avant le CP, on va à l’école maternelle.'],
            ['Quel objet mesure le temps ?', ['la montre', 'la règle', 'la balance', 'le verre'], 0, 'La montre donne l’heure.'],
            ['Papi est né avant papa.', ['Vrai', 'Faux'], 0, 'Oui ! Papi est le père : il est né avant.'],
            ['Que fais-tu en premier ?', ['je me lève', 'je m’habille', 'je vais à l’école', 'je mange à midi'], 0, 'Le matin, on se lève d’abord.'],
            ['Ce qui est déjà passé, c’est…', ['le passé', 'le futur', 'demain', 'bientôt'], 0, 'Hier, avant : c’est le passé.'],
            ['On peut redevenir un bébé.', ['Vrai', 'Faux'], 1, 'Non, le temps ne revient pas en arrière.'],
            ['Quel mot parle du futur ?', ['demain', 'hier', 'avant', 'autrefois'], 0, 'Demain n’est pas encore arrivé : c’est le futur.'],
            ['Zoé lit pendant que Malo joue. C’est…', ['en même temps', 'juste avant', 'juste après', 'le jour d’avant'], 0, '« Pendant que » veut dire en même temps.'],
            ['Dans la vie, qui es-tu en premier ?', ['un bébé', 'un enfant', 'un adulte', 'un papi'], 0, 'On naît bébé, puis on grandit : enfant, adulte.'],
            ['Un sablier sert à mesurer le temps.', ['Vrai', 'Faux'], 0, 'Oui ! Le sable coule, et le temps passe.'],
            ['Je sème, j’arrose. Que se passe-t-il après ?', ['la plante pousse', 'je sème', 'la graine part', 'il neige'], 0, 'D’abord la graine, puis la plante.'],
            ['Awa a 6 ans. Il y a un an, elle avait…', ['5 ans', '7 ans', '6 ans', '10 ans'], 0, 'Un an avant, c’est 6 moins 1 : 5 ans.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Se repérer dans l’école',
          axe: 'L’espace',
          fiche: {
            accroche: 'Le plan montre l’école vue d’en haut.',
            retenir: ['Le plan, c’est l’école vue de dessus.', 'Je dis : devant, derrière, à gauche, à droite.', 'Je connais les lieux de mon école.'],
            image: 'a little school building seen from above with a playground',
          },
          lecon: {
            titre: 'Mon école vue d’en haut',
            cours: `Un oiseau vole au-dessus de l’école. Il voit le toit et la cour. Il voit l’école **de dessus** !

## Le plan
Un **plan**, c’est un dessin vu d’en haut. Il aide à trouver son chemin.

% grille 6x4 repère : a1-c2 / d1-f4

Ici, la classe est d’une couleur. La cour est de l’autre.

## Les lieux de l’école
La **classe** pour apprendre. La **cour** pour jouer. La **cantine** pour manger. La **bibliothèque** pour lire.

## Les mots pour se repérer
Devant, derrière, à gauche, à droite, à côté, entre.

!> Sur un plan, on voit le dessus de la table, pas ses pieds.

> Un plan montre un lieu vu d’en haut.`,
          },
          questions: [
            ['Où manges-tu à l’école ?', ['à la cantine', 'dans la cour', 'dans la classe', 'au gymnase'], 0, 'À midi, on mange à la cantine.'],
            ['Un plan montre un lieu vu…', ['d’en haut', 'de côté', 'd’en bas', 'de loin'], 0, 'Le plan, c’est comme si un oiseau regardait.'],
            ['Dans la cour, on joue à la récré.', ['Vrai', 'Faux'], 0, 'Oui ! La cour sert à jouer.'],
            ['Que trouve-t-on à la bibliothèque ?', ['des livres', 'des vélos', 'des lits', 'des vaches'], 0, 'La bibliothèque est pleine de livres.'],
            ['Le chien est où ?\n% scene 3x1 : chien a1 ; arbre b1 ; maison c1', ['à gauche', 'à droite', 'au milieu', 'dessus'], 0, 'Le chien est tout à gauche, avant l’arbre.'],
            ['Sur un plan, on voit les pieds de la table.', ['Vrai', 'Faux'], 1, 'Non, on voit le dessus de la table.'],
            ['Qui est au milieu ?\n% scene 3x1 : chaton a1 ; canard b1 ; lapin c1', ['le canard', 'le chaton', 'le lapin', 'le chien'], 0, 'Le canard est entre le chaton et le lapin.'],
            ['Qui dirige l’école ?', ['la directrice', 'le maire', 'le docteur', 'le boulanger'], 0, 'La directrice ou le directeur dirige l’école.'],
            ['Tu veux savoir où est le gymnase. Tu regardes…', ['le plan', 'la montre', 'le menu', 'le tableau'], 0, 'Le plan montre où sont les lieux.'],
            ['Où est la pomme ?\n% scene 1x3 : maison a1 ; pomme a2 ; soleil a3', ['au milieu', 'tout en haut', 'tout en bas', 'à droite'], 0, 'La pomme est entre la maison et le soleil.'],
            ['La mairie et l’école sont dans ma commune.', ['Vrai', 'Faux'], 0, 'Oui ! Ma commune, c’est mon village ou ma ville.'],
            ['J’entre : la cour est à gauche. Je ressors : elle est…', ['à droite', 'à gauche', 'en haut', 'en bas'], 0, 'Quand on fait demi-tour, la gauche devient la droite.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les continents et les océans',
          axe: 'L’espace',
          fiche: {
            accroche: 'La Terre est une boule bleue et verte.',
            retenir: ['La Terre est ronde comme un ballon.', 'Un continent est une très grande terre.', 'Un océan est une très grande mer salée.'],
            image: 'a cute round planet Earth globe on a stand',
          },
          lecon: {
            titre: 'Le tour de la Terre',
            cours: `De l’espace, la Terre est une boule. On y voit beaucoup de bleu. C’est l’eau !

## Le globe et la carte
Le **globe** est rond, comme la Terre. La **carte du monde** est plate.

% carte monde

## Les continents
Un **continent** est une très grande terre. Nous vivons en **Europe**. Il y a aussi l’Afrique, l’Asie, l’Amérique et l’Océanie. Au sud, l’Antarctique est glacé.

## Les océans
Un **océan** est une immense étendue d’eau salée.

% carte monde-oceans

!> Il y a plus d’eau que de terre sur notre planète !

> Les continents sont des terres. Les océans sont de l’eau salée.`,
          },
          questions: [
            ['Quelle forme a la Terre ?', ['une boule', 'un carré', 'un triangle', 'un cube'], 0, 'La Terre est ronde, comme un ballon.'],
            ['Sur quel continent est la France ?', ['l’Europe', 'l’Asie', 'l’Afrique', 'l’Océanie'], 0, 'La France est en Europe.'],
            ['L’eau des océans est salée.', ['Vrai', 'Faux'], 0, 'Oui ! L’eau de mer est salée.'],
            ['Sur une carte, de quelle couleur est l’eau ?', ['bleue', 'verte', 'rouge', 'jaune'], 0, 'Sur une carte, le bleu montre l’eau.'],
            ['Lequel est un océan ?', ['l’Atlantique', 'l’Afrique', 'l’Asie', 'l’Europe'], 0, 'L’Atlantique est un océan. Les autres sont des continents.'],
            ['Il y a plus de terre que d’eau sur la planète.', ['Vrai', 'Faux'], 1, 'Non, il y a bien plus d’eau.'],
            ['Quel continent est en violet ?\n% carte monde-afrique', ['l’Afrique', 'l’Asie', 'l’Europe', 'l’Amérique'], 0, 'C’est l’Afrique, au milieu de la carte.'],
            ['Comment s’appelle la Terre ronde qui tourne sur son pied ?', ['un globe', 'un plan', 'un ballon', 'une carte'], 0, 'Le globe est rond, comme la vraie Terre.'],
            ['Quel continent est couvert de glace ?', ['l’Antarctique', 'l’Afrique', 'l’Europe', 'l’Asie'], 0, 'L’Antarctique est tout blanc et très froid.'],
            ['L’Amérique est un continent.', ['Vrai', 'Faux'], 0, 'Oui ! C’est une très grande terre.'],
            ['Quel continent est en violet ?\n% carte monde-amerique', ['l’Amérique', 'l’Océanie', 'l’Afrique', 'l’Europe'], 0, 'L’Amérique est de l’autre côté de l’Atlantique.'],
            ['Pour aller de France en Amérique en bateau, on traverse…', ['un océan', 'une rivière', 'un lac', 'un désert'], 0, 'On traverse l’océan Atlantique.'],
          ],
        },
      ],
    },
  ],
}
