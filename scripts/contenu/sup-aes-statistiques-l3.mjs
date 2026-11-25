// MATHÉMATIQUES ET STATISTIQUES — L3 AES (licence d’administration économique et sociale, 3e année).
// Matière `aes-statistiques`, classe « L3 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-statistiques',
  nom: 'Mathématiques et statistiques',

  titreMigration: 'MATHÉMATIQUES ET STATISTIQUES L3 AES — ÉCHANTILLONNAGE ET ESTIMATION, TESTS, ENQUÊTE (3 chapitres)',

  motif: `Contenu de la matière aes-statistiques de la licence AES,
troisième année (classe « L3 aes »).

Trois chapitres : l’échantillonnage et l’estimation ; les tests statistiques ; l’enquête et le
traitement des données. Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’échantillonnage et l’estimation',
          axe: 'Mathématiques et statistiques — 3e année',
          lecon: {
            titre: 'Sondage, distribution d’échantillonnage et intervalles de confiance',
            cours: `La **statistique inférentielle** cherche à tirer des conclusions sur une **population** à partir d’un **échantillon**. Elle suppose que l’échantillon est représentatif et mesure l’incertitude qui en résulte.

## Constituer un échantillon
| Méthode | Principe | Nature |
| **Aléatoire simple** | Chaque individu a la même probabilité d’être tiré | Probabiliste |
| **Systématique** | Un individu tous les k rangs dans la base de sondage | Probabiliste |
| **Stratifié** | Tirage dans chaque strate (âge, région) proportionnellement à son poids | Probabiliste |
| **Par grappes** | Tirage de groupes entiers (écoles, communes) | Probabiliste |
| **Par quotas** | L’enquêteur remplit des quotas de profils | Empirique |

La **base de sondage** est la liste dans laquelle on tire. Un **biais** (base incomplète, non-réponse) fausse l’estimation, alors que la **fluctuation d’échantillonnage** est l’écart aléatoire dû au hasard du tirage.

## La distribution d’échantillonnage
Pour un échantillon de taille n tiré d’une population de moyenne μ et d’écart-type σ :
- la moyenne d’échantillon x̄ a pour espérance **μ** (estimateur sans biais) ;
- son écart-type, appelé **erreur-type**, vaut **σ / √n** ;
- le **théorème central limite** assure que, pour n assez grand (en pratique n ≥ 30), x̄ suit approximativement une **loi normale**, quelle que soit la loi de la population.

Pour une **proportion**, p̂ a pour espérance p et pour erreur-type **√(p(1 − p) / n)**. Quadrupler la taille de l’échantillon divise l’erreur-type par 2.

## Estimer ponctuellement
Un estimateur est **sans biais** si son espérance est la valeur du paramètre. La moyenne x̄ estime μ ; la proportion p̂ estime p ; la **variance corrigée s² = Σ(x − x̄)² / (n − 1)** estime σ².

## L’intervalle de confiance
Un intervalle de confiance au niveau 1 − α est calculé de sorte que, sur un grand nombre d’échantillons, il contienne le vrai paramètre dans 1 − α des cas.
| Niveau de confiance | Valeur z |
| 90 % | 1,645 |
| 95 % | 1,96 |
| 99 % | 2,576 |

- **Moyenne**, σ connu ou n grand : **x̄ ± z × σ / √n** (on remplace σ par s si nécessaire).
- **Moyenne**, σ inconnu et n petit sur une population normale : on utilise la **loi de Student** à n − 1 degrés de liberté.
- **Proportion** : **p̂ ± z × √(p̂(1 − p̂) / n)**, si n p̂ et n(1 − p̂) sont au moins égaux à 5.

Un niveau de confiance plus élevé donne un intervalle plus large ; un échantillon plus grand le rétrécit.

## Dimensionner l’échantillon
Pour une marge d’erreur e sur une proportion : **n ≥ z² × p(1 − p) / e²**. Sans information sur p, on prend p = 0,5, le cas le plus défavorable, où p(1 − p) = 0,25. Pour une moyenne : n ≥ (z × σ / e)².

> Retenir : l’erreur-type diminue avec la racine de n ; l’intervalle de confiance combine estimation, niveau de confiance et erreur-type.

!> L’erreur classique : dire que le vrai paramètre a 95 % de chances d’être dans un intervalle déjà calculé. C’est la procédure qui a 95 % de chances de produire un intervalle contenant le paramètre.

## Cas pratique
*Situation.* Dans un sondage de 1 000 personnes, 540 se disent favorables à une mesure. Donner l’intervalle de confiance à 95 % de la proportion de favorables dans la population.

*Analyse.* p̂ = 540 / 1 000 = 0,54. Erreur-type : √(0,54 × 0,46 / 1 000) = √0,0002484 ≈ 0,01576. Marge : 1,96 × 0,01576 ≈ 0,0309. Intervalle : [0,54 − 0,0309 ; 0,54 + 0,0309] = **[50,9 % ; 57,1 %]**. Le seuil de 50 % est en dehors de l’intervalle : on peut conclure, avec 95 % de confiance, que la majorité est favorable.

*Conclusion.* La proportion de favorables est comprise entre environ 50,9 % et 57,1 %.`,
          },
          questions: [
            ['Quelle méthode d’échantillonnage est empirique et non probabiliste ?', ['La méthode des quotas', 'Le tirage aléatoire simple', 'Le tirage stratifié', 'Le tirage par grappes'], 0, 'Les quotas reposent sur le choix de l’enquêteur : on ne peut pas calculer de marge d’erreur rigoureuse.'],
            ['Que représente la base de sondage ?', ['La liste dans laquelle on tire les individus', 'Le résultat de l’enquête', 'La marge d’erreur', 'Le questionnaire'], 0, 'Elle doit couvrir la population étudiée.'],
            ['Quelle est l’erreur-type de la moyenne d’échantillon ?', ['σ / √n', 'σ × n', 'σ² / n', 'n / σ'], 0, 'L’erreur-type de x̄ est l’écart-type divisé par la racine de n.'],
            ['σ = 10 et n = 25. Quelle est l’erreur-type de la moyenne ?', ['0,4', '2', '2,5', '10'], 1, '10 / √25 = 10 / 5 = 2.'],
            ['Que dit le théorème central limite ?', ['La moyenne d’échantillon est approximativement normale pour n assez grand', 'La moyenne est toujours nulle', 'Tout échantillon est représentatif', 'La variance est toujours égale à 1'], 0, 'C’est vrai quelle que soit la loi de la population, avec n en pratique supérieur ou égal à 30.'],
            ['On quadruple la taille de l’échantillon. Que devient l’erreur-type ?', ['Elle est divisée par 2', 'Elle est divisée par 4', 'Elle est multipliée par 2', 'Elle ne change pas'], 0, 'L’erreur-type varie en 1 / √n : √4 = 2.'],
            ['Quelle est la valeur z pour un intervalle de confiance à 95 % ?', ['1,645', '1,96', '2,576', '3'], 1, 'z = 1,96 correspond à 95 %.'],
            ['x̄ = 12, s = 4, n = 100. Quel est l’intervalle de confiance à 95 % de la moyenne (z = 1,96) ?', ['[11,22 ; 12,78]', '[8 ; 16]', '[11,6 ; 12,4]', '[10,04 ; 13,96]'], 0, 'Erreur-type 4 / 10 = 0,4 ; marge 1,96 × 0,4 = 0,784 ; intervalle [11,216 ; 12,784].'],
            ['Quand on augmente le niveau de confiance, l’intervalle…', ['S’élargit', 'Se rétrécit', 'Ne change pas', 'Disparaît'], 0, 'Un niveau plus élevé exige un z plus grand.'],
            ['Quelle loi utilise-t-on pour estimer une moyenne avec σ inconnu, n petit et une population normale ?', ['La loi de Student', 'La loi binomiale', 'La loi de Poisson', 'La loi uniforme'], 0, 'La loi de Student à n − 1 degrés de liberté.'],
            ['Quelle valeur de p donne la taille d’échantillon la plus élevée pour une marge donnée sur une proportion ?', ['0,5', '0,1', '0,9', '1'], 0, 'p(1 − p) est maximal à 0,25 pour p = 0,5.'],
            ['Quelle taille minimale d’échantillon pour une marge de ±3 points à 95 % avec p = 0,5 ?', ['400', '1 068', '3 000', '10 000'], 1, 'n ≥ 1,96² × 0,25 / 0,03² = 0,9604 / 0,0009 ≈ 1 067,1, soit 1 068.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les tests statistiques',
          axe: 'Mathématiques et statistiques — 3e année',
          lecon: {
            titre: 'Hypothèses, risques, tests sur une moyenne, une proportion et khi-deux',
            cours: `Un **test statistique** est une procédure de décision qui permet de trancher entre deux hypothèses à partir d’un échantillon, en maîtrisant le risque d’erreur.

## La logique du test
- **H0, hypothèse nulle** : l’hypothèse de référence, celle de l’absence d’effet ou d’écart (μ = μ0, indépendance…).
- **H1, hypothèse alternative** : ce que l’on cherche à établir (μ ≠ μ0 pour un test **bilatéral**, μ > μ0 ou μ < μ0 pour un test **unilatéral**).
- On calcule une **statistique de test** dont on connaît la loi sous H0, puis on compare à un **seuil critique** : la **région de rejet** (ou critique).

| Réalité et décision | On conserve H0 | On rejette H0 |
| H0 vraie | Bonne décision | **Erreur de 1re espèce** (risque α) |
| H0 fausse | **Erreur de 2e espèce** (risque β) | Bonne décision (**puissance** 1 − β) |

Le risque **α** (niveau de signification, souvent 5 %) est fixé à l’avance. La **puissance** augmente avec la taille de l’échantillon et avec l’écart réel à H0.

## Le test sur une moyenne
Pour n grand (ou population normale d’écart-type connu) : **z = (x̄ − μ0) / (σ / √n)**. Au seuil de 5 %, on rejette H0 si |z| > **1,96** (test bilatéral) ou si z > **1,645** (unilatéral à droite). Avec σ inconnu et n petit, on utilise **t = (x̄ − μ0) / (s / √n)** avec **n − 1** degrés de liberté (loi de Student).

## Le test sur une proportion
**z = (p̂ − p0) / √(p0(1 − p0) / n)**, mêmes seuils que ci-dessus. L’écart-type se calcule avec p0 (valeur sous H0).

## La p-value
La **p-value** est la probabilité, **si H0 est vraie**, d’observer un résultat au moins aussi extrême que celui obtenu. On rejette H0 si **p < α**. Ce n’est pas la probabilité que H0 soit vraie. Un résultat non significatif ne **prouve** pas H0 : il indique seulement que les données ne suffisent pas à la rejeter.

## Le test du khi-deux d’indépendance
Il teste l’indépendance de deux variables qualitatives à partir d’un tableau croisé. Pour chaque case : **effectif théorique E = (total de la ligne × total de la colonne) / total général**. La statistique est **χ² = Σ (O − E)² / E**, où O est l’effectif observé. Le nombre de degrés de liberté est **(lignes − 1) × (colonnes − 1)**. Seuils à 5 % :
| Degrés de liberté | 1 | 2 | 3 | 4 |
| Valeur critique | 3,84 | 5,99 | 7,81 | 9,49 |

Si χ² dépasse la valeur critique, on rejette l’indépendance. Les effectifs théoriques doivent être au moins égaux à 5.

## Comparer deux groupes
Pour comparer deux moyennes ou deux proportions, on ramène la différence à son erreur-type et on compare au seuil. Pour des échantillons appariés (avant et après), on teste la moyenne des différences.

> Retenir : on rejette H0 quand la statistique tombe dans la région critique, avec un risque α fixé ; ne pas rejeter H0 ne la prouve pas.

!> L’erreur classique : interpréter la p-value comme la probabilité que H0 soit vraie. C’est la probabilité des données sous H0.

## Cas pratique
*Situation.* Un tableau croisé de 100 personnes : parmi 50 hommes, 30 utilisent un service (20 non) ; parmi 50 femmes, 20 l’utilisent (30 non). Les usages dépendent-ils du sexe, au seuil de 5 % ?

*Analyse.* Totaux : 50 utilisateurs, 50 non-utilisateurs. Effectif théorique de chaque case : 50 × 50 / 100 = 25. Écart de chaque case : 5. χ² = 4 × (5² / 25) = 4 × 1 = **4,0**. Degrés de liberté : (2 − 1) × (2 − 1) = 1 ; valeur critique à 5 % : 3,84. Comme 4,0 > 3,84, on rejette l’indépendance.

*Conclusion.* L’usage du service dépend significativement du sexe au seuil de 5 %.`,
          },
          questions: [
            ['Qu’est-ce que l’hypothèse nulle H0 ?', ['L’hypothèse de référence : absence d’effet ou d’écart', 'L’hypothèse que l’on veut prouver', 'Une hypothèse toujours fausse', 'Le résultat de l’échantillon'], 0, 'On cherche à voir si les données permettent de la rejeter.'],
            ['Quelle erreur commet-on en rejetant H0 alors qu’elle est vraie ?', ['L’erreur de 1re espèce', 'L’erreur de 2e espèce', 'Une erreur de calcul', 'Aucune erreur'], 0, 'Son risque est α.'],
            ['Que représente la puissance d’un test ?', ['La probabilité de rejeter H0 quand elle est fausse', 'La probabilité de rejeter H0 quand elle est vraie', 'La taille de l’échantillon', 'La valeur de z'], 0, 'Puissance = 1 − β.'],
            ['Au seuil de 5 %, quel est le seuil critique d’un test bilatéral sur une moyenne (loi normale) ?', ['1,645', '1,96', '2,576', '3,84'], 1, 'On rejette H0 si |z| dépasse 1,96.'],
            ['x̄ = 52, μ0 = 50, σ = 10, n = 100. Quelle est la valeur de z ?', ['0,2', '1', '2', '20'], 2, 'z = (52 − 50) / (10 / 10) = 2.'],
            ['Avec z = 2, quelle est la décision au seuil de 5 % en bilatéral ?', ['On rejette H0', 'On conserve H0', 'On ne peut pas décider', 'On accepte H1 avec certitude'], 0, '2 > 1,96 : z est dans la région de rejet.'],
            ['Que représente la p-value ?', ['La probabilité d’un résultat au moins aussi extrême sous H0', 'La probabilité que H0 soit vraie', 'La probabilité que H1 soit vraie', 'Le niveau de confiance'], 0, 'Elle se compare à α : on rejette H0 si p < α.'],
            ['On obtient p = 0,03 avec α = 0,05. Que décide-t-on ?', ['On rejette H0', 'On conserve H0', 'On refait le tirage', 'On augmente α à 0,01'], 0, 'p est inférieur à α.'],
            ['Quelle statistique utilise-t-on pour tester l’indépendance de deux variables qualitatives ?', ['Le khi-deux', 'Le z de proportion', 'Le coefficient de Pearson', 'Le t de Student'], 0, 'Le khi-deux compare effectifs observés et théoriques.'],
            ['Comment calcule-t-on l’effectif théorique d’une case ?', ['Total ligne × total colonne / total général', 'Total ligne + total colonne', 'Effectif observé / 2', 'Moyenne de la ligne'], 0, 'C’est l’effectif attendu sous l’hypothèse d’indépendance.'],
            ['Un tableau croisé comporte 3 lignes et 4 colonnes. Combien de degrés de liberté ?', ['6', '7', '11', '12'], 0, '(3 − 1) × (4 − 1) = 6.'],
            ['χ² = 4 avec 1 degré de liberté, valeur critique 3,84. Que conclure ?', ['Rejet de l’indépendance au seuil de 5 %', 'Conservation de l’indépendance', 'Les variables sont corrélées à 100 %', 'Le test est invalide'], 0, '4 > 3,84 : le lien est significatif au seuil de 5 %.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’enquête et le traitement des données',
          axe: 'Mathématiques et statistiques — 3e année',
          lecon: {
            titre: 'Questionnaire, biais, pondération et analyse descriptive',
            cours: `Une **enquête** produit des données par interrogation d’un échantillon. Sa qualité dépend autant de la conception que du traitement.

## Les étapes d’une enquête
1. **Problématique et hypothèses** : que veut-on savoir ?
2. **Choix de la population et de l’échantillon**.
3. **Conception du questionnaire**, avec un **pré-test** sur quelques personnes.
4. **Passation** : en face à face, par téléphone, en ligne (auto-administré), par courrier.
5. **Codage et apurement** : contrôle des valeurs aberrantes, des réponses manquantes, des doublons.
6. **Dépouillement et analyse**, puis **restitution** des résultats.

## Le questionnaire
Les questions sont **ouvertes** (réponse libre, codée ensuite), **fermées** (choix unique ou multiple) ou en **échelle** (échelle de Likert : de « pas du tout d’accord » à « tout à fait d’accord »). Les consignes : des questions courtes, une seule idée par question, aucun mot orientant, des modalités exhaustives et exclusives.

## Les biais
| Biais | Cause | Remède |
| **Couverture** | La base de sondage oublie une partie de la population | Compléter la base |
| **Non-réponse** | Ceux qui répondent diffèrent de ceux qui ne répondent pas | Relances, redressement |
| **Désirabilité sociale** | Le répondant veut donner une bonne image | Questions neutres, anonymat |
| **Formulation et ordre** | Les mots ou l’enchaînement orientent | Pré-test, rotation des questions |

## La pondération (redressement)
Quand la structure de l’échantillon s’écarte de celle de la population, on affecte à chaque répondant un **coefficient** : **part dans la population / part dans l’échantillon**.

## Les variables et les résumés
Une variable est **qualitative** (nominale ou ordinale) ou **quantitative** (discrète ou continue). Les résumés dépendent du type :
- **tri à plat** : fréquences d’une variable ; **tri croisé** : tableau de deux variables, avec pourcentages en ligne ou en colonne ;
- **position** : moyenne, médiane, mode, quartiles ;
- **dispersion** : étendue, variance, écart-type, **coefficient de variation = écart-type / moyenne** ;
- **liaison** entre deux variables quantitatives : coefficient de corrélation de Pearson **r** compris entre −1 et 1 ; **r²** est la part de variance expliquée. Une **corrélation** n’établit pas une **causalité**.

La **régression linéaire simple** ajuste une droite y = a x + b ; la pente a = covariance(x, y) / variance(x).

## Outils et cadre légal
Les enquêtes se traitent avec un tableur ou des logiciels statistiques (R, SPSS, Sphinx). Le cadre légal comprend le **règlement général sur la protection des données (RGPD)**, applicable depuis le 25 mai 2018, et la **loi Informatique et Libertés** de 1978 : information et consentement des personnes, minimisation des données, anonymisation. Le **secret statistique** protège les données individuelles collectées par la statistique publique (loi du 7 juin 1951).

> Retenir : une bonne enquête combine un échantillon maîtrisé, un questionnaire neutre, un traitement rigoureux et le respect de la vie privée.

!> L’erreur classique : conclure qu’une corrélation prouve une cause. Deux variables peuvent évoluer ensemble à cause d’un facteur commun.

## Cas pratique
*Situation.* Un échantillon compte 20 % d’hommes et 80 % de femmes, alors que la population est à 50 % d’hommes et 50 % de femmes. 50 % des hommes et 75 % des femmes se déclarent satisfaits.

*Analyse.* Résultat brut : 0,2 × 50 % + 0,8 × 75 % = 10 + 60 = 70 %. Coefficients : hommes 50 / 20 = 2,5 ; femmes 50 / 80 = 0,625. Résultat redressé : 0,5 × 50 % + 0,5 × 75 % = 25 + 37,5 = **62,5 %**. Le résultat brut surestime la satisfaction car les femmes, plus satisfaites, sont surreprésentées.

*Conclusion.* Après pondération, le taux de satisfaction est de 62,5 %.`,
          },
          questions: [
            ['Quelle est la première étape d’une enquête ?', ['Définir la problématique et les hypothèses', 'Envoyer le questionnaire', 'Calculer la moyenne', 'Publier les résultats'], 0, 'On précise d’abord ce que l’on veut savoir.'],
            ['À quoi sert un pré-test du questionnaire ?', ['Détecter les questions mal comprises avant l’enquête', 'Remplacer l’échantillon', 'Calculer la marge d’erreur', 'Anonymiser les données'], 0, 'On l’applique sur quelques personnes pour corriger le questionnaire.'],
            ['Que désigne l’échelle de Likert ?', ['Une échelle d’accord graduée', 'Une échelle de prix', 'Une échelle géographique', 'Une échelle d’âge'], 0, 'Elle va de « pas du tout d’accord » à « tout à fait d’accord ».'],
            ['Qu’est-ce que le biais de non-réponse ?', ['Les répondants diffèrent systématiquement des non-répondants', 'Une erreur de calcul', 'Une base de sondage trop grande', 'Un questionnaire trop court'], 0, 'Il fausse les résultats si la non-réponse est liée au sujet.'],
            ['Que désigne la désirabilité sociale ?', ['La tendance à donner une réponse valorisante', 'Le désir de répondre vite', 'La hausse du taux de réponse', 'L’anonymat des réponses'], 0, 'Elle biaise les réponses aux questions sensibles.'],
            ['Quelle formule donne le coefficient de pondération ?', ['Part dans la population / part dans l’échantillon', 'Part dans l’échantillon / part dans la population', 'Effectif total / 100', 'Moyenne / écart-type'], 0, 'Un groupe sous-représenté reçoit un coefficient supérieur à 1.'],
            ['Les femmes forment 50 % de la population et 40 % de l’échantillon. Quel est leur coefficient ?', ['0,8', '1,25', '10', '2'], 1, '50 / 40 = 1,25.'],
            ['Quel est le coefficient de variation ?', ['Écart-type divisé par la moyenne', 'Moyenne divisée par l’écart-type', 'Variance moins moyenne', 'Médiane divisée par la moyenne'], 0, 'Il mesure la dispersion relative.'],
            ['Écart-type de 5 et moyenne de 20. Quel est le coefficient de variation ?', ['4', '0,25', '25', '100'], 1, '5 / 20 = 0,25, soit 25 %.'],
            ['Entre quelles valeurs se situe le coefficient de corrélation de Pearson ?', ['−1 et 1', '0 et 100', '0 et 1 seulement', '−100 et 100'], 0, 'Proche de ±1, la liaison linéaire est forte ; proche de 0, elle est faible.'],
            ['Que signifie r = 0,8 ?', ['r² = 0,64 : 64 % de la variance sont expliqués linéairement', 'Il y a 80 % de chances de causalité', 'La pente est égale à 0,8', 'Les variables sont indépendantes'], 0, 'Le coefficient de détermination est le carré de r.'],
            ['Quel règlement européen encadre la protection des données personnelles depuis le 25 mai 2018 ?', ['Le RGPD', 'Le traité de Lisbonne', 'La directive Bolkestein', 'Le règlement Rome I'], 0, 'Le RGPD impose information, consentement et minimisation des données.'],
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
