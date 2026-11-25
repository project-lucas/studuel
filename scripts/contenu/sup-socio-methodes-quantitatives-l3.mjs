// MÉTHODES QUANTITATIVES — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-methodes-quantitatives`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-methodes-quantitatives',
  nom: 'Méthodes quantitatives',

  titreMigration: 'MÉTHODES QUANTITATIVES L3 SOCIO — RÉGRESSION, ANALYSE DES CORRESPONDANCES, TRAITER UNE ENQUÊTE AVEC R (3 chapitres)',

  motif: `Contenu de la matière socio-methodes-quantitatives de la licence de sociologie,
troisième année (classe « L3 socio »).

Trois chapitres : la régression linéaire et logistique ; l’analyse des correspondances (AFC, ACM) ;
le traitement d’une enquête avec R. Chaque chapitre : une leçon rédigée au niveau L3, terminée
par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La régression',
          axe: 'Méthodes quantitatives — 3e année',
          lecon: {
            titre: 'Régression linéaire, régression logistique, odds ratio et « toutes choses égales par ailleurs »',
            cours: `Le tableau croisé et le khi-deux montrent qu’une **association** existe ; la **régression** mesure son **intensité**, contrôle l’effet d’autres variables et permet de **prédire**. Elle est l’outil central de la sociologie quantitative moderne.

## La régression linéaire simple
Elle modélise une variable quantitative **Y** (dépendante) en fonction d’une variable **X** : Y = a + b·X + e, où **a** est l’ordonnée à l’origine, **b** la pente et **e** le résidu. La méthode des **moindres carrés ordinaires** (MCO) choisit la droite qui minimise la somme des carrés des résidus. On a :
- b = cov(X, Y) / var(X) = Sxy / Sxx ;
- a = moyenne de Y − b × moyenne de X.

**Calcul pas à pas** (exemple fictif, 5 individus) : X = 1, 2, 3, 4, 5 et Y = 2, 4, 5, 4, 5. Moyennes : 3 et 4. Sxy = (−2)(−2) + (−1)(0) + (0)(1) + (1)(0) + (2)(1) = 6 ; Sxx = 4 + 1 + 0 + 1 + 4 = 10. Donc b = 0,6 et a = 4 − 0,6 × 3 = 2,2. La droite est Y = 2,2 + 0,6·X : une unité de X en plus s’accompagne en moyenne de 0,6 unité de Y en plus.

## Le coefficient de détermination
Le **R²** est la part de la variance de Y expliquée par le modèle : R² = variance expliquée / variance totale, compris entre 0 et 1. Ici, variance totale (somme des carrés) = 6 ; expliquée = b² × Sxx = 0,36 × 10 = 3,6 ; donc R² = 0,6. En régression simple, R² est le carré du coefficient de corrélation de Pearson (r ≈ 0,77).

## La régression multiple
Y = a + b1·X1 + b2·X2 + … + e. Chaque coefficient s’interprète **toutes choses égales par ailleurs** : l’effet de X1 quand les autres variables du modèle sont maintenues constantes. C’est ainsi qu’on distingue, par exemple, l’effet du diplôme de celui de l’âge sur le salaire. On surveille :
- la **multicolinéarité** (variables explicatives très corrélées entre elles) ;
- le **R² ajusté**, qui pénalise le nombre de variables ;
- les **valeurs aberrantes** et les **résidus**.

Les variables qualitatives entrent par des **indicatrices** (0/1) avec une **modalité de référence** : le coefficient exprime l’écart à cette référence.

## Significativité
Le test sur un coefficient confronte l’hypothèse « b = 0 » à l’alternative. La **p-value** donne la probabilité d’observer un coefficient au moins aussi éloigné de 0 si l’hypothèse était vraie ; sous 0,05, on parle de coefficient significatif. L’**intervalle de confiance** à 95 % donne une plage de valeurs plausibles. Une association significative n’est pas une **causalité** : pour conclure, il faut une argumentation théorique et l’absence de variable omise.

## La régression logistique
Quand Y est **binaire** (chômeur ou non, diplômé ou non), on modélise la **probabilité p** par la **cote** (odds) p / (1 − p) et son logarithme : ln[p / (1 − p)] = a + b1·X1 + … Le coefficient b s’interprète via **exp(b)**, l’**odds ratio** (OR) : OR > 1 augmente la cote, OR < 1 la diminue, OR = 1 n’indique aucun effet.

**Calcul.** Exemple fictif : 10 hommes sur 100 sont au chômage (cote 10/90 ≈ 0,111) et 15 femmes sur 100 (cote 15/85 ≈ 0,176). OR = (15 × 90) / (85 × 10) = 1350 / 850 ≈ 1,59, soit un coefficient b = ln(1,59) ≈ 0,46. Les femmes ont une cote de chômage environ 1,6 fois supérieure : attention, ce n’est pas une probabilité 1,6 fois supérieure (15 % contre 10 % donne un rapport de 1,5).

!> L’erreur classique : lire un odds ratio comme un rapport de probabilités. Les deux sont proches seulement quand l’événement est rare.

## Les limites
| Limite | Conséquence |
|---|---|
| Variable omise | Biais de l’effet estimé |
| Relation non linéaire | Modèle mal ajusté (envisager un terme quadratique) |
| Échantillon non représentatif | Résultats non généralisables |
| Corrélation ≠ causalité | Interprétation causale à justifier |

## Cas pratique
*Exemple fictif.* Un modèle linéaire du revenu mensuel (en euros) donne : constante 900, années d’études 85, femme (référence : homme) −250.

*Analyse.* Chaque année d’études supplémentaire est associée à 85 euros de plus, toutes choses égales par ailleurs ; à études égales, les femmes gagnent en moyenne 250 euros de moins que les hommes. Pour 12 années d’études et un homme : 900 + 85 × 12 = 1 920 euros.

*Conclusion.* Le coefficient de la variable « femme » est un écart résiduel, qui ne dit rien des causes (temps partiel, secteur, discrimination) sans analyse complémentaire.`,
          },
          questions: [
            ['Que minimise la méthode des moindres carrés ordinaires ?', ['La somme des carrés des résidus', 'La somme des résidus', 'La valeur de la constante', 'Le nombre de variables'], 0, 'La droite retenue est celle qui rend minimale la somme des écarts au carré entre valeurs observées et ajustées.'],
            ['Dans la régression simple, comment calcule-t-on la pente b ?', ['Covariance de X et Y divisée par la variance de X', 'Variance de Y divisée par la covariance', 'Moyenne de Y moins moyenne de X', 'Somme de X divisée par n'], 0, 'b = Sxy / Sxx.'],
            ['Avec X = 1, 2, 3, 4, 5 et Y = 2, 4, 5, 4, 5 (exemple fictif), quelle est la pente ?', ['0,6', '0,4', '1,0', '2,2'], 0, 'Sxy = 6 et Sxx = 10, donc b = 0,6.'],
            ['Dans le même exemple, quelle est l’ordonnée à l’origine ?', ['2,2', '0,6', '4', '3'], 0, 'a = 4 − 0,6 × 3 = 2,2.'],
            ['Que mesure le R² ?', ['La part de la variance de Y expliquée par le modèle', 'La probabilité que le modèle soit vrai', 'Le nombre de variables significatives', 'La pente de la droite'], 0, 'Il varie de 0 à 1.'],
            ['Que signifie « toutes choses égales par ailleurs » dans une régression multiple ?', ['L’effet d’une variable les autres étant maintenues constantes', 'Que toutes les variables ont le même effet', 'Que les résidus sont nuls', 'Que l’échantillon est homogène'], 0, 'Le coefficient isole l’effet d’une variable en contrôlant les autres du modèle.'],
            ['Quel problème pose une forte corrélation entre variables explicatives ?', ['La multicolinéarité', 'L’hétéroscédasticité', 'La saturation', 'L’autocorrélation temporelle'], 0, 'Elle rend les coefficients instables et difficiles à interpréter.'],
            ['Quelle régression utilise-t-on pour une variable dépendante binaire ?', ['La régression logistique', 'La régression linéaire simple', 'L’analyse factorielle des correspondances', 'Le test de Student'], 0, 'Elle modélise la cote de l’événement par un logarithme.'],
            ['Dans l’exemple fictif de chômage (10 % d’hommes, 15 % de femmes), quel est l’odds ratio femmes/hommes ?', ['Environ 1,59', 'Exactement 1,50', 'Environ 0,63', 'Environ 5'], 0, '(15 × 90) / (85 × 10) = 1350 / 850 ≈ 1,59.'],
            ['Un odds ratio de 1 signifie…', ['Qu’il n’y a pas d’effet', 'Que l’événement est certain', 'Que la probabilité vaut 1', 'Que le modèle est parfait'], 0, 'La cote est la même dans les deux groupes.'],
            ['Une association significative prouve toujours une relation causale.', ['Vrai', 'Faux'], 1, 'Une association significative n’est pas une causalité : variables omises et sens de la relation restent à discuter.'],
            ['Un modèle fictif donne 900 + 85 × études − 250 × femme. Quel revenu prédit-il pour une femme avec 10 années d’études ?', ['1 500 euros', '1 750 euros', '1 650 euros', '1 150 euros'], 0, '900 + 850 − 250 = 1 500 euros.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’analyse des correspondances',
          axe: 'Méthodes quantitatives — 3e année',
          lecon: {
            titre: 'AFC et ACM : lire un nuage de points, contributions, inertie',
            cours: `L’**analyse des correspondances** est une famille de méthodes **géométriques** d’analyse des données, développée en France autour de **Jean-Paul Benzécri** (années 1960-1970, *L’Analyse des données*, 1973). Elle a une place majeure en sociologie : **Pierre Bourdieu** l’a popularisée avec *La Distinction* (1979), et **Brigitte Le Roux** et **Henry Rouanet** en ont fait un outil de référence (*Multiple Correspondence Analysis*, 2010). Le principe : résumer un grand nombre de variables en **quelques axes** pour visualiser des **structures**.

## Deux méthodes principales
| Méthode | Données | Objet |
|---|---|---|
| **AFC** (analyse factorielle des correspondances) | Un tableau croisé de deux variables qualitatives | Relations entre modalités de lignes et de colonnes |
| **ACM** (analyse des correspondances multiples) | Plusieurs variables qualitatives | Relations entre individus et entre modalités |

À ne pas confondre avec l’**ACP** (analyse en composantes principales), qui traite des variables **quantitatives**.

## L’AFC
Elle part d’un **tableau de contingence**. On calcule les **profils-lignes** et **profils-colonnes** (fréquences conditionnelles) et on mesure les écarts avec la **distance du khi-deux**. L’AFC décompose l’écart global à l’indépendance : l’**inertie totale** est égale à φ² = khi-deux / n. On cherche des **axes factoriels** successifs, orthogonaux, qui restituent le plus d’inertie.

## L’ACM
Chaque variable est découpée en **modalités** (K modalités au total pour Q variables). Chaque individu est un point dans un nuage, chaque modalité aussi. Deux modalités sont proches si elles sont choisies par les **mêmes individus**. Éléments à connaître :
- l’**inertie totale** de l’ACM vaut **K/Q − 1** ;
- le nombre d’axes possibles est **K − Q** ;
- l’**inertie d’un axe** est sa **valeur propre** λ, et son **taux d’inertie** est λ / inertie totale ;
- la **contribution moyenne** d’une modalité à un axe vaut **100/K** (en %).

**Calcul.** Exemple fictif : 4 variables (Q = 4) et 12 modalités (K = 12). Inertie totale = 12/4 − 1 = 2. Si λ1 = 0,40, le taux d’inertie du 1er axe est 0,40 / 2 = 20 %. Contribution moyenne = 100 / 12 ≈ 8,3 % : seules les modalités dépassant ce seuil interprètent l’axe.

## Lire un plan factoriel
1. **Choisir les axes** à retenir (chute des valeurs propres, éboulis).
2. **Repérer les contributions** supérieures à la moyenne : elles définissent le sens de l’axe.
3. **Vérifier la qualité de représentation** (cos²) : une modalité proche du centre ou mal représentée ne s’interprète pas.
4. **Interpréter** les oppositions le long de l’axe, sans lire de causalité.
5. **Projeter des variables supplémentaires** (âge, diplôme, sexe) qui n’ont pas construit les axes, pour voir comment elles se placent.

Un nuage en forme de fer à cheval (**effet Guttman**) signale souvent un seul facteur dominant.

!> L’erreur classique : interpréter la distance entre deux modalités d’une même variable ou lire une flèche causale. Un plan factoriel décrit des proximités, pas des causes.

## Apports et limites
| Apport | Limite |
|---|---|
| Vision synthétique et visuelle | Résultats sensibles au choix des variables actives |
| Aucune hypothèse de modèle | Pas de test de causalité |
| Adaptée aux variables qualitatives | Interprétation exigeante |

Une **classification ascendante hiérarchique** (CAH) suit souvent l’ACM pour regrouper les individus en **classes**.

## Cas pratique
*Exemple fictif.* Une ACM sur quatre pratiques culturelles montre sur l’axe 1 (taux d’inertie 22 %) : à droite, « théâtre », « musées », « lecture quotidienne » ; à gauche, « télévision plus de 3 heures », « aucune sortie ». La variable supplémentaire « diplôme » place « bac + 5 » à droite et « sans diplôme » à gauche.

*Analyse.* L’axe 1 oppose un pôle de pratiques cultivées à un pôle de consommation domestique. Le diplôme, variable supplémentaire, structure cette opposition.

*Conclusion.* L’axe est un axe de volume de capital culturel, hypothèse à confronter à la théorie, non à lire comme une cause.`,
          },
          questions: [
            ['Quel statisticien français est le fondateur de l’analyse des données ?', ['Jean-Paul Benzécri', 'Raymond Boudon', 'Émile Durkheim', 'Michel Crozier'], 0, 'Il publie L’Analyse des données en 1973.'],
            ['Quelle méthode traite un tableau croisé de deux variables qualitatives ?', ['L’AFC', 'L’ACP', 'La régression linéaire', 'Le test de Student'], 0, 'L’analyse factorielle des correspondances part du tableau de contingence.'],
            ['Quelle méthode traite plusieurs variables qualitatives à la fois ?', ['L’ACM', 'L’AFC seule', 'Le khi-deux', 'La moyenne mobile'], 0, 'L’analyse des correspondances multiples traite Q variables qualitatives.'],
            ['Quelle distance utilise l’AFC pour comparer des profils ?', ['La distance du khi-deux', 'La distance de Manhattan', 'La distance de Hamming', 'La distance euclidienne simple sur les effectifs bruts'], 0, 'Elle pondère les écarts selon les marges du tableau.'],
            ['Quelle est l’inertie totale d’une ACM avec K modalités et Q variables ?', ['K/Q − 1', 'K × Q', 'K − Q', 'Q/K + 1'], 0, 'C’est une propriété de l’ACM.'],
            ['Avec Q = 4 et K = 12, combien vaut l’inertie totale ?', ['2', '3', '8', '4'], 0, '12/4 − 1 = 2.'],
            ['Avec une inertie totale de 2 et λ1 = 0,40, quel est le taux d’inertie du premier axe ?', ['20 %', '40 %', '80 %', '5 %'], 0, '0,40 / 2 = 0,20.'],
            ['Quelle est la contribution moyenne d’une modalité à un axe, pour K modalités ?', ['100/K en %', 'K/100 en %', '1/Q', '100 × Q'], 0, 'Seules les modalités qui dépassent ce seuil sont retenues pour interpréter l’axe.'],
            ['Quel auteur a popularisé l’ACM en sociologie avec La Distinction (1979) ?', ['Pierre Bourdieu', 'Max Weber', 'Auguste Comte', 'Raymond Boudon'], 0, 'Bourdieu y construit l’espace des styles de vie.'],
            ['Une variable supplémentaire contribue à la construction des axes.', ['Vrai', 'Faux'], 1, 'Elle est projetée a posteriori, sans influencer les axes.'],
            ['Que révèle souvent un nuage en fer à cheval (effet Guttman) ?', ['Un facteur dominant unique', 'Une erreur de saisie', 'Une absence de structure', 'Une causalité'], 0, 'L’effet résulte d’un seul gradient dominant.'],
            ['Dans un plan factoriel, que peut-on conclure de la proximité entre deux modalités ?', ['Qu’elles sont choisies par des individus semblables', 'Que l’une cause l’autre', 'Que leur effectif est identique', 'Que le khi-deux est nul'], 0, 'La proximité traduit une association, jamais une causalité.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Traiter une enquête avec R',
          axe: 'Méthodes quantitatives — 3e année',
          lecon: {
            titre: 'Importer, nettoyer, décrire, tester, modéliser : un script reproductible',
            cours: `**R** est un langage et un environnement libres et gratuits de **statistique**, très utilisés en sciences sociales (avec l’interface **RStudio**). Son avantage décisif : un **script** enregistre toutes les opérations, d’où une analyse **reproductible**, vérifiable et corrigeable.

## 1. Importer les données
Les enquêtes arrivent en fichiers texte (CSV), en tableur ou en formats de logiciels statistiques. En France, le CSV utilise souvent le **point-virgule** et la **virgule décimale** : on emploie read.csv2() (read.csv() convient au format à virgule séparatrice et point décimal). Un jeu de données devient un **data.frame** : une ligne par individu, une colonne par variable.

## 2. Inspecter et nettoyer
| Commande | Rôle |
|---|---|
| str(d) | Structure : types de variables |
| summary(d) | Résumé : min, quartiles, moyenne, effectifs |
| table(x) | Effectifs d’une variable qualitative |
| prop.table(table(x)) | Fréquences relatives |
| is.na(x) | Repérer les valeurs manquantes |
| factor(x) | Convertir en variable qualitative |
| relevel(f, ref = "…") | Choisir la modalité de référence |

Le nettoyage consiste à recoder les modalités, traiter les **valeurs manquantes** (NA), vérifier les valeurs aberrantes et documenter chaque choix. **Ne jamais écraser le fichier brut.**

## 3. Décrire
Avec le package **ggplot2** (famille **tidyverse**), on construit histogrammes, diagrammes en barres et boîtes à moustaches. Pour une variable quantitative : mean(x), median(x), sd(x), quantile(x). Les **pondérations** de l’enquête (variable de poids) doivent être appliquées lorsque l’échantillon n’est pas représentatif tel quel.

## 4. Tester
- table(x, y) puis **chisq.test(table(x, y))** : le test du khi-deux d’indépendance ; il renvoie la statistique, les degrés de liberté et la p-value. Vérifier que les **effectifs théoriques** valent au moins 5.
- **t.test(y ~ groupe)** : comparer deux moyennes.
- **cor.test(x, y)** : corrélation de Pearson.

## 5. Modéliser
- **lm(y ~ x1 + x2, data = d)** : régression linéaire ; summary() donne coefficients, erreurs standards, p-values et R².
- **glm(y ~ x1 + x2, family = binomial, data = d)** : régression logistique ; les odds ratios s’obtiennent par **exp(coef(modèle))**.

## 6. Analyse des correspondances
Le package **FactoMineR** fournit MCA() pour l’ACM, et **factoextra** pour les graphiques.

## 7. Bonnes pratiques
1. Travailler dans un **script** commenté, jamais « à la main ».
2. Garder le **fichier brut intact** et sauvegarder les versions nettoyées.
3. Noter la **version de R** et des packages.
4. **Relire** les résultats : un coefficient aberrant signale souvent une erreur de codage.
5. Citer les **sources** de l’enquête et ses limites.

!> L’erreur classique : lancer un modèle sans avoir vérifié le codage des variables. Une variable codée 1, 2, 3 que R lit comme un nombre sera traitée comme quantitative alors qu’elle est qualitative.

## Cas pratique
*Exemple fictif.* Un modèle logistique de l’accès à l’emploi stable donne : constante −0,50 ; femme (réf. homme) −0,22 ; bac + 3 ou plus (réf. sans bac) +0,47 ; âge −0,02.

*Analyse.* exp(0,47) ≈ 1,60 : à autres caractéristiques égales, la cote d’emploi stable des diplômés du supérieur est environ 1,6 fois celle des sans-bac. exp(−0,22) ≈ 0,80 : la cote des femmes est environ 20 % plus faible que celle des hommes. exp(−0,02) ≈ 0,98 : chaque année d’âge diminue la cote d’environ 2 %.

*Conclusion.* On lit des écarts de cote, toutes choses égales par ailleurs, sans conclure à la causalité.`,
          },
          questions: [
            ['Quel est l’avantage principal d’un script R ?', ['Il rend l’analyse reproductible', 'Il remplace l’enquête', 'Il corrige automatiquement les erreurs de codage', 'Il évite d’avoir des données'], 0, 'Chaque opération est enregistrée, relue et rejouée.'],
            ['Quelle fonction lit un CSV français (point-virgule, virgule décimale) ?', ['read.csv2()', 'read.table() sans options', 'print()', 'head()'], 0, 'read.csv2() est prévue pour ces conventions.'],
            ['Que renvoie la fonction table(x) ?', ['Les effectifs de chaque modalité de x', 'La moyenne de x', 'Un graphique', 'Le khi-deux de x'], 0, 'Elle compte les occurrences de chaque modalité.'],
            ['Quelle fonction réalise le test du khi-deux d’indépendance ?', ['chisq.test()', 'lm()', 'cor()', 'median()'], 0, 'Elle s’applique à un tableau croisé.'],
            ['Quelle fonction ajuste une régression linéaire ?', ['lm()', 'glm() avec family = binomial', 'table()', 'plot()'], 0, 'lm() ajuste par moindres carrés.'],
            ['Quelle fonction, avec family = binomial, ajuste une régression logistique ?', ['glm()', 'lm()', 'mean()', 'str()'], 0, 'glm() généralise la régression à des variables binaires.'],
            ['Comment obtient-on les odds ratios depuis un modèle logistique nommé m ?', ['exp(coef(m))', 'sqrt(coef(m))', 'log(coef(m))', 'sum(coef(m))'], 0, 'L’odds ratio est l’exponentielle du coefficient.'],
            ['Que valent environ les odds ratios pour un coefficient de 0,47 ?', ['1,60', '0,47', '0,63', '4,7'], 0, 'exp(0,47) ≈ 1,60.'],
            ['Quel package est utilisé pour l’ACM ?', ['FactoMineR', 'ggplot2 seul', 'stats4', 'utils'], 0, 'FactoMineR fournit notamment MCA().'],
            ['Le fichier brut d’une enquête doit être écrasé après nettoyage.', ['Vrai', 'Faux'], 1, 'On le garde intact et on sauvegarde les versions nettoyées.'],
            ['Que faire avant d’appliquer un test du khi-deux ?', ['Vérifier que les effectifs théoriques sont d’au moins 5', 'Supprimer toutes les valeurs manquantes sans contrôle', 'Convertir le tableau en graphique', 'Normaliser les variables'], 0, 'Sous ce seuil, l’approximation du test est mal assurée.'],
            ['Une variable de niveau d’études codée 1, 2, 3 est lue par R comme un nombre. Quelle précaution prendre ?', ['La convertir avec factor()', 'La supprimer', 'La laisser telle quelle', 'La centrer-réduire'], 0, 'Sinon le modèle la traite comme quantitative, ce qui est un contresens.'],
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
