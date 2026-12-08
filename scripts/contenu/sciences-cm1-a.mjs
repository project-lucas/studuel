// Sciences et technologie — CM1, lot A : matière et mouvements, puis classer le vivant (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md §8. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/sciences-cm1-a.mjs

export default {
  slug: 'sciences-technologie',
  nom: 'Sciences et technologie',

  titreMigration: 'SCIENCES CM1 (A)',

  motif: 'Le primaire, lot CM1 : masse et volume, mélanges, mouvements, ombre et lumière, la Lune, classer le vivant.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Masse et volume',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Lourd ou volumineux ? Ce n’est pas la même chose.',
            retenir: [
              'La masse se mesure avec une balance, en g ou en kg.',
              'Le volume se mesure en L ou en mL : 1 L = 1 000 mL.',
              'Un litre d’eau a une masse d’environ 1 kg.',
            ],
            image: 'a small kitchen scale next to a glass measuring jug on a white background',
          },
          lecon: {
            titre: 'Peser ou remplir ?',
            cours: `À la plage, Awa remplit son seau de sable. Elle le soulève : il est lourd ! Puis elle le remplit d’eau. C’est le même seau, mais il pèse bien moins. Prendre de la place et peser, ce n’est pas pareil.

## La masse
La **masse** dit « combien ça pèse ». On la mesure avec une **balance**. Ses unités sont le gramme (g) et le kilogramme (kg).
= 1 kg = 1 000 g

% balance 3 kg : 1 kg ; 2 kg

## Le volume
Le **volume** dit « combien de place ça prend ». Pour un liquide, on le mesure avec un verre doseur. Ses unités sont le litre (L) et le millilitre (mL).
= 1 L = 1 000 mL

% verre 1/2 : 1 L

## Deux grandeurs différentes
Un litre d’eau a une masse d’environ 1 kg. Un litre d’huile a une masse plus petite : l’huile est moins lourde que l’eau. Quand on verse un liquide dans un autre récipient, son volume ne change pas.

!> Un grand objet n’est pas forcément lourd. 1 kg de plumes a la même masse que 1 kg de plomb. Mais les plumes prennent bien plus de place.

> La masse se mesure avec une balance, le volume avec un verre doseur.`,
          },
          questions: [
            ['Quel instrument mesure la masse d’un objet ?', ['Une balance', 'Un verre doseur', 'Une règle', 'Un chronomètre'], 0, 'La balance donne la masse, en grammes ou en kilogrammes.'],
            ['Le litre est une unité de volume.', ['Vrai', 'Faux'], 0, 'Le litre mesure la place prise par un liquide : c’est une unité de volume.'],
            ['Combien de grammes y a-t-il dans 1 kg ?', ['1 000 g', '100 g', '10 g', '10 000 g'], 0, '1 kg = 1 000 g, comme 1 L = 1 000 mL.'],
            ['Cette balance est en équilibre. Quelle masse manque à droite ?\n% balance 3 kg : 1 kg ; ?', ['2 kg', '3 kg', '1 kg', '4 kg'], 0, 'À gauche, il y a 3 kg. À droite, il y a déjà 1 kg : il manque 3 − 1 = 2 kg.'],
            ['Que mesure-t-on en millilitres ?', ['Le volume d’un liquide', 'La masse d’un objet', 'La longueur d’une table', 'La durée d’un trajet'], 0, 'Le millilitre mesure le volume, comme le litre.'],
            ['Un litre d’eau a une masse d’environ ___.', ['1 kg', '1 g', '10 kg', '100 g'], 0, 'Un litre d’eau a une masse d’environ 1 kg, soit 1 000 g.', 'cm1-sciences-masse-litre-eau'],
            ['Lina verse 1 L d’eau d’une bouteille dans une grande bassine. Que devient son volume ?', ['Il reste le même', 'Il devient plus grand', 'Il devient plus petit', 'Il dépend du récipient'], 0, 'Le volume d’un liquide ne change pas quand on change de récipient.'],
            ['Une bouteille d’eau contient 1,5 L. Combien de millilitres cela fait-il ?', ['1 500 mL', '150 mL', '15 000 mL', '1 005 mL'], 0, '1 L = 1 000 mL, donc 1,5 L = 1 000 + 500 = 1 500 mL.'],
            ['Un litre d’eau et un litre d’huile ont la même masse.', ['Vrai', 'Faux'], 1, 'L’huile est moins lourde que l’eau : un litre d’huile a une masse plus petite.'],
            ['Combien de millilitres d’eau y a-t-il dans ce verre ?\n% verre 3/4 : 1 L', ['750 mL', '250 mL', '7 500 mL', '75 mL'], 0, 'Le verre plein contient 1 L = 1 000 mL. Les trois quarts font 750 mL.'],
            ['Une pomme a une masse de 150 g. Quelle est la masse de 4 pommes identiques ?', ['600 g', '154 g', '450 g', '1 500 g'], 0, 'Les masses s’additionnent : 4 × 150 g = 600 g.'],
            ['Un sac de sable de 2 kg reçoit 500 g de sable en plus. Quelle est sa masse totale en kilogrammes ?', ['2,5 kg', '2,05 kg', '25 kg', '7 kg'], 0, '500 g = 0,5 kg. Donc 2 kg + 0,5 kg = 2,5 kg.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les mélanges',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Eau et sucre, eau et huile : que se passe-t-il ?',
            retenir: [
              'Un mélange est homogène si on ne voit pas ses ingrédients.',
              'Le sucre et le sel se dissolvent dans l’eau, l’huile non.',
              'On sépare un mélange par filtration, tamisage ou évaporation.',
            ],
            image: 'a glass of water with a spoon and a few sugar cubes beside it',
          },
          lecon: {
            titre: 'Qu’y a-t-il dans le verre ?',
            cours: `Au goûter, Lina met du sucre dans son thé et remue. Le sucre disparaît. Puis elle verse un peu d’huile dans de l’eau : l’huile reste bien visible, en haut. Tous les mélanges ne se ressemblent pas.

## Voir ou ne pas voir
Dans l’eau sucrée, on ne voit plus le sucre : le mélange est **homogène**. Dans l’eau avec du sable, on voit les deux : le mélange est **hétérogène**.
Le sucre et le sel se **dissolvent** dans l’eau. Le sable et l’huile ne se dissolvent pas. Il y a une limite : avec trop de sucre, le surplus reste au fond du verre.

## Que devient la masse ?
Sami dissout 20 g de sucre dans 100 g d’eau. Le sucre n’a pas disparu : il est toujours là, en tout petits morceaux. La masse du mélange est donc 120 g.

% balance 120 g : 100 g ; 20 g

## Séparer un mélange
| Mélange | Ce qu’on fait |
| café moulu et eau | on filtre |
| cailloux et sable | on tamise |
| huile et eau | on laisse reposer |
| eau et sel | on fait évaporer l’eau |

!> Un filtre ne retient pas ce qui est dissous. L’eau salée passée dans un filtre reste salée.

> Un mélange est homogène ou hétérogène. Ce qui est dissous ne disparaît pas : la masse se conserve.`,
          },
          questions: [
            ['Lina remue du sirop dans de l’eau. On ne voit plus le sirop. Le mélange est…', ['homogène', 'hétérogène', 'dissous', 'filtré'], 0, 'On ne distingue plus les ingrédients : le mélange est homogène.'],
            ['L’huile se dissout dans l’eau.', ['Vrai', 'Faux'], 1, 'L’huile ne se dissout pas : on la voit flotter au-dessus de l’eau.'],
            ['Quel mélange est hétérogène ?', ['Eau et sable', 'Eau et sel', 'Eau et sirop', 'Eau et sucre'], 0, 'Sel, sirop et sucre se dissolvent. Le sable reste visible : mélange hétérogène.'],
            ['Pour faire du café, l’eau passe dans un filtre. Que fait le filtre ?', ['Il retient le café moulu', 'Il dissout le café moulu', 'Il fait évaporer l’eau', 'Il rend l’eau pure'], 0, 'Le filtre garde les grains solides et laisse passer le liquide.'],
            ['Quand le sucre se dissout dans l’eau, on ne le voit plus.', ['Vrai', 'Faux'], 0, 'Le sucre est toujours là, mais en morceaux trop petits pour être vus.'],
            ['Le sucre qui disparaît dans le thé s’est ___.', ['dissous', 'évaporé', 'filtré', 'tamisé'], 0, 'Le sucre se dissout : il est toujours là, mais on ne le voit plus.', 'cm1-sciences-melanges-dissous'],
            ['Sami dissout 20 g de sucre dans 100 g d’eau. Quelle est la masse du mélange ?', ['120 g', '100 g', '80 g', '110 g'], 0, 'Le sucre est toujours là : 100 g + 20 g = 120 g.'],
            ['On peut retirer le sel de l’eau salée avec un filtre à café.', ['Vrai', 'Faux'], 1, 'Le sel est dissous : il passe à travers le filtre avec l’eau.'],
            ['Après quelques minutes, où se trouve l’huile versée dans un verre d’eau ?', ['Au-dessus de l’eau', 'Au fond du verre', 'Mélangée à l’eau', 'Au milieu du verre'], 0, 'L’huile est moins lourde que l’eau : elle flotte au-dessus.'],
            ['À la plage, Noé veut séparer des cailloux et du sable. Que prend-il ?', ['Un tamis', 'Un filtre à café', 'Un entonnoir', 'Une pipette'], 0, 'Le sable passe par les trous du tamis, les cailloux restent dessus.'],
            ['Si on met trop de sucre dans de l’eau, le sucre en trop reste au fond.', ['Vrai', 'Faux'], 0, 'Il y a une limite : l’eau ne peut pas tout dissoudre.'],
            ['Tom laisse de l’eau salée dans une assiette, au soleil, pendant plusieurs jours. Que reste-t-il ?', ['Du sel', 'De l’eau salée', 'De l’eau pure', 'Rien du tout'], 0, 'L’eau s’évapore, mais le sel reste dans l’assiette, comme dans les marais salants.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les mouvements',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Chemin, vitesse, repère : décrire un mouvement.',
            retenir: [
              'La trajectoire est le chemin suivi : droite, cercle ou courbe.',
              'Un objet peut accélérer, ralentir ou garder la même vitesse.',
              'Un mouvement se décrit toujours par rapport à un repère.',
            ],
            image: 'a small red rubber ball on a white background',
          },
          lecon: {
            titre: 'Chemin, vitesse et repère',
            cours: `À la récré, Tom lance un ballon à Lou. Le ballon monte, puis redescend. Pendant ce temps, Lou court pour le rattraper. Tout bouge, mais pas de la même façon.

## La trajectoire
La **trajectoire** est le chemin suivi par un objet qui bouge.
- **rectiligne** : une ligne droite, comme une pomme qui tombe ;
- **circulaire** : un cercle, comme un manège ;
- **courbe** : une ligne courbée, comme le ballon de Tom.

% horloge 3:30

Le bout d’une aiguille tourne en cercle : sa trajectoire est circulaire.

## Vite ou lentement
La vitesse d’un objet peut changer. Un vélo qui démarre **accélère** : il va de plus en plus vite. Un vélo qui s’arrête **ralentit**. Un mouvement **uniforme** garde toujours la même vitesse.

## Par rapport à quoi ?
Un mouvement se décrit **par rapport à un repère**. Dans un train, Awa lit, assise sur son siège. Elle est immobile par rapport à son siège. Mais elle est en mouvement par rapport au quai.

!> Dire « il bouge » ne suffit pas. Il faut dire par rapport à quoi.

> On décrit un mouvement par sa trajectoire, sa vitesse et son repère.`,
          },
          questions: [
            ['Les wagons d’un manège tournent autour du centre. Leur trajectoire est…', ['circulaire', 'rectiligne', 'uniforme', 'accélérée'], 0, 'Ils suivent un cercle : la trajectoire est circulaire.'],
            ['Un ballon lancé vers Lou suit une trajectoire en ligne droite.', ['Vrai', 'Faux'], 1, 'Le ballon monte puis redescend : sa trajectoire est courbe.'],
            ['Une pomme se détache d’une branche et tombe tout droit. Sa trajectoire est…', ['rectiligne', 'circulaire', 'courbe', 'uniforme'], 0, 'Elle tombe en ligne droite : la trajectoire est rectiligne.'],
            ['Quelle est la trajectoire de ce déplacement ?\n% chemin 5x4 : a2 D D D D', ['Rectiligne', 'Circulaire', 'Courbe', 'Accélérée'], 0, 'Toutes les flèches vont dans le même sens : c’est une ligne droite.'],
            ['Un vélo qui démarre va de plus en plus vite : il accélère.', ['Vrai', 'Faux'], 0, 'Quand la vitesse augmente, l’objet accélère.'],
            ['Le chemin suivi par un objet qui bouge s’appelle sa ___.', ['trajectoire', 'vitesse', 'distance', 'durée'], 0, 'Le chemin suivi par un objet s’appelle sa trajectoire.', 'cm1-sciences-mouvements-trajectoire'],
            ['Dans un train qui roule, Awa lit, assise. Elle est immobile par rapport…', ['à son siège', 'au quai', 'aux arbres', 'à la route'], 0, 'Awa ne bouge pas par rapport à son siège, mais elle bouge par rapport au quai.'],
            ['Un objet immobile pour moi est immobile pour tout le monde.', ['Vrai', 'Faux'], 1, 'Awa est immobile pour son voisin de siège, mais elle bouge pour quelqu’un sur le quai.'],
            ['Un mouvement uniforme est un mouvement dont la vitesse…', ['reste la même', 'augmente', 'diminue', 'change sans cesse'], 0, 'Uniforme veut dire que la vitesse ne change pas.'],
            ['Un cycliste roule en ligne droite, toujours à la même vitesse. Son mouvement est…', ['rectiligne et uniforme', 'circulaire et uniforme', 'rectiligne et accéléré', 'courbe et ralenti'], 0, 'Ligne droite : rectiligne. Vitesse qui ne change pas : uniforme.'],
            ['Le bout de l’aiguille d’une horloge suit une trajectoire circulaire.', ['Vrai', 'Faux'], 0, 'Il tourne autour du centre de l’horloge : sa trajectoire est un cercle.'],
            ['Un train roule. Par rapport à ce train, lequel de ces éléments est immobile ?', ['Un voyageur', 'Le quai', 'Un poteau', 'Un arbre'], 0, 'Le voyageur ne bouge pas par rapport au train. Le quai, le poteau et l’arbre défilent.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ombre et lumière',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Pourquoi ton ombre te suit-elle partout ?',
            retenir: [
              'La lumière voyage en ligne droite.',
              'Un objet opaque arrête la lumière : derrière lui, il y a une ombre.',
              'L’ombre change de longueur selon la hauteur du Soleil.',
            ],
            image: 'a small flashlight shining on a pencil standing upright, with its shadow on a white table',
          },
          lecon: {
            titre: 'Quand la lumière rencontre un objet',
            cours: `Midi dans la cour. Malo se retourne et voit une tache sombre sur le sol : son ombre ! Elle le suit partout. D’où vient-elle ?

## La lumière va tout droit
Le Soleil, une lampe ou une bougie produisent de la lumière : ce sont des **sources de lumière**. La lumière voyage en **ligne droite**. Elle est très rapide : celle du Soleil met environ 8 minutes pour arriver jusqu’à nous.
La Lune, elle, ne fait que renvoyer la lumière du Soleil.

## L’ombre
Un objet **opaque**, comme un carton, arrête la lumière. Derrière lui, il y a une zone sombre : l’**ombre**.

% planche ombre

| Matière | Ce qu’elle fait |
| carton | arrête la lumière (opaque) |
| vitre | laisse tout passer (transparente) |
| papier calque | laisse passer une partie (translucide) |
Plus un objet est près de la lampe, plus son ombre est grande.

## L’ombre du Soleil
Le Soleil se déplace dans le ciel. Le matin et le soir, il est bas : les ombres sont longues. Quand il est haut dans le ciel, les ombres sont courtes.

% frise Matin = Soleil bas, ombre longue ; Midi = Soleil haut, ombre courte ; Soir = Soleil bas, ombre longue

!> Une ombre est toujours du côté opposé à la source de lumière.

> La lumière va en ligne droite. Un objet opaque l’arrête et fait une ombre.`,
          },
          questions: [
            ['Laquelle de ces choses est une source de lumière ?', ['Une bougie', 'La Lune', 'Un miroir', 'Une vitre'], 0, 'La bougie produit sa lumière. La Lune et le miroir ne font que la renvoyer.'],
            ['La lumière voyage en ligne droite.', ['Vrai', 'Faux'], 0, 'C’est pour cela qu’un objet opaque laisse une ombre derrière lui.'],
            ['Quelle matière laisse passer toute la lumière ?', ['Une vitre propre', 'Du papier calque', 'Du carton', 'Un mur'], 0, 'La vitre est transparente. Le papier calque n’en laisse passer qu’une partie.'],
            ['À quel moment les ombres sont-elles les plus courtes ?\n% frise Matin = Soleil bas ; Midi = Soleil haut ; Soir = Soleil bas', ['À midi', 'Le matin', 'Le soir', 'À l’aube'], 0, 'À midi, le Soleil est haut : l’ombre est courte. Matin et soir, elle est longue.'],
            ['La Lune produit sa propre lumière.', ['Vrai', 'Faux'], 1, 'La Lune renvoie la lumière du Soleil, comme un miroir.'],
            ['Un objet qui arrête la lumière est dit ___.', ['opaque', 'transparent', 'translucide', 'lumineux'], 0, 'Un objet opaque arrête la lumière : derrière lui, il y a une ombre.', 'cm1-sciences-ombre-opaque'],
            ['Lina rapproche une balle de la lampe de poche. Que devient l’ombre de la balle sur le mur ?', ['Elle grandit', 'Elle rétrécit', 'Elle ne change pas', 'Elle change de couleur'], 0, 'Plus l’objet est près de la source de lumière, plus son ombre est grande.'],
            ['Le matin, l’ombre d’un arbre est plus longue qu’au milieu de la journée.', ['Vrai', 'Faux'], 0, 'Le matin, le Soleil est bas : les ombres sont longues.'],
            ['Le Soleil est d’un côté d’un arbre. De quel côté est l’ombre de l’arbre ?', ['Du côté opposé au Soleil', 'Du côté du Soleil', 'Toujours vers le nord', 'Toujours vers l’est'], 0, 'L’ombre est toujours à l’opposé de la source de lumière.'],
            ['Le papier calque laisse passer une partie de la lumière. Il est…', ['translucide', 'opaque', 'transparent', 'lumineux'], 0, 'Il laisse passer un peu de lumière : on dit qu’il est translucide.'],
            ['Une vitre propre fait une ombre aussi noire qu’un mur.', ['Vrai', 'Faux'], 1, 'La vitre est transparente : elle laisse passer la lumière, donc presque pas d’ombre.'],
            ['Combien de temps la lumière du Soleil met-elle environ pour arriver sur Terre ?', ['8 minutes', '8 secondes', '8 heures', '8 jours'], 0, 'La lumière du Soleil voyage environ 8 minutes avant de nous atteindre.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La Lune et ses phases',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'La Lune change de forme… en apparence seulement.',
            retenir: [
              'La Lune ne produit pas de lumière : elle renvoie celle du Soleil.',
              'Les phases viennent de ce qu’on voit de sa moitié éclairée.',
              'Un cycle complet dure environ 29 jours et demi.',
            ],
            image: 'a bright full moon on a plain dark blue background',
          },
          lecon: {
            titre: 'Une boule qui change de visage',
            cours: `Le soir, Inès regarde par la fenêtre. Il y a une semaine, la Lune était un fin croissant. Ce soir, elle est presque ronde. A-t-elle changé de forme ? Non, c’est ce que nous voyons qui change.

## Une boule qui renvoie la lumière
La **Lune** tourne autour de la Terre : c’est son satellite naturel. Elle est à environ 384 000 km de nous. Elle ne produit pas de lumière. Elle renvoie celle du Soleil, comme un miroir. Sa moitié tournée vers le Soleil est toujours éclairée.

## Les phases
Selon sa place autour de la Terre, nous voyons plus ou moins sa moitié éclairée. Ces aspects s’appellent les **phases de la Lune**.

% planche lune

À la **nouvelle Lune**, on ne la voit pas. À la **pleine Lune**, on voit un disque entier. Aux **quartiers**, on voit un demi-disque.

## Un cycle d’environ un mois
La Lune repasse par toutes ses phases en environ 29 jours et demi.

% frise Jour 0 = nouvelle Lune ; Jour 7 environ = premier quartier ; Jour 15 environ = pleine Lune ; Jour 22 environ = dernier quartier

Elle nous montre toujours la même face.

!> Les phases ne viennent pas de l’ombre de la Terre. On voit seulement une partie différente de la moitié éclairée.

> La Lune renvoie la lumière du Soleil. Ses phases viennent de ce que nous voyons de sa moitié éclairée.`,
          },
          questions: [
            ['Qu’est-ce que la Lune pour la Terre ?', ['Son satellite naturel', 'Une étoile', 'Une planète', 'Une source de lumière'], 0, 'La Lune tourne autour de la Terre : c’est son satellite naturel.'],
            ['La Lune tourne autour de la Terre.', ['Vrai', 'Faux'], 0, 'La Lune est le satellite naturel de la Terre : elle tourne autour d’elle.'],
            ['Quand on ne voit pas du tout la Lune, quelle est la phase ?', ['Nouvelle Lune', 'Pleine Lune', 'Premier quartier', 'Dernier quartier'], 0, 'À la nouvelle Lune, la moitié éclairée est tournée à l’opposé de la Terre.'],
            ['Sur ce dessin, quelle phase vient juste après le premier quartier ?\n% cycle nouvelle Lune ; premier quartier ; pleine Lune ; dernier quartier', ['Pleine Lune', 'Nouvelle Lune', 'Dernier quartier', 'Premier croissant'], 0, 'Dans le sens des flèches, la pleine Lune suit le premier quartier.'],
            ['La Lune change vraiment de forme pendant le mois.', ['Vrai', 'Faux'], 1, 'La Lune reste une boule : c’est la partie éclairée que nous voyons qui change.'],
            ['Zoé voit la Lune sous la forme d’un demi-disque. Quelle phase observe-t-elle ?', ['Un quartier', 'La pleine Lune', 'La nouvelle Lune', 'Une éclipse'], 0, 'Aux quartiers, on voit la moitié d’un disque.'],
            ['Pourquoi la Lune brille-t-elle dans le ciel ?', ['Elle renvoie la lumière du Soleil', 'Elle produit sa propre lumière', 'Elle reflète les lumières des villes', 'Elle brûle comme une étoile'], 0, 'La Lune ne produit rien : elle renvoie la lumière du Soleil.'],
            ['Les phases de la Lune viennent de l’ombre de la Terre.', ['Vrai', 'Faux'], 1, 'Non : on voit seulement une partie différente de la moitié éclairée.'],
            ['À quelle distance de la Terre se trouve la Lune ?', ['Environ 384 000 km', 'Environ 38 400 km', 'Environ 3 840 000 km', 'Environ 150 millions de km'], 0, 'La Lune est à environ 384 000 km. Les 150 millions de km, c’est la distance du Soleil.'],
            ['La Lune nous montre toujours la même face.', ['Vrai', 'Faux'], 0, 'Oui : elle tourne sur elle-même en même temps qu’elle tourne autour de la Terre.'],
            ['Sur ce dessin, quelle phase vient juste avant la nouvelle Lune ?\n% cycle nouvelle Lune ; premier quartier ; pleine Lune ; dernier quartier', ['Dernier quartier', 'Pleine Lune', 'Premier quartier', 'Premier croissant'], 0, 'Le cycle recommence : le dernier quartier précède la nouvelle Lune.'],
            ['Combien de temps dure environ un cycle complet des phases ?', ['Un mois', 'Une semaine', 'Un an', 'Un jour'], 0, 'Un cycle complet dure environ 29 jours et demi, soit à peu près un mois.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Classer les êtres vivants',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Mammifère, oiseau, insecte : à chacun son groupe.',
            retenir: [
              'On range les êtres vivants selon leurs caractères communs.',
              'Les groupes s’emboîtent : animaux, vertébrés, mammifères…',
              'Un insecte a six pattes. L’araignée en a huit.',
            ],
            image: 'a magnifying glass resting on a green oak leaf',
          },
          lecon: {
            titre: 'Ranger comme des poupées russes',
            cours: `La classe de Yanis part en forêt. Elle note tout ce qu’elle voit : un chêne, un escargot, un écureuil, un champignon, une mésange. Comment ranger tous ces êtres vivants ?

## Les caractères communs
Classer, c’est regrouper les êtres vivants qui ont des **caractères communs**. On regarde comment ils sont faits, pas où ils vivent. La baleine vit dans l’eau. Pourtant, elle est rangée avec l’écureuil, car les deux allaitent leurs petits.

## Des groupes qui s’emboîtent
Les groupes s’emboîtent, comme des poupées russes.
~ êtres vivants → animaux → vertébrés → mammifères → écureuil
Les **vertébrés** ont une colonne vertébrale.
| Groupe | Ce qu’on observe |
| mammifères | poils, petits allaités |
| oiseaux | plumes et bec |
| reptiles | peau couverte d’écailles |
| amphibiens | peau nue et humide |
| poissons | écailles et branchies |

% image chaton ; canard ; tortue ; poisson

Voici un mammifère (A), un oiseau (B), un reptile (C) et un poisson (D).

## Les invertébrés
Les **invertébrés** n’ont pas de colonne vertébrale : l’escargot, le ver de terre, l’araignée. Un insecte a six pattes.

## Plantes et champignons
Le chêne est une plante. Le champignon n’est ni une plante ni un animal : il forme un groupe à part.

!> L’araignée n’est pas un insecte : elle a huit pattes, et un insecte en a six.

> On range les êtres vivants selon leurs caractères communs, en groupes qui s’emboîtent.`,
          },
          questions: [
            ['Qu’ont en commun tous les mammifères ?', ['Ils allaitent leurs petits', 'Ils ont des plumes', 'Ils vivent dans l’eau', 'Ils ont huit pattes'], 0, 'Les mammifères allaitent leurs petits : c’est leur caractère commun.'],
            ['La baleine est un poisson car elle vit dans l’eau.', ['Vrai', 'Faux'], 1, 'La baleine allaite son petit : c’est un mammifère, pas un poisson.'],
            ['Quel animal a des plumes ?\n% image chaton ; canard ; tortue ; poisson', ['B', 'A', 'C', 'D'], 0, 'B est un canard : les oiseaux ont des plumes et un bec.'],
            ['Combien de pattes a un insecte ?', ['6', '8', '4', '10'], 0, 'Un insecte a six pattes. L’araignée en a huit : ce n’est pas un insecte.'],
            ['L’escargot est un invertébré.', ['Vrai', 'Faux'], 0, 'Il n’a pas de colonne vertébrale : c’est un invertébré.'],
            ['Le chat, la souris et le lapin sont rangés dans le même groupe. Lequel ?', ['Les mammifères', 'Les reptiles', 'Les oiseaux', 'Les insectes'], 0, 'Ils ont des poils et allaitent leurs petits : ce sont des mammifères.'],
            ['Quel animal est un invertébré ?', ['L’escargot', 'Le lapin', 'Le canard', 'La tortue'], 0, 'L’escargot n’a pas de colonne vertébrale. Les trois autres sont des vertébrés.'],
            ['Le champignon est une plante.', ['Vrai', 'Faux'], 1, 'Le champignon forme un groupe à part : ce n’est ni une plante ni un animal.'],
            ['Dans quel groupe ne range-t-on PAS une araignée ?', ['Les insectes', 'Les invertébrés', 'Les animaux', 'Les êtres vivants'], 0, 'Elle a huit pattes : ce n’est pas un insecte. Elle reste un animal invertébré.'],
            ['Quel animal est un reptile ?\n% image lapin ; tortue ; poisson ; souris', ['B', 'A', 'C', 'D'], 0, 'B est une tortue : les reptiles ont la peau couverte d’écailles.'],
            ['Une araignée n’est pas un insecte.', ['Vrai', 'Faux'], 0, 'Elle a huit pattes, pas six : elle appartient à un autre groupe d’invertébrés.'],
            ['Quelle suite de groupes va du plus grand au plus petit ?', ['Animaux, vertébrés, mammifères', 'Mammifères, vertébrés, animaux', 'Vertébrés, animaux, mammifères', 'Mammifères, animaux, vertébrés'], 0, 'Tous les mammifères sont des vertébrés, et tous les vertébrés sont des animaux.'],
          ],
        },
      ],
    },
  ],
}
