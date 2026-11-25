// MATHÉMATIQUES ET STATISTIQUES — L1 AES (licence d’administration économique et sociale, 1re année).
// Matière `aes-statistiques`, classe « L1 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-statistiques',
  nom: 'Mathématiques et statistiques',

  titreMigration: 'MATHÉMATIQUES ET STATISTIQUES L1 AES — POURCENTAGES ET INDICES, STATISTIQUES DESCRIPTIVES, FONCTIONS USUELLES (3 chapitres)',

  motif: `Contenu de la matière aes-statistiques de la licence AES,
première année (classe « L1 aes »).

Trois chapitres : les pourcentages, indices et taux de croissance ; les statistiques
descriptives à une variable ; les fonctions usuelles en économie. Chaque chapitre : une leçon
rédigée au niveau L1, terminée par un exercice corrigé, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les pourcentages, indices et taux de croissance',
          axe: 'Mathématiques et statistiques — 1re année',
          lecon: {
            titre: 'Variations, coefficients multiplicateurs, indices et taux moyens',
            cours: `Les pourcentages sont l’outil de base de l’économiste : ils permettent de comparer des grandeurs de tailles différentes et de mesurer des évolutions.

## Pourcentage d’une quantité
Prendre p % d’une quantité a revient à la multiplier par p / 100. Par exemple, 20 % de 250 valent 250 × 0,20 = 50. Pour exprimer une **part**, on divise la partie par le tout : 30 femmes dans un groupe de 120 personnes représentent 30 / 120 = 25 %.

## Taux de variation et coefficient multiplicateur
Si une grandeur passe d’une valeur initiale VI à une valeur finale VF :
- **taux de variation** t = (VF − VI) / VI, souvent exprimé en % ;
- **coefficient multiplicateur** CM = VF / VI = 1 + t.

Exemples : un prix passe de 80 à 92 euros, t = (92 − 80) / 80 = 0,15 soit **+15 %**, CM = 1,15. Une baisse de 30 % correspond à CM = 1 − 0,30 = 0,70.

## Évolutions successives
Les coefficients multiplicateurs se **multiplient** ; les taux ne s’additionnent pas.
- Hausse de 20 % puis baisse de 20 % : CM global = 1,20 × 0,80 = 0,96, soit **−4 %** (et non 0 %).
- Deux hausses de 10 % : 1,10 × 1,10 = 1,21, soit +21 %.
- **Évolution réciproque** : pour annuler une hausse de 25 % (CM = 1,25), il faut une baisse de CM = 1 / 1,25 = 0,80, c’est-à-dire **−20 %**.

## Points de pourcentage
Un taux qui passe de 8 % à 10 % augmente de **2 points de pourcentage**, mais de 2 / 8 = **25 %** en valeur relative. Il ne faut pas confondre les deux.

## Les indices
Un **indice** exprime une grandeur par rapport à une valeur de **base** égale à 100.
Indice à la date t = (valeur à la date t / valeur à la date de base) × 100.
Si une production vaut 40 en 2015 (base 100) et 50 en 2020, l’indice 2020 vaut 50 / 40 × 100 = **125** : la production a augmenté de 25 % depuis 2015.
Pour **changer de base**, on divise tous les indices par l’indice de la nouvelle base et on multiplie par 100.

## Taux de croissance moyen
Quand une grandeur évolue sur n périodes, le **taux de croissance annuel moyen** (TCAM) est le taux constant qui conduit de VI à VF :
TCAM = (VF / VI)^(1/n) − 1.
Si une grandeur passe de 100 à 121 en 2 ans, TCAM = 1,21^(1/2) − 1 = 1,10 − 1 = **10 %**. La moyenne arithmétique des deux taux annuels ne convient pas dès que les taux diffèrent.

## Valeurs nominales et réelles
Une valeur **nominale** est exprimée en prix courants ; une valeur **réelle** retire l’effet de l’inflation : valeur réelle = valeur nominale / indice des prix × 100. Le pouvoir d’achat varie comme le rapport entre l’évolution du revenu et celle des prix : CM revenu / CM prix.

> Pour enchaîner plusieurs variations, on multiplie les coefficients ; pour les comparer, on passe par les indices.

!> L’erreur classique : additionner des taux successifs ou raisonner à partir d’une base différente. Une baisse de 20 % ne compense pas une hausse de 20 %.

## Exercice corrigé
*Énoncé.* Un salarié gagne 2 000 euros par mois. Son salaire passe à 2 100 euros, alors que les prix augmentent de 3 %. Quelle est l’évolution du pouvoir d’achat ?

*Correction.* Évolution du salaire : (2 100 − 2 000) / 2 000 = 0,05, soit +5 %, CM salaire = 1,05. CM prix = 1,03. CM pouvoir d’achat = 1,05 / 1,03 = 1,0194, soit une hausse d’environ **1,9 %** (et non 5 − 3 = 2 %, qui n’est qu’une approximation).

*Conclusion.* Le pouvoir d’achat progresse d’environ 1,9 %.`,
          },
          questions: [
            ['Combien valent 20 % de 250 ?', ['20', '40', '50', '125'], 2, '250 × 0,20 = 50.'],
            ['Un prix passe de 80 à 92 euros. Quel est le taux de variation ?', ['+12 %', '+13 %', '+15 %', '+20 %'], 2, '(92 − 80) / 80 = 0,15.'],
            ['Quel est le coefficient multiplicateur d’une hausse de 12 % ?', ['0,12', '0,88', '1,12', '12'], 2, 'CM = 1 + 0,12 = 1,12.'],
            ['Quel est le coefficient multiplicateur d’une baisse de 30 % ?', ['0,30', '0,70', '1,30', '0,03'], 1, 'CM = 1 − 0,30 = 0,70.'],
            ['Une hausse de 20 % suivie d’une baisse de 20 % donne au total…', ['Une variation nulle', 'Une baisse de 4 %', 'Une hausse de 4 %', 'Une baisse de 20 %'], 1, '1,20 × 0,80 = 0,96, soit −4 %.'],
            ['Quelle baisse annule exactement une hausse de 25 % ?', ['−20 %', '−25 %', '−30 %', '−15 %'], 0, '1 / 1,25 = 0,80, soit une baisse de 20 %.'],
            ['Un taux passe de 8 % à 10 %. Quelle est la variation relative ?', ['+2 %', '+20 %', '+25 %', '+80 %'], 2, '2 / 8 = 25 % (et 2 points de pourcentage).'],
            ['La production vaut 40 en 2015 (base 100) et 50 en 2020. Quel est l’indice de 2020 ?', ['110', '120', '125', '150'], 2, '50 / 40 × 100 = 125.'],
            ['Une grandeur passe de 100 à 121 en deux ans avec un taux annuel constant. Quel est ce taux ?', ['10 %', '10,5 %', '11 %', '21 %'], 0, '1,21^(1/2) = 1,10.'],
            ['Un salaire augmente de 5 % alors que les prix augmentent de 3 %. L’évolution du pouvoir d’achat est d’environ…', ['+1,9 %', '+3 %', '+5 %', '+8 %'], 0, '1,05 / 1,03 = 1,0194.'],
            ['Un article coûte 200 euros. Après une baisse de 30 %, son prix est…', ['120', '140', '160', '170'], 1, '200 × 0,70 = 140.'],
            ['Deux hausses successives de 10 % équivalent à une hausse totale de 20 %.', ['Vrai', 'Faux'], 1, 'Les coefficients se multiplient : 1,10 × 1,10 = 1,21, soit +21 %.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les statistiques descriptives à une variable',
          axe: 'Mathématiques et statistiques — 1re année',
          lecon: {
            titre: 'Résumer une série : position, dispersion, regroupement en classes',
            cours: `La **statistique descriptive** résume des données observées par des tableaux, des graphiques et des indicateurs numériques. Une **population** est l’ensemble des **individus** étudiés ; une **variable** est la caractéristique observée.

## Types de variables
| Type | Définition | Exemples |
| **Qualitative** | Modalités non numériques | Couleur des yeux, catégorie socioprofessionnelle |
| **Quantitative discrète** | Valeurs numériques isolées | Nombre d’enfants |
| **Quantitative continue** | Toutes les valeurs d’un intervalle | Salaire, taille |

Pour une série, on construit un tableau d’**effectifs** (nombre d’observations par valeur ou par classe) et de **fréquences** (effectif / effectif total, en %). Les effectifs et fréquences **cumulés** s’obtiennent en ajoutant les valeurs successives.

## Les indicateurs de position
- La **moyenne** : somme des valeurs divisée par leur nombre ; pour des données pondérées, la somme des (valeur × effectif) divisée par l’effectif total.
- La **médiane** : valeur qui partage la série ordonnée en deux moitiés. Pour un nombre impair d’observations, c’est la valeur du milieu ; pour un nombre pair, la moyenne des deux valeurs centrales.
- Le **mode** : valeur la plus fréquente.
- Les **quartiles** Q1 et Q3 : valeurs en dessous desquelles se trouvent respectivement 25 % et 75 % des observations.

La moyenne est sensible aux valeurs extrêmes ; la médiane y est **robuste**.

## Les indicateurs de dispersion
- L’**étendue** : valeur maximale moins valeur minimale.
- La **variance** : moyenne des carrés des écarts à la moyenne, V = (1 / n) × somme des (xi − m)². On utilise aussi V = moyenne des carrés − carré de la moyenne.
- L’**écart type** σ = racine carrée de la variance, exprimé dans l’unité de la variable.
- Le **coefficient de variation** : écart type divisé par la moyenne, pour comparer des dispersions de séries d’unités différentes.

## Données groupées en classes
Pour une variable continue, on regroupe en **classes** (intervalles). Pour calculer la moyenne, on remplace chaque classe par son **centre**. La médiane se lit par **interpolation linéaire** dans la classe où la fréquence cumulée atteint 50 %.

> La moyenne résume le niveau, l’écart type la dispersion : donner l’un sans l’autre est incomplet.

!> L’erreur classique : calculer la moyenne de moyennes sans pondérer par les effectifs, ou lire une moyenne comme « la valeur la plus courante » (c’est le mode).

## Exercice corrigé 1 : série simple
*Série (5 valeurs).* 2, 4, 4, 5, 10.
- Moyenne : (2 + 4 + 4 + 5 + 10) / 5 = 25 / 5 = **5**.
- Médiane : série ordonnée, valeur centrale = **4**. Mode = **4**. Étendue = 10 − 2 = **8**.
- Variance : écarts à la moyenne −3, −1, −1, 0, 5 ; carrés 9, 1, 1, 0, 25 ; somme 36 ; variance = 36 / 5 = **7,2**.
- Écart type = racine de 7,2 ≈ **2,68**. Coefficient de variation ≈ 2,68 / 5 ≈ 54 %.
- Vérification par l’autre formule : moyenne des carrés = (4 + 16 + 16 + 25 + 100) / 5 = 32,2 ; 32,2 − 5² = 7,2.

## Exercice corrigé 2 : classes
*Données.* Effectifs : [0 ; 10[ : 10 ; [10 ; 20[ : 20 ; [20 ; 30[ : 30. Effectif total = 60.
- Centres : 5, 15, 25. Moyenne = (5 × 10 + 15 × 20 + 25 × 30) / 60 = (50 + 300 + 750) / 60 = 1 100 / 60 ≈ **18,33**.
- Médiane : l’effectif cumulé atteint 10, puis 30, puis 60. La moitié de l’effectif (30) est atteinte exactement à la borne 20 : médiane = **20**.
- La moyenne (18,33) est inférieure à la médiane (20) : la distribution est étalée vers les petites valeurs.`,
          },
          questions: [
            ['Le nombre d’enfants d’un ménage est une variable…', ['Qualitative', 'Quantitative discrète', 'Quantitative continue', 'Nominale'], 1, 'Elle prend des valeurs numériques entières isolées.'],
            ['La couleur des yeux est une variable…', ['Qualitative', 'Quantitative discrète', 'Quantitative continue', 'Ordinale numérique'], 0, 'Ses modalités ne sont pas des nombres.'],
            ['Quelle est la moyenne de la série 2, 4, 4, 5, 10 ?', ['4', '5', '5,5', '25'], 1, '25 / 5 = 5.'],
            ['Quelle est la médiane de la série 2, 4, 4, 5, 10 ?', ['4', '5', '4,5', '10'], 0, 'La valeur centrale de la série ordonnée est 4.'],
            ['Quel est le mode de la série 2, 4, 4, 5, 10 ?', ['2', '4', '5', '10'], 1, '4 apparaît deux fois, les autres une fois.'],
            ['Quelle est l’étendue de la série 2, 4, 4, 5, 10 ?', ['4', '5', '8', '10'], 2, '10 − 2 = 8.'],
            ['Quelle est la variance de la série 2, 4, 4, 5, 10 ?', ['5', '7,2', '36', '6'], 1, 'Somme des carrés des écarts 36, divisée par 5.'],
            ['Quel est l’ordre de grandeur de l’écart type de cette série ?', ['2,7', '3,6', '7,2', '0,5'], 0, 'Racine carrée de 7,2, soit environ 2,68.'],
            ['Salaires : 1 500, 1 600, 1 700, 1 800, 10 000. Quelle est la médiane ?', ['1 700', '3 320', '1 800', '10 000'], 0, 'C’est la valeur centrale ; la moyenne (3 320) est tirée par la valeur extrême.'],
            ['Classes [0 ; 10[ : 10, [10 ; 20[ : 20, [20 ; 30[ : 30. Quelle est la moyenne approchée ?', ['15', '18,33', '20', '25'], 1, '(5 × 10 + 15 × 20 + 25 × 30) / 60 = 1 100 / 60.'],
            ['Un effectif de 30 sur un total de 120 correspond à une fréquence de…', ['10 %', '25 %', '30 %', '40 %'], 1, '30 / 120 = 25 %.'],
            ['La médiane est plus sensible aux valeurs extrêmes que la moyenne.', ['Vrai', 'Faux'], 1, 'C’est l’inverse : la médiane est robuste, la moyenne est sensible.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les fonctions usuelles en économie',
          axe: 'Mathématiques et statistiques — 1re année',
          lecon: {
            titre: 'Fonctions affines, dérivées, optimisation et croissance exponentielle',
            cours: `Les fonctions permettent de modéliser des relations entre grandeurs économiques : coût en fonction de la quantité, demande en fonction du prix, capital en fonction du temps.

## La fonction affine
f(x) = a x + b. Le coefficient a est la **pente** : variation de f pour une unité de x. Le coefficient b est l’**ordonnée à l’origine**.
Exemple : un coût total CT(q) = 2 000 + 6 q, où 2 000 sont les coûts fixes et 6 le coût variable unitaire. Pour q = 500, CT = 2 000 + 3 000 = 5 000.

**Seuil de rentabilité.** Si le prix de vente est 10 euros, la recette est R(q) = 10 q. Le profit est nul quand R = CT : 10 q = 2 000 + 6 q, donc q = 2 000 / 4 = **500**.

## La dérivée
La **dérivée** f’(x) mesure la variation instantanée de f. Règles de base :
| Fonction | Dérivée |
| constante | 0 |
| x | 1 |
| x^n | n x^(n−1) |
| a f(x) | a f’(x) |
| somme | somme des dérivées |
Exemples : la dérivée de x^3 est 3 x^2 ; celle de 5 x^2 + 3 x est 10 x + 3.

En économie, le **coût marginal** est la dérivée du coût total, la **recette marginale** celle de la recette.

## Optimisation d’un profit
Pour maximiser une fonction, on cherche l’annulation de sa dérivée, puis on vérifie la nature du point (ici par le signe de la dérivée seconde).

## Les fonctions exponentielle et logarithme
- La **fonction exponentielle** décrit une croissance à taux constant : un capital C0 placé à intérêts composés au taux t pendant n périodes devient Cn = C0 × (1 + t)^n.
- Le **logarithme népérien** ln est la fonction réciproque de l’exponentielle. Propriétés : ln 1 = 0, ln e = 1, ln(a b) = ln a + ln b, ln(a / b) = ln a − ln b, ln(a^n) = n ln a.
- Il sert à résoudre des équations d’inconnue en exposant : pour doubler un capital au taux t, (1 + t)^n = 2, d’où n = ln 2 / ln(1 + t). À 5 %, n = 0,693 / 0,0488 ≈ **14,2 ans** (règle des 70 : environ 70 / 5 = 14).

## Élasticité
L’élasticité d’une fonction f en un point x est f’(x) × x / f(x). Elle mesure la variation relative de f pour une variation relative de x.

> Une fonction ne vaut que par la lecture économique de ses paramètres : pente, ordonnée à l’origine, dérivée, taux.

!> L’erreur classique : annuler la dérivée sans vérifier la nature du point. Une dérivée nulle peut correspondre à un minimum ; pour un profit, on veut un maximum (dérivée seconde négative).

## Exercice corrigé
*Énoncé.* Une entreprise a un coût total C(q) = q^2 + 10 q + 100 et vend chaque unité au prix de 50 euros. Quelle quantité maximise son profit ?

*Correction.* Recette R(q) = 50 q. Profit B(q) = R(q) − C(q) = 50 q − q^2 − 10 q − 100 = −q^2 + 40 q − 100. Dérivée : B’(q) = −2 q + 40. B’(q) = 0 donne **q = 20**. La dérivée seconde, −2, est négative : c’est un maximum. Profit maximal : B(20) = −400 + 800 − 100 = **300 euros**. On retrouve la règle : recette marginale (50) = coût marginal C’(20) = 2 × 20 + 10 = 50.

*Placement.* 1 000 euros à 5 % pendant 2 ans donnent 1 000 × 1,05^2 = **1 102,5 euros**.`,
          },
          questions: [
            ['Soit f(x) = 3x + 5. Que vaut f(4) ?', ['12', '15', '17', '20'], 2, '3 × 4 + 5 = 17.'],
            ['Un coût total CT(q) = 2 000 + 6q. Que vaut CT pour q = 500 ?', ['3 000', '5 000', '6 000', '8 000'], 1, '2 000 + 6 × 500 = 5 000.'],
            ['Prix de vente 10 euros, coût variable unitaire 6, coûts fixes 2 000. Quel est le seuil de rentabilité ?', ['200 unités', '333 unités', '500 unités', '2 000 unités'], 2, '2 000 / (10 − 6) = 500.'],
            ['Quelle est la dérivée de x^3 ?', ['x^2', '3x^2', '3x', 'x^4'], 1, 'On applique n x^(n−1).'],
            ['Quelle est la dérivée de 5x^2 + 3x ?', ['5x + 3', '10x + 3', '10x', '5x^2 + 3'], 1, '2 × 5x = 10x ; la dérivée de 3x est 3.'],
            ['Que représente la dérivée du coût total ?', ['Le coût moyen', 'Le coût marginal', 'Le coût fixe', 'Le profit'], 1, 'Le coût marginal mesure la variation du coût pour une unité de plus.'],
            ['C(q) = q^2 + 10q + 100. Quel est le coût marginal ?', ['q + 10', '2q + 10', '2q + 100', 'q^2'], 1, 'La dérivée de C est 2q + 10.'],
            ['Avec ce coût et un prix de 50 euros, quelle quantité maximise le profit ?', ['10', '20', '25', '40'], 1, 'Profit B(q) = −q^2 + 40q − 100 ; B’(q) = 0 donne q = 20.'],
            ['Quel est ce profit maximal ?', ['100', '200', '300', '400'], 2, 'B(20) = −400 + 800 − 100 = 300.'],
            ['1 000 euros placés à 5 % par an pendant 2 ans, à intérêts composés, deviennent…', ['1 100', '1 102,5', '1 105', '1 125'], 1, '1 000 × 1,05^2 = 1 102,5.'],
            ['Combien vaut ln(e) ?', ['0', '1', 'e', '10'], 1, 'Le logarithme népérien de e vaut 1.'],
            ['Au taux de 5 % par an, un capital double en environ…', ['4 ans', '7 ans', '14 ans', '20 ans'], 2, 'ln 2 / ln 1,05 ≈ 14,2 ans.'],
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
