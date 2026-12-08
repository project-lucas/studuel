// Sciences — CP, les 7 chapitres (08/12/2026).
// Programme : BO n° 24 du 11/06/2026 (cycle 2), CP. Marcel lit tout, sauf les réponses des
// questions à image : elles se donnent donc par leur lettre (A, B, C, D).
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/sciences-cp.mjs

export default {
  slug: 'sciences-technologie',
  nom: 'Sciences et technologie',

  titreMigration: 'SCIENCES CP',

  motif: 'Le primaire, CP : la matière, le vivant, le corps, les objets.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Solide ou liquide',
          axe: 'La matière',
          fiche: {
            accroche: 'Ça coule, ou ça se tient ?',
            retenir: ['Un solide se tient dans la main.', 'Un liquide coule : l’eau, le lait.', 'La glace, c’est de l’eau solide.'],
            image: 'a glass of water next to a big shiny ice cube',
          },
          lecon: {
            titre: 'Ça coule ou ça se tient ?',
            cours: `Tu renverses ton verre d’eau. Oh non ! L’eau coule partout. Mais le verre, lui, ne coule pas.

## Le solide
Un **solide** se tient dans la main. Un caillou, un crayon, un jouet : ils gardent leur forme.

% image crayon ; livre ; cle

## Le liquide
Un **liquide** coule. Il prend la forme du verre. L’eau, le lait, le jus : ils coulent.

## La glace et l’eau
Au soleil, le glaçon **fond** : il devient de l’eau. Au congélateur, l’eau **gèle** : elle devient de la glace.

% cycle eau ; congélateur ; glace ; soleil

!> Le sable coule un peu, mais chaque grain est un petit solide.

> Le solide garde sa forme. Le liquide coule.`,
          },
          questions: [
            ['Le lait, c’est un solide ou un liquide ?', ['un liquide', 'un solide', 'les deux', 'une plante'], 0, 'Le lait coule dans le verre : c’est un liquide.'],
            ['Un caillou coule comme l’eau.', ['Vrai', 'Faux'], 1, 'Non, un caillou garde sa forme : c’est un solide.'],
            ['Lequel est un liquide ?', ['le jus', 'la table', 'le crayon', 'la pomme'], 0, 'Le jus coule : c’est un liquide.'],
            ['Que devient un glaçon au soleil ?', ['de l’eau', 'du sable', 'un caillou', 'de la neige'], 0, 'Il fait chaud : le glaçon fond et devient de l’eau.'],
            ['L’eau prend la forme du verre.', ['Vrai', 'Faux'], 0, 'Oui ! Un liquide prend la forme du verre ou du bol.'],
            ['Montre un liquide.\n% image glacon ; goutte ; cle ; livre', ['B', 'A', 'C', 'D'], 0, 'La goutte d’eau est un liquide. Les autres sont solides.'],
            ['Pour faire un glaçon, où mets-tu l’eau ?', ['au congélateur', 'au soleil', 'au four', 'sous le lit'], 0, 'Au congélateur, il fait très froid : l’eau gèle.'],
            ['La glace, c’est de l’eau solide.', ['Vrai', 'Faux'], 0, 'Oui ! Quand elle gèle, l’eau devient dure : c’est de la glace.'],
            ['Tom a trois jouets et un bol de soupe. Quel est le liquide ?', ['la soupe', 'les jouets', 'le bol', 'la cuillère'], 0, 'La soupe coule. Le bol et les jouets sont solides.'],
            ['Le chocolat chauffe au soleil. Que se passe-t-il ?', ['il fond', 'il gèle', 'il durcit', 'il grandit'], 0, 'La chaleur fait fondre le chocolat : il devient liquide.'],
            ['Que veut dire « geler » ?', ['devenir de la glace', 'devenir chaud', 'se casser', 'sentir bon'], 0, 'Quand il fait très froid, l’eau gèle : elle devient de la glace.'],
            ['Le bonhomme de neige reste en été.', ['Vrai', 'Faux'], 1, 'Non ! En été, il fait chaud : la neige fond.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Chaud ou froid',
          axe: 'La matière',
          fiche: {
            accroche: 'Le thermomètre dit s’il fait chaud ou froid.',
            retenir: ['Le thermomètre mesure la température.', 'Plus le rouge monte, plus il fait chaud.', 'À 0 degré, l’eau gèle.'],
            image: 'a big red thermometer between a smiling sun and a snowflake',
          },
          lecon: {
            titre: 'Le thermomètre',
            cours: `Ce matin, faut-il un manteau ou un short ? Papa regarde dehors : il lit le **thermomètre**.

## Lire le thermomètre
Le rouge monte : il fait plus chaud. Le rouge descend : il fait plus froid.

% thermometre 5 ; 30

À gauche, 5 degrés : il fait froid. À droite, 30 degrés : il fait chaud.

## Zéro degré
À **0 degré**, l’eau gèle. Il y a de la glace dehors.

## Attention, danger
Le four brûle. La plaque brûle aussi. On ne touche pas !

!> Toucher ne suffit pas pour savoir. Le thermomètre, lui, ne se trompe pas.

> Le thermomètre mesure s’il fait chaud ou froid.`,
          },
          questions: [
            ['Quel objet dit s’il fait chaud ou froid ?', ['le thermomètre', 'la règle', 'la montre', 'la balance'], 0, 'Le thermomètre mesure la température.'],
            ['Il neige. Il fait chaud ou froid ?', ['froid', 'chaud', 'très chaud', 'tiède'], 0, 'La neige tombe quand il fait froid.'],
            ['Quand le rouge monte, il fait plus chaud.', ['Vrai', 'Faux'], 0, 'Oui ! Plus le rouge monte, plus il fait chaud.'],
            ['Lequel fait plus chaud ?\n% thermometre 10 ; 30', ['B', 'A', 'pareil', 'aucun'], 0, 'Dans le B, le rouge est plus haut : il fait plus chaud.'],
            ['Que mets-tu quand il fait très froid ?', ['un manteau', 'un short', 'un maillot', 'des sandales'], 0, 'Le manteau garde la chaleur du corps.'],
            ['Dans un four, il fait froid.', ['Vrai', 'Faux'], 1, 'Non, un four est très chaud. On ne le touche pas !'],
            ['À 0 degré dehors, que devient l’eau ?', ['de la glace', 'du jus', 'de la fumée', 'du sable'], 0, 'À 0 degré, l’eau gèle : elle devient de la glace.'],
            ['Il fait combien ?\n% thermometre 20', ['20 degrés', '2 degrés', '30 degrés', '10 degrés'], 0, 'Le rouge s’arrête à 20 : il fait 20 degrés.'],
            ['Le matin, 8 degrés. À midi, 15 degrés. Il fait…', ['plus chaud', 'plus froid', 'pareil', 'nuit'], 0, '15 est plus grand que 8 : il fait plus chaud à midi.'],
            ['À 30 degrés, on peut aller à la piscine.', ['Vrai', 'Faux'], 0, 'Oui ! À 30 degrés, il fait chaud.'],
            ['Où ranges-tu la glace à la fraise ?', ['au congélateur', 'sur la table', 'dans le four', 'au soleil'], 0, 'Au congélateur, il fait très froid : elle ne fond pas.'],
            ['Lequel fait le plus froid ?\n% thermometre 25 ; 0 ; 15', ['B', 'A', 'C', 'pareil'], 0, 'Dans le B, le rouge est le plus bas : 0 degré.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Vivant ou pas vivant',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Le chat est vivant. Et la voiture ?',
            retenir: ['Un être vivant naît, grandit et meurt.', 'Il mange ou il boit.', 'Les animaux et les plantes sont vivants.'],
            image: 'a happy kitten next to a toy car and a flower',
          },
          lecon: {
            titre: 'Qui est vivant ?',
            cours: `Le chat mange et grandit. La voiture roule, mais elle ne grandit pas. Qui est **vivant** ?

## Il est vivant
Un être vivant **naît**, **grandit** et **meurt**. Il a besoin de manger ou de boire.

% image chaton ; arbre ; poisson

Les animaux, les plantes et toi, vous êtes vivants.

## Il n’est pas vivant
La pierre, l’eau, la table : elles ne naissent pas, elles ne mangent pas.

% image voiture ; cle ; livre

!> L’arbre ne court pas, mais il grandit et il boit : il est vivant.

> Vivant : il naît, il grandit, il se nourrit, il meurt.`,
          },
          questions: [
            ['Lequel est vivant ?', ['le lapin', 'le caillou', 'la chaise', 'le vélo'], 0, 'Le lapin naît, mange et grandit : il est vivant.'],
            ['Une voiture est vivante, car elle bouge.', ['Vrai', 'Faux'], 1, 'Non ! Elle ne naît pas et ne grandit pas.'],
            ['Une fleur est vivante.', ['Vrai', 'Faux'], 0, 'Oui ! Elle pousse et elle boit de l’eau.'],
            ['Montre ce qui est vivant.\n% image cle ; ballon ; canard ; livre', ['C', 'A', 'B', 'D'], 0, 'Le canard mange et grandit : il est vivant.'],
            ['Que fait un être vivant ?', ['il grandit', 'il roule', 'il sonne', 'il s’allume'], 0, 'Un être vivant naît, grandit et meurt.'],
            ['Lequel n’est pas vivant ?', ['la pierre', 'la tortue', 'la rose', 'le poisson'], 0, 'La pierre ne mange pas et ne grandit pas.'],
            ['Montre ce qui n’est pas vivant.\n% image arbre ; abeille ; chien ; parapluie', ['D', 'A', 'B', 'C'], 0, 'Le parapluie est un objet : il n’est pas vivant.'],
            ['De quoi une plante a-t-elle besoin ?', ['d’eau', 'de viande', 'de piles', 'de bonbons'], 0, 'Une plante a besoin d’eau et de lumière.'],
            ['Un arbre n’est pas vivant, il ne court pas.', ['Vrai', 'Faux'], 1, 'Faux ! Il ne court pas, mais il grandit et il boit.'],
            ['Un robot marche et parle. Est-il vivant ?', ['non, c’est un objet', 'oui, il marche', 'oui, il parle', 'oui, il dort'], 0, 'Il ne naît pas et ne grandit pas : c’est un objet.'],
            ['Léa oublie d’arroser sa plante. Que lui arrive-t-il ?', ['elle meurt', 'elle grandit', 'elle court', 'elle dort'], 0, 'Sans eau, une plante ne peut pas vivre.'],
            ['Le poussin devient une poule. Il a…', ['grandi', 'fondu', 'gelé', 'roulé'], 0, 'Un être vivant grandit : le poussin devient poule ou coq.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les animaux et les plantes',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Poils, plumes, feuilles : qui est qui ?',
            retenir: ['L’animal mange et se déplace.', 'La plante a des racines, une tige, des feuilles.', 'Chaque animal a un lieu de vie.'],
            image: 'a little duck beside a pretty flower with roots and leaves',
          },
          lecon: {
            titre: 'Qui a des plumes, qui a des feuilles ?',
            cours: `Dans le jardin, Zoé voit un oiseau, un papillon et une rose. Lesquels sont des **animaux** ?

## Les animaux
L’animal **se déplace** et il **mange**. Il a des poils, des plumes ou des écailles.

% image chien ; poule ; poisson

Le chien a des poils. La poule a des plumes. Le poisson a des écailles.

## Les plantes
La plante reste à sa place. Elle a des **racines**, une **tige** et des **feuilles**.

~ la graine → la tige → la fleur

## Leur maison
Le poisson vit dans l’eau. La vache vit dans le pré.

!> Les racines sont sous la terre. On ne les voit pas, mais elles boivent l’eau !

> L’animal se déplace et mange. La plante a des racines et des feuilles.`,
          },
          questions: [
            ['Lequel est une plante ?', ['la rose', 'le chat', 'la souris', 'l’abeille'], 0, 'La rose a des racines, une tige et des feuilles.'],
            ['Qui a des plumes ?', ['la poule', 'le chien', 'le poisson', 'la vache'], 0, 'La poule est un oiseau : elle a des plumes.'],
            ['Le poisson vit dans l’eau.', ['Vrai', 'Faux'], 0, 'Oui ! Il respire et nage dans l’eau.'],
            ['Montre la plante.\n% image tortue ; sapin ; lapin ; souris', ['B', 'A', 'C', 'D'], 0, 'Le sapin est un arbre : c’est une plante.'],
            ['Où sont les racines d’une fleur ?', ['sous la terre', 'sur la tige', 'dans le ciel', 'sur la feuille'], 0, 'Les racines sont sous la terre, pour boire l’eau.'],
            ['Une plante marche pour chercher à manger.', ['Vrai', 'Faux'], 1, 'Non, une plante reste à sa place.'],
            ['Montre un animal qui vole.\n% image cochon ; vache ; papillon ; tortue', ['C', 'A', 'B', 'D'], 0, 'Le papillon a des ailes : il vole.'],
            ['Qui a des écailles ?', ['le poisson', 'le lapin', 'le canard', 'le chat'], 0, 'Le poisson a des écailles. Le lapin et le chat ont des poils.'],
            ['Qu’est-ce qui pousse d’abord ?', ['la racine', 'le fruit', 'la fleur', 'la feuille'], 0, 'La graine fait d’abord une petite racine.'],
            ['La vache a des poils.', ['Vrai', 'Faux'], 0, 'Oui ! La vache a des poils, comme le chien.'],
            ['Quelle plante donne des pommes ?', ['le pommier', 'le sapin', 'la rose', 'le blé'], 0, 'Le pommier est l’arbre qui donne des pommes.'],
            ['Quel animal sort d’un œuf ?', ['le canard', 'le chat', 'le cochon', 'la vache'], 0, 'La cane pond des œufs : les canetons en sortent.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Mon corps et mes cinq sens',
          axe: 'Le corps',
          fiche: {
            accroche: 'Voir, entendre, sentir, goûter, toucher.',
            retenir: ['J’ai cinq sens.', 'Je vois avec mes yeux, j’entends avec mes oreilles.', 'Je protège mes yeux et mes oreilles.'],
            image: 'a child face with big eyes and ears, smelling a flower',
          },
          lecon: {
            titre: 'Mes cinq sens',
            cours: `Ferme les yeux. Tu entends un bruit ? Tu sens une odeur ? Ce sont tes **sens** qui travaillent.

## Les cinq sens
| Mon corps | Ce que je fais |
| les yeux | je vois |
| les oreilles | j’entends |
| le nez | je sens |
| la langue | je goûte |
| la peau | je touche |

% image oeil ; oreille ; main

## Les parties du corps
La tête, les bras, les jambes. Le bras se plie au **coude**. La jambe se plie au **genou**.

!> La musique trop forte fait mal aux oreilles. Baisse le son !

> J’ai cinq sens : la vue, l’ouïe, l’odorat, le goût, le toucher.`,
          },
          questions: [
            ['Avec quoi entends-tu la musique ?', ['les oreilles', 'les yeux', 'le nez', 'les mains'], 0, 'On entend avec les oreilles.'],
            ['Combien as-tu de sens ?', ['5', '2', '3', '10'], 0, 'La vue, l’ouïe, l’odorat, le goût, le toucher : 5.'],
            ['Le nez sert à sentir les odeurs.', ['Vrai', 'Faux'], 0, 'Oui ! C’est avec le nez qu’on sent une fleur.'],
            ['Montre ce qui sert à voir.\n% image main ; oreille ; oeil', ['C', 'A', 'B', 'A et B'], 0, 'On voit avec les yeux.'],
            ['Avec quoi goûtes-tu une glace ?', ['la langue', 'le nez', 'l’oreille', 'le pied'], 0, 'La langue sent le sucré, le salé, l’acide et l’amer.'],
            ['La jambe se plie au coude.', ['Vrai', 'Faux'], 1, 'Non, la jambe se plie au genou. Le coude, c’est le bras.'],
            ['Le chat est doux. Quel sens le dit ?', ['le toucher', 'la vue', 'le goût', 'l’ouïe'], 0, 'C’est la peau de ta main qui touche : le toucher.'],
            ['Ça sent le gâteau ! Quel sens travaille ?', ['l’odorat', 'la vue', 'le toucher', 'l’ouïe'], 0, 'L’odorat, c’est sentir avec le nez.'],
            ['Que fais-tu si le son est trop fort ?', ['je le baisse', 'je le monte', 'je m’approche', 'je crie'], 0, 'Un son trop fort abîme les oreilles.'],
            ['On peut regarder le soleil en face.', ['Vrai', 'Faux'], 1, 'Non, jamais ! Le soleil peut abîmer les yeux.'],
            ['Dans le noir, quel sens aide le moins ?', ['la vue', 'l’ouïe', 'le toucher', 'l’odorat'], 0, 'Sans lumière, les yeux ne voient pas.'],
            ['Où est ton genou ?', ['au milieu de la jambe', 'au bout du bras', 'sur la tête', 'dans le dos'], 0, 'Le genou plie la jambe en son milieu.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Bien grandir',
          axe: 'Le corps',
          fiche: {
            accroche: 'Manger, dormir, bouger, se laver.',
            retenir: ['Je mange des fruits et des légumes.', 'Je dors beaucoup : je grandis la nuit.', 'Je me lave les mains et les dents.'],
            image: 'a happy child brushing teeth with a big toothbrush',
          },
          lecon: {
            titre: 'Mes bons gestes',
            cours: `L’an dernier, ce pull t’allait bien. Maintenant, il est trop petit. Tu as **grandi** !

## Pour grandir
- **Manger** un peu de tout, surtout des fruits et des légumes.
- **Dormir** : le corps se repose et grandit.
- **Bouger** : courir, sauter, jouer dehors.

% image pomme ; carotte ; pain ; lait

## Rester propre
On se lave les **mains** avant de manger et après les toilettes. On se brosse les **dents** matin et soir. Les **microbes** s’en vont !

## Mes dents
Les dents de lait tombent. De nouvelles dents poussent.

!> Les mains ont l’air propres, mais les microbes sont trop petits pour être vus.

> Je mange bien, je dors, je bouge et je me lave.`,
          },
          questions: [
            ['Que fais-tu avant de manger ?', ['je me lave les mains', 'je cours', 'je dors', 'je mets un manteau'], 0, 'Laver les mains enlève les microbes.'],
            ['Quand te brosses-tu les dents ?', ['matin et soir', 'une fois par mois', 'jamais', 'à la récré'], 0, 'Deux fois par jour : le matin et le soir.'],
            ['Dormir aide à grandir.', ['Vrai', 'Faux'], 0, 'Oui ! La nuit, le corps se repose et grandit.'],
            ['Montre un fruit.\n% image bonbon ; pain ; banane ; gateau', ['C', 'A', 'B', 'D'], 0, 'La banane est un fruit : c’est bon pour grandir.'],
            ['Quel aliment faut-il manger rarement ?', ['les bonbons', 'les carottes', 'les pommes', 'le pain'], 0, 'Les bonbons ont beaucoup de sucre. Un peu, de temps en temps.'],
            ['Les bonbons sont bons pour les dents.', ['Vrai', 'Faux'], 1, 'Non ! Le sucre abîme les dents.'],
            ['Une dent de lait tombe. Que se passe-t-il ?', ['une autre pousse', 'on reste sans dent', 'elle repart', 'on est malade'], 0, 'Une dent plus grande pousse à la place.'],
            ['Pourquoi se laver les mains ?', ['pour les microbes', 'pour grandir vite', 'pour avoir chaud', 'pour jouer'], 0, 'Le savon chasse les microbes qui rendent malade.'],
            ['On voit les microbes avec les yeux.', ['Vrai', 'Faux'], 1, 'Non, ils sont trop petits. Il faut un microscope.'],
            ['Que fais-tu quand tu tousses ?', ['je mets mon coude', 'je crie', 'je souffle fort', 'je montre ma langue'], 0, 'Tousser dans le coude garde les microbes loin des autres.'],
            ['Sami est fatigué le matin. Que doit-il faire ?', ['dormir plus tôt', 'manger un bonbon', 'regarder la télé', 'crier'], 0, 'Se coucher tôt donne une longue nuit.'],
            ['Quelle boisson est la meilleure pour la soif ?', ['l’eau', 'le soda', 'le sirop', 'le café'], 0, 'L’eau, sans sucre, est la meilleure boisson.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'À quoi ça sert ?',
          axe: 'Les objets',
          fiche: {
            accroche: 'Chaque objet a été fabriqué pour aider.',
            retenir: ['Un objet sert à quelque chose.', 'L’arbre est naturel, la chaise est fabriquée.', 'Bois, métal, plastique, verre : des matières.'],
            image: 'a wooden chair, a metal key and a plastic ball side by side',
          },
          lecon: {
            titre: 'Les objets de tous les jours',
            cours: `Il pleut ! Que prends-tu ? Un parapluie, bien sûr. Il **sert** à rester au sec.

## Un objet, un travail
% image parapluie ; cle ; velo

Le parapluie protège de la pluie. La clé ouvre la porte. Le vélo roule.

## Naturel ou fabriqué ?
L’arbre pousse tout seul : il est **naturel**. La chaise vient d’un menuisier : elle est **fabriquée**.

## En quoi est-ce fait ?
| Objet | Matière |
| la table | le bois |
| la clé | le métal |
| la bouteille | le plastique |
| la vitre | le verre |

!> Le verre casse et coupe. On le porte doucement.

> Un objet est fabriqué pour servir à quelque chose.`,
          },
          questions: [
            ['À quoi sert une clé ?', ['à ouvrir', 'à manger', 'à dormir', 'à écrire'], 0, 'La clé ouvre et ferme une porte.'],
            ['Quel objet prends-tu quand il pleut ?', ['un parapluie', 'une règle', 'une fourchette', 'un ballon'], 0, 'Le parapluie protège de la pluie.'],
            ['Un arbre est fabriqué par l’homme.', ['Vrai', 'Faux'], 1, 'Non, il pousse tout seul : il est naturel.'],
            ['Montre l’objet qui sert à écrire.\n% image velo ; crayon ; cle ; chapeau', ['B', 'A', 'C', 'D'], 0, 'Le crayon sert à écrire et à dessiner.'],
            ['En quoi est faite une vitre ?', ['en verre', 'en bois', 'en papier', 'en laine'], 0, 'Le verre laisse passer la lumière.'],
            ['Une chaise peut être en bois.', ['Vrai', 'Faux'], 0, 'Oui ! Le bois vient des arbres.'],
            ['Lequel est naturel ?', ['le caillou', 'le verre', 'le stylo', 'la chaise'], 0, 'Le caillou n’est pas fabriqué. Les autres, si.'],
            ['Pourquoi un manteau est-il en laine ?', ['pour tenir chaud', 'pour rouler', 'pour écrire', 'pour flotter'], 0, 'La laine garde la chaleur.'],
            ['Montre ce qui n’est pas fabriqué.\n% image livre ; avion ; fleur ; robe', ['C', 'A', 'B', 'D'], 0, 'La fleur pousse toute seule : elle est naturelle.'],
            ['Un parapluie en papier, c’est une bonne idée.', ['Vrai', 'Faux'], 1, 'Non ! Le papier mouillé se déchire.'],
            ['Quel objet aide à couper une feuille ?', ['les ciseaux', 'la gomme', 'la colle', 'la trousse'], 0, 'Les ciseaux coupent le papier.'],
            ['Avant le stylo, on écrivait avec une…', ['plume', 'fourchette', 'brosse', 'cuillère'], 0, 'On trempait une plume d’oiseau dans l’encre.'],
          ],
        },
      ],
    },
  ],
}
