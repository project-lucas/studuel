// Mathématiques — CM1, lot E : figures, symétrie, solides, déplacements, données, probabilités, proportionnalité (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Au CM1 : probabilités en mots (impossible, possible, certain)
// et « une chance sur… », proportionnalité par multiplication et addition de colonnes.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm1-e.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM1 (E)',

  motif: 'Le primaire, lot CM1 : triangles, symétrie, solides, déplacements, données, probabilités, proportionnalité.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 28,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Triangles et quadrilatères',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Panneaux, fenêtres, cerfs-volants : quelle forme ?',
            retenir: [
              'Un triangle a 3 côtés, un quadrilatère en a 4.',
              'Triangle rectangle : un angle droit. Triangle isocèle : deux côtés égaux.',
              'Un carré a 4 côtés égaux et 4 angles droits.',
            ],
            image: 'a cut out paper kite shaped like a diamond with a long tail, on a white background',
          },
          lecon: {
            titre: 'Reconnaître les figures',
            cours: `Dans la cour, Noé repère des formes : un panneau triangulaire, un cadre de fenêtre, un cerf-volant. Comment les nommer précisément ?

## Les triangles
Un **triangle** a trois côtés. Selon ses côtés et ses angles, il a un nom :
- le triangle **rectangle** a un angle droit ;
- le triangle **isocèle** a deux côtés de même longueur ;
- le triangle **équilatéral** a trois côtés de même longueur.

% forme triangle rectangle ; triangle isocèle ; triangle équilatéral

Un triangle sans rien de particulier est dit quelconque.

## Lire les codages
Sur un dessin, les petits traits identiques montrent les côtés de même longueur. Le petit carré montre un angle droit.

## Les quadrilatères
Un **quadrilatère** a quatre côtés.
| Figure | Comment la reconnaître |
| Carré | 4 côtés égaux, 4 angles droits |
| Rectangle | 4 angles droits |
| Losange | 4 côtés égaux |

% forme carré ; rectangle ; losange

!> Un losange n’a pas forcément d’angle droit : c’est ce qui le distingue du carré.

> Triangle : 3 côtés. Quadrilatère : 4 côtés. Les petits traits marquent les côtés égaux.`,
          },
          questions: [
            ['Comment s’appelle ce triangle ?\n% forme triangle rectangle', ['Rectangle', 'Isocèle', 'Équilatéral', 'Quelconque'], 0, 'Il a un angle droit, marqué par un petit carré : il est rectangle.'],
            ['Combien de côtés a un quadrilatère ?', ['4', '3', '5', '6'], 0, 'Quadrilatère : quatre côtés.'],
            ['Un triangle isocèle a deux côtés de même longueur.', ['Vrai', 'Faux'], 0, 'Isocèle : deux côtés égaux.'],
            ['Quelle est cette figure ?\n% forme losange', ['Un losange', 'Un carré', 'Un rectangle', 'Un trapèze'], 0, 'Ses quatre côtés sont égaux, mais il n’a pas d’angle droit : c’est un losange.'],
            ['Quel quadrilatère a quatre angles droits mais pas quatre côtés égaux ?', ['Le rectangle', 'Le losange', 'Le carré', 'Le trapèze'], 0, 'Un rectangle a 4 angles droits et des côtés égaux deux à deux.'],
            ['Combien de côtés égaux sont marqués sur ce triangle ?\n% forme triangle isocèle', ['2', '3', '1', '0'], 0, 'Deux petits traits identiques : deux côtés égaux, c’est un isocèle.'],
            ['Un triangle a des côtés de 5 cm, 5 cm et 3 cm. C’est un triangle…', ['isocèle', 'équilatéral', 'rectangle', 'quelconque'], 0, 'Deux côtés égaux (5 cm et 5 cm), le troisième est différent : isocèle.'],
            ['Un losange a toujours quatre angles droits.', ['Vrai', 'Faux'], 1, 'Un losange a quatre côtés égaux, mais ses angles ne sont pas forcément droits.'],
            ['Quelle est cette figure ?\n% forme rectangle', ['Un rectangle', 'Un carré', 'Un losange', 'Un trapèze'], 0, 'Quatre angles droits, côtés égaux deux à deux, de longueurs différentes : un rectangle.'],
            ['Quelle figure a quatre côtés égaux et quatre angles droits ?', ['Le carré', 'Le rectangle', 'Le losange', 'Le trapèze'], 0, 'C’est le carré. Le rectangle n’a pas 4 côtés égaux, le losange pas 4 angles droits.'],
            ['Combien de côtés égaux a ce losange ?\n% forme losange', ['4', '2', '3', '1'], 0, 'Les petits traits montrent que les quatre côtés sont égaux.'],
            ['Un quadrilatère a quatre angles droits, deux côtés de 6 cm et deux de 3 cm. C’est un…', ['rectangle', 'carré', 'losange', 'trapèze'], 0, 'Quatre angles droits et des côtés différents : un rectangle.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La symétrie',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Plie, découpe, déplie : un cœur parfait !',
            retenir: [
              'Une figure symétrique se replie sur elle-même le long de l’axe.',
              'Un point et son symétrique sont à la même distance de l’axe.',
              'Le carré a 4 axes de symétrie, le triangle équilatéral 3.',
            ],
            image: 'a red paper heart cut from a folded sheet of paper, on a white background',
          },
          lecon: {
            titre: 'Le pli au milieu',
            cours: `Lou plie une feuille en deux, découpe un demi-cœur le long du pli, puis la déplie : le cœur est parfait ! Le pli, c’est l’axe de symétrie.

## L’axe de symétrie
Une figure est **symétrique** si, en la pliant le long d’une ligne, les deux moitiés se superposent. Cette ligne est l’**axe de symétrie**.

% grille 8x4 : b1-c3 f1-g3 | v

L’axe est en pointillés : à gauche et à droite, les carreaux coloriés sont à la même place.

## Trouver le symétrique
On compte les carreaux entre la case et l’axe, puis on compte autant de l’autre côté.

% grille 8x4 repère : b2 | v

La case B2 est la 3e à gauche de l’axe. Sa symétrique est la 3e à droite : G2.

## Plusieurs axes
Certaines figures ont plusieurs axes : le triangle équilatéral en a 3, le carré en a 4.

!> Un point placé sur l’axe est son propre symétrique : il ne bouge pas.

> Pour trouver un symétrique, je compte les carreaux jusqu’à l’axe, puis autant de l’autre côté.`,
          },
          questions: [
            ['Que se passe-t-il quand on plie une figure symétrique le long de son axe ?', ['Les deux moitiés se superposent', 'Les deux moitiés se croisent', 'Une moitié disparaît', 'Les moitiés changent de taille'], 0, 'C’est la définition : les deux moitiés se recouvrent exactement.'],
            ['Cette figure est symétrique par rapport à l’axe.\n% grille 8x4 : b1-c3 f1-g3 | v', ['Vrai', 'Faux'], 0, 'À gauche, 2 colonnes de 3 carreaux. À droite, la même chose, à la même distance.'],
            ['Quelle case est la symétrique de la case coloriée par rapport à l’axe ?\n% grille 8x4 repère : b2 | v', ['G2', 'F2', 'G3', 'H2'], 0, 'B est la 3e colonne à gauche de l’axe. La 3e à droite est G : G2.'],
            ['Un rectangle qui n’est pas un carré a un seul axe de symétrie.', ['Vrai', 'Faux'], 1, 'Il en a deux : un horizontal et un vertical.'],
            ['Combien d’axes de symétrie a un triangle équilatéral ?', ['3', '1', '2', '6'], 0, 'Un axe passe par chaque sommet et le milieu du côté opposé : 3 axes.'],
            ['On complète la figure par symétrie. Combien de carreaux seront coloriés en tout ?\n% grille 8x4 : b1-c3 | v', ['12', '6', '9', '24'], 0, 'À gauche 2 × 3 = 6 carreaux. À droite, autant : 6 + 6 = 12.'],
            ['Où se trouve le symétrique d’un point situé sur l’axe ?', ['Au même endroit', 'À droite de l’axe', 'À gauche de l’axe', 'Au centre de la figure'], 0, 'Un point de l’axe ne bouge pas : il est son propre symétrique.'],
            ['Cette figure est symétrique par rapport à l’axe.\n% grille 8x4 : b1-c3 e2-f3 | v', ['Vrai', 'Faux'], 1, 'Le symétrique de b1-c3 serait f1-g3. Ici, la partie de droite n’est pas à la bonne place.'],
            ['Quelle est la case symétrique de D3 par rapport à l’axe horizontal ?\n% grille 6x4 repère : d3 | h', ['D2', 'D1', 'C3', 'D4'], 0, 'Les lignes 3 et 2 sont de part et d’autre de l’axe, à la même distance : D2.'],
            ['Quelle lettre n’a aucun axe de symétrie ?', ['F', 'H', 'O', 'A'], 0, 'On ne peut pas plier le F en deux pour que les moitiés se superposent.'],
            ['Si on plie le long de l’axe, un point et son symétrique tombent au même endroit.', ['Vrai', 'Faux'], 0, 'C’est ce qui définit deux points symétriques.'],
            ['Combien de carreaux faut-il colorier en plus pour que la figure soit symétrique ?\n% grille 8x4 : b1-c3 f1-g2 | v', ['2', '4', '6', '3'], 0, 'À droite, il faut f1-g3, soit 6 carreaux. Il y en a déjà 4 : il en manque 2.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Solides et patrons',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Une boîte à plat : le patron du cadeau.',
            retenir: [
              'Un cube a 6 faces, 12 arêtes et 8 sommets.',
              'Un patron est le solide déplié à plat.',
              'Le patron d’un cube est fait de 6 carrés qui ne se superposent pas.',
            ],
            image: 'a flat cardboard cross shaped template next to a small folded cube box, on a white background',
          },
          lecon: {
            titre: 'Du solide au patron',
            cours: `Adam doit emballer un cadeau. Sa boîte est un solide ! Pour en fabriquer une en carton, il faut d’abord la dessiner à plat : c’est un patron.

## Les solides
Voici les solides à connaître. Les premiers ont des faces plates.

% solide cube ; pavé ; pyramide

Les suivants ont une surface courbe.

% solide cylindre ; cône ; boule

## Faces, arêtes, sommets
Une **face** est une surface plate, une **arête** est un bord où deux faces se touchent, un **sommet** est un coin.
| Solide | Faces | Arêtes | Sommets |
| Cube | 6 | 12 | 8 |
| Pavé | 6 | 12 | 8 |

## Le patron
Un **patron** est le solide déplié à plat. Voici un patron de cube : six carrés.

% grille 4x3 : a2-d2 b3 c1

On le plie : chaque carré devient une face.

!> Six carrés ne font pas toujours un patron de cube : en pliant, deux carrés ne doivent jamais se superposer.

> Un cube a 6 faces, 12 arêtes et 8 sommets. Son patron se plie sans que deux carrés se superposent.`,
          },
          questions: [
            ['Combien de faces a un pavé droit ?', ['6', '4', '8', '12'], 0, 'Un pavé a 6 faces rectangulaires, comme une boîte de chaussures.'],
            ['Comment s’appelle ce solide ?\n% solide cylindre', ['Un cylindre', 'Un cône', 'Un prisme', 'Une boule'], 0, 'Deux bases rondes et un côté courbe : c’est un cylindre.'],
            ['Un dé à jouer a la forme d’un cube.', ['Vrai', 'Faux'], 0, 'Un dé a six faces carrées : c’est un cube.'],
            ['Combien de sommets a un cube ?', ['8', '6', '12', '4'], 0, 'Quatre sommets en haut et quatre en bas : 8.'],
            ['Comment s’appelle ce solide ?\n% solide pyramide', ['Une pyramide', 'Un cône', 'Un prisme', 'Un cube'], 0, 'Une base et des faces triangulaires qui se rejoignent en pointe : une pyramide.'],
            ['Une boule a des arêtes et des sommets.', ['Vrai', 'Faux'], 1, 'Sa surface est courbe : elle n’a ni arête ni sommet.'],
            ['Une boîte de chocolats a la forme d’un pavé. Combien d’arêtes a-t-elle ?', ['12', '8', '6', '24'], 0, '4 arêtes en haut, 4 en bas et 4 sur les côtés : 12.'],
            ['Combien de faces rectangulaires a un prisme droit à base triangulaire ?', ['3', '2', '5', '6'], 0, 'Il a 2 bases triangulaires et 3 faces rectangulaires.'],
            ['Ce dessin est un patron de cube.\n% grille 4x3 : a2-d2 b3 c1', ['Vrai', 'Faux'], 0, 'Quatre carrés en ligne, un au-dessus, un en dessous : on peut le replier en cube.'],
            ['Ce dessin est un patron de cube.\n% grille 3x2 : a1-c2', ['Vrai', 'Faux'], 1, 'Ce rectangle de six carrés ne se replie pas en cube : des carrés se superposeraient.'],
            ['Combien de faces triangulaires a une pyramide à base carrée ?', ['4', '5', '1', '8'], 0, 'La base est un carré. Les 4 autres faces sont des triangles.'],
            ['Chaque face d’un cube mesure 3 cm de côté. Quelle est l’aire totale de son patron ?', ['54 cm²', '18 cm²', '36 cm²', '9 cm²'], 0, 'Une face : 3 × 3 = 9 cm². Six faces : 9 × 6 = 54 cm².'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les déplacements',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Une chasse au trésor : explique le chemin sans te tromper.',
            retenir: [
              'Une case se repère par sa colonne (lettre) et sa ligne (chiffre).',
              'D, G, H, B : droite, gauche, haut, bas.',
              'Un programme se suit dans l’ordre, une lettre par case.',
            ],
            image: 'a small treasure chest with a red cross drawn on a folded map, on a white background',
          },
          lecon: {
            titre: 'Un plan, un programme',
            cours: `Pour la chasse au trésor, Jade a dessiné un plan sur un quadrillage. Comment expliquer le chemin à ses amis sans se tromper ?

## Se repérer
Chaque case a un nom : une lettre pour la colonne, un chiffre pour la ligne.

% grille 6x4 repère : c3

La case coloriée est C3 : colonne C, ligne 3.

## Se déplacer
On décrit un chemin avec des lettres, une par case : **D** droite, **G** gauche, **H** haut, **B** bas.

% chemin 5x4 : a1 D D H D

Le départ est le point rouge. L’arrivée est le point jaune.

## Un programme
Un programme est une suite d’instructions à suivre dans l’ordre : D D H D.

= A1 → B1 → C1 → C2 → D2

Un **quart de tour** correspond à un angle droit, un **demi-tour** à deux quarts de tour.

!> Compte une case par lettre : D D, c’est deux cases vers la droite, pas une.

> Un chemin se décrit avec D, G, H, B. Je pars de la case de départ et je suis les lettres dans l’ordre.`,
          },
          questions: [
            ['Quelle est la case coloriée ?\n% grille 6x4 repère : c3', ['C3', '3C', 'B3', 'C2'], 0, 'Colonne C, ligne 3 : la case C3.'],
            ['Que signifie la lettre G dans un programme de déplacement ?', ['Aller à gauche d’une case', 'Aller en bas d’une case', 'Aller tout droit', 'Faire un demi-tour'], 0, 'G veut dire gauche : on se déplace d’une case vers la gauche.'],
            ['Aller trois fois à droite, c’est écrire D D D.', ['Vrai', 'Faux'], 0, 'Chaque lettre D est un pas d’une case vers la droite.'],
            ['Un robot est en B1. Il fait H puis D. Où arrive-t-il ?', ['C2', 'B3', 'C1', 'A2'], 0, 'B1 → B2 (haut), puis C2 (droite).'],
            ['Quel programme décrit exactement ce chemin ?\n% chemin 5x4 : a1 D D H', ['D D H', 'H D D', 'D H H', 'D D D'], 0, 'Deux pas à droite, puis un pas vers le haut : D D H.'],
            ['Un robot regarde devant lui. Il fait un demi-tour. Il regarde maintenant…', ['derrière lui', 'à sa droite', 'à sa gauche', 'devant lui'], 0, 'Un demi-tour, c’est deux quarts de tour : il regarde dans la direction opposée.'],
            ['Un robot part de A1 et suit D D H H D. Où arrive-t-il ?', ['D3', 'C3', 'D2', 'E3'], 0, 'A1 → B1 → C1 → C2 → C3 → D3.'],
            ['Le programme D D G ramène le robot sur sa case de départ.', ['Vrai', 'Faux'], 1, 'Deux pas à droite, un à gauche : il est une case à droite de son départ.'],
            ['Quel programme décrit exactement ce chemin ?\n% chemin 5x4 : b1 H H D D', ['H H D D', 'D D H H', 'H D H D', 'D H D H'], 0, 'Le robot monte deux fois, puis va deux fois à droite.'],
            ['Pour aller de C2 à A2, quel programme est le plus court ?', ['G G', 'D D', 'G G G', 'B G G'], 0, 'De C à A, il y a deux colonnes vers la gauche : G G.'],
            ['Combien de déplacements comporte ce chemin ?\n% chemin 6x4 : a1 D D D H H G', ['6', '5', '7', '4'], 0, 'Il y a 6 lettres : D, D, D, H, H, G.'],
            ['Un robot part de C3 et fait B B G D D D. Où arrive-t-il ?', ['E1', 'D1', 'E3', 'C1'], 0, 'C3 → C2 → C1 → B1 → C1 → D1 → E1.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Tableaux et graphiques',
          axe: 'Données et probabilités',
          fiche: {
            accroche: 'Un graphique, c’est un tableau qui se lit d’un coup d’œil.',
            retenir: [
              'Un tableau range des données ; on peut en faire le total.',
              'Dans un diagramme en barres, la hauteur donne la valeur.',
              'Je lis toujours l’échelle avant de lire une valeur.',
            ],
            image: 'a child drawing a colorful bar chart on a paper sheet with felt pens, on a white background',
          },
          lecon: {
            titre: 'Lire des données',
            cours: `Dans la classe de Tom, on a demandé à chacun son sport préféré. Pour que tout le monde comprenne vite, les résultats sont présentés en tableau, puis en graphique.

## Le tableau
Un **tableau** range les informations en lignes et en colonnes.
| Sport | Élèves |
| Foot | 6 |
| Natation | 4 |
| Danse | 7 |

On additionne pour connaître le total.

= 6 + 4 + 7 = 17 élèves

## Le diagramme en barres
Chaque barre représente une valeur. Plus la barre est haute, plus la valeur est grande.

% diagramme Foot=6 ; Natation=4 ; Danse=7

## La courbe
Une **courbe** montre comment une valeur change, par exemple la température au fil de la journée.

% courbe 8h=6 ; 11h=12 ; 14h=18

!> Lis toujours l’échelle sur le côté : une graduation ne vaut pas toujours 1.

> Pour lire un graphique, je regarde le titre, l’échelle, puis chaque barre ou chaque point.`,
          },
          questions: [
            ['Combien d’élèves aiment la natation ?\n% diagramme Foot=6 ; Natation=4 ; Danse=7 ; Judo=2', ['4', '6', '7', '2'], 0, 'La barre de la natation monte jusqu’à 4.'],
            ['Un tableau indique 12 filles et 9 garçons. Combien d’enfants y a-t-il ?', ['21', '3', '108', '20'], 0, '12 + 9 = 21 enfants.'],
            ['Sur un diagramme en barres, une barre deux fois plus haute représente une valeur deux fois plus grande.', ['Vrai', 'Faux'], 0, 'La hauteur de la barre est proportionnelle à la valeur.'],
            ['Quelle activité est la plus choisie ?\n% diagramme Foot=6 ; Natation=4 ; Danse=7 ; Judo=2', ['La danse', 'Le foot', 'La natation', 'Le judo'], 0, 'La barre la plus haute est la danse : 7 élèves.'],
            ['Les élèves ont dessiné 5 chiens, 8 chats et 3 lapins. Combien de chats et de lapins en tout ?', ['11', '16', '8', '13'], 0, '8 + 3 = 11 animaux.'],
            ['Quelle est la température à 14 h ?\n% courbe 8h=6 ; 11h=12 ; 14h=18 ; 17h=14', ['18°', '14°', '12°', '6°'], 0, 'Le point de 14 h est à la hauteur 18.'],
            ['Combien d’élèves ont répondu en tout ?\n% diagramme Foot=6 ; Natation=4 ; Danse=7 ; Judo=2', ['19', '7', '18', '20'], 0, '6 + 4 + 7 + 2 = 19 élèves.'],
            ['Sur une courbe de température, le point le plus haut donne l’heure la plus froide.', ['Vrai', 'Faux'], 1, 'Le point le plus haut est le moment le plus chaud.'],
            ['Dans une classe de 28 élèves, 15 mangent à la cantine et les autres rentrent chez eux. Combien rentrent ?', ['13', '43', '15', '12'], 0, '28 − 15 = 13 élèves.'],
            ['Combien de livres de plus ont été empruntés jeudi que mercredi ?\n% diagramme Lun=3 ; Mar=5 ; Mer=2 ; Jeu=6 ; Ven=4', ['4', '8', '6', '2'], 0, 'Jeudi : 6. Mercredi : 2. Écart : 6 − 2 = 4.'],
            ['De combien la température a-t-elle augmenté entre 8 h et 14 h ?\n% courbe 8h=6 ; 11h=12 ; 14h=18 ; 17h=14', ['12°', '6°', '24°', '18°'], 0, '18 − 6 = 12 degrés de plus.'],
            ['Une graduation vaut 5. Une barre monte jusqu’à la 3e graduation. Quelle est sa valeur ?', ['15', '3', '8', '10'], 0, '3 graduations de 5 : 3 × 5 = 15.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les probabilités',
          axe: 'Données et probabilités',
          fiche: {
            accroche: 'Quelle bille va sortir du sac ? Le hasard décide.',
            retenir: [
              'Certain : à coup sûr. Impossible : jamais. Possible : peut-être.',
              'Avec 4 billes dont 1 bleue : 1 chance sur 4 de tirer la bleue.',
              'Le hasard n’a pas de mémoire : chaque tirage recommence.',
            ],
            image: 'a small cloth bag with colorful marbles spilling out of it, on a white background',
          },
          lecon: {
            titre: 'Certain, possible, impossible',
            cours: `Dans un sac, Malo cache des billes. Il en tire une sans regarder. Quelle couleur va sortir ? Le hasard décide, mais on peut dire si c’est possible ou non.

## Certain, possible, impossible
- un événement **certain** se produit à coup sûr ;
- un événement **impossible** ne peut jamais se produire ;
- un événement **possible** peut se produire, mais pas à coup sûr.

% sac rouge=5

Dans ce sac, tirer une bille rouge est certain. Tirer une bille bleue est impossible.

## Une chance sur…
Quand toutes les billes ont autant de chances de sortir, on les compte.

% sac rouge=3 ; bleu=1

Il y a 4 billes. Pour la bleue : **1 chance sur 4**. Pour une rouge : 3 chances sur 4.

## La roue
Sur une roue, on compte les parts de chaque couleur.

% roue rouge=1 ; bleu=1 ; vert=2

Le vert occupe 2 parts sur 4 : 2 chances sur 4.

!> Le hasard n’a pas de mémoire : après trois piles de suite, la pièce a encore 1 chance sur 2 de faire pile.

> Impossible, possible, certain : je compte les billes favorables, puis toutes les billes.`,
          },
          questions: [
            ['On tire une bille dans ce sac. Tirer une bille rouge est…\n% sac rouge=5', ['certain', 'impossible', 'seulement possible', 'très rare'], 0, 'Toutes les billes sont rouges : on est sûr de tirer une rouge.'],
            ['Quand on lance un dé ordinaire, obtenir un 8 est…', ['impossible', 'certain', 'possible', 'très rare'], 0, 'Les faces vont de 1 à 6 : on ne peut jamais obtenir 8.'],
            ['Quand un événement est certain, il se produit à coup sûr.', ['Vrai', 'Faux'], 0, 'C’est le sens du mot certain.'],
            ['On tire une bille. Tirer une bille bleue est…\n% sac rouge=3 ; bleu=1', ['possible', 'certain', 'impossible', 'plus probable que le rouge'], 0, 'Il y a une bille bleue : on peut la tirer, mais ce n’est pas sûr.'],
            ['Un sac contient 1 bille rouge et 1 bille bleue. Quelle chance de tirer la rouge ?', ['1 chance sur 2', '1 chance sur 1', '2 chances sur 1', '1 chance sur 3'], 0, 'Il y a 2 billes en tout, dont 1 rouge : 1 chance sur 2.'],
            ['On fait tourner la roue. Quelle chance d’obtenir le vert ?\n% roue rouge=1 ; bleu=1 ; vert=1 ; jaune=1', ['1 chance sur 4', '1 chance sur 3', '4 chances sur 1', '1 chance sur 1'], 0, 'La roue a 4 parts égales, dont 1 verte : 1 chance sur 4.'],
            ['Un sac contient 2 billes rouges et 3 bleues. Quelle chance de tirer une rouge ?', ['2 chances sur 5', '2 chances sur 3', '3 chances sur 5', '1 chance sur 5'], 0, 'Il y a 5 billes en tout, dont 2 rouges : 2 chances sur 5.'],
            ['Une pièce est tombée trois fois sur pile. Au lancer suivant, elle tombera sûrement sur face.', ['Vrai', 'Faux'], 1, 'La pièce ne se souvient de rien : chaque lancer a 1 chance sur 2 de donner face.'],
            ['Sur cette roue, quelle couleur a le plus de chances de sortir ?\n% roue rouge=1 ; bleu=3 ; vert=2', ['Le bleu', 'Le rouge', 'Le vert', 'Elles sont égales'], 0, 'Le bleu occupe 3 parts sur 6 : c’est la couleur la plus fréquente.'],
            ['Quelle chance de tirer une bille rouge dans ce sac ?\n% sac rouge=4 ; vert=2', ['4 chances sur 6', '2 chances sur 6', '4 chances sur 2', '6 chances sur 4'], 0, 'Il y a 6 billes en tout, dont 4 rouges : 4 chances sur 6.'],
            ['Lina lance un dé. Quelle chance d’obtenir un nombre plus grand que 4 ?', ['2 chances sur 6', '1 chance sur 6', '4 chances sur 6', '2 chances sur 4'], 0, 'Seuls le 5 et le 6 conviennent : 2 chances sur 6.'],
            ['Dans un sac de 6 billes, combien faut-il de billes rouges pour avoir 1 chance sur 2 d’en tirer une rouge ?', ['3', '2', '1', '6'], 0, 'La moitié de 6 billes, c’est 3.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La proportionnalité',
          axe: 'Proportionnalité',
          fiche: {
            accroche: 'Quatre crêpes, un œuf : et pour douze crêpes ?',
            retenir: [
              'Si l’une des quantités est multipliée par 3, l’autre aussi.',
              'Je peux aussi additionner deux résultats que je connais.',
              'Deux fois plus de crêpes, c’est deux fois plus d’œufs.',
            ],
            image: 'a stack of golden pancakes on a plate next to a single egg, on a white background',
          },
          lecon: {
            titre: 'Deux fois plus, deux fois plus',
            cours: `Pour 4 crêpes, Awa utilise 1 œuf. Combien d’œufs lui faut-il pour 12 crêpes ? Pas besoin de tout recompter : c’est de la proportionnalité.

## Quand tout se multiplie
Deux quantités sont **proportionnelles** si, quand l’une est multipliée par 2 ou par 3, l’autre l’est aussi.
12 crêpes, c’est 3 fois plus que 4 crêpes. Il faut donc 3 fois plus d’œufs.

~ 4 crêpes → × 3 → 12 crêpes

~ 1 œuf → × 3 → 3 œufs

% objets oeuf 3

## Additionner deux résultats
Awa sait que 8 crêpes demandent 2 œufs et que 4 crêpes demandent 1 œuf. Pour 8 + 4 = 12 crêpes, il faut 2 + 1 = 3 œufs.

## Des parts égales
Quand les paquets sont identiques, on multiplie.

% schema ? : 5 ; 5 ; 5 ; 5

4 paquets de 5 biscuits : 4 × 5 = 20 biscuits.

!> Pas de soustraction ! Pour 12 crêpes, on ne fait pas 12 − 4 + 1 = 9 œufs : on multiplie par 3.

> Si l’une des quantités est multipliée par 3, l’autre aussi. Je peux aussi additionner deux résultats.`,
          },
          questions: [
            ['Une baguette coûte 1 €. Combien coûtent 5 baguettes ?', ['5 €', '6 €', '1 €', '50 €'], 0, '5 × 1 € = 5 €.'],
            ['3 stylos coûtent 6 €. Combien coûtent 6 stylos ?', ['12 €', '9 €', '8 €', '3 €'], 0, 'Deux fois plus de stylos, deux fois plus cher : 6 × 2 = 12 €.'],
            ['Si on achète deux fois plus de pains, on paie deux fois plus.', ['Vrai', 'Faux'], 0, 'C’est la proportionnalité : le prix est multiplié par 2 aussi.'],
            ['Chaque rangée compte 6 œufs. Combien d’œufs y a-t-il en tout ?\n% objets oeuf 3x6', ['18', '9', '63', '12'], 0, '3 rangées de 6 œufs : 3 × 6 = 18.'],
            ['4 crêpes demandent 1 œuf. Combien d’œufs faut-il pour 12 crêpes ?', ['3', '8', '9', '12'], 0, '12 crêpes, c’est 3 fois 4 crêpes : 3 × 1 = 3 œufs.'],
            ['Combien de biscuits y a-t-il en tout ?\n% schema ? : 5 ; 5 ; 5 ; 5', ['20', '9', '54', '15'], 0, '4 paquets de 5 biscuits : 4 × 5 = 20.'],
            ['Pour 2 verres de jus, Lou presse 3 oranges. Combien d’oranges pour 6 verres ?', ['9', '7', '12', '6'], 0, '6 verres, c’est 3 fois 2 verres : 3 × 3 = 9 oranges.'],
            ['Quand Jade a 8 ans, son frère a 4 ans. Quand Jade aura 16 ans, son frère aura 8 ans.', ['Vrai', 'Faux'], 1, 'Chacun gagne 1 an par an : son frère aura 12 ans. L’âge n’est pas proportionnel.'],
            ['Awa range 24 bonbons dans 4 sachets identiques. Combien de bonbons dans un sachet ?\n% schema 24 : ? ; ? ; ? ; ?', ['6', '20', '28', '4'], 0, '24 ÷ 4 = 6 bonbons par sachet.'],
            ['Ces 6 gâteaux coûtent 9 €. Combien coûteraient 12 gâteaux ?\n% objets gateau 6', ['18 €', '15 €', '9 €', '21 €'], 0, '12 gâteaux, c’est 2 fois plus que 6 : 9 × 2 = 18 €.'],
            ['Un robinet remplit 2 seaux en 4 minutes. Combien de seaux en 12 minutes ?', ['6', '10', '8', '14'], 0, '12 min, c’est 3 fois 4 min : 3 × 2 = 6 seaux.'],
            ['5 kg de pommes coûtent 10 €. 2 kg coûtent 4 €. Combien coûtent 7 kg ?', ['14 €', '17 €', '35 €', '12 €'], 0, '7 kg = 5 kg + 2 kg : 10 € + 4 € = 14 €.'],
          ],
        },
      ],
    },
  ],
}
