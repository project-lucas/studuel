// MÉTHODES QUANTITATIVES — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-methodes-quantitatives`, classe « L2 socio ». Les trois titres de chapitres sont la clé
// en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-methodes-quantitatives',
  nom: 'Méthodes quantitatives',

  titreMigration: 'MÉTHODES QUANTITATIVES L2 SOCIO — QUESTIONNAIRE, ÉCHANTILLONNAGE, KHI-DEUX (3 chapitres)',

  motif: `Contenu de la matière socio-methodes-quantitatives de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : le questionnaire ; l’échantillonnage ; les tableaux croisés et le khi-deux.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu
(avec calculs posés), et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le questionnaire',
          axe: 'Méthodes quantitatives — 2e année',
          lecon: {
            titre: 'Construire, tester et administrer un questionnaire',
            cours: `Le **questionnaire** est l’instrument central de l’enquête par sondage : une suite de questions standardisées, posées dans les mêmes termes et dans le même ordre à tous les enquêtés, afin de rendre leurs réponses comparables et de les traiter statistiquement.

## De la problématique aux questions
On ne rédige pas un questionnaire avant d’avoir précisé la problématique et les hypothèses. Chaque question doit répondre à un **indicateur** d’une variable à mesurer (par exemple : la pratique religieuse mesurée par la fréquence de fréquentation d’un lieu de culte). Une question qui ne sert aucune hypothèse est à supprimer : elle allonge le questionnaire et fatigue l’enquêté.

## Types de questions
| Type | Principe | Avantage | Limite |
|---|---|---|---|
| Fermée à choix unique | Une seule réponse parmi une liste | Codage immédiat | Liste de modalités à bien choisir |
| Fermée à choix multiples | Plusieurs réponses possibles | Capte la pluralité | Analyse plus complexe |
| Ouverte | Réponse libre | Richesse, vocabulaire de l’enquêté | Codage coûteux, hétérogène |
| Échelle (Likert) | Degré d’accord sur une échelle ordonnée | Mesure d’opinion nuancée | Tendance à l’acquiescement |

L’échelle porte le nom de **Rensis Likert**, qui la propose en 1932 : typiquement cinq positions de « tout à fait d’accord » à « pas du tout d’accord ». Les modalités d’une question fermée doivent être **exhaustives** (tous les cas sont couverts) et **exclusives** (une réponse ne peut entrer dans deux modalités).

## Les règles de rédaction
- Un vocabulaire simple, sans jargon ni abréviation inconnue.
- **Une seule idée par question** : une question « double » (« Êtes-vous satisfait de votre salaire et de vos conditions de travail ? ») est ininterprétable.
- Pas de formulation **suggestive** ou **orientée** (« N’êtes-vous pas d’accord pour dire que… ? »).
- Pas de question trop vaste ou imprécise sur la période (préciser « au cours des 12 derniers mois »).
- Attention à la **désirabilité sociale** : l’enquêté tend à répondre ce qui est bien vu (revenus, vote, comportements stigmatisés).

## La structure
1. une introduction (objet, anonymat, durée) ;
2. des questions faciles et neutres en début ;
3. les questions sensibles plus loin, après la mise en confiance ;
4. des **questions filtres** (« Si oui, passez à… ») pour n’interroger que les personnes concernées ;
5. une fin sur les variables **signalétiques** (âge, sexe, diplôme, profession, commune) ;
6. des remerciements.

Les **effets d’ordre** (une question influence la suivante) sont connus : on les limite en plaçant les questions générales avant les questions précises, et parfois en alternant l’ordre des modalités selon les enquêtés.

## Le pré-test
Avant l’enquête, le questionnaire est **pré-testé** auprès d’un petit nombre de personnes proches de la population visée : on repère les questions mal comprises, les refus, la durée réelle.

## Modes d’administration
| Mode | Atout | Risque |
|---|---|---|
| Face à face | Taux de réponse élevé, enquêteur qui clarifie | Coût ; effet enquêteur |
| Téléphone | Rapidité, coût modéré | Couverture, lassitude |
| Auto-administré (papier) | Anonymat apparent | Faible retour |
| En ligne | Peu coûteux, rapide | Biais de sélection (accès, volontariat) |

Le **taux de réponse** est le rapport entre le nombre de questionnaires exploitables et le nombre de personnes sollicitées éligibles. Une non-réponse importante et non aléatoire biaise les résultats ; on l’atténue par des relances et des redressements.

!> L’erreur classique : poser une question sur ce qu’on voudrait savoir sans se demander ce que l’enquêté peut effectivement répondre. Une réponse n’est valide que si la question est comprise de la même manière par tous.

## Cas pratique
*Exemple fictif.* Un étudiant souhaite mesurer la satisfaction des usagers d’une bibliothèque universitaire. Il propose : « Êtes-vous satisfait des horaires et de la qualité des ouvrages ? Oui / Non. »

*Analyse.* La question est **double** : un usager satisfait des horaires mais pas des ouvrages ne peut répondre. De plus, la modalité « Oui / Non » est grossière. On scinde en deux questions, chacune avec une échelle à cinq positions (de « très satisfait » à « très insatisfait »), et on ajoute une modalité « ne sait pas » et une question filtre sur la fréquence de fréquentation.

*Conclusion.* Un bon questionnaire découpe chaque idée en une question simple, mesurable et univoque.`,
          },
          questions: [
            ['Qu’est-ce qui caractérise un questionnaire d’enquête par sondage ?', ['Les mêmes questions posées dans le même ordre à tous les enquêtés', 'Des questions différentes selon chaque enquêté', 'Un entretien libre', 'Une observation sans questions'], 0, 'La standardisation rend les réponses comparables.'],
            ['Qui propose en 1932 l’échelle d’attitudes à positions ordonnées couramment utilisée en sondage ?', ['Rensis Likert', 'Paul Lazarsfeld', 'Pierre Bourdieu', 'Adolphe Quetelet'], 0, 'L’échelle de Likert mesure un degré d’accord.'],
            ['Pourquoi la question « Êtes-vous satisfait de votre salaire et de vos conditions de travail ? » est-elle défectueuse ?', ['Elle pose deux questions en une', 'Elle est trop courte', 'Elle est ouverte', 'Elle ne contient pas de verbe'], 0, 'Une question double empêche de savoir à quoi se rapporte la réponse.'],
            ['Des modalités de réponse sont dites exclusives lorsque…', ['Une réponse ne peut entrer que dans une seule modalité', 'Elles couvrent tous les cas possibles', 'Elles sont rédigées par l’enquêteur', 'Elles sont toujours numériques'], 0, 'L’exclusivité évite les chevauchements ; l’exhaustivité garantit la couverture.'],
            ['Que désigne la désirabilité sociale ?', ['La tendance à répondre ce qui est bien vu', 'Le désir de participer à l’enquête', 'Le goût pour les statistiques', 'Le niveau de diplôme'], 0, 'Elle fausse les réponses sur les sujets sensibles.'],
            ['Quelle est la fonction d’une question filtre ?', ['N’interroger que les personnes concernées par la suite', 'Supprimer les questions sensibles', 'Mesurer le temps de réponse', 'Remplacer l’échantillon'], 0, 'Elle oriente l’enquêté vers les questions qui le concernent.'],
            ['Où place-t-on généralement les questions signalétiques (âge, diplôme, profession) ?', ['À la fin', 'Au tout début uniquement', 'Jamais', 'Au milieu des questions d’opinion'], 0, 'Elles sont généralement posées en fin de questionnaire, après la mise en confiance.'],
            ['À quoi sert le pré-test ?', ['Repérer les questions mal comprises avant l’enquête', 'Calculer le khi-deux', 'Tirer l’échantillon', 'Coder les réponses ouvertes'], 0, 'On l’applique à un petit groupe proche de la population visée.'],
            ['Un questionnaire en ligne diffusé par réseaux sociaux présente surtout le risque…', ['D’un biais de sélection', 'D’un effet enquêteur', 'D’un refus systématique', 'D’un codage impossible'], 0, 'Seuls les internautes volontaires et atteints répondent.'],
            ['La question « N’êtes-vous pas d’accord pour dire que le chômage est dû aux immigrés ? » est suggestive.', ['Vrai', 'Faux'], 0, 'La formulation oriente la réponse vers l’accord.'],
            ['Sur 800 personnes éligibles sollicitées, 520 questionnaires sont exploitables. Quel est le taux de réponse ?', ['65 %', '52 %', '80 %', '35 %'], 0, '520 divisé par 800 donne 0,65, soit 65 %.'],
            ['Pour limiter les effets d’ordre, on place généralement…', ['Les questions générales avant les questions précises', 'Les questions précises avant les générales', 'Les questions sensibles en premier', 'Les questions signalétiques en premier'], 0, 'Les questions précises risquent d’influencer les réponses aux questions générales.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’échantillonnage',
          axe: 'Méthodes quantitatives — 2e année',
          lecon: {
            titre: 'Tirer un échantillon et mesurer la précision d’une estimation',
            cours: `Interroger toute une population est coûteux, parfois impossible. On interroge alors un **échantillon**, c’est-à-dire une partie de la population, et l’on généralise (par **inférence**) à l’ensemble. Tout l’enjeu est que l’échantillon soit **représentatif** et que l’on connaisse la **précision** de l’estimation.

## Le vocabulaire
- **Population mère** : l’ensemble que l’on veut étudier (par exemple, les étudiants inscrits en licence en France).
- **Base de sondage** : la liste dont on tire les individus (fichier d’inscrits, annuaire, liste d’adresses). Si elle est incomplète, l’échantillon est biaisé dès le départ.
- **Unité statistique** : l’individu, le ménage, l’établissement…
- **Taux de sondage** : rapport entre la taille de l’échantillon n et celle de la population N.

## Méthodes probabilistes
Chaque unité a une **probabilité connue et non nulle** d’être tirée ; on peut calculer des marges d’erreur.
| Méthode | Principe |
|---|---|
| Aléatoire simple | Tirage au hasard, équiprobable, dans la base de sondage |
| Systématique | On prend une unité tous les k rangs après un point de départ aléatoire |
| Stratifiée | On divise la population en strates homogènes (classe d’âge, région), puis on tire dans chaque strate, souvent proportionnellement à son poids |
| Par grappes | On tire des groupes (écoles, communes), puis on interroge tout ou partie de chaque groupe |
| À plusieurs degrés | On tire d’abord des unités primaires (communes), puis, dans chacune, des unités secondaires (logements), etc. |

## La méthode des quotas
La méthode des **quotas** est dite **empirique** : on reproduit dans l’échantillon la structure de la population selon des variables connues (sexe, âge, profession, région), mais le choix des individus est laissé à l’enquêteur. Elle est rapide mais ne permet pas, en toute rigueur, de calculer une marge d’erreur ; on y recourt dans les sondages d’opinion. Dans les années 1930, George Gallup, avec des quotas, réussit à prédire la victoire de Roosevelt en 1936, alors que le *Literary Digest*, malgré plus de deux millions de réponses, se trompait : sa base de sondage (annuaires, listes d’automobilistes) sur-représentait les milieux aisés. Le nombre de réponses ne garantit pas la représentativité.

## Marge d’erreur et intervalle de confiance
Pour une proportion observée p dans un échantillon aléatoire de taille n, l’**intervalle de confiance à 95 %** est :

p ± 1,96 × racine carrée de [ p × (1 − p) / n ]

Le nombre 1,96 est le coefficient associé au niveau de confiance de 95 %. La demi-longueur de l’intervalle est la **marge d’erreur**. Elle est maximale quand p = 0,5.

| Taille n | Marge d’erreur (p = 0,5, 95 %) |
|---|---|
| 400 | environ ± 4,9 points |
| 1 000 | environ ± 3,1 points |
| 2 500 | environ ± 2,0 points |

Pour diviser la marge par deux, il faut multiplier l’échantillon par **quatre**. La taille de la population N influe peu, tant que le taux de sondage reste faible.

## Biais et redressement
Les **erreurs d’échantillonnage** (liées au hasard) se calculent ; les **biais** (base incomplète, non-réponse, volontariat) non. On corrige en partie par un **redressement** (pondération) pour que l’échantillon retrouve la structure connue de la population.

!> L’erreur classique : croire qu’un grand échantillon est forcément représentatif. Un petit échantillon bien tiré vaut mieux qu’un grand échantillon biaisé.

## Cas pratique
*Exemple fictif.* Sur 900 étudiants tirés au hasard, 360 déclarent travailler pendant l’année. Estimer la proportion dans la population avec un intervalle à 95 %.

*Calcul.* p = 360 / 900 = 0,40. Écart-type de la proportion : racine de (0,40 × 0,60 / 900) = racine de 0,000267, soit environ 0,0163. Marge : 1,96 × 0,0163 ≈ 0,032, soit 3,2 points.

*Conclusion.* La proportion d’étudiants qui travaillent est comprise entre environ 36,8 % et 43,2 %, avec 95 % de confiance.`,
          },
          questions: [
            ['Qu’appelle-t-on base de sondage ?', ['La liste à partir de laquelle on tire l’échantillon', 'Le résultat final du sondage', 'Le questionnaire', 'Le taux de réponse'], 0, 'Une base incomplète biaise l’échantillon dès l’origine.'],
            ['Dans un tirage aléatoire simple, chaque unité…', ['A la même probabilité d’être tirée', 'Est choisie par l’enquêteur', 'Est tirée selon son revenu', 'Est exclue si elle refuse'], 0, 'Le tirage est équiprobable dans la base de sondage.'],
            ['Que fait-on dans un échantillonnage stratifié ?', ['On tire dans des sous-groupes homogènes de la population', 'On interroge tous les habitants d’une commune', 'On laisse l’enquêteur choisir', 'On sélectionne les volontaires'], 0, 'On garantit la présence de chaque strate dans l’échantillon.'],
            ['La méthode des quotas est dite…', ['Empirique', 'Aléatoire simple', 'Exhaustive', 'Systématique'], 0, 'Le choix des individus n’est pas aléatoire, il est laissé à l’enquêteur.'],
            ['Quelle est la formule de l’intervalle de confiance à 95 % d’une proportion p ?', ['p ± 1,96 × racine de [p(1 − p)/n]', 'p ± 1,96 × n', 'p ± racine de p', 'p ± 3,84'], 0, 'Le coefficient 1,96 correspond à 95 % de confiance.'],
            ['Pour p = 0,5 et n = 1 000, la marge d’erreur à 95 % est d’environ…', ['3,1 points', '1,0 point', '6,2 points', '0,3 point'], 0, 'Racine de 0,25/1 000 = 0,0158, multiplié par 1,96 donne environ 0,031.'],
            ['Pour diviser par deux la marge d’erreur, il faut multiplier la taille de l’échantillon par…', ['Quatre', 'Deux', 'Huit', 'Dix'], 0, 'La marge varie comme l’inverse de la racine de n.'],
            ['Sur 400 personnes, 100 sont favorables à une mesure. Quelle est la proportion observée ?', ['25 %', '40 %', '4 %', '75 %'], 0, '100 divisé par 400 vaut 0,25.'],
            ['Pourquoi le Literary Digest s’est-il trompé en 1936 malgré plus de deux millions de réponses ?', ['Sa base de sondage sur-représentait les milieux aisés', 'Il n’a interrogé personne', 'Il a utilisé un échantillon trop petit', 'Il a refusé de publier'], 0, 'Un échantillon biaisé n’est pas rendu représentatif par sa taille.'],
            ['Un petit échantillon bien tiré peut valoir mieux qu’un grand échantillon biaisé.', ['Vrai', 'Faux'], 0, 'La représentativité dépend du mode de tirage, pas de la seule taille.'],
            ['Dans un sondage à plusieurs degrés, on tire par exemple…', ['D’abord des communes, puis des logements dans ces communes', 'Uniquement des individus connus', 'Les personnes les plus disponibles', 'Les volontaires d’un site web'], 0, 'On tire successivement des unités de plus en plus fines.'],
            ['Avec p = 0,40 et n = 900, l’intervalle de confiance à 95 % est environ…', ['de 36,8 % à 43,2 %', 'de 39,0 % à 41,0 %', 'de 30 % à 50 %', 'de 20 % à 60 %'], 0, 'La marge d’erreur est d’environ 3,2 points autour de 40 %.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les tableaux croisés et le khi-deux',
          axe: 'Méthodes quantitatives — 2e année',
          lecon: {
            titre: 'Croiser deux variables et tester leur indépendance',
            cours: `Un **tableau croisé** (ou tableau de contingence) présente la répartition conjointe de deux variables qualitatives : les modalités de l’une en lignes, celles de l’autre en colonnes. Chaque case contient un **effectif observé**. Les totaux en bordure sont les **marges**.

## Lire un tableau croisé : choisir le bon pourcentage
Les effectifs bruts se comparent mal ; on calcule des **pourcentages**. La règle est de les calculer **dans le sens de la variable explicative** (celle qu’on suppose influer sur l’autre), puis de comparer les pourcentages **d’une modalité à l’autre de cette variable**. Si le sexe est la variable explicative et la lecture la variable à expliquer, on calcule la part de lecteurs au sein de chaque sexe (pourcentage en ligne si les sexes sont en lignes).

## Exemple (fictif)
Enquête sur 200 étudiants : lecture régulière de livres selon le sexe.
| | Lit régulièrement | Ne lit pas | Total |
|---|---|---|---|
| Femmes | 70 | 50 | 120 |
| Hommes | 30 | 50 | 80 |
| Total | 100 | 100 | 200 |

Pourcentages en ligne : 70 / 120 = 58,3 % des femmes et 30 / 80 = 37,5 % des hommes lisent régulièrement, soit un écart de 20,8 points. Cet écart est-il dû au hasard de l’échantillon ? C’est ce que le **test du khi-deux** permet d’évaluer.

## Le test du khi-deux d’indépendance
**Hypothèse nulle H0** : les deux variables sont **indépendantes** (la répartition d’une variable ne dépend pas de l’autre).

**Étape 1 : effectifs théoriques.** Si H0 est vraie, l’effectif théorique de chaque case est :

(total de la ligne × total de la colonne) / total général

Ici : femmes qui lisent = 120 × 100 / 200 = 60 ; femmes qui ne lisent pas = 60 ; hommes qui lisent = 80 × 100 / 200 = 40 ; hommes qui ne lisent pas = 40.

**Étape 2 : le khi-deux.** On somme, sur toutes les cases, (observé − théorique)² / théorique :

khi-deux = 100/60 + 100/60 + 100/40 + 100/40 = 1,67 + 1,67 + 2,5 + 2,5 = 8,33

**Étape 3 : degrés de liberté.** ddl = (nombre de lignes − 1) × (nombre de colonnes − 1) = 1 × 1 = 1.

**Étape 4 : comparaison au seuil.** Seuils usuels :
| ddl | Seuil à 5 % | Seuil à 1 % |
|---|---|---|
| 1 | 3,84 | 6,63 |
| 2 | 5,99 | 9,21 |
| 3 | 7,81 | 11,34 |
| 4 | 9,49 | 13,28 |

Ici 8,33 dépasse 6,63 : on **rejette H0** au seuil de 1 % ; la relation entre sexe et lecture est statistiquement significative.

## Force de la relation : le V de Cramér
Le khi-deux dépend de la taille de l’échantillon ; on mesure la **force** par le **V de Cramér** :

V = racine de [ khi-deux / (n × min(lignes − 1, colonnes − 1)) ] = racine de (8,33 / 200) ≈ 0,20

V varie de 0 (indépendance) à 1 (liaison parfaite) ; 0,20 indique une liaison modérée à faible.

## Conditions et précautions
- Les effectifs théoriques doivent être **au moins égaux à 5** dans (presque) toutes les cases ; sinon, on regroupe des modalités.
- Le khi-deux **ne dit pas le sens de la relation** ni qu’elle est **causale** : une corrélation n’est pas une cause. Un troisième facteur peut jouer.
- Il se calcule sur des **effectifs**, jamais sur des pourcentages.

!> L’erreur classique : conclure à un lien parce que les pourcentages diffèrent, sans test. Un écart de quelques points sur un petit échantillon peut être dû au hasard.

## Cas pratique
*Exemple fictif.* Dans un tableau 3 × 4 (trois niveaux de diplôme, quatre modes de transport), le khi-deux vaut 14,2. La table donne pour ddl = 6 un seuil à 5 % de 12,59.

*Analyse.* ddl = (3 − 1) × (4 − 1) = 6. Comme 14,2 dépasse 12,59, on rejette l’indépendance au seuil de 5 %.

*Conclusion.* Le mode de transport varie significativement avec le diplôme ; il reste à décrire cette variation par les pourcentages.`,
          },
          questions: [
            ['Que contient chaque case d’un tableau croisé ?', ['Un effectif observé', 'Une moyenne', 'Un écart-type', 'Un coefficient de régression'], 0, 'La case croise une modalité de ligne et une de colonne.'],
            ['Dans quel sens calcule-t-on les pourcentages ?', ['Dans le sens de la variable explicative', 'Toujours en colonne', 'Toujours en ligne', 'Sur le total général seulement'], 0, 'On compare les pourcentages entre modalités de la variable explicative.'],
            ['Que postule l’hypothèse nulle du test du khi-deux d’indépendance ?', ['Les deux variables sont indépendantes', 'Les deux variables sont corrélées', 'L’échantillon est biaisé', 'La relation est causale'], 0, 'On cherche si les écarts observés peuvent s’expliquer par le seul hasard.'],
            ['Quel est l’effectif théorique d’une case dont la ligne totalise 150, la colonne 80, pour un total de 400 ?', ['30', '37,5', '12', '60'], 0, '150 × 80 / 400 = 30.'],
            ['Comment calcule-t-on le nombre de degrés de liberté d’un tableau de L lignes et C colonnes ?', ['(L − 1) × (C − 1)', 'L × C', 'L + C', 'L × C − 1'], 0, 'Pour un tableau 3 × 4, ddl = 2 × 3 = 6.'],
            ['Pour un tableau 2 × 2, le seuil du khi-deux à 5 % est de…', ['3,84', '5,99', '9,49', '12,59'], 0, 'Avec 1 degré de liberté, le seuil à 5 % est de 3,84.'],
            ['Un khi-deux de 2,1 avec 1 degré de liberté conduit à…', ['Ne pas rejeter l’indépendance à 5 %', 'Rejeter l’indépendance à 1 %', 'Conclure à une causalité', 'Refaire le sondage'], 0, '2,1 est inférieur à 3,84.'],
            ['Un khi-deux de 8,33 avec 1 ddl permet de rejeter l’indépendance au seuil de 1 %.', ['Vrai', 'Faux'], 0, 'Le seuil à 1 % pour 1 ddl est de 6,63, inférieur à 8,33.'],
            ['Dans l’exemple, quelle part des hommes lisent régulièrement (30 sur 80) ?', ['37,5 %', '30 %', '25 %', '58,3 %'], 0, '30 divisé par 80 vaut 0,375.'],
            ['Que mesure le V de Cramér ?', ['La force de la liaison entre deux variables qualitatives', 'La moyenne des effectifs', 'La taille de l’échantillon', 'Le nombre de degrés de liberté'], 0, 'Il varie de 0 à 1 et ne dépend pas directement de n.'],
            ['Quelle condition d’application est généralement exigée pour le khi-deux ?', ['Des effectifs théoriques d’au moins 5', 'Des effectifs observés tous égaux', 'Un échantillon de plus de 10 000 personnes', 'Des variables numériques continues'], 0, 'Sinon on regroupe des modalités.'],
            ['Un khi-deux significatif entre deux variables prouve que l’une cause l’autre.', ['Vrai', 'Faux'], 1, 'Il établit une liaison statistique, non un lien de causalité.'],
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
