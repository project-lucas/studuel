// Mathématiques — CM2, lot B : calcul mental, opérations, problèmes, algèbre (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm2-b.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM2 (B)',

  motif: 'Le primaire, lot CM2 : calcul, opérations, problèmes, algèbre.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 10,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Multiplier et diviser par 10, 100, 1 000',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Les chiffres glissent, la virgule ne bouge pas !',
            retenir: [
              'Multiplier par 10, 100, 1 000 : chaque chiffre monte de 1, 2, 3 rangs.',
              'Diviser par 10, 100, 1 000 : chaque chiffre descend de 1, 2, 3 rangs.',
              'Je n’ajoute pas un zéro à un décimal : 3,5 × 10 = 35.',
            ],
            image: 'a row of ten identical pencils tied together with a ribbon',
          },
          lecon: {
            titre: 'Les chiffres glissent',
            cours: `Un stylo coûte **0,35 €**. Combien coûtent 10 stylos ? Et 100 ?

## Multiplier par 10, 100, 1 000
Quand on multiplie par **10**, chaque chiffre devient **dix fois plus grand** : il monte d’un rang vers la gauche.

% numeration 3,7

= 3,7 × 10 = 37

Par **100**, il monte de deux rangs. Par **1 000**, de trois rangs.

= 0,35 × 100 = 35

Les 100 stylos coûtent **35 €**.

## Diviser par 10, 100, 1 000
Diviser, c’est l’inverse : chaque chiffre descend vers la droite.

= 4 500 ÷ 100 = 45

= 85 ÷ 10 = 8,5

% droite 0 100 10 : 85=A

## Des zéros pour combler
Quand un rang est vide, on met un zéro : 7,3 × 100 = 730.

!> On n’ajoute pas un zéro à la fin d’un nombre décimal ! 3,5 × 10 = 35, et non 3,50.

## Avec les unités
4 500 g ÷ 1 000 = 4,5 kg. Et 2,5 m × 100 = 250 cm.

> Multiplier par 10, 100 ou 1 000, c’est monter de 1, 2 ou 3 rangs. Diviser, c’est descendre.`,
          },
          questions: [
            ['45 × 10 = ?', ['450', '4,5', '405', '4 500'], 0, 'Chaque chiffre monte d’un rang : 45 devient 450.'],
            ['7,3 × 100 = ?', ['730', '73', '7,300', '703'], 0, 'Les chiffres montent de deux rangs : 7,3 devient 730.'],
            ['2 600 ÷ 100 = ?', ['26', '260', '2,6', '2 060'], 0, 'Les chiffres descendent de deux rangs : 2 600 devient 26.'],
            ['0,8 × 10 = 8', ['Vrai', 'Faux'], 0, 'Le 8 monte d’un rang : de 8 dixièmes, il passe à 8 unités.'],
            ['5,2 × 10 = 5,20', ['Vrai', 'Faux'], 1, '5,20 est égal à 5,2. Il faut faire monter les chiffres : 5,2 × 10 = 52.'],
            ['Quel est le résultat si on multiplie par 10 le nombre du tableau ?\n% numeration 4,5', ['45', '4,50', '450', '0,45'], 0, '4,5 × 10 : les chiffres montent d’un rang. On obtient 45.'],
            ['Un paquet coûte 3,25 €. Combien coûtent 100 paquets ?', ['325 €', '32,5 €', '3 250 €', '300,25 €'], 0, '3,25 × 100 : les chiffres montent de deux rangs. Cela fait 325 €.'],
            ['Lina a 4 500 g de farine. Cela fait combien de kilogrammes ?', ['4,5 kg', '45 kg', '0,45 kg', '450 kg'], 0, '1 kg = 1 000 g. 4 500 ÷ 1 000 = 4,5 kg.'],
            ['On multiplie par 10 le nombre du point A. Quel résultat ?\n% droite 0 1 0,1 : 0,3=A', ['3', '30', '0,03', '0,3'], 0, 'A est à 0,3. Et 0,3 × 10 = 3.'],
            ['■ × 1 000 = 6 400. Quel est le nombre ■ ?', ['6,4', '64', '0,64', '6 400 000'], 0, 'Il faut descendre de trois rangs : 6 400 ÷ 1 000 = 6,4.'],
            ['Diviser 85 par 10 donne 8,5.', ['Vrai', 'Faux'], 0, 'Le 5 descend d’un rang et devient 5 dixièmes : 8,5.'],
            ['Multiplier 0,06 par 100 donne 0,600.', ['Vrai', 'Faux'], 1, '0,600 est égal à 0,6. En réalité, 0,06 × 100 = 6.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les stratégies de calcul',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Calculer vite, sans poser, c’est un jeu d’astuces.',
            retenir: [
              'Je décompose : 6 × 23 = 6 × 20 + 6 × 3.',
              'Je compense : 99 + 47 = 100 + 47 − 1.',
              'Pour × 5 : je multiplie par 10, puis je prends la moitié.',
            ],
            image: 'a small magician hat with colorful number blocks coming out of it',
          },
          lecon: {
            titre: 'Des astuces pour calculer vite',
            cours: `Au marché, Awa soulève **6 caisses** de pommes de **23 kg** chacune. Combien de kilos en tout ? Pas besoin de poser l’opération : on peut le faire de tête avec des astuces.

## Décomposer
On coupe un nombre en morceaux faciles.

= 6 × 23 = 6 × 20 + 6 × 3 = 120 + 18 = 138

% schema ? : 120 ; 18

## Compenser
Pour ajouter 99, on ajoute 100 puis on retire 1.

= 99 + 47 = 100 + 47 − 1 = 146

Pour ajouter 9 : on ajoute 10 puis on retire 1.

## Compléter à la dizaine
Pour 38 + 7, on complète 38 jusqu’à 40.

% droite 35 50 1 : 38 40 45

= 38 + 2 = 40, puis 40 + 5 = 45

## Doubler, prendre la moitié
- × 4 : on double deux fois. 4 × 15 = 30 puis 60.
- × 5 : × 10 puis moitié. 5 × 18 = 180 ÷ 2 = 90.
- × 25 : 4 × 25 = 100 !

!> N’oublie pas la moitié à la fin : 5 × 18, ce n’est pas 180, c’est 90 !

> Pour calculer vite, je choisis la bonne astuce : décomposer, compenser, compléter ou doubler.`,
          },
          questions: [
            ['25 × 4 = ?', ['100', '90', '125', '29'], 0, '4 quarts de 100, c’est 100 : 25 × 4 = 100.'],
            ['99 + 36 = ?', ['135', '125', '134', '136'], 0, '99 + 36 = 100 + 36 − 1 = 135.'],
            ['5 × 14 = 70', ['Vrai', 'Faux'], 0, '10 × 14 = 140, puis la moitié : 70.'],
            ['9 × 7 = 56', ['Vrai', 'Faux'], 1, '10 × 7 = 70 puis 70 − 7 = 63. Donc 9 × 7 = 63.'],
            ['On décompose 23 = 20 + 3. Combien font 6 × 23 ?\n% schema ? : 120 ; 18', ['138', '126', '148', '123'], 0, '6 × 20 = 120, 6 × 3 = 18, puis 120 + 18 = 138.'],
            ['Quelle est la moitié de 86 ?', ['43', '42', '53', '34'], 0, 'La moitié de 80 est 40 et celle de 6 est 3 : 43.'],
            ['Un livre coûte 25 €. Malo en achète 8. Combien paie-t-il ?', ['200 €', '175 €', '160 €', '250 €'], 0, '25 × 4 = 100, donc 25 × 8 = 200 €.'],
            ['199 + 56 = ?', ['255', '245', '256', '254'], 0, '199 + 56 = 200 + 56 − 1 = 255.'],
            ['Combien y a-t-il de pommes en tout ?\n% objets pomme 3x8', ['24', '11', '32', '21'], 0, '3 rangées de 8 pommes : 3 × 8 = 24.'],
            ['Pour × 5, on peut multiplier par 10 puis diviser par 2.', ['Vrai', 'Faux'], 0, '5 = 10 ÷ 2. Donc 5 × 12 = 120 ÷ 2 = 60.'],
            ['78 − 19 = ?', ['59', '61', '57', '69'], 0, '78 − 19 = 78 − 20 + 1 = 59.'],
            ['8 × 25 = 160 + 5 = 165', ['Vrai', 'Faux'], 1, '8 × 25 = 8 × 20 + 8 × 5 = 160 + 40 = 200.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Multiplier un décimal par un entier',
          axe: 'Opérations',
          fiche: {
            accroche: 'Quatre baguettes à 1,35 € : quelle addition de pièces !',
            retenir: [
              'Je multiplie comme des entiers, sans penser à la virgule.',
              'Je place la virgule : autant de chiffres après que dans le décimal.',
              'Je vérifie avec un ordre de grandeur : 4 × 1,35 est proche de 4 × 1.',
            ],
            image: 'four crusty golden baguettes standing in a paper bag',
          },
          lecon: {
            titre: 'Quatre baguettes à 1,35 €',
            cours: `Une baguette coûte **1,35 €**. Inès en achète **4**. Combien paie-t-elle ?

## Avec des pièces
1,35 € se compose de 1 € + 20 c + 10 c + 5 c.

% monnaie 1€ 20c 10c 5c

Avec 4 baguettes, il y a 4 fois plus : c’est 4 € + 80 c + 40 c + 20 c.

## Sans la virgule
On multiplie 135 par 4, comme si le nombre était entier.

= 135 × 4 = 540

Puis on remet la virgule : 1,35 a **deux chiffres** après la virgule. Le résultat aussi.

= 4 × 1,35 = 5,40

Inès paie **5,40 €**.

% schema ? : 1,35 ; 1,35 ; 1,35 ; 1,35

## En décomposant
On sépare l’entier du reste.

= 4 × 1,35 = 4 × 1 + 4 × 0,35 = 4 + 1,40 = 5,40

!> Si tu oublies la virgule, tu écris 540 €. Pose-toi la question : est-ce que 4 baguettes peuvent coûter 540 € ?

## Un ordre de grandeur
1,35 est proche de 1. Donc 4 × 1,35 est proche de 4. Le résultat 5,40 est cohérent.

> Je multiplie sans la virgule, puis je la remets : le résultat a autant de chiffres après la virgule que le décimal de départ.`,
          },
          questions: [
            ['3 × 2,5 = ?', ['7,5', '75', '6,5', '0,75'], 0, '3 × 25 = 75, avec un chiffre après la virgule : 7,5.'],
            ['5 × 0,4 = ?', ['2', '20', '0,2', '1,2'], 0, '5 × 4 = 20, avec un chiffre après la virgule : 2,0 = 2.'],
            ['2 × 1,5 = 3', ['Vrai', 'Faux'], 0, '2 × 15 = 30, avec un chiffre après la virgule : 3,0 = 3.'],
            ['3 × 0,2 = 6', ['Vrai', 'Faux'], 1, '3 × 2 = 6, avec un chiffre après la virgule : 0,6.'],
            ['Léo a une somme. Il en possède deux fois plus. Combien a-t-il ?\n% monnaie 2€ 50c', ['5 €', '4,50 €', '2,25 €', '50 €'], 0, 'La somme est 2,50 €. Et 2 × 2,50 = 5 €.'],
            ['4 × 1,2 = ?', ['4,8', '48', '4,2', '5,2'], 0, '4 × 12 = 48, avec un chiffre après la virgule : 4,8.'],
            ['Une baguette coûte 1,35 €. Combien coûtent 4 baguettes ?', ['5,40 €', '54 €', '4,35 €', '4,20 €'], 0, '4 × 135 = 540, avec deux chiffres après la virgule : 5,40 €.'],
            ['6 × 0,25 = ?', ['1,5', '15', '1,30', '0,15'], 0, '6 × 25 = 150, avec deux chiffres après la virgule : 1,50 = 1,5.'],
            ['Trois amis paient 3,5 € chacun. Combien paient-ils en tout ?\n% schema ? : 3,5 ; 3,5 ; 3,5', ['10,5 €', '9,5 €', '105 €', '6,5 €'], 0, '3 × 35 = 105, avec un chiffre après la virgule : 10,5 €.'],
            ['5 × 1,2 = 6', ['Vrai', 'Faux'], 0, '5 × 12 = 60, avec un chiffre après la virgule : 6,0 = 6.'],
            ['Un ruban mesure 2,4 m. Zoé en achète 5. Quelle longueur a-t-elle ?', ['12 m', '10,4 m', '120 m', '1,2 m'], 0, '5 × 24 = 120, avec un chiffre après la virgule : 12 m.'],
            ['4 × 0,5 = 0,20', ['Vrai', 'Faux'], 1, '4 × 5 = 20, avec un chiffre après la virgule : 2,0 = 2.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La division décimale',
          axe: 'Opérations',
          fiche: {
            accroche: '7 € partagés entre 4 amis : il reste des centimes !',
            retenir: [
              'Quand il y a un reste, je continue avec la virgule.',
              'Je transforme le reste en dixièmes, puis en centièmes.',
              '7 ÷ 4 = 1,75.',
            ],
            image: 'a pile of euro coins being shared in four small piles',
          },
          lecon: {
            titre: 'Partager 7 euros entre 4 amis',
            cours: `Inès partage **7 €** entre **4 amis**. Chacun reçoit 1 €, mais il reste 3 € ! Que faire du reste ?

## Un reste, on continue
On ne s’arrête pas au reste : on le coupe en plus petits morceaux.

% schema 7 : ? ; ? ; ? ; ?

~ 7 ÷ 4 → 1 reste 3 → 30 dixièmes → 7 reste 2 → 20 centièmes → 5

## Étape par étape
1. 4 × 1 = 4. Il reste 3. On écrit la virgule au quotient.
2. 3 € = 30 dixièmes. 30 ÷ 4 = 7, car 4 × 7 = 28. Reste 2.
3. 2 dixièmes = 20 centièmes. 20 ÷ 4 = 5. Reste 0.

= 7 ÷ 4 = 1,75

Chaque ami reçoit **1,75 €**.

% monnaie 1€ 50c 20c 5c

## D’autres exemples
= 3 ÷ 2 = 1,5

= 1 ÷ 4 = 0,25

!> Quand tu as un reste de 3, tu ne mets pas « 1,3 » au quotient : 3 est un reste, pas un chiffre du quotient !

> Pour diviser jusqu’au bout, j’ajoute la virgule et des zéros au reste, et je continue la division.`,
          },
          questions: [
            ['6 ÷ 4 = ?', ['1,5', '1,2', '1,4', '2,5'], 0, '6 = 4 × 1 + 2. 20 dixièmes ÷ 4 = 5 dixièmes. Donc 1,5.'],
            ['9 ÷ 2 = ?', ['4,5', '4,1', '4,25', '5,5'], 0, '9 = 2 × 4 + 1. 10 dixièmes ÷ 2 = 5 dixièmes. Donc 4,5.'],
            ['5 ÷ 2 = 2,5', ['Vrai', 'Faux'], 0, '5 = 2 × 2 + 1. 10 dixièmes ÷ 2 = 5 dixièmes : 2,5.'],
            ['1 ÷ 4 = 0,4', ['Vrai', 'Faux'], 1, '10 dixièmes ÷ 4 = 2 reste 2, puis 20 centièmes ÷ 4 = 5. Donc 0,25.'],
            ['Deux amis se partagent cette somme à parts égales. Combien chacun ?\n% monnaie 5€', ['2,50 €', '2,05 €', '3 €', '2,25 €'], 0, '5 ÷ 2 = 2 reste 1. Puis 10 dixièmes ÷ 2 = 5 dixièmes. Donc 2,50 €.'],
            ['3 ÷ 5 = ?', ['0,6', '0,3', '0,35', '1,6'], 0, '30 dixièmes ÷ 5 = 6 dixièmes. Donc 0,6.'],
            ['On partage 7 € entre 4 amis. Combien reçoit chaque ami ?', ['1,75 €', '1,3 €', '1,34 €', '1,25 €'], 0, '7 ÷ 4 = 1 reste 3. 30 ÷ 4 = 7 reste 2. 20 ÷ 4 = 5. Donc 1,75 €.'],
            ['Un ruban de 9 m est coupé en 4 morceaux égaux. Quelle longueur fait un morceau ?\n% schema 9 : ? ; ? ; ? ; ?', ['2,25 m', '2,1 m', '2,5 m', '2,05 m'], 0, '9 ÷ 4 = 2 reste 1. 10 ÷ 4 = 2 reste 2. 20 ÷ 4 = 5. Donc 2,25 m.'],
            ['Noé partage 15 kg de pommes en 6 sacs égaux. Quelle masse dans un sac ?', ['2,5 kg', '2,3 kg', '2,9 kg', '3,1 kg'], 0, '15 = 6 × 2 + 3. 30 dixièmes ÷ 6 = 5 dixièmes. Donc 2,5 kg.'],
            ['Le quotient de 12 par 8 est 1,5.', ['Vrai', 'Faux'], 0, '12 = 8 × 1 + 4. 40 dixièmes ÷ 8 = 5 dixièmes. Donc 1,5.'],
            ['21 ÷ 4 = ?', ['5,25', '5,1', '5,5', '5,05'], 0, '21 = 4 × 5 + 1. 10 ÷ 4 = 2 reste 2. 20 ÷ 4 = 5. Donc 5,25.'],
            ['8 ÷ 5 = 1,3', ['Vrai', 'Faux'], 1, '8 = 5 × 1 + 3. 30 dixièmes ÷ 5 = 6 dixièmes. Donc 1,6.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les problèmes en plusieurs étapes',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Un problème, c’est une enquête : on avance étape par étape.',
            retenir: [
              'Je lis, je cherche la question, je repère les données utiles.',
              'Je fais un schéma, puis un calcul par étape.',
              'Je vérifie avec un ordre de grandeur et j’écris l’unité.',
            ],
            image: 'a magnifying glass above a small notebook with a pencil',
          },
          lecon: {
            titre: 'Résoudre un problème étape par étape',
            cours: `Awa achète **3 cahiers à 2,50 €** et **un stylo à 1,80 €**. Elle paie avec un billet de **10 €**. Combien la caissière lui rend-elle ?

## 1. Comprendre
Je cherche la question : « Combien la caissière rend-elle ? » Je repère les données : 3 cahiers, 2,50 € pièce, un stylo à 1,80 €, un billet de 10 €.

## 2. Faire un schéma
Le schéma montre ce qu’on cherche.

% schema 10 : ? ; ?

## 3. Calculer une étape à la fois
~ 3 × 2,50 → 7,50 € → 7,50 + 1,80 → 9,30 € → 10 − 9,30 → 0,70 €

% schema 9,30 : 7,50 ; 1,80

Elle dépense 9,30 €. La caissière lui rend **0,70 €**.

## 4. Vérifier
9,30 + 0,70 = 10. C’est bon ! Et on écrit une phrase avec l’unité : « La caissière rend 0,70 €. »

!> Il ne faut pas tout additionner : 3 + 2,50 + 1,80 + 10 n’a aucun sens. Chaque nombre a un rôle.

> Pour un problème à plusieurs étapes, je lis la question, je cherche ce qu’il me manque, je calcule étape par étape et je vérifie.`,
          },
          questions: [
            ['Un cahier coûte 3 €. Tom achète 4 cahiers et un stylo à 2 €. Combien paie-t-il ?', ['14 €', '20 €', '9 €', '12 €'], 0, '4 × 3 = 12, puis 12 + 2 = 14 €.'],
            ['Lou a 20 €. Elle dépense 8 €, puis 5 €. Combien lui reste-t-il ?', ['7 €', '13 €', '17 €', '33 €'], 0, '8 + 5 = 13 dépensés. Puis 20 − 13 = 7 €.'],
            ['Pour résoudre un problème à deux étapes, il faut deux calculs.', ['Vrai', 'Faux'], 0, 'Chaque étape a son calcul : le premier donne une donnée pour le second.'],
            ['Dans un problème, on trouve toujours la réponse en additionnant tous les nombres.', ['Vrai', 'Faux'], 1, 'Il faut d’abord chercher la question. Les opérations dépendent de ce qu’on cherche.'],
            ['Paul a 35 billes dont 20 rouges. Les autres sont bleues. Combien sont bleues ?\n% schema 35 : 20 ; ?', ['15', '55', '20', '25'], 0, 'Le tout est 35, une partie est 20. L’autre partie : 35 − 20 = 15.'],
            ['Une boîte contient 12 œufs. Yanis achète 3 boîtes et 5 œufs sont cassés. Combien reste-t-il d’œufs intacts ?', ['31', '41', '7', '36'], 0, '3 × 12 = 36, puis 36 − 5 = 31.'],
            ['Awa achète 3 cahiers à 2,50 € et un stylo à 1,80 €. Elle paie avec 10 €. Combien lui rend-on ?', ['0,70 €', '2,50 €', '1,70 €', '0,80 €'], 0, '3 × 2,50 = 7,50 ; + 1,80 = 9,30 ; 10 − 9,30 = 0,70 €.'],
            ['Un car a 52 places. Il transporte 38 élèves et 4 adultes. Combien de places sont libres ?', ['10', '14', '18', '90'], 0, '38 + 4 = 42 personnes. Puis 52 − 42 = 10 places.'],
            ['Trois amis paient 12 € chacun, puis on leur rend 6 € en tout. Combien ont-ils dépensé ?\n% schema ? : 12 ; 12 ; 12', ['30 €', '42 €', '36 €', '24 €'], 0, '3 × 12 = 36, puis 36 − 6 = 30 €.'],
            ['Dans « 3 paquets de 6 biscuits, dont 4 mangés », il faut d’abord trouver 18.', ['Vrai', 'Faux'], 0, '3 × 6 = 18 biscuits. Ensuite on retire les 4 mangés : 14.'],
            ['Zoé lit 15 pages par jour pendant 6 jours. Son livre a 120 pages. Combien de pages lui reste-t-il ?', ['30', '105', '90', '135'], 0, '15 × 6 = 90 pages lues. Puis 120 − 90 = 30 pages.'],
            ['Une réponse sans unité (€, m, kg) est toujours complète.', ['Vrai', 'Faux'], 1, 'Il faut écrire l’unité : « 0,70 » seul ne dit pas si ce sont des euros ou des mètres.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dénombrer et optimiser',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Combien de menus possibles ? Et le moins de pièces ?',
            retenir: [
              'Je range les possibilités dans un tableau ou un arbre.',
              '2 entrées × 3 plats = 6 menus possibles.',
              'Pour optimiser, je commence par la plus grande pièce.',
            ],
            image: 'a lunch tray with a salad bowl a plate of pasta and a fruit',
          },
          lecon: {
            titre: 'Compter toutes les possibilités',
            cours: `À la cantine, le menu propose **2 entrées** (salade ou melon) et **3 plats** (pâtes, poisson ou pizza). Combien de repas différents peut-on composer ?

## Faire la liste dans un tableau
On croise les entrées avec les plats.

| Entrée | Pâtes | Poisson | Pizza |
| Salade | S-Pâtes | S-Poisson | S-Pizza |
| Melon | M-Pâtes | M-Poisson | M-Pizza |

% objets cookie 2x3

2 lignes, 3 colonnes : **6 repas** possibles.

## Le raccourci
Pour compter, on multiplie.

= 2 × 3 = 6

!> Il ne faut pas additionner ! 2 + 3 = 5, mais il y a bien 6 menus.

## Optimiser
Optimiser, c’est trouver la meilleure solution. Pour payer **8,70 €** avec le moins de pièces, on commence par la plus grande.

% monnaie 5€ 2€ 1€ 50c 20c

~ 5 € → 2 € → 1 € → 50 c → 20 c

Cela fait 5 pièces et billets. C’est le minimum.

## Une méthode sûre
On range toujours dans l’ordre : on n’oublie rien, on ne compte pas deux fois.

> Pour dénombrer, je fais un tableau ou je multiplie. Pour optimiser, je commence par le plus grand.`,
          },
          questions: [
            ['Léa a 3 pulls et 2 pantalons. Combien de tenues différentes peut-elle faire ?', ['6', '5', '3', '9'], 0, '3 × 2 = 6 tenues.'],
            ['2 entrées et 4 plats : combien de menus peut-on composer ?', ['8', '6', '2', '24'], 0, '2 × 4 = 8 menus.'],
            ['Avec 4 T-shirts et 2 shorts, on peut faire 8 tenues.', ['Vrai', 'Faux'], 0, '4 × 2 = 8 tenues.'],
            ['Avec 3 pantalons et 3 pulls, on peut faire 6 tenues.', ['Vrai', 'Faux'], 1, '3 × 3 = 9 tenues, pas 3 + 3.'],
            ['Zoé a 3 jus et 4 gâteaux. Chaque case montre un goûter possible. Combien de goûters ?\n% objets cookie 3x4', ['12', '7', '9', '16'], 0, '3 rangées de 4 cases : 3 × 4 = 12 goûters.'],
            ['On paie 7 € avec des billets de 5 € et des pièces de 2 € et 1 €. Combien de pièces et billets au minimum ?', ['2', '3', '4', '7'], 0, '5 € + 2 € = 7 €. Deux billets ou pièces suffisent.'],
            ['Pour payer 6,30 € avec 5 €, 1 €, 20 c et 10 c, combien de pièces et billets au minimum ?', ['4', '5', '6', '3'], 0, '5 + 1 + 0,20 + 0,10 = 6,30. Cela fait 4.'],
            ['Lina a 3 jupes, 2 hauts et 2 vestes. Combien de tenues complètes ?', ['12', '7', '6', '10'], 0, '3 × 2 × 2 = 12 tenues.'],
            ['Quelle somme est représentée ?\n% monnaie 5€ 2€ 1€ 50c 20c', ['8,70 €', '8,25 €', '7,70 €', '9,70 €'], 0, '5 + 2 + 1 + 0,50 + 0,20 = 8,70 €.'],
            ['Avec 2 entrées et 3 plats, Tom a 6 menus possibles.', ['Vrai', 'Faux'], 0, '2 × 3 = 6 menus.'],
            ['Un code se compose d’une lettre (A, B, C, D ou E) puis d’un chiffre (1 ou 2). Combien de codes ?', ['10', '7', '25', '52'], 0, '5 lettres × 2 chiffres = 10 codes.'],
            ['Pour optimiser, on prend toujours les plus petites pièces.', ['Vrai', 'Faux'], 1, 'On commence par les plus grandes pièces : on en utilise moins.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Trouver un nombre manquant',
          axe: 'Algèbre',
          fiche: {
            accroche: 'Une balance en équilibre cache toujours un nombre.',
            retenir: [
              'Je cherche le nombre qui rend l’égalité vraie.',
              'Pour une addition, je soustrais : ■ + 7 = 15, donc ■ = 15 − 7.',
              'Pour une multiplication, je divise : 4 × ■ = 28, donc ■ = 28 ÷ 4.',
            ],
            image: 'an old fashioned balance scale perfectly level with a small gift box',
          },
          lecon: {
            titre: 'La balance en équilibre',
            cours: `Sur une balance en équilibre, un colis est posé d’un côté avec **7 kg**. De l’autre côté, il y a **15 kg**. Combien pèse le colis ?

## L’équilibre
Les deux côtés doivent peser pareil.

% balance ? ; 7 kg : 15 kg

On cherche le nombre manquant ■ :

= ■ + 7 = 15

## L’opération inverse
Pour trouver ■, on fait l’opération contraire.

= ■ = 15 − 7 = 8

Le colis pèse **8 kg**.

## Les quatre cas
| Je cherche | Je fais |
| ■ + 7 = 15 | 15 − 7 |
| ■ − 6 = 9 | 9 + 6 |
| 4 × ■ = 28 | 28 ÷ 4 |
| ■ ÷ 5 = 6 | 6 × 5 |

## Deux étapes
Pour 3 × ■ + 4 = 25, on défait dans l’ordre inverse : on retire 4, puis on divise par 3.

= 25 − 4 = 21, puis 21 ÷ 3 = 7

% balance ? ; ? ; ? : 21 kg

!> Pour ■ − 6 = 9, on ne fait pas 9 − 6. Il faut faire 9 + 6 = 15.

> Pour trouver un nombre manquant, je fais l’opération inverse. Puis je vérifie en remplaçant ■ par le nombre trouvé.`,
          },
          questions: [
            ['■ + 8 = 20. Quel est le nombre ■ ?', ['12', '28', '13', '11'], 0, '20 − 8 = 12.'],
            ['■ − 6 = 9. Quel est le nombre ■ ?', ['15', '3', '54', '14'], 0, 'On défait la soustraction : 9 + 6 = 15.'],
            ['Si 5 × ■ = 40, alors ■ = 8.', ['Vrai', 'Faux'], 0, '40 ÷ 5 = 8.'],
            ['Si ■ + 9 = 14, alors ■ = 23.', ['Vrai', 'Faux'], 1, 'Il faut retrancher : 14 − 9 = 5.'],
            ['La balance est en équilibre. Combien pèse l’objet ?\n% balance ? ; 3 kg : 10 kg', ['7 kg', '13 kg', '30 kg', '6 kg'], 0, 'L’objet et 3 kg pèsent 10 kg : 10 − 3 = 7 kg.'],
            ['7 × ■ = 63. Quel est le nombre ■ ?', ['9', '56', '70', '8'], 0, '63 ÷ 7 = 9.'],
            ['Inès a des billes. Elle en gagne 14 et en a alors 40. Combien en avait-elle au début ?', ['26', '54', '14', '36'], 0, '40 − 14 = 26.'],
            ['■ ÷ 4 = 12. Quel est le nombre ■ ?', ['48', '3', '8', '16'], 0, 'On défait la division : 12 × 4 = 48.'],
            ['Les trois sacs pèsent pareil. Combien pèse un sac ?\n% balance ? ; ? ; ? : 21 kg', ['7 kg', '18 kg', '63 kg', '24 kg'], 0, '21 ÷ 3 = 7 kg.'],
            ['Si 3 × ■ + 2 = 20, alors ■ = 6.', ['Vrai', 'Faux'], 0, '20 − 2 = 18, puis 18 ÷ 3 = 6.'],
            ['3 × ■ + 4 = 25. Quel est le nombre ■ ?', ['7', '21', '29', '8'], 0, '25 − 4 = 21, puis 21 ÷ 3 = 7.'],
            ['Si ■ ÷ 5 = 6, alors ■ = 1,2.', ['Vrai', 'Faux'], 1, 'On fait l’opération inverse : 6 × 5 = 30.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Suites et programmes de calcul',
          axe: 'Algèbre',
          fiche: {
            accroche: 'Un robot obéit : tu écris son programme !',
            retenir: [
              'Un programme de calcul se suit dans l’ordre, étape par étape.',
              'Une suite avance avec une règle : +4, ×2...',
              'Pour remonter un programme, je fais les opérations inverses.',
            ],
            image: 'a small friendly toy robot holding a card with arrows',
          },
          lecon: {
            titre: 'Obéir au programme',
            cours: `Un robot reçoit ce programme : « **Pense à un nombre, multiplie-le par 3, puis ajoute 2.** » Si on lui donne 4, que trouve-t-il ?

## Suivre un programme
On fait les opérations dans l’ordre, une par une.

~ 4 → × 3 → 12 → + 2 → 14

| Départ | × 3 | + 2 |
| 4 | 12 | 14 |
| 5 | 15 | 17 |

## Les suites de nombres
Une suite suit une règle. Ici, on ajoute 4 à chaque fois : 3, 7, 11, 15, 19…

% droite 0 20 1 : 3 7 11 15 19

On peut aussi doubler : 2, 4, 8, 16, 32…

## Programmer un déplacement
Un robot suit des ordres : Droite, Gauche, Haut, Bas.

% chemin 5x4 : a1 D D H H D

!> L’ordre est important ! « × 2 puis + 3 » ne donne pas le même résultat que « + 3 puis × 2 ». Avec 5 : 13 d’un côté, 16 de l’autre.

## Remonter un programme
Si le robot trouve 17 avec « × 2 puis + 3 », on refait le chemin à l’envers : 17 − 3 = 14, puis 14 ÷ 2 = 7.

> Pour un programme de calcul, je suis les étapes dans l’ordre. Pour le remonter, je fais les opérations inverses, en partant de la fin.`,
          },
          questions: [
            ['Programme : pense à 5, multiplie par 2, ajoute 1. Quel résultat ?', ['11', '12', '15', '20'], 0, '5 × 2 = 10, puis 10 + 1 = 11.'],
            ['Quel est le nombre suivant dans la suite 2, 6, 10, 14, … ?', ['18', '16', '20', '28'], 0, 'On ajoute 4 à chaque fois : 14 + 4 = 18.'],
            ['La suite 5, 10, 15, 20 avance de 5 en 5.', ['Vrai', 'Faux'], 0, 'À chaque fois, on ajoute 5.'],
            ['La suite 1, 2, 4, 7 avance toujours du même nombre.', ['Vrai', 'Faux'], 1, 'On ajoute 1, puis 2, puis 3 : le pas change.'],
            ['Les points sont séparés du même pas depuis 0. Quel nombre est au point A ?\n% droite 0 20 4 : 12=A', ['12', '8', '16', '3'], 0, 'Chaque pas vaut 4. A est au troisième pas : 3 × 4 = 12.'],
            ['Programme : pense à 7, retire 3, puis multiplie par 2. Quel résultat ?', ['8', '11', '4', '1'], 0, '7 − 3 = 4, puis 4 × 2 = 8.'],
            ['Programme : pense à 6, multiplie par 4, retire 5. Quel résultat ?', ['19', '4', '24', '29'], 0, '6 × 4 = 24, puis 24 − 5 = 19.'],
            ['Quel est le 6e nombre de la suite 3, 7, 11, 15, … ?', ['23', '21', '19', '27'], 0, 'On ajoute 4 : 3, 7, 11, 15, 19, 23.'],
            ['Le robot part de la case coloriée. Il fait : Droite, Droite, Haut, Haut, Droite. Où arrive-t-il ?\n% grille 5x4 repère : a1', ['d3', 'e3', 'c3', 'd4'], 0, 'De a1 : droite, droite → c1. Haut, haut → c3. Droite → d3.'],
            ['Dans la suite 4, 8, 16, 32, on double à chaque fois.', ['Vrai', 'Faux'], 0, '4 × 2 = 8, 8 × 2 = 16, 16 × 2 = 32.'],
            ['On pense à un nombre, on multiplie par 2, puis on ajoute 3 : on trouve 17. Quel est le nombre de départ ?', ['7', '10', '20', '11'], 0, '17 − 3 = 14, puis 14 ÷ 2 = 7.'],
            ['« × 2 puis + 3 » et « + 3 puis × 2 » donnent toujours le même résultat.', ['Vrai', 'Faux'], 1, 'Avec 5 : 5 × 2 + 3 = 13, mais (5 + 3) × 2 = 16.'],
          ],
        },
      ],
    },
  ],
}
