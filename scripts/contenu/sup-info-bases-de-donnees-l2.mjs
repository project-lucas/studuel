// BASES DE DONNÉES — L2 INFO (licence d’informatique, 2e année).
// Matière `info-bases-de-donnees`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.
// Pas de signe dollar ni d’étoile dans le SQL cité : on écrit les colonnes, ou COUNT sur une colonne.

const brut = {
  slug: 'info-bases-de-donnees',
  nom: 'Bases de données',

  titreMigration: 'BASES DE DONNÉES L2 INFO — ENTITÉ-ASSOCIATION, JOINTURES ET SOUS-REQUÊTES, FORMES NORMALES, ALGÈBRE RELATIONNELLE (4 chapitres)',

  motif: `Contenu de la matière info-bases-de-donnees de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : le modèle entité-association ; les jointures et les sous-requêtes ; les
formes normales ; l’algèbre relationnelle. Chaque chapitre : une leçon rédigée au niveau
L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le modèle entité-association',
          axe: 'Bases de données — 2e année',
          lecon: {
            titre: 'Concevoir une base avant de créer les tables',
            cours: `Avant de créer des tables, on **conçoit** la base. Le **modèle entité-association** (E-A) est un schéma **conceptuel** : il décrit les données et leurs liens, indépendamment de tout logiciel. On le traduit ensuite en un schéma **relationnel**, puis en tables SQL.

## Les éléments du modèle
- Une **entité** est une famille d’objets de même nature que l’on veut mémoriser : Étudiant, Cours, Enseignant. Chaque objet est une **occurrence**.
- Un **attribut** est une propriété d’une entité : nom, date de naissance.
- Un **identifiant** est un attribut (ou un groupe d’attributs) dont la valeur distingue chaque occurrence ; il deviendra la **clé primaire**.
- Une **association** relie des entités : Étudiant **s’inscrit à** Cours. Elle peut porter ses propres attributs : la **note** appartient à l’association, car elle dépend du couple (étudiant, cours), pas de l’un ou de l’autre.

## Les cardinalités
Chaque patte d’une association porte une **cardinalité** (minimum, maximum), qui compte combien d’occurrences de l’association une occurrence de l’entité peut avoir.
| Cardinalité | Sens |
| (0,1) | au plus une, peut-être aucune |
| (1,1) | exactement une |
| (0,N) | aucune, une ou plusieurs |
| (1,N) | au moins une, éventuellement plusieurs |

Le maximum de chaque côté classe l’association : **1-N** (un enseignant donne plusieurs cours, un cours a un seul enseignant), **N-N** (un étudiant suit plusieurs cours, un cours accueille plusieurs étudiants) ou **1-1**.

## Du modèle E-A au modèle relationnel
Les règles de passage sont mécaniques :
1. Chaque **entité** devient une **table**, dont l’identifiant est la clé primaire.
2. Une association **1-N** n’a pas de table propre : la clé primaire du côté « 1 » est ajoutée comme **clé étrangère** dans la table du côté « N ».
3. Une association **N-N** devient une **table associative** dont la clé primaire est formée des clés des deux entités (**clé composée**), avec les attributs propres de l’association.
4. Une association **1-1** se traduit par une clé étrangère **unique** d’un côté (ou par la fusion des deux tables).
5. Un attribut **multivalué** (plusieurs numéros de téléphone par personne) devient une table séparée, rattachée à son entité par une clé étrangère.

Une **clé étrangère** référence la clé primaire d’une autre table ; la contrainte d’**intégrité référentielle** interdit de référencer une valeur inexistante.

> Le modèle E-A répond à la question « que veut-on mémoriser ? » ; le schéma relationnel à « dans quelles tables ? ». Mélanger les deux conduit à des tables mal pensées.

!> L’erreur classique : placer un attribut d’association (la note) dans l’une des entités. Une note placée dans Étudiant n’aurait de sens que si un étudiant ne suivait qu’un seul cours.

## Cas pratique
*Situation.* Une université gère des enseignants, des cours et des étudiants. Un enseignant donne plusieurs cours ; un cours est donné par exactement un enseignant. Un étudiant s’inscrit à plusieurs cours et un cours reçoit plusieurs étudiants ; chaque inscription porte une note.

*Analyse.* Trois entités : Étudiant, Cours, Enseignant. L’association **donne** est 1-N : côté Cours la cardinalité est (1,1), côté Enseignant (0,N). Elle ne crée pas de table ; la table **Cours** reçoit la clé étrangère **id_enseignant**. L’association **s’inscrit** est N-N : elle devient la table **Inscription(id_etudiant, id_cours, note)**, de clé primaire composée (id_etudiant, id_cours), chacun des deux attributs étant aussi une clé étrangère. Les tables Etudiant(id_etudiant, nom) et Enseignant(id_enseignant, nom) complètent le schéma.

*Conclusion.* Le schéma relationnel compte **quatre tables** : trois pour les entités, une pour l’association N-N. Aucune ligne de Cours ne peut référencer un enseignant absent, et le couple (étudiant, cours) est unique dans Inscription : on ne peut s’inscrire deux fois au même cours.`,
          },
          questions: [
            ['Que signifie la cardinalité (0,N) ?', ['Exactement une occurrence', 'Aucune, une ou plusieurs occurrences', 'Au moins une occurrence', 'Au plus une occurrence'], 1, 'Le minimum 0 autorise l’absence, le maximum N autorise plusieurs occurrences.'],
            ['Dans une association 1-N, où place-t-on la clé étrangère ?', ['Dans la table du côté 1', 'Dans la table du côté N', 'Dans une table séparée', 'Dans les deux tables'], 1, 'Chaque ligne du côté N référence l’unique occurrence du côté 1.'],
            ['Comment traduit-on une association N-N en relationnel ?', ['Par une clé étrangère dans l’une des tables', 'Par une table associative contenant les clés des deux entités', 'Par la fusion des deux entités', 'Par un attribut multivalué'], 1, 'Une table associative évite de répéter des listes et accueille les attributs de l’association.'],
            ['Un schéma comporte trois entités, une association N-N et une association 1-N. Combien de tables obtient-on ?', ['3', '4', '5', '6'], 1, 'Trois tables pour les entités, une pour l’association N-N ; l’association 1-N ne crée qu’une clé étrangère.'],
            ['Quelle est la clé primaire de la table Inscription(id_etudiant, id_cours, note) ?', ['id_etudiant seul', 'id_cours seul', 'Le couple (id_etudiant, id_cours)', 'note'], 2, 'Un même étudiant peut suivre plusieurs cours et un cours accueillir plusieurs étudiants : seul le couple est unique.'],
            ['Où doit figurer la note d’un étudiant à un cours ?', ['Dans la table Etudiant', 'Dans la table Cours', 'Dans la table associative Inscription', 'Dans la table Enseignant'], 2, 'La note dépend du couple (étudiant, cours) : c’est un attribut de l’association.'],
            ['Qu’est-ce qu’un identifiant d’entité ?', ['Un attribut dont la valeur distingue chaque occurrence', 'Un attribut qui peut être vide', 'Le nom de l’entité', 'Une association sans attribut'], 0, 'Il devient la clé primaire de la table.'],
            ['Un cours est donné par exactement un enseignant. Quelle cardinalité note-t-on côté Cours dans l’association donne ?', ['(0,1)', '(0,N)', '(1,N)', '(1,1)'], 3, 'Chaque cours a un et un seul enseignant : minimum 1, maximum 1.'],
            ['Comment traite-t-on un attribut multivalué comme plusieurs numéros de téléphone par personne ?', ['En le stockant dans une seule colonne séparée par des virgules', 'En créant une table séparée reliée à la personne par une clé étrangère', 'En le supprimant', 'En dupliquant la personne'], 1, 'Une colonne ne doit contenir qu’une valeur atomique ; la table séparée respecte cette règle.'],
            ['Quel est le rôle d’une clé étrangère ?', ['Trier la table', 'Référencer la clé primaire d’une autre table et garantir l’intégrité référentielle', 'Accélérer toutes les requêtes', 'Chiffrer la colonne'], 1, 'Elle interdit les références à des lignes inexistantes.'],
            ['Le modèle entité-association dépend du système de gestion de base de données choisi.', ['Vrai', 'Faux'], 1, 'C’est un schéma conceptuel, indépendant du logiciel ; la dépendance apparaît avec le schéma physique.'],
            ['Comment traduit-on classiquement une association 1-1 ?', ['Par une clé étrangère avec contrainte UNIQUE d’un côté, ou la fusion des deux tables', 'Par une table associative obligatoire', 'Par un attribut multivalué', 'Elle ne se traduit pas'], 0, 'L’unicité garantit qu’une occurrence ne correspond qu’à une seule de l’autre entité.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les jointures et les sous-requêtes',
          axe: 'Bases de données — 2e année',
          lecon: {
            titre: 'Interroger plusieurs tables en une seule requête',
            cours: `Les données d’une base bien conçue sont réparties dans plusieurs tables. Pour les recombiner, SQL propose les **jointures** et les **sous-requêtes**. Dans tout le chapitre, on utilise deux tables : **Client(id, nom, ville)** et **Commande(id, id_client, montant)**, où id_client est une clé étrangère vers Client.

## Le produit cartésien
**FROM Client, Commande** sans condition associe chaque client à chaque commande : avec 3 clients et 3 commandes, cela donne **3 × 3 = 9 lignes**, dont la plupart n’ont aucun sens. Une jointure impose la condition de rapprochement.

## Les jointures
- **INNER JOIN** ne garde que les couples dont la condition est vraie : **FROM Client c INNER JOIN Commande o ON o.id_client = c.id**. Un client sans commande **disparaît** du résultat.
- **LEFT JOIN** garde **toutes** les lignes de la table de gauche ; pour celles sans correspondance, les colonnes de droite valent **NULL**. Le RIGHT JOIN fait de même à droite, le FULL JOIN des deux côtés.
- **CROSS JOIN** est le produit cartésien explicite.
- Une **auto-jointure** joint une table avec elle-même, avec deux alias : un employé et son responsable, qui est aussi une ligne de la même table.

Pour une jointure interne, une condition placée dans **ON** ou dans **WHERE** donne le même résultat ; pour une jointure externe, la différence est essentielle : un test sur la table de droite placé dans WHERE élimine les lignes NULL et annule l’effet du LEFT JOIN.

## Agrégation et regroupement
Les fonctions d’agrégation (**COUNT**, **SUM**, **AVG**, **MIN**, **MAX**) résument un groupe de lignes défini par **GROUP BY**. **WHERE** filtre les lignes **avant** le regroupement ; **HAVING** filtre les groupes **après**. Piège avec un LEFT JOIN : pour compter les commandes par client, on écrit **COUNT(o.id)**, qui ignore les NULL, et le client sans commande obtient 0. Compter toutes les lignes du groupe (COUNT avec l’étoile) lui donnerait 1, la ligne produite par le NULL.

## Les sous-requêtes
Une **sous-requête** est une requête **imbriquée** entre parenthèses, utilisée dans WHERE, FROM ou SELECT.
- **Scalaire** : renvoie une seule valeur. **WHERE montant > (SELECT AVG(montant) FROM Commande)** garde les commandes supérieures à la moyenne.
- **Liste** : avec **IN** ou **NOT IN**. **WHERE id IN (SELECT id_client FROM Commande)** donne les clients ayant commandé.
- **Corrélée** : elle dépend de la ligne de la requête externe et s’évalue pour chacune. **WHERE EXISTS (SELECT 1 FROM Commande o WHERE o.id_client = c.id)** teste l’existence d’au moins une commande.

Attention au **NULL** : si la liste d’un **NOT IN** contient une valeur NULL, la condition n’est jamais vraie et la requête ne renvoie rien. **NOT EXISTS** n’a pas ce défaut et est plus sûr.

Les clients **sans** commande s’obtiennent de trois manières équivalentes : **LEFT JOIN** puis **WHERE o.id IS NULL**, **NOT EXISTS**, ou **NOT IN** (en l’absence de NULL).

> Une jointure combine des lignes ; une sous-requête pose une question intermédiaire. Beaucoup de sous-requêtes s’écrivent aussi en jointure, et inversement.

!> L’erreur classique : tester un NULL avec **= NULL**. Le résultat n’est jamais vrai ; on écrit **IS NULL** ou **IS NOT NULL**.

## Cas pratique
*Situation.* Client contient (1, Alice, Paris), (2, Bruno, Lyon), (3, Chloé, Paris). Commande contient (10, 1, 50), (11, 1, 30), (12, 2, 20).

*Analyse.* **INNER JOIN** : 3 lignes (Alice 50, Alice 30, Bruno 20) ; Chloé n’y figure pas. **LEFT JOIN** depuis Client : 4 lignes, la dernière étant Chloé avec des valeurs NULL. Pour trouver les clients sans commande : LEFT JOIN avec **WHERE o.id IS NULL** donne Chloé. Le nombre de commandes par client avec **COUNT(o.id)** et **GROUP BY c.id** donne Alice 2, Bruno 1, Chloé 0. Le total par client est Alice 80, Bruno 20 : avec **HAVING SUM(o.montant) > 25**, seule Alice reste. Enfin, la moyenne des montants vaut (50 + 30 + 20) ÷ 3, soit environ 33,3 : la sous-requête scalaire ne laisse que la commande 10, de 50.

*Conclusion.* Le choix entre INNER et LEFT JOIN décide si les lignes sans correspondance survivent. Le COUNT sur une colonne de la table jointe, plutôt que le compte des lignes, évite de compter 1 pour un client qui n’a rien commandé.`,
          },
          questions: [
            ['Combien de lignes produit FROM Client, Commande sans condition, avec 3 clients et 3 commandes ?', ['3', '6', '9', '0'], 2, 'Le produit cartésien associe chaque ligne de l’une à chaque ligne de l’autre : 3 × 3 = 9.'],
            ['Avec les données du cas pratique, combien de lignes renvoie l’INNER JOIN Client–Commande ?', ['3', '4', '2', '6'], 0, 'Alice (deux commandes) et Bruno (une) : 3 couples ; Chloé n’a aucune commande.'],
            ['Combien de lignes renvoie le LEFT JOIN Client–Commande depuis Client ?', ['3', '4', '5', '9'], 1, 'Les trois couples de l’INNER JOIN, plus la ligne de Chloé avec des colonnes NULL.'],
            ['Quelle condition isole, après un LEFT JOIN, les clients sans commande ?', ['WHERE o.id = 0', 'WHERE o.id IS NULL', 'WHERE c.id IS NULL', 'WHERE o.montant = NULL'], 1, 'Une ligne sans correspondance a des colonnes NULL côté Commande ; le test se fait avec IS NULL.'],
            ['Avec un LEFT JOIN et GROUP BY c.id, que vaut COUNT(o.id) pour Chloé ?', ['0', '1', 'NULL', '3'], 0, 'COUNT sur une colonne ignore les NULL : aucune commande, donc 0.'],
            ['Quelle valeur donnerait le compte de toutes les lignes du groupe de Chloé, avec COUNT et l’étoile ?', ['0', '1', 'NULL', '3'], 1, 'Le LEFT JOIN produit une ligne (remplie de NULL) pour Chloé : le groupe contient 1 ligne.'],
            ["Avec les montants 50, 30 et 20, combien de commandes satisfont WHERE montant > (SELECT AVG(montant) FROM Commande) ?", ['0', '1', '2', '3'], 1, 'La moyenne vaut environ 33,3 : seule la commande de 50 la dépasse.'],
            ['Avec GROUP BY id_client, quelle clause filtre les groupes dont la somme dépasse 25 ?', ['WHERE SUM(montant) > 25', 'HAVING SUM(montant) > 25', 'ORDER BY SUM(montant) > 25', 'LIMIT 25'], 1, 'HAVING s’applique après le regroupement, WHERE avant.'],
            ['Que renvoie WHERE id NOT IN (SELECT x FROM T) si la sous-requête contient une valeur NULL ?', ['Toutes les lignes', 'Aucune ligne, la condition n’étant jamais vraie', 'Une erreur de syntaxe', 'Seulement les lignes NULL'], 1, 'Comparer à NULL donne « inconnu » : NOT IN ne peut plus être vrai. NOT EXISTS évite ce piège.'],
            ['Quel est le rôle de WHERE EXISTS (SELECT 1 FROM Commande o WHERE o.id_client = c.id) ?', ['Garder les clients ayant au moins une commande', 'Compter les commandes', 'Supprimer les clients', 'Garder les clients sans commande'], 0, 'La sous-requête corrélée est vraie dès qu’une commande du client existe.'],
            ['Que permet une auto-jointure ?', ['Joindre une table avec elle-même, avec deux alias', 'Supprimer les doublons', 'Joindre deux bases différentes', 'Créer un index'], 0, 'Par exemple associer chaque employé à la ligne de son responsable, qui est dans la même table.'],
            ['Dans une jointure interne, placer la condition dans ON ou dans WHERE ne change pas le résultat.', ['Vrai', 'Faux'], 0, 'Pour une jointure externe, en revanche, la différence est essentielle.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les formes normales',
          axe: 'Bases de données — 2e année',
          lecon: {
            titre: 'Éliminer la redondance par la normalisation',
            cours: `Une table mal conçue répète des informations et provoque des **anomalies**. La **normalisation** remédie à ces défauts en décomposant les tables selon des règles précises, les **formes normales**, fondées sur les dépendances fonctionnelles.

## Les anomalies
Si une table Commande répète le nom du client à chaque ligne :
- **anomalie de mise à jour** : changer le nom oblige à modifier toutes les lignes ; en oublier une rend la base incohérente ;
- **anomalie d’insertion** : impossible d’enregistrer un client sans commande ;
- **anomalie de suppression** : supprimer la dernière commande d’un client fait disparaître le client.

## Les dépendances fonctionnelles
Il y a **dépendance fonctionnelle** X → Y lorsque la valeur de X détermine celle de Y : le numéro de client détermine son nom, **num_client → nom_client**. Règles de déduction (axiomes d’Armstrong) : **réflexivité** (AB → A est **triviale**), **augmentation** (si X → Y alors XZ → YZ) et **transitivité** (si X → Y et Y → Z alors X → Z). La **fermeture** X+ est l’ensemble des attributs déterminés par X ; X est une **clé candidate** si X+ contient tous les attributs et si aucun sous-ensemble strict de X n’y suffit. Avec R(A, B, C, D) et les dépendances A → B et B → C, la fermeture de A est {A, B, C} : elle ne contient pas D, donc la clé candidate est {A, D}.

## Les formes normales
| Forme | Condition |
| 1FN | tous les attributs sont **atomiques** : pas de liste ni de groupe répété dans une cellule |
| 2FN | 1FN, et tout attribut hors clé dépend de **toute** la clé, pas d’une partie seulement |
| 3FN | 2FN, et aucun attribut hors clé ne dépend d’un **autre attribut hors clé** (pas de dépendance transitive) |
| BCNF | pour toute dépendance non triviale X → Y, X est une **surclé** |

Une relation dont la clé n’a **qu’un seul attribut** et qui est en 1FN est automatiquement en 2FN. La BCNF est plus stricte que la 3FN : toute relation en BCNF est en 3FN, mais pas l’inverse. Une colonne **telephones** contenant « 0601, 0602 » viole la 1FN ; la table **R(A, B, C)** de clé A avec **B → C** viole la 3FN.

## La décomposition
Pour normaliser, on **décompose** la relation en projections. Une bonne décomposition est **sans perte d’information** (la jointure naturelle des morceaux redonne exactement la relation d’origine, sans ligne parasite) et, si possible, **conserve les dépendances**. La 3FN garantit toujours une décomposition ayant ces deux qualités ; la BCNF peut perdre des dépendances.

> La normalisation vise « un fait, un seul endroit » : chaque information est stockée une fois, ce qui supprime les incohérences. Le coût est un plus grand nombre de jointures.

!> L’erreur classique : normaliser mécaniquement en oubliant la clé. On cherche d’abord les dépendances fonctionnelles et la clé, puis seulement on vérifie les formes.

## Cas pratique
*Situation.* Soit la relation **Commande(num_cmd, num_prod, nom_prod, quantite, num_client, nom_client)**, avec les dépendances : (num_cmd, num_prod) → quantite ; num_prod → nom_prod ; num_cmd → num_client ; num_client → nom_client.

*Analyse.* La clé candidate est **(num_cmd, num_prod)**. La relation est en 1FN. Elle viole la **2FN** : nom_prod dépend de num_prod seul, et num_client (donc nom_client) dépend de num_cmd seul, c’est-à-dire d’une **partie** de la clé. On décompose : Produit(num_prod, nom_prod), Ligne(num_cmd, num_prod, quantite) et Commande(num_cmd, num_client, nom_client). Dans cette dernière, num_cmd → num_client → nom_client est une **dépendance transitive** (nom_client dépend d’un attribut hors clé) : la **3FN** est violée. On extrait donc Client(num_client, nom_client) et Commande(num_cmd, num_client).

*Conclusion.* Le schéma final compte **quatre relations** : Produit, Ligne, Commande et Client, toutes en 3FN et même en BCNF. Un changement de nom de client se fait désormais en une seule ligne, et un client peut exister sans commande : les trois anomalies ont disparu.`,
          },
          questions: [
            ['De A → B et B → C, que déduit-on ?', ['C → A', 'A → C', 'B → A', 'Rien'], 1, 'C’est la transitivité des dépendances fonctionnelles.'],
            ['Avec R(A, B, C, D) et les dépendances A → B et B → C, quelle est la clé candidate ?', ['A', 'B', '{A, D}', '{B, C}'], 2, 'La fermeture de A est {A, B, C} : D n’est jamais déterminé, il doit faire partie de la clé.'],
            ['Quelle règle une colonne telephones contenant « 0601, 0602 » viole-t-elle ?', ['La 1FN', 'La 2FN', 'La 3FN', 'La BCNF'], 0, 'Une cellule doit contenir une valeur atomique.'],
            ['R(A, B, C) a pour clé {A, B} et la dépendance B → C. Quelle forme normale est violée ?', ['La 1FN', 'La 2FN', 'Aucune', 'La BCNF uniquement'], 1, 'C dépend de B seul, une partie de la clé : c’est une dépendance partielle.'],
            ['R(A, B, C) a pour clé A et la dépendance B → C. Quelle forme normale est violée ?', ['La 1FN', 'La 2FN', 'La 3FN', 'Aucune'], 2, 'C dépend d’un attribut hors clé (B) : dépendance transitive, la 2FN est respectée puisque la clé est simple.'],
            ['Une relation en 1FN dont la clé est formée d’un seul attribut est toujours en 2FN.', ['Vrai', 'Faux'], 0, 'La 2FN interdit les dépendances à une partie de la clé : une clé simple n’a pas de partie.'],
            ['Toute relation en BCNF est en 3FN.', ['Vrai', 'Faux'], 0, 'La BCNF est plus stricte que la 3FN.'],
            ['Quelle anomalie apparaît quand le nom du client est répété dans chaque ligne de commande ?', ['Une mise à jour oubliée sur une ligne rend les données incohérentes', 'Les index disparaissent', 'La table devient illisible', 'Aucune anomalie'], 0, 'La redondance est la source des anomalies de mise à jour.'],
            ['Que doit garantir une décomposition sans perte ?', ['Que les tables soient plus petites', 'Que la jointure naturelle des projections redonne exactement la relation d’origine', 'Que chaque table ait un seul attribut', 'Que les clés disparaissent'], 1, 'On ne doit ni perdre de lignes ni en fabriquer de fausses.'],
            ['Avec les dépendances A → B, B → C et C → D, quelle est la fermeture de A ?', ['{A, B}', '{A, B, C}', '{A, B, C, D}', '{A}'], 2, 'A détermine B, qui détermine C, qui détermine D.'],
            ['Dans le cas pratique, combien de relations obtient-on après la normalisation en 3FN ?', ['2', '3', '4', '6'], 2, 'Produit, Ligne, Commande et Client.'],
            ['Laquelle de ces dépendances est triviale ?', ['AB → A', 'A → B', 'B → C', 'AB → C'], 0, 'Un ensemble d’attributs détermine toujours ses propres attributs : c’est la réflexivité.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'L’algèbre relationnelle',
          axe: 'Bases de données — 2e année',
          lecon: {
            titre: 'Le langage formel qui fonde SQL',
            cours: `L’**algèbre relationnelle** est un langage formel dont les opérateurs prennent des **relations** (ensembles de n-uplets) et produisent une relation. Elle fonde SQL et sert de langage interne aux optimiseurs de requêtes. Une relation étant un **ensemble**, elle ne contient **pas de doublon**.

## Les opérateurs fondamentaux
| Opérateur | Notation | Rôle | SQL |
| Sélection | σ condition (R) | garde les n-uplets vérifiant la condition | WHERE |
| Projection | π A, B (R) | garde certaines colonnes et **supprime les doublons** | SELECT DISTINCT |
| Union | R ∪ S | n-uplets présents dans R ou S | UNION |
| Différence | R − S | n-uplets de R absents de S | EXCEPT |
| Produit cartésien | R × S | tous les couples (r, s) | CROSS JOIN |
| Renommage | ρ | change le nom d’une relation ou d’un attribut | AS |

Ce sont les opérateurs **primitifs** : tous les autres s’en déduisent. L’**union** et la **différence** exigent des relations **compatibles** (mêmes attributs, mêmes types).

## Les opérateurs dérivés
- **Intersection** : R ∩ S = R − (R − S).
- **Jointure** : R ⋈ condition S = σ condition (R × S), le produit suivi d’une sélection. La **jointure naturelle** égalise automatiquement les attributs de même nom et ne conserve qu’un exemplaire de chacun.
- **Division** : R ÷ S, avec R(étudiant, cours) et S(cours), donne les étudiants inscrits à **tous** les cours de S. Elle exprime les requêtes « pour tout ».

## Cardinalité des résultats
Si R a p n-uplets et S en a q, **R × S en a p × q** ; une sélection en renvoie **au plus** p ; une projection au plus p (moins en cas de doublons supprimés). Avec R = {1, 2, 3} et S = {2, 3, 4} (une seule colonne) : R ∪ S = {1, 2, 3, 4} (4 n-uplets), R ∩ S = {2, 3} (2) et R − S = {1} (1).

## Équivalences et optimisation
Les opérateurs obéissent à des règles de réécriture exploitées par l’optimiseur :
- la sélection se **pousse avant** la jointure : σ cond (R ⋈ S) peut s’évaluer en filtrant R (ou S) d’abord si la condition ne porte que sur R, ce qui réduit la taille des résultats intermédiaires ;
- la projection se pousse aussi tôt que possible, en gardant les attributs utiles à la suite ;
- la jointure est **commutative** et **associative** : l’ordre des jointures peut être choisi librement pour minimiser les tailles intermédiaires.

Une requête SQL est traduite en **plan logique** (un arbre d’opérateurs), réécrit puis choisi parmi plusieurs **plans physiques** selon des statistiques.

> SQL dit « quoi » ; l’algèbre dit « comment, étape par étape ». Savoir écrire une requête SQL en algèbre éclaire ce que le système exécute vraiment.

!> L’erreur classique : oublier que la projection de l’algèbre supprime les doublons, alors que SELECT sans DISTINCT les conserve. SQL travaille sur des multi-ensembles.

## Cas pratique
*Situation.* Reprenons Client(id, nom, ville) = (1, Alice, Paris), (2, Bruno, Lyon), (3, Chloé, Paris) et Commande(id, id_client, montant) = (10, 1, 50), (11, 1, 30), (12, 2, 20). Évaluer l’expression **π nom ( σ montant > 25 ( Client ⋈ Commande ) )**, où la jointure porte sur Client.id = Commande.id_client.

*Analyse.* La jointure produit 3 n-uplets : (Alice, 50), (Alice, 30) et (Bruno, 20), avec leurs autres colonnes. La sélection garde ceux dont le montant dépasse 25 : (Alice, 50) et (Alice, 30), soit **2** n-uplets. La projection sur nom donne deux fois « Alice » ; comme une relation est un ensemble, le doublon disparaît.

*Conclusion.* Le résultat est la relation {Alice}, d’**un seul** n-uplet. L’équivalent SQL est **SELECT DISTINCT nom FROM Client JOIN Commande ON ... WHERE montant > 25**. En poussant la sélection avant la jointure, l’optimiseur filtrerait Commande d’abord (2 lignes sur 3) avant de joindre, ce qui travaille sur moins de données.`,
          },
          questions: [
            ['Quel opérateur de l’algèbre correspond à la clause WHERE ?', ['Projection', 'Sélection', 'Union', 'Division'], 1, 'La sélection σ garde les n-uplets qui vérifient une condition.'],
            ['La projection de l’algèbre relationnelle supprime-t-elle les doublons ?', ['Oui, car une relation est un ensemble', 'Non, jamais', 'Seulement avec ORDER BY', 'Seulement pour les nombres'], 0, 'C’est l’équivalent de SELECT DISTINCT, et non du simple SELECT.'],
            ['R a 4 n-uplets et S en a 5. Combien d’n-uplets contient R × S ?', ['9', '20', '5', '4'], 1, 'Chaque n-uplet de R est associé à chaque n-uplet de S : 4 × 5 = 20.'],
            ['Avec R = {1, 2, 3} et S = {2, 3, 4}, combien d’éléments contient R ∪ S ?', ['3', '4', '5', '6'], 1, 'L’union est {1, 2, 3, 4}.'],
            ['Avec les mêmes relations, que vaut R ∩ S ?', ['{1}', '{4}', '{2, 3}', '{1, 2, 3, 4}'], 2, 'Les éléments communs aux deux sont 2 et 3.'],
            ['Avec les mêmes relations, que vaut R − S ?', ['{1}', '{4}', '{2, 3}', '{1, 4}'], 0, 'Seul 1 est dans R sans être dans S.'],
            ['Comment exprime-t-on une jointure à partir des opérateurs primitifs ?', ['Par une projection suivie d’une union', 'Par un produit cartésien suivi d’une sélection', 'Par une différence suivie d’un renommage', 'Elle est un opérateur primitif non dérivable'], 1, 'R ⋈ condition S = σ condition (R × S).'],
            ['Quelle opération exige des relations compatibles (mêmes attributs et types) ?', ['Le produit cartésien', 'La projection', 'L’union', 'Le renommage'], 2, 'L’union et la différence s’appliquent à des relations de même schéma.'],
            ['Pourquoi pousse-t-on les sélections avant les jointures ?', ['Pour que les relations intermédiaires soient plus petites', 'Pour supprimer la jointure', 'Parce que la jointure n’est pas associative', 'Pour trier le résultat'], 0, 'Filtrer tôt réduit le volume de données manipulé par les opérateurs suivants.'],
            ['Que calcule la division R(étudiant, cours) ÷ S(cours) ?', ['Les étudiants inscrits à au moins un cours de S', 'Les étudiants inscrits à tous les cours de S', 'Les cours sans étudiant', 'Le nombre de cours'], 1, 'La division exprime les requêtes « pour tout ».'],
            ['Quel est le résultat de π nom ( σ montant > 25 ( Client ⋈ Commande ) ) sur les données du cas pratique ?', ['Deux n-uplets : Alice, Alice', 'Un n-uplet : Alice', 'Trois n-uplets', 'Aucun n-uplet'], 1, 'Deux n-uplets d’Alice subsistent après la sélection ; la projection supprime le doublon.'],
            ['L’intersection est un opérateur primitif non exprimable à partir des autres.', ['Vrai', 'Faux'], 1, 'On a R ∩ S = R − (R − S) : elle se déduit de la différence.'],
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
