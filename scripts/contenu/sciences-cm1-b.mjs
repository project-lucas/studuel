// Sciences et technologie — CM1, lot B : le vivant (naître, écosystèmes, météo), le corps, les objets (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md §8. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/sciences-cm1-b.mjs

export default {
  slug: 'sciences-technologie',
  nom: 'Sciences et technologie',

  titreMigration: 'SCIENCES CM1 (B)',

  motif: 'Le primaire, lot CM1 : ovipares et vivipares, écosystèmes, météo, cerveau, puberté, objets techniques et robot.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 7,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Ovipares et vivipares',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Un œuf ou un ventre : comment naissent les animaux ?',
            retenir: [
              'Un animal ovipare pond des œufs.',
              'Un animal vivipare porte son petit dans son ventre.',
              'Presque tous les mammifères sont vivipares.',
            ],
            image: 'a brown hen egg in a small straw nest',
          },
          lecon: {
            titre: 'Naître d’un œuf ou d’un ventre',
            cours: `Le matin, Zoé ramasse un œuf encore tiède dans le poulailler. Chez sa voisine, la chatte vient d’avoir quatre chatons. Deux façons de naître, deux sortes d’animaux.

## Les ovipares
Un animal **ovipare** pond des œufs. Le petit se développe dans l’œuf, hors du corps de sa mère. Les oiseaux, les grenouilles et la plupart des poissons sont ovipares.

% cycle œuf ; poussin ; poule

La poule couve ses œufs pendant environ 21 jours, avant que le poussin sorte.

## Les vivipares
Un animal **vivipare** porte son petit dans son ventre. Le petit naît déjà formé. Presque tous les mammifères sont vivipares : le chat, la vache, le dauphin, la chauve-souris. Après la naissance, la mère allaite ses petits.
Une exception existe : l’ornithorynque, un mammifère d’Australie, pond des œufs.

## Qui est qui ?
| Animal | Comment il naît |
| la poule | un œuf pondu |
| la grenouille | un œuf pondu |
| le chat | un petit déjà formé |
| le dauphin | un petit déjà formé |

!> Voler ne veut pas dire pondre des œufs. La chauve-souris vole, mais c’est un mammifère vivipare.

> Les ovipares pondent des œufs. Les vivipares portent leur petit dans leur ventre.`,
          },
          questions: [
            ['Un animal ovipare est un animal qui…', ['pond des œufs', 'porte son petit dans son ventre', 'vit toujours dans l’eau', 'allaite ses petits'], 0, 'Ovipare veut dire « qui pond des œufs ».'],
            ['La chatte est vivipare.', ['Vrai', 'Faux'], 0, 'Ses chatons grandissent dans son ventre, puis naissent déjà formés.'],
            ['Quel animal est vivipare ?\n% image canard ; chaton ; tortue ; poisson', ['B', 'A', 'C', 'D'], 0, 'B est un chaton : les mammifères sont presque tous vivipares.'],
            ['Quel animal est ovipare ?', ['La poule', 'La vache', 'Le dauphin', 'La chauve-souris'], 0, 'La poule pond des œufs. Les trois autres sont des mammifères vivipares.'],
            ['La chauve-souris pond des œufs parce qu’elle vole.', ['Vrai', 'Faux'], 1, 'C’est un mammifère vivipare : voler ne veut pas dire pondre des œufs.'],
            ['Un animal qui pond des œufs est dit ___.', ['ovipare', 'vivipare', 'vertébré', 'mammifère'], 0, 'Un animal qui pond des œufs est ovipare.', 'cm1-sciences-ovipare-pond'],
            ['Les têtards sortent d’œufs pondus dans l’eau par la grenouille. La grenouille est…', ['ovipare', 'vivipare', 'un oiseau', 'un mammifère'], 0, 'Elle pond des œufs dans l’eau : elle est ovipare.'],
            ['Tous les mammifères sont vivipares.', ['Vrai', 'Faux'], 1, 'Presque tous, mais l’ornithorynque, un mammifère, pond des œufs.'],
            ['Combien de temps une poule couve-t-elle ses œufs avant que les poussins sortent ?', ['Environ 21 jours', 'Environ 3 jours', 'Environ 9 mois', 'Environ 2 ans'], 0, 'Les poussins sortent de l’œuf après environ 21 jours de couvaison.'],
            ['Quel animal sort d’un œuf ?\n% image lapin ; canard ; cochon ; souris', ['B', 'A', 'C', 'D'], 0, 'B est un canard, un oiseau : il pond des œufs. Les autres sont des mammifères.'],
            ['Après sa naissance, un chaton boit le lait de sa mère.', ['Vrai', 'Faux'], 0, 'Les mammifères allaitent leurs petits.'],
            ['Le dauphin vit dans l’eau, comme les poissons. Comment naît son petit ?', ['Vivant, du ventre de sa mère', 'D’un œuf pondu dans l’eau', 'D’un œuf couvé sur la plage', 'D’un œuf collé à un rocher'], 0, 'Le dauphin est un mammifère vivipare : son petit naît déjà formé.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les écosystèmes',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Dans une mare, tout le monde dépend de tout le monde.',
            retenir: [
              'Un écosystème réunit un milieu et les êtres vivants qui y vivent.',
              'Dans une chaîne alimentaire, la flèche veut dire « est mangé par ».',
              'Si un maillon disparaît, toute la chaîne est touchée.',
            ],
            image: 'a small green frog sitting on a water lily leaf',
          },
          lecon: {
            titre: 'Qui mange qui ?',
            cours: `Près de l’école, il y a une mare. Inès y observe des nénuphars, des libellules, des grenouilles et même un héron. L’eau, la lumière, les plantes et les animaux vivent ensemble.

## Un milieu et ses habitants
Un **écosystème** réunit un milieu et les êtres vivants qui y vivent. Le milieu, c’est l’eau, le sol, la lumière, la température. Une mare, une forêt, une prairie ou l’océan sont des écosystèmes.

## Qui mange qui ?
Une **chaîne alimentaire** montre qui mange qui. La flèche veut dire « est mangé par ». Chaque être vivant en est un **maillon**.

% chaine feuille → chenille → mésange → épervier

Les plantes vertes fabriquent leur matière avec la lumière. Les animaux, eux, doivent manger des plantes ou d’autres animaux.

## Tout est lié
Si les chenilles disparaissent, les mésanges risquent de manquer de nourriture. Toute la chaîne est touchée.
Les **décomposeurs**, comme les champignons et les bactéries, transforment les feuilles mortes. Ils redonnent de la matière au sol.

!> La flèche va vers celui qui mange. Dans « herbe → lapin », c’est le lapin qui mange l’herbe.

> Dans un écosystème, les êtres vivants dépendent du milieu et les uns des autres.`,
          },
          questions: [
            ['Un écosystème, c’est…', ['Un milieu et ses habitants', 'Seulement des animaux', 'Seulement des plantes', 'Seulement de l’eau et du sol'], 0, 'Un écosystème réunit un milieu et tous les êtres vivants qui y vivent.'],
            ['La lumière et l’eau d’une mare font partie de son écosystème.', ['Vrai', 'Faux'], 0, 'Le milieu fait partie de l’écosystème, avec les êtres vivants.'],
            ['Dans cette chaîne, qui est mangé par le renard ?\n% chaine herbe → lapin → renard', ['Le lapin', 'L’herbe', 'Le renard', 'L’herbe et le lapin'], 0, 'La flèche va du lapin vers le renard : le lapin est mangé par le renard.'],
            ['Qui fabrique sa propre matière avec la lumière ?', ['Les plantes vertes', 'Les lapins', 'Les renards', 'Les champignons'], 0, 'Les plantes vertes utilisent la lumière pour fabriquer leur matière.'],
            ['Dans une chaîne alimentaire, la flèche va de celui qui mange vers celui qui est mangé.', ['Vrai', 'Faux'], 1, 'La flèche va de l’être mangé vers celui qui le mange.'],
            ['Les champignons et les bactéries qui transforment les feuilles mortes sont des…', ['décomposeurs', 'producteurs', 'herbivores', 'carnivores'], 0, 'Les décomposeurs recyclent les êtres vivants morts et redonnent de la matière au sol.'],
            ['Quel est le premier maillon de cette chaîne ?\n% chaine feuille → chenille → mésange → épervier', ['La feuille', 'La chenille', 'La mésange', 'L’épervier'], 0, 'Une chaîne commence par une plante : elle fabrique sa matière avec la lumière.'],
            ['Si toutes les chenilles disparaissent, que risque-t-il d’arriver aux mésanges ?', ['Elles manquent de nourriture', 'Elles mangent plus de feuilles', 'Rien ne change pour elles', 'Elles deviennent plus nombreuses'], 0, 'Les chenilles sont leur nourriture : sans elles, les mésanges risquent de manquer de repas.'],
            ['Si un maillon disparaît, les autres ne sont pas touchés.', ['Vrai', 'Faux'], 1, 'Tous les maillons sont liés : la disparition de l’un touche les autres.'],
            ['Quel être vivant d’une mare est un producteur ?', ['Le nénuphar', 'La grenouille', 'La libellule', 'Le héron'], 0, 'Le nénuphar est une plante : il fabrique sa matière avec la lumière.'],
            ['Des champignons et des bactéries transforment les feuilles mortes.', ['Vrai', 'Faux'], 0, 'Ce sont des décomposeurs : ils redonnent de la matière au sol.'],
            ['Combien de maillons y a-t-il dans cette chaîne ?\n% chaine herbe → sauterelle → grenouille → héron', ['4', '3', '5', '2'], 0, 'On compte l’herbe, la sauterelle, la grenouille et le héron : 4 maillons.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La météo',
          axe: 'La Terre',
          fiche: {
            accroche: 'Soleil, pluie ou vent : lire le ciel et les instruments.',
            retenir: [
              'La météo, c’est le temps qu’il fait ici et maintenant.',
              'Thermomètre, pluviomètre, girouette : chacun sa mesure.',
              'L’eau s’évapore, forme des nuages, puis retombe en pluie.',
            ],
            image: 'a small rain gauge with a transparent measuring tube on a white background',
          },
          lecon: {
            titre: 'Quel temps fait-il ?',
            cours: `Avant de partir à l’école, Awa regarde par la fenêtre. Le ciel est gris, les arbres bougent et il fait frais. Faut-il prendre le parapluie ? Elle consulte la météo.

## Le temps qu’il fait
La **météo**, c’est le temps qu’il fait, ici et maintenant : soleil, nuages, pluie, vent, chaud ou froid. Elle peut changer d’une heure à l’autre.

## Les instruments de mesure
| Instrument | Il mesure |
| thermomètre | la température, en °C |
| pluviomètre | la pluie tombée, en mm |
| girouette | d’où vient le vent |
| anémomètre | la vitesse du vent |

% thermometre 0 ; 20

À 0 °C, l’eau gèle. À 20 °C, il fait doux.

## D’où vient la pluie ?
Le Soleil chauffe l’eau des mers et des rivières : elle s’**évapore**. En montant, elle forme des nuages, faits de minuscules gouttes d’eau ou de glace. Puis elle retombe en pluie.

% planche eau

!> Un vent d’ouest vient de l’ouest : il souffle de l’ouest vers l’est. La girouette pointe vers l’endroit d’où le vent vient.

> La météo se mesure avec des instruments. La pluie vient de l’eau qui s’évapore, puis forme des nuages.`,
          },
          questions: [
            ['Quel instrument mesure la température ?', ['Un thermomètre', 'Un pluviomètre', 'Une girouette', 'Un anémomètre'], 0, 'Le thermomètre mesure la température, en degrés Celsius (°C).'],
            ['Quelle température indique ce thermomètre ?\n% thermometre 25', ['25 °C', '20 °C', '30 °C', '35 °C'], 0, 'Le niveau est à mi-chemin entre 20 et 30 : il fait 25 °C.'],
            ['Un pluviomètre mesure la quantité de pluie tombée.', ['Vrai', 'Faux'], 0, 'On lit la hauteur d’eau recueillie, en millimètres.'],
            ['À quelle température l’eau gèle-t-elle ?', ['0 °C', '10 °C', '100 °C', '−10 °C'], 0, 'L’eau gèle à 0 °C. À 100 °C, elle bout.'],
            ['La girouette mesure la température.', ['Vrai', 'Faux'], 1, 'La girouette montre d’où vient le vent. Le thermomètre mesure la température.'],
            ['Un vent d’ouest souffle…', ['de l’ouest vers l’est', 'de l’est vers l’ouest', 'du nord vers le sud', 'du sud vers le nord'], 0, 'Un vent porte le nom de l’endroit d’où il vient : le vent d’ouest va vers l’est.'],
            ['Que mesure un pluviomètre, et dans quelle unité ?', ['La pluie, en millimètres', 'La pluie, en degrés', 'Le vent, en km/h', 'La température, en degrés'], 0, 'Le pluviomètre mesure la pluie tombée, en millimètres (mm).'],
            ['Voici les températures de midi, en °C. Quel jour fait-il le plus chaud ?\n% diagramme Lundi=12 ; Mardi=15 ; Mercredi=19 ; Jeudi=14', ['Mercredi', 'Lundi', 'Mardi', 'Jeudi'], 0, 'La barre la plus haute est celle de mercredi : 19 °C.'],
            ['Un nuage est fait de minuscules gouttes d’eau ou de glace.', ['Vrai', 'Faux'], 0, 'Ce sont des gouttelettes d’eau ou des cristaux de glace en suspension.'],
            ['Dans ce cycle, quelle étape vient juste avant la formation du nuage ?\n% cycle évaporation ; nuage ; pluie ; rivière', ['L’évaporation', 'La pluie', 'La rivière', 'La neige'], 0, 'L’eau s’évapore d’abord, puis elle forme des nuages en montant.'],
            ['La girouette pointe vers l’est. D’où vient le vent ?', ['De l’est', 'De l’ouest', 'Du nord', 'Du sud'], 0, 'La girouette pointe vers l’endroit d’où le vent vient : ici, de l’est.'],
            ['C’est le froid qui fait s’évaporer l’eau des mers.', ['Vrai', 'Faux'], 1, 'C’est la chaleur du Soleil qui fait évaporer l’eau.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le cerveau',
          axe: 'Le corps',
          fiche: {
            accroche: 'Il commande tout, même quand tu dors.',
            retenir: [
              'Le cerveau reçoit les informations des sens et décide.',
              'Les nerfs et la moelle épinière portent les messages.',
              'On protège son cerveau avec un casque et du sommeil.',
            ],
            image: 'a simple model of a human brain made of pink modeling clay on a white background',
          },
          lecon: {
            titre: 'Le chef d’orchestre du corps',
            cours: `Noé apprend à faire du vélo. Il regarde la route, il tourne le guidon, il freine à temps. Qui lui dit quoi faire ? Son cerveau, qui travaille sans arrêt, même quand Noé dort.

## Le chef du corps
Le **cerveau** est dans la tête, protégé par le crâne. Il reçoit les informations des yeux, des oreilles, du nez, de la langue et de la peau. Il décide, puis il envoie des ordres aux muscles.

% cycle mes yeux voient ; mon cerveau décide ; je freine

## Les messagers
Les ordres voyagent dans les **nerfs**, de longs fils qui parcourent tout le corps. Ils passent par la **moelle épinière**, cachée dans la colonne vertébrale. Un **réflexe** est un geste très rapide, qui se fait sans réfléchir : retirer sa main d’une casserole brûlante.

## Tout ce qu’il fait
- bouger, parler, marcher ;
- comprendre, apprendre et se souvenir ;
- ressentir des émotions ;
- régler la respiration, sans qu’on y pense.

## Le protéger
À vélo, un casque protège la tête. Un enfant a besoin de 9 à 11 heures de sommeil : la nuit, le cerveau range ses souvenirs.

!> On n’utilise pas seulement 10 % de son cerveau : on s’en sert tout entier.

> Le cerveau reçoit des informations, décide et commande le corps. Il faut le protéger.`,
          },
          questions: [
            ['Où se trouve le cerveau ?', ['Dans le crâne', 'Dans le cou', 'Dans la poitrine', 'Dans la colonne vertébrale'], 0, 'Le cerveau est dans la tête, protégé par le crâne.'],
            ['Le cerveau envoie des ordres aux muscles.', ['Vrai', 'Faux'], 0, 'Il décide, puis ses ordres voyagent dans les nerfs jusqu’aux muscles.'],
            ['Par où voyagent les messages dans le corps ?', ['Par les nerfs', 'Par les os', 'Par les veines', 'Par les poumons'], 0, 'Les nerfs sont de longs fils qui portent les messages du cerveau.'],
            ['Dans ce schéma, qui donne l’ordre de freiner ?\n% cycle mes yeux voient ; mon cerveau décide ; je freine', ['Le cerveau', 'Les yeux', 'Les jambes', 'Le cœur'], 0, 'Les yeux voient, puis le cerveau décide et envoie l’ordre de freiner.'],
            ['On n’utilise que 10 % de son cerveau.', ['Vrai', 'Faux'], 1, 'C’est une erreur : on se sert de tout son cerveau.'],
            ['De combien d’heures de sommeil un enfant a-t-il besoin chaque nuit ?', ['9 à 11 heures', '6 à 7 heures', '4 à 5 heures', '13 à 14 heures'], 0, 'Un enfant a besoin de 9 à 11 heures de sommeil par nuit.'],
            ['Zoé touche une casserole brûlante et retire sa main très vite. Ce geste s’appelle…', ['un réflexe', 'un souvenir', 'un rêve', 'une habitude'], 0, 'Un réflexe est un geste très rapide, fait sans réfléchir.'],
            ['Le cerveau règle la respiration sans qu’on y pense.', ['Vrai', 'Faux'], 0, 'Même quand on dort, il commande la respiration.'],
            ['Pourquoi porter un casque à vélo ?', ['Il protège la tête des chocs', 'Il permet de rouler plus vite', 'Il garde la tête au chaud', 'Il aide à mieux voir'], 0, 'Le casque protège le crâne et le cerveau en cas de chute.'],
            ['Que fait le cerveau pendant la nuit ?', ['Il continue de travailler', 'Il s’arrête complètement', 'Il fait grandir les os', 'Il digère les aliments'], 0, 'Il ne s’arrête jamais : il règle la respiration et range les souvenirs.'],
            ['La moelle épinière se trouve dans le crâne.', ['Vrai', 'Faux'], 1, 'La moelle épinière est cachée dans la colonne vertébrale.'],
            ['Yanis ferme les yeux. Quelle information le cerveau ne reçoit-il plus ?', ['Celle des yeux', 'Celle des oreilles', 'Celle du nez', 'Celle de la peau'], 0, 'Les yeux fermés n’envoient plus d’images au cerveau. Les autres sens continuent.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La puberté',
          axe: 'Le corps',
          fiche: {
            accroche: 'Le corps change, chacun à son rythme.',
            retenir: [
              'La puberté transforme le corps d’enfant en corps d’adulte.',
              'Elle commence en général entre 8 et 14 ans, selon chacun.',
              'On se lave chaque jour, et on parle à un adulte si on a des questions.',
            ],
            image: 'a young green seedling growing in a small pot',
          },
          lecon: {
            titre: 'Un corps qui change',
            cours: `Lina regarde deux photos de sa grande sœur : à 9 ans, puis à 14 ans. Elle a beaucoup grandi, et son corps a changé. Lina se demande : « Et moi, ça va m’arriver ? » Oui, à tous les enfants, un jour.

## Un corps qui se transforme
La **puberté** est le moment où le corps d’enfant devient un corps d’adulte. Elle commence en général entre 8 et 14 ans. Ce sont les **hormones**, des substances fabriquées par le corps, qui lancent ces changements.

% frise Bébé = on grandit très vite ; Enfance = on grandit doucement ; Puberté = poussée de croissance ; Adulte = on ne grandit plus

## Ce qui change
- Pour tous : on grandit vite, de nouveaux poils poussent, on transpire plus, des boutons peuvent apparaître.
- Pour les filles : la poitrine se développe et les règles apparaissent.
- Pour les garçons : la voix devient plus grave et les épaules s’élargissent.
Les humeurs peuvent aussi changer : on se sent parfois joyeux, parfois agacé.

## Prendre soin de soi
Comme on transpire davantage, on se lave chaque jour et on change de vêtements. Si on se pose des questions, on peut en parler à un adulte de confiance : un parent, l’infirmière de l’école, le médecin.

!> Il n’y a pas de bon moment. Certains changent tôt, d’autres plus tard, et c’est normal.

> Chacun change à son rythme. Quand on a des questions, on en parle à un adulte de confiance.`,
          },
          questions: [
            ['Qu’est-ce que la puberté ?', ['Le corps d’enfant devient adulte', 'Une maladie de l’enfance', 'La fin de la croissance', 'La perte des dents de lait'], 0, 'À la puberté, le corps d’enfant se transforme en corps d’adulte.'],
            ['La puberté commence au même âge pour tous les enfants.', ['Vrai', 'Faux'], 1, 'Chacun a son rythme : elle commence en général entre 8 et 14 ans.'],
            ['À quel moment grandit-on de nouveau très vite, après l’enfance ?\n% frise Bébé = on grandit très vite ; Enfance = on grandit doucement ; Puberté = poussée de croissance ; Adulte = on ne grandit plus', ['À la puberté', 'Chez le bébé', 'À l’âge adulte', 'Pendant toute l’enfance'], 0, 'La poussée de croissance a lieu à la puberté.'],
            ['Quelles substances du corps lancent la puberté ?', ['Les hormones', 'Les vitamines', 'Les globules', 'Les nerfs'], 0, 'Ce sont les hormones, fabriquées par le corps, qui lancent la puberté.'],
            ['À la puberté, on transpire davantage : il faut se laver chaque jour.', ['Vrai', 'Faux'], 0, 'Se laver chaque jour aide à rester propre et à se sentir bien.'],
            ['Un enfant se pose des questions sur son corps. Que peut-il faire ?', ['En parler à un adulte de confiance', 'Chercher seul sur Internet', 'Garder le secret', 'Se comparer aux autres'], 0, 'Un parent, l’infirmière de l’école ou le médecin peuvent répondre et rassurer.'],
            ['Awa, 12 ans, n’a pas encore changé, mais sa copine Inès, 11 ans, oui. Que dire ?', ['Chacune a son propre rythme', 'Il y a un problème chez Awa', 'Inès change trop tôt', 'Awa doit se dépêcher'], 0, 'Il n’y a pas de bon moment : chacun change à son rythme, et c’est normal.'],
            ['Des boutons peuvent apparaître sur la peau pendant la puberté.', ['Vrai', 'Faux'], 0, 'C’est fréquent : cela vient des hormones, et cela passe avec le temps.'],
            ['Quel changement concerne surtout les garçons à la puberté ?', ['La voix devient plus grave', 'Les règles apparaissent', 'La poitrine se développe', 'Les dents de lait tombent'], 0, 'La voix des garçons devient plus grave : c’est la mue.'],
            ['Pourquoi doit-on se laver chaque jour à la puberté ?', ['Le corps transpire davantage', 'Le corps grandit moins', 'Les poils tombent', 'La peau devient plus fragile'], 0, 'Le corps transpire plus : se laver chaque jour évite les odeurs.'],
            ['Un enfant qui change plus tard que les autres a forcément un problème.', ['Vrai', 'Faux'], 1, 'Pas du tout : chacun a son rythme, être en avance ou en retard est normal.'],
            ['La puberté commence en général entre quels âges ?', ['8 et 14 ans', '4 et 6 ans', '16 et 18 ans', '20 et 25 ans'], 0, 'Elle commence en général entre 8 et 14 ans, mais chacun a son rythme.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les objets techniques et le robot',
          axe: 'Les objets',
          fiche: {
            accroche: 'Un besoin, un objet, et parfois un robot.',
            retenir: [
              'Un objet technique est fabriqué pour répondre à un besoin.',
              'Il fonctionne avec une énergie : électricité, piles, force…',
              'Un robot a des capteurs, un ordinateur et des moteurs.',
            ],
            image: 'a round robot vacuum cleaner on a wooden floor',
          },
          lecon: {
            titre: 'Un besoin, un objet, un robot',
            cours: `Dans la cuisine, Adam prépare des tartines. Le grille-pain chauffe, le couteau coupe. L’aspirateur robot passe sous la table, sans que personne le pousse. Tous ces objets ont été inventés pour rendre service.

## Un objet pour un besoin
Un **objet technique** est fabriqué par l’humain pour répondre à un **besoin**. Le grille-pain sert à griller du pain : c’est sa **fonction**. Les matériaux sont choisis selon ce que l’objet doit faire. Le fond d’une casserole est en métal, qui conduit bien la chaleur.

## Une énergie pour marcher
Beaucoup d’objets ont besoin d’**énergie**. Le grille-pain utilise l’électricité, la lampe de poche des piles, le vélo la force des jambes.

% image velo ; voiture ; avion

La voiture et l’avion fonctionnent avec un carburant.

## Le robot
Un **robot** est une machine qui agit seule, grâce à un **programme**. Il a trois parties.
1. Des **capteurs** perçoivent un obstacle, la lumière ou un bruit.
2. Un **ordinateur** décide d’après le programme.
3. Des **moteurs** font bouger les pièces.
~ capteur → ordinateur → moteur

!> Un robot n’a pas toujours la forme d’un humain : l’aspirateur robot est un vrai robot.

> Un objet technique répond à un besoin. Un robot perçoit, décide d’après son programme, puis agit.`,
          },
          questions: [
            ['Quelle est la fonction d’un grille-pain ?', ['Griller du pain', 'Couper du pain', 'Conserver du pain', 'Peser le pain'], 0, 'Un grille-pain sert à griller du pain : c’est sa fonction.'],
            ['Un objet technique est fabriqué par l’humain pour répondre à un besoin.', ['Vrai', 'Faux'], 0, 'Il est inventé pour rendre un service : griller, couper, transporter…'],
            ['Quel objet avance grâce à la force des jambes ?\n% image velo ; voiture ; avion ; parapluie', ['A', 'B', 'C', 'D'], 0, 'A est un vélo : on le fait avancer en pédalant.'],
            ['Quelle énergie fait marcher une lampe de poche ?', ['Celle des piles', 'Celle de l’essence', 'Celle du gaz', 'Celle du vent'], 0, 'La lampe de poche fonctionne avec l’énergie électrique des piles.'],
            ['Un robot a toujours la forme d’un humain.', ['Vrai', 'Faux'], 1, 'Pas toujours : un aspirateur robot est un vrai robot, tout rond.'],
            ['Les ___ d’un robot lui permettent de percevoir un obstacle.', ['capteurs', 'moteurs', 'piles', 'roues'], 0, 'Les capteurs perçoivent un obstacle, la lumière ou un bruit.', 'cm1-sciences-robot-capteurs'],
            ['Que fait l’ordinateur d’un robot ?', ['Il décide d’après le programme', 'Il perçoit les obstacles', 'Il fait tourner les roues', 'Il fournit l’énergie'], 0, 'L’ordinateur décide d’après le programme. Les capteurs perçoivent, les moteurs agissent.'],
            ['Un aspirateur robot repère un meuble grâce à ses capteurs.', ['Vrai', 'Faux'], 0, 'Les capteurs perçoivent le meuble, puis l’ordinateur décide de tourner.'],
            ['Un aspirateur robot touche un mur et tourne. Dans quel ordre agissent ses parties ?', ['Capteur, ordinateur, moteur', 'Moteur, capteur, ordinateur', 'Ordinateur, moteur, capteur', 'Moteur, ordinateur, capteur'], 0, 'Le capteur perçoit le mur, l’ordinateur décide, puis le moteur fait tourner les roues.'],
            ['Quel matériau choisit-on pour le fond d’une casserole ?', ['Du métal', 'Du plastique', 'Du bois', 'Du tissu'], 0, 'Le métal conduit bien la chaleur. Le plastique fondrait.'],
            ['Un robot comprend tout seul ce que personne ne lui a programmé.', ['Vrai', 'Faux'], 1, 'Un robot suit seulement son programme, écrit par un humain.'],
            ['Un robot-tondeuse s’arrête devant un arbre. Quelle partie a détecté l’arbre ?', ['Le capteur', 'Le moteur', 'L’ordinateur', 'La pile'], 0, 'Le capteur perçoit l’arbre. Ensuite, l’ordinateur décide et le moteur s’arrête.'],
          ],
        },
      ],
    },
  ],
}
