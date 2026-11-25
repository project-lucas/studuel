// BASES DE DONNÉES — L3 INFO (licence d’informatique, 3e année).
// Matière `info-bases-de-donnees`, classe « L3 info ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-bases-de-donnees',
  nom: 'Bases de données',

  titreMigration: 'BASES DE DONNÉES L3 INFO — TRANSACTIONS ET ACID, INDEX ET OPTIMISATION DES REQUÊTES, BASES NOSQL (3 chapitres)',

  motif: `Contenu de la matière info-bases-de-donnees de la licence d’informatique,
troisième année (classe « L3 info »).

Trois chapitres : les transactions et les propriétés ACID ; les index et l’optimisation des
requêtes ; les bases NoSQL. Chaque chapitre : une leçon rédigée au niveau L3, terminée par
un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les transactions et les propriétés ACID',
          axe: 'Bases de données — 3e année',
          lecon: {
            titre: 'Garder une base cohérente malgré les pannes et les accès simultanés',
            cours: `Une **transaction** est une suite d’opérations sur la base de données que le système traite comme **une seule unité logique de travail**. Le cas d’école est le virement bancaire : retirer 100 euros d’un compte et les ajouter à un autre. Si seule la première opération aboutit, 100 euros disparaissent. Les transactions garantissent que de telles situations n’arrivent pas, même en cas de panne ou lorsque des milliers d’utilisateurs travaillent en même temps.

## Les propriétés ACID
- **Atomicité** : la transaction est exécutée **en entier ou pas du tout**. En cas d’échec, toutes ses modifications sont annulées.
- **Cohérence** : la transaction fait passer la base d’un état **cohérent** (qui respecte les contraintes d’intégrité) à un autre état cohérent.
- **Isolation** : des transactions simultanées n’interfèrent pas ; le résultat est comme si elles s’exécutaient l’une après l’autre.
- **Durabilité** : une fois **validée** (commit), une transaction survit à toute panne, grâce à l’écriture dans un **journal** sur disque.

## En SQL
Une transaction commence par **BEGIN** (ou **START TRANSACTION**), se termine par **COMMIT** pour valider ou **ROLLBACK** pour annuler toutes les modifications depuis le début. Un **SAVEPOINT** permet d’annuler une partie seulement. Beaucoup de systèmes sont en mode **autocommit** : chaque instruction isolée est une transaction.

Les mécanismes internes les plus courants sont le **journal de transactions** avec **écriture préalable** (write-ahead logging : on écrit le journal avant de modifier les données), qui assure atomicité et durabilité, et le **verrouillage** ou le **multiversionnage** pour l’isolation.

## Les anomalies de concurrence
Sans isolation suffisante, plusieurs anomalies apparaissent :
| Anomalie | Description |
| Mise à jour perdue | deux transactions lisent la même valeur puis écrivent chacune la leur : l’une des modifications est écrasée |
| Lecture sale | lire une donnée modifiée par une transaction non encore validée (qui peut être annulée) |
| Lecture non répétable | relire une même ligne et obtenir une valeur différente, car une autre transaction l’a modifiée et validée |
| Lecture fantôme | relancer une requête de sélection et voir apparaître ou disparaître des lignes, par insertion ou suppression validée |

## Les niveaux d’isolation
Le standard SQL définit quatre niveaux, du moins strict au plus strict :
| Niveau | Lecture sale | Non répétable | Fantôme |
| READ UNCOMMITTED | possible | possible | possible |
| READ COMMITTED | impossible | possible | possible |
| REPEATABLE READ | impossible | impossible | possible (selon le standard) |
| SERIALIZABLE | impossible | impossible | impossible |

Plus l’isolation est forte, plus le parallélisme est réduit : c’est un compromis entre exactitude et performance. PostgreSQL utilise par défaut READ COMMITTED.

## Verrouillage et multiversionnage
Dans le **verrouillage**, une transaction pose un **verrou partagé** (S) pour lire et un **verrou exclusif** (X) pour écrire. Deux verrous S sont compatibles ; un verrou X est incompatible avec tout autre verrou sur la même donnée. Le **protocole à deux phases** (2PL) impose une phase de **croissance** (on acquiert des verrous) puis une phase de **décroissance** (on les relâche, sans plus jamais en acquérir) : il garantit des exécutions **sérialisables**. Un ordonnancement est sérialisable s’il équivaut à une exécution en série ; on le vérifie avec le **graphe de précédence**, qui doit être **acyclique**.

Le verrouillage peut causer un **interblocage** : T1 verrouille A et attend B, tandis que T2 verrouille B et attend A. Le système le détecte et choisit une **victime** qu’il annule. Le **multiversionnage** (MVCC), utilisé par PostgreSQL ou Oracle, conserve plusieurs versions de chaque ligne : **les lecteurs ne bloquent pas les écrivains** et inversement, chaque transaction voyant un instantané cohérent.

> L’isolation parfaite coûte cher : on choisit le niveau le plus faible qui évite les anomalies dangereuses pour l’application.

!> L’erreur classique : croire que ROLLBACK annule tout l’historique. Il n’annule que les modifications de la transaction en cours, depuis son début ; ce qui a été validé auparavant est définitif.

## Cas pratique
*Situation.* Le compte A contient 500 euros. Deux transactions retirent l’une 100 euros (T1), l’autre 50 euros (T2). Comment une exécution simultanée peut-elle mal tourner, et quelle protection utiliser ?

*Analyse.* Sans protection, T1 et T2 lisent toutes deux le solde 500. T1 écrit 500 − 100 = 400, puis T2 écrit 500 − 50 = 450 : la modification de T1 est écrasée (**mise à jour perdue**). Le solde final est 450 alors que 350 était attendu. Deux solutions : exécuter l’opération en une seule instruction atomique, **UPDATE compte SET solde = solde - 100 WHERE id = 'A'**, qui lit et écrit sous verrou exclusif ; ou lire la ligne avec un verrou d’écriture, ou utiliser le niveau SERIALIZABLE.

*Conclusion.* Avec des verrous, T2 attend la fin de T1 : elle lit 400 et écrit 350, la valeur correcte. Si une panne survient entre les deux UPDATE d’un virement, l’atomicité annule la transaction entière : les comptes retrouvent leur état de départ.`,
          },
          questions: [
            ['Que signifie la lettre A de ACID ?', ['Atomicité : tout ou rien', 'Accès concurrent', 'Authentification', 'Archivage'], 0, 'Une transaction est exécutée entièrement ou pas du tout.'],
            ['Quelle propriété assure qu’une transaction validée survit à une panne ?', ['Atomicité', 'Cohérence', 'Isolation', 'Durabilité'], 3, 'Le journal sur disque permet de retrouver les transactions validées après une panne.'],
            ['Qu’est-ce qu’une lecture sale ?', ['Lire une donnée modifiée par une transaction non encore validée', 'Lire une table vide', 'Lire deux fois la même ligne sans modification', 'Lire un index'], 0, 'Si la transaction écrivaine est annulée, la lecture a porté sur une valeur qui n’a jamais existé.'],
            ['Quel niveau d’isolation interdit la lecture sale mais autorise la lecture non répétable ?', ['READ UNCOMMITTED', 'READ COMMITTED', 'SERIALIZABLE', 'Aucun'], 1, 'READ COMMITTED ne montre que des données validées, mais une relecture peut donner une valeur modifiée entre-temps.'],
            ['Quel niveau d’isolation élimine toutes les anomalies ?', ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], 3, 'SERIALIZABLE équivaut à une exécution en série des transactions.'],
            ['Dans le cas pratique, quel solde final obtient-on avec la mise à jour perdue ?', ['350', '450', '400', '500'], 1, 'T1 écrit 400, puis T2 écrit 450 à partir de la valeur lue au départ : la modification de T1 est écrasée.'],
            ['Quels verrous sont compatibles entre eux ?', ['Deux verrous exclusifs', 'Un verrou exclusif et un partagé', 'Deux verrous partagés', 'Aucun'], 2, 'Plusieurs lectures simultanées sont sans danger ; une écriture exige l’exclusivité.'],
            ['Que prescrit le protocole de verrouillage à deux phases ?', ['Ne jamais verrouiller', 'Acquérir tous les verrous puis les relâcher, sans en reprendre après le premier relâchement', 'Relâcher un verrou avant chaque lecture', 'Verrouiller toute la base'], 1, 'Cette discipline garantit que les exécutions sont sérialisables.'],
            ['T1 verrouille A puis demande B ; T2 verrouille B puis demande A. Que fait le système ?', ['Il détecte l’interblocage et annule une des transactions', 'Il valide les deux', 'Il supprime les deux verrous', 'Il attend indéfiniment'], 0, 'Le SGBD choisit une victime, l’annule (rollback) et laisse l’autre aboutir.'],
            ['Quel est l’avantage principal du multiversionnage (MVCC) ?', ['Les lecteurs ne bloquent pas les écrivains', 'Il supprime le journal', 'Il évite tout index', 'Il fait disparaître les contraintes'], 0, 'Chaque transaction lit un instantané cohérent, sans poser de verrou de lecture bloquant.'],
            ['À quoi sert l’écriture préalable dans le journal (write-ahead logging) ?', ['À assurer l’atomicité et la durabilité', 'À accélérer les lectures', 'À compresser les tables', 'À créer des index'], 0, 'Le journal permet d’annuler une transaction incomplète et de refaire une transaction validée.'],
            ['ROLLBACK annule aussi les transactions précédemment validées par COMMIT.', ['Vrai', 'Faux'], 1, 'Il n’annule que les modifications faites depuis le début de la transaction en cours.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les index et l’optimisation des requêtes',
          axe: 'Bases de données — 3e année',
          lecon: {
            titre: 'Accélérer l’accès aux données et comprendre le plan d’exécution',
            cours: `Sans aide, rechercher une ligne dans une table exige de lire **toutes** les lignes : c’est un **parcours séquentiel**, en O(n). Un **index** est une structure de données auxiliaire, comparable à l’index d’un livre, qui permet de retrouver rapidement les lignes correspondant à une valeur. Il se crée avec **CREATE INDEX idx_nom ON clients (nom)**.

## L’arbre B+
Les SGBD relationnels utilisent le plus souvent des **arbres B+**. C’est un arbre **équilibré** dont chaque nœud occupe une page disque et contient de nombreuses clés (des dizaines ou des centaines). Les feuilles contiennent les clés et des références vers les lignes ; elles sont **chaînées** entre elles et triées. Conséquences :
- la **hauteur** est très faible : avec 100 clés par nœud, trois niveaux couvrent déjà 100 puissance 3 = un million de clés : **3 niveaux** seulement ;
- une recherche par **égalité** coûte quelques lectures de page ;
- une recherche par **intervalle** (BETWEEN, comparaison) est efficace : on descend jusqu’à la première valeur puis on suit les feuilles chaînées ;
- le **tri** (ORDER BY) sur la colonne indexée est gratuit.

Un **index de hachage** ne sert qu’à l’égalité stricte : il ne gère ni les intervalles ni le tri.

## Les types d’index
- **index unique** : interdit les doublons (c’est ainsi que sont appliquées les clés primaires) ;
- **index composite** sur plusieurs colonnes : l’ordre compte. Un index sur (nom, prénom) sert aux requêtes qui filtrent sur **nom** seul ou sur **nom et prénom**, mais pas sur **prénom** seul, car il n’est trié que selon la règle du **préfixe gauche** ;
- **index couvrant** : il contient toutes les colonnes demandées par la requête, qui peut alors être résolue **sans lire la table** (parcours d’index seul) ;
- **index groupé** (clustered) : il détermine l’ordre physique des lignes dans la table ; il ne peut donc **y en avoir qu’un par table**.

## Le revers de la médaille
Un index **accélère les lectures** mais **ralentit les écritures** (INSERT, UPDATE, DELETE doivent aussi le mettre à jour) et occupe de la place disque. Il ne faut indexer que les colonnes utilisées dans des filtres, jointures ou tris fréquents, et de préférence **sélectives**. La **sélectivité** est la proportion de lignes écartées par le filtre : un index sur une colonne qui ne prend que deux valeurs, réparties équitablement, retourne la moitié de la table et n’aide guère, car lire la moitié de la table via l’index coûte plus cher qu’un parcours séquentiel.

Certaines écritures empêchent l’usage d’un index : appliquer une fonction à la colonne (**WHERE UPPER(nom) = 'DUPONT'**), une comparaison avec un motif commençant par un joker (**LIKE '%pont'**), ou une conversion implicite de type. En revanche, **LIKE 'Du%'** peut utiliser l’index, car le début du motif est connu.

## L’optimiseur et le plan d’exécution
Le SGBD ne se contente pas d’exécuter la requête : l’**optimiseur** choisit, parmi de nombreux plans équivalents, celui de **coût estimé** minimal, en s’appuyant sur des **statistiques** (nombre de lignes, distribution des valeurs). Il décide de l’ordre des jointures, de l’usage d’un index ou non, et de l’algorithme de jointure :
| Algorithme de jointure | Idée | Cas favorable |
| Boucles imbriquées | pour chaque ligne de A, chercher les lignes de B (idéalement par index) | une table très petite ou une recherche par index |
| Jointure par hachage | construire une table de hachage sur la plus petite table | grandes tables, jointure sur égalité |
| Tri-fusion | trier les deux tables puis les fusionner | données déjà triées ou grandes tables |

La commande **EXPLAIN** affiche le **plan d’exécution** choisi ; avec **EXPLAIN ANALYZE** (selon les systèmes), la requête est exécutée et les durées réelles sont mesurées. C’est l’outil de base du diagnostic d’une requête lente : on y cherche les parcours séquentiels sur de grandes tables et les écarts entre lignes estimées et réelles. Parmi les erreurs fréquentes figure le problème « **N + 1** » : une requête pour obtenir N éléments, puis N autres requêtes pour leurs détails, au lieu d’une seule jointure.

> Optimiser, c’est d’abord mesurer : on lit le plan avant d’ajouter un index, puis on le relit après.

!> L’erreur classique : indexer toutes les colonnes « au cas où ». Chaque index ralentit les écritures et la plupart ne seront jamais utilisés.

## Cas pratique
*Situation.* Une table de 1 000 000 de lignes, à raison de 100 lignes par page, est interrogée par **SELECT ∗ FROM clients WHERE id = 123456**. Comparer le coût en pages lues avec et sans index B+ de 100 clés par nœud.

*Analyse.* Sans index, le parcours séquentiel lit au pire toute la table : 1 000 000 / 100 = **10 000 pages**. Avec un index B+, la hauteur est le plus petit h tel que 100 puissance h dépasse un million ou l’égale : h = 3 (100 puissance 2 = 10 000 est insuffisant, 100 puissance 3 = 1 000 000 suffit). On lit 3 pages d’index, puis 1 page de la table.

*Conclusion.* La recherche indexée coûte **4 lectures** contre **10 000** : un facteur de 2500. Si la table passait à 100 millions de lignes, la hauteur ne passerait qu’à 4 : la croissance de l’arbre est logarithmique, alors que celle du parcours séquentiel est linéaire.`,
          },
          questions: [
            ['Quelle structure les SGBD relationnels utilisent-ils le plus souvent pour leurs index ?', ['Pile', 'Arbre B+', 'Liste chaînée simple', 'Matrice d’adjacence'], 1, 'L’arbre B+ est équilibré, de faible hauteur et adapté aux accès par page disque.'],
            ['Combien de niveaux a un arbre B+ de 100 clés par nœud pour un million de clés ?', ['2', '3', '6', '10'], 1, '100 puissance 3 = 1 000 000 : trois niveaux suffisent.'],
            ['Dans le cas pratique, combien de pages sont lues avec l’index (recherche par égalité sur la clé) ?', ['3', '4', '100', '10 000'], 1, 'Trois pages d’index puis une page de la table.'],
            ['Avec un index composite sur (nom, prénom), quelle requête peut l’utiliser efficacement ?', ['WHERE prénom = Léa', 'WHERE nom = Dupont', 'WHERE UPPER(prénom) = LÉA', 'WHERE prénom LIKE %a'], 1, 'Un index composite se parcourt par préfixe gauche : le filtre doit porter d’abord sur nom.'],
            ['Pourquoi un filtre sur prénom seul n’exploite-t-il pas bien un index sur (nom, prénom) ?', ['L’index est trié d’abord par nom ; les prénoms sont dispersés', 'Les index n’acceptent qu’une colonne', 'Les prénoms sont toujours uniques', 'L’index est un index de hachage'], 0, 'Sans connaître le nom, on ne peut pas descendre dans l’arbre ; il faudrait parcourir tout l’index.'],
            ['Lequel de ces motifs peut utiliser un index sur nom ?', ['LIKE %pont', 'LIKE Du%', 'LIKE %up%', 'Aucun motif LIKE'], 1, 'Le début du motif est connu : on peut se positionner dans l’arbre trié.'],
            ['Un index de hachage convient-il à une recherche par intervalle ?', ['Oui, très bien', 'Non : il ne sert que pour l’égalité', 'Oui, mais seulement pour les dates', 'Oui, avec ORDER BY'], 1, 'Le hachage disperse les clés : aucun ordre n’est conservé.'],
            ['Quel est le coût principal d’un index supplémentaire ?', ['Il ralentit les insertions, modifications et suppressions et consomme de l’espace', 'Il supprime les contraintes', 'Il rend les lectures plus lentes', 'Il bloque toute la base'], 0, 'Chaque écriture doit aussi mettre à jour l’index.'],
            ['Qu’est-ce qu’un index couvrant ?', ['Un index qui contient toutes les colonnes demandées, la table n’étant pas lue', 'Un index sur toutes les tables', 'Un index sans clé', 'Un index chiffré'], 0, 'La requête est résolue entièrement à partir de l’index.'],
            ['Que fait la commande EXPLAIN ?', ['Elle supprime une table', 'Elle affiche le plan d’exécution choisi par l’optimiseur', 'Elle crée un index automatiquement', 'Elle valide une transaction'], 1, 'Elle permet de voir si un index est utilisé et quel algorithme de jointure est retenu.'],
            ['Pourquoi un index sur une colonne ne prenant que deux valeurs équiprobables est-il peu utile ?', ['Il est trop gros', 'La requête sélectionne la moitié des lignes : le parcours séquentiel est souvent aussi efficace', 'Il ne peut pas être créé', 'Il interdit les doublons'], 1, 'Faute de sélectivité, l’index ne réduit presque pas le nombre de lignes à lire.'],
            ['On peut créer plusieurs index groupés (clustered) sur une même table.', ['Vrai', 'Faux'], 1, 'L’index groupé fixe l’ordre physique des lignes : il n’en existe qu’un par table.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les bases NoSQL',
          axe: 'Bases de données — 3e année',
          lecon: {
            titre: 'Modèles non relationnels, passage à l’échelle et compromis de cohérence',
            cours: `Le terme **NoSQL** (souvent lu « Not Only SQL ») regroupe des systèmes de gestion de données qui s’écartent du modèle relationnel. Ils sont apparus avec les besoins des grands services du web : un **volume** énorme, des données de **formes variées**, un débit élevé, et la nécessité de **répartir** les données sur de nombreuses machines bon marché plutôt que d’acheter une machine toujours plus puissante.

## Passage à l’échelle : partitionnement et réplication
- La **mise à l’échelle verticale** consiste à renforcer une machine ; la **mise à l’échelle horizontale** consiste à ajouter des machines.
- Le **partitionnement** (sharding) répartit les données entre serveurs : par exemple le serveur de la clé k est **h(k) mod N** pour N serveurs.
- La **réplication** conserve plusieurs copies de chaque donnée, pour la disponibilité et la rapidité de lecture.

Ces répartitions rendent difficiles les jointures et les transactions distribuées, ce qui explique en partie les choix de modélisation du NoSQL.

## Les quatre grandes familles
| Famille | Principe | Exemples | Usages typiques |
| Clé-valeur | une valeur opaque retrouvée par sa clé | Redis, DynamoDB | caches, sessions, paniers |
| Documents | documents JSON ou semblables, imbriqués, sans schéma imposé | MongoDB, CouchDB | catalogues, contenus, profils |
| Colonnes larges | lignes à colonnes variables, regroupées en familles | Cassandra, HBase | séries temporelles, journaux, très gros volumes |
| Graphes | nœuds et relations, parcours efficaces | Neo4j | réseaux sociaux, recommandation, détection de fraude |

## Modélisation orientée requêtes
En relationnel, on **normalise** pour éviter la redondance puis on joint. En NoSQL, on part des **requêtes** à servir et l’on **dénormalise** : on imbrique ou duplique les données pour les obtenir en une seule lecture. Une commande peut ainsi contenir directement ses lignes de commande et une copie du nom du produit. Le prix à payer est la **redondance** : une modification doit être répercutée partout, et le système ne vérifie pas pour vous l’intégrité référentielle. Les bases de documents sont **sans schéma imposé** : les documents d’une collection peuvent avoir des champs différents, ce qui facilite l’évolution mais déplace la vérification vers l’application.

## Le théorème CAP
Énoncé par Brewer (2000) et démontré par Gilbert et Lynch (2002), il concerne un système distribué qui garde des données répliquées. Il y a trois propriétés :
- **C**, cohérence : tous les nœuds voient la même donnée à jour ;
- **A**, disponibilité : toute requête reçoit une réponse ;
- **P**, tolérance au partitionnement : le système continue malgré la coupure du réseau entre des nœuds.

Comme les pannes réseau existent, il faut accepter P : lors d’une **partition**, on doit **choisir entre cohérence et disponibilité**. Un système **CP** refuse de répondre (ou répond par une erreur) plutôt que de fournir une donnée possiblement périmée. Un système **AP** répond toujours, quitte à renvoyer une valeur ancienne, et réconcilie les copies plus tard.

## ACID contre BASE
Beaucoup de systèmes distribués adoptent le modèle **BASE** : **B**asically **A**vailable (disponible la plupart du temps), **S**oft state (l’état peut évoluer sans nouvelle écriture, le temps de la propagation), **E**ventually consistent (**cohérence à terme** : si l’on cesse d’écrire, toutes les copies finissent par converger). Ce n’est pas une règle absolue : certains systèmes NoSQL, comme MongoDB depuis sa version 4.0, offrent des transactions ACID sur plusieurs documents.

## Cohérence réglable par quorum
Avec **N** copies, une écriture est confirmée par **W** copies et une lecture interroge **R** copies. Si **R + W > N**, les ensembles lus et écrits se recoupent et la lecture voit la dernière écriture. Pour N = 3, W = 2 et R = 2, on a 4 > 3 : cohérence forte. Avec W = 1 et R = 1, on a 2, inférieur à 3 : lectures et écritures rapides, mais cohérence à terme seulement.

> Le choix n’est pas « relationnel contre NoSQL » mais « quelle garantie, quelle forme de données, quelle échelle » : les architectures réelles combinent souvent plusieurs systèmes.

!> L’erreur classique : choisir NoSQL pour suivre la mode, alors que les données sont fortement liées et exigent des transactions. Le relationnel reste le meilleur choix dans ce cas.

## Cas pratique
*Situation.* Une boutique en ligne doit gérer : le catalogue (produits aux attributs très variables), les paniers en cours (accès ultra-rapide, durée de vie courte), les recommandations (« les clients qui ont acheté ceci ont aussi acheté… ») et la comptabilité (exactitude absolue). Quel type de base pour chaque besoin ?

*Analyse.* Un catalogue aux attributs variables s’exprime naturellement en **documents**. Un panier, accédé par un identifiant de session et temporaire, convient à une base **clé-valeur** en mémoire. Les recommandations reposent sur des relations entre clients et produits : une base **graphe**. La comptabilité exige des transactions ACID et des contraintes d’intégrité : une base **relationnelle**.

*Conclusion.* Aucune base n’est la meilleure pour tous les usages : la boutique combine documents, clé-valeur, graphe et relationnel (on parle de **persistance polyglotte**). Pour répartir les paniers sur 3 serveurs, la clé numéro 10 serait placée sur le serveur 10 mod 3 = 1.`,
          },
          questions: [
            ['Quelles sont les quatre grandes familles de bases NoSQL ?', ['Clé-valeur, documents, colonnes larges, graphes', 'Tables, vues, index, procédures', 'Relationnelles, hiérarchiques, réseau, objets', 'Texte, image, son, vidéo'], 0, 'Ce sont les quatre modèles les plus répandus parmi les bases NoSQL.'],
            ['Redis est un exemple de base…', ['De documents', 'Clé-valeur', 'De graphes', 'Relationnelle'], 1, 'Redis associe des valeurs à des clés, en mémoire, et sert souvent de cache.'],
            ['Quelle famille convient le mieux à l’analyse de relations d’amitié sur plusieurs degrés ?', ['Clé-valeur', 'Graphes', 'Colonnes larges', 'Fichiers plats'], 1, 'Les bases de graphes parcourent efficacement des chaînes de relations.'],
            ['Que dit le théorème CAP lors d’une partition réseau ?', ['On doit choisir entre cohérence et disponibilité', 'On obtient toujours les trois propriétés', 'La partition est impossible', 'Seule la cohérence est nécessaire'], 0, 'Une fois la partition présente, répondre toujours (disponibilité) peut donner des valeurs différentes selon les nœuds.'],
            ['Un système AP, lors d’une partition…', ['Refuse toute requête', 'Répond toujours, quitte à renvoyer une donnée non à jour', 'Perd toutes ses données', 'Ferme le réseau'], 1, 'Il privilégie la disponibilité et réconcilie ses copies après la fin de la partition.'],
            ['Que signifie « cohérence à terme » (eventual consistency) ?', ['Les copies finissent par converger si l’on cesse d’écrire', 'Les données sont toujours identiques à tout instant', 'Les données sont supprimées au bout d’un moment', 'Aucune garantie ne s’applique jamais'], 0, 'La propagation des écritures prend du temps, mais les copies deviennent finalement identiques.'],
            ['Avec N = 3 copies, W = 2 et R = 2, la lecture voit-elle la dernière écriture ?', ['Oui, car R + W = 4 est supérieur à N', 'Non, jamais', 'Seulement si N est pair', 'Oui, car W est pair'], 0, 'Les deux copies lues recoupent forcément les deux copies écrites.'],
            ['Avec N = 3, W = 1 et R = 1, que peut-on garantir ?', ['Une lecture toujours à jour', 'Seulement une cohérence à terme', 'Aucune écriture', 'Une cohérence forte'], 1, 'R + W = 2 n’excède pas N : la copie lue peut ne pas contenir la dernière écriture.'],
            ['Qu’est-ce que le partitionnement (sharding) ?', ['Répartir les données entre plusieurs serveurs', 'Chiffrer les données', 'Supprimer les doublons', 'Créer un index'], 0, 'Chaque serveur ne détient qu’une partie des données, ce qui permet la mise à l’échelle horizontale.'],
            ['Avec le partitionnement h(k) mod N pour N = 3 serveurs, sur quel serveur va la clé 10 ?', ['0', '1', '2', '3'], 1, '10 = 3 × 3 + 1, donc 10 mod 3 = 1.'],
            ['Pourquoi dénormalise-t-on en NoSQL ?', ['Pour éviter les jointures et lire en une seule opération', 'Pour réduire la redondance', 'Pour supprimer les index', 'Pour garantir l’intégrité référentielle'], 0, 'On imbrique ou duplique les données pour servir directement les requêtes prévues.'],
            ['Une base NoSQL ne peut jamais offrir de transactions ACID.', ['Vrai', 'Faux'], 1, 'Certains systèmes, comme MongoDB depuis sa version 4.0, proposent des transactions ACID multi-documents.'],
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
