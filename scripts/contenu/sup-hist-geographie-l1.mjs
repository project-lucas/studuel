// GÉOGRAPHIE — L1 HISTOIRE (licence d’histoire, 1re année).
// Matière `hist-geographie`, classe « L1 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-geographie',
  nom: 'Géographie',

  titreMigration: 'GÉOGRAPHIE L1 HISTOIRE — REPÈRES, CARTES ET PAYSAGES, POPULATION MONDIALE, TERRITOIRES DE LA FRANCE (4 chapitres)',

  motif: `Contenu de la matière hist-geographie de la licence d’histoire,
première année (classe « L1 histoire »).

Quatre chapitres : les grands repères de la géographie ; lire une carte et un paysage ; la
population mondiale ; les territoires de la France. Chaque chapitre : une leçon rédigée au
niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les grands repères de la géographie',
          axe: 'Géographie — 1re année',
          lecon: {
            titre: 'Se repérer sur la Terre : coordonnées, ensembles et échelles',
            cours: `La **géographie** étudie l’organisation de l’espace par les sociétés. Avant d’analyser, il faut disposer de **repères** : où est-on, à quelle échelle, dans quel ensemble ?

## Les repères du globe terrestre
- L’**équateur** (latitude 0°) partage la Terre en deux **hémisphères**, Nord et Sud.
- Le **méridien de Greenwich** (longitude 0°) sépare l’hémisphère **Est** de l’hémisphère **Ouest**.
- Les **tropiques** (du Cancer au nord, du Capricorne au sud) sont situés à environ 23° 26′ de latitude ; les **cercles polaires** sont situés à environ 66° 33′.
- La **latitude** se compte de 0° à 90° vers le nord ou le sud ; la **longitude** de 0° à 180° vers l’est ou l’ouest.
- Les **fuseaux horaires** sont au nombre de 24, chacun couvrant 15° de longitude (360 divisé par 24). Le temps universel (UTC) est celui de Greenwich.

Exemple : Paris se situe à environ 48° 51′ de latitude nord et 2° 21′ de longitude est.

## Océans et continents
Les océans couvrent environ **71 %** de la surface terrestre. On distingue cinq océans : **Pacifique** (le plus vaste), **Atlantique**, **Indien**, **Arctique** et **Austral**. Les continents sont généralement comptés comme six ou sept selon la convention : Afrique, Amérique, Antarctique, Asie, Europe, Océanie (l’Amérique du Nord et du Sud étant parfois distinguées). L’**Asie** est la plus grande et la plus peuplée.

## Le relief et les grands milieux
Le relief résulte de la **tectonique des plaques** : les chaînes de montagnes récentes (Alpes, Himalaya, Andes) bordent des zones de collision ou de subduction. Les grands **milieux** naturels dépendent du climat : zones chaude, tempérée, froide, qui portent des biomes (forêt équatoriale, savane, désert, forêt tempérée, taïga, toundra).

## Les échelles
| Échelle | Exemple |
| **Locale** | Un quartier, une commune |
| **Régionale** | Une région, un département |
| **Nationale** | Un pays |
| **Continentale** | L’Europe, l’Asie |
| **Mondiale** | Le monde entier |

Changer d’échelle change ce qu’on voit : un phénomène lisible à l’échelle mondiale peut se nuancer à l’échelle locale.

## Les grandes organisations du monde
- **Nord et Sud** : pays développés (Nord) et pays en développement ou émergents (Sud), distinction commode mais simplifiée.
- **Centre et périphéries** : les espaces concentrant pouvoirs, richesses et flux s’opposent aux espaces dépendants.
- **La Triade** : Amérique du Nord, Europe, Asie orientale (Japon, puis Chine) regroupent l’essentiel de la richesse et des échanges.
- Le monde compte environ **195 États** (193 membres de l’ONU et deux États observateurs).

## Représenter le monde
Une **projection** transforme la sphère en plan et déforme forcément. La projection de **Mercator** (XVIe siècle) conserve les angles, utile pour la navigation, mais agrandit les hautes latitudes ; la projection de **Peters** conserve les surfaces ; la projection de **Robinson** est un compromis. Le choix d’une carte n’est jamais neutre.

> Se repérer, c’est situer un lieu (coordonnées), le nommer (toponymie), le replacer à plusieurs échelles.

!> L’erreur classique : confondre latitude et longitude, ou croire qu’un planisphère montre fidèlement les surfaces. Toute projection déforme.

## Cas pratique
*Situation.* À midi à Paris en hiver (UTC+1), quelle heure est-il à New York (UTC−5) ?

*Analyse.* La différence entre UTC+1 et UTC−5 est de 6 heures. New York étant à l’ouest de Paris, il y fait plus tôt.

*Conclusion.* Il est 6 heures du matin à New York. Pour d’autres cas, on compte le nombre de fuseaux franchis ; certains pays (Inde, UTC+5 h 30) ou régions s’écartent de la règle des 15° par choix politique.`,
          },
          questions: [
            ['Quelle est la latitude de l’équateur ?', ['0°', '23° 26′', '66° 33′', '90°'], 0, 'L’équateur est le parallèle de référence, à 0°.'],
            ['Quel méridien sert de référence pour la longitude ?', ['Greenwich', 'Paris', 'New York', 'Tokyo'], 0, 'Le méridien de Greenwich est à 0° de longitude.'],
            ['Combien de fuseaux horaires compte-t-on ?', ['12', '24', '36', '48'], 1, 'Chaque fuseau couvre 15° de longitude.'],
            ['Quel est le plus grand océan ?', ['Atlantique', 'Pacifique', 'Indien', 'Arctique'], 1, 'Le Pacifique est le plus vaste.'],
            ['Quelle proportion approximative de la surface terrestre couvrent les océans ?', ['30 %', '50 %', '71 %', '95 %'], 2, 'Environ 71 %.'],
            ['Quelle projection conserve les angles mais agrandit les hautes latitudes ?', ['Mercator', 'Peters', 'Robinson', 'Aucune'], 0, 'Mercator est utile à la navigation.'],
            ['Que désigne la Triade ?', ['Amérique du Nord, Europe, Asie orientale', 'Afrique, Asie, Amérique latine', 'États-Unis, Russie, Chine seulement', 'Les trois océans'], 0, 'Elle regroupe les grands pôles de la richesse mondiale.'],
            ['Les tropiques se situent à environ…', ['23° 26′ de latitude', '45° de latitude', '66° 33′ de latitude', '90° de latitude'], 0, 'Tropiques du Cancer et du Capricorne.'],
            ['Une projection cartographique peut représenter la sphère sans aucune déformation.', ['Vrai', 'Faux'], 1, 'Toute projection déforme angles, surfaces ou distances.'],
            ['Quand il est midi à Paris (UTC+1), quelle heure est-il à New York (UTC−5) ?', ['6 h', '12 h', '18 h', '5 h'], 0, 'Six heures de moins.'],
            ['Que change un changement d’échelle ?', ['Ce que l’on voit et les phénomènes observables', 'Rien', 'La latitude du lieu', 'Le fuseau horaire'], 0, 'Chaque échelle révèle des réalités propres.'],
            ['Quelle est la cause principale des grandes chaînes de montagnes récentes ?', ['La tectonique des plaques', 'L’érosion des rivières seule', 'Les marées', 'Les vents'], 0, 'Collision et subduction des plaques.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Lire une carte et un paysage',
          axe: 'Géographie — 1re année',
          lecon: {
            titre: 'Cartes topographiques, cartes thématiques et lecture de paysage',
            cours: `Une **carte** est une représentation réduite, simplifiée et codée de l’espace. Un **paysage** est une portion d’espace perçue par un observateur. Lire l’un et l’autre suppose de maîtriser un **code** et de poser des **questions**.

## La carte topographique
Elle représente fidèlement le terrain : relief, routes, bâti, cours d’eau, végétation. En France, la série la plus utilisée est celle de l’**IGN** au **1 : 25 000**.
- **Échelle** : une carte au 1 : 25 000 signifie que **1 cm sur la carte représente 25 000 cm sur le terrain**, soit 250 m. L’échelle peut être numérique (1 : 25 000) ou graphique (une barre).
- **Orientation** : le nord est généralement en haut.
- **Légende** : explique les figurés.
- **Courbes de niveau** : lignes qui relient des points de **même altitude**. L’**équidistance** est la différence d’altitude entre deux courbes consécutives (par exemple 10 m). Des courbes **serrées** indiquent une pente forte, des courbes **espacées** une pente faible.

**Calcul de pente.** Pente (en %) = dénivelé divisé par distance horizontale, multiplié par 100.

## La carte thématique
Elle représente un phénomène (densité de population, PIB, flux). La **sémiologie graphique**, définie par **Jacques Bertin**, repose sur des **variables visuelles** : taille, valeur (clair-foncé), couleur, grain, forme, orientation. On choisit selon la nature de l’information :
| Information | Variable adaptée |
| Quantitative (proportion) | Taille |
| Ordonnée | Valeur (dégradé d’une couleur) |
| Qualitative (différence sans ordre) | Couleur, forme |

Types de cartes : **cartes de flux** (flèches proportionnelles), **cartes en cercles proportionnels** pour les quantités brutes, **cartes choroplèthes** (aplats de couleur par surface) pour des **taux** ou des **densités**. Une règle : on n’emploie pas la choroplèthe pour des valeurs brutes (le nombre d’habitants d’une région), qui dépendent de la surface.

La carte thématique est une **construction** : la source, la date, le choix des classes de valeurs, la projection influencent le message.

## Analyser un paysage
Un **paysage** (photographie, vue aérienne, image satellite) se lit en trois temps :
1. **Décrire** : situer, repérer les plans (premier plan, arrière-plan), les composantes naturelles (relief, eau, végétation) et humaines (bâti, voies, cultures).
2. **Analyser** : repérer l’organisation de l’espace, les activités, les aménagements, les contraintes naturelles.
3. **Expliquer** : comprendre les choix des sociétés, l’évolution, les enjeux.

On peut en tirer un **croquis de paysage** : un dessin schématique qui met en évidence les grandes structures, avec légende et titre.

## Les images satellites et les outils numériques
Les **images satellites**, les systèmes d’information géographique (**SIG**) et le **GPS** permettent des cartes à jour, mais ils se lisent aussi avec précaution (date, résolution, traitement).

> Une carte n’est pas le territoire : chaque choix de représentation oriente la lecture.

!> L’erreur classique : lire une carte choroplèthe comme si les couleurs représentaient des quantités totales. Elle doit représenter des taux, des densités ou des valeurs relatives.

## Cas pratique
*Situation.* Sur une carte IGN au 1 : 25 000, deux points sont séparés de 4 cm ; l’équidistance est de 10 m ; une différence de deux courbes de niveau les sépare.

*Analyse.* Distance réelle : 4 cm × 250 m = 1 000 m, soit **1 km**. Dénivelé : deux courbes d’équidistance 10 m, soit 20 m. Pente : 20 / 1 000 × 100 = **2 %**.

*Conclusion.* La pente est faible. À titre de comparaison, une route de montagne signalée à 10 % monte de 10 m tous les 100 m. Le calcul est un outil, mais il faut toujours préciser l’échelle et la source.`,
          },
          questions: [
            ['Que signifie l’échelle 1 : 25 000 ?', ['1 cm représente 250 m', '1 cm représente 25 km', '1 cm représente 25 m', '1 cm représente 2,5 km'], 0, '25 000 cm = 250 m.'],
            ['Que relient les courbes de niveau ?', ['Des points de même altitude', 'Des points de même population', 'Des villes', 'Des fleuves'], 0, 'Elles figurent le relief.'],
            ['Que révèlent des courbes de niveau serrées ?', ['Une pente forte', 'Une plaine', 'Un lac', 'Une forêt'], 0, 'Beaucoup de dénivelé sur peu de distance.'],
            ['Que désigne l’équidistance ?', ['La différence d’altitude entre deux courbes consécutives', 'La distance entre deux villes', 'L’échelle de la carte', 'La largeur d’une route'], 0, 'Par exemple 10 m.'],
            ['Quelle carte représente des aplats de couleur pour des taux ou densités ?', ['La carte choroplèthe', 'La carte de flux', 'Le cartogramme', 'La carte topographique'], 0, 'Elle s’emploie pour des valeurs relatives.'],
            ['Quel auteur a formalisé la sémiologie graphique ?', ['Jacques Bertin', 'Fernand Braudel', 'Paul Vidal de La Blache', 'Élisée Reclus'], 0, 'Il définit les variables visuelles.'],
            ['Quelle variable visuelle convient pour une information qualitative ?', ['La couleur', 'La taille', 'La valeur', 'Le dégradé du clair au foncé'], 0, 'La couleur distingue sans classer.'],
            ['Pour représenter le nombre total d’habitants des régions, on préfère…', ['Des cercles proportionnels', 'Une carte choroplèthe', 'Un dégradé unique', 'Une carte sans légende'], 0, 'Les quantités brutes se représentent par des symboles proportionnels.'],
            ['Une carte est une représentation neutre du territoire.', ['Vrai', 'Faux'], 1, 'Elle est une construction : choix de source, de classes, de projection.'],
            ['Sur une carte au 1 : 25 000, 4 cm représentent…', ['1 km', '100 m', '10 km', '4 km'], 0, '4 × 250 m = 1 000 m.'],
            ['Dénivelé de 20 m sur 1 000 m : quelle pente ?', ['2 %', '20 %', '0,2 %', '12 %'], 0, '20 / 1 000 × 100 = 2 %.'],
            ['Quelle est la bonne démarche pour lire un paysage ?', ['Décrire, analyser, expliquer', 'Expliquer d’abord, décrire après', 'Seulement dessiner', 'Citer les chiffres d’un livre'], 0, 'On ne peut expliquer que ce que l’on a décrit.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La population mondiale',
          axe: 'Géographie — 1re année',
          lecon: {
            titre: 'Huit milliards d’humains : répartition, croissance et transitions',
            cours: `La population mondiale a atteint **8 milliards** d’habitants à la fin de **2022** (estimation des Nations unies). Cette croissance est récente à l’échelle de l’histoire : environ 1 milliard vers 1804, 2 milliards en 1927, 3 en 1960, 4 en 1974, 5 en 1987, 6 en 1999, 7 en 2011 environ. L’humanité a mis plus d’un siècle pour passer de 1 à 2 milliards, mais seulement une douzaine d’années pour chaque milliard supplémentaire depuis la fin du XXe siècle.

## Une répartition très inégale
L’**Asie** concentre près de 60 % des habitants. La **Chine** et l’**Inde** dépassent chacune 1,4 milliard d’habitants ; l’Inde a dépassé la Chine en 2023. Les fortes **densités** se trouvent dans les grandes plaines alluviales (vallée du Gange, delta du Yangzi), en Europe occidentale, sur les littoraux. De vastes espaces sont presque vides : déserts, forêts boréales, hautes montagnes, régions polaires. Environ **56 %** des habitants vivent dans des **villes** (début des années 2020).

## Les notions de démographie
- **Natalité** et **mortalité** : naissances et décès pour 1 000 habitants par an (en ‰).
- **Taux d’accroissement naturel** = natalité − mortalité.
- **Solde migratoire** = entrées − sorties.
- **Indice synthétique de fécondité (ISF)** : nombre moyen d’enfants par femme. Le seuil de **renouvellement** des générations est d’environ **2,1** dans les pays développés.
- **Espérance de vie à la naissance** : plus de 70 ans en moyenne mondiale, avec de forts écarts.
- **Pyramide des âges** : répartition par sexe et âge, qui révèle la dynamique d’une population.

## La transition démographique
Le modèle décrit le passage d’un régime à natalité et mortalité fortes à un régime où elles sont faibles.
| Phase | Natalité | Mortalité | Croissance |
| 1. Régime traditionnel | Élevée | Élevée | Faible |
| 2. Baisse de la mortalité | Élevée | Baisse | Forte |
| 3. Baisse de la natalité | Baisse | Faible | Ralentissement |
| 4. Régime moderne | Faible | Faible | Faible ou nulle |

L’Europe a connu cette transition au XIXe siècle ; de nombreux pays d’Afrique subsaharienne sont encore en phase de forte croissance (ISF élevé), tandis que l’Asie orientale, l’Amérique latine entrent dans la phase finale. La **Chine** a mené entre 1979 et 2015 une politique de l’enfant unique ; elle fait face à un vieillissement rapide.

## Les débats : Malthus
**Thomas Malthus** (Essai sur le principe de population, 1798) affirme que la population croît plus vite que les subsistances : famines et guerres rétablissent l’équilibre. Cette thèse a été démentie dans de nombreux pays par les progrès agricoles, mais le débat sur les ressources, l’alimentation et l’environnement demeure.

## Les défis
- **Vieillissement** : Japon, Europe, bientôt Chine.
- **Jeunesse** et emploi : Afrique subsaharienne.
- **Migrations** : internes (exode rural) et internationales.
- **Urbanisation** : mégapoles, bidonvilles.

> La population mondiale croît encore, mais de plus en plus lentement : le défi est moins la croissance globale que la diversité des situations.

!> L’erreur classique : confondre taux d’accroissement naturel et croissance totale. La croissance totale intègre aussi le solde migratoire.

## Cas pratique
*Situation.* Un pays a une natalité de 30 ‰ et une mortalité de 10 ‰. Quel est son taux d’accroissement naturel, et en combien de temps la population double-t-elle, à rythme constant, sans migrations ?

*Analyse.* Accroissement naturel : 30 − 10 = 20 ‰, soit 2 %. Par la règle des 70 (temps de doublement ≈ 70 divisé par le taux en %), le doublement prend environ 35 ans.

*Conclusion.* Le pays est en phase 2 de la transition (mortalité en baisse, natalité encore élevée). La structure par âge est jeune, ce qui prépare une croissance durable, même si la fécondité baisse.`,
          },
          questions: [
            ['À quelle date la population mondiale atteint-elle 8 milliards ?', ['Fin 2022', '1999', '1927', '2050'], 0, 'Selon l’ONU.'],
            ['Quel continent regroupe près de 60 % des habitants ?', ['L’Asie', 'L’Afrique', 'L’Europe', 'L’Amérique'], 0, 'L’Asie est la plus peuplée.'],
            ['Que désigne l’ISF ?', ['Le nombre moyen d’enfants par femme', 'Le taux de mortalité', 'L’espérance de vie', 'La densité'], 0, 'Indice synthétique de fécondité.'],
            ['Quel est le seuil de renouvellement des générations dans les pays développés ?', ['2,1 enfants par femme', '1 enfant', '4 enfants', '6 enfants'], 0, 'Environ 2,1.'],
            ['Que calcule-t-on par natalité moins mortalité ?', ['Le taux d’accroissement naturel', 'Le solde migratoire', 'La densité', 'L’ISF'], 0, 'Exprimé en pour mille ou en pourcentage.'],
            ['Quelle est la caractéristique de la phase 2 de la transition démographique ?', ['Baisse de la mortalité, natalité élevée', 'Natalité et mortalité faibles', 'Natalité et mortalité élevées', 'Baisse de la natalité seule'], 0, 'C’est la phase de forte croissance.'],
            ['Qui publie l’Essai sur le principe de population en 1798 ?', ['Malthus', 'Marx', 'Smith', 'Ricardo'], 0, 'Il craint que la population dépasse les subsistances.'],
            ['Quelle politique chinoise a duré de 1979 à 2015 ?', ['L’enfant unique', 'La révolution culturelle', 'Le grand bond en avant', 'La politique des deux enfants'], 0, 'Elle a accéléré le vieillissement.'],
            ['La densité est le rapport entre la population et la superficie.', ['Vrai', 'Faux'], 0, 'On l’exprime en habitants par km².'],
            ['Quelle part de la population mondiale vit en ville au début des années 2020 ?', ['Environ 56 %', 'Environ 15 %', 'Environ 30 %', 'Environ 90 %'], 0, 'Plus de la moitié des humains.'],
            ['Avec natalité 30 ‰ et mortalité 10 ‰, quel est le taux d’accroissement naturel ?', ['2 %', '4 %', '0,2 %', '40 %'], 0, '20 ‰ = 2 %.'],
            ['Quel pays dépasse la Chine en population en 2023 ?', ['L’Inde', 'Les États-Unis', 'L’Indonésie', 'Le Pakistan'], 0, 'L’Inde est désormais le pays le plus peuplé.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les territoires de la France',
          axe: 'Géographie — 1re année',
          lecon: {
            titre: 'Des territoires multiples : organisation, contrastes et aménagement',
            cours: `Le **territoire** est un espace approprié, organisé et géré par un groupe humain ou une institution. La France est un territoire à la fois **centralisé** par son histoire et **diversifié** par ses paysages, ses densités, ses statuts.

## Les grandes données
La France métropolitaine couvre environ **550 000 km²** (la plus grande superficie de l’Union européenne). Avec l’outre-mer, la population totale est d’environ **68 millions** d’habitants. Elle compte **13 régions métropolitaines** (depuis la réforme de 2016, qui a réduit le nombre de régions de 22 à 13), **101 départements** (dont 5 outre-mer : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte) et environ **35 000 communes**, nombre très élevé en Europe.

## L’outre-mer
Les **territoires ultramarins** (Antilles, Guyane, La Réunion, Mayotte, Polynésie française, Nouvelle-Calédonie, Saint-Pierre-et-Miquelon…) ont des statuts divers. Ils donnent à la France une **zone économique exclusive (ZEE)** d’environ 10 millions de km², la deuxième du monde après celle des États-Unis, et une présence dans tous les océans.

## Les contrastes de peuplement
- **Paris** et son aire urbaine (environ 13 millions d’habitants) dominent. Les autres grandes aires sont Lyon, Marseille-Aix, Toulouse, Lille, Bordeaux.
- La **diagonale** allant de la Meuse aux Landes, dite « diagonale du vide » ou « diagonale aride », est peu densément peuplée.
- Les **littoraux** attirent (**littoralisation**), ainsi que les grandes vallées et les métropoles de l’Ouest et du Sud (**héliotropisme**).
- L’idée d’un **« Paris et le désert français »** (Jean-François Gravier, 1947) a nourri la politique d’aménagement.

## Organisation administrative et décentralisation
La France a longtemps eu un État très centralisé. Les **lois Defferre de 1982-1983** ouvrent la **décentralisation** : les collectivités (communes, départements, régions) gagnent des compétences et des budgets. La réforme constitutionnelle de **2003** inscrit l’organisation décentralisée de la République. Les lois **MAPTAM** (2014) et **NOTRe** (2015) renforcent les métropoles et les régions. Les **intercommunalités** regroupent les communes pour gérer ensemble des services.
| Niveau | Compétences principales (exemples) |
| Commune | État civil, école primaire, urbanisme |
| Département | Action sociale, collèges, routes départementales |
| Région | Lycées, transports, développement économique |
| État | Défense, justice, politique nationale |

## L’aménagement du territoire
Pour réduire les inégalités, l’État crée la **DATAR** (1963), qui pilote l’aménagement : métropoles d’équilibre, grandes infrastructures (autoroutes, **TGV** : première ligne Paris-Lyon en 1981), pôles de compétitivité. L’aménagement s’accompagne aujourd’hui d’enjeux de **transition écologique**, de **desserte numérique** et de **services publics** dans les territoires ruraux.

## Des territoires en recomposition
- La **métropolisation** concentre emplois et fonctions supérieures dans les grandes villes.
- Les **espaces ruraux** sont diversifiés : périurbains, ruraux dynamiques, ruraux en déclin.
- Les **quartiers prioritaires** de la politique de la ville cumulent des difficultés.

> Un territoire est à la fois un espace physique, un cadre administratif et une réalité vécue.

!> L’erreur classique : opposer simplement « Paris » et « province ». Les situations sont contrastées : des métropoles dynamiques, des villes moyennes en difficulté, des campagnes très variées.

## Cas pratique
*Sujet.* « Les inégalités territoriales en France : comment l’État tente-t-il de les réduire ? »

*Analyse.* Constats : concentration à Paris, diagonale peu dense, inégalités entre métropoles et villes moyennes. Politiques : DATAR (1963), grandes infrastructures (TGV), décentralisation (1982-1983), politique de la ville, fonds européens.

*Conclusion.* Ces politiques réduisent certains écarts (accessibilité), mais la métropolisation les creuse parfois. L’enjeu actuel est de concilier compétitivité des métropoles et équité des territoires.`,
          },
          questions: [
            ['Combien de régions la France métropolitaine compte-t-elle depuis 2016 ?', ['13', '22', '18', '27'], 0, 'La réforme les fait passer de 22 à 13.'],
            ['Quelle superficie couvre la France métropolitaine ?', ['Environ 550 000 km²', 'Environ 55 000 km²', 'Environ 5 millions de km²', 'Environ 1 million de km²'], 0, 'C’est un des plus grands pays de l’Union européenne.'],
            ['Que désigne la ZEE ?', ['La zone économique exclusive maritime', 'Une zone d’éducation', 'Une zone d’échange européen', 'Un parc national'], 0, 'Elle s’étend jusqu’à 200 milles marins des côtes.'],
            ['Quelle loi ouvre la décentralisation en 1982 ?', ['La loi Defferre', 'La loi Ferry', 'La loi Veil', 'La loi Pasqua'], 0, 'Gaston Defferre, ministre de l’Intérieur.'],
            ['Quel organisme d’aménagement est créé en 1963 ?', ['La DATAR', 'La SNCF', 'Le CNRS', 'Le Sénat'], 0, 'Elle pilote l’aménagement du territoire.'],
            ['Quelle première ligne TGV ouvre en 1981 ?', ['Paris-Lyon', 'Paris-Lille', 'Paris-Bordeaux', 'Paris-Strasbourg'], 0, 'Elle ouvre la grande vitesse en France.'],
            ['Qu’est-ce que la diagonale du vide ?', ['Un axe peu dense de la Meuse aux Landes', 'Une rivière', 'Une autoroute', 'Une frontière'], 0, 'Elle désigne des espaces ruraux à faible densité.'],
            ['Quel auteur publie Paris et le désert français en 1947 ?', ['Jean-François Gravier', 'Fernand Braudel', 'Jacques Bertin', 'Paul Vidal de La Blache'], 0, 'L’ouvrage inspire l’aménagement.'],
            ['La France compte environ 35 000 communes.', ['Vrai', 'Faux'], 0, 'Un nombre très élevé en Europe.'],
            ['Que désigne l’héliotropisme ?', ['L’attraction exercée par le Sud et l’Ouest ensoleillés', 'Un type de climat', 'Une loi de 2015', 'Une région administrative'], 0, 'Phénomène de migration vers les régions plus ensoleillées.'],
            ['À quel niveau relèvent surtout les lycées ?', ['La région', 'La commune', 'Le département', 'L’État seul'], 0, 'Les collèges relèvent du département.'],
            ['Pourquoi dit-on que la métropolisation peut creuser des inégalités ?', ['Elle concentre emplois et fonctions supérieures dans les grandes villes', 'Elle supprime les villes', 'Elle ferme les routes', 'Elle réduit les salaires partout'], 0, 'Les territoires non métropolitains peuvent décrocher.'],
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
