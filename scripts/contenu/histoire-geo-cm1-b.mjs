// Histoire-Géo — CM1, lot B : la Géographie, se nourrir, inégalités, déplacements, Internet (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/histoire-geo-cm1-b.mjs

export default {
  slug: 'histoire-geo',
  nom: 'Histoire-Géo',

  titreMigration: 'HISTOIRE-GÉO CM1 (B)',

  motif: 'Le primaire, lot CM1 : se nourrir dans le monde, les inégalités, se déplacer, communiquer avec Internet.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 8,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Se nourrir dans le monde',
          axe: 'Géographie',
          fiche: {
            accroche: 'Du champ à l’assiette : comment le monde se nourrit.',
            retenir: [
              'On se nourrit grâce à l’agriculture, à l’élevage et à la pêche.',
              'Le blé, le riz et le maïs sont des céréales très cultivées.',
              'Dans le monde, certaines personnes n’ont pas assez à manger.',
            ],
            image: 'a wicker basket with bread, a carrot and an apple on a white background',
          },
          lecon: {
            titre: 'Du champ à l’assiette',
            cours: `À la cantine, Jade mange du riz avec du poisson et une pomme. Tout cela vient de loin, parfois de l’autre bout du monde. Comment les humains font-ils pour se nourrir ?

## Cultiver, élever, pêcher
Pour manger, on pratique trois activités.
- L’**agriculture** cultive la terre : blé, riz, maïs, légumes, fruits.
- L’**élevage** nourrit des animaux pour leur viande, leur lait ou leurs œufs.
- La **pêche** attrape des poissons.

% image vache ; poisson ; poule

## Les céréales
Les **céréales** sont la base de l’alimentation dans le monde : le blé sert à faire le pain, le riz pousse dans des rizières inondées, surtout en Asie, et le maïs est cultivé dans beaucoup de pays.

## Deux façons de cultiver
Dans l’agriculture **intensive**, de grandes fermes utilisent des machines pour produire beaucoup et vendre. Dans l’agriculture **vivrière**, une famille cultive pour se nourrir elle-même, avec des outils simples.

% carte monde-climats

## Une faim qui existe encore
Une sécheresse, une guerre ou la pauvreté empêchent encore des millions de personnes de manger à leur faim. Pourtant, une partie de la nourriture est gaspillée.

!> Il n’y a pas pénurie partout : certains pays jettent de la nourriture quand d’autres en manquent.

> On se nourrit grâce à l’agriculture, l’élevage et la pêche, mais tout le monde ne mange pas à sa faim.`,
          },
          questions: [
            ['Quelle céréale sert à faire le pain ?', ['Le blé', 'Le riz', 'Le maïs', 'L’avoine'], 0, 'Le blé est moulu en farine : c’est la céréale du pain.'],
            ['L’élevage consiste à nourrir des animaux pour leur viande, leur lait ou leurs œufs.', ['Vrai', 'Faux'], 0, 'C’est la définition de l’élevage.'],
            ['Quelle activité fournit des poissons ?', ['La pêche', 'L’élevage', 'La culture', 'La chasse'], 0, 'La pêche, en mer ou en rivière, fournit des poissons.'],
            ['Quel dessin montre un produit de la pêche ?\n% image poisson ; pain ; banane ; fraise', ['A', 'B', 'C', 'D'], 0, 'A est un poisson, attrapé par la pêche. Les autres viennent de l’agriculture.'],
            ['L’agriculture n’existe que dans les pays froids.', ['Vrai', 'Faux'], 1, 'On cultive partout dans le monde, dans des pays chauds comme dans des pays froids.'],
            ['Une agriculture qui nourrit surtout la famille du paysan est dite ___.', ['vivrière', 'intensive', 'industrielle', 'mécanique'], 0, 'Une agriculture vivrière sert d’abord à nourrir la famille qui cultive.', 'cm1-hg-nourrir-vivriere'],
            ['Une grande ferme avec des tracteurs produit beaucoup pour vendre. C’est une agriculture…', ['intensive', 'vivrière', 'familiale', 'naturelle'], 0, 'Des machines et de grandes surfaces : c’est de l’agriculture intensive.'],
            ['Une partie de la nourriture produite dans le monde est gaspillée.', ['Vrai', 'Faux'], 0, 'Beaucoup d’aliments sont jetés alors que d’autres personnes manquent de nourriture.'],
            ['Quelle situation peut provoquer la faim ?', ['Une longue sécheresse', 'Une récolte abondante', 'Un marché bien rempli', 'Une pluie régulière'], 0, 'Sans eau, les récoltes sont mauvaises : la nourriture manque.'],
            ['Quel animal donne du lait ?\n% image poule ; vache ; cochon ; canard', ['B', 'A', 'C', 'D'], 0, 'B est une vache. On élève des vaches pour leur lait.'],
            ['Les rizières sont des champs inondés où pousse le riz.', ['Vrai', 'Faux'], 0, 'Le riz a besoin de beaucoup d’eau : on le cultive dans des champs inondés.'],
            ['Que peux-tu faire pour limiter le gaspillage ?', ['Finir ton assiette et garder les restes', 'Jeter les fruits un peu abîmés', 'Acheter plus que nécessaire', 'Servir de très grosses portions'], 0, 'Manger ses restes évite de jeter de la nourriture.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les inégalités dans le monde',
          axe: 'Géographie',
          fiche: {
            accroche: 'Tout le monde n’a pas les mêmes chances de vivre bien.',
            retenir: [
              'Une inégalité est un écart de richesse ou de conditions de vie.',
              'L’eau potable, l’école et les soins ne sont pas accessibles à tous.',
              'Des États et des associations aident à réduire les inégalités.',
            ],
            image: 'a village water well with a bucket on a rope, on a white background',
          },
          lecon: {
            titre: 'Des vies très différentes',
            cours: `Lou ouvre le robinet : l’eau claire coule. Elle la boit sans y penser. Mais sur la planète, des enfants doivent marcher longtemps pour trouver de l’eau propre. Voilà une **inégalité**.

## Qu’est-ce qu’une inégalité ?
Une **inégalité** est un écart de richesse ou de conditions de vie entre des personnes ou des pays. On parle d’**égalité** quand tous ont les mêmes chances.

## Ce qui peut manquer
| Besoin | Quand il manque |
| l’eau potable | on risque de tomber malade |
| l’école | on apprend plus difficilement à lire |
| les soins | on est mal soigné |

Une **eau potable** est une eau qu’on peut boire sans danger. Sur 10 habitants de la planète, environ 3 n’ont pas d’eau potable sûre chez eux.

% diagramme Eau sûre=7 ; Pas d’eau sûre=3

## Dans chaque pays
Il y a des inégalités entre les pays, mais aussi dans un même pays : certains habitants vivent mieux que d’autres. Les ressources du monde ne sont pas réparties de la même façon.

## Réduire les inégalités
Des États et des associations agissent. Ils creusent des puits, construisent des écoles et des hôpitaux, envoient des médecins.

!> Les inégalités ne viennent pas des habitants eux-mêmes : elles dépendent des moyens et des conditions de vie.

> Tous les habitants de la planète n’ont pas les mêmes chances. On peut agir pour réduire ces inégalités.`,
          },
          questions: [
            ['Qu’est-ce qu’une inégalité ?', ['Un écart de richesse ou de conditions de vie', 'Une ressemblance entre deux régions', 'Une frontière naturelle entre pays', 'Un traité signé entre deux pays'], 0, 'Une inégalité est une différence de richesse ou de conditions de vie.'],
            ['Dans le monde, tous les habitants n’ont pas accès à l’eau potable.', ['Vrai', 'Faux'], 0, 'Encore beaucoup de personnes n’ont pas d’eau propre à boire.'],
            ['Qu’est-ce que l’eau potable ?', ['Une eau qu’on peut boire sans danger', 'Une eau salée comme celle de la mer', 'Une eau qui coule dans une rivière', 'Une eau chaude pour se laver'], 0, 'L’eau potable peut être bue sans risquer de tomber malade.'],
            ['Sur 10 personnes, combien n’ont pas d’eau potable sûre chez elles ?\n% diagramme Eau sûre=7 ; Pas d’eau sûre=3', ['3', '7', '10', '4'], 0, 'La petite barre monte à 3 : trois personnes sur dix.'],
            ['Les inégalités existent seulement entre les pays.', ['Vrai', 'Faux'], 1, 'Il y a aussi des inégalités entre habitants d’un même pays.'],
            ['Quand tous reçoivent les mêmes chances, on parle d’___.', ['égalité', 'inégalité', 'injustice', 'pauvreté'], 0, 'L’égalité signifie que tous ont les mêmes droits et les mêmes chances.', 'cm1-hg-inegalites-egalite'],
            ['Awa vit loin de toute école et n’a pas de transport. Quelle inégalité vit-elle ?', ['L’accès à l’école', 'L’accès à la mer', 'Le climat de sa région', 'La langue qu’elle parle'], 0, 'Awa n’a pas les mêmes chances d’aller à l’école que d’autres enfants.'],
            ['Des associations aident des populations qui manquent d’eau ou de soins.', ['Vrai', 'Faux'], 0, 'Elles creusent des puits, construisent des écoles et soignent des malades.'],
            ['Quelle action peut aider un village à avoir de l’eau propre ?', ['Creuser un puits propre', 'Bâtir une grande usine', 'Ouvrir un grand magasin', 'Tracer une nouvelle route'], 0, 'Un puits propre donne accès à de l’eau qu’on peut boire.'],
            ['Dans quel village y a-t-il le plus de puits ?\n% diagramme Nord=2 ; Centre=5 ; Sud=3', ['Au centre', 'Au nord', 'Au sud', 'Partout autant'], 0, 'La barre du centre est la plus haute : il y a 5 puits.'],
            ['Les ressources du monde sont réparties de façon égale entre tous les pays.', ['Vrai', 'Faux'], 1, 'Certains pays ont beaucoup de ressources, d’autres très peu.'],
            ['Lequel de ces services manque dans certaines régions pauvres ?', ['Les hôpitaux et les médecins', 'Les parcs de loisirs', 'Les salles de cinéma', 'Les grands restaurants'], 0, 'Dans certaines régions, il y a peu d’hôpitaux et de médecins pour soigner tout le monde.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Se déplacer',
          axe: 'Géographie',
          fiche: {
            accroche: 'Marcher, rouler, naviguer ou voler : bien choisir son trajet.',
            retenir: [
              'On se déplace à pied, à vélo, en bus, en train, en bateau ou en avion.',
              'Un transport en commun transporte beaucoup de personnes à la fois.',
              'La marche et le vélo ne polluent pas.',
            ],
            image: 'a small red train engine with three cars on a white background',
          },
          lecon: {
            titre: 'Choisir comment voyager',
            cours: `Le matin, Sami part à l’école à pied. Le week-end, il prend le train pour voir sa grand-mère. L’été dernier, il a pris l’avion pour traverser la mer. Il n’y a pas un seul moyen de se déplacer.

## Des déplacements de toutes les tailles
- Pour un trajet court, on marche ou on roule à **vélo**.
- Pour aller en ville, on prend le **bus**, le **tram** ou le **métro**.
- Pour un long trajet, on prend le **train** ou l’**avion**.
- Pour traverser la mer, on prend le **bateau** ou l’avion.

% image velo ; voiture ; bateau ; avion

## Transports en commun
Un **transport en commun** transporte beaucoup de personnes en même temps : le bus, le tram, le métro, le train. Il pollue moins par personne qu’une voiture seule.

## Les marchandises voyagent aussi
Les camions, les trains et les **cargos** transportent des marchandises. Les cargos chargent leurs conteneurs dans les **ports** et les déchargent dans d’autres ports, sur d’autres continents.

% carte monde-oceans

## Penser à l’environnement
Les moyens de transport n’ont pas tous le même effet sur la planète. La marche et le vélo ne polluent pas. Le train pollue peu par voyageur. La voiture avec une seule personne pollue davantage.

!> Aller vite n’est pas toujours le meilleur choix : pour un trajet court, la marche est la plus propre.

> On choisit son moyen de transport selon la distance, le temps et l’environnement.`,
          },
          questions: [
            ['Quel moyen de transport roule sur des rails ?', ['Le train', 'Le bus', 'Le camion', 'L’avion'], 0, 'Le train roule sur des rails. Le tram aussi.'],
            ['Le bus et le train sont des transports en commun.', ['Vrai', 'Faux'], 0, 'Ils transportent beaucoup de personnes en même temps.'],
            ['Que transporte surtout un cargo ?', ['Des marchandises dans des conteneurs', 'Des voyageurs seulement', 'Des avions de ligne', 'Des camions vides'], 0, 'Un cargo transporte des marchandises, rangées dans des conteneurs.'],
            ['Quel moyen de transport ne rejette aucune fumée ?\n% image velo ; avion ; voiture ; bateau', ['Le vélo', 'L’avion', 'La voiture', 'Le bateau'], 0, 'On pédale : le vélo ne pollue pas.'],
            ['Le train est un transport individuel.', ['Vrai', 'Faux'], 1, 'Le train est un transport en commun : il transporte beaucoup de voyageurs.'],
            ['Un transport utilisé par beaucoup de personnes à la fois est un transport en ___.', ['commun', 'privé', 'libre', 'direct'], 0, 'Un transport en commun transporte beaucoup de personnes en même temps.', 'cm1-hg-deplacer-commun'],
            ['Inès habite à 400 m de l’école. Quel déplacement pollue le moins ?', ['La marche', 'La voiture', 'Le scooter', 'Le bus'], 0, 'La marche ne pollue pas du tout, et 400 m, c’est très court.'],
            ['Les ports permettent de charger et de décharger les navires.', ['Vrai', 'Faux'], 0, 'Dans un port, les cargos chargent ou déchargent leurs marchandises.'],
            ['Quel est l’avantage d’un tram ?', ['Beaucoup de passagers, peu de pollution', 'Un seul passager, beaucoup de bruit', 'Beaucoup de fumée et de bruit', 'Il peut traverser l’océan'], 0, 'Le tram transporte beaucoup de personnes et pollue peu.'],
            ['Un cargo va d’Europe en Amérique. Quel océan traverse-t-il ?\n% carte monde-oceans', ['L’océan Atlantique', 'L’océan Pacifique', 'L’océan Indien', 'L’océan Arctique'], 0, 'L’océan Atlantique sépare l’Europe de l’Amérique.'],
            ['Pour aller loin, le vélo est aussi rapide que l’avion.', ['Vrai', 'Faux'], 1, 'L’avion va beaucoup plus vite que le vélo.'],
            ['Jade part à 300 km. Quel choix pollue le moins par voyageur ?', ['Le train', 'L’avion', 'La voiture seule', 'La moto'], 0, 'Le train pollue peu par voyageur. L’avion et la voiture seule polluent davantage.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Communiquer avec Internet',
          axe: 'Géographie',
          fiche: {
            accroche: 'Un message part de chez toi et fait le tour du monde.',
            retenir: [
              'Internet est un réseau mondial d’ordinateurs reliés entre eux.',
              'Les câbles sous les océans relient les continents.',
              'En ligne, on protège ses données et on vérifie ses sources.',
            ],
            image: 'a laptop with a small globe on its screen, on a white background',
          },
          lecon: {
            titre: 'Un message autour du monde',
            cours: `Yanis envoie un courriel à son cousin qui vit au Canada. Quelques secondes plus tard, le message est arrivé. Comment a-t-il traversé l’océan si vite ?

## Un réseau mondial
**Internet** est un réseau mondial d’ordinateurs reliés entre eux. Il fonctionne grâce à des câbles, des antennes et des satellites. Entre les continents, les messages voyagent surtout dans des câbles posés au fond des océans.
~ ton ordinateur → antenne ou câble → câble sous l’océan → ordinateur du cousin

## Des usages variés
Avec Internet, on envoie un **courriel**, on visite un **site web**, on cherche une information avec un **moteur de recherche**, on regarde une vidéo.

% frise 1969 = Premier message entre deux ordinateurs ; 1991 = Premier site web ; 2007 = Premier iPhone

## Rester prudent
En ligne, on protège ses données.
- On garde son mot de passe secret.
- On ne donne pas son adresse à un inconnu.
- On compare plusieurs sites sérieux avant de croire une information.
En cas de message méchant, on en parle à un adulte. Le **3018** est un numéro gratuit qui aide les enfants harcelés en ligne.

!> Une information trouvée sur Internet n’est pas toujours vraie : n’importe qui peut écrire n’importe quoi.

> Internet relie le monde entier : il faut s’en servir avec prudence et esprit critique.`,
          },
          questions: [
            ['Qu’est-ce qu’Internet ?', ['Un réseau mondial d’ordinateurs reliés', 'Un grand site de vidéos', 'Une application de messagerie', 'Un moteur de recherche'], 0, 'Internet relie des ordinateurs du monde entier.'],
            ['Un courriel est un message envoyé par Internet.', ['Vrai', 'Faux'], 0, 'Un courriel, ou e-mail, est un message envoyé par Internet.'],
            ['Que permet un moteur de recherche ?', ['Chercher des pages sur Internet', 'Envoyer un colis', 'Réparer un ordinateur', 'Écrire un livre'], 0, 'On tape des mots et le moteur de recherche trouve des pages sur Internet.'],
            ['Quel événement a lieu en 1991 ?\n% frise 1969 = Premier message entre deux ordinateurs ; 1991 = Premier site web ; 2007 = Premier iPhone', ['Le premier site web', 'Le premier iPhone', 'Le premier message', 'Le premier satellite'], 0, 'En 1991, le premier site web voit le jour.'],
            ['Internet fonctionne sans aucun câble ni antenne.', ['Vrai', 'Faux'], 1, 'Internet utilise des câbles, des antennes et des satellites.'],
            ['Les câbles qui relient les continents sont posés au fond des ___.', ['océans', 'déserts', 'montagnes', 'rivières'], 0, 'Des câbles posés au fond des océans relient les continents.', 'cm1-hg-internet-oceans'],
            ['Un inconnu te demande ton adresse en ligne. Que fais-tu ?', ['Je refuse et j’en parle à un adulte', 'Je donne mon adresse, il a l’air gentil', 'Je réponds avec mon nom seulement', 'Je lui envoie une photo de ma maison'], 0, 'On ne donne jamais son adresse à un inconnu et on en parle à un adulte.'],
            ['Toutes les informations trouvées sur Internet ne sont pas vraies.', ['Vrai', 'Faux'], 0, 'N’importe qui peut publier : il faut vérifier ce qu’on lit.'],
            ['Comment vérifier une information ?', ['La chercher sur plusieurs sites sérieux', 'Croire le premier site lu', 'Croire la page la plus colorée', 'Croire la page la plus partagée'], 0, 'On compare plusieurs sources sérieuses avant de croire une information.'],
            ['Combien d’années passent entre le premier site web et le premier iPhone ?\n% frise 1969 = Premier message entre deux ordinateurs ; 1991 = Premier site web ; 2007 = Premier iPhone', ['16 ans', '26 ans', '6 ans', '12 ans'], 0, '2007 − 1991 = 16 ans.'],
            ['Ton prénom est un bon mot de passe.', ['Vrai', 'Faux'], 1, 'Un prénom se devine facilement. Un bon mot de passe est long et secret.'],
            ['Un élève reçoit des messages méchants en ligne. Que doit-il faire ?', ['En parler à un adulte et ne pas répondre', 'Répondre par des insultes', 'Supprimer son compte sans rien dire', 'Envoyer le message à tous ses amis'], 0, 'On en parle à un adulte. Le 3018 est un numéro gratuit qui peut aider.'],
          ],
        },
      ],
    },
  ],
}
