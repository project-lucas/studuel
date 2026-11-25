// ÉCOLOGIE ET ÉVOLUTION — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-ecologie-evolution`, classe « L2 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-ecologie-evolution',
  nom: 'Écologie et évolution',

  titreMigration: 'ÉCOLOGIE ET ÉVOLUTION L2 BIO — POPULATIONS, INTERACTIONS, SÉLECTION, PHYLOGÉNIE (4 chapitres)',

  motif: `Contenu de la matière bio-ecologie-evolution de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Quatre chapitres : la dynamique des populations, les interactions entre espèces, la sélection
naturelle et l’adaptation, la phylogénie. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La dynamique des populations',
          axe: 'Écologie et évolution — 2e année',
          lecon: {
            titre: 'Croître, plafonner, survivre : les modèles de populations',
            cours: `Une **population** est un ensemble d’individus d’une même espèce vivant dans un même lieu. Son effectif N varie par les naissances et l’immigration (entrées), les décès et l’émigration (sorties). La dynamique des populations décrit et modélise ces variations.

## La croissance exponentielle
En milieu non limitant, chaque individu contribue de la même façon à la croissance. Le **taux d’accroissement intrinsèque r** est la différence entre le taux de natalité et le taux de mortalité par individu. On écrit dN/dt = r × N, ce qui donne N(t) = N0 × e^(r × t). La courbe en J est celle d’une population qui colonise un milieu riche. Si r > 0, la population croît ; si r < 0, elle décline ; si r = 0, elle est stable. On utilise aussi le **taux de multiplication λ** = e^r par unité de temps : λ > 1 pour une croissance.

## La croissance logistique
Les ressources sont finies : la croissance est freinée par la densité. L’effectif tend vers la **capacité limite K** du milieu. On écrit dN/dt = r × N × (1 − N / K). La courbe est en **S** (sigmoïde). Le taux de croissance de la population est maximal pour **N = K/2**, nul à N = K, et négatif au-delà (l’effectif est ramené vers K). Les facteurs **densité-dépendants** (compétition, maladies, prédation) augmentent avec N ; les facteurs **densité-indépendants** (gel, sécheresse, incendie) agissent quelle que soit la densité.

## Les stratégies démographiques
| Stratégie | Caractéristiques | Exemples |
| Stratégie r | Maturité précoce, nombreux petits, peu de soins parentaux, forte mortalité juvénile | Insectes, algues, rongeurs |
| Stratégie K | Maturité tardive, peu de petits, soins parentaux, vie longue | Éléphants, grands mammifères |

Il s’agit d’un continuum et non de deux catégories strictes ; la stratégie r domine dans les milieux instables, la stratégie K dans les milieux stables et saturés.

## Structure et tables de vie
Une **pyramide des âges** décrit la répartition par classes d’âge : une base large annonce une croissance. Une **table de vie** donne par classe d’âge x : la survie lx (proportion des individus nés encore vivants) et la fécondité mx (nombre moyen de descendants femelles par femelle). Le **taux net de reproduction** R0 = somme de lx × mx : si R0 > 1, la population croît. Les **courbes de survie** se classent en trois types : **type I** (mortalité surtout tardive : humain, grands mammifères), **type II** (mortalité constante : oiseaux), **type III** (forte mortalité précoce : poissons, huîtres, plantes à graines).

## Les métapopulations
Une **métapopulation** est un ensemble de populations locales reliées par des migrations. Des populations locales peuvent s’éteindre puis être recolonisées à partir d’autres taches d’habitat : la persistance de l’espèce repose sur cet équilibre extinction-colonisation. La fragmentation des habitats menace ce fonctionnement.

> La croissance exponentielle est un régime transitoire ; sur la durée, la densité finit par freiner toute population.

!> L’erreur classique : croire que le taux de croissance maximal est atteint à N = K. À N = K, la croissance est nulle ; elle est maximale à K/2.

## Cas pratique
*Situation.* Une population de 100 individus croît avec r = 0,2 par an sans limitation. Une autre, logistique, a r = 0,4 par an, K = 1 000 et N = 500.

*Analyse.* Pour la première, N(5) = 100 × e^(0,2 × 5) = 100 × e = environ 272 individus après 5 ans. Pour la seconde, dN/dt = 0,4 × 500 × (1 − 500/1 000) = 0,4 × 500 × 0,5 = 100 individus par an. Comme 500 = K/2, c’est le taux de croissance maximal de cette population.

*Conclusion.* La population exponentielle passe de 100 à environ 272 individus en 5 ans, tandis que la population logistique gagne 100 individus par an à K/2 puis ralentit en approchant de K.`,
          },
          questions: [
            ['Que représente K dans le modèle logistique ?', ['Le taux de natalité', 'La capacité limite du milieu', 'Le taux de mortalité', 'Le nombre de migrants'], 1, 'K est l’effectif maximal que le milieu peut supporter durablement.'],
            ['Quelle est la forme de la courbe de croissance logistique ?', ['En J', 'En S', 'Linéaire', 'En cloche'], 1, 'Elle est sigmoïde : croissance rapide puis plateau à K.'],
            ['Pour quelle valeur de N le taux de croissance logistique est-il maximal ?', ['N = 0', 'N = K/2', 'N = K', 'N = 2K'], 1, 'Le produit N × (1 − N/K) est maximal à N = K/2.'],
            ['Dans une croissance exponentielle avec r = 0, la population…', ['Croît', 'Décline', 'Reste stable', 'S’éteint'], 2, 'Naissances et décès se compensent : dN/dt = 0.'],
            ['Une population exponentielle de 100 individus avec r = 0,2 par an atteint environ combien d’individus après 5 ans ?', ['200', '272', '500', '1 000'], 1, 'N = 100 × e^(1) = environ 272.'],
            ['Quel exemple est un facteur densité-dépendant ?', ['Un gel exceptionnel', 'Une épidémie qui se propage mieux quand la densité augmente', 'Un incendie', 'Une sécheresse'], 1, 'La transmission d’un agent infectieux dépend de la densité des hôtes.'],
            ['Quelle stratégie est typique d’une espèce à stratégie r ?', ['Peu de petits avec soins parentaux', 'Nombreux petits, maturité précoce', 'Longévité élevée', 'Maturité très tardive'], 1, 'Les espèces r misent sur la quantité de descendants dans des milieux instables.'],
            ['Quelle courbe de survie correspond aux huîtres, à forte mortalité précoce ?', ['Type I', 'Type II', 'Type III', 'Aucune'], 2, 'Le type III montre une forte mortalité des jeunes puis une survie élevée des survivants.'],
            ['Une table de vie donne R0 = 1,4. Que prévoit-on ?', ['Une population en déclin', 'Une population stable', 'Une population qui croît', 'Une extinction immédiate'], 2, 'R0 supérieur à 1 signifie que chaque femelle est remplacée par plus d’une fille.'],
            ['Dans une population logistique, N = K. Quelle est la valeur de dN/dt ?', ['r × K', '0', 'r', 'Négative'], 1, 'Le facteur (1 − N/K) vaut 0 : la population est à l’équilibre.'],
            ['Une métapopulation persiste grâce à…', ['L’absence totale d’extinction locale', 'Un équilibre entre extinctions locales et recolonisations', 'Une croissance exponentielle', 'La disparition des migrations'], 1, 'Les taches vides sont recolonisées à partir des taches occupées.'],
            ['Une pyramide des âges à base très large traduit…', ['Une population vieillissante qui décline', 'Une population jeune en croissance', 'Une absence de reproduction', 'Une mortalité constante'], 1, 'Beaucoup de jeunes annoncent des naissances à venir, donc une croissance.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les interactions entre espèces',
          axe: 'Écologie et évolution — 2e année',
          lecon: {
            titre: 'Compétition, prédation, mutualisme : la toile des interactions',
            cours: `Aucune espèce ne vit isolée : les individus de chaque population interagissent avec d’autres espèces. On classe les interactions selon leur effet sur chaque partenaire (positif +, négatif −, nul 0).

## La classification
| Interaction | Effet sur A | Effet sur B | Exemple |
| Compétition | − | − | Deux plantes pour la lumière |
| Prédation | + (prédateur) | − (proie) | Lynx et lièvre |
| Parasitisme | + | − | Ténia et hôte |
| Mutualisme | + | + | Mycorhizes, pollinisation, lichens |
| Commensalisme | + | 0 | Rémora et requin |
| Amensalisme | 0 | − | Une plante qui libère un toxique inhibant sa voisine |

## La compétition et la niche
La **niche écologique** d’une espèce est l’ensemble des conditions et des ressources dont elle a besoin. La **niche fondamentale** est celle que l’espèce occuperait sans concurrent ; la **niche réalisée** est celle qu’elle occupe réellement en présence de compétiteurs, toujours plus étroite ou égale. Le **principe d’exclusion compétitive** (Gause) énonce que deux espèces ayant exactement la même niche ne peuvent coexister durablement : l’une élimine l’autre. La coexistence est possible quand les niches diffèrent (**partage des ressources**), ce qui peut conduire à un **déplacement de caractères** (évolution divergente quand les espèces sont en contact).

Le modèle de **Lotka-Volterra** étend l’équation logistique : la croissance de chaque espèce est freinée par sa propre densité et par celle de l’autre, pondérée par un coefficient de compétition.

## La prédation
Prédateurs et proies s’exercent des pressions réciproques. Le modèle de Lotka-Volterra proie-prédateur donne des **oscillations couplées** : la hausse des proies fait croître les prédateurs, qui font décroître les proies, puis les prédateurs, etc. Les cycles de lynx et de lièvre d’Amérique du Nord, appuyés sur les registres de fourrures, en sont un exemple classique, même si la disponibilité en végétation joue aussi. Les proies développent des défenses (camouflage, toxines, mimétisme) et les prédateurs des contre-adaptations : c’est une **course aux armements** (coévolution).

## Parasitisme et mutualisme
Le parasite tire profit d’un hôte qu’il affaiblit sans le tuer immédiatement ; le **parasitoïde** finit par tuer son hôte. Les **mutualismes** sont fréquents : mycorhizes (champignon-racine, échange de phosphore contre du carbone), nodosités des légumineuses (rhizobium), lichens (champignon-algue), pollinisation, flore intestinale. Un mutualisme peut être **obligatoire** (les partenaires ne survivent pas l’un sans l’autre) ou facultatif.

## Les espèces clés de voûte
Une **espèce clé de voûte** a un effet sur la communauté sans proportion avec son abondance. Dans l’expérience de **Paine** (1966) sur la côte du Pacifique, l’élimination de l’étoile de mer prédatrice *Pisaster* a entraîné la domination des moules, puis la chute du nombre d’espèces de 15 à 8 environ. La prédation y maintenait la diversité en limitant la compétition.

> Une interaction se décrit par ses deux signes : un hôte parasité et une proie sont tous deux perdants, tandis que le parasite et le prédateur y gagnent.

!> L’erreur classique : confondre niche fondamentale et niche réalisée. En présence de compétiteurs, la niche réalisée est plus restreinte que la niche fondamentale, jamais plus large.

## Cas pratique
*Situation.* Gause cultive en tube deux paramécies, *Paramecium aurelia* et *P. caudatum*, avec une nourriture bactérienne constante. Seules, chaque espèce croît selon une courbe logistique. Mises ensemble, *P. caudatum* décline puis disparaît, *P. aurelia* persiste.

*Analyse.* Les deux espèces utilisent la même ressource et la même niche : la compétition est maximale. *P. aurelia* a un avantage (croissance plus rapide à faible nourriture). Leurs courbes isolées montrent que chacune est viable seule, ce qui exclut un défaut du milieu.

*Conclusion.* C’est une illustration de l’exclusion compétitive : à niches identiques, une seule espèce subsiste. En revanche, pour une paire comme *P. aurelia* et *P. bursaria*, qui exploitent des zones différentes du tube, la coexistence a été observée.`,
          },
          questions: [
            ['Dans quel type d’interaction les deux partenaires sont-ils gagnants ?', ['Compétition', 'Parasitisme', 'Mutualisme', 'Amensalisme'], 2, 'Le mutualisme est une interaction +/+.'],
            ['Que dit le principe d’exclusion compétitive ?', ['Deux espèces de même niche peuvent coexister indéfiniment', 'Deux espèces de niche identique ne coexistent pas durablement', 'La compétition n’existe qu’au sein d’une espèce', 'Les proies éliminent les prédateurs'], 1, 'Gause : à niches identiques, l’une des espèces élimine l’autre.'],
            ['Comment la niche réalisée se compare-t-elle à la niche fondamentale ?', ['Elle est plus large', 'Elle est plus étroite ou égale', 'Elle est toujours nulle', 'Elle est indépendante'], 1, 'La compétition et la prédation restreignent la niche réellement occupée.'],
            ['Le rémora fixé sur un requin illustre…', ['Le mutualisme', 'Le commensalisme', 'La compétition', 'Le parasitisme'], 1, 'Le rémora profite des restes (+), le requin n’est pas affecté (0).'],
            ['Dans l’expérience de Paine, que se passe-t-il quand on retire l’étoile de mer Pisaster ?', ['La diversité augmente', 'La diversité diminue car les moules dominent', 'Rien ne change', 'Les moules disparaissent'], 1, 'La prédation sur les moules empêchait l’exclusion des autres espèces.'],
            ['Pisaster est dite espèce clé de voûte parce que…', ['Elle est la plus abondante', 'Son effet sur la communauté dépasse son abondance', 'Elle est un producteur', 'Elle est un parasite'], 1, 'Une espèce clé de voûte a un impact disproportionné.'],
            ['Que prévoit le modèle de Lotka-Volterra proie-prédateur ?', ['Un équilibre sans variation', 'Des oscillations couplées des deux populations', 'La disparition des proies', 'Une croissance exponentielle des deux espèces'], 1, 'Les effectifs oscillent avec un décalage entre proies et prédateurs.'],
            ['Quelle interaction décrit un ténia dans l’intestin humain ?', ['Mutualisme', 'Commensalisme', 'Parasitisme', 'Amensalisme'], 2, 'Le ténia profite de l’hôte (+) qu’il affaiblit (−).'],
            ['Quel échange caractérise une mycorhize ?', ['Du phosphore du champignon contre du carbone de la plante', 'De l’azote de la plante contre du fer', 'De l’eau du champignon contre de la lumière', 'Aucun échange'], 0, 'Le champignon apporte eau et phosphore, la plante des sucres issus de la photosynthèse.'],
            ['Une plante libère un composé qui inhibe la germination de ses voisines sans en tirer avantage direct. Cette interaction est…', ['Un commensalisme', 'Un amensalisme', 'Un mutualisme', 'Une prédation'], 1, 'L’amensalisme est une interaction 0/− : l’une des espèces nuit sans bénéfice pour elle.'],
            ['Deux espèces voisines se ressemblent peu là où elles coexistent mais davantage là où elles vivent séparément. Ce phénomène est…', ['Un déplacement de caractères', 'Une dérive génétique', 'Un goulot d’étranglement', 'Une convergence'], 0, 'La compétition favorise une divergence des caractères en zone de contact.'],
            ['Dans l’expérience de Gause, quelle observation montre que le milieu convient à chaque espèce ?', ['Chaque espèce cultivée seule croît selon une courbe logistique', 'Les deux espèces s’éteignent ensemble', 'Aucune des deux ne se reproduit', 'La nourriture est en excès'], 0, 'La croissance en culture pure prouve que l’exclusion vient de la compétition.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La sélection naturelle et l’adaptation',
          axe: 'Écologie et évolution — 2e année',
          lecon: {
            titre: 'Variation, fitness, dérive : les mécanismes de l’évolution',
            cours: `L’évolution est la modification, au fil des générations, de la composition génétique des populations. Plusieurs mécanismes y contribuent : mutation, sélection naturelle, dérive génétique, flux de gènes.

## Les conditions de la sélection naturelle
La sélection naturelle suppose trois conditions : une **variation** des caractères entre individus, une **hérédité** d’une partie de cette variation, et une **reproduction différentielle** liée à ces caractères. L’individu le plus « adapté » est celui qui laisse le plus de descendants : c’est sa **valeur sélective** (ou **fitness**), mesurée par sa contribution relative à la génération suivante. Elle ne vise pas un but : elle trie une variation existante, issue de mutations aléatoires.

## Trois modes de sélection
| Mode | Effet | Exemple |
| Directionnelle | Favorise un extrême | Mélanisme industriel de la phalène du bouleau |
| Stabilisatrice | Favorise les valeurs moyennes | Poids de naissance humain |
| Disruptive | Favorise les deux extrêmes | Bec du pyréneste ponctué selon la dureté des graines |

La **phalène du bouleau** (*Biston betularia*) en est l’illustration classique : en Angleterre industrielle, les troncs noircis par la suie ont favorisé la forme sombre, moins repérée par les oiseaux (expériences de Kettlewell, années 1950), puis la dépollution a inversé la tendance.

## L’avantage de l’hétérozygote
Quand l’hétérozygote est favorisé, un allèle défavorable à l’état homozygote se maintient. L’**allèle de la drépanocytose** (hémoglobine S) donne une anémie grave chez l’homozygote, mais l’hétérozygote est partiellement protégé contre le **paludisme** à *Plasmodium falciparum* : la fréquence de l’allèle est élevée dans les régions impaludées d’Afrique.

## Calculer l’effet d’une sélection
Pour un gène à deux allèles de fréquences p et q avec un homozygote récessif **létal** (aa ne se reproduit pas), la fréquence de l’allèle a à la génération suivante est q’ = q / (1 + q). Après t générations, 1/q(t) = 1/q0 + t : le recul de l’allèle récessif est donc **lent** car les hétérozygotes le cachent.

## Les autres forces évolutives
- **La dérive génétique** : variation aléatoire des fréquences alléliques, surtout marquée dans les petites populations (effet fondateur, goulot d’étranglement), qui peut fixer ou éliminer un allèle indépendamment de son effet.
- **Le flux de gènes** (migration) : homogénéise les populations.
- **La mutation** : source ultime de variation, rare et aléatoire.
- **La sélection sexuelle** : un caractère favorise l’accès aux partenaires, comme la queue du paon, parfois au détriment de la survie.

## Adaptation et exaptation
Une **adaptation** est un caractère dont la forme actuelle a été façonnée par la sélection pour sa fonction. L’**exaptation** désigne un caractère qui a pris une nouvelle fonction (les plumes, d’abord isolantes, puis utilisées pour le vol). La sélection naturelle explique aussi l’évolution de la **résistance aux antibiotiques** chez les bactéries : l’antibiotique sélectionne les mutants résistants déjà présents.

> La sélection trie la variation, la mutation la fournit, la dérive la brouille au hasard.

!> L’erreur classique : croire que les individus s’adaptent pendant leur vie et transmettent cette adaptation. Ce sont les fréquences des allèles dans la population qui changent, pas le génome d’un individu.

## Cas pratique
*Situation.* Un allèle récessif létal a pour fréquence initiale q = 0,2 dans une population panmictique. On cherche sa fréquence après une génération puis après cinq générations.

*Analyse.* Après une génération : q’ = 0,2 / (1 + 0,2) = 0,2 / 1,2 = environ 0,167. Pour cinq générations, on utilise 1/q(t) = 1/q0 + t : 1/q0 = 5, donc 1/q(5) = 5 + 5 = 10 et q(5) = 0,1.

*Conclusion.* La fréquence de l’allèle est divisée par deux en cinq générations seulement (de 0,2 à 0,1), et le recul ralentit à mesure que l’allèle devient rare, parce que la plupart des copies résident chez des hétérozygotes protégés.`,
          },
          questions: [
            ['Quelle condition n’est PAS nécessaire à la sélection naturelle ?', ['La variation des caractères', 'L’hérédité des caractères', 'Un but vers lequel l’espèce évolue', 'Une reproduction différentielle'], 2, 'La sélection n’a pas de but : elle trie la variation héritable.'],
            ['Qu’appelle-t-on valeur sélective (fitness) ?', ['La force physique de l’individu', 'La contribution relative d’un génotype à la génération suivante', 'La durée de vie', 'La taille de l’individu'], 1, 'C’est le succès reproducteur mesuré en descendants.'],
            ['La sélection qui favorise les individus de taille moyenne et élimine les extrêmes est…', ['Directionnelle', 'Stabilisatrice', 'Disruptive', 'Sexuelle'], 1, 'La sélection stabilisatrice réduit la variance autour de la moyenne.'],
            ['Pourquoi l’allèle de la drépanocytose se maintient-il dans les zones à paludisme ?', ['Il rend les homozygotes résistants', 'Les hétérozygotes ont un avantage contre le paludisme', 'Il apparaît à chaque génération par mutation seule', 'Le paludisme le fait muter'], 1, 'L’avantage de l’hétérozygote maintient l’allèle malgré le désavantage des homozygotes.'],
            ['Un allèle récessif létal a q = 0,2. Quelle est q à la génération suivante ?', ['0,10', '0,167', '0,20', '0,25'], 1, 'q’ = q / (1 + q) = 0,2 / 1,2.'],
            ['Pourquoi l’élimination d’un allèle récessif létal est-elle lente ?', ['Parce qu’il mute en permanence', 'Parce que les hétérozygotes le portent sans être éliminés', 'Parce que la dérive l’en empêche', 'Parce qu’il est dominant'], 1, 'Seuls les homozygotes récessifs sont éliminés ; la majorité des copies sont chez des hétérozygotes.'],
            ['La dérive génétique a l’effet le plus marqué dans…', ['Les très grandes populations', 'Les petites populations', 'Les populations infinies', 'Les populations sans mutation'], 1, 'Le hasard de l’échantillonnage des gamètes pèse davantage quand l’effectif est faible.'],
            ['Un petit groupe fonde une nouvelle population isolée avec des fréquences alléliques différentes de la population d’origine. C’est…', ['Un effet fondateur', 'Une sélection stabilisatrice', 'Un mutualisme', 'Un flux de gènes'], 0, 'L’effet fondateur est une forme de dérive liée à un échantillonnage restreint.'],
            ['La résistance aux antibiotiques d’une population bactérienne s’explique par…', ['Une adaptation acquise par chaque bactérie pendant le traitement', 'La sélection de mutants résistants préexistants', 'Un besoin de la bactérie de résister', 'La disparition des mutations'], 1, 'L’antibiotique est le facteur de sélection, non la cause de la mutation.'],
            ['La queue du paon, coûteuse pour la survie, s’explique surtout par…', ['La sélection sexuelle', 'La dérive génétique seule', 'Le flux de gènes', 'La sélection stabilisatrice sur la survie'], 0, 'Les femelles préfèrent les mâles à plumage élaboré.'],
            ['L’exaptation désigne…', ['Un caractère disparu', 'Un caractère qui a pris une fonction nouvelle', 'Une mutation létale', 'Une migration'], 1, 'Les plumes, d’abord thermorégulatrices, ont été utilisées ensuite pour le vol.'],
            ['Chez la phalène du bouleau, pourquoi la forme sombre a-t-elle augmenté en zone industrielle ?', ['Elle mute sous l’effet de la suie', 'Elle était moins repérée par les oiseaux sur les troncs noircis', 'Elle se nourrit de suie', 'Elle migre davantage'], 1, 'La prédation différentielle par les oiseaux a avantagé la forme camouflée.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La phylogénie',
          axe: 'Écologie et évolution — 2e année',
          lecon: {
            titre: 'Reconstruire l’histoire du vivant : caractères, clades et arbres',
            cours: `La **phylogénie** reconstitue les relations de parenté entre espèces et les représente par des **arbres phylogénétiques**. Deux espèces sont d’autant plus proches qu’elles partagent un **ancêtre commun** récent.

## Lire un arbre
- Les **feuilles** sont les taxons actuels ; les **nœuds** sont des ancêtres communs hypothétiques ; les branches relient les nœuds.
- Un **clade** (groupe monophylétique) comprend un ancêtre et **tous** ses descendants.
- Un groupe **paraphylétique** exclut certains descendants (les « reptiles » sans les oiseaux) ; un groupe **polyphylétique** réunit des taxons sans ancêtre commun exclusif (par exemple les animaux à sang chaud, oiseaux et mammifères).
- La rotation autour d’un nœud ne change pas l’arbre : seule la **topologie** (qui est groupé avec qui) compte.
- Un **groupe externe** (un taxon extérieur au groupe étudié) permet d’**enraciner** l’arbre.

## Homologie et homoplasie
| Notion | Définition | Exemple |
| Homologie | Caractère hérité d’un ancêtre commun | Membre à cinq doigts des tétrapodes |
| Homoplasie (analogie, convergence) | Ressemblance apparue indépendamment | Ailes des oiseaux et des chauves-souris, forme hydrodynamique des poissons et des dauphins |

Seuls les caractères **homologues** servent à regrouper les espèces. Parmi eux : l’état **ancestral** (plésiomorphe) d’un caractère n’informe pas sur la parenté d’un sous-groupe, tandis que l’état **dérivé partagé** (**synapomorphie**) définit un clade. Par exemple, le poil est une synapomorphie des mammifères.

## La méthode cladistique
La **cladistique** (Hennig) regroupe les taxons par leurs synapomorphies. On code des **matrices** de caractères (0 = état ancestral, 1 = état dérivé), puis on choisit l’arbre qui nécessite le moins de changements d’états : c’est le principe de **parcimonie**. On teste ensuite la robustesse de l’arbre par des méthodes statistiques comme le **bootstrap**. Les caractères peuvent être morphologiques, mais on utilise aujourd’hui surtout les **séquences d’ADN ou de protéines**, comparées après alignement ; des méthodes de distance ou de maximum de vraisemblance construisent l’arbre.

## L’horloge moléculaire
Si les substitutions s’accumulent à un rythme à peu près constant, le nombre de différences entre séquences est proportionnel au temps depuis la divergence. Calibrée avec des fossiles datés, l’**horloge moléculaire** permet de dater des divergences. Elle suppose un rythme à peu près régulier, ce qui varie selon les gènes et les lignées.

## La classification phylogénétique
La systématique moderne cherche à nommer des **clades**. Elle a montré que les oiseaux appartiennent aux dinosaures théropodes et que les crocodiles sont plus proches des oiseaux que des lézards ; le groupe traditionnel « reptiles » est donc paraphylétique.

> Un arbre est une hypothèse : les synapomorphies partagées en sont les preuves, les homoplasies en sont le bruit.

!> L’erreur classique : regrouper des espèces sur des ressemblances ancestrales (plésiomorphies) ou convergentes. Seules les synapomorphies définissent un clade.

## Cas pratique
*Situation.* On code quatre caractères chez quatre vertébrés (1 = présent). Vertèbres : carpe 1, salamandre 1, lézard 1, souris 1. Quatre membres : carpe 0, salamandre 1, lézard 1, souris 1. Amnios : carpe 0, salamandre 0, lézard 1, souris 1. Poils : carpe 0, salamandre 0, lézard 0, souris 1.

*Analyse.* Les vertèbres sont partagées par les quatre taxons : ce caractère n’aide pas à les départager. Les quatre membres regroupent salamandre, lézard et souris ; l’amnios regroupe lézard et souris ; le poil n’est présent que chez la souris (autapomorphie).

*Conclusion.* L’arbre le plus parcimonieux est (carpe, (salamandre, (lézard, souris))), avec 3 changements d’état en tout (quatre membres, amnios, poils), les vertèbres étant communes aux quatre taxons. Le clade (lézard, souris) est défini par l’amnios.`,
          },
          questions: [
            ['Qu’est-ce qu’un clade ?', ['Un ancêtre et une partie de ses descendants', 'Un ancêtre et tous ses descendants', 'Un groupe sans ancêtre commun', 'Un ensemble de taxons convergents'], 1, 'Un clade est un groupe monophylétique.'],
            ['Quel type de groupe forment les « reptiles » traditionnels, sans les oiseaux ?', ['Monophylétique', 'Paraphylétique', 'Polyphylétique', 'Un clade'], 1, 'Ils excluent les oiseaux, descendants de leur ancêtre commun.'],
            ['Les ailes des oiseaux et des chauves-souris sont…', ['Des structures homologues en tant qu’ailes', 'Des homoplasies (convergence)', 'Des plésiomorphies des mammifères', 'Une synapomorphie des tétrapodes'], 1, 'Ces ailes sont apparues indépendamment ; seuls les membres antérieurs sont homologues.'],
            ['Que définit une synapomorphie ?', ['Un état ancestral', 'Un état dérivé partagé qui définit un clade', 'Un caractère propre à un seul taxon', 'Une convergence'], 1, 'Un caractère dérivé commun signale un ancêtre commun exclusif.'],
            ['Le principe de parcimonie conduit à retenir…', ['L’arbre le plus long', 'L’arbre qui demande le moins de changements d’état', 'L’arbre le plus ramifié', 'L’arbre où tous les caractères sont convergents'], 1, 'On préfère l’hypothèse la plus économe en changements évolutifs.'],
            ['À quoi sert un groupe externe ?', ['À enraciner l’arbre', 'À compter les espèces', 'À dater les fossiles', 'À supprimer les homoplasies'], 0, 'Il fournit l’état ancestral des caractères du groupe étudié.'],
            ['Dans la matrice du cas pratique, quel caractère regroupe lézard et souris ?', ['Vertèbres', 'Quatre membres', 'Amnios', 'Poils'], 2, 'L’amnios est présent chez eux seuls, avec salamandre et carpe à 0.'],
            ['Dans la matrice du cas pratique, le poil est…', ['Une synapomorphie de tous les vertébrés', 'Une autapomorphie de la souris', 'Une homoplasie', 'Un état ancestral'], 1, 'Il est présent chez un seul taxon, donc n’informe pas sur le regroupement.'],
            ['Pourquoi les oiseaux appartiennent-ils au clade des dinosaures ?', ['Ils volent', 'Ils descendent d’un ancêtre dinosaure théropode', 'Ils pondent des œufs', 'Ils ont des plumes seulement'], 1, 'Les données fossiles et anatomiques les placent parmi les théropodes.'],
            ['Que permet l’horloge moléculaire ?', ['De dater des divergences à partir du nombre de substitutions', 'De mesurer la température', 'De compter les mitoses', 'De connaître le nombre de chromosomes'], 0, 'Le nombre de différences est proportionnel au temps écoulé si le rythme est régulier.'],
            ['Deux séquences d’un gène diffèrent par 12 substitutions et le taux est de 2 substitutions par million d’années et par lignée. Quel est le temps de divergence approximatif (calcul avec les deux lignées) ?', ['1,5 million d’années', '3 millions d’années', '6 millions d’années', '12 millions d’années'], 1, 'Deux lignées accumulent 4 substitutions par million d’années au total : 12 / 4 = 3.'],
            ['Faire pivoter deux branches autour d’un nœud d’un arbre phylogénétique…', ['Ne change pas la topologie', 'Change les relations de parenté', 'Change l’enracinement', 'Change les synapomorphies'], 0, 'Seules comptent les relations de groupement ; l’ordre d’écriture des branches est libre.'],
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
