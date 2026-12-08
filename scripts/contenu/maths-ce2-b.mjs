// Mathématiques — CE2, lot B : calcul mental et opérations (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2) : multiplier par 10 et 100, doubler, compenser,
// addition, soustraction et multiplication posées, sens de la division (sans division posée).
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-ce2-b.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CE2 (B)',

  motif: 'Le primaire, lot CE2 : calcul mental et opérations posées, sens de la division.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 8,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Multiplier par 10 et par 100',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Des paquets de dix : multiplier par 10, c’est facile !',
            retenir: [
              'Multiplier par 10, c’est faire des paquets de 10 : chaque chiffre monte d’un rang.',
              '× 10 : j’écris un zéro à droite. × 100 : j’écris deux zéros à droite.',
              '35 × 10 = 350 et 6 × 100 = 600.',
            ],
            image: 'ten small wrapped gifts in a row with ribbons, on a white background',
          },
          lecon: {
            titre: 'Un zéro, deux zéros',
            cours: `Une boîte contient 10 stylos. Yanis en achète 7. Il a 7 × 10 = 70 stylos.

## Par 10
Multiplier par 10, c’est faire des paquets de 10. Chaque chiffre monte d’un rang.

% objets cadeau 3x10

= 3 × 10 = 30

Avec 35 × 10, les 35 unités deviennent 35 dizaines : 350.

% numeration 350

## Par 100
100 est dix fois plus grand que 10. Chaque chiffre monte de deux rangs. On écrit **deux zéros** à droite.

= 6 × 100 = 600

!> 40 × 10 = 400, pas 410 ! On ne rajoute pas 10.

> × 10 : un zéro à droite. × 100 : deux zéros à droite.`,
          },
          questions: [
            ['8 × 10 = ?', ['80', '18', '800', '8'], 0, '8 paquets de 10 : 80.'],
            ['Combien y a-t-il de cadeaux ?\n% objets cadeau 2x10', ['20', '12', '200', '10'], 0, '2 rangées de 10 cadeaux : 2 × 10 = 20.'],
            ['35 × 10 = 350', ['Vrai', 'Faux'], 0, '35 dizaines font 350 : on écrit un zéro à droite.'],
            ['7 × 100 = ?', ['700', '107', '70', '7 000'], 0, '7 centaines font 700 : deux zéros à droite.'],
            ['Quel nombre manque ? 9 × ? = 900', ['100', '10', '90', '1 000'], 0, '9 centaines font 900 : 9 × 100 = 900.'],
            ['24 × 10 = ?', ['240', '34', '2 400', '204'], 0, '24 dizaines : le chiffre 2 passe aux centaines, le 4 aux dizaines.'],
            ['Awa achète 5 paquets de 100 feuilles. Combien de feuilles ?', ['500', '105', '50', '5 000'], 0, '5 × 100 = 500.'],
            ['Lou a 43 paquets de 10 images. Combien d’images a-t-il ?', ['430', '53', '4 300', '403'], 0, '43 × 10 = 430.'],
            ['12 × 100 = 120', ['Vrai', 'Faux'], 1, '12 centaines font 1 200 : on écrit deux zéros.'],
            ['Quel nombre manque ? ? × 10 = 580', ['58', '5 800', '48', '68'], 0, '58 dizaines font 580. Donc 58 × 10 = 580.'],
            ['37 × 100 = ?', ['3 700', '370', '307', '3 070'], 0, '37 centaines font 3 700 : deux zéros à droite.'],
            ['Léa a 6 paquets de 100 feuilles et 4 paquets de 10 feuilles. Combien de feuilles ?', ['640', '460', '604', '6 400'], 0, '600 + 40 = 640.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Multiplier par 4 et par 8',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Doubler, doubler encore : l’astuce du × 4 !',
            retenir: [
              'Pour × 4, je double deux fois : 15 × 4 = 30 puis 60.',
              'Pour × 8, je double trois fois : 3 × 8 = 6, 12, puis 24.',
              '× 4 est le double du double. × 8 est le double du double du double.',
            ],
            image: 'four small bags full of marbles in a row, on a white background',
          },
          lecon: {
            titre: 'Doubler, doubler encore',
            cours: `Inès a 4 sachets de 15 billes. Combien de billes a-t-elle ? Elle double deux fois.

## Par 4
Multiplier par 4, c’est doubler, puis doubler encore. Car 4 = 2 × 2.
Le double de 15, c’est 30. Le double de 30, c’est 60.

% schema ? : 15 ; 15 ; 15 ; 15

~ 15 → 30 → 60

= 15 × 4 = 60

## Par 8
Multiplier par 8, c’est doubler trois fois. Car 8 = 2 × 2 × 2.

% objets bille 8x3

~ 3 → 6 → 12 → 24

= 3 × 8 = 24

!> Pour × 8, il faut doubler trois fois, pas deux !

> × 4 : je double deux fois. × 8 : je double trois fois.`,
          },
          questions: [
            ['Quel est le double de 35 ?', ['70', '65', '75', '350'], 0, '35 + 35 = 70.'],
            ['6 × 4 = ?', ['24', '12', '20', '28'], 0, 'Le double de 6 est 12. Le double de 12 est 24.'],
            ['Pour × 8, je double trois fois.', ['Vrai', 'Faux'], 0, '8 = 2 × 2 × 2 : on double trois fois.'],
            ['Combien y a-t-il de billes ?\n% objets bille 4x6', ['24', '10', '46', '28'], 0, '4 rangées de 6 billes : 4 × 6 = 24.'],
            ['9 × 4 = ?', ['36', '13', '94', '32'], 0, 'Le double de 9 est 18. Le double de 18 est 36.'],
            ['Quel est le double du double de 7 ?', ['28', '14', '21', '49'], 0, 'Le double de 7 est 14. Le double de 14 est 28.'],
            ['25 × 4 = ?', ['100', '80', '200', '29'], 0, '25 + 25 = 50. Puis 50 + 50 = 100.'],
            ['6 × 8 = ?', ['48', '14', '54', '42'], 0, 'Le double de 6 est 12, puis 24, puis 48.'],
            ['15 × 4 = 45', ['Vrai', 'Faux'], 1, '15 × 2 = 30, puis 30 × 2 = 60. Donc 15 × 4 = 60.'],
            ['Lina a 8 boîtes de 12 bonbons. Combien de bonbons a-t-elle ?', ['96', '20', '86', '84'], 0, '12 → 24 → 48 → 96 : on double trois fois.'],
            ['Quel nombre manque ? ? × 4 = 60', ['15', '20', '14', '240'], 0, '15 × 4 = 60 : 15 → 30 → 60.'],
            ['Un camion porte 8 caisses de 25 kg. Quelle masse porte-t-il ?', ['200 kg', '100 kg', '160 kg', '33 kg'], 0, '25 → 50 → 100 → 200 : on double trois fois.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ajouter et soustraire 8, 9, 18, 19',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Un nombre tout proche de 10 ou 20 : l’astuce du détour.',
            retenir: [
              'Ajouter 9, c’est ajouter 10 puis enlever 1. Pour 8 : enlever 2.',
              'Ajouter 19, c’est ajouter 20 puis enlever 1. Pour 18 : enlever 2.',
              'Soustraire 9, c’est enlever 10 puis rajouter 1.',
            ],
            image: 'a small wooden bridge over a stream with a few stepping stones, on a white background',
          },
          lecon: {
            titre: 'L’astuce du nombre rond',
            cours: `Tom a 46 billes. Il en gagne 9. Au lieu de compter 9 par 9, il fait un petit détour.

## Ajouter 9 ou 8
9 est tout proche de 10. On ajoute 10, puis on enlève 1.

= 46 + 9 = 46 + 10 − 1 = 55

% droite 44 56 1 nombres : 46=A 55=B

Pour 8, on ajoute 10 puis on enlève 2.

## Ajouter 19 ou 18
= 27 + 18 = 27 + 20 − 2 = 45

## Soustraire
On enlève un nombre rond, puis on rend ce qu’on a pris en trop.

= 52 − 9 = 52 − 10 + 1 = 43

% schema 52 : 9 ; 43

!> Pour ajouter 9, on enlève 1 après avoir ajouté 10. Ajouter 1, c’est faux !

> Je choisis un nombre rond tout proche, puis je corrige.`,
          },
          questions: [
            ['35 + 9 = ?', ['44', '45', '43', '34'], 0, '35 + 10 = 45, puis 45 − 1 = 44.'],
            ['52 − 9 = ?', ['43', '42', '41', '61'], 0, '52 − 10 = 42, puis 42 + 1 = 43.'],
            ['27 + 19 = 46', ['Vrai', 'Faux'], 0, '27 + 20 = 47, puis 47 − 1 = 46.'],
            ['48 + 8 = ?', ['56', '55', '58', '46'], 0, '48 + 10 = 58, puis 58 − 2 = 56.'],
            ['Quel calcul est juste pour 64 + 9 ?', ['64 + 10 − 1', '64 + 10 + 1', '64 − 10 + 1', '64 + 1 − 10'], 0, '64 + 10 − 1 = 73.'],
            ['Quelle est la partie manquante ?\n% schema 60 : 18 ; ?', ['42', '78', '52', '32'], 0, '60 − 18 = 60 − 20 + 2 = 42.'],
            ['Lou a 73 cartes. Il en donne 19. Combien lui en reste-t-il ?', ['54', '53', '55', '92'], 0, '73 − 20 = 53, puis 53 + 1 = 54.'],
            ['Quel nombre manque ? 56 + ? = 74', ['18', '19', '28', '17'], 0, '56 + 20 = 76, puis 76 − 2 = 74. Donc il faut 18.'],
            ['34 + 18 = 50', ['Vrai', 'Faux'], 1, '34 + 20 = 54, puis 54 − 2 = 52.'],
            ['98 − 19 = ?', ['79', '81', '78', '89'], 0, '98 − 20 = 78, puis 78 + 1 = 79.'],
            ['75 + 18 = ?', ['93', '95', '91', '97'], 0, '75 + 20 = 95, puis 95 − 2 = 93.'],
            ['Un bus a 47 passagers. 9 montent, puis 18 descendent. Combien en reste-t-il ?', ['38', '56', '37', '74'], 0, '47 + 9 = 56, puis 56 − 18 = 56 − 20 + 2 = 38.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Addition et soustraction posées',
          axe: 'Opérations',
          fiche: {
            accroche: 'Poser une opération : droite, gauche, et la retenue.',
            retenir: [
              'J’aligne les chiffres, unités sous unités, et je calcule en partant de la droite.',
              'Quand je dépasse 9, je pose les unités et je retiens 1 pour la colonne suivante.',
              'Je vérifie une soustraction avec une addition : 623 − 278 = 345.',
            ],
            image: 'a pile of colorful tickets next to a small cash box, on a white background',
          },
          lecon: {
            titre: 'Poser avec la retenue',
            cours: `Le club de foot vend 345 billets samedi et 278 dimanche. Combien de billets en tout ? On pose l’addition.

## Poser l’addition
On aligne les chiffres : unités sous unités, dizaines sous dizaines. On calcule en partant de la droite.

~ 5 + 8 = 13 → 4 + 7 + 1 = 12 → 3 + 2 + 1 = 6

= 345 + 278 = 623

Quand on dépasse 9, on fait une **retenue**.

% blocs 623

## Poser la soustraction
= 623 − 278 = 345

Si le chiffre du haut est trop petit, on ajoute 10 en haut. On ajoute 1 au chiffre du bas, à gauche.

% schema 623 : 345 ; 278

!> N’oublie pas d’ajouter la retenue au chiffre suivant !

> Je calcule de droite à gauche, et je vérifie avec l’opération inverse.`,
          },
          questions: [
            ['Combien font 456 + 123 ?', ['579', '589', '569', '333'], 0, 'Unités : 9. Dizaines : 7. Centaines : 5. Donc 579.'],
            ['Combien font 478 + 256 ?', ['734', '624', '634', '724'], 0, '8 + 6 = 14, 7 + 5 + 1 = 13, 4 + 2 + 1 = 7 : 734.'],
            ['Dans 300 + 450, on n’a pas besoin de retenue.', ['Vrai', 'Faux'], 0, '0 + 0, 0 + 5 et 3 + 4 : aucun résultat ne dépasse 9.'],
            ['Combien font 785 − 342 ?', ['443', '1 127', '433', '444'], 0, '5 − 2 = 3, 8 − 4 = 4, 7 − 3 = 4 : 443.'],
            ['Combien d’euros y a-t-il en tout ?\n% monnaie 20€ 10€ 5€ 2€ 1€', ['38', '28', '37', '35'], 0, '20 + 10 + 5 + 2 + 1 = 38 €.'],
            ['Quel est le chiffre des unités de 235 + 148 ?', ['3', '13', '1', '4'], 0, '5 + 8 = 13 : on pose 3 et on retient 1.'],
            ['Yanis a 1 250 timbres. Il en reçoit 375. Combien en a-t-il ?', ['1 625', '1 525', '1 615', '1 725'], 0, '250 + 375 = 625, avec les milliers : 1 625.'],
            ['Combien font 502 − 237 ?', ['265', '335', '275', '365'], 0, '12 − 7 = 5, 10 − 4 = 6, 5 − 3 = 2 : 265.'],
            ['Dans 8 + 5 = 13, on pose 1 et on retient 3.', ['Vrai', 'Faux'], 1, 'On pose 3 (les unités) et on retient 1 (la dizaine).'],
            ['Zoé a 640 points. Elle en perd 275. Combien lui en reste-t-il ?', ['365', '375', '465', '915'], 0, '640 − 275 = 365. Vérifie : 365 + 275 = 640.'],
            ['Combien manque-t-il ?\n% schema 1000 : 465 ; ?', ['535', '1 465', '545', '635'], 0, '1 000 − 465 = 535. Vérifie : 465 + 535 = 1 000.'],
            ['Une salle de concert a 1 280 places. 947 sont vendues. Combien en reste-t-il ?', ['333', '343', '1 333', '233'], 0, '1 280 − 947 = 333. Vérifie : 333 + 947 = 1 280.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La multiplication posée',
          axe: 'Opérations',
          fiche: {
            accroche: 'Des gommettes par pages : on pose la multiplication.',
            retenir: [
              'Je multiplie d’abord les unités, puis les dizaines, puis les centaines.',
              'Si le résultat dépasse 9, je pose les unités et je retiens les dizaines.',
              '24 × 3 : 3 × 4 = 12, je pose 2 et je retiens 1. Puis 3 × 2 + 1 = 7.',
            ],
            image: 'a sheet of colorful round stickers in neat rows, on a white background',
          },
          lecon: {
            titre: 'Poser une multiplication',
            cours: `Lina colle 3 pages de 24 gommettes. Combien de gommettes en tout ? On pose la multiplication.

## Le sens
C’est 3 fois le même nombre.

% schema ? : 24 ; 24 ; 24

## Poser
On multiplie d’abord les unités, puis les dizaines.

~ 3 × 4 = 12, je pose 2 et je retiens 1 → 3 × 2 = 6, plus 1 = 7

= 24 × 3 = 72

% blocs 72

## Avec trois chiffres
On continue de droite à gauche, avec la retenue.

= 135 × 3 = 405

!> Si on oublie la retenue, 24 × 3 donne 62 au lieu de 72 !

> Je multiplie chaque chiffre, des unités aux centaines, sans oublier la retenue.`,
          },
          questions: [
            ['Combien font 12 × 4 ?', ['48', '44', '16', '8'], 0, '2 × 4 = 8, puis 1 × 4 = 4 : 48.'],
            ['Combien font 23 × 3 ?', ['69', '26', '66', '79'], 0, '3 × 3 = 9, puis 2 × 3 = 6 : 69.'],
            ['Dans 24 × 3, on pose 2 et on retient 1.', ['Vrai', 'Faux'], 0, '3 × 4 = 12 : on pose 2 et on retient 1.'],
            ['Combien de gommettes en tout ?\n% schema ? : 15 ; 15 ; 15 ; 15', ['60', '19', '45', '30'], 0, '4 pages de 15 : 4 × 15 = 60.'],
            ['Combien font 31 × 5 ?', ['155', '150', '36', '165'], 0, '1 × 5 = 5, puis 3 × 5 = 15 : 155.'],
            ['Combien font 14 × 6 ?', ['84', '24', '64', '74'], 0, '6 × 4 = 24, je pose 4 et retiens 2. 6 × 1 + 2 = 8 : 84.'],
            ['Un carton contient 38 crayons. Awa a 4 cartons. Combien de crayons ?', ['152', '122', '142', '112'], 0, '4 × 8 = 32, je pose 2 et retiens 3. 4 × 3 + 3 = 15 : 152.'],
            ['Combien font 145 × 3 ?', ['435', '425', '335', '445'], 0, '5 × 3 = 15, 4 × 3 + 1 = 13, 1 × 3 + 1 = 4 : 435.'],
            ['Dans 7 × 6 = 42, on pose 4 et on retient 2.', ['Vrai', 'Faux'], 1, 'On pose 2 (les unités) et on retient 4 (les dizaines).'],
            ['Quel nombre manque ? 25 × ? = 100', ['4', '5', '3', '25'], 0, '25 × 4 = 100 : 25, 50, 75, 100.'],
            ['Un car a 48 places. Il y a 5 cars. Combien de places en tout ?', ['240', '200', '230', '280'], 0, '5 × 8 = 40, je pose 0 et retiens 4. 5 × 4 + 4 = 24 : 240.'],
            ['Malo achète 3 jeux à 25 € et un livre à 12 €. Combien paie-t-il ?', ['87', '75', '97', '77'], 0, '3 × 25 = 75. Puis 75 + 12 = 87.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le sens de la division',
          axe: 'Opérations',
          fiche: {
            accroche: 'Partager en parts égales : à quoi sert diviser ?',
            retenir: [
              'Diviser, c’est partager en parts égales ou faire des groupes égaux.',
              '20 ÷ 4 = 5, car 4 × 5 = 20. La table de multiplication m’aide.',
              'Parfois il reste quelques objets : 22 = 4 × 5 + 2.',
            ],
            image: 'twenty marbles split into four equal piles, on a white background',
          },
          lecon: {
            titre: 'Partager et grouper',
            cours: `Noé a 20 billes. Il les partage en parts égales entre 4 amis. Combien de billes chacun ?

## Partager
On répartit les billes une par une. Chacun en reçoit 5.

% schema 20 : 5 ; 5 ; 5 ; 5

= 20 ÷ 4 = 5

## Grouper
Noé range ses 20 billes par sachets de 5. Combien de sachets ?

% objets bille 4x5

= 20 ÷ 5 = 4

## Avec la table
Pour diviser, je cherche dans la table de multiplication : 4 × 5 = 20.

## S’il reste des objets
22 billes, 4 amis : chacun en reçoit 5, et il en reste 2.

= 22 = 4 × 5 + 2

!> Diviser n’est pas soustraire : 20 ÷ 4 ne fait pas 16 !

> Diviser, c’est partager en parts égales ou faire des groupes égaux.`,
          },
          questions: [
            ['12 ÷ 3 = ?', ['4', '9', '15', '36'], 0, '3 × 4 = 12, donc 12 ÷ 3 = 4.'],
            ['Noé partage 15 billes entre 3 amis. Combien en reçoit chacun ?', ['5', '12', '18', '45'], 0, '3 × 5 = 15, donc 15 ÷ 3 = 5.'],
            ['20 ÷ 5 = 4, car 4 × 5 = 20.', ['Vrai', 'Faux'], 0, 'Une division se vérifie avec la multiplication.'],
            ['On fait des groupes de 4. Combien de groupes ?\n% objets cookie 12', ['3', '8', '16', '48'], 0, '4 × 3 = 12 : cela fait 3 groupes.'],
            ['Quelle multiplication aide à calculer 18 ÷ 6 ?', ['6 × 3 = 18', '6 × 6 = 36', '18 × 6 = 108', '6 + 3 = 9'], 0, '6 × 3 = 18, donc 18 ÷ 6 = 3.'],
            ['Lou range 16 œufs dans des boîtes de 8. Combien de boîtes ?', ['2', '8', '24', '4'], 0, '8 × 2 = 16 : il faut 2 boîtes.'],
            ['Sami a 30 cartes. Il fait 5 tas égaux. Combien de cartes par tas ?', ['6', '25', '35', '150'], 0, '5 × 6 = 30, donc 30 ÷ 5 = 6.'],
            ['Zoé partage 22 bonbons entre 4 enfants. Combien en reste-t-il ?', ['2', '5', '6', '1'], 0, '4 × 5 = 20. Chacun en a 5, et 22 − 20 = 2 restent.'],
            ['30 ÷ 6 = 24', ['Vrai', 'Faux'], 1, '6 × 5 = 30, donc 30 ÷ 6 = 5. Diviser n’est pas soustraire.'],
            ['Quelle est la part de chacun ?\n% schema 28 : ? ; ? ; ? ; ?', ['7', '24', '32', '112'], 0, '4 × 7 = 28, donc 28 ÷ 4 = 7.'],
            ['Un jardinier plante 36 fleurs en rangées de 9. Combien de rangées ?', ['4', '27', '45', '324'], 0, '9 × 4 = 36, donc 36 ÷ 9 = 4.'],
            ['Une classe de 28 élèves fait des équipes de 5. Combien d’équipes complètes ?', ['5', '6', '4', '3'], 0, '5 × 5 = 25, 5 × 6 = 30 est trop grand. Il reste 3 élèves.'],
          ],
        },
      ],
    },
  ],
}
