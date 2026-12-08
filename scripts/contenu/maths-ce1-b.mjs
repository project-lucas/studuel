// Mathématiques — CE1, lot B : calcul mental, opérations, problèmes (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-ce1-b.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CE1 (B)',

  motif: 'Le primaire, lot CE1 : multiplier par 10, ajouter 9, les opérations posées, pairs et impairs, les problèmes.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 9,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Multiplier par 10',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Les unités deviennent des dizaines !',
            retenir: ['7 × 10, c’est 7 dizaines : 70.', '23 × 10, c’est 23 dizaines : 230.', 'Chaque chiffre avance d’une place vers la gauche.'],
            image: 'a magic wand touching a small coin that becomes a stack of ten coins',
          },
          lecon: {
            titre: 'Le coup de baguette magique',
            cours: `Une boîte a **10** crayons. Awa a 4 boîtes. Elle a 4 dizaines de crayons !

% blocs 40

= 4 × 10 = 40

## Le secret
Multiplier par 10, c’est magique. Les **unités** deviennent des **dizaines**.

| Le nombre | Fois 10 |
| 7 | 70 |
| 12 | 120 |
| 35 | 350 |

## Pourquoi ?
12 × 10, c’est 12 dizaines. Et 12 dizaines, c’est 120.

% blocs 120

!> 30 × 10, ce n’est pas 30. C’est 30 dizaines : 300 !

> Fois 10 : mes unités deviennent des dizaines.`,
          },
          questions: [
            ['6 × 10 = ?', ['60', '16', '600', '6'], 0, '6 dizaines, c’est 60.'],
            ['Combien d’euros en tout ?\n% monnaie 10€ 10€ 10€', ['30', '13', '3', '300'], 0, '3 billets de 10 : 3 fois 10, ça fait 30.'],
            ['9 × 10 = 90', ['Vrai', 'Faux'], 0, 'Oui ! 9 dizaines, c’est 90.'],
            ['15 × 10 = ?', ['150', '25', '105', '1 500'], 0, '15 dizaines, c’est 150.'],
            ['10 × 10 = ?', ['100', '20', '1 000', '110'], 0, '10 dizaines, c’est une centaine : 100.'],
            ['20 × 10 = 30', ['Vrai', 'Faux'], 1, 'Non ! 20 dizaines, c’est 200. Attention, 20 plus 10 ferait 30.'],
            ['___ × 10 = 80', ['8', '80', '10', '70'], 0, '80, c’est 8 dizaines.', 'ce1-fois10-8'],
            ['Tom a 24 paquets de 10 images. Il a combien d’images ?', ['240', '34', '204', '24'], 0, '24 dizaines, c’est 240.'],
            ['47 × 10 = ?', ['470', '57', '407', '4 700'], 0, '47 dizaines, c’est 470.'],
            ['Un bus a 60 places. Il faut combien de rangées de 10 ?', ['6', '60', '10', '50'], 0, '60, c’est 6 dizaines : 6 rangées.'],
            ['Lina achète 5 livres à 10 euros. Elle paie…', ['50 euros', '15 euros', '5 euros', '500 euros'], 0, '5 fois 10, ça fait 50 euros.'],
            ['99 × 10 = 990', ['Vrai', 'Faux'], 0, 'Oui ! 99 dizaines, c’est 990.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ajouter 9, 19, 29',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'L’astuce : un bond trop grand, un pas en arrière.',
            retenir: ['+ 9 : j’ajoute 10, puis j’enlève 1.', '+ 19 : j’ajoute 20, puis j’enlève 1.', '− 9 : j’enlève 10, puis j’ajoute 1.'],
            image: 'a cartoon kangaroo jumping over a small fence',
          },
          lecon: {
            titre: 'Le bond du kangourou',
            cours: `36 + 9 ? Le kangourou saute de **10**. Oh, c’est un peu trop loin ! Il recule d’**un** pas.

% droite 36 46 1 : 36 45 46

= 36 + 10 − 1 = 45

## Ajouter 19 ou 29
C’est la même astuce.

- **+ 19** : j’ajoute 20, j’enlève 1.
- **+ 29** : j’ajoute 30, j’enlève 1.

% droite 45 65 1 : 45 64 65

= 45 + 19 = 65 − 1 = 64

## Enlever 9
J’enlève 10. J’ai trop enlevé ! Alors je **rends 1**.

= 52 − 9 = 42 + 1 = 43

!> Pour enlever 9, à la fin, on ajoute 1. On ne l’enlève pas !

> Je vais jusqu’au nombre rond, puis je corrige.`,
          },
          questions: [
            ['25 + 9 = ?', ['34', '35', '36', '33'], 0, '25 plus 10, ça fait 35. Moins 1 : 34.'],
            ['Pour ajouter 9, j’ajoute 10 puis j’enlève 1.', ['Vrai', 'Faux'], 0, 'Oui ! C’est le bond du kangourou.'],
            ['43 + 9 = ?', ['52', '53', '54', '42'], 0, '43 plus 10, ça fait 53. Moins 1 : 52.'],
            ['31 + 19 = ?', ['50', '51', '49', '40'], 0, '31 plus 20, ça fait 51. Moins 1 : 50.'],
            ['64 − 9 = ?', ['55', '54', '53', '56'], 0, '64 moins 10, ça fait 54. Plus 1 : 55.'],
            ['Ajouter 29, c’est ajouter 30 puis ajouter 1.', ['Vrai', 'Faux'], 1, 'Non ! On ajoute 30, puis on enlève 1.'],
            ['Zoé a 47 billes. Elle en gagne 19. Elle en a combien ?', ['66', '67', '68', '56'], 0, '47 plus 20, ça fait 67. Moins 1 : 66.'],
            ['52 + 29 = ?', ['81', '82', '83', '71'], 0, '52 plus 30, ça fait 82. Moins 1 : 81.'],
            ['38 + ___ = 47', ['9', '10', '8', '19'], 0, '38 plus 10, ça fait 48. Un de moins : c’est 9.', 'ce1-plus9-trou'],
            ['Un jouet coûte 73 euros. Il baisse de 9 euros. Il coûte…', ['64 euros', '63 euros', '62 euros', '82 euros'], 0, '73 moins 10, ça fait 63. Plus 1 : 64.'],
            ['125 + 19 = ?', ['144', '145', '146', '134'], 0, '125 plus 20, ça fait 145. Moins 1 : 144.'],
            ['80 − 9 = 71', ['Vrai', 'Faux'], 0, 'Oui ! 80 moins 10, ça fait 70. Plus 1 : 71.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’addition posée',
          axe: 'Opérations',
          fiche: {
            accroche: 'Bien aligner, bien retenir : le résultat est là !',
            retenir: ['J’aligne les unités sous les unités, les dizaines sous les dizaines.', 'Je commence par les unités, à droite.', 'Si ça fait 10 ou plus, je pose les unités et je retiens 1.'],
            image: 'a notebook with squared paper and a sharp pencil',
          },
          lecon: {
            titre: 'La retenue, c’est facile',
            cours: `47 + 25 ? On **pose** l’opération !

## Les unités d’abord
7 + 5 = 12. Douze, c’est **1 dizaine** et **2 unités**. J’écris 2, et je **retiens 1**.

% boite 7+5

## Puis les dizaines
4 + 2 = 6. Et j’ajoute ma retenue : 6 + 1 = **7**.

| | dizaines | unités |
| retenue | 1 | |
| | 4 | 7 |
| + | 2 | 5 |
| = | 7 | 2 |

= 47 + 25 = 72

% blocs 72

!> N’oublie pas la retenue ! Sans elle, tu trouves 62.

> J’aligne, je commence à droite, et je n’oublie pas la retenue.`,
          },
          questions: [
            ['On pose une addition. On commence par…', ['les unités', 'les dizaines', 'les centaines', 'le milieu'], 0, 'On commence toujours à droite, par les unités.'],
            ['32 + 45 = ?', ['77', '87', '67', '75'], 0, '2 plus 5, ça fait 7. 3 plus 4, ça fait 7 : 77.'],
            ['Dans 28 + 14, il y a une retenue.', ['Vrai', 'Faux'], 0, 'Oui ! 8 plus 4, ça fait 12 : je retiens 1.'],
            ['37 + 26 = ?', ['63', '53', '513', '61'], 0, '7 plus 6, ça fait 13 : je pose 3, je retiens 1. 3 + 2 + 1 = 6.'],
            ['58 + 24 = ?', ['82', '72', '712', '84'], 0, '8 plus 4, ça fait 12. 5 + 2 + 1 = 8 : 82.'],
            ['Dans 41 + 35, il y a une retenue.', ['Vrai', 'Faux'], 1, 'Non ! 1 plus 5, ça fait 6. C’est plus petit que 10.'],
            ['145 + 238 = ?', ['383', '373', '393', '3 713'], 0, '5 + 8 = 13, je retiens 1. 4 + 3 + 1 = 8. 1 + 2 = 3.'],
            ['Malo a 68 images. Jade lui en donne 27. Il en a combien ?', ['95', '85', '815', '41'], 0, '8 + 7 = 15, je retiens 1. 6 + 2 + 1 = 9 : 95.'],
            ['Combien d’euros en tout ?\n% monnaie 20€ 10€ 5€ 2€ 2€', ['39', '37', '35', '49'], 0, '20 + 10 + 5 + 2 + 2 = 39.'],
            ['276 + 150 = ?', ['426', '326', '416', '3 126'], 0, '7 + 5 = 12 dizaines, je retiens 1. 2 + 1 + 1 = 4.'],
            ['Le tout, c’est combien ?\n% schema ? : 36 ; 48', ['84', '74', '714', '12'], 0, '6 + 8 = 14, je retiens 1. 3 + 4 + 1 = 8 : 84.'],
            ['Au stade, il y a 350 adultes et 275 enfants. Ça fait combien ?', ['625', '525', '615', '75'], 0, '0 + 5 = 5. 5 + 7 = 12, je retiens 1. 3 + 2 + 1 = 6.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La soustraction posée',
          axe: 'Opérations',
          fiche: {
            accroche: 'Pas assez d’unités ? On casse une dizaine !',
            retenir: ['Le plus grand nombre est en haut.', 'Je commence par les unités, à droite.', 'S’il n’y a pas assez d’unités, je casse une dizaine en 10 unités.'],
            image: 'a cartoon piggy bank next to a broken cookie',
          },
          lecon: {
            titre: 'On casse une dizaine',
            cours: `Inès a 52 bonbons. Elle en donne 17. Il lui en reste combien ?

## Pas assez d’unités !
En haut : 2 unités. Je veux en enlever 7. **Impossible !** Alors je **casse une dizaine**.

% blocs 52

5 dizaines et 2 unités, c’est comme **4 dizaines et 12 unités**.

| | dizaines | unités |
| | 4 | 12 |
| − | 1 | 7 |
| = | 3 | 5 |

= 52 − 17 = 35

## Je vérifie
Le reste et ce que j’ai enlevé refont le tout.

% schema 52 : 17 ; 35

!> On ne retourne pas les chiffres ! 2 − 7, ce n’est pas 7 − 2.

> Pas assez d’unités ? Je casse une dizaine.`,
          },
          questions: [
            ['68 − 25 = ?', ['43', '93', '33', '45'], 0, '8 moins 5, ça fait 3. 6 moins 2, ça fait 4 : 43.'],
            ['Dans une soustraction, le plus grand nombre est en haut.', ['Vrai', 'Faux'], 0, 'Oui ! On enlève le petit du grand.'],
            ['Une dizaine cassée, ça fait combien d’unités ?', ['10', '1', '5', '100'], 0, 'Une dizaine, c’est 10 unités.'],
            ['41 − 16 = ?', ['25', '35', '57', '24'], 0, 'Je casse une dizaine : 11 moins 6, ça fait 5. 3 moins 1 : 2.'],
            ['73 − 28 = ?', ['45', '55', '101', '44'], 0, '13 moins 8, ça fait 5. 6 moins 2, ça fait 4 : 45.'],
            ['Pour 59 − 34, il faut casser une dizaine.', ['Vrai', 'Faux'], 1, 'Non ! 9 unités, c’est assez pour en enlever 4.'],
            ['Quel nombre manque ?\n% schema 60 : 24 ; ?', ['36', '46', '84', '34'], 0, '60 moins 24, ça fait 36.'],
            ['Un livre a 84 pages. Adam en a lu 37. Il en reste combien ?', ['47', '57', '53', '121'], 0, '14 moins 7, ça fait 7. 7 moins 3, ça fait 4 : 47.'],
            ['245 − 128 = ?', ['117', '123', '127', '373'], 0, '15 moins 8, ça fait 7. 3 moins 2, ça fait 1. Il reste 1 centaine.'],
            ['Pour vérifier 52 − 17 = 35, je calcule…', ['35 + 17', '52 + 17', '52 + 35', '35 − 17'], 0, '35 plus 17, ça fait 52. C’est juste !'],
            ['Léo a 90 euros. Il achète un jeu à 45 euros. Il lui reste…', ['45 euros', '55 euros', '135 euros', '50 euros'], 0, '90 moins 45, ça fait 45.'],
            ['62 − 38 = 24', ['Vrai', 'Faux'], 0, 'Oui ! 24 plus 38, ça fait bien 62.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La multiplication',
          axe: 'Opérations',
          fiche: {
            accroche: 'Toujours pareil ? On multiplie !',
            retenir: ['4 × 6 veut dire 4 fois 6 : 6 + 6 + 6 + 6.', 'On peut tourner : 4 × 6 = 6 × 4.', 'Pour 5 × 14 : 5 × 10, puis 5 × 4, et j’ajoute.'],
            image: 'an egg carton with rows of identical eggs',
          },
          lecon: {
            titre: 'Des paquets tous pareils',
            cours: `Papa achète 3 boîtes de **6 œufs**. Toutes les boîtes sont pareilles. Alors on **multiplie** !

% objets oeuf 3x6

= 6 + 6 + 6 = 3 × 6 = 18

Le signe **×** se lit « fois ».

## On peut tourner
3 rangées de 6, ou 6 rangées de 3 : c’est **pareil** !

% objets oeuf 6x3

## Un grand nombre ?
5 × 14 : je casse le 14 en 10 et 4.

~ 5 × 10 = 50 → 5 × 4 = 20 → 50 + 20 = 70

!> On multiplie seulement si tous les paquets sont pareils !

> Des paquets tous pareils : je multiplie.`,
          },
          questions: [
            ['Quel calcul va avec l’image ?\n% objets cookie 4x3', ['4 × 3', '4 + 3', '4 × 4', '3 + 3'], 0, '4 rangées de 3 : 4 fois 3.'],
            ['5 + 5 + 5, c’est pareil que…', ['3 × 5', '5 + 3', '5 × 5', '3 + 5'], 0, 'On voit 3 fois le nombre 5.'],
            ['2 × 8 et 8 × 2, ça fait pareil.', ['Vrai', 'Faux'], 0, 'Oui ! Les deux font 16.'],
            ['Il y a combien de roues sur 3 voitures ?', ['12', '7', '9', '16'], 0, 'Une voiture a 4 roues : 3 fois 4, ça fait 12.'],
            ['7 × 1 = ?', ['7', '8', '1', '17'], 0, 'Une fois 7, c’est 7.'],
            ['5 × 0 = 5', ['Vrai', 'Faux'], 1, 'Non ! Cinq paquets vides, ça fait zéro.'],
            ['3 × 12 = ?', ['36', '15', '32', '30'], 0, '3 fois 10, ça fait 30. 3 fois 2, ça fait 6. En tout : 36.'],
            ['Awa a 5 sachets de 15 billes. Elle a combien de billes ?', ['75', '20', '55', '65'], 0, '5 fois 10, ça fait 50. 5 fois 5, ça fait 25. En tout : 75.'],
            ['Le tout, c’est combien ?\n% schema ? : 8 ; 8 ; 8 ; 8', ['32', '24', '12', '40'], 0, '4 fois 8, ça fait 32.'],
            ['Tom a 3 billes rouges et 5 billes bleues. Quel calcul ?', ['3 + 5', '3 × 5', '5 × 5', '5 − 3'], 0, 'Les paquets ne sont pas pareils : on ajoute.'],
            ['4 × ___ = 20', ['5', '4', '16', '6'], 0, '4 fois 5, ça fait 20.', 'ce1-mult-4-5'],
            ['6 × 11 = 66', ['Vrai', 'Faux'], 0, 'Oui ! 6 fois 10, ça fait 60. Et 6 fois 1 : 66.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Pairs et impairs',
          axe: 'Opérations',
          fiche: {
            accroche: 'Deux par deux : est-ce qu’il en reste un tout seul ?',
            retenir: ['Un nombre pair se partage en deux : 8, c’est 4 et 4.', 'Les pairs finissent par 0, 2, 4, 6 ou 8.', 'Les impairs finissent par 1, 3, 5, 7 ou 9.'],
            image: 'a pair of matching colorful socks and one lonely sock',
          },
          lecon: {
            titre: 'La danse deux par deux',
            cours: `À la fête, on danse **deux par deux**. Est-ce que tout le monde a un ami ?

## Les nombres pairs
Avec 8, tout le monde danse !

% objets chaton 4x2

8 est un nombre **pair**. On peut le couper en deux : 4 et 4.

## Les nombres impairs
Avec 7, quelqu’un reste **tout seul**.

% objets chaton 7

7 est un nombre **impair**.

## L’astuce
Je regarde le **dernier chiffre**.

- **Pair** : 0, 2, 4, 6, 8
- **Impair** : 1, 3, 5, 7, 9

!> Dans 34, je regarde le 4, pas le 3. C’est pair !

> Je regarde le dernier chiffre, celui des unités.`,
          },
          questions: [
            ['Quel nombre est pair ?', ['6', '7', '3', '9'], 0, '6, c’est 3 et 3. C’est pair.'],
            ['Quel nombre est impair ?', ['5', '4', '8', '10'], 0, 'Avec 5, il en reste un tout seul.'],
            ['12 est un nombre pair.', ['Vrai', 'Faux'], 0, 'Oui ! Il finit par 2. Et 12, c’est 6 et 6.'],
            ['Deux par deux, il en reste un tout seul ?\n% objets canard 9', ['oui, un', 'non, aucun', 'oui, deux', 'oui, trois'], 0, '9 est impair : il en reste un tout seul.'],
            ['La moitié de 14, c’est ?', ['7', '6', '8', '28'], 0, '7 plus 7, ça fait 14.'],
            ['23 est un nombre pair.', ['Vrai', 'Faux'], 1, 'Non ! Il finit par 3. C’est impair.'],
            ['Lequel de ces grands nombres est pair ?', ['148', '481', '841', '185'], 0, '148 finit par 8 : il est pair.'],
            ['Quel nombre pair vient juste après 28 ?', ['30', '29', '32', '27'], 0, 'On saute de 2 en 2 : 28, puis 30.'],
            ['25 élèves se rangent par deux. Il reste combien d’élèves seuls ?', ['1', '0', '2', '5'], 0, '25 est impair : un élève est tout seul.'],
            ['La moitié de 60, c’est ?', ['30', '20', '120', '15'], 0, '30 plus 30, ça fait 60.'],
            ['Quelle liste n’a que des impairs ?', ['3, 11, 25', '3, 12, 25', '2, 11, 25', '4, 10, 26'], 0, '3, 11 et 25 finissent par 3, 1 et 5.'],
            ['Deux nombres pairs ajoutés, ça fait un nombre pair.', ['Vrai', 'Faux'], 0, 'Oui ! Par exemple 4 plus 6, ça fait 10.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les problèmes en une étape',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Lis, dessine, calcule, réponds !',
            retenir: ['On réunit ou on gagne : j’ajoute.', 'On perd, il reste, ou la différence : je soustrais.', 'Des paquets pareils : je multiplie.'],
            image: 'a cartoon detective notebook with a magnifying glass',
          },
          lecon: {
            titre: 'Le plan du détective',
            cours: `Un problème, c’est une enquête. Voici le plan !

~ Je lis → Je dessine → Je calcule → Je réponds

## Je cherche le tout
Tom a 25 billes rouges et 30 bleues. Combien en tout ?

% schema ? : 25 ; 30

= 25 + 30 = 55 billes

## Je cherche une partie
Awa a 40 perles. 15 sont jaunes. Les autres sont vertes.

% schema 40 : 15 ; ?

= 40 − 15 = 25 perles vertes

## Des paquets pareils
4 sachets de 6 bonbons.

% schema ? : 6 ; 6 ; 6 ; 6

= 4 × 6 = 24 bonbons

!> Le mot « plus » ne veut pas toujours dire ajouter. Dessine d’abord !

> Je dessine la barre, et je vois le calcul.`,
          },
          questions: [
            ['Zoé a 30 images. Elle en donne 12. Il lui en reste combien ?', ['18', '42', '12', '28'], 0, 'Elle en donne : 30 moins 12, ça fait 18.'],
            ['Il y a 14 filles et 11 garçons. Ça fait combien d’élèves ?', ['25', '3', '24', '15'], 0, 'On réunit : 14 plus 11, ça fait 25.'],
            ['Pour 5 sachets de 4 billes, on calcule 5 + 4.', ['Vrai', 'Faux'], 1, 'Non ! Les sachets sont pareils : 5 fois 4, ça fait 20.'],
            ['Noé a 3 boîtes de 10 crayons. Il a combien de crayons ?', ['30', '13', '7', '300'], 0, '3 fois 10, ça fait 30.'],
            ['Quel calcul va avec ce dessin ?\n% schema 50 : 20 ; ?', ['50 − 20', '50 + 20', '20 × 50', '20 + 20'], 0, 'On cherche une partie : 50 moins 20.'],
            ['Lou a 9 ans. Son frère a 6 ans de plus. Il a quel âge ?', ['15 ans', '3 ans', '14 ans', '54 ans'], 0, 'Six ans de plus : 9 plus 6, ça fait 15.'],
            ['Sami a 45 billes. Léo en a 32. Sami en a combien de plus ?', ['13', '77', '12', '23'], 0, 'On cherche la différence : 45 moins 32, ça fait 13.'],
            ['On partage 20 cartes entre 4 amis. Chacun en a combien ?', ['5', '16', '24', '4'], 0, '4 fois 5, ça fait 20. Chacun a 5 cartes.'],
            ['Jade a 60 euros. Le vélo coûte 95 euros. Il manque…', ['35 euros', '155 euros', '45 euros', '25 euros'], 0, '95 moins 60, ça fait 35.'],
            ['Malo a gagné 8 billes. Maintenant il en a 20. Avant, il en avait…', ['12', '28', '8', '18'], 0, 'Avant, il en avait moins : 20 moins 8, ça fait 12.'],
            ['Pour savoir qui a le plus, et de combien, je soustrais.', ['Vrai', 'Faux'], 0, 'Oui ! La différence, c’est une soustraction.'],
            ['Une fleur a 5 pétales. 8 fleurs ont combien de pétales ?', ['40', '13', '35', '45'], 0, '8 fois 5, ça fait 40.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les problèmes en deux étapes',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Une question cachée, puis la grande question !',
            retenir: ['Parfois, il faut deux calculs.', 'Je cherche la question cachée : qu’est-ce qu’il me manque ?', 'Je fais le premier calcul, puis le deuxième.'],
            image: 'two stepping stones across a small stream leading to a treasure chest',
          },
          lecon: {
            titre: 'La question cachée',
            cours: `Inès a **50 euros**. Elle achète un livre à 12 euros et un jeu à 20 euros. Il lui reste combien ?

## La question cachée
Avant, il faut savoir : elle a dépensé **combien en tout** ?

~ Étape 1 : 12 + 20 = 32 → Étape 2 : 50 − 32 = 18

% schema 50 : 12 ; 20 ; ?

Il lui reste **18 euros**.

## Un autre
Tom a 3 sachets de 5 billes. Il perd 4 billes.

% objets bille 3x5

~ 3 × 5 = 15 → 15 − 4 = 11

!> Ne t’arrête pas trop tôt ! Relis la question à la fin.

> Je cherche la question cachée, puis je réponds à la grande question.`,
          },
          questions: [
            ['Awa a 10 billes. Elle en gagne 5, puis 3. Elle en a combien ?', ['18', '15', '12', '13'], 0, '10 plus 5, ça fait 15. Plus 3 : 18.'],
            ['Tom a 20 euros. Il dépense 5 euros, puis 4 euros. Il lui reste…', ['11 euros', '15 euros', '9 euros', '29 euros'], 0, 'Il dépense 9 euros en tout. 20 moins 9, ça fait 11.'],
            ['Certains problèmes ont besoin de deux calculs.', ['Vrai', 'Faux'], 0, 'Oui ! Il faut trouver la question cachée.'],
            ['2 paquets de 6 gâteaux, et 3 gâteaux. Ça fait combien ?', ['15', '11', '12', '18'], 0, '2 fois 6, ça fait 12. Plus 3 : 15.'],
            ['Quelle partie manque ?\n% schema 30 : 10 ; 5 ; ?', ['15', '25', '20', '45'], 0, '10 plus 5, ça fait 15. 30 moins 15 : 15.'],
            ['Dans le bus : 12 personnes. 4 descendent, 6 montent. Il y en a…', ['14', '22', '10', '2'], 0, '12 moins 4, ça fait 8. Plus 6 : 14.'],
            ['Lina a 4 sachets de 5 bonbons. Elle en mange 2. Il en reste…', ['18', '20', '22', '7'], 0, '4 fois 5, ça fait 20. Moins 2 : 18.'],
            ['Un stylo coûte 2 euros. Adam en achète 3. Il donne 10 euros. On lui rend…', ['4 euros', '6 euros', '8 euros', '5 euros'], 0, '3 fois 2, ça fait 6. 10 moins 6 : 4 euros.'],
            ['50 élèves : 18 en rouge, 12 en bleu, les autres en vert. Combien en vert ?', ['20', '30', '32', '80'], 0, '18 plus 12, ça fait 30. 50 moins 30 : 20.'],
            ['Pour 3 × 4 + 5, on trouve 17.', ['Vrai', 'Faux'], 0, 'Oui ! 3 fois 4, ça fait 12. Plus 5 : 17.'],
            ['Zoé a 8 ans. Son frère a 4 ans de plus. À eux deux, ils ont…', ['20 ans', '12 ans', '16 ans', '24 ans'], 0, 'Son frère a 12 ans. 8 plus 12, ça fait 20.'],
            ['Noé lit 10 pages par jour, 5 jours. Le livre a 60 pages. Il a fini.', ['Vrai', 'Faux'], 1, 'Non ! 5 fois 10, ça fait 50. Il lui reste 10 pages.'],
          ],
        },
      ],
    },
  ],
}
