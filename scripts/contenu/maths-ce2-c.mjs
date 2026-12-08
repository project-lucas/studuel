// Mathématiques — CE2, lot C : problèmes, longueurs et périmètre, masses, contenances, monnaie (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2), CE2. Nombres jusqu’à 10 000, monnaie écrite « 3 € 50 »,
// pas de décimaux, pas de division posée.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-ce2-c.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CE2 (C)',

  motif: 'Le primaire, lot CE2 : problèmes, longueurs et périmètre, masses, contenances, monnaie.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 14,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Ajouter, retirer, comparer',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Des billes à réunir, à retirer, à comparer.',
            retenir: [
              'Pour réunir, j’ajoute : 45 + 28 = 73.',
              'Pour retirer ou chercher ce qui manque, je soustrais.',
              'Pour comparer deux nombres, je cherche l’écart entre eux.',
            ],
            image: 'a small pile of colorful glass marbles on a white background',
          },
          lecon: {
            titre: 'Réunir, retirer, comparer',
            cours: `À la récré, Inès a 45 billes et Tom en a 28. Pour résoudre un problème, on cherche d’abord ce qu’on veut savoir.

## Réunir : j’ajoute
Inès et Tom mettent leurs billes ensemble. Combien en ont-ils ?

% schema ? : 45 ; 28

= 45 + 28 = 73 billes

## Retirer : je soustrais
Inès donne 18 billes à Zoé. Il lui en reste 45 − 18 = 27.

## Comparer : je cherche l’écart
Qui en a le plus, et de combien ? Je soustrais le petit nombre du grand.

% schema 45 : 28 ; ?

= 45 − 28 = 17 billes de plus

!> Les mots « de plus » ne veulent pas toujours dire « j’ajoute » : ici, je soustrais.

> Réunir : j’ajoute. Retirer ou comparer : je soustrais.`,
          },
          questions: [
            ['Tom a 36 billes et en gagne 25. Combien en a-t-il maintenant ?', ['61', '51', '11', '71'], 0, '36 + 25 = 61. N’oublie pas la retenue des unités.'],
            ['Lina a 80 autocollants et en donne 30. Combien lui en reste-t-il ?', ['50', '110', '60', '30'], 0, '80 − 30 = 50 autocollants.'],
            ['Quel est le total ?\n% schema ? : 45 ; 28', ['73', '63', '17', '83'], 0, '45 + 28 = 73 : j’additionne les deux parties.'],
            ['Pour trouver l’écart entre deux nombres, on fait une soustraction.', ['Vrai', 'Faux'], 0, 'On soustrait le petit nombre du grand : c’est la différence.'],
            ['Awa a 52 images et Sami en a 37. Combien Awa en a-t-elle de plus ?', ['15', '89', '25', '19'], 0, '52 − 37 = 15. Awa a 15 images de plus.'],
            ['Quelle est la partie cachée ?\n% schema 45 : 28 ; ?', ['17', '73', '27', '23'], 0, '45 − 28 = 17.'],
            ['Dans un car, il y a 48 élèves. 19 descendent, puis 6 montent. Combien y en a-t-il ?', ['35', '23', '73', '29'], 0, '48 − 19 = 29, puis 29 + 6 = 35.'],
            ['Si j’ajoute 20 à un nombre, puis que j’enlève 20, le nombre change.', ['Vrai', 'Faux'], 1, '+ 20 puis − 20 : on revient au nombre de départ.'],
            ['Yanis doit lire 120 pages. Il en a lu 75. Combien lui en reste-t-il ?', ['45', '55', '195', '35'], 0, '120 − 75 = 45 pages.'],
            ['Malo a 12 cartes de moins que Lou. Lou en a 34. Combien Malo en a-t-il ?', ['22', '46', '12', '24'], 0, '« De moins » : 34 − 12 = 22 cartes.'],
            ['Le cahier coûte 5 €. Le livre coûte 8 € de plus. Quel est le prix du livre ?', ['13 €', '3 €', '8 €', '14 €'], 0, '5 + 8 = 13 €. Le livre coûte plus cher que le cahier.'],
            ['Sami avait 56 billes. Il en a maintenant 81. Combien en a-t-il gagné ?\n% schema 81 : 56 ; ?', ['25', '137', '35', '15'], 0, '81 − 56 = 25 billes gagnées.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Multiplier et partager',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Des gâteaux à ranger, à compter, à partager.',
            retenir: [
              'Des rangées égales : je multiplie pour trouver le total.',
              'Pour partager en parts égales, je cherche la taille d’une part.',
              'Partager 12 en 3 : comme 3 × 4 = 12, chacun reçoit 4.',
            ],
            image: 'a tray of twelve small round cakes in three rows of four, on a white background',
          },
          lecon: {
            titre: 'Des paquets égaux, des parts égales',
            cours: `Lou prépare le goûter d’anniversaire. Elle range des gâteaux en rangées égales. Elle se demande : combien en tout, et comment les partager ?

## Des rangées égales : je multiplie
Lou pose 3 rangées de 4 gâteaux.

% objets gateau 3x4

= 3 × 4 = 12 gâteaux

## Partager : je divise
Lou partage ses 12 gâteaux entre 3 enfants. Chaque part est la même.

% schema 12 : 4 ; 4 ; 4

Chacun reçoit 4 gâteaux, car 3 × 4 = 12.

## Grouper : combien de paquets ?
Avec 12 gâteaux, Lou fait des paquets de 4. Je cherche combien de fois 4 va dans 12. Il y a 3 paquets.

!> Partager 12 entre 3 enfants donne 4 chacun, pas 3. Ne confonds pas les parts et leur taille.

> Pour un total, je multiplie. Pour partager ou grouper, je cherche le nombre qui, multiplié, donne le total.`,
          },
          questions: [
            ['Il y a 4 sachets de 6 bonbons. Combien de bonbons y a-t-il en tout ?', ['24', '10', '28', '20'], 0, '4 × 6 = 24 bonbons.'],
            ['Combien de fraises y a-t-il ?\n% objets fraise 2x5', ['10', '7', '25', '12'], 0, '2 rangées de 5 : 2 × 5 = 10 fraises.'],
            ['Léo partage 12 bonbons entre 4 amis. Combien chacun en reçoit-il ?', ['3', '8', '16', '4'], 0, '4 × 3 = 12, donc chacun en reçoit 3.'],
            ['Partager 20 en 5 parts égales donne 4 dans chaque part.', ['Vrai', 'Faux'], 0, '5 × 4 = 20 : chaque part contient 4.'],
            ['Awa range 18 œufs dans des boîtes de 6. Combien de boîtes remplit-elle ?', ['3', '12', '24', '108'], 0, '3 × 6 = 18 : il lui faut 3 boîtes.'],
            ['Quatre amis se partagent 20 billes. Combien chacun en reçoit-il ?\n% schema 20 : ? ; ? ; ? ; ?', ['5', '16', '24', '4'], 0, '4 × 5 = 20, donc chacun reçoit 5 billes.'],
            ['Un cinéma a 7 rangées de 8 fauteuils. Combien y a-t-il de fauteuils ?', ['56', '15', '54', '48'], 0, '7 × 8 = 56 fauteuils.'],
            ['Si 5 × 6 = 30, alors 30 partagé en 5 parts donne 5 dans chaque part.', ['Vrai', 'Faux'], 1, 'Comme 5 × 6 = 30, chaque part contient 6, pas 5.'],
            ['Un cahier coûte 3 €. Sami en achète 4. Combien paie-t-il ?', ['12 €', '7 €', '15 €', '9 €'], 0, '4 × 3 = 12 €.'],
            ['Zoé a 28 stickers. Elle remplit des pages de 4 stickers. Combien de pages ?', ['7', '24', '32', '6'], 0, '7 × 4 = 28 : elle remplit 7 pages.'],
            ['Tom a 3 sacs de 8 billes. Il en perd 5. Combien lui en reste-t-il ?', ['19', '29', '24', '6'], 0, '3 × 8 = 24, puis 24 − 5 = 19 billes.'],
            ['Cinq amis paient un cadeau de 45 € en parts égales. Quelle est la part de chacun ?\n% schema 45 : ? ; ? ; ? ; ? ; ?', ['9 €', '40 €', '50 €', '8 €'], 0, '5 × 9 = 45, donc chacun paie 9 €.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les problèmes en plusieurs étapes',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Un problème à résoudre en plusieurs petits calculs.',
            retenir: [
              'Je cherche d’abord l’étape cachée.',
              'Je fais un calcul à la fois, dans l’ordre.',
              'Je termine par une phrase réponse.',
            ],
            image: 'a small toy shop counter with a price tag and a red ball, on a white background',
          },
          lecon: {
            titre: 'Couper un problème en étapes',
            cours: `Yanis veut acheter un ballon à 12 € et un maillot à 25 €. Il a 50 €. Que lui reste-t-il ? Ce problème a plusieurs étapes : on le coupe en petits calculs.

## Chercher l’étape cachée
Avant de répondre, il faut trouver combien coûtent les deux achats.

% schema ? : 12 ; 25

= 12 + 25 = 37 €

## Faire le deuxième calcul
Maintenant, on répond à la question. Yanis a 50 € et dépense 37 €.

% schema 50 : 37 ; ?

= 50 − 37 = 13 €

## Écrire une phrase
On termine toujours par une phrase réponse : « Il lui reste 13 €. »

!> Le premier résultat ne répond pas toujours à la question : relis-la en entier.

> Problème en plusieurs étapes : je cherche l’étape cachée, je calcule, puis je réponds.`,
          },
          questions: [
            ['Lina achète un cahier à 3 € et un stylo à 2 €. Combien dépense-t-elle ?', ['5 €', '1 €', '6 €', '4 €'], 0, '3 + 2 = 5 €.'],
            ['Combien coûtent les deux achats ensemble ?\n% schema ? : 12 ; 25', ['37 €', '13 €', '47 €', '27 €'], 0, '12 + 25 = 37 €.'],
            ['Sami lit 18 pages le matin et 15 le soir. Combien de pages lit-il en tout ?', ['33', '3', '23', '43'], 0, '18 + 15 = 33 pages.'],
            ['Deux gâteaux à 3 € chacun coûtent 6 € en tout.', ['Vrai', 'Faux'], 0, '3 + 3 = 6, ou encore 2 × 3 = 6.'],
            ['Zoé a 20 € et achète un livre à 9 €. Combien lui reste-t-il ?', ['11 €', '29 €', '21 €', '12 €'], 0, '20 − 9 = 11 €.'],
            ['Un car de 50 places accueille 37 enfants. Combien de places restent libres ?\n% schema 50 : 37 ; ?', ['13', '87', '23', '17'], 0, '50 − 37 = 13 places libres.'],
            ['Tom a 10 billes. Il en gagne 4, puis en perd 3. Combien en a-t-il ?', ['11', '17', '7', '9'], 0, '10 + 4 = 14, puis 14 − 3 = 11 billes.'],
            ['Dans un problème en deux étapes, le premier calcul donne toujours la réponse finale.', ['Vrai', 'Faux'], 1, 'Souvent, il faut encore un deuxième calcul pour répondre.'],
            ['Un livre coûte 8 €. Un jeu coûte 5 € de plus. Combien coûtent les deux ?', ['21 €', '13 €', '18 €', '26 €'], 0, 'Jeu : 8 + 5 = 13 €. Les deux : 8 + 13 = 21 €.'],
            ['Lou a 3 boîtes de 6 crayons. Elle en donne 7. Combien lui en reste-t-il ?', ['11', '25', '18', '9'], 0, '3 × 6 = 18, puis 18 − 7 = 11 crayons.'],
            ['Malo a 45 €. Il achète 2 jeux à 12 € chacun. Combien lui reste-t-il ?', ['21 €', '33 €', '24 €', '69 €'], 0, '2 × 12 = 24, puis 45 − 24 = 21 €.'],
            ['Awa avait 30 cartes. Elle en donne 8 à Tom et 6 à Jade. Combien lui en reste-t-il ?\n% schema 30 : 8 ; 6 ; ?', ['16', '22', '24', '44'], 0, '8 + 6 = 14, puis 30 − 14 = 16 cartes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Longueurs et périmètre',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Un ruban autour du cadre : quelle longueur ?',
            retenir: [
              '1 m = 100 cm, 1 cm = 10 mm et 1 km = 1 000 m.',
              'Le périmètre est la longueur du tour d’une figure.',
              'Pour le trouver, j’additionne tous les côtés.',
            ],
            image: 'a wooden photo frame with a ribbon tied around it, on a white background',
          },
          lecon: {
            titre: 'Mesurer, puis faire le tour',
            cours: `Lina veut mettre un ruban autour de son cadre photo. Elle prend sa règle pour mesurer les côtés.

## Les unités de longueur
Le **mètre** (m) sert à mesurer les longueurs. Pour les petites longueurs, on utilise le centimètre (cm). Pour les longues distances, on utilise le kilomètre (km).
| Unité | Valeur |
| 1 m | 100 cm |
| 1 cm | 10 mm |
| 1 km | 1 000 m |

## Mesurer avec la règle
On place le zéro au début du trait. On lit le nombre à la fin du trait.

% regle 8

Ce trait mesure 8 cm.

## Le périmètre
Le **périmètre** est la longueur du tour d’une figure. On additionne tous ses côtés.

% forme rectangle : 7 cm, 3 cm

= 7 + 3 + 7 + 3 = 20 cm

!> Un rectangle a quatre côtés : n’en oublie aucun quand tu additionnes.

> Le périmètre est le tour d’une figure : j’additionne tous les côtés, avec la même unité.`,
          },
          questions: [
            ['Combien de centimètres y a-t-il dans 1 mètre ?', ['100', '10', '1 000', '1'], 0, '1 mètre = 100 centimètres.'],
            ['Combien mesure ce trait ?\n% regle 6', ['6 cm', '5 cm', '7 cm', '60 cm'], 0, 'Le trait va de 0 à 6 : il mesure 6 cm.'],
            ['1 kilomètre, c’est 1 000 mètres.', ['Vrai', 'Faux'], 0, 'Kilo veut dire mille : 1 km = 1 000 m.'],
            ['Quel est le périmètre de ce carré ?\n% forme carré : 4 cm', ['16 cm', '8 cm', '4 cm', '12 cm'], 0, 'Un carré a 4 côtés égaux : 4 × 4 = 16 cm.'],
            ['Combien de centimètres font 2 mètres ?', ['200 cm', '20 cm', '2 000 cm', '102 cm'], 0, '2 × 100 = 200 cm.'],
            ['Combien de mètres font 3 kilomètres ?', ['3 000 m', '300 m', '30 m', '3 100 m'], 0, '3 × 1 000 = 3 000 m.'],
            ['Un jardin rectangulaire mesure 9 m sur 5 m. Quel est son périmètre ?', ['28 m', '14 m', '45 m', '19 m'], 0, '9 + 5 + 9 + 5 = 28 m.'],
            ['Pour le périmètre d’un rectangle, on additionne seulement sa longueur et sa largeur.', ['Vrai', 'Faux'], 1, 'Il faut les quatre côtés : 2 longueurs et 2 largeurs.'],
            ['Quel est le périmètre de ce triangle ?\n% forme triangle : 5 cm, 6 cm, 4 cm', ['15 cm', '11 cm', '30 cm', '14 cm'], 0, '5 + 6 + 4 = 15 cm.'],
            ['Une corde de 1 m est coupée en 2 morceaux égaux. Combien mesure un morceau ?', ['50 cm', '5 cm', '20 cm', '2 cm'], 0, '1 m = 100 cm, puis 100 ÷ 2 = 50 cm.'],
            ['Lou marche 2 km le matin et 500 m l’après-midi. Combien de mètres en tout ?', ['2 500 m', '2 050 m', '502 m', '250 m'], 0, '2 km = 2 000 m, puis 2 000 + 500 = 2 500 m.'],
            ['Combien mesure ce trait ?\n% regle 3 9', ['6 cm', '9 cm', '3 cm', '12 cm'], 0, 'Le trait va de 3 à 9 : 9 − 3 = 6 cm.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les masses',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Au marché, peser les fruits sans se tromper.',
            retenir: [
              '1 kg = 1 000 g. Un demi-kilo pèse 500 g.',
              'Avant de calculer, j’écris les masses dans la même unité.',
              '2 kg 50 g font 2 050 g, pas 250 g.',
            ],
            image: 'a kitchen scale with a bowl of red apples on it, on a white background',
          },
          lecon: {
            titre: 'Peser avec la balance',
            cours: `Au marché, Zoé achète des fruits. Le marchand les pèse sur une balance. Quelle masse affiche-t-elle ?

## Les unités de masse
La **masse** d’un objet se mesure avec une balance. Les unités sont le gramme (g) et le kilogramme (kg).
| Mesure | Valeur |
| 1 kg | 1 000 g |
| Un demi-kilo | 500 g |
| Un quart de kilo | 250 g |

## Équilibrer la balance
Quand les deux plateaux portent la même masse, la balance est en équilibre.

% balance 1 kg : 500 g ; 500 g

Deux fois 500 g font 1 kg.

## Comparer deux objets
Le plateau le plus lourd descend.

% balance poire > fraise

La poire est plus lourde que la fraise.

!> 2 kg 50 g ne font pas 250 g : 2 kg valent déjà 2 000 g.

> 1 kg = 1 000 g. J’écris tout en grammes avant de calculer.`,
          },
          questions: [
            ['Combien de grammes y a-t-il dans 1 kg ?', ['1 000 g', '100 g', '10 g', '10 000 g'], 0, '1 kilogramme = 1 000 grammes.'],
            ['Quelle masse manque pour équilibrer la balance ?\n% balance 1 kg : 500 g ; ?', ['500 g', '1 kg', '250 g', '1 500 g'], 0, '1 kg = 1 000 g. Il manque 1 000 − 500 = 500 g.'],
            ['Un demi-kilo pèse 500 g.', ['Vrai', 'Faux'], 0, 'La moitié de 1 000 g, c’est 500 g.'],
            ['Combien de grammes font 3 kg ?', ['3 000 g', '300 g', '30 g', '3 100 g'], 0, '3 × 1 000 = 3 000 g.'],
            ['Que dit la balance ?\n% balance poire > fraise', ['La poire est plus lourde', 'La fraise est plus lourde', 'Elles pèsent pareil', 'La poire est plus petite'], 0, 'Le plateau de la poire descend : elle est plus lourde.'],
            ['Un paquet de pâtes pèse 200 g. Combien pèsent 3 paquets ?', ['600 g', '203 g', '500 g', '60 g'], 0, '3 × 200 = 600 g.'],
            ['Combien de grammes font 2 kg 50 g ?', ['2 050 g', '250 g', '2 500 g', '2 005 g'], 0, '2 kg = 2 000 g, puis 2 000 + 50 = 2 050 g.'],
            ['3 kg 50 g, c’est la même masse que 350 g.', ['Vrai', 'Faux'], 1, '3 kg = 3 000 g, donc 3 kg 50 g = 3 050 g.'],
            ['Un paquet de sucre pèse 250 g. Combien pèsent 4 paquets ?', ['1 kg', '254 g', '2 kg', '100 g'], 0, '4 × 250 g = 1 000 g, soit 1 kg.'],
            ['Un sac de riz pèse 3 kg. Léo en utilise 700 g. Combien de grammes reste-t-il ?', ['2 300 g', '2 700 g', '3 700 g', '2 400 g'], 0, '3 kg = 3 000 g, puis 3 000 − 700 = 2 300 g.'],
            ['Le sac est en équilibre avec les deux masses. Combien pèse-t-il ?\n% balance sac : 1 kg ; 500 g', ['1 500 g', '1 050 g', '1 000 g', '500 g'], 0, '1 kg = 1 000 g, puis 1 000 + 500 = 1 500 g.'],
            ['Inès achète 2 kg de pommes à 3 € le kilo. Combien paie-t-elle ?', ['6 €', '5 €', '8 €', '3 €'], 0, '2 × 3 = 6 €.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les contenances',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Un verre doseur pour la recette de crêpes.',
            retenir: [
              '1 L = 10 dL = 100 cL.',
              'Un demi-litre fait 50 cL.',
              'J’écris tout dans la même unité avant de calculer.',
            ],
            image: 'a glass measuring jug filled with milk, on a white background',
          },
          lecon: {
            titre: 'Verser, mesurer, comparer',
            cours: `Awa prépare des crêpes. La recette demande du lait. Elle le verse dans un verre doseur. Combien de lait a-t-elle versé ?

## Les unités de contenance
La **contenance** est la quantité de liquide qu’un récipient peut contenir. L’unité est le **litre** (L).
| Unité | Valeur |
| 1 L | 10 dL |
| 1 L | 100 cL |
| 1 dL | 10 cL |

## Lire un verre doseur
Ce verre peut contenir 1 L. Il est rempli aux trois quarts.

% verre 3/4 : 1 L

Il y a 75 cL de lait.

## Les demi-litres
Une bouteille de 50 cL contient un demi-litre. Deux bouteilles de 50 cL font 1 L.

% verre 1/2 : 1 L

!> 1 L ne fait pas 10 cL : 1 L = 100 cL.

> 1 L = 10 dL = 100 cL. J’écris tout dans la même unité avant de calculer.`,
          },
          questions: [
            ['Combien de centilitres y a-t-il dans 1 litre ?', ['100 cL', '10 cL', '1 000 cL', '50 cL'], 0, '1 L = 100 cL.'],
            ['Ce verre contient 1 L quand il est plein. Combien de cL y a-t-il dedans ?\n% verre 1/2 : 1 L', ['50 cL', '25 cL', '5 cL', '500 cL'], 0, 'La moitié de 100 cL, c’est 50 cL.'],
            ['1 litre, c’est 10 décilitres.', ['Vrai', 'Faux'], 0, '1 L = 10 dL.'],
            ['Combien de décilitres font 2 litres ?', ['20 dL', '2 dL', '200 dL', '12 dL'], 0, '2 × 10 = 20 dL.'],
            ['Ce verre contient 1 L quand il est plein. Combien de cL contient-il ici ?\n% verre 3/4 : 1 L', ['75 cL', '25 cL', '34 cL', '750 cL'], 0, 'Un quart de 100 cL fait 25 cL, donc trois quarts font 75 cL.'],
            ['Combien de bouteilles de 50 cL faut-il pour faire 1 L ?', ['2', '5', '4', '50'], 0, '50 + 50 = 100 cL, soit 1 L : il faut 2 bouteilles.'],
            ['Un seau de 10 L est rempli avec des bouteilles de 2 L. Combien de bouteilles ?', ['5', '8', '12', '20'], 0, '5 × 2 = 10 : il faut 5 bouteilles.'],
            ['Une bouteille de 50 cL contient plus d’un litre.', ['Vrai', 'Faux'], 1, '1 L = 100 cL : 50 cL n’est que la moitié.'],
            ['Une recette demande 25 cL de lait et 50 cL de crème. Combien de cL en tout ?', ['75 cL', '65 cL', '25 cL', '750 cL'], 0, '25 + 50 = 75 cL.'],
            ['Un pichet contient 1 L. Tom en boit 25 cL. Combien de cL reste-t-il ?', ['75 cL', '125 cL', '65 cL', '25 cL'], 0, '1 L = 100 cL, puis 100 − 25 = 75 cL.'],
            ['Ce verre est rempli. Combien de cL faut-il ajouter pour atteindre 1 L ?\n% verre 1/4 : 1 L', ['75 cL', '25 cL', '50 cL', '100 cL'], 0, 'Le verre contient 25 cL : 100 − 25 = 75 cL à ajouter.'],
            ['Une bouteille de 1 L remplit des verres de 25 cL. Combien de verres ?', ['4', '2', '25', '40'], 0, '1 L = 100 cL, et 4 × 25 = 100 : 4 verres.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La monnaie',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Chez le boulanger : payer et rendre la monnaie.',
            retenir: [
              '1 € = 100 c.',
              'Une somme se lit en euros puis en centimes : 3 € 50.',
              'Pour rendre la monnaie, je compte jusqu’à la somme donnée.',
            ],
            image: 'a few euro coins and a banknote next to a small paper bag with bread, on a white background',
          },
          lecon: {
            titre: 'Payer et rendre la monnaie',
            cours: `Chez le boulanger, Sami paie son pain avec des pièces et un billet. Notre monnaie est l’**euro** (€). Il existe aussi des **centimes** (c).

## Les pièces et les billets
Il y a des pièces de 1 c à 2 €. Il y a aussi des billets de 5 € à 100 €.

% monnaie 5€ 2€ 1€ 50c 20c

= 1 € = 100 c

## Calculer une somme
Sami a un billet de 5 €, une pièce de 2 € et une pièce de 50 c.

% monnaie 5€ 2€ 50c

= 5 € + 2 € + 50 c = 7 € 50

## Rendre la monnaie
Le pain coûte 3 €. Sami donne 5 €. De 3 € à 5 €, il y a 2 €. Le boulanger lui rend 2 €.

!> 1 € ne vaut pas 10 c : 1 € = 100 c.

> 1 € = 100 c. Pour rendre la monnaie, je compte à partir du prix jusqu’à la somme donnée.`,
          },
          questions: [
            ['Combien de centimes y a-t-il dans 1 euro ?', ['100', '10', '1 000', '50'], 0, '1 € = 100 centimes.'],
            ['Quelle somme représentent ces pièces ?\n% monnaie 2€ 1€ 50c', ['3 € 50', '2 € 50', '3 € 05', '4 € 50'], 0, '2 + 1 = 3 €, puis 3 € et 50 c font 3 € 50.'],
            ['Deux pièces de 50 c font 1 €.', ['Vrai', 'Faux'], 0, '50 c + 50 c = 100 c = 1 €.'],
            ['Sami a 2 pièces de 2 € et 1 pièce de 1 €. Combien d’euros a-t-il ?', ['5 €', '4 €', '6 €', '3 €'], 0, '2 + 2 + 1 = 5 €.'],
            ['Un pain coûte 1 € 20. Léa donne 2 €. Combien le boulanger rend-il ?', ['80 c', '20 c', '8 c', '1 € 20'], 0, 'De 1 € 20 à 2 €, il faut 80 c.'],
            ['Combien d’argent y a-t-il en tout ?\n% monnaie 5€ 2€ 2€ 1€', ['10 €', '9 €', '8 €', '11 €'], 0, '5 + 2 + 2 + 1 = 10 €.'],
            ['Tom a 10 €. Il achète un livre à 6 € 50. Combien lui reste-t-il ?', ['3 € 50', '4 € 50', '3 € 05', '4 €'], 0, 'De 6 € 50 à 10 €, il y a 3 € 50.'],
            ['Avec trois pièces de 2 €, on a 5 €.', ['Vrai', 'Faux'], 1, '3 × 2 = 6 : trois pièces de 2 € font 6 €.'],
            ['Deux glaces coûtent 1 € 50 chacune. Combien paie-t-on en tout ?', ['3 €', '2 € 50', '3 € 50', '2 €'], 0, '1 € + 1 € = 2 €, et 50 c + 50 c = 1 € : 3 € en tout.'],
            ['Quelle somme manque à 75 c pour faire 1 € ?', ['25 c', '35 c', '75 c', '15 c'], 0, '1 € = 100 c, puis 100 − 75 = 25 c.'],
            ['Inès doit payer 7 € avec un billet de 5 € et des pièces de 2 €. Combien de pièces ?', ['1', '2', '3', '5'], 0, 'Il manque 7 − 5 = 2 € : une seule pièce de 2 €.'],
            ['Un livre coûte 15 €. Awa a ces pièces et ce billet. Combien lui manque-t-il ?\n% monnaie 10€ 2€ 1€', ['2 €', '13 €', '3 €', '5 €'], 0, '10 + 2 + 1 = 13 €, puis 15 − 13 = 2 € manquants.'],
          ],
        },
      ],
    },
  ],
}
