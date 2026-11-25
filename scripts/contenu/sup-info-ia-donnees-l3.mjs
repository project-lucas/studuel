// INTELLIGENCE ARTIFICIELLE ET SCIENCE DES DONNÉES — L3 INFO (licence d’informatique, 3e année).
// Matière `info-ia-donnees`, classe « L3 info ». Les six titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-ia-donnees',
  nom: 'Intelligence artificielle et science des données',

  titreMigration: 'IA ET SCIENCE DES DONNÉES L3 INFO — SUPERVISÉ, ARBRES, RÉSEAUX, CLUSTERING, ÉVALUATION, ÉTHIQUE (6 chapitres)',

  motif: `Contenu de la matière info-ia-donnees de la licence d’informatique,
troisième année (classe « L3 info »).

Six chapitres : l’apprentissage supervisé ; les arbres de décision et les forêts aléatoires ;
les réseaux de neurones ; le clustering ; l’évaluation d’un modèle et le surapprentissage ;
l’éthique et les biais des données. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’apprentissage supervisé : régression et classification',
          axe: 'IA et science des données — 3e année',
          lecon: {
            titre: 'Apprendre une fonction à partir d’exemples étiquetés',
            cours: `Dans l’**apprentissage supervisé**, on dispose d’exemples **étiquetés** (x, y) : x est un vecteur de **caractéristiques** (surface d’un logement, pixels d’une image), y la **cible** (le prix, la classe de l’image). On cherche une fonction f telle que f(x) soit proche de y, y compris pour des x jamais vus. On distingue :
- la **régression**, où y est un nombre réel (prix, température) ;
- la **classification**, où y appartient à un ensemble fini de classes (spam ou non, chiffre de 0 à 9).

## Découper les données
On ne mesure pas la qualité d’un modèle sur les données qui ont servi à l’entraîner. On sépare l’**ensemble d’entraînement** (ajustement des paramètres), l’**ensemble de validation** (choix des réglages, ou hyperparamètres) et l’**ensemble de test**, mis de côté jusqu’à l’évaluation finale et jamais utilisé pour décider.

## Régression linéaire
Le modèle est ŷ = w ⋅ x + b : une combinaison linéaire des caractéristiques, de **poids** w et de **biais** b. On mesure l’écart par la **perte quadratique** et sa moyenne, l’**erreur quadratique moyenne** (MSE) : MSE = (1/n) Σ (ŷᵢ − yᵢ)². Deux manières de minimiser :
- la solution **analytique** (équations normales) : w = (XᵀX)⁻¹ Xᵀ y, où X contient les exemples en lignes ; pour une seule caractéristique, la pente est **cov(x, y) / var(x)** et l’ordonnée à l’origine b = ȳ − pente × x̄ ;
- la **descente de gradient** : on part d’un w quelconque et l’on répète **w ← w − η × ∂L/∂w**, où η est le **taux d’apprentissage**. Trop petit, la convergence est lente ; trop grand, la perte oscille ou diverge. Pour la MSE, la perte est convexe : le minimum est unique et la descente y conduit.

Le coefficient de détermination **R²** compare l’erreur du modèle à celle d’un modèle constant ȳ : proche de 1, le modèle explique bien les données.

## Classification
- **Régression logistique** : malgré son nom, elle sert à **classer**. Elle calcule z = w ⋅ x + b, puis une probabilité par la **sigmoïde** σ(z) = 1 / (1 + e puissance −z), qui prend ses valeurs entre 0 et 1, avec σ(0) = 0,5. On classe en 1 si la probabilité dépasse un seuil, souvent 0,5, c’est-à-dire si z > 0. On l’entraîne en minimisant l’**entropie croisée** (log-perte) plutôt que la MSE.
- **k plus proches voisins** (k-NN) : on classe un point dans la classe majoritaire parmi ses k voisins les plus proches (distance euclidienne en général). Il n’y a pas d’entraînement, mais la prédiction est coûteuse et sensible à l’échelle des caractéristiques, qu’on **normalise** donc.
- Les **arbres**, **réseaux de neurones** et autres modèles font l’objet des chapitres suivants.

## Vocabulaire
Un modèle **paramétrique** a un nombre fixé de paramètres (régression linéaire) ; un modèle **non paramétrique** garde les données (k-NN). La **fonction de perte** quantifie l’erreur pour un exemple ; le **risque empirique** est sa moyenne sur l’entraînement ; le but réel est le **risque** sur des données nouvelles, c’est-à-dire la **généralisation**.

> Apprendre, ce n’est pas retenir les exemples : c’est prédire correctement ceux qu’on n’a jamais vus.

!> L’erreur classique : juger un modèle sur ses données d’entraînement. Une erreur nulle à l’entraînement peut cacher un modèle qui a simplement mémorisé le bruit.

## Cas pratique
*Situation.* Quatre points (x, y) : (1, 2), (2, 3), (3, 5), (4, 6). Ajuster une droite par les moindres carrés, prédire en x = 5 et calculer la MSE.

*Analyse.* x̄ = 2,5 et ȳ = 4. Somme des produits des écarts : (−1,5)(−2) + (−0,5)(−1) + (0,5)(1) + (1,5)(2) = 3 + 0,5 + 0,5 + 3 = 7. Somme des carrés des écarts en x : 2,25 + 0,25 + 0,25 + 2,25 = 5. Pente = 7 / 5 = 1,4 et ordonnée à l’origine = 4 − 1,4 × 2,5 = 0,5. La droite est ŷ = 1,4 x + 0,5. Prédiction en 5 : 1,4 × 5 + 0,5 = 7,5. Les prédictions aux quatre points sont 1,9 ; 3,3 ; 4,7 ; 6,1, soit des erreurs de 0,1 ; −0,3 ; 0,3 ; −0,1. La somme de leurs carrés vaut 0,01 + 0,09 + 0,09 + 0,01 = 0,20.

*Conclusion.* MSE = 0,20 / 4 = 0,05. La droite ŷ = 1,4 x + 0,5 prédit 7,5 en x = 5. Les erreurs ont une somme nulle, propriété des moindres carrés avec ordonnée à l’origine.`,
          },
          questions: [
            ['Quelle est la différence entre régression et classification ?', ['La régression prédit un nombre réel, la classification une catégorie', 'La régression prédit une catégorie, la classification un nombre', 'Les deux prédisent des catégories', 'Il n’y en a aucune'], 0, 'Seul le type de la cible change : continue pour la régression, discrète pour la classification.'],
            ['Dans le cas pratique, quelle est la pente de la droite de régression ?', ['1,2', '1,4', '1,5', '2,0'], 1, 'Pente = cov(x, y) / var(x) = 7 / 5 = 1,4.'],
            ['Dans le cas pratique, quelle est l’ordonnée à l’origine ?', ['0', '0,5', '1', '1,4'], 1, 'b = ȳ − pente × x̄ = 4 − 1,4 × 2,5 = 0,5.'],
            ['Dans le cas pratique, quelle est la prédiction en x = 5 ?', ['7', '7,5', '8', '8,5'], 1, '1,4 × 5 + 0,5 = 7,5.'],
            ['Dans le cas pratique, quelle est la MSE sur les quatre points ?', ['0,05', '0,2', '0,5', '1,4'], 0, 'La somme des carrés des erreurs vaut 0,20 ; divisée par 4, elle donne 0,05.'],
            ['On minimise la MSE par descente de gradient avec ŷ = w x, w = 0, η = 0,1 et les points (1, 2) et (2, 4). Que vaut w après une étape ?', ['0,5', '1', '2', '10'], 1, 'Le gradient vaut (2 / 2) × [(0 − 2) × 1 + (0 − 4) × 2] = −10, donc w = 0 − 0,1 × (−10) = 1.'],
            ['Que risque-t-il de se passer avec un taux d’apprentissage trop grand ?', ['La convergence est plus lente', 'La perte peut osciller ou diverger', 'Le modèle devient exact', 'Le gradient s’annule'], 1, 'Chaque pas dépasse le minimum et peut l’éloigner davantage.'],
            ['Que vaut σ(0) pour la sigmoïde σ(z) = 1 / (1 + e puissance −z) ?', ['0', '0,5', '1', 'Elle n’est pas définie'], 1, 'e puissance 0 vaut 1, donc σ(0) = 1 / 2.'],
            ['À quoi sert la régression logistique ?', ['À prédire une valeur continue', 'À classer, en estimant une probabilité d’appartenance à une classe', 'À regrouper des données sans étiquettes', 'À réduire le nombre de dimensions'], 1, 'Malgré son nom, c’est un modèle de classification.'],
            ['Avec k = 3, les trois voisins les plus proches d’un point sont de classes A, B, A. Quelle classe prédit k-NN ?', ['A', 'B', 'Indéterminée', 'Aucune des deux'], 0, 'La classe majoritaire parmi les voisins est A (deux voisins sur trois).'],
            ['À quoi sert l’ensemble de test ?', ['À ajuster les poids', 'À choisir les hyperparamètres', 'À estimer la performance finale sur des données jamais vues', 'À augmenter le nombre de données d’entraînement'], 2, 'Il doit rester intact jusqu’à l’évaluation finale pour fournir une estimation honnête.'],
            ['Un modèle dont l’erreur est nulle sur l’entraînement généralise forcément bien.', ['Vrai', 'Faux'], 1, 'Il peut avoir mémorisé le bruit : c’est le surapprentissage, vérifié seulement sur des données nouvelles.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les arbres de décision et les forêts aléatoires',
          axe: 'IA et science des données — 3e année',
          lecon: {
            titre: 'Découper l’espace des données, puis combiner des arbres',
            cours: `Un **arbre de décision** est un ensemble de questions emboîtées. Chaque **nœud interne** teste une caractéristique (« âge ≤ 30 ? », « couleur = rouge ? »), chaque **branche** correspond à une réponse, chaque **feuille** donne une prédiction : une classe (arbre de classification) ou une valeur moyenne (arbre de régression). Les arbres se lisent facilement, traitent aussi bien les variables numériques que catégorielles, et n’exigent **aucune normalisation** des variables.

## Construction gloutonne
On construit l’arbre **récursivement** : à chaque nœud, on choisit la question qui sépare au mieux les exemples, puis on recommence sur chaque sous-ensemble, jusqu’à un critère d’arrêt (nœud pur, profondeur maximale, effectif minimal). Le choix est **glouton** : il optimise chaque étape sans garantie d’optimum global. Les algorithmes classiques sont ID3 et C4.5 (entropie) et CART (indice de Gini, arbres binaires).

## Mesurer l’impureté
Pour un nœud dont la proportion de la classe i est pᵢ :
| Mesure | Formule | Nœud pur | Mélange 50/50 (2 classes) |
| Entropie | H = −Σ pᵢ log₂ pᵢ | 0 | 1 bit |
| Indice de Gini | G = 1 − Σ pᵢ² | 0 | 0,5 |

Le **gain d’information** d’une découpe est l’entropie du nœud père moins la moyenne, pondérée par les effectifs, des entropies des fils. On retient la découpe de **gain maximal** (de façon équivalente, celle qui réduit le plus l’impureté).

## Surapprentissage et élagage
Un arbre développé jusqu’à des feuilles pures peut **mémoriser** le jeu d’entraînement : il épouse le bruit, sa variance est élevée et un léger changement des données peut changer tout l’arbre. On limite alors la complexité :
- **pré-élagage** : profondeur maximale, nombre minimal d’exemples par feuille ou par découpe ;
- **post-élagage** : on construit l’arbre complet puis on supprime les branches qui n’améliorent pas la validation.

## Les forêts aléatoires
Proposées par Leo Breiman (2001), elles combinent de nombreux arbres pour réduire la variance :
1. **Bagging** (bootstrap aggregating) : chaque arbre est entraîné sur un **échantillon bootstrap**, tiré avec remise et de même taille que le jeu d’origine. Un tel échantillon contient en moyenne environ **63 %** des exemples distincts ; les 37 % restants sont **hors échantillon** (out-of-bag) et fournissent une estimation d’erreur gratuite.
2. **Sous-ensemble aléatoire de caractéristiques** : à chaque nœud, seul un échantillon de caractéristiques est examiné (environ la racine carrée du nombre total, pour la classification), ce qui **décorrèle** les arbres.
3. **Agrégation** : vote majoritaire (classification) ou moyenne (régression).

La forêt est plus précise et plus stable qu’un arbre seul et fournit une **importance des variables**, mais elle est moins lisible. Le **gradient boosting**, autre méthode d’ensemble, construit les arbres un par un pour corriger les erreurs des précédents.

> Un arbre seul est lisible mais instable ; mille arbres décorrélés sont stables mais opaques. Le choix dépend de ce qu’on privilégie : l’explication ou la précision.

!> L’erreur classique : laisser un arbre grandir jusqu’à des feuilles pures et le croire parfait. Une erreur d’entraînement nulle est le plus souvent un symptôme de surapprentissage.

## Cas pratique
*Situation.* Un nœud contient 10 exemples : 6 de la classe « oui » et 4 de la classe « non ». Une découpe sur la caractéristique A donne deux fils : le fils gauche contient 5 exemples (4 oui, 1 non), le fils droit 5 exemples (2 oui, 3 non). Calculer l’entropie du père, le gain d’information et l’indice de Gini du père et des fils.

*Analyse.* Entropie du père : H = −0,6 log₂ 0,6 − 0,4 log₂ 0,4 ≈ 0,6 × 0,737 + 0,4 × 1,322 ≈ 0,971. Fils gauche (0,8 ; 0,2) : H ≈ 0,8 × 0,322 + 0,2 × 2,322 ≈ 0,722. Fils droit (0,4 ; 0,6) : H ≈ 0,971. Moyenne pondérée : 0,5 × 0,722 + 0,5 × 0,971 ≈ 0,846. Gain ≈ 0,971 − 0,846 ≈ 0,12. Gini du père : 1 − (0,36 + 0,16) = 0,48 ; du fils gauche : 1 − (0,64 + 0,04) = 0,32 ; du fils droit : 1 − (0,16 + 0,36) = 0,48 ; moyenne pondérée : 0,40.

*Conclusion.* La découpe réduit l’impureté : l’entropie passe de 0,971 à 0,846 environ (gain 0,12) et le Gini de 0,48 à 0,40. On la compare aux découpes sur les autres caractéristiques et l’on retient celle qui apporte le plus.`,
          },
          questions: [
            ['Quelle est l’entropie d’un nœud contenant 50 % de chaque classe ?', ['0', '0,5', '1 bit', '2 bits'], 2, 'H = −0,5 log₂ 0,5 − 0,5 log₂ 0,5 = 0,5 + 0,5 = 1.'],
            ['Quelle est l’entropie d’un nœud pur (une seule classe) ?', ['0', '0,5', '1', 'Elle n’est pas définie'], 0, 'p = 1 donne −1 × log₂ 1 = 0 : aucune incertitude.'],
            ['Quel est l’indice de Gini d’un nœud 50/50 à deux classes ?', ['0', '0,25', '0,5', '1'], 2, 'G = 1 − (0,25 + 0,25) = 0,5.'],
            ['Dans le cas pratique, quelle est l’entropie du père (6 oui, 4 non) ?', ['Environ 0,50', 'Environ 0,72', 'Environ 0,97', 'Environ 1,32'], 2, 'H = 0,6 × 0,737 + 0,4 × 1,322 ≈ 0,971.'],
            ['Dans le cas pratique, quel est le gain d’information de la découpe sur A ?', ['Environ 0,12', 'Environ 0,25', 'Environ 0,85', 'Environ 0,97'], 0, 'Le gain vaut 0,971 − 0,846 ≈ 0,12.'],
            ['Dans le cas pratique, quel est l’indice de Gini du père ?', ['0,24', '0,48', '0,60', '0,97'], 1, 'G = 1 − (0,6² + 0,4²) = 1 − 0,52 = 0,48.'],
            ['Quelle découpe un algorithme de type ID3 retient-il à chaque nœud ?', ['Celle qui maximise le gain d’information', 'Celle qui minimise le gain d’information', 'La première rencontrée', 'Une découpe tirée au hasard'], 0, 'Une découpe de gain maximal réduit le plus l’incertitude sur la classe.'],
            ['Comment limiter le surapprentissage d’un arbre de décision ?', ['En augmentant sans limite sa profondeur', 'En fixant une profondeur maximale ou en élaguant', 'En supprimant l’ensemble de test', 'En doublant les caractéristiques'], 1, 'Un arbre moins complexe généralise mieux.'],
            ['Que combine une forêt aléatoire ?', ['Un seul arbre très profond', 'Un grand nombre d’arbres entraînés sur des échantillons bootstrap et des caractéristiques tirées au hasard', 'Des arbres entraînés sans données', 'Un arbre et un réseau de neurones'], 1, 'Le bagging et le tirage aléatoire de caractéristiques décorrèlent les arbres ; leurs prédictions sont agrégées.'],
            ['Qu’est-ce qu’un échantillon bootstrap ?', ['Un tirage sans remise de la moitié des données', 'Un tirage avec remise de même taille que le jeu d’origine', 'Une copie exacte du jeu d’origine', 'Un tirage de caractéristiques'], 1, 'Certains exemples sont répétés, d’autres absents ; environ 37 % sont hors échantillon.'],
            ['Quel est le rôle des exemples hors échantillon (out-of-bag) ?', ['Ils sont supprimés', 'Ils servent à estimer l’erreur sans ensemble de validation séparé', 'Ils servent à entraîner l’arbre suivant uniquement', 'Ils augmentent la profondeur'], 1, 'Chaque exemple est testé sur les arbres qui ne l’ont pas vu à l’entraînement.'],
            ['Un arbre de décision exige que les variables numériques soient normalisées.', ['Vrai', 'Faux'], 1, 'Les tests portent sur des seuils d’une variable à la fois : l’échelle n’a aucun effet sur la découpe.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les réseaux de neurones',
          axe: 'IA et science des données — 3e année',
          lecon: {
            titre: 'Des neurones artificiels empilés, entraînés par rétropropagation',
            cours: `Un **réseau de neurones** compose de nombreuses fonctions simples, ajustables, pour approcher des fonctions très complexes. Il est à l’origine des avancées récentes en vision, en langage et en reconnaissance vocale.

## Le neurone artificiel
Un neurone calcule une **somme pondérée** de ses entrées, ajoute un biais, puis applique une **fonction d’activation** non linéaire f :
**z = w₁x₁ + … + wₙxₙ + b**, puis **a = f(z)**.
| Activation | Formule | Remarque |
| Sigmoïde | 1 / (1 + e puissance −z) | Sortie dans ]0 ; 1[, gradient faible aux extrêmes |
| Tangente hyperbolique | tanh(z) | Sortie dans ]−1 ; 1[ |
| ReLU | max(0, z) | Simple, très utilisée, nulle pour z négatif |
| Softmax | e puissance zᵢ / Σ e puissance zⱼ | Probabilités sur plusieurs classes, somme égale à 1 |

Sans non-linéarité, empiler des couches ne produirait qu’une fonction linéaire.

## Du perceptron au perceptron multicouche
Le **perceptron** (Rosenblatt, 1958) est un neurone unique à seuil : il ne sépare que des classes **linéairement séparables**. Il ne peut pas apprendre le **OU exclusif** (XOR). Un **perceptron multicouche** possède une ou plusieurs **couches cachées** entre l’entrée et la sortie. Le **théorème d’approximation universelle** (Cybenko 1989, Hornik) assure qu’une seule couche cachée suffisamment large approche toute fonction continue sur un compact ; en pratique, les réseaux profonds apprennent mieux des représentations hiérarchiques.

Le nombre de paramètres d’une couche **dense** de n_entrée entrées et n_sortie neurones vaut **n_entrée × n_sortie + n_sortie** (poids puis biais).

## Entraînement
1. **Propagation avant** : on calcule les sorties couche par couche.
2. **Fonction de perte** : MSE en régression, **entropie croisée** en classification.
3. **Rétropropagation** : on calcule le gradient de la perte par rapport à chaque poids par la **règle de dérivation en chaîne**, de la sortie vers l’entrée, en réutilisant les calculs de la couche suivante.
4. **Mise à jour** par descente de gradient : w ← w − η × ∂L/∂w. On utilise la descente de gradient **stochastique** ou par **mini-lots** (batch), et des variantes comme Adam.

Une **époque** est un passage complet sur le jeu d’entraînement. Les problèmes classiques sont le **gradient évanescent** (les gradients deviennent minuscules à travers de nombreuses couches sigmoïdes ; ReLU l’atténue) et le **surapprentissage**, combattu par la **régularisation L2**, le **dropout** (on désactive au hasard une fraction des neurones à chaque étape d’entraînement) et l’**arrêt précoce**.

## Architectures spécialisées
- **Réseaux convolutifs** (CNN) pour les images : des filtres partagés balayent l’image, ce qui réduit le nombre de paramètres et exploite la structure locale.
- **Réseaux récurrents** et **transformers** pour les séquences (texte, son) ; les transformers, fondés sur l’attention, sont à la base des grands modèles de langage.

> Un réseau est avant tout une fonction paramétrée dérivable : la rétropropagation n’est que le calcul efficace de son gradient.

!> L’erreur classique : empiler des couches sans fonction d’activation non linéaire. Plusieurs couches linéaires équivalent à une seule couche linéaire.

## Cas pratique
*Situation.* (a) Un neurone a pour poids w = (0,5 ; −1), biais b = 0,5 et reçoit x = (2 ; 1). Calculer z, la sortie avec ReLU et avec la sigmoïde. (b) Combien de paramètres compte un réseau dense 3-4-2 ? (c) Un neurone linéaire a = w × x, de poids w = 0,5, reçoit x = 2 ; la cible est y = 3, la perte vaut L = ½ (a − y)² et le taux d’apprentissage est η = 0,1. Faire une étape de descente de gradient.

*Analyse.* (a) z = 0,5 × 2 + (−1) × 1 + 0,5 = 0,5. ReLU(0,5) = 0,5. Sigmoïde : 1 / (1 + e puissance −0,5) ≈ 1 / 1,6065 ≈ 0,62. (b) Première couche : 3 × 4 + 4 = 16 ; seconde : 4 × 2 + 2 = 10 ; total 26. (c) a = 0,5 × 2 = 1. Le gradient de L par rapport à w est (a − y) × x = (1 − 3) × 2 = −4. Mise à jour : w = 0,5 − 0,1 × (−4) = 0,9.

*Conclusion.* Après une étape, la sortie devient 0,9 × 2 = 1,8, plus proche de la cible 3 qu’avant (1). La rétropropagation applique la même règle de dérivation en chaîne à chaque couche.`,
          },
          questions: [
            ['Que calcule un neurone artificiel avant son activation ?', ['Le produit des entrées', 'Une somme pondérée des entrées plus un biais', 'La racine carrée des entrées', 'Le maximum des entrées'], 1, 'z = w₁x₁ + … + wₙxₙ + b, puis on applique la fonction d’activation.'],
            ['Que vaut ReLU(−3) ?', ['−3', '0', '3', '1'], 1, 'ReLU(z) = max(0, z), donc 0 pour tout z négatif.'],
            ['Que vaut la sigmoïde en 0 ?', ['0', '0,5', '1', '−1'], 1, 'σ(0) = 1 / (1 + 1) = 0,5.'],
            ['Combien de paramètres (poids et biais) compte un réseau dense à 3 entrées, 4 neurones cachés et 2 sorties ?', ['14', '20', '26', '30'], 2, '3 × 4 + 4 = 16, puis 4 × 2 + 2 = 10 ; 16 + 10 = 26.'],
            ['Pourquoi un perceptron simple ne peut-il pas apprendre le XOR ?', ['Il manque de données', 'Les classes du XOR ne sont pas linéairement séparables', 'Il est trop lent', 'Le XOR n’a pas de solution'], 1, 'Aucune droite ne sépare les points (0,1) et (1,0) des points (0,0) et (1,1).'],
            ['Que calcule la rétropropagation ?', ['Les prédictions du réseau', 'Le gradient de la perte par rapport aux poids, par la règle de dérivation en chaîne', 'Le nombre optimal de couches', 'Les hyperparamètres'], 1, 'Elle remonte de la sortie vers l’entrée en réutilisant les dérivées déjà calculées.'],
            ['Dans le cas pratique (c), quel est le nouveau poids après une étape ?', ['0,1', '0,5', '0,9', '1,5'], 2, 'w = 0,5 − 0,1 × (−4) = 0,9.'],
            ['À quoi sert la fonction softmax ?', ['À transformer des scores en probabilités qui somment à 1', 'À supprimer les valeurs négatives', 'À normaliser les images', 'À arrêter l’entraînement'], 0, 'Elle exponentie les scores puis divise par leur somme ; pour des scores (0, 0), elle donne (0,5 ; 0,5).'],
            ['Quel est le principe du dropout ?', ['Supprimer les couches inutiles après entraînement', 'Désactiver au hasard une fraction des neurones à chaque étape d’entraînement', 'Arrêter l’entraînement dès que la perte baisse', 'Doubler le taux d’apprentissage'], 1, 'Le réseau ne peut plus compter sur des neurones particuliers, ce qui limite le surapprentissage.'],
            ['Que désigne une époque ?', ['Une mise à jour d’un poids', 'Un passage complet sur le jeu d’entraînement', 'Une couche du réseau', 'Un jeu de test'], 1, 'Un entraînement comporte généralement plusieurs dizaines ou centaines d’époques.'],
            ['Pourquoi les réseaux convolutifs conviennent-ils aux images ?', ['Ils ignorent la position des pixels', 'Ils appliquent des filtres partagés qui exploitent la structure locale et réduisent le nombre de paramètres', 'Ils n’ont pas de couches', 'Ils n’utilisent aucune non-linéarité'], 1, 'Un même filtre balaye toute l’image, ce qui détecte un motif où qu’il se trouve.'],
            ['La fonction ReLU renvoie toujours une valeur comprise entre 0 et 1.', ['Vrai', 'Faux'], 1, 'ReLU(z) = max(0, z) est nulle pour z négatif mais non bornée supérieurement : ReLU(5) = 5.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'L’apprentissage non supervisé : le clustering',
          axe: 'IA et science des données — 3e année',
          lecon: {
            titre: 'Regrouper des données sans étiquettes',
            cours: `Dans l’**apprentissage non supervisé**, les données n’ont pas d’étiquettes : on cherche une structure cachée. Le **clustering** (ou classification non supervisée, ou partitionnement) répartit les exemples en **groupes** (clusters) tels que les exemples d’un même groupe se ressemblent plus qu’ils ne ressemblent à ceux d’un autre. Applications : segmentation de clientèle, regroupement de documents, compression d’images, détection d’anomalies.

## Distances
Tout repose sur une notion de ressemblance. La **distance euclidienne** d(x, y) = √(Σ (xᵢ − yᵢ)²) est la plus courante. Si les variables ont des unités ou des échelles très différentes (un âge et un revenu), celle de plus grande amplitude domine : on **standardise** donc les variables (moyenne 0, écart-type 1) avant de calculer les distances.

## L’algorithme des k-moyennes (k-means)
On fixe à l’avance le nombre k de groupes. L’algorithme de **Lloyd** :
1. **Initialiser** k centres (au hasard, ou par k-means++ qui les choisit éloignés les uns des autres) ;
2. **Affecter** chaque point au centre le plus proche ;
3. **Recalculer** chaque centre comme la **moyenne** des points de son groupe ;
4. Répéter 2 et 3 jusqu’à ce que les affectations ne changent plus.

Il minimise l’**inertie** (somme des carrés des distances entre chaque point et le centre de son groupe). Chaque étape fait diminuer l’inertie, donc l’algorithme **converge**, mais vers un **minimum local** qui dépend de l’initialisation : on le lance plusieurs fois. Le coût d’une itération est en O(n × k × d) pour n points de dimension d. Il suppose des groupes plutôt sphériques et de tailles voisines, et est sensible aux valeurs aberrantes.

## Choisir k
- **Méthode du coude** : on trace l’inertie en fonction de k ; elle décroît toujours, et l’on retient le k après lequel la baisse devient faible (le « coude »).
- **Coefficient de silhouette** : pour un point, s = (b − a) / max(a, b), où a est la distance moyenne aux points de son groupe et b la distance moyenne aux points du groupe voisin le plus proche. Il vaut entre −1 et 1 : proche de 1, le point est bien classé ; proche de 0, il est à la frontière ; négatif, il est probablement mal affecté.

## Autres méthodes
- **Classification ascendante hiérarchique** : chaque point est d’abord son propre groupe ; on fusionne à chaque étape les deux groupes les plus proches (selon un critère de lien : simple, complet, Ward). Le résultat est un **dendrogramme**, que l’on coupe à la hauteur voulue pour obtenir un nombre de groupes ; il n’est pas nécessaire de fixer k à l’avance.
- **DBSCAN** : méthode par **densité**, avec deux paramètres, le rayon ε et le nombre minimal de voisins. Il distingue les **points cœurs**, les **points de bordure** et le **bruit**. Il détecte des groupes de **formes quelconques**, repère les valeurs aberrantes et ne demande pas k, mais supporte mal des densités très différentes.

## Évaluer sans étiquettes
Sans vérité terrain, on emploie des critères **internes** (silhouette, inertie) ; si l’on dispose d’étiquettes de référence, des critères **externes** (indice de Rand ajusté). Un clustering se juge aussi à son **utilité** : les groupes sont-ils interprétables et exploitables ?

> Le clustering ne trouve pas « la » bonne partition : il en propose une, qui dépend de la distance, de l’échelle des variables et des paramètres choisis.

!> L’erreur classique : lancer k-means sans standardiser les variables. Une variable de grande amplitude écrase les autres et le résultat n’a plus de sens.

## Cas pratique
*Situation.* Six points sur une droite : 1, 2, 3, 10, 11, 12. On applique k-means avec k = 2 et pour centres initiaux 1 et 2.

*Analyse.* Première affectation : le point 1 va au centre 1 (distance 0) ; le point 2 va au centre 2 ; le point 3, à distance 2 du centre 1 et 1 du centre 2, va au centre 2 ; 10, 11 et 12 vont au centre 2. Groupes : {1} et {2, 3, 10, 11, 12}. Nouveaux centres : 1 et (2 + 3 + 10 + 11 + 12) / 5 = 7,6. Deuxième affectation : 2 est à distance 1 du centre 1 et 5,6 de 7,6 : il va au centre 1 ; 3 aussi (2 contre 4,6) ; 10, 11 et 12 restent avec 7,6. Groupes : {1, 2, 3} et {10, 11, 12} ; centres 2 et 11. Troisième affectation : aucun changement.

*Conclusion.* L’algorithme converge vers les centres 2 et 11. L’inertie vaut (1² + 0² + 1²) + (1² + 0² + 1²) = 4. Avec une autre initialisation, par exemple les centres 1 et 12, la même partition apparaît ici d’emblée, mais ce n’est pas garanti en général.`,
          },
          questions: [
            ['Pourquoi dit-on que le clustering est non supervisé ?', ['Parce qu’il n’y a pas d’ordinateur', 'Parce que les données n’ont pas d’étiquettes', 'Parce qu’il n’y a pas d’algorithme', 'Parce qu’on connaît toutes les classes'], 1, 'On cherche une structure dans les données sans cible fournie.'],
            ['Que fait l’étape d’affectation de k-means ?', ['Elle déplace les centres', 'Elle affecte chaque point au centre le plus proche', 'Elle supprime les points aberrants', 'Elle choisit k'], 1, 'Chaque point rejoint le groupe de son centre le plus proche, au sens de la distance choisie.'],
            ['Comment k-means recalcule-t-il un centre ?', ['Par le point le plus éloigné du groupe', 'Par la moyenne des points du groupe', 'Par le premier point du groupe', 'Par la médiane des centres'], 1, 'La moyenne minimise la somme des carrés des distances aux points du groupe.'],
            ['Dans le cas pratique, quels sont les centres finaux ?', ['1 et 12', '2 et 11', '3 et 10', '6 et 7'], 1, 'Les groupes finaux sont {1, 2, 3} et {10, 11, 12}, de moyennes 2 et 11.'],
            ['Dans le cas pratique, quelle est l’inertie finale ?', ['2', '4', '6', '12'], 1, 'Chaque groupe contribue pour 1 + 0 + 1 = 2 : total 4.'],
            ['k-means garantit-il de trouver l’optimum global ?', ['Oui, toujours', 'Non, il converge vers un minimum local qui dépend de l’initialisation', 'Oui, si k est pair', 'Non, il ne converge jamais'], 1, 'On le relance donc plusieurs fois, par exemple avec k-means++, et l’on garde la meilleure inertie.'],
            ['Comment applique-t-on la méthode du coude ?', ['On trace l’inertie en fonction de k et l’on repère où la baisse ralentit nettement', 'On choisit le k qui maximise l’inertie', 'On prend toujours k = 2', 'On choisit le k égal au nombre de points'], 0, 'L’inertie baisse toujours quand k augmente ; le coude marque le point où ajouter un groupe n’apporte presque plus rien.'],
            ['Un point a un coefficient de silhouette proche de −1. Que cela signifie-t-il ?', ['Il est parfaitement classé', 'Il est probablement affecté au mauvais groupe', 'Il est un centre', 'Il est un point aberrant d’un groupe de taille 1'], 1, 'Sa distance moyenne à son propre groupe dépasse celle au groupe voisin.'],
            ['Quel est un avantage de DBSCAN sur k-means ?', ['Il est toujours plus rapide', 'Il détecte des groupes de forme quelconque et le bruit sans fixer k', 'Il ne dépend d’aucun paramètre', 'Il fonctionne seulement en dimension 1'], 1, 'Les groupes y sont des zones denses : forme libre, points isolés étiquetés comme bruit.'],
            ['Que produit la classification ascendante hiérarchique ?', ['Un dendrogramme', 'Un arbre de décision', 'Un réseau de neurones', 'Une matrice de confusion'], 0, 'Le dendrogramme représente la suite des fusions ; on le coupe à la hauteur voulue.'],
            ['Pourquoi standardise-t-on les variables avant de calculer des distances ?', ['Pour que la variable de plus grande amplitude ne domine pas la distance', 'Pour augmenter le nombre de variables', 'Pour supprimer des exemples', 'Pour que k soit pair'], 0, 'Sans standardisation, un revenu en euros écrase un âge en années.'],
            ['DBSCAN exige de fixer à l’avance le nombre de clusters.', ['Vrai', 'Faux'], 1, 'DBSCAN utilise un rayon ε et un nombre minimal de voisins ; le nombre de groupes découle des données.'],
          ],
        },

        // ---------------------------------------------------------------- 5
        {
          titre: 'L’évaluation d’un modèle et le surapprentissage',
          axe: 'IA et science des données — 3e année',
          lecon: {
            titre: 'Mesurer honnêtement, diagnostiquer et corriger',
            cours: `Entraîner un modèle est simple ; savoir **s’il fonctionnera sur des données nouvelles** est difficile. L’évaluation vise à estimer cette **capacité de généralisation** sans se tromper soi-même.

## Sous-apprentissage et surapprentissage
- Le **sous-apprentissage** : le modèle est trop simple pour capter la structure des données ; l’erreur est élevée à l’entraînement **et** en validation (biais élevé).
- Le **surapprentissage** (overfitting) : le modèle est trop flexible, il mémorise le bruit ; l’erreur est **faible à l’entraînement mais élevée en validation** (variance élevée).

C’est le **compromis biais-variance** : augmenter la complexité du modèle réduit le biais mais accroît la variance. L’erreur de validation décrit une courbe en U en fonction de la complexité ; on cherche le creux. Remèdes au surapprentissage : plus de données, modèle plus simple, **régularisation** (pénaliser les poids élevés : **L2**, somme des carrés, ou **L1**, somme des valeurs absolues, qui annule certains poids), **arrêt précoce**, dropout, élagage.

## Découper et valider
- **Découpe** entraînement / validation / test (par exemple 60 / 20 / 20), ou on réutilise les mêmes données de façons différentes ;
- **Validation croisée à k plis** : on partage les données en k blocs ; chacun sert tour à tour de validation, les k − 1 autres d’entraînement ; on moyenne les k scores. Elle donne une estimation plus stable, au prix de k entraînements ;
- **Fuite de données** (data leakage) : toute information du test qui s’infiltre dans l’entraînement (normaliser avant la découpe, doublons présents dans les deux ensembles, variable qui révèle la cible). Elle rend les scores trop optimistes.

## La matrice de confusion
Pour une classification binaire, on compte : **VP** (vrais positifs), **FP** (faux positifs), **FN** (faux négatifs), **VN** (vrais négatifs).
| Mesure | Formule | Question posée |
| Exactitude | (VP + VN) / total | Quelle part des prédictions est juste ? |
| Précision | VP / (VP + FP) | Parmi les prédits positifs, combien le sont vraiment ? |
| Rappel (sensibilité) | VP / (VP + FN) | Parmi les vrais positifs, combien sont trouvés ? |
| Spécificité | VN / (VN + FP) | Parmi les vrais négatifs, combien sont reconnus ? |
| Score F1 | 2 × précision × rappel / (précision + rappel) | Moyenne harmonique des deux |

Quand les classes sont **déséquilibrées**, l’exactitude trompe : pour une maladie qui touche 1 % des patients, un modèle qui répond toujours « sain » a 99 % d’exactitude et un rappel nul. On choisit alors précision et rappel selon le coût des erreurs : en dépistage on veut un rappel élevé (ne pas manquer de malades), pour un filtre de spam une précision élevée (ne pas perdre un message légitime). La **courbe ROC** trace le taux de vrais positifs en fonction du taux de faux positifs selon le seuil de décision, et l’**AUC**, l’aire sous cette courbe, résume la capacité à séparer les classes (0,5 : hasard, 1 : parfait). En régression, on emploie l’erreur absolue moyenne (MAE), la racine de l’erreur quadratique moyenne (RMSE) et le R².

> Une métrique n’est jamais neutre : elle encode ce qui compte. Choisissez-la avant d’entraîner, d’après le coût réel des erreurs.

!> L’erreur classique : régler les hyperparamètres en regardant le score sur l’ensemble de test. Il devient alors un deuxième ensemble de validation et le score final est trop optimiste.

## Cas pratique
*Situation.* Un classifieur testé sur 200 exemples donne : VP = 40, FP = 10, FN = 20, VN = 130. Calculer exactitude, précision, rappel, F1 et spécificité, puis comparer à un classifieur qui répond toujours « négatif ».

*Analyse.* Exactitude = (40 + 130) / 200 = 0,85. Précision = 40 / (40 + 10) = 0,80. Rappel = 40 / (40 + 20) ≈ 0,67. F1 = 2 × 40 / (2 × 40 + 10 + 20) = 80 / 110 ≈ 0,73. Spécificité = 130 / (130 + 10) ≈ 0,93. Le classifieur « toujours négatif » a 140 vrais négatifs et 60 faux négatifs : exactitude 140 / 200 = 0,70, rappel 0.

*Conclusion.* Le modèle fait mieux que le classifieur trivial (0,85 contre 0,70) et repère les positifs (rappel de 0,67) alors que le trivial n’en repère aucun. Il manque pourtant un tiers des cas positifs ; selon l’usage, on pourra abaisser le seuil de décision pour gagner en rappel au prix de la précision.`,
          },
          questions: [
            ['Dans le cas pratique, quelle est l’exactitude du classifieur ?', ['0,70', '0,80', '0,85', '0,93'], 2, '(VP + VN) / total = (40 + 130) / 200 = 0,85.'],
            ['Dans le cas pratique, quelle est la précision ?', ['0,67', '0,73', '0,80', '0,85'], 2, 'VP / (VP + FP) = 40 / 50 = 0,80.'],
            ['Dans le cas pratique, quel est le rappel ?', ['Environ 0,67', 'Environ 0,80', 'Environ 0,85', 'Environ 0,93'], 0, 'VP / (VP + FN) = 40 / 60 ≈ 0,67.'],
            ['Dans le cas pratique, quel est le score F1 ?', ['Environ 0,67', 'Environ 0,73', 'Environ 0,80', 'Environ 0,85'], 1, 'F1 = 2 VP / (2 VP + FP + FN) = 80 / 110 ≈ 0,73.'],
            ['Dans le cas pratique, quelle est la spécificité ?', ['Environ 0,67', 'Environ 0,80', 'Environ 0,93', 'Environ 1'], 2, 'VN / (VN + FP) = 130 / 140 ≈ 0,93.'],
            ['Dans le cas pratique, quelle est l’exactitude d’un classifieur qui répond toujours « négatif » ?', ['0,30', '0,50', '0,70', '0,85'], 2, 'Il a raison pour les 140 négatifs réels sur 200 exemples.'],
            ['Quel est le signe typique du surapprentissage ?', ['Erreur élevée à l’entraînement et en validation', 'Erreur faible à l’entraînement et élevée en validation', 'Erreur nulle en validation', 'Erreur identique à l’entraînement et au test'], 1, 'Le modèle a mémorisé l’entraînement mais généralise mal.'],
            ['Comment fonctionne la validation croisée à 5 plis ?', ['On entraîne une seule fois sur 5 % des données', 'On entraîne 5 fois, chaque bloc servant une fois de validation', 'On entraîne sur le jeu de test', 'On répète 5 fois la même découpe'], 1, 'Les 5 scores de validation sont ensuite moyennés.'],
            ['Que pénalise la régularisation L2 ?', ['La somme des carrés des poids', 'Le nombre d’exemples', 'La profondeur du réseau uniquement', 'La taille du jeu de test'], 0, 'Elle décourage les poids élevés, donc les modèles trop sensibles aux données d’entraînement.'],
            ['Qu’est-ce qu’une fuite de données (data leakage) ?', ['Une perte de fichiers', 'Une information du test ou de la cible qui s’infiltre dans l’entraînement', 'Un surplus de mémoire', 'Un biais de sélection de l’éditeur'], 1, 'Elle gonfle artificiellement les scores ; normaliser avant la découpe en est un exemple.'],
            ['Pour dépister une maladie rare, quelle mesure faut-il examiner en priorité, plutôt que la seule exactitude ?', ['Le rappel', 'Le nombre de paramètres', 'La taille du modèle', 'Le temps d’entraînement'], 0, 'Un modèle toujours négatif a une exactitude élevée mais manque tous les malades ; le rappel le révèle.'],
            ['Augmenter la complexité d’un modèle réduit toujours son erreur sur des données de test.', ['Vrai', 'Faux'], 1, 'Au-delà d’un certain point, la variance domine et l’erreur de test remonte : c’est le surapprentissage.'],
          ],
        },

        // ---------------------------------------------------------------- 6
        {
          titre: 'L’éthique et les biais des données',
          axe: 'IA et science des données — 3e année',
          lecon: {
            titre: 'Quand les données reproduisent, et amplifient, les inégalités',
            cours: `Un modèle d’apprentissage reproduit les régularités de ses données. Si celles-ci reflètent des inégalités, le modèle les apprend et peut les **amplifier** en leur donnant l’apparence de l’objectivité. L’ingénieur est donc responsable de ce qu’il met en production, et pas seulement de sa précision.

## D’où viennent les biais ?
- **Biais d’échantillonnage** : les données ne représentent pas la population visée (un jeu de visages composé surtout de personnes à peau claire).
- **Biais historique** : les données reflètent des décisions passées discriminatoires ; un modèle entraîné à reproduire d’anciennes embauches reproduit d’anciens préjugés.
- **Biais de mesure** : ce qu’on mesure n’est pas ce qu’on veut mesurer (le nombre d’arrestations utilisé comme indicateur de la criminalité, alors qu’il dépend de l’activité policière).
- **Biais de sélection et de rétroaction** : le modèle influence les données futures (un système qui ne recommande que ce qui plaît déjà).
- **Variables proxy** : même sans l’attribut sensible (sexe, origine), d’autres variables corrélées (code postal, prénom, parcours) permettent de le reconstituer. **Retirer la colonne sensible ne suffit donc pas.**

Des cas documentés : l’outil d’aide au recrutement d’Amazon, abandonné après qu’il a été révélé en 2018 qu’il pénalisait les candidatures féminines ; l’outil de prédiction de récidive COMPAS, dont l’enquête de ProPublica (2016) a montré que les erreurs touchaient différemment deux groupes ; l’étude Gender Shades (Buolamwini et Gebru, 2018), où les systèmes commerciaux de reconnaissance faciale se trompaient beaucoup plus pour les femmes à peau foncée.

## Mesurer l’équité
Plusieurs définitions, qui ne coïncident pas :
| Critère | Exigence |
| Parité démographique | Même taux de décisions positives dans chaque groupe |
| Égalité des chances | Même taux de vrais positifs dans chaque groupe |
| Calibration | Un score donné correspond à la même probabilité réelle dans chaque groupe |

Quand les taux réels diffèrent entre groupes, on **ne peut pas** satisfaire tous ces critères à la fois (résultats de Kleinberg et ses coauteurs, de Chouldechova, 2016). Choisir un critère est donc un **choix éthique et juridique**, pas seulement technique. Aux États-Unis, la **règle des quatre cinquièmes** (EEOC) considère qu’un taux de sélection inférieur à 80 % de celui du groupe le plus favorisé révèle un impact potentiellement disproportionné.

## Le cadre juridique européen
- Le **RGPD**, applicable depuis le **25 mai 2018**, pose la **licéité** (base légale, par exemple le consentement), la **finalité** (usage déterminé), la **minimisation** (seulement les données nécessaires), la limitation de conservation, et des droits : accès, rectification, effacement, opposition. L’article 22 encadre les **décisions entièrement automatisées** à effet significatif.
- La **pseudonymisation** remplace l’identité par un code mais reste réversible avec des informations supplémentaires : les données demeurent **personnelles**. L’**anonymisation** véritable est irréversible et sort du champ du RGPD.
- Le **règlement européen sur l’intelligence artificielle** (règlement 2024/1689, entré en vigueur le 1er août 2024) suit une **approche par les risques** : pratiques interdites (risque inacceptable), systèmes à **haut risque** (recrutement, crédit, justice) soumis à des obligations strictes, obligations de transparence pour certains systèmes, et peu de contraintes pour le risque minimal.

## Bonnes pratiques
- Documenter les données et les modèles (fiches de données, fiches de modèle) ;
- Auditer les performances **par sous-groupe**, pas seulement en moyenne ;
- **Expliquer** les décisions : des méthodes comme LIME ou SHAP quantifient la contribution de chaque variable à une prédiction ;
- Prévoir une **supervision humaine** et une voie de recours ;
- Protéger la vie privée (minimisation, chiffrement, **confidentialité différentielle**) ;
- Tenir compte de l’**empreinte environnementale** de l’entraînement.

> Un modèle précis en moyenne peut être injuste pour un groupe : la performance globale cache les écarts, que seule une analyse par sous-groupe révèle.

!> L’erreur classique : croire qu’un algorithme est neutre parce qu’il est mathématique. Il hérite des choix de ceux qui l’ont conçu et des données qu’on lui a données.

## Cas pratique
*Situation.* Un outil de tri de candidatures a été testé sur 100 candidats hommes et 100 candidates femmes : il en retient 40 et 20. Parmi les personnes qualifiées (50 hommes et 40 femmes), il retient 35 hommes et 14 femmes. Évaluer l’équité.

*Analyse.* Taux de sélection : 40 / 100 = 40 % pour les hommes, 20 / 100 = 20 % pour les femmes. Le rapport est 20 / 40 = 0,5, inférieur au seuil de 0,8 de la règle des quatre cinquièmes : la **parité démographique** n’est pas respectée. Parmi les personnes qualifiées, le taux de vrais positifs est 35 / 50 = 70 % pour les hommes et 14 / 40 = 35 % pour les femmes : l’**égalité des chances** n’est pas respectée non plus, ce qui exclut l’explication par des qualifications différentes.

*Conclusion.* L’outil désavantage fortement les candidates, y compris à qualification égale. Il faut rechercher la cause (données historiques, variables proxy), le corriger, auditer par sous-groupe et prévoir une supervision humaine : l’outil relève probablement des systèmes à haut risque du règlement européen.`,
          },
          questions: [
            ['Qu’est-ce qu’un biais d’échantillonnage ?', ['Des données qui ne représentent pas la population visée', 'Une erreur de calcul du processeur', 'Un excès de données', 'Un défaut d’affichage'], 0, 'Un modèle appris sur un échantillon non représentatif se comporte mal sur les groupes absents ou sous-représentés.'],
            ['Qu’est-ce qu’un biais historique ?', ['Un bug lié à la date', 'Des données qui reflètent des décisions passées discriminatoires', 'Un modèle trop ancien', 'Un défaut de sauvegarde'], 1, 'Un modèle qui apprend à reproduire d’anciennes décisions en reproduit les préjugés.'],
            ['Qu’est-ce qu’une variable proxy ?', ['Une variable inutile', 'Une variable corrélée à un attribut sensible qui permet de le retrouver indirectement', 'Une variable de type texte', 'Une variable générée au hasard'], 1, 'Le code postal peut par exemple révéler l’origine géographique ou sociale.'],
            ['Dans le cas pratique, quel est le rapport entre le taux de sélection des femmes et celui des hommes ?', ['0,5', '0,8', '1', '2'], 0, '20 % divisé par 40 % donne 0,5.'],
            ['Que dit la règle des quatre cinquièmes ?', ['Un taux de sélection inférieur à 80 % de celui du groupe le plus favorisé signale un impact potentiellement disproportionné', 'Quatre candidats sur cinq doivent être retenus', 'Un modèle doit avoir 80 % d’exactitude', 'Un groupe doit représenter 80 % des données'], 0, 'C’est un indicateur d’alerte utilisé par l’EEOC aux États-Unis, non une preuve de discrimination.'],
            ['Que demande la parité démographique ?', ['Même taux de décisions positives dans chaque groupe', 'Même taux de vrais positifs dans chaque groupe', 'Même nombre de variables par groupe', 'Aucune différence de précision'], 0, 'Elle compare les taux de sélection des groupes, sans tenir compte de la qualification réelle.'],
            ['Que demande l’égalité des chances ?', ['Même taux de décisions positives dans chaque groupe', 'Même taux de vrais positifs dans chaque groupe', 'Aucun écart de nombre d’exemples', 'Même taille de modèle'], 1, 'Parmi les personnes réellement qualifiées, chaque groupe doit avoir les mêmes chances d’être retenu.'],
            ['Dans le cas pratique, quel est le taux de vrais positifs chez les femmes ?', ['20 %', '35 %', '40 %', '70 %'], 1, '14 femmes retenues sur 40 qualifiées : 14 / 40 = 35 %.'],
            ['Depuis quand le RGPD est-il applicable ?', ['Depuis le 25 mai 2018', 'Depuis 2001', 'Depuis le 1er août 2024', 'Depuis 2010'], 0, 'Le règlement européen sur la protection des données s’applique depuis le 25 mai 2018.'],
            ['Sur quel principe repose le règlement européen sur l’IA (2024) ?', ['L’interdiction de toute IA', 'Une approche fondée sur les niveaux de risque', 'L’obligation de publier tout code source', 'La seule autorégulation des entreprises'], 1, 'Les obligations croissent avec le risque : interdit, haut risque, transparence, risque minimal.'],
            ['Que signifie pseudonymiser des données ?', ['Les rendre irréversiblement anonymes', 'Remplacer l’identité par un code, tout en restant réversible avec des informations supplémentaires', 'Les supprimer', 'Les chiffrer avec une clé publique'], 1, 'Les données pseudonymisées restent des données personnelles au sens du RGPD.'],
            ['Supprimer la colonne « sexe » d’un jeu de données suffit à garantir l’absence de discrimination.', ['Vrai', 'Faux'], 1, 'D’autres variables corrélées (variables proxy) permettent de reconstituer l’attribut supprimé.'],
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
