// Mathématiques — CM1, lot D : grandeurs et mesures, perpendiculaires, parallèles, cercle (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Au CM1 : aires en comptant des carreaux ou des cm²,
// angles droit, aigu, obtus sans rapporteur, durées en heures et minutes.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm1-d.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM1 (D)',

  motif: 'Le primaire, lot CM1 : longueurs, masses, aires, angles, durées, perpendiculaires, parallèles, cercle.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 21,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Longueurs et périmètre',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Une guirlande autour du jardin : quelle longueur ?',
            retenir: [
              '1 m = 100 cm, 1 cm = 10 mm et 1 km = 1 000 m.',
              'Le périmètre est la longueur du tour : j’additionne tous les côtés.',
              'Pour un carré, le périmètre vaut le côté × 4.',
            ],
            image: 'a garden fence made of small wooden posts forming a square, seen from above, on a white background',
          },
          lecon: {
            titre: 'Mesurer, puis faire le tour',
            cours: `Lina veut accrocher une guirlande tout autour du jardin. Quelle longueur doit-elle acheter ? Pour répondre, il faut savoir mesurer et calculer un **périmètre**.

## Les unités de longueur
Le **mètre** (m) est l’unité de base. Pour les petites longueurs, on utilise le centimètre (cm) et le millimètre (mm). Pour les grandes distances, le kilomètre (km).
| Unité | Valeur |
| 1 m | 100 cm |
| 1 cm | 10 mm |
| 1 km | 1 000 m |

## Mesurer avec la règle
On place le zéro au début du trait, puis on lit le nombre à la fin.

% regle 6

Ce trait mesure 6 cm.

## Le périmètre
Le **périmètre** est la longueur du tour d’une figure : on additionne tous ses côtés.

% forme rectangle : 6 cm, 4 cm

= 6 + 4 + 6 + 4 = 20 cm

Pour un carré, les quatre côtés sont égaux : on calcule côté × 4.

!> Un rectangle a quatre côtés : n’en oublie aucun quand tu additionnes !

> Le périmètre est la longueur du tour. J’additionne tous les côtés, avec la même unité.`,
          },
          questions: [
            ['Combien de centimètres y a-t-il dans 1 mètre ?', ['100', '10', '1 000', '1'], 0, '1 mètre = 100 centimètres.'],
            ['Quelle longueur mesure ce trait ?\n% regle 7', ['7 cm', '6 cm', '8 cm', '70 cm'], 0, 'Le trait part de 0 et finit à 7 : il mesure 7 cm.'],
            ['Un carré de 5 cm de côté a un périmètre de 20 cm.', ['Vrai', 'Faux'], 0, '5 × 4 = 20 cm : les quatre côtés sont égaux.'],
            ['Quel est le périmètre de ce rectangle ?\n% forme rectangle : 6 cm, 4 cm', ['20 cm', '10 cm', '24 cm', '14 cm'], 0, '6 + 4 + 6 + 4 = 20 cm. Il faut les quatre côtés.'],
            ['Combien de centimètres font 3 m 50 cm ?', ['350 cm', '35 cm', '3 050 cm', '53 cm'], 0, '3 m = 300 cm, puis 300 + 50 = 350 cm.'],
            ['Combien de mètres font 2 km ?', ['2 000 m', '200 m', '20 000 m', '2 m'], 0, '1 km = 1 000 m, donc 2 km = 2 000 m.'],
            ['Inès fait le tour d’un jardin carré de 8 m de côté. Quelle distance parcourt-elle ?', ['32 m', '16 m', '64 m', '24 m'], 0, 'Un carré a 4 côtés égaux : 8 × 4 = 32 m.'],
            ['Quel est le périmètre de ce triangle ?\n% forme triangle équilatéral : 5 cm, 5 cm, 5 cm', ['15 cm', '10 cm', '5 cm', '25 cm'], 0, 'On additionne les trois côtés : 5 + 5 + 5 = 15 cm.'],
            ['Pour trouver un périmètre, on additionne seulement la longueur et la largeur.', ['Vrai', 'Faux'], 1, 'Il faut additionner les quatre côtés : 2 longueurs et 2 largeurs.'],
            ['Un rectangle mesure 9 cm de long et 5 cm de large. Quel est son périmètre ?', ['28 cm', '14 cm', '45 cm', '19 cm'], 0, '9 + 5 + 9 + 5 = 28 cm.'],
            ['Une corde de 1 m 20 cm est coupée en deux morceaux égaux. Combien mesure chaque morceau ?', ['60 cm', '6 cm', '50 cm', '12 cm'], 0, '1 m 20 cm = 120 cm, puis 120 ÷ 2 = 60 cm.'],
            ['Quelle longueur mesure ce trait ?\n% regle 2 5,5', ['3,5 cm', '5,5 cm', '3 cm', '7,5 cm'], 0, 'Le trait va de 2 à 5,5 : 5,5 − 2 = 3,5 cm.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Masses et contenances',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Farine, lait, sucre : peser et verser sans se tromper.',
            retenir: [
              '1 kg = 1 000 g et 1 L = 100 cL = 1 000 mL.',
              'Avant de calculer, j’écris toutes les mesures dans la même unité.',
              '2 kg 50 g = 2 050 g, pas 250 g.',
            ],
            image: 'a kitchen scale with a bowl of flour and a measuring jug next to it, on a white background',
          },
          lecon: {
            titre: 'Peser et mesurer les liquides',
            cours: `Zoé prépare un gâteau. La recette demande 500 g de farine et 25 cL de lait. Que veulent dire ces mesures ?

## Les masses
La **masse** d’un objet se mesure avec une balance. Les unités sont le gramme (g) et le kilogramme (kg). 1 kg = 1 000 g.

% balance 1 kg : 500 g ; 500 g

Deux fois 500 g font 1 kg : la balance est en équilibre.

## Les contenances
La **contenance** est la quantité de liquide qu’un récipient peut contenir. L’unité est le **litre** (L).
| Unité | Valeur |
| 1 L | 100 cL |
| 1 L | 1 000 mL |
| 1 cL | 10 mL |

% verre 3/4 : 1 L

Ici, le verre est rempli aux trois quarts de 1 L, soit 75 cL.

## Changer d’unité
= 2 kg 50 g = 2 000 g + 50 g = 2 050 g

!> 2 kg 50 g ne fait pas 250 g : 2 kg valent 2 000 g.

> 1 kg = 1 000 g et 1 L = 100 cL. J’écris tout dans la même unité avant de calculer.`,
          },
          questions: [
            ['Combien de grammes y a-t-il dans 1 kg ?', ['1 000 g', '100 g', '10 g', '10 000 g'], 0, '1 kilogramme = 1 000 grammes.'],
            ['La balance est en équilibre. Quelle masse faut-il à la place du point d’interrogation ?\n% balance 1 kg : 500 g ; ?', ['500 g', '1 kg', '250 g', '1 500 g'], 0, '1 kg = 1 000 g. Il manque 1 000 − 500 = 500 g.'],
            ['Un litre contient 1 000 millilitres.', ['Vrai', 'Faux'], 0, '1 L = 1 000 mL, soit aussi 100 cL.'],
            ['Ce verre doseur contient 1 L quand il est plein. Combien de cL contient-il ici ?\n% verre 3/4 : 1 L', ['75 cL', '34 cL', '25 cL', '750 cL'], 0, 'Trois quarts de 100 cL : 100 ÷ 4 = 25, puis 25 × 3 = 75 cL.'],
            ['Combien de grammes font 2 kg 50 g ?', ['2 050 g', '250 g', '2 500 g', '20 050 g'], 0, '2 kg = 2 000 g, puis 2 000 + 50 = 2 050 g.'],
            ['Un paquet pèse 250 g. Quelle masse pèsent 4 paquets ?', ['1 kg', '2 kg', '254 g', '100 g'], 0, '4 × 250 g = 1 000 g, soit 1 kg.'],
            ['Une recette demande 75 cL de lait et 50 cL de crème. Combien de cL en tout ?', ['125 cL', '12 cL', '75 cL', '1 250 cL'], 0, '75 + 50 = 125 cL.'],
            ['Le melon est en équilibre avec les deux masses. Combien pèse-t-il ?\n% balance melon : 1 kg ; 500 g', ['1 500 g', '1 050 g', '500 g', '150 g'], 0, '1 kg = 1 000 g, puis 1 000 + 500 = 1 500 g.'],
            ['Une bouteille de 50 cL contient plus d’un litre.', ['Vrai', 'Faux'], 1, '1 L = 100 cL. Avec 50 cL, on n’a que la moitié d’un litre.'],
            ['Un seau de 10 L est rempli avec des bouteilles de 2 L. Combien de bouteilles faut-il ?', ['5', '8', '12', '20'], 0, '10 ÷ 2 = 5 bouteilles.'],
            ['Ce verre doseur de 1 L contient du lait. Combien de verres de 25 cL peut-on remplir ?\n% verre 1/2 : 1 L', ['2', '4', '5', '50'], 0, 'La moitié de 100 cL, c’est 50 cL. Et 50 ÷ 25 = 2 verres.'],
            ['Léo a un sac de 3 kg de pommes de terre. Il en utilise 750 g. Combien lui en reste-t-il ?', ['2 250 g', '2 750 g', '2 350 g', '3 750 g'], 0, '3 kg = 3 000 g, puis 3 000 − 750 = 2 250 g.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les aires',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Combien de carreaux pour couvrir le sol ?',
            retenir: [
              'L’aire, c’est la place qu’occupe une surface.',
              'Pour la mesurer, on compte les carreaux ou les cm².',
              'L’aire et le périmètre sont deux mesures différentes.',
            ],
            image: 'a small floor covered with square carpet tiles in two colors, seen from above, on a white background',
          },
          lecon: {
            titre: 'Compter les carreaux',
            cours: `Malo veut recouvrir le sol de sa cabane avec des carreaux de moquette. Combien lui en faut-il ? Il cherche l’**aire** du sol.

## Compter des carreaux
L’**aire** d’une surface, c’est la place qu’elle occupe. Pour la mesurer, on compte combien de carreaux identiques la recouvrent.

% grille 5x3 : b1-e2

Il y a 4 carreaux sur chaque rangée et 2 rangées : 4 × 2 = 8 carreaux.

## Comparer deux surfaces
On peut comparer des aires sans rien mesurer : on compte les carreaux de chacune.

% grille 6x3 : a1-b2 / d1-f3

Le violet couvre 4 carreaux, le jaune 9 carreaux. Le jaune a la plus grande aire.

## Le cm²
Un carré de 1 cm de côté a une aire de **1 cm²** (un centimètre carré). Un rectangle de 3 cm sur 2 cm contient 6 de ces carrés : son aire est 6 cm².

!> Aire et périmètre sont différents : l’aire compte des carreaux, le périmètre mesure le tour.

> L’aire se compte en carreaux ou en cm². Pour un rectangle, je multiplie le nombre de rangées par le nombre de carreaux d’une rangée.`,
          },
          questions: [
            ['Quelle est l’aire d’un carré de 1 cm de côté ?', ['1 cm²', '4 cm²', '1 cm', '4 cm'], 0, 'Ce petit carré est l’unité d’aire : 1 cm².'],
            ['Combien de carreaux sont coloriés ?\n% grille 5x3 : a1-d2', ['8', '12', '6', '10'], 0, '4 carreaux par rangée, 2 rangées : 4 × 2 = 8.'],
            ['L’aire mesure la place qu’occupe une surface.', ['Vrai', 'Faux'], 0, 'C’est la définition : on compte les carreaux qui la recouvrent.'],
            ['Quelle est l’aire de cette figure, en carreaux ?\n% grille 6x4 : b1-d1 b2 b3', ['5', '4', '6', '8'], 0, 'Rangée du bas : 3 carreaux. Puis 1 et 1 au-dessus : 3 + 1 + 1 = 5.'],
            ['Un rectangle fait 3 carreaux de long et 2 de large. Quelle est son aire ?', ['6 carreaux', '5 carreaux', '10 carreaux', '8 carreaux'], 0, '3 × 2 = 6 carreaux.'],
            ['Quelle couleur occupe le plus de place ?\n% grille 6x3 : a1-b2 / d1-f2', ['Le jaune', 'Le violet', 'Les deux autant', 'On ne sait pas'], 0, 'Le violet couvre 4 carreaux, le jaune 6 : le jaune gagne.'],
            ['Une carte rectangulaire mesure 5 cm sur 3 cm. Quelle est son aire ?', ['15 cm²', '16 cm²', '8 cm²', '15 cm'], 0, '5 × 3 = 15 cm². Une aire s’écrit en cm², pas en cm.'],
            ['Un rectangle de 5 sur 1 et un carré de 3 sur 3 ont le même périmètre, donc la même aire.', ['Vrai', 'Faux'], 1, 'Les périmètres valent 12 tous les deux, mais les aires sont 5 et 9.'],
            ['Combien de carreaux faut-il ajouter pour colorier toute la grille ?\n% grille 4x3 : a1-d2', ['4', '8', '12', '3'], 0, 'La grille en compte 4 × 3 = 12. Il y en a 8 de coloriés : 12 − 8 = 4.'],
            ['Un couloir est carrelé avec 6 rangées de 4 carreaux. Combien de carreaux y a-t-il ?', ['24', '10', '20', '64'], 0, '6 × 4 = 24 carreaux.'],
            ['Chaque carreau mesure 1 cm². Quelle est l’aire coloriée ?\n% grille 6x4 : a1-b4 e2-f3', ['12 cm²', '8 cm²', '4 cm²', '24 cm²'], 0, 'À gauche 2 × 4 = 8, à droite 2 × 2 = 4 : 8 + 4 = 12 cm².'],
            ['Une figure en L est faite d’un rectangle de 4 cm sur 2 cm et d’un carré de 2 cm de côté. Quelle est son aire ?', ['12 cm²', '10 cm²', '8 cm²', '16 cm²'], 0, 'Rectangle : 4 × 2 = 8. Carré : 2 × 2 = 4. Total : 12 cm².'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les angles',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Droit, aigu, obtus : un livre plus ou moins ouvert.',
            retenir: [
              'Un angle droit est comme le coin d’une feuille.',
              'Un angle aigu est plus petit qu’un angle droit.',
              'Un angle obtus est plus grand qu’un angle droit.',
            ],
            image: 'an open book standing on a table with its two covers forming a wide angle, on a white background',
          },
          lecon: {
            titre: 'Ouvert comment ?',
            cours: `Quand Awa ouvre son livre de maths, les deux pages forment un angle. Plus elle l’ouvre, plus l’angle devient grand. Comment les ranger ?

## Les parties d’un angle
Un **angle** est formé par deux côtés qui partent du même point, le **sommet**.

## Trois sortes d’angles
Pour comparer, on utilise le coin d’une feuille ou une **équerre** : c’est un angle droit.
- l’angle **droit** est exactement comme le coin d’une feuille ;
- l’angle **aigu** est plus petit qu’un angle droit ;
- l’angle **obtus** est plus grand qu’un angle droit.

% angle 40 ; 90 ; 130

Ici, A est aigu, B est droit et C est obtus.

## Vérifier avec l’équerre
On pose le coin de l’équerre dans l’angle. S’il rentre pile, l’angle est droit. S’il reste de la place, l’angle est obtus. S’il dépasse, l’angle est aigu.

% forme triangle rectangle

Ce triangle a un angle droit, marqué par un petit carré.

!> Un angle ne devient pas plus grand parce que ses côtés sont plus longs : seule l’ouverture compte.

> Droit comme le coin d’une feuille, aigu plus petit, obtus plus grand.`,
          },
          questions: [
            ['Quel angle ressemble au coin d’une feuille de papier ?', ['L’angle droit', 'L’angle aigu', 'L’angle obtus', 'Le sommet'], 0, 'Le coin d’une feuille est un angle droit.'],
            ['Quel est cet angle ?\n% angle 40', ['Aigu', 'Droit', 'Obtus', 'Rectangle'], 0, 'Il est plus petit que le coin d’une feuille : il est aigu.'],
            ['On vérifie un angle droit avec une équerre.', ['Vrai', 'Faux'], 0, 'Le coin de l’équerre est un angle droit : il rentre pile.'],
            ['Quel est cet angle ?\n% angle 130', ['Obtus', 'Aigu', 'Droit', 'Rectangle'], 0, 'Il est plus ouvert que le coin d’une feuille : il est obtus.'],
            ['Un angle plus petit qu’un angle droit est un angle ___.', ['aigu', 'obtus', 'droit', 'rectangle'], 0, 'Plus petit que le droit : c’est un angle aigu.', 'cm1-angle-aigu'],
            ['Quels angles sont plus grands que l’angle droit ?\n% angle 40 ; 90 ; 130', ['C seulement', 'A seulement', 'B seulement', 'B et C'], 0, 'A est aigu, B est droit (pas plus grand), C est obtus : seulement C.'],
            ['Lina ouvre très peu son compas. L’angle entre les branches est plus petit que le coin d’une feuille. Il est…', ['aigu', 'obtus', 'droit', 'rectangle'], 0, 'Plus petit que l’angle droit : aigu.'],
            ['Un angle obtus est plus petit qu’un angle droit.', ['Vrai', 'Faux'], 1, 'Un angle obtus est plus grand qu’un angle droit.'],
            ['Combien d’angles droits a ce rectangle ?\n% forme rectangle nu', ['4', '2', '1', '0'], 0, 'Un rectangle a quatre angles droits, un à chaque coin.'],
            ['Combien d’angles aigus a ce triangle ?\n% forme triangle nu', ['3', '2', '1', '0'], 0, 'Aucun angle ne dépasse le coin d’une équerre : les trois sont aigus.'],
            ['Quels angles a ce losange ?\n% forme losange nu', ['Deux aigus, deux obtus', 'Quatre angles droits', 'Quatre angles aigus', 'Quatre angles obtus'], 0, 'Aux sommets gauche et droit, l’angle est aigu. En haut et en bas, il est obtus.'],
            ['À 3 heures pile, les aiguilles d’une horloge forment un angle…', ['droit', 'aigu', 'obtus', 'rectangle'], 0, 'À 3 h, la petite aiguille est sur le 3 et la grande sur le 12 : angle droit.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les durées',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Un film de 1 h 45 : à quelle heure finit-il ?',
            retenir: [
              '1 h = 60 min et 1 min = 60 s.',
              'Pour une durée, j’avance jusqu’à l’heure pile, puis je continue.',
              '70 minutes font 1 h 10 : jamais plus de 59 minutes.',
            ],
            image: 'a round alarm clock with two bells on top, showing half past three, on a white background',
          },
          lecon: {
            titre: 'Heures, minutes et secondes',
            cours: `Le film préféré d’Inès commence à 14 h 30 et dure 1 h 45. À quelle heure finit-il ? Pour répondre, il faut savoir calculer avec les durées.

## Les unités de temps
| Unité | Valeur |
| 1 heure | 60 minutes |
| 1 minute | 60 secondes |
| 1 jour | 24 heures |

## Lire l’heure
La petite aiguille donne les heures, la grande donne les minutes.

% horloge 3:30 ; 10:05

L’horloge A indique 3 h 30. L’horloge B indique 10 h 05.

## Calculer une durée
On avance par étapes, en passant par l’heure pile.

~ 14 h 30 → 15 h → 16 h → 16 h 15

% horloge 14:30 ; 16:15

De 14 h 30 à 15 h, il y a 30 min. De 15 h à 16 h, 1 h. De 16 h à 16 h 15, 15 min. Le film dure bien 1 h 45.

!> 1 h 50 + 20 min ne fait pas 1 h 70 : 70 min, c’est 1 h 10 min, donc le total est 2 h 10 min.

> 60 minutes font une heure. Pour une durée, j’avance jusqu’à l’heure pile, puis je continue.`,
          },
          questions: [
            ['Combien de minutes y a-t-il dans une heure ?', ['60', '100', '24', '30'], 0, 'Une heure = 60 minutes.'],
            ['Quelle heure indique cette horloge ?\n% horloge 3:30', ['3 h 30', '6 h 15', '3 h 06', '4 h 30'], 0, 'La petite aiguille est après le 3, la grande est sur le 6 : 30 minutes.'],
            ['Une minute dure 60 secondes.', ['Vrai', 'Faux'], 0, '1 minute = 60 secondes, comme 1 heure = 60 minutes.'],
            ['Un film commence à 14 h et dure 2 h. À quelle heure finit-il ?', ['16 h', '12 h', '14 h 02', '15 h'], 0, '14 h + 2 h = 16 h.'],
            ['Quelle heure est-il ?\n% horloge 10:05', ['10 h 05', '10 h 01', '1 h 10', '10 h 50'], 0, 'La grande aiguille est sur le 1 : 5 minutes. Il est 10 h 05.'],
            ['Combien de minutes font 2 heures ?', ['120 min', '200 min', '90 min', '62 min'], 0, '2 × 60 = 120 minutes.'],
            ['Un film commence à 14 h 30 et dure 1 h 45. À quelle heure finit-il ?', ['16 h 15', '15 h 75', '16 h 05', '15 h 45'], 0, '14 h 30 + 1 h = 15 h 30, puis + 45 min = 16 h 15.'],
            ['1 h 30 min, c’est 130 minutes.', ['Vrai', 'Faux'], 1, '1 h = 60 min, donc 1 h 30 = 60 + 30 = 90 minutes.'],
            ['Un match commence à l’heure de l’horloge A et finit à celle de l’horloge B. Combien dure-t-il ?\n% horloge 4:15 ; 5:45', ['1 h 30', '1 h 15', '1 h 45', '2 h 30'], 0, 'De 4 h 15 à 5 h 15, 1 h. De 5 h 15 à 5 h 45, 30 min : 1 h 30.'],
            ['Un train part à 8 h 50 et arrive à 10 h 20. Combien dure le trajet ?', ['1 h 30', '1 h 70', '2 h 30', '1 h 10'], 0, '8 h 50 → 9 h : 10 min. 9 h → 10 h 20 : 1 h 20. Total : 1 h 30.'],
            ['Une chanson dure 3 minutes. Combien de secondes cela fait-il ?', ['180 s', '300 s', '63 s', '90 s'], 0, '3 × 60 = 180 secondes.'],
            ['Un film dure 2 h et finit à l’heure de l’horloge. À quelle heure a-t-il commencé ?\n% horloge 9:40', ['7 h 40', '11 h 40', '7 h 20', '9 h 38'], 0, 'On recule de 2 h : 9 h 40 − 2 h = 7 h 40.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Perpendiculaires et parallèles',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Rails qui ne se touchent jamais, rues qui se croisent.',
            retenir: [
              'Des droites perpendiculaires se coupent à angle droit.',
              'Des droites parallèles ne se coupent jamais.',
              'Des droites sécantes se croisent en un point.',
            ],
            image: 'two parallel train tracks seen from above with a small road crossing them, on a white background',
          },
          lecon: {
            titre: 'Se croiser ou jamais',
            cours: `Dans le quartier de Yanis, les rails du tramway ne se rejoignent jamais. Et au carrefour, deux rues se croisent en formant un coin bien droit. En géométrie, ces lignes ont des noms.

## Les droites perpendiculaires
Deux droites sont **perpendiculaires** quand elles se coupent en formant un angle droit. On le vérifie avec l’équerre.

% droites perpendiculaires

Le petit carré marque l’angle droit.

## Les droites parallèles
Deux droites sont **parallèles** quand elles gardent toujours le même écartement : elles ne se coupent jamais.

% droites parallèles

## Les droites sécantes
Deux droites qui se coupent sont **sécantes**. Si l’angle est droit, elles sont aussi perpendiculaires.

% droites sécantes

!> Deux droites qui ne se touchent pas sur le dessin ne sont pas forcément parallèles : prolonge-les, elles peuvent se couper plus loin.

> Perpendiculaires : angle droit. Parallèles : jamais de croisement. Sécantes : elles se coupent.`,
          },
          questions: [
            ['Quel instrument permet de vérifier que deux droites sont perpendiculaires ?', ['L’équerre', 'Le compas', 'La règle', 'Le calque'], 0, 'Le coin de l’équerre est un angle droit : on le pose au croisement.'],
            ['Comment sont ces droites ?\n% droites parallèles', ['Parallèles', 'Perpendiculaires', 'Sécantes', 'Confondues'], 0, 'Elles gardent le même écartement et ne se coupent jamais.'],
            ['Deux droites parallèles ne se coupent jamais.', ['Vrai', 'Faux'], 0, 'Elles gardent le même écartement, même si on les prolonge.'],
            ['Combien d’angles droits forment ces droites en se croisant ?\n% droites perpendiculaires', ['4', '1', '2', '0'], 0, 'En se croisant à angle droit, elles forment 4 angles droits.'],
            ['Comment sont ces droites ?\n% droites sécantes', ['Sécantes', 'Parallèles', 'Perpendiculaires', 'Confondues'], 0, 'Elles se coupent, mais pas à angle droit : elles sont sécantes.'],
            ['Sur une voie ferrée, les deux rails sont…', ['parallèles', 'perpendiculaires', 'sécants', 'confondus'], 0, 'Les rails gardent toujours le même écartement : ils sont parallèles.'],
            ['Un carré a quatre angles droits. Deux côtés qui se touchent sont…', ['perpendiculaires', 'parallèles', 'confondus', 'de longueur différente'], 0, 'Deux côtés qui se touchent forment un angle droit : ils sont perpendiculaires.'],
            ['Deux droites qui ne se touchent pas sur le dessin sont toujours parallèles.', ['Vrai', 'Faux'], 1, 'Il faut les prolonger : elles peuvent se couper plus loin.'],
            ['Combien de paires de côtés parallèles a ce rectangle ?\n% forme rectangle nu', ['2', '4', '1', '0'], 0, 'Les côtés opposés sont parallèles : 2 paires.'],
            ['Combien de paires de côtés parallèles a ce trapèze ?\n% forme trapèze nu', ['1', '2', '0', '4'], 0, 'Seuls le haut et le bas sont parallèles : une paire.'],
            ['La droite d1 est perpendiculaire à la droite d. La droite d2 aussi. Que dire de d1 et d2 ?', ['Elles sont parallèles', 'Elles sont perpendiculaires', 'Elles sont sécantes', 'On ne peut pas savoir'], 0, 'Deux droites perpendiculaires à la même droite sont parallèles.'],
            ['Quelles droites sont perpendiculaires ?\n% droites parallèles ; perpendiculaires ; sécantes', ['B', 'A', 'C', 'B et C'], 0, 'A est parallèle, B montre un angle droit, C se croise sans angle droit.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le cercle',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Un piquet, une corde : le cercle se trace tout seul.',
            retenir: [
              'Tous les points d’un cercle sont à la même distance du centre.',
              'Le rayon va du centre au cercle.',
              'Le diamètre vaut deux rayons : diamètre = rayon × 2.',
            ],
            image: 'a compass with a pencil drawing a perfect circle on white paper',
          },
          lecon: {
            titre: 'Centre, rayon, diamètre',
            cours: `Sami plante un piquet dans le sable, attache une corde et tourne autour en la tendant : il trace un cercle ! Tous les points du cercle sont à la même distance du piquet.

## Le centre et le rayon
Le piquet, c’est le **centre**. La corde tendue, du centre à un point du cercle, c’est le **rayon**.

% forme cercle : rayon 3 cm

## Le diamètre
Le **diamètre** va d’un bord à l’autre du cercle en passant par le centre. Il mesure deux rayons.

% forme cercle : diamètre 6 cm

= diamètre = rayon × 2

## Tracer avec le compas
On pique la pointe sur le centre. On écarte le compas de la longueur du rayon, puis on tourne.

!> Si le rayon est 4 cm, le compas s’écarte de 4 cm, pas de 8 cm.

> Le rayon part du centre. Le diamètre est deux fois plus long que le rayon.`,
          },
          questions: [
            ['Comment s’appelle le segment rouge qui part du centre ?\n% forme cercle : rayon 3 cm', ['Le rayon', 'Le diamètre', 'Le centre', 'Le cercle'], 0, 'Un segment du centre à un point du cercle est un rayon.'],
            ['Quel est le diamètre de ce cercle ?\n% forme cercle : rayon 3 cm', ['6 cm', '3 cm', '9 cm', '1,5 cm'], 0, 'Le diamètre vaut deux rayons : 3 × 2 = 6 cm.'],
            ['Tous les points d’un cercle sont à la même distance du centre.', ['Vrai', 'Faux'], 0, 'C’est ce qui fait un cercle : cette distance est le rayon.'],
            ['Le diamètre d’un cercle mesure 10 cm. Combien mesure son rayon ?', ['5 cm', '20 cm', '10 cm', '2 cm'], 0, 'Le rayon est la moitié du diamètre : 10 ÷ 2 = 5 cm.'],
            ['Quel instrument sert à tracer un cercle ?', ['Le compas', 'L’équerre', 'La règle', 'Le rapporteur'], 0, 'On pique la pointe du compas sur le centre et on tourne.'],
            ['Quel est le rayon de ce cercle ?\n% forme cercle : diamètre 8 cm', ['4 cm', '8 cm', '16 cm', '2 cm'], 0, 'Le rayon est la moitié du diamètre : 8 ÷ 2 = 4 cm.'],
            ['Pour tracer un cercle de rayon 4 cm, de combien écarte-t-on le compas ?', ['4 cm', '8 cm', '2 cm', '16 cm'], 0, 'L’écartement du compas est égal au rayon : 4 cm.'],
            ['Dans un cercle, le rayon est le double du diamètre.', ['Vrai', 'Faux'], 1, 'C’est l’inverse : le diamètre est le double du rayon.'],
            ['Lina trace un cercle de diamètre 12 cm. De combien écarte-t-elle son compas ?', ['6 cm', '12 cm', '24 cm', '3 cm'], 0, 'Le rayon est 12 ÷ 2 = 6 cm : c’est l’écartement du compas.'],
            ['Un petit cercle de rayon 2 cm et un grand de rayon 5 cm ont le même centre. Quel est l’écart entre eux ?', ['3 cm', '7 cm', '10 cm', '2 cm'], 0, 'On compare les rayons : 5 − 2 = 3 cm.'],
            ['Sami plante un piquet et tend une corde de 3 m. Il tourne autour. Quel est le diamètre du cercle tracé ?', ['6 m', '3 m', '9 m', '1,5 m'], 0, 'La corde est un rayon de 3 m. Le diamètre vaut 3 × 2 = 6 m.'],
            ['Un grand cercle a un rayon deux fois plus grand que ce petit cercle. Quel est le diamètre du grand ?\n% forme cercle : diamètre 8 cm', ['16 cm', '8 cm', '4 cm', '32 cm'], 0, 'Petit rayon : 4 cm. Grand rayon : 8 cm. Grand diamètre : 16 cm.'],
          ],
        },
      ],
    },
  ],
}
