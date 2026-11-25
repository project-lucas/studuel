// MATHÉMATIQUES POUR L’INFORMATIQUE — L1 INFO (licence d’informatique, 1re année).
// Matière `info-maths-discretes`, classe « L1 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun LaTeX ni bloc de code (le validateur de seed-contenu.mjs les refuse) ;
// les formules s’écrivent en texte et en symboles Unicode.

const brut = {
  slug: 'info-maths-discretes',
  nom: 'Mathématiques pour l’informatique',

  titreMigration: 'MATHÉMATIQUES POUR L’INFORMATIQUE L1 INFO — LOGIQUE, ENSEMBLES ET FONCTIONS, RÉCURRENCE, DÉNOMBREMENT (4 chapitres)',

  motif: `Contenu de la matière info-maths-discretes de la licence d’informatique,
première année (classe « L1 info »).

Quatre chapitres : la logique propositionnelle ; les ensembles, relations et fonctions ;
le raisonnement par récurrence ; le dénombrement. Chaque chapitre : une leçon rédigée
au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La logique propositionnelle',
          axe: 'Mathématiques pour l’informatique — 1re année',
          lecon: {
            titre: 'Propositions, connecteurs et tables de vérité',
            cours: `Une **proposition** est un énoncé qui est soit **vrai** (V ou 1), soit **faux** (F ou 0), sans autre possibilité : « 7 est premier » est une proposition vraie ; « x + 1 = 3 » n’en est pas une tant que x n’est pas fixé. La logique propositionnelle étudie la façon dont on **combine** des propositions, et elle fonde à la fois les démonstrations mathématiques, les conditions des programmes et les circuits.

## Les connecteurs
| P | Q | non P | P et Q | P ou Q | P ⇒ Q | P ⇔ Q |
| V | V | F | V | V | V | V |
| V | F | F | F | V | F | F |
| F | V | V | F | V | V | F |
| F | F | V | F | F | V | V |

- **Négation** (non P, ¬P) : inverse la valeur.
- **Conjonction** (P et Q, P ∧ Q) : vraie si les deux le sont.
- **Disjonction** (P ou Q, P ∨ Q) : vraie si **au moins une** l’est (le « ou » est **inclusif** en logique).
- **Implication** (P ⇒ Q) : **fausse uniquement** quand P est vraie et Q fausse. Quand P est fausse, l’implication est vraie, quoi que vaille Q : « si la lune est carrée, alors 1 = 2 » est vraie.
- **Équivalence** (P ⇔ Q) : vraie quand P et Q ont **la même valeur**.

Pour n propositions élémentaires, la table de vérité compte **2 puissance n** lignes : 16 pour 4 propositions.

## Équivalences et lois
Deux formules sont **logiquement équivalentes** si elles ont la même table de vérité. Les équivalences à connaître :
- **Lois de De Morgan** : non(P et Q) ≡ (non P) ou (non Q) ; non(P ou Q) ≡ (non P) et (non Q).
- **Double négation** : non(non P) ≡ P.
- **Implication** : P ⇒ Q ≡ (non P) ou Q.
- **Négation d’une implication** : non(P ⇒ Q) ≡ P et (non Q).
- **Contraposée** : P ⇒ Q ≡ (non Q) ⇒ (non P).
- **Distributivité** : P et (Q ou R) ≡ (P et Q) ou (P et R).

## Contraposée, réciproque
Pour P ⇒ Q, la **contraposée** (non Q ⇒ non P) lui est **équivalente** : c’est la base du raisonnement par contraposition. La **réciproque** (Q ⇒ P) ne l’est **pas**. Exemple : « s’il pleut, la rue est mouillée » est vraie ; sa réciproque « si la rue est mouillée, il pleut » est fausse (un camion-citerne a pu passer). Voir la rue mouillée ne permet donc pas de conclure qu’il pleut.

## Tautologies et contradictions
Une **tautologie** est vraie quelles que soient les valeurs des variables : P ou non P (tiers exclu), ou P ⇒ P. Une **contradiction** est toujours fausse : P et non P. Une formule qui n’est ni l’une ni l’autre est dite **contingente**. Le **OU exclusif** (P ⊕ Q), vrai quand exactement l’une des deux est vraie, s’écrit (P ou Q) et non(P et Q).

## Lien avec la programmation
Une condition **if a > 0 and b > 0** est une conjonction, et la négation d’une condition composée suit De Morgan : not (a > 0 and b > 0) équivaut à a <= 0 or b <= 0. Python évalue ces connecteurs **paresseusement** : dans « A and B », si A est faux, B n’est pas évalué.

> Raisonner, c’est enchaîner des implications : la logique garantit que la conclusion est sûre si les hypothèses sont vraies et si chaque pas est valide.

!> L’erreur classique : confondre une implication et sa réciproque. De P ⇒ Q et de Q vrai, on ne peut **rien** conclure sur P.

## Cas pratique
*Situation.* Montrer par une table de vérité que P ⇒ Q est équivalente à (non P) ou Q.

*Analyse.* On calcule, ligne par ligne, avec P puis Q : pour (V, V), P ⇒ Q vaut V et (non P) ou Q vaut F ou V, soit V. Pour (V, F) : F des deux côtés (F ou F). Pour (F, V) : V et V ou V, soit V. Pour (F, F) : V et V ou F, soit V. Les deux colonnes sont identiques : V, F, V, V.

*Conclusion.* L’équivalence est démontrée. Elle montre que l’implication est une disjonction déguisée : pour prouver P ⇒ Q, il suffit d’exclure le cas « P vraie et Q fausse », ce que fait aussi la négation non(P ⇒ Q) ≡ P et non Q.`,
          },
          questions: [
            ['Quelle est la valeur de P ⇒ Q quand P est faux et Q vrai ?', ['Vraie', 'Fausse', 'Indéterminée', 'Cela dépend de Q'], 0, 'Une implication dont l’hypothèse est fausse est toujours vraie.'],
            ['Dans quel unique cas P ⇒ Q est-elle fausse ?', ['P faux et Q faux', 'P faux et Q vrai', 'P vrai et Q faux', 'P vrai et Q vrai'], 2, 'Elle est fausse seulement si l’hypothèse est vraie et la conclusion fausse.'],
            ['Quelle est la négation de P ⇒ Q ?', ['non P ⇒ non Q', 'P et non Q', 'non P et Q', 'Q ⇒ P'], 1, 'non(P ⇒ Q) ≡ non(non P ou Q) ≡ P et non Q.'],
            ['Quelle est la contraposée de P ⇒ Q ?', ['Q ⇒ P', 'non P ⇒ non Q', 'non Q ⇒ non P', 'P ⇒ non Q'], 2, 'La contraposée inverse et nie : non Q ⇒ non P, équivalente à l’implication de départ.'],
            ['La réciproque de P ⇒ Q lui est toujours équivalente.', ['Vrai', 'Faux'], 1, 'Seule la contraposée est équivalente : « s’il pleut, la rue est mouillée » n’entraîne pas la réciproque.'],
            ['Que vaut non(P ou Q) selon De Morgan ?', ['non P ou non Q', 'non P et non Q', 'P et Q', 'non P ou Q'], 1, 'La négation d’un OU est le ET des négations.'],
            ['Laquelle de ces formules est une tautologie ?', ['P et non P', 'P ou non P', 'P ⇒ non P', 'P ⇔ non P'], 1, 'Le tiers exclu est toujours vrai ; P et non P est une contradiction.'],
            ['Que vaut P ⇔ Q quand P et Q sont tous deux faux ?', ['Faux', 'Vrai', 'Indéterminé', 'Cela dépend de la formule'], 1, 'L’équivalence est vraie quand les deux ont la même valeur.'],
            ['Combien de lignes compte la table de vérité d’une formule à 4 variables ?', ['4', '8', '16', '24'], 2, '2 puissance 4 = 16 combinaisons.'],
            ['« S’il pleut, la rue est mouillée. » La rue est mouillée. Peut-on conclure qu’il pleut ?', ['Oui, par contraposée', 'Oui, par réciproque', 'Non, cela revient à utiliser la réciproque', 'Oui, par De Morgan'], 2, 'De Q vrai et P ⇒ Q on ne déduit rien sur P : la rue peut être mouillée pour une autre raison.'],
            ['Que vaut (P ou Q) et non(P et Q) pour P = V et Q = V ?', ['Vrai', 'Faux', 'Indéterminé', 'Cela dépend de la ligne'], 1, 'P ou Q est vrai mais non(P et Q) est faux : la conjonction est fausse (c’est le OU exclusif).'],
            ['Que vaut la formule P et non P ?', ['Toujours vraie', 'Toujours fausse', 'Vraie si P est vraie', 'Indéterminée'], 1, 'C’est une contradiction : l’une des deux composantes est fausse dans tous les cas.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les ensembles, relations et fonctions',
          axe: 'Mathématiques pour l’informatique — 1re année',
          lecon: {
            titre: 'Le langage des ensembles et des correspondances',
            cours: `Un **ensemble** est une collection d’objets distincts, ses **éléments**. On note x ∈ E « x appartient à E », et A ⊂ E « A est inclus dans E » (tout élément de A est dans E). Le **cardinal** |E| est le nombre d’éléments d’un ensemble fini. L’ensemble vide ∅ n’a aucun élément.

## Opérations sur les ensembles
- **Union** A ∪ B : éléments dans A ou dans B. **Intersection** A ∩ B : éléments dans les deux.
- **Différence** A − B : éléments de A qui ne sont pas dans B. Avec A = {1, 2, 3} et B = {2, 3, 4} : A − B = {1}.
- **Complémentaire** de A dans E : les éléments de E qui ne sont pas dans A.
- **Produit cartésien** A × B : l’ensemble des couples (a, b). Son cardinal est **|A| × |B|** : 3 × 4 = 12.
- **Ensemble des parties** P(E) : l’ensemble de tous les sous-ensembles de E. Si |E| = n, alors |P(E)| = **2 puissance n** : 16 pour n = 4.

Formule du **crible** pour deux ensembles : **|A ∪ B| = |A| + |B| − |A ∩ B|**. Avec 5, 4 et 2 : 5 + 4 − 2 = 7.

## Les relations binaires
Une **relation binaire** R sur E est une partie de E × E : on écrit x R y quand le couple (x, y) y appartient. On étudie ses propriétés :
| Propriété | Définition |
| Réflexive | pour tout x, x R x |
| Symétrique | x R y entraîne y R x |
| Antisymétrique | x R y et y R x entraînent x = y |
| Transitive | x R y et y R z entraînent x R z |

- Une **relation d’équivalence** est réflexive, symétrique et transitive. Elle partitionne E en **classes d’équivalence**. Exemple : la congruence modulo 3 sur les entiers (a ~ b si a − b est multiple de 3) a **3 classes** : celles des restes 0, 1 et 2.
- Une **relation d’ordre** est réflexive, antisymétrique et transitive. Exemples : ≤ sur les réels, l’inclusion sur les parties, la divisibilité sur les entiers strictement positifs (symétrique ? non : 2 divise 4, mais 4 ne divise pas 2).

## Les fonctions
Une **fonction** f de E vers F associe à **chaque** élément x de E **un seul** élément f(x) de F. E est l’ensemble de départ, F d’arrivée ; f(x) est l’**image** de x, et x un **antécédent** de f(x).
- **Injective** : deux éléments distincts ont des images distinctes (chaque élément d’arrivée a au plus un antécédent).
- **Surjective** : tout élément de F a au moins un antécédent.
- **Bijective** : injective et surjective ; chaque élément de F a **exactement un** antécédent, et l’on peut définir la **réciproque** f⁻¹.

Exemples : x ↦ x² de ℝ dans ℝ n’est **pas injective** (f(2) = f(−2) = 4) et **pas surjective** (aucun carré négatif). x ↦ x + 1 de ℕ dans ℕ est injective mais **pas surjective** (0 n’a pas d’antécédent). Entre deux ensembles finis, une bijection impose le **même cardinal** ; le nombre de bijections de {1, 2, 3} sur {a, b, c} est 3 ! = 6.

La **composée** g∘f se calcule en appliquant f puis g : (g∘f)(x) = g(f(x)). Avec f(x) = x + 1 et g(x) = 2x, (g∘f)(3) = g(4) = 8, alors que (f∘g)(3) = f(6) = 7 : la composition n’est pas commutative.

## Lien avec l’informatique
Une table de base de données est une relation ; un dictionnaire Python est une fonction (clé vers valeur) ; une fonction de hachage est une application d’un grand ensemble dans un petit, donc non injective.

> Un ensemble, c’est ce que l’on peut compter ; une fonction, c’est ce qui relie : tout le reste s’en déduit.

!> L’erreur classique : confondre ordre et équivalence. La relation « est inférieure ou égale à » est réflexive, transitive et antisymétrique, mais **pas symétrique** : ce n’est donc pas une équivalence.

## Cas pratique
*Situation.* Sur E = {0, 1, 2, 3, 4, 5, 6, 7, 8}, on définit x ~ y si x − y est multiple de 3. Déterminer les classes.

*Analyse.* La relation est réflexive (x − x = 0), symétrique (si 3 divise x − y, il divise y − x) et transitive (la somme de deux multiples de 3 en est un) : c’est une relation d’équivalence. Les classes se lisent par le reste de la division par 3 : {0, 3, 6}, {1, 4, 7} et {2, 5, 8}.

*Conclusion.* Il y a **3 classes** de 3 éléments, qui forment une partition de E : 3 × 3 = 9 éléments en tout. Toute relation d’équivalence découpe ainsi son ensemble en blocs disjoints, une idée qu’on retrouve dans la congruence modulo n.`,
          },
          questions: [
            ['Si |A| = 5, |B| = 4 et |A ∩ B| = 2, que vaut |A ∪ B| ?', ['9', '7', '11', '3'], 1, '5 + 4 − 2 = 7, d’après la formule du crible.'],
            ['Combien de parties possède un ensemble de 4 éléments ?', ['8', '12', '16', '24'], 2, '2 puissance 4 = 16, en comptant l’ensemble vide et l’ensemble entier.'],
            ['Quel est le cardinal de A × B si |A| = 3 et |B| = 4 ?', ['7', '12', '34', '81'], 1, 'Le produit cartésien contient 3 × 4 couples.'],
            ['Avec A = {1, 2, 3} et B = {2, 3, 4}, que vaut A − B ?', ['{1}', '{4}', '{2, 3}', '{1, 4}'], 0, 'Seul 1 appartient à A sans appartenir à B.'],
            ['Quelles propriétés définissent une relation d’équivalence ?', ['Réflexive, symétrique, transitive', 'Réflexive, antisymétrique, transitive', 'Symétrique et antisymétrique', 'Transitive seulement'], 0, 'Réflexive, symétrique et transitive ; avec l’antisymétrie, c’est une relation d’ordre.'],
            ['Quelle propriété la relation « x divise y » sur les entiers strictement positifs n’a-t-elle pas ?', ['Réflexive', 'Transitive', 'Antisymétrique', 'Symétrique'], 3, '2 divise 4, mais 4 ne divise pas 2 : elle n’est pas symétrique.'],
            ['Combien de classes la congruence modulo 3 définit-elle sur les entiers ?', ['2', '3', '6', 'Une infinité'], 1, 'Une classe par reste possible : 0, 1 et 2.'],
            ['La fonction f(x) = x² de ℝ dans ℝ est-elle injective ?', ['Oui', 'Non, car f(2) = f(−2)', 'Oui, car elle est croissante', 'Non, car elle n’est pas définie en 0'], 1, 'Deux antécédents distincts, 2 et −2, ont la même image 4.'],
            ['La fonction f(x) = x + 1 de ℕ dans ℕ est…', ['Bijective', 'Surjective mais pas injective', 'Injective mais pas surjective', 'Ni injective ni surjective'], 2, 'Deux entiers distincts ont des images distinctes, mais 0 n’a pas d’antécédent.'],
            ['Combien existe-t-il de bijections de {1, 2, 3} sur {a, b, c} ?', ['3', '6', '9', '27'], 1, 'Il y a 3 choix pour l’image de 1, 2 pour celle de 2, 1 pour celle de 3 : 3 ! = 6.'],
            ['Avec f(x) = x + 1 et g(x) = 2x, que vaut (g∘f)(3) ?', ['7', '8', '6', '9'], 1, 'On applique d’abord f : 4, puis g : 8.'],
            ['La relation ≤ sur les réels est une relation d’ordre.', ['Vrai', 'Faux'], 0, 'Elle est réflexive, antisymétrique et transitive.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le raisonnement par récurrence',
          axe: 'Mathématiques pour l’informatique — 1re année',
          lecon: {
            titre: 'Démontrer pour tous les entiers en deux étapes',
            cours: `Comment prouver une propriété P(n) pour **tous** les entiers n, alors qu’on ne peut en vérifier qu’un nombre fini à la main ? Le **raisonnement par récurrence** repose sur la structure des entiers : on les atteint tous en partant de 0 et en ajoutant 1 à chaque pas. C’est l’outil fondamental pour prouver une formule, une divisibilité, ou la correction d’un programme.

## Le principe
Pour montrer P(n) pour tout entier n supérieur ou égal à n0 :
1. **Initialisation** : on vérifie P(n0).
2. **Hérédité** : on démontre que, pour tout n supérieur ou égal à n0, **P(n) ⇒ P(n+1)**. On suppose P(n) vraie (**hypothèse de récurrence**) et on en déduit P(n+1).
3. **Conclusion** : P(n) est vraie pour tout n supérieur ou égal à n0.

L’image est celle des **dominos** : le premier tombe (initialisation) et chacun fait tomber le suivant (hérédité) ; donc tous tombent. Les **deux** étapes sont indispensables. Sans initialisation, la preuve est invalide : la propriété P(n) : « n = n + 1 » est héréditaire (si n = n + 1, alors n + 1 = n + 2), mais elle est fausse pour tout n, car l’initialisation échoue.

## Premier exemple : la somme des entiers
Propriété : 1 + 2 + … + n = n(n + 1) / 2. Initialisation (n = 1) : 1 = 1 × 2 / 2. Hérédité : si la formule est vraie au rang n, alors 1 + … + n + (n + 1) = n(n + 1)/2 + (n + 1) = (n + 1)(n + 2)/2, ce qui est la formule au rang n + 1. Conséquences : pour n = 10, 55 ; pour n = 100, 5 050.

## Autres formules classiques
- Somme des n premiers impairs : 1 + 3 + 5 + … + (2n − 1) = n². Pour n = 5 : 1 + 3 + 5 + 7 + 9 = 25.
- Somme des carrés : 1² + 2² + … + n² = n(n + 1)(2n + 1) / 6. Pour n = 4 : 4 × 5 × 9 / 6 = 30, soit 1 + 4 + 9 + 16.
- Suite géométrique : 1 + 2 + 4 + … + 2 puissance n = 2 puissance (n+1) − 1.
- Divisibilité : 4 puissance n − 1 est divisible par 3. Hérédité : 4 puissance (n+1) − 1 = 4 × (4 puissance n − 1) + 3, somme de deux multiples de 3.

## La récurrence forte
Pour certaines propriétés, il faut supposer P vraie pour **tous les rangs** jusqu’à n, et non seulement au rang n. On démontre alors « P(0), …, P(n) ⇒ P(n + 1) ». C’est le bon outil pour les suites où un terme dépend de plusieurs précédents (Fibonacci) ou pour montrer que tout entier supérieur à 1 est un produit de nombres premiers.

## Récurrence et suites
Une suite définie par récurrence, comme u(0) = 1 et u(n + 1) = 2 u(n) + 1, donne 1, 3, 7, 15 : u(3) = 15. On conjecture u(n) = 2 puissance (n+1) − 1 et on le **prouve** par récurrence : si u(n) = 2 puissance (n+1) − 1, alors u(n + 1) = 2 × (2 puissance (n+1) − 1) + 1 = 2 puissance (n+2) − 1.

## Lien avec la programmation
Un **invariant de boucle** se démontre par récurrence sur le nombre de tours, et la correction d’une fonction **récursive** par récurrence sur la taille de l’argument : le cas de base correspond à l’initialisation, l’appel récursif à l’hérédité.

> La récurrence prouve l’infini avec deux preuves finies : un point de départ, et un pas.

!> L’erreur classique : « démontrer » l’hérédité en supposant ce qu’on veut prouver pour tout n. On suppose P(n) pour un n **fixé** et l’on démontre P(n + 1).

## Cas pratique
*Situation.* Démontrer que 1 + 3 + 5 + … + (2n − 1) = n² pour tout entier n supérieur ou égal à 1.

*Analyse.* Initialisation : pour n = 1, le membre de gauche vaut 1 et celui de droite 1² = 1. Hérédité : on suppose la formule au rang n. Au rang n + 1, la somme vaut n² + (2(n + 1) − 1) = n² + 2n + 1 = (n + 1)². C’est la formule au rang n + 1.

*Conclusion.* Par récurrence, la somme des n premiers nombres impairs vaut n² pour tout n supérieur ou égal à 1. Géométriquement, un carré de côté n + 1 s’obtient en ajoutant à un carré de côté n une équerre de 2n + 1 unités.`,
          },
          questions: [
            ['Quelles sont les deux étapes d’une démonstration par récurrence ?', ['Hypothèse et conclusion', 'Initialisation et hérédité', 'Calcul et vérification', 'Contraposée et absurde'], 1, 'On vérifie le premier rang, puis on prouve que la propriété se transmet de n à n + 1.'],
            ['Que vaut 1 + 2 + 3 + … + 100 ?', ['5 000', '5 050', '5 100', '10 000'], 1, 'n(n + 1) / 2 avec n = 100 : 100 × 101 / 2 = 5 050.'],
            ['Que vaut 1 + 2 + … + 10 ?', ['45', '50', '55', '66'], 2, '10 × 11 / 2 = 55.'],
            ['Que suppose-t-on dans l’étape d’hérédité ?', ['P(n + 1) pour tout n', 'P(n) pour un n fixé, afin de démontrer P(n + 1)', 'P(0) uniquement', 'Que la propriété est fausse'], 1, 'C’est l’hypothèse de récurrence : P(n) vraie, d’où l’on déduit P(n + 1).'],
            ['Que vaut la somme des 5 premiers entiers impairs 1 + 3 + 5 + 7 + 9 ?', ['16', '25', '20', '45'], 1, 'La somme des n premiers impairs vaut n², ici 5² = 25.'],
            ['Pour prouver 2 puissance n ≥ n + 1 pour tout n ≥ 0, quelle est l’initialisation ?', ['n = 1 : 2 ≥ 2', 'n = 0 : 1 ≥ 1', 'n = 2 : 4 ≥ 3', 'Il n’y en a pas'], 1, 'Le premier rang est n = 0 : 2 puissance 0 = 1 et 0 + 1 = 1, donc 1 ≥ 1.'],
            ['Soit P(n) : « n = n + 1 ». L’hérédité est vraie. Pourquoi P n’est-elle pas vraie pour tout n ?', ['L’hérédité est fausse', 'L’initialisation échoue', 'La récurrence ne s’applique pas aux entiers', 'Elle l’est, par récurrence'], 1, 'Sans initialisation valide, la chaîne d’implications ne part de rien.'],
            ['Que signifie la récurrence forte ?', ['On suppose P(k) pour tous les rangs k jusqu’à n pour prouver P(n + 1)', 'On répète la preuve deux fois', 'On prouve P(n) seulement pour les n pairs', 'On supprime l’initialisation'], 0, 'On utilise tous les rangs précédents, et non le seul rang n.'],
            ['Pour montrer que 4 puissance n − 1 est divisible par 3, comment écrit-on 4 puissance (n+1) − 1 ?', ['4 × (4 puissance n − 1) + 3', '(4 puissance n − 1) + 1', '4 + (4 puissance n − 1)', '3 × (4 puissance n − 1)'], 0, '4 × 4 puissance n − 4 + 3 : somme de deux multiples de 3 si 3 divise 4 puissance n − 1.'],
            ['Que vaut n(n + 1)(2n + 1) / 6 pour n = 4 ?', ['20', '24', '30', '36'], 2, '4 × 5 × 9 / 6 = 30, soit la somme 1 + 4 + 9 + 16 des carrés.'],
            ['Un invariant de boucle se démontre par récurrence sur le nombre de tours.', ['Vrai', 'Faux'], 0, 'Le tour 0 est l’initialisation, et un tour quelconque joue le rôle de l’hérédité.'],
            ['Avec u(0) = 1 et u(n + 1) = 2 u(n) + 1, que vaut u(3) ?', ['7', '15', '9', '13'], 1, 'La suite est 1, 3, 7, 15, soit 2 puissance 4 − 1.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le dénombrement',
          axe: 'Mathématiques pour l’informatique — 1re année',
          lecon: {
            titre: 'Compter sans énumérer : arrangements et combinaisons',
            cours: `Le **dénombrement** compte les éléments d’un ensemble fini sans les écrire un par un. Il sert à évaluer la taille d’un espace de recherche (mots de passe, configurations), la complexité d’un algorithme, ou à calculer des probabilités. On compte avec un petit nombre de principes, qu’il faut savoir choisir.

## Les deux principes de base
- **Principe additif** : si un choix se fait **soit** parmi a possibilités, **soit** parmi b autres, sans recouvrement, il y a a + b possibilités.
- **Principe multiplicatif** : si l’on fait **successivement** des choix indépendants à a, b, c possibilités, il y a a × b × c résultats. Un menu à 3 entrées, 4 plats et 2 desserts offre 3 × 4 × 2 = **24** repas.

## Listes avec répétition
Un code à k positions, chacune prise parmi n symboles, avec répétitions autorisées : **n puissance k** possibilités. Les codes à 3 chiffres (0 à 9) sont au nombre de 10 puissance 3 = **1 000** ; ceux à 4 chiffres, 10 000. Un ensemble de n éléments possède **2 puissance n parties** (chaque élément est dedans ou dehors) : 32 pour 5 éléments.

## Permutations
Une **permutation** de n objets distincts est un ordre de ces objets : il y en a **n !** = n × (n−1) × … × 1, avec 0 ! = 1. Ainsi 5 ! = 120. Les anagrammes de « CHAT », dont les lettres sont distinctes, sont au nombre de 4 ! = **24**.

## Arrangements
Un **arrangement** de k éléments pris parmi n est une suite **ordonnée** de k éléments **distincts**. Leur nombre est **A(n, k) = n ! / (n − k) !**, c’est-à-dire n × (n−1) × … × (n−k+1). Le podium d’une course à 5 coureurs, 3 places : A(5, 3) = 5 × 4 × 3 = **60**. Les codes à 4 chiffres tous différents : 10 × 9 × 8 × 7 = 5 040.

## Combinaisons
Une **combinaison** de k éléments parmi n est une **partie** de k éléments : l’**ordre ne compte pas**. Leur nombre est le coefficient binomial **C(n, k) = n ! / (k ! (n − k) !)**, aussi noté « k parmi n ». Chaque combinaison correspond à k ! arrangements, d’où C(n, k) = A(n, k) / k !.
| n / k | 0 | 1 | 2 | 3 | 4 |
| 4 | 1 | 4 | 6 | 4 | 1 |
| 5 | 1 | 5 | 10 | 10 | 5 |
| 6 | 1 | 6 | 15 | 20 | 15 |

Propriétés : **C(n, k) = C(n, n − k)** (choisir ceux qu’on prend ou ceux qu’on laisse) ; la relation de **Pascal** C(n, k) + C(n, k + 1) = C(n + 1, k + 1) : C(5, 2) + C(5, 3) = 10 + 10 = 20 = C(6, 3). Le **binôme de Newton** (a + b) puissance n = somme des C(n, k) a puissance k b puissance (n−k) donne la somme des coefficients, 2 puissance n.

## Comment choisir ?
- L’ordre compte, répétitions autorisées : n puissance k.
- L’ordre compte, sans répétition : arrangements.
- Tous les objets rangés dans un ordre : permutations.
- L’ordre ne compte pas, sans répétition : combinaisons.

## Le principe des tiroirs
Si l’on range **n + 1** objets (ou plus) dans **n** tiroirs, un tiroir au moins contient deux objets. Avec 13 chaussettes dans 12 tiroirs, deux chaussettes partagent un tiroir. Ce principe, simple, prouve de nombreux résultats d’existence, par exemple l’existence de collisions dans une fonction de hachage.

> Compter, c’est répondre à deux questions : l’ordre compte-t-il ? les répétitions sont-elles permises ?

!> L’erreur classique : utiliser un arrangement quand l’ordre est indifférent. Pour choisir un comité de 3 personnes, on compte des combinaisons, non des arrangements : sinon chaque comité est compté 3 ! = 6 fois.

## Cas pratique
*Situation.* Une association de 8 membres doit choisir un comité de 3 personnes, puis, parmi ces trois, un président, un trésorier et un secrétaire.

*Analyse.* Le comité est une partie de 3 éléments parmi 8 : C(8, 3) = 8 × 7 × 6 / (3 × 2 × 1) = 336 / 6 = 56. Si l’on attribue directement les trois rôles distincts à trois membres, l’ordre compte : A(8, 3) = 8 × 7 × 6 = 336 possibilités.

*Conclusion.* On retrouve la relation A(8, 3) = C(8, 3) × 3 ! : 56 × 6 = 336. Chaque comité de 3 personnes peut en effet être organisé de 6 façons en tenant compte des fonctions.`,
          },
          questions: [
            ['Que vaut 5 ! ?', ['25', '60', '120', '720'], 2, '5 × 4 × 3 × 2 × 1 = 120.'],
            ['Combien d’arrangements de 3 éléments pris parmi 5 existe-t-il ?', ['10', '15', '60', '125'], 2, 'A(5, 3) = 5 × 4 × 3 = 60.'],
            ['Que vaut C(6, 2) ?', ['12', '15', '30', '36'], 1, 'C(6, 2) = 6 × 5 / 2 = 15.'],
            ['Que vaut C(10, 7) ?', ['120', '210', '720', '35'], 0, 'C(10, 7) = C(10, 3) = 10 × 9 × 8 / 6 = 120.'],
            ['Combien de codes à 3 chiffres (0 à 9), les répétitions étant permises ?', ['720', '1 000', '30', '999'], 1, '10 puissance 3 = 1 000.'],
            ['Combien d’anagrammes (mots, même sans sens) du mot CHAT ?', ['4', '12', '24', '16'], 2, 'Quatre lettres distinctes : 4 ! = 24.'],
            ['Combien de parties compte un ensemble de 5 éléments ?', ['10', '25', '32', '120'], 2, '2 puissance 5 = 32.'],
            ['13 chaussettes sont rangées dans 12 tiroirs. Que garantit le principe des tiroirs ?', ['Un tiroir reste vide', 'Au moins un tiroir contient deux chaussettes', 'Chaque tiroir contient une chaussette', 'Deux tiroirs sont vides'], 1, 'Avec n + 1 objets dans n tiroirs, un tiroir au moins en contient deux.'],
            ['Que vaut C(5, 2) + C(5, 3) ?', ['10', '20', '15', '30'], 1, '10 + 10 = 20, soit C(6, 3), d’après la relation de Pascal.'],
            ['Six personnes se serrent toutes la main une fois. Combien de poignées de main ?', ['12', '15', '30', '36'], 1, 'On choisit des paires sans ordre : C(6, 2) = 15.'],
            ['Un menu propose 3 entrées, 4 plats et 2 desserts. Combien de repas complets ?', ['9', '12', '24', '14'], 2, 'Principe multiplicatif : 3 × 4 × 2 = 24.'],
            ['Combien de mains de 2 cartes peut-on tirer dans un jeu de 32 cartes (l’ordre ne compte pas) ?', ['62', '496', '992', '1 024'], 1, 'C(32, 2) = 32 × 31 / 2 = 496.'],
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
