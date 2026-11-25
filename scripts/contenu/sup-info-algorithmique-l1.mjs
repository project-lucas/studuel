// ALGORITHMIQUE ET STRUCTURES DE DONNÉES — L1 INFO (licence d’informatique, 1re année).
// Matière `info-algorithmique`, classe « L1 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-algorithmique',
  nom: 'Algorithmique et structures de données',

  titreMigration: 'ALGORITHMIQUE L1 INFO — VARIABLES ET BOUCLES, TABLEAUX ET TRIS, RÉCURSIVITÉ, COMPLEXITÉ (4 chapitres)',

  motif: `Contenu de la matière info-algorithmique de la licence d’informatique,
première année (classe « L1 info »).

Quatre chapitres : variables, conditions et boucles ; les tableaux et les tris simples ;
la récursivité ; la complexité et la notation O. Chaque chapitre : une leçon rédigée au
niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Variables, conditions et boucles',
          axe: 'Algorithmique — 1re année',
          lecon: {
            titre: 'Les trois briques de tout algorithme',
            cours: `Un **algorithme** est une suite finie et non ambiguë d’instructions qui transforme des données d’entrée en un résultat. Il est indépendant du langage : on l’écrit en pseudo-code, puis on le traduit, ici en Python. Trois briques suffisent à tout exprimer : la **séquence**, la **sélection** (conditions) et la **répétition** (boucles).

## Variables et affectation
Une **variable** est un nom associé à une valeur gardée en mémoire. L’**affectation** (le signe = en Python) évalue d’abord le membre de droite, puis range le résultat dans la variable de gauche. Ainsi **x = x + 1** n’est pas une équation : elle augmente x de 1.
| Type Python | Exemple | Remarque |
| int | 42 | entier de taille illimitée |
| float | 3.14 | nombre à virgule flottante |
| str | "abc" | chaîne de caractères |
| bool | True, False | résultat d’une comparaison |

Opérateurs utiles : **/** donne toujours un flottant (3 / 2 vaut 1.5), **//** la division entière (7 // 2 vaut 3) et **%** le reste (7 % 2 vaut 1). Le reste sert à tester la parité (**n % 2 == 0**) ou la divisibilité.

## Les conditions
La **sélection** exécute un bloc selon la valeur d’un booléen. En Python, l’indentation délimite les blocs : **if x > 10:** puis **elif x > 5:** puis **else:**. Les branches sont examinées dans l’ordre et **une seule** est exécutée : la première dont la condition est vraie. Les conditions se combinent avec **and**, **or** et **not**. La comparaison d’égalité s’écrit **==**, à ne pas confondre avec l’affectation **=**.

## Les boucles
- **for i in range(n)** : répète le bloc pour i valant 0, 1, …, n−1, soit **n itérations**. **range(a, b)** va de a inclus à b **exclu**.
- **while condition** : teste la condition **avant** chaque tour ; si elle est fausse dès le départ, le bloc ne s’exécute jamais. On l’emploie quand le nombre de tours n’est pas connu à l’avance.

Une boucle **while** doit **terminer** : il faut qu’une variable de la condition évolue vers sa fausseté. Avec **i = 0** puis **while i != 10:** et **i = i + 3**, i prend les valeurs 0, 3, 6, 9, 12… sans jamais valoir 10 : la boucle est infinie.

## Raisonner sur une boucle
Pour prouver qu’une boucle est correcte, on cherche un **invariant** : une propriété vraie avant la boucle et conservée à chaque tour. À la sortie, invariant et condition d’arrêt donnent le résultat. Pour **s = s + i** dans une boucle sur i, l’invariant est « s contient la somme des valeurs déjà traitées ». La **trace d’exécution** (tableau des valeurs des variables à chaque tour) est l’outil de vérification à la main.

> Tout algorithme se lit comme une machine à états : les variables sont l’état, chaque instruction le fait évoluer.

!> L’erreur classique : écrire **range(1, n)** en croyant parcourir jusqu’à n inclus. La borne de droite est exclue : il faut **range(1, n + 1)**.

## Cas pratique
*Situation.* Calculer la somme des entiers de 1 à 20 qui sont multiples de 3 ou de 5.

*Analyse.* On initialise **s = 0**, puis on parcourt **for i in range(1, 21):** avec le test **if i % 3 == 0 or i % 5 == 0:** suivi de **s = s + i**. L’invariant : à la fin du tour i, s est la somme des multiples de 3 ou 5 inférieurs ou égaux à i. Les valeurs retenues sont 3, 5, 6, 9, 10, 12, 15, 18, 20.

*Conclusion.* 3 + 5 + 6 + 9 + 10 + 12 + 15 + 18 + 20 = **98**. Le bloc se répète 20 fois (une itération par valeur de i) ; remplacer 21 par 20 aurait oublié le multiple 20 et donné 78.`,
          },
          questions: [
            ['Après x = 5, puis x = x + 2, puis y = x * 2, que vaut y ?', ['10', '14', '12', '7'], 1, 'x vaut d’abord 7 après la deuxième instruction, puis y = 7 × 2 = 14.'],
            ['Combien de fois s’exécute le corps de for i in range(2, 7) ?', ['4', '6', '5', '7'], 2, 'range(2, 7) produit 2, 3, 4, 5, 6 : la borne 7 est exclue, soit 5 itérations.'],
            ['Que vaut s à la fin de : s = 0 ; for i in range(4): s = s + i ?', ['6', '10', '4', '3'], 0, 'i prend les valeurs 0, 1, 2, 3, et 0 + 1 + 2 + 3 = 6.'],
            ['Avec n = 20 puis while n > 3: n = n - 6, combien de tours la boucle fait-elle ?', ['2', '4', '3', '5'], 2, 'n passe de 20 à 14, 8, puis 2 : trois tours, puis 2 > 3 est faux.'],
            ['Que vaut 17 % 5 en Python ?', ['3', '2', '4', '3.4'], 1, '17 = 3 × 5 + 2, le reste de la division entière est 2.'],
            ['Que vaut 3 / 2 en Python 3 ?', ['1', '2', '1.5', 'Une erreur'], 2, 'L’opérateur / renvoie toujours un flottant ; la division entière s’écrit //.'],
            ['Pourquoi la boucle i = 0 ; while i != 10: i = i + 3 est-elle problématique ?', ['Elle ne s’exécute jamais', 'Elle ne se termine jamais car i saute la valeur 10', 'Elle s’arrête à i = 9', 'Elle provoque une erreur de syntaxe'], 1, 'i prend 0, 3, 6, 9, 12… et n’égale jamais 10 : la condition reste vraie indéfiniment.'],
            ['Pseudo-code : si x > 10 afficher A, sinon si x > 5 afficher B, sinon afficher C. Que s’affiche-t-il pour x = 12 ?', ['A', 'A puis B', 'B', 'C'], 0, 'La première condition est vraie : seule cette branche est exécutée, les suivantes sont ignorées.'],
            ['Que vaut p à la fin de : p = 1 ; for i in range(1, 4): p = p * i ?', ['3', '6', '4', '24'], 1, 'p vaut successivement 1, 2, 6 : c’est 3 !, la factorielle de 3.'],
            ['Que vaut l’expression (3 > 2) and (2 > 5) ?', ['True', 'False', '5', 'Une erreur'], 1, 'Le second terme est faux, donc la conjonction est fausse.'],
            ['Une boucle while peut s’exécuter zéro fois.', ['Vrai', 'Faux'], 0, 'La condition est testée avant le premier tour : si elle est fausse, le corps n’est jamais exécuté.'],
            ['Quel rôle joue un invariant de boucle ?', ['Il accélère la boucle', 'C’est une propriété vraie avant et après chaque tour, qui sert à prouver le résultat', 'Il remplace la condition d’arrêt', 'Il compte les itérations'], 1, 'L’invariant, combiné à la condition d’arrêt, permet de démontrer la correction de la boucle.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les tableaux et les algorithmes de tri simples',
          axe: 'Algorithmique — 1re année',
          lecon: {
            titre: 'Ranger, chercher, trier : le tableau et ses algorithmes de base',
            cours: `Un **tableau** est une suite d’éléments rangés côte à côte en mémoire et repérés par un **indice**. En Python, la structure qui joue ce rôle est la **liste**. Les indices commencent à **0** : pour une liste t de n éléments, le premier est **t[0]** et le dernier **t[n - 1]**, ou **t[-1]**. Accéder à **t[len(t)]** déclenche une erreur **IndexError** : l’indice est hors limites. L’accès à un élément par son indice coûte un temps constant.

## Parcours et recherches
Le **parcours** visite chaque élément une fois : **for x in t:** ou **for i in range(len(t)):**. Deux exemples classiques :
- **Maximum** : on pose **m = t[0]**, puis pour chaque x, **if x > m: m = x**. Sur [3, 9, 2], m devient 9. Le coût est de n − 1 comparaisons.
- **Recherche séquentielle** : on compare la valeur cherchée à chaque élément jusqu’à la trouver. Au pire n comparaisons.

La **recherche dichotomique** exige un tableau **trié**. On compare à l’élément du milieu et on garde la moitié qui peut contenir la valeur. Chaque comparaison divise l’intervalle par 2 : pour 1 000 éléments, une dizaine de comparaisons suffisent (2 puissance 10 vaut 1 024).

## Les tranches
**t[a:b]** renvoie les éléments d’indices a inclus à b exclu. Pour t = [4, 8, 15, 16, 23, 42], **t[1:4]** vaut [8, 15, 16].

## Les tris simples
Trier, c’est ranger les éléments par ordre croissant. Trois algorithmes élémentaires, tous en temps quadratique dans le pire cas :
| Tri | Principe | Comparaisons |
| Sélection | cherche le minimum du reste et l’échange avec la position courante | toujours n(n−1)/2 |
| Insertion | insère chaque élément à sa place dans la partie déjà triée | de n−1 (déjà trié) à n(n−1)/2 |
| À bulles | compare les voisins et les échange s’ils sont mal ordonnés | de l’ordre de n² |

**Tri par sélection.** Pour i de 0 à n − 2, on cherche l’indice du minimum de t[i:] et on l’échange avec t[i]. Il fait **au plus n − 1 échanges**, mais toujours n(n−1)/2 comparaisons, même sur un tableau déjà trié. L’invariant : à l’étape i, les i premiers éléments sont les i plus petits, dans l’ordre.

**Tri par insertion.** On traite les éléments de gauche à droite : l’élément courant glisse vers la gauche tant que son voisin est plus grand. Sur un tableau déjà trié, il ne fait que n − 1 comparaisons : c’est un tri en O(n) dans le meilleur cas. Partant de [7, 3, 5, 1], après insertion de 3 on a [3, 7, 5, 1], puis de 5, [3, 5, 7, 1].

**Tri à bulles.** Un passage compare les paires voisines et échange celles qui sont inversées : le plus grand élément « remonte » à la fin. Sur [5, 1, 4, 2], un passage donne [1, 4, 2, 5].

> Un tri est dit **en place** s’il n’utilise pas de tableau supplémentaire ; les trois précédents le sont. Python propose **sorted(t)** et **t.sort()**, bien plus rapides, mais comprendre les tris simples fonde l’analyse de la complexité.

!> L’erreur classique : parcourir avec **range(len(t) + 1)** et sortir du tableau. Le dernier indice valide est len(t) − 1.

## Cas pratique
*Situation.* Trier [5, 2, 9, 1] par sélection en notant les échanges.

*Analyse.* Étape 0 : le minimum de [5, 2, 9, 1] est 1, à l’indice 3 ; on l’échange avec t[0] : [1, 2, 9, 5]. Étape 1 : le minimum de [2, 9, 5] est 2, déjà en place. Étape 2 : le minimum de [9, 5] est 5, échangé avec 9 : [1, 2, 5, 9].

*Conclusion.* Le tableau est trié en 2 échanges réels et 3 + 2 + 1 = 6 comparaisons, soit n(n−1)/2 pour n = 4. Ce nombre de comparaisons est le même quel que soit le contenu : le tri par sélection ne profite jamais d’un tableau presque trié.`,
          },
          questions: [
            ['Pour t = [4, 8, 15, 16, 23, 42], que vaut t[2] ?', ['8', '15', '16', '4'], 1, 'Les indices commencent à 0 : t[0] = 4, t[1] = 8, t[2] = 15.'],
            ['Pour la même liste, que vaut t[-1] ?', ['4', '23', 'Une erreur', '42'], 3, 'L’indice négatif -1 désigne le dernier élément, ici 42.'],
            ['Pour la même liste, que renvoie t[1:4] ?', ['[8, 15, 16]', '[8, 15, 16, 23]', '[4, 8, 15]', '[15, 16, 23]'], 0, 'La tranche va de l’indice 1 inclus à 4 exclu : 8, 15 et 16.'],
            ['Combien de comparaisons le tri par sélection fait-il sur 10 éléments ?', ['10', '45', '100', '90'], 1, 'Il en fait toujours n(n−1)/2, soit 10 × 9 / 2 = 45.'],
            ['Combien de comparaisons fait le tri par insertion sur un tableau de n éléments déjà trié ?', ['n − 1', 'n(n−1)/2', '1', 'n²'], 0, 'Chaque élément n’est comparé qu’à son voisin de gauche, d’où n − 1 comparaisons : le meilleur cas est linéaire.'],
            ['Environ combien de comparaisons une recherche dichotomique demande-t-elle dans un tableau trié de 1 000 éléments ?', ['Environ 10', 'Environ 100', 'Environ 500', 'Environ 1 000'], 0, 'Chaque comparaison divise l’intervalle par 2, et 2 puissance 10 vaut 1 024.'],
            ['Que donne un premier passage du tri à bulles sur [5, 1, 4, 2] ?', ['[1, 2, 4, 5]', '[1, 4, 2, 5]', '[1, 5, 4, 2]', '[5, 1, 2, 4]'], 1, '5 échange avec 1, puis 4, puis 2 : le plus grand élément remonte à la fin, soit [1, 4, 2, 5].'],
            ['Dans le tri par insertion de [7, 3, 5, 1], quel est l’état après avoir inséré le 5 ?', ['[3, 7, 5, 1]', '[3, 5, 7, 1]', '[1, 3, 5, 7]', '[5, 3, 7, 1]'], 1, 'Les trois premiers éléments sont triés (3, 5, 7), le 1 reste à insérer.'],
            ['Que vaut m à la fin de : m = t[0] ; for x in t: if x > m: m = x, avec t = [3, 9, 2] ?', ['3', '2', '9', '14'], 2, 'Le code calcule le maximum de la liste, ici 9.'],
            ['Quelle erreur provoque t[len(t)] sur une liste non vide ?', ['TypeError', 'IndexError', 'ValueError', 'Aucune, il renvoie le dernier élément'], 1, 'Le dernier indice valide est len(t) − 1 : au-delà, Python lève IndexError.'],
            ['La recherche dichotomique exige un tableau trié.', ['Vrai', 'Faux'], 0, 'Elle suppose l’ordre pour éliminer une moitié du tableau à chaque comparaison.'],
            ['Combien d’échanges au plus le tri par sélection fait-il sur 8 éléments ?', ['28', '7', '8', '64'], 1, 'Il fait au plus un échange par étape et il y a n − 1 = 7 étapes.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La récursivité',
          axe: 'Algorithmique — 1re année',
          lecon: {
            titre: 'Une fonction qui s’appelle elle-même',
            cours: `Une fonction est **récursive** quand elle s’appelle elle-même. Cette idée, naturelle en mathématiques (une suite définie par récurrence), donne des algorithmes très concis. Une définition récursive correcte comporte toujours deux éléments :
- un **cas de base**, traité directement, sans appel récursif ;
- un **cas récursif**, où l’on se ramène à un problème **strictement plus petit**, qui se rapproche du cas de base.

## Un premier exemple : la factorielle
n! = n × (n − 1) × … × 1, avec 0! = 1. En Python : **def fact(n):** puis **if n == 0: return 1** puis une ligne de retour qui multiplie n par fact(n - 1). Pour fact(4), les appels s’empilent : fact(4) attend fact(3), qui attend fact(2), puis fact(1), puis fact(0), qui renvoie 1. Les résultats remontent : 1, 1, 2, 6, 24. Donc fact(4) vaut 24.

## La pile d’appels
Chaque appel en cours occupe un espace de mémoire (un **cadre**) dans la **pile d’appels**. Le dernier appel empilé est le premier à se terminer (ordre LIFO : dernier entré, premier sorti). Sans cas de base, les appels s’empilent sans fin jusqu’à une erreur : en Python, **RecursionError**, car la profondeur est limitée, par défaut à environ 1 000 appels. Ainsi fact(5000) échoue sans réglage particulier.

## Récursif ou itératif
Toute fonction récursive peut s’écrire avec une boucle (au besoin avec une pile explicite), et réciproquement. La version récursive est souvent plus lisible ; la version itérative évite la limite de profondeur et le coût des appels.

## Quelques cas à connaître
- **Somme** : somme(n) = n + somme(n − 1), avec somme(0) = 0. Pour n = 4 : 4 + 3 + 2 + 1 + 0 = 10.
- **Puissance rapide** : x puissance n vaut (x puissance n/2) au carré si n est pair, et x fois x puissance n−1 sinon. On calcule 3 puissance 8 par 3², 9², 81² soit 6 561, en 3 élévations au carré plutôt que 7 multiplications.
- **Suite de Fibonacci** : fib(0) = 0, fib(1) = 1, fib(n) = fib(n−1) + fib(n−2). On obtient 0, 1, 1, 2, 3, 5, 8 : fib(6) vaut 8. La version naïve **recalcule** les mêmes valeurs : fib(4) provoque 9 appels au total, et le nombre d’appels croît de façon **exponentielle**. Mémoriser les résultats déjà calculés (ou écrire une boucle) ramène le coût à linéaire.
- **Tours de Hanoï** : déplacer n disques demande **2 puissance n moins 1** déplacements. Pour 4 disques : 15. La solution tient en trois étapes récursives : déplacer n − 1 disques vers la tige intermédiaire, déplacer le grand disque, redéplacer les n − 1 disques par-dessus.

> Pour concevoir une fonction récursive, on suppose que l’appel sur le problème plus petit fonctionne, et l’on se demande seulement comment en déduire la réponse au problème courant.

!> L’erreur classique : un appel récursif qui ne rapproche pas du cas de base (par exemple **fact(n)** rappelé avec n au lieu de n − 1), ou un cas de base oublié. Dans les deux cas : récursion infinie.

## Cas pratique
*Situation.* L’algorithme d’Euclide calcule le plus grand diviseur commun de deux entiers : **pgcd(a, b)** vaut a si b est nul, et sinon **pgcd(b, a % b)**. Calculer pgcd(48, 18).

*Analyse.* pgcd(48, 18) devient pgcd(18, 12) car 48 % 18 = 12. Puis pgcd(12, 6) car 18 % 12 = 6. Puis pgcd(6, 0) car 12 % 6 = 0 : cas de base, le résultat est 6. Le second argument décroît strictement à chaque appel, ce qui garantit l’arrêt.

*Conclusion.* pgcd(48, 18) = **6**, en trois appels récursifs. Le cas de base (b nul) et la décroissance de b sont exactement les deux conditions d’une récursion correcte.`,
          },
          questions: [
            ['Que vaut fact(4) avec fact(0) = 1 et fact(n) = n × fact(n − 1) ?', ['10', '16', '24', '120'], 2, '4 × 3 × 2 × 1 = 24.'],
            ['Que se passe-t-il si une fonction récursive n’a pas de cas de base ?', ['Elle renvoie 0', 'Les appels s’empilent jusqu’à une erreur de dépassement de la pile', 'Elle s’exécute une seule fois', 'Python ajoute un cas de base'], 1, 'Sans cas de base, la récursion ne s’arrête jamais : Python lève RecursionError.'],
            ['Soit f(0) = 1 et f(n) = f(n − 1) + 2. Que vaut f(3) ?', ['5', '7', '6', '9'], 1, 'f(1) = 3, f(2) = 5, f(3) = 7.'],
            ['Avec fib(0) = 0, fib(1) = 1 et fib(n) = fib(n−1) + fib(n−2), que vaut fib(6) ?', ['8', '13', '5', '11'], 0, 'La suite est 0, 1, 1, 2, 3, 5, 8 : fib(6) = 8.'],
            ['Combien de déplacements faut-il au minimum pour 4 disques aux tours de Hanoï ?', ['8', '16', '15', '31'], 2, '2 puissance 4 moins 1 = 15.'],
            ['Que vaut pgcd(84, 36) avec pgcd(a, 0) = a et pgcd(a, b) = pgcd(b, a % b) ?', ['6', '12', '36', '4'], 1, 'pgcd(84, 36) → pgcd(36, 12) → pgcd(12, 0) = 12.'],
            ['Soit def f(n): if n == 0: return 0, sinon return n + f(n - 1). Que vaut f(4) ?', ['4', '24', '10', '6'], 2, 'f(4) = 4 + 3 + 2 + 1 + 0 = 10.'],
            ['Combien d’appels de fib (le premier compris) fait fib(4) dans la version naïve ?', ['5', '9', '4', '16'], 1, 'Le nombre d’appels vaut 1, 1, 3, 5, 9 pour n de 0 à 4 : fib(4) en fait 9.'],
            ['Pourquoi fact(5000) échoue-t-elle en Python par défaut ?', ['Le résultat est trop grand pour un entier', 'La limite de profondeur de récursion (environ 1 000) est dépassée', 'Python interdit la récursivité', 'La factorielle n’est pas définie pour 5000'], 1, 'Les entiers Python sont illimités, mais la pile d’appels est bornée : RecursionError.'],
            ['Toute fonction récursive peut être réécrite sans récursivité.', ['Vrai', 'Faux'], 0, 'Une boucle, au besoin avec une pile explicite, simule les appels.'],
            ['Dans f(n) = n + f(n − 1), quel appel se termine en premier ?', ['f(n)', 'f(n − 1)', 'f(0), le cas de base', 'Tous en même temps'], 2, 'La pile fonctionne en dernier entré, premier sorti : l’appel le plus profond, le cas de base, se termine d’abord.'],
            ['Quelle est la croissance du nombre d’appels de la version naïve de fib(n) ?', ['Linéaire', 'Logarithmique', 'Exponentielle', 'Constante'], 2, 'Les mêmes sous-problèmes sont recalculés de nombreuses fois : le nombre d’appels croît exponentiellement.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La complexité : la notation O',
          axe: 'Algorithmique — 1re année',
          lecon: {
            titre: 'Mesurer le coût d’un algorithme',
            cours: `Pour comparer deux algorithmes, on ne chronomètre pas des programmes (le résultat dépend de la machine) : on compte les **opérations élémentaires** (comparaison, affectation, opération arithmétique) en fonction de la **taille n des données**. C’est la **complexité en temps**. On étudie de même la **complexité en espace** : la mémoire utilisée.

## La notation O
On dit que **f(n) = O(g(n))** s’il existe une constante c > 0 et un rang n0 tels que, pour tout n supérieur ou égal à n0, f(n) est inférieur ou égal à c × g(n). Autrement dit g majore f, à une constante près, pour les grandes valeurs de n. Deux règles pratiques :
- les **constantes** multiplicatives sont ignorées : O(2n) = O(n) ;
- seul le **terme dominant** compte : 3n² + 5n + 2 = O(n²).

## Les classes usuelles
| Classe | Nom | Exemple |
| O(1) | constant | accès t[i] à un tableau |
| O(log n) | logarithmique | recherche dichotomique |
| O(n) | linéaire | maximum, recherche séquentielle |
| O(n log n) | quasi-linéaire | bons tris (tri fusion) |
| O(n²) | quadratique | tris par sélection, insertion, à bulles |
| O(2 puissance n) | exponentiel | Fibonacci récursif naïf, Hanoï |

L’ordre de croissance est O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2 puissance n). Le logarithme est ici en base 2 : log2(1 024) = 10, car 2 puissance 10 = 1 024.

## Comment compter
- Une suite d’instructions : on **additionne** les coûts ; le plus grand l’emporte. Une boucle en O(n) suivie d’une boucle imbriquée en O(n²) donne O(n²).
- Une boucle de n tours dont le corps coûte O(1) : O(n).
- Deux boucles **imbriquées** de n tours chacune : n × n = O(n²).
- Une boucle interne qui va de 0 à i−1 dans une boucle externe sur i : 0 + 1 + … + (n−1) = n(n−1)/2 tours, soit O(n²). Pour n = 5, 10 tours.
- Une boucle qui **divise** la variable par 2 à chaque tour (**while n > 1: n = n // 2**) fait environ log2(n) tours : O(log n).

## Meilleur, pire et moyen cas
Le coût dépend parfois des données. La recherche séquentielle coûte 1 comparaison dans le **meilleur cas** (valeur en première position) et n dans le **pire cas**. Le tri par insertion est en O(n) sur un tableau trié, mais en O(n²) dans le pire cas (tableau trié à l’envers). Sauf mention contraire, la complexité annoncée est celle du **pire cas**.

## Ce que cela change en pratique
Si le temps croît comme n², multiplier la taille des données par 10 multiplie le temps par 100. Avec un algorithme en 2 puissance n, ajouter une seule donnée double le temps : au-delà de quelques dizaines d’éléments, il devient inutilisable.
| n | log2(n) | n log2(n) | n² |
| 1 000 | environ 10 | environ 10 000 | 1 000 000 |
| 1 000 000 | environ 20 | environ 20 000 000 | 1 000 milliards |

> Le O décrit un comportement asymptotique : un algorithme O(n²) peut battre un O(n log n) sur de très petites entrées, mais jamais sur de grandes.

!> L’erreur classique : croire qu’un O(n) est toujours plus rapide qu’un O(n²) pour toute valeur de n, ou compter les constantes dans la notation O. La notation compare des croissances, pas des durées exactes.

## Cas pratique
*Situation.* Une fonction contient d’abord **for i in range(n): s = s + i**, puis **for i in range(n): for j in range(n): c = c + 1**. Quelle est sa complexité, et que devient le temps si n passe de 1 000 à 10 000 ?

*Analyse.* La première boucle fait n opérations ; la seconde, imbriquée, fait n × n = n². Le total est n + n², dont le terme dominant est n². La complexité est **O(n²)**.

*Conclusion.* Multiplier n par 10 multiplie le temps par environ 100 : si n = 1 000 demande 1 seconde, n = 10 000 en demandera environ 100. Pour réduire ce coût, il faut changer d’algorithme, pas seulement optimiser les détails.`,
          },
          questions: [
            ['Quelle est la complexité de 3n² + 5n + 2 ?', ['O(n)', 'O(n²)', 'O(n³)', 'O(1)'], 1, 'Le terme dominant est n², les constantes sont ignorées.'],
            ['Quelle est la complexité de for i in range(n): for j in range(n): c = c + 1 ?', ['O(n)', 'O(2n)', 'O(log n)', 'O(n²)'], 3, 'Le corps s’exécute n × n fois.'],
            ['Quelle est la complexité de while n > 1: n = n // 2 ?', ['O(log n)', 'O(n)', 'O(1)', 'O(n²)'], 0, 'n est divisé par 2 à chaque tour : il y a environ log2(n) tours.'],
            ['Combien vaut log2(1 024) ?', ['8', '10', '12', '512'], 1, '2 puissance 10 = 1 024, donc log2(1 024) = 10.'],
            ['Combien d’itérations du corps fait for i in range(5): for j in range(i) ?', ['25', '15', '10', '20'], 2, '0 + 1 + 2 + 3 + 4 = 10, soit n(n−1)/2 pour n = 5.'],
            ['Quelle est la complexité du tri par insertion dans le pire cas ?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'], 3, 'Dans le pire cas (tableau trié à l’envers), chaque élément traverse toute la partie triée.'],
            ['Un algorithme en O(n²) met 1 s pour n = 1 000. Environ combien de temps pour n = 10 000 ?', ['10 s', '100 s', '1 000 s', '2 s'], 1, 'Multiplier n par 10 multiplie le temps par 10², soit 100.'],
            ['Quelle est la complexité de l’accès t[i] à un élément d’une liste Python ?', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 0, 'L’accès par indice se fait en temps constant.'],
            ['Une boucle en O(n) suivie d’une double boucle en O(n²) a une complexité de…', ['O(n)', 'O(n³)', 'O(n²)', 'O(n + n²) distincte de O(n²)'], 2, 'On additionne les coûts et le terme dominant l’emporte : O(n²).'],
            ['O(2n) et O(n) désignent la même classe de complexité.', ['Vrai', 'Faux'], 0, 'Les constantes multiplicatives sont absorbées par la constante c de la définition.'],
            ['Laquelle de ces classes croît le plus vite ?', ['O(n³)', 'O(n log n)', 'O(2 puissance n)', 'O(n²)'], 2, 'Une exponentielle dépasse tout polynôme pour n assez grand.'],
            ['Que désigne la complexité « dans le pire cas » ?', ['Le temps moyen sur toutes les entrées', 'Le coût maximal sur les entrées de taille n', 'Le coût sur une machine lente', 'Le temps de la plus petite entrée'], 1, 'Elle donne une borne garantie : l’algorithme ne coûtera jamais plus.'],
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
