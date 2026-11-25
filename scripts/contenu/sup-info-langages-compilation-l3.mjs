// THÉORIE DES LANGAGES ET COMPILATION — L3 INFO (licence d’informatique, 3e année).
// Matière `info-langages-compilation`, classe « L3 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-langages-compilation',
  nom: 'Théorie des langages et compilation',

  titreMigration: 'THÉORIE DES LANGAGES ET COMPILATION L3 INFO — AUTOMATES À PILE, ANALYSE, TURING, GÉNÉRATION DE CODE (4 chapitres)',

  motif: `Contenu de la matière info-langages-compilation de la licence d’informatique,
troisième année (classe « L3 info »).

Quatre chapitres : les automates à pile ; l’analyse lexicale et syntaxique ; la machine de Turing
et la calculabilité ; la génération de code. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les automates à pile',
          axe: 'Théorie des langages et compilation — 3e année',
          lecon: {
            titre: 'Une mémoire en pile pour reconnaître les langages algébriques',
            cours: `Un automate fini n’a qu’une mémoire bornée : il ne peut pas compter indéfiniment. Il ne reconnaît donc pas le langage {aⁿbⁿ, n ≥ 1}, qui exige de retenir le nombre de a lus. Un **automate à pile** ajoute à l’automate fini une **pile** de capacité illimitée, que l’on manipule seulement par son sommet. Il reconnaît exactement les **langages algébriques**, ceux que définissent les grammaires algébriques (ou hors-contexte) du programme de L2.

## Définition
Un automate à pile est un septuplet (Q, Σ, Γ, δ, q0, Z0, F) :
- Q : ensemble fini d’**états**, q0 l’état initial, F l’ensemble des états finaux ;
- Σ : alphabet d’entrée, Γ : alphabet de pile, Z0 : symbole de **fond de pile** ;
- δ : fonction de **transition**. Une transition (q, a, Z) → (q’, γ) se lit : dans l’état q, en lisant a (ou rien, pour une transition spontanée ε) avec Z au sommet, passer dans l’état q’ et **remplacer Z par le mot γ** (γ vide : on dépile ; γ = Z : on ne change rien ; γ = AZ : on empile A).

Une **configuration** est un triplet (état, mot restant, contenu de pile). Un mot est **accepté** soit **par état final** (on a lu tout le mot et l’on est dans un état de F), soit **par pile vide** (on a tout lu et la pile est vide). Ces deux critères sont équivalents en pouvoir de reconnaissance : on sait passer de l’un à l’autre en ajoutant des états.

## Déterminisme
Un automate est **déterministe** si, dans chaque configuration, au plus une transition est applicable. Contrairement aux automates finis, **le non-déterminisme apporte de la puissance** :
- les automates à pile non déterministes reconnaissent **tous** les langages algébriques ;
- les déterministes reconnaissent seulement les langages algébriques **déterministes**, classe strictement plus petite.

Exemple : le langage des **palindromes** {w wᴿ} (w suivi de son miroir) est algébrique mais non déterministe, car l’automate doit « deviner » le milieu du mot. En revanche {aⁿbⁿ} est déterministe. Les langages déterministes sont ceux que traitent les analyseurs de compilation (chapitre suivant).

## Équivalence avec les grammaires
Pour toute grammaire algébrique, on construit un automate à pile non déterministe équivalent : il simule une dérivation la plus à gauche en gardant la partie non encore lue sur la pile. Réciproquement, on sait déduire une grammaire d’un automate à pile. Les trois formalismes se valent.

## Propriétés et limites
- **Fermeture** : la classe des langages algébriques est close par **union**, **concaténation**, **étoile** et **miroir**. Elle ne l’est **pas** par **intersection** (aⁿbⁿcᵐ et aᵐbⁿcⁿ sont algébriques, leur intersection aⁿbⁿcⁿ ne l’est pas) ni par **complémentaire**. L’intersection d’un langage algébrique avec un langage **rationnel** reste algébrique.
- **Lemme de pompage (ou d’itération)** pour les langages algébriques : si L est algébrique, il existe une longueur p telle que tout mot z de L de longueur au moins p s’écrit z = uvwxy avec |vwx| ≤ p, |vx| ≥ 1 et uvⁱwxⁱy dans L pour tout i ≥ 0. On l’utilise par contraposition pour **prouver qu’un langage n’est pas algébrique** : {aⁿbⁿcⁿ}, {ww} ne le sont pas.
- **Inclusions** : langages rationnels ⊂ langages algébriques déterministes ⊂ langages algébriques, et les inclusions sont strictes. Tout automate fini est un cas particulier d’automate à pile qui n’utilise pas sa pile.

> La pile se lit et s’écrit seulement par le dessus : c’est une mémoire du dernier arrivé, premier sorti, adaptée aux structures imbriquées (parenthèses, blocs, expressions).

!> L’erreur classique : croire qu’un langage où l’on compare deux compteurs est algébrique. Une pile ne sait comparer qu’un compteur à la fois : {aⁿbⁿ} oui, {aⁿbⁿcⁿ} non.

## Cas pratique
*Situation.* Construire un automate à pile déterministe pour {aⁿbⁿ, n ≥ 1}, accepté par pile revenue au fond Z0 après lecture complète, et tester les mots aabb et aab.

*Analyse.* On utilise deux états : q0 (lecture des a) et q1 (lecture des b). Transitions : en q0, lire a avec Z0 au sommet : empiler A au-dessus de Z0 ; en q0, lire a avec A au sommet : empiler un A de plus ; en q0, lire b avec A au sommet : dépiler A et passer en q1 ; en q1, lire b avec A au sommet : dépiler A. Le mot est accepté s’il est entièrement lu et si le sommet est Z0 en état q1.
Sur aabb : les deux a empilent AA ; le premier b dépile un A (passage en q1), le second b dépile l’autre A ; pile réduite à Z0, état q1 : **accepté**. Sur aab : un seul b dépile un A, il en reste un au sommet : **rejeté**. Sur abb : le second b trouve Z0 au sommet, aucune transition n’existe : **rejeté**.

*Conclusion.* La pile joue le rôle d’un compteur : chaque a l’incrémente, chaque b le décrémente. Le même mécanisme ne suffit pas pour aⁿbⁿcⁿ, qui demanderait un second compteur.`,
          },
          questions: [
            ['Quelle mémoire auxiliaire possède un automate à pile ?', ['Une file', 'Une pile', 'Un ruban bidirectionnel', 'Une table de hachage'], 1, 'Il manipule une pile par son sommet : lecture, empilement et dépilement.'],
            ['Quels langages les automates à pile non déterministes reconnaissent-ils exactement ?', ['Les langages rationnels', 'Les langages algébriques', 'Les langages décidables', 'Tous les langages'], 1, 'Cette équivalence avec les grammaires hors-contexte est un théorème fondamental.'],
            ['Lequel de ces langages n’est pas algébrique ?', ['{aⁿbⁿ, n ≥ 1}', '{aⁿbⁿcⁿ, n ≥ 1}', 'Les palindromes sur {a, b}', 'Les mots bien parenthésés'], 1, 'Une pile ne permet pas de comparer simultanément trois nombres de lettres ; on le prouve par le lemme de pompage.'],
            ['Pourquoi les palindromes exigent-ils un automate à pile non déterministe ?', ['La pile est trop petite', 'Il faut deviner le milieu du mot', 'L’alphabet est infini', 'Il y a plusieurs états finaux'], 1, 'Rien dans le mot lu n’indique où commence le miroir.'],
            ['Après lecture de aaab par l’automate du cas pratique (sans passage dans un état de rejet), quelle est la hauteur de pile au-dessus de Z0 ?', ['1', '2', '3', '4'], 1, 'Trois A empilés, puis un b en dépile un : il en reste 2.'],
            ['Quel mot est accepté par l’automate du cas pratique ?', ['aab', 'abb', 'aabb', 'ba'], 2, 'Il faut autant de b que de a, et tous les a avant tous les b.'],
            ['Quel outil sert à prouver qu’un langage n’est pas algébrique ?', ['Le lemme de pompage pour les langages algébriques', 'Le théorème de Rice', 'L’algorithme de Dijkstra', 'La méthode de Gauss'], 0, 'On montre qu’aucune décomposition uvwxy ne conserve l’appartenance au langage quand on itère v et x.'],
            ['Quelle opération ne conserve pas la classe des langages algébriques ?', ['L’union', 'La concaténation', 'L’intersection', 'L’étoile'], 2, 'aⁿbⁿcᵐ et aᵐbⁿcⁿ sont algébriques mais leur intersection aⁿbⁿcⁿ ne l’est pas.'],
            ['Que peut-on dire de l’intersection d’un langage algébrique et d’un langage rationnel ?', ['Elle est algébrique', 'Elle est toujours rationnelle', 'Elle est toujours vide', 'Elle n’est jamais algébrique'], 0, 'On construit un automate produit d’un automate à pile et d’un automate fini.'],
            ['Quelle inclusion est vraie et stricte ?', ['Algébriques ⊂ rationnels', 'Rationnels ⊂ algébriques', 'Algébriques = rationnels', 'Rationnels ⊂ finis'], 1, 'Tout automate fini est un automate à pile qui n’utilise pas sa pile, et aⁿbⁿ est algébrique sans être rationnel.'],
            ['Quels sont les deux critères d’acceptation d’un automate à pile ?', ['Par état final et par pile vide', 'Par temps borné et par mémoire bornée', 'Par pile pleine et par état initial', 'Par lecture et par écriture'], 0, 'Ils sont équivalents du point de vue du pouvoir de reconnaissance.'],
            ['Les automates à pile déterministes et non déterministes reconnaissent les mêmes langages.', ['Vrai', 'Faux'], 1, 'Les palindromes sont reconnus par un automate non déterministe mais par aucun automate déterministe.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’analyse lexicale et syntaxique',
          axe: 'Théorie des langages et compilation — 3e année',
          lecon: {
            titre: 'De la suite de caractères à l’arbre de syntaxe',
            cours: `Un compilateur traduit un programme source en un programme cible. Il enchaîne des phases : **analyse lexicale**, **analyse syntaxique**, **analyse sémantique** (typage, portée, table des symboles), génération d’une représentation intermédiaire, optimisation, **génération de code**. Les deux premières lisent le texte et en dégagent la structure ; elles reposent directement sur la théorie des langages.

## L’analyse lexicale
Le **lexeur** (ou analyseur lexical) découpe le flot de caractères en **lexèmes** et leur associe un **jeton** (token) : un type (identifiant, entier, mot-clé, opérateur, ponctuation) et éventuellement une valeur. Il supprime au passage les espaces et les commentaires. Chaque type de jeton se décrit par une **expression régulière**, et l’ensemble se compile en un **automate fini** : c’est la fonction d’outils comme Lex et Flex.
- **Plus long préfixe** (maximal munch) : on retient le jeton le plus long possible. Ainsi « <= » forme un seul jeton, et non « < » suivi de « = », et « ifx » est un identifiant et non le mot-clé if suivi de x.
- **Priorité** : à longueur égale, la première règle écrite l’emporte, ce qui permet de déclarer les mots-clés avant les identifiants.

## L’analyse syntaxique
Le **parseur** vérifie que la suite de jetons est un mot du langage défini par une **grammaire algébrique** et construit sa structure : l’**arbre de dérivation** ou, plus utile, l’**arbre de syntaxe abstraite** (AST), qui omet les détails inutiles (parenthèses, non-terminaux intermédiaires).

**Ambiguïté.** Une grammaire est **ambiguë** si un mot admet deux arbres de dérivation. E → E + E | E ∗ E | id est ambiguë : id + id ∗ id peut se lire (id + id) ∗ id ou id + (id ∗ id). On la lève en encodant priorités et associativité dans la grammaire :
- E → E + T | T
- T → T ∗ F | F
- F → ( E ) | id

**Analyse descendante (LL).** On construit l’arbre de la racine vers les feuilles, en lisant le mot **de gauche à droite** et en développant le non-terminal **le plus à gauche**. Pour LL(1), un seul jeton de prévision suffit pour choisir la règle. Il faut pour cela calculer, pour la grammaire :
- **FIRST(α)** : les terminaux qui peuvent commencer un mot dérivé de α (avec ε s’il peut être vide) ;
- **FOLLOW(A)** : les terminaux qui peuvent suivre A dans une dérivation (le marqueur de fin de mot, noté #, appartient à FOLLOW de l’axiome).

On remplit une **table d’analyse** M : pour une règle A → α, on la place en M[A, a] pour chaque a de FIRST(α), et si α peut être vide, pour chaque a de FOLLOW(A). Un conflit (deux règles dans une case) signifie que la grammaire n’est pas LL(1). La **récursivité à gauche** (A → A α) fait boucler l’analyse descendante : on la supprime en transformant A → A α | β en A → β A’ et A’ → α A’ | ε. Les analyseurs **à descente récursive** écrits à la main sont des analyseurs LL.

**Analyse ascendante (LR).** On construit l’arbre des feuilles vers la racine, par **décalages** (lire un jeton et l’empiler) et **réductions** (remplacer le côté droit d’une règle, au sommet de pile, par son côté gauche). Les analyseurs **LR(1)**, **LALR(1)** (Yacc, Bison) acceptent plus de grammaires que LL(1) et gèrent la récursion à gauche ; leurs conflits décalage/réduction se résolvent par des déclarations de priorité. Toute grammaire LL(k) est LR(k), mais la réciproque est fausse.

> Le lexeur reconnaît les mots, le parseur reconnaît la phrase : l’un se contente d’un automate fini, l’autre exige une pile.

!> L’erreur classique : écrire une grammaire d’expressions ambiguë et compter sur l’analyseur pour « deviner » la bonne priorité. L’ambiguïté se lève dans la grammaire ou par des déclarations explicites, jamais par chance.

## Cas pratique
*Situation.* Soit la grammaire d’axiome E : E → T E’ ; E’ → + T E’ | ε ; T → id | ( E ). Calculer FIRST et FOLLOW, remplir la table LL(1), analyser id + id.

*Analyse.* FIRST(T) = {id, (}, donc FIRST(E) = {id, (}. FIRST(E’) = {+, ε}. FOLLOW(E) = {#, )} ; E’ termine toute dérivation de E, donc FOLLOW(E’) = {#, )} ; T est suivi de E’, qui peut être vide : FOLLOW(T) = {+, #, )}. Table : M[E, id] = M[E, (] = E → T E’ ; M[E’, +] = E’ → + T E’ ; M[E’, #] = M[E’, )] = E’ → ε ; M[T, id] = T → id ; M[T, (] = T → ( E ). Aucune case n’a deux règles : la grammaire est LL(1). Analyse de id + id : E → T E’ → id E’ (jeton id) ; jeton + : E’ → + T E’ ; T → id ; fin de mot : E’ → ε.

*Conclusion.* Le mot id + id est accepté : la dérivation la plus à gauche est E, T E’, id E’, id + T E’, id + id E’, id + id. Les décisions n’ont jamais dépendu que d’un seul jeton de prévision.`,
          },
          questions: [
            ['Que produit l’analyseur lexical ?', ['Un arbre de syntaxe', 'Une suite de jetons', 'Du code machine', 'Une table des symboles uniquement'], 1, 'Il découpe le texte en lexèmes et associe à chacun un jeton.'],
            ['Que signifie la règle du plus long préfixe pour l’entrée « <= » ?', ['Elle donne deux jetons « < » et « = »', 'Elle donne un seul jeton « <= »', 'Elle produit une erreur', 'Elle ignore le caractère « = »'], 1, 'Le lexeur retient toujours le jeton le plus long reconnaissable à partir de la position courante.'],
            ['Quels outils classiques génèrent respectivement un lexeur et un parseur ?', ['Make et CMake', 'Lex ou Flex, puis Yacc ou Bison', 'Git et Docker', 'Javac et Maven'], 1, 'Lex et Flex compilent des expressions régulières ; Yacc et Bison compilent une grammaire.'],
            ['Quel type d’analyse la récursivité à gauche empêche-t-elle ?', ['L’analyse descendante (LL)', 'L’analyse ascendante uniquement', 'L’analyse lexicale', 'La génération de code'], 0, 'Un analyseur descendant développerait indéfiniment le même non-terminal sans consommer de jeton.'],
            ['Quelle transformation supprime la récursivité à gauche de A → A a | b ?', ['A → b A’ et A’ → a A’ | ε', 'A → a A | b', 'A → A’ b et A’ → a', 'A → b | a'], 0, 'On produit d’abord b, puis une suite de a par récursivité à droite.'],
            ['Dans le cas pratique, que vaut FIRST(E) ?', ['{+}', '{id, (}', '{#, )}', '{id}'], 1, 'E commence par T, qui commence par id ou par une parenthèse ouvrante.'],
            ['Dans le cas pratique, quelle règle contient la case M[E’, )] de la table LL(1) ?', ['E’ → + T E’', 'E’ → ε', 'T → id', 'E → T E’'], 1, 'E’ peut être vide et la parenthèse fermante appartient à FOLLOW(E’).'],
            ['Que signifie LL(1) ?', ['Lecture de gauche à droite, dérivation la plus à gauche, un jeton de prévision', 'Lecture de droite à gauche, un seul niveau de pile', 'Langage linéaire à une règle', 'Lexeur à un seul jeton'], 0, 'Le premier L désigne le sens de lecture, le second la dérivation gauche, le 1 la longueur de la prévision.'],
            ['Que fait une analyse ascendante ?', ['Des décalages et des réductions', 'Uniquement des développements de non-terminaux', 'Une analyse lexicale', 'Une optimisation'], 0, 'Elle empile les jetons et réduit les côtés droits de règles reconnus au sommet de la pile.'],
            ['Quand une grammaire est-elle ambiguë ?', ['Quand elle est trop longue', 'Quand un mot admet deux arbres de dérivation distincts', 'Quand elle est récursive', 'Quand elle contient ε'], 1, 'Pour un compilateur, l’ambiguïté donne deux interprétations possibles du même programme.'],
            ['Que supprime l’arbre de syntaxe abstraite par rapport à l’arbre de dérivation ?', ['Les feuilles', 'Les détails sans signification sémantique comme les parenthèses et les non-terminaux intermédiaires', 'Les opérateurs', 'Les identifiants'], 1, 'L’AST ne garde que la structure utile aux phases suivantes.'],
            ['Toute grammaire LR(1) est aussi LL(1).', ['Vrai', 'Faux'], 1, 'C’est l’inverse qui est vrai : LL(1) est strictement incluse dans LR(1), qui accepte par exemple la récursivité à gauche.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La machine de Turing et la calculabilité',
          axe: 'Théorie des langages et compilation — 3e année',
          lecon: {
            titre: 'Définir le calculable, et en montrer les limites',
            cours: `Les automates finis et à pile sont des modèles de calcul limités. En 1936, **Alan Turing** propose un modèle plus puissant, la **machine de Turing**, pour répondre à la question : qu’est-ce qu’un calcul mécanique ? Elle permet de démontrer qu’il existe des problèmes qu’aucun programme ne peut résoudre.

## La machine de Turing
Une machine de Turing se compose :
- d’un **ruban** infini, divisé en cases contenant chacune un symbole (dont le blanc B) ;
- d’une **tête** de lecture et d’écriture, qui se déplace d’une case à la fois ;
- d’un ensemble fini d’**états**, dont un état initial, un état **acceptant** et un état **rejetant** ;
- d’une **fonction de transition** δ : dans l’état q, en lisant a, la machine écrit b, déplace la tête (à gauche G, à droite D, ou reste sur place) et passe dans l’état q’. On note (q, a) → (q’, b, D).

Elle **accepte** un mot si elle atteint l’état acceptant, le **rejette** si elle atteint l’état rejetant, et peut aussi **boucler** indéfiniment. Les variantes (plusieurs rubans, ruban infini d’un seul côté, non-déterminisme) calculent exactement les mêmes fonctions : seul le temps de calcul change. La **machine de Turing universelle** prend en entrée la description d’une machine et son entrée, et la simule : c’est le principe de l’ordinateur à programme enregistré.

## La thèse de Church-Turing
Elle affirme que **toute fonction effectivement calculable (par une procédure mécanique) est calculable par une machine de Turing**. C’est une **thèse**, non un théorème : elle relie une notion informelle à une notion formelle. Les autres modèles (lambda-calcul de Church, fonctions récursives de Gödel, langages de programmation usuels) se sont tous révélés équivalents.

## Décidabilité
- Un langage est **décidable** (ou récursif) si une machine de Turing le décide : elle s’arrête sur toute entrée, en acceptant les mots du langage et en rejetant les autres.
- Il est **semi-décidable** (ou récursivement énumérable) si une machine accepte exactement ses mots, mais peut **boucler** sur les autres.
- Un langage est décidable si et seulement si lui-même et son complémentaire sont semi-décidables.

## Le problème de l’arrêt
Le **problème de l’arrêt** demande : étant donné un programme P et une entrée x, P s’arrête-t-il sur x ? **Turing a montré en 1936 qu’il est indécidable.** Preuve par l’absurde : si un programme H(P, x) décidait l’arrêt, on construirait D(P) qui exécute H(P, P) puis **boucle si H répond « s’arrête »** et s’arrête sinon. En appelant D sur lui-même, D(D) s’arrête si et seulement si D(D) ne s’arrête pas : contradiction. Le problème de l’arrêt est cependant **semi-décidable** : il suffit de simuler P sur x et d’accepter si la simulation s’arrête.

## Autres résultats
- Par **réduction** à partir de l’arrêt, on montre l’indécidabilité de nombreux problèmes : le problème de correspondance de Post, l’équivalence de deux grammaires algébriques, la validité d’un énoncé du premier ordre.
- Le **théorème de Rice** : toute propriété **sémantique non triviale** des programmes (« calcule-t-il la fonction nulle ? », « s’arrête-t-il toujours ? ») est indécidable. Il n’existe donc pas d’analyseur statique parfait.
- Restent **décidables** : l’appartenance d’un mot à un langage algébrique (algorithme CYK), la vacuité d’un langage algébrique, l’équivalence de deux automates finis.

> Décidabilité et complexité sont deux questions distinctes : la première demande s’il existe un algorithme, la seconde combien de ressources il consomme.

!> L’erreur classique : conclure de l’indécidabilité qu’aucun programme ne peut jamais dire si un programme s’arrête. On peut le dire pour de nombreux programmes, mais pas pour tous, avec un algorithme unique.

## Cas pratique
*Situation.* Une machine de Turing incrémente un entier écrit en binaire, la tête étant placée sur le bit de poids faible (le plus à droite). Transitions : (q0, 1) → (q0, 0, G) ; (q0, 0) → (qf, 1, rester) ; (q0, B) → (qf, 1, rester). Que donne-t-elle pour 1011 puis pour 111 ?

*Analyse.* Sur 1011 : le dernier 1 devient 0 et la tête recule (retenue) ; le suivant, un 1, devient 0 et la tête recule ; le suivant est un 0, qui devient 1 : la machine s’arrête en qf avec 1100. Vérification : 11 + 1 = 12 = 1100 en binaire. Sur 111 : les trois 1 deviennent 0 en reculant, puis la tête lit un blanc B, qui devient 1 : résultat 1000, soit 7 + 1 = 8.

*Conclusion.* L’incrémentation propage une retenue vers la gauche en réécrivant le ruban sur place, ce qu’un automate fini ou à pile, qui ne peut qu’accepter ou rejeter un mot lu une fois, ne sait pas exprimer. La machine s’arrête toujours : elle calcule une fonction totale.`,
          },
          questions: [
            ['De quoi se compose une machine de Turing ?', ['D’un ruban infini, d’une tête de lecture et d’écriture, d’états et d’une fonction de transition', 'D’une pile et d’une file', 'D’un ruban fini en lecture seule', 'De deux piles seulement'], 0, 'C’est un automate fini qui lit et écrit sur un ruban non borné.'],
            ['Que dit la thèse de Church-Turing ?', ['Tout problème est décidable', 'Toute fonction effectivement calculable l’est par une machine de Turing', 'Les machines de Turing sont plus puissantes que les ordinateurs', 'P est différent de NP'], 1, 'C’est une thèse et non un théorème, car « effectivement calculable » est une notion informelle.'],
            ['Dans le cas pratique, que donne la machine d’incrémentation sur 1011 ?', ['1010', '1100', '1101', '10000'], 1, 'La retenue traverse deux 1 et s’arrête sur le 0 : 11 + 1 = 12, soit 1100.'],
            ['Dans le cas pratique, que donne la machine d’incrémentation sur 111 ?', ['1000', '1110', '0000', '1111'], 0, 'Les trois 1 deviennent 0 et la retenue s’écrit sur le blanc de gauche : 7 + 1 = 8.'],
            ['Que dit le résultat de Turing de 1936 sur le problème de l’arrêt ?', ['Il est décidable en temps polynomial', 'Il est indécidable', 'Il est NP-complet', 'Il est décidable mais exponentiel'], 1, 'Aucun algorithme ne détermine, pour tout programme et toute entrée, si le programme s’arrête.'],
            ['Quelle idée est au cœur de la preuve d’indécidabilité de l’arrêt ?', ['L’utilisation du tri par comparaison', 'Un programme qui contredit la réponse du décideur supposé en l’appliquant à lui-même', 'La complexité des algorithmes de graphe', 'La récurrence sur la taille du ruban'], 1, 'D boucle quand H annonce que D(D) s’arrête et s’arrête sinon : D(D) contredit H.'],
            ['Que dit le théorème de Rice ?', ['Toute propriété sémantique non triviale des programmes est indécidable', 'Tout langage rationnel est décidable', 'L’arrêt est décidable pour les programmes courts', 'Les grammaires ambiguës sont indécidables'], 0, 'Il interdit tout analyseur parfait de comportement dès que la propriété ne dépend que de la fonction calculée.'],
            ['Qu’est-ce qu’un langage décidable ?', ['Un langage fini', 'Un langage reconnu par une machine de Turing qui s’arrête sur toute entrée', 'Un langage rationnel uniquement', 'Un langage reconnu par un automate à pile uniquement'], 1, 'La machine répond toujours oui ou non, sans jamais boucler.'],
            ['Qu’est-ce qu’un langage semi-décidable ?', ['Un langage dont l’appartenance se teste en temps constant', 'Un langage accepté par une machine qui peut boucler sur les mots hors du langage', 'Un langage fini', 'Un langage sans grammaire'], 1, 'La machine répond oui sur les mots du langage mais n’a aucune garantie de répondre non sur les autres.'],
            ['Le problème de l’arrêt est-il semi-décidable ?', ['Non, jamais', 'Oui, en simulant le programme et en acceptant s’il s’arrête', 'Oui, mais seulement pour un programme sans boucle', 'Seulement en temps exponentiel'], 1, 'La simulation termine exactement quand le programme s’arrête : c’est une semi-décision.'],
            ['Lequel de ces problèmes est décidable ?', ['Un mot appartient-il à un langage algébrique donné par une grammaire ?', 'Un programme donné s’arrête-t-il sur toute entrée ?', 'Deux grammaires algébriques engendrent-elles le même langage ?', 'Un programme calcule-t-il la fonction nulle ?'], 0, 'L’algorithme CYK le décide en temps cubique ; les trois autres sont indécidables.'],
            ['Une machine de Turing non déterministe calcule strictement plus de fonctions qu’une machine déterministe.', ['Vrai', 'Faux'], 1, 'On peut simuler le non-déterminisme par un parcours systématique des choix : le pouvoir de calcul est le même, seul le temps change.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La génération de code',
          axe: 'Théorie des langages et compilation — 3e année',
          lecon: {
            titre: 'Produire du code exécutable à partir de l’arbre de syntaxe',
            cours: `Une fois le programme analysé (lexique, syntaxe, sémantique), le compilateur doit produire un code exécutable. Il ne passe presque jamais directement de l’arbre de syntaxe au langage machine : il traduit d’abord vers une **représentation intermédiaire** (RI), optimise sur cette représentation, puis seulement génère le code de la machine visée.

## Pourquoi une représentation intermédiaire ?
Elle sépare le **front-end** (dépend du langage source) du **back-end** (dépend de la machine cible). Pour m langages et n machines, on écrit m front-ends et n back-ends au lieu de m × n compilateurs, et les optimisations sont écrites une fois. C’est le principe de LLVM, dont la RI est largement utilisée, et de la machine virtuelle Java, dont le bytecode joue ce rôle.

## Le code à trois adresses
Chaque instruction comporte **au plus un opérateur** et **au plus trois adresses** (deux opérandes, un résultat) : **t1 = b ∗ c**, **t2 = a + t1**. On introduit des **variables temporaires** pour les résultats intermédiaires. Les sauts conditionnels et inconditionnels s’expriment avec des étiquettes. On regroupe les instructions en **blocs de base** (suites sans saut interne), reliés par un **graphe de flot de contrôle**. Une variante répandue, la **forme SSA** (static single assignment), impose que **chaque variable soit affectée exactement une fois** ; aux jonctions du flot de contrôle, une fonction particulière, notée φ, choisit entre les versions. Elle simplifie beaucoup les optimisations.

## Génération pour une machine à pile
Dans une machine à pile (bytecode JVM), les opérandes sont empilées, les opérateurs dépilent leurs arguments et empilent le résultat. L’expression a + b ∗ c devient, par un parcours **postfixe** de l’arbre, la suite **iload a, iload b, iload c, imul, iadd**. La génération est un simple parcours de l’arbre : opérandes d’abord, opérateur ensuite.

## Optimisations classiques
| Optimisation | Effet |
| Pliage de constantes | x = 2 + 3 devient x = 5, calculé à la compilation |
| Propagation de constantes | On remplace une variable par la constante qu’elle vaut |
| Élimination du code mort | On supprime les calculs dont le résultat n’est jamais utilisé |
| Sous-expressions communes | Un calcul répété est fait une seule fois |
| Code invariant de boucle | Un calcul indépendant de la boucle est sorti de la boucle |
| Réduction de force | Une opération coûteuse (multiplication par 2) est remplacée par une moins coûteuse (décalage) |
| Inlining | Le corps d’une petite fonction remplace son appel |

Une optimisation doit **préserver la sémantique observable** du programme.

## Allocation de registres
Les registres sont rapides mais peu nombreux. On construit un **graphe d’interférence** : un sommet par variable, une arête entre deux variables **vivantes simultanément**, qui ne peuvent donc partager un registre. Allouer k registres revient à **colorer le graphe avec k couleurs**. Ce problème est NP-complet en général ; on emploie des heuristiques. Si aucune coloration à k couleurs n’est trouvée, une variable est **débordée** (spill) : on la place en mémoire, dans la pile, et on la recharge quand il le faut, ce qui coûte du temps.

## Appels de fonctions
Chaque appel crée un **cadre de pile** (frame) qui contient les paramètres, les variables locales, l’**adresse de retour** et parfois des registres sauvegardés. Une **convention d’appel** précise qui passe quoi et où.

> Un bon compilateur ne cherche pas à reconnaître l’intention du programmeur : il applique des transformations sûres, une à une, qui préservent le sens.

!> L’erreur classique : supposer qu’une optimisation est sans risque. Appliquée à un programme dont le comportement dépend d’un comportement non défini (dépassement d’entier signé en C, par exemple), elle peut produire un résultat inattendu.

## Cas pratique
*Situation.* Traduire x = (a + b) ∗ (a + b) − c en code à trois adresses, d’abord naïvement, puis après élimination des sous-expressions communes. Ensuite, déterminer le nombre minimal de registres pour trois variables u, v, w vivantes simultanément deux à deux.

*Analyse.* Naïvement : **t1 = a + b**, **t2 = a + b**, **t3 = t1 ∗ t2**, **t4 = t3 − c**, **x = t4** : quatre opérations arithmétiques. Les deux sommes sont identiques : on supprime t2 et l’on utilise t1 deux fois, d’où **t1 = a + b**, **t2 = t1 ∗ t1**, **t3 = t2 − c**, **x = t3** : trois opérations. Pour u, v, w, le graphe d’interférence est un triangle, car chaque paire est reliée ; un triangle exige trois couleurs.

*Conclusion.* L’élimination de la sous-expression commune économise une addition. Le triangle impose au moins trois registres : avec seulement deux, une des variables serait débordée en mémoire.`,
          },
          questions: [
            ['Quel est l’intérêt d’une représentation intermédiaire ?', ['Elle remplace le programme source', 'Elle sépare le front-end du back-end et permet de partager les optimisations', 'Elle supprime l’analyse syntaxique', 'Elle accélère la saisie du programme'], 1, 'Pour m langages et n machines, on écrit m front-ends et n back-ends au lieu de m × n compilateurs.'],
            ['Que caractérise le code à trois adresses ?', ['Au plus un opérateur par instruction', 'Trois opérateurs par instruction', 'Trois fonctions par ligne', 'Trois variables globales'], 0, 'Chaque instruction a deux opérandes et un résultat, au plus.'],
            ['Quelle suite postfixe correspond à a + b ∗ c pour une machine à pile ?', ['a b + c ∗', 'a b c ∗ +', '+ a ∗ b c', 'a + b c ∗'], 1, 'On empile a, b, c ; la multiplication dépile b et c, puis l’addition combine a et le produit.'],
            ['Combien de variables temporaires le code à trois adresses de a + b ∗ c requiert-il au minimum ?', ['0', '1', '2', '3'], 2, 'Il faut t1 = b ∗ c puis t2 = a + t1 : deux temporaires.'],
            ['Que fait le pliage de constantes ?', ['Il calcule à la compilation les expressions dont tous les opérandes sont des constantes', 'Il supprime les commentaires', 'Il replie les boucles', 'Il découpe le code en fonctions'], 0, 'x = 2 + 3 devient x = 5 sans que l’addition soit exécutée à l’exécution.'],
            ['Que supprime l’élimination du code mort ?', ['Les calculs dont le résultat n’est jamais utilisé', 'Toutes les variables', 'Les boucles', 'Les appels de fonctions'], 0, 'Le résultat n’influençant ni la sortie ni l’état observable, le calcul peut être retiré sans changer le comportement.'],
            ['Comment aborde-t-on l’allocation de registres ?', ['Par coloration du graphe d’interférence', 'Par tri des variables par ordre alphabétique', 'Par parcours en largeur du programme', 'Par recherche dichotomique'], 0, 'Deux variables vivantes en même temps ne peuvent pas partager le même registre.'],
            ['Combien de registres faut-il au minimum si trois variables sont deux à deux en interférence ?', ['1', '2', '3', '4'], 2, 'Le graphe d’interférence est un triangle : trois couleurs sont nécessaires.'],
            ['Que signifie qu’une variable est « débordée » (spill) ?', ['Elle dépasse la taille d’un entier', 'Elle est placée en mémoire faute de registre disponible', 'Elle est supprimée par l’optimiseur', 'Elle est copiée dans un fichier'], 1, 'Le compilateur la range dans la pile et la recharge dans un registre quand il en a besoin.'],
            ['Que caractérise la forme SSA ?', ['Chaque variable est affectée une seule fois', 'Chaque variable est globale', 'Aucune boucle n’est autorisée', 'Les instructions sont triées par nom'], 0, 'Les versions d’une même variable sont renumérotées ; aux jonctions, une fonction φ choisit la version à utiliser.'],
            ['Que fait l’optimisation du code invariant de boucle ?', ['Elle déplace hors de la boucle les calculs dont la valeur ne change pas d’une itération à l’autre', 'Elle supprime la boucle', 'Elle répète la boucle deux fois', 'Elle remplace la boucle par une récursion'], 0, 'Le calcul est exécuté une fois avant la boucle au lieu de l’être à chaque itération.'],
            ['Colorer un graphe d’interférence avec le nombre minimal de couleurs se fait toujours en temps polynomial.', ['Vrai', 'Faux'], 1, 'Le problème est NP-complet en général, d’où l’usage d’heuristiques dans les compilateurs.'],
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
