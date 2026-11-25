// MATHÉMATIQUES ET STATISTIQUES — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-statistiques`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse). Les formules s’écrivent en texte (×, ÷, puissances avec ^).

const brut = {
  slug: 'aes-statistiques',
  nom: 'Mathématiques et statistiques',

  titreMigration: 'MATHÉMATIQUES ET STATISTIQUES L2 AES — DEUX VARIABLES, PROBABILITÉS, MATHÉMATIQUES FINANCIÈRES (3 chapitres)',

  motif: `Contenu de la matière aes-statistiques de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : les statistiques à deux variables et la corrélation ; les probabilités ; les
mathématiques financières. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un
exercice corrigé avec calculs détaillés, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les statistiques à deux variables et la corrélation',
          axe: 'Mathématiques et statistiques — 2e année',
          lecon: {
            titre: 'Covariance, corrélation linéaire et droite de régression',
            cours: `Une **série statistique double** associe à chaque individu deux caractères quantitatifs, notés x et y (par exemple le revenu et la consommation). On cherche à savoir s’il existe une **liaison** entre eux et à la quantifier.

## Le nuage de points et les moments
Le **nuage de points** représente les couples (xᵢ ; yᵢ) dans un repère. Pour n observations :
| Grandeur | Formule |
| **Moyenne de x** | somme des xᵢ ÷ n |
| **Variance de x** | (somme des xᵢ²) ÷ n − (moyenne de x)² |
| **Écart-type** | σx = racine carrée de la variance |
| **Covariance** | cov(x ; y) = (somme des xᵢ × yᵢ) ÷ n − (moyenne de x) × (moyenne de y) |

La covariance est positive si x et y varient dans le même sens, négative dans le sens contraire, voisine de zéro en l’absence de liaison linéaire.

## Le coefficient de corrélation linéaire
r = cov(x ; y) ÷ (σx × σy), avec **−1 ≤ r ≤ 1**.
- r proche de **+1** : forte liaison linéaire croissante ;
- r proche de **−1** : forte liaison linéaire décroissante ;
- r proche de **0** : pas de liaison **linéaire** (il peut exister une liaison non linéaire).

On considère généralement la liaison comme forte lorsque |r| dépasse environ 0,8, mais ce seuil dépend du contexte.

## La droite de régression (méthode des moindres carrés)
La droite de régression **de y en x** a pour équation **y = a × x + b**, avec :
- a = cov(x ; y) ÷ variance de x ;
- b = moyenne de y − a × moyenne de x.

Elle passe par le **point moyen** G (moyenne de x ; moyenne de y) et minimise la somme des carrés des écarts verticaux. Le **coefficient de détermination** R² = r² représente la part de la variance de y expliquée par le modèle linéaire.

On peut l’utiliser pour **prévoir** y à partir de x, mais surtout à l’intérieur de la plage observée : l’**extrapolation** est risquée.

## Corrélation et causalité
Une corrélation, même forte, ne prouve pas une **causalité** : elle peut venir d’un hasard, d’une **variable cachée** ou d’un lien inverse. Exemple classique : les ventes de glaces et le nombre de noyades augmentent ensemble en été, sans que l’un cause l’autre ; la cause commune est la chaleur.

> Retenir : r mesure la force d’une liaison linéaire, a donne la pente de la droite, et aucune corrélation ne dit à elle seule qui cause quoi.

!> L’erreur classique : conclure qu’il n’y a aucune liaison quand r est proche de 0. Il peut exister une relation non linéaire (par exemple en parabole) que r ne détecte pas.

## Exercice corrigé
*Énoncé.* On observe cinq couples : x = 1, 2, 3, 4, 5 et y = 2, 3, 5, 6, 9.

*Calculs.*
- Moyenne de x = 15 ÷ 5 = 3 ; moyenne de y = 25 ÷ 5 = 5.
- Variance de x = (1 + 4 + 9 + 16 + 25) ÷ 5 − 9 = 11 − 9 = 2.
- Somme des xᵢ × yᵢ = 2 + 6 + 15 + 24 + 45 = 92, donc cov = 92 ÷ 5 − 3 × 5 = 18,4 − 15 = 3,4.
- Variance de y = (4 + 9 + 25 + 36 + 81) ÷ 5 − 25 = 31 − 25 = 6.
- r = 3,4 ÷ (racine de 2 × racine de 6) = 3,4 ÷ racine de 12, soit environ 0,98.
- a = 3,4 ÷ 2 = 1,7 ; b = 5 − 1,7 × 3 = −0,1. Droite : y = 1,7 × x − 0,1.
- R² = 3,4² ÷ (2 × 6) = 11,56 ÷ 12, soit environ 0,96.
- Prévision pour x = 6 : y = 1,7 × 6 − 0,1 = 10,1.

*Conclusion.* La liaison est très forte et croissante ; 96 % de la variation de y s’explique par x dans ce modèle linéaire.`,
          },
          questions: [
            ['Entre quelles valeurs le coefficient de corrélation linéaire est-il compris ?', ['0 et 1', '−1 et 1', '−10 et 10', '0 et 100'], 1, 'Par construction, r est compris entre −1 et 1.'],
            ['Un coefficient de corrélation de −0,92 indique…', ['Une forte liaison linéaire décroissante', 'Une absence de liaison', 'Une forte liaison croissante', 'Une erreur de calcul'], 0, 'Un signe négatif traduit une liaison décroissante, et 0,92 en valeur absolue une liaison forte.'],
            ['Comment se calcule le coefficient de corrélation linéaire ?', ['cov(x ; y) ÷ (σx × σy)', 'cov(x ; y) × σx × σy', 'variance de x ÷ variance de y', 'moyenne de x ÷ moyenne de y'], 0, 'On divise la covariance par le produit des écarts-types.'],
            ['Quelle est la formule de la pente a de la droite de régression de y en x ?', ['cov(x ; y) ÷ variance de x', 'cov(x ; y) ÷ variance de y', 'variance de x ÷ cov(x ; y)', 'moyenne de y ÷ moyenne de x'], 0, 'a = cov(x ; y) ÷ V(x).'],
            ['Moyenne de x = 3, moyenne de y = 5, a = 1,7. Quelle est la valeur de b ?', ['−0,1', '0,1', '1,7', '5'], 0, 'b = 5 − 1,7 × 3 = −0,1.'],
            ['Par quel point remarquable passe toujours la droite de régression ?', ['L’origine du repère', 'Le point moyen (moyenne de x ; moyenne de y)', 'Le point de plus grand y', 'Le point de plus petit x'], 1, 'La droite des moindres carrés passe par le point moyen G du nuage.'],
            ['Avec y = 1,7 × x − 0,1, quelle valeur de y prévoit-on pour x = 6 ?', ['9,5', '10,1', '10,2', '11'], 1, '1,7 × 6 − 0,1 = 10,1.'],
            ['Quel est le coefficient de détermination quand r = 0,9 ?', ['0,45', '0,81', '0,9', '1,8'], 1, 'R² = r² = 0,81 : 81 % de la variance de y est expliquée.'],
            ['Une forte corrélation entre deux variables prouve…', ['Un lien de causalité', 'Rien de certain quant à la causalité', 'Que x est la cause de y', 'Que y est la cause de x'], 1, 'La corrélation ne démontre pas la causalité : variable cachée, hasard ou lien inverse sont possibles.'],
            ['Si r est proche de 0, on peut conclure que…', ['Il n’y a aucune relation entre x et y', 'Il n’y a pas de liaison linéaire notable', 'La droite de régression est parfaite', 'Les variables sont indépendantes avec certitude'], 1, 'Une relation non linéaire peut exister malgré un r proche de 0.'],
            ['Que signifie une covariance positive ?', ['x et y tendent à varier dans le même sens', 'x et y varient en sens contraire', 'x est constant', 'y est constant'], 0, 'Quand l’une augmente, l’autre tend à augmenter aussi.'],
            ['Pourquoi l’extrapolation d’une droite de régression est-elle risquée ?', ['Parce que la relation observée peut ne plus être valable hors de la plage des données', 'Parce que la droite n’existe pas', 'Parce que la covariance est toujours nulle', 'Parce que le coefficient r change de signe'], 0, 'Le modèle n’a été ajusté que sur l’intervalle des valeurs observées.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les probabilités',
          axe: 'Mathématiques et statistiques — 2e année',
          lecon: {
            titre: 'Probabilités conditionnelles, variables aléatoires et loi binomiale',
            cours: `Le calcul des **probabilités** modélise les phénomènes aléatoires. Une **expérience aléatoire** a un ensemble de résultats possibles appelé **univers** Ω ; un **événement** est une partie de cet univers.

## Les règles de base
- **Équiprobabilité** : P(A) = nombre de cas favorables ÷ nombre de cas possibles, avec 0 ≤ P(A) ≤ 1.
- **Événement contraire** : P(non A) = 1 − P(A).
- **Réunion** : P(A ou B) = P(A) + P(B) − P(A et B).
- **Événements incompatibles** (jamais réalisés ensemble) : P(A ou B) = P(A) + P(B).

## Les probabilités conditionnelles
La probabilité de A sachant B (avec P(B) non nulle) est :

P(A | B) = P(A et B) ÷ P(B).

Deux événements sont **indépendants** si P(A et B) = P(A) × P(B), c’est-à-dire si la connaissance de B ne modifie pas la probabilité de A.

La **formule des probabilités totales** découpe l’univers en événements B et non B :
P(A) = P(B) × P(A | B) + P(non B) × P(A | non B).

La **formule de Bayes** inverse le conditionnement :
P(B | A) = P(B) × P(A | B) ÷ P(A).

## Les variables aléatoires discrètes
Une variable aléatoire X prend des valeurs xᵢ avec les probabilités pᵢ (dont la somme vaut 1).
- **Espérance** : E(X) = somme des xᵢ × pᵢ ; elle représente la valeur moyenne à long terme.
- **Variance** : V(X) = E(X²) − [E(X)]² ; **écart-type** σ = racine carrée de V(X).

*Exemple.* Un jeu rapporte 10 euros avec une probabilité de 0,1 et 0 euro sinon, pour une mise de 2 euros. E(X) = 10 × 0,1 + 0 × 0,9 = 1 euro. Le gain moyen est de 1 euro pour une mise de 2 euros : le jeu est défavorable au joueur.

## La loi binomiale
Si l’on répète **n épreuves identiques et indépendantes**, chacune ayant deux issues (succès avec la probabilité p, échec avec 1 − p), le nombre de succès X suit la **loi binomiale** B(n ; p) :

P(X = k) = C(n ; k) × p^k × (1 − p)^(n − k), avec C(n ; k) = n! ÷ (k! × (n − k)!).

Espérance E(X) = n × p ; variance V(X) = n × p × (1 − p).

## La loi normale
Les phénomènes issus de nombreuses petites causes (tailles, erreurs de mesure) suivent souvent une **loi normale** N(m ; σ), en forme de cloche symétrique autour de m. Environ **68 %** des valeurs se situent dans l’intervalle [m − σ ; m + σ], environ **95 %** dans [m − 2σ ; m + 2σ]. On se ramène à la loi normale centrée réduite par T = (X − m) ÷ σ.

> Retenir : une probabilité conditionnelle se calcule en rapportant l’événement commun à la probabilité de la condition.

!> L’erreur classique : confondre P(A | B) et P(B | A). La probabilité d’être positif sachant qu’on est malade n’est pas la probabilité d’être malade sachant qu’on est positif.

## Exercice corrigé
*Énoncé 1.* Une maladie touche 1 % de la population. Un test est positif pour 95 % des malades et pour 10 % des personnes non malades. Quelle est la probabilité d’être malade quand le test est positif ?

*Calculs.* P(M) = 0,01 ; P(+ | M) = 0,95 ; P(+ | non M) = 0,10.
- P(+) = 0,01 × 0,95 + 0,99 × 0,10 = 0,0095 + 0,099 = 0,1085.
- P(M | +) = 0,0095 ÷ 0,1085, soit environ 0,088 (8,8 %).

*Énoncé 2.* On lance 5 fois une pièce équilibrée. Probabilité d’obtenir exactement 2 fois face ?

*Calculs.* X suit B(5 ; 0,5). P(X = 2) = C(5 ; 2) × 0,5² × 0,5³ = 10 × 0,03125 = 0,3125.

*Conclusion.* Un test même fiable donne beaucoup de faux positifs quand la maladie est rare : seulement 8,8 % des positifs sont réellement malades.`,
          },
          questions: [
            ['Quelle est la probabilité de tirer un as dans un jeu de 32 cartes ?', ['1/4', '1/8', '1/32', '1/16'], 1, 'Il y a 4 as sur 32 cartes : 4 ÷ 32 = 1/8.'],
            ['P(A) = 0,3. Quelle est la probabilité de l’événement contraire ?', ['0,3', '0,7', '1,3', '0,03'], 1, '1 − 0,3 = 0,7.'],
            ['P(A) = 0,4, P(B) = 0,5, P(A et B) = 0,2. Que vaut P(A ou B) ?', ['0,7', '0,9', '0,2', '1,1'], 0, '0,4 + 0,5 − 0,2 = 0,7.'],
            ['Comment se définit P(A | B) ?', ['P(A et B) ÷ P(B)', 'P(A et B) ÷ P(A)', 'P(A) × P(B)', 'P(A) + P(B)'], 0, 'On rapporte la probabilité de l’intersection à celle de la condition.'],
            ['À quelle condition A et B sont-ils indépendants ?', ['P(A et B) = P(A) × P(B)', 'P(A et B) = 0', 'P(A) = P(B)', 'P(A ou B) = 1'], 0, 'L’indépendance signifie que connaître B ne change pas la probabilité de A.'],
            ['Un jeu rapporte 10 euros avec la probabilité 0,1 et 0 euro sinon. Quelle est l’espérance de gain ?', ['0,1 euro', '1 euro', '5 euros', '10 euros'], 1, '10 × 0,1 + 0 × 0,9 = 1 euro.'],
            ['Dans le test de l’exercice, P(+) = 0,1085 et P(M et +) = 0,0095. Que vaut P(M | +) ?', ['Environ 8,8 %', 'Environ 95 %', 'Environ 50 %', 'Environ 1 %'], 0, '0,0095 ÷ 0,1085 est voisin de 0,088.'],
            ['Quelle est l’espérance d’une loi binomiale B(n ; p) ?', ['n × p', 'n × p × (1 − p)', 'p ÷ n', 'n + p'], 0, 'L’espérance d’une loi binomiale vaut n × p.'],
            ['X suit B(10 ; 0,3). Quelle est sa variance ?', ['3', '2,1', '7', '0,21'], 1, 'n × p × (1 − p) = 10 × 0,3 × 0,7 = 2,1.'],
            ['On lance 5 fois une pièce équilibrée. Quelle est la probabilité d’obtenir exactement 2 piles ?', ['0,2', '0,3125', '0,5', '0,4'], 1, 'C(5 ; 2) × (1/2)^5 = 10 ÷ 32 = 0,3125.'],
            ['Pour une loi normale N(m ; σ), quelle proportion des valeurs se situe approximativement dans [m − 2σ ; m + 2σ] ?', ['50 %', '68 %', '95 %', '99,9 %'], 2, 'Environ 95 % des valeurs se trouvent à moins de deux écarts-types de la moyenne.'],
            ['La probabilité d’être positif sachant qu’on est malade est égale à la probabilité d’être malade sachant qu’on est positif.', ['Vrai', 'Faux'], 1, 'P(A | B) et P(B | A) diffèrent en général : c’est l’erreur d’inversion du conditionnement.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les mathématiques financières',
          axe: 'Mathématiques et statistiques — 2e année',
          lecon: {
            titre: 'Intérêts simples et composés, actualisation, emprunts et VAN',
            cours: `Les **mathématiques financières** étudient l’évolution d’une somme d’argent dans le temps, car un euro d’aujourd’hui ne vaut pas un euro de demain : l’argent placé rapporte des **intérêts**.

## Les intérêts simples
Les intérêts sont calculés chaque période sur le **capital initial** C seul. Pour un taux annuel t et une durée n (en années) :

Intérêt I = C × t × n ; valeur acquise = C × (1 + t × n).

Pour une durée en mois : n = nombre de mois ÷ 12. Ainsi, 5 000 euros placés à 3 % pendant 8 mois rapportent 5 000 × 0,03 × 8 ÷ 12 = 100 euros.

## Les intérêts composés
À la fin de chaque période, les intérêts s’ajoutent au capital et produisent eux-mêmes des intérêts. Pour un taux i par période, la valeur acquise après n périodes est :

Cₙ = C₀ × (1 + i)^n.

*Exemple.* 10 000 euros à 4 % pendant 3 ans : 10 000 × 1,04³ = 10 000 × 1,124864 = 11 248,64 euros.

### Taux proportionnel et taux équivalent
- Le **taux proportionnel** s’emploie en intérêts simples : 6 % par an donne 0,5 % par mois.
- Le **taux équivalent** (intérêts composés) donne la même valeur acquise sur un an : (1 + i annuel) = (1 + i mensuel)^12, donc i mensuel = (1 + i annuel)^(1 ÷ 12) − 1. Pour 6 % par an : 1,06^(1 ÷ 12) − 1, soit environ 0,4868 % par mois.

## L’actualisation
**Actualiser** consiste à ramener une somme future à sa valeur d’aujourd’hui :

C₀ = Cₙ ÷ (1 + i)^n.

Plus le taux est élevé et la date lointaine, plus la valeur actuelle est faible.

## Les annuités constantes de fin de période
Une suite de versements identiques A à la fin de chaque période :
- **Valeur acquise** : V = A × [(1 + i)^n − 1] ÷ i ;
- **Valeur actuelle** : V₀ = A × [1 − (1 + i)^(−n)] ÷ i.

## Le remboursement d’un emprunt
Pour un capital D emprunté au taux i sur n périodes :
| Mode | Principe |
| **Annuités constantes** | a = D × i ÷ [1 − (1 + i)^(−n)] ; l’intérêt de chaque année = taux × capital restant dû, et l’amortissement = annuité − intérêt (il augmente au fil du temps) |
| **Amortissement constant** | Chaque année, on rembourse D ÷ n ; l’annuité diminue avec les intérêts |

## Le choix d’investissement
La **valeur actuelle nette** (VAN) d’un projet est la somme des flux futurs actualisés moins la dépense initiale : VAN = somme des Fₜ ÷ (1 + i)^t − I₀. Un projet est **rentable** si sa VAN est positive. Le **taux de rentabilité interne** (TRI) est le taux qui annule la VAN.

> Retenir : en intérêts composés, on multiplie par (1 + i) à chaque période ; pour revenir en arrière, on divise.

!> L’erreur classique : utiliser le taux proportionnel pour convertir un taux annuel en taux mensuel en intérêts composés. Il faut le taux équivalent, obtenu par la racine douzième.

## Exercice corrigé
*Énoncé 1.* Un emprunt de 10 000 euros est remboursé en 4 annuités constantes à 5 %.

*Calculs.* 1,05⁴ = 1,21550625 ; (1,05)^(−4) ≈ 0,822702. a = 10 000 × 0,05 ÷ (1 − 0,822702) = 500 ÷ 0,177298, soit environ 2 820,12 euros. Première année : intérêt 500 euros, amortissement 2 820,12 − 500 = 2 320,12 euros, capital restant dû 10 000 − 2 320,12 = 7 679,88 euros.

*Énoncé 2.* Un projet coûte 10 000 euros et rapporte 6 000 euros dans un an puis 6 000 euros dans deux ans. Taux d’actualisation : 10 %.

*Calculs.* 6 000 ÷ 1,1 = 5 454,55 ; 6 000 ÷ 1,21 = 4 958,68 ; total 10 413,23 euros. VAN = 10 413,23 − 10 000 = 413,23 euros.

*Conclusion.* La VAN est positive : le projet est rentable au taux de 10 %.`,
          },
          questions: [
            ['Quel est le montant des intérêts simples de 5 000 euros placés à 3 % pendant 8 mois ?', ['50 euros', '100 euros', '120 euros', '150 euros'], 1, '5 000 × 0,03 × 8 ÷ 12 = 100 euros.'],
            ['Quelle est la valeur acquise de 10 000 euros à 4 % en intérêts composés sur 3 ans ?', ['11 200 euros', '11 248,64 euros', '12 000 euros', '11 000 euros'], 1, '10 000 × 1,04³ = 11 248,64 euros.'],
            ['Quelle est la formule de la valeur acquise en intérêts composés ?', ['C₀ × (1 + i)^n', 'C₀ × (1 + i × n)', 'C₀ ÷ (1 + i)^n', 'C₀ + i × n'], 0, 'On multiplie par (1 + i) à chaque période.'],
            ['Quelle est la différence entre intérêts simples et composés ?', ['En intérêts composés, les intérêts produisent eux-mêmes des intérêts', 'Aucune', 'Les intérêts simples sont plus élevés sur longue durée', 'Les intérêts composés ne concernent que les emprunts'], 0, 'La capitalisation des intérêts est propre aux intérêts composés.'],
            ['Quelle est la formule de l’actualisation d’une somme Cₙ reçue dans n années ?', ['Cₙ ÷ (1 + i)^n', 'Cₙ × (1 + i)^n', 'Cₙ − n × i', 'Cₙ × i'], 0, 'On divise par (1 + i)^n pour ramener la somme à aujourd’hui.'],
            ['Quelle est la valeur actuelle de 1 100 euros disponibles dans un an, au taux de 10 % ?', ['1 000 euros', '990 euros', '1 210 euros', '1 090 euros'], 0, '1 100 ÷ 1,10 = 1 000 euros.'],
            ['Quel est le taux mensuel équivalent à un taux annuel de 6 % en intérêts composés ?', ['0,5 % exactement', 'Environ 0,4868 %', 'Environ 0,6 %', '6 %'], 1, '1,06^(1 ÷ 12) − 1 est voisin de 0,4868 %.'],
            ['Dans un emprunt à annuités constantes, que devient la part d’amortissement du capital au fil du temps ?', ['Elle augmente', 'Elle diminue', 'Elle reste constante', 'Elle devient nulle'], 0, 'Les intérêts diminuent avec le capital restant dû ; à annuité fixe, l’amortissement augmente.'],
            ['Un emprunt de 10 000 euros à 5 % rapporte 500 euros d’intérêts la première année. Pourquoi ?', ['Parce que 10 000 × 0,05 = 500 euros', 'Parce que 10 000 ÷ 0,05 = 500', 'Parce que les intérêts sont nuls', 'Parce que 5 % est un taux mensuel'], 0, 'Les intérêts de la première année portent sur le capital initial.'],
            ['Dans un emprunt de 12 000 euros remboursé sur 4 ans par amortissement constant, quel est l’amortissement annuel du capital ?', ['2 000 euros', '3 000 euros', '4 000 euros', '12 000 euros'], 1, '12 000 ÷ 4 = 3 000 euros.'],
            ['Quand un projet d’investissement est-il jugé rentable selon le critère de la VAN ?', ['Quand sa VAN est positive', 'Quand sa VAN est négative', 'Quand sa VAN est nulle uniquement', 'Quand le taux d’actualisation est nul'], 0, 'Une VAN positive signifie que les flux actualisés dépassent l’investissement.'],
            ['Que représente le TRI ?', ['Le taux qui annule la VAN', 'Le taux le plus élevé du marché', 'Le taux d’intérêt simple', 'Le taux de TVA'], 0, 'Le taux de rentabilité interne égalise flux actualisés et dépense initiale.'],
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
