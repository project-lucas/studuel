// Mathématiques — CE1, lot C : grandeurs et mesures, géométrie, données (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2) : m, cm, km ; g, kg ; euros et centimes ;
// heures, demi-heures et quarts d'heure. Pas de tableau de conversion.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-ce1-c.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CE1 (C)',

  motif: 'Le primaire, lot CE1 : longueurs, masses, monnaie, heure, figures, solides, repérage, diagrammes.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 17,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les longueurs',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Du petit crayon à la longue route !',
            retenir: ['Le centimètre (cm) pour les petites choses.', 'Le mètre (m) pour une pièce : 1 m = 100 cm.', 'Le kilomètre (km) pour un voyage : 1 km = 1 000 m.'],
            image: 'a yellow folding ruler next to a tiny pencil',
          },
          lecon: {
            titre: 'Du crayon à la route',
            cours: `Pour mesurer, on choisit la bonne **unité**.

| Unité | Pour mesurer |
| le centimètre, cm | un crayon |
| le mètre, m | une salle |
| le kilomètre, km | une route |

## Avec la règle
Je pose le **zéro** au début du trait. Je lis le nombre au bout.

% regle 7

Ce trait mesure **7 cm**.

## Les égalités
= 1 m = 100 cm

= 1 km = 1 000 m

## Comparer
% traits 6 ; 9

B est plus long que A.

!> On part du zéro, pas du bord de la règle !

> Petit : cm. Moyen : m. Très long : km.`,
          },
          questions: [
            ['Ce trait mesure combien ?\n% regle 5', ['5 cm', '4 cm', '6 cm', '5 m'], 0, 'On part de 0 et on lit 5 : 5 centimètres.'],
            ['Pour mesurer un crayon, je prends…', ['le centimètre', 'le mètre', 'le kilomètre', 'le kilogramme'], 0, 'Un crayon est petit : on le mesure en centimètres.'],
            ['1 mètre, c’est 100 centimètres.', ['Vrai', 'Faux'], 0, 'Oui ! 1 m = 100 cm.'],
            ['Quelle bande est la plus longue ?\n% traits 5 ; 8 ; 3 ; 6', ['B', 'A', 'C', 'D'], 0, 'B est la plus longue.'],
            ['Pour aller de Paris à Lyon, on compte en…', ['kilomètres', 'centimètres', 'mètres', 'litres'], 0, 'C’est très loin : on compte en kilomètres.'],
            ['Une porte mesure 2 kilomètres de haut.', ['Vrai', 'Faux'], 1, 'Non ! Une porte mesure environ 2 mètres.'],
            ['Ce trait mesure combien ?\n% regle 2 9', ['7 cm', '9 cm', '11 cm', '2 cm'], 0, 'Il va de 2 à 9 : 9 moins 2, ça fait 7.'],
            ['2 mètres, c’est combien de centimètres ?', ['200', '20', '2 000', '102'], 0, '1 mètre, c’est 100 cm. 2 mètres, c’est 200 cm.'],
            ['Un ruban mesure 1 m. On coupe 40 cm. Il reste…', ['60 cm', '140 cm', '40 cm', '39 cm'], 0, '1 m, c’est 100 cm. 100 moins 40, ça fait 60.'],
            ['Quelle longueur est la plus grande ?', ['3 m', '250 cm', '2 m', '99 cm'], 0, '3 m, c’est 300 cm. C’est plus que 250 cm.'],
            ['Awa court 500 m, deux fois. Elle a couru…', ['1 km', '2 km', '100 m', '502 m'], 0, '500 plus 500, ça fait 1 000 m : c’est 1 km.'],
            ['Une fourmi mesure environ 1 cm.', ['Vrai', 'Faux'], 0, 'Oui ! Une fourmi est toute petite : un centimètre au plus.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les masses',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Léger comme une plume, lourd comme un cartable !',
            retenir: ['La masse dit si c’est lourd ou léger.', 'Le gramme (g) pour le léger, le kilogramme (kg) pour le lourd.', '1 kg = 1 000 g.'],
            image: 'a cute kitchen scale with a pear on it',
          },
          lecon: {
            titre: 'Lourd ou léger ?',
            cours: `Un cadeau, c’est lourd. Une fraise, c’est léger. La balance le montre !

% balance cadeau > fraise

Le plus **lourd** descend.

## Les unités
| Unité | Pour peser |
| le gramme, g | une plume, une lettre |
| le kilogramme, kg | un cartable, un chat |

= 1 kg = 1 000 g

## Des repères
- Un trombone : environ **1 g**
- Une tablette de chocolat : **100 g**
- Un paquet de sucre : **1 kg**

% balance 1 kg : 500 g ; 500 g

!> Plus gros ne veut pas dire plus lourd. Un ballon est gros, mais léger !

> Léger : grammes. Lourd : kilogrammes.`,
          },
          questions: [
            ['Quel objet est le plus lourd ?\n% balance livre > bonbon', ['le livre', 'le bonbon', 'c’est pareil', 'on ne sait pas'], 0, 'La balance descend du côté du livre : il est plus lourd.'],
            ['Pour peser un chat, je prends…', ['le kilogramme', 'le gramme', 'le mètre', 'le litre'], 0, 'Un chat pèse quelques kilogrammes.'],
            ['1 kg, c’est 1 000 g.', ['Vrai', 'Faux'], 0, 'Oui ! Mille grammes font un kilogramme.'],
            ['Une lettre pèse environ…', ['20 g', '20 kg', '2 kg', '200 kg'], 0, 'Une lettre est très légère : 20 grammes.'],
            ['Quel animal est le plus lourd ?', ['l’éléphant', 'le chat', 'la souris', 'le lapin'], 0, 'L’éléphant pèse des milliers de kilogrammes !'],
            ['Un gros ballon est toujours plus lourd qu’une petite pierre.', ['Vrai', 'Faux'], 1, 'Non ! Le ballon est plein d’air : il est léger.'],
            ['Le paquet pèse combien ?\n% balance le paquet : 200 g ; 200 g ; 100 g', ['500 g', '300 g', '400 g', '200 g'], 0, '200 + 200 + 100 = 500 grammes.'],
            ['Deux paquets de 500 g, ça fait…', ['1 kg', '2 kg', '500 kg', '250 g'], 0, '500 g plus 500 g, ça fait 1 000 g : 1 kg.'],
            ['Quelle masse est la plus grande ?', ['2 kg', '900 g', '1 kg', '1 500 g'], 0, '2 kg, c’est 2 000 g : c’est le plus lourd.'],
            ['Tom pèse 24 kg. Son cartable pèse 3 kg. Ensemble, ça fait…', ['27 kg', '21 kg', '54 kg', '72 kg'], 0, '24 plus 3, ça fait 27 kg.'],
            ['Un sac pèse 1 kg. On enlève 300 g. Il reste…', ['700 g', '300 g', '1 300 g', '970 g'], 0, '1 kg, c’est 1 000 g. 1 000 moins 300 : 700 g.'],
            ['La balance est droite : les deux côtés ont la même masse.', ['Vrai', 'Faux'], 0, 'Oui ! Quand elle ne penche pas, c’est pareil des deux côtés.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La monnaie',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Au magasin : je compte, je paie, on me rend !',
            retenir: ['1 euro, c’est 100 centimes.', '3,50 € : 3 euros et 50 centimes.', 'On me rend : ce que je donne moins ce que ça coûte.'],
            image: 'a small open coin purse with shiny golden coins',
          },
          lecon: {
            titre: 'À la boulangerie',
            cours: `Lina va à la boulangerie. Dans sa poche, elle a des **euros** et des **centimes**.

% monnaie 2€ 1€ 50c

Elle a 3 euros et 50 centimes. On écrit **3,50 €**.

## Les centimes
= 1 euro = 100 centimes

% monnaie 50c 20c 20c 10c

Avec ces pièces, j’ai 100 centimes : **1 euro** !

## Rendre la monnaie
Le gâteau coûte **3 euros**. Lina donne **5 euros**.

= 5 − 3 = 2 euros

On lui rend 2 euros.

!> Beaucoup de pièces, ce n’est pas toujours beaucoup d’argent !

> 100 centimes font 1 euro. La virgule sépare les euros et les centimes.`,
          },
          questions: [
            ['Ça fait combien ?\n% monnaie 5€ 2€ 1€', ['8 euros', '7 euros', '9 euros', '3 euros'], 0, '5 + 2 + 1 = 8 euros.'],
            ['1 euro, c’est combien de centimes ?', ['100', '10', '50', '1 000'], 0, 'Un euro, c’est 100 centimes.'],
            ['2 pièces de 50 centimes font 1 euro.', ['Vrai', 'Faux'], 0, 'Oui ! 50 plus 50, ça fait 100 centimes.'],
            ['Ça fait combien ?\n% monnaie 20€ 10€ 5€', ['35 euros', '30 euros', '25 euros', '45 euros'], 0, '20 + 10 + 5 = 35 euros.'],
            ['2 euros et 50 centimes, on l’écrit…\n% monnaie 2€ 50c', ['2,50 €', '25,0 €', '250 €', '50,2 €'], 0, 'Avant la virgule, les euros. Après, les centimes.'],
            ['Trois pièces font toujours plus qu’un billet.', ['Vrai', 'Faux'], 1, 'Non ! Trois pièces de 1 euro font moins qu’un billet de 5.'],
            ['Un livre coûte 7 euros. Tom donne 10 euros. On lui rend…', ['3 euros', '7 euros', '17 euros', '4 euros'], 0, '10 moins 7, ça fait 3 euros.'],
            ['Il manque combien pour faire 1 euro ?\n% monnaie 50c 20c', ['30 centimes', '70 centimes', '20 centimes', '50 centimes'], 0, 'On a 70 centimes. 100 moins 70, ça fait 30.'],
            ['Avec quoi je peux payer juste 15 euros ?', ['10 € et 5 €', '10 € et 10 €', '5 € et 5 €', '20 € et 5 €'], 0, '10 plus 5, ça fait 15.'],
            ['3 croissants à 1 euro et un pain à 2 euros. Ça fait…', ['5 euros', '6 euros', '3 euros', '4 euros'], 0, '3 fois 1, ça fait 3. Plus 2 : 5 euros.'],
            ['Awa a 2 euros. Elle achète un bonbon à 50 centimes. Il lui reste…', ['1,50 €', '2,50 €', '1 €', '50 centimes'], 0, '2 euros moins 50 centimes : 1 euro et 50 centimes.'],
            ['4 pièces de 20 centimes font 80 centimes.', ['Vrai', 'Faux'], 0, 'Oui ! 4 fois 20, ça fait 80.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’heure et les durées',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'La petite dit l’heure, la grande dit les minutes.',
            retenir: ['La petite aiguille montre les heures, la grande montre les minutes.', 'En haut : heure juste. En bas : et demie. À droite : et quart.', '1 heure, c’est 60 minutes.'],
            image: 'a round alarm clock with two bells and a smiling face',
          },
          lecon: {
            titre: 'La danse des aiguilles',
            cours: `L’horloge a deux aiguilles. La **petite** dit les heures. La **grande** dit les minutes.

% horloge 3:00 ; 3:30

À gauche, **3 heures**. À droite, **3 heures et demie**.

## Les quarts d’heure
% horloge 4:15 ; 4:45

- La grande à droite : **4 heures et quart**.
- La grande à gauche : **5 heures moins le quart**.

## L’après-midi
Après midi, on continue de compter : 13, 14, 15…

= 3 heures de l’après-midi, c’est 15 heures

## Les durées
= 1 heure = 60 minutes

Une demi-heure, c’est 30 minutes. Un quart d’heure, c’est 15 minutes.

!> À 3 h 30, la petite aiguille est entre 3 et 4.

> La petite : les heures. La grande : les minutes.`,
          },
          questions: [
            ['Quelle heure est-il ?\n% horloge 8:00', ['8 heures', '12 heures', '9 heures', '8 h et demie'], 0, 'La petite aiguille est sur 8, la grande est en haut.'],
            ['Quelle heure est-il ?\n% horloge 2:30', ['2 h et demie', '3 h et demie', '6 heures', '2 heures'], 0, 'La grande est en bas : et demie. La petite a passé le 2.'],
            ['Dans une heure, il y a 60 minutes.', ['Vrai', 'Faux'], 0, 'Oui ! 1 heure = 60 minutes.'],
            ['Quelle heure est-il ?\n% horloge 5:15', ['5 h et quart', '3 h et quart', '5 h et demie', '6 h et quart'], 0, 'La grande est à droite : et quart. La petite a passé le 5.'],
            ['La petite aiguille montre…', ['les heures', 'les minutes', 'les secondes', 'les jours'], 0, 'La petite aiguille montre les heures.'],
            ['Une demi-heure, c’est 15 minutes.', ['Vrai', 'Faux'], 1, 'Non ! C’est 30 minutes. 15 minutes, c’est un quart d’heure.'],
            ['Quelle heure est-il ?\n% horloge 9:45', ['10 h moins le quart', '9 h et quart', '9 h et demie', '10 h et quart'], 0, 'La grande est à gauche : moins le quart. Bientôt 10 heures !'],
            ['4 heures de l’après-midi, c’est…', ['16 heures', '14 heures', '4 heures', '18 heures'], 0, '12 plus 4, ça fait 16 heures.'],
            ['Le film commence à 14 h et finit à 16 h. Il dure…', ['2 heures', '16 heures', '30 heures', '1 heure'], 0, 'De 14 h à 16 h, il y a 2 heures.'],
            ['Tom part à 8 h et arrive à 8 h 30. Il a mis…', ['une demi-heure', 'une heure', 'un quart d’heure', '8 heures'], 0, 'De 8 h à 8 h 30, il y a 30 minutes : une demi-heure.'],
            ['Il est 17 heures. Dans 1 heure, il sera…', ['18 heures', '16 heures', '17 h 10', '19 heures'], 0, '17 plus 1, ça fait 18 heures.'],
            ['Un jour dure 24 heures.', ['Vrai', 'Faux'], 0, 'Oui ! De minuit à minuit, il y a 24 heures.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les figures',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Côtés, sommets, angles droits : les indices !',
            retenir: ['Le carré : 4 côtés pareils et 4 angles droits.', 'Le rectangle : 4 angles droits, côtés pareils deux par deux.', 'Le triangle : 3 côtés. Le cercle : aucun côté droit.'],
            image: 'colorful wooden geometric shape toys: square, triangle, circle',
          },
          lecon: {
            titre: 'Le jeu des formes',
            cours: `Regarde autour de toi : il y a des formes partout !

% forme carré ; rectangle ; triangle ; cercle

## Les mots à connaître
- Un **côté**, c’est un trait de la figure.
- Un **sommet**, c’est un coin.
- Un **angle droit**, c’est le coin d’une feuille. On le vérifie avec l’**équerre**.

## Le carré et le rectangle
| | Carré | Rectangle |
| côtés | 4 côtés pareils | pareils deux par deux |
| angles | 4 angles droits | 4 angles droits |

## Le triangle rectangle
Il a **un** angle droit.

% forme triangle rectangle

!> Un carré penché reste un carré !

> Je compte les côtés et je cherche les angles droits.`,
          },
          questions: [
            ['Quelle figure a 3 côtés ?', ['le triangle', 'le carré', 'le rectangle', 'le cercle'], 0, 'Tri veut dire trois : le triangle a 3 côtés.'],
            ['Quelle est cette figure ?\n% forme rectangle nu', ['un rectangle', 'un carré', 'un triangle', 'un cercle'], 0, 'Il a 2 côtés longs et 2 côtés courts.'],
            ['Un carré a 4 côtés de la même longueur.', ['Vrai', 'Faux'], 0, 'Oui ! Les 4 côtés sont pareils.'],
            ['Un triangle a combien de sommets ?', ['3', '4', '2', '6'], 0, '3 côtés et 3 sommets.'],
            ['Pour vérifier un angle droit, je prends…', ['l’équerre', 'le compas', 'la gomme', 'la balance'], 0, 'L’équerre a un angle droit.'],
            ['Un cercle a des côtés droits.', ['Vrai', 'Faux'], 1, 'Non ! Un cercle est tout rond.'],
            ['Un triangle rectangle a combien d’angles droits ?', ['1', '3', '4', '0'], 0, 'Il a un seul angle droit.'],
            ['Quelle figure est le carré ?\n% forme rectangle nu ; triangle nu ; carré nu ; losange nu', ['C', 'A', 'B', 'D'], 0, 'C a 4 côtés pareils et 4 angles droits.'],
            ['Un carré a un côté de 5 cm. Les 3 autres mesurent…', ['5 cm', '10 cm', '3 cm', '20 cm'], 0, 'Dans un carré, les 4 côtés sont pareils.'],
            ['J’ai 4 angles droits, mais pas 4 côtés pareils. Je suis…', ['un rectangle', 'un carré', 'un triangle', 'un cercle'], 0, 'C’est le rectangle.'],
            ['Avec quoi on trace un cercle ?', ['un compas', 'une équerre', 'une règle', 'des ciseaux'], 0, 'On trace un cercle avec un compas.'],
            ['Un carré penché reste un carré.', ['Vrai', 'Faux'], 0, 'Oui ! Même tourné, il a 4 côtés pareils et 4 angles droits.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les solides',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Des formes qu’on peut prendre dans la main !',
            retenir: ['Le cube : 6 faces carrées, 8 sommets, 12 arêtes.', 'Le pavé : 6 faces rectangles, comme une boîte.', 'La boule roule, le cône a une pointe.'],
            image: 'a wooden cube, a ball and a cone toy on a white background',
          },
          lecon: {
            titre: 'Les formes à toucher',
            cours: `Un solide, on peut le **prendre dans sa main**.

% solide cube ; pavé ; pyramide

% solide boule ; cône ; cylindre

## Les mots à connaître
- Une **face** : un côté plat.
- Une **arête** : le trait entre deux faces.
- Un **sommet** : une pointe.

## Le cube et le pavé
| | Cube | Pavé |
| faces | 6 carrés | 6 rectangles |
| sommets | 8 | 8 |
| arêtes | 12 | 12 |

Un dé est un **cube**. Une boîte de céréales est un **pavé**.

!> Le carré est plat. Le cube, on peut le prendre !

> Faces, arêtes, sommets : je compte pour reconnaître.`,
          },
          questions: [
            ['Quel est ce solide ?\n% solide cube', ['un cube', 'un carré', 'un pavé', 'une boule'], 0, 'Toutes ses faces sont des carrés : c’est un cube.'],
            ['Un ballon ressemble à…', ['une boule', 'un cube', 'un cône', 'une pyramide'], 0, 'Un ballon est tout rond : c’est une boule.'],
            ['Un cube a 6 faces.', ['Vrai', 'Faux'], 0, 'Oui ! Comme un dé, avec 1, 2, 3, 4, 5 et 6.'],
            ['Une boîte de céréales ressemble à…', ['un pavé', 'une boule', 'un cône', 'un cylindre'], 0, 'Ses faces sont des rectangles : c’est un pavé.'],
            ['Quel solide a une pointe et un rond en bas ?', ['le cône', 'la boule', 'le cube', 'le pavé'], 0, 'Comme un cornet de glace : c’est le cône.'],
            ['Un carré est un solide.', ['Vrai', 'Faux'], 1, 'Non ! Un carré est plat. Le solide, c’est le cube.'],
            ['Lequel est la pyramide ?\n% solide pavé ; cône ; pyramide ; boule', ['C', 'A', 'B', 'D'], 0, 'C a des faces en triangle et une pointe.'],
            ['Un cube a combien de sommets ?', ['8', '6', '4', '12'], 0, '4 sommets en haut et 4 en bas : 8.'],
            ['Quelle forme ont les faces d’un cube ?', ['des carrés', 'des triangles', 'des ronds', 'des losanges'], 0, 'Les 6 faces d’un cube sont des carrés.'],
            ['Le trait entre deux faces s’appelle…', ['une arête', 'un sommet', 'une pointe', 'un angle'], 0, 'C’est une arête. Un cube en a 12.'],
            ['Quel solide roule dans tous les sens ?', ['la boule', 'le cube', 'le pavé', 'la pyramide'], 0, 'La boule n’a pas de face plate : elle roule partout.'],
            ['Un dé à jouer a la forme d’un cube.', ['Vrai', 'Faux'], 0, 'Oui ! Il a 6 faces carrées.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Se repérer et coder un déplacement',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Programme le robot avec des flèches !',
            retenir: ['Une case a un nom : une lettre et un chiffre, comme B3.', 'D : droite. G : gauche. H : haut. B : bas.', 'Je suis le chemin case par case, depuis le départ.'],
            image: 'a cute little robot with an arrow on its chest standing on a grid',
          },
          lecon: {
            titre: 'Programme le robot !',
            cours: `Un petit robot marche sur une grille. À toi de le guider !

## Le nom des cases
Je lis d’abord la **lettre**, en bas. Puis le **chiffre**, sur le côté.

% scene 4x3 repère : chaton b2 ; pomme d3

Le chat est en **B2**. La pomme est en **D3**.

## Coder le chemin
| Lettre | Le robot va |
| D | à droite |
| G | à gauche |
| H | en haut |
| B | en bas |

% chemin 4x3 : a1 D D H

Ici, le robot fait : **droite, droite, haut**.

!> On compte les cases où on arrive. La case de départ ne compte pas !

> La lettre, puis le chiffre. Et je suis les flèches une par une.`,
          },
          questions: [
            ['Dans quelle case est le lapin ?\n% scene 4x3 repère : lapin c2', ['C2', 'B2', 'C3', 'C1'], 0, 'La lettre C, puis le chiffre 2.'],
            ['Qu’est-ce qu’il y a en A1 ?\n% scene 3x3 repère : fleur a1 ; livre c3 ; ballon b2', ['la fleur', 'le livre', 'le ballon', 'rien du tout'], 0, 'A1, c’est en bas à gauche : la fleur.'],
            ['Pour aller à gauche, le code est G.', ['Vrai', 'Faux'], 0, 'Oui ! G comme gauche.'],
            ['Quel chemin a fait le robot ?\n% chemin 4x3 : a1 D D D', ['D D D', 'G G G', 'H H H', 'D D H'], 0, 'Il avance trois fois vers la droite.'],
            ['Quel chemin a fait le robot ?\n% chemin 4x4 : a1 H H D', ['H H D', 'D D H', 'B B D', 'H D D'], 0, 'Deux fois en haut, puis une fois à droite.'],
            ['Le code H veut dire : en bas.', ['Vrai', 'Faux'], 1, 'Non ! H veut dire en haut. En bas, c’est B.'],
            ['Le robot est en A1. Il fait D D. Il arrive en…', ['C1', 'B1', 'A3', 'D1'], 0, 'De A, il va en B, puis en C. Il arrive en C1.'],
            ['Quel chemin va du chaton au livre ?\n% scene 4x3 repère : chaton a1 ; livre c2', ['D D H', 'D H H', 'G G H', 'D D B'], 0, 'De A à C : deux fois à droite. De 1 à 2 : une fois en haut.'],
            ['Qu’est-ce qui est juste au-dessus du canard ?\n% scene 3x3 : canard b1 ; pomme b2 ; cadeau a1', ['la pomme', 'le cadeau', 'le canard', 'rien'], 0, 'La pomme est dans la case du dessus.'],
            ['Le robot est en B3. Il fait B B. Il arrive en…', ['B1', 'B5', 'D3', 'A3'], 0, 'Il descend deux fois : de 3 à 1. Il arrive en B1.'],
            ['Pour revenir après D D, le robot fait…', ['G G', 'D D', 'H H', 'B B'], 0, 'Le contraire de droite, c’est gauche : G G.'],
            ['D puis H, ou H puis D : on arrive au même endroit.', ['Vrai', 'Faux'], 0, 'Oui ! Les deux chemins arrivent dans la même case.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Tableaux et diagrammes en barres',
          axe: 'Données',
          fiche: {
            accroche: 'Plus la barre est haute, plus il y en a !',
            retenir: ['Un tableau range des informations en lignes et en colonnes.', 'Dans un diagramme, chaque barre montre un nombre.', 'La plus haute barre, c’est le plus grand nombre.'],
            image: 'a colorful bar chart made of stacked toy blocks',
          },
          lecon: {
            titre: 'Les barres qui parlent',
            cours: `La classe de Zoé a voté pour son animal préféré. Elle range les réponses.

## Le tableau
| Animal | Votes |
| Chat | 8 |
| Chien | 6 |
| Lapin | 3 |

Pour trouver les votes du chien, je cherche sa **ligne**.

## Le diagramme en barres
% diagramme Chat=8 ; Chien=6 ; Lapin=3

La barre la plus **haute**, c’est le chat. C’est l’animal préféré !

## Je calcule
Le chat a combien de votes de plus que le lapin ?

= 8 − 3 = 5 votes

!> Ne lis pas trop vite : suis bien la ligne avec ton doigt.

% diagramme Rouge=2 ; Bleu=5

> Le tableau range. Le diagramme montre.`,
          },
          questions: [
            ['Quel fruit est le préféré ?\n% diagramme Pomme=4 ; Fraise=9 ; Poire=2', ['la fraise', 'la pomme', 'la poire', 'on ne sait pas'], 0, 'La barre de la fraise est la plus haute.'],
            ['Combien d’enfants aiment le foot ?\n% diagramme Foot=7 ; Judo=3 ; Danse=5', ['7', '3', '5', '15'], 0, 'La barre du foot monte jusqu’à 7.'],
            ['Dans un diagramme, la barre la plus haute est le plus grand nombre.', ['Vrai', 'Faux'], 0, 'Oui ! Plus c’est haut, plus il y en a.'],
            ['Quel jour il y a eu le moins de livres lus ?\n% diagramme Lundi=5 ; Mardi=2 ; Jeudi=8', ['mardi', 'lundi', 'jeudi', 'samedi'], 0, 'La barre de mardi est la plus petite.'],
            ['Combien de billes bleues ?\n% diagramme Rouge=6 ; Bleu=10 ; Vert=4', ['10', '6', '4', '20'], 0, 'La barre bleue monte jusqu’à 10.'],
            ['Il y a plus de chats que de chiens.\n% diagramme Chats=3 ; Chiens=6', ['Vrai', 'Faux'], 1, 'Non ! 3 chats et 6 chiens : il y a plus de chiens.'],
            ['Combien d’enfants en tout ?\n% diagramme Filles=12 ; Garçons=10', ['22', '12', '10', '2'], 0, '12 plus 10, ça fait 22.'],
            ['Awa a combien de points de plus que Tom ?\n% diagramme Awa=9 ; Tom=5 ; Lou=7', ['4', '14', '2', '9'], 0, '9 moins 5, ça fait 4.'],
            ['Qui a deux fois plus de billes que Léo ?\n% diagramme Léo=4 ; Inès=8 ; Noé=6', ['Inès', 'Noé', 'Léo', 'personne'], 0, 'Le double de 4, c’est 8 : c’est Inès.'],
            ['Combien de gâteaux vendus samedi et dimanche ?\n% diagramme Ven=3 ; Sam=8 ; Dim=7', ['15', '18', '10', '11'], 0, '8 plus 7, ça fait 15.'],
            ['Deux animaux ont le même nombre de votes.\n% diagramme Chat=5 ; Lion=7 ; Ours=5', ['Vrai', 'Faux'], 0, 'Oui ! Le chat et l’ours ont 5 votes.'],
            ['Il manque combien de votes au bleu pour rattraper le vert ?\n% diagramme Bleu=3 ; Vert=10', ['7', '13', '10', '3'], 0, '10 moins 3, ça fait 7.'],
          ],
        },
      ],
    },
  ],
}
