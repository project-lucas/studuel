// GÉOGRAPHIE — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-geographie`, classe « L2 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-geographie',
  nom: 'Géographie',

  titreMigration: 'GÉOGRAPHIE L2 HISTOIRE — VILLES ET MÉTROPOLISATION, MONDIALISATION, ESPACES RURAUX, RISQUES ET ENVIRONNEMENT (4 chapitres)',

  motif: `Contenu de la matière hist-geographie de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Quatre chapitres : les villes et la métropolisation ; la mondialisation ; les espaces ruraux ;
les risques et l’environnement. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les villes et la métropolisation',
          axe: 'Géographie — 2e année',
          lecon: {
            titre: 'Urbanisation du monde et concentration métropolitaine',
            cours: `Depuis 2007, plus de la moitié de la population mondiale vit en ville : selon l’ONU, la part des urbains est d’environ 55 % à la fin des années 2010 et continue de croître, surtout en Asie et en Afrique. Deux notions sont à distinguer : l’**urbanisation**, qui désigne l’augmentation de la part de la population vivant en ville et l’extension des espaces urbains, et la **métropolisation**, qui désigne la concentration, dans les plus grandes villes, des hommes, des richesses et des fonctions de commandement.

## Une urbanisation inégale
| Type de pays | Évolution | Exemples |
| Pays développés | Urbanisation ancienne, taux élevé, croissance lente ; étalement urbain | Europe, Amérique du Nord, Japon |
| Pays émergents | Croissance rapide, souvent liée à l’industrialisation | Chine, Inde, Brésil |
| Pays les moins avancés | Croissance rapide, souvent sans équipements suffisants | Afrique subsaharienne, Asie du Sud |

Une **mégapole** est une ville de plus de dix millions d’habitants (Tokyo, Delhi, Shanghai, São Paulo, Le Caire, Mexico). Beaucoup de villes du Sud ont une croissance qui dépasse la capacité d’aménagement : près d’un milliard de personnes vivent dans des **quartiers informels** ou bidonvilles, avec un accès limité à l’eau, à l’assainissement et aux services.

## La métropolisation
Les **métropoles** concentrent :
- des **fonctions de commandement** : sièges de grandes entreprises, services financiers et juridiques, médias ;
- des **activités supérieures** : universités, recherche, innovation, culture ;
- des **infrastructures de mobilité** : aéroports internationaux, gares à grande vitesse, ports.

La sociologue **Saskia Sassen** (*La ville globale*, 1991) a montré le rôle de New York, Londres et Tokyo comme centres de la finance mondiale. On parle de **villes mondiales** ou globales, classées en réseau (par exemple selon le classement du groupe GaWC). Leur poids repose moins sur leur taille que sur leurs connexions.

## Les dynamiques à l’intérieur de la ville
- **Étalement urbain** et **périurbanisation** : l’espace urbain s’étend sur des communes rurales, avec l’usage de la voiture, la maison individuelle, au prix de la consommation de terres agricoles.
- **Centralité** : le centre concentre commerces, services et emplois ; il peut être valorisé par la **gentrification** (terme forgé en 1964 par **Ruth Glass** à propos de Londres) : arrivée de ménages aisés dans des quartiers populaires, avec hausse des loyers et départ d’une partie des habitants.
- **Ségrégation socio-spatiale** : séparation des groupes selon le revenu, l’origine, la composition sociale (quartiers fermés, quartiers de grands ensembles).
- **Fragmentation** : les parties de la ville fonctionnent de manière séparée.

## Le cas français
L’urbanisation française est ancienne. L’**aire urbaine** est une notion de l’Insee qui mesure l’influence d’un pôle sur son territoire par les déplacements domicile-travail. La loi **MAPTAM** (2014) crée le statut de **métropole**, tandis que la **Métropole du Grand Paris** est instituée en 2016. Paris, au poids exceptionnel, domine un réseau urbain où les autres villes (Lyon, Marseille, Toulouse, Lille, Bordeaux) ont une taille bien inférieure : on parle de **macrocéphalie**.

## Gouverner et rendre durable
La ville est un enjeu de gouvernance : transports, logement, énergie, déchets, risques. Les politiques de **ville durable** visent à limiter l’étalement, à développer les transports collectifs, la nature en ville, la mixité sociale. L’écart entre le territoire institutionnel et la réalité vécue est une difficulté permanente.

## Débats
Le géographe **Christophe Guilluy** (*La France périphérique*, 2014) oppose les métropoles gagnantes à des territoires périphériques fragilisés ; sa thèse est vivement discutée par d’autres géographes qui relèvent la diversité des situations et la pauvreté présente aussi dans les métropoles. Le **modèle** des métropoles comme moteurs de croissance est également débattu.

> La métropolisation est une concentration de fonctions et de pouvoirs, non une simple croissance de la population.

!> L’erreur classique : confondre urbanisation et métropolisation, ou croire qu’une ville est « mondiale » parce qu’elle est grande. C’est la connexion qui compte.

## Cas pratique
*Sujet.* « Le Grand Paris : une métropole en construction. »

*Analyse.* La loi de 2010 relative au Grand Paris lance un projet de métro automatique d’environ 200 kilomètres reliant les banlieues entre elles, le Grand Paris Express, pour mieux connecter les pôles d’emplois et les quartiers de banlieue. La Métropole du Grand Paris (2016) crée un cadre institutionnel, mais ses compétences restent limitées. Le projet cherche à réduire les inégalités de desserte, mais il peut aussi renchérir le foncier autour des gares.

*Conclusion.* Le Grand Paris illustre les enjeux de la métropolisation : renforcer l’attractivité mondiale tout en réduisant les fractures internes.`,
          },
          questions: [
            ['Depuis quelle année plus de la moitié des humains vit-elle en ville ?', ['2007', '1950', '1989', '2020'], 0, 'Le basculement est situé en 2007 par l’ONU.'],
            ['Qu’est-ce que la métropolisation ?', ['La concentration de fonctions de commandement et de richesses dans les grandes villes', 'La simple croissance de la population urbaine', 'Le retour à la campagne', 'La création des villages'], 0, 'Elle se distingue de l’urbanisation.'],
            ['Quel seuil définit une mégapole ?', ['Plus de 10 millions d’habitants', 'Plus de 100 000 habitants', 'Plus de 1 million d’habitants', 'Plus de 50 millions d’habitants'], 0, 'Tokyo, Delhi ou Shanghai en sont des exemples.'],
            ['Qui a popularisé la notion de ville globale en 1991 ?', ['Saskia Sassen', 'Ruth Glass', 'Christophe Guilluy', 'Jacques Lévy'], 0, 'Elle étudie New York, Londres et Tokyo.'],
            ['Que désigne l’étalement urbain ?', ['L’extension de la ville sur des espaces ruraux', 'La concentration dans le centre', 'La disparition des banlieues', 'L’exode urbain'], 0, 'Il consomme des terres agricoles et dépend de la voiture.'],
            ['Que désigne la gentrification ?', ['L’arrivée de ménages aisés dans des quartiers populaires', 'La construction de grands ensembles', 'L’abandon des centres-villes', 'La suppression des loyers'], 0, 'Le terme est forgé par Ruth Glass en 1964.'],
            ['Que désigne la ségrégation socio-spatiale ?', ['La séparation des groupes sociaux dans l’espace', 'La séparation des pouvoirs', 'La division des États', 'La séparation des cultures agricoles'], 0, 'Elle se lit dans la répartition résidentielle.'],
            ['Quelle loi de 2014 crée le statut de métropole ?', ['La loi MAPTAM', 'La loi Barnier', 'La loi Littoral', 'La loi Veil'], 0, 'Elle précise le rôle des métropoles françaises.'],
            ['Que signifie la macrocéphalie du réseau urbain français ?', ['Paris domine nettement les autres villes', 'Toutes les villes ont la même taille', 'Lyon est la capitale', 'Il n’y a qu’une ville'], 0, 'Paris a un poids bien supérieur aux autres villes.'],
            ['Quel projet est lancé à la suite de la loi de 2010 sur le Grand Paris ?', ['Le Grand Paris Express', 'Le TGV Est', 'Le RER A', 'Le tramway de Nantes'], 0, 'Il vise à relier les banlieues par un métro automatique.'],
            ['Qui oppose métropoles gagnantes et France périphérique ?', ['Christophe Guilluy', 'Saskia Sassen', 'Ruth Glass', 'Paul Vidal de La Blache'], 0, 'Sa thèse est largement débattue.'],
            ['Pourquoi une ville de grande taille n’est-elle pas forcément une ville mondiale ?', ['La notion repose sur la connexion et les fonctions, non sur la taille', 'Les villes mondiales sont toutes petites', 'Il faut être capitale', 'Il faut être sur la côte'], 0, 'Ce sont les réseaux et fonctions de commandement qui comptent.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La mondialisation',
          axe: 'Géographie — 2e année',
          lecon: {
            titre: 'Flux, acteurs, territoires : une mondialisation inégale',
            cours: `La **mondialisation** est le processus d’intensification des échanges et d’intégration des économies, des sociétés et des cultures à l’échelle de la planète. Elle n’est pas nouvelle : **Fernand Braudel** et **Immanuel Wallerstein** parlent d’**économie-monde** pour des ensembles d’échanges déjà anciens. Mais elle s’accélère à partir des années 1980, avec la libéralisation du commerce, les progrès des transports et de l’information.

## Les moteurs de l’accélération
- **Politiques** : le **GATT** (1947) puis l’**OMC** (1995) abaissent les droits de douane ; la chute du bloc soviétique ouvre de nouveaux marchés ; la Chine s’ouvre à partir de 1978-1980 (zones économiques spéciales comme **Shenzhen**, 1980) et adhère à l’OMC en **2001**.
- **Techniques** : la **conteneurisation** (généralisée à partir des années 1960, après les premiers essais de Malcolm McLean en 1956) réduit les coûts du transport maritime ; Internet et les télécommunications font circuler l’information.
- **Économiques** : les **firmes transnationales** organisent leur production à l’échelle du monde.

## Les flux
| Flux | Exemples |
| Marchandises | Biens manufacturés, matières premières, hydrocarbures |
| Capitaux | Investissements directs à l’étranger, marchés financiers |
| Information et services | Données, finance, services informatiques |
| Personnes | Migrations, tourisme, étudiants |

Les grandes routes maritimes passent par des **détroits** et **canaux** stratégiques : Malacca, Suez (1869), Panama (1914, élargi en 2016), Ormuz. Les **ports** (Shanghai, Singapour, Rotterdam) sont les nœuds de ce commerce.

## L’organisation des espaces
- **Division internationale du travail** (DIT) : les étapes de production sont réparties selon les coûts et les compétences. Une **chaîne de valeur mondiale** relie, par exemple, la conception (pays développés), l’assemblage (Asie) et la vente.
- **Le centre et les périphéries** : la **Triade** (Amérique du Nord, Europe, Asie orientale-Japon), longtemps dominante, voit monter des **pays émergents** (le sigle BRIC est forgé en 2001 par l’économiste Jim O’Neill et devient BRICS avec l’Afrique du Sud en 2010). La Chine devient atelier du monde puis puissance technologique.
- **Les marges** : les **pays les moins avancés** restent souvent à l’écart des flux ou y participent par l’exportation de matières premières.
- **Les métropoles** et les **zones franches** forment les lieux de la mondialisation.

## Une mondialisation contestée
Les gains sont réels : croissance, baisse de la pauvreté extrême dans plusieurs pays d’Asie, diffusion de technologies. Mais les inégalités se creusent à l’intérieur de nombreux pays, les conditions de travail sont critiquées, les dégâts environnementaux sont importants. Le mouvement **altermondialiste** s’exprime à **Seattle** (1999) puis au **Forum social mondial** de Porto Alegre (2001). La crise financière de 2008, la pandémie de 2020, les tensions commerciales et les guerres montrent la fragilité des chaînes de production et nourrissent le débat sur la **relocalisation** et la « démondialisation ».

## Débats
Pour **Thomas Friedman** (*La Terre est plate*, 2005), la mondialisation uniformise les conditions de concurrence. Les géographes soulignent plutôt qu’elle crée des **hiérarchies** : inégalités entre territoires, concentration dans quelques lieux. D’autres débattent de l’idée d’une uniformisation culturelle : les circulations produisent aussi des métissages et des résistances.

> La mondialisation relie les lieux mais ne les rend pas semblables : elle accentue leurs différences de position.

!> L’erreur classique : croire que la mondialisation est uniforme et récente, ou que tous les pays en profitent de la même façon.

## Cas pratique
*Sujet.* « La fabrication d’un smartphone : une chaîne de valeur mondiale. »

*Analyse.* L’appareil est conçu aux États-Unis ou en Asie par la firme qui en détient la marque ; ses composants viennent de plusieurs pays ; il est assemblé en Chine ou ailleurs en Asie, expédié par conteneurs, vendu partout. La valeur se concentre pour une grande part dans la conception, la marque, la logistique, moins dans l’assemblage.

*Conclusion.* Cet exemple illustre la fragmentation de la production et la division internationale du travail ; il montre aussi la dépendance de l’économie mondiale à quelques lieux et à quelques détroits.`,
          },
          questions: [
            ['Qui a parlé d’économie-monde pour décrire des ensembles d’échanges anciens ?', ['Braudel et Wallerstein', 'Sassen et Glass', 'Friedman et Guilluy', 'Ricardo et Smith'], 0, 'Le concept concerne les échanges bien avant le XXe siècle.'],
            ['Quelle organisation remplace le GATT en 1995 ?', ['L’OMC', 'L’ONU', 'Le FMI', 'L’OTAN'], 0, 'L’Organisation mondiale du commerce.'],
            ['En quelle année la Chine adhère-t-elle à l’OMC ?', ['2001', '1978', '1949', '2015'], 0, 'Cette adhésion renforce son rôle d’atelier du monde.'],
            ['Quelle innovation réduit fortement les coûts du transport maritime ?', ['Le conteneur', 'Le moteur à vapeur', 'La voile', 'La caravelle'], 0, 'La conteneurisation se généralise à partir des années 1960.'],
            ['Quel canal est ouvert en 1869 ?', ['Suez', 'Panama', 'Kiel', 'Corinthe'], 0, 'Il relie la Méditerranée à la mer Rouge.'],
            ['Que désigne la DIT ?', ['La division internationale du travail', 'La direction internationale des transports', 'La dette internationale totale', 'La distribution des imports'], 0, 'Elle répartit les étapes de production entre pays.'],
            ['Que regroupe la Triade ?', ['Amérique du Nord, Europe, Asie orientale-Japon', 'Chine, Inde, Brésil', 'Afrique, Amérique latine, Asie du Sud', 'Russie, Chine, États-Unis'], 0, 'C’est le cœur historique de la mondialisation.'],
            ['Quel sigle désignant de grands pays émergents est forgé en 2001 ?', ['BRIC', 'OPEP', 'ASEAN', 'ALENA'], 0, 'Il est créé par Jim O’Neill ; l’Afrique du Sud s’y ajoute en 2010 (BRICS).'],
            ['Quel événement de 1999 marque l’essor de l’altermondialisme ?', ['Les manifestations de Seattle', 'La création de l’OMC', 'La chute du Mur', 'La conférence de Kyoto'], 0, 'Les manifestations ont lieu à l’occasion d’un sommet de l’OMC.'],
            ['Où se tient le premier Forum social mondial en 2001 ?', ['Porto Alegre', 'Davos', 'Genève', 'Rio'], 0, 'Il se pose en contrepoint du Forum de Davos.'],
            ['Que souligne le géographe sur la mondialisation ?', ['Elle crée des hiérarchies entre lieux', 'Elle rend tous les lieux identiques', 'Elle n’a pas de conséquence spatiale', 'Elle est née en 2000'], 0, 'Elle concentre la richesse dans certains territoires.'],
            ['Que montre l’exemple du smartphone ?', ['La fragmentation de la production à l’échelle mondiale', 'La fabrication locale de tout le produit', 'La disparition des conteneurs', 'La fin de la division du travail'], 0, 'Conception, composants, assemblage et vente sont dispersés.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les espaces ruraux',
          axe: 'Géographie — 2e année',
          lecon: {
            titre: 'Mutations des campagnes : agriculture, résidence, aménagement',
            cours: `Les **espaces ruraux** sont définis par une densité et une taille de population faibles, une part importante de l’espace agricole, forestier ou naturel. En France, l’Insee et Eurostat les définissent par la densité des communes (grille communale de densité) ; la frontière avec l’urbain est de plus en plus floue. Le rural n’est plus synonyme d’agricole : l’agriculture occupe une faible part des actifs (autour de 3 % de l’emploi), alors que l’espace rural accueille résidents, tourisme, industries et services.

## De la société paysanne à l’agriculture productiviste
- **XIXe-XXe siècles** : exode rural, déclin de la population agricole, spécialisation des régions.
- **Après 1945** : modernisation (tracteurs, engrais, pesticides), remembrement des parcelles, mécanisation et spécialisation. La **Politique agricole commune (PAC)**, créée en 1962, soutient les prix et les revenus, assure l’autosuffisance alimentaire européenne, puis entraîne des surproductions.
- **Conséquences** : baisse du nombre d’exploitations (moins de 400 000 en 2020), agrandissement, concentration, hausse de la productivité, mais atteintes environnementales (pollution des eaux, perte de biodiversité, arasement des haies).

## Paysages et systèmes agricoles
| Paysage | Caractères | Exemple |
| **Openfield** | Grandes parcelles ouvertes, céréales, peu de haies | Beauce, Bassin parisien |
| **Bocage** | Parcelles closes par des haies, élevage | Ouest, Normandie, Bretagne |
| **Agriculture méditerranéenne** | Vigne, oliviers, maraîchage, irrigation | Languedoc, Provence |

Le **remembrement** (loi de 1941, généralisé après 1960) a transformé de nombreux bocages en champs ouverts.

## Un monde rural recomposé
- **Périurbanisation** : autour des villes, les campagnes accueillent des actifs travaillant en ville, ce qui crée un espace dit **périurbain** ou **rurbain**.
- **Néo-ruraux** : des citadins s’installent à la campagne pour la qualité de vie, parfois favorisés par le télétravail.
- **Tourisme** et **résidences secondaires** : développement du tourisme vert, des gîtes, du patrimoine.
- **Espaces fragiles** : dans certains territoires de faible densité, souvent appelés « **diagonale du vide** » (formule discutée), le vieillissement, la fermeture de services (écoles, commerces, médecins) et la déprise agricole posent problème.

## Les politiques d’aménagement
L’aménagement rural articule plusieurs échelles : PAC, programmes européens comme **LEADER** (depuis 1991) pour le développement local, politiques nationales et régionales (parcs naturels régionaux, maisons de services). On promeut la **multifonctionnalité** (produire, protéger, accueillir), les **signes de qualité** (AOC, devenue AOP au niveau européen), l’**agriculture biologique** et les **circuits courts**.

## Les espaces ruraux du Sud
Dans de nombreux pays du Sud, l’agriculture occupe encore une part élevée de la population. On y distingue une **agriculture vivrière** de petites exploitations, et une **agriculture d’exportation** à grande échelle (soja au Brésil, huile de palme en Asie du Sud-Est). Ces espaces connaissent l’exode rural, l’**accaparement de terres** par des investisseurs, des tensions foncières et environnementales.

## Débats
Les géographes discutent des notions de **ruralité** et de **rural** : s’agit-il d’un espace distinct, d’un mode de vie, d’une catégorie administrative, d’une représentation ? L’opposition entre ville et campagne est remise en cause par la mobilité des habitants et l’imbrication des usages. La question de l’agriculture durable, entre rendement, revenu des agriculteurs et protection de l’environnement, fait l’objet de vifs débats politiques.

> Le rural d’aujourd’hui est un espace recomposé, de moins en moins agricole, de plus en plus résidentiel et productif à la fois.

!> L’erreur classique : identifier rural et agricole, ou croire que les campagnes sont en déclin partout. Certaines connaissent un regain démographique, d’autres un recul.

## Cas pratique
*Sujet.* « Deux paysages agricoles français : la Beauce et le bocage breton. »

*Analyse.* La Beauce est un paysage d’**openfield** : grandes exploitations céréalières, mécanisées, tournées vers l’exportation et l’agro-industrie. La Bretagne associe un bocage hérité et un élevage intensif (porcs, volailles) très productif, mais source de pollutions, dont les proliférations d’algues vertes sur le littoral. Les deux régions illustrent une agriculture performante mais coûteuse pour l’environnement.

*Conclusion.* Les systèmes agricoles résultent de choix historiques et de politiques publiques ; la transition écologique pose aujourd’hui la question de leur évolution.`,
          },
          questions: [
            ['Quelle part de l’emploi français l’agriculture représente-t-elle environ ?', ['Autour de 3 %', 'Environ 50 %', 'Environ 25 %', 'Environ 80 %'], 0, 'L’agriculture n’occupe plus qu’une faible part des actifs.'],
            ['Quelle politique européenne est créée en 1962 ?', ['La PAC', 'La PESC', 'Schengen', 'L’euro'], 0, 'La Politique agricole commune.'],
            ['Que désigne le remembrement ?', ['Le regroupement de parcelles agricoles', 'La division des fermes', 'Le retour des paysans', 'L’irrigation'], 0, 'Il transforme de nombreux bocages en champs plus vastes.'],
            ['Quel paysage associe grandes parcelles ouvertes et céréales ?', ['L’openfield', 'Le bocage', 'La terrasse', 'La garrigue'], 0, 'La Beauce en est l’exemple type.'],
            ['Quel paysage est caractérisé par des haies et de l’élevage ?', ['Le bocage', 'L’openfield', 'La rizière', 'La steppe'], 0, 'On le trouve dans l’Ouest de la France.'],
            ['Que désigne la périurbanisation ?', ['L’extension des espaces urbains vers les campagnes proches', 'La disparition des villes', 'Le retour à la ferme', 'La création des banlieues du XIXe siècle'], 0, 'Elle concerne des actifs vivant en campagne et travaillant en ville.'],
            ['Qui sont les néo-ruraux ?', ['Des citadins qui s’installent à la campagne', 'Des agriculteurs étrangers', 'Des ouvriers d’usine', 'Des touristes de passage'], 0, 'Ils recherchent un autre cadre de vie.'],
            ['Quel programme européen soutient le développement local rural depuis 1991 ?', ['LEADER', 'Erasmus', 'Galileo', 'Schengen'], 0, 'Il finance des projets de territoire.'],
            ['Que signifie la multifonctionnalité de l’espace rural ?', ['Il produit, accueille et protège à la fois', 'Il ne sert qu’à produire', 'Il est inhabité', 'Il est urbanisé'], 0, 'Les campagnes ont des fonctions variées.'],
            ['Quelle agriculture est tournée vers l’exportation à grande échelle dans les pays du Sud ?', ['Le soja ou l’huile de palme', 'La polyculture vivrière familiale', 'Le jardinage urbain', 'Le nomadisme pastoral'], 0, 'Elle est portée par de grands investisseurs.'],
            ['Pourquoi le rural ne se réduit-il pas à l’agricole ?', ['Les campagnes accueillent résidents, tourisme, industries et services', 'L’agriculture a disparu', 'Les campagnes sont toutes urbanisées', 'Seuls les agriculteurs y vivent'], 0, 'La population agricole est devenue minoritaire.'],
            ['Quelle conséquence environnementale est associée à l’élevage intensif breton ?', ['Des proliférations d’algues vertes', 'La désertification', 'Un tremblement de terre', 'La fonte des glaciers'], 0, 'Les excès d’azote d’origine agricole nourrissent ces algues.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les risques et l’environnement',
          axe: 'Géographie — 2e année',
          lecon: {
            titre: 'Aléas, vulnérabilités, développement durable et changement climatique',
            cours: `Un **risque** est la possibilité qu’un **aléa** (phénomène dangereux) affecte des **enjeux** (personnes, biens, activités) plus ou moins **vulnérables**. On le formule souvent : risque = aléa × vulnérabilité. Une **catastrophe** est la réalisation d’un risque avec des conséquences graves. Un même aléa peut produire des effets très différents selon la vulnérabilité des sociétés.

## Les types de risques
| Type | Exemples |
| **Naturels** | Séismes, éruptions volcaniques, tsunamis, cyclones, inondations, sécheresses |
| **Technologiques** | Accidents industriels et nucléaires : **Seveso** (1976), **Bhopal** (1984), **Tchernobyl** (1986), **AZF** à Toulouse (2001), **Fukushima** (2011), Lubrizol à Rouen (2019) |
| **Sanitaires** | Pandémies, épidémies |
| **Environnementaux** | Pollutions, perte de biodiversité, changement climatique |

La frontière est parfois floue : une catastrophe naturelle peut déclencher un accident technologique (Fukushima, après le séisme et le tsunami du 11 mars 2011).

## Inégalités face aux risques
Deux séismes de 2010 illustrent le rôle de la vulnérabilité : celui d’**Haïti** (12 janvier, magnitude 7) fait au moins plusieurs dizaines de milliers de morts (les estimations varient fortement), tandis que celui du **Chili** (27 février, magnitude 8,8), bien plus puissant, fait beaucoup moins de victimes grâce à des normes de construction et à une meilleure préparation. Le **tsunami de 2004** dans l’océan Indien (26 décembre) fait environ 230 000 morts. Les pays pauvres sont plus exposés par la précarité de l’habitat, la faiblesse des services de secours, la dépendance à l’agriculture.

## Gérer les risques
Les politiques s’organisent autour de quatre volets : **prévision** (surveillance), **prévention** (limiter l’aménagement en zone exposée), **protection** (digues, normes parasismiques) et **gestion de crise** (secours, aide). En France, le régime d’indemnisation des **catastrophes naturelles** date de 1982 ; la loi **Barnier** (1995) crée les **plans de prévention des risques** (PPR). Le **principe de précaution** figure dans la Charte de l’environnement (2004-2005). La notion de **résilience**, capacité d’une société à absorber un choc et à se reconstruire, est de plus en plus employée.

## Le développement durable
La notion est popularisée par le **rapport Brundtland** (1987) : un développement qui répond aux besoins du présent sans compromettre ceux des générations futures. Le **sommet de la Terre de Rio** (1992) en fait un objectif international. Il associe trois piliers : économique, social et environnemental. Les **objectifs de développement durable** de l’ONU sont adoptés en 2015.

## Le changement climatique
Le **GIEC**, créé en 1988, rassemble les travaux scientifiques sur le climat. Il conclut que le réchauffement actuel, de l’ordre de **1,1 °C** par rapport à l’ère préindustrielle, est d’origine humaine, lié surtout aux émissions de gaz à effet de serre. Les conséquences : élévation du niveau des mers, fonte des glaciers, événements extrêmes plus fréquents, pressions sur l’eau et l’agriculture. Les négociations internationales ont produit le **protocole de Kyoto** (1997, en vigueur en 2005) puis l’**accord de Paris** (décembre 2015, COP21), qui vise à limiter le réchauffement nettement sous 2 °C et à poursuivre l’effort vers 1,5 °C, par des engagements nationaux volontaires. Le terme **Anthropocène**, proposé par Paul Crutzen en 2000, désigne une ère où l’humanité est devenue une force géologique ; sa définition est débattue.

## Débats
Les géographes discutent de la notion de **risque** comme construction sociale : les sociétés choisissent de s’exposer ou non. Ils discutent aussi de l’équité entre pays (responsabilité historique des émissions, vulnérabilité des pays pauvres) et des tensions entre croissance et limites écologiques.

> Une catastrophe n’est pas seulement « naturelle » : elle résulte de la rencontre entre un aléa et une société vulnérable.

!> L’erreur classique : parler de « catastrophe naturelle » comme si seule la nature était en cause, en oubliant l’exposition et la vulnérabilité choisies par les sociétés.

## Cas pratique
*Sujet.* « La tempête Xynthia (28 février 2010) : un risque, des vulnérabilités. »

*Analyse.* La tempête provoque une surcote marine combinée à de forts vents sur le littoral atlantique : des digues cèdent, plusieurs dizaines de personnes meurent, surtout en Vendée et en Charente-Maritime (La Faute-sur-Mer). L’aléa est amplifié par la construction de maisons en zones basses, par un entretien insuffisant des digues et par une faible culture du risque.

*Conclusion.* L’État définit ensuite des zones de dangers extrêmes et rachète des maisons, et renforce les plans de prévention. L’exemple montre le rôle de l’aménagement dans la fabrication du risque.`,
          },
          questions: [
            ['Comment définit-on un risque ?', ['La rencontre d’un aléa et d’enjeux vulnérables', 'Un événement naturel seul', 'Un accident industriel seul', 'Une prévision météo'], 0, 'On le résume par aléa multiplié par vulnérabilité.'],
            ['Quel accident nucléaire a lieu en 1986 ?', ['Tchernobyl', 'Fukushima', 'Three Mile Island', 'Bhopal'], 0, 'Tchernobyl se situe en Ukraine soviétique.'],
            ['Quel accident industriel de 2001 touche Toulouse ?', ['AZF', 'Seveso', 'Lubrizol', 'Bhopal'], 0, 'Une usine chimique explose le 21 septembre 2001.'],
            ['Quelle catastrophe de 2011 combine séisme, tsunami et accident nucléaire ?', ['Fukushima', 'Kobé', 'Sumatra', 'Katrina'], 0, 'Elle a lieu le 11 mars 2011 au Japon.'],
            ['Que montre la comparaison Haïti et Chili en 2010 ?', ['Le rôle de la vulnérabilité dans le bilan', 'L’égalité des sociétés devant les séismes', 'L’absence de normes au Chili', 'La même magnitude'], 0, 'Un séisme bien plus fort cause moins de victimes au Chili.'],
            ['Que crée la loi Barnier de 1995 ?', ['Les plans de prévention des risques', 'La Sécurité sociale', 'Les parcs nationaux', 'Le GIEC'], 0, 'Les PPR encadrent la construction en zone exposée.'],
            ['Que désigne la résilience ?', ['La capacité à absorber un choc et à se reconstruire', 'La prévision des séismes', 'L’interdiction de construire', 'L’arrêt de l’industrie'], 0, 'La notion est de plus en plus utilisée dans la gestion des risques.'],
            ['Quel rapport de 1987 popularise le développement durable ?', ['Le rapport Brundtland', 'Le rapport Meadows', 'Le rapport Stern', 'Le rapport Kyoto'], 0, 'Il définit un développement qui préserve les générations futures.'],
            ['Quand a lieu le sommet de la Terre de Rio ?', ['1992', '1972', '2015', '1987'], 0, 'Il fait du développement durable un objectif international.'],
            ['Quelle institution rassemble les travaux scientifiques sur le climat ?', ['Le GIEC', 'L’OMC', 'L’OTAN', 'L’OPEP'], 0, 'Il est créé en 1988.'],
            ['Quel accord de décembre 2015 vise à limiter le réchauffement nettement sous 2 °C ?', ['L’accord de Paris', 'Le protocole de Kyoto', 'Le traité de Rome', 'Le sommet de Rio'], 0, 'Il repose sur des engagements nationaux.'],
            ['Pourquoi la tempête Xynthia illustre-t-elle la construction sociale du risque ?', ['Des habitations avaient été bâties en zones basses et mal protégées', 'Elle a eu lieu en mer sans aucun habitant', 'Elle était imprévisible et sans lien avec l’aménagement', 'Elle a touché uniquement des déserts'], 0, 'L’aménagement et l’entretien des digues ont accru la vulnérabilité.'],
          ],
        },
      ],
    },
  ],
}


// Fait tourner la place de la bonne réponse (QCM à 4 options) pour qu’elle ne soit
// pas toujours au même rang. Recopiée telle quelle de sup-droit-civil-l1.mjs.
const melange = (module) => ({
  ...module,
  blocs: module.blocs.map((bloc) => ({
    ...bloc,
    chapitres: bloc.chapitres.map((ch, c) => ({
      ...ch,
      questions: ch.questions.map(([texte, options, bonne, explication, cle], j) => {
        if (options.length !== 4) return [texte, options, bonne, explication, cle].filter((x) => x !== undefined)
        const decalage = (j * 3 + c) % 4
        const tourne = options.map((_, i) => options[(i - decalage + 4) % 4])
        const q = [texte, tourne, (bonne + decalage) % 4, explication]
        if (cle !== undefined) q.push(cle)
        return q
      }),
    })),
  })),
})

export default melange(brut)
