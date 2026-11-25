// DÉMOGRAPHIE — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-demographie`, classe « L2 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-demographie',
  nom: 'Démographie',

  titreMigration: 'DÉMOGRAPHIE L2 SOCIO — TRANSITION DÉMOGRAPHIQUE, MIGRATIONS, VIEILLISSEMENT (3 chapitres)',

  motif: `Contenu de la matière socio-demographie de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : la transition démographique ; les migrations ; le vieillissement de la
population. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu avec calculs, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La transition démographique',
          axe: 'Démographie — 2e année',
          lecon: {
            titre: 'Du régime ancien au régime moderne : phases, mesures et débats',
            cours: `La **transition démographique** désigne le passage d’un régime où natalité et mortalité sont toutes deux élevées à un régime où elles sont toutes deux faibles. Elle accompagne le développement économique et social et s’accompagne d’une croissance de la population pendant la période intermédiaire.

## Les mesures de base
- **Taux brut de natalité** (TBN) = naissances de l’année / population moyenne, exprimé en ‰.
- **Taux brut de mortalité** (TBM) = décès de l’année / population moyenne, en ‰.
- **Taux d’accroissement naturel** (TAN) = TBN − TBM. Divisé par 10, il donne un pourcentage.
- **Indice synthétique de fécondité** (ISF) : nombre moyen d’enfants par femme, si les taux de fécondité par âge de l’année restaient constants. Le **seuil de remplacement** des générations est d’environ **2,1** enfants par femme dans les pays à faible mortalité.
- **Règle des 70** (approximation) : le temps de doublement d’une population est environ 70 divisé par le taux de croissance en pourcentage.

## Les origines de la théorie
Les observations viennent de **Adolphe Landry** (*La Révolution démographique*, 1934), qui distingue des régimes démographiques, et de **Frank Notestein** (1945), qui systématise le schéma. **Thomas Malthus**, dans l’*Essai sur le principe de population* (1798), avait de son côté soutenu que la population croît plus vite que les subsistances sans freins préventifs (retard du mariage, chasteté) ou répressifs (famines, guerres) : une thèse que la transition a contredite pour les pays développés, mais qui reste un point de référence.

## Les quatre phases du modèle classique
| Phase | Natalité | Mortalité | Croissance |
|---|---|---|---|
| 1. Régime ancien | Élevée | Élevée (crises) | Quasi nulle |
| 2. Début de transition | Élevée | En baisse | Forte, accélération |
| 3. Fin de transition | En baisse | Faible | Ralentit |
| 4. Régime moderne | Faible | Faible | Faible ou nulle |

La **baisse de la mortalité** précède d’ordinaire celle de la natalité : recul des épidémies, progrès de l’hygiène, de l’alimentation, de la médecine (vaccination), de l’éducation. Cet écart entre les deux baisses crée un **croît** : la population augmente d’autant plus que l’écart est grand et durable.

## Des variantes selon les pays
- En **Angleterre**, la transition est lente (XIXe siècle).
- En **France**, la baisse de la natalité est **précoce** : elle commence dès la fin du XVIIIe siècle, avant l’industrialisation massive. La population française croît donc plus lentement que celle de ses voisins au XIXe siècle.
- Dans de nombreux pays du **Sud**, la baisse de la mortalité s’est faite au XXe siècle plus rapidement (importation de technique médicale), d’où une croissance plus forte, puis la natalité a diminué à des rythmes variés (Chine avec la politique de l’enfant unique à partir de 1979, Iran à la fin du XXe siècle, Afrique subsaharienne plus lentement).

## Les explications de la baisse de la fécondité
L’**Office of Population Research** de Princeton (Ansley Coale) étudie, à partir des années 1960, la baisse de fécondité en Europe (*European Fertility Project*) et montre qu’elle est liée aussi à des facteurs culturels (diffusion de pratiques) et pas seulement économiques. Autres facteurs : scolarisation des filles, urbanisation, recul de la mortalité infantile, contraception, activité féminine, coût de l’enfant.

## La « deuxième transition démographique »
**Ron Lesthaeghe** et **Dirk Van de Kaa** (1986) désignent par là des changements postérieurs en Europe : baisse de la nuptialité, hausse de la cohabitation et des naissances hors mariage, fécondité inférieure au seuil de remplacement, en lien avec l’individualisation des valeurs.

## Limites du modèle
Le schéma est une généralisation : il n’est pas une loi et les trajectoires varient (rythme, causes, politiques). Il a aussi été critiqué comme ethnocentrique, en prenant l’Europe pour norme.

!> L’erreur classique : croire que la transition est une transformation de la seule natalité. C’est l’écart de calendrier entre baisse de la mortalité et baisse de la natalité qui produit la poussée démographique.

## Cas pratique
*Exemple fictif.* Un pays de 10 000 000 d’habitants enregistre 380 000 naissances et 140 000 décès en une année.

*Calcul.* TBN = 380 000 / 10 000 000 = 0,038, soit 38 ‰. TBM = 140 000 / 10 000 000 = 14 ‰. TAN = 38 − 14 = 24 ‰, soit 2,4 %. Temps de doublement (règle des 70) : 70 / 2,4 ≈ 29 ans.

*Lecture.* Natalité encore élevée, mortalité basse : le pays est en phase 2 de la transition. Si la natalité baisse de moitié sans changement de mortalité, le TAN tombe à 19 − 14 = 5 ‰.`,
          },
          questions: [
            ['Quel auteur publie La Révolution démographique en 1934 ?', ['Adolphe Landry', 'Frank Notestein', 'Thomas Malthus', 'Alfred Sauvy'], 0, 'Landry distingue des régimes démographiques successifs.'],
            ['Comment se calcule le taux d’accroissement naturel ?', ['TBN moins TBM', 'TBN plus TBM', 'TBN divisé par TBM', 'Naissances moins immigrés'], 0, 'Il s’agit de la différence entre natalité et mortalité, en ‰.'],
            ['Quel est le seuil de remplacement des générations dans un pays à faible mortalité ?', ['Environ 2,1 enfants par femme', 'Environ 1 enfant par femme', 'Environ 3,5 enfants par femme', 'Environ 4 enfants par femme'], 0, 'Un peu plus de 2 enfants par femme, pour compenser la mortalité avant l’âge de la maternité.'],
            ['Quelle phase se caractérise par une natalité élevée et une mortalité en baisse ?', ['La phase 2 (début de transition)', 'La phase 1 (régime ancien)', 'La phase 3', 'La phase 4 (régime moderne)'], 0, 'L’écart entre les deux taux crée la poussée démographique.'],
            ['Quelle particularité présente la France dans la transition ?', ['Une baisse précoce de la natalité, dès la fin du XVIIIe siècle', 'Une transition tardive après 1950', 'Une absence totale de baisse de la mortalité', 'Une transition au XXe siècle seulement'], 0, 'La France baisse sa natalité avant l’industrialisation massive.'],
            ['Que désigne la deuxième transition démographique ?', ['Baisse de la nuptialité, cohabitation, fécondité sous le seuil de remplacement', 'Un nouveau baby-boom', 'Une chute de la mortalité infantile', 'Une forte immigration'], 0, 'Lesthaeghe et Van de Kaa (1986) l’associent à l’individualisation des valeurs.'],
            ['Quel auteur, en 1798, a soutenu que la population croît plus vite que les subsistances ?', ['Thomas Malthus', 'Adolphe Landry', 'Ansley Coale', 'Frank Notestein'], 0, 'L’Essai sur le principe de population énonce cette thèse.'],
            ['Pour un TAN de 2,4 %, le temps de doublement par la règle des 70 est d’environ…', ['29 ans', '17 ans', '70 ans', '100 ans'], 0, '70 divisé par 2,4 donne environ 29.'],
            ['Un pays compte 5 000 000 d’habitants, 100 000 naissances et 50 000 décès. Quel est son TAN ?', ['10 ‰', '20 ‰', '5 ‰', '15 ‰'], 0, 'TBN = 20 ‰, TBM = 10 ‰, donc TAN = 10 ‰.'],
            ['La transition démographique est une loi qui s’applique de manière identique partout.', ['Vrai', 'Faux'], 1, 'C’est une généralisation : rythmes et causes varient selon les pays.'],
            ['Un pays a un TBN de 15 ‰ et un TBM de 9 ‰. Dans quelle phase le place-t-on le plus probablement ?', ['La phase 3 ou 4 : natalité et mortalité faibles', 'La phase 1', 'La phase 2', 'Un pays sans croissance'], 0, 'Des taux faibles, avec un accroissement modeste de 6 ‰, relèvent de la fin de transition.'],
            ['Pourquoi la baisse de la mortalité précède-t-elle généralement celle de la natalité ?', ['Les progrès sanitaires agissent vite, les comportements de fécondité évoluent plus lentement', 'Les couples refusent d’avoir des enfants', 'L’État impose la baisse', 'Les décès sont plus faciles à mesurer'], 0, 'Cet écart de calendrier explique la poussée démographique de la phase 2.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les migrations',
          axe: 'Démographie — 2e année',
          lecon: {
            titre: 'Définitions, mesures, théories et lecture des flux',
            cours: `Les **migrations** sont, avec la natalité et la mortalité, la troisième composante de l’évolution d’une population. Elles sont plus difficiles à mesurer, car elles dépendent de définitions, de statuts et de sources variés.

## Définitions
- **Migrant international** (définition courante des Nations unies) : personne qui change de pays de résidence habituelle, pour une durée d’au moins un an (migration de long terme).
- **Immigré** (définition de l’Insee et du Haut Conseil à l’intégration) : personne née **étrangère à l’étranger** et résidant en France. Elle reste immigrée toute sa vie, même si elle acquiert la nationalité française.
- **Étranger** : personne qui n’a pas la nationalité française (elle peut être née en France).
Les deux catégories se recoupent sans se confondre : un immigré peut être français par acquisition, un étranger peut être né en France. Un **Français de naissance né à l’étranger** n’est pas immigré.
- **Réfugié** : personne qui, selon la **Convention de Genève (1951)**, craint avec raison d’être persécutée pour sa race, sa religion, sa nationalité, son appartenance à un groupe social ou ses opinions politiques, et ne peut ou ne veut se réclamer de la protection de son pays.

## Les mesures
- **Solde migratoire** = entrées − sorties pendant une période.
- **Solde migratoire apparent** (par différence) = variation totale de la population − solde naturel, lorsqu’on ne dispose pas de mesure directe des flux.
- **Taux de migration nette** = solde migratoire / population moyenne, souvent en ‰.

Les sources : recensement (pays de naissance, nationalité), titres de séjour, fichiers administratifs, enquêtes. Les flux irréguliers sont par nature mal comptés.

## Les théories
| Théorie | Idée | Auteur |
|---|---|---|
| Lois de la migration | Les migrants viennent surtout de courte distance, vers les centres commerciaux et industriels | Ravenstein (1885) |
| Push-pull | Facteurs d’expulsion et d’attraction, obstacles intermédiaires | Lee (1966) |
| Néoclassique | Écarts de salaires, calcul coût-bénéfice individuel | Todaro, Harris |
| Réseaux | Les liens avec des pionniers réduisent le coût de la migration | Massey et al. |
| Système-monde | Les migrations suivent les liens entre périphéries et centres | Wallerstein, Portes |

La théorie des **réseaux** montre que la migration devient auto-entretenue : le réseau crée des filières. **Abdelmalek Sayad**, dans *La Double Absence* (1999), insiste sur la condition de l’immigré, absent à la fois du pays qu’il a quitté et de celui où il vit, et sur le regard de la société d’accueil, qui pense l’immigration comme provisoire et utilitaire.

## Les motifs
On distingue en France : la migration **de travail**, le **regroupement familial** et les migrations familiales, les **études**, l’**asile** et les motifs humanitaires. La part des motifs varie avec les politiques : l’arrêt de l’immigration de travail en 1974 a fait du regroupement familial un motif important dans les décennies suivantes.

## Un point d’histoire
Les États européens ont été d’abord des pays d’émigration (vers les Amériques) puis, après 1945 et surtout dans les années 1960, des pays d’immigration (France, Allemagne, Royaume-Uni, ensuite Italie et Espagne). La **transition migratoire** désigne ce passage.

!> L’erreur classique : confondre immigré et étranger. La nationalité peut changer, le pays de naissance non ; un enfant d’étrangers né en France est étranger mais pas immigré.

## Cas pratique
*Exemple fictif.* Une région compte 10 000 000 d’habitants au début de l’année et 10 200 000 à la fin. Il y a eu 120 000 naissances et 90 000 décès.

*Calcul.* Solde naturel = 120 000 − 90 000 = 30 000. Variation totale = 10 200 000 − 10 000 000 = 200 000. Solde migratoire apparent = 200 000 − 30 000 = 170 000. Population moyenne ≈ 10 100 000. Taux de migration nette = 170 000 / 10 100 000 ≈ 0,0168, soit environ 16,8 ‰.

*Lecture.* La croissance de la région vient surtout des entrées nettes (85 % de l’augmentation : 170 000 sur 200 000) et non du solde naturel.`,
          },
          questions: [
            ['Quelle définition caractérise l’immigré selon l’Insee ?', ['Une personne née étrangère à l’étranger et résidant en France', 'Toute personne de nationalité étrangère', 'Toute personne née hors de France', 'Un touriste de longue durée'], 0, 'Elle reste immigrée même si elle acquiert la nationalité française.'],
            ['Un enfant de parents étrangers né en France est…', ['Étranger mais pas immigré', 'Immigré mais pas étranger', 'Immigré et étranger', 'Ni étranger ni immigré'], 0, 'Il n’a pas la nationalité française (si elle n’est pas acquise), mais il est né en France.'],
            ['Comment se calcule le solde migratoire apparent ?', ['Variation totale de population moins solde naturel', 'Naissances moins décès', 'Entrées plus sorties', 'Variation totale divisée par solde naturel'], 0, 'On l’obtient par différence quand les flux ne sont pas mesurés directement.'],
            ['Quel auteur énonce les lois de la migration en 1885 ?', ['Ernst Ravenstein', 'Everett Lee', 'Abdelmalek Sayad', 'Douglas Massey'], 0, 'Ravenstein observe notamment que les migrations se font surtout sur de courtes distances.'],
            ['Qu’est-ce que le modèle push-pull d’Everett Lee (1966) ?', ['Des facteurs d’expulsion et d’attraction, avec des obstacles intermédiaires', 'Une théorie des prix du logement', 'Un modèle de transition démographique', 'Une typologie des visas'], 0, 'Il combine facteurs de départ, d’arrivée et obstacles.'],
            ['Quel auteur publie La Double Absence en 1999 ?', ['Abdelmalek Sayad', 'Ernst Ravenstein', 'Alejandro Portes', 'Michel Crozier'], 0, 'Sayad décrit la condition de l’immigré, absent du pays d’origine comme du pays d’accueil.'],
            ['Quel texte de 1951 définit le réfugié ?', ['La Convention de Genève', 'La Déclaration des droits de l’homme de 1789', 'Le Traité de Rome', 'La Charte des Nations unies'], 0, 'Elle définit le réfugié par la crainte fondée de persécution.'],
            ['Que montre la théorie des réseaux migratoires ?', ['Les liens avec des pionniers réduisent le coût de la migration et l’entretiennent', 'Les migrants choisissent au hasard', 'Seuls les salaires comptent', 'Les États contrôlent entièrement les flux'], 0, 'Le réseau crée des filières qui reproduisent la migration.'],
            ['Une population passe de 2 000 000 à 2 060 000 avec 30 000 naissances et 20 000 décès. Quel est le solde migratoire apparent ?', ['50 000', '60 000', '10 000', '40 000'], 0, 'Variation 60 000 moins solde naturel 10 000 donne 50 000.'],
            ['Un étranger est toujours un immigré.', ['Vrai', 'Faux'], 1, 'Un étranger né en France n’est pas immigré.'],
            ['Un Français né à l’étranger de parents français, installé en France, est…', ['Ni immigré ni étranger', 'Immigré', 'Étranger', 'Un réfugié'], 0, 'L’immigré est né étranger à l’étranger ; ce n’est pas son cas.'],
            ['Dans l’exemple chiffré du cours (solde migratoire apparent de 170 000 pour une variation de 200 000), la part des entrées nettes dans la croissance est de…', ['85 %', '15 %', '50 %', '100 %'], 0, '170 000 divisé par 200 000 donne 0,85.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le vieillissement de la population',
          axe: 'Démographie — 2e année',
          lecon: {
            titre: 'Causes, indicateurs, pyramides et enjeux',
            cours: `Le **vieillissement démographique** désigne l’augmentation de la part des personnes âgées dans la population totale. Il ne faut pas le confondre avec le **vieillissement individuel** (le fait de vieillir) ni avec l’**allongement de la vie** : une population vieillit parce que la proportion de personnes âgées augmente, ce qui tient surtout à la baisse de la fécondité, et pas seulement à la hausse de l’espérance de vie.

## Les deux sources du vieillissement
- **Par le bas** : la **baisse de la natalité** réduit la part des jeunes, donc augmente mécaniquement celle des âgés. C’est la cause principale dans la plupart des pays (Alfred Sauvy, *La Vieillesse des nations*, 1948).
- **Par le haut** : la **baisse de la mortalité aux âges élevés** augmente l’effectif des personnes âgées, et la longévité s’accroît.

En France, deux phénomènes s’ajoutent : l’arrivée aux âges élevés des générations du **baby-boom** (nées de 1946 à 1974 environ), dont les premières ont atteint 60 ans en 2006 (le « **papy-boom** »), et une fécondité inférieure au seuil de remplacement depuis le milieu des années 1970.

## Les indicateurs
| Indicateur | Définition |
|---|---|
| Part des 65 ans et plus | Effectif de 65 ans et plus / population totale |
| Âge moyen, âge médian | Moyenne, ou âge qui partage la population en deux moitiés égales |
| Indice de vieillissement | Effectif de 65 ans et plus / effectif de moins de 20 ans, × 100 |
| Rapport de dépendance des personnes âgées | Effectif de 65 ans et plus / effectif de 20-64 ans |
| Espérance de vie à 65 ans | Nombre moyen d’années restant à vivre à cet âge |

Les seuils conventionnels des Nations unies : un pays est dit « vieillissant » quand les 65 ans et plus dépassent 7 % de la population, « vieilli » à 14 %, « hyper-vieilli » à 21 %. La **durée** du passage de 7 % à 14 % varie beaucoup : plus d’un siècle en France, beaucoup moins dans des pays qui vieillissent plus tard, comme le Japon.

## La pyramide des âges
La **pyramide des âges** représente, par sexe et par âge (ou génération), les effectifs de la population. Une base large indique une population jeune ; une base étroite, une population vieillissante. Dans les pays à forte natalité, la pyramide a la forme d’un triangle ; dans les pays vieillis, elle ressemble à un champignon ou à un vase. On y lit les événements : creux des guerres, baby-boom.

## Les enjeux
- **Retraites** : le financement par répartition dépend du rapport entre cotisants et retraités.
- **Santé et dépendance** : hausse des maladies chroniques et des besoins d’aide (la dépendance se concentre aux grands âges).
- **Économie et territoires** : adaptation du logement, des transports, de la consommation, avec des disparités locales.
- **Rapports entre générations** : solidarité familiale, transferts.
- **Féminisation** des âges élevés : les femmes ont une espérance de vie supérieure à celle des hommes.

!> L’erreur classique : attribuer le vieillissement surtout à l’allongement de la vie. La baisse de la fécondité y contribue davantage dans la plupart des pays.

## Cas pratique
*Exemple fictif.* Une population de 1 000 personnes se répartit en 250 moins de 20 ans, 550 de 20 à 64 ans et 200 de 65 ans et plus. Vingt ans plus tard : 200, 540 et 260.

*Calculs.* Année 1 : part des 65 ans et plus = 200 / 1 000 = 20 % ; indice de vieillissement = 200 / 250 × 100 = 80 ; rapport de dépendance = 200 / 550 ≈ 36,4 %. Année 2 : part = 260 / 1 000 = 26 % ; indice = 260 / 200 × 100 = 130 ; rapport = 260 / 540 ≈ 48,1 %.

*Lecture.* L’indice passe de 80 à 130 : les 65 ans et plus deviennent plus nombreux que les moins de 20 ans. Le poids des personnes âgées sur les actifs augmente de manière nette.`,
          },
          questions: [
            ['Quel auteur publie La Vieillesse des nations en 1948 ?', ['Alfred Sauvy', 'Adolphe Landry', 'Thomas Malthus', 'Philippe Ariès'], 0, 'Sauvy y analyse les effets du vieillissement des populations.'],
            ['Quelle est la cause principale du vieillissement dans la plupart des pays ?', ['La baisse de la fécondité', 'La hausse de l’immigration', 'La baisse des mariages', 'L’urbanisation seule'], 0, 'La baisse de la natalité réduit la part des jeunes et augmente celle des âgés.'],
            ['Que désigne le papy-boom ?', ['L’arrivée aux âges élevés des générations du baby-boom', 'Un nombre record de naissances', 'Une baisse du nombre de retraités', 'Un taux d’emploi record'], 0, 'Les premières générations du baby-boom ont atteint 60 ans en 2006.'],
            ['Comment se calcule l’indice de vieillissement ?', ['65 ans et plus / moins de 20 ans, × 100', '65 ans et plus / population totale', 'Moins de 20 ans / 65 ans et plus', 'Âge médian divisé par âge moyen'], 0, 'Un indice supérieur à 100 signifie plus de 65 ans et plus que de moins de 20 ans.'],
            ['Que représente une pyramide des âges à base étroite ?', ['Une population vieillissante, peu de naissances récentes', 'Une population jeune', 'Un pays en guerre', 'Une forte immigration'], 0, 'Une base étroite correspond à de petites générations récentes.'],
            ['À partir de quelle part de 65 ans et plus la population est-elle dite vieillissante selon les Nations unies ?', ['7 %', '2 %', '14 %', '30 %'], 0, 'Le seuil de 7 % ouvre la phase de vieillissement ; 14 % et 21 % marquent les stades suivants.'],
            ['Le vieillissement par le haut résulte…', ['De la baisse de la mortalité aux âges élevés', 'De la baisse de la natalité', 'Des migrations de jeunes', 'De la hausse de la nuptialité'], 0, 'La hausse de la longévité accroît le nombre de personnes âgées.'],
            ['Quel est l’âge médian d’une population ?', ['L’âge qui partage la population en deux moitiés égales', 'La moyenne des âges', 'L’âge le plus fréquent', 'L’âge de la retraite'], 0, 'La moitié de la population est plus jeune, l’autre plus âgée.'],
            ['Une population de 800 personnes compte 160 personnes de 65 ans et plus. Quelle est leur part ?', ['20 %', '16 %', '25 %', '5 %'], 0, '160 divisé par 800 donne 0,20.'],
            ['Un allongement de l’espérance de vie suffit à lui seul à expliquer le vieillissement démographique.', ['Vrai', 'Faux'], 1, 'La baisse de la fécondité joue un rôle majeur, souvent plus important.'],
            ['Dans l’exemple chiffré (200 personnes de 65 ans et plus, 250 de moins de 20 ans), quel est l’indice de vieillissement ?', ['80', '125', '20', '36,4'], 0, '200 / 250 × 100 donne 80.'],
            ['Un rapport de dépendance des personnes âgées passe de 36,4 % à 48,1 %. Que signifie ce changement ?', ['Il y a davantage de 65 ans et plus pour 100 personnes de 20 à 64 ans', 'Il y a moins de retraités', 'La population rajeunit', 'Le nombre de naissances augmente'], 0, 'Le poids des âgés rapporté aux personnes d’âge actif s’accroît.'],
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
