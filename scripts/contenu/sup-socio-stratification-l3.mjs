// CLASSES, INÉGALITÉS ET MOBILITÉ SOCIALE — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-stratification`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-stratification',
  nom: 'Classes, inégalités et mobilité sociale',

  titreMigration: 'CLASSES, INÉGALITÉS ET MOBILITÉ SOCIALE L3 SOCIO — ÉLITES, INÉGALITÉS DE SANTÉ, INTERSECTIONNALITÉ (3 chapitres)',

  motif: `Contenu de la matière socio-stratification de la licence de sociologie,
troisième année (classe « L3 socio »).

Trois chapitres : les élites ; les inégalités sociales de santé ; l’intersectionnalité.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les élites',
          axe: 'Classes, inégalités et mobilité sociale — 3e année',
          lecon: {
            titre: 'Circulation des élites, oligarchie, noblesse d’État et grande bourgeoisie',
            cours: `Étudier les **élites**, c’est regarder la stratification **par le haut** : qui détient le pouvoir économique, politique, culturel, et comment se reproduit cette position ? Le mot recouvre des définitions rivales, qu’il faut distinguer.

## Les grandes théories
| Auteur | Idée centrale | Œuvre |
|---|---|---|
| **Vilfredo Pareto** (1848-1923) | Toute société est gouvernée par une élite ; **circulation des élites** : les élites déclinent et sont remplacées | *Traité de sociologie générale* (1916) |
| **Gaetano Mosca** (1858-1941) | Une minorité organisée, la **classe politique**, gouverne la majorité | *Éléments de science politique* (1896) |
| **Robert Michels** (1876-1936) | **Loi d’airain de l’oligarchie** : toute organisation, même démocratique, tend à être dirigée par une minorité | *Les Partis politiques* (1911) |
| **C. Wright Mills** (1916-1962) | Une **élite du pouvoir** formée de chefs économiques, militaires et politiques liés entre eux | *L’Élite au pouvoir* (1956) |

Le **pluralisme** (Robert Dahl, *Qui gouverne ?*, 1961) répond que le pouvoir est partagé entre de multiples groupes en compétition.

## La sociologie française des élites
- **Pierre Bourdieu**, *La Noblesse d’État* (1989) : les grandes écoles produisent une **noblesse d’État** dont les membres, héritiers d’un capital culturel et économique, occupent les positions dominantes du **champ du pouvoir** ; le titre scolaire transforme un privilège hérité en mérite.
- **Ezra Suleiman**, *Les Élites en France. Grands corps et grandes écoles* (1979), analyse la formation commune des élites administratives.
- **Christophe Charle**, *Les Élites de la République* (1987) étudie les élites de la IIIe République.
- **Michel Pinçon** et **Monique Pinçon-Charlot** (*Dans les beaux quartiers*, 1989 ; *Sociologie de la bourgeoisie*, 2000) montrent que la **grande bourgeoisie** cumule les formes de capital (économique, culturel, social, symbolique) et les fait fructifier par la **sociabilité** (clubs, rallyes, beaux quartiers) et la transmission familiale.

## Les mécanismes de reproduction
1. **Filières sélectives** (classes préparatoires, grandes écoles ; l’ENA, créée en 1945, a été remplacée par l’INSP en 2022).
2. **Capital social** : réseaux, cooptation, entre-soi.
3. **Patrimoine** et transmission (voir le **top 1 %** étudié par Thomas Piketty, *Le Capital au XXIe siècle*, 2013).
4. **Circulation entre secteurs** : passages entre haute fonction publique, grandes entreprises, cabinets ministériels (le **pantouflage**).

## Mesurer la composition sociale d’une élite
On compare la **part d’un groupe dans l’élite** à sa **part dans la population de référence**. Le **rapport** entre ces deux parts mesure la **sur-représentation**. Selon les enquêtes, les enfants de cadres supérieurs sont très surreprésentés dans les écoles d’élite.

!> L’erreur classique : confondre élite et classe dirigeante au sens marxiste. Mills, Pareto ou Bourdieu ne mettent pas les mêmes critères derrière ce mot.

## Limites et débats
- Les définitions de l’élite varient (positionnelle, réputationnelle, décisionnelle).
- L’accès aux élites est difficile pour l’enquête (portiers, secret).
- On discute de la **méritocratie** : le diplôme est-il un critère d’égalité des chances ou un instrument de légitimation ?

## Cas pratique
*Exemple fictif.* Dans une grande école, 70 % des élèves ont un père cadre supérieur, alors que les cadres supérieurs représentent 20 % des pères du même âge dans la population.

*Analyse.* Rapport de sur-représentation : 70 / 20 = 3,5. Les enfants de cadres supérieurs ont 3,5 fois plus de places que leur poids démographique ne le laisserait attendre.

*Conclusion.* La sélection scolaire, formellement ouverte, reproduit l’origine sociale ; Bourdieu y verrait une noblesse d’État, Boudon invite à analyser aussi les choix d’orientation.`,
          },
          questions: [
            ['Quel auteur a formulé la théorie de la circulation des élites ?', ['Vilfredo Pareto', 'Émile Durkheim', 'Max Weber', 'Karl Marx'], 0, 'Pareto la développe dans le Traité de sociologie générale (1916).'],
            ['Que dit la loi d’airain de l’oligarchie de Michels ?', ['Toute organisation tend à être dirigée par une minorité', 'Les élites circulent librement', 'Les partis ne durent pas', 'La démocratie est impossible dans les États'], 0, 'Michels la formule dans Les Partis politiques (1911).'],
            ['Quel ouvrage de C. Wright Mills étudie l’élite du pouvoir aux États-Unis ?', ['L’Élite au pouvoir', 'La Noblesse d’État', 'Dans les beaux quartiers', 'La Distinction'], 0, 'Paru en 1956, il décrit une élite économique, militaire et politique.'],
            ['Quel ouvrage de Bourdieu (1989) analyse les grandes écoles ?', ['La Noblesse d’État', 'Les Héritiers', 'Le Sens pratique', 'La Misère du monde'], 0, 'Il montre comment les grandes écoles consacrent des héritiers.'],
            ['Quels sociologues ont étudié la grande bourgeoisie dans Dans les beaux quartiers ?', ['Michel Pinçon et Monique Pinçon-Charlot', 'Luc Boltanski et Laurent Thévenot', 'Stéphane Beaud et Michel Pialoux', 'Olivier Galland et Marc Lazar'], 0, 'Leur enquête sur les beaux quartiers paraît en 1989.'],
            ['Que désigne le pantouflage ?', ['Le passage de la haute fonction publique vers le privé', 'Un rite de passage', 'Une cérémonie scolaire', 'Un type de syndicat'], 0, 'Il illustre la circulation entre secteurs des élites.'],
            ['Quelle institution a remplacé l’ENA en 2022 ?', ['L’Institut national du service public', 'L’École normale supérieure', 'Sciences Po Paris', 'L’École polytechnique'], 0, 'L’INSP succède à l’ENA, créée en 1945.'],
            ['Quelle est la position du pluralisme de Dahl sur le pouvoir ?', ['Il est partagé entre de multiples groupes en compétition', 'Il est détenu par une seule élite', 'Il est détenu par le peuple', 'Il n’existe pas'], 0, 'Dahl le soutient dans Qui gouverne ? (1961).'],
            ['Quel économiste étudie la concentration des patrimoines dans Le Capital au XXIe siècle (2013) ?', ['Thomas Piketty', 'Raymond Boudon', 'Pierre Bourdieu', 'Alain Desrosières'], 0, 'Piketty étudie notamment la part du centile supérieur.'],
            ['Pour Bourdieu, le titre scolaire transforme un privilège hérité en mérite apparent.', ['Vrai', 'Faux'], 0, 'C’est un mécanisme de légitimation de la reproduction des élites.'],
            ['Dans l’exemple fictif de la leçon, 70 % des élèves sont enfants de cadres supérieurs qui forment 20 % des pères. Quel est le rapport de sur-représentation ?', ['3,5', '0,29', '14', '50'], 0, '70 divisé par 20 donne 3,5.'],
            ['Quelle chaîne de mécanismes assure la reproduction des élites selon la leçon ?', ['Filières sélectives, capital social, patrimoine, circulation entre secteurs', 'Tirage au sort, vote, rotation, anonymat', 'Service militaire, concours, loterie, vote', 'Sondages, enquêtes, recensements, référendums'], 0, 'Ces mécanismes se renforcent mutuellement.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les inégalités de santé',
          axe: 'Classes, inégalités et mobilité sociale — 3e année',
          lecon: {
            titre: 'Gradient social, mécanismes, causes fondamentales et mesure',
            cours: `Les **inégalités sociales de santé** sont les différences d’état de santé, de mortalité ou d’accès aux soins qui varient **systématiquement** selon la position sociale (profession, diplôme, revenu). Elles sont l’un des meilleurs indicateurs de la stratification sociale, puisque la mort est un événement mesuré avec précision.

## Les grandes enquêtes
- Au Royaume-Uni, le **rapport Black** (1980) montre que les écarts de mortalité entre classes ne se sont pas réduits malgré la création du système de santé public.
- Les **études de Whitehall** de **Michael Marmot** (fonctionnaires britanniques, débutées en 1967 puis en 1985) mettent en évidence un **gradient social** : la mortalité augmente à chaque échelon inférieur de la hiérarchie, y compris chez des personnes qui ont toutes un emploi stable et un accès aux soins.
- En France, l’INSEE établit des écarts d’**espérance de vie** : en 2018, l’institut estimait que, pour les hommes, les 5 % les plus aisés vivent en moyenne treize ans de plus que les 5 % les plus modestes, huit ans pour les femmes. Les cadres vivent nettement plus longtemps que les ouvriers.

## Qu’est-ce que le gradient social ?
Le **gradient** désigne le fait que la santé s’améliore **de façon continue** avec la position sociale, et pas seulement entre les plus pauvres et les autres. Ce n’est donc pas un effet de la seule pauvreté.

## Les mécanismes
| Mécanisme | Exemple |
|---|---|
| **Conditions de travail** | Pénibilité, exposition à des produits toxiques, accidents, horaires atypiques |
| **Environnement de vie** | Logement dégradé, pollution, quartier |
| **Comportements** | Tabac, alimentation, activité physique (eux-mêmes socialement distribués) |
| **Accès aux soins** | Distance, coûts, **renoncement aux soins**, dépassements d’honoraires |
| **Recours et rapport au corps** | Prévention, dépistage, relation aux médecins |
| **Stress et position** | Faible contrôle sur son travail, précarité |

On parle de **cause fondamentale** (Bruce Link et Jo Phelan, 1995) : la position sociale donne accès à des **ressources** (argent, savoir, pouvoir, relations) qui permettent de se protéger, quelle que soit la maladie considérée. Quand les causes immédiates changent, les inégalités se reconstituent.

## Sélection ou causalité ?
Deux explications concurrentes : la **causalité sociale** (la position sociale détermine la santé) et la **sélection** (la mauvaise santé fait descendre dans l’échelle sociale). Les études longitudinales montrent que la première est dominante, la seconde jouant un rôle non négligeable.

## Les politiques publiques
En France, la **CMU** (1999) a été instituée pour l’accès aux soins des personnes à faibles ressources ; elle a été remplacée par la **complémentaire santé solidaire** en 2019. Mais les inégalités tiennent aussi à la prévention, aux conditions de travail et à la géographie des soins (« déserts médicaux »).

## Mesurer les inégalités de santé
- **Espérance de vie** à la naissance ou à 35 ans par catégorie ;
- **espérance de vie sans incapacité** ;
- **mortalité** par âge, profession, diplôme ;
- **santé déclarée**, **renoncement aux soins**.

Pour comparer des groupes d’âges différents, on **standardise** : on applique les taux par âge à une population de référence, pour que la différence ne soit pas due à la structure par âge.

!> L’erreur classique : expliquer les inégalités de santé par les seuls « comportements individuels ». Ces comportements sont eux-mêmes socialement conditionnés.

## Cas pratique
*Exemple fictif.* Taux de mortalité standardisés pour 1 000 personnes de 45 à 64 ans : ouvriers 2,0 ; cadres 1,2.

*Analyse.* Rapport de mortalité : 2,0 / 1,2 ≈ 1,67. La mortalité des ouvriers est environ 1,7 fois celle des cadres, à structure d’âge identique. L’écart absolu est de 0,8 décès pour 1 000.

*Conclusion.* Le gradient social de santé est mesurable ; la standardisation écarte l’explication par l’âge, mais l’analyse des causes (travail, environnement, soins) doit être conduite à part.`,
          },
          questions: [
            ['Que désigne le gradient social de santé ?', ['L’amélioration continue de la santé à mesure que la position sociale s’élève', 'Une différence entre deux groupes seulement', 'La pente d’une droite de régression', 'Une maladie professionnelle'], 0, 'Le gradient concerne toute l’échelle sociale, pas seulement les plus pauvres.'],
            ['Quelles études de Michael Marmot ont mis en évidence ce gradient ?', ['Les études de Whitehall', 'Le rapport Black', 'Le rapport Beveridge', 'L’enquête de Framingham'], 0, 'Elles portent sur des fonctionnaires britanniques depuis 1967.'],
            ['Quel rapport britannique de 1980 constate la persistance des écarts de mortalité ?', ['Le rapport Black', 'Le rapport Beveridge', 'Le rapport Marmot', 'Le rapport Coleman'], 0, 'Il montre que le système de santé public n’a pas supprimé les inégalités.'],
            ['Selon la théorie de la cause fondamentale de Link et Phelan…', ['La position sociale donne des ressources qui protègent quelle que soit la maladie', 'Seule la pauvreté explique la mortalité', 'La génétique explique tout', 'Les inégalités disparaissent avec les progrès médicaux'], 0, 'Les inégalités se reconstituent quand les causes immédiates changent.'],
            ['Quelle explication oppose-t-on à la causalité sociale ?', ['La sélection par la santé', 'Le déterminisme géographique', 'La loi de Gresham', 'L’effet Matthieu'], 0, 'La mauvaise santé peut faire descendre dans l’échelle sociale.'],
            ['Que désigne le renoncement aux soins ?', ['Le fait de ne pas se soigner pour des raisons financières ou d’accès', 'Le refus d’une opération par principe religieux', 'La sortie du système de santé', 'Le changement de médecin'], 0, 'C’est un indicateur d’inégalité d’accès.'],
            ['Quel dispositif a remplacé la CMU complémentaire en 2019 ?', ['La complémentaire santé solidaire', 'L’aide médicale d’État', 'La carte Vitale', 'Le tiers payant généralisé'], 0, 'Elle fusionne la CMU-C et l’aide à la complémentaire santé.'],
            ['Pourquoi standardise-t-on les taux de mortalité ?', ['Pour neutraliser les différences de structure par âge', 'Pour supprimer les valeurs aberrantes', 'Pour augmenter l’échantillon', 'Pour traduire en monnaie'], 0, 'On compare ainsi les groupes à structure d’âge identique.'],
            ['Dans l’exemple fictif (2,0 contre 1,2 pour 1 000), quel est le rapport de mortalité ouvriers/cadres ?', ['Environ 1,67', 'Environ 0,6', 'Exactement 0,8', 'Environ 3,2'], 0, '2,0 divisé par 1,2 donne environ 1,67.'],
            ['Les comportements à risque sont indépendants de la position sociale.', ['Vrai', 'Faux'], 1, 'Tabac, alimentation et activité physique varient aussi selon la position sociale.'],
            ['Quel exemple relève des conditions de travail comme mécanisme ?', ['L’exposition à des produits toxiques et la pénibilité', 'La fréquentation d’un club sportif', 'Le niveau de diplôme des parents', 'Le choix d’un médecin'], 0, 'La pénibilité et les expositions dégradent la santé de certaines professions.'],
            ['Quel indicateur mesure le nombre d’années vécues sans limitation d’activité ?', ['L’espérance de vie sans incapacité', 'L’indice de fécondité', 'Le taux de natalité', 'Le solde migratoire'], 0, 'Elle complète l’espérance de vie classique.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’intersectionnalité',
          axe: 'Classes, inégalités et mobilité sociale — 3e année',
          lecon: {
            titre: 'Croiser classe, genre et race : origines, concepts, méthodes et débats',
            cours: `L’**intersectionnalité** désigne l’idée que les rapports de **domination** (classe, genre, « race », sexualité, âge, handicap) ne s’additionnent pas simplement : ils **s’articulent** et produisent des expériences spécifiques d’inégalité. Elle est née des mouvements féministes noirs américains et s’est imposée en sociologie.

## Origines
- Dès 1977, le **Combahee River Collective**, collectif de féministes noires américaines, affirme que les oppressions de race, de classe, de genre et de sexualité sont liées.
- **Angela Davis**, *Femmes, race et classe* (1981), et **bell hooks** analysent cette imbrication.
- **Kimberlé Crenshaw**, juriste américaine, forge le terme *intersectionality* en **1989** dans « Demarginalizing the Intersection of Race and Sex » (*University of Chicago Legal Forum*) à propos du cas *DeGraffenreid contre General Motors* (1976) : des femmes noires, licenciées, ne trouvaient pas de recours car l’entreprise embauchait des femmes (blanches, aux postes de bureau) et des Noirs (hommes, à l’usine). Elle développe l’idée en 1991 (« Mapping the Margins », *Stanford Law Review*).
- **Patricia Hill Collins** (*Black Feminist Thought*, 1990) propose la **matrice de domination**.

## Le concept
Il ne s’agit pas d’un empilement de discriminations, mais de **positions sociales** situées à des croisements, où les effets se **combinent**, parfois en s’amplifiant, parfois en se contredisant. Une femme racisée de milieu populaire n’est pas la somme d’une « femme », d’une « personne racisée » et d’une « ouvrière ».

## En France
- **Danièle Kergoat** parle de **consubstantialité** des rapports sociaux (ils se forment mutuellement) et de **coextensivité** (ils se déploient ensemble).
- **Elsa Dorlin** (*Black feminism. Anthologie du féminisme africain-américain*, 2008) fait connaître ces textes ; **Éric Fassin** en discute l’usage.
- Les débats sur le mot sont vifs (politique et académique), sans que la démarche perde son intérêt scientifique.

## Trois approches méthodologiques
**Leslie McCall** (2005) distingue :
| Approche | Principe |
|---|---|
| **Anticatégorielle** | Déconstruit les catégories (elles sont des constructions) |
| **Intracatégorielle** | Étudie en profondeur un groupe situé à un croisement précis |
| **Intercatégorielle** | Compare statistiquement des groupes définis par plusieurs catégories |

## Mesurer une interaction
Pour tester un croisement, on compare l’effet **observé** à l’effet **additif** attendu.

!> L’erreur classique : réduire l’intersectionnalité à l’idée de « cumul de handicaps ». Le cœur du concept est l’**interaction** et la **position située**, pas l’addition.

## Apports et critiques
| Apport | Critique |
|---|---|
| Rend visibles des groupes invisibles dans les analyses à une seule variable | Risque d’une liste infinie de catégories |
| Articule structure et expérience | Difficulté de mesure statistique |
| Renouvelle la sociologie des inégalités | Débats sur l’usage de la « race » comme catégorie |

## Cas pratique
*Exemple fictif.* Taux d’emploi (en %) : hommes non racisés 80 ; femmes non racisées 72 ; hommes racisés 65 ; femmes racisées 50.

*Analyse.* Effet « femme » : 72 − 80 = −8 points. Effet « racisé » : 65 − 80 = −15 points. Effet additif attendu pour les femmes racisées : 80 − 8 − 15 = 57. Valeur observée : 50. L’écart de −7 points est un **effet d’interaction** : le cumul est plus lourd que la somme.

*Conclusion.* Les inégalités se mesurent à un croisement ; le chiffre dit qu’il existe un effet spécifique, non pourquoi (discrimination, secteurs d’emploi, temps partiel), ce qui demande une enquête complémentaire.`,
          },
          questions: [
            ['Qui forge le terme intersectionnalité en 1989 ?', ['Kimberlé Crenshaw', 'Angela Davis', 'Danièle Kergoat', 'Pierre Bourdieu'], 0, 'Crenshaw l’introduit dans un article juridique à propos des discriminations.'],
            ['À propos de quelle affaire Crenshaw élabore-t-elle le concept ?', ['DeGraffenreid contre General Motors', 'Brown contre Board of Education', 'Roe contre Wade', 'Plessy contre Ferguson'], 0, 'Des femmes noires ne pouvaient démontrer une discrimination ni comme femmes ni comme Noires.'],
            ['Quel collectif de féministes noires américaines énonce en 1977 une analyse des oppressions liées ?', ['Le Combahee River Collective', 'Les Black Panthers', 'Les Suffragettes', 'Les Redstockings'], 0, 'Leur déclaration est un texte fondateur.'],
            ['Quel ouvrage de Patricia Hill Collins propose la matrice de domination ?', ['Black Feminist Thought', 'Femmes, race et classe', 'La Domination masculine', 'Le Deuxième Sexe'], 0, 'Il paraît en 1990.'],
            ['Que signifie la consubstantialité chez Danièle Kergoat ?', ['Les rapports sociaux se forment mutuellement', 'Ils sont indépendants', 'Ils s’opposent toujours', 'Ils ne concernent que le travail'], 0, 'Elle va avec la coextensivité : les rapports se déploient ensemble.'],
            ['Quelle approche de McCall compare statistiquement plusieurs groupes croisés ?', ['L’approche intercatégorielle', 'L’approche anticatégorielle', 'L’approche intracatégorielle', 'L’approche holiste'], 0, 'Elle étudie les inégalités entre groupes définis par plusieurs catégories.'],
            ['Quelle approche étudie en profondeur un groupe situé à un croisement précis ?', ['L’approche intracatégorielle', 'L’approche intercatégorielle', 'L’approche anticatégorielle', 'L’approche additive'], 0, 'Elle s’appuie souvent sur des méthodes qualitatives.'],
            ['Dans l’exemple fictif, quel est l’effet additif attendu pour les femmes racisées ?', ['57', '50', '65', '72'], 0, '80 − 8 − 15 = 57.'],
            ['Dans le même exemple, que représente l’écart de −7 points entre 57 et 50 ?', ['Un effet d’interaction', 'Une erreur de mesure', 'Un effet d’âge', 'Un biais d’échantillon'], 0, 'Le cumul est plus lourd que la somme des effets séparés.'],
            ['L’intersectionnalité consiste simplement à additionner les discriminations.', ['Vrai', 'Faux'], 1, 'Elle insiste sur l’interaction et les positions situées.'],
            ['Quel ouvrage de 2008 fait connaître en France des textes du féminisme noir américain ?', ['Black feminism, anthologie dirigée par Elsa Dorlin', 'La Condition ouvrière', 'Genre et travail', 'Les Héritiers'], 0, 'Dorlin en a dirigé l’anthologie.'],
            ['Quelle critique est parfois faite à l’intersectionnalité ?', ['Le risque d’une multiplication sans fin de catégories', 'L’ignorance des inégalités de genre', 'L’absence de références théoriques', 'Le refus de toute enquête'], 0, 'On discute aussi de la difficulté de mesure statistique.'],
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
