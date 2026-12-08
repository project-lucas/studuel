// Histoire-géo — CE1, les 6 chapitres (08/12/2026).
// Programme : BO n° 22 du 28/05/2026 (cycle 2), CE1 : du passé proche au passé lointain, les
// grandes périodes, les traces du passé ; la Terre est peuplée, les lieux où vivent les humains.
// Marcel lit tout, sauf les réponses des questions à image.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/histoire-geo-ce1.mjs

export default {
  slug: 'histoire-geo',
  nom: 'Histoire-Géo',

  titreMigration: 'HISTOIRE-GÉO CE1',

  motif: 'Le primaire, CE1 : le passé et ses traces, la Terre et ses paysages.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Hier et il y a très longtemps',
          axe: 'Histoire',
          fiche: {
            accroche: 'Du temps de mamie au temps des châteaux.',
            retenir: ['Le passé proche : celui de ma famille.', 'Le passé lointain : personne ne s’en souvient.', 'Un siècle, c’est 100 ans.'],
            image: 'an old black rotary phone next to a tiny medieval castle',
          },
          lecon: {
            titre: 'Le temps de mamie',
            cours: `Mamie raconte : « Quand j’étais petite, le téléphone avait un fil ! » Elle parle de son **passé**.

## Le passé proche
C’est le temps de tes parents et de tes grands-parents. Ils peuvent te le raconter.

## Le passé lointain
C’est le temps des châteaux forts, ou des hommes des cavernes. Personne ne peut plus le raconter.

% frise Il y a très longtemps = les hommes des cavernes ; Il y a longtemps = les châteaux forts ; Hier = mamie enfant ; Aujourd’hui = toi

## Compter le temps
Un **siècle**, c’est 100 ans.

!> Mamie n’a pas connu les chevaliers. Ils vivaient bien avant elle !

> Le passé proche se raconte. Le passé lointain se cherche.`,
          },
          questions: [
            ['Un siècle, c’est combien d’années ?', ['100', '10', '50', '1000'], 0, 'Un siècle dure 100 ans.'],
            ['Qui peut te raconter son enfance ?', ['mamie', 'un chevalier', 'un roi ancien', 'Cro-Magnon'], 0, 'Mamie est là : c’est le passé proche.'],
            ['Mamie a connu les châteaux forts habités.', ['Vrai', 'Faux'], 1, 'Non, les chevaliers vivaient des siècles avant elle.'],
            ['Quel objet est le plus ancien ?', ['la hache en pierre', 'la télévision', 'le vélo', 'la tablette'], 0, 'Les premiers hommes taillaient déjà la pierre.'],
            ['Les hommes des cavernes, c’est le passé…', ['lointain', 'proche', 'd’hier', 'futur'], 0, 'C’était il y a très, très longtemps.'],
            ['L’enfance de papa, c’est le passé proche.', ['Vrai', 'Faux'], 0, 'Oui ! Papa peut te la raconter.'],
            ['Qui est né en premier ?', ['le papa de papi', 'le papa', 'le grand frère', 'le bébé'], 0, 'Le papa de papi, c’est l’arrière-grand-père.'],
            ['Dans l’ordre du temps, qui vient après les châteaux ?\n% frise 1 = les cavernes ; 2 = les châteaux ; 3 = les voitures', ['les voitures', 'les cavernes', 'les dinosaures', 'personne'], 0, 'Sur la frise, les voitures viennent après.'],
            ['Deux siècles, c’est combien d’années ?', ['200', '20', '100', '2'], 0, '100 et 100 font 200 ans.'],
            ['Un homme des cavernes a vu une voiture.', ['Vrai', 'Faux'], 1, 'Non, les voitures sont bien plus récentes.'],
            ['Comment savoir comment vivait papi enfant ?', ['en lui demandant', 'en dormant', 'en comptant', 'en courant'], 0, 'Papi peut raconter et montrer ses photos.'],
            ['Quand mamie était enfant, il n’y avait pas de…', ['tablette', 'vélo', 'livre', 'ballon'], 0, 'Les tablettes sont une invention récente.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les grandes périodes',
          axe: 'Histoire',
          fiche: {
            accroche: 'Cinq grandes pages de l’histoire.',
            retenir: ['La Préhistoire, l’Antiquité, le Moyen Âge.', 'Les Temps modernes, l’époque contemporaine.', 'Chaque période a ses héros et ses traces.'],
            image: 'a caveman torch, a Roman helmet and a knight shield in a row',
          },
          lecon: {
            titre: 'Cinq grandes périodes',
            cours: `L’histoire est un très long livre. On l’a coupé en cinq chapitres. Tourne les pages !

## Dans l’ordre
% frise Préhistoire = des hommes peignent dans les grottes ; Antiquité = Jules César et les Romains ; Moyen Âge = Jeanne d’Arc et les chevaliers ; Temps modernes = Louis XIV à Versailles ; Époque contemporaine = Marie Curie… et nous !

## Les reconnaître
Une grotte peinte ? **Préhistoire**. Une arène romaine ? **Antiquité**. Un château fort ? **Moyen Âge**. Versailles ? **Temps modernes**. La tour Eiffel ? **Époque contemporaine**.

!> Les dinosaures ont disparu bien avant les premiers hommes.

> Préhistoire, Antiquité, Moyen Âge, Temps modernes, époque contemporaine.`,
          },
          questions: [
            ['Quelle est la première période ?', ['la Préhistoire', 'l’Antiquité', 'le Moyen Âge', 'notre époque'], 0, 'L’histoire des hommes commence par la Préhistoire.'],
            ['À quelle période sont les chevaliers ?', ['le Moyen Âge', 'la Préhistoire', 'l’Antiquité', 'notre époque'], 0, 'Les châteaux forts et les chevaliers sont du Moyen Âge.'],
            ['Nous vivons à l’époque contemporaine.', ['Vrai', 'Faux'], 0, 'Oui ! C’est notre époque.'],
            ['Jules César est de quelle période ?', ['l’Antiquité', 'le Moyen Âge', 'la Préhistoire', 'notre époque'], 0, 'César est un Romain de l’Antiquité.'],
            ['Les hommes de la Préhistoire vivaient avec les dinosaures.', ['Vrai', 'Faux'], 1, 'Non, les dinosaures avaient déjà disparu.'],
            ['Qui vivait à Versailles ?', ['Louis XIV', 'Jules César', 'Jeanne d’Arc', 'Cro-Magnon'], 0, 'Louis XIV, le Roi-Soleil, vivait à Versailles.'],
            ['Quelle période vient juste après l’Antiquité ?', ['le Moyen Âge', 'la Préhistoire', 'les Temps modernes', 'notre époque'], 0, 'Antiquité, puis Moyen Âge.'],
            ['Jeanne d’Arc portait une armure. C’est une héroïne…', ['du Moyen Âge', 'de la Préhistoire', 'de notre époque', 'de l’Antiquité'], 0, 'Jeanne d’Arc vivait au Moyen Âge.'],
            ['Une grotte avec des chevaux peints date…', ['de la Préhistoire', 'du Moyen Âge', 'de l’Antiquité', 'de notre époque'], 0, 'Comme la grotte de Lascaux.'],
            ['Louis XIV vivait avant Jules César.', ['Vrai', 'Faux'], 1, 'Non, César vivait bien avant Louis XIV.'],
            ['La tour Eiffel est de quelle période ?', ['contemporaine', 'la Préhistoire', 'l’Antiquité', 'le Moyen Âge'], 0, 'Elle a été construite il y a plus de 100 ans.'],
            ['Marie Curie était une grande savante.', ['Vrai', 'Faux'], 0, 'Oui ! Elle a même reçu deux prix Nobel.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les traces du passé',
          axe: 'Histoire',
          fiche: {
            accroche: 'Le passé a laissé des indices.',
            retenir: ['Une trace : un objet, un monument, une lettre.', 'L’archéologue fouille la terre.', 'L’historien lit et raconte le passé.'],
            image: 'an archaeologist brush uncovering an old clay pot in sand',
          },
          lecon: {
            titre: 'Enquête sur le passé',
            cours: `En creusant son jardin, Malo trouve une vieille pièce. Qui l’a perdue ? Quand ? Le mystère commence !

## Les traces
Une **trace** est un indice du passé. Un objet, un château, une photo, une lettre, un mot gravé.

## Les détectives
L’**archéologue** fouille la terre avec un petit pinceau. L’**historien** lit les vieux textes. Ensemble, ils racontent le passé.

~ fouiller → nettoyer → étudier → raconter

## Où les voir ?
Les traces se trouvent au **musée**, dans les rues, parfois chez toi.

% frise Préhistoire = une hache en pierre ; Moyen Âge = un château ; Hier = une photo

!> On ne touche pas un vieil objet : il est fragile.

> Les traces permettent de connaître le passé.`,
          },
          questions: [
            ['Qui fouille la terre pour trouver des traces ?', ['l’archéologue', 'le boulanger', 'le pompier', 'le maire'], 0, 'L’archéologue cherche des objets anciens.'],
            ['Où voit-on des objets anciens ?', ['au musée', 'à la piscine', 'au gymnase', 'au cinéma'], 0, 'Le musée garde et montre les objets anciens.'],
            ['Un château est une trace du passé.', ['Vrai', 'Faux'], 0, 'Oui ! Il nous raconte la vie d’autrefois.'],
            ['Lequel est une trace du passé ?', ['une vieille lettre', 'un bonbon neuf', 'un nuage', 'un ballon neuf'], 0, 'Une vieille lettre raconte un temps passé.'],
            ['On peut casser un objet ancien pour voir.', ['Vrai', 'Faux'], 1, 'Non, il est fragile et précieux.'],
            ['Qui raconte le passé en lisant de vieux textes ?', ['l’historien', 'le dentiste', 'le facteur', 'le cuisinier'], 0, 'L’historien étudie les textes du passé.'],
            ['On trouve une hache en pierre. Elle date sans doute de…', ['la Préhistoire', 'notre époque', 'l’an dernier', 'hier'], 0, 'Les hommes de la Préhistoire taillaient la pierre.'],
            ['Avec quoi l’archéologue nettoie-t-il un vieux pot ?', ['un petit pinceau', 'un marteau', 'une pelle', 'un tuyau'], 0, 'Il fait doucement, pour ne rien casser.'],
            ['Une photo de mamie petite est une trace du passé.', ['Vrai', 'Faux'], 0, 'Oui ! C’est une trace du passé proche.'],
            ['Tu trouves un vieil objet dans un champ. Tu…', ['préviens un adulte', 'le vends très cher', 'le casses en deux', 'le caches chez toi'], 0, 'On ne touche pas : on prévient un adulte.'],
            ['Pourquoi étudier les traces ?', ['pour connaître le passé', 'pour faire du sport', 'pour cuisiner', 'pour dormir'], 0, 'Elles nous aident à savoir comment on vivait.'],
            ['Les traces du passé sont toutes sous la terre.', ['Vrai', 'Faux'], 1, 'Non, un château, une église ou une photo en sont aussi.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Où vivent les humains',
          axe: 'Géographie',
          fiche: {
            accroche: 'Sur Terre, certains lieux sont très peuplés.',
            retenir: ['Nous sommes plus de 8 milliards sur Terre.', 'Beaucoup de gens vivent en Asie.', 'En ville, les gens sont très nombreux.'],
            image: 'a tiny planet Earth with little houses and buildings on it',
          },
          lecon: {
            titre: 'La Terre est peuplée',
            cours: `Dans le métro de Tokyo, tout le monde est serré. Dans le désert, il n’y a personne. Les humains ne vivent pas partout !

## Beaucoup ou peu
Il y a beaucoup de gens en **Asie** et en **Europe**. Il y a peu de gens dans les **déserts**, les hautes **montagnes** et les régions **glacées**.

% carte monde-villes

## Ville et campagne
En **ville** : des immeubles, des magasins, du bruit. À la **campagne** : des champs, des forêts, du calme.

!> La campagne n’est pas vide : des gens y vivent et y travaillent.

> Les humains vivent surtout là où il fait bon vivre.`,
          },
          questions: [
            ['Où y a-t-il le plus d’immeubles ?', ['en ville', 'à la campagne', 'dans le désert', 'en mer'], 0, 'En ville, on construit des immeubles.'],
            ['Où voit-on des champs ?', ['à la campagne', 'dans le métro', 'au musée', 'sur un toit'], 0, 'À la campagne, les agriculteurs cultivent les champs.'],
            ['Peu de gens vivent dans le désert.', ['Vrai', 'Faux'], 0, 'Oui, il y fait trop chaud et l’eau est rare.'],
            ['Quel est le continent le plus peuplé ?', ['l’Asie', 'l’Antarctique', 'l’Océanie', 'l’Europe'], 0, 'Plus de la moitié des humains vivent en Asie.'],
            ['En ville, il y a moins de bruit qu’à la campagne.', ['Vrai', 'Faux'], 1, 'Non, en ville, les voitures font du bruit.'],
            ['Quelle est la capitale de la France ?', ['Paris', 'Lyon', 'Marseille', 'Londres'], 0, 'Paris est la capitale de la France.'],
            ['Pourquoi vit-on peu en Antarctique ?', ['il fait trop froid', 'il fait trop chaud', 'il y a trop de bruit', 'il y a trop de monde'], 0, 'C’est un continent de glace.'],
            ['Nous sommes combien sur Terre ?', ['8 milliards', '8 millions', '1 000', '100'], 0, 'Plus de 8 milliards de personnes !'],
            ['Dans quel paysage trouve-t-on beaucoup de magasins ?', ['la ville', 'la forêt', 'la montagne', 'la mer'], 0, 'La ville a beaucoup de magasins.'],
            ['Des gens vivent et travaillent à la campagne.', ['Vrai', 'Faux'], 0, 'Oui ! Par exemple les agriculteurs.'],
            ['Léo habite un appartement au dixième étage. Il vit…', ['en ville', 'à la campagne', 'dans un igloo', 'dans le désert'], 0, 'Les grands immeubles sont en ville.'],
            ['Où est-il plus difficile de vivre ?', ['dans le désert', 'près d’une rivière', 'au bord de la mer', 'dans une plaine'], 0, 'Dans le désert, il n’y a presque pas d’eau.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les climats du monde',
          axe: 'Géographie',
          fiche: {
            accroche: 'Froid, doux, chaud : trois zones.',
            retenir: ['Près des pôles, il fait froid.', 'En France, il fait doux : c’est le climat tempéré.', 'Près de l’équateur, il fait chaud.'],
            image: 'a penguin, a leafy tree and a palm tree side by side',
          },
          lecon: {
            titre: 'Du pingouin au palmier',
            cours: `L’ours polaire vit sur la glace. Le singe vit dans la forêt chaude. Le temps n’est pas le même partout !

## Trois zones
- La zone **froide**, près des pôles.
- La zone **tempérée**, où vit la France. Quatre saisons !
- La zone **chaude**, près de l’équateur.

% carte monde-climats

## Les plantes changent
| Le lieu | Ce qui pousse |
| la forêt | beaucoup d’arbres |
| la prairie | de l’herbe |
| le désert | presque rien |

!> Le désert n’est pas toujours chaud : la nuit, il peut y faire très froid.

> Froid près des pôles, tempéré chez nous, chaud près de l’équateur.`,
          },
          questions: [
            ['Où vit l’ours polaire ?', ['sur la glace', 'dans le désert', 'dans la jungle', 'en ville'], 0, 'L’ours polaire vit près du pôle Nord.'],
            ['Quel climat a la France ?', ['tempéré', 'polaire', 'désertique', 'lunaire'], 0, 'La France a un climat doux : tempéré.'],
            ['Près de l’équateur, il fait chaud.', ['Vrai', 'Faux'], 0, 'Oui ! Le soleil y tape très fort.'],
            ['Dans le désert, il pleut…', ['très peu', 'tous les jours', 'très souvent', 'la nuit'], 0, 'Dans le désert, l’eau est rare.'],
            ['En France, il y a combien de saisons ?', ['4', '2', '1', '10'], 0, 'Printemps, été, automne, hiver.'],
            ['Près du pôle Nord, on met un maillot.', ['Vrai', 'Faux'], 1, 'Non, il y fait très froid !'],
            ['Que trouve-t-on dans la zone chaude ?', ['la jungle', 'la banquise', 'l’ours polaire', 'l’igloo'], 0, 'La jungle pousse là où il fait chaud et humide.'],
            ['Une grande étendue d’herbe, c’est…', ['une prairie', 'un désert', 'une banquise', 'une forêt'], 0, 'La prairie est couverte d’herbe.'],
            ['La nuit, il peut faire très froid dans le désert.', ['Vrai', 'Faux'], 0, 'Oui ! Il n’y a pas de nuages pour garder la chaleur.'],
            ['Que porte un habitant de la zone froide ?', ['un gros manteau', 'un short', 'un maillot', 'des tongs'], 0, 'Il faut se protéger du froid.'],
            ['Que faut-il pour qu’une forêt pousse ?', ['beaucoup d’eau', 'de la neige', 'du sable', 'de la glace'], 0, 'Les arbres ont besoin de beaucoup d’eau.'],
            ['Awa voyage du pôle à l’équateur. Il fait…', ['de plus en plus chaud', 'de plus en plus froid', 'pareil', 'toujours nuit'], 0, 'On passe du froid au chaud.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Montagnes, plaines et fleuves',
          axe: 'Géographie',
          fiche: {
            accroche: 'Le relief dessine nos paysages.',
            retenir: ['La montagne est haute, la plaine est plate.', 'Le fleuve se jette dans la mer.', 'La rivière se jette dans un autre cours d’eau.'],
            image: 'a snowy mountain with a river flowing to the sea',
          },
          lecon: {
            titre: 'Monte et descends',
            cours: `En hiver, Inès skie tout en haut. En été, elle roule à vélo sur un sol tout plat. Elle change de **relief** !

## Les reliefs
| Relief | À quoi il ressemble |
| la montagne | très haute, pointue |
| la plaine | basse et plate |
| le plateau | haut et plat |
| la vallée | un creux entre deux hauteurs |

% planche relief

## L’eau qui coule
La **rivière** se jette dans un autre cours d’eau. Le **fleuve** se jette dans la mer. En France, la Seine, la Loire, la Garonne et le Rhône sont des fleuves.

% carte france-fleuves

!> Un fleuve n’est pas toujours le plus grand : c’est celui qui arrive à la mer.

> La rivière rejoint un cours d’eau. Le fleuve va à la mer.`,
          },
          questions: [
            ['Quel relief est très haut ?', ['la montagne', 'la plaine', 'la mer', 'la rivière'], 0, 'Les montagnes sont très hautes.'],
            ['Où se jette un fleuve ?', ['dans la mer', 'dans un lac', 'dans un puits', 'dans le ciel'], 0, 'Un fleuve finit toujours dans la mer.'],
            ['Une plaine est plate et basse.', ['Vrai', 'Faux'], 0, 'Oui ! On y cultive beaucoup de champs.'],
            ['Lequel est un fleuve français ?', ['la Seine', 'les Alpes', 'Paris', 'la mer'], 0, 'La Seine passe à Paris et va jusqu’à la mer.'],
            ['La vallée est entre deux hauteurs.', ['Vrai', 'Faux'], 0, 'Oui ! C’est un creux, souvent avec une rivière.'],
            ['Où fait-on du ski ?', ['à la montagne', 'dans la plaine', 'sur la plage', 'dans la mer'], 0, 'On skie sur la neige, en montagne.'],
            ['Quel fleuve est en violet ?\n% carte france-loire', ['la Loire', 'la Seine', 'le Rhône', 'le Rhin'], 0, 'La Loire est le plus long fleuve de France.'],
            ['Une rivière se jette toujours dans la mer.', ['Vrai', 'Faux'], 1, 'Non, la rivière rejoint un autre cours d’eau.'],
            ['Un relief haut et plat, c’est…', ['un plateau', 'une vallée', 'une plaine', 'une plage'], 0, 'Le plateau est haut mais plat.'],
            ['Quel fleuve est en violet ?\n% carte france-rhone', ['le Rhône', 'la Seine', 'la Garonne', 'la Loire'], 0, 'Le Rhône descend vers la mer Méditerranée.'],
            ['Une rivière se jette dans la Seine. Donc ce n’est pas…', ['un fleuve', 'de l’eau', 'un cours d’eau', 'une rivière'], 0, 'Un fleuve va à la mer, pas dans la Seine.'],
            ['Pourquoi les villages sont-ils souvent près des rivières ?', ['pour avoir de l’eau', 'pour avoir froid', 'pour skier', 'pour la neige'], 0, 'L’eau sert à boire, à cultiver, à se laver.'],
          ],
        },
      ],
    },
  ],
}
