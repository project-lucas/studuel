// Mathématiques — CM1, lot B : fractions, nombres décimaux, calcul mental (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Au CM1 : décimaux jusqu’aux centièmes ;
// additions de fractions de même dénominateur ou dont l’un est multiple de l’autre.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm1-b.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM1 (B)',

  motif: 'Le primaire, lot CM1 : calcul sur les fractions, nombres décimaux, calcul mental.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 7,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Ajouter et soustraire des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Des parts de pizza qui s’ajoutent : on garde le bas.',
            retenir: [
              'Même dénominateur : j’additionne les numérateurs, le dénominateur reste.',
              '2/8 + 3/8 = 5/8 et 7/5 − 3/5 = 4/5.',
              'Si l’un est multiple de l’autre : 1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
            ],
            image: 'two slices of pizza next to a pizza with two missing slices, on a white background',
          },
          lecon: {
            titre: 'Des parts qui s’additionnent',
            cours: `Inès mange 2 parts d’une pizza coupée en 8, puis Tom en mange 3 autres. Quelle fraction de la pizza ont-ils mangée à eux deux ? On additionne des fractions !

## Même dénominateur
Les parts ont la même taille : on les compte ensemble. Le **dénominateur** (en bas) ne change pas. On additionne seulement les **numérateurs** (en haut).

% fraction barre 2/8 ; 3/8 ; 5/8

= 2/8 + 3/8 = 5/8

## Soustraire
C’est pareil : on enlève des parts. S’il y a 7/5 de tarte et qu’on en mange 3/5, il reste 4/5.

= 7/5 − 3/5 = 4/5

## Un dénominateur multiple de l’autre
Pour ajouter 1/2 et 1/4, les parts n’ont pas la même taille. On coupe chaque moitié en quarts : 1/2 = 2/4.

% fraction barre 1/2 ; 2/4

= 1/2 + 1/4 = 2/4 + 1/4 = 3/4

!> 2/8 + 3/8 ne fait pas 5/16 : on n’additionne jamais les dénominateurs !

> Même dénominateur : j’additionne les nombres du haut et je garde celui du bas.`,
          },
          questions: [
            ['3/7 + 2/7 = ?', ['5/7', '5/14', '6/7', '1/7'], 0, 'Même dénominateur : 3 + 2 = 5, et le 7 reste. On obtient 5/7.'],
            ['9/10 − 4/10 = ?', ['5/10', '13/10', '5/20', '4/10'], 0, '9 dixièmes moins 4 dixièmes : 9 − 4 = 5. Donc 5/10.'],
            ['Léo mange 1/6 d’un gâteau et Awa 2/6. Ils ont mangé 3/6 du gâteau.', ['Vrai', 'Faux'], 0, 'Même dénominateur : 1 + 2 = 3. Ils ont mangé 3/6.'],
            ['On réunit les deux parts coloriées. Quelle fraction en tout ?\n% fraction barre 2/8 ; 3/8', ['5/8', '5/16', '6/8', '1/8'], 0, '2 huitièmes + 3 huitièmes = 5 huitièmes : 5/8.'],
            ['Combien faut-il ajouter à 4/9 pour faire 1 tout entier ?\n% fraction disque 4/9', ['5/9', '4/9', '9/4', '1/9'], 0, 'Un tout, c’est 9/9. Et 9 − 4 = 5 : il manque 5/9.'],
            ['Zoé a 6/8 de litre de jus. Elle en boit 1/8 de litre. Il reste :', ['5/8 L', '7/8 L', '6/8 L', '5/16 L'], 0, '6/8 − 1/8 = 5/8 : il reste 5/8 de litre.'],
            ['1/2 + 1/4 = ?', ['3/4', '2/6', '2/4', '1/6'], 0, '1/2 = 2/4. Donc 2/4 + 1/4 = 3/4.'],
            ['3/4 − 1/8 = 2/4', ['Vrai', 'Faux'], 1, '3/4 = 6/8. Donc 6/8 − 1/8 = 5/8, et non 2/4.'],
            ['Lina verse 3/4 de litre de lait, puis encore 3/4 de litre. Quel total ?', ['6/4 L', '6/8 L', '3/4 L', '9/4 L'], 0, '3/4 + 3/4 = 6/4, soit 1 L et 2/4 L : plus d’un litre.'],
            ['La barre A montre 7/8, la barre B montre 3/8. De combien A dépasse-t-elle B ?\n% fraction barre 7/8 ; 3/8', ['4/8', '10/8', '4/16', '3/8'], 0, '7/8 − 3/8 = 4/8 : A dépasse B de 4 huitièmes.'],
            ['Tom mange 1/4 d’une tarte et Noé 3/8 de la même tarte. En tout ?', ['5/8', '4/12', '4/8', '5/12'], 0, '1/4 = 2/8. Donc 2/8 + 3/8 = 5/8.'],
            ['Sur la droite, A est à 3/4. Inès avance de 4/4. Où arrive-t-elle ?\n% droite 0 2 1/4 : 3/4=A', ['7/4', '7/8', '4/4', '1/4'], 0, '3/4 + 4/4 = 7/4. Elle dépasse 1 (4/4).'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Prendre une fraction d’une quantité',
          axe: 'Fractions',
          fiche: {
            accroche: 'La moitié, le quart, les trois quarts : combien en tout ?',
            retenir: [
              'Prendre 1/4 de 20, c’est partager 20 en 4 : 20 ÷ 4 = 5.',
              'Pour 3/4 de 20 : je cherche 1/4 (5), puis je prends 3 fois : 15.',
              'La moitié, c’est ÷ 2 ; le tiers, ÷ 3 ; le quart, ÷ 4.',
            ],
            image: 'a box of twelve colorful chocolates with three of them taken out, on a white background',
          },
          lecon: {
            titre: 'Le tiers, le quart, les trois quarts',
            cours: `Les 24 élèves de la classe de Lou partent en sortie. Le tiers d’entre eux va à la piscine. Combien d’élèves cela fait-il ?

## Le tiers, le quart, la moitié
Prendre **1/3** de 24, c’est partager 24 en **3 parts égales** et garder une part.

% objets bille 3x8

= 1/3 de 24 = 24 ÷ 3 = 8

De même, le quart se trouve avec ÷ 4 et la moitié avec ÷ 2.

## Plusieurs parts
Pour prendre **3/4** de 20, on cherche d’abord 1/4, puis on prend 3 fois cette part.

% schema 20 : 5 ; 5 ; 5 ; 5

= 1/4 de 20 = 5, donc 3/4 de 20 = 3 × 5 = 15

## Les durées
Une heure dure 60 minutes. Un quart d’heure, c’est 60 ÷ 4 = 15 minutes.

!> 1/4 de 20 n’est pas 20 − 4 : c’est 20 ÷ 4 = 5 !

> Je divise par le dénominateur, puis je multiplie par le numérateur.`,
          },
          questions: [
            ['Quelle est la moitié de 18 ?', ['9', '36', '16', '6'], 0, 'La moitié, c’est ÷ 2 : 18 ÷ 2 = 9.'],
            ['Quel est le quart de ces 20 billes ?\n% objets bille 20', ['5', '16', '80', '4'], 0, 'Le quart, c’est ÷ 4 : 20 ÷ 4 = 5.'],
            ['Le quart de 40 est 10.', ['Vrai', 'Faux'], 0, '40 ÷ 4 = 10.'],
            ['Quel est le dixième de 50 ?', ['5', '500', '40', '10'], 0, '1/10 de 50 = 50 ÷ 10 = 5.'],
            ['Jade a 12 cookies et en donne le tiers. Combien en donne-t-elle ?\n% objets cookie 12', ['4', '9', '36', '3'], 0, 'Le tiers, c’est ÷ 3 : 12 ÷ 3 = 4 cookies.'],
            ['Sami a 30 € et dépense la moitié. Combien dépense-t-il ?', ['15 €', '60 €', '10 €', '28 €'], 0, '30 ÷ 2 = 15. Il dépense 15 €.'],
            ['Combien font les 3/4 de 20 ?', ['15', '5', '23', '60'], 0, '1/4 de 20 = 5, puis 3 × 5 = 15.'],
            ['Cette barre représente 20 cm. Combien de cm sont coloriés ?\n% fraction barre 3/5', ['12 cm', '4 cm', '15 cm', '8 cm'], 0, '1/5 de 20 = 4, donc 3/5 = 3 × 4 = 12 cm.'],
            ['Les 2/3 de 18 font 9.', ['Vrai', 'Faux'], 1, '18 ÷ 3 = 6, puis 2 × 6 = 12, et non 9.'],
            ['Awa a 40 images. Elle en donne les 3/8. Combien en donne-t-elle ?', ['15', '5', '24', '32'], 0, '40 ÷ 8 = 5, puis 3 × 5 = 15 images.'],
            ['Un match dure 90 min. La barre montre le temps déjà joué. Combien reste-t-il ?\n% fraction barre 1/3', ['60 min', '30 min', '87 min', '45 min'], 0, '1/3 de 90 = 30 min jouées. Il reste 90 − 30 = 60 min.'],
            ['Dans une classe de 28 élèves, les 3/4 ont un animal. Combien n’en ont pas ?', ['7', '21', '25', '4'], 0, '28 ÷ 4 = 7 : 3/4 font 21. Sans animal : 28 − 21 = 7.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les fractions décimales',
          axe: 'Nombres décimaux',
          fiche: {
            accroche: 'Dixièmes et centièmes : couper en 10 ou en 100.',
            retenir: [
              'Une fraction décimale a pour dénominateur 10 ou 100.',
              '1 dixième = 1/10 ; 1 centième = 1/100 ; 1 = 10/10 = 100/100.',
              '3/10 = 30/100, car un dixième est fait de 10 centièmes.',
            ],
            image: 'a flat square toy board made of one hundred small squares, a few of them colored, on a white background',
          },
          lecon: {
            titre: 'Couper en dix, couper en cent',
            cours: `Une réglette d’un mètre est coupée en 10 morceaux égaux. Chaque morceau est un dixième de la réglette. Et si on coupait encore chaque morceau en 10 ?

## Les dixièmes
Quand on coupe un tout en **10 parts égales**, chaque part vaut **1/10**, un **dixième**.

% fraction barre 3/10

= 3/10 se lit « trois dixièmes »

## Les centièmes
Coupons chaque dixième en 10. Le tout est alors en **100 parts** : chaque part vaut **1/100**, un **centième**.

% grille 10x10 : a1-c10

Ici, 30 cases sur 100 sont coloriées : c’est la même part que 3 dixièmes.

## Des fractions décimales
Une **fraction décimale** a pour dénominateur 10 ou 100.

= 3/10 = 30/100

Dix dixièmes font un entier, et cent centièmes aussi : 10/10 = 1 et 100/100 = 1.

!> 1/10 est plus grand que 1/100 : plus on coupe, plus les parts sont petites !

> Dixième : 10 parts dans le tout. Centième : 100 parts dans le tout.`,
          },
          questions: [
            ['Comment lit-on 7/10 ?', ['sept dixièmes', 'dix septièmes', 'sept centièmes', 'soixante-dix'], 0, 'Le dénominateur 10 se lit « dixièmes » : sept dixièmes.'],
            ['Quelle fraction est coloriée ?\n% fraction barre 4/10', ['4/10', '6/10', '4/100', '10/4'], 0, '4 parts coloriées sur 10 parts égales : 4/10.'],
            ['Un centième, c’est un tout coupé en 100 parts égales.', ['Vrai', 'Faux'], 0, 'Chaque part vaut 1/100, un centième.'],
            ['Combien y a-t-il de dixièmes dans 1 entier ?', ['10', '100', '1', '9'], 0, 'Un entier est coupé en 10 parts : 10 dixièmes.'],
            ['Quelle fraction de la grille est coloriée ?\n% grille 10x10 : a1-e10', ['50/100', '5/100', '50/10', '10/50'], 0, '5 colonnes de 10 cases : 50 cases sur 100, soit 50/100.'],
            ['Quelle fraction décimale est égale à 1 ?', ['100/100', '1/100', '10/100', '1/10'], 0, 'Cent centièmes font un entier : 100/100 = 1.'],
            ['3/10 = ?/100', ['30', '3', '300', '13'], 0, 'Un dixième vaut 10 centièmes : 3/10 = 30/100.'],
            ['Que vaut 6/10 + 3/10 ?', ['9/10', '9/20', '9/100', '18/10'], 0, 'Même dénominateur : 6 + 3 = 9, donc 9/10.'],
            ['25/100 est plus petit que 1/10.', ['Vrai', 'Faux'], 1, '1/10 = 10/100. Et 25/100 est plus grand que 10/100.'],
            ['Quelle fraction est au point A ?\n% droite 0 1 1/10 : 7/10=A', ['7/10', '7/100', '3/10', '10/7'], 0, 'Chaque pas vaut 1/10. A est au 7e pas : 7/10.'],
            ['Comment écrire 12/10 avec un entier et une fraction ?', ['1 + 2/10', '2 + 1/10', '1 + 1/10', '10 + 2/10'], 0, '10/10 = 1, et il reste 2/10 : 12/10 = 1 + 2/10.'],
            ['Quelle fraction de la grille est coloriée ?\n% grille 10x10 : a1-j3', ['30/100', '3/100', '30/10', '3/30'], 0, '3 lignes de 10 cases : 30 cases sur 100, soit 30/100.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les nombres à virgule',
          axe: 'Nombres décimaux',
          fiche: {
            accroche: 'Un nombre, une virgule : les parts sont à droite.',
            retenir: [
              'La virgule sépare la partie entière de la partie décimale.',
              'Dans 3,45 : 3 unités, 4 dixièmes et 5 centièmes.',
              '3,45 = 3 + 4/10 + 5/100 = 345/100.',
            ],
            image: 'a wooden ruler with centimeters and millimeters and a small pencil laid on it, on a white background',
          },
          lecon: {
            titre: 'Les chiffres après la virgule',
            cours: `Au sport, Zoé saute 3,45 m en longueur. Que veulent dire les chiffres après la virgule ? Ce sont des morceaux de mètre !

## La virgule
La **virgule** sépare la **partie entière** (les mètres entiers) de la **partie décimale** (ce qui reste).

% numeration 3,45

## Dixièmes et centièmes
Après la virgule, le premier chiffre compte les **dixièmes** et le deuxième les **centièmes**.

= 3,45 = 3 + 4/10 + 5/100

## Sur la droite
Entre 3 et 4, on place les dixièmes. Le point A est à 3,4.

% droite 3 4 0,1 : 3,4=A

## En fraction
3,45 se lit « 3 unités et 45 centièmes ». On l’écrit aussi 345/100.

!> 3,4 n’est pas 3,04 : le chiffre juste après la virgule compte les dixièmes !

> Après la virgule : d’abord les dixièmes, puis les centièmes.`,
          },
          questions: [
            ['Quel est le chiffre des dixièmes ?\n% numeration 5,86', ['8', '5', '6', '86'], 0, 'Le premier chiffre après la virgule compte les dixièmes : 8.'],
            ['Quel nombre est écrit dans le tableau ?\n% numeration 7,25', ['7,25', '72,5', '7,025', '725'], 0, '7 unités, 2 dixièmes, 5 centièmes : 7,25.'],
            ['Dans 4,7, le chiffre 7 compte les dixièmes.', ['Vrai', 'Faux'], 0, 'Le 7 est juste après la virgule : ce sont des dixièmes.'],
            ['Comment lit-on 2,3 ?', ['2 unités et 3 dixièmes', '2 unités et 3 centièmes', '23 unités', '2 dixièmes et 3 unités'], 0, 'Le 3 est juste après la virgule : 3 dixièmes.'],
            ['Quel nombre vaut 5 + 3/10 ?', ['5,3', '5,03', '8', '53'], 0, '3/10 = 3 dixièmes : 5 + 3/10 = 5,3.'],
            ['Quel nombre est au point A ?\n% droite 2 3 0,1 : 2,4=A', ['2,4', '2,04', '3,4', '2,1'], 0, 'Chaque pas vaut 0,1. A est au 4e pas après 2 : 2,4.'],
            ['Comment s’écrit « 6 unités et 7 centièmes » ?', ['6,07', '6,7', '67', '6,007'], 0, '7 centièmes : le 7 va au 2e rang après la virgule, soit 6,07.'],
            ['Quel nombre est au point A ?\n% droite 1 1,1 0,01 : 1,04=A', ['1,04', '1,4', '1,004', '1,1'], 0, 'Chaque pas vaut 0,01. A est au 4e pas après 1 : 1,04.'],
            ['3,5 = 3 + 5/100', ['Vrai', 'Faux'], 1, 'Le 5 compte les dixièmes : 3,5 = 3 + 5/10.'],
            ['Quelle écriture décimale vaut 7/10 ?', ['0,7', '0,07', '7,1', '70'], 0, '7 dixièmes : 0 unité et 7 dixièmes, soit 0,7.'],
            ['Comment s’écrit 45/100 avec une virgule ?', ['0,45', '4,5', '45,100', '0,045'], 0, '45 centièmes = 4 dixièmes et 5 centièmes : 0,45.'],
            ['Zoé a sauté 3 m et 8 cm. Combien de mètres cela fait-il ?', ['3,08 m', '3,8 m', '38 m', '3,008 m'], 0, '8 cm = 8 centièmes de mètre : 3,08 m.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer et ranger des décimaux',
          axe: 'Nombres décimaux',
          fiche: {
            accroche: 'Qui a sauté le plus loin : 2,5 m ou 2,45 m ?',
            retenir: [
              'Je compare les unités, puis les dixièmes, puis les centièmes.',
              'Un zéro à la fin de la partie décimale ne change rien : 2,5 = 2,50.',
              '2,45 < 2,5, car 4 dixièmes sont moins que 5 dixièmes.',
            ],
            image: 'three wooden sticks of different lengths lined up from shortest to longest, on a white background',
          },
          lecon: {
            titre: 'Qui a sauté le plus loin ?',
            cours: `Au saut en longueur, Noé saute 2,5 m et Awa saute 2,45 m. Qui a gagné ? Attention : 45 est plus grand que 5, mais ce n’est pas ce qui compte !

## Comparer
On compare de gauche à droite : d’abord les unités, puis les dixièmes, puis les centièmes.

= 2,5 et 2,45 : unités égales ; dixièmes 5 > 4

Donc 2,5 > 2,45 : **Noé** a gagné.

## Ajouter un zéro
Un zéro à la fin de la partie décimale ne change pas la valeur du nombre.

= 2,5 = 2,50

Avec 2,50 et 2,45, on voit mieux : 50 centièmes sont plus que 45 centièmes.

% droite 2 3 0,1 : 2,45=A 2,5=B

## Ranger
**Croissant** : du plus petit au plus grand. **Décroissant** : du plus grand au plus petit. Sur la droite, le plus grand est le plus à droite.

% droite 3 4 0,1 : 3,1=A 3,6=B 3,9=C

Ici, du plus petit au plus grand : A, B, C.

!> 2,45 n’est pas plus grand que 2,5 : on ne compare pas 45 et 5 !

> Je compare les unités, puis les dixièmes, puis les centièmes. Je peux ajouter des zéros.`,
          },
          questions: [
            ['Quel signe convient : 3,2 … 2,9 ?', ['>', '<', '=', '≠'], 0, '3 unités sont plus que 2 unités : 3,2 > 2,9.'],
            ['Quel nombre est le plus grand ?', ['4,8', '4,08', '4,18', '4,01'], 0, '4,8 a 8 dixièmes ; 4,18 n’en a que 1. Le plus grand est 4,8.'],
            ['5,6 = 5,60', ['Vrai', 'Faux'], 0, 'Un zéro à la fin de la partie décimale ne change rien.'],
            ['Quel point représente le plus petit nombre ?\n% droite 1 2 0,1 : 1,8=A 1,3=B 1,6=C 1,5=D', ['B', 'A', 'C', 'D'], 0, 'Le plus petit est le plus à gauche : B, à 1,3.'],
            ['Quel nombre est égal à 7,3 ?', ['7,30', '7,03', '73,0', '37'], 0, '7,3 = 7,30 : on ajoute un zéro sans changer la valeur.'],
            ['Quel nombre est plus grand que A ?\n% droite 0 1 0,1 : 0,4=A', ['0,7', '0,04', '0,3', '0,35'], 0, 'A est à 0,4. Seul 0,7 est plus grand : 7 dixièmes > 4 dixièmes.'],
            ['Range du plus petit au plus grand : 2,5 ; 2,05 ; 2,15.', ['2,05 ; 2,15 ; 2,5', '2,5 ; 2,15 ; 2,05', '2,15 ; 2,05 ; 2,5', '2,05 ; 2,5 ; 2,15'], 0, '2,05 (0 dixième), puis 2,15 (1 dixième), puis 2,5 (5 dixièmes).'],
            ['A est plus grand que B.\n% droite 2 3 0,1 : 2,45=A 2,5=B', ['Vrai', 'Faux'], 1, 'B est plus à droite : 2,5 > 2,45.'],
            ['Quel nombre est compris entre 3,4 et 3,5 ?', ['3,45', '3,54', '3,35', '3,6'], 0, '3,4 = 3,40 et 3,5 = 3,50 : 3,45 est entre les deux.'],
            ['Noé court en 12,3 s, Lina en 12,29 s, Yanis en 12,31 s. Qui est le plus rapide ?', ['Lina', 'Noé', 'Yanis', 'Ils sont à égalité'], 0, '12,29 < 12,30 < 12,31. Le plus petit temps gagne : Lina.'],
            ['Quel nombre est égal à 0,60 ?', ['0,6', '0,06', '6', '0,606'], 0, '0,60 = 0,6 : on enlève le zéro de la fin.'],
            ['Quel nombre peut se placer entre A et B ?\n% droite 1 2 0,1 : 1,2=A 1,3=B', ['1,25', '1,4', '1,15', '1,32'], 0, 'A = 1,20 et B = 1,30. 1,25 est entre les deux.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les stratégies de calcul',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Calculer vite dans sa tête : les bonnes astuces.',
            retenir: [
              'Pour + 9, j’ajoute 10 et j’enlève 1 : 36 + 9 = 46 − 1 = 45.',
              'Je complète : de 64 à 100, il manque 6 puis 30, soit 36.',
              'Je décompose : 7 × 12 = 7 × 10 + 7 × 2 = 84.',
            ],
            image: 'a small abacus with colorful beads, on a white background',
          },
          lecon: {
            titre: 'Des astuces pour aller vite',
            cours: `À la cantine, 36 élèves sont déjà assis et 9 de plus arrivent. Malo trouve le total dans sa tête, sans poser l’opération. Voici ses astuces !

## Ajouter 9
Ajouter 9, c’est ajouter 10 puis enlever 1 : on compense.

= 36 + 9 = 36 + 10 − 1 = 45

## Compléter
Pour aller vite, je cherche ce qui manque pour arriver au nombre rond suivant.

% boite 7+3

De 7 à 10, il manque 3. Pareil pour 64 : de 64 à 70, il manque 6, puis de 70 à 100, il manque 30.

% droite 60 100 10 nombres : 64=A

= 100 − 64 = 6 + 30 = 36

## Décomposer
Je coupe un nombre en morceaux faciles, puis je recolle.

= 7 × 12 = 7 × 10 + 7 × 2 = 70 + 14 = 84

Pour multiplier par 5, je multiplie par 10 et je prends la moitié.

= 5 × 18 = 180 ÷ 2 = 90

!> Pour + 9, on enlève 1 après avoir ajouté 10 : 36 + 10 + 1 serait faux !

> Je choisis l’astuce : compenser, compléter ou décomposer.`,
          },
          questions: [
            ['47 + 9 = ?', ['56', '57', '55', '46'], 0, '47 + 10 = 57, puis on enlève 1 : 56.'],
            ['De 70 à 100, combien manque-t-il ?\n% droite 70 100 10 nombres : 70=A 100', ['30', '3', '40', '170'], 0, '70 + 30 = 100. Il manque 30.'],
            ['Pour ajouter 9, on peut ajouter 10 puis enlever 1.', ['Vrai', 'Faux'], 0, '+ 10 − 1 = + 9 : c’est l’astuce de la compensation.'],
            ['25 × 4 = ?', ['100', '80', '1 000', '29'], 0, '25 + 25 + 25 + 25 = 100. Quatre quarts de 100 !'],
            ['La moitié de 86 est :', ['43', '42', '83', '44'], 0, '80 ÷ 2 = 40 et 6 ÷ 2 = 3 : 40 + 3 = 43.'],
            ['De 64 à 100, combien manque-t-il ?\n% droite 60 100 10 nombres : 64=A', ['36', '46', '34', '44'], 0, '64 + 6 = 70, puis 70 + 30 = 100 : 6 + 30 = 36.'],
            ['7 × 12 = ?', ['84', '74', '82', '19'], 0, '7 × 10 = 70 et 7 × 2 = 14 : 70 + 14 = 84.'],
            ['Combien de pommes ? Astuce : 4 × 10 − 4.\n% objets pomme 4x9', ['36', '40', '13', '44'], 0, '4 × 9 = 4 × 10 − 4 = 40 − 4 = 36.'],
            ['98 + 15 = 114', ['Vrai', 'Faux'], 1, '98 + 2 = 100, puis 100 + 13 = 113, et non 114.'],
            ['Yanis a ces billets et dépense 64 €. Combien lui reste-t-il ?\n% monnaie 50€ 20€ 20€ 10€', ['36 €', '46 €', '44 €', '164 €'], 0, 'Il a 100 €. 100 − 64 = 36 : il lui reste 36 €.'],
            ['4 × 23 = ?', ['92', '812', '83', '72'], 0, '4 × 20 = 80 et 4 × 3 = 12 : 80 + 12 = 92.'],
            ['2 × 49 = ?', ['98', '88', '418', '100'], 0, '2 × 50 = 100, moins 2 × 1 = 2 : 98.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ajouter et soustraire des décimaux',
          axe: 'Opérations',
          fiche: {
            accroche: 'Aligner les virgules : la clé de la colonne.',
            retenir: [
              'Je pose en colonnes : virgule sous virgule.',
              'Je complète avec des zéros : 4,5 devient 4,50.',
              'Je calcule comme avec des entiers, puis je recopie la virgule.',
            ],
            image: 'a small wicker shopping basket with a few fruits and a blank price tag, on a white background',
          },
          lecon: {
            titre: 'Poser avec des virgules',
            cours: `Inès achète un cahier à 3,45 € et un stylo à 1,80 €. Combien paie-t-elle ? Il faut poser l’addition avec des nombres à virgule.

## Aligner les virgules
On écrit les nombres en colonnes : unités sous unités, dixièmes sous dixièmes, centièmes sous centièmes. Les **virgules** sont l’une sous l’autre.

% numeration 3,45

## Additionner
On additionne comme des entiers, de droite à gauche, avec les retenues. On recopie la virgule dans le résultat.

= 3,45 + 1,80 = 5,25

% droite 0 6 1 nombres : 3,45=A 5,25=B

## Soustraire
Si un nombre a moins de chiffres, on complète avec des zéros : 5 devient 5,00.

= 5 − 1,80 = 5,00 − 1,80 = 3,20

!> 4,5 + 2,35 ne fait pas 2,80 : on aligne les virgules, pas les derniers chiffres !

> Virgule sous virgule, des zéros pour compléter, et je recopie la virgule.`,
          },
          questions: [
            ['2,5 + 1,3 = ?', ['3,8', '3,08', '38', '1,2'], 0, '5 dixièmes + 3 dixièmes = 8 dixièmes, et 2 + 1 = 3 : 3,8.'],
            ['6,4 + 2,3 = ?', ['8,7', '8,07', '4,1', '87'], 0, '4 + 3 = 7 dixièmes, 6 + 2 = 8 unités : 8,7.'],
            ['3,5 + 1,5 = 5', ['Vrai', 'Faux'], 0, '5 + 5 = 10 dixièmes, soit 1 unité : 3,5 + 1,5 = 5,0 = 5.'],
            ['5,8 − 2,3 = ?', ['3,5', '3,05', '8,1', '7,5'], 0, '8 − 3 = 5 dixièmes et 5 − 2 = 3 unités : 3,5.'],
            ['Quelle somme d’argent est représentée ?\n% monnaie 5€ 2€ 50c 20c', ['7,70 €', '7,07 €', '77 €', '7,20 €'], 0, '5 + 2 = 7 €, puis 50 c + 20 c = 70 c : 7,70 €.'],
            ['Zoé a ces billets et pièces. Elle achète une gomme à 1,50 €. Il lui reste :\n% monnaie 5€ 2€', ['5,50 €', '6,50 €', '5,05 €', '8,50 €'], 0, '7,00 − 1,50 = 5,50. Il reste 5,50 €.'],
            ['Inès paie un cahier à 3,45 € et un stylo à 1,80 €. Total ?', ['5,25 €', '4,25 €', '5,15 €', '5,05 €'], 0, '5 + 0 = 5, 4 + 8 = 12 (je retiens 1), 3 + 1 + 1 = 5 : 5,25 €.'],
            ['8 − 2,5 = 6,5', ['Vrai', 'Faux'], 1, '8 = 8,0. Donc 8,0 − 2,5 = 5,5, et non 6,5.'],
            ['Quelle est la distance de A à B ?\n% droite 0 6 1 nombres : 1,5=A 4,25=B', ['2,75', '3,25', '2,25', '5,75'], 0, '4,25 − 1,50 = 2,75.'],
            ['12,5 + 4,75 = ?', ['17,25', '16,25', '17,75', '7,75'], 0, '12,50 + 4,75 : 0 + 5 = 5, 5 + 7 = 12 (retenue), 2 + 4 + 1 = 7, puis 1 : 17,25.'],
            ['Un ruban mesure 10 m. Yanis en coupe 3,6 m. Il en reste :\n% schema 10 : 3,6 ; ?', ['6,4 m', '7,4 m', '6,6 m', '13,6 m'], 0, '10,0 − 3,6 = 6,4. Il reste 6,4 m.'],
            ['Un sac pèse 9,3 kg. On en retire 4,75 kg de pommes. Il pèse maintenant :', ['4,55 kg', '5,55 kg', '4,45 kg', '14,05 kg'], 0, '9,30 − 4,75 = 4,55 kg.'],
          ],
        },
      ],
    },
  ],
}
