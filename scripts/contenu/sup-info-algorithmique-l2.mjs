// ALGORITHMIQUE ET STRUCTURES DE DONNÉES — L2 INFO (licence d’informatique, 2e année).
// Matière `info-algorithmique`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-algorithmique',
  nom: 'Algorithmique et structures de données',

  titreMigration: 'ALGORITHMIQUE L2 INFO — LISTES, PILES ET FILES, ARBRES BINAIRES DE RECHERCHE, TABLES DE HACHAGE, DIVISER POUR RÉGNER (4 chapitres)',

  motif: `Contenu de la matière info-algorithmique de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : les listes, piles et files ; les arbres binaires de recherche ; les tables
de hachage ; diviser pour régner (tri fusion et tri rapide). Chaque chapitre : une leçon
rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les listes, piles et files',
          axe: 'Algorithmique — 2e année',
          lecon: {
            titre: 'Structures séquentielles : tableau, liste chaînée, pile et file',
            cours: `Une **structure de données** organise des valeurs pour que certaines opérations soient peu coûteuses. En L2, on raisonne en termes de **type abstrait** (ce que la structure permet de faire) séparé de son **implémentation** (comment elle est stockée), et l’on compare les coûts de chaque opération.

## Tableau dynamique et liste chaînée
Un **tableau** range ses éléments de façon contiguë : l’accès par indice est en O(1), mais insérer ou supprimer au milieu oblige à décaler les éléments suivants, soit O(n). Un tableau dynamique (la liste Python) double sa capacité quand il est plein : l’ajout en fin est en O(1) **amorti**.

Une **liste simplement chaînée** est formée de maillons, chacun contenant une valeur et une référence vers le suivant ; on conserve la référence du premier (la tête).
| Opération | Tableau | Liste simplement chaînée |
| Accès au k-ième élément | O(1) | O(k), donc O(n) |
| Insertion en tête | O(n) | O(1) |
| Insertion après un maillon déjà connu | O(n) | O(1) |
| Suppression du dernier élément | O(1) | O(n) (il faut atteindre l’avant-dernier) |
| Recherche d’une valeur | O(n) | O(n) |

Une liste **doublement chaînée** ajoute la référence au précédent : supprimer un maillon connu devient O(1), au prix de la mémoire d’un pointeur de plus par maillon.

## La pile (LIFO)
Une **pile** se comporte comme une pile d’assiettes : le dernier élément ajouté est le premier retiré (**Last In, First Out**). Les opérations sont **push** (empiler), **pop** (dépiler, qui renvoie le sommet) et **sommet** (lecture sans retrait), toutes en O(1). Une liste Python convient avec **append** et **pop**. Applications : la pile d’appels des fonctions, le bouton « annuler », la vérification des parenthèses, l’évaluation des expressions.

## La file (FIFO)
Une **file** se comporte comme une file d’attente : le premier arrivé est le premier servi (**First In, First Out**). Les opérations sont **enfiler** (à l’arrière) et **défiler** (à l’avant). Avec une liste Python, **pop(0)** décale tous les éléments : O(n). On utilise donc **collections.deque** et sa méthode **popleft**, en O(1). Applications : ordonnancement de tâches, parcours en largeur, tampons d’entrée-sortie.

Une **file circulaire** de capacité m stocke ses éléments dans un tableau en mémorisant l’indice de la tête et la taille t. L’emplacement où enfiler est **(tête + t) mod m**, ce qui évite tout décalage.

On peut aussi réaliser une file avec **deux piles** : on empile les arrivées dans la première ; quand on défile et que la seconde est vide, on y verse toute la première, ce qui inverse l’ordre. Chaque élément est déplacé au plus une fois : le défilement est en O(1) **amorti**.

## Évaluation d’une expression postfixée
En **notation postfixe**, l’opérateur suit ses opérandes : 3 4 + signifie 3 + 4. L’algorithme lit les symboles de gauche à droite : un nombre est empilé ; un opérateur dépile deux valeurs, les combine et empile le résultat. À la fin, la pile contient la valeur de l’expression.

> Le choix de la structure découle des opérations dominantes : accès aléatoire pour le tableau, insertions fréquentes en tête pour la liste chaînée, ordre inverse pour la pile, ordre d’arrivée pour la file.

!> L’erreur classique : défiler une file implémentée par **pop(0)** sur une grande liste. Chaque retrait coûte O(n) et l’ensemble devient quadratique.

## Cas pratique
*Situation.* Évaluer l’expression postfixée **5 1 2 + 4 × + 3 −** à l’aide d’une pile.

*Analyse.* On empile 5, 1 et 2 : la pile vaut [5, 1, 2]. Le symbole + dépile 2 et 1 et empile 3 : [5, 3]. On empile 4 : [5, 3, 4]. Le symbole × dépile 4 et 3 et empile 12 : [5, 12]. Le symbole + dépile 12 et 5 et empile 17 : [17]. On empile 3, puis le symbole − dépile 3 et 17 et calcule 17 − 3 : l’ordre de dépilement inverse l’ordre de lecture, il faut soustraire le second opérande du premier.

*Conclusion.* L’expression postfixe vaut **14**, soit l’expression usuelle 5 + (1 + 2) × 4 − 3. Aucune parenthèse ni règle de priorité n’a été nécessaire : c’est l’intérêt de la notation postfixe, évaluée en un seul parcours et en temps linéaire.`,
          },
          questions: [
            ['On effectue push(1), push(2), push(3), pop, push(4). Quelle valeur renvoie alors le pop suivant ?', ['3', '4', '1', '2'], 1, 'Le premier pop retire 3, puis 4 est empilé au sommet : le pop suivant renvoie 4.'],
            ['On enfile a, b, c, on défile une fois, on enfile d, puis on défile une seconde fois. Quel élément sort lors du second défilement ?', ['a', 'c', 'd', 'b'], 3, 'Une file est FIFO : a sort en premier, puis b. La file contient ensuite c et d.'],
            ['Quel est le coût de l’insertion d’un élément en tête d’une liste simplement chaînée ?', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 0, 'Il suffit de créer un maillon et de le faire pointer vers l’ancienne tête : un nombre constant d’opérations.'],
            ['Quel est le coût de l’accès au k-ième élément d’une liste simplement chaînée ?', ['O(1)', 'O(k)', 'O(log k)', 'O(k²)'], 1, 'Il faut suivre k références depuis la tête : l’accès n’est pas direct.'],
            ['Quelle est la valeur de l’expression postfixée 2 3 4 × + ?', ['20', '14', '24', '9'], 1, '3 × 4 = 12 puis 2 + 12 = 14.'],
            ['Quelle valeur donne l’expression postfixée 8 2 3 + − ?', ['3', '9', '13', '−3'], 0, '2 + 3 = 5, puis 8 − 5 = 3 : le second dépilé est le premier opérande de la soustraction.'],
            ['La suite de parenthèses ( [ ) ] est-elle bien parenthésée ?', ['Oui, car chaque ouvrante a une fermante', 'Non : en lisant la première fermante ), le sommet de la pile est [, pas (', 'Oui, car il y a autant de ( que de )', 'Non, car il y a plus d’ouvrantes que de fermantes'], 1, 'Le parenthésage exige que la dernière ouvrante soit fermée la première : la pile le détecte.'],
            ['Pourquoi utiliser collections.deque plutôt qu’une liste avec pop(0) pour une file ?', ['popleft sur un deque est en O(1) alors que pop(0) est en O(n)', 'Une liste ne peut pas contenir d’objets', 'Un deque garde les éléments triés', 'Il n’y a aucune différence de coût'], 0, 'pop(0) décale tous les éléments restants ; le deque retire à l’avant sans décalage.'],
            ['Une file circulaire a pour capacité 8, sa tête est à l’indice 6 et elle contient 4 éléments. À quel indice se range le prochain élément enfilé ?', ['2', '10', '0', '4'], 0, '(6 + 4) mod 8 = 10 mod 8 = 2 : les éléments occupent 6, 7, 0 et 1.'],
            ['Une file réalisée avec deux piles offre un défilement en…', ['O(n) dans tous les cas', 'O(1) amorti', 'O(log n)', 'O(n²)'], 1, 'Chaque élément est transféré au plus une fois d’une pile à l’autre : le coût moyen par défilement est constant.'],
            ['Une pile est une structure FIFO.', ['Vrai', 'Faux'], 1, 'Une pile est LIFO (dernier entré, premier sorti) ; c’est la file qui est FIFO.'],
            ['Pour supprimer un maillon dont on connaît déjà la référence, la liste doublement chaînée offre un coût de…', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 2, 'Le maillon connaît son précédent et son suivant : on les relie directement, sans parcours.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les arbres binaires de recherche',
          axe: 'Algorithmique — 2e année',
          lecon: {
            titre: 'Chercher, insérer, supprimer dans un arbre ordonné',
            cours: `Un **arbre binaire** est une structure hiérarchique où chaque **nœud** possède au plus deux **fils**, le fils gauche et le fils droit. Le nœud sans parent est la **racine**, un nœud sans fils est une **feuille**. La **profondeur** d’un nœud est le nombre d’arêtes qui le séparent de la racine ; la **hauteur** de l’arbre est la profondeur maximale d’une feuille (un arbre réduit à sa racine a pour hauteur 0). Un arbre binaire de hauteur h contient au plus **2 puissance (h + 1) moins 1** nœuds : 15 nœuds pour h = 3.

## La propriété d’un arbre binaire de recherche
Un **arbre binaire de recherche** (ABR) range des clés de sorte que, pour chaque nœud, toutes les clés du sous-arbre gauche sont **strictement inférieures** à la sienne et toutes celles du sous-arbre droit **strictement supérieures**. Cette propriété permet de ne descendre que d’un côté à chaque étape.

## Les opérations
- **Recherche** : on compare la clé cherchée à celle du nœud courant, on va à gauche si elle est plus petite, à droite sinon, jusqu’à la trouver ou atteindre un vide.
- **Insertion** : on cherche la clé ; la place où la recherche échoue est l’emplacement du nouveau nœud, ajouté comme feuille.
- **Minimum** et **maximum** : on descend toujours à gauche (respectivement à droite) jusqu’au bout.
- **Suppression**, trois cas : une feuille se retire simplement ; un nœud à **un seul fils** est remplacé par ce fils ; un nœud à **deux fils** est remplacé par son **successeur** (le minimum de son sous-arbre droit) ou son prédécesseur, que l’on supprime ensuite de sa place d’origine (cas facile, car il a au plus un fils).

## Les parcours
| Parcours | Ordre de visite |
| Préfixe | nœud, sous-arbre gauche, sous-arbre droit |
| Infixe | sous-arbre gauche, nœud, sous-arbre droit |
| Postfixe | sous-arbre gauche, sous-arbre droit, nœud |

Le parcours **infixe** d’un ABR visite les clés dans l’**ordre croissant** : c’est la base d’un tri par arbre.

## Complexité et équilibre
Chaque opération coûte **O(h)**, où h est la hauteur. Tout dépend donc de la forme de l’arbre. Pour n nœuds, la hauteur varie entre environ log2(n) (arbre équilibré) et n − 1 (arbre dégénéré, qui ressemble à une liste chaînée). Insérer les clés 1, 2, 3, …, n dans cet ordre produit un arbre dégénéré : la recherche devient O(n).

Les **arbres auto-équilibrés** corrigent ce défaut. Dans un **arbre AVL**, la différence de hauteur entre les deux sous-arbres de chaque nœud ne dépasse jamais 1 ; après une insertion ou une suppression, des **rotations** rétablissent cet équilibre. La hauteur reste en O(log n) et toutes les opérations garantissent O(log n) dans le pire cas. Les arbres rouge-noir offrent la même garantie avec moins de rotations.

> Un ABR est au tableau trié ce que la liste chaînée est au tableau : il supporte l’insertion et la suppression sans décalage, tout en gardant une recherche logarithmique s’il est équilibré.

!> L’erreur classique : croire qu’un ABR est toujours en O(log n). Sans équilibrage, l’ordre d’insertion peut le rendre linéaire.

## Cas pratique
*Situation.* On insère dans cet ordre les clés 8, 3, 10, 1, 6, 14, 4, 7, 13 dans un ABR vide, puis on supprime 3.

*Analyse.* La racine est 8. Le 3 va à gauche ; 10 à droite ; 1 à gauche de 3 ; 6 à droite de 3 ; 14 à droite de 10 ; 4 à gauche de 6 ; 7 à droite de 6 ; 13 à gauche de 14. Le parcours infixe donne 1, 3, 4, 6, 7, 8, 10, 13, 14, bien croissant. Les chemins les plus longs (8, 3, 6, 4 et 8, 10, 14, 13) comptent 3 arêtes : la hauteur est 3. Le préfixe donne 8, 3, 1, 6, 4, 7, 10, 14, 13.

Supprimons 3, qui a deux fils (1 et 6). Son successeur est le minimum de son sous-arbre droit : on descend à gauche depuis 6 et l’on atteint 4. On place 4 à la position de 3 et l’on retire l’ancien nœud 4, qui était une feuille.

*Conclusion.* Le nouvel arbre a pour racine 8, pour fils gauche 4 (de fils 1 et 6, ce dernier gardant 7 à droite). L’infixe reste croissant : 1, 4, 6, 7, 8, 10, 13, 14. La propriété d’ordre est conservée.`,
          },
          questions: [
            ['Quel parcours d’un ABR visite les clés dans l’ordre croissant ?', ['Préfixe', 'Postfixe', 'Infixe', 'En largeur'], 2, 'L’infixe visite le sous-arbre gauche (plus petit), le nœud, puis le sous-arbre droit (plus grand).'],
            ['Quel est le nombre maximal de nœuds d’un arbre binaire de hauteur 3 ?', ['7', '15', '8', '31'], 1, 'Un arbre binaire parfait de hauteur h contient 2 puissance (h + 1) moins 1 nœuds, soit 16 − 1 = 15.'],
            ['On insère 1, 2, 3, 4, 5 dans cet ordre dans un ABR vide. Quelle est la hauteur obtenue ?', ['2', '3', '5', '4'], 3, 'Chaque clé devient fils droit de la précédente : l’arbre est dégénéré, avec 4 arêtes de la racine à la feuille.'],
            ['Dans un ABR contenant 5, 2, 8, 1 (insérés dans cet ordre), combien de comparaisons faut-il pour trouver 1 ?', ['1', '3', '2', '4'], 1, 'On compare à 5, puis 2, puis 1 : trois comparaisons.'],
            ['Où se trouve le minimum d’un ABR ?', ['À la racine', 'Dans la feuille la plus à droite', 'En descendant toujours vers le fils gauche', 'Dans la dernière clé insérée'], 2, 'Toute clé plus petite se trouve à gauche : on descend à gauche jusqu’à épuisement.'],
            ['Quel est le coût de la recherche dans un ABR de hauteur h ?', ['O(1)', 'O(h)', 'O(h²)', 'O(n log n)'], 1, 'On descend d’au plus un niveau par comparaison, donc au plus h + 1 nœuds sont visités.'],
            ['Comment supprime-t-on un nœud ayant deux fils dans un ABR ?', ['On supprime tout son sous-arbre', 'On le remplace par son successeur (minimum du sous-arbre droit) puis on supprime ce successeur', 'On le remplace par la racine', 'On l’échange avec une feuille quelconque'], 1, 'Le successeur est le plus petit des plus grands : il préserve la propriété d’ordre.'],
            ['Dans l’arbre de racine 8 (fils 3 et 10), où 3 a pour fils 1 et 6, et 10 a pour fils droit 14, quel est le successeur de 8 ?', ['10', '6', '14', '3'], 0, 'Le minimum du sous-arbre droit de 8 est 10, qui n’a pas de fils gauche.'],
            ['Quelle est la garantie d’un arbre AVL ?', ['Tous les nœuds ont deux fils', 'Pour chaque nœud, les hauteurs des deux sous-arbres diffèrent d’au plus 1', 'Les clés sont toutes distinctes et consécutives', 'La hauteur est toujours égale à 1'], 1, 'Ce critère d’équilibre garantit une hauteur en O(log n) et donc des opérations en O(log n) dans le pire cas.'],
            ['Pour un arbre de racine 4, de fils gauche 2 et de fils droit 6, quel est le parcours postfixe ?', ['4, 2, 6', '2, 4, 6', '2, 6, 4', '6, 2, 4'], 2, 'Le postfixe visite le fils gauche, le fils droit, puis le nœud.'],
            ['Un ABR de n nœuds a toujours une hauteur en O(log n).', ['Vrai', 'Faux'], 1, 'Sans équilibrage, un ordre d’insertion croissant donne un arbre dégénéré de hauteur n − 1.'],
            ['Quelle opération dans un AVL rétablit l’équilibre après une insertion ?', ['Une rotation', 'Un parcours infixe', 'Un tri complet', 'Un hachage'], 0, 'Les rotations réorganisent localement des nœuds sans casser la propriété d’ordre.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les tables de hachage',
          axe: 'Algorithmique — 2e année',
          lecon: {
            titre: 'Accéder à une valeur par sa clé en temps constant',
            cours: `Une **table de hachage** réalise un **dictionnaire** : elle associe des valeurs à des clés et permet d’insérer, de chercher et de supprimer en **O(1) en moyenne**. En Python, les types **dict** et **set** reposent sur ce principe.

## Le principe
Les valeurs sont rangées dans un tableau de **m alvéoles**. Une **fonction de hachage** h transforme chaque clé en un indice compris entre 0 et m − 1. Une fonction simple pour des entiers est **h(k) = k mod m**. Pour chercher une clé, on calcule h(k) et l’on consulte directement l’alvéole : il n’y a plus de parcours.

Une bonne fonction de hachage est **déterministe** (même clé, même indice), **rapide** et répartit les clés de façon uniforme. Les clés doivent être **immuables** : en Python, **d[[1, 2]] = 0** provoque une **TypeError** (liste non hachable), alors qu’un tuple ou une chaîne convient.

## Les collisions
Comme il y a plus de clés possibles que d’alvéoles, deux clés distinctes peuvent avoir le même indice : c’est une **collision**. Deux grandes familles de solutions :
- **Le chaînage séparé** : chaque alvéole contient une liste des éléments qui y arrivent. Une collision ajoute simplement un maillon.
- **L’adressage ouvert** : tout est stocké dans le tableau lui-même. En cas de collision, on cherche une autre alvéole selon une suite de **sondages**. Le **sondage linéaire** teste les indices h(k), h(k) + 1, h(k) + 2… (modulo m). Pour **supprimer**, on ne peut pas vider l’alvéole sans casser les chaînes de sondage : on y place un marqueur « supprimé ».

## Le facteur de charge
Le **facteur de charge** est **α = n / m**, le rapport du nombre d’éléments au nombre d’alvéoles. Avec le chaînage, α peut dépasser 1 et le coût moyen d’une recherche est **O(1 + α)**. Avec l’adressage ouvert, α ne peut **jamais dépasser 1** (chaque alvéole contient au plus un élément) et les performances se dégradent vite quand il s’en approche. Pour garder α borné, on **redimensionne** : on crée un tableau environ deux fois plus grand et l’on réinsère toutes les clés (leurs indices changent car m change). Ce coût en O(n) est rare : l’insertion reste en O(1) **amorti**.

| Opération | Moyenne | Pire cas |
| Insertion | O(1) | O(n) |
| Recherche | O(1) | O(n) |
| Suppression | O(1) | O(n) |

Le pire cas survient quand toutes les clés tombent dans la même alvéole : la table dégénère en liste.

## Limites
Une table de hachage **ne conserve aucun ordre** utile entre les clés : trouver le minimum ou lister les clés triées demande O(n) ou un tri. Pour cela, un arbre équilibré est préférable.

> Hacher, c’est échanger de la mémoire contre du temps : un tableau plus grand que nécessaire garde les collisions rares.

!> L’erreur classique : choisir m = 10 avec des clés qui finissent souvent par 0. Les indices k mod 10 se concentrent alors sur quelques alvéoles ; on préfère un m premier ou une fonction qui mélange tous les chiffres.

## Cas pratique
*Situation.* Insérer dans l’ordre les clés 10, 22, 31, 4, 15, 28, 17 dans une table de m = 7 alvéoles, avec h(k) = k mod 7, d’abord par adressage ouvert linéaire.

*Analyse.* 10 mod 7 = 3 : alvéole 3. 22 mod 7 = 1 : alvéole 1. 31 mod 7 = 3 : occupée, on prend 4. 4 mod 7 = 4 : occupée, on prend 5. 15 mod 7 = 1 : occupée, on prend 2. 28 mod 7 = 0 : alvéole 0. 17 mod 7 = 3 : alvéoles 3, 4 et 5 occupées, on prend 6. La table finale (indices 0 à 6) contient 28, 22, 15, 10, 31, 4, 17 ; α = 7 / 7 = 1, elle est pleine.

*Conclusion.* Avec chaînage, la même insertion donnerait trois clés dans l’alvéole 3 (10, 31, 17), deux dans l’alvéole 1 (22, 15), une dans l’alvéole 4 (4) et une dans l’alvéole 0 (28) : α = 1 reste acceptable, alors que l’adressage ouvert est saturé et devrait être agrandi.`,
          },
          questions: [
            ['Avec h(k) = k mod 7, quel est l’indice de la clé 31 ?', ['4', '3', '5', '2'], 1, '31 = 4 × 7 + 3, donc 31 mod 7 = 3.'],
            ['Une table de 200 alvéoles contient 50 éléments. Quel est son facteur de charge ?', ['4', '0,25', '0,5', '250'], 1, 'α = n / m = 50 / 200 = 0,25.'],
            ['Comment appelle-t-on la situation où deux clés distinctes ont le même indice ?', ['Un débordement de pile', 'Une collision', 'Une rotation', 'Un rehachage'], 1, 'C’est le cas inévitable quand l’ensemble des clés possibles dépasse le nombre d’alvéoles.'],
            ['Quel est le coût moyen d’une recherche dans une table de hachage dont le facteur de charge est borné ?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'Les listes d’une même alvéole restent courtes en moyenne : le coût est constant.'],
            ['Quel est le coût de la recherche dans le pire cas ?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'Si toutes les clés sont dans la même alvéole, il faut les parcourir toutes.'],
            ['En sondage linéaire dans une table de 7 alvéoles où seules les alvéoles 3 et 4 sont occupées, où range-t-on une clé dont h(k) vaut 3 ?', ['3', '4', '5', '2'], 2, 'Les alvéoles 3 et 4 sont prises, la première libre dans l’ordre 3, 4, 5 est la 5.'],
            ['Que provoque d[[1, 2]] = "a" en Python ?', ['Une TypeError car une liste n’est pas hachable', 'Il crée l’entrée normalement', 'Une IndexError', 'Une KeyError'], 0, 'Seuls les objets immuables, comme les tuples, peuvent servir de clé.'],
            ['Pourquoi doit-on placer un marqueur « supprimé » plutôt que vider une alvéole en adressage ouvert ?', ['Pour économiser de la mémoire', 'Pour ne pas interrompre la chaîne de sondage et rendre introuvables des clés placées plus loin', 'Pour trier les clés', 'Pour réduire le facteur de charge'], 1, 'Une alvéole vide signalerait à tort la fin de la recherche d’une clé qui avait été décalée.'],
            ['Avec un adressage ouvert, le facteur de charge peut-il dépasser 1 ?', ['Oui, sans limite', 'Non : il ne peut dépasser 1, chaque alvéole contenant au plus un élément', 'Oui, mais seulement avec le chaînage', 'Seulement après un redimensionnement'], 1, 'n éléments dans m alvéoles de capacité 1 impose n ≤ m, donc α ≤ 1.'],
            ['Dans la table de m = 7 du cas pratique avec chaînage, combien de clés (10, 22, 31, 4, 15, 28, 17) se trouvent dans l’alvéole 3 ?', ['2', '4', '1', '3'], 3, 'Les clés 10, 31 et 17 ont pour reste 3 modulo 7 : il y en a trois.'],
            ['Une table de hachage permet de lister ses clés par ordre croissant en temps constant.', ['Vrai', 'Faux'], 1, 'Le hachage disperse les clés : aucun ordre n’est conservé, un tri reste nécessaire.'],
            ['Pourquoi redimensionne-t-on une table quand son facteur de charge devient trop grand ?', ['Pour que les listes ou sondages restent courts et que le coût moyen reste O(1)', 'Pour trier les clés', 'Pour supprimer les doublons', 'Pour changer le type des clés'], 0, 'Un tableau plus grand réduit les collisions ; le coût de la réinsertion est amorti.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Diviser pour régner : tri fusion et tri rapide',
          axe: 'Algorithmique — 2e année',
          lecon: {
            titre: 'Découper, résoudre, recombiner : les tris efficaces',
            cours: `Le paradigme **diviser pour régner** résout un problème en trois temps : **diviser** en sous-problèmes plus petits de même nature, **résoudre** chacun récursivement (le cas de base est traité directement), puis **combiner** les résultats. Les tris simples de L1 coûtent O(n²) ; les deux tris de ce chapitre atteignent **O(n log n)**.

## Le tri fusion
On coupe le tableau en deux moitiés, on trie chaque moitié récursivement, puis on **fusionne** les deux moitiés triées. La fusion parcourt les deux tableaux avec un indice chacun et recopie à chaque pas le plus petit des deux éléments courants ; quand un tableau est épuisé, on recopie la fin de l’autre. Fusionner deux tableaux de tailles p et q coûte au plus **p + q − 1 comparaisons**, donc un temps linéaire.

Le coût T(n) vérifie **T(n) = 2 T(n / 2) + Θ(n)** : il y a log2(n) niveaux de découpe et chaque niveau fusionne au total n éléments, d’où **T(n) = Θ(n log n)** dans **tous** les cas. Le tri fusion est **stable** (deux éléments égaux gardent leur ordre relatif, à condition de prendre l’élément de gauche en cas d’égalité) mais demande un tableau auxiliaire de **O(n)** mémoire.

## Le tri rapide
On choisit un **pivot**, on **partitionne** le tableau en deux parties (les éléments plus petits que le pivot, puis les plus grands), le pivot étant alors à sa place définitive, puis on trie récursivement chaque partie. Il n’y a rien à combiner. La partition se fait **en place**, en un seul parcours linéaire.

Si la partition coupe en deux parts à peu près égales, on retrouve **T(n) = 2 T(n / 2) + Θ(n)**, soit O(n log n). Mais si le pivot est toujours le plus petit ou le plus grand élément, une part est vide et l’autre a n − 1 éléments : **T(n) = T(n − 1) + Θ(n)**, soit **O(n²)**. C’est le cas, avec le premier élément comme pivot, d’un tableau **déjà trié**. Pour l’éviter, on choisit le pivot au hasard ou comme médiane de trois valeurs (début, milieu, fin).

| Critère | Tri fusion | Tri rapide |
| Cas moyen | O(n log n) | O(n log n) |
| Pire cas | O(n log n) | O(n²) |
| Mémoire supplémentaire | O(n) | O(log n) pour la pile de récursion en moyenne |
| Stable | oui | non (en général) |
| En place | non | oui |

En pratique, le tri rapide est souvent le plus rapide grâce à sa boucle interne simple et à sa bonne utilisation du cache.

## Une borne inférieure
Tout tri **par comparaisons** doit, dans le pire cas, effectuer au moins log2(n!) comparaisons, soit **Ω(n log n)** : il y a n! ordres possibles et chaque comparaison n’en élimine qu’une moitié. Le tri fusion est donc optimal pour cette famille d’algorithmes.

## Autres exemples du même schéma
La recherche dichotomique vérifie **T(n) = T(n / 2) + 1**, soit O(log n). L’exponentiation rapide suit la même récurrence. Le **théorème maître** donne directement la solution de récurrences de la forme T(n) = a T(n / b) + f(n).

> Le gain vient du fait que la division est gratuite ou linéaire et que n éléments se trient en regroupant des morceaux déjà triés plutôt qu’en comparant tous les couples.

!> L’erreur classique : annoncer O(n log n) pour le tri rapide sans préciser « en moyenne ». Son pire cas reste quadratique.

## Cas pratique
*Situation.* Fusionner les tableaux triés [2, 5, 9] et [1, 5, 7] en comptant les comparaisons, puis estimer le coût du tri de 1 000 éléments.

*Analyse.* On compare 2 et 1 : on prend 1. On compare 2 et 5 : on prend 2. On compare 5 (gauche) et 5 (droite) : on prend le 5 de gauche, ce qui préserve la stabilité. On compare 9 et 5 : on prend 5. On compare 9 et 7 : on prend 7. Le tableau de droite est épuisé : on recopie 9 sans comparaison. Résultat [1, 2, 5, 5, 7, 9] en **5 comparaisons**, soit p + q − 1 = 5.

*Conclusion.* Pour n = 1 000, log2(n) vaut environ 10 : le tri fusion effectue de l’ordre de n × log2(n) = 10 000 opérations contre n² = 1 000 000 pour un tri simple, soit un rapport voisin de 100.`,
          },
          questions: [
            ['Quelle est la complexité du tri fusion dans le pire cas ?', ['O(n)', 'O(n²)', 'O(n log n)', 'O(log n)'], 2, 'Il y a log2(n) niveaux et chaque niveau fusionne n éléments, quel que soit le contenu.'],
            ['Combien de comparaisons au plus pour fusionner [1, 3, 5, 7] et [2, 4, 6, 8] ?', ['4', '7', '8', '16'], 1, 'Au plus p + q − 1 = 7 : les éléments alternent et seul le dernier est recopié sans comparaison.'],
            ['Quelle récurrence décrit le coût du tri fusion ?', ['T(n) = T(n − 1) + n', 'T(n) = T(n / 2) + 1', 'T(n) = 2 T(n / 2) + n', 'T(n) = 2 T(n − 1)'], 2, 'Deux sous-problèmes de moitié et une fusion linéaire.'],
            ['Quand le tri rapide avec le premier élément pour pivot atteint-il son pire cas ?', ['Sur un tableau déjà trié', 'Sur un tableau de taille 2', 'Jamais', 'Sur un tableau dont tous les éléments sont distincts et mélangés'], 0, 'Le pivot est le plus petit élément : une partie est vide, l’autre contient n − 1 éléments.'],
            ['Quel est le pire cas du tri rapide ?', ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], 2, 'T(n) = T(n − 1) + Θ(n), soit une somme d’ordre n²/2.'],
            ['Le tri fusion nécessite…', ['Aucune mémoire supplémentaire', 'Un tableau auxiliaire de taille O(n)', 'Une mémoire O(n²)', 'Une mémoire O(1) uniquement pour la fusion'], 1, 'La fusion recopie les éléments dans un tableau temporaire de taille n.'],
            ['Après partition de [5, 2, 8, 1, 9, 3] autour du pivot 5, quelles valeurs se trouvent à gauche du pivot ?', ['8 et 9', '2, 1 et 3', '2, 8 et 1', '1 et 9'], 1, 'Les éléments strictement plus petits que 5 sont 2, 1 et 3, rangés avant le pivot.'],
            ['Quelle est la borne inférieure du nombre de comparaisons d’un tri par comparaisons ?', ['Ω(n)', 'Ω(log n)', 'Ω(n²)', 'Ω(n log n)'], 3, 'Il faut distinguer n! ordres possibles, ce qui impose au moins log2(n!) comparaisons.'],
            ['Quelle est la complexité d’une recherche dichotomique, de récurrence T(n) = T(n / 2) + 1 ?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1, 'On divise n par 2 à chaque étape avec un travail constant : log2(n) étapes.'],
            ['Un tri est dit stable lorsque…', ['Il ne modifie jamais le tableau', 'Deux éléments de même clé gardent leur ordre relatif', 'Il termine toujours', 'Il utilise moins de mémoire'], 1, 'La stabilité permet par exemple de trier successivement sur deux critères.'],
            ['Le tri rapide est un tri en place.', ['Vrai', 'Faux'], 0, 'Sa partition réorganise le tableau sans copie de taille n (seule la pile de récursion consomme de la mémoire).'],
            ['Pour n = 1 000, de quel ordre est le rapport entre n² et n × log2(n) ?', ['10', '100', '1 000', '2'], 1, 'n² = 1 000 000 et n × log2(n) vaut environ 10 000 : le rapport est voisin de 100.'],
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
