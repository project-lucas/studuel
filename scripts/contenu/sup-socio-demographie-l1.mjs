// DÉMOGRAPHIE — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-demographie`, classe « L1 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-demographie',
  nom: 'Démographie',

  titreMigration: 'DÉMOGRAPHIE L1 SOCIO — MESURES, NATALITÉ ET FÉCONDITÉ, MORTALITÉ (3 chapitres)',

  motif: `Contenu de la matière socio-demographie de la licence de sociologie,
première année (classe « L1 socio »).

Trois chapitres : la population et ses mesures ; la natalité et la fécondité ; la mortalité
et l’espérance de vie. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas
pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La population et ses mesures',
          axe: 'Démographie — 1re année',
          lecon: {
            titre: 'Stocks, flux, taux et pyramide des âges',
            cours: `La **démographie** est la science des populations humaines : leur taille, leur structure (par âge et par sexe) et leurs mouvements (naissances, décès, migrations). Elle repose sur des sources comme le **recensement** (qui compte la population à un moment donné) et l’**état civil** (qui enregistre les naissances, mariages et décès au fil de l’eau).

## Stocks et flux
- Un **stock** est une quantité à un instant donné : la population au 1er janvier.
- Un **flux** est un mouvement pendant une période : les naissances de l’année, les décès, les entrées et sorties migratoires.

La population évolue sous l’effet de deux composantes :
- le **solde naturel** = naissances − décès ;
- le **solde migratoire** = entrées − sorties.

Variation de la population = solde naturel + solde migratoire. On calcule aussi la **population moyenne** de l’année : en général la moyenne de la population au début et à la fin de la période.

## Les taux pour comparer
Pour comparer des populations de tailles différentes, on rapporte les flux à la population moyenne, pour 1 000 habitants (le symbole ‰ se lit « pour mille ») :
- **taux brut de natalité** = naissances ÷ population moyenne × 1 000 ;
- **taux brut de mortalité** = décès ÷ population moyenne × 1 000 ;
- **taux d’accroissement naturel** = taux de natalité − taux de mortalité ;
- **taux de croissance** = (variation de population ÷ population initiale) × 100.

## Calcul détaillé
Exemple fictif : un pays compte 60 000 000 d’habitants au 1er janvier ; sur l’année, 720 000 naissances, 600 000 décès et un solde migratoire de + 100 000.
1. Solde naturel = 720 000 − 600 000 = **120 000**.
2. Variation = 120 000 + 100 000 = **220 000**. Population au 31 décembre = 60 220 000.
3. Population moyenne = (60 000 000 + 60 220 000) ÷ 2 = **60 110 000**.
4. Taux de natalité = 720 000 ÷ 60 110 000 × 1 000 ≈ **11,98 ‰**.
5. Taux de mortalité = 600 000 ÷ 60 110 000 × 1 000 ≈ **9,98 ‰**.
6. Taux d’accroissement naturel ≈ 11,98 − 9,98 = **2,0 ‰**.
7. Taux de croissance = 220 000 ÷ 60 000 000 × 100 ≈ **0,37 %**.

## La structure par âge : la pyramide
La **pyramide des âges** représente la population par âge (en ordonnée) et par sexe (hommes à gauche, femmes à droite). Sa forme renseigne sur le passé et l’avenir :
- base large : population jeune et forte natalité ;
- forme en colonne ou en « poire » : natalité faible et vieillissement ;
- creux et bosses : traces d’événements (guerres, baby-boom).

On calcule des indicateurs de structure :
- **sex-ratio** : nombre d’hommes pour 100 femmes ;
- **âge médian** : âge qui partage la population en deux moitiés égales ;
- **rapport de dépendance** : (jeunes + personnes âgées) ÷ personnes d’âge actif × 100.

Exemple fictif : 15 millions de moins de 20 ans, 36 millions de 20 à 64 ans, 9 millions de 65 ans et plus. Rapport de dépendance des jeunes = 15 ÷ 36 × 100 ≈ 41,7 ; des âgés = 9 ÷ 36 × 100 = 25 ; total ≈ **66,7**.

## Pensées sur la population
**Thomas Malthus** (*Essai sur le principe de population*, 1798) pensait que la population croît plus vite que les subsistances, ce qui appelle des freins. Cette thèse a été largement démentie par l’augmentation des rendements agricoles, mais elle a nourri de nombreux débats.

> En démographie, on compare des taux, non des effectifs : un pays plus peuplé a plus de naissances sans être plus fécond.

!> L’erreur classique : confondre taux brut de natalité et fécondité. Le taux brut dépend de la structure par âge ; il ne mesure pas le nombre d’enfants par femme.

## Cas pratique
*Exemple fictif.* Deux villes : A a 200 000 habitants et 2 600 naissances ; B a 50 000 habitants et 800 naissances. Un élu affirme : « A est plus dynamique, elle a plus de naissances. »

*Analyse.* Taux de natalité de A : 2 600 ÷ 200 000 × 1 000 = **13 ‰**. Taux de B : 800 ÷ 50 000 × 1 000 = **16 ‰**. B a un taux de natalité plus élevé malgré un effectif de naissances plus faible.

*Conclusion.* Il faut comparer des taux, après avoir précisé la population de référence.`,
          },
          questions: [
            ['Quelle source compte la population à un moment donné ?', ['Le recensement', 'L’état civil', 'La fiscalité', 'Le cadastre'], 0, 'Le recensement fournit un instantané de la population.'],
            ['Que représente le solde naturel ?', ['Naissances moins décès', 'Entrées moins sorties', 'Population moyenne', 'Taux de croissance'], 0, 'Naissances − décès.'],
            ['Comment calcule-t-on la variation de population ?', ['Solde naturel plus solde migratoire', 'Naissances plus décès', 'Solde migratoire seul', 'Taux de natalité moins taux de mortalité'], 0, 'Les deux composantes s’additionnent.'],
            ['Un pays compte 500 000 naissances et 450 000 décès. Quel est son solde naturel ?', ['50 000', '950 000', '450 000', '-50 000'], 0, '500 000 − 450 000 = 50 000.'],
            ['Avec 720 000 naissances et une population moyenne de 60 000 000, quel est le taux brut de natalité ?', ['12 ‰', '1,2 ‰', '120 ‰', '0,12 ‰'], 0, '720 000 ÷ 60 000 000 × 1 000 = 12 ‰.'],
            ['Avec un taux de natalité de 12 ‰ et un taux de mortalité de 9 ‰, que vaut le taux d’accroissement naturel ?', ['3 ‰', '21 ‰', '1,3 ‰', '108 ‰'], 0, '12 − 9 = 3 ‰.'],
            ['Un pays de 40 000 000 d’habitants gagne 200 000 personnes sur l’année. Quel est le taux de croissance ?', ['0,5 %', '5 %', '0,05 %', '2 %'], 0, '200 000 ÷ 40 000 000 × 100 = 0,5 %.'],
            ['Que représente une pyramide des âges ?', ['La population par âge et par sexe', 'Le revenu par âge', 'Le nombre de naissances par région', 'Les causes de décès'], 0, 'Elle décrit la structure par âge et par sexe.'],
            ['Une pyramide à base large indique en général…', ['Une population jeune avec une forte natalité', 'Un fort vieillissement', 'Une immigration nulle', 'Une mortalité infantile nulle'], 0, 'Beaucoup de jeunes par rapport aux adultes.'],
            ['Dans une population, 12 millions de moins de 20 ans, 30 millions de 20-64 ans et 15 millions de 65 ans et plus. Que vaut le rapport de dépendance total ?', ['90', '40', '50', '27'], 0, '(12 + 15) ÷ 30 × 100 = 90.'],
            ['Un pays plus peuplé aura toujours un taux de natalité plus élevé.', ['Vrai', 'Faux'], 1, 'Un taux rapporte les naissances à la population : un pays peuplé a plus de naissances, pas nécessairement un taux plus élevé.'],
            ['Quel auteur est associé à l’Essai sur le principe de population (1798) ?', ['Thomas Malthus', 'Adolphe Quetelet', 'Alfred Sauvy', 'Émile Durkheim'], 0, 'Malthus craint que la population croisse plus vite que les subsistances.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La natalité et la fécondité',
          axe: 'Démographie — 1re année',
          lecon: {
            titre: 'Mesurer le nombre d’enfants : taux, indicateur conjoncturel, renouvellement',
            cours: `La **natalité** désigne le nombre de naissances dans une population ; la **fécondité** désigne le nombre d’enfants mis au monde par les **femmes en âge de procréer**. La seconde est plus fine : elle neutralise l’effet de la structure par âge.

## Les indicateurs
- **Taux brut de natalité** : naissances ÷ population moyenne × 1 000.
- **Taux de fécondité général** : naissances ÷ nombre de femmes de 15 à 49 ans × 1 000.
- **Taux de fécondité par âge** : naissances de mères d’un âge donné ÷ nombre de femmes de cet âge.
- **Indicateur conjoncturel de fécondité (ICF)** : somme des taux de fécondité par âge d’une année. Il indique le nombre moyen d’enfants qu’aurait une femme si elle connaissait, tout au long de sa vie féconde, les taux par âge observés cette année-là.
- **Descendance finale** : nombre moyen d’enfants des femmes d’une génération (cohorte) arrivée à la fin de sa vie féconde.

## Un calcul détaillé
Exemple fictif : taux de fécondité annuels par femme, selon l’âge :
| Groupe d’âge | 15-19 | 20-24 | 25-29 | 30-34 | 35-39 | 40-44 | 45-49 |
| Taux par femme | 0,006 | 0,050 | 0,120 | 0,125 | 0,060 | 0,012 | 0,001 |

1. Somme des taux = 0,006 + 0,050 + 0,120 + 0,125 + 0,060 + 0,012 + 0,001 = **0,374**.
2. Chaque taux vaut pour un groupe de **5 années d’âge** : ICF = 0,374 × 5 = **1,87 enfant par femme**.

## Le seuil de renouvellement
Dans un pays à faible mortalité, il faut environ **2,1 enfants par femme** pour que chaque génération se remplace (2 pour remplacer les parents, un peu plus pour compenser les décès avant l’âge de procréer et le léger excédent de naissances de garçons). Si l’ICF est inférieur à 2,1 sur une longue durée, la population finit par diminuer en l’absence de migration (même si cela ne se produit pas immédiatement, à cause de la structure par âge).

Dans l’exemple, 1,87 est inférieur à 2,1 : la fécondité est sous le seuil de remplacement.

## Les grandes évolutions
- **France** : le **baby-boom** (de 1946 au milieu des années 1960) fait monter la fécondité, puis elle baisse et passe sous 2,1 enfants par femme au milieu des années 1970. Elle a longtemps été l’une des plus élevées d’Europe, avec environ 2 enfants par femme au début des années 2010, avant de reculer nettement dans les années récentes (moins de 1,7 enfant par femme).
- **Âge à la maternité** : il recule (plus de 30 ans en moyenne).
- **Monde** : la fécondité baisse presque partout, mais reste élevée dans une partie de l’Afrique subsaharienne.

## Les facteurs de la fécondité
- **Contraception** et maîtrise de la procréation (pilule autorisée en France en 1967) ;
- **Éducation** et emploi des femmes ;
- **Urbanisation** et coût de l’enfant ;
- **Âge à l’union** et stabilité des couples ;
- **Politiques familiales** : allocations familiales (1932), quotient familial (1945), modes de garde ;
- **Valeurs et normes** sur la taille de la famille.

## Période et cohorte
L’ICF est un indicateur de **période** (il se calcule pour une année) : il peut varier avec le calendrier des naissances (si les femmes retardent la maternité, l’ICF baisse temporairement sans que la descendance finale baisse autant). La **descendance finale** est un indicateur de **cohorte** : elle n’est connue qu’à la fin de la vie féconde.

> L’ICF dit combien d’enfants auraient les femmes si elles conservaient toute leur vie les comportements d’une année donnée.

!> L’erreur classique : présenter l’ICF comme le nombre d’enfants réellement eu par une génération de femmes. C’est un indicateur fictif de période ; la descendance finale mesure le nombre réel pour une cohorte.

## Cas pratique
*Exemple fictif.* Pays A : ICF de 1,8. Pays B : ICF de 4,5. Un étudiant écrit : « Le pays A va perdre des habitants dès l’an prochain. »

*Analyse.* L’ICF de A est inférieur à 2,1 : à long terme, sans migration, la population baisserait. Mais la baisse n’est pas immédiate : tant que de nombreuses femmes sont en âge de procréer (inertie démographique), le nombre de naissances peut rester supérieur à celui des décès. Pays B : fécondité très supérieure au seuil, population en forte croissance.

*Conclusion.* L’ICF indique une tendance de long terme ; il faut aussi regarder la structure par âge et les migrations.`,
          },
          questions: [
            ['Que mesure l’indicateur conjoncturel de fécondité (ICF) ?', ['Le nombre moyen d’enfants par femme dans les conditions de fécondité d’une année', 'Le nombre total de naissances', 'L’âge moyen au mariage', 'Le nombre de familles'], 0, 'Il somme les taux de fécondité par âge d’une année.'],
            ['Quel seuil d’ICF assure le renouvellement des générations dans un pays développé ?', ['Environ 2,1 enfants par femme', 'Environ 1 enfant par femme', 'Environ 4 enfants par femme', 'Environ 0,5 enfant par femme'], 0, 'On retient environ 2,1 enfants par femme.'],
            ['Avec des taux annuels par femme par groupe d’âge de 5 ans dont la somme est 0,40, quel est l’ICF ?', ['2,0', '0,4', '4,0', '0,08'], 0, '0,40 × 5 = 2,0 enfants par femme.'],
            ['Avec une somme des taux de 0,374, que vaut l’ICF ?', ['1,87', '0,374', '3,74', '18,7'], 0, '0,374 × 5 = 1,87.'],
            ['Pourquoi le taux de fécondité est-il plus précis que le taux de natalité ?', ['Il se rapporte aux femmes en âge de procréer', 'Il compte les décès', 'Il ignore l’âge', 'Il utilise un recensement mondial'], 0, 'Il neutralise l’effet de la structure par âge de la population totale.'],
            ['Que désigne la descendance finale ?', ['Le nombre moyen d’enfants d’une génération de femmes à la fin de sa vie féconde', 'Le taux de natalité d’un pays', 'Le nombre de mariages', 'Le nombre moyen de personnes par ménage'], 0, 'C’est un indicateur de cohorte.'],
            ['Quand le baby-boom français commence-t-il ?', ['Après 1945, vers 1946', 'En 1914', 'En 1968', 'En 1990'], 0, 'La natalité repart fortement à partir de 1946.'],
            ['La pilule contraceptive est autorisée en France par la loi…', ['Neuwirth de 1967', 'Veil de 1975', 'Roudy de 1983', 'Taubira de 2013'], 0, 'La loi Neuwirth de 1967 autorise la contraception.'],
            ['Un pays a un ICF de 1,6 depuis trente ans. Que peut-on en conclure à long terme, sans migration ?', ['La population tend à diminuer', 'La population explose', 'La population reste identique', 'La mortalité est nulle'], 0, '1,6 est inférieur au seuil de remplacement de 2,1.'],
            ['Une population dont l’ICF passe sous 2,1 commence immédiatement à diminuer.', ['Vrai', 'Faux'], 1, 'L’inertie liée à la structure par âge retarde la baisse.'],
            ['Que signifie le report de l’âge à la maternité sur l’ICF ?', ['Il peut faire baisser temporairement l’ICF de période', 'Il fait augmenter la mortalité', 'Il n’a aucun effet', 'Il supprime la descendance finale'], 0, 'Les naissances sont différées, ce qui abaisse l’indicateur de l’année.'],
            ['Quel élément fait partie des politiques familiales françaises mentionnées ?', ['Le quotient familial instauré en 1945', 'Le service militaire obligatoire', 'L’impôt sur la fortune immobilière', 'La retraite à 60 ans'], 0, 'Le quotient familial est créé en 1945.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La mortalité et l’espérance de vie',
          axe: 'Démographie — 1re année',
          lecon: {
            titre: 'Taux de mortalité, mortalité infantile et espérance de vie',
            cours: `La **mortalité** est l’étude des décès dans une population. Elle dépend de l’âge, du sexe, du milieu social, de la médecine, de l’hygiène, des conditions de travail et de vie. Son recul est l’un des phénomènes majeurs des deux derniers siècles.

## Les indicateurs
- **Taux brut de mortalité** : décès de l’année ÷ population moyenne × 1 000.
- **Taux de mortalité par âge** : décès à un âge donné ÷ population de cet âge.
- **Taux de mortalité infantile** : décès d’enfants de moins d’un an ÷ naissances vivantes × 1 000.
- **Table de mortalité** : tableau qui suit une génération fictive soumise aux taux de mortalité par âge d’une année.
- **Espérance de vie à la naissance** : nombre moyen d’années que vivrait un nouveau-né soumis, tout au long de sa vie, aux conditions de mortalité de l’année considérée.

## Calcul de la mortalité infantile
Exemple fictif : un pays enregistre 750 000 naissances vivantes dans l’année et 3 000 décès d’enfants de moins d’un an.
Taux de mortalité infantile = 3 000 ÷ 750 000 × 1 000 = **4 ‰**.

## Le taux brut ne suffit pas
Le taux brut de mortalité dépend de la **structure par âge** : un pays âgé a plus de décès qu’un pays jeune, même si ses conditions de santé sont meilleures. Exemple fictif : le pays A (10 millions d’habitants) compte 100 000 décès, soit 10 ‰ ; le pays B (10 millions) compte 70 000 décès, soit 7 ‰. B paraît « moins mortel », mais si sa population est plus jeune, cela ne dit rien sur la qualité des soins. Pour comparer, on utilise des **taux standardisés** (calculés avec une même structure par âge) ou l’espérance de vie.

## L’espérance de vie : bien la lire
Un point crucial : l’espérance de vie à la naissance n’est pas l’âge auquel les gens meurent. Une espérance de vie de 80 ans ne signifie pas que tout le monde meurt à 80 ans : c’est une **moyenne** de la durée de vie, calculée à partir de la mortalité de toutes les tranches d’âge, y compris les très jeunes. Un recul de la mortalité infantile augmente fortement l’espérance de vie à la naissance.

On calcule aussi l’espérance de vie à un âge donné (par exemple à 60 ans) : nombre moyen d’années restant à vivre pour une personne qui atteint cet âge.

## Les grandes évolutions
- **Transition épidémiologique** (Abdel Omran, 1971) : de la prédominance des maladies infectieuses et de la mortalité infantile vers celle des maladies chroniques et dégénératives (cancers, maladies cardio-vasculaires) à des âges avancés.
- **France** : l’espérance de vie atteint environ 80 ans pour les hommes et plus de 85 ans pour les femmes dans les années récentes. Le recul de la mortalité infantile (désormais inférieure à 5 ‰) et de la mortalité aux âges élevés en sont les moteurs.
- **Inégalités sexuées** : les femmes vivent plus longtemps que les hommes, mais l’écart s’est réduit.
- **Inégalités sociales** : l’espérance de vie varie selon la catégorie sociale. Chez les hommes, les cadres vivent plusieurs années de plus que les ouvriers.
- **Inégalités mondiales** : écarts importants entre pays, liés à la pauvreté, aux systèmes de santé, aux conflits et aux épidémies.

## Les facteurs du recul de la mortalité
Hygiène et accès à l’eau potable, alimentation, vaccination, antibiotiques, progrès chirurgicaux, systèmes de protection sociale, éducation et recul de certains risques professionnels. Des facteurs comme le tabac, l’alcool, l’obésité et la sédentarité jouent en sens inverse.

## Les chocs de mortalité
Guerres, famines et épidémies provoquent des **surmortalités** : la pandémie de Covid-19 en 2020 a fait reculer temporairement l’espérance de vie dans de nombreux pays.

> L’espérance de vie est un indicateur de période : elle résume la mortalité d’une année, non la durée de vie réelle d’une génération.

!> L’erreur classique : dire que « on mourait à 40 ans au XIXe siècle ». Une espérance de vie faible à la naissance reflète surtout la forte mortalité infantile : un adulte pouvait vivre bien plus longtemps.

## Cas pratique
*Exemple fictif.* Un journal écrit : « L’espérance de vie à la naissance est de 79 ans : chaque personne mourra donc en moyenne à 79 ans, et celles qui ont plus de 79 ans vivent déjà du temps supplémentaire. »

*Analyse.* L’espérance de vie à la naissance est une moyenne conditionnelle aux taux de mortalité de l’année, qui inclut les décès à tout âge. Des personnes de plus de 79 ans ont encore, en moyenne, des années à vivre : on le mesure par l’espérance de vie à cet âge (par exemple à 80 ans).

*Conclusion.* Il faut distinguer espérance de vie à la naissance, espérance de vie à un âge donné et âge au décès.`,
          },
          questions: [
            ['Comment calcule-t-on le taux de mortalité infantile ?', ['Décès de moins d’un an ÷ naissances vivantes × 1 000', 'Décès de moins de cinq ans ÷ population × 100', 'Naissances ÷ décès × 100', 'Décès totaux ÷ naissances × 1 000'], 0, 'On rapporte les décès avant un an aux naissances vivantes.'],
            ['Dans un pays, 3 000 enfants meurent avant un an pour 600 000 naissances vivantes. Quel est le taux de mortalité infantile ?', ['5 ‰', '0,5 ‰', '50 ‰', '20 ‰'], 0, '3 000 ÷ 600 000 × 1 000 = 5 ‰.'],
            ['Un pays de 20 millions d’habitants compte 180 000 décès. Quel est son taux brut de mortalité ?', ['9 ‰', '0,9 ‰', '90 ‰', '18 ‰'], 0, '180 000 ÷ 20 000 000 × 1 000 = 9 ‰.'],
            ['Que signifie une espérance de vie à la naissance de 80 ans ?', ['Un nouveau-né vivrait en moyenne 80 ans avec la mortalité de l’année', 'Tout le monde meurt à 80 ans', 'On ne peut pas mourir avant 80 ans', 'La majorité meurt avant 60 ans'], 0, 'C’est une moyenne fondée sur les taux de mortalité par âge de l’année.'],
            ['Pourquoi la baisse de la mortalité infantile augmente-t-elle fortement l’espérance de vie à la naissance ?', ['Elle évite de nombreux décès à des âges très précoces', 'Elle supprime la mortalité des adultes', 'Elle augmente le nombre de naissances', 'Elle rend inutile le recensement'], 0, 'Chaque décès à la naissance réduit fortement la moyenne.'],
            ['Pourquoi le taux brut de mortalité ne permet-il pas de comparer directement deux pays ?', ['Il dépend de la structure par âge', 'Il ne dépend pas des décès', 'Il n’est calculé que pour les jeunes', 'Il compte les naissances'], 0, 'Un pays âgé a plus de décès à conditions de santé identiques.'],
            ['Quel auteur propose le concept de transition épidémiologique (1971) ?', ['Abdel Omran', 'Thomas Malthus', 'Alfred Sauvy', 'Émile Durkheim'], 0, 'Il décrit le passage des maladies infectieuses aux maladies chroniques.'],
            ['Qu’est-ce qu’une table de mortalité ?', ['Un tableau qui suit une génération fictive soumise aux taux de mortalité par âge d’une année', 'Un registre des cimetières', 'Un tableau des causes de décès', 'Un recensement des familles'], 0, 'Elle permet de calculer l’espérance de vie.'],
            ['Que désigne l’espérance de vie à 60 ans ?', ['Le nombre moyen d’années restant à vivre pour une personne qui atteint 60 ans', 'L’âge moyen au décès de ceux qui meurent à 60 ans', 'Le nombre d’années travaillées', 'L’âge de la retraite'], 0, 'Elle se calcule à partir de 60 ans, avec les taux de mortalité des âges suivants.'],
            ['Au XIXe siècle, une espérance de vie à la naissance d’environ 40 ans signifie que personne ne dépassait 40 ans.', ['Vrai', 'Faux'], 1, 'Elle reflète surtout une forte mortalité infantile ; beaucoup d’adultes vivaient plus longtemps.'],
            ['Un pays A (taux brut de mortalité de 10 ‰) et un pays B (7 ‰). Que peut-on affirmer sans autre donnée ?', ['Rien sur la qualité des soins : il faut tenir compte de la structure par âge', 'A a de meilleurs soins', 'B a toujours une meilleure espérance de vie', 'A est plus jeune'], 0, 'Le taux brut est influencé par la structure par âge.'],
            ['Lequel de ces facteurs a contribué au recul de la mortalité ?', ['Vaccination et antibiotiques', 'Baisse de l’hygiène', 'Hausse du tabagisme seul', 'Disparition des hôpitaux'], 0, 'Progrès médicaux, hygiène et alimentation ont fait reculer la mortalité.'],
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
