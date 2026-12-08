// Mathématiques — CM2, lot D : symétrie, solides, déplacements, données, probabilités, proportionnalité (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm2-d.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM2 (D)',

  motif: 'Le primaire, lot CM2 : géométrie, données, probabilités, proportionnalité.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 24,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'La symétrie',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Plie en deux : les deux moitiés se superposent !',
            retenir: [
              'Deux points symétriques sont à même distance de l’axe.',
              'La symétrie garde les longueurs et les angles.',
              'Un carré a 4 axes de symétrie, un rectangle 2.',
            ],
            image: 'a butterfly with perfectly matching wings seen from above',
          },
          lecon: {
            titre: 'Les deux moitiés se superposent',
            cours: `Les ailes d’un papillon se ressemblent exactement. Si on plie l’image en deux, les deux moitiés se superposent. On dit que la figure est **symétrique**.

## L’axe de symétrie
La ligne de pliage s’appelle l’**axe de symétrie**. Deux points symétriques sont à la même distance de l’axe, de chaque côté.

% grille 8x4 : b2-c3 | v

Cette figure, à gauche de l’axe, attend son symétrique à droite.

## Construire le symétrique
On compte les carreaux entre chaque point et l’axe, puis on reporte la même distance de l’autre côté. La colonne C est la deuxième à gauche de l’axe : sa symétrique est la deuxième à droite, la colonne F.

% grille 8x4 : b2-c3 f2-g3 | v

La figure et son symétrique ont les mêmes longueurs et les mêmes angles. Seul le sens est retourné, comme dans un miroir.

## Les axes d’une figure
Une figure peut avoir plusieurs axes de symétrie.
- le carré en a 4 ;
- le rectangle (qui n’est pas un carré) en a 2 ;
- le triangle équilatéral en a 3.

!> Ne compte pas la distance en partant du bord de la figure : c’est la distance à l’axe qui compte, pour chaque point.

> Un point et son symétrique sont à la même distance de l’axe, de chaque côté.`,
          },
          questions: [
            ['Comment s’appelle la ligne de pliage qui sépare deux figures symétriques ?', ['L’axe de symétrie', 'Le sommet', 'Le côté', 'Le diamètre'], 0, 'Cette ligne de pliage est l’axe de symétrie.'],
            ['Un point est à 3 carreaux de l’axe. À quelle distance de l’axe est son symétrique ?', ['3 carreaux', '6 carreaux', '4 carreaux', '1 carreau'], 0, 'Un point et son symétrique sont à la même distance de l’axe : 3.'],
            ['Deux points symétriques sont à la même distance de l’axe de symétrie.', ['Vrai', 'Faux'], 0, 'C’est la règle : même distance de l’axe, de chaque côté.'],
            ['Un rectangle qui n’est pas un carré a quatre axes de symétrie.', ['Vrai', 'Faux'], 1, 'Un rectangle (qui n’est pas un carré) n’a que 2 axes de symétrie.'],
            ['La case C2 est coloriée. Quelle est sa case symétrique par rapport à l’axe ?\n% grille 8x4 repère : c2 | v', ['F2', 'E2', 'F3', 'G2'], 0, 'C est la 2e colonne à gauche de l’axe. La symétrique est la 2e à droite : F2.'],
            ['Combien d’axes de symétrie a un carré ?', ['4', '1', '2', '8'], 0, 'Deux axes passent par les milieux des côtés, deux par les coins : 4.'],
            ['Un point A est à 2 carreaux à gauche de l’axe. Quelle est la distance entre A et son symétrique ?', ['4 carreaux', '2 carreaux', '8 carreaux', '0 carreau'], 0, 'Il y a 2 carreaux de chaque côté de l’axe : 2 + 2 = 4.'],
            ['Quelle lettre a un axe de symétrie vertical ?', ['A', 'F', 'R', 'G'], 0, 'On peut plier le A en deux, de haut en bas. Ce n’est pas possible pour F, R ou G.'],
            ['Cette figure est symétrique par rapport à l’axe. Combien de carreaux sont coloriés en tout ?\n% grille 8x4 : b2-c3 f2-g3 | v', ['8', '4', '6', '12'], 0, 'À gauche 4 carreaux, à droite aussi : 4 + 4 = 8.'],
            ['La case B1 est coloriée. Quelle est sa symétrique par rapport à l’axe horizontal ?\n% grille 8x4 repère : b1 | h', ['B4', 'B3', 'C4', 'B2'], 0, 'Les lignes 1 et 4 sont symétriques, comme les lignes 2 et 3 : B4.'],
            ['Une figure peut avoir plusieurs axes de symétrie.', ['Vrai', 'Faux'], 0, 'Un carré en a 4, un triangle équilatéral en a 3.'],
            ['Le symétrique d’un segment de 5 cm mesure 6 cm.', ['Vrai', 'Faux'], 1, 'La symétrie conserve les longueurs : il mesure 5 cm.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Solides et patrons',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Un dé, une boîte, une balle : des solides partout.',
            retenir: [
              'Un solide a des faces, des arêtes et des sommets.',
              'Un cube et un pavé ont 6 faces, 12 arêtes et 8 sommets.',
              'Le patron d’un cube : six carrés qui se replient.',
            ],
            image: 'a cardboard box unfolded flat on a table next to a small cube',
          },
          lecon: {
            titre: 'Des solides et leurs patrons',
            cours: `Un dé, une boîte de céréales, une balle, un entonnoir : les objets qui nous entourent ont la forme de **solides**.

## Les solides à connaître
% solide cube ; pavé ; pyramide ; prisme

% solide cylindre ; cône ; boule

Le cube et le pavé ont des faces plates. La pyramide a une base et des faces triangulaires. Le cylindre, le cône et la boule ont une surface courbe.

## Faces, arêtes, sommets
Une **face** est une surface plate. Une **arête** est la ligne où deux faces se rencontrent. Un **sommet** est un coin.

| Solide | Faces | Arêtes | Sommets |
| Cube | 6 | 12 | 8 |
| Pavé | 6 | 12 | 8 |
| Pyramide à base carrée | 5 | 8 | 5 |

Sur un dessin en perspective, on voit mal certaines arêtes : on les trace en pointillés.

## Les patrons
Un **patron** est le solide déplié à plat. Le patron d’un cube est fait de six carrés qui se replient sans se chevaucher.

% grille 4x3 : a2-d2 b1 b3

!> Six carrés ne forment pas toujours un patron. Imagine de les plier : aucun ne doit tomber sur un autre.

> Un cube a 6 faces, 12 arêtes et 8 sommets. Son patron est fait de six carrés.`,
          },
          questions: [
            ['Combien de faces a un cube ?', ['6', '4', '8', '12'], 0, 'Un cube a 6 faces carrées, comme un dé.'],
            ['Combien d’arêtes a un cube ?', ['12', '6', '8', '24'], 0, 'Un cube a 12 arêtes : 4 en haut, 4 en bas et 4 sur les côtés.'],
            ['Toutes les faces d’un cube sont des carrés.', ['Vrai', 'Faux'], 0, 'Un cube a six faces carrées, toutes identiques.'],
            ['Un pavé a 8 faces.', ['Vrai', 'Faux'], 1, 'Un pavé a 6 faces. Ce sont ses sommets qui sont au nombre de 8.'],
            ['Comment s’appelle ce solide ?\n% solide cône', ['Un cône', 'Une pyramide', 'Un cylindre', 'Une boule'], 0, 'Il a une base ronde et se termine en pointe : c’est un cône.'],
            ['Ce patron se plie pour former un cube. Combien compte-t-il de carrés ?\n% grille 4x3 : a2-d2 b1 b3', ['6', '4', '5', '8'], 0, 'Quatre carrés en ligne, plus un au-dessus et un en dessous : 6.'],
            ['Combien de sommets a une pyramide à base carrée ?', ['5', '4', '8', '6'], 0, 'Quatre sommets pour la base et un sommet tout en haut : 5.'],
            ['Combien de faces a un prisme droit à base triangulaire ?', ['5', '3', '6', '9'], 0, 'Deux bases triangulaires, plus trois faces rectangulaires : 5.'],
            ['Quel objet a la forme d’un cylindre ?', ['Une boîte de conserve', 'Un ballon de foot', 'Un dé de jeu', 'Un entonnoir'], 0, 'Une boîte de conserve a deux bases rondes et un côté courbe.'],
            ['Combien de carrés manque-t-il à ce dessin pour faire un patron de cube ?\n% grille 3x3 : b1 a2-c2 b3', ['1', '2', '5', '6'], 0, 'Il y a 5 carrés et un cube a 6 faces : il en manque un.'],
            ['Le patron d’un solide est ce solide déplié à plat.', ['Vrai', 'Faux'], 0, 'Un patron se plie pour reformer le solide.'],
            ['Une pyramide à base carrée a toutes ses faces carrées.', ['Vrai', 'Faux'], 1, 'Sa base est un carré, mais ses autres faces sont des triangles.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les déplacements',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Avance, tourne, recule : un robot suit tes ordres.',
            retenir: [
              'On décrit un déplacement avec des mots précis et dans l’ordre.',
              'Un quart de tour correspond à un angle droit.',
              'Sur un quadrillage : D, G, H, B pour droite, gauche, haut, bas.',
            ],
            image: 'a small toy robot standing at the start of a tiled path',
          },
          lecon: {
            titre: 'Suivre un chemin pas à pas',
            cours: `Pour montrer la cantine à un nouvel élève, tu dis : « Avance tout droit, tourne à droite, puis monte l’escalier. » Tu viens de décrire un **déplacement**.

## Le vocabulaire
On utilise des mots précis : avancer, reculer, tourner à droite, tourner à gauche, devant, derrière, au-dessus, en dessous. Un **quart de tour** correspond à un angle droit, un **demi-tour** à deux quarts de tour.

## Sur un quadrillage
Chaque lettre est un déplacement d’un carreau : **D** pour droite, **G** pour gauche, **H** pour haut, **B** pour bas.

% chemin 5x4 : a1 D D H H D

Le point rouge est le départ, A1. Le point jaune est l’arrivée.

= A1 → D D → C1 → H H → C3 → D → D3

## Un programme pour un robot
Un programme est une suite d’instructions, dans l’ordre. Si on change l’ordre, le robot n’arrive plus au même endroit.

% chemin 5x4 : a1 H D H D

## Les assemblages de cubes
Pour compter les cubes d’un assemblage, on les compte étage par étage. Deux étages de 6 cubes font 6 × 2 = 12 cubes.

!> « Tourner à droite » se dit du point de vue de celui qui avance, pas du point de vue de celui qui regarde.

> Pour décrire un déplacement, j’utilise des mots précis et je donne les instructions dans l’ordre.`,
          },
          questions: [
            ['Un robot fait un quart de tour à droite. Quel angle forme-t-il ?', ['Un angle droit', 'Un demi-tour', 'Un tour entier', 'Un angle de 45°'], 0, 'Un quart de tour correspond à un angle droit.'],
            ['Sur un quadrillage, que signifie la lettre H ?', ['Haut : monter d’un carreau', 'Hauteur : mesurer un carreau', 'Horizontal : aller tout droit', 'Hors case : sortir du quadrillage'], 0, 'H veut dire Haut : on monte d’un carreau.'],
            ['Un demi-tour correspond à deux quarts de tour.', ['Vrai', 'Faux'], 0, 'Deux quarts de tour font un demi-tour.'],
            ['Si on change l’ordre des instructions, le robot arrive toujours au même endroit.', ['Vrai', 'Faux'], 1, 'L’ordre compte : H D n’arrive pas au même endroit que D H.'],
            ['Combien de déplacements d’un carreau comprend ce trajet ?\n% chemin 5x4 : a1 D D H H D', ['5', '6', '4', '3'], 0, 'Il y a 5 flèches : D, D, H, H, D.'],
            ['Un robot est en A1. Il fait : D, D, H. Sur quelle case arrive-t-il ?', ['C2', 'B3', 'C1', 'D2'], 0, 'A1 → B1 → C1, puis il monte d’un carreau : C2.'],
            ['Un robot part de B2 et fait : H, H, D, D, B. Sur quelle case arrive-t-il ?', ['D3', 'D5', 'C3', 'E4'], 0, 'B2 → B3 → B4 → C4 → D4 → D3.'],
            ['Quel programme mène de A1 à C3 en 4 déplacements ?', ['D D H H', 'D H H H', 'D D D H', 'H H H D'], 0, 'D D H H : A1 → B1 → C1 → C2 → C3.'],
            ['Quel programme décrit ce trajet ?\n% chemin 5x4 : b1 H H D D B', ['H H D D B', 'H H D B B', 'D D H H B', 'H D D H B'], 0, 'Le robot monte deux fois, va deux fois à droite, puis descend.'],
            ['Un assemblage a 2 étages. Chaque étage est un rectangle de 3 cubes sur 2 cubes. Combien de cubes en tout ?', ['12', '10', '6', '8'], 0, 'Un étage : 3 × 2 = 6 cubes. Deux étages : 6 × 2 = 12 cubes.'],
            ['Pour décrire un déplacement, on peut utiliser des mots comme devant, derrière, à droite.', ['Vrai', 'Faux'], 0, 'Ces mots précisent la position et la direction.'],
            ['Un quart de tour, c’est la moitié d’un tour.', ['Vrai', 'Faux'], 1, 'Un quart de tour, c’est un angle droit. Un demi-tour, c’est la moitié d’un tour.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Tableaux et graphiques',
          axe: 'Données et probabilités',
          fiche: {
            accroche: 'Un bon graphique parle plus vite qu’une liste.',
            retenir: [
              'Un tableau range des données ; on peut en calculer le total.',
              'Dans un diagramme en barres, la hauteur donne la valeur.',
              'Une courbe montre une évolution ; je regarde toujours l’échelle.',
            ],
            image: 'a notebook page with colorful bars drawn in felt tip pen',
          },
          lecon: {
            titre: 'Lire et présenter des données',
            cours: `Pendant la récré, Inès note ce que mangent ses camarades au goûter. Pour que tout le monde comprenne vite, elle présente ses résultats dans un **tableau**, puis dans un **graphique**.

## Le tableau
| Goûter | Élèves |
| Fruit | 8 |
| Gâteau | 12 |
| Pain | 4 |

Pour savoir combien d’élèves ont répondu, on additionne.

= 8 + 12 + 4 = 24

## Le diagramme en barres
Chaque barre représente une valeur. Plus la barre est haute, plus la valeur est grande. On lit la hauteur sur l’échelle, à gauche.

% diagramme Fruit=8 ; Gâteau=12 ; Pain=4

## La courbe
Une **courbe** montre comment une valeur change au cours du temps, comme la température au fil de la journée.

% courbe 8h=5 ; 12h=15 ; 16h=20 ; 20h=10

Il existe aussi le diagramme circulaire : un disque partagé en parts.

!> Regarde bien l’échelle ! Une graduation peut valoir 1, 2, 5 ou 10. Lis toujours les nombres écrits sur l’axe.

> Pour lire un graphique, je regarde le titre, l’échelle, puis la hauteur de chaque barre ou chaque point.`,
          },
          questions: [
            ['Un tableau indique 7 filles et 9 garçons dans une classe. Combien d’élèves y a-t-il ?', ['16', '2', '63', '15'], 0, '7 + 9 = 16 élèves.'],
            ['Combien d’élèves ont choisi le foot ?\n% diagramme Foot=10 ; Judo=5 ; Danse=20 ; Tennis=15', ['10', '5', '15', '20'], 0, 'La barre du foot monte jusqu’à 10.'],
            ['Sur un diagramme en barres, la barre la plus haute indique la plus grande valeur.', ['Vrai', 'Faux'], 0, 'La hauteur de la barre correspond à la valeur.'],
            ['Dans un diagramme en barres, la hauteur d’une barre dépend de sa largeur.', ['Vrai', 'Faux'], 1, 'Seule la hauteur donne la valeur. La largeur ne change rien.'],
            ['Quelle est la température à 18 h ?\n% courbe 10h=10 ; 14h=20 ; 18h=15 ; 22h=5', ['15°', '10°', '20°', '5°'], 0, 'Le point de 18 h est à la hauteur 15.'],
            ['Un tableau donne 12 pommes, 8 poires et 5 bananes. Combien de fruits y a-t-il ?', ['25', '24', '20', '15'], 0, '12 + 8 + 5 = 25 fruits.'],
            ['9 élèves ont les yeux marron, 6 bleus et 5 verts. Combien n’ont pas les yeux bleus ?', ['14', '6', '20', '11'], 0, '9 + 5 = 14. Autre calcul : 20 − 6 = 14.'],
            ['Combien d’élèves de plus ont choisi la danse que le judo ?\n% diagramme Foot=10 ; Judo=5 ; Danse=20 ; Tennis=15', ['15', '25', '5', '20'], 0, 'Danse : 20. Judo : 5. Écart : 20 − 5 = 15.'],
            ['Livres empruntés chaque jour à la bibliothèque. Combien en tout ?\n% diagramme Lun=4 ; Mar=8 ; Mer=6 ; Jeu=10 ; Ven=2', ['30', '10', '28', '32'], 0, '4 + 8 + 6 + 10 + 2 = 30 livres.'],
            ['La température passe de 5° à 15° entre 8 h et 12 h. De combien a-t-elle augmenté ?', ['10°', '20°', '5°', '15°'], 0, '15 − 5 = 10 degrés de plus.'],
            ['Pour lire une valeur sur un diagramme, il faut regarder l’échelle.', ['Vrai', 'Faux'], 0, 'L’échelle dit ce que vaut chaque graduation.'],
            ['Dans un diagramme en barres, deux barres de même hauteur représentent des valeurs différentes.', ['Vrai', 'Faux'], 1, 'Deux barres de même hauteur représentent la même valeur.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les probabilités',
          axe: 'Données et probabilités',
          fiche: {
            accroche: 'Le hasard se compte : a chances sur b !',
            retenir: [
              'Une issue est un résultat possible d’une expérience.',
              'Probabilité : a chances sur b, avec b issues possibles en tout.',
              'Le dé ne se souvient pas de ses lancers précédents.',
            ],
            image: 'a white six sided dice and a coin on a wooden table',
          },
          lecon: {
            titre: 'Les chances de gagner',
            cours: `Dans un sac opaque, Tom cache 3 billes rouges et 5 billes bleues. Il en tire une sans regarder. Sera-t-elle rouge ? Impossible de le savoir : c’est une expérience **aléatoire**. Mais on peut dire si c’est plus ou moins probable.

## Les issues
Les résultats possibles s’appellent les **issues**. Ici, il y a 8 billes, donc 8 issues. « Tirer une bille rouge » est un **événement** : 3 issues le réalisent.

% sac rouge=3 ; bleu=5

## « a chances sur b »
Quand toutes les issues ont autant de chances, on écrit « a chances sur b ». Le nombre a compte les issues qui réalisent l’événement. Le nombre b compte toutes les issues.

= rouge : 3 chances sur 8

= bleue : 5 chances sur 8

Sur cette roue de quatre parts égales, le vert a 2 chances sur 4.

% roue rouge=1 ; bleu=1 ; vert=2

## Deux lancers
On lance deux fois une pièce. Le tableau recense les quatre issues.

| 1er lancer | Pile au 2e | Face au 2e |
| Pile | Pile-Pile | Pile-Face |
| Face | Face-Pile | Face-Face |

« Deux fois pile » : 1 chance sur 4.

!> Le dé ne se souvient de rien. Même après trois 6 de suite, la chance d’avoir un 6 reste 1 chance sur 6.

> Une probabilité se dit « a chances sur b » : a issues favorables, sur b issues possibles.`,
          },
          questions: [
            ['On lance un dé à six faces. Combien d’issues sont possibles ?', ['6', '1', '12', '3'], 0, 'Le dé peut s’arrêter sur 1, 2, 3, 4, 5 ou 6 : 6 issues.'],
            ['Un sac contient 1 bille rouge et 3 vertes. Quelle chance de tirer la rouge ?', ['1 chance sur 4', '1 chance sur 3', '3 chances sur 4', '4 chances sur 1'], 0, 'Il y a 4 billes en tout, dont 1 rouge : 1 chance sur 4.'],
            ['Quand on lance un dé à six faces, on peut obtenir un 7.', ['Vrai', 'Faux'], 1, 'Les faces vont de 1 à 6 : le 7 est impossible.'],
            ['Quand on lance une pièce, il y a deux issues possibles : pile ou face.', ['Vrai', 'Faux'], 0, 'La pièce tombe sur pile ou sur face.'],
            ['On tire une boule au hasard. Quelle chance d’avoir une boule bleue ?\n% sac rouge=2 ; bleu=3', ['3 chances sur 5', '2 chances sur 5', '3 chances sur 2', '5 chances sur 3'], 0, 'Il y a 5 boules, dont 3 bleues : 3 chances sur 5.'],
            ['On fait tourner la roue. Quelle chance de tomber sur le jaune ?\n% roue jaune=1 ; violet=3', ['1 chance sur 4', '1 chance sur 2', '3 chances sur 4', '1 chance sur 3'], 0, 'La roue a 4 parts égales, dont 1 jaune : 1 chance sur 4.'],
            ['On lance un dé. Quelle chance d’obtenir un nombre pair ?', ['3 chances sur 6', '1 chance sur 6', '2 chances sur 6', '6 chances sur 3'], 0, 'Les nombres pairs sont 2, 4 et 6 : 3 issues sur 6.'],
            ['On lance un dé. Quelle chance d’obtenir un multiple de 3 ?', ['2 chances sur 6', '1 chance sur 6', '3 chances sur 6', '6 chances sur 2'], 0, 'Les multiples de 3 sont 3 et 6 : 2 chances sur 6.'],
            ['Lina a obtenu trois fois un 6 de suite. Quelle chance d’avoir un 6 au lancer suivant ?', ['1 chance sur 6', '0 chance sur 6', '1 chance sur 2', '6 chances sur 6'], 0, 'Le dé ne se souvient de rien : c’est toujours 1 chance sur 6.'],
            ['On lance deux fois une pièce. Quelle chance d’obtenir deux fois face ?', ['1 chance sur 4', '1 chance sur 2', '2 chances sur 4', '1 chance sur 3'], 0, 'Il y a 4 issues possibles, dont une seule est Face-Face.'],
            ['Avec 4 billes rouges sur 10, on a 4 chances sur 10 de tirer une rouge.', ['Vrai', 'Faux'], 0, '4 issues favorables sur 10 issues possibles.'],
            ['S’il y a deux issues possibles, chacune a toujours 1 chance sur 2.', ['Vrai', 'Faux'], 1, 'Avec 1 bille rouge et 9 bleues, il y a deux issues mais 1 chance sur 10.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La proportionnalité',
          axe: 'Proportionnalité',
          fiche: {
            accroche: 'Deux fois plus de pains, deux fois plus à payer.',
            retenir: [
              'Si l’un est multiplié par 3, l’autre aussi : c’est proportionnel.',
              'Je peux aussi additionner deux résultats que je connais.',
              'Beaucoup de situations ne sont pas proportionnelles : l’âge, la taille.',
            ],
            image: 'a row of identical round loaves of bread on a baker shelf',
          },
          lecon: {
            titre: 'Deux fois plus, deux fois plus',
            cours: `À la boulangerie, 4 pains aux raisins coûtent 7 €. Combien coûtent 12 pains aux raisins ? Pas besoin de chercher le prix d’un seul pain.

## Quand c’est proportionnel
Deux grandeurs sont **proportionnelles** quand, si l’une est multipliée par 2, 3 ou 4, l’autre est multipliée par le même nombre. Par exemple : « Si j’achète 3 fois plus de pains, je paie 3 fois plus. »

## Utiliser « fois plus »
12 pains, c’est 3 fois 4 pains. Le prix est donc 3 fois plus grand.

% schema ? : 7 ; 7 ; 7

~ 4 pains → × 3 → 12 pains

= 3 × 7 € = 21 €

## Additionner deux résultats
Si 3 cahiers coûtent 6 € et si 2 cahiers coûtent 4 €, alors 5 cahiers coûtent 6 € + 4 € = 10 €.

% schema ? : 6 ; 4

## Quand ce n’est pas proportionnel
Quand Zoé a 3 ans, sa cousine Jade en a 6. Quand Zoé a 9 ans, Jade n’a pas 18 ans, mais 12 ans. L’âge n’est pas proportionnel.

!> Si 2 pains coûtent 3 €, 4 pains ne coûtent pas 5 €. On a doublé le nombre de pains, donc on double le prix : 6 €.

> Dans une situation proportionnelle, si je multiplie l’une des grandeurs, je multiplie l’autre par le même nombre.`,
          },
          questions: [
            ['Un stylo coûte 2 €. Combien coûtent 5 stylos ?', ['10 €', '7 €', '25 €', '5 €'], 0, '5 fois plus de stylos, 5 fois plus cher : 5 × 2 = 10 €.'],
            ['3 cahiers coûtent 6 €. Combien coûtent 6 cahiers ?', ['12 €', '9 €', '18 €', '3 €'], 0, '6 cahiers, c’est 2 fois plus. Le prix aussi : 2 × 6 = 12 €.'],
            ['Si je double le nombre de croissants, je double le prix à payer.', ['Vrai', 'Faux'], 0, 'Le prix est proportionnel au nombre de croissants.'],
            ['La taille d’un enfant est proportionnelle à son âge.', ['Vrai', 'Faux'], 1, 'À 10 ans, on ne mesure pas 2 fois plus qu’à 5 ans.'],
            ['Chaque rangée de bonbons coûte 3 €. Combien coûtent toutes les rangées ?\n% objets bonbon 4x5', ['12 €', '20 €', '15 €', '7 €'], 0, 'Il y a 4 rangées de 3 € : 4 × 3 = 12 €.'],
            ['2 crêpes demandent 1 œuf. Combien faut-il d’œufs pour 8 crêpes ?', ['4', '6', '7', '16'], 0, '8 crêpes, c’est 4 fois plus : il faut 4 fois plus d’œufs, soit 4.'],
            ['4 pains aux raisins coûtent 7 €. Combien coûtent 12 pains aux raisins ?', ['21 €', '19 €', '28 €', '84 €'], 0, '12 = 3 × 4. Donc le prix est 3 × 7 = 21 €.'],
            ['3 billets de cinéma coûtent 21 €, 2 billets coûtent 14 €. Combien coûtent 5 billets ?', ['35 €', '29 €', '42 €', '294 €'], 0, '5 billets = 3 billets + 2 billets : 21 + 14 = 35 €.'],
            ['Quelle situation est proportionnelle ?', ['Le prix de croissants à 1 € l’un', 'L’âge d’un enfant selon sa taille', 'La taille d’un arbre selon son âge', 'Le prix d’un taxi avec forfait de départ'], 0, 'Pour des croissants à 1 € l’un, 2 fois plus de croissants coûtent 2 fois plus.'],
            ['Chaque poisson mange 2 graines par jour. Combien de graines par jour pour ces poissons ?\n% objets poisson 7', ['14', '9', '12', '27'], 0, '7 poissons, 2 graines chacun : 7 × 2 = 14.'],
            ['Si 2 baguettes coûtent 3 €, alors 6 baguettes coûtent 9 €.', ['Vrai', 'Faux'], 0, '6 baguettes = 3 fois plus : 3 × 3 = 9 €.'],
            ['Si 2 pains coûtent 3 €, alors 4 pains coûtent 5 €.', ['Vrai', 'Faux'], 1, '4 pains = 2 fois plus. Le prix est doublé : 6 €.'],
          ],
        },
      ],
    },
  ],
}
