// HISTORIOGRAPHIE ET MÉTHODES — L3 HISTOIRE (licence d’histoire, 3e année).
// Matière `hist-historiographie`, classe « L3 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-historiographie',
  nom: 'Historiographie et méthodes',

  titreMigration: 'HISTORIOGRAPHIE L3 HISTOIRE — RENOUVELLEMENTS, MÉMOIRE ET HISTOIRE, SUJET DE RECHERCHE (3 chapitres)',

  motif: `Contenu de la matière hist-historiographie de la licence d’histoire,
troisième année (classe « L3 histoire »).

Trois chapitres : les renouvellements (histoire culturelle, histoire globale) ;
mémoire et histoire ; construire un sujet de recherche. Chaque chapitre :
une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les renouvellements : histoire culturelle, histoire globale',
          axe: 'Historiographie — 3e année',
          lecon: {
            titre: 'Des mentalités au global : les tournants de la discipline depuis les années 1970',
            cours: `Après l’école des Annales, la discipline historique se transforme profondément à partir des années 1970. Les grands paradigmes (marxisme, structuralisme, histoire quantitative) perdent de leur évidence, et l’histoire se tourne vers les représentations, les pratiques, les échelles d’observation. La **crise des grands récits** et le doute sur les certitudes de la discipline provoquent des tournants successifs, qui ne s’excluent pas.

## De la nouvelle histoire à l’histoire culturelle
- La **« nouvelle histoire »** (Jacques Le Goff, Pierre Nora, *Faire de l’histoire*, 1974) élargit les objets : le corps, le climat, la fête, la mort, la sorcellerie.
- L’**histoire des mentalités** (Georges Duby, Robert Mandrou, Philippe Ariès) étudie les manières de penser collectives. Elle est critiquée pour son flou et ses généralisations.
- L’**histoire culturelle**, en France, est portée par **Roger Chartier** (histoire du livre et de la lecture, théorie des représentations et des pratiques), **Alain Corbin** (histoire des sens et des émotions, *Le Territoire du vide*, 1988), **Pascal Ory** et **Jean-François Sirinelli**. Elle étudie comment les groupes donnent sens au monde par leurs représentations, leurs œuvres et leurs pratiques. Elle refuse d’opposer les œuvres à la société.

## Le tournant linguistique et ses critiques
Le **linguistic turn**, associé à **Hayden White** (*Metahistory*, 1973), souligne que le récit historique est une construction narrative. Il est discuté : **Carlo Ginzburg** défend le rôle des preuves et de la vérification, tandis que **Roger Chartier** propose une voie médiane entre la rhétorique et l’exigence de vérité. En France, le « tournant critique » des Annales (1988-1989) invite à réexaminer les certitudes.

## Micro-histoire et jeux d’échelles
La **microstoria** italienne (**Carlo Ginzburg**, *Le fromage et les vers*, 1976 ; **Giovanni Levi**, *Le pouvoir au village*, 1985) réduit l’échelle d’observation pour étudier un individu ou une communauté et en tirer des questions générales. **Jacques Revel** a théorisé les **jeux d’échelles**.

## Genre, subalternes, minorités
- **Histoire des femmes** (Michelle Perrot, Arlette Farge) puis **histoire du genre** : **Joan Scott** (« Gender: a useful category of historical analysis », 1986) fait du genre une catégorie d’analyse des rapports de pouvoir.
- **Subaltern studies** : groupe fondé par Ranajit Guha (années 1980) qui écrit l’histoire de l’Inde « par le bas » ; **Dipesh Chakrabarty** (*Provincialiser l’Europe*, 2000) critique le centrage européen des savoirs historiques.
- **Histoire postcoloniale** et **histoire des minorités**.

## L’histoire globale
L’**histoire globale** étudie les phénomènes à l’échelle du monde. Elle prolonge l’**histoire mondiale** (*World history*, William McNeill, *The Rise of the West*, 1963) mais s’en distingue par une attention aux connexions et aux circulations.
| Courant | Idée principale |
| **Connected histories** (Sanjay Subrahmanyam) | Des histoires liées par des circulations (commerce, idées), contre les histoires isolées |
| **Grande divergence** (Kenneth Pomeranz, 2000) | Comparer la Chine et l’Europe pour expliquer pourquoi la révolution industrielle a eu lieu en Europe |
| **Mondialisations anciennes** (Serge Gruzinski, *Les quatre parties du monde*, 2004) | Les mondes ibériques du XVIe siècle comme première mondialisation |
| **Histoire environnementale** | Étude des relations entre sociétés et milieux, du climat aux épidémies |
Ses critiques redoutent l’éloignement des sources, la dépendance à des synthèses de seconde main et la difficulté à maîtriser plusieurs langues.

## Quels enseignements ?
Les renouvellements ne se substituent pas les uns aux autres : ils déplacent les questions. L’historien d’aujourd’hui combine souvent plusieurs échelles, des sources variées et une attention à ses propres outils.

> Chaque tournant historiographique a élargi les objets et déplacé les questions, sans abolir l’exigence de preuve.

!> L’erreur classique : opposer histoire culturelle et histoire sociale comme deux camps. Beaucoup de travaux, de Chartier à Corbin, les articulent.

## Cas pratique
*Document.* Dans **Le fromage et les vers** (1976), Carlo Ginzburg reconstitue l’univers mental de **Menocchio**, meunier du Frioul, jugé par l’Inquisition à partir de 1583-1584 puis condamné au bûcher vers 1599. Ses dépositions montrent une cosmogonie personnelle (le monde comme un fromage dont naissent les vers, c’est-à-dire les anges).

*Analyse.* La source est judiciaire : un interrogatoire dont les questions et les réponses sont filtrées par l’institution. Ginzburg lit les dépositions avec précaution et cherche à identifier une culture populaire orale sous les formes écrites, avec la **notion de « circularité »** entre culture savante et culture populaire. Le cas est exceptionnel, ce qui pose la question de sa représentativité.

*Conclusion.* L’ouvrage illustre la micro-histoire : un cas singulier devient un moyen d’interroger des phénomènes plus larges (lecture, oralité, rapport aux autorités). Il rappelle aussi la nécessité de critiquer une source produite par un tribunal.`,
          },
          questions: [
            ['Quel ouvrage collectif de 1974 dirigé par Le Goff et Nora lance la « nouvelle histoire » ?', ['Faire de l’histoire', 'Les lieux de mémoire', 'L’apologie pour l’histoire', 'L’archéologie du savoir'], 0, 'Il propose de nouveaux objets, de nouvelles approches et de nouveaux problèmes.'],
            ['Qui est un représentant majeur de l’histoire culturelle française, spécialiste du livre et de la lecture ?', ['Roger Chartier', 'Fernand Braudel', 'Pierre Chaunu', 'Ernest Labrousse'], 0, 'Chartier théorise les rapports entre représentations et pratiques.'],
            ['Quel auteur publie Metahistory en 1973 ?', ['Hayden White', 'Carlo Ginzburg', 'Joan Scott', 'Paul Veyne'], 0, 'Il analyse les formes narratives du récit historique.'],
            ['Quelle microstoria est illustrée par Le fromage et les vers ?', ['La micro-histoire italienne', 'La nouvelle histoire économique', 'L’histoire globale', 'L’école méthodique'], 0, 'Ginzburg y étudie le cas du meunier Menocchio.'],
            ['Quel auteur de 1986 propose le genre comme catégorie d’analyse historique ?', ['Joan Scott', 'Michelle Perrot', 'Simone de Beauvoir', 'Natalie Davis'], 0, 'Son article est devenu un jalon de l’histoire du genre.'],
            ['Que cherchent à faire les subaltern studies ?', ['Écrire l’histoire de l’Inde par le bas, depuis les groupes dominés', 'Étudier la marine britannique', 'Décrire les traités de paix', 'Faire une histoire des élites'], 0, 'Elles ont été lancées par Ranajit Guha.'],
            ['Quel ouvrage de Dipesh Chakrabarty critique l’européocentrisme ?', ['Provincialiser l’Europe', 'La grande divergence', 'Les quatre parties du monde', 'The Rise of the West'], 0, 'Il invite à décentrer les savoirs historiques.'],
            ['Qui défend la thèse de la « grande divergence » ?', ['Kenneth Pomeranz', 'William McNeill', 'Serge Gruzinski', 'Sanjay Subrahmanyam'], 0, 'Il compare l’Europe et la Chine pour expliquer l’industrialisation.'],
            ['Que désigne l’expression connected histories ?', ['Des histoires liées par des circulations et des échanges', 'Des histoires nationales séparées', 'Des biographies de rois', 'Une méthode de classement d’archives'], 0, 'Sanjay Subrahmanyam la popularise à la fin des années 1990.'],
            ['Quelle œuvre de Serge Gruzinski décrit la première mondialisation ibérique ?', ['Les quatre parties du monde', 'Le fromage et les vers', 'Faire de l’histoire', 'Gender and History'], 0, 'Elle étudie les mondes ibériques du XVIe siècle.'],
            ['Quel reproche fait-on souvent à l’histoire globale ?', ['De s’éloigner des sources et de dépendre de synthèses', 'De ne traiter que de l’Europe', 'De refuser toute comparaison', 'D’ignorer le monde'], 0, 'La maîtrise des sources et des langues pose problème.'],
            ['Pourquoi la source de Ginzburg sur Menocchio demande-t-elle une lecture critique ?', ['C’est un procès d’Inquisition filtré par l’institution', 'C’est un texte de fiction', 'C’est un journal intime', 'C’est une œuvre savante'], 0, 'Les dépositions sont orientées par les questions des juges.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Mémoire et histoire',
          axe: 'Historiographie — 3e année',
          lecon: {
            titre: 'Mémoire collective, lieux de mémoire, usages publics du passé',
            cours: `Depuis les années 1970-1980, la **mémoire** est devenue un objet majeur et un enjeu de société. Les historiens distinguent clairement **mémoire** et **histoire** : l’une est vécue, affective, sélective ; l’autre est une démarche critique, qui prend ses sources pour objet et qui vise à établir des faits et à les expliquer. Mais ces deux registres s’influencent, et l’histoire de la mémoire est elle-même un champ de recherche.

## Les cadres théoriques
- **Maurice Halbwachs** (*Les cadres sociaux de la mémoire*, 1925 ; *La mémoire collective*, publié après sa mort en 1950) montre que le souvenir est reconstruit dans des cadres sociaux : famille, groupe, religion. Il oppose mémoire collective, plurielle et vivante, à l’histoire, savante et unifiée.
- **Pierre Nora** dirige *Les Lieux de mémoire* (1984-1992, trois ensembles : la République, la Nation, les France). Ces lieux (monuments, fêtes, livres, symboles) sont des supports où la mémoire se cristallise quand les milieux de mémoire disparaissent. L’entreprise est critiquée pour son cadre national.
- **Paul Ricœur** (*La mémoire, l’histoire, l’oubli*, 2000) analyse les rapports entre la mémoire, la démarche historique et l’oubli, et défend un usage juste de la mémoire.

## Le cas français de Vichy
**Robert Paxton** (*La France de Vichy*, 1972) bouleverse la vision d’un régime subi : il montre que Vichy a mené une politique de collaboration d’État, de sa propre initiative. **Henry Rousso** (*Le syndrome de Vichy*, 1987) étudie la mémoire de la période en quatre phases :
| Phase | Période |
| Deuil inachevé | 1944-1954 |
| Refoulements | 1954-1971 |
| Miroir brisé | 1971-1974 |
| Obsession | à partir de 1974 |
Le film *Le Chagrin et la Pitié* (Ophüls, 1969, diffusé à la télévision en 1981) et les procès (Barbie, 1987 ; Papon, 1997-1998) jalonnent cette évolution. Le **16 juillet 1995**, le président Jacques Chirac reconnaît la responsabilité de l’État français dans la rafle du Vél’ d’Hiv.

## Le témoin et le devoir de mémoire
Annette Wieviorka (*L’ère du témoin*, 1998) montre que, depuis le procès Eichmann (1961), le témoin des victimes acquiert une place centrale. L’expression « **devoir de mémoire** » s’impose dans les années 1990. Les historiens la critiquent parfois : la mémoire peut devenir une injonction, et le témoignage a besoin d’être confronté aux autres sources.

## Les lois mémorielles
| Loi | Contenu |
| **13 juillet 1990 (Gayssot)** | Réprime la contestation des crimes contre l’humanité jugés à Nuremberg |
| **29 janvier 2001** | Reconnaît publiquement le génocide arménien de 1915 |
| **21 mai 2001 (Taubira)** | Reconnaît la traite et l’esclavage comme crimes contre l’humanité |
| **23 février 2005** | L’article 4 sur le « rôle positif » de la présence française outre-mer provoque une controverse ; l’alinéa est ensuite déclassé |
Ces lois ont déclenché des débats : l’État peut-il dire l’histoire ? En 2005, l’association **Liberté pour l’histoire** (initiée par Pierre Nora et René Rémond) défend la liberté de la recherche.

## Les guerres de mémoires
Plusieurs groupes (anciens combattants, descendants d’esclaves, harkis, immigrés, rapatriés) réclament la reconnaissance de leurs souffrances. L’historien doit établir les faits sans arbitrer entre ces mémoires, tout en les prenant pour objet.

> La mémoire dit comment une société se rapporte à son passé ; l’histoire interroge ce rapport avec méthode.

!> L’erreur classique : opposer « bonne mémoire » et « mauvaise histoire », ou l’inverse. La mémoire est un objet d’étude et une source, jamais un simple substitut au travail critique.

## Cas pratique
*Document.* Le **discours de Jacques Chirac** du 16 juillet 1995, à l’occasion de la commémoration de la rafle du Vél’ d’Hiv (16-17 juillet 1942), reconnaît que la France a commis « l’irréparable » en livrant des juifs à leurs bourreaux et que l’État français a une responsabilité.

*Analyse.* Le texte est un discours officiel : il s’adresse à la nation, mais il est aussi un acte politique qui rompt avec la position de ses prédécesseurs (qui voyaient dans Vichy un régime illégitime et distinct de la République). Il s’appuie sur les travaux historiques (Paxton, Klarsfeld) et sur la pression des associations.

*Conclusion.* Le discours montre la manière dont la recherche et la mémoire influencent la parole publique. L’historien le traite à la fois comme une source de l’histoire de la mémoire et comme un jalon de l’« usage public de l’histoire ».`,
          },
          questions: [
            ['Quel sociologue publie Les cadres sociaux de la mémoire en 1925 ?', ['Maurice Halbwachs', 'Pierre Nora', 'Paul Ricœur', 'Henry Rousso'], 0, 'Il montre que les souvenirs sont construits dans des cadres sociaux.'],
            ['Quel ouvrage collectif dirigé par Pierre Nora paraît entre 1984 et 1992 ?', ['Les Lieux de mémoire', 'Faire de l’histoire', 'L’Ère du témoin', 'La France de Vichy'], 0, 'Il étudie les lieux où la mémoire nationale s’est cristallisée.'],
            ['Qui publie en 2000 La mémoire, l’histoire, l’oubli ?', ['Paul Ricœur', 'Jacques Le Goff', 'Roger Chartier', 'Annette Wieviorka'], 0, 'Le philosophe y analyse mémoire, histoire et oubli.'],
            ['Quel historien américain publie La France de Vichy en 1972 ?', ['Robert Paxton', 'Henry Rousso', 'Eugen Weber', 'Timothy Snyder'], 0, 'Il montre la politique de collaboration d’État de Vichy.'],
            ['Quelle œuvre de 1987 décrit les phases de la mémoire de Vichy ?', ['Le syndrome de Vichy', 'La mémoire collective', 'Le Chagrin et la Pitié', 'La France de Vichy'], 0, 'Henry Rousso y distingue quatre phases.'],
            ['Quel procès de 1961 renforce la place du témoin ?', ['Le procès Eichmann', 'Le procès de Nuremberg', 'Le procès Papon', 'Le procès Barbie'], 0, 'Il donne la parole aux survivants de façon inédite.'],
            ['Que réprime la loi Gayssot du 13 juillet 1990 ?', ['La contestation des crimes contre l’humanité jugés à Nuremberg', 'La diffamation envers les rois', 'Le plagiat', 'L’usage de langues régionales'], 0, 'Elle est souvent citée dans les débats sur les lois mémorielles.'],
            ['Que reconnaît la loi du 21 mai 2001, dite loi Taubira ?', ['La traite et l’esclavage comme crimes contre l’humanité', 'Le génocide arménien', 'La rafle du Vél’ d’Hiv', 'La guerre d’Algérie'], 0, 'La loi a une portée symbolique et mémorielle.'],
            ['Quelle association de 2005 défend la liberté de la recherche historique face aux lois mémorielles ?', ['Liberté pour l’histoire', 'Ligue des droits de l’homme', 'Société d’histoire moderne', 'Mémoire vive'], 0, 'Elle est initiée par des historiens dont Pierre Nora et René Rémond.'],
            ['Quelle date marque le discours de Chirac reconnaissant la responsabilité de l’État dans la rafle du Vél’ d’Hiv ?', ['16 juillet 1995', '8 mai 1945', '11 novembre 1918', '14 juillet 1789'], 0, 'Il rompt avec la thèse selon laquelle Vichy n’était pas la France.'],
            ['Comment distingue-t-on mémoire et histoire ?', ['La mémoire est vécue et sélective, l’histoire est une démarche critique', 'Elles sont strictement identiques', 'La mémoire est écrite, l’histoire orale', 'L’histoire est toujours subjective'], 0, 'L’histoire interroge les sources avec méthode.'],
            ['Pourquoi l’expression « devoir de mémoire » est-elle parfois critiquée ?', ['Elle peut faire de la mémoire une injonction et remplacer le travail critique', 'Elle est interdite', 'Elle concerne seulement les anciens combattants', 'Elle date du Moyen Âge'], 0, 'Certains historiens craignent un usage moral au détriment de la connaissance.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Construire un sujet de recherche',
          axe: 'Historiographie — 3e année',
          lecon: {
            titre: 'De l’intuition à la problématique : méthode du mémoire de recherche',
            cours: `Construire un sujet de recherche est l’opération centrale du travail de l’historien, et l’étape la plus difficile du mémoire de licence ou de master. Un sujet n’est pas un thème : c’est une **question** posée à des sources, dans un cadre précis. **Marc Bloch** (*Apologie pour l’histoire*, écrit en 1941-1943, publié en 1949) rappelle que l’histoire naît des questions de l’historien. **Michel de Certeau** parle d’« opération historiographique » : un lieu social, une pratique, une écriture.

## De l’intérêt au sujet
| Étape | Question à se poser |
| **Le thème** | Quel domaine m’intéresse ? (par exemple la Grande Guerre) |
| **Le champ** | Quelle approche (sociale, culturelle, politique, globale) ? |
| **Le cadre** | Quel espace, quelle période, quel groupe d’acteurs ? |
| **Les sources** | Quelles archives sont accessibles et suffisantes ? |
| **La question** | Qu’est-ce que je veux comprendre, et pourquoi est-ce discutable ? |

Le sujet doit être **précis** (limites de lieu, de temps, d’objet), **réalisable** (temps limité, sources disponibles, langues maîtrisées) et **intéressant** (il contribue à une discussion historiographique).

## L’état de la question
Avant toute enquête, il faut lire la production existante : ouvrages de synthèse, articles, thèses, actes de colloques. On cherche :
- ce qui est **établi** ;
- ce qui est **discuté** ;
- ce qui est **mal connu** ou ignoré.
L’outil de base est la **bibliographie** (catalogues, bases comme Persée, Cairn, OpenEdition, Gallica, HAL), organisée avec un logiciel (Zotero). On remonte les références de proche en proche.

## La problématique et les hypothèses
La **problématique** n’est pas une liste de sous-questions : c’est une question centrale, formulée avec des termes précis, qui oriente l’enquête. Elle est accompagnée d’**hypothèses** (réponses provisoires) à vérifier ou à réfuter par les sources. Exemple : « Comment l’Union sacrée a-t-elle été vécue et mise en œuvre dans les villages d’un département rural entre 1914 et 1918 ? » est une question, alors que « La Grande Guerre dans les campagnes » est un thème.

## Le corpus et la critique des sources
- On construit un **corpus** cohérent (par exemple les registres de délibérations de conseils municipaux, la presse locale, les lettres de soldats, les archives de la préfecture).
- On applique la **critique externe** (authenticité, date, auteur) et la **critique interne** (intention, fiabilité, contexte).
- On conserve l’**esprit de méthode** : citer précisément les sources, distinguer ce qui est dit par la source de ce que l’historien en déduit.

## Le plan et l’écriture
Le plan n’est pas un catalogue : il organise un raisonnement. On choisit une logique (chronologique, thématique, ou croisée) selon la question. L’introduction pose le sujet, le cadre, l’historiographie, la problématique, les sources et le plan ; la conclusion répond à la question, apporte un bilan et ouvre des pistes. Les notes de bas de page renvoient aux sources et aux ouvrages ; la bibliographie finale est organisée (sources, ouvrages, articles).

## Éthique et rigueur
La recherche exige l’intégrité : citer ses emprunts (le **plagiat** est une faute grave), respecter les règles de consultation d’archives (délais de communicabilité, protection des données personnelles, anonymisation pour les sources récentes), ne pas falsifier ni sélectionner les données de façon biaisée. L’usage d’outils d’intelligence artificielle doit être signalé et ne dispense pas de vérifier les sources.

> Un bon sujet est une question précise posée à des sources réellement accessibles.

!> L’erreur classique : choisir un sujet trop vaste (« La Seconde Guerre mondiale ») ou purement descriptif, sans question. Cela produit un exposé, non une recherche.

## Cas pratique
*Sujet de départ.* « Les femmes et la Résistance ».

*Analyse.* Le thème est vaste et ne comporte pas de question. On peut le préciser : choisir un département, une période (1940-1944), un type de réseau, et une question, par exemple : « Quels rôles les femmes ont-elles tenus dans les réseaux de la Résistance d’un département, et comment ces rôles ont-ils été reconnus après la guerre ? » On identifie ensuite les sources (archives départementales, dossiers de reconnaissance de résistants, témoignages, presse), on lit l’historiographie (travaux sur le genre et la Résistance), et on formule une hypothèse (par exemple : les femmes occupent des fonctions de liaison et de logistique, moins visibles et donc moins reconnues).

*Conclusion.* Le passage du thème à la question fixe le cadre, les sources et la méthode. Le sujet reste modeste mais discutable, ce qui permet de produire un travail original dans le temps imparti.`,
          },
          questions: [
            ['Quelle différence existe-t-il entre un thème et un sujet de recherche ?', ['Le sujet est une question précise posée à des sources dans un cadre défini', 'Le thème est plus précis que le sujet', 'Il n’y a aucune différence', 'Le sujet n’a pas besoin de sources'], 0, 'Un thème est un domaine, un sujet est un problème délimité.'],
            ['Quel historien a écrit Apologie pour l’histoire ?', ['Marc Bloch', 'Lucien Febvre', 'Fernand Braudel', 'Jules Michelet'], 0, 'L’ouvrage est publié en 1949, après la mort de son auteur.'],
            ['Que désigne l’« opération historiographique » chez Michel de Certeau ?', ['Un lieu social, une pratique et une écriture', 'Une opération militaire', 'Un classement d’archives', 'Une méthode statistique'], 0, 'L’histoire est une production située.'],
            ['Que cherche-t-on dans l’état de la question ?', ['Ce qui est établi, discuté ou mal connu', 'Uniquement les sources', 'Les opinions politiques de l’auteur', 'Une liste de dates'], 0, 'Il situe la recherche dans une discussion historiographique.'],
            ['Quel outil sert à gérer une bibliographie ?', ['Zotero', 'Gallica', 'Photoshop', 'Excel uniquement'], 0, 'C’est un logiciel libre de gestion des références.'],
            ['Quelle plateforme met à disposition des revues de sciences humaines en ligne ?', ['Cairn', 'Netflix', 'Pinterest', 'Doctolib'], 0, 'Persée, Cairn et OpenEdition sont des portails de revues.'],
            ['Que doit être une problématique ?', ['Une question centrale qui oriente l’enquête', 'Une liste de sujets', 'Un résumé du plan', 'Un sujet imposé'], 0, 'Elle guide le choix des sources et la construction du plan.'],
            ['Quelle formulation est une vraie question de recherche ?', ['Comment l’Union sacrée a-t-elle été vécue dans les villages d’un département rural entre 1914 et 1918 ?', 'La Grande Guerre', 'Les poilus', 'La France en 1914'], 0, 'Elle est délimitée et discutable.'],
            ['Que désigne la critique externe d’un document ?', ['La vérification de son authenticité, de sa date et de son auteur', 'L’analyse de son style', 'L’étude de son prix', 'La traduction du texte'], 0, 'La critique interne porte sur l’intention et la fiabilité du contenu.'],
            ['Quel est le défaut d’un sujet trop vaste ?', ['Il est irréalisable et reste descriptif', 'Il est trop rapide à traiter', 'Il garantit un bon plan', 'Il facilite la bibliographie'], 0, 'Le temps et les sources disponibles ne permettent pas de le traiter sérieusement.'],
            ['Qu’est-ce que le plagiat dans un travail universitaire ?', ['Reprendre sans citer le travail d’autrui', 'Citer précisément ses sources', 'Reformuler avec référence', 'Utiliser une bibliographie'], 0, 'C’est une faute grave, sanctionnée.'],
            ['Pourquoi faut-il vérifier la communicabilité des archives avant de choisir un sujet récent ?', ['Certains documents sont soumis à des délais ou à des protections de données personnelles', 'Toutes les archives sont librement communicables', 'Seuls les chercheurs étrangers peuvent y accéder', 'Les archives sont toujours payantes'], 0, 'La recherche doit respecter le droit de la communication des archives.'],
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
