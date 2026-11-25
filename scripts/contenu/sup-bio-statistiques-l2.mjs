// STATISTIQUES POUR LA BIOLOGIE — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-statistiques`, classe « L2 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-statistiques',
  nom: 'Statistiques pour la biologie',

  titreMigration: 'STATISTIQUES POUR LA BIOLOGIE L2 BIO — TESTS D’HYPOTHÈSE, KHI-DEUX, STUDENT ET ANOVA (3 chapitres)',

  motif: `Contenu de la matière bio-statistiques de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Trois chapitres : les tests d’hypothèse, le test du khi-deux, la comparaison de moyennes
(Student et ANOVA). Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas
pratique calculé pas à pas, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les tests d’hypothèse',
          axe: 'Statistiques pour la biologie — 2e année',
          lecon: {
            titre: 'Décider avec un risque connu : H0, H1, α, β et p-value',
            cours: `Un **test d’hypothèse** est une procédure qui permet de décider, à partir d’un échantillon, si un écart observé est compatible avec le hasard de l’échantillonnage ou s’il révèle une différence réelle.

## Les hypothèses
- **H0**, l’hypothèse nulle : « il n’y a pas d’effet, pas de différence » (par exemple, μ = μ0). C’est celle que l’on cherche à réfuter.
- **H1**, l’hypothèse alternative : « il y a un effet » (μ différent de μ0 en test **bilatéral** ; μ supérieur à μ0 ou inférieur à μ0 en test **unilatéral**).

On ne « prouve » jamais H0 : on **rejette** H0 ou on **ne la rejette pas** (absence de preuve d’un effet, pas preuve d’absence).

## Les deux risques d’erreur
| Réalité et décision | On ne rejette pas H0 | On rejette H0 |
| H0 vraie | Décision correcte | **Erreur de type I** (risque α) |
| H0 fausse | **Erreur de type II** (risque β) | Décision correcte (puissance 1 − β) |

Le **risque α** est fixé à l’avance (souvent 5 %). La **puissance 1 − β** est la probabilité de détecter un effet réel : elle croît avec la taille de l’échantillon, avec l’importance de l’effet, et avec α. Pour une même différence réelle, un petit échantillon a une puissance faible et peut passer à côté d’un effet.

## La démarche
1. Poser H0 et H1, choisir α.
2. Choisir la **statistique de test** et sa loi sous H0.
3. Calculer la valeur observée à partir de l’échantillon.
4. Comparer à la valeur **critique** (région de rejet) ou calculer la **p-value**.
5. Conclure dans le contexte biologique.

La **p-value** est la probabilité, **si H0 est vraie**, d’obtenir un écart au moins aussi extrême que celui observé. Si p est inférieure à α, on rejette H0. La p-value n’est **pas** la probabilité que H0 soit vraie, ni celle que le résultat soit dû au hasard.

## Le test z de conformité
Pour une moyenne, avec écart-type σ de la population connu (ou grand échantillon) : **z = (x̄ − μ0) / (σ / √n)**. Sous H0, z suit la loi normale centrée réduite. Les valeurs critiques à α = 5 % sont **±1,96** (bilatéral) et **1,645** (unilatéral). Pour une proportion observée p̂ comparée à p0 : **z = (p̂ − p0) / √(p0 × (1 − p0) / n)**. Quand σ est inconnu et l’échantillon petit, on utilise le test t de Student (chapitre 3).

## Lien avec l’intervalle de confiance
Un test bilatéral à 5 % rejette μ = μ0 exactement quand μ0 sort de l’intervalle de confiance à 95 % de la moyenne. L’intervalle donne en plus l’ordre de grandeur de l’effet.

## Les pièges
- **Significatif n’est pas important** : avec un très grand échantillon, un écart minuscule devient significatif.
- **Tests multiples** : en réalisant 20 tests à 5 % sur des données sans effet, on s’attend à environ un faux positif. La **correction de Bonferroni** divise α par le nombre de tests.
- Choisir **a priori** le test unilatéral ou bilatéral, jamais après avoir vu les données.

> Un test ne dit pas si H0 est vraie : il dit si les données sont surprenantes si H0 est vraie.

!> L’erreur classique : interpréter p = 0,03 comme « il y a 97 % de chances que l’hypothèse alternative soit vraie ». La p-value est calculée en supposant H0 vraie ; elle ne donne pas de probabilité sur H0.

## Cas pratique
*Situation.* Une population de poissons a un poids moyen connu de 50 g, avec un écart-type de 8 g. Après un régime alimentaire, un échantillon de 64 poissons a une moyenne de 52 g. On teste, au risque de 5 %, si le régime a changé le poids moyen (σ = 8 g supposé inchangé).

*Analyse.* H0 : μ = 50 g ; H1 : μ différent de 50 g (bilatéral). Erreur-type : σ / √n = 8 / 8 = 1 g. Statistique : z = (52 − 50) / 1 = 2. La valeur critique est 1,96 ; comme 2 est supérieur à 1,96, on rejette H0. La p-value bilatérale vaut environ 0,046, inférieure à 0,05. L’intervalle de confiance à 95 % de la moyenne est 52 ± 1,96 × 1 = [50,04 ; 53,96], qui n’inclut pas 50.

*Conclusion.* Au risque de 5 %, le régime modifie le poids moyen (+ 2 g), mais l’évidence est tout juste suffisante (limite). On ne peut pas dire que l’effet soit important biologiquement sans autre argument.`,
          },
          questions: [
            ['Que représente le risque α ?', ['La probabilité de ne pas rejeter une H0 fausse', 'La probabilité de rejeter une H0 vraie', 'La probabilité que H0 soit vraie', 'La puissance du test'], 1, 'α est le risque de première espèce : rejeter à tort H0.'],
            ['Que représente 1 − β ?', ['Le risque de première espèce', 'La puissance : probabilité de détecter un effet réel', 'La p-value', 'La taille de l’échantillon'], 1, 'β est le risque de seconde espèce ; 1 − β est la puissance.'],
            ['Comment augmenter la puissance d’un test sans changer α ?', ['Diminuer la taille de l’échantillon', 'Augmenter la taille de l’échantillon', 'Choisir H0 plus forte', 'Supprimer H1'], 1, 'Plus n est grand, plus l’erreur-type diminue et plus la détection est facile.'],
            ['Que signifie une p-value de 0,03 ?', ['H0 est vraie avec une probabilité de 3 %', 'Si H0 est vraie, un écart aussi extrême apparaît avec une probabilité de 3 %', 'H1 est vraie avec une probabilité de 97 %', 'L’effet est important'], 1, 'La p-value est calculée sous H0.'],
            ['Avec α = 5 % et p = 0,08, que conclut-on ?', ['On rejette H0', 'On ne rejette pas H0', 'H0 est démontrée', 'α doit être augmenté'], 1, 'p est supérieure à α : l’écart n’est pas assez surprenant.'],
            ['Dans le cas pratique des poissons, que vaut l’erreur-type (σ = 8 g, n = 64) ?', ['0,125 g', '1 g', '8 g', '64 g'], 1, 'σ / √n = 8 / 8 = 1 g.'],
            ['Dans le cas des poissons, la moyenne observée est 52 g (μ0 = 50 g). Quelle est la valeur de z ?', ['0,5', '1', '2', '16'], 2, 'z = (52 − 50) / 1 = 2.'],
            ['Quelles sont les valeurs critiques de z pour un test bilatéral à 5 % ?', ['± 1,645', '± 1,96', '± 2,58', '± 3'], 1, 'Elles encadrent 95 % de la loi normale réduite.'],
            ['Une proportion observée de 0,60 sur 100 individus est comparée à p0 = 0,50. Quelle est la valeur de z ?', ['1', '1,5', '2', '2,5'], 2, 'z = 0,10 / √(0,25 / 100) = 0,10 / 0,05 = 2.'],
            ['On réalise 10 tests indépendants, chacun avec α = 5 %, sur des données sans effet réel. Que s’attend-on à observer ?', ['Aucun faux positif', 'Environ 0,5 faux positif en moyenne', 'Exactement 5 faux positifs', 'Dix faux positifs'], 1, '10 × 0,05 = 0,5 faux positif attendu en moyenne.'],
            ['Quelle est la correction de Bonferroni pour 5 tests avec un risque global de 5 % ?', ['α = 0,05 pour chaque test', 'α = 0,01 pour chaque test', 'α = 0,25 pour chaque test', 'Aucun ajustement'], 1, 'On divise α par le nombre de tests : 0,05 / 5 = 0,01.'],
            ['Un test bilatéral à 5 % rejette μ = μ0. L’intervalle de confiance à 95 % de la moyenne…', ['Contient μ0', 'Ne contient pas μ0', 'Est vide', 'Est indépendant de μ0'], 1, 'Les deux approches sont équivalentes : μ0 est hors de l’intervalle.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le test du khi-deux',
          axe: 'Statistiques pour la biologie — 2e année',
          lecon: {
            titre: 'Comparer des effectifs : adéquation et indépendance',
            cours: `Le **test du khi-deux (χ²)** s’applique aux **effectifs** de variables **qualitatives** : il compare des effectifs observés à des effectifs attendus sous H0. Il sert en génétique (vérifier un rapport mendélien), en épidémiologie (lier une exposition à une maladie), en écologie (répartition des espèces).

## La statistique
**χ² = Σ (O − E)² / E**, la somme portant sur toutes les catégories, avec **O** l’effectif observé et **E** l’effectif **théorique** (attendu sous H0). Plus l’écart entre O et E est grand, plus χ² est grand. Sous H0, χ² suit approximativement la loi du χ² à **ddl** degrés de liberté. Le test est **unilatéral à droite** : on rejette H0 quand χ² dépasse la valeur critique. Les effectifs sont des **nombres** et non des pourcentages.

Valeurs critiques à α = 5 % :
| ddl | 1 | 2 | 3 | 4 | 5 |
| χ² critique | 3,84 | 5,99 | 7,81 | 9,49 | 11,07 |

## Le test d’adéquation (conformité à une loi)
On compare une distribution observée à une distribution théorique (par exemple 9:3:3:1 pour un dihybridisme). Les effectifs théoriques sont : E = n × probabilité théorique. Le nombre de degrés de liberté est **ddl = k − 1 − r**, avec k le nombre de catégories et r le nombre de paramètres estimés à partir des données (r = 0 si la loi est entièrement fixée par la théorie).

## Le test d’indépendance
On cherche si deux variables qualitatives (par exemple, traitement et guérison) sont liées. Les données se présentent dans un **tableau de contingence** de l lignes et c colonnes. Sous H0 (indépendance) : **E = (total de la ligne × total de la colonne) / total général**. Le nombre de degrés de liberté est **ddl = (l − 1) × (c − 1)** ; pour un tableau 2 × 2, ddl = 1.

## Les conditions d’application
Le test est une approximation valable si **tous les effectifs théoriques sont supérieurs ou égaux à 5**. Sinon, on regroupe des catégories, ou, pour un tableau 2 × 2, on utilise le **test exact de Fisher**. Les observations doivent être **indépendantes** (un individu ne compte qu’une fois). Un χ² significatif indique une association, mais pas la nature de la relation ni une causalité : il faut examiner les écarts (O − E) par cellule.

## Mesurer la force de l’association
Le χ² croît avec n : il ne mesure pas la force du lien. On utilise des indicateurs complémentaires : le **V de Cramér**, ou en épidémiologie le **risque relatif** et l’**odds ratio**.

> Le khi-deux compare ce qu’on a vu à ce qu’on attendrait si rien ne se passait.

!> L’erreur classique : appliquer le test à des pourcentages ou à des moyennes. Il faut les effectifs bruts, des catégories disjointes et des individus indépendants.

## Cas pratique
*Situation.* En croisant des pois à graines lisses jaunes et ridées vertes, Mendel obtient en F2 : 315 lisses jaunes, 101 ridées jaunes, 108 lisses vertes, 32 ridées vertes, soit 556 graines. On teste, à 5 %, l’adéquation au rapport 9:3:3:1.

*Analyse.* Effectifs théoriques : 556 × 9/16 = 312,75 ; 556 × 3/16 = 104,25 (deux fois) ; 556 × 1/16 = 34,75. Tous sont supérieurs à 5. Calcul de χ² : (315 − 312,75)² / 312,75 = 0,016 ; (101 − 104,25)² / 104,25 = 0,101 ; (108 − 104,25)² / 104,25 = 0,135 ; (32 − 34,75)² / 34,75 = 0,218. Somme : χ² = 0,470. Degrés de liberté : 4 − 1 = 3 ; valeur critique 7,81.

*Conclusion.* 0,47 est inférieur à 7,81 : on ne rejette pas H0. Les résultats sont compatibles avec le rapport 9:3:3:1 : cela ne prouve pas qu’il est exact, mais ne le contredit pas.`,
          },
          questions: [
            ['À quel type de données le test du χ² s’applique-t-il ?', ['Moyennes de variables quantitatives', 'Effectifs de variables qualitatives', 'Pourcentages uniquement', 'Corrélations'], 1, 'Il compare des effectifs observés et attendus.'],
            ['Quelle est la formule de la statistique du χ² ?', ['Σ (O − E) / E', 'Σ (O − E)² / E', 'Σ (O − E)² / O²', 'Σ O × E'], 1, 'Les écarts sont élevés au carré puis rapportés à l’effectif attendu.'],
            ['Quel est le nombre de ddl d’un test d’adéquation à 4 catégories avec une loi entièrement fixée ?', ['1', '2', '3', '4'], 2, 'ddl = k − 1 = 3.'],
            ['Quel est le nombre de ddl d’un tableau de contingence 3 lignes sur 4 colonnes ?', ['6', '7', '9', '12'], 0, 'ddl = (3 − 1) × (4 − 1) = 6.'],
            ['Pour un tableau 2 × 2, quel est le nombre de ddl ?', ['1', '2', '3', '4'], 0, 'ddl = (2 − 1) × (2 − 1) = 1.'],
            ['Quelle valeur critique de χ² à 5 % avec 1 ddl ?', ['2,71', '3,84', '5,99', '7,81'], 1, 'C’est le carré de 1,96.'],
            ['Dans un tableau de contingence, comment calcule-t-on l’effectif théorique d’une cellule ?', ['Total ligne × total colonne / total général', 'Total ligne + total colonne', 'Total général / nombre de cellules', 'L’effectif observé moyen'], 0, 'Sous indépendance, la répartition est proportionnelle aux marges.'],
            ['Sur 160 plantes, on attend un rapport 3:1. Quel est l’effectif théorique de la classe dominante ?', ['40', '80', '120', '150'], 2, '160 × 3/4 = 120.'],
            ['Un tableau 2 × 2 donne A : 40 guéris et 10 non guéris, B : 30 guéris et 20 non guéris. Quel est l’effectif théorique des guéris dans le groupe A ?', ['25', '30', '35', '40'], 2, 'Total ligne 50 × total colonne 70 / total 100 = 35.'],
            ['Pour ce même tableau, χ² vaut environ 4,76 avec 1 ddl. Que conclut-on à 5 % ?', ['On ne rejette pas H0', 'On rejette H0 : le traitement et la guérison sont liés', 'Le test est invalide', 'H0 est démontrée'], 1, '4,76 est supérieur à 3,84 : association significative.'],
            ['Dans le cas pratique de Mendel, χ² = 0,47 avec 3 ddl. Que conclut-on ?', ['On rejette le rapport 9:3:3:1', 'On ne rejette pas le rapport 9:3:3:1', 'Le test est impossible', 'Les effectifs sont trop petits'], 1, '0,47 est très inférieur à 7,81.'],
            ['Quelle condition doit être vérifiée avant d’utiliser le χ² ?', ['Tous les effectifs théoriques sont au moins égaux à 5', 'Toutes les moyennes sont égales', 'L’échantillon est inférieur à 10', 'Les variables sont quantitatives continues'], 0, 'Sinon l’approximation par la loi du χ² est mauvaise.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La comparaison de moyennes : Student et ANOVA',
          axe: 'Statistiques pour la biologie — 2e année',
          lecon: {
            titre: 'Du test t à l’analyse de variance',
            cours: `Pour comparer des **moyennes** de variables **quantitatives**, on utilise le test t de **Student** (une ou deux moyennes) et l’**analyse de variance (ANOVA)** (trois groupes ou plus).

## Le test t pour un échantillon
Quand l’écart-type σ de la population est **inconnu**, on l’estime par l’écart-type s de l’échantillon, et la statistique **t = (x̄ − μ0) / (s / √n)** suit la loi de **Student** à **n − 1** degrés de liberté. Cette loi est plus étalée que la loi normale pour les petits échantillons et s’en rapproche quand n augmente.

## La comparaison de deux moyennes indépendantes
On compare les moyennes de deux groupes (témoin et traité). H0 : μ1 = μ2.
**t = (x̄1 − x̄2) / √(sp² × (1/n1 + 1/n2))**, avec la **variance commune** **sp² = [(n1 − 1) × s1² + (n2 − 1) × s2²] / (n1 + n2 − 2)** et **ddl = n1 + n2 − 2**.
Conditions : observations **indépendantes**, distribution **approximativement normale** dans chaque groupe, variances **homogènes** (homoscédasticité, vérifiable par le test F de Fisher-Snedecor). Si les variances diffèrent, on utilise le test de **Welch**.

## Le test t sur données appariées
Quand les mesures sont faites deux fois sur les mêmes individus (avant et après traitement), on calcule la **différence** pour chaque individu et on teste si la moyenne des différences est nulle (t à n − 1 ddl, n étant le nombre de paires). Le groupe est son propre témoin : ce plan est plus puissant.

## Pourquoi pas plusieurs tests t ?
Pour comparer k groupes deux à deux, on réalise k(k − 1)/2 tests. Avec 3 groupes, 3 tests à 5 % : le risque global d’au moins un faux positif est 1 − (0,95)^3 = environ 14,3 %. L’**ANOVA** teste d’un coup H0 : toutes les moyennes sont égales, avec un seul risque α.

## L’ANOVA à un facteur
La variabilité totale se décompose : **SCT = SCI + SCR**.
| Source | Somme des carrés | ddl | Carré moyen | Statistique |
| Inter-groupes (SCI) | Σ n_i × (x̄_i − x̄)² | k − 1 | CMI = SCI / (k − 1) | F = CMI / CMR |
| Intra-groupes, résiduelle (SCR) | Σ des écarts à la moyenne du groupe | N − k | CMR = SCR / (N − k) | |
| Totale | SCT | N − 1 | | |

Sous H0, **F suit la loi de Fisher** à (k − 1 ; N − k) degrés de liberté ; on rejette H0 si F dépasse la valeur critique. Un F proche de 1 signifie que la variabilité entre groupes n’est pas supérieure à celle due au hasard. Conditions : indépendance, **normalité des résidus**, **homogénéité des variances**.

## Après l’ANOVA
Un résultat significatif indique que **au moins une moyenne diffère**, sans dire laquelle. On réalise alors des comparaisons **post hoc** corrigées pour les tests multiples (**test de Tukey**, Bonferroni).

> L’ANOVA compare la variabilité entre les groupes à la variabilité à l’intérieur des groupes : si la première dépasse nettement la seconde, les moyennes ne sont pas toutes égales.

!> L’erreur classique : conclure après une ANOVA significative que « tous les groupes sont différents ». Elle montre seulement qu’au moins un diffère des autres ; il faut un test post hoc pour savoir lesquels.

## Cas pratique
*Situation.* On compare la croissance d’une plante avec trois engrais (k = 3), cinq plantes par engrais (N = 15). Moyennes de groupes : 10, 12 et 14 cm (moyenne générale 12). La somme des carrés intra-groupes (SCR) est 60.

*Analyse.* SCI = 5 × [(10 − 12)² + (12 − 12)² + (14 − 12)²] = 5 × (4 + 0 + 4) = 40. ddl inter = k − 1 = 2 ; ddl intra = N − k = 12. CMI = 40 / 2 = 20 ; CMR = 60 / 12 = 5. F = 20 / 5 = 4,0. La valeur critique de F(2 ; 12) à 5 % est 3,89.

*Conclusion.* F = 4,0 est supérieur à 3,89 : on rejette H0, au moins un engrais donne une croissance moyenne différente (SCT = 40 + 60 = 100). Pour savoir lesquels, un test post hoc de Tukey est nécessaire.`,
          },
          questions: [
            ['Quand utilise-t-on t plutôt que z pour tester une moyenne ?', ['Quand σ est inconnu et estimé par s', 'Quand n est très grand', 'Quand les données sont qualitatives', 'Quand μ0 vaut 0'], 0, 'La loi de Student tient compte de l’incertitude sur l’estimation de σ.'],
            ['Quel est le nombre de ddl d’un test t à un échantillon de taille n ?', ['n', 'n − 1', 'n − 2', '2n'], 1, 'ddl = n − 1.'],
            ['Deux groupes de 10 individus : combien de ddl pour le test t de Student ?', ['9', '10', '18', '20'], 2, 'ddl = n1 + n2 − 2 = 18.'],
            ['Pour deux groupes de 10 individus, s1² = 9 et s2² = 9 : quelle est la variance commune sp² ?', ['3', '9', '18', '81'], 1, 'sp² = (9 × 9 + 9 × 9) / 18 = 9.'],
            ['Avec x̄1 = 12, x̄2 = 10, n1 = n2 = 10 et sp² = 9, quel est t ?', ['0,67', '1,49', '2,00', '6,67'], 1, 't = 2 / √(9 × 0,2) = 2 / 1,342 = 1,49.'],
            ['Pour ce test (ddl = 18, t critique 2,10 à 5 % bilatéral), que conclut-on ?', ['On rejette H0', 'On ne rejette pas H0', 'Le test est impossible', 'Les groupes sont identiques à coup sûr'], 1, '1,49 est inférieur à 2,10 : la différence n’est pas significative.'],
            ['Quand utilise-t-on un test t apparié ?', ['Deux groupes d’individus différents', 'Deux mesures sur les mêmes individus', 'Plus de trois groupes', 'Des données qualitatives'], 1, 'On teste la moyenne des différences individuelles.'],
            ['Pourquoi ne pas faire plusieurs tests t pour comparer 3 groupes ?', ['Le risque global de faux positif augmente', 'Le test t n’existe que pour deux nombres', 'Les moyennes sont toujours égales', 'Cela diminue le risque α'], 0, 'Trois tests à 5 % donnent un risque global d’environ 14 %.'],
            ['Quelle est la décomposition de la variabilité en ANOVA ?', ['SCT = SCI − SCR', 'SCT = SCI + SCR', 'SCT = SCI × SCR', 'SCT = SCR / SCI'], 1, 'La variabilité totale est la somme de la variabilité inter et intra-groupes.'],
            ['Dans une ANOVA à 4 groupes de 6 individus (N = 24), quels sont les ddl du test F ?', ['3 et 20', '4 et 24', '3 et 24', '4 et 20'], 0, 'k − 1 = 3 et N − k = 20.'],
            ['Dans le cas pratique, SCI = 40 et SCR = 60 avec 2 et 12 ddl. Quelle est la valeur de F ?', ['0,67', '2,0', '4,0', '8,0'], 2, 'CMI = 20, CMR = 5, F = 4,0.'],
            ['Après une ANOVA significative, que doit-on faire pour savoir quels groupes diffèrent ?', ['Rien, tous diffèrent', 'Un test post hoc comme Tukey', 'Recommencer avec un seul groupe', 'Calculer un χ²'], 1, 'Les comparaisons multiples corrigées localisent les différences.'],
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
