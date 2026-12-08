// Mathématiques — CE2, lot A : nombres jusqu’à 10 000, fractions, tables de multiplication (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2) : nombres jusqu’à 10 000, fractions simples
// de dénominateur au plus 12 et plus petites que 1 ou égales à 1, tables de multiplication.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-ce2-a.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CE2 (A)',

  motif: 'Le primaire, lot CE2 : nombres jusqu’à 10 000, fractions, tables de multiplication.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 10 000',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Des milliers de livres : comment lire ce nombre ?',
            retenir: [
              'Chaque chiffre a une place : unités, dizaines, centaines, milliers.',
              '10 unités font 1 dizaine, 10 dizaines 1 centaine, 10 centaines 1 millier.',
              'Dans 3 482, le 4 vaut 400 : sa valeur dépend de sa place.',
            ],
            image: 'a tall stack of colorful library books, on a white background',
          },
          lecon: {
            titre: 'Lire et écrire les nombres',
            cours: `La médiathèque de la ville compte **3 482** livres. Comment lire ce nombre ? On regarde chaque chiffre à sa place.

## Les rangs
Un chiffre ne vaut pas toujours la même chose. Sa valeur dépend de sa **place**.

% numeration 3 482

On lit : trois mille quatre cent quatre-vingt-deux.

## Faire des paquets
10 unités font 1 **dizaine**. 10 dizaines font 1 **centaine**. 10 centaines font 1 **millier**.

% blocs 1342

Ici, il y a 1 millier, 3 centaines, 4 dizaines et 2 unités.

## Décomposer
= 3 482 = 3 000 + 400 + 80 + 2

!> 3 000 n’est pas 300 ! Compte bien les zéros.

> Je regarde la place de chaque chiffre. Je pense aux paquets de dix.`,
          },
          questions: [
            ['Quel est le chiffre des centaines dans 3 482 ?', ['4', '3', '8', '2'], 0, 'Dans 3 482 : 3 milliers, 4 centaines, 8 dizaines, 2 unités.'],
            ['Quel nombre est représenté ?\n% blocs 2306', ['2 306', '2 360', '236', '2 036'], 0, '2 milliers, 3 centaines, 0 dizaine, 6 unités : 2 306.'],
            ['Dans 5 209, le chiffre 2 est au rang des centaines.', ['Vrai', 'Faux'], 0, '5 209 : 5 milliers, 2 centaines, 0 dizaine, 9 unités.'],
            ['Comment s’écrit « sept mille quarante » ?', ['7 040', '7 400', '740', '7 004'], 0, '7 000 + 40 = 7 040. Pas de centaine, 4 dizaines.'],
            ['Quel nombre vient juste après 4 999 ?', ['5 000', '4 100', '5 999', '4 990'], 0, '4 999 + 1 = 5 000 : 10 centaines font un millier.'],
            ['Quel nombre est au point A ?\n% droite 0 10000 1000 : 6000=A', ['6 000', '600', '7 000', '5 000'], 0, 'Chaque pas vaut 1 000. A est au 6e pas : 6 000.'],
            ['Quel nombre est égal à 4 × 1 000 + 3 × 100 + 5 ?', ['4 305', '4 350', '435', '4 035'], 0, '4 000 + 300 + 5 = 4 305. Il n’y a pas de dizaine.'],
            ['Quelle est la valeur du chiffre 5 dans 5 209 ?', ['5 000', '500', '50', '5'], 0, 'Le 5 est au rang des milliers : il vaut 5 000.'],
            ['Yanis a 35 paquets de dix images. Combien d’images a-t-il ?', ['350', '35', '3 500', '305'], 0, '35 dizaines, c’est 350 : 30 dizaines font 300, et 5 dizaines font 50.'],
            ['Quel est le chiffre des dizaines ?\n% numeration 6 018', ['1', '0', '8', '6'], 0, 'Dans 6 018 : 6 milliers, 0 centaine, 1 dizaine, 8 unités.'],
            ['Dans 7 064, le chiffre 6 vaut 600.', ['Vrai', 'Faux'], 1, 'Le 6 est au rang des dizaines : il vaut 60.'],
            ['Lina a 3 centaines, 12 dizaines et 4 unités. Quel nombre est-ce ?', ['424', '3 124', '334', '1 234'], 0, '300 + 120 + 4 = 424. 12 dizaines font 120.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer, encadrer, ranger',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Quel village est le plus grand ? On compare !',
            retenir: [
              'Plus de chiffres, plus grand. Sinon, on compare de gauche à droite.',
              'Croissant : du plus petit au plus grand. Décroissant : l’inverse.',
              'Encadrer 2 350 : 2 000 < 2 350 < 3 000.',
            ],
            image: 'three small wooden houses of different sizes lined up, on a white background',
          },
          lecon: {
            titre: 'Du plus petit au plus grand',
            cours: `Trois villages ont 987, 2 350 et 2 530 habitants. Quel village est le plus grand ? Il faut comparer les nombres.

## Comparer
Le nombre qui a le plus de chiffres est le plus grand : 2 350 > 987.
Avec autant de chiffres, on compare de gauche à droite, au premier chiffre différent.

= 2 350 < 2 530 (3 centaines < 5 centaines)

Le signe **<** veut dire « plus petit que ». Le signe **>** veut dire « plus grand que ».

## Ranger
Du plus petit au plus grand, c’est l’ordre **croissant**. Du plus grand au plus petit, c’est l’ordre **décroissant**.

% droite 0 3000 500 : 987=A 2350=B 2530=C

## Encadrer
**Encadrer** un nombre, c’est le coincer entre deux nombres ronds qui se suivent.

= 2 000 < 2 350 < 3 000

% droite 2000 3000 100 : 2350=A

!> 987 a trois chiffres : il est plus petit que 2 350.

> Je compte les chiffres. S’ils sont égaux, je compare de gauche à droite.`,
          },
          questions: [
            ['Quel signe convient : 3 640 … 3 604 ?', ['>', '<', '=', 'On ne sait pas'], 0, 'Les centaines sont égales. Dizaines : 4 > 0. Donc 3 640 > 3 604.'],
            ['Quel est le plus grand nombre ?', ['5 804', '5 480', '5 408', '4 850'], 0, '4 850 a moins de milliers. Puis centaines : 8 > 4.'],
            ['9 876 est plus grand que 987.', ['Vrai', 'Faux'], 0, '9 876 a 4 chiffres, 987 en a 3 : 9 876 est plus grand.'],
            ['Quel point représente le plus petit nombre ?\n% droite 0 10000 1000 : 7000=A 2000=B 9000=C 4000=D', ['B', 'A', 'C', 'D'], 0, 'Plus un point est près de 0, plus le nombre est petit : B.'],
            ['Range du plus petit au plus grand : 705, 750, 570.', ['570 ; 705 ; 750', '705 ; 570 ; 750', '750 ; 705 ; 570', '570 ; 750 ; 705'], 0, 'Centaines : 5 < 7. Puis 705 < 750 (0 dizaine < 5).'],
            ['Quel nombre est compris entre 3 000 et 4 000 ?', ['3 625', '4 250', '2 990', '5 300'], 0, '3 000 < 3 625 < 4 000.'],
            ['Encadre 6 428 par deux centaines entières qui se suivent.', ['6 400 et 6 500', '6 300 et 6 400', '6 500 et 6 600', '6 428 et 6 500'], 0, '6 400 < 6 428 < 6 500.'],
            ['5 070 est plus petit que 5 007.', ['Vrai', 'Faux'], 1, '7 dizaines valent plus que 0 dizaine : 5 070 > 5 007.'],
            ['Range du plus grand au plus petit : 4 090, 4 900, 4 009.', ['4 900 ; 4 090 ; 4 009', '4 009 ; 4 090 ; 4 900', '4 090 ; 4 900 ; 4 009', '4 900 ; 4 009 ; 4 090'], 0, 'On compare les centaines : 9 > 0. Puis 90 > 9 : 4 090 > 4 009.'],
            ['Quel nombre est au point A ?\n% droite 4000 5000 100 : 4700=A', ['4 700', '4 070', '4 007', '5 700'], 0, 'Chaque pas vaut 100. A est au 7e pas après 4 000 : 4 700.'],
            ['Je suis plus grand que 7 200 et plus petit que 7 300. Qui suis-je ?', ['7 250', '7 350', '7 150', '6 250'], 0, '7 200 < 7 250 < 7 300.'],
            ['Quel est le plus grand nombre de 4 chiffres tous différents ?', ['9 876', '9 999', '9 678', '9 987'], 0, 'On met les plus grands chiffres devant, sans les répéter : 9, 8, 7, 6.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Lire et écrire des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Partager une tarte en parts égales : les fractions.',
            retenir: [
              'Le dénominateur (en bas) dit en combien de parts égales on coupe.',
              'Le numérateur (en haut) dit combien de parts on prend.',
              'Si on prend toutes les parts, on a un tout : 4/4 = 1.',
            ],
            image: 'a round fruit tart cut in four equal slices, one slice pulled out, on a white background',
          },
          lecon: {
            titre: 'Une tarte en parts égales',
            cours: `Inès coupe une tarte en 4 parts égales. Elle en mange 1. Elle a mangé **un quart** de la tarte.

## Deux nombres
Le nombre du bas est le **dénominateur**. Il dit en combien de parts égales on coupe.
Le nombre du haut est le **numérateur**. Il dit combien de parts on prend.

% fraction disque 3/4 légende

Ici, on coupe en 4 et on prend 3 parts : 3/4.

## Les noms
| Fraction | On lit |
| 1/2 | un demi |
| 1/3 | un tiers |
| 1/4 | un quart |
| 1/5 | un cinquième |

## Le tout
Si on prend toutes les parts, on a le tout.

% fraction barre 1/4 ; 3/4 ; 4/4

= 4/4 = 1

!> Les parts doivent être égales !

> Le bas dit en combien de parts on coupe. Le haut dit combien on en prend.`,
          },
          questions: [
            ['Quelle fraction est coloriée ?\n% fraction disque 3/8', ['3/8', '5/8', '8/3', '3/5'], 0, '3 parts coloriées sur 8 parts égales : 3/8.'],
            ['Comment lit-on 1/4 ?', ['un quart', 'un quatrième', 'quatre un', 'un demi'], 0, 'Le haut se lit d’abord : un. Le bas 4 se lit « quart ».'],
            ['Dans 2/5, le dénominateur est 5.', ['Vrai', 'Faux'], 0, 'Le dénominateur est le nombre du bas : 5 parts égales.'],
            ['Une pizza est coupée en 6 parts égales. Tom en mange 5. Quelle fraction ?', ['5/6', '6/5', '1/6', '5/5'], 0, 'Tom prend 5 parts sur 6 : 5/6.'],
            ['Quelle fraction est coloriée ?\n% fraction barre 1/3', ['1/3', '1/2', '2/3', '3/1'], 0, '1 part coloriée sur 3 parts égales : 1/3.'],
            ['Dans 3/7, quel nombre est le numérateur ?', ['3', '7', '4', '10'], 0, 'Le numérateur est le nombre du haut : 3 parts prises.'],
            ['Zoé coupe un gâteau en 8 parts égales. Elle en donne 3. Quelle fraction reste ?', ['5/8', '3/8', '8/5', '5/3'], 0, '8 − 3 = 5 parts restent sur 8 : 5/8.'],
            ['Quelle fraction est égale à un tout ?', ['7/7', '1/7', '7/1', '6/7'], 0, '7 parts sur 7 : on a pris le tout. 7/7 = 1.'],
            ['Quelle fraction est coloriée ?\n% fraction disque 7/12', ['7/12', '5/12', '12/7', '7/5'], 0, '7 parts coloriées sur 12 parts égales : 7/12.'],
            ['Une tarte est coupée en 4 morceaux inégaux. Un morceau vaut 1/4.', ['Vrai', 'Faux'], 1, 'Pour parler de quart, il faut des parts égales.'],
            ['Quelle fraction s’écrit « trois cinquièmes » ?', ['3/5', '5/3', '3/3', '1/5'], 0, 'Trois en haut (parts prises), cinq en bas (cinquièmes) : 3/5.'],
            ['Sur 10 cookies, 3 sont au chocolat. Quelle fraction est au chocolat ?', ['3/10', '10/3', '7/10', '3/7'], 0, '3 cookies sur 10 : 3/10.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les fractions égales',
          axe: 'Fractions',
          fiche: {
            accroche: 'Une moitié, c’est aussi deux quarts !',
            retenir: [
              'Deux fractions sont égales quand elles montrent la même part du tout.',
              '1/2 = 2/4 = 4/8 : on coupe en plus de parts, on en prend plus.',
              'Même numérateur ne veut pas dire fractions égales : 1/4 n’est pas 1/8.',
            ],
            image: 'a chocolate bar split in two halves next to the same bar split in four quarters, on a white background',
          },
          lecon: {
            titre: 'Une même part, deux écritures',
            cours: `Sami mange la moitié d’une tarte. Noé coupe la sienne en 4 et prend 2 parts. Ils ont mangé la même chose !

## Une même part
Deux fractions sont **égales** quand elles montrent la même part du tout.

% fraction barre 1/2 ; 2/4 ; 4/8

= 1/2 = 2/4 = 4/8

## Couper en plus de parts
Si on coupe chaque part en deux, on a deux fois plus de parts. On en prend aussi deux fois plus.

| Fraction | Égale à |
| 1/2 | 2/4 |
| 1/3 | 2/6 |
| 2/3 | 4/6 |

## Sur la droite
Les fractions égales sont au même endroit.

% droite 0 1 1/6 : 2/6=A

Ici, 2/6 est au même endroit que 1/3.

!> 1/2 et 1/4 ne sont pas égales : les parts n’ont pas la même taille !

> Même part du tout, mais écrite autrement.`,
          },
          questions: [
            ['Quelle fraction est égale à 1/2 ?', ['2/4', '1/4', '2/3', '1/3'], 0, 'Un demi, c’est deux quarts : 1/2 = 2/4.'],
            ['Quelle fraction est égale à 4/8 ?\n% fraction barre 4/8', ['1/2', '4/4', '1/4', '8/4'], 0, 'La moitié des 8 parts est coloriée : 4/8 = 1/2.'],
            ['2/4 et 1/2 sont égales.', ['Vrai', 'Faux'], 0, 'Les deux montrent la moitié du tout.'],
            ['Quelle fraction est égale à 3/3 ?', ['6/6', '3/6', '1/3', '3/1'], 0, 'Tout le tout : 3/3 = 6/6 = 1.'],
            ['Quelle fraction est égale à 1/3 ?', ['2/6', '2/3', '1/6', '3/6'], 0, 'On coupe chaque tiers en 2 : 1 tiers = 2 sixièmes.'],
            ['Quel nombre manque ? 1/2 = ?/6', ['3', '2', '1', '6'], 0, 'Un demi de 6 parts, c’est 3 parts : 3/6.'],
            ['Zoé mange 2/4 d’une tarte, Tom 1/2 de la même tarte. Qui en a mangé le plus ?', ['Ils ont mangé pareil', 'Zoé', 'Tom', 'On ne sait pas'], 0, '2/4 = 1/2 : la même part de la tarte.'],
            ['1/4 est égal à 1/8.', ['Vrai', 'Faux'], 1, 'Un huitième est deux fois plus petit qu’un quart.'],
            ['Quel nombre manque ? 2/3 = ?/6', ['4', '2', '3', '6'], 0, 'On coupe chaque tiers en 2 : 2 tiers = 4 sixièmes.'],
            ['Quelles barres sont égales ?\n% fraction barre 1/3 ; 2/6 ; 1/4', ['A et B', 'A et C', 'B et C', 'A, B et C'], 0, '1/3 = 2/6 : mêmes parts coloriées. 1/4 est plus petit.'],
            ['Léo coupe sa pizza en 8 parts et en mange 4. Il a mangé :', ['la moitié', 'le quart', 'les trois quarts', 'le tout'], 0, '4 parts sur 8, c’est la moitié : 4/8 = 1/2.'],
            ['Quelle fraction est égale à 3/4 ?', ['6/8', '3/8', '6/4', '4/6'], 0, 'On coupe chaque quart en 2 : 3 quarts = 6 huitièmes.'],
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
              'Je compare aussi à 1 : 3/4 est plus petit que 4/4.',
            ],
            image: 'a chocolate cake cut in eight slices with two slices pulled out, on a white background',
          },
          lecon: {
            titre: 'Quelle part est la plus grosse ?',
            cours: `Léo mange 3/8 d’un gâteau. Awa en mange 5/8. Qui a eu la plus grosse part ? On compare les fractions.

## Même dénominateur
Les parts ont la même taille. On compare le nombre de parts.

% fraction barre 3/8 ; 5/8

5 parts, c’est plus que 3 parts : 5/8 > 3/8. **Awa** a mangé le plus.

## Même numérateur
On prend autant de parts, mais elles n’ont pas la même taille.

% fraction barre 1/4 ; 1/8

= 1/4 > 1/8

Plus on coupe en parts, plus les parts sont petites.

## Comparer à 1
Un tout, c’est 1. La fraction 3/4 est plus petite que 1, car 3/4 < 4/4.

!> 1/8 n’est pas plus grand que 1/4 sous prétexte que 8 est plus grand que 4.

> Même dénominateur : je compare le haut. Même numérateur : le plus petit dénominateur gagne.`,
          },
          questions: [
            ['Quelle fraction est la plus grande ?', ['7/9', '4/9', '2/9', '5/9'], 0, 'Même dénominateur : 7 est le plus grand numérateur.'],
            ['Laquelle est la plus petite : 3/5 ou 4/5 ?', ['3/5', '4/5', 'Elles sont égales', 'Impossible à savoir'], 0, 'Même dénominateur : 3 parts, c’est moins que 4 parts.'],
            ['2/6 est plus petit que 5/6.', ['Vrai', 'Faux'], 0, 'Même dénominateur : 2 parts, c’est moins que 5 parts.'],
            ['Quelle barre est la plus grande ?\n% fraction barre 3/6 ; 5/6 ; 2/6 ; 4/6', ['B', 'A', 'C', 'D'], 0, 'B a 5 parts coloriées : c’est la plus grande.'],
            ['Quelle fraction est plus petite que 1 ?', ['5/6', '6/6', '8/8', '4/4'], 0, '5/6 < 6/6 = 1. Les trois autres valent 1.'],
            ['Laquelle est la plus grande : 1/2 ou 1/3 ?', ['1/2', '1/3', 'Elles sont égales', 'Impossible à savoir'], 0, 'Même numérateur : les moitiés sont plus grosses que les tiers.'],
            ['Malo mange 3/4 d’un gâteau, Lou 3/8 d’un gâteau pareil. Qui en mange le plus ?', ['Malo', 'Lou', 'Pareil', 'Impossible à savoir'], 0, 'Même numérateur : les quarts sont plus gros que les huitièmes.'],
            ['Range du plus petit au plus grand : 1/2, 1/8, 1/4.', ['1/8 ; 1/4 ; 1/2', '1/2 ; 1/4 ; 1/8', '1/4 ; 1/8 ; 1/2', '1/8 ; 1/2 ; 1/4'], 0, 'Même numérateur : plus le dénominateur est grand, plus la part est petite.'],
            ['1/6 est plus grand que 1/3.', ['Vrai', 'Faux'], 1, 'Un sixième est plus petit qu’un tiers : on coupe en plus de parts.'],
            ['Quel point est la plus grande fraction ?\n% droite 0 1 1/8 : 3/8=A 7/8=B 1/8=C 5/8=D', ['B', 'A', 'C', 'D'], 0, 'Le point le plus loin de 0 est le plus grand : B, à 7/8.'],
            ['Quelle fraction est plus grande que 1/2 ?', ['3/4', '1/4', '1/8', '2/8'], 0, '1/2 = 2/4. Comme 3/4 > 2/4, 3/4 est plus grand que 1/2.'],
            ['Quelle fraction est la plus proche de 1 ?', ['9/10', '5/10', '3/10', '1/10'], 0, 'Il manque seulement 1/10 à 9/10 pour faire 1.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ajouter et soustraire des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Deux parts de gâteau et trois autres : combien en tout ?',
            retenir: [
              'Même dénominateur : j’additionne les numérateurs.',
              'Le dénominateur ne change pas : 2/8 + 3/8 = 5/8.',
              'Pour soustraire : 5/8 − 3/8 = 2/8. Le total d’un tout vaut 8/8.',
            ],
            image: 'a round cake cut in eight slices, five slices placed on a plate, on a white background',
          },
          lecon: {
            titre: 'Additionner des parts',
            cours: `Un gâteau est coupé en 8 parts égales. Jade en mange 2, puis Adam en mange 3. Combien de parts ont-ils mangées ?

## Ajouter
Les parts ont la même taille : on additionne les parts. Le dénominateur ne change pas.

% fraction barre 2/8 ; 3/8 ; 5/8

= 2/8 + 3/8 = 5/8

## Soustraire
Sur un autre gâteau, il reste 5 parts. Zoé en prend 3. On enlève les parts.

% fraction barre 5/8 ; 3/8 ; 2/8

= 5/8 − 3/8 = 2/8

## Jusqu’au tout
Pour arriver au tout, on cherche ce qui manque.

= 3/8 + 5/8 = 8/8 = 1

!> On n’additionne pas les dénominateurs : 2/8 + 3/8 ne fait pas 5/16 !

> Je calcule avec les parts. Les parts gardent leur nom.`,
          },
          questions: [
            ['2/5 + 1/5 = ?', ['3/5', '3/10', '2/5', '1/5'], 0, '2 parts + 1 part = 3 parts, toujours des cinquièmes : 3/5.'],
            ['5/7 − 2/7 = ?', ['3/7', '7/7', '3/14', '5/7'], 0, '5 parts − 2 parts = 3 parts : 3/7.'],
            ['1/6 + 4/6 = 5/6', ['Vrai', 'Faux'], 0, '1 + 4 = 5 sixièmes : 5/6.'],
            ['On efface une part coloriée. Quelle fraction reste coloriée ?\n% fraction barre 4/6', ['3/6', '5/6', '4/5', '1/6'], 0, '4 parts − 1 part = 3 parts coloriées : 3/6.'],
            ['3/10 + 4/10 = ?', ['7/10', '7/20', '12/10', '1/10'], 0, '3 + 4 = 7 dixièmes : 7/10. Le dénominateur reste 10.'],
            ['Il manque combien à 3/4 pour faire un tout ?', ['1/4', '3/4', '4/4', '2/4'], 0, '4/4 − 3/4 = 1/4.'],
            ['Jade mange 2/8 d’un gâteau, Adam 3/8. Quelle fraction ont-ils mangée ?', ['5/8', '5/16', '1/8', '6/8'], 0, '2/8 + 3/8 = 5/8.'],
            ['Il reste 7/9 d’une tarte. Noé en prend 4/9. Quelle fraction reste ?', ['3/9', '11/9', '4/9', '7/9'], 0, '7 parts − 4 parts = 3 parts : 3/9.'],
            ['2/5 + 2/5 = 4/10', ['Vrai', 'Faux'], 1, 'On additionne les parts, pas le dénominateur : 4/5.'],
            ['Quel nombre manque ? 2/12 + ?/12 = 1', ['10', '12', '2', '14'], 0, '1 = 12/12. Il faut 12 − 2 = 10 douzièmes.'],
            ['Lina boit 1/6 de litre le matin, 2/6 à midi et 1/6 le soir. Quelle fraction en tout ?', ['4/6', '4/18', '3/6', '2/6'], 0, '1 + 2 + 1 = 4 sixièmes : 4/6.'],
            ['Sur une tablette, Sami mange 3/10 et Lou 5/10. Quelle fraction reste ?', ['2/10', '8/10', '3/10', '5/10'], 0, '3/10 + 5/10 = 8/10 mangés. Il reste 10/10 − 8/10 = 2/10.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les tables de multiplication',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Des œufs en boîtes : les tables, ça se retient !',
            retenir: [
              'Une table donne les multiples : 6, 12, 18, 24… Et 4 × 6 = 6 × 4.',
              'Table de 5 : le résultat finit par 0 ou 5. Table de 2 : le double.',
              'Table de 9 : × 10 puis − le nombre. 9 × 7 = 70 − 7 = 63.',
            ],
            image: 'a cardboard egg box with six eggs inside, on a white background',
          },
          lecon: {
            titre: 'Les tables en un clin d’œil',
            cours: `Au marché, Malo range des œufs dans des boîtes de 6. Il a 4 boîtes. Combien d’œufs a-t-il ?

## Le sens
Une table donne les multiples d’un nombre : 6, 12, 18, 24…

% objets oeuf 4x6

= 4 × 6 = 24

## Les astuces
| Table | Astuce |
| 2 | le double |
| 4 | le double du double |
| 5 | finit par 0 ou 5 |
| 9 | × 10 puis − le nombre |

## Dans l’autre sens
L’ordre ne change pas le résultat : 4 × 6 = 6 × 4.

% droite 0 36 4 : 24=A

Ici, A est au 6e pas de 4 : 6 × 4 = 24.

!> 7 × 8 = 56, pas 54 ! Répète tes tables chaque jour.

> Les tables, je les apprends avec des astuces, et j’utilise l’ordre qui m’arrange.`,
          },
          questions: [
            ['6 × 7 = ?', ['42', '48', '36', '13'], 0, '6 × 7 = 42. Astuce : 6 × 6 = 36, puis + 6.'],
            ['Combien y a-t-il d’œufs ?\n% objets oeuf 3x8', ['24', '11', '32', '21'], 0, '3 rangées de 8 œufs : 3 × 8 = 24.'],
            ['7 × 8 = 56', ['Vrai', 'Faux'], 0, '7 × 8 = 56. Pense à 5, 6, 7, 8 : 56 = 7 × 8.'],
            ['9 × 6 = ?', ['54', '56', '45', '63'], 0, '9 × 6 = 60 − 6 = 54.'],
            ['Quel résultat est dans la table de 5 ?', ['35', '37', '42', '28'], 0, '5 × 7 = 35. Il finit par 5.'],
            ['8 × 4 = ?', ['32', '28', '36', '24'], 0, 'Le double de 8 est 16, et le double de 16 est 32.'],
            ['Awa a 9 sachets de 7 bonbons. Combien de bonbons a-t-elle ?', ['63', '56', '72', '16'], 0, '9 × 7 = 70 − 7 = 63.'],
            ['Quel nombre manque ? 8 × ? = 48', ['6', '7', '5', '8'], 0, '8 × 6 = 48. Dans la table de 8 : 8, 16, 24, 32, 40, 48.'],
            ['6 × 7 n’est pas égal à 7 × 6.', ['Vrai', 'Faux'], 1, 'L’ordre ne change rien : 6 × 7 = 7 × 6 = 42.'],
            ['Quel nombre est au point A ?\n% droite 0 36 4 : 28=A', ['28', '24', '32', '7'], 0, 'Chaque pas vaut 4. A est au 7e pas : 7 × 4 = 28.'],
            ['Je suis dans la table de 6 et dans la table de 8, et je suis plus petit que 30.', ['24', '18', '16', '12'], 0, '24 = 6 × 4 = 8 × 3. 18 et 12 ne sont que dans la table de 6.'],
            ['Lou a 5 boîtes de 8 œufs. Il en casse 4. Combien lui en reste-t-il ?', ['36', '40', '44', '32'], 0, '5 × 8 = 40, puis 40 − 4 = 36.'],
          ],
        },
      ],
    },
  ],
}
