// Mathématiques — CM1, lot A : les nombres entiers et les fractions (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Au CM1 : nombres jusqu’à 999 999, fractions
// de dénominateur au plus 20, critères de divisibilité par 2, 5 et 10 seulement.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm1-a.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM1 (A)',

  motif: 'Le primaire, lot CM1 : nombres entiers jusqu’à 999 999, multiples et diviseurs, fractions.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 999 999',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Des milliers de places : comment lire un grand nombre ?',
            retenir: [
              'Un nombre se lit par tranches de trois chiffres : milliers, puis unités.',
              'La valeur d’un chiffre dépend de sa place : le 5 de 45 328 vaut 5 000.',
              '10 unités font une dizaine, 10 dizaines une centaine, 10 centaines un millier.',
            ],
            image: 'a small toy stadium with rows of tiny colorful seats, on a white background',
          },
          lecon: {
            titre: 'Lire et écrire les grands nombres',
            cours: `Le stade de la ville a **45 328** places. Comment lire ce nombre sans se tromper ? On le coupe en tranches de trois chiffres.

## Les deux tranches
La tranche de gauche compte les **milliers**. Celle de droite compte les **unités**.

% numeration 45 328

On lit : quarante-cinq mille trois cent vingt-huit.

## La valeur d’un chiffre
Un chiffre ne vaut pas toujours la même chose : sa valeur dépend de sa **place**. Dans 45 328, le 5 est au rang des **unités de mille** : il vaut **5 000**.

!> 3 000 n’est pas 300 : si tu oublies un zéro, le nombre est dix fois trop petit !

## Dix fois plus grand
Chaque rang vaut **dix fois** le rang d’à côté. Dix centaines font un millier.

% blocs 1342

Ici : 1 millier, 3 centaines, 4 dizaines et 2 unités.

## Décomposer
= 45 328 = 40 000 + 5 000 + 300 + 20 + 8

> Je coupe en tranches de trois chiffres. Je regarde la place de chaque chiffre pour trouver sa valeur.`,
          },
          questions: [
            ['Quel est le chiffre des centaines dans 45 328 ?', ['3', '2', '5', '8'], 0, 'Dans 45 328, les centaines sont 3 : 45 mille, 3 centaines, 2 dizaines, 8 unités.'],
            ['Quel nombre est représenté ?\n% blocs 1205', ['1 205', '1 025', '125', '12 005'], 0, '1 millier, 2 centaines, 0 dizaine, 5 unités : 1 205.'],
            ['45 328 = 40 000 + 5 000 + 300 + 20 + 8', ['Vrai', 'Faux'], 0, '40 000 + 5 000 = 45 000, puis 300, 20 et 8 : 45 328.'],
            ['Quel nombre est au point A ?\n% droite 0 50000 10000 : 30000=A', ['30 000', '3 000', '300 000', '13 000'], 0, 'Chaque pas vaut 10 000. A est au 3e pas : 30 000.'],
            ['Quel nombre vient juste après 29 999 ?', ['30 000', '39 000', '29 100', '30 001'], 0, '29 999 + 1 = 30 000.'],
            ['Quelle est la valeur du chiffre 6 dans 36 410 ?', ['6 000', '600', '60 000', '6'], 0, 'Le 6 est au rang des milliers : il vaut 6 000.'],
            ['Quel nombre est écrit : 4 centaines de mille, 3 milliers et 8 dizaines ?', ['403 080', '43 080', '4 308', '430 800'], 0, '400 000 + 3 000 + 80 = 403 080.'],
            ['Comment s’écrit « trois cent mille quarante » ?', ['300 040', '3 040', '30 040', '300 400'], 0, '300 000 + 40 = 300 040.'],
            ['Dans 507 214, le chiffre 5 vaut 5 000.', ['Vrai', 'Faux'], 1, 'Le 5 est aux centaines de mille : il vaut 500 000.'],
            ['Quel est le chiffre des dizaines de mille ?\n% numeration 507 214', ['0', '5', '7', '2'], 0, 'Dans 507 214, après le 5 vient le 0 : zéro dizaine de mille.'],
            ['Quel calcul donne 57 029 ?', ['5 × 10 000 + 7 × 1 000 + 2 × 10 + 9', '5 × 1 000 + 7 × 100 + 2 × 10 + 9', '5 × 10 000 + 7 × 100 + 2 × 10 + 9', '5 × 10 000 + 7 × 1 000 + 2 × 100 + 9'], 0, '50 000 + 7 000 + 20 + 9 = 57 029.'],
            ['Quel est le chiffre des milliers ?\n% numeration 45 328', ['5', '4', '3', '8'], 0, 'Dans 45 328, les milliers sont 5 : le 4 compte les dizaines de mille.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer, encadrer, ranger',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Quel stade est le plus grand ? On compare, on range.',
            retenir: [
              'Plus de chiffres, plus grand. Sinon, on compare chiffre à chiffre, de gauche à droite.',
              'Croissant : du plus petit au plus grand. Décroissant : l’inverse.',
              'Encadrer 4 628 : 4 000 < 4 628 < 5 000.',
            ],
            image: 'three wooden blocks of different heights lined up from smallest to tallest, on a white background',
          },
          lecon: {
            titre: 'Du plus petit au plus grand',
            cours: `Trois stades ont 9 876, 45 328 et 45 700 places. Lequel est le plus grand ? Il faut les comparer !

## Comparer
Un nombre avec **plus de chiffres** est plus grand : 45 328 > 9 876.
Avec le **même nombre de chiffres**, on compare de gauche à droite, au premier chiffre différent.

= 45 328 < 45 700 (3 centaines < 7 centaines)

Les signes : **<** veut dire « plus petit que », **>** veut dire « plus grand que ».

## Ranger
**Croissant** : du plus petit au plus grand. **Décroissant** : du plus grand au plus petit.

% droite 0 50000 10000 : 9876=A 45328=B

## Encadrer
**Encadrer** un nombre, c’est le coincer entre deux nombres ronds qui se suivent.

= 45 000 < 45 328 < 46 000

% droite 45000 46000 100 : 45328=A

!> Un nombre à 5 chiffres est toujours plus grand qu’un nombre à 4 chiffres : pas besoin de regarder la suite.

> Je compte les chiffres. S’ils sont égaux, je compare de gauche à droite.`,
          },
          questions: [
            ['Quel signe convient : 4 520 … 4 502 ?', ['>', '<', '=', '≠'], 0, 'Centaines et dizaines : 52 > 50. Donc 4 520 > 4 502.'],
            ['Quel point représente le plus petit nombre ?\n% droite 0 50000 10000 : 8000=A 28000=B 45000=C 12000=D', ['A', 'B', 'C', 'D'], 0, 'Plus un point est près de 0, plus le nombre est petit : A (8 000).'],
            ['9 876 est plus petit que 12 345.', ['Vrai', 'Faux'], 0, '9 876 a 4 chiffres, 12 345 en a 5 : il est plus grand.'],
            ['Range du plus petit au plus grand : 3 050, 350, 30 500, 3 005.', ['350 ; 3 005 ; 3 050 ; 30 500', '30 500 ; 3 050 ; 3 005 ; 350', '350 ; 3 050 ; 3 005 ; 30 500', '3 005 ; 350 ; 3 050 ; 30 500'], 0, '350 a 3 chiffres. Puis 3 005 < 3 050. Enfin 30 500.'],
            ['Entre quels milliers consécutifs se trouve 4 628 ?', ['4 000 et 5 000', '4 600 et 4 700', '3 000 et 4 000', '5 000 et 6 000'], 0, '4 628 est entre 4 000 et 5 000.'],
            ['Quel nombre est au point A ?\n% droite 0 50000 10000 : 30000=A', ['30 000', '3 000', '300 000', '13 000'], 0, 'Chaque pas vaut 10 000 : A est à 3 pas, soit 30 000.'],
            ['Quel nombre est compris entre 45 000 et 46 000 ?', ['45 328', '46 328', '44 999', '54 500'], 0, '45 000 < 45 328 < 46 000.'],
            ['Le plus petit nombre à six chiffres est ___.', ['100 000', '99 999', '999 999', '10 000'], 0, 'Après 99 999, on arrive à 100 000 : six chiffres.', 'cm1-plus-petit-six-chiffres'],
            ['78 090 est plus petit que 7 899.', ['Vrai', 'Faux'], 1, '78 090 a 5 chiffres, 7 899 en a 4 : 78 090 > 7 899.'],
            ['Quel nombre est au point A ?\n% droite 45000 46000 100 : 45300=A', ['45 300', '45 030', '45 003', '46 300'], 0, 'Chaque pas vaut 100. A est au 3e pas après 45 000 : 45 300.'],
            ['Un stade a 38 450 places, un autre 83 450. Lequel est le plus grand ?', ['Le second', 'Le premier', 'Les deux autant', 'On ne sait pas'], 0, '83 450 > 38 450 : les dizaines de mille 8 > 3.'],
            ['Quel nombre est au point C ?\n% droite 0 5000 500 : 3500=C', ['3 500', '3 050', '350', '5 300'], 0, 'Chaque pas vaut 500. C est au 7e pas : 3 500.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Multiples et diviseurs',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Des billes en rangées égales : multiples et diviseurs.',
            retenir: [
              'Un multiple de 6 est dans la table de 6 : 6, 12, 18, 24…',
              'Si 24 = 6 × 4, alors 6 et 4 sont des diviseurs de 24.',
              'Multiple de 2 : fini par 0, 2, 4, 6, 8. De 5 : par 0 ou 5. De 10 : par 0.',
            ],
            image: 'twelve colorful marbles arranged in three neat rows of four, on a white background',
          },
          lecon: {
            titre: 'Les tables et les rangées',
            cours: `Malo range 24 billes en 3 rangées de 8. Il peut aussi faire 4 rangées de 6. Pourquoi ça marche ?

## Les multiples
Un **multiple** de 8 se trouve dans la table de 8 : 8, 16, 24, 32…

% objets bille 3x8

24 est un multiple de 8, car 24 = 8 × 3.

## Les diviseurs
Si 24 se range **sans reste** en rangées de 6, on dit que 6 est un **diviseur** de 24.

= 24 = 6 × 4

Donc 6 et 4 sont des diviseurs de 24.

## Les critères
Pour 2, 5 et 10, on regarde le **dernier chiffre**.
| Nombre | Il est multiple si le dernier chiffre est |
| 2 | 0, 2, 4, 6 ou 8 |
| 5 | 0 ou 5 |
| 10 | 0 |

% droite 0 20 1 nombres : 10=A 15=B

!> 6 est un multiple de 3, mais 3 est un diviseur de 6. Ne mélange pas les deux !

> Un multiple se trouve dans la table. Un diviseur entre pile dans le nombre.`,
          },
          questions: [
            ['Quel nombre est un multiple de 5 ?', ['35', '52', '43', '28'], 0, '35 finit par 5 : c’est un multiple de 5 (5 × 7).'],
            ['Quel nombre est un multiple de 10 ?', ['70', '75', '17', '107'], 0, 'Un multiple de 10 finit par 0 : 70.'],
            ['24 est un multiple de 6.', ['Vrai', 'Faux'], 0, '6 × 4 = 24. Donc 24 est dans la table de 6.'],
            ['Combien y a-t-il de billes ?\n% objets bille 3x8', ['24', '11', '38', '21'], 0, '3 rangées de 8 : 3 × 8 = 24.'],
            ['Quel nombre est un multiple de 2 ?', ['148', '235', '107', '91'], 0, '148 finit par 8 : c’est un nombre pair, multiple de 2.'],
            ['Ces 12 billes se partagent en groupes égaux. Quel nombre est un diviseur de 12 ?\n% objets bille 12', ['3', '5', '7', '8'], 0, '12 = 3 × 4 : 3 est un diviseur de 12. 5, 7 et 8 ne conviennent pas.'],
            ['Léo a 36 images. Il fait des piles de 9. Reste-t-il des images ?', ['Non, 36 = 9 × 4', 'Oui, il en reste 1', 'Oui, il en reste 2', 'Oui, il en reste 3'], 0, '9 × 4 = 36 : toutes les images sont rangées.'],
            ['Quel nombre est à la fois multiple de 2 et de 5 ?', ['40', '25', '12', '35'], 0, '40 finit par 0 : il est multiple de 2 et de 5.'],
            ['7 est un multiple de 21.', ['Vrai', 'Faux'], 1, '21 = 7 × 3. C’est 21 le multiple de 7, et 7 est un diviseur de 21.'],
            ['Quel point est un multiple de 5 ?\n% droite 0 20 1 nombres : 8=A 12=B 15=C 17=D', ['C', 'A', 'B', 'D'], 0, '15 = 5 × 3. C’est le point C.'],
            ['Quel nombre n’est PAS un diviseur de 20 ?', ['6', '4', '5', '10'], 0, '20 ÷ 6 ne tombe pas juste. 4, 5 et 10 divisent 20.'],
            ['Combien y a-t-il de pommes ?\n% objets pomme 4x5', ['20', '9', '45', '25'], 0, '4 rangées de 5 pommes : 4 × 5 = 20.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les fractions plus grandes que 1',
          axe: 'Fractions',
          fiche: {
            accroche: 'Plus d’une pizza ? Oui, avec des fractions !',
            retenir: [
              'Si le numérateur dépasse le dénominateur, la fraction est plus grande que 1.',
              '11/8 = 8/8 + 3/8 = 1 + 3/8.',
              '2 + 1/3 = 6/3 + 1/3 = 7/3.',
            ],
            image: 'a whole round pizza next to a pizza with three eighths of it, cut in eight slices, on a white background',
          },
          lecon: {
            titre: 'Plus d’une pizza',
            cours: `Une pizza est coupée en 8 parts égales. Awa mange 11 parts ! Une pizza n’en a que 8 : il en faut donc une deuxième.

## Une fraction plus grande que 1
Le **dénominateur** (en bas) dit en combien de parts on coupe. Le **numérateur** (en haut) dit combien on en prend.

% fraction disque 11/8 légende

Ici, 11 est plus grand que 8 : la fraction est plus grande que 1.

## Un entier plus une fraction
Une pizza entière, c’est 8/8.

= 11/8 = 8/8 + 3/8 = 1 + 3/8

## Dans l’autre sens
Pour écrire 2 + 1/3 en une seule fraction, on change 2 en tiers.

= 2 + 1/3 = 6/3 + 1/3 = 7/3

!> 2 + 1/3 ne fait pas 3/3 : l’entier 2 vaut 6 tiers !

## Encadrer
11/8 est entre 1 (8/8) et 2 (16/8).

% droite 0 3 1/4 : 7/4=A

> Pour une fraction plus grande que 1, je cherche combien de fois le dénominateur y entre.`,
          },
          questions: [
            ['Quelle fraction est coloriée ?\n% fraction barre 5/8', ['5/8', '3/8', '8/5', '5/3'], 0, '5 parts coloriées sur 8 parts égales : 5/8.'],
            ['Quelle fraction est égale à 1 ?', ['6/6', '1/6', '6/1', '5/6'], 0, 'Six sixièmes font un tout : 6/6 = 1.'],
            ['9/4 est plus grand que 1.', ['Vrai', 'Faux'], 0, '9 est plus grand que 4 : on a plus qu’un tout.'],
            ['Quelle fraction est coloriée ?\n% fraction disque 7/6', ['7/6', '6/7', '1/6', '7/12'], 0, 'Un disque entier (6/6), puis encore 1 sixième : 7/6.'],
            ['Combien de quarts y a-t-il dans 3 entiers ?', ['12', '7', '3', '34'], 0, '1 entier = 4 quarts. 3 × 4 = 12.'],
            ['Comment lit-on 7/3 ?', ['sept tiers', 'trois septièmes', 'sept trois', 'trois sept'], 0, 'Le numérateur se lit d’abord : sept. Le dénominateur 3 se lit « tiers ».'],
            ['Léo boit 9 quarts de litre de jus. Cela fait :', ['2 L et 1/4 L', '9 L et 1/4 L', '4 L et 1/2 L', '2 L et 1/9 L'], 0, '8 quarts font 2 L. Il reste 1 quart : 9/4 = 2 + 1/4.'],
            ['Quelle fraction est égale à 2 + 3/5 ?', ['13/5', '5/5', '23/5', '6/5'], 0, '2 = 10/5. Donc 2 + 3/5 = 10/5 + 3/5 = 13/5.'],
            ['10/3 est entre 2 et 3.', ['Vrai', 'Faux'], 1, '9/3 = 3 et 12/3 = 4. Donc 10/3 est entre 3 et 4.'],
            ['Quelle fraction est au point A ?\n% droite 0 3 1/4 : 9/4=A', ['9/4', '9/3', '4/9', '2/4'], 0, 'Chaque pas vaut 1/4. A est au 9e pas : 9/4.'],
            ['Entre quels entiers se trouve 25/8 ?', ['3 et 4', '2 et 3', '25 et 26', '8 et 9'], 0, '24/8 = 3 et 32/8 = 4. Donc 25/8 est entre 3 et 4.'],
            ['Quelle fraction est coloriée ?\n% fraction disque 9/4', ['9/4', '4/9', '5/4', '2/4'], 0, 'Deux disques entiers (8/4), puis 1 quart de plus : 9/4.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Sur la demi-droite graduée',
          axe: 'Fractions',
          fiche: {
            accroche: 'Les fractions aussi ont leur place sur une règle.',
            retenir: [
              'Je compte les espaces entre les traits, pas les traits.',
              'Si le pas vaut 1/4, il faut 4 pas pour aller de 0 à 1.',
              '1 + 3/4 se place au 7e pas, car 1 + 3/4 = 7/4.',
            ],
            image: 'a long wooden ruler with a small red arrow pointing at one mark, on a white background',
          },
          lecon: {
            titre: 'Une règle pour les fractions',
            cours: `Pour la course, Inès trace une piste. Au départ, il y a 0. Un mètre plus loin, 1. Entre les deux, elle fait quatre pas égaux.

## La demi-droite graduée
Une **demi-droite graduée** commence à 0 et se continue sans fin. Les traits sont régulièrement espacés.

## Lire le pas
Entre 0 et 1, il y a 4 espaces égaux : chaque pas vaut **1/4**.

% droite 0 2 1/4 : 3/4=A 5/4=B

On compte : 3 pas pour A, donc **3/4**. 5 pas pour B, donc **5/4**.

!> On compte les espaces entre les traits, pas les traits. Le premier trait, c’est 0 !

## Entier plus fraction
Un point après 1 peut s’écrire en deux morceaux.

= 5/4 = 1 + 1/4

## Placer une fraction
Pour placer 7/4, on avance de 7 pas d’un quart.

% droite 1 2 1/5 : 7/5=A

Ici, chaque pas vaut 1/5 : le point A est au 2e pas après 1.

> Je regarde le pas. Je compte les espaces depuis 0. Cela me donne le numérateur.`,
          },
          questions: [
            ['Chaque pas vaut 1/4. Combien de pas faut-il pour aller de 0 à 1 ?', ['4', '1', '2', '8'], 0, 'Quatre quarts font un tout : il faut 4 pas.'],
            ['Quelle fraction est au point A ?\n% droite 0 2 1/3 : 2/3=A', ['2/3', '3/2', '1/3', '2/2'], 0, 'Chaque pas vaut 1/3. A est au 2e pas : 2/3.'],
            ['Sur une droite graduée en demis, 3/2 est entre 1 et 2.', ['Vrai', 'Faux'], 0, '2/2 = 1 et 4/2 = 2. Donc 3/2 est entre les deux.'],
            ['Où est 1 sur une droite graduée en cinquièmes ?', ['5/5', '1/5', '4/5', '6/5'], 0, 'Cinq cinquièmes font un tout : 1 = 5/5.'],
            ['Quelle fraction est au point B ?\n% droite 0 3 1/2 : 5/2=B', ['5/2', '2/5', '3/2', '5/3'], 0, 'Chaque pas vaut 1/2. B est au 5e pas : 5/2.'],
            ['Sur une droite en sixièmes, quelle fraction vient juste après 5/6 ?', ['6/6', '4/6', '7/6', '5/7'], 0, 'Le pas suivant ajoute 1/6 : 5/6 + 1/6 = 6/6.'],
            ['Quelle fraction est au point A ?\n% droite 1 2 1/5 : 7/5=A', ['7/5', '2/5', '5/7', '1/5'], 0, 'Chaque pas vaut 1/5. 1 = 5/5, puis 6/5, puis 7/5 : A est à 7/5.'],
            ['Quelle fraction est égale à 1 + 3/4 ?', ['7/4', '13/4', '4/3', '3/4'], 0, '1 = 4/4. Donc 1 + 3/4 = 4/4 + 3/4 = 7/4.'],
            ['Sur une droite en tiers, 4/3 est avant 1.', ['Vrai', 'Faux'], 1, '3/3 = 1. Donc 4/3 est après 1.'],
            ['Quel point est à 5/4 ?\n% droite 0 2 1/4 : 3/4=A 5/4=B 7/4=C 1/4=D', ['B', 'A', 'C', 'D'], 0, 'Le pas vaut 1/4. 5/4 est au 5e pas : c’est B.'],
            ['Sur une droite graduée en dixièmes, combien de pas faut-il de 0 à 2 ?', ['20', '2', '10', '12'], 0, '1 entier = 10 dixièmes. Donc 2 entiers = 20 pas.'],
            ['Quelle fraction est au point C ?\n% droite 0 2 1/6 : 9/6=C', ['9/6', '6/9', '3/6', '9/3'], 0, 'Chaque pas vaut 1/6. C est au 9e pas : 9/6.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Quelle part de gâteau est la plus grosse ?',
            retenir: [
              'Même dénominateur : la plus grande fraction a le plus grand numérateur.',
              'Même numérateur : la plus grande fraction a le plus petit dénominateur.',
              'Je compare aussi à 1 : 5/4 > 1 > 3/4.',
            ],
            image: 'a chocolate cake cut in eight slices with two slices pulled out, on a white background',
          },
          lecon: {
            titre: 'Quelle part est la plus grosse ?',
            cours: `Léo mange 3/8 d’un gâteau, Awa en mange 5/8. Qui a eu la plus grosse part ? On compare leurs fractions.

## Même dénominateur
Les parts ont la même taille : on compare les numérateurs.

% fraction barre 3/8 ; 5/8

5 parts, c’est plus que 3 parts : 5/8 > 3/8. **Awa** a mangé le plus.

## Même numérateur
Cette fois, on prend le même nombre de parts, mais les parts n’ont pas la même taille.

% fraction barre 1/4 ; 1/8

= 1/4 > 1/8

Plus on coupe de parts, plus elles sont petites !

!> 1/8 n’est pas plus grand que 1/4 sous prétexte que 8 est plus grand que 4.

## Avec le nombre 1
On compare aussi chaque fraction à 1 (le tout).

= 3/4 < 1 = 4/4 < 5/4

## Sur la droite
La plus grande fraction est la plus loin de 0.

% droite 0 2 1/4 : 3/4=A 5/4=B

> Même dénominateur : je compare le haut. Même numérateur : le plus petit dénominateur gagne.`,
          },
          questions: [
            ['Quelle fraction est la plus grande ?', ['5/8', '3/8', '2/8', '1/8'], 0, 'Même dénominateur : 5 est le plus grand numérateur.'],
            ['Quel signe convient : 3/5 … 4/5 ?', ['<', '>', '=', '≠'], 0, 'Même dénominateur : 3 < 4. Donc 3/5 < 4/5.'],
            ['Quelle fraction est la plus petite ?', ['2/9', '5/9', '7/9', '8/9'], 0, 'Même dénominateur : 2 est le plus petit numérateur.'],
            ['La part coloriée est plus grande que la moitié.\n% fraction barre 5/8', ['Vrai', 'Faux'], 0, 'La moitié de 8 parts, c’est 4. Ici, 5 parts sont coloriées.'],
            ['Quelle fraction est plus petite que 1 ?', ['5/6', '6/6', '7/6', '9/6'], 0, '5/6 est un peu moins que 6/6 = 1.'],
            ['2/5 est plus grand que 3/5.', ['Vrai', 'Faux'], 1, 'Même dénominateur : 2 < 3. Donc 2/5 < 3/5.'],
            ['Léo mange 3/8 d’une pizza, Awa 5/8. Qui en a mangé le plus ?', ['Awa', 'Léo', 'Les deux autant', 'Personne'], 0, '5/8 > 3/8 : Awa a mangé plus.'],
            ['Range du plus petit au plus grand : 1/2, 1/4, 1/8.', ['1/8 ; 1/4 ; 1/2', '1/2 ; 1/4 ; 1/8', '1/4 ; 1/8 ; 1/2', '1/8 ; 1/2 ; 1/4'], 0, 'Même numérateur : plus le dénominateur est grand, plus la part est petite.'],
            ['9/8 est plus grand que 1.', ['Vrai', 'Faux'], 0, '9/8 = 8/8 + 1/8 : c’est plus qu’un tout.'],
            ['Quel point est la plus grande fraction ?\n% droite 0 2 1/4 : 3/4=A 5/4=B 1/4=C 7/4=D', ['D', 'A', 'B', 'C'], 0, 'Le plus loin de 0 est le plus grand : D, à 7/4.'],
            ['Quel signe convient : 1/3 … 1/5 ?', ['>', '<', '=', '≠'], 0, 'Un tiers est une part plus grosse qu’un cinquième.'],
            ['Quelle fraction est la plus grande ?\n% fraction disque 3/4 ; 2/3', ['3/4', '2/3', 'Elles sont égales', 'On ne sait pas'], 0, 'Il manque 1/4 à 3/4 pour faire 1, et 1/3 à 2/3. Comme 1/4 < 1/3, 3/4 est plus grand.'],
          ],
        },
      ],
    },
  ],
}
