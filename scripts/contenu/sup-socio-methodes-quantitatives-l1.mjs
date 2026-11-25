// MÉTHODES QUANTITATIVES — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-methodes-quantitatives`, classe « L1 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-methodes-quantitatives',
  nom: 'Méthodes quantitatives',

  titreMigration: 'MÉTHODES QUANTITATIVES L1 SOCIO — TABLEAUX, STATISTIQUES DESCRIPTIVES, SOURCES (3 chapitres)',

  motif: `Contenu de la matière socio-methodes-quantitatives de la licence de sociologie,
première année (classe « L1 socio »).

Trois chapitres : lire un tableau statistique ; les statistiques descriptives ; les grandes
sources (INSEE et enquêtes publiques). Chaque chapitre : une leçon rédigée au niveau L1,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Lire un tableau statistique',
          axe: 'Méthodes quantitatives — 1re année',
          lecon: {
            titre: 'Effectifs, pourcentages en ligne et en colonne, points et pourcentages',
            cours: `Un **tableau statistique** met en forme des données chiffrées. Savoir le lire est la compétence de base du sociologue quantitativiste : on y repère ce qui est mesuré, sur qui, et comment les chiffres sont calculés.

## Les éléments à identifier
Avant toute interprétation, on relève :
1. le **titre** : de quoi parle le tableau ?
2. la **source** : qui a produit les données, quelle enquête, quelle année ?
3. le **champ** (ou population de référence) : sur qui porte-t-il (par exemple « les personnes de 15 ans ou plus vivant en France ») ?
4. l’**unité** : effectifs, pourcentages, euros, années ?
5. les **variables** en lignes et en colonnes ;
6. la **lecture** (phrase exacte qui traduit une case du tableau).

## Effectifs et marges
L’**effectif** est le nombre d’individus dans une case. Les totaux en bordure (les **marges**) donnent la répartition de chaque variable prise isolément. Dans un tableau croisé, chaque case est l’intersection d’une modalité de la ligne et d’une modalité de la colonne.

## Trois façons de calculer un pourcentage
La formule est toujours : pourcentage = (effectif de la case ÷ effectif de référence) × 100. Le choix de la référence change tout.

| | Boursiers | Non boursiers | Total |
| Femmes | 120 | 180 | 300 |
| Hommes | 60 | 140 | 200 |
| Total | 180 | 320 | 500 |

Exemple fictif : enquête auprès de 500 étudiants.
- **Pourcentage en ligne** (référence : le total de la ligne) : parmi les femmes, 120 ÷ 300 × 100 = **40 %** sont boursières ; parmi les hommes, 60 ÷ 200 × 100 = **30 %**. On compare 40 % et 30 % : les femmes sont plus souvent boursières que les hommes.
- **Pourcentage en colonne** (référence : le total de la colonne) : parmi les boursiers, 120 ÷ 180 × 100 = **66,7 %** sont des femmes ; parmi les non-boursiers, 180 ÷ 320 × 100 = **56,25 %**.
- **Pourcentage du total** : 120 ÷ 500 × 100 = **24 %** des étudiants sont à la fois femmes et boursières.

Règle : on calcule les pourcentages **dans le sens de la variable explicative**, et on **compare** les pourcentages de même type entre lignes (ou colonnes).

## Points de pourcentage ou pourcentage ?
Si une proportion passe de 30 % à 40 %, l’écart est de **10 points de pourcentage**, et la hausse relative est de (40 − 30) ÷ 30 × 100 = **33,3 %**. Confondre les deux est une faute fréquente.

## Autres calculs utiles
- **Taux de variation** = (valeur finale − valeur initiale) ÷ valeur initiale × 100.
- **Coefficient multiplicateur** = valeur finale ÷ valeur initiale ; une hausse de 25 % correspond à un coefficient de 1,25.
- Une **part** ne dépasse jamais 100 % ; un **rapport** (par exemple 1 pour 3) s’exprime autrement.

## Pièges de lecture
- Oublier le **champ** : un chiffre n’a de sens que pour la population qu’il décrit.
- Prendre une **corrélation** pour une **causalité**.
- Comparer des pourcentages à **bases différentes** sans le dire.
- Ignorer les **arrondis** : un total peut valoir 99,9 ou 100,1.

> Lire un tableau, c’est savoir quelle question il pose, sur qui, et quel pourcentage compare quoi.

!> L’erreur classique : mal choisir le sens du pourcentage. Dire « 66,7 % des boursiers sont des femmes » n’est pas équivalent à « 40 % des femmes sont boursières ».

## Cas pratique
*Exemple fictif.* Sur le tableau précédent, un étudiant écrit : « Les femmes sont plus souvent boursières que les hommes, car 120 est supérieur à 60. »

*Analyse.* Il compare des effectifs, alors que les groupes n’ont pas la même taille (300 femmes, 200 hommes). La bonne comparaison est celle des pourcentages en ligne : 40 % contre 30 %.

*Conclusion.* Bonne lecture : « Parmi les 300 femmes, 40 % sont boursières ; parmi les 200 hommes, 30 % le sont, soit un écart de 10 points. »`,
          },
          questions: [
            ['Que désigne le champ d’un tableau statistique ?', ['La population sur laquelle porte le tableau', 'Le nombre de colonnes', 'La couleur du graphique', 'La date de publication'], 0, 'Le champ précise qui est concerné, ce qui conditionne l’interprétation.'],
            ['Quelle est la formule d’un pourcentage ?', ['(effectif de la case ÷ effectif de référence) × 100', 'effectif de la case + effectif de référence', '(effectif de référence ÷ effectif de la case) × 100', 'effectif de la case × 10'], 0, 'On rapporte la partie à la référence puis on multiplie par 100.'],
            ['Dans le tableau fictif, quel est le pourcentage de femmes boursières parmi les femmes ?', ['40 %', '24 %', '66,7 %', '30 %'], 0, '120 ÷ 300 × 100 = 40 %.'],
            ['Dans le tableau fictif, quel est le pourcentage d’hommes boursiers parmi les hommes ?', ['30 %', '60 %', '33,3 %', '12 %'], 0, '60 ÷ 200 × 100 = 30 %.'],
            ['Dans le tableau fictif, quelle part des boursiers sont des femmes ?', ['66,7 %', '40 %', '60 %', '24 %'], 0, '120 ÷ 180 × 100 = 66,7 %.'],
            ['Dans le tableau fictif, quelle part de l’ensemble des 500 étudiants sont des hommes non boursiers ?', ['28 %', '40 %', '14 %', '43,75 %'], 0, '140 ÷ 500 × 100 = 28 %.'],
            ['Une proportion passe de 20 % à 25 %. Quelle est la variation en points de pourcentage ?', ['5 points', '25 points', '20 points', '0,25 point'], 0, '25 − 20 = 5 points.'],
            ['Une proportion passe de 20 % à 25 %. Quelle est la hausse relative ?', ['25 %', '5 %', '20 %', '125 %'], 0, '(25 − 20) ÷ 20 × 100 = 25 %.'],
            ['Un prix augmente de 10 %. Quel est le coefficient multiplicateur ?', ['1,10', '0,10', '10', '1,01'], 0, 'Une hausse de 10 % revient à multiplier par 1,10.'],
            ['Un revenu passe de 1 600 à 2 000 euros. Quel est le taux de variation ?', ['25 %', '20 %', '40 %', '400 %'], 0, '(2 000 − 1 600) ÷ 1 600 × 100 = 25 %.'],
            ['Pour comparer deux groupes de tailles différentes, il faut comparer des effectifs bruts.', ['Vrai', 'Faux'], 1, 'Il faut comparer des pourcentages calculés sur la taille de chaque groupe.'],
            ['Dans un tableau croisé, on veut comparer la réussite à un examen entre filles et garçons. Dans quel sens calcule-t-on les pourcentages ?', ['Sur le total de chaque sexe (ligne ou colonne selon la disposition)', 'Sur le total général seulement', 'Sans calcul, avec les effectifs', 'Sur le total de la population française'], 0, 'On rapporte les réussites à l’effectif de chaque sexe, variable explicative.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les statistiques descriptives',
          axe: 'Méthodes quantitatives — 1re année',
          lecon: {
            titre: 'Moyenne, médiane, mode, dispersion et déciles',
            cours: `Les **statistiques descriptives** résument une série de données par quelques indicateurs. On distingue les **indicateurs de position** (autour de quelle valeur se situent les données) et les **indicateurs de dispersion** (à quel point elles sont étalées).

## Types de variables
- **Quantitative** : une valeur numérique (âge, revenu), **discrète** (nombre entier : nombre d’enfants) ou **continue** (taille, salaire).
- **Qualitative** : des modalités sans valeur numérique (profession, sexe), **nominale** ou **ordinale** (ordonnée : niveau de diplôme).

## Les indicateurs de position
- Le **mode** : la valeur la plus fréquente.
- La **moyenne** : somme des valeurs ÷ nombre de valeurs. Elle est sensible aux valeurs extrêmes.
- La **médiane** : valeur qui partage la série ordonnée en deux moitiés égales. Pour un nombre pair de valeurs, c’est la moyenne des deux valeurs centrales.
- Les **quartiles** (Q1, Q3) découpent en quarts ; les **déciles** (D1 à D9) en dixièmes.

## Exemple : moyenne et médiane
Exemple fictif : cinq salaires mensuels, en euros : 1 200 ; 1 300 ; 1 400 ; 1 500 ; 3 600.
- Moyenne = (1 200 + 1 300 + 1 400 + 1 500 + 3 600) ÷ 5 = 9 000 ÷ 5 = **1 800 euros**.
- Médiane = valeur centrale = **1 400 euros**.
La valeur extrême (3 600) tire la moyenne vers le haut : c’est pourquoi, pour décrire les revenus, on préfère souvent la **médiane**.

## Les indicateurs de dispersion
- L’**étendue** : maximum − minimum.
- La **variance** : moyenne des carrés des écarts à la moyenne.
- L’**écart-type** : racine carrée de la variance, exprimé dans l’unité de la variable.
- L’**écart interquartile** : Q3 − Q1.
- Le **rapport interdécile** : D9 ÷ D1, qui compare le haut et le bas de la distribution.

## Calcul détaillé
Exemple fictif : la série 2, 4, 4, 4, 5, 5, 7, 9 (8 valeurs).
1. Moyenne = (2 + 4 + 4 + 4 + 5 + 5 + 7 + 9) ÷ 8 = 40 ÷ 8 = **5**.
2. Écarts à la moyenne : −3 ; −1 ; −1 ; −1 ; 0 ; 0 ; 2 ; 4.
3. Carrés des écarts : 9 ; 1 ; 1 ; 1 ; 0 ; 0 ; 4 ; 16, soit une somme de 32.
4. Variance = 32 ÷ 8 = **4**.
5. Écart-type = racine de 4 = **2**.
6. Médiane = (4 + 5) ÷ 2 = **4,5** ; mode = **4** ; étendue = 9 − 2 = **7**.

## Moyenne pondérée
Quand les valeurs ont des effectifs différents, on pondère. Exemple fictif : 10 salariés à 1 500 euros et 5 salariés à 2 400 euros. Moyenne = (10 × 1 500 + 5 × 2 400) ÷ 15 = (15 000 + 12 000) ÷ 15 = 27 000 ÷ 15 = **1 800 euros**.

## Les inégalités : rapport interdécile et courbe de Lorenz
Si D1 = 1 000 euros et D9 = 3 000 euros, le rapport interdécile vaut 3 : les 10 % les plus aisés (limite basse) gagnent au moins trois fois ce que gagnent au plus les 10 % les plus modestes. La **courbe de Lorenz** et le **coefficient de Gini** (de 0, égalité parfaite, à 1, inégalité maximale) synthétisent la concentration d’un revenu.

## Représentations graphiques
Histogramme (variable quantitative continue), diagramme en barres (variable qualitative), diagramme circulaire (parts d’un tout), boîte à moustaches (médiane et quartiles).

> La moyenne résume, la médiane protège des valeurs extrêmes, l’écart-type dit à quel point la moyenne est représentative.

!> L’erreur classique : parler de « revenu moyen » pour décrire la situation « typique ». Dans une distribution très inégale, la médiane est plus fidèle.

## Cas pratique
*Exemple fictif.* Un quartier compte 9 foyers à 2 000 euros de revenu mensuel et un foyer à 12 000 euros. Un journal écrit : « Le revenu moyen du quartier est de 3 000 euros. »

*Analyse.* Moyenne = (9 × 2 000 + 12 000) ÷ 10 = 30 000 ÷ 10 = 3 000 euros : le calcul est exact. Mais la médiane vaut 2 000 euros, et 9 foyers sur 10 sont à 2 000 euros.

*Conclusion.* La moyenne est tirée par une valeur extrême ; la médiane décrit mieux la situation du foyer typique. Il faut donner les deux, avec la dispersion.`,
          },
          questions: [
            ['Que mesure la médiane ?', ['La valeur qui partage la série ordonnée en deux moitiés égales', 'La valeur la plus fréquente', 'La somme des valeurs', 'L’écart entre le minimum et le maximum'], 0, 'La moitié des valeurs lui est inférieure ou égale, l’autre moitié supérieure ou égale.'],
            ['Quelle est la moyenne de 4, 6 et 8 ?', ['6', '5', '8', '18'], 0, '(4 + 6 + 8) ÷ 3 = 6.'],
            ['Quelle est la médiane de 3, 5, 9, 11, 20 ?', ['9', '11', '5', '9,6'], 0, 'La valeur centrale de cinq valeurs ordonnées est la troisième : 9.'],
            ['Quelle est la médiane de 2, 4, 6, 10 ?', ['5', '6', '4', '10'], 0, 'Pour un nombre pair de valeurs, on prend la moyenne des deux valeurs centrales : (4 + 6) ÷ 2 = 5.'],
            ['Quel est le mode de 1, 2, 2, 3, 3, 3, 4 ?', ['3', '2', '4', '2,57'], 0, 'Le mode est la valeur la plus fréquente : 3 apparaît trois fois.'],
            ['Quelle est l’étendue de la série 12, 15, 20, 31 ?', ['19', '31', '12', '16,5'], 0, '31 − 12 = 19.'],
            ['Dans la série 2, 4, 4, 4, 5, 5, 7, 9, quel est l’écart-type ?', ['2', '4', '5', '32'], 0, 'La variance vaut 4, donc l’écart-type est sa racine : 2.'],
            ['Pourquoi préfère-t-on souvent la médiane à la moyenne pour décrire les revenus ?', ['Elle est peu sensible aux valeurs extrêmes', 'Elle est toujours plus grande', 'Elle est plus facile à écrire', 'Elle ne dépend pas des données'], 0, 'Quelques très hauts revenus tirent la moyenne vers le haut.'],
            ['Que compare le rapport interdécile D9 ÷ D1 ?', ['Le haut et le bas de la distribution', 'Deux années différentes', 'La moyenne et la médiane', 'Les femmes et les hommes'], 0, 'Il rapporte le seuil des 10 % les plus aisés (D9) à la limite haute des 10 % les plus modestes (D1).'],
            ['10 salariés gagnent 1 500 euros et 5 salariés 2 400 euros. Quelle est la moyenne ?', ['1 800 euros', '1 950 euros', '2 000 euros', '1 500 euros'], 0, '(10 × 1 500 + 5 × 2 400) ÷ 15 = 27 000 ÷ 15 = 1 800.'],
            ['Un coefficient de Gini de 0 correspond à une égalité parfaite.', ['Vrai', 'Faux'], 0, 'Le coefficient de Gini va de 0, égalité parfaite, à 1, inégalité maximale.'],
            ['Le niveau de diplôme (aucun, bac, licence, master) est une variable…', ['Qualitative ordinale', 'Quantitative continue', 'Qualitative nominale', 'Quantitative discrète'], 0, 'Les modalités sont ordonnées sans être mesurées par un nombre.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les grandes sources : INSEE et enquêtes publiques',
          axe: 'Méthodes quantitatives — 1re année',
          lecon: {
            titre: 'Où trouver des données fiables sur la société française ?',
            cours: `Le sociologue qui travaille sur des données chiffrées s’appuie rarement sur ses propres enquêtes : il utilise souvent des **sources publiques**, produites par des institutions statistiques. Connaître ces sources et leurs limites est indispensable.

## L’INSEE et le service statistique public
L’**INSEE** (Institut national de la statistique et des études économiques), créé en **1946**, produit les chiffres officiels sur la population, l’emploi, les revenus, les prix et les entreprises. Autour de lui, des services statistiques ministériels (les **SSM**) produisent des statistiques sectorielles :
| Organisme | Domaine |
| **INSEE** | Population, emploi, revenus, prix, comptes nationaux |
| **DREES** | Santé, solidarité, minima sociaux |
| **DEPP** | Éducation (ministère de l’Éducation nationale) |
| **DARES** | Travail, emploi, formation |
| **INED** (créé en 1945) | Recherche démographique |
| **Eurostat** | Statistiques européennes |

## Recensement et enquêtes
- Le **recensement de la population** compte les habitants et décrit leurs caractéristiques (âge, logement, activité). Depuis 2004, il est réalisé **chaque année** par roulement : les communes de moins de 10 000 habitants sont enquêtées par cinquième chaque année (une enquête exhaustive tous les cinq ans), les communes plus grandes interrogent chaque année un échantillon d’environ 8 % des logements.
- L’**enquête Emploi** (enquête en continu auprès des ménages) mesure le chômage selon la définition du **Bureau international du travail (BIT)**. Un **chômeur** BIT est une personne de 15 ans ou plus qui est sans emploi, disponible dans les deux semaines et qui recherche activement un emploi (ou en a trouvé un qui commence dans moins de trois mois).
- L’enquête **Budget de famille** décrit les dépenses des ménages.
- L’enquête **Trajectoires et origines** (INED-INSEE, 2008-2009) étudie les liens entre origine, migration et conditions de vie.

## Le calcul du taux de chômage
Formule : taux de chômage = (nombre de chômeurs ÷ population active) × 100, où la **population active** regroupe les personnes en emploi et les chômeurs.

Exemple fictif : 3 millions de chômeurs et 27 millions de personnes en emploi. Population active = 3 + 27 = 30 millions. Taux de chômage = 3 ÷ 30 × 100 = **10 %**.

## Données d’enquête et données administratives
- Les **enquêtes par sondage** interrogent un échantillon : elles sont précises mais soumises à une marge d’erreur.
- Les **données administratives** viennent de la gestion courante (déclarations fiscales, fichiers de la sécurité sociale) : elles sont très nombreuses, mais construites pour un usage administratif, non pour la recherche.
- Les **enquêtes exhaustives** (recensement) interrogent toute la population.

## Accès aux données
Les données publiques sont accessibles sur le site de l’INSEE, sur **data.gouv.fr** (portail de l’État pour les données ouvertes) et auprès de plateformes d’archives de la recherche. Les fichiers individuels sont anonymisés, et l’usage des données personnelles est encadré par la **CNIL** et le **RGPD**.

## Lire une source avec esprit critique
Pour toute donnée, on vérifie : qui produit, quand, avec quelle définition (par exemple, « chômeur » au sens du BIT n’est pas « inscrit à France Travail »), sur quel champ, avec quelle marge d’erreur.

> Un chiffre n’a de sens qu’avec sa définition et son champ : la source fait partie de la donnée.

!> L’erreur classique : comparer deux « taux de chômage » sans vérifier qu’ils reposent sur la même définition (BIT ou inscriptions administratives).

## Cas pratique
*Situation.* Une étudiante veut étudier l’évolution du taux d’emploi des 25-34 ans sur vingt ans. Elle hésite entre un sondage d’opinion en ligne et les séries de l’enquête Emploi de l’INSEE.

*Analyse.* L’enquête Emploi est réalisée en continu avec une méthodologie constante et un large échantillon : elle permet une comparaison dans le temps. Le sondage en ligne, fait auprès de volontaires, n’est pas représentatif et ne mesure pas l’emploi avec la même définition.

*Conclusion.* Elle choisira l’enquête Emploi, en précisant le champ, la définition du BIT et la marge d’erreur.`,
          },
          questions: [
            ['En quelle année l’INSEE est-il créé ?', ['1946', '1900', '1968', '1982'], 0, 'L’INSEE est créé en 1946.'],
            ['Quel organisme est spécialisé dans la recherche démographique ?', ['L’INED', 'La DEPP', 'La DARES', 'La CNIL'], 0, 'L’Institut national d’études démographiques est créé en 1945.'],
            ['Quelle enquête mesure le chômage au sens du BIT ?', ['L’enquête Emploi', 'Le recensement', 'Budget de famille', 'Le baromètre d’opinion'], 0, 'L’enquête Emploi en continu fournit le taux de chômage au sens du BIT.'],
            ['Quel est le critère d’un chômeur au sens du BIT ?', ['Sans emploi, disponible et recherchant activement un emploi', 'Inscrit à France Travail', 'Âgé de plus de 60 ans', 'Sans diplôme'], 0, 'Il faut être sans emploi, disponible et en recherche active (ou avoir trouvé un emploi à venir).'],
            ['Avec 3 millions de chômeurs et 27 millions de personnes en emploi, quel est le taux de chômage ?', ['10 %', '11,1 %', '9 %', '30 %'], 0, '3 ÷ (3 + 27) × 100 = 10 %.'],
            ['Avec 2 millions de chômeurs et 38 millions de personnes en emploi, quel est le taux de chômage ?', ['5 %', '5,3 %', '2 %', '20 %'], 0, '2 ÷ 40 × 100 = 5 %.'],
            ['Que regroupe la population active ?', ['Les personnes en emploi et les chômeurs', 'Tous les habitants', 'Seulement les salariés', 'Les retraités'], 0, 'Elle additionne actifs occupés et chômeurs.'],
            ['Quel est le principe du recensement depuis 2004 ?', ['Une collecte annuelle par roulement', 'Un comptage tous les dix ans', 'Un sondage en ligne', 'Une déclaration fiscale'], 0, 'Chaque année, une partie des communes ou des logements est enquêtée.'],
            ['Que désigne le service DREES ?', ['Les statistiques de santé et de solidarité', 'Les statistiques de l’éducation', 'Les statistiques de la défense', 'Les prix à la consommation'], 0, 'La DREES est le service statistique des ministères sociaux.'],
            ['Quel portail de l’État propose des données publiques ouvertes ?', ['data.gouv.fr', 'legifrance.fr', 'service-public.fr', 'education.gouv.fr'], 0, 'data.gouv.fr est la plateforme ouverte des données publiques.'],
            ['Une donnée administrative a été conçue d’abord pour la recherche sociologique.', ['Vrai', 'Faux'], 1, 'Elle est produite pour la gestion administrative ; son usage en recherche suppose des précautions.'],
            ['Pourquoi ne peut-on pas comparer sans précaution le nombre d’inscrits à France Travail et le nombre de chômeurs au sens du BIT ?', ['Les définitions et les critères diffèrent', 'Ils sont toujours égaux', 'L’un est une enquête de l’ONU', 'L’un concerne uniquement les retraités'], 0, 'Les inscrits et les chômeurs BIT ne recouvrent pas la même population.'],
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
