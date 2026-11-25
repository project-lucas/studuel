// ALGORITHMIQUE ET STRUCTURES DE DONNÉES — L3 INFO (licence d’informatique, 3e année).
// Matière `info-algorithmique`, classe « L3 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-algorithmique',
  nom: 'Algorithmique et structures de données',

  titreMigration: 'ALGORITHMIQUE L3 INFO — GRAPHES, PROGRAMMATION DYNAMIQUE, ALGORITHMES GLOUTONS, NP-COMPLÉTUDE (4 chapitres)',

  motif: `Contenu de la matière info-algorithmique de la licence d’informatique,
troisième année (classe « L3 info »).

Quatre chapitres : les graphes (parcours et plus courts chemins) ; la programmation dynamique ;
les algorithmes gloutons ; la NP-complétude. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les graphes : parcours et plus courts chemins',
          axe: 'Algorithmique — 3e année',
          lecon: {
            titre: 'Représenter un graphe, le parcourir, y chercher un plus court chemin',
            cours: `Un **graphe** G = (S, A) est formé d’un ensemble S de **sommets** (on note n leur nombre) et d’un ensemble A d’**arêtes** (on note m leur nombre). Il est **orienté** si les arêtes ont un sens, **pondéré** si chaque arête porte un poids. Les graphes modélisent les réseaux routiers, les dépendances entre tâches, les réseaux sociaux. Ce chapitre étudie leur représentation, leurs deux parcours fondamentaux et le calcul de plus courts chemins.

## Représentations
| Représentation | Mémoire | Test « u – v est-elle une arête ? » | Énumérer les voisins de u |
| Matrice d’adjacence | Θ(n²) | O(1) | O(n) |
| Listes d’adjacence | Θ(n + m) | O(degré de u) | O(degré de u) |

Pour un graphe **creux** (m de l’ordre de n), les listes d’adjacence sont préférables ; la matrice convient aux graphes **denses** ou quand le test d’arête doit être instantané.

## Parcours en largeur (BFS)
On visite d’abord les voisins du sommet de départ, puis les voisins des voisins, en utilisant une **file**. Chaque sommet est marqué à sa découverte, donc visité une seule fois. Avec des listes d’adjacence, le coût est **O(n + m)**. Dans un graphe non pondéré, le parcours en largeur donne les **plus courts chemins en nombre d’arêtes** depuis la source, car les sommets sont découverts par distance croissante.

## Parcours en profondeur (DFS)
On suit un chemin le plus loin possible avant de revenir en arrière, avec la récursion ou une **pile**. Coût : **O(n + m)**. On associe à chaque sommet une date de début et une date de fin de visite. Les sommets sont **blancs** (non découverts), **gris** (en cours de traitement) ou **noirs** (terminés). Deux applications :
- **détection de cycle** dans un graphe orienté : il y a un cycle si et seulement si le parcours rencontre une arête vers un sommet gris ;
- **tri topologique** d’un graphe orienté acyclique : on range les sommets par date de fin **décroissante**, ce qui place chaque sommet avant ses successeurs.

## Plus courts chemins pondérés
Le **poids d’un chemin** est la somme des poids de ses arêtes. Selon les hypothèses, trois algorithmes classiques s’appliquent :
- **Dijkstra** : poids **positifs ou nuls**, source unique. On extrait à chaque étape le sommet non définitif de plus petite distance estimée (avec une **file de priorité**), on le déclare définitif et l’on **relâche** ses arêtes sortantes. Avec un tas binaire : **O((n + m) log n)**. Avec des poids négatifs, l’algorithme peut être faux, car un sommet déclaré définitif pourrait encore être amélioré.
- **Bellman-Ford** : poids quelconques, source unique, coût **O(n × m)**. On relâche toutes les arêtes n − 1 fois ; un relâchement encore possible au n-ième tour révèle un **cycle absorbant** (de poids total négatif) accessible depuis la source, auquel cas les plus courts chemins ne sont pas définis.
- **Floyd-Warshall** : plus courts chemins entre **toutes les paires**, programmation dynamique sur les sommets intermédiaires autorisés, coût **O(n³)**.

> Le parcours en largeur est un Dijkstra où tous les poids valent 1 ; dès que les poids diffèrent, la file simple ne suffit plus et il faut une file de priorité.

!> L’erreur classique : utiliser le parcours en largeur pour un graphe pondéré. Il minimise le nombre d’arêtes, pas la somme des poids.

## Cas pratique
*Situation.* Graphe non orienté de sommets A, B, C, D, E et d’arêtes A–B (poids 4), A–C (1), C–B (2), B–D (1), C–D (5), D–E (3). Calculer les plus courts chemins depuis A avec Dijkstra.

*Analyse.* Au départ, d(A) = 0 et les autres distances valent l’infini. On extrait A : d(B) = 4, d(C) = 1. On extrait C (distance 1) : d(B) devient 1 + 2 = 3 (mieux que 4), d(D) = 1 + 5 = 6. On extrait B (3) : d(D) devient 3 + 1 = 4. On extrait D (4) : d(E) = 4 + 3 = 7. On extrait enfin E (7).

*Conclusion.* Les distances sont A : 0, C : 1, B : 3, D : 4, E : 7, et le plus court chemin de A à E est A, C, B, D, E de poids 7. Le chemin direct A, B, D, E aurait coûté 8 : le plus court chemin n’est pas celui qui a le moins d’arêtes.`,
          },
          questions: [
            ['Quelle est la place mémoire d’une matrice d’adjacence pour un graphe de n sommets ?', ['Θ(n)', 'Θ(n + m)', 'Θ(n²)', 'Θ(m²)'], 2, 'La matrice contient une case par couple de sommets, soit n × n cases, quel que soit le nombre d’arêtes.'],
            ['Quelle est la complexité d’un parcours en largeur avec des listes d’adjacence ?', ['O(n + m)', 'O(n²) dans tous les cas', 'O(n log n)', 'O(m²)'], 0, 'Chaque sommet est mis en file une fois et chaque arête est examinée une fois (deux fois si elle est non orientée).'],
            ['Quelle structure de données le parcours en largeur utilise-t-il ?', ['Une pile', 'Une file', 'Un tas', 'Une table de hachage uniquement'], 1, 'La file garantit que les sommets sont traités par distance croissante à la source.'],
            ['Dans un graphe orienté, on range les sommets par date de fin de visite décroissante après un parcours en profondeur. Si le graphe est acyclique, on obtient…', ['Un arbre couvrant minimal', 'Un tri topologique', 'Les composantes connexes', 'Les plus courts chemins'], 1, 'Pour toute arête u → v d’un graphe acyclique, la visite de u se termine après celle de v : u apparaît avant v.'],
            ['Pourquoi l’algorithme de Dijkstra n’est-il pas fiable avec des arêtes de poids négatif ?', ['Il ne termine jamais', 'Un sommet déjà déclaré définitif pourrait encore voir sa distance diminuer', 'Il exige un graphe orienté', 'Il utilise trop de mémoire'], 1, 'L’invariant de Dijkstra suppose qu’un chemin ne peut pas raccourcir en s’allongeant, ce qui n’est plus vrai avec des poids négatifs.'],
            ['Quelle est la complexité de Dijkstra avec un tas binaire et des listes d’adjacence ?', ['O((n + m) log n)', 'O(n³)', 'O(n + m)', 'O(n × m)'], 0, 'Chaque arête provoque au plus une mise à jour du tas (coût log n) et chaque sommet une extraction.'],
            ['Dans le cas pratique, quelle est la distance de A à E ?', ['8', '7', '9', '6'], 1, 'Le chemin A, C, B, D, E coûte 1 + 2 + 1 + 3 = 7.'],
            ['Quelle est la complexité de Bellman-Ford ?', ['O(n + m)', 'O(n × m)', 'O(n log n)', 'O(n³)'], 1, 'On relâche les m arêtes lors de n − 1 passes.'],
            ['Quelle est la complexité de Floyd-Warshall pour n sommets ?', ['O(n²)', 'O(n log n)', 'O(n³)', 'O(n × m)'], 2, 'Trois boucles imbriquées sur les sommets : intermédiaire, départ, arrivée.'],
            ['Comment détecte-t-on un cycle dans un graphe orienté avec un parcours en profondeur ?', ['Une arête vers un sommet gris', 'Une arête vers un sommet noir', 'Un sommet de degré nul', 'Deux sommets de même date de début'], 0, 'Un sommet gris est encore sur le chemin courant : l’atteindre à nouveau ferme un cycle.'],
            ['Dans le graphe orienté d’arêtes A → B, A → C, B → D, C → D, D → E, quel est l’ordre de première visite d’un parcours en profondeur depuis A, en prenant les voisins par ordre alphabétique ?', ['A, B, C, D, E', 'A, B, D, E, C', 'A, C, D, E, B', 'A, B, D, C, E'], 1, 'On descend de A vers B, puis D, puis E ; au retour, il reste C à visiter.'],
            ['Le parcours en largeur donne les plus courts chemins au sens du poids dans un graphe pondéré quelconque.', ['Vrai', 'Faux'], 1, 'Il ne minimise que le nombre d’arêtes ; un chemin de plus d’arêtes peut avoir un poids total plus faible.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La programmation dynamique',
          axe: 'Algorithmique — 3e année',
          lecon: {
            titre: 'Mémoriser les sous-problèmes pour ne les résoudre qu’une fois',
            cours: `La **programmation dynamique** résout un problème d’optimisation ou de dénombrement en le décomposant en sous-problèmes **dont on mémorise les solutions**. Elle s’applique lorsque deux propriétés sont réunies : la **sous-structure optimale** (une solution optimale contient des solutions optimales de sous-problèmes) et le **chevauchement des sous-problèmes** (les mêmes sous-problèmes reviennent de nombreuses fois). C’est ce second point qui la distingue de « diviser pour régner », où les sous-problèmes sont indépendants.

## Un exemple fondateur : Fibonacci
La définition récursive F(n) = F(n − 1) + F(n − 2) appelle F(n − 2) à la fois depuis F(n) et depuis F(n − 1) : le nombre d’appels croît de façon **exponentielle**. En mémorisant chaque valeur calculée, on n’en calcule que n + 1 : le coût tombe à **O(n)**.

## Deux façons de programmer
- **Descendante avec mémoïsation** : on garde la récursion et l’on stocke chaque résultat dans un dictionnaire ou un tableau, que l’on consulte avant de calculer.
- **Ascendante par tabulation** : on remplit un tableau dans un ordre qui garantit que les cas plus petits sont déjà calculés. Elle évite la récursion et permet souvent de réduire la mémoire (par exemple, ne conserver que la ligne précédente).

La démarche générale : définir précisément le sous-problème, écrire la **relation de récurrence**, fixer les cas de base, choisir l’ordre de remplissage, lire la réponse dans le tableau, puis, si l’on veut la solution et pas seulement sa valeur, **remonter** dans le tableau.

## Quelques problèmes classiques
| Problème | Sous-problème | Coût |
| Sac à dos 0/1 | T[i][c] : meilleure valeur avec les i premiers objets et la capacité c | O(n × W) |
| Plus longue sous-séquence commune | T[i][j] : longueur pour les préfixes de longueurs i et j | O(m × n) |
| Distance d’édition | D[i][j] : coût de transformation des préfixes | O(m × n) |
| Rendu de monnaie minimal | M[s] : nombre minimal de pièces pour la somme s | O(s × nombre de pièces) |

**Sac à dos 0/1.** Pour l’objet i de poids p et de valeur v : T[i][c] = T[i − 1][c] si p dépasse c ; sinon T[i][c] = max(T[i − 1][c], v + T[i − 1][c − p]). Le coût O(n × W) est dit **pseudo-polynomial** : il dépend de la valeur numérique W, qui s’écrit avec seulement log W bits, donc il est exponentiel en la taille de l’entrée.

**Plus longue sous-séquence commune.** Si les derniers caractères x_i et y_j sont égaux, T[i][j] = T[i − 1][j − 1] + 1 ; sinon T[i][j] = max(T[i − 1][j], T[i][j − 1]). Une sous-séquence n’exige pas que les caractères soient contigus.

**Distance d’édition (Levenshtein).** Nombre minimal d’insertions, suppressions et substitutions pour passer d’un mot à l’autre : D[i][j] est le minimum de D[i − 1][j] + 1, D[i][j − 1] + 1 et D[i − 1][j − 1] plus 0 si les lettres sont égales et 1 sinon.

**Rendu de monnaie.** Avec les pièces 1, 3 et 4 et la somme 6, la meilleure solution est 3 + 3 (2 pièces) ; la stratégie « la plus grosse pièce d’abord » donnerait 4 + 1 + 1 (3 pièces). La programmation dynamique est correcte pour tout système de pièces.

> Si les sous-problèmes ne se chevauchent pas, la mémorisation ne sert à rien : le tri fusion, dont les moitiés sont indépendantes, n’a pas besoin de programmation dynamique.

!> L’erreur classique : écrire la récurrence sans avoir défini précisément ce que représente chaque case du tableau. Sans définition claire, l’ordre de remplissage et les cas de base sont faux.

## Cas pratique
*Situation.* Sac à dos de capacité W = 5 et trois objets (poids, valeur) : (2, 3), (3, 4), (4, 5). Quelle valeur maximale peut-on emporter ?

*Analyse.* On note T[i][c] la meilleure valeur avec les i premiers objets. La ligne 0 est nulle. Ligne 1 (objet de poids 2, valeur 3), pour c = 0 à 5 : 0, 0, 3, 3, 3, 3. Ligne 2 (poids 3, valeur 4) : 0, 0, 3, 4, 4, 7, car T[2][5] = max(3, 4 + T[1][2]) = 7. Ligne 3 (poids 4, valeur 5) : 0, 0, 3, 4, 5, 7, car T[3][4] = max(4, 5 + T[2][0]) = 5 et T[3][5] = max(7, 5 + T[2][1]) = 7.

*Conclusion.* La valeur maximale est T[3][5] = **7**. En remontant le tableau, on constate que l’objet 3 n’est pas pris en T[3][5] et que l’objet 2 l’est : la solution est {objet 1, objet 2}, de poids 5 et de valeur 3 + 4 = 7. Le tableau a 4 × 6 cases : le coût est bien en O(n × W).`,
          },
          questions: [
            ['Quelles deux propriétés justifient la programmation dynamique ?', ['Sous-structure optimale et chevauchement des sous-problèmes', 'Récursivité terminale et tri préalable', 'Choix glouton et sous-problèmes indépendants', 'Graphe acyclique et poids positifs'], 0, 'Il faut que l’optimum se compose d’optimums de sous-problèmes et que ceux-ci reviennent plusieurs fois.'],
            ['Quelle est la complexité du calcul de F(n) avec mémoïsation ?', ['O(2 puissance n)', 'O(n)', 'O(n²)', 'O(log n) obligatoirement'], 1, 'Chaque valeur de F(0) à F(n) n’est calculée qu’une fois, avec une addition.'],
            ['Quelle est la complexité en temps du sac à dos 0/1 par programmation dynamique, avec n objets et une capacité W ?', ['O(n + W)', 'O(n × W)', 'O(2 puissance n)', 'O(n log W)'], 1, 'Le tableau comporte environ n × W cases, chacune calculée en temps constant.'],
            ['Pour les pièces 1, 3 et 4 et la somme 6, quel est le nombre minimal de pièces ?', ['2', '3', '4', '6'], 0, 'La somme 6 s’obtient avec 3 + 3 : deux pièces.'],
            ['Quelle est la distance d’édition entre « chat » et « chien » ?', ['2', '4', '3', '1'], 2, 'On substitue a en i, t en e, puis l’on insère n : trois opérations, et aucune lettre commune après « ch » n’autorise mieux.'],
            ['Quelle est la longueur de la plus longue sous-séquence commune de « AGGTAB » et « GXTXAYB » ?', ['2', '3', '5', '4'], 3, 'La sous-séquence « GTAB » apparaît dans les deux mots, et aucune sous-séquence commune de longueur 5 n’existe.'],
            ['Pour la plus longue sous-séquence commune, que vaut T[i][j] lorsque x_i et y_j sont égaux ?', ['T[i − 1][j − 1] + 1', 'max(T[i − 1][j], T[i][j − 1])', 'T[i − 1][j] + T[i][j − 1]', 'T[i][j] = 0'], 0, 'Le caractère commun prolonge de 1 la meilleure sous-séquence des deux préfixes raccourcis.'],
            ['Quelle est la différence entre mémoïsation et tabulation ?', ['La mémoïsation est descendante et récursive, la tabulation est ascendante et itérative', 'La mémoïsation est toujours plus rapide', 'La tabulation est réservée aux graphes', 'Il n’y en a aucune'], 0, 'Les deux stockent des résultats ; elles diffèrent par l’ordre de calcul et l’usage de la récursion.'],
            ['Pour le sac à dos du cas pratique (objets (2, 3), (3, 4), (4, 5)) avec une capacité de 4, quelle est la valeur maximale ?', ['5', '4', '3', '7'], 0, 'Un seul objet de poids 4 et de valeur 5 convient ; 2 + 3 dépasserait la capacité.'],
            ['Quelle est la complexité en temps du calcul de la plus longue sous-séquence commune de deux mots de longueurs m et n ?', ['O(m + n)', 'O(m × n)', 'O(2 puissance m)', 'O(m log n)'], 1, 'Le tableau comporte (m + 1) × (n + 1) cases remplies en temps constant.'],
            ['Pourquoi le tri fusion n’a-t-il pas besoin de programmation dynamique ?', ['Il est trop rapide', 'Ses sous-problèmes sont indépendants et ne se chevauchent pas', 'Il ne fait aucune comparaison', 'Il utilise un graphe'], 1, 'Chaque moitié du tableau est triée une seule fois : il n’y a rien à mémoriser.'],
            ['Le coût O(n × W) du sac à dos est polynomial en la taille de l’entrée.', ['Vrai', 'Faux'], 1, 'W s’écrit avec log W bits : n × W est exponentiel en la taille de l’entrée, d’où le terme pseudo-polynomial.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les algorithmes gloutons',
          axe: 'Algorithmique — 3e année',
          lecon: {
            titre: 'Faire à chaque étape le meilleur choix local, et le prouver',
            cours: `Un algorithme **glouton** construit une solution pas à pas en faisant à chaque étape le choix qui paraît le meilleur **sur le moment**, sans jamais revenir dessus. Il est simple et rapide, mais il ne donne pas toujours l’optimum : il faut **démontrer** qu’il est correct pour le problème considéré.

## Quand le glouton est-il correct ?
Deux propriétés suffisent en général :
- la **propriété du choix glouton** : il existe une solution optimale qui contient le choix glouton ;
- la **sous-structure optimale** : après ce choix, il reste un problème de même nature dont l’optimum complète le choix.

La preuve classique est un **argument d’échange** : on prend une solution optimale quelconque et l’on montre qu’on peut y remplacer un élément par le choix glouton sans la dégrader. Pour montrer qu’un glouton est faux, un **contre-exemple** suffit.

## Sélection d’activités
On dispose d’activités avec une heure de début et une heure de fin, et l’on veut en retenir le plus grand nombre sans chevauchement. Le critère correct est de **trier par heure de fin croissante** et de retenir chaque activité compatible avec la dernière retenue. Le coût est celui du tri, **O(n log n)**. Les critères « début le plus tôt » ou « durée la plus courte » sont, eux, en défaut.

## Codage de Huffman
Pour compresser un texte, on affecte à chaque symbole un mot binaire, plus court pour les symboles fréquents. L’algorithme maintient une collection d’arbres, d’abord un par symbole avec sa fréquence, puis **fusionne répétitivement les deux arbres de plus faibles fréquences** (la fréquence du nouvel arbre est la somme). Le code d’un symbole se lit sur le chemin de la racine à la feuille. Les codes obtenus sont **préfixes** (aucun n’est le début d’un autre), donc le décodage est sans ambiguïté, et leur coût total est **minimal** parmi tous les codes préfixes. Avec une file de priorité, le coût est O(k log k) pour k symboles.

## Arbres couvrants de poids minimal
Un **arbre couvrant** d’un graphe connexe de n sommets relie tous les sommets avec **n − 1 arêtes** et sans cycle. Pour en trouver un de poids minimal :
- **Kruskal** : on trie les arêtes par poids croissant et l’on retient chaque arête qui ne ferme pas de cycle, ce que l’on teste avec une structure **union-find**. Coût O(m log m), soit O(m log n), dominé par le tri.
- **Prim** : on fait croître un arbre à partir d’un sommet en ajoutant à chaque étape l’arête de poids minimal qui sort de l’arbre ; avec un tas binaire, O(m log n).

Ces deux algorithmes reposent sur la **propriété de coupure** : l’arête de poids minimal qui traverse une coupure appartient à un arbre couvrant minimal.

## Les limites du glouton
Pour le **rendu de monnaie**, le glouton (la plus grosse pièce possible) est optimal avec le système 1, 2, 5, 10, 20, 50 mais pas avec 1, 3, 4 : pour 6, il rend 4 + 1 + 1 (trois pièces) alors que 3 + 3 suffit. Pour le **sac à dos**, le glouton par rapport valeur sur poids décroissant est **optimal en version fractionnaire** (on peut prendre une partie d’un objet) mais **pas en version 0/1**, où il faut la programmation dynamique.

> Le glouton ne regarde jamais en arrière : il ne vaut que si une preuve garantit que le choix local ne peut pas fermer la voie à l’optimum.

!> L’erreur classique : conclure qu’un glouton est correct parce qu’il marche sur quelques exemples. Seule une preuve (ou l’absence de contre-exemple prouvée) fait foi.

## Cas pratique
*Situation.* Onze activités (début, fin) : (1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16). Combien peut-on en retenir au maximum ?

*Analyse.* Elles sont déjà triées par fin croissante. On retient (1, 4). On écarte (3, 5), (0, 6), qui commencent avant 4. La suivante compatible, de début au moins 4, est (5, 7) : on la retient. Puis, de début au moins 7, la première est (8, 11) : on la retient. Enfin, de début au moins 11, on retient (12, 16).

*Conclusion.* Le glouton retient 4 activités : (1, 4), (5, 7), (8, 11) et (12, 16). Il s’agit d’un optimum, car l’argument d’échange assure que l’activité qui finit le plus tôt peut toujours figurer dans une solution optimale.`,
          },
          questions: [
            ['Quel critère de tri garantit un résultat optimal pour la sélection d’activités ?', ['Heure de début croissante', 'Durée croissante', 'Heure de fin croissante', 'Durée décroissante'], 2, 'Finir le plus tôt laisse le maximum de temps pour les activités suivantes.'],
            ['Dans le cas pratique, combien d’activités le glouton retient-il ?', ['3', '4', '5', '6'], 1, 'Il retient (1, 4), (5, 7), (8, 11) et (12, 16).'],
            ['Combien d’arêtes contient un arbre couvrant d’un graphe connexe de 12 sommets ?', ['12', '13', '11', '10'], 2, 'Un arbre de n sommets compte n − 1 arêtes, soit 11.'],
            ['Quelle structure l’algorithme de Kruskal utilise-t-il pour détecter un cycle ?', ['Une pile', 'Une structure union-find', 'Un arbre AVL', 'Une table de Huffman'], 1, 'Elle indique si deux sommets sont déjà dans la même composante, auquel cas l’arête fermerait un cycle.'],
            ['Un graphe a les arêtes A–B (1), B–C (2), A–C (3), C–D (4), B–D (5). Quel est le poids d’un arbre couvrant minimal ?', ['7', '6', '8', '10'], 0, 'Kruskal retient A–B (1), B–C (2), rejette A–C (cycle), retient C–D (4) : 1 + 2 + 4 = 7.'],
            ['Des symboles a, b, c, d ont pour fréquences 5, 2, 1, 1. Quel est le coût total (en bits) du codage de Huffman ?', ['15', '14', '18', '9'], 0, 'Longueurs de code : 1 pour a, 2 pour b, 3 pour c et d, d’où 5 × 1 + 2 × 2 + 1 × 3 + 1 × 3 = 15.'],
            ['Quelle propriété ont les codes de Huffman ?', ['Tous les codes ont la même longueur', 'Aucun code n’est préfixe d’un autre', 'Les symboles rares ont les codes les plus courts', 'Les codes sont triés par ordre alphabétique'], 1, 'Les symboles sont aux feuilles de l’arbre, ce qui rend le décodage non ambigu.'],
            ['Avec les pièces 1, 3 et 4, combien de pièces rend l’algorithme glouton pour la somme 6 ?', ['2', '3', '4', '6'], 1, 'Il prend 4, puis 1 et 1 : trois pièces, alors que 3 + 3 en utilise deux.'],
            ['Capacité 50 et objets (poids, valeur) : (10, 60), (20, 100), (30, 120). Quelle valeur maximale en version fractionnaire ?', ['220', '240', '260', '180'], 1, 'On prend les objets 1 et 2 en entier (poids 30, valeur 160), puis 20 sur 30 du troisième (valeur 80) : 240.'],
            ['Quel est le coût de Kruskal pour un graphe de m arêtes ?', ['O(m log m), dominé par le tri des arêtes', 'O(m)', 'O(n³)', 'O(2 puissance m)'], 0, 'Le tri des arêtes domine ; les tests union-find sont presque en temps constant.'],
            ['Quelle propriété permet de justifier Prim et Kruskal ?', ['L’arête de poids minimal d’une coupure appartient à un arbre couvrant minimal', 'Tout graphe connexe est un arbre', 'Les poids sont tous distincts et entiers', 'Un arbre couvrant est unique'], 0, 'C’est la propriété de coupure : le choix local de l’arête la plus légère ne compromet pas l’optimum.'],
            ['Un algorithme glouton fournit toujours une solution optimale.', ['Vrai', 'Faux'], 1, 'Contre-exemple : le rendu de monnaie avec les pièces 1, 3 et 4 pour la somme 6.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La NP-complétude',
          axe: 'Algorithmique — 3e année',
          lecon: {
            titre: 'Classes P et NP, réductions, problèmes difficiles',
            cours: `Certains problèmes se résolvent efficacement, d’autres semblent exiger un temps exponentiel. La **théorie de la complexité** classe les problèmes de **décision** (dont la réponse est oui ou non) selon la ressource nécessaire pour les résoudre.

## Les classes P et NP
- La classe **P** rassemble les problèmes de décision résolubles en temps **polynomial** par un algorithme déterministe : tri, plus court chemin, connexité, 2-SAT.
- La classe **NP** (non-deterministic polynomial time) rassemble les problèmes dont une solution proposée, appelée **certificat**, peut être **vérifiée** en temps polynomial. Pour le problème SAT, le certificat est une affectation des variables et la vérification consiste à évaluer la formule.

NP ne signifie pas « non polynomial ». On a **P ⊆ NP**, puisque résoudre un problème permet de le vérifier. La question **P = NP ?** est ouverte : on ne sait pas démontrer si tout problème dont on vérifie vite la solution peut aussi se résoudre vite. Elle fait partie des sept problèmes du millénaire de l’institut Clay.

## Réductions polynomiales
Un problème A **se réduit** à un problème B (A ≤p B) s’il existe une transformation calculable en temps polynomial qui envoie toute instance de A sur une instance de B ayant la même réponse. Conséquences : si B est dans P, alors A aussi ; si A est difficile, alors B l’est aussi.

## NP-difficile et NP-complet
Un problème est **NP-difficile** si tout problème de NP se réduit à lui. Il est **NP-complet** s’il est NP-difficile **et** appartient à NP. Les problèmes NP-complets sont les plus durs de NP : si l’un d’eux est dans P, alors **P = NP**. Le **théorème de Cook-Levin** (1971) établit que **SAT** (satisfiabilité d’une formule booléenne) est NP-complet. Pour démontrer qu’un problème Π est NP-complet, on procède en deux temps : montrer que Π est dans NP, puis **réduire à Π un problème déjà connu comme NP-complet**.

## Un catalogue de problèmes NP-complets
| Problème | Question posée |
| 3-SAT | Une formule en clauses de trois littéraux est-elle satisfaisable ? |
| CLIQUE | Le graphe contient-il k sommets deux à deux adjacents ? |
| Couverture par sommets | k sommets suffisent-ils à toucher toutes les arêtes ? |
| Sous-ensemble de somme donnée | Un sous-ensemble d’entiers a-t-il pour somme exactement t ? |
| Cycle hamiltonien | Existe-t-il un cycle passant une fois par chaque sommet ? |

Attention aux frontières : **2-SAT** (clauses de deux littéraux) est dans P, et le plus court chemin l’est aussi, alors que le **cycle hamiltonien** est NP-complet, de même que la version décision du sac à dos.

Un lien utile : un ensemble de sommets S est une **couverture par sommets** si et seulement si son complémentaire est un **ensemble indépendant** (sans deux sommets adjacents). Ces deux problèmes se transforment l’un en l’autre.

## Que faire face à un problème NP-complet ?
- un **algorithme d’approximation** : pour la couverture par sommets, prendre les deux extrémités de chaque arête d’un **couplage maximal** donne une couverture au plus **deux fois** plus grande que l’optimum ;
- des **heuristiques** et métaheuristiques, sans garantie ;
- un algorithme exact exponentiel, acceptable pour de petites instances ;
- l’exploitation d’une **structure particulière** de l’entrée (graphe arborescent, paramètre petit).

> Un problème NP-complet n’est pas insoluble : il n’a simplement pas d’algorithme polynomial connu, et l’existence d’un tel algorithme ferait s’effondrer toute la classe NP.

!> L’erreur classique : confondre « NP » et « difficile ». Tout problème de P est dans NP ; c’est la NP-complétude qui exprime la difficulté.

## Cas pratique
*Situation.* Soit la formule en trois clauses (x1 ∨ ¬x2 ∨ x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (¬x1 ∨ ¬x2 ∨ ¬x3). On propose l’affectation x1 = vrai, x2 = vrai, x3 = vrai. Convient-elle ? Sinon, en trouver une autre.

*Analyse.* La première clause est vraie (x1). La deuxième aussi (x2). La troisième est fausse : ¬x1, ¬x2 et ¬x3 sont tous faux. L’affectation proposée ne convient pas. Essayons x1 = vrai, x2 = faux, x3 = vrai : la première clause est vraie (x1), la deuxième est vraie (x3), la troisième est vraie (¬x2).

*Conclusion.* La formule est satisfaisable et ce certificat se vérifie en un temps linéaire en la taille de la formule, ce qui illustre l’appartenance de SAT à NP. Pour trouver un certificat sans l’avoir, on devrait explorer jusqu’à 2³ = 8 affectations, et 2 puissance n pour n variables : c’est cet écart entre vérifier et chercher qui fait la question P = NP.`,
          },
          questions: [
            ['Qu’exprime l’appartenance d’un problème à la classe NP ?', ['Il n’admet aucun algorithme polynomial', 'Une solution proposée se vérifie en temps polynomial', 'Il se résout en temps exponentiel exactement', 'Il est NP-complet'], 1, 'NP regroupe les problèmes à certificat vérifiable en temps polynomial ; le sigle ne signifie pas « non polynomial ».'],
            ['Si l’on trouvait un algorithme polynomial pour un problème NP-complet, que s’ensuivrait-il ?', ['Rien de particulier', 'P = NP', 'P est vide', 'Tous les problèmes seraient indécidables'], 1, 'Tout problème de NP se réduit à lui en temps polynomial : tous deviendraient polynomiaux.'],
            ['L’affectation x1 = vrai, x2 = faux, x3 = vrai satisfait-elle la formule (x1 ∨ ¬x2 ∨ x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (¬x1 ∨ ¬x2 ∨ ¬x3) ?', ['Oui', 'Non, la première clause est fausse', 'Non, la deuxième clause est fausse', 'Non, la troisième clause est fausse'], 0, 'Les clauses sont rendues vraies respectivement par x1, x3 et ¬x2.'],
            ['L’affectation x1 = x2 = x3 = vrai satisfait-elle cette même formule ?', ['Oui', 'Non : la troisième clause est fausse', 'Non : la première clause est fausse', 'Non : la deuxième clause est fausse'], 1, 'Dans la troisième clause, ¬x1, ¬x2 et ¬x3 sont tous faux.'],
            ['Combien d’affectations possibles une formule à 20 variables booléennes admet-elle ?', ['400', '2 puissance 20, soit 1 048 576', '20 factorielle', '20'], 1, 'Chaque variable a deux valeurs possibles, indépendamment des autres.'],
            ['Quel problème le théorème de Cook-Levin a-t-il établi comme NP-complet ?', ['Le tri', 'SAT', 'Le plus court chemin', '2-SAT'], 1, 'SAT fut le premier problème démontré NP-complet, en 1971.'],
            ['Que signifie A ≤p B ?', ['A est plus petit que B', 'Toute instance de A se transforme en temps polynomial en une instance de B de même réponse', 'B se résout toujours en temps constant', 'A et B ont la même solution'], 1, 'Résoudre B permet alors de résoudre A, avec un surcoût polynomial.'],
            ['Quel problème parmi les suivants appartient à P ?', ['3-SAT', 'Cycle hamiltonien', '2-SAT', 'CLIQUE'], 2, '2-SAT se résout en temps linéaire par l’analyse d’un graphe d’implications.'],
            ['Si S est une couverture par sommets d’un graphe, que peut-on dire de l’ensemble des autres sommets ?', ['C’est un ensemble indépendant', 'C’est une clique', 'C’est un cycle hamiltonien', 'Il est toujours vide'], 0, 'Si deux sommets hors de S étaient adjacents, l’arête qui les relie ne serait pas couverte.'],
            ['Comment démontre-t-on qu’un problème Π est NP-complet ?', ['En l’implémentant', 'Montrer que Π est dans NP et y réduire un problème NP-complet connu', 'Montrer que Π est dans P', 'Calculer sa complexité moyenne'], 1, 'Il faut l’appartenance à NP et la NP-difficulté, obtenue par réduction depuis un problème déjà NP-complet.'],
            ['Quel est le rapport d’approximation de l’algorithme du couplage maximal pour la couverture par sommets ?', ['1', '2', 'log n', 'n'], 1, 'Chaque arête du couplage exige au moins un sommet dans toute couverture, et l’on en prend deux : au plus deux fois l’optimum.'],
            ['P = NP a été démontré.', ['Vrai', 'Faux'], 1, 'C’est un problème ouvert : on ne sait ni démontrer P = NP ni P ≠ NP.'],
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
