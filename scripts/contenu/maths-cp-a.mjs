// Mathématiques — CP, lot A : les nombres, les tables d'addition, les doubles (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2) : nombres jusqu'à 100, rangs jusqu'à « vingtième ».
// Règles : docs/primaire-ecriture.md et l'en-tête de maths-cp.mjs (Marcel lit tout à voix haute :
// jamais « comment on écrit trente-cinq ? », la voix dirait la réponse).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cp-a.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CP (A)',

  motif: 'Le primaire, lot CP : les nombres jusqu’à 100, comparer, le rang, les tables d’addition, les doubles.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 20',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Dix, et encore un peu : on compte jusqu’à 20 !',
            retenir: ['13, c’est 10 et 3.', '11, 12, 13, 14, 15, 16 : onze, douze, treize, quatorze, quinze, seize.', '20, c’est 10 et 10.'],
            image: 'two cartoon egg cartons side by side, one full and one half full',
          },
          lecon: {
            titre: 'Dix et encore un peu',
            cours: `Tu sais compter jusqu’à 10 ? On continue !

## Dix, et après ?
Voici **10** ronds et encore **3** ronds.

% boite 10+3

= 10 + 3 = 13

On dit **treize**.

## Les noms à connaître
| J’ai | Ça s’appelle |
| 10 + 1 | onze |
| 10 + 2 | douze |
| 10 + 3 | treize |
| 10 + 4 | quatorze |
| 10 + 5 | quinze |
| 10 + 6 | seize |

Après, c’est facile : dix-sept, dix-huit, dix-neuf, **vingt** !

% droite 10 20 1 nombres

!> 10 + 6, ce n’est pas 106. C’est 16 !

> De 11 à 19, il y a toujours 10, et encore un peu.`,
          },
          questions: [
            ['Il y a combien de ronds ?\n% boite 10+3', ['13', '12', '14', '3'], 0, '10 et encore 3, ça fait 13.'],
            ['Quel nombre vient juste après 15 ?', ['16', '14', '17', '5'], 0, 'On dit : 14, 15, 16.'],
            ['10 + 4 = 14', ['Vrai', 'Faux'], 0, 'Oui ! 10 et 4, ça fait 14.'],
            ['Il y a combien de pommes ?\n% objets pomme 12', ['12', '11', '13', '10'], 0, 'Deux paquets de 5, ça fait 10. Et encore 2 : ça fait 12.'],
            ['10 + ___ = 17', ['7', '6', '17', '8'], 0, '17, c’est 10 et 7.', 'cp-n20-dix-et-sept'],
            ['Quel nombre vient juste avant 12 ?', ['11', '13', '10', '2'], 0, 'On dit : 10, 11, 12. Juste avant 12, il y a 11.'],
            ['Quel nombre se cache ?\n% droite 10 20 1 : 14=?', ['14', '13', '15', '4'], 0, 'On part de 10 et on avance : 11, 12, 13, 14.'],
            ['Je suis entre 18 et 20. Je suis quel nombre ?', ['19', '17', '21', '8'], 0, 'On dit : 18, 19, 20. Entre les deux, il y a 19.'],
            ['10 + 6 = 106', ['Vrai', 'Faux'], 1, 'Non, 10 + 6 = 16. Dix et six, c’est seize.'],
            ['Zoé a 10 billes. Elle en gagne 5. Elle a combien de billes ?', ['15', '105', '14', '5'], 0, '10 + 5 = 15 billes.'],
            ['On compte à l’envers : 20, 19, ___, 17.', ['18', '16', '21', '15'], 0, 'À l’envers, on dit : 20, 19, 18, 17.', 'cp-n20-a-l-envers'],
            ['Il manque combien de ronds pour faire 20 ?\n% boite 16', ['4', '5', '6', '3'], 0, 'Il y a 16 ronds. On compte : 17, 18, 19, 20. Il en manque 4.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dizaines et unités',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Des paquets de 10 pour compter très vite !',
            retenir: ['Une dizaine, c’est un paquet de 10.', 'Dans 23, il y a 2 dizaines et 3 unités.', '23 et 32, ce n’est pas pareil !'],
            image: 'a bundle of ten colorful sticks tied with a ribbon next to three loose sticks',
          },
          lecon: {
            titre: 'Les paquets de dix',
            cours: `Tom a plein de cubes. Pour compter vite, il fait des **paquets de 10**.

## Dizaines et unités
Un paquet de 10, c’est une **dizaine**. Les cubes tout seuls, ce sont les **unités**.

% blocs 23

Ici, il y a **2 dizaines** et **3 unités**.

= 10 + 10 + 3 = 23

## Dans un nombre
À gauche, on écrit les dizaines. À droite, on écrit les unités.

% numeration 23

!> 23 et 32, ce n’est pas pareil ! 32, c’est 3 dizaines et 2 unités.

% blocs 32

> Une dizaine, c’est 10. Dans 23, il y a 2 dizaines et 3 unités.`,
          },
          questions: [
            ['Quel nombre on voit ?\n% blocs 34', ['34', '43', '7', '30'], 0, 'Il y a 3 dizaines et 4 unités. Ça fait 34.'],
            ['Une dizaine, c’est combien ?', ['10', '1', '20', '100'], 0, 'Une dizaine, c’est un paquet de 10.'],
            ['Dans 25, il y a 2 dizaines.', ['Vrai', 'Faux'], 0, 'Oui ! 25, c’est 2 dizaines et 5 unités.'],
            ['Dans 47, quel est le chiffre des unités ?', ['7', '4', '47', '11'], 0, 'Les unités sont à droite. C’est le 7.'],
            ['3 dizaines et 5 unités, ça fait ___.', ['35', '53', '8', '30'], 0, '3 dizaines, c’est 30. Avec 5 unités : 35.', 'cp-dizaines-35'],
            ['Dans 18, il y a 8 dizaines.', ['Vrai', 'Faux'], 1, 'Non, il y a 1 dizaine et 8 unités.'],
            ['Quel nombre on voit ?\n% blocs 40', ['40', '4', '14', '44'], 0, 'Il y a 4 dizaines et zéro unité. Ça fait 40.'],
            ['Lina a 2 paquets de 10 images et 6 images. Ça fait combien ?', ['26', '62', '18', '8'], 0, '2 paquets de 10, c’est 20. Et 6 de plus : 26.'],
            ['50 + 2 = ___', ['52', '502', '25', '70'], 0, '5 dizaines et 2 unités, ça fait 52.', 'cp-dizaines-52'],
            ['Quel nombre a 4 dizaines et 1 unité ?', ['41', '14', '40', '5'], 0, '4 dizaines et 1 unité, ça fait 41.'],
            ['Avec 30 bonbons, on fait combien de paquets de 10 ?', ['3', '30', '10', '4'], 0, '10, 20, 30 : ça fait 3 paquets.'],
            ['10 unités, c’est pareil qu’une dizaine.', ['Vrai', 'Faux'], 0, 'Oui ! Avec 10 unités, on fait un paquet : une dizaine.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 59',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Vingt, trente, quarante, cinquante : quatre familles !',
            retenir: ['20, 30, 40, 50 : vingt, trente, quarante, cinquante.', 'Après 29, on dit 30. Après 39, on dit 40.', '36, c’est 3 dizaines et 6 unités.'],
            image: 'four colorful cartoon train cars in a row on a toy railway',
          },
          lecon: {
            titre: 'Quatre familles de nombres',
            cours: `Tu connais 20. Voici la suite !

## Les familles
| Famille | C’est |
| 20 | 2 dizaines |
| 30 | 3 dizaines |
| 40 | 4 dizaines |
| 50 | 5 dizaines |

Dans la famille de 30, il y a 31, 32, 33… jusqu’à 39.

% blocs 36

3 dizaines et 6 unités, c’est **36**.

## On change de famille
Après 39, vient **40**. On a une dizaine de plus !

% droite 35 45 1 nombres

!> Après 29, on ne dit pas « vingt-dix ». On dit trente !

> Vingt, trente, quarante, cinquante : ce sont les dizaines.`,
          },
          questions: [
            ['Quel nombre on voit ?\n% blocs 45', ['45', '54', '40', '9'], 0, 'Il y a 4 dizaines et 5 unités. Ça fait 45.'],
            ['Quel nombre vient juste après 29 ?', ['30', '28', '20', '39'], 0, 'Après 29, on change de famille : 30 !'],
            ['40, c’est 4 dizaines.', ['Vrai', 'Faux'], 0, 'Oui ! 10, 20, 30, 40 : ça fait 4 dizaines.'],
            ['30 + 8 = ___', ['38', '308', '83', '11'], 0, '3 dizaines et 8 unités, ça fait 38.', 'cp-n59-38'],
            ['Quel nombre vient juste avant 50 ?', ['49', '51', '40', '59'], 0, 'On dit : 48, 49, 50. Juste avant, il y a 49.'],
            ['Juste après 39, il y a 50.', ['Vrai', 'Faux'], 1, 'Non, juste après 39, il y a 40.'],
            ['Quel nombre se cache ?\n% droite 30 40 1 : 34=?', ['34', '33', '35', '4'], 0, 'On part de 30 : 31, 32, 33, 34.'],
            ['On compte : 52, 53, ___, 55.', ['54', '56', '50', '45'], 0, 'On dit : 52, 53, 54, 55.', 'cp-n59-suite-54'],
            ['Je suis entre 40 et 50. J’ai 7 unités. Je suis quel nombre ?', ['47', '37', '57', '74'], 0, '4 dizaines et 7 unités, c’est 47.'],
            ['On compte de 10 en 10 : 20, 30, 40, 50.', ['Vrai', 'Faux'], 0, 'Oui ! On ajoute une dizaine à chaque fois.'],
            ['15, 25, 35 : quel nombre vient après ?', ['45', '36', '40', '55'], 0, 'On ajoute 10 à chaque fois. 35 + 10 = 45.'],
            ['Tom a 5 billets de 10 euros et 4 euros. Il a combien d’euros ?', ['54', '45', '9', '504'], 0, '5 billets de 10, c’est 50. Et 4 de plus : 54 euros.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 100',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Soixante-dix, quatre-vingts… et enfin 100 !',
            retenir: ['70, c’est 60 et 10.', '90, c’est 80 et 10.', '100, c’est 10 dizaines.'],
            image: 'a big golden cartoon trophy cup full of shiny marbles',
          },
          lecon: {
            titre: 'En route vers cent',
            cours: `Après 59, ça devient rigolo !

## De 60 à 79
Après 69, on garde **soixante**. On ajoute 10, 11, 12…

= 60 + 10 = 70

= 60 + 15 = 75

% blocs 75

75, c’est 7 dizaines et 5 unités.

## De 80 à 99
Après 89, on garde **quatre-vingt**. On ajoute 10, 11, 12…

= 80 + 10 = 90

= 80 + 13 = 93

% blocs 93

## Et voilà 100 !
10 dizaines, ça fait **cent**.

!> Dans 75, on entend soixante. Mais on écrit un 7 !

> 70, c’est 60 et 10. 90, c’est 80 et 10.`,
          },
          questions: [
            ['Quel nombre on voit ?\n% blocs 72', ['72', '62', '27', '70'], 0, 'Il y a 7 dizaines et 2 unités. Ça fait 72.'],
            ['60 + 10 = ___', ['70', '61', '80', '610'], 0, '60 et 10, ça fait 70.', 'cp-n100-70'],
            ['Quel nombre vient juste après 79 ?', ['80', '78', '70', '89'], 0, 'On dit : 78, 79, 80.'],
            ['90, c’est 9 dizaines.', ['Vrai', 'Faux'], 0, 'Oui ! Dans 90, il y a 9 paquets de 10.'],
            ['Quel nombre vient juste avant 100 ?', ['99', '98', '90', '101'], 0, 'Juste avant 100, il y a 99.'],
            ['Dans 84, il y a 4 dizaines.', ['Vrai', 'Faux'], 1, 'Non, il y a 8 dizaines et 4 unités.'],
            ['80 + 15 = ___', ['95', '85', '815', '90'], 0, '80 + 10 = 90. Et 5 de plus : 95.', 'cp-n100-95'],
            ['Quel nombre on voit ?\n% blocs 96', ['96', '86', '69', '15'], 0, 'Il y a 9 dizaines et 6 unités. Ça fait 96.'],
            ['60, 70, 80 : quel nombre vient après ?', ['90', '81', '100', '85'], 0, 'On ajoute 10 à chaque fois. 80 + 10 = 90.'],
            ['60 + 14 = 64', ['Vrai', 'Faux'], 1, 'Non, 60 + 10 = 70. Et 4 de plus : 74.'],
            ['100, c’est 10 dizaines.', ['Vrai', 'Faux'], 0, 'Oui ! Dix paquets de 10, ça fait 100.'],
            ['Je suis entre 70 et 80. J’ai 8 unités. Je suis quel nombre ?', ['78', '87', '68', '88'], 0, '7 dizaines et 8 unités, c’est 78.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer et ranger',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Qui en a le plus ? Regarde les dizaines !',
            retenir: ['Je regarde d’abord les dizaines.', 'Si c’est pareil, je regarde les unités.', 'Le signe s’ouvre vers le plus grand : 34 > 28.'],
            image: 'a friendly green cartoon crocodile with its mouth wide open',
          },
          lecon: {
            titre: 'La bouche du crocodile',
            cours: `Tom a 34 billes. Lina a 28 billes. Qui en a le plus ?

## D’abord les dizaines
% blocs 34

% blocs 28

34 a **3 dizaines**. 28 a **2 dizaines**. 34 est plus grand !

= 34 > 28

Le signe, c’est la bouche d’un crocodile. Elle mange le plus grand.

## Puis les unités
52 et 57 ont 5 dizaines. On regarde les unités : 2 est plus petit que 7.

= 52 < 57

## Ranger
Du plus petit au plus grand :

~ 15 → 28 → 34

!> 19 a un grand 9. Mais 21 a plus de dizaines : 21 gagne !

> Je regarde d’abord les dizaines, puis les unités.`,
          },
          questions: [
            ['Quel est le plus grand nombre ?', ['52', '25', '49', '50'], 0, '52 a 5 dizaines, comme 50. Mais il a 2 unités de plus.'],
            ['34 ___ 43', ['<', '>', '=', '+'], 0, '34 a 3 dizaines, 43 en a 4. 34 est plus petit que 43.', 'cp-comparer-34-43'],
            ['17 est plus petit que 71.', ['Vrai', 'Faux'], 0, 'Oui ! 17 a 1 dizaine. 71 a 7 dizaines.'],
            ['Quel est le plus petit nombre ?', ['18', '81', '28', '80'], 0, '18 a une seule dizaine. C’est le plus petit.'],
            ['Quelle lettre montre le plus grand nombre ?\n% droite 0 20 1 : 3=A 8=B 12=C 17=D', ['D', 'A', 'B', 'C'], 0, 'Plus on va vers la droite, plus le nombre est grand. C’est D.'],
            ['56 > 65', ['Vrai', 'Faux'], 1, 'Non, 56 a 5 dizaines. 65 en a 6 : 65 est plus grand.'],
            ['Range du plus petit au plus grand.', ['12, 21, 30', '30, 21, 12', '21, 12, 30', '12, 30, 21'], 0, '12 a 1 dizaine, 21 en a 2, 30 en a 3.'],
            ['67 ___ 63', ['>', '<', '=', '+'], 0, 'Les dizaines sont pareilles. 7 unités, c’est plus que 3.', 'cp-comparer-67-63'],
            ['Quel nombre est entre 45 et 55 ?', ['50', '40', '60', '44'], 0, '50 est plus grand que 45 et plus petit que 55.'],
            ['Tom a 38 images. Lina en a 41. Zoé en a 29. Qui en a le plus ?', ['Lina', 'Tom', 'Zoé', 'Tom et Zoé'], 0, '41 a 4 dizaines : c’est le plus grand nombre.'],
            ['Range du plus grand au plus petit.', ['76, 67, 60', '60, 67, 76', '67, 76, 60', '76, 60, 67'], 0, 'D’abord 76, puis 67, et enfin 60.'],
            ['Quel nombre montre la lettre A ?\n% droite 40 50 1 : 46=A', ['46', '45', '47', '6'], 0, 'On part de 40 et on avance : 41, 42, 43, 44, 45, 46.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le rang',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Premier, deuxième, troisième : chacun sa place !',
            retenir: ['Premier, deuxième, troisième, quatrième…', 'Le dernier est tout au bout de la file.', 'Le quatrième a 3 personnes devant lui.'],
            image: 'a winners podium with three steps in gold, silver and bronze',
          },
          lecon: {
            titre: 'Qui est premier ?',
            cours: `Les jetons font la course. La flèche montre le départ de la file.

## À quelle place ?
% file rouge bleu vert jaune violet

Le rouge est **premier**. Le bleu est **deuxième**. Le vert est **troisième**.

Le violet est cinquième. Il est aussi **dernier** !

## Combien devant ?
% file bleu bleu bleu jaune bleu bleu

Le jaune est **quatrième**. Devant lui, il y a **3** jetons.

!> Le quatrième a 3 jetons devant lui, pas 4 !

> Premier, deuxième, troisième : je compte depuis le départ.`,
          },
          questions: [
            ['Quelle couleur est deuxième ?\n% file rouge bleu vert jaune', ['Bleu', 'Rouge', 'Vert', 'Jaune'], 0, 'On part de la flèche. Rouge premier, bleu deuxième.'],
            ['Quelle couleur est première ?\n% file vert orange bleu rouge', ['Vert', 'Rouge', 'Orange', 'Bleu'], 0, 'Juste après la flèche, il y a le vert.'],
            ['Juste après le troisième, il y a le quatrième.', ['Vrai', 'Faux'], 0, 'Oui ! Après 3, il y a 4.'],
            ['Le jeton jaune est à quelle place ?\n% file bleu rouge vert bleu jaune rouge', ['Cinquième', 'Quatrième', 'Sixième', 'Deuxième'], 0, 'On compte depuis la flèche : le jaune est le cinquième.'],
            ['Juste avant le dixième, il y a le ___.', ['neuvième', 'onzième', 'huitième', 'dernier'], 0, 'Juste avant 10, il y a 9. Donc le neuvième.', 'cp-rang-neuvieme'],
            ['Le dernier est devant tout le monde.', ['Vrai', 'Faux'], 1, 'Non, le dernier est tout au bout. Devant, c’est le premier.'],
            ['Awa est sixième. Il y a combien d’enfants devant elle ?', ['5', '6', '7', '4'], 0, 'Devant le sixième, il y a 5 enfants.'],
            ['Il y a combien de jetons devant le rouge ?\n% file bleu vert bleu vert bleu vert bleu rouge vert', ['7', '8', '6', '1'], 0, 'Le rouge est huitième. Devant lui, il y a 7 jetons.'],
            ['Quelle couleur vient après ?\n% file rouge bleu bleu rouge bleu bleu rouge ?', ['Bleu', 'Rouge', 'Vert', 'Jaune'], 0, 'C’est toujours un rouge, puis deux bleus. Après le rouge : bleu.'],
            ['Dans une file de 8 enfants, le huitième est le dernier.', ['Vrai', 'Faux'], 0, 'Oui ! Après le huitième, il n’y a personne.'],
            ['Dans une course, Sami double le deuxième. Il devient…', ['deuxième', 'premier', 'troisième', 'dernier'], 0, 'Sami prend la place du deuxième. Le premier est encore devant !'],
            ['Il y a 4 enfants devant Lou. Lou est à quelle place ?', ['Cinquième', 'Quatrième', 'Troisième', 'Sixième'], 0, 'Après 4 enfants, on est cinquième.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les tables d’addition',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Deux dés, un calcul : plus besoin de compter !',
            retenir: ['4 + 3, c’est pareil que 3 + 4.', 'Je pars du plus grand nombre.', 'Pour 8 + 5, je passe par 10 : 8 + 2, puis encore 3.'],
            image: 'two big glossy white dice with round plum dots',
          },
          lecon: {
            titre: 'Deux dés à additionner',
            cours: `Tom lance deux dés. Il fait **4** et **3**.

## Ajouter
% objets bille 4+3

On part du plus grand : 4. Puis on avance de 3 : 5, 6, 7.

= 4 + 3 = 7

## Dans les deux sens
4 + 3 et 3 + 4, c’est **pareil** ! Tu apprends deux calculs d’un coup.

## Passer par 10
Pour 8 + 5, on remplit d’abord la boîte de 10.

% boite 8+5

~ 8 + 2 = 10 → 10 + 3 = 13

!> Pour 8 + 3, ne compte pas le 8. On dit : 9, 10, 11.

> Je pars du plus grand. Je passe par 10.`,
          },
          questions: [
            ['4 + 3 = ___', ['7', '6', '8', '43'], 0, 'On part de 4 : 5, 6, 7. Ça fait 7.', 'cp-tables-4-3'],
            ['Ça fait combien de billes en tout ?\n% objets bille 5+4', ['9', '8', '10', '54'], 0, '5 + 4 = 9 billes.'],
            ['2 + 7, c’est pareil que 7 + 2.', ['Vrai', 'Faux'], 0, 'Oui ! Dans les deux sens, ça fait 9.'],
            ['6 + 2, ça fait combien ?', ['8', '7', '9', '62'], 0, 'On part de 6 : 7, 8. Ça fait 8.'],
            ['3 + 5, ça fait combien ?', ['8', '7', '9', '6'], 0, 'C’est pareil que 5 + 3. On dit : 6, 7, 8.'],
            ['5 + 4 = 10', ['Vrai', 'Faux'], 1, 'Non, 5 + 4 = 9. Pour faire 10, il faut 5 + 5.'],
            ['Il y a combien de ronds ?\n% boite 9+4', ['13', '12', '14', '5'], 0, 'Une boîte pleine, c’est 10. Et encore 3 : 13.'],
            ['7 + 6 = ___', ['13', '12', '14', '76'], 0, '7 + 3 = 10. Et encore 3 : 13.', 'cp-tables-7-6'],
            ['Quel calcul fait 11 ?', ['6 + 5', '6 + 6', '7 + 3', '8 + 2'], 0, '6 + 5 = 11. Les autres font 10 ou 12.'],
            ['Zoé lance deux dés. Elle fait 6 et 4. Ça fait combien ?', ['10', '9', '11', '64'], 0, '6 et 4 sont amis : 6 + 4 = 10.'],
            ['8 + 7 = 15', ['Vrai', 'Faux'], 0, 'Oui ! 8 + 2 = 10. Et encore 5 : 15.'],
            ['Tom a 7 billes. Il en gagne 4, puis 2. Il a combien de billes ?', ['13', '11', '12', '9'], 0, '7 + 4 = 11. Puis 11 + 2 = 13.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Doubles et moitiés',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Deux mains, deux pieds : tout va par deux !',
            retenir: ['Le double, c’est deux fois le même nombre.', 'La moitié, c’est partager en deux parts pareilles.', 'Le double de 5, c’est 10. La moitié de 10, c’est 5.'],
            image: 'a pair of striped socks in bright colors',
          },
          lecon: {
            titre: 'Tout va par deux',
            cours: `Deux mains, deux pieds, deux yeux : tout va par deux !

## Le double
Le **double**, c’est deux fois le même nombre.

% objets fleur 4+4

= 4 + 4 = 8

Le double de 4, c’est **8**.

## La moitié
Pour trouver la **moitié**, on fait deux parts pareilles.

% objets cookie 2x3

Voici 6 cookies en deux parts. La moitié de 6, c’est **3**.

## À savoir par cœur
| Nombre | Son double |
| 5 | 10 |
| 6 | 12 |
| 7 | 14 |
| 8 | 16 |
| 9 | 18 |

!> Le double de 5, ce n’est pas 5 + 2. C’est 5 + 5 !

> Le double : deux fois. La moitié : deux parts pareilles.`,
          },
          questions: [
            ['Le double de 3, c’est combien ?', ['6', '5', '9', '33'], 0, '3 + 3 = 6.'],
            ['La moitié de 8, c’est combien ?', ['4', '6', '16', '2'], 0, 'On fait deux parts pareilles : 4 et 4.'],
            ['Le double de 5, c’est 10.', ['Vrai', 'Faux'], 0, 'Oui ! 5 + 5 = 10.'],
            ['Tom mange la moitié des fraises. Il en mange combien ?\n% objets fraise 10', ['5', '10', '2', '6'], 0, 'Il y a 10 fraises. La moitié de 10, c’est 5.'],
            ['7 + 7 = ___', ['14', '12', '15', '77'], 0, 'Le double de 7, c’est 14.', 'cp-doubles-7'],
            ['La moitié de 4, c’est 8.', ['Vrai', 'Faux'], 1, 'Non, 8, c’est le double de 4. La moitié de 4, c’est 2.'],
            ['Le double d’un nombre, c’est 12. Quel est ce nombre ?', ['6', '24', '10', '5'], 0, '6 + 6 = 12. Le nombre, c’est 6.'],
            ['Lina a 8 billes. Sami en a le double. Sami a combien de billes ?', ['16', '10', '4', '14'], 0, 'Le double de 8, c’est 8 + 8 = 16.'],
            ['20 élèves font deux équipes pareilles. Une équipe a combien d’élèves ?', ['10', '20', '40', '12'], 0, 'La moitié de 20, c’est 10.'],
            ['On double les canards. Ça fait combien de canards ?\n% objets canard 9', ['18', '11', '9', '16'], 0, 'Il y a 9 canards. 9 + 9 = 18.'],
            ['Le double de 10, c’est pareil que la moitié de 40.', ['Vrai', 'Faux'], 0, 'Oui ! 10 + 10 = 20. Et la moitié de 40, c’est 20.'],
            ['Zoé a 14 bonbons. Elle en donne la moitié. Il lui en reste combien ?', ['7', '12', '28', '8'], 0, 'La moitié de 14, c’est 7. Il lui reste 7 bonbons.'],
          ],
        },
      ],
    },
  ],
}
