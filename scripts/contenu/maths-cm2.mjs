// Mathématiques — CM2 : LE MODÈLE (08/12/2026, une seule fiche pour l'instant).
//
// Lucas a lancé le CM2 le 08/12/2026, en commençant par un chapitre à lui
// montrer. Pas de migration tant qu'il n'est pas validé. Le sommaire des 29
// chapitres : docs/CADRAGE-PRIMAIRE.md.
//
// PROGRAMME : BO n° 16 du 17/04/2025 (cycle 3), en vigueur au CM2 depuis la
// rentrée 2026. Au CM2, les décimaux vont jusqu'aux millièmes et l'on arrondit
// À L'ENTIER seulement (le dixième et le centième sont au programme de 6e).
//
// ÉCRIRE POUR UN CM2 — les règles de la série :
//   · on part d'une situation vécue (un saut, une course), jamais d'une
//     définition ; une idée par bloc, moins de 280 mots en tout ;
//   · le piège classique a son encadré `!>`, la méthode à retenir son `>` ;
//   · le mot du programme est donné avec son sens (« la partie entière est
//     avant la virgule ») ;
//   · une erreur proposée est une erreur qu'un CM2 fait vraiment (lire « 12 »
//     et « 5 » comme des entiers) ; l'explication redonne la méthode.
//
// ⚠️ Le slug `maths` porte plusieurs modules : toujours `--modules maths-cm2`.

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM2 — COMPARER ET RANGER LES NOMBRES DÉCIMAUX (modèle)',

  motif: `Premier contenu du CM2 : la classe est ouverte depuis la 241, sans un seul
chapitre. Cette fiche est le modèle de la série.`,

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 9,
      chapitres: [
        {
          titre: 'Comparer et ranger les nombres décimaux',
          axe: 'Nombres décimaux',
          fiche: {
            accroche: 'Le plus long n’est pas toujours le plus grand !',
            retenir: [
              'D’abord, je compare la partie entière, avant la virgule.',
              'Ensuite, les dixièmes, puis les centièmes, puis les millièmes.',
              'Je peux ajouter des zéros à la fin : 3,5 = 3,50.',
            ],
            image: 'a pair of red running shoes jumping over a small sand pit with a golden measuring tape',
          },
          lecon: {
            titre: 'Le plus long n’est pas le plus grand',
            cours: `Inès saute **3,5 m**. Tom saute **3,12 m**. Qui a sauté le plus loin ?

## D’abord, avant la virgule
Le nombre avant la virgule s’appelle la **partie entière**. C’est elle qui décide en premier.

= 8,2 > 7,956

8 est plus grand que 7. Pas besoin de regarder la suite !

## Ensuite, un chiffre à la fois
Inès et Tom ont la même partie entière : 3. On compare les **dixièmes**, puis les **centièmes**, puis les **millièmes**. On s’arrête au premier chiffre différent.

| Saut | unités | , | dixièmes | centièmes |
| Inès | 3 | , | **5** | 0 |
| Tom | 3 | , | **1** | 2 |

% droite 3 4 0,1 : 3,12=Tom 3,5=Inès

5 dixièmes, c’est plus que 1 dixième : **Inès a gagné !**

!> 3,12 a plus de chiffres que 3,5. Pourtant, il est plus petit. Le plus long n’est pas toujours le plus grand !

## L’astuce du zéro
Ajoute des **zéros à la fin**, après la virgule : le nombre ne change pas.

= 3,5 = 3,50

50 centièmes contre 12 centièmes : c’est plus facile !

## Trouver un nombre entre deux autres
Entre 2,4 et 2,5, il y a encore plein de nombres. Écris 2,40 et 2,50 : tu les vois !

% droite 2,4 2,5 0,01 : 2,43 2,48

## Arrondir à l’entier
L’**arrondi**, c’est le nombre entier le plus proche. Regarde le chiffre des **dixièmes**.

| Chiffre des dixièmes | Arrondi | Exemple |
| **0, 1, 2, 3 ou 4** | l’entier juste avant | 6,38 devient **6** |
| **5, 6, 7, 8 ou 9** | l’entier juste après | 6,72 devient **7** |

> Je compare d’abord avant la virgule. Puis les dixièmes, les centièmes, les millièmes. Au premier chiffre différent, je sais !`,
          },
          questions: [
            // Débutant (les six premières)
            ['Quel est le plus grand nombre ?', ['3,5', '3,12', '3,09', '3,4'], 0, 'Avant la virgule, c’est pareil : 3. On regarde les dixièmes : 5 est le plus grand.'],
            ['Quelle est la partie entière de 14,6 ?', ['14', '6', '4', '146'], 0, 'La partie entière est avant la virgule : c’est 14.'],
            ['7,956 > 8,2', ['Vrai', 'Faux'], 1, 'Avant la virgule, 7 est plus petit que 8. Donc 7,956 < 8,2.'],
            ['4,7 = 4,70', ['Vrai', 'Faux'], 0, 'Un zéro à la fin, après la virgule, ne change rien. 7 dixièmes, c’est 70 centièmes.'],
            ['0,8 > ___', ['0,35', '0,81', '0,9', '1,2'], 0, '0,35 a 3 dixièmes et 0,8 en a 8. Donc 0,8 > 0,35.', 'cm2-decimaux-plus-petit-que-08'],
            ['Quel est l’arrondi à l’entier de 6,38 ?', ['6', '7', '38', '5'], 0, 'Le chiffre des dixièmes est 3. On prend l’entier juste avant : 6.'],
            // Intermédiaire (les six suivantes)
            ['Quelle liste va du plus petit au plus grand ?', ['0,09 ; 0,125 ; 0,4', '0,4 ; 0,09 ; 0,125', '0,4 ; 0,125 ; 0,09', '0,09 ; 0,4 ; 0,125'], 0, 'Avec l’astuce du zéro : 0,090, puis 0,125, puis 0,400.'],
            ['Quel nombre est entre 2,4 et 2,5 ?', ['2,43', '2,34', '2,52', '2,04'], 0, 'Écris 2,40 et 2,50. 43 centièmes, c’est entre 40 et 50 centièmes.'],
            ['Course de 50 m : Léo met 9,08 s, Nina 9,17 s, Zoé 9,2 s et Sami 9,8 s. Qui gagne ?', ['Léo', 'Nina', 'Zoé', 'Sami'], 0, 'Le plus rapide a le plus petit temps. 9,08 a 0 dixième : c’est Léo !'],
            ['Quel nombre est au point A ?\n% droite 5 6 0,1 : 5,7=A', ['5,7', '5,07', '7,5', '57'], 0, 'Chaque pas vaut un dixième. On avance de 7 pas après 5 : c’est 5,7.'],
            ['Il n’y a aucun nombre entre 1,7 et 1,8.', ['Vrai', 'Faux'], 1, 'Il y en a plein ! Par exemple 1,75 ou 1,709.'],
            ['6,4■2 > 6,47. Quel chiffre se cache sous le carré ?', ['8', '6', '3', '0'], 0, 'Avec 8, on a 6,482 : 8 centièmes, c’est plus que 7. Avec 6, 3 ou 0, c’est trop petit.'],
          ],
        },
      ],
    },
  ],
}
