// INDUSTRIE ET CULTURE DU SPORT — L1 SPORTBIZ (cursus Sport Business, ISG Paris).
// Matière `sb-industrie-culture-sport` (migration 622, lib/superieur/cursus.ts),
// classe « L1 sportbiz ». Les six chapitres suivent EXACTEMENT `programme.L1` de
// cursus.ts : un titre modifié là-bas doit l’être ici (le titre est la clé en base).
//
// Chaque chapitre : une leçon de niveau bachelor 1re année, close par un cas
// pratique (situation, analyse, recommandation), et 12 questions. Les chiffres
// sont arrondis et datés ; les cas pratiques sans source citée sont des mises en
// situation construites pour l’exercice.

const brut = {
  slug: 'sb-industrie-culture-sport',
  nom: 'Industrie et culture du sport',

  titreMigration: 'INDUSTRIE ET CULTURE DU SPORT L1 SPORTBIZ — HISTOIRE, ÉCONOMIE, MARQUES, CULTURE URBAINE, ÉVÉNEMENTIEL, PRODUIT (6 chapitres)',

  motif: `Contenu du bloc « Industrie et culture du sport » du cursus Sport Business
(classe « L1 sportbiz », migration 622 pour la matière).

Cette migration installe les 6 chapitres du bloc : histoire et culture sportives,
sociologie et économie du sport, panorama des marques, culture urbaine,
introduction à l’événementiel et Sport Product Management. Chaque chapitre : une
leçon rédigée au niveau bachelor, avec un cas pratique d’entreprise ou
d’organisation sportive, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Histoire et culture sportives',
          axe: 'Industrie et culture du sport — 1re année',
          lecon: {
            titre: 'Du jeu antique au sport spectacle',
            cours: `Comprendre l’industrie du sport commence par son histoire : les marques, les ligues et les événements d’aujourd’hui vendent autant un **patrimoine** et des émotions qu’une performance. Un professionnel du sport business doit savoir d’où viennent les codes qu’il exploite.

## Jeux anciens et sport moderne
Les sociétés anciennes connaissaient des jeux physiques : les **Jeux d’Olympie** en Grèce antique, les jeux de balle méso-américains, la soule au Moyen Âge en France. Mais le **sport moderne** naît en **Angleterre au XIXe siècle**, dans les *public schools* et les clubs. Il se distingue des jeux anciens par trois traits : des **règles écrites et uniformes**, des **institutions** (fédérations) qui les font respecter, et la **compétition mesurée** (records, classements).

| Jeu traditionnel | Sport moderne |
| Règles locales et orales | Règles écrites, identiques partout |
| Lié à une fête ou à un rite | Calendrier autonome de compétitions |
| Violence peu encadrée | Violence codifiée et arbitrée |
| Pas de record | Mesure, record, classement |

Le football illustre cette codification : la **Football Association**, fondée à Londres en **1863**, fixe des règles communes qui séparent le football du rugby.

## Coubertin et l’olympisme
Le Français **Pierre de Coubertin** réunit un congrès à la Sorbonne en **1894** : il fonde le **Comité international olympique (CIO)**. Les premiers Jeux modernes ont lieu à **Athènes en 1896**. Coubertin défend l’**amateurisme** et l’idée d’un sport éducatif. Les femmes entrent aux Jeux dès **Paris 1900**, mais il faudra plus d’un siècle pour que **Paris 2024** affiche autant de places pour les athlètes femmes que pour les hommes.

@ 1863 — Fondation de la Football Association à Londres
@ 1894 — Création du CIO à la Sorbonne
@ 1896 — Premiers Jeux olympiques modernes à Athènes
@ 1903 — Premier Tour de France, lancé par le journal L’Auto
@ 1904 — Fondation de la FIFA à Paris
@ 1930 — Première Coupe du monde de football en Uruguay
@ 2024 — Jeux de Paris, première édition à parité d’athlètes

## De l’amateurisme au sport spectacle
Au XXe siècle, le sport devient un **spectacle de masse** grâce à la presse, puis à la radio et à la télévision. Le Tour de France a été créé pour **vendre un journal** : dès l’origine, sport et médias sont liés. L’amateurisme recule : les Jeux s’ouvrent progressivement aux professionnels, et la **Dream Team** américaine de basket, avec les joueurs NBA à **Barcelone en 1992**, en est le symbole.

> Le sport moderne est né avec ses médias : sans journaux, radio puis télévision, il n’y aurait pas d’industrie du sport.

## La culture sportive : identité et appartenance
Le sport produit de la **culture** : des rites (hymnes, chants de tribune), des lieux mythiques (Wembley, le Central de Roland-Garros), des récits et des héros. Il fabrique de l’**identité collective** : un club incarne une ville, une sélection une nation. Pour une organisation, cette culture est un actif : c’est elle qui fidélise les supporters au-delà des résultats.

!> Croire que le sport moderne est la simple continuation des Jeux antiques : les Jeux de 1896 empruntent un nom et un symbole à la Grèce, mais leurs règles, leurs fédérations et leur logique de record viennent du sport anglais du XIXe siècle.

## Cas pratique
**Situation.** Un club de football professionnel français, fondé il y a plus d’un siècle, voit sa fréquentation baisser après plusieurs saisons moyennes. Le directeur marketing propose de tout miser sur le recrutement d’une star pour relancer l’intérêt.

**Analyse.** Une star attire ponctuellement, mais son départ fait retomber l’intérêt. Le club possède un actif plus durable : son **histoire**. Ses titres anciens, ses maillots d’époque et ses joueurs emblématiques forment un récit que les supporters partagent et transmettent. Les marques exploitent déjà ce ressort avec les maillots *rétro* et les rééditions de modèles anciens.

**Recommandation.** Construire une stratégie **patrimoniale** : maillot commémoratif, espace musée au stade, contenus vidéo sur les grandes heures du club, invitation d’anciens joueurs. Le recrutement reste utile, mais la **culture du club** garantit une fidélité qui ne dépend pas d’un seul joueur.`,
          },
          questions: [
            ['Dans quel pays le sport moderne codifié est-il né au XIXe siècle ?', ['L’Angleterre', 'La France', 'La Grèce', 'Les États-Unis'], 0, 'Le sport moderne naît dans les public schools et les clubs anglais du XIXe siècle.'],
            ['En quelle année Pierre de Coubertin fonde-t-il le CIO ?', ['1863', '1894', '1896', '1900'], 1, 'Le CIO est fondé lors du congrès de la Sorbonne en 1894.'],
            ['Où se sont déroulés les premiers Jeux olympiques modernes ?', ['Paris', 'Londres', 'Athènes', 'Olympie'], 2, 'Les premiers Jeux modernes ont eu lieu à Athènes en 1896.'],
            ['Quel trait distingue le sport moderne du jeu traditionnel ?', ['L’usage d’une balle', 'Des règles écrites et uniformes appliquées par des fédérations', 'La pratique en plein air', 'La participation de spectateurs'], 1, 'La codification écrite et les institutions qui la font respecter définissent le sport moderne.'],
            ['Le Tour de France a été créé en 1903 pour…', ['Former les soldats', 'Promouvoir le vélo électrique', 'Faire vendre le journal L’Auto', 'Préparer les Jeux olympiques'], 2, 'Le Tour a été lancé par le journal L’Auto pour augmenter ses ventes.'],
            ['Quelle institution, fondée en 1863, a fixé des règles communes au football ?', ['La FIFA', 'L’UEFA', 'La Football Association', 'Le CIO'], 2, 'La Football Association anglaise a codifié le football en 1863.'],
            ['Les femmes ont participé aux Jeux olympiques pour la première fois à Paris en 1900.', ['Vrai', 'Faux'], 0, 'Les Jeux de Paris 1900 sont les premiers à accueillir des athlètes femmes.'],
            ['Quel événement symbolise l’ouverture des Jeux aux sportifs professionnels ?', ['La Dream Team de basket à Barcelone en 1992', 'Le premier Tour de France', 'La création de la FIFA', 'Les Jeux d’Athènes en 1896'], 0, 'La venue des joueurs NBA à Barcelone en 1992 incarne la fin de l’amateurisme olympique.'],
            ['Où se déroule la première Coupe du monde de football en 1930 ?', ['En Italie', 'En France', 'Au Brésil', 'En Uruguay'], 3, 'L’Uruguay organise et remporte la première Coupe du monde en 1930.'],
            ['Pourquoi la culture d’un club est-elle un actif pour une organisation sportive ?', ['Elle remplace la billetterie', 'Elle fidélise les supporters au-delà des résultats sportifs', 'Elle dispense de recruter', 'Elle est protégée par un brevet'], 1, 'Histoire, rites et identité créent un attachement qui résiste aux mauvaises saisons.'],
            ['Les Jeux olympiques de 1896 reprennent les règles sportives de l’Antiquité grecque.', ['Vrai', 'Faux'], 1, 'Ils empruntent un nom et un symbole à la Grèce, mais leurs règles viennent du sport moderne anglais.'],
            ['Quelle particularité marque les Jeux de Paris 2024 ?', ['Les premiers Jeux sans public', 'La première édition à parité de places entre athlètes femmes et hommes', 'Le retour de l’amateurisme', 'La suppression des cérémonies'], 1, 'Paris 2024 est la première édition à quotas égaux entre femmes et hommes.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Sociologie et économie du sport',
          axe: 'Industrie et culture du sport — 1re année',
          lecon: {
            titre: 'Le sport, fait social et marché',
            cours: `Le sport est à la fois un **fait social**, qui dit beaucoup d’une société, et un **marché**, qui fait vivre des clubs, des marques et des médias. Les deux regards se complètent : on ne vend bien que ce qu’on comprend.

## Le regard sociologique
Les sociologues **Norbert Elias** et **Eric Dunning** voient dans le sport un produit du **processus de civilisation** : une violence contrôlée par des règles, qui offre une excitation tolérée par la société. **Pierre Bourdieu** montre que les pratiques sportives sont **socialement distinctives** : le golf, l’équitation ou la voile ne recrutent pas dans les mêmes milieux que la boxe ou le football. Le choix d’un sport exprime un rapport au corps et une position sociale.

> Une pratique sportive n’est jamais neutre : elle révèle un milieu, un âge, un genre, une culture. C’est la base de toute segmentation marketing.

## Pratiquants, spectateurs, fans
Il faut distinguer plusieurs publics. Le **licencié** pratique dans un club affilié à une fédération ; le **pratiquant libre** court, nage ou fait de la musculation sans licence ; le **spectateur** assiste ou regarde ; le **fan** s’identifie durablement à une équipe ou un athlète. En France, la pratique **libre et autonome** progresse plus vite que la pratique en club : c’est un marché majeur pour les distributeurs et les applications.

## Les revenus d’un club professionnel
Un club professionnel vit de quatre grandes sources.

| Source | Contenu | Exemple |
| Médias | Droits de retransmission reversés par la ligue | Droits TV de la Ligue 1 |
| Commercial | Sponsoring, maillot, merchandising | Sponsor maillot du PSG |
| Billetterie | Abonnements, places, hospitalités | Loges du Parc des Princes |
| Transferts | Vente de joueurs formés ou valorisés | Modèle de club formateur |

L’économiste **Wladimir Andreff** résume l’évolution : on est passé du modèle **SSSL** (Spectateurs, Subventions, Sponsors, Local) au modèle **MMMMG** (Médias, Magnats, Merchandising, Marchés, Global). Les recettes de la télévision et des investisseurs ont dépassé celles du guichet.

## Ligues ouvertes, ligues fermées
Le sport est un produit particulier : un club a besoin d’adversaires forts, car l’**incertitude du résultat** fait l’intérêt du spectacle. C’est le principe d’**équilibre compétitif**.

| Ligue fermée (modèle nord-américain) | Ligue ouverte (modèle européen) |
| Pas de montée ni de descente | Promotion et relégation |
| Franchises propriété d’investisseurs | Clubs issus d’associations locales |
| Draft, plafond salarial (salary cap) | Marché des transferts libre |
| Objectif : profit et équilibre | Objectif souvent : victoires et titres |

La **NBA** et la **NFL** organisent l’équilibre : les plus faibles choisissent en premier à la draft. En Europe, la Ligue 1 ou la Premier League reposent sur la promotion et la relégation, avec des écarts de moyens bien plus forts entre clubs.

!> Penser qu’un club a intérêt à écraser tous ses concurrents : si l’issue des matchs devient prévisible, l’intérêt du public et la valeur des droits TV baissent pour toute la ligue.

## Cas pratique
**Situation.** En avril 2021, douze grands clubs européens annoncent la création d’une **Super League** semi-fermée, avec des membres permanents qui ne pourraient pas être relégués.

**Analyse.** Économiquement, le projet visait à sécuriser les revenus des clubs fondateurs, comme dans une ligue fermée. Mais il heurtait la **culture du football européen** : mérite sportif, promotion et relégation, attachement local. Supporters, gouvernements, UEFA et ligues nationales s’y sont opposés, et les clubs anglais se sont retirés en quelques jours, ce qui a fait échouer le projet.

**Recommandation.** Une réforme d’une compétition doit concilier **logique économique** et **légitimité sociale**. Avant de modifier un format, il faut consulter les parties prenantes et préserver ce qui fait la valeur du produit : l’incertitude et l’identification des fans.`,
          },
          questions: [
            ['Quel sociologue a montré que les pratiques sportives sont socialement distinctives ?', ['Pierre Bourdieu', 'Émile Durkheim', 'Max Weber', 'Auguste Comte'], 0, 'Bourdieu relie le choix d’un sport à la position sociale et au rapport au corps.'],
            ['Pour Norbert Elias et Eric Dunning, le sport moderne est lié…', ['À la révolution industrielle uniquement', 'Au processus de civilisation et au contrôle de la violence', 'À la religion', 'À la guerre froide'], 1, 'Elias et Dunning y voient une violence contrôlée par des règles, typique du processus de civilisation.'],
            ['Que signifie le M de « Médias » dans le modèle MMMMG d’Andreff ?', ['Que les médias sont devenus une source majeure de revenus', 'Que les clubs possèdent tous une chaîne', 'Que la billetterie a disparu', 'Que les joueurs sont payés par les journalistes'], 0, 'Le modèle MMMMG traduit la place prise par les droits médias dans les revenus des clubs.'],
            ['Quelle est la principale caractéristique d’une ligue fermée ?', ['La promotion et la relégation', 'L’absence de montée et de descente', 'L’interdiction des sponsors', 'Des clubs associatifs'], 1, 'Dans une ligue fermée, les franchises ne montent ni ne descendent.'],
            ['La draft de la NBA permet aux équipes les plus faibles de choisir en premier les jeunes joueurs.', ['Vrai', 'Faux'], 0, 'La draft sert l’équilibre compétitif en avantageant les moins bien classés.'],
            ['Pourquoi l’incertitude du résultat est-elle importante en économie du sport ?', ['Elle réduit les salaires', 'Elle fait l’intérêt du spectacle et la valeur du produit', 'Elle supprime les paris', 'Elle évite les blessures'], 1, 'Un résultat prévisible fait baisser l’intérêt du public et la valeur des droits.'],
            ['Laquelle de ces sources de revenus relève du « commercial » pour un club ?', ['Les droits TV', 'La vente d’un joueur', 'Le sponsor maillot', 'Les subventions'], 2, 'Le sponsoring et le merchandising forment les revenus commerciaux.'],
            ['Que désigne le « salary cap » ?', ['Une prime de victoire', 'Un plafond de masse salariale', 'Un impôt sur les transferts', 'Une taxe sur les billets'], 1, 'Le salary cap limite la masse salariale pour préserver l’équilibre entre équipes.'],
            ['Qui pratique un sport sans être affilié à une fédération ?', ['Le licencié', 'Le pratiquant libre', 'L’arbitre', 'Le sportif professionnel'], 1, 'Le pratiquant libre fait du sport hors club, sans licence.'],
            ['Pourquoi le projet de Super League de 2021 a-t-il échoué ?', ['Faute de stades', 'Face à l’opposition des supporters, des instances et le retrait des clubs anglais', 'Parce que la FIFA l’a racheté', 'Parce qu’aucun club n’y avait adhéré'], 1, 'La contestation et le retrait rapide des clubs anglais ont fait tomber le projet.'],
            ['Le modèle européen de football repose sur la promotion et la relégation.', ['Vrai', 'Faux'], 0, 'Les championnats européens sont des ligues ouvertes fondées sur le mérite sportif.'],
            ['Que signifiait le modèle SSSL, antérieur au modèle MMMMG ?', ['Spectateurs, Subventions, Sponsors, Local', 'Sport, Santé, Société, Loisir', 'Salaires, Stades, Sponsors, Ligue', 'Supporters, Stars, Shows, Licences'], 0, 'Le modèle SSSL décrit un financement fondé sur le guichet, les subventions et les sponsors locaux.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Panorama des marques de sport',
          axe: 'Industrie et culture du sport — 1re année',
          lecon: {
            titre: 'Qui vend le sport, et comment',
            cours: `Le marché des articles de sport réunit des acteurs très différents : géants mondiaux, spécialistes d’une discipline, distributeurs qui fabriquent leurs propres produits. Les connaître, c’est comprendre les métiers auxquels prépare un cursus en sport business.

## Les géants mondiaux
**Nike** naît en 1964 sous le nom de Blue Ribbon Sports, créé par **Phil Knight** et l’entraîneur **Bill Bowerman** ; la marque Nike et le **swoosh** apparaissent en **1971**. Son chiffre d’affaires dépasse **50 milliards de dollars** sur l’exercice 2023. **adidas** est fondé en Allemagne par **Adolf Dassler**, à Herzogenaurach ; son frère **Rudolf** y crée **Puma** après leur brouille. adidas réalise environ **21 milliards d’euros** de chiffre d’affaires en 2023.

## Une typologie des acteurs
| Type d’acteur | Logique | Exemples |
| Généraliste mondial | Toutes disciplines, marketing de stars | Nike, adidas, Puma |
| Spécialiste | Une discipline, expertise technique | Asics (running), Salomon (trail, ski), Wilson (raquettes) |
| Athleisure | Sport porté au quotidien, style de vie | Lululemon |
| Distributeur-fabricant | Marques propres, prix accessibles | Decathlon |
| Marque de patrimoine | Histoire, style rétro | Le Coq Sportif, Fila |

**Decathlon**, fondé en **1976** près de Lille par **Michel Leclercq**, conçoit la majorité de ce qu’il vend sous ses propres marques (Quechua, Kalenji, Domyos…). Son chiffre d’affaires atteint environ **15,6 milliards d’euros** en 2023. Le groupe chinois **Anta**, avec ses partenaires, a racheté en 2019 **Amer Sports**, propriétaire de Salomon, Arc’teryx et Wilson : l’Asie pèse de plus en plus dans le secteur.

## Les leviers de la marque
Une marque de sport se construit sur quatre leviers.

- **L’endorsement** : un athlète porte et incarne la marque. La ligne **Air Jordan** de Nike, lancée en **1985** avec Michael Jordan, est devenue une marque à part entière.
- **Le sponsoring d’équipes** : fournir les maillots d’une sélection ou d’un club donne une visibilité mondiale.
- **L’innovation produit** : semelles, mousses, textiles techniques justifient un prix élevé.
- **Le récit** : le slogan **Just Do It**, lancé par Nike en **1988**, vend une attitude plus qu’une chaussure.

> Une marque de sport ne vend pas seulement un objet : elle vend une performance promise et une identité. C’est ce qui permet une marge élevée.

## Distribution : vente directe ou revendeurs
Les marques arbitrent entre le **wholesale** (vente aux revendeurs : Intersport, Foot Locker…) et le **DTC**, *direct-to-consumer* (boutiques propres, site, application). Le DTC offre plus de marge et de données clients. Nike a fortement réduit ses revendeurs à partir de la fin des années 2010, puis a dû renouer avec certains d’entre eux.

!> Croire qu’un contrat avec un athlète garantit le succès : un endorsement mal choisi expose la marque à un risque de réputation. adidas a ainsi mis fin en 2022 à son partenariat avec Kanye West (Yeezy) après ses propos antisémites, avec un lourd stock invendu.

## Cas pratique
**Situation.** En 2024, **Decathlon** dévoile une nouvelle identité visuelle et un nouveau logo. L’enseigne, connue pour ses prix bas, veut être perçue comme une **marque de sport** à part entière, et pas seulement comme un magasin.

**Analyse.** Decathlon dispose d’atouts : une conception intégrée, une forte notoriété en Europe, des marques propres reconnues. Mais l’image de « magasin pas cher » limite sa capacité à vendre plus haut de gamme face à Nike ou Salomon. Le risque est de dérouter la clientèle fidèle attachée aux petits prix.

**Recommandation.** Monter en gamme **par segments**, en mettant en avant des produits innovants et techniques, tout en gardant une **entrée de gamme accessible**, cœur de la promesse. Appuyer la nouvelle image sur des preuves : tests produits, athlètes ambassadeurs, design, durabilité et réparation.`,
          },
          questions: [
            ['Sous quel nom Nike a-t-il été fondé en 1964 ?', ['Blue Ribbon Sports', 'Swoosh Company', 'Air Sports', 'Oregon Running'], 0, 'Phil Knight et Bill Bowerman fondent Blue Ribbon Sports, devenu Nike.'],
            ['Quel lien unit adidas et Puma ?', ['Ils appartiennent au même groupe', 'Ils ont été fondés par deux frères, Adolf et Rudolf Dassler', 'Puma est une filiale d’adidas', 'Ils sont tous deux américains'], 1, 'Adolf Dassler a fondé adidas et son frère Rudolf a créé Puma, tous deux à Herzogenaurach.'],
            ['Dans quelle région Decathlon a-t-il été fondé en 1976 ?', ['Près de Lyon', 'Près de Lille', 'Près de Bordeaux', 'Près de Marseille'], 1, 'Michel Leclercq ouvre le premier magasin près de Lille, à Englos.'],
            ['Que désigne l’endorsement ?', ['La vente aux revendeurs', 'L’association d’un athlète à une marque qu’il porte et incarne', 'Un brevet technique', 'Une remise commerciale'], 1, 'L’endorsement est le contrat par lequel un athlète promeut une marque.'],
            ['La ligne Air Jordan a été lancée par Nike en 1985.', ['Vrai', 'Faux'], 0, 'Air Jordan naît en 1985 avec Michael Jordan.'],
            ['Que signifie DTC dans la distribution ?', ['Distribution to clubs', 'Direct-to-consumer, la vente directe au client', 'Discount total commercial', 'Design technique certifié'], 1, 'Le DTC désigne la vente directe par les boutiques et le site de la marque.'],
            ['Quel avantage principal le DTC offre-t-il à une marque ?', ['Plus de marge et de données clients', 'Moins de stocks à gérer', 'L’absence de concurrence', 'Des prix toujours plus bas'], 0, 'En vendant en direct, la marque garde la marge du revendeur et connaît ses clients.'],
            ['Quelle marque est un exemple d’athleisure ?', ['Wilson', 'Lululemon', 'Asics', 'Rossignol'], 1, 'Lululemon s’est imposée sur le sport porté au quotidien.'],
            ['Quel groupe a racheté Amer Sports en 2019, avec ses partenaires ?', ['Nike', 'Decathlon', 'Anta', 'Puma'], 2, 'Le chinois Anta a mené le consortium qui a racheté Amer Sports.'],
            ['En quelle année Nike lance-t-il le slogan Just Do It ?', ['1971', '1985', '1988', '1996'], 2, 'Just Do It apparaît en 1988.'],
            ['Pourquoi adidas a-t-il mis fin à son partenariat Yeezy en 2022 ?', ['Pour baisser ses prix', 'À cause des propos antisémites de Kanye West', 'Parce que la ligne ne se vendait pas', 'À la demande de Nike'], 1, 'Les propos antisémites de Kanye West ont conduit adidas à rompre le partenariat.'],
            ['Decathlon vend surtout des produits de grandes marques extérieures.', ['Vrai', 'Faux'], 1, 'Decathlon conçoit la majorité de ses produits sous ses propres marques.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Culture urbaine et sport',
          axe: 'Industrie et culture du sport — 1re année',
          lecon: {
            titre: 'La rue, laboratoire du sport et de la mode',
            cours: `Une grande partie de la culture sportive actuelle ne vient pas des fédérations mais de la **rue** : terrains de quartier, places, rampes de béton. Ces pratiques ont influencé la mode, la musique et le marketing, et sont aujourd’hui entrées aux Jeux olympiques.

## Des pratiques nées hors des institutions
Les **sports urbains** se pratiquent dans l’espace public, souvent sans club ni arbitre. Ils valorisent le **style**, la créativité et la reconnaissance par les pairs plus que le classement.

| Pratique | Origine | Trait culturel |
| Basket de rue (streetball) | Playgrounds de New York, comme Rucker Park à Harlem | Spectacle, surnoms, jeu individuel |
| Skateboard | Californie, années 1960-1970 | Liberté, détournement de l’espace urbain |
| Breaking | Bronx, années 1970, culture hip-hop | Battle, musique, improvisation |
| Parkour | Banlieue parisienne (Lisses, Évry) | Franchissement, dépassement de soi |
| BMX | États-Unis, années 1970 | Figures, prise de risque |

## Du bitume aux Jeux olympiques
Le CIO a fait entrer ces disciplines pour toucher un **public plus jeune**. Le **skateboard**, le **surf**, l’**escalade** et le **basket 3x3** apparaissent aux Jeux de **Tokyo 2020** (disputés en 2021). Le **breaking** fait ses débuts olympiques à **Paris 2024**, sur la place de la Concorde, mais il ne figure pas au programme de **Los Angeles 2028**.

Pour les organisations, cette entrée change la donne : des fédérations se structurent, des athlètes deviennent sponsorisables, des compétitions se créent et des marques spécialisées gagnent un public mondial. Mais une partie des pratiquants historiques refuse cette institutionnalisation, qu’elle juge contraire à l’esprit libre de leur discipline.

> L’entrée aux Jeux donne aux sports urbains visibilité et financement, mais elle impose des règles, des juges et des fédérations à des cultures qui s’étaient construites sans eux.

## Sneakers, hip-hop et streetwear
La rencontre entre sport et musique a créé un marché. En **1986**, le groupe de rap **Run-DMC** sort le titre *My Adidas* ; adidas signe ensuite avec le groupe un contrat d’endorsement, l’un des premiers avec des artistes et non des athlètes. La **sneaker** devient un objet de collection : éditions limitées, **drops** annoncés à date fixe, **collaborations** entre marques de sport et créateurs, **revente** sur des plateformes spécialisées à un prix supérieur au prix de vente.

~ Pratique de rue → Adoption par les artistes → Collaboration avec une marque → Édition limitée → Revente et statut d’objet culte

## La France, terrain de culture urbaine
Paris accueille des événements reconnus, comme le tournoi de streetball **Quai 54**. Le terrain de basket de la **rue Duperré**, dans le 9e arrondissement, repensé avec des couleurs vives par la marque **Pigalle**, est devenu un lieu photographié dans le monde entier. Le football de quartier, le futsal et le five nourrissent aussi un style de jeu technique et une génération de joueurs professionnels.

!> Plaquer un discours de marque sur une culture qu’on ne connaît pas : les communautés urbaines repèrent vite une récupération opportuniste. Sans légitimité ni respect des codes, une activation produit l’effet inverse de celui recherché.

## Cas pratique
**Situation.** Une marque de sport souhaite lancer une gamme de vêtements de basket urbain en France et confie à son équipe marketing une campagne publicitaire nationale classique, avec une star internationale.

**Analyse.** La cible, les jeunes joueurs de playground, accorde plus de crédit à l’**authenticité** qu’à la notoriété. Une campagne descendante risque d’être perçue comme une récupération. La culture urbaine fonctionne par **communautés** : terrains, créateurs locaux, tournois, réseaux sociaux.

**Recommandation.** Investir dans le **terrain** : rénover un playground avec un artiste local, soutenir un tournoi de quartier, co-créer une édition limitée avec un collectif reconnu. La star peut ensuite amplifier le message, mais la légitimité vient d’abord de la **présence réelle** dans la culture.`,
          },
          questions: [
            ['Dans quelle ville est né le breaking, dans les années 1970 ?', ['Los Angeles', 'New York, dans le Bronx', 'Paris', 'Londres'], 1, 'Le breaking naît dans le Bronx, au sein de la culture hip-hop.'],
            ['Quels sports urbains sont entrés aux Jeux olympiques à Tokyo 2020 ?', ['Le skateboard et le basket 3x3', 'Le parkour et le BMX freestyle seulement', 'Le breaking et le futsal', 'Le streetball et le roller'], 0, 'Tokyo 2020 accueille notamment le skateboard et le basket 3x3 pour la première fois.'],
            ['Le breaking a fait ses débuts olympiques à Paris 2024.', ['Vrai', 'Faux'], 0, 'Le breaking est disputé place de la Concorde à Paris 2024.'],
            ['Le breaking figure au programme des Jeux de Los Angeles 2028.', ['Vrai', 'Faux'], 1, 'Le breaking n’a pas été retenu pour Los Angeles 2028.'],
            ['Quel groupe de rap a popularisé les chaussures adidas avec le titre My Adidas en 1986 ?', ['Public Enemy', 'Run-DMC', 'NTM', 'Wu-Tang Clan'], 1, 'Run-DMC sort My Adidas en 1986 puis signe avec la marque.'],
            ['Dans quelle région est né le parkour ?', ['En Californie', 'Dans la banlieue parisienne', 'À Londres', 'À Tokyo'], 1, 'Le parkour vient de Lisses et d’Évry, en Essonne.'],
            ['Qu’est-ce qu’un drop dans la culture sneaker ?', ['Une baisse de prix', 'La mise en vente d’une édition limitée à une date annoncée', 'Un défaut de fabrication', 'Un retour de produit'], 1, 'Le drop crée la rareté et l’attente autour d’une sortie limitée.'],
            ['Quel terrain de basket parisien, repensé par la marque Pigalle, est devenu célèbre ?', ['Le terrain de la rue Duperré', 'Le terrain du Champ-de-Mars', 'Le terrain de Bercy', 'Le terrain des Halles'], 0, 'Le playground de la rue Duperré, dans le 9e, est connu pour ses couleurs vives.'],
            ['Pourquoi le CIO a-t-il intégré des sports urbains au programme olympique ?', ['Pour réduire les coûts', 'Pour toucher un public plus jeune', 'Pour remplacer l’athlétisme', 'À la demande des fédérations de football'], 1, 'Le CIO cherche à rajeunir l’audience des Jeux.'],
            ['Quelle valeur prime dans les sports urbains par rapport au classement ?', ['Le style et la reconnaissance par les pairs', 'Le chronomètre', 'Le nombre de licenciés', 'Le palmarès officiel'], 0, 'Créativité et style comptent souvent plus que le classement.'],
            ['Quel est le principal risque d’une marque qui s’adresse à la culture urbaine ?', ['Être perçue comme opportuniste et sans légitimité', 'Vendre trop', 'Être trop locale', 'Payer trop d’impôts'], 0, 'Une récupération sans respect des codes se retourne contre la marque.'],
            ['Où se trouve le célèbre playground de Rucker Park ?', ['À Chicago', 'À Harlem, New York', 'À Los Angeles', 'À Boston'], 1, 'Rucker Park, à Harlem, est un haut lieu du streetball.'],
          ],
        },

        // ---------------------------------------------------------------- 5
        {
          titre: 'Introduction à l’événementiel sportif',
          axe: 'Industrie et culture du sport — 1re année',
          lecon: {
            titre: 'Concevoir et piloter un événement sportif',
            cours: `L’événement est le moment où le sport devient spectacle, produit médiatique et expérience. C’est aussi un **projet** : un budget, un calendrier, des risques et de nombreux partenaires à coordonner.

## Une typologie des événements
| Type | Caractéristique | Exemple |
| Méga-événement | Mondial, rare, très médiatisé, lourds investissements publics | Jeux olympiques, Coupe du monde de football |
| Grand événement récurrent | Même lieu ou même période chaque année | Roland-Garros, Tour de France |
| Événement participatif | Le public est aussi pratiquant | Marathon de Paris |
| Événement local | Ancrage territorial, budget limité | Tournoi de club, course de ville |

Le type d’événement détermine le modèle économique, la taille de l’équipe et la place des collectivités.

## Propriétaire, organisateur, parties prenantes
Il faut distinguer le **propriétaire des droits** de l’événement et l’**organisateur**. Le CIO possède les Jeux olympiques et en confie l’organisation à un comité local, le **COJO** (comité d’organisation des Jeux). La **Fédération française de tennis** possède et organise Roland-Garros. **Amaury Sport Organisation (ASO)** organise le Tour de France et le Marathon de Paris.

Autour gravitent les **parties prenantes** : collectivités (sécurité, transports, subventions), sponsors, diffuseurs, prestataires techniques, athlètes, spectateurs et **bénévoles**. Paris 2024 a mobilisé environ **45 000 bénévoles**.

> Un événement sportif réussi est d’abord une coordination réussie : chaque partie prenante doit y trouver son intérêt.

## Le cycle de vie d’un événement
~ Conception et candidature → Planification → Préparation opérationnelle → Exploitation le jour J → Bilan et héritage

La **planification** fixe le budget, le rétroplanning et les risques. L’**exploitation** gère les flux de public, la sécurité, la logistique et la diffusion. Le **bilan** mesure les résultats : fréquentation, recettes, audiences, retombées, satisfaction.

## Le modèle économique
Les recettes viennent de la **billetterie**, des **hospitalités** (loges, offres premium pour les entreprises), du **sponsoring**, des **droits médias**, du **merchandising** et parfois de **subventions** publiques. Les coûts principaux sont les infrastructures, la sécurité, la logistique et la production audiovisuelle.

Le poids de chaque recette varie selon le type d’événement. Un méga-événement vit surtout des droits médias et des grands partenaires mondiaux ; un événement participatif repose d’abord sur les frais d’inscription ; un événement local dépend davantage des sponsors de proximité et du soutien de la collectivité. L’organisateur doit donc adapter son offre commerciale à son modèle.

!> Confondre le budget d’organisation et l’impact économique : un événement peut être rentable pour son organisateur sans profiter au territoire, ou l’inverse. Les retombées pour une ville se mesurent à part, en tenant compte des dépenses publiques.

## L’héritage
L’**héritage** désigne ce qui reste après l’événement : équipements, logements, pratique sportive, image. Après Paris 2024, le **Village des athlètes**, en Seine-Saint-Denis, est reconverti en logements et bureaux, et le **Centre aquatique olympique** de Saint-Denis reste ouvert au public. Un héritage pensé dès la candidature évite les équipements abandonnés.

## Cas pratique
**Situation.** Une ville moyenne veut créer une course de 10 km en centre-ville pour animer son territoire. Le budget est limité et la mairie souhaite au moins 3 000 participants dès la première édition.

**Analyse.** C’est un **événement participatif** : le coureur est à la fois client et acteur. Les recettes reposent sur les inscriptions et des sponsors locaux (banque régionale, magasin de sport, concessionnaire). Les principaux risques sont la sécurité du parcours, la météo, la fermeture des rues et la faiblesse des inscriptions si la communication est tardive.

**Recommandation.** Ouvrir les inscriptions plusieurs mois avant, avec des tarifs dégressifs pour les premiers inscrits ; proposer un parcours qui met en valeur le patrimoine de la ville ; créer des formats famille et entreprises ; recruter des bénévoles auprès des clubs locaux ; mesurer dès la première édition la fréquentation et la satisfaction pour convaincre les sponsors de revenir.`,
          },
          questions: [
            ['Qui possède les Jeux olympiques ?', ['Le pays hôte', 'Le Comité international olympique', 'La ville hôte', 'Les diffuseurs'], 1, 'Le CIO est propriétaire des Jeux et en confie l’organisation à un COJO.'],
            ['Que désigne le COJO ?', ['Le comité d’organisation des Jeux olympiques', 'Le conseil olympique des jeunes', 'La commission des jeux en ligne', 'Le club olympique de judo'], 0, 'Le COJO est le comité local chargé d’organiser une édition des Jeux.'],
            ['Quelle organisation possède et organise le tournoi de Roland-Garros ?', ['ASO', 'L’ATP', 'La Fédération française de tennis', 'La Ville de Paris'], 2, 'Roland-Garros est la propriété de la FFT, qui l’organise.'],
            ['Quelle société organise le Tour de France ?', ['La FFC', 'Amaury Sport Organisation', 'L’UCI', 'France Télévisions'], 1, 'ASO organise le Tour de France ainsi que le Marathon de Paris.'],
            ['Un marathon ouvert au grand public est un exemple d’événement…', ['Participatif', 'Méga-événement', 'Fermé', 'Virtuel'], 0, 'Dans un événement participatif, le public est aussi pratiquant.'],
            ['Que sont les hospitalités dans le modèle économique d’un événement ?', ['Les logements des athlètes', 'Les offres premium vendues aux entreprises, comme les loges', 'Les subventions des villes', 'Les primes des bénévoles'], 1, 'Les hospitalités sont des prestations haut de gamme vendues aux entreprises.'],
            ['Que désigne l’héritage d’un événement sportif ?', ['Les recettes de billetterie', 'Ce qui reste après l’événement : équipements, pratique, image', 'Le palmarès des vainqueurs', 'Les droits TV de l’édition suivante'], 1, 'L’héritage regroupe les effets durables laissés par l’événement.'],
            ['Combien de bénévoles environ ont été mobilisés pour Paris 2024 ?', ['4 500', '45 000', '450 000', '4,5 millions'], 1, 'Paris 2024 a mobilisé environ 45 000 bénévoles.'],
            ['Un événement rentable pour son organisateur est forcément bénéfique pour le territoire.', ['Vrai', 'Faux'], 1, 'Le budget de l’organisateur et l’impact économique sur le territoire se mesurent séparément.'],
            ['Quelle est la première étape du cycle de vie d’un événement ?', ['L’exploitation', 'Le bilan', 'La conception et la candidature', 'La billetterie'], 2, 'Tout commence par la conception du projet et, pour les grands événements, la candidature.'],
            ['Que devient le Village des athlètes de Paris 2024 ?', ['Il est démoli', 'Il est reconverti en logements et bureaux', 'Il devient un stade', 'Il est vendu au CIO'], 1, 'Le Village, en Seine-Saint-Denis, est reconverti en logements et bureaux.'],
            ['Pourquoi les collectivités sont-elles des parties prenantes clés d’un événement ?', ['Elles fournissent les athlètes', 'Elles gèrent sécurité, transports et parfois subventions', 'Elles vendent les droits TV', 'Elles arbitrent les épreuves'], 1, 'Sécurité, voirie, transports et financements publics relèvent souvent des collectivités.'],
          ],
        },

        // ---------------------------------------------------------------- 6
        {
          titre: 'Sport Product Management',
          axe: 'Industrie et culture du sport — 1re année',
          lecon: {
            titre: 'De l’idée au produit en rayon',
            cours: `Le **product manager** (chef de produit) est responsable d’un produit ou d’une gamme, de l’idée jusqu’à la vente. Dans le sport, il fait le lien entre l’athlète, le designer, l’ingénieur, l’usine, le marketing et le magasin.

## Le rôle du product manager
Il répond à trois questions : **pour qui** (quel pratiquant, quel besoin), **quoi** (quelles fonctions, quel prix, quel positionnement) et **quand** (quel calendrier de lancement). Il défend le produit en interne et suit ses résultats après le lancement.

| Interlocuteur | Ce que le product manager attend de lui |
| Pratiquants et athlètes | Besoins, retours de tests |
| Designer | Style, ergonomie, identité de marque |
| Ingénieur et laboratoire | Matériaux, performance, durabilité |
| Achats et usine | Coût de revient, délais, qualité |
| Marketing et ventes | Message, prix, distribution |

## Le processus de développement
~ Insight consommateur → Brief produit → Concept et design → Prototypes et tests → Industrialisation → Lancement → Suivi des ventes

Tout part d’un **insight** : un besoin réel, souvent non exprimé, observé chez les pratiquants. Le **brief** traduit ce besoin en cahier des charges : cible, fonctions, prix de vente visé, coût maximal, date de lancement. Les **prototypes** sont testés en laboratoire et sur le terrain. Dans le textile et la chaussure, le cycle entre le brief et l’arrivée en magasin se compte souvent en **plus d’un an**, et les collections s’organisent par saisons (printemps-été, automne-hiver).

> Un bon produit de sport part d’un problème de pratiquant, pas d’une technologie à placer.

## Gamme, prix et marge
Une **gamme** est souvent construite en trois niveaux : **entrée de gamme** pour découvrir, **milieu de gamme** pour le pratiquant régulier, **haut de gamme** pour la performance. Le prix se fixe en tenant compte du coût, de la concurrence et de la valeur perçue.

= Marge brute = Prix de vente hors taxes − Coût de revient

= Taux de marge = Marge brute ÷ Prix de vente hors taxes × 100

Après le lancement, le product manager suit des indicateurs : volumes vendus, **taux d’écoulement** (part du stock vendue), marge, taux de retour, avis clients.

## Innovation et cycle de vie
Le produit traverse un **cycle de vie** : lancement, croissance, maturité, déclin. L’innovation permet de relancer une gamme. La tente **2 Seconds** de Quechua, qui se déplie toute seule, a renouvelé le camping grand public. Les chaussures de course à **plaque de carbone**, popularisées par Nike avec la Vaporfly, ont transformé le running au point que **World Athletics** a encadré en 2020 l’épaisseur des semelles en compétition.

!> Ajouter des fonctions pour justifier un prix : un produit surchargé coûte plus cher, se vend moins bien et ne répond plus au besoin de départ. Chaque fonction doit servir l’usage de la cible.

La **durabilité** est devenue un critère de conception : matériaux recyclés, **réparabilité**, reprise et revente d’occasion.

## Cas pratique
**Situation.** Une marque de running veut lancer une chaussure d’entrée de gamme pour les débutants qui courent deux fois par semaine. Le marketing réclame une plaque de carbone pour suivre la tendance.

**Analyse.** La cible n’a pas besoin d’une plaque de carbone, pensée pour la vitesse en compétition : elle augmenterait le coût et le prix, et pourrait gêner un coureur débutant. L’insight du débutant porte plutôt sur le **confort**, l’**amorti**, la **durabilité** et un prix accessible.

**Recommandation.** Écrire un brief centré sur l’amorti et la tenue dans le temps, fixer un prix d’entrée de gamme et un coût de revient compatible avec la marge visée, tester les prototypes avec de vrais débutants, et réserver l’innovation carbone au haut de la gamme. La gamme reste ainsi lisible du débutant au compétiteur.`,
          },
          questions: [
            ['Quel est le rôle principal d’un product manager dans une marque de sport ?', ['Arbitrer les compétitions', 'Piloter un produit ou une gamme de l’idée jusqu’à la vente', 'Négocier les droits TV', 'Recruter les athlètes'], 1, 'Il coordonne la conception, la fabrication et la commercialisation du produit.'],
            ['Qu’est-ce qu’un insight consommateur ?', ['Un prix promotionnel', 'Un besoin réel, souvent non exprimé, observé chez les pratiquants', 'Un logo de marque', 'Une étude de concurrence fiscale'], 1, 'L’insight est le point de départ du développement d’un produit.'],
            ['Que contient un brief produit ?', ['Les résultats sportifs de la saison', 'La cible, les fonctions, le prix visé, le coût maximal et la date de lancement', 'Uniquement le design', 'Le contrat de l’athlète'], 1, 'Le brief traduit le besoin en cahier des charges.'],
            ['Comment calcule-t-on la marge brute ?', ['Prix de vente HT − coût de revient', 'Coût de revient − prix de vente HT', 'Prix de vente TTC × TVA', 'Chiffre d’affaires ÷ nombre de clients'], 0, 'La marge brute est la différence entre prix de vente hors taxes et coût de revient.'],
            ['Une chaussure vendue 80 € HT pour un coût de revient de 30 € dégage un taux de marge de…', ['37,5 %', '50 %', '62,5 %', '30 %'], 2, '(80 − 30) ÷ 80 × 100 = 62,5 %.'],
            ['Que mesure le taux d’écoulement ?', ['La part du stock effectivement vendue', 'La vitesse d’un coureur', 'Le nombre de retours', 'Le délai de fabrication'], 0, 'Le taux d’écoulement indique quelle part du stock a trouvé preneur.'],
            ['Quelles sont les phases du cycle de vie d’un produit ?', ['Lancement, croissance, maturité, déclin', 'Brief, design, test, usine', 'Achat, usage, retour, recyclage', 'Été, automne, hiver, printemps'], 0, 'Le cycle de vie décrit l’évolution des ventes d’un produit sur le marché.'],
            ['Quel produit de Quechua, qui se déplie tout seul, a renouvelé le camping grand public ?', ['La tente 2 Seconds', 'Le sac Forclaz', 'Le masque Easybreath', 'Le vélo Rockrider'], 0, 'La tente 2 Seconds se déploie en quelques secondes.'],
            ['World Athletics a encadré en 2020 l’épaisseur des semelles des chaussures de course en compétition.', ['Vrai', 'Faux'], 0, 'Face aux chaussures à plaque de carbone, World Athletics a fixé des limites d’épaisseur.'],
            ['Ajouter un maximum de fonctions améliore toujours un produit de sport.', ['Vrai', 'Faux'], 1, 'Un produit surchargé coûte plus cher et s’éloigne du besoin de sa cible.'],
            ['À quoi sert l’entrée de gamme dans une offre en trois niveaux ?', ['À la compétition de haut niveau', 'À faire découvrir la pratique à un prix accessible', 'À remplacer le haut de gamme', 'À vendre aux clubs uniquement'], 1, 'L’entrée de gamme s’adresse aux débutants et aux pratiquants occasionnels.'],
            ['Dans le textile et la chaussure de sport, combien de temps sépare souvent le brief de l’arrivée en magasin ?', ['Une semaine', 'Un mois', 'Plus d’un an', 'Dix ans'], 2, 'Conception, tests et production prennent généralement plus d’un an.'],
          ],
        },
      ],
    },
  ],
}

// Les bonnes réponses des QCM à quatre options sont réparties par une rotation
// déterministe (position de la question + rang du chapitre) : la source garde la
// lecture naturelle, le quiz sert des positions variées. Les UUID de questions ne
// dépendent ni des options ni de leur ordre. Les vrai/faux restent inchangés.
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
