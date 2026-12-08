// Mathématiques — CE2, lot D : heure et durées, figures planes, symétrie, solides, repérage, tableaux (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2), CE2. Pas de rapporteur, pas d’aire, pas de décimaux.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-ce2-d.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CE2 (D)',

  motif: 'Le primaire, lot CE2 : heure et durées, figures planes, symétrie, solides, repérage et déplacements, tableaux et diagrammes.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 21,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'L’heure et les durées',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Un film de 2 h : à quelle heure finit-il ?',
            retenir: [
              '1 h = 60 min et 1 demi-heure = 30 min.',
              'Un quart d’heure dure 15 minutes.',
              'Pour une durée, j’avance jusqu’à l’heure pile.',
            ],
            image: 'a round alarm clock with two bells on top, showing half past three, on a white background',
          },
          lecon: {
            titre: 'Lire l’heure, calculer une durée',
            cours: `Inès va au cinéma. Le film commence à 14 h 30 et dure 1 h 30. À quelle heure finit-il ? Il faut lire l’heure et calculer une durée.

## Lire l’heure
La petite aiguille donne les heures. La grande aiguille donne les minutes.

% horloge 3:30 ; 10:15

L’horloge A indique 3 h 30. L’horloge B indique 10 h 15.

## Heure, demi-heure, quart d’heure
| Durée | Minutes |
| 1 heure | 60 min |
| 1 demi-heure | 30 min |
| 1 quart d’heure | 15 min |

## Calculer une durée
On avance jusqu’à l’heure pile, puis on continue.

~ 14 h 30 → 15 h → 16 h

% horloge 14:30 ; 16:00

De 14 h 30 à 15 h, il y a 30 min. De 15 h à 16 h, il y a 1 h. Le film finit à 16 h.

!> 1 h 30 ne fait pas 130 minutes : 1 h 30 = 60 + 30 = 90 minutes.

> 1 h = 60 min. Pour une durée, j’avance jusqu’à l’heure pile.`,
          },
          questions: [
            ['Combien de minutes y a-t-il dans une heure ?', ['60', '100', '30', '24'], 0, 'Une heure = 60 minutes.'],
            ['Quelle heure est-il ?\n% horloge 3:30', ['3 h 30', '6 h 15', '3 h 06', '4 h 30'], 0, 'La petite aiguille est après le 3, la grande est sur le 6 : 3 h 30.'],
            ['Un quart d’heure dure 15 minutes.', ['Vrai', 'Faux'], 0, '4 fois 15 minutes font 60 minutes, soit 1 heure.'],
            ['Combien de minutes dure une demi-heure ?', ['30', '15', '20', '60'], 0, 'La moitié de 60 minutes, c’est 30 minutes.'],
            ['Quelle heure indique cette horloge ?\n% horloge 6:45', ['6 h 45', '9 h 30', '6 h 09', '7 h 45'], 0, 'La grande aiguille est sur le 9 : 45 minutes après 6 h.'],
            ['Un film commence à 14 h et dure 2 h. À quelle heure finit-il ?', ['16 h', '12 h', '14 h 02', '15 h'], 0, '14 h + 2 h = 16 h.'],
            ['Un film commence à 14 h 30 et dure 1 h 30. À quelle heure finit-il ?', ['16 h', '15 h 30', '16 h 30', '15 h'], 0, '14 h 30 + 1 h = 15 h 30, puis + 30 min = 16 h.'],
            ['1 h 30, c’est la même durée que 130 minutes.', ['Vrai', 'Faux'], 1, '1 h = 60 min, donc 1 h 30 = 60 + 30 = 90 minutes.'],
            ['Un match commence à l’horloge A et finit à l’horloge B. Combien dure-t-il ?\n% horloge 4:15 ; 5:45', ['1 h 30', '1 h 15', '1 h 45', '2 h 30'], 0, 'De 4 h 15 à 5 h 15, il y a 1 h. Puis 30 min : 1 h 30.'],
            ['Un train part à 8 h 45 et arrive à 9 h 30. Combien dure le trajet ?', ['45 min', '1 h 45', '75 min', '15 min'], 0, 'De 8 h 45 à 9 h : 15 min. Puis 30 min : 45 min.'],
            ['Une chanson dure 3 minutes. Combien de secondes cela fait-il ?', ['180 s', '300 s', '63 s', '90 s'], 0, '1 minute = 60 secondes, donc 3 × 60 = 180 s.'],
            ['La classe commence à l’heure indiquée et dure 1 h. À quelle heure finit-elle ?\n% horloge 9:30', ['10 h 30', '11 h 30', '10 h', '9 h 30'], 0, '9 h 30 + 1 h = 10 h 30.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les figures planes',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Des figures tracées à la craie dans la cour.',
            retenir: [
              'Le rectangle et le carré ont 4 angles droits.',
              'Le carré et le losange ont 4 côtés égaux.',
              'Un triangle rectangle a un angle droit.',
            ],
            image: 'colorful chalk drawings of a triangle, a square and a rectangle on gray pavement, seen from above',
          },
          lecon: {
            titre: 'Carré, rectangle, losange et triangle',
            cours: `Dans la cour, Jade dessine des figures à la craie. Chaque figure a un nom et des propriétés.

## Les polygones
Un **polygone** a des côtés droits. Ils se rejoignent en des coins : les **sommets**.

% forme triangle nu ; carré nu ; rectangle nu

Le triangle a 3 côtés. Le carré et le rectangle ont 4 côtés.

## Carré et rectangle
Le **rectangle** a 4 angles droits. Ses côtés opposés ont la même longueur. Le **carré** a 4 angles droits et 4 côtés égaux.

% forme rectangle ; carré

## Le losange
Le **losange** a 4 côtés égaux, comme le carré. Mais ses angles ne sont pas toujours droits.

% forme losange

## Le triangle rectangle
Un **triangle rectangle** a un angle droit. On le vérifie avec l’équerre.

% forme triangle rectangle

!> Un angle droit n’est pas un coin quelconque : on le vérifie avec l’équerre.

> Rectangle : 4 angles droits. Losange : 4 côtés égaux. Carré : les deux à la fois.`,
          },
          questions: [
            ['Comment s’appelle cette figure ?\n% forme losange nu', ['Un losange', 'Un carré', 'Un rectangle', 'Un triangle'], 0, 'Ses 4 côtés sont égaux, mais ses angles ne sont pas droits : c’est un losange.'],
            ['Comment s’appelle cette figure ?\n% forme rectangle nu', ['Un rectangle', 'Un carré', 'Un losange', 'Un triangle'], 0, 'Elle a 4 angles droits, deux côtés longs et deux côtés courts.'],
            ['Un triangle rectangle a un angle droit.', ['Vrai', 'Faux'], 0, 'Il a un coin comme celui de l’équerre.'],
            ['Combien de sommets a un carré ?', ['4', '3', '5', '8'], 0, 'Un carré a 4 coins : il a 4 sommets.'],
            ['Quelles figures ont 4 côtés égaux ?\n% forme losange ; rectangle ; carré', ['A et C', 'A et B', 'B et C', 'C seulement'], 0, 'Le losange (A) et le carré (C) ont 4 côtés égaux.'],
            ['Combien d’angles droits a un rectangle ?', ['4', '2', '1', '3'], 0, 'Un rectangle a un angle droit à chacun de ses 4 coins.'],
            ['Une figure a 4 angles droits, deux grands côtés et deux petits côtés. C’est…', ['un rectangle', 'un carré', 'un losange', 'un triangle'], 0, 'Un carré a 4 côtés égaux, donc ce n’est pas lui : c’est un rectangle.'],
            ['Un carré a deux côtés longs et deux côtés courts.', ['Vrai', 'Faux'], 1, 'Un carré a 4 côtés égaux : tous ont la même longueur.'],
            ['Quelles figures ont 4 angles droits ?\n% forme carré nu ; rectangle nu ; triangle nu', ['A et B', 'A seulement', 'B seulement', 'A, B et C'], 0, 'Le carré (A) et le rectangle (B) ont 4 angles droits. Le triangle n’en a pas.'],
            ['Combien de côtés ont ensemble un triangle et un carré ?', ['7', '12', '8', '6'], 0, '3 côtés + 4 côtés = 7 côtés.'],
            ['Un polygone a 5 sommets. Combien a-t-il de côtés ?', ['5', '4', '6', '10'], 0, 'Un polygone a autant de côtés que de sommets : 5.'],
            ['Quel instrument sert à vérifier qu’un angle est droit ?', ['L’équerre', 'La règle', 'Le compas', 'Le crayon'], 0, 'Le coin de l’équerre est un angle droit : il se pose dans l’angle.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La symétrie',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Plie la feuille : les deux côtés se superposent.',
            retenir: [
              'Un axe de symétrie est le pli qui partage une figure.',
              'Les deux moitiés se superposent exactement.',
              'Le symétrique d’un point est de l’autre côté, à la même distance.',
            ],
            image: 'a paper butterfly cut from a folded sheet, shown flat on a white background',
          },
          lecon: {
            titre: 'Le pli qui partage en deux',
            cours: `Awa plie une feuille en deux, puis découpe un papillon. Quand elle la déplie, les deux ailes sont pareilles. Le pli est un axe de symétrie.

## L’axe de symétrie
Une figure a un **axe de symétrie** si, pliée sur l’axe, ses moitiés se superposent.

% grille 8x5 : b2-c4 f2-g4 | v

Le trait en pointillés est un axe de symétrie.

## Le symétrique d’une case
Le symétrique d’une case est de l’autre côté de l’axe. Il est à la même distance de l’axe. Pour le trouver, on compte les carreaux.

## Compléter une figure
Voici la moitié d’une figure. On colorie l’autre moitié, de l’autre côté de l’axe.

% grille 8x4 : a1-b3 | v

!> Le symétrique est de l’autre côté de l’axe, jamais du même côté.

> Un axe de symétrie partage une figure en deux moitiés qui se superposent.`,
          },
          questions: [
            ['Comment s’appelle la ligne de pli d’une figure symétrique ?', ['Un axe', 'Un côté', 'Un coin', 'Un angle'], 0, 'Le pli est un axe de symétrie.'],
            ['Le trait en pointillés est un axe de symétrie de cette figure.\n% grille 8x5 : b2-c4 f2-g4 | v', ['Vrai', 'Faux'], 0, 'Les cases de gauche se retrouvent à l’identique à droite.'],
            ['Un papillon est symétrique. Son aile gauche mesure 4 cm de large. Et l’aile droite ?', ['4 cm', '8 cm', '2 cm', '6 cm'], 0, 'Les deux ailes sont symétriques : elles ont la même largeur.'],
            ['On complète la figure par symétrie. Combien de cases seront coloriées ?\n% grille 6x3 : a1-b3 | v', ['12', '6', '18', '9'], 0, 'Il y a 6 cases à gauche : 6 + 6 = 12 cases.'],
            ['Les deux moitiés d’une figure pliée sur son axe se superposent.', ['Vrai', 'Faux'], 0, 'C’est la définition de l’axe de symétrie.'],
            ['Un point est à 2 carreaux de l’axe. Son symétrique est à ___ carreaux de l’axe.', ['2', '4', '1', '3'], 0, 'Le symétrique est à la même distance de l’axe : 2 carreaux.', 'ce2-symetrie-distance'],
            ['Le point A est à 3 carreaux de l’axe. Où est son symétrique ?', ['Autre côté, à 3 carreaux', 'Même côté, à 3 carreaux', 'Autre côté, à 6 carreaux', 'Autre côté, à 1 carreau'], 0, 'Il est de l’autre côté de l’axe, à la même distance : 3 carreaux.'],
            ['Le symétrique d’un point se trouve du même côté de l’axe.', ['Vrai', 'Faux'], 1, 'Il se trouve de l’autre côté de l’axe.'],
            ['Combien de cases seront coloriées une fois la figure complétée ?\n% grille 6x4 : b1-b3 c3 | v', ['8', '4', '6', '12'], 0, 'Il y a 4 cases à gauche : 4 + 4 = 8 cases.'],
            ['Laquelle de ces figures n’a pas d’axe de symétrie ?\n% forme carré nu ; triangle rectangle nu ; rectangle nu', ['B', 'A', 'C', 'A et C'], 0, 'Le carré (A) et le rectangle (C) se plient en deux. Le triangle (B) non.'],
            ['Un cœur est symétrique. Sa moitié gauche a 5 carreaux coloriés. Combien en tout ?', ['10', '5', '15', '25'], 0, 'La moitié droite est pareille : 5 + 5 = 10 carreaux.'],
            ['La case C2 est coloriée. L’axe est entre D et E. Quelle est la case symétrique ?', ['F2', 'E2', 'F3', 'C2'], 0, 'À gauche, D touche l’axe, puis C. À droite, E touche l’axe, puis F.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les solides',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Un dé, une boîte, un ballon : des solides !',
            retenir: [
              'Le cube a 6 faces, 12 arêtes et 8 sommets.',
              'Le pavé a lui aussi 6 faces, 12 arêtes et 8 sommets.',
              'La boule n’a aucune face plate.',
            ],
            image: 'a wooden toy set with a cube, a cylinder, a cone and a ball, on a white background',
          },
          lecon: {
            titre: 'Faces, arêtes et sommets',
            cours: `Malo regarde autour de lui : un dé, une boîte de chaussures, un ballon. Ces objets ne sont pas plats. Ce sont des **solides**.

## Les solides à faces plates
Une **face** est une surface plate. Une **arête** est un trait où deux faces se rejoignent. Un **sommet** est un coin.

% solide cube ; pavé ; pyramide

| Solide | Faces | Arêtes | Sommets |
| Cube | 6 | 12 | 8 |
| Pavé | 6 | 12 | 8 |

## Les solides qui roulent
Le cylindre, le cône et la boule ont une surface ronde.

% solide cylindre ; cône ; boule

La boule roule dans tous les sens. Elle n’a aucune face plate.

!> Une arête est un trait, un sommet est un coin : ne les confonds pas.

> Cube et pavé : 6 faces, 12 arêtes, 8 sommets. La boule n’a pas de face plate.`,
          },
          questions: [
            ['Combien de faces a un cube ?', ['6', '4', '8', '12'], 0, 'Un cube a 6 faces carrées, comme un dé.'],
            ['Comment s’appelle ce solide ?\n% solide cube', ['Un cube', 'Un pavé', 'Une boule', 'Un cylindre'], 0, 'Toutes ses faces sont des carrés : c’est un cube.'],
            ['Une boule n’a aucune face plate.', ['Vrai', 'Faux'], 0, 'La boule est ronde de tous les côtés.'],
            ['Combien de sommets a un cube ?', ['8', '6', '12', '4'], 0, 'Un cube a 8 sommets : 4 en haut et 4 en bas.'],
            ['Quel solide est la boule ?\n% solide cylindre ; cône ; boule', ['C', 'A', 'B', 'A et B'], 0, 'La boule est le solide C : elle est ronde de tous les côtés.'],
            ['Une boîte de chaussures a la forme d’un…', ['pavé', 'cube', 'cône', 'cylindre'], 0, 'Ses faces sont des rectangles : c’est un pavé.'],
            ['Quel solide a une face ronde et une pointe ?', ['Le cône', 'Le cube', 'Le pavé', 'Le cylindre'], 0, 'Le cône a une base ronde et une pointe, comme un cornet de glace.'],
            ['Un pavé a 8 faces.', ['Vrai', 'Faux'], 1, 'Un pavé a 6 faces et 8 sommets : ne les confonds pas.'],
            ['Combien d’arêtes a un cube ?', ['12', '6', '8', '24'], 0, 'Un cube a 12 arêtes : 4 en haut, 4 en bas et 4 qui les relient.'],
            ['Quel solide peut rouler et se poser sur une face plate ?', ['Le cylindre', 'Le cube', 'Le pavé', 'La boule'], 0, 'Le cylindre a des faces plates et il roule sur son côté.'],
            ['Zoé a 2 cubes. Combien de faces ont-ils en tout ?', ['12', '6', '8', '16'], 0, '2 × 6 = 12 faces.'],
            ['Quel solide roule dans toutes les directions ?\n% solide cylindre ; boule ; cube', ['B', 'A', 'C', 'A et C'], 0, 'Seule la boule B roule dans tous les sens. Le cylindre roule dans un seul sens.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Se repérer et se déplacer',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Une lettre, un chiffre : je trouve la bonne case.',
            retenir: [
              'La lettre donne la colonne, le chiffre donne la ligne.',
              'Les lignes se lisent en partant du bas : A1 est en bas à gauche.',
              'D, G, H, B : droite, gauche, haut, bas.',
            ],
            image: 'a hopscotch grid drawn with chalk on pavement, seen from above',
          },
          lecon: {
            titre: 'Trouver une case, suivre un chemin',
            cours: `Dans la cour, Jade joue à un jeu de piste sur un quadrillage. Pour dire où elle se trouve, elle donne une lettre et un chiffre.

## Repérer une case
La **lettre** donne la colonne. Le **chiffre** donne la ligne. On commence en bas à gauche.

% grille 6x4 repère : b3

La case coloriée est B3 : colonne B, ligne 3.

## Se déplacer
On code un déplacement avec des lettres.
| Code | Sens |
| D | à droite |
| G | à gauche |
| H | vers le haut |
| B | vers le bas |

## Suivre un chemin
Le chemin part de A1 : D D H H D.

% chemin 5x4 : a1 D D H H D

Il arrive en D3.

!> Les lignes se comptent à partir du bas : A1 est en bas à gauche.

> Case : la lettre, puis le chiffre. Déplacement : D, G, H ou B pour chaque case.`,
          },
          questions: [
            ['Dans quelle case est le carré colorié ?\n% grille 5x4 repère : c2', ['C2', 'C3', 'B2', 'D2'], 0, 'Colonne C, ligne 2 : c’est la case C2.'],
            ['Dans la case C2, que donne la lettre C ?', ['La colonne', 'La ligne', 'Le sommet', 'Le côté'], 0, 'La lettre donne la colonne, le chiffre donne la ligne.'],
            ['La case B3 est dans la colonne B.', ['Vrai', 'Faux'], 0, 'La lettre B donne la colonne.'],
            ['Où arrive le chemin ?\n% chemin 4x3 : a1 D D H', ['C2', 'C1', 'B2', 'D2'], 0, 'De A1 : D en B1, D en C1, H en C2. Il arrive en C2.'],
            ['Dans le codage d’un chemin, H veut dire…', ['vers le haut', 'vers le bas', 'à droite', 'à gauche'], 0, 'H signifie Haut : on monte d’une case.'],
            ['On part de B2 et on va 1 case à droite. Où arrive-t-on ?', ['C2', 'B3', 'A2', 'B1'], 0, 'À droite, la lettre avance : de B2 on va en C2.'],
            ['On part de B1 avec le code D D H H D. Où arrive-t-on ?', ['E3', 'D3', 'E2', 'C3'], 0, 'B1, puis C1, D1, D2, D3, E3. On arrive en E3.'],
            ['La case D2 est dans la ligne D.', ['Vrai', 'Faux'], 1, 'D est la colonne. Le chiffre 2 donne la ligne.'],
            ['Où arrive le chemin ?\n% chemin 5x4 : b1 H H D D', ['D3', 'D2', 'C3', 'B3'], 0, 'B1, B2, B3, C3, D3 : le chemin arrive en D3.'],
            ['Le trésor est en D3. Je pars de B3. Quel code me mène au trésor ?', ['D D', 'D D D', 'H H', 'B D D'], 0, 'De B3 à D3, on avance de 2 cases vers la droite : D D.'],
            ['Où est le chaton ?\n% scene 4x3 repère : chaton b3 ; pomme d1', ['B3', 'D1', 'B1', 'C3'], 0, 'Le chaton est dans la colonne B, à la ligne 3 : B3.'],
            ['Zoé va de C1 à C4 en montant. Combien de cases monte-t-elle ?', ['3', '4', '5', '2'], 0, 'De la ligne 1 à la ligne 4, il y a 4 − 1 = 3 cases.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Tableaux et diagrammes',
          axe: 'Données',
          fiche: {
            accroche: 'Qui a le plus de billes ? Le diagramme répond.',
            retenir: [
              'Un tableau se lit où une ligne croise une colonne.',
              'Dans un diagramme, plus la barre est haute, plus la valeur est grande.',
              'Pour comparer, je soustrais. Pour le total, j’additionne.',
            ],
            image: 'a bar chart built with colorful wooden blocks of different heights, on a white background',
          },
          lecon: {
            titre: 'Lire un tableau, lire des barres',
            cours: `À la récré, Lou compte les billes de ses amis. Elle range les résultats dans un tableau, puis dans un diagramme.

## Lire un tableau
Pour lire une valeur, je cherche la ligne, puis la colonne.
| Prénom | Billes |
| Inès | 12 |
| Tom | 8 |
| Awa | 16 |

Awa a 16 billes.

## Lire un diagramme en barres
Chaque barre montre une valeur. Plus la barre est haute, plus la valeur est grande.

% diagramme Inès=12 ; Tom=8 ; Awa=16

Awa a la barre la plus haute : elle a le plus de billes.

## Répondre à des questions
Pour comparer, je soustrais : 16 − 8 = 8 billes de plus pour Awa. Pour le total, j’additionne.

% schema 36 : 12 ; 8 ; 16

= 12 + 8 + 16 = 36 billes

!> Regarde bien l’échelle : une graduation ne vaut pas toujours 1.

> Tableau : ligne et colonne. Diagramme : barre haute, grande valeur.`,
          },
          questions: [
            ['Combien de gâteaux sont vendus le mardi ?\n% diagramme Lundi=3 ; Mardi=6 ; Mercredi=5 ; Jeudi=2', ['6', '5', '3', '2'], 0, 'La barre du mardi monte jusqu’à 6.'],
            ['Inès a 12 billes, Tom 8, Awa 16 et Sami 10. Qui en a le moins ?', ['Tom', 'Inès', 'Awa', 'Sami'], 0, '8 est le plus petit nombre : c’est Tom.'],
            ['Plus une barre est haute, plus la valeur est grande.', ['Vrai', 'Faux'], 0, 'La hauteur de la barre indique la valeur.'],
            ['Combien de billes a Sami ?\n% diagramme Inès=12 ; Tom=8 ; Awa=16 ; Sami=10', ['10', '8', '12', '16'], 0, 'La barre de Sami monte jusqu’à 10.'],
            ['Tom a 8 billes et Inès en a 12. Combien Inès en a-t-elle de plus ?', ['4', '20', '5', '6'], 0, '12 − 8 = 4 billes de plus.'],
            ['Lou a 10 images, Jade 6 et Noé 4. Combien en ont-ils en tout ?', ['20', '16', '24', '14'], 0, '10 + 6 + 4 = 20 images.'],
            ['Une classe de 24 élèves compte 11 filles. Combien y a-t-il de garçons ?', ['13', '35', '12', '14'], 0, '24 − 11 = 13 garçons.'],
            ['Dans un diagramme, la barre la plus petite montre la plus grande valeur.', ['Vrai', 'Faux'], 1, 'C’est la barre la plus haute qui montre la plus grande valeur.'],
            ['Combien de fruits y a-t-il en tout ?\n% diagramme Pommes=6 ; Poires=4 ; Fraises=8 ; Kiwis=2', ['20', '18', '22', '16'], 0, '6 + 4 + 8 + 2 = 20 fruits.'],
            ['Combien de billes rouges de plus que de vertes ?\n% diagramme Rouge=8 ; Bleu=5 ; Vert=3', ['5', '11', '3', '8'], 0, '8 − 3 = 5 billes rouges de plus.'],
            ['Le tableau indique : cahier 3 €, stylo 2 €, règle 1 €. Quel est le total ?', ['6 €', '5 €', '7 €', '4 €'], 0, '3 + 2 + 1 = 6 €.'],
            ['Awa a 15 billes. Tom en a 6 de moins. Combien Tom en a-t-il ?', ['9', '21', '6', '10'], 0, '« De moins » : 15 − 6 = 9 billes.'],
          ],
        },
      ],
    },
  ],
}
