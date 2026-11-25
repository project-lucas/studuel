// MATHÉMATIQUES POUR L’INFORMATIQUE — L2 INFO (licence d’informatique, 2e année).
// Matière `info-maths-discretes`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-maths-discretes',
  nom: 'Mathématiques pour l’informatique',

  titreMigration: 'MATHÉMATIQUES POUR L’INFORMATIQUE L2 INFO — ARITHMÉTIQUE MODULAIRE, ALGÈBRE LINÉAIRE, PROBABILITÉS DISCRÈTES, THÉORIE DES GRAPHES (4 chapitres)',

  motif: `Contenu de la matière info-maths-discretes de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : l’arithmétique modulaire ; l’algèbre linéaire (matrices et systèmes) ; les
probabilités discrètes ; la théorie des graphes. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’arithmétique modulaire',
          axe: 'Mathématiques pour l’informatique — 2e année',
          lecon: {
            titre: 'Congruences, inverses modulaires et théorème des restes chinois',
            cours: `L’arithmétique modulaire calcule avec des **restes de divisions euclidiennes**. Elle est au cœur des fonctions de hachage, des générateurs pseudo-aléatoires et de la cryptographie.

## Congruences
Pour un entier n ≥ 2, on dit que a est **congru** à b modulo n, et l’on écrit a ≡ b (mod n), si n divise a − b, c’est-à-dire si a et b ont le même reste dans la division par n. La congruence est compatible avec l’addition et la multiplication : si a ≡ b et c ≡ d (mod n), alors a + c ≡ b + d et a × c ≡ b × d. On peut donc réduire les nombres modulo n à chaque étape d’un calcul. En revanche, on ne simplifie pas librement : 2 × 1 ≡ 2 × 4 (mod 6), puisque 2 et 8 diffèrent de 6, mais 1 et 4 ne sont pas congrus modulo 6. La simplification par un facteur n’est licite que s’il est premier avec le module.

L’ensemble des classes de congruence est noté **ℤ/nℤ** et possède n éléments, 0, 1, …, n − 1.

## PGCD, algorithme d’Euclide et identité de Bézout
Le **PGCD** de a et b se calcule par divisions successives : pgcd(a, b) = pgcd(b, a mod b), jusqu’à un reste nul. Le dernier reste non nul est le PGCD. L’**identité de Bézout** affirme qu’il existe des entiers u et v tels que **a u + b v = pgcd(a, b)**. L’**algorithme d’Euclide étendu** les calcule en remontant les divisions.

## Inverse modulaire
Un élément a de ℤ/nℤ est **inversible** si et seulement si **pgcd(a, n) = 1**. Son inverse est l’unique classe x telle que a x ≡ 1 (mod n) ; on l’obtient par Bézout : si a u + n v = 1, alors u est l’inverse de a. Ainsi ℤ/nℤ est un **corps** exactement lorsque n est premier. Lorsque d = pgcd(a, n) > 1, l’équation a x ≡ b (mod n) a des solutions si et seulement si d divise b ; elle en a alors d modulo n.

## Indicatrice d’Euler et théorème de Fermat
L’**indicatrice d’Euler** φ(n) compte les entiers de 1 à n premiers avec n. Pour p premier, φ(p) = p − 1 ; pour des entiers premiers entre eux, φ(m n) = φ(m) φ(n). Le **petit théorème de Fermat** dit que, si p est premier et ne divise pas a, alors **a puissance (p − 1) ≡ 1 (mod p)**. Sa généralisation, le **théorème d’Euler**, affirme que a puissance φ(n) ≡ 1 (mod n) dès que pgcd(a, n) = 1. Ils permettent de réduire les exposants : on calcule a puissance k modulo n en réduisant k modulo φ(n).

## Théorème des restes chinois
Si m et n sont **premiers entre eux**, le système x ≡ a (mod m), x ≡ b (mod n) possède une solution, **unique modulo m n**. On la construit avec l’inverse de m modulo n : x = a + m × t, où t ≡ (b − a) × m⁻¹ (mod n).

| Notion | Condition ou formule |
| a inversible modulo n | pgcd(a, n) = 1 |
| Nombre d’inversibles de ℤ/nℤ | φ(n) |
| Fermat | a puissance (p − 1) ≡ 1 (mod p), p premier ne divisant pas a |
| Restes chinois | modules premiers entre eux, solution unique modulo le produit |

> Calculer modulo n, c’est travailler dans un ensemble fini où l’on garde l’addition et la multiplication, mais où la division n’existe que pour les éléments premiers avec n.

!> L’erreur classique : chercher l’inverse d’un nombre qui n’est pas premier avec le module. Modulo 12, ni 4 ni 6 n’ont d’inverse.

## Cas pratique
*Situation.* Résoudre 7 x ≡ 3 (mod 26).

*Analyse.* On cherche d’abord l’inverse de 7 modulo 26. Euclide : 26 = 3 × 7 + 5 ; 7 = 1 × 5 + 2 ; 5 = 2 × 2 + 1. Le PGCD vaut 1, donc 7 est inversible. On remonte : 1 = 5 − 2 × 2 = 5 − 2 × (7 − 5) = 3 × 5 − 2 × 7 = 3 × (26 − 3 × 7) − 2 × 7 = 3 × 26 − 11 × 7. Donc −11 × 7 ≡ 1 (mod 26), et l’inverse de 7 est −11, soit 15 modulo 26 (vérification : 7 × 15 = 105 = 4 × 26 + 1).

*Conclusion.* On multiplie les deux membres par 15 : x ≡ 15 × 3 = 45 ≡ 19 (mod 26). Contrôle : 7 × 19 = 133 = 5 × 26 + 3. La solution est **x ≡ 19 (mod 26)**, unique modulo 26.`,
          },
          questions: [
            ['Quel est le reste de 123 dans la division par 7 ?', ['4', '3', '5', '6'], 0, 'Comme 7 × 17 = 119, on a 123 = 17 × 7 + 4.'],
            ['Que vaut pgcd(84, 36) ?', ['6', '12', '4', '18'], 1, '84 = 2 × 36 + 12, puis 36 = 3 × 12 : le dernier reste non nul est 12.'],
            ['Parmi 4, 5, 6 et 9, quel élément est inversible modulo 12 ?', ['4', '6', '9', '5'], 3, 'Seul 5 est premier avec 12 : pgcd(5, 12) = 1, alors que 4, 6 et 9 ont un diviseur commun avec 12.'],
            ['Quel est l’inverse de 3 modulo 11 ?', ['4', '5', '7', '8'], 0, '3 × 4 = 12 ≡ 1 (mod 11).'],
            ['Que vaut φ(15), l’indicatrice d’Euler de 15 ?', ['14', '8', '15', '4'], 1, 'φ(15) = φ(3) × φ(5) = 2 × 4 = 8.'],
            ['Que vaut 2 puissance 100 modulo 11 ?', ['2', '1', '10', '0'], 1, 'D’après Fermat, 2 puissance 10 ≡ 1 (mod 11) ; or 100 = 10 × 10, donc 2 puissance 100 ≡ 1.'],
            ['Quel est le dernier chiffre de 7 puissance 2023 ?', ['1', '7', '9', '3'], 3, 'Les derniers chiffres des puissances de 7 cyclent : 7, 9, 3, 1. Comme 2023 = 4 × 505 + 3, on obtient le troisième terme, 3.'],
            ['Quelle valeur de x vérifie à la fois x ≡ 2 (mod 3) et x ≡ 3 (mod 5), entre 0 et 14 ?', ['5', '8', '13', '2'], 1, '8 = 2 × 3 + 2 et 8 = 1 × 5 + 3. La solution est unique modulo 15.'],
            ['Combien de solutions modulo 6 l’équation 4 x ≡ 2 (mod 6) possède-t-elle ?', ['0', '1', '2', '6'], 2, 'pgcd(4, 6) = 2 divise 2 : il y a 2 solutions modulo 6, x = 2 et x = 5.'],
            ['L’équation 6 x ≡ 1 (mod 9) admet au moins une solution.', ['Vrai', 'Faux'], 1, 'pgcd(6, 9) = 3 ne divise pas 1 : 6 n’est pas inversible modulo 9.'],
            ['Dans quel cas ℤ/nℤ est-il un corps ?', ['Lorsque n est pair', 'Lorsque n est premier', 'Pour tout n ≥ 2', 'Lorsque n est un carré'], 1, 'Tous les éléments non nuls sont inversibles si et seulement si n est premier.'],
            ['Quel couple (u, v) vérifie l’identité de Bézout 3 u + 5 v = 1 ?', ['(2, −1)', '(1, −1)', '(−1, 1)', '(2, 1)'], 0, '3 × 2 + 5 × (−1) = 6 − 5 = 1.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’algèbre linéaire : matrices et systèmes',
          axe: 'Mathématiques pour l’informatique — 2e année',
          lecon: {
            titre: 'Calcul matriciel, déterminant, rang et méthode du pivot de Gauss',
            cours: `L’algèbre linéaire étudie les systèmes d’équations du premier degré et leur représentation par des matrices. Elle sert en graphisme, en apprentissage automatique, en résolution numérique et en théorie des graphes.

## Matrices et opérations
Une matrice de taille m × n a m lignes et n colonnes. On additionne deux matrices de même taille terme à terme. Le **produit** A B n’existe que si le nombre de colonnes de A égale le nombre de lignes de B ; si A est de taille m × p et B de taille p × n, alors A B est de taille **m × n**, et son coefficient (i, j) est la somme des produits des termes de la ligne i de A par ceux de la colonne j de B. Le produit est **associatif** mais **non commutatif** : en général A B ≠ B A. La **transposée** Aᵀ échange lignes et colonnes, et (A B)ᵀ = Bᵀ Aᵀ (l’ordre s’inverse).

La **matrice identité** I vérifie A I = I A = A. Une matrice carrée A est **inversible** s’il existe A⁻¹ avec A A⁻¹ = A⁻¹ A = I ; alors (A B)⁻¹ = B⁻¹ A⁻¹.

## Déterminant
Le **déterminant** d’une matrice carrée est un nombre qui caractérise l’inversibilité : **A est inversible si et seulement si det A ≠ 0**. Pour une matrice 2 × 2 de coefficients a, b (première ligne) et c, d (seconde ligne), det = a d − b c. Pour une matrice triangulaire, c’est le **produit des coefficients diagonaux**. On a **det(A B) = det A × det B** et det(Aᵀ) = det A. Échanger deux lignes change le signe du déterminant ; ajouter à une ligne un multiple d’une autre ne le change pas.

## Systèmes linéaires et pivot de Gauss
Un système de m équations à n inconnues s’écrit A x = b. La **méthode du pivot de Gauss** le résout par des opérations élémentaires sur les lignes, qui ne changent pas l’ensemble des solutions : échanger deux lignes, multiplier une ligne par un réel non nul, **ajouter à une ligne un multiple d’une autre**. On obtient un système **échelonné** que l’on résout de bas en haut (remontée). Le coût de l’élimination est en O(n³) pour n équations et n inconnues.

## Rang et nature des solutions
Le **rang** d’une matrice est le nombre de pivots non nuls après échelonnement, c’est aussi la dimension de l’espace engendré par ses colonnes. Pour un système compatible à n inconnues et de rang r :

| Situation | Conséquence |
| r = n | solution unique |
| r < n | une infinité de solutions, avec **n − r paramètres libres** |
| rang de la matrice augmentée > rang de A | aucune solution (système incompatible) |

Un système **homogène** (A x = 0) admet toujours la solution nulle. Une matrice carrée n × n est inversible si et seulement si son rang vaut n, ce qui équivaut à det ≠ 0 et à l’unicité de la solution de A x = b pour tout b.

> Le pivot de Gauss ramène un problème global à une suite d’opérations locales sur les lignes : c’est l’algorithme de référence pour résoudre, inverser ou calculer un rang.

!> L’erreur classique : écrire A B = B A. Même quand les deux produits existent, ils diffèrent le plus souvent.

## Cas pratique
*Situation.* Résoudre le système x + y + z = 6 ; 2x − y + z = 3 ; x + 2y − z = 2.

*Analyse.* On prend la première ligne comme pivot. On remplace L2 par L2 − 2 L1 : −3y − z = −9. On remplace L3 par L3 − L1 : y − 2z = −4. De la dernière équation, y = 2z − 4. En reportant dans −3y − z = −9, on obtient −3(2z − 4) − z = −9, soit −7z + 12 = −9, donc z = 3. Alors y = 2 × 3 − 4 = 2 et, par la première ligne, x = 6 − 2 − 3 = 1.

*Conclusion.* La solution est **(x, y, z) = (1, 2, 3)**. Elle est unique : trois pivots non nuls, donc rang 3 = nombre d’inconnues, et le déterminant de la matrice du système est non nul. Vérification de la deuxième équation : 2 − 2 + 3 = 3.`,
          },
          questions: [
            ['A est de taille 2 × 3 et B de taille 3 × 4. Quelle est la taille de A B ?', ['3 × 3', '2 × 4', '4 × 2', 'Le produit n’existe pas'], 1, 'Le nombre de colonnes de A (3) égale le nombre de lignes de B (3) ; le résultat a 2 lignes et 4 colonnes.'],
            ['Soit A de lignes (1 2) et (3 4), et B de lignes (0 1) et (1 0). Quelles sont les lignes de A B ?', ['(2 1) et (4 3)', '(3 4) et (1 2)', '(0 2) et (3 0)', '(1 2) et (3 4)'], 0, 'Multiplier à droite par B échange les colonnes de A : la première ligne devient (2 1), la seconde (4 3).'],
            ['Quel est le déterminant de la matrice de lignes (2 3) et (1 4) ?', ['11', '5', '8', '−5'], 1, 'det = 2 × 4 − 3 × 1 = 5.'],
            ['Une matrice carrée est inversible si et seulement si…', ['son déterminant est nul', 'son déterminant est non nul', 'tous ses coefficients sont non nuls', 'elle est symétrique'], 1, 'L’inversibilité équivaut à det ≠ 0, ou encore à un rang égal à la taille.'],
            ['Quel est le rang de la matrice de lignes (1 2) et (2 4) ?', ['0', '1', '2', '4'], 1, 'La seconde ligne vaut deux fois la première : un seul pivot, rang 1.'],
            ['Un système compatible a 4 inconnues et sa matrice est de rang 2. Combien de paramètres libres ?', ['2', '4', '0', '6'], 0, 'Le nombre de paramètres libres vaut n − r = 4 − 2 = 2.'],
            ['Quelle égalité est vraie pour des matrices A et B dont le produit existe ?', ['(A B)ᵀ = Aᵀ Bᵀ', '(A B)ᵀ = Bᵀ Aᵀ', '(A B)ᵀ = A Bᵀ', '(A B)ᵀ = Bᵀ A'], 1, 'La transposition inverse l’ordre des facteurs.'],
            ['Si det A = 2 et det B = 3, que vaut det(A B) ?', ['5', '6', '1', '23'], 1, 'Le déterminant est multiplicatif : det(A B) = det A × det B = 6.'],
            ['Pour deux matrices carrées de même taille, l’égalité A B = B A est toujours vraie.', ['Vrai', 'Faux'], 1, 'Le produit matriciel n’est pas commutatif en général.'],
            ['Laquelle de ces opérations sur les lignes est interdite dans la méthode du pivot de Gauss ?', ['Échanger deux lignes', 'Ajouter à une ligne un multiple d’une autre', 'Multiplier une ligne par 0', 'Multiplier une ligne par 3'], 2, 'Multiplier par 0 détruit une équation et change l’ensemble des solutions ; seul un facteur non nul est autorisé.'],
            ['Que dire du système x + y = 1 et x + y = 2 ?', ['Il admet une infinité de solutions', 'Il admet une solution unique', 'Il est incompatible', 'Il admet exactement deux solutions'], 2, 'Une même somme ne peut valoir à la fois 1 et 2 : aucune solution.'],
            ['Quel est le déterminant d’une matrice triangulaire 3 × 3 de diagonale 2, 3 et 4 ?', ['9', '24', '12', '0'], 1, 'Le déterminant d’une matrice triangulaire est le produit des coefficients diagonaux : 2 × 3 × 4 = 24.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les probabilités discrètes',
          axe: 'Mathématiques pour l’informatique — 2e année',
          lecon: {
            titre: 'Probabilités conditionnelles, variables aléatoires et lois usuelles',
            cours: `Les **probabilités discrètes** modélisent des expériences aux issues en nombre fini ou dénombrable : lancers de dés, tirages, pannes, messages perdus. Elles servent à analyser les algorithmes randomisés, la fiabilité et les tables de hachage.

## Espace probabilisé
Un **univers** Ω est l’ensemble des issues possibles ; un **événement** est une partie de Ω. Une **probabilité** P associe à chaque événement un nombre entre 0 et 1, avec P(Ω) = 1 et P(A ∪ B) = P(A) + P(B) pour des événements **incompatibles** (disjoints). On en déduit **P(A ∪ B) = P(A) + P(B) − P(A ∩ B)** et P(non A) = 1 − P(A). En situation d’**équiprobabilité**, P(A) = nombre de cas favorables / nombre de cas possibles.

## Probabilité conditionnelle et indépendance
Si P(B) > 0, la probabilité de A **sachant** B est **P(A | B) = P(A ∩ B) / P(B)**. La **formule des probabilités totales** : si B₁, …, Bₖ forment une partition de Ω, alors P(A) = somme des P(A | Bᵢ) × P(Bᵢ). La **formule de Bayes** renverse le conditionnement : **P(B | A) = P(A | B) × P(B) / P(A)**. Deux événements sont **indépendants** si **P(A ∩ B) = P(A) × P(B)**, ce qui équivaut, quand P(B) > 0, à P(A | B) = P(A). Deux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants : savoir que l’un est réalisé garantit que l’autre ne l’est pas.

## Variables aléatoires
Une **variable aléatoire** X associe un nombre à chaque issue. Sa **loi** donne les valeurs prises et leurs probabilités. L’**espérance** est E(X) = somme de x × P(X = x) ; elle est **linéaire** : E(a X + b) = a E(X) + b, et E(X + Y) = E(X) + E(Y), même sans indépendance. La **variance** V(X) = E(X²) − E(X)² mesure la dispersion ; V(a X + b) = a² V(X), et V(X + Y) = V(X) + V(Y) si X et Y sont **indépendantes**. L’**écart type** est la racine carrée de la variance.

## Lois usuelles
| Loi | Situation | P(X = k) | Espérance | Variance |
| Bernoulli B(p) | une épreuve, succès avec probabilité p | k = 1 : p ; k = 0 : 1 − p | p | p (1 − p) |
| Binomiale B(n, p) | nombre de succès en n épreuves indépendantes | C(n, k) p puissance k (1 − p) puissance (n − k) | n p | n p (1 − p) |
| Uniforme sur {1, …, n} | n issues équiprobables | 1 / n | (n + 1) / 2 | (n² − 1) / 12 |
| Géométrique G(p) | rang du premier succès | (1 − p) puissance (k − 1) × p | 1 / p | (1 − p) / p² |

Ici C(n, k) désigne le nombre de façons de choisir k éléments parmi n, égal à n! / (k! (n − k)!).

> Conditionner, c’est restreindre l’univers à ce que l’on sait : les probabilités se recalculent alors sur ce nouvel univers.

!> L’erreur classique : confondre P(A | B) et P(B | A). Un test fiable à 95 % ne signifie pas qu’un test positif donne 95 % de chances d’être malade.

## Cas pratique
*Situation.* Une maladie touche 1 % d’une population. Un test est positif pour 95 % des malades et, à tort, pour 5 % des personnes saines. Quelle est la probabilité d’être malade sachant que le test est positif ?

*Analyse.* Notons M « malade » et T « test positif ». On a P(M) = 0,01, P(T | M) = 0,95 et P(T | non M) = 0,05. Probabilités totales : P(T) = 0,95 × 0,01 + 0,05 × 0,99 = 0,0095 + 0,0495 = 0,059. Bayes : P(M | T) = 0,0095 / 0,059.

*Conclusion.* P(M | T) ≈ **0,16**, soit environ 16 %. Bien que le test soit fiable, la maladie est rare : parmi les positifs, la grande majorité sont des faux positifs. Ce résultat contre-intuitif vient du fait que P(T | M) et P(M | T) sont deux quantités différentes, reliées par la prévalence.`,
          },
          questions: [
            ['On lance deux dés équilibrés. Quelle est la probabilité que la somme vaille 7 ?', ['1/12', '1/6', '1/9', '7/36'], 1, 'Six couples sur 36 donnent 7 : (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Donc 6/36 = 1/6.'],
            ['On a P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2. Que vaut P(A ∪ B) ?', ['0,9', '0,7', '0,3', '0,1'], 1, 'P(A ∪ B) = 0,5 + 0,4 − 0,2 = 0,7.'],
            ['On a P(A ∩ B) = 0,12 et P(B) = 0,4. Que vaut P(A | B) ?', ['0,3', '0,048', '0,52', '3,33'], 0, 'P(A | B) = 0,12 / 0,4 = 0,3.'],
            ['Si A et B sont indépendants avec P(A) = 0,5 et P(B) = 0,4, que vaut P(A ∩ B) ?', ['0,9', '0,2', '0,1', '0,45'], 1, 'L’indépendance donne P(A ∩ B) = P(A) × P(B) = 0,2.'],
            ['Quelle est l’espérance du résultat d’un dé équilibré à six faces ?', ['3', '3,5', '4', '21'], 1, '(1 + 2 + 3 + 4 + 5 + 6) / 6 = 21 / 6 = 3,5.'],
            ['Quelle est l’espérance d’une variable de loi binomiale B(10 ; 0,3) ?', ['3', '7', '0,3', '10'], 0, 'E(X) = n p = 10 × 0,3 = 3.'],
            ['Quelle est la variance d’une variable de loi B(10 ; 0,5) ?', ['5', '2,5', '0,25', '10'], 1, 'V(X) = n p (1 − p) = 10 × 0,5 × 0,5 = 2,5.'],
            ['Pour X de loi B(4 ; 1/2), que vaut P(X = 2) ?', ['1/4', '3/8', '1/2', '1/16'], 1, 'C(4, 2) = 6 et chaque issue a pour probabilité (1/2) puissance 4 = 1/16 : 6/16 = 3/8.'],
            ['On répète des essais indépendants de probabilité de succès 1/4. Combien d’essais faut-il en moyenne jusqu’au premier succès ?', ['2', '4', '8', '1/4'], 1, 'Pour une loi géométrique, E(X) = 1 / p = 4.'],
            ['Si E(X) = 5, que vaut E(2 X + 3) ?', ['10', '13', '8', '16'], 1, 'Par linéarité, E(2 X + 3) = 2 × 5 + 3 = 13.'],
            ['Si V(X) = 4, que vaut V(3 X) ?', ['12', '36', '6', '4'], 1, 'V(a X) = a² V(X) = 9 × 4 = 36.'],
            ['Deux événements incompatibles, tous deux de probabilité non nulle, sont-ils indépendants ?', ['Oui, toujours', 'Non : leur intersection est vide, donc P(A ∩ B) = 0 alors que P(A) × P(B) > 0', 'Oui, s’ils ont la même probabilité', 'Seulement si leur réunion est Ω'], 1, 'L’indépendance exigerait P(A ∩ B) = P(A) × P(B) > 0, ce que contredit une intersection vide.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La théorie des graphes',
          axe: 'Mathématiques pour l’informatique — 2e année',
          lecon: {
            titre: 'Degrés, connexité, arbres, parcours et plus courts chemins',
            cours: `Un **graphe** G = (S, A) est formé d’un ensemble S de **sommets** et d’un ensemble A d’**arêtes** (des paires de sommets) ; dans un graphe **orienté**, les arcs sont des couples. Les graphes modélisent réseaux, cartes, dépendances de tâches ou relations sociales.

## Vocabulaire
Le **degré** d’un sommet est le nombre d’arêtes qui lui sont incidentes. Le **lemme des poignées de mains** affirme que **la somme des degrés vaut deux fois le nombre d’arêtes** ; elle est donc paire, et le nombre de sommets de degré impair est toujours pair. Un **chemin** est une suite de sommets consécutivement reliés ; un **cycle** est un chemin fermé sans répétition d’arête. Un graphe est **connexe** si deux sommets quelconques sont reliés par un chemin. Le graphe **complet** Kₙ relie tous les couples de sommets : il a **n (n − 1) / 2** arêtes.

La **matrice d’adjacence** a pour coefficient (i, j) le nombre d’arêtes entre i et j ; elle est symétrique pour un graphe non orienté. La **liste d’adjacence** mémorise pour chaque sommet ses voisins et occupe une place en O(|S| + |A|).

## Arbres
Un **arbre** est un graphe connexe sans cycle. Pour n sommets, les propriétés suivantes sont équivalentes : l’arbre est connexe et sans cycle ; il est connexe avec **n − 1 arêtes** ; il est sans cycle avec n − 1 arêtes. Un graphe connexe à n sommets a donc au moins n − 1 arêtes. Un **arbre couvrant** d’un graphe connexe contient tous ses sommets et exactement n − 1 de ses arêtes.

## Parcours
Le **parcours en largeur** (BFS) visite les sommets par distance croissante depuis la source, à l’aide d’une **file** ; il fournit les plus courts chemins en nombre d’arêtes. Le **parcours en profondeur** (DFS) explore le plus loin possible avant de revenir, à l’aide d’une **pile** ou de la récursivité. Tous deux coûtent O(|S| + |A|) avec des listes d’adjacence.

## Chaînes et cycles eulériens, graphes bipartis, coloration
Un **cycle eulérien** emprunte chaque arête exactement une fois et revient à son départ : il existe si et seulement si le graphe est connexe et **tous ses degrés sont pairs** (théorème d’Euler). Une **chaîne eulérienne** non fermée existe si et seulement si il y a exactement 0 ou 2 sommets de degré impair. Un graphe est **biparti** si ses sommets se répartissent en deux classes sans arête interne, ce qui équivaut à l’**absence de cycle de longueur impaire** ; un triangle n’est donc pas biparti. Le **nombre chromatique** est le plus petit nombre de couleurs permettant de colorier les sommets de sorte que deux voisins aient des couleurs différentes ; il vaut n pour Kₙ et au moins 3 dès qu’il existe un triangle.

## Plus courts chemins pondérés
Dans un graphe dont les arêtes portent un **poids positif ou nul**, l’**algorithme de Dijkstra** calcule les plus courts chemins depuis une source : à chaque étape, on fixe le sommet non encore traité de distance provisoire minimale, puis on met à jour ses voisins. Il est **incorrect avec des poids négatifs**, cas où l’on utilise Bellman-Ford.

> Presque tout problème de graphe se résout en choisissant le bon parcours ou la bonne structure : file pour la largeur, pile pour la profondeur, file de priorité pour Dijkstra.

!> L’erreur classique : chercher un graphe dont tous les sommets ont un degré impair en nombre impair. La somme des degrés serait impaire, ce qui est impossible.

## Cas pratique
*Situation.* Soit le graphe de sommets A à F et d’arêtes AB, AC, BC, BD, CE, DE, DF, EF.

*Analyse.* Degrés : A et F valent 2, B, C, D et E valent 3. La somme est 16 = 2 × 8 arêtes, conforme au lemme. Quatre sommets sont de degré impair : le graphe n’a **ni cycle ni chaîne eulériens**. Un BFS depuis A donne les distances : A = 0 ; B et C = 1 ; D et E = 2 ; F = 3. Le triangle ABC impose au moins 3 couleurs ; la coloration A = 1, B = 2, C = 3, D = 1, E = 2, F = 3 est valide.

*Conclusion.* Le graphe est connexe, de nombre chromatique 3, non biparti (triangle ABC), et la distance de A à F est 3 arêtes.`,
          },
          questions: [
            ['Un graphe non orienté a 5 sommets et 7 arêtes. Que vaut la somme des degrés ?', ['7', '12', '14', '35'], 2, 'La somme des degrés est le double du nombre d’arêtes : 2 × 7 = 14.'],
            ['Combien d’arêtes possède un arbre à 10 sommets ?', ['9', '10', '11', '45'], 0, 'Un arbre à n sommets compte n − 1 arêtes.'],
            ['Combien d’arêtes possède le graphe complet K6 ?', ['12', '30', '15', '36'], 2, 'n (n − 1) / 2 = 6 × 5 / 2 = 15.'],
            ['Quel graphe non orienté simple est impossible ?', ['4 sommets, tous de degré 3', '5 sommets, tous de degré 3', '5 sommets, tous de degré 2', '6 sommets, tous de degré 3'], 1, 'La somme des degrés serait 15, un nombre impair, alors qu’elle doit valoir le double du nombre d’arêtes.'],
            ['Quelle condition caractérise l’existence d’un cycle eulérien dans un graphe connexe ?', ['Tous les degrés sont pairs', 'Tous les degrés sont impairs', 'Le graphe est un arbre', 'Le graphe est biparti'], 0, 'C’est le théorème d’Euler : connexité et degrés pairs.'],
            ['Quelle structure de données utilise le parcours en largeur ?', ['Une pile', 'Une file', 'Un arbre binaire de recherche', 'Une table de hachage'], 1, 'On traite les sommets dans l’ordre de découverte, ce qui demande une file.'],
            ['Un triangle (cycle à 3 sommets) est-il un graphe biparti ?', ['Oui', 'Non, car il contient un cycle de longueur impaire', 'Oui, car il est connexe', 'Non, car il n’a pas de feuille'], 1, 'Un graphe est biparti si et seulement si il n’a aucun cycle de longueur impaire.'],
            ['Quel est le nombre chromatique de K4 ?', ['2', '3', '4', '6'], 2, 'Dans K4 tous les sommets sont voisins deux à deux : quatre couleurs distinctes sont nécessaires.'],
            ['Pourquoi l’algorithme de Dijkstra est-il incorrect avec des poids négatifs ?', ['Il ne termine jamais', 'Fixer le sommet le plus proche suppose qu’un détour ne peut pas raccourcir la distance', 'Il utilise une pile', 'Il ne gère que les graphes complets'], 1, 'Avec un poids négatif, un chemin plus long pourrait finalement être plus court, ce qui invalide le choix glouton.'],
            ['Un graphe connexe a 8 sommets. Combien d’arêtes a-t-il au minimum ?', ['6', '7', '8', '28'], 1, 'Un graphe connexe à n sommets contient au moins n − 1 arêtes, ici 7 (cas de l’arbre).'],
            ['Dans le cas pratique, quelle est la distance (en arêtes) de A à F ?', ['2', '3', '4', '1'], 1, 'Le BFS depuis A atteint F au niveau 3, par exemple A, B, D, F.'],
            ['Arêtes pondérées : AB = 4, AC = 1, CB = 2, BD = 5, CD = 8. Quelle est la longueur du plus court chemin de A à D ?', ['8', '9', '12', '5'], 0, 'Le chemin A, C, B, D coûte 1 + 2 + 5 = 8 ; A, C, D coûte 9 et A, B, D coûte 9.'],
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
