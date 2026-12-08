// Mathématiques — CM1, lot C : multiplication, division, problèmes, algèbre (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Au CM1 : multiplication posée par un nombre
// à deux chiffres, division euclidienne par un nombre à un chiffre.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm1-c.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM1 (C)',

  motif: 'Le primaire, lot CM1 : multiplication, division, problèmes à étapes, nombre manquant, suites.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 14,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'La multiplication',
          axe: 'Opérations',
          fiche: {
            accroche: 'Multiplier par un nombre à deux chiffres, ligne par ligne.',
            retenir: [
              'Je multiplie par les unités, puis par les dizaines (avec un 0 à droite).',
              '34 × 12 = 34 × 2 + 34 × 10 = 68 + 340 = 408.',
              'Je vérifie par un calcul rapide : 30 × 12 = 360, donc environ 400.',
            ],
            image: 'four egg cartons stacked, each tray holding twelve eggs, on a white background',
          },
          lecon: {
            titre: 'Multiplier par un nombre à deux chiffres',
            cours: `Pour l’anniversaire de Jade, on commande 12 paquets de 34 bonbons. Combien de bonbons en tout ? Il faut calculer 34 × 12.

## Des paquets égaux
Multiplier, c’est compter des paquets égaux. Ici, 3 paquets de 6 bonbons : 3 × 6 = 18.

% objets bonbon 3x6

## Décomposer le 12
Comme 12 = 10 + 2, on fait deux calculs, puis on additionne.

| Ligne | Calcul | Résultat |
| × 2 | 34 × 2 | 68 |
| × 10 | 34 × 10 | 340 |
| Total | 68 + 340 | 408 |

% schema 408 : 340 ; 68

## La multiplication posée
On écrit 34 en haut et 12 dessous. Première ligne : on multiplie par les unités. Deuxième ligne : on écrit d’abord un **0** à droite, puis on multiplie par les dizaines. On additionne les deux lignes.

!> 34 × 12 n’est pas 68 + 34 : la deuxième ligne vaut 34 × 10, donc 340 !

> Je multiplie par les unités, puis par les dizaines avec un 0, puis j’additionne.`,
          },
          questions: [
            ['23 × 3 = ?', ['69', '609', '66', '26'], 0, '3 × 3 = 9 et 3 × 20 = 60 : 60 + 9 = 69.'],
            ['14 × 10 = ?', ['140', '24', '1 400', '114'], 0, 'Chaque chiffre vaut dix fois plus : 14 devient 140.'],
            ['Combien de bonbons en tout ?\n% objets bonbon 4x6', ['24', '10', '46', '64'], 0, '4 paquets de 6 bonbons : 4 × 6 = 24.'],
            ['34 × 12 = 34 × 10 + 34 × 2', ['Vrai', 'Faux'], 0, '12 = 10 + 2 : on peut calculer les deux produits, puis les additionner.'],
            ['25 × 4 = ?', ['100', '80', '1 000', '29'], 0, '4 × 5 = 20 (je retiens 2), 4 × 2 = 8, plus 2 : 10. Donc 100.'],
            ['30 × 20 = ?', ['600', '60', '50', '6 000'], 0, '3 dizaines × 2 dizaines = 6 centaines : 600.'],
            ['34 × 12 = ?', ['408', '102', '68', '308'], 0, '34 × 2 = 68 et 34 × 10 = 340 : 68 + 340 = 408.'],
            ['Pour calculer 34 × 12, on fait 34 × 10 + 34 × 2. Que vaut la part qui manque ?\n% schema 408 : 340 ; ?', ['68', '748', '78', '72'], 0, '34 × 2 = 68. Et 340 + 68 = 408.'],
            ['45 × 20 = 90', ['Vrai', 'Faux'], 1, '45 × 2 = 90, donc 45 × 20 = 900 : un zéro de plus.'],
            ['Un cinéma a 18 rangées de 25 places. Combien de places ?', ['450', '400', '43', '4 500'], 0, '25 × 8 = 200 et 25 × 10 = 250 : 200 + 250 = 450.'],
            ['Un carton contient 12 œufs. Combien d’œufs dans 24 cartons ?\n% objets oeuf 12', ['288', '72', '48', '300'], 0, '12 × 4 = 48 et 12 × 20 = 240 : 48 + 240 = 288.'],
            ['Tom lit 36 pages par jour pendant 15 jours. Combien de pages ?', ['540', '180', '360', '396'], 0, '36 × 5 = 180 et 36 × 10 = 360 : 180 + 360 = 540.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La division euclidienne',
          axe: 'Opérations',
          fiche: {
            accroche: 'Partager en parts égales : il reste parfois quelque chose.',
            retenir: [
              'Dividende = diviseur × quotient + reste.',
              'Le reste est toujours plus petit que le diviseur.',
              '23 ÷ 4 : 23 = 4 × 5 + 3. Le quotient est 5, le reste est 3.',
            ],
            image: 'twenty-three colorful marbles in a pile next to four small bowls, on a white background',
          },
          lecon: {
            titre: 'Partager avec un reste',
            cours: `Sami a 23 billes. Il les partage dans 4 sacs, avec autant de billes dans chaque sac. Combien dans chaque sac ? Il en restera sûrement quelques-unes !

## Le partage
On cherche le plus grand nombre de billes par sac : c’est le **quotient**. Les billes qui restent forment le **reste**.

% objets bille 20+3

= 23 = 4 × 5 + 3

## Les mots
Le **dividende** est 23, le **diviseur** est 4, le **quotient** est 5 et le **reste** est 3.

## Les multiples du diviseur
Pour trouver le quotient, je cherche le plus grand multiple de 4 qui ne dépasse pas 23.

% droite 0 24 4 nombres : 23=A

Ici, c’est 20 = 4 × 5. Il reste 23 − 20 = 3.

!> Le reste doit être plus petit que le diviseur. Un reste de 4 avec 4 sacs ? On peut encore mettre une bille par sac !

> Dividende = diviseur × quotient + reste, et le reste est plus petit que le diviseur.`,
          },
          questions: [
            ['24 ÷ 6 = ?', ['4', '3', '5', '18'], 0, '6 × 4 = 24 : le quotient est 4.'],
            ['On partage ces billes en 3 groupes égaux. Combien dans chaque groupe ?\n% objets bille 12', ['4', '9', '36', '3'], 0, '12 ÷ 3 = 4, car 3 × 4 = 12.'],
            ['Dans 17 ÷ 5, le quotient est 3 et le reste est 2.', ['Vrai', 'Faux'], 0, '5 × 3 = 15, et 17 − 15 = 2.'],
            ['On range ces 29 billes par sacs de 4. Combien en reste-t-il ?\n% objets bille 29', ['1', '7', '4', '5'], 0, '4 × 7 = 28, et 29 − 28 = 1.'],
            ['56 ÷ 7 = ?', ['8', '7', '9', '49'], 0, '7 × 8 = 56 : le quotient est 8.'],
            ['Zoé range ces cookies par paquets de 5. Combien de paquets complets ?\n% objets cookie 17', ['3', '4', '2', '5'], 0, '5 × 3 = 15, il reste 2 cookies : 3 paquets complets.'],
            ['68 ÷ 4 = ?', ['17', '16', '27', '64'], 0, '40 ÷ 4 = 10 et 28 ÷ 4 = 7 : 10 + 7 = 17.'],
            ['Quelle égalité est la division euclidienne de 47 par 5 ?', ['47 = 5 × 9 + 2', '47 = 5 × 8 + 7', '47 = 5 × 9 + 3', '47 = 5 × 10 + 2'], 0, '5 × 9 = 45 et 45 + 2 = 47. Le reste 2 est plus petit que 5.'],
            ['Dans une division par 6, un reste de 7 est possible.', ['Vrai', 'Faux'], 1, 'Le reste est toujours plus petit que 6 : de 0 à 5.'],
            ['Awa partage 50 bonbons entre 6 amis, à parts égales. Combien en reste-t-il ?', ['2', '8', '4', '6'], 0, '6 × 8 = 48, et 50 − 48 = 2 bonbons.'],
            ['62 élèves partent en minibus de 9 places. Combien en faut-il au minimum ?\n% droite 0 72 9 nombres : 62=A', ['7', '6', '8', '9'], 0, '9 × 6 = 54 : il reste 8 élèves. Il faut un 7e minibus.'],
            ['On divise un nombre par 7 : le quotient est 5 et le reste est 3. Quel est ce nombre ?', ['38', '35', '15', '53'], 0, '7 × 5 = 35, puis 35 + 3 = 38.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Parenthèses et estimation',
          axe: 'Opérations',
          fiche: {
            accroche: 'Les parenthèses se calculent en premier.',
            retenir: [
              'Je calcule d’abord entre parenthèses : 20 − (5 + 3) = 12.',
              'La multiplication passe avant l’addition : 4 + 3 × 2 = 10.',
              'Estimer, c’est arrondir : 48 × 21 est proche de 50 × 20 = 1 000.',
            ],
            image: 'a pocket calculator with large buttons and a blank screen, on a white background',
          },
          lecon: {
            titre: 'Dans quel ordre calculer ?',
            cours: `À la boulangerie, Malo achète 3 croissants à 1 € pièce et 2 pains au chocolat à 2 € pièce. Il écrit 3 + 2 × 2. Combien doit-il payer ? L’ordre des calculs compte !

## La multiplication d’abord
Sans parenthèses, la multiplication passe **avant** l’addition et la soustraction.

= 3 + 2 × 2 = 3 + 4 = 7

## Les parenthèses
Les **parenthèses** changent l’ordre : on calcule d’abord ce qu’il y a dedans.

= (3 + 2) × 2 = 5 × 2 = 10

% schema 10 : 5 ; 5

## Estimer
**Estimer**, c’est arrondir les nombres pour trouver vite un résultat proche. Cela permet de vérifier un calcul.

= 48 × 21 ≈ 50 × 20 = 1 000

% droite 40 60 5 nombres : 48=A

48 est tout près de 50 : on arrondit à la dizaine.

!> 3 + 2 × 2 ne fait pas 10 : calculer de gauche à droite, c’est se tromper !

> Parenthèses d’abord, puis multiplications, puis additions et soustractions de gauche à droite.`,
          },
          questions: [
            ['5 + 2 × 3 = ?', ['11', '21', '10', '30'], 0, 'La multiplication d’abord : 2 × 3 = 6, puis 5 + 6 = 11.'],
            ['(5 + 2) × 3 = ?', ['21', '11', '17', '10'], 0, 'Les parenthèses d’abord : 5 + 2 = 7, puis 7 × 3 = 21.'],
            ['Dans 8 − (3 + 2), on calcule d’abord 3 + 2.', ['Vrai', 'Faux'], 0, 'Ce qui est entre parenthèses se calcule en premier : 8 − 5 = 3.'],
            ['10 − 4 + 2 = ?', ['8', '4', '12', '6'], 0, 'De gauche à droite : 10 − 4 = 6, puis 6 + 2 = 8.'],
            ['On arrondit 48 à la dizaine la plus proche. Quel nombre ?\n% droite 40 60 5 nombres : 48=A', ['50', '40', '45', '60'], 0, '48 est tout près de 50 : on arrondit à 50.'],
            ['19 + 32 est proche de :\n% droite 0 60 10 nombres : 19=A 32=B', ['50', '40', '60', '100'], 0, '19 est proche de 20, 32 de 30 : 20 + 30 = 50.'],
            ['4 × (6 − 2) = ?', ['16', '22', '24', '8'], 0, 'Les parenthèses : 6 − 2 = 4, puis 4 × 4 = 16.'],
            ['2 + 3 × 4 = 20', ['Vrai', 'Faux'], 1, 'Multiplication d’abord : 3 × 4 = 12, puis 2 + 12 = 14.'],
            ['Zoé achète 2 sandwichs à 4 € et 1 boisson à 2 €. Quel calcul donne le prix ?', ['2 × 4 + 2', '2 × (4 + 2)', '(2 + 4) + 2', '2 + 4 + 2'], 0, '2 × 4 = 8 € pour les sandwichs, puis on ajoute 2 € : 10 €.'],
            ['Quelle estimation donne 52 × 19 ?', ['1 000', '100', '10 000', '700'], 0, '52 est proche de 50 et 19 de 20 : 50 × 20 = 1 000.'],
            ['24 − 3 × 5 = ?', ['9', '105', '21', '15'], 0, 'La multiplication d’abord : 3 × 5 = 15, puis 24 − 15 = 9.'],
            ['Tom a 3 sacs de 4 billes et 5 billes seules. Combien de billes ?\n% schema ? : 12 ; 5', ['17', '27', '35', '12'], 0, '3 × 4 = 12, puis 12 + 5 = 17 billes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les problèmes à étapes',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Un problème, plusieurs étapes : je fais un plan.',
            retenir: [
              'Je lis, je repère ce qu’on cherche, puis je découpe en étapes.',
              'Chaque étape donne un résultat utile pour la suivante.',
              'Je relis la question et je vérifie que ma réponse a du sens.',
            ],
            image: 'a short staircase with three steps and a small flag on top, on a white background',
          },
          lecon: {
            titre: 'Découper un problème en étapes',
            cours: `Lou a 20 €. Elle achète 3 cahiers à 4 € et 2 stylos à 2 €. Combien lui reste-t-il ? Un seul calcul ne suffit pas : il faut des étapes.

## Lire et repérer
Je cherche **ce qu’on demande** (l’argent qui reste) et **les données utiles** (20 €, 3 cahiers à 4 €, 2 stylos à 2 €).

## Découper en étapes
1. Prix des cahiers : 3 × 4 = 12 €
2. Prix des stylos : 2 × 2 = 4 €
3. Total dépensé : 12 + 4 = 16 €
4. Il reste : 20 − 16 = 4 €

% schema 20 : 16 ; ?

## Vérifier
Je relis la question. Je contrôle : 16 + 4 = 20, le compte est bon.

= 20 − (3 × 4 + 2 × 2) = 4

% schema 16 : 12 ; 4

!> Le résultat d’une étape n’est pas toujours la réponse : 16 €, c’est ce qu’elle dépense, pas ce qui lui reste !

> Je repère la question, je découpe en étapes, je calcule, je vérifie.`,
          },
          questions: [
            ['Tom a 5 billes bleues et 7 rouges. Il en perd 3. Combien lui en reste-t-il ?', ['9', '15', '12', '2'], 0, '5 + 7 = 12, puis 12 − 3 = 9 billes.'],
            ['Il y a 12 filles et 9 garçons. Combien d’élèves en tout ?\n% schema ? : 12 ; 9', ['21', '3', '108', '12'], 0, '12 + 9 = 21 élèves.'],
            ['Lina a 10 €. Elle achète 2 jus à 3 €. Il lui reste 4 €.', ['Vrai', 'Faux'], 0, '2 × 3 = 6 €, puis 10 − 6 = 4 €.'],
            ['Awa a 4 sachets de 6 bonbons. Elle en donne 5. Combien lui en reste-t-il ?', ['19', '1', '29', '25'], 0, '4 × 6 = 24, puis 24 − 5 = 19 bonbons.'],
            ['Il y a 3 plateaux de 6 cookies. On en mange 4. Combien en reste-t-il ?\n% objets cookie 3x6', ['14', '22', '18', '12'], 0, '3 × 6 = 18, puis 18 − 4 = 14 cookies.'],
            ['Le livre de Sami a 50 pages. Il en lit 15, puis 18. Combien lui en reste-t-il ?\n% schema 50 : 15 ; 18 ; ?', ['17', '3', '47', '33'], 0, '15 + 18 = 33, puis 50 − 33 = 17 pages.'],
            ['Un ticket coûte 4 €. Une famille de 2 adultes et 3 enfants paie. Total ?', ['20 €', '9 €', '24 €', '12 €'], 0, '2 + 3 = 5 tickets, puis 5 × 4 = 20 €.'],
            ['Zoé a 30 €. Elle achète 3 livres à 8 €. Il lui reste 22 €.', ['Vrai', 'Faux'], 1, '3 × 8 = 24, puis 30 − 24 = 6 €, et non 22 €.'],
            ['Un cinéma a 8 rangées de 12 places. 75 personnes sont assises. Combien de places libres ?', ['21', '171', '20', '23'], 0, '8 × 12 = 96, puis 96 − 75 = 21 places.'],
            ['Inès a 45 images. Elle en reçoit 15, puis fait 4 paquets égaux. Combien par paquet ?', ['15', '60', '30', '11'], 0, '45 + 15 = 60, puis 60 ÷ 4 = 15 images.'],
            ['Un car part avec 45 élèves. À l’arrêt, 12 descendent et 8 montent. Combien dans le car ?', ['41', '49', '25', '65'], 0, '45 − 12 = 33, puis 33 + 8 = 41 élèves.'],
            ['Un ruban de 60 cm est coupé en 4 morceaux égaux. On en garde 3. Quelle longueur ?\n% schema 60 : ? ; ? ; ? ; ?', ['45 cm', '15 cm', '20 cm', '240 cm'], 0, '60 ÷ 4 = 15 cm, puis 3 × 15 = 45 cm.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dénombrer et optimiser',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Combien de menus possibles ? On les compte tous.',
            retenir: [
              'Pour ne rien oublier, je fais un tableau ou une liste organisée.',
              '2 entrées et 3 plats donnent 2 × 3 = 6 menus.',
              'Optimiser, c’est trouver le moins cher ou le moins de voyages.',
            ],
            image: 'a lunch tray with a sandwich, an apple and a small juice box, on a white background',
          },
          lecon: {
            titre: 'Compter sans rien oublier',
            cours: `À la cantine, Lina choisit 1 entrée parmi 2 (salade ou melon) et 1 plat parmi 3 (poisson, pâtes ou poulet). Combien de menus différents peut-elle composer ?

## Faire un tableau
On range toutes les possibilités, sans en oublier.

| Entrée | poisson | pâtes | poulet |
| salade | menu 1 | menu 2 | menu 3 |
| melon | menu 4 | menu 5 | menu 6 |

Il y a **6 menus** possibles.

## Compter avec une multiplication
Chaque entrée se marie avec les 3 plats. On multiplie.

% objets fleur 2x3

= 2 × 3 = 6 menus

## Optimiser
**Optimiser**, c’est trouver la meilleure solution : la moins chère, ou celle qui demande le moins de voyages. Pour emmener 17 élèves dans des voitures de 5 places, on fait 17 ÷ 5 = 3, reste 2. Il faut une 4e voiture.

% droite 0 20 5 nombres : 17=A

!> Sans tableau ni liste, on oublie des cas ou on en compte deux fois !

> Je liste ou je fais un tableau. Pour optimiser, je compare les solutions.`,
          },
          questions: [
            ['Un sandwich se compose de 1 pain parmi 2 et 1 garniture parmi 3. Combien de sandwichs différents ?', ['6', '5', '9', '3'], 0, '2 × 3 = 6 sandwichs différents.'],
            ['Chaque case est une tenue : 4 hauts, 3 pantalons. Combien de tenues ?\n% grille 4x3 : a1-d3', ['12', '7', '10', '34'], 0, '4 colonnes de 3 cases : 4 × 3 = 12 tenues.'],
            ['Avec 3 pulls et 2 pantalons, on peut faire 6 tenues.', ['Vrai', 'Faux'], 0, '3 × 2 = 6 tenues différentes.'],
            ['Combien de billets de 5 € faut-il pour payer 20 € ?', ['4', '15', '5', '100'], 0, '20 ÷ 5 = 4 billets.'],
            ['Un menu : 1 plat parmi 4 et 1 dessert parmi 2. Combien de menus ?', ['8', '6', '2', '16'], 0, '4 × 2 = 8 menus.'],
            ['Combien de nombres à deux chiffres avec 3 et 5, chacun utilisé une fois ?', ['2', '4', '1', '6'], 0, 'On peut écrire 35 et 53 : 2 nombres.'],
            ['Lina choisit 2 parfums différents parmi vanille, fraise et citron (l’ordre ne compte pas). Combien de choix ?', ['3', '6', '2', '5'], 0, 'Vanille-fraise, vanille-citron, fraise-citron : 3 choix.'],
            ['17 élèves montent dans des barques de 5 places. Combien de barques faut-il ?\n% droite 0 20 5 nombres : 17=A', ['4', '3', '5', '12'], 0, '5 × 3 = 15, il reste 2 élèves : une 4e barque est nécessaire.'],
            ['20 élèves partent en minibus de 6 places. Trois minibus suffisent.', ['Vrai', 'Faux'], 1, '3 × 6 = 18 places, c’est trop peu pour 20 élèves : il en faut 4.'],
            ['Awa a 30 €. Un livre coûte 7 €. Combien de livres peut-elle acheter au maximum ?\n% droite 0 35 7 nombres : 30=A', ['4', '5', '3', '23'], 0, '7 × 4 = 28 € : elle peut en acheter 4. 5 livres coûteraient 35 €.'],
            ['Un lot de 3 stylos coûte 2 €, un stylo seul coûte 1 €. Prix le plus bas pour 7 stylos ?', ['5 €', '7 €', '6 €', '4 €'], 0, '2 lots = 6 stylos pour 4 €, plus 1 stylo à 1 € : 5 €.'],
            ['Un menu : 3 entrées, 2 plats et 2 desserts. Combien de menus ?', ['12', '7', '6', '10'], 0, '3 × 2 = 6, puis 6 × 2 = 12 menus.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Trouver un nombre manquant',
          axe: 'Algèbre',
          fiche: {
            accroche: 'Un nombre est caché : on remonte le calcul.',
            retenir: [
              'Pour trouver ? dans ? + 7 = 12, je calcule 12 − 7 = 5.',
              'Pour ? × 4 = 20, j’utilise la division : 20 ÷ 4 = 5.',
              'Je vérifie en remettant le nombre dans le calcul.',
            ],
            image: 'a small closed wooden treasure box with a keyhole, on a white background',
          },
          lecon: {
            titre: 'Le nombre caché',
            cours: `Sami a des billes dans un sac. Il en ajoute 7 et il en a maintenant 12. Combien y en avait-il au départ ? Le nombre caché s’appelle le **nombre manquant**.

## L’addition à trou
= ? + 7 = 12

Pour trouver ?, je fais l’opération qui défait l’addition : une soustraction.

= ? = 12 − 7 = 5

% boite 5+7

## La multiplication à trou
= ? × 4 = 20

Pour défaire la multiplication, je divise : 20 ÷ 4 = 5.

% schema 20 : ? ; ? ; ? ; ?

## La soustraction à trou
= 15 − ? = 9

Ici, ? est ce qu’on a enlevé. Imagine 15 bonbons dans un bocal : si on en retire quelques-uns et qu’il en reste 9, on en a retiré 15 − 9 = 6.

= 15 − 6 = 9

!> Dans 15 − ? = 9, ce n’est pas 15 + 9 : le trou vaut 15 − 9 = 6 !

> Je défais le calcul : soustraction pour l’addition, division pour la multiplication. Puis je vérifie.`,
          },
          questions: [
            ['8 + ? = 13', ['5', '21', '4', '6'], 0, '13 − 8 = 5. Et 8 + 5 = 13.'],
            ['? − 4 = 9', ['13', '5', '36', '10'], 0, 'On défait la soustraction : 9 + 4 = 13.'],
            ['Dans 6 × ? = 30, le nombre manquant est 5.', ['Vrai', 'Faux'], 0, '30 ÷ 6 = 5, car 6 × 5 = 30.'],
            ['Léo a 9 pommes et en veut 15 en tout. Combien doit-il en ajouter ?\n% objets pomme 9', ['6', '24', '7', '9'], 0, '15 − 9 = 6 pommes à ajouter.'],
            ['? × 3 = 21', ['7', '63', '18', '8'], 0, '21 ÷ 3 = 7, car 3 × 7 = 21.'],
            ['12 − ? = 5', ['7', '17', '5', '8'], 0, 'Le trou vaut 12 − 5 = 7.'],
            ['? ÷ 4 = 6', ['24', '10', '2', '46'], 0, 'On défait la division : 6 × 4 = 24.'],
            ['Le schéma montre 4 parts égales qui font 36 en tout. Que vaut une part ?\n% schema 36 : ? ; ? ; ? ; ?', ['9', '32', '40', '8'], 0, '36 ÷ 4 = 9, car 4 × 9 = 36.'],
            ['Dans 25 − ? = 10, le nombre manquant est 35.', ['Vrai', 'Faux'], 1, 'Le trou vaut 25 − 10 = 15, et non 25 + 10.'],
            ['Malo dépense 8 € et il lui reste 17 €. Combien avait-il ?\n% schema ? : 8 ; 17', ['25 €', '9 €', '17 €', '35 €'], 0, '8 + 17 = 25. Il avait 25 €.'],
            ['Quel nombre faut-il pour que ? × 5 + 2 = 27 ?', ['5', '25', '6', '4'], 0, '27 − 2 = 25, puis 25 ÷ 5 = 5.'],
            ['Léa avance de 3 pas et arrive sur 8. D’où est-elle partie ?\n% droite 0 10 1 nombres : 8=B', ['5', '11', '3', '8'], 0, 'Elle est partie de 8 − 3 = 5.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Suites et programmes de calcul',
          axe: 'Algèbre',
          fiche: {
            accroche: 'Une suite de nombres : trouve la règle, continue.',
            retenir: [
              'Dans 4, 7, 10, 13… on ajoute 3 à chaque fois : la suite continue avec 16.',
              'Un programme de calcul, ce sont des étapes à suivre dans l’ordre.',
              'Pour la règle, je regarde l’écart entre deux nombres qui se suivent.',
            ],
            image: 'a row of wooden blocks forming a staircase that grows by one block each step, on a white background',
          },
          lecon: {
            titre: 'Trouver la règle, suivre le programme',
            cours: `Jade empile des cubes : 1, puis 3, puis 5, puis 7. Combien en aura-t-elle au tas suivant ? Elle a trouvé une **règle**.

## Une suite de nombres
Une **suite** est une liste de nombres rangés, avec une règle pour passer de l’un au suivant.

% droite 0 20 1 nombres : 2 5 8 11 14

~ 2 → 5 → 8 → 11 → 14

## Trouver la règle
Je regarde l’écart entre deux nombres qui se suivent. S’il est toujours le même, c’est la règle : ici, on ajoute 3 à chaque fois.

## Un programme de calcul
Un **programme de calcul** donne des étapes à faire dans l’ordre.

1. Choisis un nombre.
2. Multiplie-le par 2.
3. Ajoute 1.

Avec 5 : 5 × 2 = 10, puis 10 + 1 = 11.

% droite 0 12 1 nombres : 5=A 10 11=B

!> L’ordre compte : « ajoute 1 puis multiplie par 2 » ne donne pas le même résultat !

> Je cherche l’écart entre deux nombres. Pour un programme, je suis les étapes une par une.`,
          },
          questions: [
            ['Quel nombre continue la suite ?\n% droite 0 12 1 nombres : 2 4 6 8', ['10', '9', '12', '16'], 0, 'On ajoute 2 à chaque fois : 8 + 2 = 10.'],
            ['Quelle est la règle de la suite 5, 10, 15, 20 ?', ['+ 5', '× 5', '+ 10', '× 2'], 0, 'L’écart est toujours 5 : on ajoute 5.'],
            ['La suite 3, 6, 9, 12 augmente de 3 à chaque fois.', ['Vrai', 'Faux'], 0, '6 − 3 = 3, 9 − 6 = 3, 12 − 9 = 3 : l’écart est toujours 3.'],
            ['Quel nombre continue : 20, 17, 14, 11, … ?', ['8', '9', '14', '7'], 0, 'On enlève 3 à chaque fois : 11 − 3 = 8.'],
            ['Quel nombre vient après ?\n% droite 0 20 1 nombres : 2 6 10 14', ['18', '16', '20', '17'], 0, 'On ajoute 4 à chaque fois : 14 + 4 = 18.'],
            ['Programme : choisis 4, ajoute 5. Quel est le résultat ?', ['9', '20', '1', '45'], 0, '4 + 5 = 9.'],
            ['Programme : choisis 6, multiplie par 3, retire 2. Résultat ?', ['16', '12', '20', '18'], 0, '6 × 3 = 18, puis 18 − 2 = 16.'],
            ['La suite 1, 2, 4, 8 augmente de 2 à chaque fois.', ['Vrai', 'Faux'], 1, 'Les écarts sont 1, 2, puis 4 : ils changent. On double à chaque fois.'],
            ['Dans 7, 12, 17, 22, … quel est le 7e nombre ?', ['37', '32', '42', '35'], 0, 'On ajoute 5 : 27, 32, 37. Le 7e nombre est 37.'],
            ['Quelle est la règle de cette suite ?\n% droite 0 25 5 nombres : 3 8 13 18 23', ['+ 5', '+ 3', '× 2', '+ 8'], 0, '8 − 3 = 5, 13 − 8 = 5 : on ajoute 5.'],
            ['Léo choisit un nombre, le double, puis ajoute 4. Il trouve 14. Quel nombre a-t-il choisi ?', ['5', '10', '7', '12'], 0, '14 − 4 = 10, puis 10 ÷ 2 = 5. Et 5 × 2 + 4 = 14.'],
            ['Les tas de Jade ont 1, 3, 5, 7 cubes. Combien au 6e tas ?\n% droite 0 12 1 nombres : 1 3 5 7', ['11', '9', '13', '12'], 0, 'On ajoute 2 : 9, puis 11. Le 6e tas a 11 cubes.'],
          ],
        },
      ],
    },
  ],
}
