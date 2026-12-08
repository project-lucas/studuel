// Mathématiques — CP, lot B : calculer, problèmes, mesures, géométrie, données (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2). Au CP : le signe × attend le CE1, l'heure se lit
// en heures entières, la monnaie en euros (pas de centimes), les masses se comparent sans unité.
// Règles : docs/primaire-ecriture.md et l'en-tête de maths-cp.mjs.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cp-b.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CP (B)',

  motif: 'Le primaire, lot CP : additions, soustractions, problèmes, mesures, géométrie, données.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 10,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Ajouter 10, ajouter 9',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Le tour de magie du 10 : facile !',
            retenir: ['Ajouter 10, c’est une dizaine de plus : 34 + 10 = 44.', 'Enlever 10, c’est une dizaine de moins : 34 − 10 = 24.', 'Ajouter 9 : j’ajoute 10, puis j’enlève 1.'],
            image: 'a magician top hat with a magic wand and golden sparkles',
          },
          lecon: {
            titre: 'Le tour de magie du 10',
            cours: `Voici un tour de magie. Il marche avec tous les nombres !

## Ajouter 10
Ajouter 10, c’est mettre **une dizaine de plus**. Les unités ne bougent pas.

% blocs 34

= 34 + 10 = 44

Enlever 10, c’est une dizaine **de moins**.

= 34 − 10 = 24

## Ajouter 9
9, c’est presque 10. J’ajoute 10, puis j’enlève 1.

~ 34 + 10 = 44 → 44 − 1 = 43

% droite 34 44 1 nombres : 43

= 34 + 9 = 43

!> 34 + 10, ce n’est pas 35 ! On ajoute une dizaine entière.

> Ajouter 10 : une dizaine de plus. Ajouter 9 : plus 10, moins 1.`,
          },
          questions: [
            ['25 + 10 = ___', ['35', '26', '15', '125'], 0, 'Une dizaine de plus : 25 devient 35.', 'cp-plus10-25'],
            ['On ajoute une dizaine. Ça fait combien ?\n% blocs 42', ['52', '43', '62', '32'], 0, 'Il y a 42. Avec une dizaine de plus, ça fait 52.'],
            ['50 + 10 = 60', ['Vrai', 'Faux'], 0, 'Oui ! 5 dizaines et 1 dizaine, ça fait 6 dizaines.'],
            ['47 − 10, ça fait combien ?', ['37', '46', '57', '40'], 0, 'Une dizaine de moins : 47 devient 37.'],
            ['8 + 10, ça fait combien ?', ['18', '81', '9', '108'], 0, '10 et 8, ça fait 18.'],
            ['63 + 10 = 64', ['Vrai', 'Faux'], 1, 'Non, 63 + 10 = 73. On ajoute une dizaine, pas une unité.'],
            ['15 + 9 = ___', ['24', '25', '26', '14'], 0, '15 + 10 = 25. On enlève 1 : 24.', 'cp-plus9-15'],
            ['36 + 9, ça fait combien ?', ['45', '46', '44', '27'], 0, '36 + 10 = 46. On enlève 1 : 45.'],
            ['Pour aller de 27 à 37, on ajoute combien ?', ['10', '9', '11', '1'], 0, 'Il y a une dizaine de plus. On ajoute 10.'],
            ['Pour ajouter 9, je peux ajouter 10, puis enlever 1.', ['Vrai', 'Faux'], 0, 'Oui ! C’est plus rapide, et ça marche toujours.'],
            ['Tom a 42 images. Il en gagne 20. Il a combien d’images ?', ['62', '44', '52', '22'], 0, '2 dizaines de plus : 42 + 20 = 62.'],
            ['On enlève 2 dizaines. Il reste combien ?\n% blocs 58', ['38', '56', '78', '48'], 0, 'Il y a 58. Avec 2 dizaines de moins, il reste 38.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Additionner',
          axe: 'Opérations',
          fiche: {
            accroche: 'Les dizaines ensemble, les unités ensemble !',
            retenir: ['J’ajoute les unités ensemble.', 'J’ajoute les dizaines ensemble.', 'Avec 10 unités, je fabrique une dizaine.'],
            image: 'a yellow school bus seen from the side',
          },
          lecon: {
            titre: 'Tout le monde dans le bus',
            cours: `Dans le bus, il y a 23 enfants. 14 enfants montent. Ça fait combien ?

## Par paquets de 10
% blocs 23

% blocs 14

- Les dizaines ensemble : 20 + 10 = **30**.
- Les unités ensemble : 3 + 4 = **7**.

= 23 + 14 = 37

## Quand ça dépasse 10
On calcule 28 + 5. Les unités font 13. Avec 10 unités, on fabrique **une dizaine** !

~ 8 + 5 = 13 → 20 + 13 = 33

!> On n’ajoute pas une dizaine avec une unité. 22 + 3, c’est 25 !

> Les unités ensemble. Les dizaines ensemble.`,
          },
          questions: [
            ['20 + 30 = ___', ['50', '5', '23', '60'], 0, '2 dizaines et 3 dizaines, ça fait 5 dizaines : 50.', 'cp-add-20-30'],
            ['12 + 5, ça fait combien ?', ['17', '62', '16', '57'], 0, '2 + 5 = 7. La dizaine ne bouge pas : 17.'],
            ['30 + 4 = 34', ['Vrai', 'Faux'], 0, 'Oui ! 3 dizaines et 4 unités.'],
            ['Il y a combien d’étoiles en tout ?\n% objets etoile 8+6', ['14', '13', '15', '86'], 0, '8 + 2 = 10. Et encore 4 : 14.'],
            ['41 + 8, ça fait combien ?', ['49', '48', '59', '418'], 0, '1 + 8 = 9. Les dizaines ne bougent pas : 49.'],
            ['22 + 3 = 52', ['Vrai', 'Faux'], 1, 'Non, le 3, ce sont des unités. 22 + 3 = 25.'],
            ['23 + 14 = ___', ['37', '36', '47', '73'], 0, '20 + 10 = 30. 3 + 4 = 7. Ça fait 37.', 'cp-add-23-14'],
            ['28 + 5, ça fait combien ?', ['33', '23', '32', '213'], 0, '28 + 2 = 30. Et encore 3 : 33.'],
            ['Il y a 35 enfants. 20 autres arrivent. Ça fait combien d’enfants ?', ['55', '37', '45', '15'], 0, '3 dizaines et 2 dizaines : 5 dizaines. Ça fait 55.'],
            ['16 + 16 = 32', ['Vrai', 'Faux'], 0, 'Oui ! 10 + 10 = 20 et 6 + 6 = 12. 20 + 12 = 32.'],
            ['On ajoute 12. Ça fait combien ?\n% blocs 37', ['49', '39', '48', '57'], 0, '30 + 10 = 40. 7 + 2 = 9. Ça fait 49.'],
            ['Lina a 27 perles. Elle en trouve 15. Elle a combien de perles ?', ['42', '32', '312', '41'], 0, '20 + 10 = 30. 7 + 5 = 12. 30 + 12 = 42.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Soustraire',
          axe: 'Opérations',
          fiche: {
            accroche: 'On enlève, on recule : il reste moins !',
            retenir: ['Soustraire, c’est enlever : 9 − 4 = 5.', 'Je peux reculer sur la ligne des nombres.', 'Pour 10 − 7, je cherche l’ami de 7 : c’est 3.'],
            image: 'a plate of chocolate chip cookies with one cookie bitten',
          },
          lecon: {
            titre: 'Il en reste combien ?',
            cours: `Il y a 9 cookies. Miam, Tom en mange 4 !

## Enlever
% objets cookie 9-4

Il reste **5** cookies. Le petit trait veut dire **moins**.

= 9 − 4 = 5

## Reculer
Pour 12 − 3, on part de 12. On recule de 3 cases : 11, 10, 9.

% droite 5 15 1 nombres : 12 9

= 12 − 3 = 9

## Chercher l’ami
Pour 10 − 7, je cherche l’ami de 7. C’est **3** !

!> Quand tu recules, ne compte pas le départ.

> Soustraire, c’est enlever. Il en reste moins.`,
          },
          questions: [
            ['Il reste combien de cookies ?\n% objets cookie 8-3', ['5', '11', '6', '3'], 0, 'Il y avait 8 cookies. On en barre 3. Il en reste 5.'],
            ['7 − 2 = ___', ['5', '9', '4', '6'], 0, 'On recule de 2 : 6, 5. Il reste 5.', 'cp-sous-7-2'],
            ['10 − 5 = 5', ['Vrai', 'Faux'], 0, 'Oui ! 5 et 5 sont amis pour faire 10.'],
            ['6 − 6, ça fait combien ?', ['0', '12', '6', '1'], 0, 'On enlève tout. Il ne reste rien : 0.'],
            ['9 − 1, ça fait combien ?', ['8', '10', '7', '9'], 0, 'Juste avant 9, il y a 8.'],
            ['8 − 2 = 10', ['Vrai', 'Faux'], 1, 'Non, ça, c’est 8 + 2. Mais 8 − 2 = 6.'],
            ['12 − 3 = ___', ['9', '15', '10', '8'], 0, 'On recule de 3 : 11, 10, 9.', 'cp-sous-12-3'],
            ['20 − 4, ça fait combien ?', ['16', '24', '14', '17'], 0, 'On recule de 4 : 19, 18, 17, 16.'],
            ['Tom a 15 billes. Il en perd 5. Il lui reste combien de billes ?', ['10', '20', '9', '11'], 0, '15 − 5 = 10 billes.'],
            ['On enlève 2 dizaines et 1 unité. Il reste combien ?\n% blocs 45', ['24', '66', '25', '34'], 0, '4 dizaines moins 2, il en reste 2. 5 unités moins 1, il en reste 4.'],
            ['11 − 9 = 2', ['Vrai', 'Faux'], 0, 'Oui ! De 9 à 11, il y a 2.'],
            ['Zoé avait 13 bonbons. Il lui en reste 8. Elle en a mangé combien ?', ['5', '21', '6', '4'], 0, 'De 8 à 13, il y a 5. Elle a mangé 5 bonbons.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le sens de la multiplication',
          axe: 'Opérations',
          fiche: {
            accroche: 'Des paquets tous pareils : 3 fois 4 !',
            retenir: ['3 fois 4, c’est 4 + 4 + 4.', 'Les paquets doivent être tous pareils.', 'Partager, c’est donner autant à chacun.'],
            image: 'three identical vases with flowers in a row',
          },
          lecon: {
            titre: 'Des paquets tous pareils',
            cours: `Zoé fait trois bouquets. Dans chaque bouquet, il y a 4 fleurs.

## Tant de fois
% objets fleur 3x4

Il y a **3 fois 4** fleurs.

= 4 + 4 + 4 = 12

Ça fait 12 fleurs.

## Partager
On a 12 billes pour 3 enfants. On donne **autant** à chacun.

% schema 12 : 4 ; 4 ; 4

Chaque enfant reçoit **4** billes.

!> 3 fois 4, ce n’est pas 3 + 4. C’est 4 + 4 + 4 !

> Des paquets pareils : on ajoute le même nombre plusieurs fois.`,
          },
          questions: [
            ['Il y a combien de pommes ?\n% objets pomme 2x5', ['10', '7', '25', '8'], 0, 'Il y a 2 fois 5 pommes. 5 + 5 = 10.'],
            ['5 + 5 + 5, ça fait combien ?', ['15', '10', '20', '53'], 0, '5, 10, 15 : ça fait 15.'],
            ['3 fois 2, c’est 2 + 2 + 2.', ['Vrai', 'Faux'], 0, 'Oui ! On ajoute 2 trois fois.'],
            ['Un vélo a 2 roues. 4 vélos ont combien de roues ?', ['8', '6', '4', '24'], 0, '2 + 2 + 2 + 2 = 8 roues.'],
            ['4 + 4 + 4, c’est ___ fois 4.', ['3', '4', '12', '2'], 0, 'On voit le 4 trois fois. C’est 3 fois 4.', 'cp-mult-3-fois-4'],
            ['2 fois 6, c’est 8.', ['Vrai', 'Faux'], 1, 'Non, 2 fois 6, c’est 6 + 6 = 12.'],
            ['Il y a combien de poissons ?\n% objets poisson 4x3', ['12', '7', '9', '15'], 0, 'Il y a 4 fois 3 poissons. 3 + 3 + 3 + 3 = 12.'],
            ['Une main a 5 doigts. 4 mains ont combien de doigts ?', ['20', '9', '15', '45'], 0, '5, 10, 15, 20 : ça fait 20 doigts.'],
            ['On partage 12 bonbons entre 3 enfants. Chacun en a combien ?', ['4', '9', '15', '3'], 0, '4 + 4 + 4 = 12. Chacun a 4 bonbons.'],
            ['3 fois 4 et 4 fois 3, ça fait pareil.', ['Vrai', 'Faux'], 0, 'Oui ! Dans les deux cas, ça fait 12.'],
            ['Un livre coûte 5 euros. 3 livres coûtent combien d’euros ?', ['15', '8', '10', '53'], 0, '5 + 5 + 5 = 15 euros.'],
            ['20 élèves font des équipes de 5. Il y a combien d’équipes ?', ['4', '5', '15', '25'], 0, '5, 10, 15, 20 : ça fait 4 équipes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Résoudre un problème',
          axe: 'Problèmes',
          fiche: {
            accroche: 'Une petite histoire, une question : à toi !',
            retenir: ['Je lis l’histoire, puis la question.', 'Je cherche le tout : j’ajoute.', 'Je cherche une partie : j’enlève.'],
            image: 'a magnifying glass over a small notebook',
          },
          lecon: {
            titre: 'Une histoire et une question',
            cours: `Un problème, c’est une petite histoire. À la fin, il y a une question.

## On cherche le tout
Tom a 5 billes rouges et 3 billes bleues. Il a combien de billes ?

% schema ? : 5 ; 3

On cherche **le tout**. On ajoute.

= 5 + 3 = 8

## On cherche une partie
Il y a 10 élèves, dont 6 filles. Il y a combien de garçons ?

% schema 10 : 6 ; ?

On connaît le tout. On enlève.

= 10 − 6 = 4

!> Lis bien la question ! C’est elle qui dit quoi chercher.

> Le tout : j’ajoute. Une partie : j’enlève.`,
          },
          questions: [
            ['Il y a 6 chats et 3 chiens. Il y a combien d’animaux ?', ['9', '3', '8', '63'], 0, 'On cherche le tout : 6 + 3 = 9.'],
            ['Zoé a 8 crayons. Elle en perd 2. Il lui en reste combien ?', ['6', '10', '5', '7'], 0, 'Elle en a moins : 8 − 2 = 6.'],
            ['Pour trouver le tout, on ajoute les parties.', ['Vrai', 'Faux'], 0, 'Oui ! Les parties ensemble font le tout.'],
            ['Quel nombre manque ?\n% schema 10 : 7 ; ?', ['3', '17', '4', '7'], 0, 'Le tout, c’est 10. L’ami de 7, c’est 3.'],
            ['5 oiseaux sont sur un arbre. 4 arrivent. Ça fait combien d’oiseaux ?', ['9', '1', '8', '10'], 0, '5 + 4 = 9 oiseaux.'],
            ['J’ai 7 billes et j’en donne 2. Je calcule 7 + 2.', ['Vrai', 'Faux'], 1, 'Non ! Si je donne, j’en ai moins. Je calcule 7 − 2.'],
            ['Il y a 12 enfants. 5 partent, puis 3 arrivent. Ça fait combien ?', ['10', '20', '7', '4'], 0, '12 − 5 = 7. Puis 7 + 3 = 10.'],
            ['Quel nombre manque ?\n% schema ? : 8 ; 7 ; 5', ['20', '15', '13', '19'], 0, 'On cherche le tout : 8 + 7 = 15. Et 15 + 5 = 20.'],
            ['Lina a 5 ans. Son frère a 4 ans de plus. Il a quel âge ?', ['9 ans', '1 an', '8 ans', '54 ans'], 0, 'De plus, donc on ajoute : 5 + 4 = 9 ans.'],
            ['Il y a 14 élèves, dont 8 filles. Il y a combien de garçons ?', ['6', '22', '8', '5'], 0, 'On cherche une partie : 14 − 8 = 6.'],
            ['Un livre à 8 euros et un jeu à 4 euros, ça fait 12 euros.', ['Vrai', 'Faux'], 0, 'Oui ! 8 + 4 = 12 euros.'],
            ['Sami a 6 billes. Tom en a 4 de moins. Ils ont combien à deux ?', ['8', '10', '2', '16'], 0, 'Tom a 6 − 4 = 2 billes. À deux : 6 + 2 = 8.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les longueurs',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Long, court : qui gagne ? Prends ta règle !',
            retenir: ['Sur la règle, je pars de 0.', 'Un petit objet se mesure en centimètres.', '1 mètre, c’est 100 centimètres.'],
            image: 'a yellow wooden ruler and a small green caterpillar lying along it',
          },
          lecon: {
            titre: 'Long ou court ?',
            cours: `Qui a le plus long ruban ?

## Comparer
On met les rubans au même départ.

% traits 4 ; 9 ; 6

Le ruban B est le plus **long**. Le ruban A est le plus **court**.

## Mesurer
Avec la règle, on mesure en **centimètres**. On pose le **0** au début du trait.

% regle 6

Ce trait mesure **6 centimètres**. On écrit 6 cm.

Pour une grande chose, on prend le **mètre**. Dans un mètre, il y a **100** centimètres !

!> Sur la règle, on part de 0, pas de 1.

> Une gomme : en centimètres. Une maison : en mètres.`,
          },
          questions: [
            ['Quel ruban est le plus long ?\n% traits 5 ; 8 ; 3 ; 6', ['B', 'A', 'C', 'D'], 0, 'Le ruban B va le plus loin.'],
            ['Ce trait mesure combien ?\n% regle 7', ['7 cm', '8 cm', '6 cm', '1 cm'], 0, 'Le trait part de 0 et finit à 7. Il mesure 7 centimètres.'],
            ['1 mètre, c’est 100 centimètres.', ['Vrai', 'Faux'], 0, 'Oui ! Il faut 100 petits centimètres pour faire 1 mètre.'],
            ['Une gomme se mesure en…', ['centimètres', 'mètres', 'euros', 'heures'], 0, 'Une gomme est petite : on prend les centimètres.'],
            ['Quel ruban est le plus court ?\n% traits 7 ; 4 ; 9 ; 5', ['B', 'A', 'C', 'D'], 0, 'Le ruban B s’arrête le premier.'],
            ['Une porte mesure 2 centimètres de haut.', ['Vrai', 'Faux'], 1, 'Non, c’est tout petit ! Une porte mesure 2 mètres.'],
            ['Ce trait mesure combien ?\n% regle 2 7', ['5 cm', '7 cm', '9 cm', '2 cm'], 0, 'Le trait part de 2 et finit à 7. De 2 à 7, il y a 5.'],
            ['On coupe un ruban de 12 cm en deux moitiés. Une moitié mesure…', ['6 cm', '24 cm', '10 cm', '2 cm'], 0, 'La moitié de 12, c’est 6.'],
            ['1 mètre et 20 centimètres, c’est combien de centimètres ?', ['120', '102', '21', '20'], 0, '1 mètre, c’est 100 centimètres. Et 20 de plus : 120.'],
            ['Tom saute 90 cm. Zoé saute 1 mètre. Zoé saute plus loin.', ['Vrai', 'Faux'], 0, 'Oui ! 1 mètre, c’est 100 centimètres. C’est plus que 90.'],
            ['Une fourmi avance de 8 cm, puis de 5 cm. Ça fait…', ['13 cm', '3 cm', '12 cm', '85 cm'], 0, '8 + 5 = 13 centimètres.'],
            ['Range du plus court au plus long.\n% traits 9 ; 3 ; 6', ['B, C, A', 'A, C, B', 'C, B, A', 'B, A, C'], 0, 'B est le plus court. A est le plus long. C est entre les deux.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les masses',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Lourd ou léger ? La balance le dit !',
            retenir: ['Le plateau qui descend porte l’objet le plus lourd.', 'Si la balance est droite, c’est pareil.', 'Un gros objet peut être léger !'],
            image: 'a cartoon balance scale with a watermelon on one side and a strawberry on the other',
          },
          lecon: {
            titre: 'Lourd ou léger ?',
            cours: `Le cadeau ou la fraise : qui est le plus lourd ? La balance va le dire !

## La balance penche
% balance cadeau > fraise

Le cadeau descend. Il est **plus lourd**. La fraise monte. Elle est **plus légère**.

## La balance est droite
% balance livre : pomme ; pomme ; pomme

Le livre pèse **autant** que les 3 pommes. C’est pareil !

!> Un gros ballon de plage est plus léger qu’un petit caillou. Gros ne veut pas dire lourd !

> Ce qui descend est plus lourd. Ce qui monte est plus léger.`,
          },
          questions: [
            ['Quel animal est le plus lourd ?', ['L’éléphant', 'Le chat', 'La souris', 'Le lapin'], 0, 'L’éléphant est énorme et très lourd.'],
            ['Quel objet est le plus lourd ?\n% balance pomme > bille', ['La pomme', 'La bille', 'C’est pareil', 'On ne sait pas'], 0, 'Le côté de la pomme descend. Elle est plus lourde.'],
            ['Sur une balance, l’objet le plus lourd descend.', ['Vrai', 'Faux'], 0, 'Oui ! Ce qui est lourd appuie plus fort.'],
            ['Quel objet est le plus léger ?', ['Une plume', 'Un livre', 'Une chaise', 'Un vélo'], 0, 'Une plume s’envole quand on souffle. Elle est très légère.'],
            ['La balance est bien droite. Les deux objets sont…', ['aussi lourds', 'très légers', 'très grands', 'tout ronds'], 0, 'Si elle ne penche pas, les deux objets pèsent autant.'],
            ['Le plus gros objet est toujours le plus lourd.', ['Vrai', 'Faux'], 1, 'Non ! Un gros ballon est plus léger qu’un petit caillou.'],
            ['Quel objet est le plus lourd ?\n% balance bonbon < livre', ['Le livre', 'Le bonbon', 'C’est pareil', 'On ne sait pas'], 0, 'Le côté du livre descend. Il est plus lourd.'],
            ['Tom est plus lourd que Léo. Léo est plus lourd que Max. Qui gagne ?', ['Tom', 'Léo', 'Max', 'Léo et Max'], 0, 'Tom est plus lourd que Léo, et Léo que Max. Le plus lourd, c’est Tom.'],
            ['Le canard pèse autant que combien de billes ?\n% balance canard : bille ; bille ; bille ; bille', ['4', '3', '5', '1'], 0, 'La balance est droite. Le canard pèse autant que 4 billes.'],
            ['Pour faire descendre un plateau, on ajoute des objets.', ['Vrai', 'Faux'], 0, 'Oui ! Plus on en met, plus c’est lourd.'],
            ['Un livre pèse autant que 5 billes. 2 livres pèsent comme…', ['10 billes', '5 billes', '7 billes', '15 billes'], 0, 'Deux livres : 5 + 5 = 10 billes.'],
            ['Quel objet est le plus léger ?\n% balance ballon > fleur', ['La fleur', 'Le ballon', 'C’est pareil', 'On ne sait pas'], 0, 'Le côté de la fleur monte. Elle est plus légère.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La monnaie',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'À la boulangerie : combien d’euros dans ta main ?',
            retenir: ['Je compte d’abord les billets, puis les pièces.', 'Deux billets de 5 euros, c’est 10 euros.', 'Rendre la monnaie, c’est rendre ce qui est en trop.'],
            image: 'an open coin purse with shiny gold and silver coins',
          },
          lecon: {
            titre: 'À la boulangerie',
            cours: `À la boulangerie, on paie avec des **euros**.

## Les billets et les pièces
% monnaie 10€ 5€ 2€ 1€

Le billet de 10 euros vaut autant que **2 billets de 5**.

## Compter l’argent
On commence par le plus grand.

% monnaie 10€ 5€ 2€ 2€

~ 10 → 15 → 17 → 19

Il y a **19 euros**.

## Rendre la monnaie
Un gâteau coûte 7 euros. Je donne 10 euros. On me rend **3 euros**.

!> Une pièce de 2 euros, ça compte pour 2, pas pour 1 !

> D’abord les billets, puis les pièces.`,
          },
          questions: [
            ['Il y a combien d’euros ?\n% monnaie 5€ 2€', ['7 euros', '2 euros', '6 euros', '52 euros'], 0, '5 + 2 = 7 euros.'],
            ['Quel billet vaut le plus ?', ['50 euros', '20 euros', '10 euros', '5 euros'], 0, '50 est le plus grand de ces nombres.'],
            ['Deux pièces de 1 euro valent 2 euros.', ['Vrai', 'Faux'], 0, 'Oui ! 1 + 1 = 2 euros.'],
            ['Il y a combien d’euros ?\n% monnaie 10€ 5€ 1€', ['16 euros', '15 euros', '3 euros', '61 euros'], 0, '10 + 5 = 15. Et 1 de plus : 16 euros.'],
            ['Un billet de 10 euros, c’est combien de billets de 5 euros ?', ['2', '5', '10', '1'], 0, '5 + 5 = 10. Il faut 2 billets.'],
            ['Deux pièces de 2 euros valent 2 euros.', ['Vrai', 'Faux'], 1, 'Non, 2 + 2 = 4 euros. Ne compte pas les pièces, compte les euros !'],
            ['Un jeu coûte 7 euros. Tom donne 10 euros. On lui rend…', ['3 euros', '17 euros', '7 euros', '4 euros'], 0, 'De 7 à 10, il y a 3. On lui rend 3 euros.'],
            ['Il y a combien d’euros ?\n% monnaie 20€ 10€ 5€ 2€ 2€', ['39 euros', '37 euros', '5 euros', '34 euros'], 0, '20 + 10 = 30. Puis 35, 37, 39 euros.'],
            ['Je veux payer 12 euros. Je prends…', ['10 et 2 euros', '10 et 1 euros', '5 et 5 euros', '5 et 2 euros'], 0, '10 + 2 = 12 euros.'],
            ['Avec 3 billets de 5 euros, on a 15 euros.', ['Vrai', 'Faux'], 0, 'Oui ! 5 + 5 + 5 = 15 euros.'],
            ['Un croissant coûte 2 euros. Sami en achète 4. Il paie…', ['8 euros', '6 euros', '4 euros', '42 euros'], 0, '2 + 2 + 2 + 2 = 8 euros.'],
            ['Awa a 20 euros. Son livre coûte 8 euros. Il lui reste…', ['12 euros', '28 euros', '13 euros', '8 euros'], 0, '20 − 8 = 12 euros.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’heure',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Deux aiguilles pour lire l’heure.',
            retenir: ['La petite aiguille montre les heures.', 'La grande sur le 12 : l’heure est pile.', '12 heures, c’est midi.'],
            image: 'a round red alarm clock with two bells on top',
          },
          lecon: {
            titre: 'La petite et la grande aiguille',
            cours: `Regarde bien l’horloge. Elle a deux aiguilles.

## Lire l’heure
La **petite** aiguille montre les heures. La **grande** est sur le 12 : l’heure est pile !

% horloge 3:00

La petite est sur le 3. Il est **3 heures**.

## Dans la journée
% horloge 8:00 ; 12:00

L’horloge A dit 8 heures : on part à l’école. L’horloge B dit 12 heures : c’est **midi**, on mange !

!> La grande aiguille sur le 12 ne veut pas dire 12 heures. Regarde la petite !

> La petite aiguille dit l’heure.`,
          },
          questions: [
            ['Il est quelle heure ?\n% horloge 4:00', ['4 heures', '12 heures', '5 heures', '3 heures'], 0, 'La petite aiguille est sur le 4. Il est 4 heures.'],
            ['La petite aiguille montre les heures.', ['Vrai', 'Faux'], 0, 'Oui ! C’est toujours elle qu’on regarde pour l’heure.'],
            ['Midi, c’est quelle heure ?', ['12 heures', '10 heures', '8 heures', '2 heures'], 0, 'À midi, il est 12 heures. On mange !'],
            ['Il est quelle heure ?\n% horloge 9:00', ['9 heures', '12 heures', '10 heures', '3 heures'], 0, 'La petite aiguille est sur le 9. Il est 9 heures.'],
            ['À 7 heures, la petite aiguille est sur le ___.', ['7', '12', '6', '1'], 0, 'La petite aiguille montre l’heure : 7.', 'cp-heure-7'],
            ['À 2 heures pile, la grande aiguille est sur le 2.', ['Vrai', 'Faux'], 1, 'Non, à l’heure pile, la grande est sur le 12.'],
            ['Il est 3 heures. Dans 2 heures, il sera…', ['5 heures', '1 heure', '4 heures', '6 heures'], 0, '3 + 2 = 5. Il sera 5 heures.'],
            ['Dans une heure, il sera quelle heure ?\n% horloge 11:00', ['12 heures', '10 heures', '11 heures', '1 heure'], 0, 'Il est 11 heures. Une heure après, il est 12 heures.'],
            ['Le film va de 2 heures à 4 heures. Il dure…', ['2 heures', '6 heures', '4 heures', '1 heure'], 0, 'De 2 à 4, il y a 2 heures.'],
            ['À midi, les deux aiguilles sont sur le 12.', ['Vrai', 'Faux'], 0, 'Oui ! La petite et la grande sont l’une sur l’autre.'],
            ['À 8 heures du matin, Tom…', ['part à l’école', 'dort encore', 'dîne', 'prend son goûter'], 0, 'À 8 heures du matin, c’est l’heure de l’école.'],
            ['Il y a 1 heure, il était quelle heure ?\n% horloge 6:00', ['5 heures', '7 heures', '6 heures', '12 heures'], 0, 'Il est 6 heures. Une heure avant, il était 5 heures.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les formes',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Carré, rond, triangle : il y en a partout !',
            retenir: ['Le triangle a 3 côtés et 3 sommets.', 'Le carré a 4 côtés, tous pareils.', 'Le disque est tout rond : il n’a pas de coin.'],
            image: 'colorful wooden toy blocks: a square, a triangle and a round one',
          },
          lecon: {
            titre: 'Des formes partout',
            cours: `Une fenêtre, une roue, une pizza : il y a des formes partout !

## Quatre formes
% forme carré nu ; rectangle nu ; triangle nu ; cercle

A est un **carré**. B est un **rectangle**. C est un **triangle**. D est un **disque**.

## Côtés et sommets
Un **côté**, c’est un trait droit. Un **sommet**, c’est un coin.

| Forme | Côtés | Sommets |
| triangle | 3 | 3 |
| carré | 4 | 4 |
| rectangle | 4 | 4 |

% forme triangle rectangle nu ; triangle isocèle nu

Ces deux formes ont 3 côtés. Ce sont des triangles !

!> Un carré penché reste un carré.

> Carré : 4 côtés pareils. Triangle : 3 côtés. Disque : tout rond.`,
          },
          questions: [
            ['Quelle est cette forme ?\n% forme triangle nu', ['Un triangle', 'Un carré', 'Un rectangle', 'Un disque'], 0, 'Elle a 3 côtés. C’est un triangle.'],
            ['Un triangle a combien de côtés ?', ['3', '4', '2', '5'], 0, 'Un triangle a 3 côtés.'],
            ['Un disque n’a pas de coin.', ['Vrai', 'Faux'], 0, 'Oui ! Il est tout rond.'],
            ['Quelle lettre montre un disque ?\n% forme triangle nu ; rectangle nu ; cercle ; losange nu', ['C', 'A', 'B', 'D'], 0, 'Le disque est tout rond. C’est la lettre C.'],
            ['Un carré a combien de sommets ?', ['4', '3', '0', '8'], 0, 'Un sommet, c’est un coin. Le carré a 4 coins.'],
            ['Un rectangle a 3 côtés.', ['Vrai', 'Faux'], 1, 'Non, un rectangle a 4 côtés. C’est le triangle qui en a 3.'],
            ['Quelle forme a 4 côtés tous pareils ?', ['Le carré', 'Le triangle', 'Le disque', 'Le cœur'], 0, 'Les 4 côtés du carré ont la même longueur.'],
            ['Une roue de vélo ressemble à…', ['un disque', 'un carré', 'un triangle', 'un rectangle'], 0, 'Une roue est toute ronde, comme un disque.'],
            ['2 triangles ont combien de côtés en tout ?', ['6', '3', '5', '8'], 0, 'Un triangle a 3 côtés. 3 + 3 = 6.'],
            ['Si on tourne un carré, c’est toujours un carré.', ['Vrai', 'Faux'], 0, 'Oui ! Même penché, il garde 4 côtés pareils.'],
            ['Quelle lettre montre une forme sans 4 côtés ?\n% forme carré nu ; triangle nu ; rectangle nu ; losange nu', ['B', 'A', 'C', 'D'], 0, 'B est un triangle : il a 3 côtés.'],
            ['J’ai 4 côtés : 2 longs et 2 courts. Je suis un…', ['rectangle', 'carré', 'triangle', 'disque'], 0, 'Le rectangle a 2 côtés longs et 2 côtés courts.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les solides',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Un dé, un ballon, une boîte : des solides !',
            retenir: ['Le cube a 6 faces carrées, comme un dé.', 'Le pavé ressemble à une boîte.', 'La boule roule dans tous les sens.'],
            image: 'a red dice, a blue ball and a yellow box side by side',
          },
          lecon: {
            titre: 'Ça roule ou pas ?',
            cours: `Un dé, une boîte, un ballon : on peut les prendre en main. Ce sont des **solides**.

## Leurs noms
% solide cube ; pavé ; boule

A est un **cube**, comme un dé. B est un **pavé**, comme une boîte. C est une **boule**, comme un ballon.

% solide cylindre ; cône

A est un **cylindre**, comme un rouleau. B est un **cône**, comme un cornet de glace.

## Les faces
Une **face**, c’est un côté plat. Le cube a **6 faces** carrées. Le pavé a 6 faces aussi.

!> La boule n’a pas de face plate. C’est pour ça qu’elle roule !

> Cube et pavé : 6 faces. Boule : zéro face plate.`,
          },
          questions: [
            ['Quel est ce solide ?\n% solide cube', ['Un cube', 'Une boule', 'Un cône', 'Un cylindre'], 0, 'Il ressemble à un dé. C’est un cube.'],
            ['Un cube a combien de faces ?', ['6', '4', '8', '3'], 0, 'Comme un dé : 1, 2, 3, 4, 5, 6 faces.'],
            ['Une boule peut rouler.', ['Vrai', 'Faux'], 0, 'Oui ! Elle est toute ronde.'],
            ['Quel est ce solide ?\n% solide cône', ['Un cône', 'Un cube', 'Un cylindre', 'Une boule'], 0, 'Il est pointu comme un cornet de glace. C’est un cône.'],
            ['Un ballon de foot ressemble à…', ['une boule', 'un pavé', 'un cône', 'un cube'], 0, 'Un ballon est tout rond, comme une boule.'],
            ['Les faces d’un cube sont des triangles.', ['Vrai', 'Faux'], 1, 'Non, les faces d’un cube sont des carrés.'],
            ['Quelle lettre montre le cylindre ?\n% solide cône ; cylindre ; boule ; cube', ['B', 'A', 'C', 'D'], 0, 'Le cylindre ressemble à un rouleau. C’est B.'],
            ['J’ai 6 faces, toutes carrées. Je suis…', ['un cube', 'une boule', 'un cône', 'un cylindre'], 0, 'Seul le cube a 6 faces carrées.'],
            ['Quel solide roule dans tous les sens ?', ['La boule', 'Le cube', 'Le pavé', 'Le cône'], 0, 'La boule est ronde de partout.'],
            ['Un pavé a 6 faces, comme un cube.', ['Vrai', 'Faux'], 0, 'Oui ! Les deux ont 6 faces.'],
            ['2 cubes ont combien de faces en tout ?', ['12', '8', '6', '10'], 0, 'Un cube a 6 faces. 6 + 6 = 12.'],
            ['Tom colle une étoile sur chaque face d’un dé. Il en colle combien ?', ['6', '4', '5', '8'], 0, 'Un dé est un cube : il a 6 faces, donc 6 étoiles.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Se repérer',
          axe: 'Géométrie',
          fiche: {
            accroche: 'À gauche, à droite : où est le chat ?',
            retenir: ['Au-dessus, en dessous, à gauche, à droite.', 'Entre deux objets, c’est au milieu.', 'Je ne compte pas la case de départ.'],
            image: 'a cute orange kitten sitting on a cushion',
          },
          lecon: {
            titre: 'Où est le chat ?',
            cours: `Le chat est au milieu. Regarde autour de lui !

## Autour du chat
% scene 3x3 : chaton b2 ; ballon b3 ; canard b1 ; pomme a2 ; livre c2

Le ballon est **au-dessus** du chat. Le canard est **en dessous**. La pomme est **à gauche**. Le livre est **à droite**.

## Avancer
On suit les flèches, case par case.

% chemin 4x3 : a1 D D H

On part du rond rouge. On va **2 cases à droite**, puis **1 case en haut**.

!> Ne compte pas la case de départ !

> Gauche, droite, au-dessus, en dessous : je regarde bien.`,
          },
          questions: [
            ['Où est la pomme ?\n% scene 2x1 : pomme a1 ; chaton b1', ['À gauche du chat', 'À droite du chat', 'Sous le chat', 'Sur le chat'], 0, 'La pomme est du côté gauche. Le chat est à droite.'],
            ['Quel objet est au-dessus du chat ?\n% scene 3x3 : chaton b2 ; fraise b3 ; bille b1 ; voiture a2 ; etoile c2', ['La fraise', 'La bille', 'La voiture', 'L’étoile'], 0, 'Au-dessus, c’est plus haut. Il y a la fraise.'],
            ['Le contraire de devant, c’est derrière.', ['Vrai', 'Faux'], 0, 'Oui ! Devant et derrière sont des contraires.'],
            ['Quel objet est à droite du chat ?\n% scene 3x3 : chaton b2 ; fleur b3 ; bougie b1 ; crayon a2 ; cadeau c2', ['Le cadeau', 'Le crayon', 'La fleur', 'La bougie'], 0, 'À droite du chat, il y a le cadeau.'],
            ['Le contraire de gauche, c’est ___.', ['droite', 'haut', 'devant', 'dessous'], 0, 'Gauche et droite sont des contraires.', 'cp-reperer-gauche-droite'],
            ['Le chat est sous la table. Donc la table est sous le chat.', ['Vrai', 'Faux'], 1, 'Non ! La table est au-dessus du chat.'],
            ['On avance de combien de cases ?\n% chemin 5x3 : a1 D D D H', ['4', '3', '5', '1'], 0, '3 cases à droite et 1 case en haut : ça fait 4.'],
            ['Quel objet est entre la pomme et le livre ?\n% scene 5x1 : pomme a1 ; ballon b1 ; livre c1 ; canard d1 ; fleur e1', ['Le ballon', 'Le canard', 'La fleur', 'Le livre'], 0, 'Au milieu de la pomme et du livre, il y a le ballon.'],
            ['Quel chemin est dessiné ?\n% chemin 4x3 : a1 D D H', ['Droite, droite, haut', 'Droite, haut, haut', 'Haut, droite, droite', 'Droite, droite, bas'], 0, 'On part du rond rouge : 2 cases à droite, puis 1 en haut.'],
            ['2 pas à droite, puis 2 pas à gauche : je reviens au départ.', ['Vrai', 'Faux'], 0, 'Oui ! Je fais le chemin à l’envers.'],
            ['Quel objet est juste sous l’étoile ?\n% scene 3x3 : etoile a3 ; voiture a2 ; cadeau a1 ; bougie b3 ; fraise b2 ; poisson c2', ['La voiture', 'Le cadeau', 'La bougie', 'La fraise'], 0, 'Juste en dessous de l’étoile, il y a la voiture.'],
            ['Le canard avance de 2 cases à droite. Il trouve…\n% scene 4x1 : canard a1 ; pomme b1 ; cadeau c1 ; bille d1', ['le cadeau', 'la pomme', 'la bille', 'le canard'], 0, 'Une case : la pomme. Deux cases : le cadeau !'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Tableaux et diagrammes',
          axe: 'Données',
          fiche: {
            accroche: 'Le goûter préféré de la classe : qui gagne ?',
            retenir: ['Un tableau range les nombres.', 'Plus la barre est haute, plus il y en a.', 'Je suis le trait jusqu’au nombre.'],
            image: 'three stacked towers of colorful toy cubes of different heights',
          },
          lecon: {
            titre: 'Le goûter préféré',
            cours: `Quel est le goûter préféré de la classe ? On a compté !

## Le tableau
| Goûter | Enfants |
| pomme | 4 |
| gâteau | 7 |
| yaourt | 5 |

7 enfants préfèrent le **gâteau**.

## Le diagramme
Voici les mêmes nombres, avec des **barres**.

% diagramme Pomme=4 ; Gâteau=7 ; Yaourt=5

La barre du gâteau est la plus haute. Le gâteau gagne !

% diagramme Soleil=8 ; Pluie=3

Ici, il y a plus de jours de soleil que de pluie.

!> Suis bien le trait, du haut de la barre jusqu’au nombre.

> Plus la barre est haute, plus le nombre est grand.`,
          },
          questions: [
            ['Combien d’enfants aiment la pomme ?\n% diagramme Pomme=4 ; Kiwi=2 ; Poire=6', ['4', '6', '2', '3'], 0, 'La barre de la pomme monte jusqu’à 4.'],
            ['Quel fruit gagne ?\n% diagramme Pomme=5 ; Kiwi=3 ; Poire=2 ; Fraise=8', ['La fraise', 'La pomme', 'Le kiwi', 'La poire'], 0, 'La barre de la fraise est la plus haute.'],
            ['La barre la plus haute montre le plus grand nombre.', ['Vrai', 'Faux'], 0, 'Oui ! Plus c’est haut, plus il y en a.'],
            ['Quel jour on a lu le moins de livres ?\n% diagramme Lundi=3 ; Mardi=1 ; Jeudi=6 ; Vendredi=4', ['Mardi', 'Lundi', 'Jeudi', 'Vendredi'], 0, 'La barre de mardi est la plus petite.'],
            ['3 chats, 5 chiens, 1 lapin. Quelle barre est la plus petite ?', ['Le lapin', 'Le chien', 'Le chat', 'Le chat et le chien'], 0, '1 est le plus petit nombre. C’est le lapin.'],
            ['Une toute petite barre montre un grand nombre.', ['Vrai', 'Faux'], 1, 'Non, une petite barre montre un petit nombre.'],
            ['Il y a combien d’animaux en tout ?\n% diagramme Chat=4 ; Chien=3 ; Lapin=2', ['9', '4', '3', '7'], 0, '4 + 3 + 2 = 9 animaux.'],
            ['Combien de poires de plus que de kiwis ?\n% diagramme Kiwi=2 ; Poire=6 ; Pomme=4', ['4', '8', '6', '2'], 0, 'Il y a 6 poires et 2 kiwis. 6 − 2 = 4.'],
            ['Tom a lu 3 livres lundi et 4 mardi. Ça fait combien de livres ?', ['7', '1', '6', '34'], 0, '3 + 4 = 7 livres.'],
            ['Quels jours on a mangé autant de pommes ?\n% diagramme Lundi=5 ; Mardi=2 ; Jeudi=5 ; Vendredi=3', ['Lundi et jeudi', 'Lundi et mardi', 'Mardi et jeudi', 'Jeudi et vendredi'], 0, 'Les barres de lundi et de jeudi ont la même hauteur.'],
            ['Deux barres aussi hautes montrent le même nombre.', ['Vrai', 'Faux'], 0, 'Oui ! Même hauteur, même nombre.'],
            ['Le chien a 6 votes. Le chat en a 2 de moins. Le chat a…', ['4 votes', '8 votes', '2 votes', '6 votes'], 0, '6 − 2 = 4 votes.'],
          ],
        },
      ],
    },
  ],
}
