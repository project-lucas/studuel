// Sciences — CE2, les 8 chapitres (08/12/2026).
// Programme : BO n° 24 du 11/06/2026 (cycle 2), CE2. Le bouton voix reste là : un énoncé
// doit se comprendre à l'oreille. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/sciences-ce2.mjs

export default {
  slug: 'sciences-technologie',
  nom: 'Sciences et technologie',

  titreMigration: 'SCIENCES CE2',

  motif: 'Le primaire, CE2 : l’eau, les animaux, les plantes, la santé, les objets.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Fondre et geler',
          axe: 'La matière',
          fiche: {
            accroche: 'À 0 degré, l’eau change d’état.',
            retenir: ['La fusion : la glace devient de l’eau.', 'La solidification : l’eau devient de la glace.', 'Les deux se passent à 0 degré.'],
            image: 'a melting snowman with a thermometer next to it',
          },
          lecon: {
            titre: 'Le mystère du bonhomme de neige',
            cours: `Hier, Yanis a fait un beau bonhomme de neige. Ce matin, il ne reste qu’une flaque et une carotte. Que s’est-il passé ?

## La glace fond
Quand il fait plus de **0 degré**, la glace devient liquide : elle **fond**. On appelle ce changement la **fusion**.

% thermometre -5 ; 10

À gauche, il gèle. À droite, la glace fond.

## L’eau gèle
Au congélateur, l’eau devient solide : c’est la **solidification**. Elle commence à geler à **0 degré**.

~ eau liquide → il fait froid → glace solide

## Un détail étonnant
Quand l’eau gèle, elle **prend plus de place**. Une bouteille pleine d’eau peut éclater au congélateur !

!> La glace ne disparaît pas quand elle fond : elle devient de l’eau.

> Fusion : la glace devient eau. Solidification : l’eau devient glace. Les deux à 0 degré.`,
          },
          questions: [
            ['À quelle température l’eau gèle-t-elle ?', ['0 degré', '10 degrés', '20 degrés', '100 degrés'], 0, 'L’eau gèle à 0 degré.'],
            ['Comment s’appelle le passage de la glace à l’eau ?', ['la fusion', 'la solidification', 'l’évaporation', 'la pluie'], 0, 'La fusion, c’est la glace qui fond.'],
            ['Un glaçon sorti du congélateur fond dans la cuisine.', ['Vrai', 'Faux'], 0, 'Oui ! Dans la cuisine, il fait plus de 0 degré.'],
            ['Que devient l’eau mise au congélateur ?', ['de la glace', 'de la vapeur', 'du sable', 'de l’air'], 0, 'Elle gèle : elle devient solide.'],
            ['Quelle eau va geler ?\n% thermometre 12 ; -8', ['B', 'A', 'les deux', 'aucune'], 0, 'À −8 degrés, on est en dessous de 0 : l’eau gèle.'],
            ['Quand la glace fond, l’eau disparaît.', ['Vrai', 'Faux'], 1, 'Non, la glace devient de l’eau liquide.'],
            ['Pourquoi une bouteille pleine peut-elle éclater au congélateur ?', ['l’eau gelée prend plus de place', 'l’eau gelée est plus chaude', 'le bouchon fond', 'l’air gèle'], 0, 'En gelant, l’eau gonfle et pousse le verre.'],
            ['Lina met deux glaçons, un au soleil, un à l’ombre. Lequel fond en premier ?', ['celui au soleil', 'celui à l’ombre', 'les deux ensemble', 'aucun'], 0, 'Le soleil chauffe : il fait fondre plus vite.'],
            ['La solidification transforme un liquide en solide.', ['Vrai', 'Faux'], 0, 'Oui ! Solidification, comme « solide ».'],
            ['Dehors, il fait −3 degrés. Que va-t-il arriver à la flaque ?', ['elle va geler', 'elle va fondre', 'elle va bouillir', 'elle va grandir'], 0, 'En dessous de 0, l’eau gèle.'],
            ['On met du sel sur les routes en hiver pour…', ['empêcher la glace', 'nourrir les vaches', 'colorer la neige', 'faire de la pluie'], 0, 'L’eau salée gèle moins facilement : il lui faut plus froid.'],
            ['Le beurre fond aussi à 0 degré.', ['Vrai', 'Faux'], 1, 'Non, chaque matière a sa température : à 4 degrés, au frigo, le beurre reste dur.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Classer les animaux',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Plumes, poils, écailles : on range !',
            retenir: ['On classe les animaux par ce qu’ils ont en commun.', 'Plumes : oiseaux. Poils : mammifères.', 'Six pattes : insectes.'],
            image: 'a bird feather, a tuft of fur and fish scales sorted in boxes',
          },
          lecon: {
            titre: 'Le grand rangement',
            cours: `Awa range ses cartes d’animaux. Elle met ensemble ceux qui se ressemblent. Comment choisir ?

## On regarde ce qu’ils ont
On classe les animaux selon **ce qu’ils ont** : des plumes, des poils, des écailles, des pattes…

| Il a… | C’est un… | Exemples |
| des plumes | oiseau | la poule, l’aigle |
| des poils, et il allaite | mammifère | le chien, l’être humain |
| des écailles et des nageoires | poisson | le thon, la truite |
| six pattes | insecte | l’abeille, la fourmi |

% image poule ; chien ; poisson ; abeille

## Attention aux pièges
La baleine vit dans l’eau, mais elle **allaite** ses petits : c’est un mammifère ! La chauve-souris vole, mais elle a des poils.

!> On ne classe pas selon le lieu de vie, mais selon ce que l’animal possède.

> Plumes : oiseau. Poils et lait : mammifère. Six pattes : insecte.`,
          },
          questions: [
            ['Quel animal a des plumes ?', ['l’aigle', 'le chat', 'la truite', 'l’abeille'], 0, 'Les oiseaux ont des plumes.'],
            ['Combien de pattes a un insecte ?', ['6', '4', '8', '2'], 0, 'Tous les insectes ont six pattes.'],
            ['Le chien est un mammifère.', ['Vrai', 'Faux'], 0, 'Oui ! Il a des poils et allaite ses petits.'],
            ['Quel animal est un oiseau ?\n% image abeille ; poule ; chaton ; poisson', ['B', 'A', 'C', 'D'], 0, 'La poule a des plumes.'],
            ['Quel animal allaite ses petits ?', ['la vache', 'la poule', 'la fourmi', 'la truite'], 0, 'Les mammifères allaitent leurs petits.'],
            ['L’abeille a huit pattes.', ['Vrai', 'Faux'], 1, 'Non, l’abeille est un insecte : six pattes.'],
            ['La baleine vit dans l’eau. C’est pourtant…', ['un mammifère', 'un poisson', 'un oiseau', 'un insecte'], 0, 'Elle allaite ses petits et respire de l’air.'],
            ['Pourquoi la chauve-souris n’est-elle pas un oiseau ?', ['elle a des poils', 'elle est petite', 'elle dort le jour', 'elle est noire'], 0, 'Elle a des poils et allaite : c’est un mammifère.'],
            ['Pour classer un animal, on regarde où il vit.', ['Vrai', 'Faux'], 1, 'Non, on regarde ce qu’il possède : plumes, poils, pattes…'],
            ['Un animal a des poils et allaite. C’est…', ['un mammifère', 'un oiseau', 'un poisson', 'un insecte'], 0, 'Poils et lait : mammifère.'],
            ['Quel animal est l’intrus ?', ['la fourmi', 'l’aigle', 'la poule', 'le canard'], 0, 'La fourmi est un insecte, les autres sont des oiseaux.'],
            ['L’être humain est un mammifère.', ['Vrai', 'Faux'], 0, 'Oui ! Il a des poils et le bébé boit du lait.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'De la graine à la plante',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Une graine cache une plante entière.',
            retenir: ['La graine germe avec de l’eau et de la chaleur.', 'La plante a besoin de lumière pour grandir.', 'La fleur donne un fruit, le fruit contient des graines.'],
            image: 'a sprouting bean seed with a little root and two green leaves',
          },
          lecon: {
            titre: 'Le secret du haricot',
            cours: `Noé a planté un haricot dans du coton mouillé. Trois jours plus tard, surprise : une petite racine est sortie !

## Germer
Pour **germer**, la graine a besoin d’**eau** et de **chaleur**. D’abord sort la **racine**, puis la **tige**, puis les **feuilles**.

~ graine → racine → tige → feuilles → fleur → fruit

## Grandir
La plante a ensuite besoin de **lumière**, d’eau et de **sels minéraux** du sol.

% planche plante

## Le cycle recommence
La fleur se transforme en **fruit**. Dans le fruit, il y a de nouvelles **graines**.

% cycle graine ; jeune plante ; fleur ; fruit

!> La graine n’a pas besoin de lumière pour germer, mais la plante en a besoin pour grandir.

> Eau et chaleur pour germer, lumière en plus pour grandir.`,
          },
          questions: [
            ['Qu’est-ce qui sort en premier de la graine ?', ['la racine', 'la fleur', 'le fruit', 'la feuille'], 0, 'La racine sort en premier pour boire l’eau.'],
            ['De quoi une graine a-t-elle besoin pour germer ?', ['d’eau et de chaleur', 'de glace', 'de musique', 'de sable sec'], 0, 'Eau et chaleur : la graine germe.'],
            ['La plante adulte a besoin de lumière pour grandir.', ['Vrai', 'Faux'], 0, 'Oui ! Sans lumière, elle devient pâle et faible.'],
            ['Dans quoi trouve-t-on les graines ?', ['dans le fruit', 'dans la racine', 'dans la tige', 'dans la terre seule'], 0, 'Le fruit contient les graines.'],
            ['Que fait la racine ?', ['elle boit l’eau', 'elle fait de l’ombre', 'elle attrape la pluie', 'elle sent bon'], 0, 'La racine puise l’eau dans le sol.'],
            ['La fleur vient avant le fruit.', ['Vrai', 'Faux'], 0, 'Oui ! La fleur se transforme en fruit.'],
            ['Deux plantes : l’une au soleil, l’autre dans un placard. Laquelle grandit le mieux ?', ['celle au soleil', 'celle du placard', 'pareil', 'aucune'], 0, 'La plante a besoin de lumière.'],
            ['Zoé sème une graine dans la terre sèche, l’hiver. Elle ne germe pas car…', ['il manque l’eau et la chaleur', 'il fait trop clair', 'la graine est trop petite', 'il y a trop de terre'], 0, 'Sans eau ni chaleur, la graine attend.'],
            ['La graine a besoin de lumière pour germer.', ['Vrai', 'Faux'], 1, 'Non, elle germe même dans le noir. Il lui faut eau et chaleur.'],
            ['Dans le cycle, que vient-il après la fleur ?\n% cycle graine ; jeune plante ; fleur ; fruit', ['le fruit', 'la graine', 'la racine', 'la jeune plante'], 0, 'La fleur donne un fruit.'],
            ['Pourquoi trouve-t-on des graines dans une pomme ?', ['pour faire de nouveaux pommiers', 'pour la faire flotter', 'pour la rendre sucrée', 'pour la protéger du froid'], 0, 'Une graine plantée peut devenir un pommier.'],
            ['Un arbre vient lui aussi d’une graine.', ['Vrai', 'Faux'], 0, 'Oui ! Le chêne vient d’un gland, sa graine.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Naître et grandir',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Chenille ou papillon : le même animal !',
            retenir: ['Tous les animaux naissent, grandissent et meurent.', 'Certains changent beaucoup : c’est la métamorphose.', 'D’autres ressemblent vite à leurs parents.'],
            image: 'a caterpillar, a chrysalis and a colourful butterfly',
          },
          lecon: {
            titre: 'La grande transformation',
            cours: `Dans un bocal, Jade a gardé une chenille. Elle s’est enfermée dans une coque dure. Dix jours après, un papillon en sort !

## Le cycle de vie
Un animal **naît**, **grandit**, devient **adulte**, fait des petits, puis meurt. On appelle cela le **cycle de vie**.

% cycle œuf ; chenille ; chrysalide ; papillon

## Deux façons de grandir
| Il grandit sans beaucoup changer | Il se transforme |
| le chaton | la chenille devient papillon |
| le poulain | le têtard devient grenouille |

Ce grand changement s’appelle la **métamorphose**.

## Et nous ?
Toi aussi tu as un cycle de vie : bébé, enfant, adulte, personne âgée.

!> Le têtard vit dans l’eau, la grenouille adulte peut vivre aussi hors de l’eau.

> Naître, grandir, se reproduire, mourir : c’est le cycle de vie.`,
          },
          questions: [
            ['Que devient une chenille ?', ['un papillon', 'un oiseau', 'un ver', 'un escargot'], 0, 'La chenille se transforme en papillon.'],
            ['Que devient un têtard ?', ['une grenouille', 'un poisson', 'un canard', 'un serpent'], 0, 'Le têtard grandit et devient une grenouille.'],
            ['Un chaton se métamorphose en chat.', ['Vrai', 'Faux'], 1, 'Non, il grandit sans changer de forme.'],
            ['Dans quoi se transforme la chenille ?', ['une chrysalide', 'une coquille', 'un nid', 'un œuf'], 0, 'Elle s’enferme dans une chrysalide.'],
            ['Quelle étape vient après la chenille ?\n% cycle œuf ; chenille ; chrysalide ; papillon', ['la chrysalide', 'l’œuf', 'le papillon', 'la fleur'], 0, 'La chenille, puis la chrysalide.'],
            ['Le grand changement de la chenille s’appelle la métamorphose.', ['Vrai', 'Faux'], 0, 'Oui ! C’est une grande transformation.'],
            ['Dans quel ordre vit un humain ?', ['bébé, enfant, adulte', 'adulte, bébé, enfant', 'enfant, adulte, bébé', 'bébé, adulte, enfant'], 0, 'On naît bébé, puis on grandit.'],
            ['Le poulain ressemble au cheval. Il…', ['grandit sans se transformer', 'se métamorphose comme un papillon', 'reste petit toute sa vie', 'naît d’un œuf'], 0, 'Il grandit seulement, comme le chaton.'],
            ['Où vit le têtard ?', ['dans l’eau', 'dans un arbre', 'dans la terre', 'dans l’air'], 0, 'Le têtard nage et respire dans l’eau.'],
            ['Certains animaux ne meurent jamais.', ['Vrai', 'Faux'], 1, 'Non, tout être vivant finit par mourir.'],
            ['Noé trouve une chrysalide. Que doit-il faire ?', ['la laisser tranquille', 'l’ouvrir', 'la jeter', 'la mettre au frigo'], 0, 'Le papillon est en train de se former.'],
            ['Sans adultes pour faire des petits, une espèce…', ['disparaît', 'grandit', 'se multiplie', 'se transforme'], 0, 'S’il n’y a plus de petits, l’espèce s’éteint.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comment bougent les animaux',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Nager, voler, ramper, sauter.',
            retenir: ['Chaque animal se déplace à sa façon.', 'Ses membres sont adaptés : pattes, ailes, nageoires.', 'Il bouge pour manger, fuir, se reproduire.'],
            image: 'a bird wing, a fish fin and a rabbit paw as stickers',
          },
          lecon: {
            titre: 'En avant, marche !',
            cours: `Au bord de l’étang, Sami voit un canard nager, une grenouille bondir et un serpent ramper. Chacun sa technique !

## Cinq façons de bouger
| Façon | Avec quoi | Exemple |
| marcher, courir | des pattes | le chien |
| sauter | de longues pattes arrière | le lapin |
| ramper | sans pattes | le serpent |
| nager | des nageoires | le poisson |
| voler | des ailes | l’oiseau |

% image canard ; lapin ; poisson

## Adapté à son milieu
La taupe creuse avec ses pattes en forme de pelle. Le canard a les pattes **palmées** : elles poussent l’eau.

## Pourquoi bouger ?
Pour **manger**, pour **fuir**, pour trouver un **abri**.

!> Le manchot a des ailes, mais il ne vole pas : elles lui servent à nager.

> Un animal se déplace avec un corps adapté à son milieu.`,
          },
          questions: [
            ['Comment se déplace un serpent ?', ['il rampe', 'il vole', 'il saute', 'il nage sur le dos'], 0, 'Le serpent rampe : il n’a pas de pattes.'],
            ['Avec quoi nage un poisson ?', ['des nageoires', 'des ailes', 'des pattes', 'des plumes'], 0, 'Les nageoires poussent l’eau.'],
            ['Le lapin saute grâce à ses longues pattes arrière.', ['Vrai', 'Faux'], 0, 'Oui ! Elles poussent fort.'],
            ['Que font les ailes de l’oiseau ?', ['elles le font voler', 'elles le font ramper', 'elles le cachent', 'elles l’endorment'], 0, 'Les ailes servent à voler.'],
            ['Les pattes palmées du canard servent à voler.', ['Vrai', 'Faux'], 1, 'Non, elles servent à nager.'],
            ['Quel animal nage ?\n% image lapin ; poisson ; chien ; abeille', ['B', 'A', 'C', 'D'], 0, 'Le poisson nage avec ses nageoires.'],
            ['Pourquoi une souris court-elle très vite ?', ['pour fuir', 'pour dormir', 'pour avoir froid', 'pour grandir'], 0, 'Elle échappe au chat.'],
            ['Quel animal creuse la terre avec ses pattes ?', ['la taupe', 'l’aigle', 'la truite', 'l’abeille'], 0, 'Ses pattes ressemblent à des pelles.'],
            ['Tous les oiseaux savent voler.', ['Vrai', 'Faux'], 1, 'Non, l’autruche a des ailes mais ne vole pas.'],
            ['Le phoque a des nageoires et vit sur la banquise. Où est-il le plus rapide ?', ['dans l’eau', 'sur la glace', 'dans l’air', 'sur le sable'], 0, 'Ses nageoires sont faites pour nager : sur la glace, il rampe.'],
            ['Quel animal utilise deux façons : marcher et nager ?', ['le canard', 'le serpent', 'le poisson', 'l’escargot'], 0, 'Le canard marche sur terre et nage sur l’eau.'],
            ['Pourquoi un oiseau migrateur vole-t-il loin ?', ['pour trouver de la chaleur', 'pour s’amuser', 'pour dormir', 'pour changer de couleur'], 0, 'Il part là où il fait plus chaud et où il y a à manger.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les chaînes alimentaires',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Qui mange qui dans la nature ?',
            retenir: ['La chaîne commence toujours par une plante.', 'La flèche veut dire « est mangé par ».', 'Si un maillon disparaît, les autres souffrent.'],
            image: 'a leaf, a caterpillar, a bird and a fox linked by chain rings',
          },
          lecon: {
            titre: 'Le repas de la nature',
            cours: `Dans le jardin, une chenille grignote une salade. Un oiseau l’attrape. Un renard le guette. C’est une **chaîne alimentaire** !

## Lire une chaîne
La flèche veut dire « **est mangé par** ». On commence toujours par une plante.

% chaine salade → chenille → oiseau → renard

## Trois rôles
- Le **producteur** : la plante fabrique sa nourriture grâce au soleil.
- Les **consommateurs** : les animaux qui mangent.
- Les **décomposeurs** : champignons et vers qui nettoient la terre.

## Un équilibre fragile
Si les chenilles disparaissent, les oiseaux ont faim. Et les salades poussent trop !

!> Ne lis pas la flèche à l’envers : elle va du mangé vers le mangeur.

> Plante → herbivore → carnivore. Tout est lié.`,
          },
          questions: [
            ['Par quoi commence une chaîne alimentaire ?', ['une plante', 'un lion', 'un renard', 'un oiseau'], 0, 'Elle commence toujours par une plante.'],
            ['Que veut dire la flèche dans une chaîne ?', ['est mangé par', 'est ami avec', 'court après', 'vit dans'], 0, 'La flèche va du mangé vers le mangeur.'],
            ['Dans cette chaîne, qui mange la chenille ?\n% chaine salade → chenille → oiseau → renard', ['l’oiseau', 'la salade', 'le renard', 'personne'], 0, 'La flèche va de la chenille à l’oiseau.'],
            ['Une plante est un producteur.', ['Vrai', 'Faux'], 0, 'Oui ! Elle fabrique sa nourriture avec la lumière.'],
            ['Qui mange le lapin ?', ['le renard', 'l’herbe', 'l’abeille', 'la vache'], 0, 'Le renard est un carnivore.'],
            ['Le lion est un producteur.', ['Vrai', 'Faux'], 1, 'Non, le lion est un consommateur : il mange.'],
            ['Les chenilles disparaissent. Que se passe-t-il ?', ['les oiseaux ont faim', 'les oiseaux grossissent', 'rien', 'les renards volent'], 0, 'Les oiseaux n’ont plus leur repas.'],
            ['À quoi servent les vers de terre ?', ['à décomposer les déchets', 'à chasser les lions', 'à produire du lait', 'à colorer l’eau'], 0, 'Ils transforment les déchets en bonne terre.'],
            ['Complète : herbe → sauterelle → ___', ['grenouille', 'herbe', 'vache', 'pomme'], 0, 'La grenouille mange la sauterelle.', 'ce2-chaine-sauterelle'],
            ['Les humains font partie de chaînes alimentaires.', ['Vrai', 'Faux'], 0, 'Oui ! On mange des plantes et des animaux.'],
            ['Si on tue tous les renards, les lapins…', ['deviennent trop nombreux', 'disparaissent', 'changent de couleur', 'deviennent des renards'], 0, 'Plus personne ne les mange : ils se multiplient.'],
            ['Dans « algue → poisson → phoque », le poisson…', ['mange l’algue', 'mange le phoque', 'est une plante', 'n’est mangé par personne'], 0, 'L’algue est mangée par le poisson.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Prendre soin de sa santé',
          axe: 'Le corps',
          fiche: {
            accroche: 'Dormir, bouger, se laver, bien manger.',
            retenir: ['Dormir environ 10 heures par nuit.', 'Se laver les mains chasse les microbes.', 'Bouger une heure par jour, limiter les écrans.'],
            image: 'a moon-shaped pillow, an apple and a toothbrush together',
          },
          lecon: {
            titre: 'Mon corps, j’en prends soin',
            cours: `Adam a joué sur la tablette jusqu’à minuit. Le lendemain, il bâille, il est grognon, il a mal à la tête. Pourquoi ?

## Le sommeil
À ton âge, il faut dormir **environ 10 heures**. Le sommeil **répare** le corps et range les souvenirs.

## Les microbes
Les **microbes** sont invisibles. Ils donnent le rhume. On se **lave les mains** avec du savon, on tousse dans son coude, on **se vaccine**.

## Bouger, limiter les écrans
Il faut **bouger une heure** par jour. Trop d’écran fatigue les yeux et empêche de dormir.

% diagramme Dormir=10 ; Bouger=1 ; Écran=1

En heures, une journée saine peut ressembler à cela.

!> Se coucher tard une seule fois fatigue déjà le lendemain.

> Dormir, bouger, bien manger, se laver : c’est prendre soin de soi.`,
          },
          questions: [
            ['Combien d’heures faut-il dormir à ton âge ?', ['environ 10', 'environ 5', 'environ 15', 'environ 2'], 0, 'Environ 10 heures chaque nuit.'],
            ['Que chasse le savon ?', ['les microbes', 'les rêves', 'les vitamines', 'l’air'], 0, 'Le savon enlève les microbes.'],
            ['On tousse dans son coude pour protéger les autres.', ['Vrai', 'Faux'], 0, 'Oui ! Cela retient les microbes.'],
            ['Qu’est-ce qui aide à bien dormir ?', ['éteindre les écrans', 'manger un bonbon', 'courir la nuit', 'boire du soda'], 0, 'L’écran retarde le sommeil.'],
            ['Les microbes sont visibles à l’œil nu.', ['Vrai', 'Faux'], 1, 'Non, il faut un microscope.'],
            ['Bouger une heure par jour, c’est…', ['bon pour la santé', 'inutile', 'dangereux', 'réservé aux adultes'], 0, 'Le corps a besoin de bouger.'],
            ['Lou dort 6 heures, il lui en faut 10. Il lui manque…', ['4 heures', '2 heures', '6 heures', '16 heures'], 0, '10 moins 6 font 4 heures.'],
            ['Pourquoi se vacciner ?', ['pour être protégé d’une maladie', 'pour être plus grand', 'pour mieux courir', 'pour dormir plus'], 0, 'Le vaccin apprend au corps à se défendre.'],
            ['Se coucher très tard n’a aucun effet le lendemain.', ['Vrai', 'Faux'], 1, 'Faux, on est fatigué et on apprend moins bien.'],
            ['Quelle activité fait travailler le cœur ?', ['la course', 'la lecture', 'le dessin', 'la sieste'], 0, 'Courir fait battre le cœur plus vite.'],
            ['Quand doit-on se laver les mains ?', ['avant de manger', 'après avoir lu', 'le dimanche seulement', 'avant de jouer dehors'], 0, 'Avant de manger et après les toilettes.'],
            ['Tom a un rhume. Que doit-il éviter ?', ['d’éternuer sur les autres', 'de boire de l’eau', 'de se laver les mains', 'de se reposer'], 0, 'Éternuer sur les autres répand les microbes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Fabriquer un objet',
          axe: 'Les objets',
          fiche: {
            accroche: 'Une idée, un dessin, un essai !',
            retenir: ['On part d’un besoin.', 'On dessine, on choisit le matériel, on fabrique.', 'On teste, puis on améliore.'],
            image: 'a paper plane with scissors, glue and a ruler',
          },
          lecon: {
            titre: 'Petit inventeur',
            cours: `Malo veut un bateau qui flotte avec trois billes dedans. Il essaie avec du papier… il coule ! Il recommence avec du liège. Il flotte !

## Les étapes
~ le besoin → le dessin → le matériel → la fabrication → le test

## Bien choisir
Pour un bateau, il faut une matière qui **flotte** et qui ne **prend pas l’eau**. Le liège, le plastique et le bois conviennent.

## Tester et améliorer
On essaie. Ça ne marche pas ? On **change une chose** à la fois : la forme, la taille, la matière.

% diagramme Papier=1 ; Plastique=6 ; Liège=8

Ici, chaque barre montre le nombre de billes portées.

!> Un échec n’est pas une honte : il apprend quoi changer.

> Besoin, dessin, matériel, fabrication, test.`,
          },
          questions: [
            ['Quelle est la première étape pour fabriquer un objet ?', ['trouver le besoin', 'tester l’objet', 'le peindre', 'l’améliorer'], 0, 'On commence par savoir à quoi il va servir.'],
            ['Quelle matière flotte ?', ['le liège', 'le caillou', 'le métal plein', 'le verre plein'], 0, 'Le liège est léger et flotte.'],
            ['On teste un objet après l’avoir fabriqué.', ['Vrai', 'Faux'], 0, 'Oui ! Pour voir s’il marche.'],
            ['Pourquoi dessiner l’objet avant ?', ['pour prévoir sa forme', 'pour le casser', 'pour le vendre', 'pour l’oublier'], 0, 'Le dessin aide à préparer.'],
            ['Un objet raté doit être jeté sans réfléchir.', ['Vrai', 'Faux'], 1, 'Non, on regarde pourquoi et on l’améliore.'],
            ['Quel bateau porte le plus de billes ?\n% diagramme Papier=1 ; Plastique=6 ; Liège=8', ['le liège', 'le papier', 'le plastique', 'aucun'], 0, 'La barre du liège est la plus haute : 8 billes.'],
            ['Son bateau coule. Pour comprendre pourquoi, Lina doit changer…', ['une chose à la fois', 'tout d’un coup', 'rien du tout', 'trois choses à la fois'], 0, 'Sinon, on ne sait pas ce qui a fait la différence.'],
            ['Pour un abri de pluie, quelle matière ?', ['une bâche en plastique', 'une feuille de papier', 'un drap en coton', 'une boîte en carton'], 0, 'L’eau ne doit pas passer.'],
            ['Combien de billes de plus porte le liège que le plastique ?\n% diagramme Papier=1 ; Plastique=6 ; Liège=8', ['2', '8', '6', '14'], 0, '8 moins 6 font 2.'],
            ['Un pont en papier plié est plus solide qu’un papier à plat.', ['Vrai', 'Faux'], 0, 'Oui ! Plier rend le papier plus rigide.'],
            ['Dans quel ordre fabrique-t-on un objet ?', ['dessin, fabrication, test', 'test, dessin, fabrication', 'fabrication, test, dessin', 'test, fabrication, dessin'], 0, 'On dessine, on fabrique, puis on teste.'],
            ['Inès veut une voiture qui roule loin. Que teste-t-elle ?', ['la taille des roues', 'la couleur des portes', 'le nom de la voiture', 'le dessin du capot'], 0, 'Les roues changent la distance parcourue.'],
          ],
        },
      ],
    },
  ],
}
