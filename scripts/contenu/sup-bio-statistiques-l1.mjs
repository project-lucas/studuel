// STATISTIQUES POUR LA BIOLOGIE — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-statistiques`, classe « L1 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-statistiques',
  nom: 'Statistiques pour la biologie',

  titreMigration: 'STATISTIQUES POUR LA BIOLOGIE L1 BIO — DESCRIPTIVES, PROBABILITÉS ET LOIS, ÉCHANTILLONNAGE ET ESTIMATION (3 chapitres)',

  motif: `Contenu de la matière bio-statistiques de la licence Sciences de la vie,
première année (classe « L1 bio »).

Trois chapitres : les statistiques descriptives, les probabilités et les lois usuelles,
l’échantillonnage et l’estimation. Chaque chapitre : une leçon rédigée au niveau L1,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les statistiques descriptives',
          axe: 'Statistiques pour la biologie — 1re année',
          lecon: {
            titre: 'Décrire un jeu de données : résumés numériques et graphiques',
            cours: `Les données biologiques sont variables : deux souris de la même lignée n’ont pas exactement la même masse. La **statistique descriptive** résume et représente un jeu de mesures sans en tirer de conclusion générale.

## Les types de variables
| Type | Définition | Exemples |
| Quantitative continue | Toute valeur d’un intervalle | Masse, taille, concentration |
| Quantitative discrète | Valeurs isolées (comptage) | Nombre de petits par portée |
| Qualitative nominale | Catégories sans ordre | Groupe sanguin, génotype |
| Qualitative ordinale | Catégories ordonnées | Stade d’une maladie, niveau de douleur |

Pour une variable donnée, l’**effectif** est le nombre d’individus de chaque valeur, la **fréquence** (ou proportion) est l’effectif divisé par l’effectif total.

## Les indicateurs de position
- **Moyenne** : x̄ = Σ xᵢ / n. Sensible aux valeurs extrêmes.
- **Médiane** : valeur qui partage la série ordonnée en deux moitiés de même effectif ; robuste aux valeurs extrêmes.
- **Mode** : valeur la plus fréquente.
- **Quartiles** Q1, Q2 (médiane), Q3 : découpent la série en quatre parts de même effectif. **Écart interquartile** : IQR = Q3 − Q1.

Quand la distribution est asymétrique (revenus, nombre de parasites par hôte), la médiane décrit mieux le centre que la moyenne.

## Les indicateurs de dispersion
- **Étendue** : maximum − minimum.
- **Variance** d’un échantillon : s² = Σ (xᵢ − x̄)² / (**n − 1**). On divise par n − 1, et non par n, pour que s² estime sans biais la variance de la population.
- **Écart-type** : s = √s², dans la même unité que la variable.
- **Coefficient de variation** : CV = s / x̄ × 100, sans unité ; il permet de comparer la dispersion de variables d’échelles différentes (masse d’une souris et d’un éléphant).

## Les représentations graphiques
- **Diagramme en barres** : variable qualitative ou discrète.
- **Histogramme** : variable continue, regroupée en classes ; l’aire des rectangles est proportionnelle à l’effectif.
- **Boîte à moustaches** (boxplot) : médiane, Q1, Q3 et moustaches (souvent jusqu’à 1,5 × IQR au-delà des quartiles) ; les points au-delà sont des **valeurs atypiques**.
- **Nuage de points** : deux variables quantitatives.

## Relation entre deux variables
Le **coefficient de corrélation linéaire r** (de Pearson) varie entre **−1 et +1**. Près de ±1 : forte relation linéaire ; près de 0 : pas de relation linéaire. Sa valeur au carré, r², est la part de variance de y expliquée par la droite. La **régression linéaire** ajuste la droite y = ax + b qui minimise la somme des carrés des écarts.

> La moyenne résume, l’écart-type avertit : une moyenne donnée sans dispersion cache la moitié de l’information.

!> L’erreur classique : conclure qu’une corrélation prouve une causalité. Deux variables peuvent évoluer ensemble à cause d’un troisième facteur ou par hasard ; la corrélation n’établit pas à elle seule un lien de cause à effet.

## Cas pratique
*Situation.* Masses (en g) de huit souris : 21, 23, 24, 25, 25, 26, 27, 29. Calculer les indicateurs usuels.

*Analyse.*
- Somme : 200, donc moyenne **x̄ = 25 g**.
- Médiane : série ordonnée, valeurs 4 et 5 : (25 + 25) / 2 = **25 g**. Mode : **25 g**.
- Écarts à la moyenne : −4, −2, −1, 0, 0, 1, 2, 4 ; carrés : 16, 4, 1, 0, 0, 1, 4, 16, somme **42**.
- Variance : 42 / (8 − 1) = **6 g²** ; écart-type : √6 ≈ **2,45 g**.
- Coefficient de variation : 2,45 / 25 × 100 ≈ **9,8 %**.
- Quartiles (médianes des deux moitiés) : Q1 = 23,5 ; Q3 = 26,5 ; IQR = 3.

*Conclusion.* Moyenne, médiane et mode coïncident : la distribution est symétrique, avec une dispersion modérée (CV de l’ordre de 10 %). Aucune valeur n’est atypique : 1,5 × IQR = 4,5, donc les bornes sont 19 et 31, et toutes les valeurs sont à l’intérieur.`,
          },
          questions: [
            ['Le stade d’une maladie (léger, modéré, sévère) est une variable…', ['Quantitative continue', 'Qualitative ordinale', 'Qualitative nominale', 'Quantitative discrète'], 1, 'Les catégories sont ordonnées sans distance numérique définie.'],
            ['Le nombre de petits par portée est une variable…', ['Continue', 'Discrète', 'Nominale', 'Ordinale'], 1, 'Elle ne prend que des valeurs entières isolées.'],
            ['Quelle mesure de position est la plus robuste aux valeurs extrêmes ?', ['La moyenne', 'La médiane', 'L’étendue', 'La variance'], 1, 'La médiane ne dépend que du rang des valeurs.'],
            ['Quelle est la moyenne de 2, 4, 4, 6, 9 ?', ['4', '4,5', '5', '6'], 2, '(2 + 4 + 4 + 6 + 9) / 5 = 25 / 5 = 5.'],
            ['Quelle est la médiane de 3, 7, 1, 9, 5 ?', ['1', '5', '7', '9'], 1, 'Série ordonnée : 1, 3, 5, 7, 9. La valeur centrale est 5.'],
            ['Pourquoi divise-t-on par n − 1 la somme des carrés des écarts dans la variance d’échantillon ?', ['Pour gagner du temps', 'Pour obtenir un estimateur non biaisé de la variance de la population', 'Pour obtenir un écart-type nul', 'Parce que n est trop grand'], 1, 'Diviser par n sous-estimerait en moyenne la variance de la population.'],
            ['Un échantillon a une moyenne de 50 et un écart-type de 5. Quel est son coefficient de variation ?', ['1 %', '5 %', '10 %', '25 %'], 2, '5 / 50 × 100 = 10 %.'],
            ['Quelle représentation convient à une variable continue regroupée en classes ?', ['Le diagramme en barres', 'L’histogramme', 'Le diagramme circulaire de catégories', 'Le tableau de fréquences nul'], 1, 'L’histogramme représente la distribution d’une variable continue.'],
            ['Qu’indiquent les points situés au-delà des moustaches d’une boîte à moustaches ?', ['Les quartiles', 'Des valeurs atypiques possibles', 'La moyenne', 'Le mode'], 1, 'Ils sont au-delà de 1,5 fois l’écart interquartile des quartiles.'],
            ['Que signifie un coefficient de corrélation r = −0,95 ?', ['Aucun lien', 'Une forte relation linéaire décroissante', 'Une relation de cause à effet démontrée', 'Une faible relation croissante'], 1, 'Quand x augmente, y diminue nettement, sans prouver de causalité.'],
            ['Une corrélation forte prouve qu’une variable est la cause de l’autre.', ['Vrai', 'Faux'], 1, 'La corrélation mesure une liaison, pas une causalité.'],
            ['Les huit valeurs 21, 23, 24, 25, 25, 26, 27, 29 ont une moyenne de 25 et une somme des carrés des écarts de 42. Quelle est la variance d’échantillon ?', ['5,25', '6', '8', '42'], 1, '42 / (8 − 1) = 6.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les probabilités et les lois usuelles',
          axe: 'Statistiques pour la biologie — 1re année',
          lecon: {
            titre: 'Quantifier le hasard : probabilités, binomiale, normale',
            cours: `Le hasard est omniprésent en biologie : transmission d’un allèle, résultat d’un test diagnostique, mutation. Les **probabilités** fournissent un langage pour le mesurer.

## Les règles de base
La **probabilité** d’un événement A est un nombre entre 0 et 1, P(A).
- **Événement complémentaire** : P(non A) = 1 − P(A).
- **Réunion** : P(A ou B) = P(A) + P(B) − P(A et B).
- **Événements incompatibles** (jamais ensemble) : P(A ou B) = P(A) + P(B).
- **Indépendance** : A et B sont indépendants si P(A et B) = P(A) × P(B).
- **Probabilité conditionnelle** : P(A | B) = P(A et B) / P(B).

La **formule de Bayes** relie les deux sens : P(A | B) = P(B | A) × P(A) / P(B).

## Tests diagnostiques
- **Sensibilité** : P(test positif | malade).
- **Spécificité** : P(test négatif | non malade).
- **Valeur prédictive positive (VPP)** : P(malade | test positif), qui dépend de la **prévalence** de la maladie. Pour une maladie rare, même un bon test donne beaucoup de faux positifs.

## Variables aléatoires, espérance, variance
L’**espérance** E(X) est la valeur moyenne attendue ; la **variance** V(X) mesure la dispersion.

## La loi binomiale B(n ; p)
Elle modélise le **nombre de succès** en **n épreuves indépendantes**, chacune ayant une probabilité de succès **p** :

= P(X = k) = C(n, k) × pᵏ × (1 − p)ⁿ⁻ᵏ

avec C(n, k) = n! / (k! (n − k)!). Espérance **np**, variance **np(1 − p)**. Exemple : parmi 4 enfants de parents Aa × Aa, le nombre d’enfants aa suit B(4 ; 0,25) ; P(exactement 1 aa) = 4 × 0,25 × 0,75³ ≈ **0,42**.

## La loi de Poisson
Elle modélise des **événements rares** sur un intervalle (nombre de mutations par génome, de colonies sur une boîte). Un seul paramètre λ : E(X) = V(X) = λ.

## La loi normale N(μ ; σ)
Loi continue en **cloche** symétrique, de moyenne μ et d’écart-type σ. Elle décrit de nombreux caractères biologiques (taille, pression artérielle).
- Environ **68 %** des valeurs sont à moins de 1 σ de la moyenne, **95 %** à moins de 1,96 σ (environ 2 σ), **99,7 %** à moins de 3 σ.
- Le **centrage-réduction** transforme X en Z = (X − μ) / σ, qui suit N(0 ; 1) ; on lit alors les probabilités dans la table. Repères : P(Z < 1) ≈ 0,841 ; P(Z < 1,645) ≈ 0,95 ; P(Z < 1,96) ≈ 0,975 ; P(Z < 2) ≈ 0,977.

La somme de nombreuses variables indépendantes tend à suivre une loi normale (**théorème central limite**), ce qui explique son omniprésence.

> Les probabilités décrivent le long terme : une probabilité de 1/4 ne garantit rien pour quatre enfants, mais décrit la fréquence sur de très nombreuses naissances.

!> L’erreur classique : confondre P(A | B) et P(B | A). La probabilité d’être malade quand le test est positif n’est pas la sensibilité du test.

## Cas pratique
*Situation.* Une maladie touche 1 % de la population. Un test a une sensibilité de 95 % et une spécificité de 90 %. Quelle est la probabilité d’être malade quand le test est positif ?

*Analyse.* Prévalence P(M) = 0,01. P(T+ | M) = 0,95 ; P(T+ | non M) = 1 − 0,90 = 0,10.
Probabilité d’un test positif : 0,01 × 0,95 + 0,99 × 0,10 = 0,0095 + 0,099 = **0,1085**.
Bayes : P(M | T+) = 0,0095 / 0,1085 ≈ **0,088**, soit environ **8,8 %**.

*Conclusion.* Malgré un test de bonne qualité, moins de 9 % des personnes positives sont réellement malades, car la maladie est rare : la plupart des positifs sont de faux positifs. Pour un caractère normal, par exemple une taille de moyenne 170 cm et d’écart-type 10 cm, P(X > 190) = P(Z > 2) ≈ 0,023 : environ 2,3 % des individus.`,
          },
          questions: [
            ['Si P(A) = 0,3, que vaut P(non A) ?', ['0,3', '0,7', '1,3', '0'], 1, 'P(non A) = 1 − P(A).'],
            ['Deux événements indépendants A et B ont P(A) = 0,5 et P(B) = 0,2. Que vaut P(A et B) ?', ['0,7', '0,1', '0,3', '0,25'], 1, 'P(A et B) = 0,5 × 0,2 = 0,1.'],
            ['Que mesure la sensibilité d’un test ?', ['La probabilité d’un test positif chez les malades', 'La probabilité d’un test négatif chez les non-malades', 'La probabilité d’être malade si le test est positif', 'La prévalence'], 0, 'Sensibilité = P(T+ | malade).'],
            ['La valeur prédictive positive dépend de…', ['La seule sensibilité', 'La prévalence de la maladie', 'Seulement de l’âge', 'Rien'], 1, 'Pour une maladie rare, la VPP est faible même avec un bon test.'],
            ['Parmi 4 enfants de parents Aa × Aa, quelle loi suit le nombre d’enfants aa ?', ['B(4 ; 0,25)', 'B(4 ; 0,5)', 'Poisson', 'Normale'], 0, 'Quatre épreuves indépendantes, probabilité 1/4 pour aa chacune.'],
            ['Quelle est l’espérance d’une loi binomiale B(20 ; 0,3) ?', ['3', '6', '14', '20'], 1, 'E(X) = np = 20 × 0,3 = 6.'],
            ['Quelle est la variance d’une loi B(10 ; 0,5) ?', ['2,5', '5', '10', '0,25'], 0, 'V(X) = np(1 − p) = 10 × 0,5 × 0,5 = 2,5.'],
            ['Dans une loi de Poisson de paramètre λ, l’espérance est égale à…', ['λ²', 'λ', '1/λ', '2λ'], 1, 'Espérance et variance valent toutes les deux λ.'],
            ['Pour une loi normale, quel pourcentage des valeurs est à moins de 1,96 σ de la moyenne ?', ['68 %', '95 %', '99,7 %', '50 %'], 1, 'L’intervalle μ ± 1,96 σ contient 95 % des valeurs.'],
            ['Quelle valeur de Z correspond à x = 190 pour N(170 ; 10) ?', ['1', '2', '20', '19'], 1, 'Z = (190 − 170) / 10 = 2.'],
            ['La probabilité P(A | B) est toujours égale à P(B | A).', ['Vrai', 'Faux'], 1, 'Elles sont reliées par la formule de Bayes mais en général différentes.'],
            ['Dans l’exemple de la leçon (prévalence 1 %, sensibilité 95 %, spécificité 90 %), la valeur prédictive positive est d’environ…', ['95 %', '90 %', '9 %', '1 %'], 2, 'P(M | T+) = 0,0095 / 0,1085 ≈ 8,8 %.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’échantillonnage et l’estimation',
          axe: 'Statistiques pour la biologie — 1re année',
          lecon: {
            titre: 'Passer de l’échantillon à la population : estimer et encadrer',
            cours: `On ne peut presque jamais mesurer toute une **population** (tous les poissons d’un lac, tous les patients d’une maladie). On observe un **échantillon** et on cherche à en déduire des informations sur la population : c’est l’**inférence statistique**. Les paramètres de la population (moyenne μ, écart-type σ, proportion p) sont inconnus ; l’échantillon fournit des **estimations** (x̄, s, p̂).

## Constituer un échantillon
Un échantillon doit être **représentatif**. Le plus sûr est le tirage **aléatoire simple** : chaque individu a la même chance d’être choisi. On utilise aussi l’échantillonnage **stratifié** (on tire dans chaque sous-groupe, ou strate, en proportion de sa taille). Le **biais d’échantillonnage** (volontaires, individus les plus accessibles) fausse les résultats, et aucune taille d’échantillon ne le corrige.

## La fluctuation d’échantillonnage
Deux échantillons différents donnent deux moyennes différentes. La moyenne x̄ est elle-même une variable aléatoire.
- Elle a pour espérance μ : x̄ est un **estimateur sans biais** de μ.
- Son écart-type, l’**erreur standard**, vaut **SE = σ / √n** (en pratique s / √n). Il diminue avec la taille de l’échantillon, mais **lentement** : pour diviser l’erreur par 2, il faut **4 fois plus** d’individus.
- **Théorème central limite** : quelle que soit la loi de X, x̄ suit approximativement une loi normale lorsque n est grand (n ≥ 30 comme repère usuel).

La variance d’échantillon **s²** (division par n − 1) est un estimateur sans biais de σ² ; la proportion observée **p̂** estime p.

## L’intervalle de confiance
Une estimation ponctuelle n’indique pas sa précision. L’**intervalle de confiance** (IC) donne une fourchette plausible pour le paramètre.
- **Moyenne, σ connu (ou grand n)** : IC à 95 % = x̄ ± 1,96 × σ / √n.
- **Moyenne, σ inconnu** : on utilise la **loi de Student** à n − 1 degrés de liberté : IC à 95 % = x̄ ± t × s / √n. Valeurs de t pour 95 % : **2,262** (ddl 9), 2,093 (ddl 19), **2,064** (ddl 24), 2,045 (ddl 29), tendant vers 1,96.
- **Proportion** : IC à 95 % = p̂ ± 1,96 × √( p̂ (1 − p̂) / n ).

Interprétation : si l’on répétait l’échantillonnage de nombreuses fois, **95 % des intervalles ainsi construits contiendraient** la vraie valeur. Un niveau de confiance plus élevé (99 %) donne un intervalle plus large ; un échantillon plus grand donne un intervalle plus étroit.

## Choisir la taille de l’échantillon
Pour estimer une moyenne avec une demi-largeur d’intervalle (marge d’erreur) e au niveau 95 %, avec σ connu : **n = (1,96 × σ / e)²**.

> Plus on veut de précision, plus on paie en effectif, et le coût croît comme le carré de la précision recherchée.

!> L’erreur classique : lire un IC à 95 % comme « il y a 95 % de chances que μ soit dans cet intervalle précis ». Le paramètre est fixe ; c’est la procédure qui, répétée, couvre μ dans 95 % des cas. Autre erreur : croire qu’un grand échantillon corrige un biais.

## Cas pratique
*Situation.* On mesure 25 poissons d’un lac : longueur moyenne 48 cm, écart-type d’échantillon 5 cm. Dans une autre étude, sur 200 plants de blé, 64 sont résistants à un champignon. On cherche l’IC à 95 % de la longueur moyenne, celui de la proportion de plants résistants, et la taille d’échantillon pour une marge de 0,5 cm.

*Analyse.* Longueur : SE = 5 / √25 = 1 ; ddl = 24, t = 2,064 ; IC = 48 ± 2,064 × 1 = **[45,9 ; 50,1] cm**.
Proportion : p̂ = 64 / 200 = 0,32 ; SE = √(0,32 × 0,68 / 200) ≈ 0,033 ; marge = 1,96 × 0,033 ≈ 0,065 ; IC = **[0,255 ; 0,385]**, soit 25,5 % à 38,5 %.
Taille : n = (1,96 × 5 / 0,5)² = 19,6² ≈ 384,2, soit **385 poissons** (en prenant σ ≈ 5 cm).

*Conclusion.* Avec 25 poissons, la longueur moyenne est connue à environ ± 2 cm. Pour une précision de ± 0,5 cm, il faut environ 385 individus : diviser la marge par 4 multiplie l’effectif par 16 à partir de n = 25.`,
          },
          questions: [
            ['Quel tirage donne à chaque individu la même chance d’être choisi ?', ['Le tirage stratifié', 'Le tirage aléatoire simple', 'Le choix de volontaires', 'Le tirage de convenance'], 1, 'Le tirage aléatoire simple est le référentiel d’un échantillon représentatif.'],
            ['Le biais d’échantillonnage peut être corrigé en augmentant la taille de l’échantillon.', ['Vrai', 'Faux'], 1, 'Un échantillon biaisé reste biaisé, quel que soit son effectif.'],
            ['Quelle est la formule de l’erreur standard de la moyenne ?', ['σ × √n', 'σ / √n', 'σ / n', 'σ²'], 1, 'SE = σ / √n.'],
            ['Si l’on veut diviser l’erreur standard par 2, il faut multiplier l’effectif par…', ['2', '3', '4', '8'], 2, 'SE est proportionnelle à 1/√n : n multiplié par 4 divise SE par 2.'],
            ['Quel théorème explique que x̄ suive approximativement une loi normale pour n grand ?', ['Le théorème de Bayes', 'Le théorème central limite', 'Le théorème de Hardy-Weinberg', 'La loi des erreurs de Student'], 1, 'Le théorème central limite s’applique quelle que soit la loi de départ.'],
            ['Pourquoi utilise-t-on la loi de Student pour estimer une moyenne ?', ['Quand σ est inconnu et estimé par s', 'Quand n est infini', 'Quand la variable est qualitative', 'Quand p vaut 1/2'], 0, 'L’incertitude supplémentaire sur σ élargit un peu l’intervalle.'],
            ['Pour un échantillon de 10 individus (9 degrés de liberté), la valeur de t à 95 % est…', ['1,96', '2,262', '1,645', '3,0'], 1, 't(9 ; 0,975) = 2,262.'],
            ['Un IC à 95 % pour la moyenne est x̄ = 30, s = 6, n = 36 (t ≈ 2,03). Quelle est la demi-largeur approximative ?', ['0,5', '2,0', '6,0', '12,0'], 1, 'SE = 6 / 6 = 1 ; marge ≈ 2,03 × 1 ≈ 2,0.'],
            ['Si l’on passe d’un niveau de confiance de 95 % à 99 %, l’intervalle devient…', ['Plus étroit', 'Plus large', 'Identique', 'Impossible à calculer'], 1, 'Plus on veut être sûr de couvrir le paramètre, plus l’intervalle s’élargit.'],
            ['Dans un échantillon de 100 plantes, 40 sont résistantes. Quel est p̂ ?', ['0,04', '0,4', '4', '40'], 1, 'p̂ = 40 / 100 = 0,4.'],
            ['Quelle interprétation d’un IC à 95 % est correcte ?', ['Il y a 95 % de chances que μ soit dans cet intervalle précis', '95 % des intervalles construits par cette méthode contiennent μ', '95 % des individus sont dans l’intervalle', 'μ vaut forcément le centre'], 1, 'La procédure, répétée, couvre le paramètre dans 95 % des cas.'],
            ['Combien d’individus faut-il pour une marge d’erreur de 1 unité sur une moyenne, avec σ = 5 (niveau 95 %) ?', ['25', '48', '97', '385'], 2, 'n = (1,96 × 5 / 1)² = 9,8² ≈ 96,04, soit 97 individus.'],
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
