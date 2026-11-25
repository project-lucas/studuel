// THÉORIES SOCIOLOGIQUES — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-theories`, classe « L2 socio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-theories',
  nom: 'Théories sociologiques',

  titreMigration: 'THÉORIES SOCIOLOGIQUES L2 SOCIO — CHICAGO, BOURDIEU, BOUDON, FONCTIONNALISME (4 chapitres)',

  motif: `Contenu de la matière socio-theories de la licence de sociologie,
deuxième année (classe « L2 socio »).

Quatre chapitres : l’école de Chicago et l’interactionnisme ; Bourdieu (habitus, champs,
capitaux) ; l’individualisme méthodologique de Boudon ; le fonctionnalisme. Chaque chapitre :
une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’école de Chicago et l’interactionnisme',
          axe: 'Théories sociologiques — 2e année',
          lecon: {
            titre: 'La ville comme laboratoire, le soi, l’étiquetage et la mise en scène',
            cours: `L’**école de Chicago** désigne les travaux menés à partir du département de sociologie de l’université de Chicago, créé en 1892 (le premier du monde), surtout entre les années 1910 et 1940. Elle fait de la ville, en pleine croissance par l’immigration, un **laboratoire** d’enquête de terrain. De là naît l’**interactionnisme symbolique**, courant qui étudie comment les significations se construisent dans les interactions.

## L’écologie urbaine et l’enquête
**Robert Park** (1864-1944), ancien journaliste, et **Ernest Burgess** (1886-1966) publient *Introduction to the Science of Sociology* (1921) puis *The City* (1925). Burgess propose le modèle des **zones concentriques** : centre d’affaires, zone de transition, quartiers ouvriers, résidentiels, banlieues. La zone de transition concentre immigrés, pauvreté et désorganisation sociale.

Les monographies suivent : *Le Paysan polonais en Europe et en Amérique* de **William Thomas** et **Florian Znaniecki** (1918-1920), qui exploite des lettres et des récits de vie ; *Le Hobo* de **Nels Anderson** (1923) sur les travailleurs migrants sans domicile. La méthode mêle observation, documents personnels et cartographie.

## Mead et le soi
**George Herbert Mead** (1863-1931), philosophe et psychologue social, est connu par *L’Esprit, le soi et la société* (1934), recueil posthume tiré de ses cours. Pour lui, le **soi** naît de l’interaction : l’enfant apprend à se voir par le regard d’autrui, en passant du jeu libre (*play*) au jeu réglé (*game*), où il intègre le rôle de tous les partenaires, d’où l’**autrui généralisé**. Le soi comporte un **« I »** (réponse spontanée) et un **« me »** (attentes sociales intériorisées).

## L’interactionnisme symbolique
**Herbert Blumer** (1900-1987) forge l’expression en 1937 et l’expose dans *Symbolic Interactionism* (1969). Trois prémisses :
- les humains agissent envers les choses selon le **sens** qu’elles ont pour eux ;
- ce sens naît de l’**interaction sociale** ;
- il est manié et modifié par un **processus d’interprétation**.

Le « théorème de Thomas » (1928) résume l’esprit : une situation définie comme réelle par les acteurs produit des effets réels.

## La déviance comme étiquetage
**Howard Becker** (1928-2023), dans *Outsiders* (1963), soutient que la déviance n’est pas une qualité de l’acte mais le résultat d’une **réaction sociale** : est déviant celui à qui l’étiquette a été appliquée avec succès. Il décrit la **carrière déviante** : acte initial, étiquetage public, entrée dans un groupe déviant (exemple étudié : les fumeurs de marijuana, les musiciens de jazz). Les **entrepreneurs de morale** font édicter les normes.

## Goffman et la mise en scène
**Erving Goffman** (1922-1982), formé à Chicago, propose l’analyse **dramaturgique** dans *La Mise en scène de la vie quotidienne* (1956 pour la première version, 1959 pour l’édition courante) : on distingue **scène** (façade, gestion des impressions) et **coulisses**. Dans *Asiles* (1961) il décrit l’**institution totale** ; dans *Stigmate* (1963), l’écart entre identité sociale virtuelle et réelle.

## Apports et limites
| Apport | Limite |
|---|---|
| Attention au sens, au terrain, aux acteurs | Moindre place faite aux structures et aux rapports de pouvoir |
| Déviance et identité comme processus | Difficulté à généraliser des monographies |

!> L’erreur classique : croire que Becker nie l’existence des actes. Il affirme que leur caractère « déviant » dépend de la réaction sociale, pas que les actes n’existent pas.

## Cas pratique
*Exemple fictif.* Deux lycéens commettent le même larcin. L’un, issu d’un quartier réputé difficile, est signalé, convoqué et désormais surveillé ; l’autre est simplement réprimandé. Un an plus tard, le premier s’identifie à un groupe de camarades eux-mêmes étiquetés.

*Analyse.* À acte égal, la réaction sociale diffère : c’est l’étiquetage. L’étiquette se transforme en identité et ouvre une carrière déviante (entrée dans un groupe déviant).

*Conclusion.* La déviance se lit comme une construction par l’interaction entre l’acte, les agents de contrôle et l’étiqueté.`,
          },
          questions: [
            ['Quel ouvrage de 1963 expose la théorie de l’étiquetage de la déviance ?', ['Outsiders de Howard Becker', 'Stigmate de Goffman', 'La Distinction de Bourdieu', 'Le Hobo de Nels Anderson'], 0, 'Becker y définit la déviance comme le produit d’une réaction sociale.'],
            ['Quel auteur propose le modèle des zones concentriques de la ville ?', ['Ernest Burgess', 'Erving Goffman', 'Herbert Blumer', 'George Herbert Mead'], 0, 'Burgess décrit la croissance de la ville par cercles autour du centre d’affaires.'],
            ['Qui forge l’expression « interactionnisme symbolique » en 1937 ?', ['Herbert Blumer', 'Howard Becker', 'Robert Park', 'William Thomas'], 0, 'Blumer la forge puis la développe dans Symbolic Interactionism (1969).'],
            ['Pour Mead, que désigne l’« autrui généralisé » ?', ['L’ensemble des attentes du groupe que l’enfant intègre dans son soi', 'Une personne étrangère rencontrée par hasard', 'Un chef charismatique', 'Une institution totale'], 0, 'L’enfant, au stade du game, intègre les rôles de tous les partenaires.'],
            ['Quelle est la première prémisse de Blumer ?', ['Les humains agissent envers les choses selon le sens qu’elles ont pour eux', 'Les faits sociaux sont des choses', 'Les actions sont toujours rationnelles en finalité', 'La société est un organisme'], 0, 'Le sens attribué aux objets guide l’action.'],
            ['Dans Outsiders, un acte est « déviant » parce que…', ['Les autres lui appliquent l’étiquette de déviant avec succès', 'Il viole une loi naturelle', 'Il est commis par des pauvres', 'Il est toujours puni par un tribunal'], 0, 'La déviance résulte de la réaction sociale, non d’une qualité intrinsèque de l’acte.'],
            ['Quel ouvrage d’Erving Goffman décrit l’institution totale ?', ['Asiles', 'Stigmate', 'Outsiders', 'The City'], 0, 'Asiles (1961) analyse l’hôpital psychiatrique comme institution totale.'],
            ['Quel type d’enquête est emblématique de l’école de Chicago ?', ['La monographie de terrain en milieu urbain', 'L’enquête par sondage téléphonique', 'L’expérience de laboratoire', 'Le recensement exhaustif'], 0, 'Observation, récits de vie et documents personnels caractérisent ses travaux.'],
            ['Dans l’analyse dramaturgique de Goffman, où se prépare la façade présentée au public ?', ['Dans les coulisses', 'Sur la scène', 'Dans la rue', 'À l’école'], 0, 'Les coulisses sont l’espace où l’on se relâche et où l’on prépare la représentation.'],
            ['Le Paysan polonais en Europe et en Amérique est l’œuvre de Thomas et Znaniecki.', ['Vrai', 'Faux'], 0, 'Ils publient cette étude de l’immigration polonaise entre 1918 et 1920.'],
            ['Dans la carrière déviante décrite par Becker, quelle étape suit l’étiquetage public ?', ['L’entrée dans un groupe déviant', 'La disparition de toute identité', 'L’abandon définitif de l’acte', 'L’élection à un mandat'], 0, 'L’étiquetage pousse souvent l’individu à rejoindre un groupe d’égaux étiquetés.'],
            ['Un élève ordinaire est durablement traité comme « perturbateur » après un seul incident et finit par adopter ce rôle. Quel concept l’illustre le mieux ?', ['L’étiquetage et ses effets', 'La solidarité mécanique', 'L’idéal-type', 'La plus-value'], 0, 'L’étiquette appliquée par autrui devient une identité qui influe sur les actes ultérieurs.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Bourdieu : habitus, champs et capitaux',
          axe: 'Théories sociologiques — 2e année',
          lecon: {
            titre: 'Reproduction sociale, espace social et violence symbolique',
            cours: `**Pierre Bourdieu** (1930-2002), professeur au Collège de France, est l’un des sociologues français les plus cités. Il cherche à dépasser l’opposition entre une sociologie qui ne voit que les structures (Durkheim, le marxisme) et une autre qui ne voit que les actions individuelles (Weber, l’interactionnisme). Ses concepts clés sont l’habitus, le champ et le capital.

## L’habitus
Dans *Esquisse d’une théorie de la pratique* (1972) puis *Le Sens pratique* (1980), il définit l’**habitus** comme un système de **dispositions durables et transposables**, acquises par la socialisation, qui engendrent des pratiques et des perceptions. Il est à la fois « structuré » (produit des conditions sociales passées) et « structurant » (il oriente les pratiques). L’habitus explique que les comportements soient réguliers sans obéir à une règle consciente.

## Les formes de capital
Un **capital** est une ressource accumulable, inégalement répartie, qui donne du pouvoir dans un espace social. Bourdieu en distingue quatre :
| Capital | Contenu | Exemple |
|---|---|---|
| Économique | Revenus, patrimoine | Entreprise, propriété |
| Culturel | Savoirs, goûts, diplômes | Titres scolaires, maîtrise de la langue légitime |
| Social | Réseau de relations durables | Carnet d’adresses, famille |
| Symbolique | Reconnaissance, prestige | Réputation, titre honorifique |

Le capital culturel existe sous trois états : **incorporé** (dispositions du corps et de l’esprit), **objectivé** (livres, œuvres) et **institutionnalisé** (diplômes).

## Le champ
Un **champ** est un espace de positions relativement autonome (champ artistique, scientifique, politique, journalistique, scolaire), où des agents luttent pour la maîtrise d’un enjeu spécifique et pour la définition des règles. Chaque champ a sa **doxa** (évidences partagées) et son **illusio** (croyance dans la valeur de l’enjeu).

## L’espace social et la distinction
Dans *La Distinction* (1979), fondée sur des enquêtes de 1963 et 1967-1968, Bourdieu représente l’**espace social** selon deux axes : le **volume global de capital** et la **structure du capital** (poids relatif du capital économique et du culturel). Les goûts (musique, cuisine, sport, art) s’y distribuent : on oppose le **goût de luxe** des classes dominantes, le goût de **bonne volonté culturelle** des classes moyennes et le **goût de nécessité** des classes populaires. Les goûts fonctionnent comme marqueurs de classe.

## Reproduction et violence symbolique
*Les Héritiers* (1964) et *La Reproduction* (1970), écrits avec Jean-Claude Passeron, montrent que l’école, loin de neutraliser les inégalités, les reconduit : elle valorise la culture des classes dominantes, présentée comme légitime. C’est la **violence symbolique** : un pouvoir qui s’exerce avec la complicité de ceux qui le subissent, parce qu’il est méconnu comme tel.

## Critiques
On reproche à Bourdieu un déterminisme (peu de place à la liberté ou à l’invention), une vision peu sensible aux trajectoires atypiques, et, notamment chez Lahire (*La Culture des individus*, 2004), l’idée que les individus sont porteurs de dispositions plurielles, donc de goûts moins homogènes que ne le suppose la théorie.

!> L’erreur classique : réduire le capital à l’argent. Chez Bourdieu, le capital culturel est souvent décisif dans la reproduction.

## Cas pratique
*Exemple fictif.* Deux étudiants ont le même revenu familial. L’un a des parents enseignants, une bibliothèque, des sorties culturelles régulières ; l’autre des parents commerçants peu diplômés. Le premier réussit mieux en lettres.

*Analyse.* À capital économique égal, l’écart tient au capital culturel hérité : il s’incorpore sous forme d’habitus (aisance avec la langue légitime, familiarité avec les œuvres) et se convertit en réussite scolaire.

*Conclusion.* Le cas illustre la reproduction : l’école transforme un héritage culturel en mérite apparent.`,
          },
          questions: [
            ['Quel ouvrage de Bourdieu (1979) analyse les goûts comme marqueurs de classe ?', ['La Distinction', 'La Reproduction', 'Les Héritiers', 'Le Sens pratique'], 0, 'La Distinction est consacrée à la critique sociale du jugement de goût.'],
            ['Comment Bourdieu définit-il l’habitus ?', ['Un système de dispositions durables et transposables', 'Une loi juridique', 'Un type d’action rationnelle', 'Un impôt culturel'], 0, 'Les dispositions acquises par la socialisation engendrent pratiques et perceptions.'],
            ['Quels sont les deux axes de l’espace social dans La Distinction ?', ['Le volume global et la structure du capital', 'Le revenu et l’âge', 'Le sexe et la région', 'Le diplôme et la religion'], 0, 'Le volume de capital et le poids relatif du capital économique et culturel.'],
            ['Le capital culturel institutionnalisé correspond…', ['Aux diplômes', 'Aux livres possédés', 'Aux goûts transmis par la famille', 'Au carnet d’adresses'], 0, 'Les titres scolaires sont la forme institutionnalisée.'],
            ['Avec quel co-auteur Bourdieu écrit-il Les Héritiers (1964) ?', ['Jean-Claude Passeron', 'Raymond Boudon', 'Michel Crozier', 'Alain Touraine'], 0, 'Bourdieu et Passeron publient Les Héritiers en 1964 et La Reproduction en 1970.'],
            ['Qu’est-ce que la violence symbolique ?', ['Un pouvoir exercé avec la complicité de ceux qui le subissent, car il est méconnu', 'Une agression physique dans la rue', 'Une sanction pénale', 'Un conflit armé'], 0, 'Elle impose une domination sous forme d’évidence acceptée.'],
            ['Un champ, pour Bourdieu, est…', ['Un espace de positions relativement autonome où des agents luttent pour un enjeu spécifique', 'Une zone agricole', 'Un groupe de parenté', 'Une administration'], 0, 'Le champ artistique, scientifique ou politique en sont des exemples.'],
            ['Le goût de nécessité caractérise surtout…', ['Les classes populaires', 'Les classes dominantes', 'Les cadres artistiques', 'Les étudiants de grandes écoles'], 0, 'Dans La Distinction, il s’oppose au goût de luxe des classes dominantes.'],
            ['Quel auteur critique Bourdieu en soulignant la pluralité des dispositions individuelles ?', ['Bernard Lahire', 'Émile Durkheim', 'Max Weber', 'Auguste Comte'], 0, 'Lahire développe cette critique dans La Culture des individus (2004).'],
            ['Pour Bourdieu, l’école compense naturellement les inégalités de capital culturel.', ['Vrai', 'Faux'], 1, 'Selon La Reproduction, elle les reconduit en valorisant la culture dominante.'],
            ['Un fils d’ouvrier devenu cadre se sent mal à l’aise dans les dîners de son nouveau milieu. Quel concept l’éclaire ?', ['Le décalage entre son habitus d’origine et celui du milieu d’arrivée', 'La solidarité organique', 'La neutralité axiologique', 'L’anomie de Durkheim'], 0, 'Les dispositions incorporées dans l’enfance persistent et ne coïncident pas avec le nouveau champ.'],
            ['Quelles sont les trois formes du capital culturel ?', ['Incorporé, objectivé, institutionnalisé', 'Économique, social, symbolique', 'Mécanique, organique, anomique', 'Primaire, secondaire, tertiaire'], 0, 'Bourdieu les distingue dans « Les trois états du capital culturel » (1979).'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’individualisme méthodologique de Boudon',
          axe: 'Théories sociologiques — 2e année',
          lecon: {
            titre: 'Expliquer le social par les raisons des individus : effets pervers et rationalité',
            cours: `**Raymond Boudon** (1934-2013), professeur à la Sorbonne, est le principal représentant français de l’**individualisme méthodologique** (IM). Ce principe affirme qu’un phénomène social s’explique en remontant aux **actions, croyances et décisions des individus** qui le composent, et à la manière dont leurs actions s’agrègent.

## Le principe
L’IM est une règle de méthode, pas une thèse sur la société ni sur l’égoïsme. Les individus agissent dans des **contextes** (institutions, positions, informations disponibles) qui structurent leurs choix. Boudon s’inscrit dans une lignée qui remonte à Weber et inclut Tocqueville ; il s’oppose au holisme durkheimien et à la théorie bourdieusienne de l’habitus, qu’il juge trop déterministe.

## L’effet pervers (ou effet d’agrégation)
Dans *Effets pervers et ordre social* (1977), Boudon montre que des actions individuelles rationnelles et sans coordination peuvent produire un résultat **collectif non voulu**, voire contraire aux intentions de chacun. Exemple classique : chaque élève ou chaque famille qui prolonge ses études pour obtenir un avantage fait monter le niveau moyen de diplôme et peut **dévaluer** les diplômes, d’où l’« inflation scolaire ».

## L’inégalité des chances (1973)
Dans *L’Inégalité des chances*, il analyse la mobilité sociale et les inégalités scolaires. Il distingue :
| Effets | Définition |
|---|---|
| **Primaires** | La position sociale d’origine influe sur les performances scolaires (capital culturel, langage, soutien) |
| **Secondaires** | À performance égale, les choix d’orientation diffèrent selon l’origine, car coûts, risques et bénéfices perçus varient |

Les effets secondaires s’expliquent par un calcul coût-bénéfice rationnel : pour une famille populaire, prolonger les études coûte plus cher et paraît plus risqué que pour une famille aisée, et le bénéfice attendu n’est pas perçu de la même façon. Boudon en conclut que la démocratisation scolaire fait baisser les inégalités de scolarisation sans rendre l’égalité des chances effective dans la mobilité sociale.

## La rationalité élargie
Dans *L’Art de se persuader* (1990) puis *Le Juste et le vrai* (1995), Boudon élargit la notion de rationalité. Au-delà de la rationalité instrumentale (moyens et fins), il défend une **rationalité cognitive** (on adopte une croyance parce qu’on a de bonnes raisons de la tenir) et une **rationalité axiologique** (on adhère à une valeur parce qu’on a des raisons fortes de la croire fondée). Des croyances qui paraissent étranges peuvent être fondées sur des raisons recevables pour l’acteur.

## Autres figures
James Coleman (*Foundations of Social Theory*, 1990), souvent rapproché de l’IM, développe une théorie du choix rationnel ; Jon Elster est un autre représentant.

## Critiques
On reproche à Boudon la faible prise en compte des rapports de domination et de l’habitus, et une vision parfois trop calculatrice de l’acteur.

!> L’erreur classique : confondre individualisme méthodologique et individualisme moral. L’IM est une manière d’expliquer, pas une valorisation de l’égoïsme.

## Cas pratique
*Exemple fictif.* À notes égales en fin de troisième, 80 % des enfants de cadres choisissent la voie générale, contre 45 % des enfants d’ouvriers.

*Analyse.* L’écart ne tient pas à la performance (égale) : ce sont des effets secondaires. Les familles évaluent différemment coûts, risques d’échec et bénéfices d’un cursus long. Chaque choix est rationnel de son point de vue, et l’agrégation de ces choix reproduit une inégalité.

*Conclusion.* Boudon explique le résultat collectif par l’agrégation de décisions individuelles raisonnées.`,
          },
          questions: [
            ['Quel sociologue français est le principal représentant de l’individualisme méthodologique ?', ['Raymond Boudon', 'Pierre Bourdieu', 'Émile Durkheim', 'Michel Foucault'], 0, 'Boudon fait de l’IM le cœur de sa sociologie.'],
            ['Que dit le principe de l’individualisme méthodologique ?', ['Un phénomène social s’explique par les actions et décisions des individus qui le composent', 'La société précède et contraint toujours l’individu', 'Seul compte le comportement égoïste', 'Il faut ignorer les institutions'], 0, 'C’est une règle de méthode, non une morale.'],
            ['Quel ouvrage de 1977 expose la notion d’effet pervers ?', ['Effets pervers et ordre social', 'La Distinction', 'L’Art de se persuader', 'Le Suicide'], 0, 'Boudon y analyse les résultats collectifs non voulus.'],
            ['Un effet pervers désigne…', ['Un résultat collectif non voulu né de l’agrégation d’actions individuelles', 'Une action immorale', 'Une erreur de mesure', 'Une sanction judiciaire'], 0, 'Il s’agit d’un effet d’agrégation, souvent contraire aux intentions de chacun.'],
            ['Que sont les effets primaires de l’origine sociale ?', ['L’influence de l’origine sur les performances scolaires', 'Les choix d’orientation à performance égale', 'L’effet d’un redoublement', 'Un biais statistique'], 0, 'Ils touchent les résultats scolaires eux-mêmes.'],
            ['Que sont les effets secondaires ?', ['Les différences de choix d’orientation à performance égale selon l’origine', 'Les notes plus basses dans les milieux populaires', 'Les effets du diplôme sur le salaire', 'Les effets des programmes'], 0, 'Elles résultent d’évaluations différentes des coûts, risques et bénéfices.'],
            ['Quel ouvrage de Boudon (1973) étudie la mobilité sociale et les inégalités scolaires ?', ['L’Inégalité des chances', 'Le Juste et le vrai', 'Les Héritiers', 'La Logique du social'], 0, 'L’Inégalité des chances propose la distinction entre effets primaires et secondaires.'],
            ['Que désigne la rationalité cognitive chez Boudon ?', ['Adopter une croyance parce qu’on a de bonnes raisons de la tenir', 'Choisir les moyens les plus économiques', 'Obéir à la coutume', 'Suivre ses émotions'], 0, 'Elle élargit la rationalité au-delà de la seule logique instrumentale.'],
            ['L’inflation scolaire, où chacun prolonge ses études et les diplômes se dévaluent, illustre…', ['Un effet pervers', 'La solidarité mécanique', 'Un idéal-type', 'La plus-value'], 0, 'Des choix individuels rationnels produisent un résultat collectif non voulu.'],
            ['L’individualisme méthodologique est une doctrine morale qui valorise l’égoïsme.', ['Vrai', 'Faux'], 1, 'C’est une règle d’explication, sans jugement moral.'],
            ['Des familles populaires et aisées ont des enfants aux mêmes notes, mais choisissent des filières différentes. Quelle analyse de Boudon est mobilisée ?', ['Les effets secondaires et le calcul coût-bénéfice', 'L’anomie', 'La domination charismatique', 'La classe pour soi'], 0, 'À performance égale, la perception des coûts et risques diffère.'],
            ['Quel auteur américain proche de l’IM publie Foundations of Social Theory en 1990 ?', ['James Coleman', 'Talcott Parsons', 'Howard Becker', 'Erving Goffman'], 0, 'Coleman développe une théorie du choix rationnel en sociologie.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le fonctionnalisme',
          axe: 'Théories sociologiques — 2e année',
          lecon: {
            titre: 'Parsons, Merton : fonctions, système et déviance',
            cours: `Le **fonctionnalisme** est un courant qui explique les institutions et les pratiques par les **fonctions** qu’elles remplissent pour le maintien et l’équilibre du système social. Il hérite de Durkheim et de l’anthropologie de **Bronisław Malinowski** (1884-1942) et d’**Alfred Radcliffe-Brown** (1881-1955). Il domine la sociologie américaine du milieu du XXe siècle.

## Talcott Parsons : le système social
**Talcott Parsons** (1902-1979), professeur à Harvard, publie *La Structure de l’action sociale* (1937), qui synthétise Durkheim, Weber, Pareto et Marshall, puis *Le Système social* (1951). Il voit la société comme un **système** dont les parties sont interdépendantes, tendant vers l’équilibre.

Le schéma **AGIL** (années 1950) affirme que tout système doit remplir quatre fonctions :
| Lettre | Fonction | Sous-système (société) |
|---|---|---|
| A | Adaptation : se procurer les ressources | Économie |
| G | Poursuite des buts (*Goal attainment*) | Politique |
| I | Intégration : coordonner les parties | Communauté sociétale (droit, etc.) |
| L | Maintien des modèles latents (*Latency*) | Culture, famille, école |

La **socialisation** et le **contrôle social** assurent l’intégration des individus par l’intériorisation de valeurs et de normes communes. Parsons applique cette logique à la famille (rôle expressif de la mère, instrumental du père dans l’Amérique de son temps), critiquée ensuite.

## Robert Merton : un fonctionnalisme critique
**Robert Merton** (1910-2003) publie *Social Theory and Social Structure* (1949, éditions augmentées ensuite). Il refuse la « grande théorie » et prône des **théories de moyenne portée**, entre les hypothèses locales et les systèmes généraux.

Il distingue :
- les **fonctions manifestes** : conséquences voulues et reconnues d’une institution ;
- les **fonctions latentes** : conséquences ni voulues ni reconnues ;
- les **dysfonctions** : conséquences qui perturbent le système.

Exemple célèbre : les cérémonies de la pluie des Hopi. Leur fonction manifeste est de faire pleuvoir ; leur fonction latente est de renforcer la cohésion du groupe.

## Anomie et déviance chez Merton
Dans « Structure sociale et anomie » (1938), Merton croise les **buts culturels** (la réussite) et les **moyens institutionnels** légitimes pour les atteindre :
| Type | Buts | Moyens |
|---|---|---|
| Conformité | acceptés | acceptés |
| Innovation | acceptés | rejetés |
| Ritualisme | rejetés | acceptés |
| Évasion | rejetés | rejetés |
| Rébellion | substitués | substitués |

La déviance naît de la distance entre buts valorisés et accès aux moyens, notamment dans les classes défavorisées.

## Critiques
- **Conservatisme** : le fonctionnalisme semble justifier l’ordre établi.
- **Statisme** : il explique mal le conflit et le changement. C. Wright Mills (*L’Imagination sociologique*, 1959) critique la « grande théorie » de Parsons.
- **Finalisme** : on risque d’expliquer l’existence d’une institution par sa fonction, sans montrer comment elle a été produite.

!> L’erreur classique : confondre fonction manifeste et fonction latente. La première est reconnue et voulue, la seconde est un effet non perçu.

## Cas pratique
*Exemple fictif.* Une université crée une association étudiante de tutorat pour réduire l’échec en première année. Elle réduit effectivement l’échec, mais elle crée aussi des amitiés durables et un fort sentiment d’appartenance.

*Analyse.* La baisse de l’échec est la fonction manifeste ; la création de liens et l’appartenance sont des fonctions latentes. Dans le schéma AGIL, ces liens relèvent de l’intégration.

*Conclusion.* L’analyse mertonienne invite à chercher les effets non voulus d’une institution.`,
          },
          questions: [
            ['Quel sociologue américain est l’auteur du schéma AGIL ?', ['Talcott Parsons', 'Robert Merton', 'Erving Goffman', 'Howard Becker'], 0, 'Parsons en fait la grille des quatre fonctions de tout système.'],
            ['Que signifie le A du schéma AGIL ?', ['Adaptation', 'Autorité', 'Anomie', 'Altruisme'], 0, 'A pour adaptation, G pour poursuite des buts, I pour intégration, L pour latence.'],
            ['À quel sous-système associe-t-on la fonction de poursuite des buts ?', ['Le politique', 'L’économie', 'La famille', 'L’école'], 0, 'Dans le schéma de Parsons, G est associée au système politique.'],
            ['Quelle différence Merton établit-il entre fonctions manifestes et latentes ?', ['Les manifestes sont voulues et reconnues ; les latentes ne le sont pas', 'Les manifestes sont inutiles ; les latentes utiles', 'Les manifestes sont cachées ; les latentes visibles', 'Il n’y a aucune différence'], 0, 'La distinction porte sur l’intention et la reconnaissance par les acteurs.'],
            ['Quelle est la fonction latente des cérémonies de la pluie des Hopi selon Merton ?', ['Renforcer la cohésion du groupe', 'Faire pleuvoir', 'Améliorer l’agriculture', 'Développer le commerce'], 0, 'La fonction manifeste est de produire la pluie ; la latente est l’intégration.'],
            ['Quel type d’adaptation mertonienne accepte les buts mais rejette les moyens légitimes ?', ['L’innovation', 'Le ritualisme', 'L’évasion', 'La conformité'], 0, 'L’innovateur poursuit la réussite par des moyens non institutionnels.'],
            ['Quel type accepte les moyens mais a renoncé aux buts ?', ['Le ritualisme', 'L’innovation', 'La rébellion', 'La conformité'], 0, 'Le ritualiste respecte les procédures sans croire aux buts.'],
            ['Que préconise Merton face à la « grande théorie » ?', ['Les théories de moyenne portée', 'Les théories sans données', 'L’observation sans concepts', 'Le rejet de toute théorie'], 0, 'Il vise des théories situées entre les hypothèses locales et les systèmes généraux.'],
            ['Quelle critique est classiquement adressée au fonctionnalisme ?', ['Il explique mal le conflit et le changement social', 'Il ignore les institutions', 'Il rejette la socialisation', 'Il refuse toute théorie'], 0, 'On lui reproche un biais conservateur et statique.'],
            ['Dans le schéma AGIL, la famille et l’école relèvent plutôt du maintien des modèles latents.', ['Vrai', 'Faux'], 0, 'Elles assurent la transmission des valeurs et la socialisation.'],
            ['Qui critique la « grande théorie » de Parsons dans L’Imagination sociologique (1959) ?', ['C. Wright Mills', 'Raymond Boudon', 'Pierre Bourdieu', 'Max Weber'], 0, 'Mills conteste l’abstraction de Parsons.'],
            ['Un dispositif censé réduire le chômage des jeunes crée aussi, sans que cela soit voulu, des réseaux d’entraide durables. Pour Merton, ces réseaux sont…', ['Une fonction latente', 'Une fonction manifeste', 'Une anomie', 'Un idéal-type'], 0, 'C’est une conséquence ni voulue ni reconnue au départ.'],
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
