// STATISTIQUES POUR LA BIOLOGIE — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-statistiques`, classe « L3 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-statistiques',
  nom: 'Statistiques pour la biologie',

  titreMigration: 'STATISTIQUES POUR LA BIOLOGIE L3 BIO — RÉGRESSION, PLAN D’EXPÉRIENCE, R (3 chapitres)',

  motif: `Contenu de la matière bio-statistiques de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Trois chapitres : la régression linéaire, le plan d’expérience, l’analyse de données avec R.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu avec
calculs posés, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La régression linéaire',
          axe: 'Statistiques pour la biologie — 3e année',
          lecon: {
            titre: 'Ajuster une droite, juger sa qualité et ne pas lui faire dire trop',
            cours: `La **régression linéaire simple** décrit la relation entre une variable explicative **x** (contrôlée ou mesurée) et une variable à expliquer **y** (continue). Le modèle est :

**y = a × x + b + ε**, où **a** est la pente, **b** l’ordonnée à l’origine et **ε** l’erreur aléatoire, supposée d’espérance nulle et de variance constante σ².

## Les estimateurs des moindres carrés
On choisit la droite qui minimise la somme des carrés des écarts verticaux. On pose :
- Sxx = somme des (x − x̄)² ;
- Sxy = somme des (x − x̄)(y − ȳ) ;
- Syy = somme des (y − ȳ)².
Alors **a = Sxy / Sxx** et **b = ȳ − a × x̄**. La droite passe toujours par le point moyen (x̄ ; ȳ).

## Corrélation et qualité de l’ajustement
| Grandeur | Formule | Lecture |
| Coefficient de corrélation r | Sxy / racine de (Sxx × Syy) | Entre −1 et 1 ; signe = sens de la relation |
| Coefficient de détermination R² | r², ou 1 − SCE résiduelle / Syy | Part de la variance de y expliquée par x |
| Somme des carrés résiduelle | Syy − a × Sxy | Variation non expliquée |
| Variance résiduelle s² | SCE résiduelle / (n − 2) | Estimation de σ² |

## Tests et intervalles
- L’erreur-type de la pente est **SE(a) = s / racine de Sxx**. Le test de **H0 : a = 0** (pas de relation linéaire) utilise **t = a / SE(a)**, loi de Student à **n − 2 degrés de liberté**. Il équivaut à l’ANOVA de la régression (F = t²).
- Intervalle de confiance de la pente : a ± t(n−2 ; 0,975) × SE(a).
- On distingue l’**intervalle de confiance de la moyenne de y** pour un x donné (étroit) et l’**intervalle de prédiction** d’une observation individuelle (plus large). Ils sont les plus étroits en x̄ et s’élargissent vers les extrémités.

## Conditions de validité
1. **Linéarité** de la relation.
2. **Indépendance** des observations.
3. **Normalité** des résidus.
4. **Homoscédasticité** (variance des résidus constante).
On les vérifie sur les **résidus** : un graphique résidus contre valeurs ajustées doit former un nuage sans structure ; une forme en entonnoir signale une hétéroscédasticité, une courbure une relation non linéaire (on peut alors transformer les variables, par exemple en logarithme, ou ajuster un modèle non linéaire).

## Précautions
- **Corrélation n’est pas causalité** : seule une expérience où x est manipulé permet de conclure à un effet.
- **Pas d’extrapolation** hors du domaine observé de x.
- Un point **influent** (levier élevé, distance de Cook grande) peut déplacer la droite.
- Un R² élevé n’implique pas que le modèle soit adapté (la courbure peut passer inaperçue) ; un R² faible n’implique pas que la pente soit nulle.

!> La droite de régression de y en x n’est pas celle de x en y : les rôles ne sont pas symétriques. Et un test de pente significatif ne dit rien de l’intensité de la relation : c’est R² qui la mesure.

## Cas pratique
*Situation.* On mesure la croissance d’une culture (y, en unités arbitraires) à six durées d’incubation (x, en heures) : x = 1, 2, 3, 4, 5, 6 et y = 2,1 ; 3,9 ; 6,2 ; 7,8 ; 10,1 ; 12,0.

*Calculs.* x̄ = 3,5 ; ȳ = 42,1 / 6 = 7,017. Sxx = 17,5. Somme des xy = 182,2, donc Sxy = 182,2 − 6 × 3,5 × 7,017 = 182,2 − 147,35 = 34,85. Somme des y² = 364,91, donc Syy = 364,91 − 6 × 7,017² = 364,91 − 295,40 = 69,51.
- Pente : a = 34,85 / 17,5 = 1,991.
- Ordonnée : b = 7,017 − 1,991 × 3,5 = 0,047.
- R² = Sxy² / (Sxx × Syy) = 1 214,5 / 1 216,4 = 0,998.
- SCE résiduelle = 69,51 − 1,991 × 34,85 = 0,107 ; s² = 0,107 / 4 = 0,0268 ; s = 0,164.
- SE(a) = 0,164 / racine de 17,5 = 0,164 / 4,183 = 0,0391 ; t = 1,991 / 0,0391 = 50,9, pour 4 ddl. Le seuil bilatéral à 5 % est 2,776 : on rejette H0.

*Conclusion.* La croissance augmente d’environ 2 unités par heure (IC à 95 % de la pente : 1,991 ± 2,776 × 0,0391, soit de 1,88 à 2,10) et le temps explique 99,8 % de la variance. Prédire à 12 h serait de l’extrapolation, hors du domaine 1 à 6 h.`,
          },
          questions: [
            ['Dans le modèle y = a × x + b + ε, que représente a ?', ['La pente de la droite', 'L’ordonnée à l’origine', 'L’erreur aléatoire', 'La moyenne de x'], 0, 'a est la variation moyenne de y pour une unité de x.'],
            ['Avec Sxy = 40 et Sxx = 20, que vaut la pente estimée ?', ['0,5', '2', '20', '60'], 1, 'a = Sxy / Sxx = 40 / 20 = 2.'],
            ['Avec a = 2, x̄ = 5 et ȳ = 12, que vaut l’ordonnée à l’origine b ?', ['2', '7', '10', '22'], 0, 'b = ȳ − a × x̄ = 12 − 2 × 5 = 2.'],
            ['Avec Sxy = 40, Sxx = 20 et Syy = 100, que vaut R² ?', ['0,2', '0,4', '0,8', '0,89'], 2, 'R² = Sxy² / (Sxx × Syy) = 1 600 / 2 000 = 0,8 (r = 0,894).'],
            ['Que mesure le coefficient de détermination R² ?', ['La part de la variance de y expliquée par la régression sur x', 'La probabilité que H0 soit vraie', 'La pente de la droite', 'Le nombre de points influents'], 0, 'R² est la fraction de variation de y expliquée par le modèle.'],
            ['Pour n = 6 points, combien de degrés de liberté a le test t de la pente ?', ['2', '4', '5', '6'], 1, 'n − 2 = 4, car deux paramètres (a et b) sont estimés.'],
            ['Quelle hypothèse nulle teste-on sur la pente ?', ['a = 0 (pas de relation linéaire)', 'b = 0', 'r = 1', 'x suit une loi normale'], 0, 'On teste l’absence de relation linéaire entre x et y.'],
            ['Avec a = 1,991 et SE(a) = 0,0391, que vaut t (arrondi) ?', ['5', '51', '0,02', '78'], 1, 't = 1,991 / 0,0391 = 50,9.'],
            ['Pour 4 ddl, le seuil bilatéral à 5 % est 2,776 et t = 50,9. Conclusion ?', ['On ne rejette pas H0', 'On rejette H0 : la pente diffère de 0', 'Le test est invalide', 'La pente vaut 2,776'], 1, 't dépasse largement 2,776 : la relation est significative.'],
            ['Un graphique des résidus en fonction des valeurs ajustées a la forme d’un entonnoir. Que cela indique-t-il ?', ['Une hétéroscédasticité (variance non constante)', 'Une parfaite homoscédasticité', 'Une absence d’erreur', 'Une pente nulle'], 0, 'La dispersion des résidus augmente avec la valeur ajustée : la condition de variance constante n’est pas respectée.'],
            ['Pourquoi ne faut-il pas extrapoler une droite de régression ?', ['La relation peut ne plus être linéaire hors du domaine observé', 'La pente change à chaque calcul', 'R² devient négatif', 'Les résidus disparaissent'], 0, 'Rien ne garantit que le modèle reste valable hors des valeurs de x observées.'],
            ['Un coefficient de corrélation de 0,9 entre deux variables signifie-t-il que x cause y ?', ['Oui, toujours', 'Non : il mesure une association, pas une causalité', 'Oui si n est grand', 'Oui si la pente est positive'], 1, 'Seule une expérience manipulant x permet d’établir un lien de cause à effet.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le plan d’expérience',
          axe: 'Statistiques pour la biologie — 3e année',
          lecon: {
            titre: 'Concevoir l’expérience avant de la faire : répétition, randomisation, blocs',
            cours: `Un **plan d’expérience** organise la collecte des données pour que la question posée ait une réponse statistiquement valide. Les analyses ne peuvent pas réparer un plan mal conçu. Fisher a posé trois principes.

## Les trois principes de Fisher
1. **Répétition** : appliquer chaque traitement à plusieurs unités expérimentales indépendantes, pour estimer la variabilité résiduelle et donner de la puissance au test.
2. **Randomisation** : attribuer les traitements aux unités au hasard, pour éviter qu’un facteur non contrôlé ne soit confondu avec le traitement.
3. **Blocage** (contrôle local) : regrouper des unités semblables (même serre, même jour, même portée) et appliquer tous les traitements dans chaque bloc, pour retrancher la variation entre blocs de l’erreur.

L’**unité expérimentale** est la plus petite entité à laquelle un traitement est appliqué indépendamment. La **pseudo-réplication** (Hurlbert, 1984) consiste à traiter comme répétitions des mesures qui ne sont pas des unités indépendantes : par exemple dix poissons dans un même aquarium traité sont une seule unité si le traitement est appliqué à l’aquarium.

## Principaux plans
| Plan | Principe | Quand l’employer |
| Complètement randomisé | Traitements attribués au hasard à toutes les unités | Unités homogènes |
| Blocs complets randomisés | Chaque bloc reçoit tous les traitements, ordre aléatoire | Hétérogénéité connue (gradient, jour, serre) |
| Carré latin | Chaque traitement apparaît une fois par ligne et par colonne | Deux sources d’hétérogénéité croisées |
| Factoriel | Tous les croisements de modalités de deux facteurs ou plus | Étudier les effets principaux et les **interactions** |
| Parcelles divisées (split-plot) | Un facteur appliqué à de grandes parcelles, un autre à des sous-parcelles | Facteur difficile à faire varier à petite échelle |

## L’analyse de variance à un facteur
On décompose la variation totale : **SCT = SCF + SCR** (somme des carrés totale, due au facteur, résiduelle).
- Pour k modalités et n observations au total : ddl du facteur = **k − 1**, ddl résiduel = **n − k**.
- Carrés moyens : **CMF = SCF / (k − 1)** et **CMR = SCR / (n − k)**.
- Statistique **F = CMF / CMR**, comparée à la loi de Fisher à (k − 1 ; n − k) degrés de liberté. Un F grand indique que les moyennes diffèrent plus que ne le prévoit la variabilité résiduelle.
Conditions : indépendance, normalité des résidus, homogénéité des variances. Un F significatif indique qu’au moins une moyenne diffère ; des comparaisons multiples (Tukey) identifient lesquelles.

Dans un plan en blocs complets à k traitements et b blocs : ddl résiduel = (k − 1)(b − 1).

## Puissance et taille d’échantillon
La **puissance** est la probabilité de détecter un effet réel. Elle augmente avec la taille d’échantillon et l’ampleur de l’effet, et diminue avec la variabilité. Elle se calcule **avant** l’expérience.

## Autres précautions
**Témoin** (négatif, positif), **aveugle** (l’évaluateur ignore le traitement), **interaction** (l’effet d’un facteur dépend du niveau de l’autre).

!> Un F significatif ne dit pas quelles moyennes diffèrent, et un test non significatif ne prouve pas l’absence d’effet : l’expérience a pu manquer de puissance. Répéter des mesures sur le même individu n’est pas répéter l’expérience.

## Cas pratique
*Situation.* Trois traitements A, B, C appliqués chacun à 4 parcelles attribuées au hasard (n = 12). Résultats : A : 10, 12, 11, 13 ; B : 14, 15, 13, 16 ; C : 18, 17, 19, 18.

*Calculs.* Moyennes : A = 11,5 ; B = 14,5 ; C = 18 ; moyenne générale = 176 / 12 = 14,667.
- SCF = 4 × [(11,5 − 14,667)² + (14,5 − 14,667)² + (18 − 14,667)²] = 4 × (10,028 + 0,028 + 11,111) = 84,67.
- SCR : pour A, 2,25 + 0,25 + 0,25 + 2,25 = 5 ; pour B, 0,25 + 0,25 + 2,25 + 2,25 = 5 ; pour C, 0 + 1 + 1 + 0 = 2. Total 12. SCT = 84,67 + 12 = 96,67.
- ddl : facteur 2, résiduel 9. CMF = 84,67 / 2 = 42,33 ; CMR = 12 / 9 = 1,333.
- F = 42,33 / 1,333 = 31,75. Seuil de F(2 ; 9) à 5 % : 4,26.

*Conclusion.* F est très supérieur au seuil : on rejette l’égalité des moyennes ; au moins un traitement diffère. Le test de Tukey ou des contrastes préciseraient lesquels.`,
          },
          questions: [
            ['Quels sont les trois principes de Fisher ?', ['Répétition, randomisation, blocage', 'Moyenne, médiane, variance', 'Hypothèse, test, conclusion', 'Contrôle, placebo, aveugle'], 0, 'Un bon plan repose sur la répétition, la randomisation et le contrôle local (blocs).'],
            ['À quoi sert la randomisation ?', ['Éviter qu’un facteur non contrôlé soit confondu avec le traitement', 'Réduire le nombre d’unités', 'Augmenter la moyenne', 'Supprimer l’erreur résiduelle'], 0, 'L’attribution au hasard rend les groupes comparables en moyenne sur les facteurs non contrôlés.'],
            ['Quel est l’intérêt d’un plan en blocs ?', ['Retirer de l’erreur la variation entre blocs hétérogènes', 'Supprimer l’aléa', 'Diminuer le nombre de traitements', 'Rendre inutile la répétition'], 0, 'Comparer les traitements au sein de blocs homogènes réduit la variance résiduelle.'],
            ['Dix poissons sont placés dans un aquarium recevant un traitement, dix autres dans un aquarium témoin. Combien d’unités expérimentales y a-t-il par groupe ?', ['10', '1', '20', '2'], 1, 'Le traitement est appliqué à l’aquarium : c’est une seule unité par groupe, d’où la pseudo-réplication si on compte les poissons.'],
            ['Quel plan permet d’étudier une interaction entre deux facteurs ?', ['Le plan factoriel', 'Un plan à un facteur', 'Un plan sans répétition', 'Un plan sans témoin'], 0, 'Le croisement de tous les niveaux des facteurs permet d’estimer leur interaction.'],
            ['Dans un carré latin, chaque traitement apparaît…', ['Une fois par ligne et une fois par colonne', 'Plusieurs fois dans chaque ligne', 'Seulement dans la première ligne', 'Au hasard, sans contrainte'], 0, 'Cela contrôle deux sources d’hétérogénéité croisées.'],
            ['Pour 3 traitements et 12 observations en ANOVA à un facteur, quels sont les ddl du facteur et résiduel ?', ['3 et 12', '2 et 9', '2 et 12', '3 et 9'], 1, 'k − 1 = 2 et n − k = 12 − 3 = 9.'],
            ['Pour un plan en blocs complets avec 3 traitements et 4 blocs, quel est le ddl résiduel ?', ['6', '9', '12', '8'], 0, '(3 − 1) × (4 − 1) = 6.'],
            ['Avec SCF = 84,67 et 2 ddl, que vaut le carré moyen du facteur ?', ['169,3', '42,33', '84,67', '28,2'], 1, 'CMF = 84,67 / 2 = 42,33.'],
            ['Avec SCR = 12 et 9 ddl, que vaut le carré moyen résiduel ?', ['1,333', '12', '108', '0,75'], 0, 'CMR = 12 / 9 = 1,333.'],
            ['Avec CMF = 42,33 et CMR = 1,333, F vaut environ…', ['0,03', '31,75', '56,4', '8,2'], 1, 'F = 42,33 / 1,333 = 31,75.'],
            ['F = 31,75 pour (2 ; 9) ddl et le seuil à 5 % est 4,26. Que conclure ?', ['On ne rejette pas l’égalité des moyennes', 'On rejette l’égalité des moyennes : au moins un traitement diffère', 'Tous les traitements diffèrent deux à deux', 'L’expérience est sans puissance'], 1, 'F dépasse le seuil ; il faut ensuite une comparaison multiple pour savoir lesquels diffèrent.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’analyse de données avec R',
          axe: 'Statistiques pour la biologie — 3e année',
          lecon: {
            titre: 'Importer, décrire, tester et modéliser avec R, de façon reproductible',
            cours: `**R** est un langage libre dédié à l’analyse statistique et aux graphiques. Son atout principal est la **reproductibilité** : l’analyse s’écrit dans un **script** qui peut être rejoué, vérifié et partagé, contrairement à une série de clics.

## Les bases du langage
- L’affectation se note **<-** : « x <- c(3, 8, 5, 10) » crée un vecteur. « c » combine des valeurs.
- Un **vecteur** contient des valeurs de même type ; un **data frame** est un tableau dont les colonnes sont des variables et les lignes des observations ; un **facteur** est une variable qualitative.
- L’indexation utilise des crochets : « x[2] » est le deuxième élément ; « x[x > 5] » sélectionne les valeurs supérieures à 5. Pour une colonne d’un data frame, on emploie le nom entre doubles crochets, ou l’opérateur dollar suivi du nom de la colonne.
- Les données manquantes sont codées **NA** ; beaucoup de fonctions les propagent : « mean(x, na.rm = TRUE) » les ignore.

## Importer et explorer
| Fonction | Rôle |
| read.csv | Importer un fichier CSV dans un data frame |
| str | Structure : types des variables, nombre de lignes |
| summary | Résumé numérique (min, quartiles, moyenne, max, NA) |
| head | Premières lignes |
| hist, boxplot, plot | Graphiques de base |

On regarde toujours les données **avant** de les tester : valeurs aberrantes, types mal importés (nombre lu comme texte), nombre de NA.

## Tests usuels
- « t.test(y ~ groupe, data = d) » : comparaison de deux moyennes. Par défaut, R réalise le **test de Welch** (variances inégales) ; l’option « var.equal = TRUE » donne le test de Student classique. « paired = TRUE » pour des données appariées.
- « shapiro.test(x) » : test de normalité (H0 : la distribution est normale).
- « chisq.test(tableau) » : khi-deux d’indépendance ou d’ajustement.
- « aov(y ~ facteur, data = d) » puis « summary » : ANOVA. « TukeyHSD » pour les comparaisons multiples.
- « cor.test(x, y) » : test de corrélation.

## Modèles linéaires
« lm(y ~ x, data = d) » ajuste une régression ; la même syntaxe de formule sert pour l’ANOVA (« y ~ facteur ») et le modèle à deux facteurs (« y ~ A + B + A:B » pour l’interaction). « summary » du modèle donne les coefficients (Estimate), leur erreur-type (Std. Error), la statistique t (t value), la p-value (Pr), l’erreur résiduelle (Residual standard error) avec ses degrés de liberté et le R². « anova » donne la table d’analyse de variance. « plot » appliqué au modèle trace les diagnostics (résidus, normalité, points influents).

## Reproductibilité et bonnes pratiques
- Écrire un **script** commenté, partir des données brutes, ne jamais modifier le fichier source.
- « set.seed(123) » fixe le générateur aléatoire pour retrouver les mêmes tirages.
- Utiliser des projets, des chemins relatifs, noter les versions des paquets (« sessionInfo »).
- Le **tidyverse** (dplyr, ggplot2) offre une syntaxe de manipulation et de graphiques cohérente.

!> Une p-value n’est pas la probabilité que l’hypothèse nulle soit vraie. Et un résultat de « summary » se lit avec ses conditions : sans vérifier les diagnostics du modèle, une p-value ne vaut rien.

## Cas pratique
*Situation.* On ajuste « lm(y ~ x, data = d) » sur n = 6 points et l’on obtient :

| Coefficient | Estimate | Std. Error | t value | Pr(>t) |
| (Intercept) | 0,047 | 0,152 | 0,31 | 0,77 |
| x | 1,991 | 0,039 | 50,9 | inférieure à 0,001 |

Residual standard error : 0,164 sur 4 degrés de liberté ; Multiple R-squared : 0,998.

*Analyse.* Les 4 degrés de liberté confirment n − 2 = 4, donc n = 6. La pente (1,991) est significativement différente de 0 : t = 1,991 / 0,039 = 51, p très faible ; y augmente d’environ 2 unités par unité de x. L’ordonnée à l’origine (0,047) a une p-value de 0,77 : on ne peut pas affirmer qu’elle diffère de 0, ce qui est cohérent avec une croissance partant de zéro. R² = 0,998 : 99,8 % de la variance de y est expliquée par x. Avant de conclure, on examine « plot » du modèle : résidus sans structure et proches d’une loi normale.

*Conclusion.* Le modèle est très bien ajusté ; la pente est l’information utile et l’ordonnée à l’origine n’est pas significative. Le script restitue l’analyse à l’identique pour un relecteur.`,
          },
          questions: [
            ['Quel opérateur affecte une valeur à un objet en R ?', ['<-', '==', '%%', '=>'], 0, '« x <- 5 » crée l’objet x contenant 5.'],
            ['Que renvoie « x[x > 5] » pour x = c(3, 8, 5, 10) ?', ['8 et 10', '3 et 5', '5, 8 et 10', 'TRUE TRUE'], 0, 'Seules les valeurs strictement supérieures à 5 sont sélectionnées : 8 et 10.'],
            ['Quelle fonction importe un fichier CSV dans un data frame ?', ['read.csv', 'summary', 'plot', 'sd'], 0, 'read.csv lit un fichier CSV et renvoie un data frame.'],
            ['Que fait la fonction str appliquée à un data frame ?', ['Elle affiche la structure : types des variables et dimensions', 'Elle calcule la moyenne', 'Elle trace un histogramme', 'Elle supprime les NA'], 0, 'str permet de vérifier l’import, par exemple une variable numérique lue comme texte.'],
            ['Comment calculer la moyenne d’un vecteur x contenant des NA en les ignorant ?', ['mean(x, na.rm = TRUE)', 'mean(x)', 'mean(NA)', 'sum(x) / 2'], 0, 'L’argument na.rm = TRUE retire les valeurs manquantes avant le calcul.'],
            ['Quel test t.test réalise-t-il par défaut pour deux groupes ?', ['Le test de Welch, sans supposer l’égalité des variances', 'Un test de Student à variances égales', 'Un test du khi-deux', 'Un test de normalité'], 0, 'Par défaut var.equal vaut FALSE : c’est le test de Welch.'],
            ['Que teste shapiro.test(x) ?', ['La normalité de la distribution de x', 'L’égalité de deux moyennes', 'L’indépendance de deux variables', 'La linéarité'], 0, 'H0 : la distribution est normale ; une petite p-value la rejette.'],
            ['Quelle formule ajuste une régression de y sur x ?', ['lm(y ~ x, data = d)', 'aov(x ~ y)', 'chisq.test(x, y)', 'hist(y ~ x)'], 0, 'lm ajuste un modèle linéaire dont la formule est y ~ x.'],
            ['Dans une sortie de summary(lm), la ligne de x indique Estimate = 1,991. Comment l’interpréter ?', ['y augmente en moyenne de 1,991 par unité de x', 'x vaut toujours 1,991', 'La p-value vaut 1,991', 'Le R² vaut 1,991'], 0, 'Le coefficient de x est la pente estimée.'],
            ['L’ordonnée à l’origine a une p-value de 0,77. Que peut-on dire ?', ['Elle n’est pas significativement différente de 0', 'Elle vaut exactement 0', 'Le modèle est invalide', 'La pente est nulle'], 0, 'p supérieure à 0,05 : on ne rejette pas l’hypothèse d’une ordonnée nulle, sans pour autant la prouver.'],
            ['La sortie indique « Residual standard error : 0,164 sur 4 degrés de liberté ». Combien de points a-t-on utilisés ?', ['4', '5', '6', '8'], 2, 'ddl = n − 2 pour une régression simple, donc n = 6.'],
            ['À quoi sert set.seed(123) ?', ['À rendre reproductibles les tirages aléatoires', 'À importer des données', 'À corriger les valeurs aberrantes', 'À tracer un graphique'], 0, 'Fixer la graine redonne la même suite de nombres pseudo-aléatoires.'],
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
