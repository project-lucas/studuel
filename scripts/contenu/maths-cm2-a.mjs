// Mathématiques — CM2, lot A : nombres entiers, fractions, décimaux (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm2-a.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM2 (A)',

  motif: 'Le primaire, lot CM2 : nombres entiers, fractions, décimaux.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 999 999 999',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Des millions d’habitants : lis-les sans te perdre !',
            retenir: [
              'Je coupe le nombre par paquets de trois chiffres : les classes.',
              'Plus un nombre a de chiffres, plus il est grand.',
              'Même nombre de chiffres : je compare de gauche à droite.',
            ],
            image: 'a big stadium full of small colorful flags seen from above',
          },
          lecon: {
            titre: 'Lire et écrire les très grands nombres',
            cours: `Le Stade de France accueille environ **80 000** spectateurs. Et la France entière ? Environ **68 000 000** habitants ! Ces grands nombres se lisent facilement si on les découpe.

## Les trois classes
On groupe les chiffres **par trois**, en partant de la droite. Chaque groupe s’appelle une **classe**.

| Classe des millions | Classe des milliers | Classe des unités |
| 345 | 678 | 912 |

Ce nombre se lit : trois cent quarante-cinq **millions** six cent soixante-dix-huit **mille** neuf cent douze.

## La valeur d’un chiffre
Un chiffre vaut plus ou moins selon sa place. Dans 345 678 912, le 4 est au rang des dizaines de millions.

= 4 × 10 000 000 = 40 000 000

Le 5, lui, est au rang des unités de millions : il vaut 5 000 000.

## Comparer deux nombres
Le nombre qui a le plus de chiffres est le plus grand. S’ils en ont autant, on compare de gauche à droite, jusqu’au premier chiffre différent.

% droite 0 1000000 100000 : 250000=A 700000

!> Les zéros comptent ! 60 070 000 se lit soixante millions soixante-dix mille.

## Aller jusqu’à 999 999 999
Avec neuf chiffres, le plus grand nombre est 999 999 999. Si on ajoute 1, on passe à **un milliard**.

% droite 400000 500000 10000 : 470000=B

> Je découpe par classes de trois chiffres. Je compare d’abord le nombre de chiffres, puis les chiffres de gauche à droite.`,
          },
          questions: [
            ['Avec combien de chiffres s’écrit « deux cent cinquante millions » ?', ['9', '6', '8', '10'], 0, '250 000 000 : trois classes de trois chiffres, donc neuf chiffres.'],
            ['Dans 482 305 971, quel chiffre est au rang des unités de millions ?', ['2', '4', '8', '3'], 0, 'Dans 482 millions : 4 centaines, 8 dizaines et 2 unités de millions.'],
            ['Comment écrit-on « trente-six millions quatre mille » ?', ['36 004 000', '36 000 400', '36 400 000', '3 604 000'], 0, '36 millions, 4 mille, 0 unité : 36 004 000.'],
            ['509 000 000 > 95 000 000', ['Vrai', 'Faux'], 0, 'Le premier a neuf chiffres, le second huit. Le plus long est le plus grand.'],
            ['Quelle est la valeur du 7 dans 17 250 000 ?', ['7 000 000', '700 000', '70 000 000', '7 000'], 0, '17 250 000 : le 7 est aux unités de millions. Il vaut 7 000 000.'],
            ['Le nombre 40 050 000 se lit « quarante millions cinquante ».', ['Vrai', 'Faux'], 1, 'Il se lit « quarante millions cinquante mille » : le 5 est dans la classe des milliers.'],
            ['Quel est le plus grand nombre ?', ['108 450 000', '98 999 999', '99 000 000', '100 450 000'], 0, 'Deux nombres ont neuf chiffres. On compare : 108 millions > 100 millions.'],
            ['Quelle liste va du plus petit au plus grand ?', ['450 000 ; 4 500 000 ; 45 000 000', '45 000 000 ; 4 500 000 ; 450 000', '4 500 000 ; 450 000 ; 45 000 000', '450 000 ; 45 000 000 ; 4 500 000'], 0, 'On compte les chiffres : 6, puis 7, puis 8. Plus de chiffres, plus grand.'],
            ['Quel nombre est au point A ?\n% droite 0 1000000 100000 : 600000=A', ['600 000', '60 000', '6 000 000', '500 000'], 0, 'Chaque pas vaut 100 000. Le point A est au sixième pas : 600 000.'],
            ['3 × 1 000 000 + 5 × 10 000 + 8 × 100 s’écrit :', ['3 050 800', '3 500 800', '3 005 800', '350 800'], 0, '3 000 000 + 50 000 + 800 = 3 050 800.'],
            ['Quel nombre est au point B ?\n% droite 400000 500000 10000 : 470000=B', ['470 000', '407 000', '4 700 000', '460 000'], 0, 'Chaque pas vaut 10 000. En partant de 400 000, B est au septième pas.'],
            ['Quel est le nombre qui suit 399 999 999 ?', ['400 000 000', '399 999 990', '300 000 000', '4 000 000 000'], 0, 'On ajoute 1 : les neuf passent à zéro et le 3 devient 4. C’est 400 000 000.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Multiples et diviseurs communs',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Quand deux bus se retrouvent-ils à l’arrêt ?',
            retenir: [
              'Un multiple de 6 se trouve dans la table de 6.',
              'Si 4 × 3 = 12, alors 4 et 3 sont des diviseurs de 12.',
              'Un multiple commun est dans les deux tables à la fois.',
            ],
            image: 'two small toy buses side by side at a bus stop',
          },
          lecon: {
            titre: 'Les tables se rencontrent',
            cours: `Deux bus partent ensemble de l’arrêt. L’un revient toutes les **6 minutes**, l’autre toutes les **8 minutes**. Quand se retrouvent-ils ?

## Les multiples
Un **multiple** de 6 est un nombre de la table de 6 : 6, 12, 18, 24, 30…

% droite 0 24 6 : 6 12 18 24=A

Les multiples de 8 : 8, 16, 24, 32…

% droite 0 24 8 : 8 16 24=B

Le premier nombre dans les deux listes est **24**. C’est un **multiple commun** de 6 et de 8. Les bus se retrouvent après 24 minutes.

## Les diviseurs
Si 3 × 4 = 12, alors 3 et 4 sont des **diviseurs** de 12. On peut ranger 12 œufs en rangées égales de 3, de 4, de 2 ou de 6.

= diviseurs de 12 : 1, 2, 3, 4, 6, 12

## Les diviseurs communs
Diviseurs de 12 : 1, 2, 3, 4, 6, 12. Diviseurs de 18 : 1, 2, 3, 6, 9, 18. Ceux qui sont dans les deux listes sont les **diviseurs communs** : 1, 2, 3 et 6.

## Trois raccourcis
- Un nombre qui finit par 0, 2, 4, 6 ou 8 est multiple de 2.
- Un nombre qui finit par 0 ou 5 est multiple de 5.
- Un nombre qui finit par 0 est multiple de 10.

!> Ne mélange pas : 36 est un multiple de 12, pas un diviseur de 12.

> Pour un multiple commun, j’écris les deux tables. Pour un diviseur commun, j’écris tous les diviseurs des deux nombres.`,
          },
          questions: [
            ['Quel nombre est un multiple de 7 ?', ['35', '36', '27', '17'], 0, '7 × 5 = 35. C’est dans la table de 7.'],
            ['5 est un diviseur de 45.', ['Vrai', 'Faux'], 0, '5 × 9 = 45, donc 5 est un diviseur de 45.'],
            ['Quel nombre est un diviseur de 20 ?', ['4', '6', '8', '12'], 0, '4 × 5 = 20. Pour les autres, on ne tombe pas juste sur 20.'],
            ['Quels sont tous les diviseurs de 10 ?', ['1, 2, 5, 10', '2, 5, 10', '1, 2, 10', '1, 5, 10'], 0, '1 × 10 et 2 × 5 donnent 10. Les diviseurs sont 1, 2, 5 et 10.'],
            ['Un nombre qui se termine par 3 est un multiple de 5.', ['Vrai', 'Faux'], 1, 'Un multiple de 5 finit par 0 ou par 5. Un nombre en 3 n’en est pas un.'],
            ['Cette plaque de 3 rangées contient 12 œufs. Quel nombre n’est PAS un diviseur de 12 ?\n% objets oeuf 3x4', ['5', '6', '4', '3'], 0, '12 ÷ 5 ne tombe pas juste. 3, 4 et 6 sont des diviseurs de 12.'],
            ['Un bus passe toutes les 6 min, un autre toutes les 8 min. Partis ensemble à 8 h 00, ils se retrouvent à :', ['8 h 24', '8 h 14', '8 h 48', '8 h 12'], 0, 'Le plus petit multiple commun de 6 et 8 est 24. Donc 8 h 24.'],
            ['Quels sont les diviseurs communs de 12 et de 18 ?', ['1, 2, 3, 6', '1, 2, 3, 6, 9', '2, 3, 6', '1, 2, 3, 4, 6'], 0, '12 : 1, 2, 3, 4, 6, 12. 18 : 1, 2, 3, 6, 9, 18. En commun : 1, 2, 3, 6.'],
            ['Le point A est à la fois un multiple de 3 et de 5. Quel nombre est-ce ?\n% droite 0 30 5 : 15=A', ['15', '10', '20', '25'], 0, 'A est au troisième pas de 5 : 15. Et 15 = 3 × 5, un multiple de 3.'],
            ['Le plus petit multiple commun de 4 et de 6, autre que 0, est 12.', ['Vrai', 'Faux'], 0, 'Multiples de 4 : 4, 8, 12. Multiples de 6 : 6, 12. Le premier commun est 12.'],
            ['Zoé partage 18 bonbons en parts égales, sans reste. Entre combien d’amis ne peut-elle PAS les partager ?', ['4', '3', '6', '9'], 0, '18 ÷ 4 ne tombe pas juste. 3, 6 et 9 sont des diviseurs de 18.'],
            ['Le nombre 36 est un diviseur de 12.', ['Vrai', 'Faux'], 1, '36 est un multiple de 12 (12 × 3). Un diviseur de 12 est au plus égal à 12.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Fractions et nombres entiers',
          axe: 'Fractions',
          fiche: {
            accroche: 'Une tarte et trois quarts : comment l’écrire ?',
            retenir: [
              'Une fraction plus grande que 1 vaut un entier plus une fraction.',
              '7/4 = 4/4 + 3/4 = 1 + 3/4.',
              'Je peux placer 7/4 sur une droite graduée en quarts.',
            ],
            image: 'a round fruit tart with one whole tart and a three quarter tart next to it',
          },
          lecon: {
            titre: 'Plus d’une tarte, c’est possible',
            cours: `Inès a mangé **7 quarts** de tarte. Mais une tarte entière n’a que 4 quarts ! Elle en a mangé plus d’une.

## Une fraction plus grande que 1
Quand le numérateur (en haut) est plus grand que le dénominateur (en bas), la fraction dépasse 1.

% fraction disque 7/4 légende

Une tarte entière, c’est **4/4**. Il reste 3 quarts d’une seconde tarte.

## Entier plus fraction
On peut écrire cette fraction en deux morceaux.

= 7/4 = 4/4 + 3/4 = 1 + 3/4

À l’envers : 1 + 3/4, c’est 4 quarts et 3 quarts, donc **7/4**.

= 2 + 1/3 = 6/3 + 1/3 = 7/3

!> 2 + 1/3 ne fait pas 3/3. L’entier 2 vaut 6 tiers !

## Sur la droite graduée
Chaque pas vaut un quart. Après 4 quarts, on retrouve 1. Puis on continue.

% droite 0 3 1/4 : 7/4=A

## Encadrer
7/4 est entre **1** et **2**, car 1 = 4/4 et 2 = 8/4. On dit qu’on **encadre** la fraction par deux entiers qui se suivent.

> Pour une fraction plus grande que 1, je cherche combien de fois le dénominateur y entre. Cela donne l’entier, et il reste une fraction.`,
          },
          questions: [
            ['Quelle fraction est coloriée ?\n% fraction disque 3/4', ['3/4', '4/3', '1/4', '3/3'], 0, '3 parts coloriées sur 4 parts égales : 3/4.'],
            ['1 + 3/4 s’écrit en une seule fraction :', ['7/4', '4/4', '4/3', '3/5'], 0, '1 = 4/4. Donc 1 + 3/4 = 4/4 + 3/4 = 7/4.'],
            ['5/5 = 1', ['Vrai', 'Faux'], 0, 'Cinq cinquièmes, c’est la figure entière : 1.'],
            ['Entre quels entiers se trouve 9/4 ?', ['2 et 3', '1 et 2', '3 et 4', '4 et 5'], 0, '8/4 = 2 et 12/4 = 3. Donc 9/4 est entre 2 et 3.'],
            ['Quelle fraction est coloriée ?\n% fraction disque 5/3', ['5/3', '3/5', '2/3', '5/2'], 0, 'Chaque disque a 3 parts. On colorie 3 parts, puis 2 parts : 5/3.'],
            ['7/3 est plus petit que 1.', ['Vrai', 'Faux'], 1, '7/3 > 3/3. Le numérateur est plus grand que le dénominateur : c’est plus que 1.'],
            ['Lou verse 9 quarts de litre de jus. Cela fait :', ['2 L + 1/4 L', '2 L + 1/9 L', '9 L + 1/4 L', '4 L + 1/2 L'], 0, '8 quarts font 2 L. Il reste 1 quart : 9/4 = 2 + 1/4.'],
            ['Quelle fraction est égale à 3 + 2/5 ?', ['17/5', '5/5', '6/5', '32/5'], 0, '3 = 15/5. Donc 3 + 2/5 = 15/5 + 2/5 = 17/5.'],
            ['Quelle fraction est au point A ?\n% droite 0 3 1/4 : 10/4=A', ['10/4', '10/3', '4/10', '2/10'], 0, 'Chaque pas vaut 1/4. A est au dixième pas : 10/4.'],
            ['Entre quels entiers se trouve 17/5 ?', ['3 et 4', '2 et 3', '4 et 5', '17 et 18'], 0, '15/5 = 3 et 20/5 = 4. Donc 17/5 est entre 3 et 4.'],
            ['11/4 = 2 + 3/4', ['Vrai', 'Faux'], 0, '2 = 8/4. Donc 2 + 3/4 = 8/4 + 3/4 = 11/4.'],
            ['13/6 est entre 1 et 2.', ['Vrai', 'Faux'], 1, '12/6 = 2. Donc 13/6 est un peu plus que 2 : il est entre 2 et 3.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Quelle part de pizza est la plus grosse ?',
            retenir: [
              'Même dénominateur : la plus grande fraction a le plus grand numérateur.',
              'Même numérateur : plus il y a de parts, plus elles sont petites.',
              'Je peux aussi comparer à 1 ou chercher une fraction égale.',
            ],
            image: 'a pizza cut into eight slices with three slices pulled apart',
          },
          lecon: {
            titre: 'Quelle part est la plus grosse ?',
            cours: `Yanis mange **3/8** d’une pizza. Zoé en mange **1/2**. Qui a le plus mangé ?

## Même dénominateur
Les parts ont la même taille : on compare le nombre de parts.

= 5/8 > 3/8

## Même numérateur
Attention, c’est l’inverse ! Plus on coupe en de nombreuses parts, plus chaque part est petite.

% fraction disque 1/3 ; 1/4

= 1/3 > 1/4

## Trouver une fraction égale
Pour comparer 3/8 et 1/2, on cherche la même taille de parts. 1/2 = 4/8 : on multiplie le haut et le bas par le même nombre.

% fraction barre 1/2 ; 2/4 ; 4/8

3/8 contre 4/8 : **Zoé a le plus mangé**.

!> Plus le dénominateur est grand, plus la part est petite. 1/10 est plus petit que 1/5.

## Comparer à 1
- Si le numérateur est plus petit que le dénominateur, la fraction est plus petite que 1 : 5/6 < 1.
- S’il est plus grand, elle est plus grande que 1 : 9/8 > 1.

> Je ramène les fractions au même dénominateur, puis je compare les numérateurs.`,
          },
          questions: [
            ['Quelle fraction est la plus grande ?', ['7/9', '4/9', '2/9', '5/9'], 0, 'Les parts sont égales : on compare 7, 4, 2 et 5. Le plus grand est 7.'],
            ['Parmi ces fractions, laquelle est la plus grosse part ?', ['3/5', '3/8', '3/10', '3/12'], 0, 'Même nombre de parts, mais 5 parts, c’est moins découpé : les parts sont grosses.'],
            ['1/3 est plus grand que 1/2.', ['Vrai', 'Faux'], 1, 'Un tiers est une part plus petite qu’une moitié.'],
            ['9/8 est plus grand que 1.', ['Vrai', 'Faux'], 0, '9/8 = 8/8 + 1/8 : c’est plus que 1.'],
            ['Que montrent ces deux barres ?\n% fraction barre 1/2 ; 2/4', ['1/2 = 2/4', '1/2 < 2/4', '1/2 > 2/4', '1/2 = 4/2'], 0, 'Les deux barres sont coloriées de la même longueur : 1/2 = 2/4.'],
            ['Quelle fraction est égale à 1/2 ?', ['3/6', '2/3', '1/4', '2/6'], 0, '3 est la moitié de 6 : 3/6 = 1/2.'],
            ['Quelle liste va du plus petit au plus grand ?', ['1/2 ; 2/3 ; 5/6', '2/3 ; 1/2 ; 5/6', '5/6 ; 2/3 ; 1/2', '1/2 ; 5/6 ; 2/3'], 0, 'En sixièmes : 1/2 = 3/6, 2/3 = 4/6, 5/6. L’ordre est 3, 4, 5.'],
            ['Yanis mange 3/8 d’une pizza, Zoé 1/4, Noé 1/2 et Lou 5/8. Qui en mange le plus ?', ['Lou', 'Noé', 'Yanis', 'Zoé'], 0, 'En huitièmes : 3/8, 2/8, 4/8 et 5/8. Lou a mangé 5/8.'],
            ['Quelle fraction est plus grande que celle du point A ?\n% droite 0 2 1/4 : 5/4=A', ['3/2', '1/4', '3/4', '1'], 0, 'A est à 5/4 = 1,25. Seul 3/2 = 6/4 est au-delà.'],
            ['5/6 est plus grand que 2/3.', ['Vrai', 'Faux'], 0, '2/3 = 4/6. Et 5/6 > 4/6.'],
            ['7/10 est plus grand que 3/4.', ['Vrai', 'Faux'], 1, 'En vingtièmes : 7/10 = 14/20 et 3/4 = 15/20. Donc 7/10 < 3/4.'],
            ['Quelle fraction est égale à 2/3 ?', ['6/9', '6/8', '4/9', '2/6'], 0, 'On multiplie le haut et le bas par 3 : 2/3 = 6/9.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ajouter et soustraire des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Deux parts de gâteau plus trois parts : combien ?',
            retenir: [
              'Même dénominateur : j’additionne les numérateurs.',
              'Le dénominateur ne change pas : 3/8 + 2/8 = 5/8.',
              'Dénominateurs différents : je ramène au même dénominateur.',
            ],
            image: 'a chocolate cake cut into eight slices on a plate',
          },
          lecon: {
            titre: 'Additionner des parts qui se ressemblent',
            cours: `Noé mange **3 huitièmes** d’un gâteau. Lou en mange **2 huitièmes**. À eux deux, ils ont mangé 5 huitièmes !

## Même dénominateur
Les parts ont la même taille. On compte les parts, le dénominateur reste le même.

= 3/8 + 2/8 = 5/8

% fraction barre 3/8 ; 2/8 ; 5/8

Pour soustraire, c’est pareil : 7/8 − 4/8 = 3/8.

## Pas le même dénominateur
Pour 1/2 + 1/4, les parts n’ont pas la même taille. On remplace 1/2 par 2/4, car 1/2 = 2/4.

= 1/2 + 1/4 = 2/4 + 1/4 = 3/4

% fraction disque 1/2 ; 1/4 ; 3/4

!> On n’additionne jamais les dénominateurs. 1/4 + 1/4 ne fait pas 2/8, mais 2/4.

## Quand ça dépasse 1
5/6 + 4/6 = 9/6. C’est plus que 1 : 9/6 = 6/6 + 3/6 = 1 + 3/6.

## Retrancher à 1
1 = 4/4. Donc 1 − 1/4 = 4/4 − 1/4 = 3/4.

> Je compte les parts de même taille : j’additionne ou je soustrais seulement les numérateurs.`,
          },
          questions: [
            ['3/7 + 2/7 = ?', ['5/7', '5/14', '6/7', '1/7'], 0, 'Septièmes + septièmes : 3 + 2 = 5, on garde 7. Résultat : 5/7.'],
            ['8/9 − 3/9 = ?', ['5/9', '5/18', '11/9', '24/9'], 0, '8 − 3 = 5, le dénominateur reste 9.'],
            ['1/5 + 2/5 = 3/10', ['Vrai', 'Faux'], 1, 'Les cinquièmes restent des cinquièmes : 1/5 + 2/5 = 3/5.'],
            ['On réunit ces deux barres. Quelle fraction obtient-on ?\n% fraction barre 3/8 ; 2/8', ['5/8', '5/16', '1/8', '6/8'], 0, '3 huitièmes et 2 huitièmes : 5 huitièmes.'],
            ['4/10 + 3/10 = 7/10', ['Vrai', 'Faux'], 0, '4 dixièmes + 3 dixièmes = 7 dixièmes.'],
            ['Combien font 1 − 1/4 ?', ['3/4', '1/4', '0/4', '2/4'], 0, '1 = 4/4. Donc 4/4 − 1/4 = 3/4.'],
            ['1/2 + 1/4 = ?', ['3/4', '2/6', '2/4', '1/6'], 0, '1/2 = 2/4. Donc 2/4 + 1/4 = 3/4.'],
            ['Malo boit 3/8 L au petit déjeuner et 1/4 L au goûter. Combien en tout ?', ['5/8 L', '4/12 L', '4/8 L', '4/16 L'], 0, '1/4 = 2/8. Donc 3/8 + 2/8 = 5/8 L.'],
            ['On part du point A et on avance de 4/6. Quelle fraction obtient-on ?\n% droite 0 2 1/6 : 5/6=A', ['9/6', '9/12', '1/6', '4/6'], 0, 'A est à 5/6. Puis 5/6 + 4/6 = 9/6.'],
            ['5/6 + 4/6 est plus grand que 1.', ['Vrai', 'Faux'], 0, '5/6 + 4/6 = 9/6, et 9/6 > 6/6 = 1.'],
            ['7/8 − 1/4 = ?', ['5/8', '6/4', '6/8', '1/2'], 0, '1/4 = 2/8. Donc 7/8 − 2/8 = 5/8.'],
            ['2/3 + 1/3 = 3/6', ['Vrai', 'Faux'], 1, '2/3 + 1/3 = 3/3 = 1. On n’additionne pas les dénominateurs.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Multiplier une fraction par un entier',
          axe: 'Fractions',
          fiche: {
            accroche: 'Trois pots de peinture, chacun avec 2/5 de litre.',
            retenir: [
              'Multiplier par 3, c’est ajouter trois fois la même fraction.',
              'Je multiplie le numérateur : 3 × 2/5 = 6/5.',
              'Le dénominateur ne change pas.',
            ],
            image: 'three small paint pots with different colors in a row',
          },
          lecon: {
            titre: 'Trois pots, trois fois la même part',
            cours: `Chaque pot contient **2/5 de litre** de peinture. Lou a **3 pots**. Quelle quantité de peinture a-t-il ?

## Une addition répétée
Trois pots, c’est trois fois la même quantité.

= 3 × 2/5 = 2/5 + 2/5 + 2/5

% fraction disque 2/5 ; 4/5 ; 6/5

## On multiplie le numérateur
Deux cinquièmes, quatre cinquièmes, six cinquièmes. Le dénominateur ne change pas : ce sont toujours des cinquièmes !

= 3 × 2/5 = 6/5

!> On ne multiplie pas le dénominateur. 3 × 2/5 n’est pas 6/15 !

## Écrire en entier et fraction
6/5 dépasse 1 : 6/5 = 5/5 + 1/5 = 1 + 1/5. Lou a donc **1 L et 1/5 L** de peinture.

## Un autre exemple
Une bouteille contient 1/4 de litre. Avec 4 bouteilles :

= 4 × 1/4 = 4/4 = 1

% droite 0 2 1/4 : 1/4=A 4/4=B

Quatre quarts, c’est 1 litre.

> Pour multiplier une fraction par un entier, je multiplie le numérateur et je garde le dénominateur.`,
          },
          questions: [
            ['3 × 1/5 = ?', ['3/5', '1/15', '3/15', '4/5'], 0, 'Trois fois 1 cinquième : 3 cinquièmes.'],
            ['4 × 2/9 = ?', ['8/9', '8/36', '6/9', '2/36'], 0, 'On multiplie le numérateur : 4 × 2 = 8. Le dénominateur reste 9.'],
            ['2 × 3/7 = 6/14', ['Vrai', 'Faux'], 1, 'Le dénominateur ne change pas : 2 × 3/7 = 6/7.'],
            ['5 × 1/10 = ?', ['5/10', '1/50', '5/50', '6/10'], 0, 'Cinq fois 1 dixième : 5 dixièmes.'],
            ['Chaque disque montre 1/6. Quelle fraction est coloriée en tout ?\n% fraction disque 1/6 ; 1/6 ; 1/6', ['3/6', '1/18', '3/18', '1/6'], 0, '3 × 1/6 = 3/6, c’est-à-dire une moitié.'],
            ['6 × 1/8 = 6/8', ['Vrai', 'Faux'], 0, 'On ajoute six fois 1 huitième : 6 huitièmes.'],
            ['Un pot contient 3/4 L de jus. Combien y a-t-il dans 2 pots ?', ['6/4 L', '6/8 L', '5/4 L', '3/8 L'], 0, '2 × 3/4 = 6/4 L. C’est 1 L et 2 quarts de litre.'],
            ['5 × 3/10 = ?', ['15/10', '15/50', '8/10', '15/5'], 0, '5 × 3 = 15 et on garde 10 : 15/10.'],
            ['Un saut mesure 3/4 de mètre. Quelle distance après 3 sauts ?\n% droite 0 3 1/4 : 3/4=A', ['9/4 m', '9/12 m', '6/4 m', '3/12 m'], 0, '3 × 3/4 = 9/4 m. C’est 2 m et 1/4 de mètre.'],
            ['3 × 2/3 = 2', ['Vrai', 'Faux'], 0, '3 × 2/3 = 6/3, et 6 tiers font 2.'],
            ['Comment écrire 4 × 3/5 avec un entier et une fraction ?', ['2 + 2/5', '2 + 1/5', '12 + 1/5', '3 + 2/5'], 0, '4 × 3/5 = 12/5 = 10/5 + 2/5 = 2 + 2/5.'],
            ['6 × 1/6 est plus petit que 1.', ['Vrai', 'Faux'], 1, '6 × 1/6 = 6/6 = 1. Ce n’est pas plus petit que 1.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Prendre une fraction d’une quantité',
          axe: 'Fractions',
          fiche: {
            accroche: 'Les trois quarts de 20 billes : combien ?',
            retenir: [
              'Je partage la quantité avec le dénominateur.',
              'Puis je multiplie par le numérateur.',
              'Les 3/4 de 20 : 20 ÷ 4 = 5, puis 5 × 3 = 15.',
            ],
            image: 'a small bag of colorful marbles with three marbles next to it',
          },
          lecon: {
            titre: 'Les trois quarts de 20 billes',
            cours: `Inès a **20 billes**. Elle en donne **les 3/4** à son frère. Combien de billes donne-t-elle ?

## D’abord, on partage
Le dénominateur dit en combien de parts égales on partage. Ici, 4 parts.

% schema 20 : ? ; ? ; ? ; ?

= 20 ÷ 4 = 5

Une part, c’est 1/4 de 20 : **5 billes**.

## Ensuite, on prend les parts
Le numérateur dit combien de parts on prend. Ici, 3 parts.

= 3 × 5 = 15

Inès donne **15 billes**.

## En deux étapes
~ partager avec le dénominateur → multiplier par le numérateur

## Autres exemples
- 1/2 de 18 : on partage en 2, donc 9.
- 2/3 de 12 € : un tiers, c’est 4 €, donc 8 €.
- 3/4 de 100 m : un quart, c’est 25 m, donc 75 m.

% fraction barre 3/4

!> Les 3/4 de 20 ne font pas 20 ÷ 3. On partage avec le dénominateur, 4 !

> Pour prendre une fraction d’une quantité, je divise par le dénominateur, puis je multiplie par le numérateur.`,
          },
          questions: [
            ['Combien font la moitié de 18 ?', ['9', '36', '8', '16'], 0, '1/2 de 18 : 18 ÷ 2 = 9.'],
            ['Combien font 1/4 de 20 ?', ['5', '80', '16', '10'], 0, '20 ÷ 4 = 5.'],
            ['Le tiers de 12 est 4.', ['Vrai', 'Faux'], 0, '12 ÷ 3 = 4.'],
            ['Les 3/4 de 8 font 24.', ['Vrai', 'Faux'], 1, '8 ÷ 4 = 2, puis 3 × 2 = 6. Les 3/4 de 8 font 6.'],
            ['Les 4 parts sont égales. Que vaut 3/4 de 20 ?\n% schema 20 : ? ; ? ; ? ; ?', ['15', '5', '60', '12'], 0, 'Une part : 20 ÷ 4 = 5. Trois parts : 3 × 5 = 15.'],
            ['Combien font les 2/3 de 12 € ?', ['8 €', '4 €', '24 €', '18 €'], 0, '12 ÷ 3 = 4, puis 2 × 4 = 8 €.'],
            ['Inès a 40 €. Elle dépense les 3/8 de son argent. Combien dépense-t-elle ?', ['15 €', '5 €', '120 €', '25 €'], 0, '40 ÷ 8 = 5, puis 3 × 5 = 15 €.'],
            ['Un collège a 300 élèves. Les 2/5 vont à la cantine. Combien mangent à la cantine ?', ['120', '150', '60', '200'], 0, '300 ÷ 5 = 60, puis 2 × 60 = 120.'],
            ['Cette barre montre la part de 30 élèves qui jouent au foot. Combien jouent ?\n% fraction barre 2/6', ['10', '5', '60', '28'], 0, '30 ÷ 6 = 5, puis 2 × 5 = 10 élèves.'],
            ['Les 3/4 de 100 m font 75 m.', ['Vrai', 'Faux'], 0, '100 ÷ 4 = 25, puis 3 × 25 = 75 m.'],
            ['Une randonnée fait 36 km. Tom en a fait les 5/6. Combien lui en reste-t-il ?', ['6 km', '30 km', '5 km', '31 km'], 0, '36 ÷ 6 = 6, donc 5 × 6 = 30 km faits. Il reste 36 − 30 = 6 km.'],
            ['Les 2/3 de 9 font 3.', ['Vrai', 'Faux'], 1, '9 ÷ 3 = 3, puis 2 × 3 = 6. Les 2/3 de 9 font 6.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les décimaux jusqu’aux millièmes',
          axe: 'Nombres décimaux',
          fiche: {
            accroche: 'Un millième, c’est un tout petit morceau de rien !',
            retenir: [
              'Après la virgule : dixièmes, centièmes, puis millièmes.',
              '0,125 = 125/1000 : 125 millièmes.',
              'Un millimètre, c’est 0,001 mètre.',
            ],
            image: 'a wooden ruler with a tiny magnifying glass over the millimeter marks',
          },
          lecon: {
            titre: 'Après les centièmes, les millièmes',
            cours: `Un sauteur en longueur saute **2,345 m**. Que veulent dire tous ces chiffres après la virgule ?

## Trois rangs après la virgule
Après la virgule, on trouve les **dixièmes**, les **centièmes**, puis les **millièmes**.

% numeration 2,345

2,345 = 2 unités, 3 dixièmes, 4 centièmes et 5 millièmes.

## Les fractions décimales
Un **millième**, c’est une partie sur 1 000.

= 0,125 = 125/1000

= 0,5 = 5/10 et 0,07 = 7/100

## Avec les mesures
1 mm = 0,001 m. Donc 2,345 m = 2 m, 3 dm, 4 cm et 5 mm.

## Placer sur une droite
2,345 est entre 2,34 et 2,35. Il faut une droite plus fine !

% droite 2,34 2,35 0,001 : 2,345

!> 0,07 n’est pas 7/10, mais 7/100. 0,008 est 8/1000.

## Un zéro ne change rien à la fin
4,50 = 4,5. Mais 4,05 et 4,5 sont deux nombres différents.

> Dans un nombre décimal, chaque rang après la virgule est dix fois plus petit que le précédent.`,
          },
          questions: [
            ['Quel est le chiffre des millièmes dans 7,382 ?', ['2', '8', '3', '7'], 0, 'Après la virgule : 3 dixièmes, 8 centièmes, 2 millièmes.'],
            ['0,125 s’écrit en fraction :', ['125/1000', '125/100', '125/10', '1/125'], 0, '0,125, c’est 125 millièmes : 125/1000.'],
            ['0,5 = 5/10', ['Vrai', 'Faux'], 0, '5 dixièmes s’écrivent 0,5.'],
            ['0,07 = 7/10', ['Vrai', 'Faux'], 1, '0,07 est 7 centièmes : 7/100.'],
            ['Quel nombre est au point A ?\n% droite 1,2 1,3 0,01 : 1,27=A', ['1,27', '1,207', '1,72', '12,7'], 0, 'Chaque pas vaut 0,01. A est au septième pas après 1,2 : 1,27.'],
            ['3 unités, 4 dixièmes et 5 millièmes s’écrivent :', ['3,405', '3,45', '3,045', '3,540'], 0, 'Dixièmes : 4. Centièmes : 0. Millièmes : 5. Cela donne 3,405.'],
            ['Combien de millimètres font 0,045 m ?', ['45 mm', '4,5 mm', '450 mm', '4 500 mm'], 0, '1 mm = 0,001 m. Donc 0,045 m = 45 mm.'],
            ['Quelle liste va du plus petit au plus grand ?', ['0,099 ; 0,45 ; 0,5', '0,5 ; 0,45 ; 0,099', '0,45 ; 0,099 ; 0,5', '0,099 ; 0,5 ; 0,45'], 0, 'En millièmes : 99, 450 et 500. Le plus long n’est pas le plus grand !'],
            ['Quel nombre est au point A ?\n% droite 4,17 4,18 0,001 : 4,175=A', ['4,175', '4,0175', '4,75', '4,157'], 0, 'Chaque pas vaut 0,001. A est au cinquième pas après 4,17 : 4,175.'],
            ['4,50 = 4,5', ['Vrai', 'Faux'], 0, 'Un zéro à la fin après la virgule ne change pas le nombre.'],
            ['0,08 = 8/1000', ['Vrai', 'Faux'], 1, '0,08 est 8 centièmes : 8/100. 8 millièmes s’écrivent 0,008.'],
            ['Une balance affiche 1,208 kg. Cela fait :', ['1 kg 208 g', '1 kg 28 g', '1 kg 20 g', '1 kg 2 080 g'], 0, '0,208 kg = 208 g, car 1 g = 0,001 kg.'],
          ],
        },
      ],
    },
  ],
}
