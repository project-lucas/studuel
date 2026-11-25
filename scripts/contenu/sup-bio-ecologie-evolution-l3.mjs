// ÉCOLOGIE ET ÉVOLUTION — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-ecologie-evolution`, classe « L3 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-ecologie-evolution',
  nom: 'Écologie et évolution',

  titreMigration: 'ÉCOLOGIE ET ÉVOLUTION L3 BIO — COMMUNAUTÉS, SPÉCIATION, CONSERVATION, CHANGEMENTS GLOBAUX (4 chapitres)',

  motif: `Contenu de la matière bio-ecologie-evolution de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Quatre chapitres : l’écologie des communautés, la spéciation, la biologie de la conservation,
les changements globaux. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’écologie des communautés',
          axe: 'Écologie et évolution — 3e année',
          lecon: {
            titre: 'Qui vit avec qui, et pourquoi tant d’espèces : structure et diversité des communautés',
            cours: `Une **communauté** est l’ensemble des populations d’espèces qui vivent ensemble dans un même lieu. Son étude cherche à expliquer sa composition, sa diversité et sa dynamique.

## La niche écologique
- La **niche fondamentale** (Hutchinson) est l’ensemble des conditions et ressources où une espèce pourrait survivre et se reproduire en l’absence de concurrents ; la **niche réalisée** est la part effectivement occupée en présence de compétiteurs et de prédateurs, donc plus étroite.
- Le **principe d’exclusion compétitive** (Gause, expériences sur des paramécies) : deux espèces qui exploitent exactement la même ressource limitante ne peuvent pas coexister durablement. La coexistence suppose une différenciation de niche, par exemple le **partage des ressources** (oiseaux insectivores d’un même arbre se répartissant selon la hauteur) ou le **déplacement de caractères**.
- Le modèle de **Lotka-Volterra** de compétition prédit quatre issues selon l’intensité de la compétition intra et interspécifique ; la coexistence stable exige que la compétition intraspécifique soit plus forte que l’interspécifique.

## Les interactions qui structurent la communauté
- **Prédateur clé de voûte** : espèce dont l’effet sur la communauté est sans proportion avec son abondance. Paine (1966), en retirant l’étoile de mer *Pisaster* de zones rocheuses de la côte pacifique des États-Unis, a vu les moules monopoliser l’espace et la richesse spécifique chuter.
- **Cascades trophiques** : l’effet d’un prédateur supérieur se transmet à travers les niveaux (loutre de mer, oursins, laminaires).
- **Ingénieurs de l’écosystème** : espèces qui modifient le milieu (castor, coraux).

## Les successions
La **succession primaire** démarre sur un substrat nu (coulée de lave, moraine) ; la **succession secondaire** suit une perturbation qui laisse un sol (incendie, abandon cultural). Des espèces pionnières, à croissance rapide, laissent place à des espèces compétitives, vers un stade mature souvent appelé **climax**, notion aujourd’hui nuancée (les perturbations sont fréquentes).

## Mesurer la diversité
| Mesure | Définition |
| Richesse spécifique S | Nombre d’espèces |
| Indice de Shannon H’ | H’ = − somme de pi × ln pi, où pi est la proportion de l’espèce i |
| Équitabilité J | J = H’ / ln S, entre 0 et 1 |
| Indice de Simpson | Probabilité que deux individus tirés au hasard soient d’espèces différentes (1 moins la somme des pi au carré) |

## Pourquoi tant d’espèces ?
- **Hypothèse de la perturbation intermédiaire** (Connell, 1978) : la diversité est maximale pour une fréquence ou une intensité intermédiaire de perturbations, car les perturbations fortes éliminent les espèces sensibles et l’absence de perturbation laisse les compétiteurs dominants exclure les autres.
- **Théorie de la biogéographie insulaire** (MacArthur et Wilson, 1967) : le nombre d’espèces d’une île résulte d’un équilibre dynamique entre **immigration** (qui décroît quand le nombre d’espèces présentes augmente et quand l’île est éloignée) et **extinction** (plus forte sur une petite île). Une grande île proche du continent est la plus riche.
- **Relation aire-espèces** : S = c × A^z, avec z autour de 0,25 pour de nombreux ensembles d’îles.

!> La niche réalisée est toujours incluse dans la niche fondamentale. Et un indice de Shannon élevé n’exige pas seulement beaucoup d’espèces : il exige aussi qu’elles soient équitablement représentées.

## Cas pratique
*Situation.* Deux peuplements comptent quatre espèces chacun. Dans A, les proportions sont 0,25 ; 0,25 ; 0,25 ; 0,25. Dans B : 0,70 ; 0,10 ; 0,10 ; 0,10. D’autre part, on suppose une relation S = c × A^0,25 pour les îles d’un archipel.

*Analyse.* Pour A : H’ = ln 4 = 1,386 et J = 1. Pour B : H’ = −(0,70 × ln 0,70 + 3 × 0,10 × ln 0,10) = 0,250 + 0,691 = 0,941 ; J = 0,941 / 1,386 = 0,68. À richesse égale, B est moins diverse car une espèce domine. Pour l’archipel : une île dix fois plus grande héberge 10^0,25 = 1,78 fois plus d’espèces ; une île dix fois plus petite en garde 0,56 fois, soit une perte d’environ 44 %.

*Conclusion.* La richesse seule ne suffit pas à décrire la diversité (équitabilité), et la perte d’aire entraîne une perte d’espèces non proportionnelle mais importante.`,
          },
          questions: [
            ['Quelle est la différence entre niche fondamentale et niche réalisée ?', ['La niche réalisée est plus étroite, car limitée par les interactions avec d’autres espèces', 'La niche réalisée est plus large que la fondamentale', 'Elles sont toujours identiques', 'La niche fondamentale ne concerne que les prédateurs'], 0, 'La niche réalisée est la part de la niche fondamentale effectivement occupée en présence de compétiteurs et de prédateurs.'],
            ['Que dit le principe d’exclusion compétitive de Gause ?', ['Deux espèces exploitant la même ressource limitante ne coexistent pas durablement', 'Les prédateurs excluent leurs proies', 'La compétition n’existe qu’entre individus d’une même espèce', 'Toutes les espèces d’un milieu ont la même niche'], 0, 'Sans différenciation de niche, l’espèce la plus efficace élimine l’autre.'],
            ['Dans le modèle de Lotka-Volterra, la coexistence stable de deux espèces compétitrices exige que…', ['La compétition intraspécifique soit plus forte que l’interspécifique', 'La compétition interspécifique soit plus forte que l’intraspécifique', 'Une espèce soit prédatrice de l’autre', 'Les deux espèces aient des effectifs égaux'], 0, 'Chaque espèce doit se limiter davantage elle-même qu’elle ne limite l’autre.'],
            ['Qu’est-ce qu’une espèce clé de voûte ?', ['Une espèce toujours très abondante', 'Une espèce à effet considérable sur la communauté par rapport à son abondance', 'Une espèce introduite', 'Une espèce pionnière'], 1, 'Sa disparition modifie fortement la communauté, bien au-delà de sa biomasse.'],
            ['Dans l’expérience de Paine, que se passe-t-il après le retrait de l’étoile de mer Pisaster ?', ['La richesse spécifique augmente', 'Les moules monopolisent l’espace et la richesse spécifique diminue', 'Les algues disparaissent seules', 'Rien ne change'], 1, 'Sans le prédateur, les moules excluent les autres espèces sessiles.'],
            ['Une coulée de lave refroidie est colonisée. De quel type de succession s’agit-il ?', ['Une succession secondaire', 'Une succession primaire', 'Une cascade trophique', 'Un climax'], 1, 'Un substrat nu, sans sol, est le point de départ d’une succession primaire.'],
            ['Un incendie détruit une forêt mais laisse le sol. La recolonisation est…', ['Une succession primaire', 'Une succession secondaire', 'Une compétition par exclusion', 'Une biogéographie insulaire'], 1, 'Le sol subsiste : c’est une succession secondaire, plus rapide.'],
            ['Que prédit l’hypothèse de la perturbation intermédiaire ?', ['Une diversité maximale pour une perturbation intermédiaire', 'Une diversité maximale en l’absence de perturbation', 'Une diversité maximale sous perturbation constante', 'Aucun effet sur la diversité'], 0, 'Les perturbations modérées empêchent l’exclusion compétitive sans éliminer les espèces sensibles.'],
            ['Selon MacArthur et Wilson, quelle île est la plus riche en espèces ?', ['Petite et éloignée du continent', 'Grande et proche du continent', 'Petite et proche du continent', 'Grande et éloignée du continent'], 1, 'Une grande surface réduit l’extinction et la proximité augmente l’immigration.'],
            ['Pour une communauté de 4 espèces équitablement représentées, que vaut l’indice de Shannon H’ ?', ['0,25', '1,386', '4', '0,693'], 1, 'H’ = ln 4 = 1,386, valeur maximale pour 4 espèces.'],
            ['Un peuplement de 4 espèces a un H’ de 0,941. Que vaut son équitabilité J ?', ['Environ 0,68', 'Environ 1', 'Environ 0,25', 'Environ 1,47'], 0, 'J = H’ / ln S = 0,941 / 1,386, soit environ 0,68.'],
            ['Avec S = c × A^0,25, que devient le nombre d’espèces d’une île dont la surface est multipliée par 10 ?', ['Il est multiplié par 2,5', 'Il est multiplié par environ 1,78', 'Il est multiplié par 10', 'Il reste inchangé'], 1, '10 à la puissance 0,25 vaut environ 1,78.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La spéciation',
          axe: 'Écologie et évolution — 3e année',
          lecon: {
            titre: 'Comment une espèce en devient deux : isolement et divergence',
            cours: `La **spéciation** est le processus par lequel une lignée se scinde en deux espèces distinctes. Selon le **concept biologique de l’espèce** (Mayr), une espèce est un ensemble de populations dont les individus peuvent se croiser entre eux et sont isolés, du point de vue de la reproduction, d’autres ensembles. La spéciation revient donc à l’apparition d’un **isolement reproductif**.

## Les barrières à la reproduction
| Type | Barrière | Exemple |
| Prézygotique | Isolement d’habitat ou temporel, éthologique, mécanique, gamétique | Chants différents, floraison à des dates différentes |
| Postzygotique | Non-viabilité de l’hybride, stérilité de l’hybride, effondrement de la seconde génération | Mulet (cheval × âne) stérile |

## Les modes de spéciation, selon la géographie
- **Allopatrique** : une barrière géographique sépare les populations (vicariance, fragmentation d’un habitat) ou une petite population colonise un territoire isolé (**effet fondateur**, spéciation péripatrique). La dérive génétique et la sélection divergente accumulent des différences. C’est le mode considéré comme le plus fréquent chez les animaux.
- **Parapatrique** : populations contiguës avec un gradient de conditions et un flux de gènes réduit.
- **Sympatrique** : divergence sans séparation géographique. Exemple classique : la mouche *Rhagoletis pomonella*, dont une race s’est spécialisée sur la pomme après l’introduction du pommier en Amérique du Nord, alors que l’autre reste sur l’aubépine ; les périodes de maturation des fruits décalent les accouplements.

## La spéciation par polyploïdie
Très fréquente chez les plantes : un doublement du nombre de chromosomes crée immédiatement un isolement reproductif.
- **Autopolyploïdie** : doublement au sein d’une seule espèce.
- **Allopolyploïdie** : hybridation entre deux espèces suivie d’un doublement des chromosomes, ce qui rétablit la fertilité (chaque chromosome retrouve un partenaire). Le **blé tendre**, hexaploïde (AABBDD, 2n = 6x = 42, avec x = 7), est issu de deux événements successifs de ce type.

## La génétique de l’incompatibilité
Le modèle de **Dobzhansky-Muller** explique les incompatibilités entre populations isolées : un allèle apparu dans une population est compatible avec ceux de cette population, un autre allèle apparu dans l’autre population aussi, mais les deux réunis dans l’hybride peuvent être incompatibles, sans qu’aucune population n’ait jamais traversé un état de faible valeur sélective. La **règle de Haldane** précise que lorsque l’un des sexes de l’hybride est absent, rare ou stérile, c’est le sexe hétérogamétique (le plus souvent le mâle chez les mammifères) qui est touché.

## Zones hybrides et renforcement
Quand deux populations se rejoignent après divergence, elles forment une **zone hybride**. Si les hybrides sont moins adaptés, la sélection favorise les mécanismes d’isolement prézygotique : c’est le **renforcement**. Les **espèces en anneau** (par exemple la salamandre *Ensatina* en Californie) montrent des populations voisines interfertiles, mais dont les extrémités de la chaîne ne le sont pas.

!> Le critère de l’isolement reproductif ne s’applique pas aux organismes asexués ni aux fossiles : d’autres concepts d’espèce (phylogénétique, écologique) sont alors utilisés. Une espèce en voie de formation n’est pas un « stade imparfait » mais un continuum.

## Cas pratique
*Situation.* On croise une espèce tétraploïde de blé dur *Triticum turgidum* (génomes AABB, 28 chromosomes) avec *Aegilops tauschii* (génome DD, 14 chromosomes, 2n = 2x). L’hybride obtenu est stérile. Un doublement spontané de ses chromosomes donne une plante fertile.

*Analyse.* Les gamètes réduits portent 14 chromosomes (AB) et 7 chromosomes (D) : l’hybride compte donc 14 + 7 = 21 chromosomes, ABD. Il est stérile car les chromosomes de A, B et D ne sont pas homologues et ne s’apparient pas correctement en méiose. Après doublement, il compte 42 chromosomes (AABBDD) : chaque chromosome a un partenaire, la méiose est régulière et la plante est fertile. En revanche, elle est isolée de ses deux parents car un croisement avec le blé dur donnerait un descendant de 35 chromosomes, stérile.

*Conclusion.* Une espèce nouvelle, le blé tendre hexaploïde, peut apparaître en une génération par allopolyploïdie : c’est une spéciation instantanée, sympatrique.`,
          },
          questions: [
            ['Selon le concept biologique de l’espèce de Mayr, une espèce est…', ['Un groupe de populations interfécondes, isolées sur le plan reproductif des autres groupes', 'Un groupe d’individus d’aspect identique', 'Une lignée ayant le même ADN mitochondrial', 'Un groupe vivant dans la même région'], 0, 'Le critère est l’isolement reproductif.'],
            ['Un hybride stérile (le mulet) illustre…', ['Une barrière prézygotique', 'Une barrière postzygotique', 'Une spéciation sympatrique', 'Un effet fondateur'], 1, 'La barrière agit après la formation du zygote : l’hybride est stérile.'],
            ['Un décalage des dates de floraison entre deux populations de plantes est…', ['Un isolement temporel prézygotique', 'Un isolement postzygotique', 'Un renforcement', 'Une règle de Haldane'], 0, 'Les gamètes ne se rencontrent pas, car les périodes de reproduction sont différentes.'],
            ['Dans la spéciation allopatrique, la divergence est initiée par…', ['Un doublement de chromosomes', 'Une barrière géographique', 'Une préférence de ponte', 'Un croisement entre espèces'], 1, 'Une barrière géographique interrompt le flux de gènes entre populations.'],
            ['Qu’est-ce que l’effet fondateur ?', ['Le prélèvement d’un petit nombre d’individus qui colonisent un nouveau territoire', 'La mort de tous les hybrides', 'Une mutation chromosomique', 'La disparition d’une barrière'], 0, 'Un petit échantillon de la population d’origine fonde une nouvelle population avec une diversité réduite.'],
            ['L’exemple de Rhagoletis pomonella (aubépine et pomme) illustre…', ['Une spéciation allopatrique par vicariance', 'Une divergence sympatrique liée à un changement de plante hôte', 'Une polyploïdie', 'Une espèce en anneau'], 1, 'La spécialisation sur un nouvel hôte, sans barrière géographique, favorise la divergence.'],
            ['L’allopolyploïdie correspond à…', ['Un doublement chromosomique au sein d’une seule espèce', 'Une hybridation interspécifique suivie d’un doublement des chromosomes', 'Une perte de chromosomes', 'Une inversion chromosomique'], 1, 'Le doublement rend l’hybride fertile : chaque chromosome retrouve un homologue.'],
            ['Un hybride entre une espèce à 28 chromosomes (gamètes à 14) et une espèce à 14 chromosomes (gamètes à 7) possède…', ['21 chromosomes', '28 chromosomes', '42 chromosomes', '35 chromosomes'], 0, '14 + 7 = 21 chromosomes ; il est le plus souvent stérile.'],
            ['Combien de chromosomes compte le blé tendre AABBDD, avec x = 7 ?', ['28', '35', '42', '21'], 2, 'Il est hexaploïde : 6 × 7 = 42 chromosomes.'],
            ['Que propose le modèle de Dobzhansky-Muller ?', ['Des allèles apparus séparément sont incompatibles une fois réunis chez l’hybride', 'Les hybrides sont toujours plus aptes', 'La spéciation exige un doublement de chromosomes', 'La dérive est impossible dans les petites populations'], 0, 'L’incompatibilité naît de l’interaction d’allèles qui n’ont jamais été ensemble auparavant.'],
            ['Qu’appelle-t-on renforcement ?', ['La sélection favorisant l’isolement prézygotique quand les hybrides sont peu adaptés', 'Le doublement du nombre de chromosomes', 'La disparition de la zone hybride par fusion', 'Un changement d’habitat'], 0, 'Si les hybrides sont désavantagés, la sélection accentue les barrières avant la fécondation.'],
            ['Pourquoi le concept biologique de l’espèce ne s’applique-t-il pas aux bactéries ou aux fossiles ?', ['Parce qu’il suppose une reproduction sexuée observable', 'Parce qu’il ne concerne que les plantes', 'Parce que les bactéries n’ont pas d’ADN', 'Parce que les fossiles sont trop récents'], 0, 'Il repose sur la possibilité de croisement, qui ne peut pas être testée pour ces organismes.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La biologie de la conservation',
          axe: 'Écologie et évolution — 3e année',
          lecon: {
            titre: 'Préserver la diversité du vivant : causes d’extinction, petites populations, outils',
            cours: `La **biologie de la conservation** est une discipline de crise : elle étudie la diversité biologique, les menaces qui pèsent sur elle et les moyens de la préserver. Elle associe écologie, génétique, sciences sociales et gestion.

## Les causes d’extinction
Le sigle **HIPPO** résume les principales : **H**abitat (destruction, fragmentation, dégradation), espèces **I**nvasives, **P**ollution, **P**opulation humaine (croissance et consommation), **O**verharvesting (surexploitation : chasse, pêche, prélèvements). À cela s’ajoutent, de plus en plus, le changement climatique et les maladies émergentes.

## Évaluer le risque : la Liste rouge de l’UICN
Catégories, de la moins à la plus menacée : préoccupation mineure (LC), quasi menacée (NT), **vulnérable (VU)**, **en danger (EN)**, **en danger critique (CR)**, puis éteinte à l’état sauvage (EW) et éteinte (EX). Les catégories de menace reposent sur des critères quantitatifs : déclin de population, taille de l’aire de répartition, effectif de la population, analyse quantitative du risque d’extinction.

## Les petites populations
Une petite population est menacée par des facteurs déterministes et par des **aléas** :
- **Stochasticité démographique** (fluctuations de naissances et de morts) et **environnementale** ;
- **Dérive génétique** : perte d’allèles et d’hétérozygotie ; **consanguinité** et dépression de consanguinité ;
- **Goulot d’étranglement** : réduction brutale des effectifs, avec perte durable de diversité (guépard, bison d’Europe).
- **Vortex d’extinction** : les effets démographiques et génétiques se renforcent mutuellement.

La **taille efficace Ne** est la taille d’une population idéale qui subirait la même dérive que la population réelle. Elle est en général inférieure au nombre d’individus. Pour un sex-ratio déséquilibré : **Ne = 4 × Nm × Nf / (Nm + Nf)**. La perte d’hétérozygotie par génération est de 1 / (2 Ne), et H(t) = H(0) × (1 − 1 / (2 Ne))^t. La « règle 50/500 » (Franklin) fixait des seuils de 50 individus à court terme et 500 à long terme ; elle est aujourd’hui jugée trop simpliste, des seuils plus élevés étant proposés.

## Paysages et métapopulations
Une **métapopulation** (Levins) est un ensemble de populations locales reliées par des migrations, où extinctions et recolonisations se compensent. La **fragmentation** isole les populations ; les **corridors** écologiques les relient.

## Outils de conservation
- **In situ** : aires protégées (parcs, réserves, réseau européen Natura 2000), gestion des espèces envahissantes, restauration écologique.
- **Ex situ** : zoos, jardins botaniques, banques de graines, programmes d’élevage avec gestion des généalogies, réintroduction.
- **Renforcement génétique** : apport de quelques individus d’une autre population pour limiter la consanguinité (panthère de Floride, introduction de pumas du Texas en 1995).

!> Ne est le plus souvent bien plus petit que N : un sex-ratio déséquilibré, des variations d’effectifs et des différences de succès reproducteur le réduisent. Et sauver une espèce passe d’abord par la protection de son habitat : la conservation ex situ n’en est qu’un recours.

## Cas pratique
*Situation.* Une population captive compte 10 mâles reproducteurs et 40 femelles reproductrices. On veut estimer la taille efficace et la perte de diversité génétique sur 10 générations.

*Analyse.* Ne = 4 × 10 × 40 / (10 + 40) = 1600 / 50 = 32. L’effectif total est 50 mais Ne vaut 32. La perte d’hétérozygotie par génération est 1 / (2 × 32) = 1 / 64 = 1,56 %. Après 10 générations : (1 − 1/64)^10 = 0,9844^10 = 0,854, soit environ 85 % de l’hétérozygotie initiale conservée (15 % perdus). Avec un sex-ratio équilibré de 25 mâles et 25 femelles, Ne serait de 4 × 25 × 25 / 50 = 50 et la perte par génération de 1 %.

*Conclusion.* Avec un même nombre total d’individus, un sex-ratio déséquilibré abaisse Ne et accélère la perte de diversité génétique : équilibrer le nombre de reproducteurs est la mesure la plus simple.`,
          },
          questions: [
            ['Que signifie le sigle HIPPO ?', ['Les principales causes d’extinction : habitat, invasives, pollution, population, surexploitation', 'Un indice de diversité', 'Un type d’aire protégée', 'Une liste d’espèces protégées'], 0, 'HIPPO résume les menaces : Habitat, Invasives, Pollution, Population, Overharvesting.'],
            ['Dans la Liste rouge de l’UICN, quelle catégorie est la plus menacée parmi celles-ci ?', ['Vulnérable (VU)', 'En danger (EN)', 'En danger critique (CR)', 'Quasi menacée (NT)'], 2, 'L’ordre croissant de menace est NT, VU, EN, CR.'],
            ['Qu’est-ce que la dérive génétique dans une petite population ?', ['Une variation aléatoire des fréquences alléliques par échantillonnage des gamètes', 'Une mutation dirigée', 'Une migration massive', 'Une sélection naturelle forte'], 0, 'Dans une petite population, le hasard de l’échantillonnage fait varier les fréquences et perdre des allèles.'],
            ['Un goulot d’étranglement est…', ['Une réduction brutale des effectifs entraînant une perte de diversité', 'Une augmentation rapide des effectifs', 'Un corridor écologique', 'Un type de pollution'], 0, 'Le passage par un très petit effectif appauvrit durablement le patrimoine génétique.'],
            ['Que décrit le vortex d’extinction ?', ['Le renforcement mutuel des facteurs démographiques et génétiques qui précipitent la disparition', 'Un modèle de succession écologique', 'Un mouvement de migration', 'Une zone protégée'], 0, 'Moins d’individus, plus de consanguinité, moins de reproduction : le déclin s’auto-entretient.'],
            ['La taille efficace Ne est…', ['Toujours égale au nombre total d’individus', 'En général inférieure au nombre d’individus', 'Toujours supérieure à N', 'Le nombre de populations'], 1, 'Sex-ratio, fluctuations d’effectifs et variance du succès reproducteur la réduisent.'],
            ['Pour 10 mâles et 40 femelles reproducteurs, que vaut Ne ?', ['25', '32', '50', '20'], 1, 'Ne = 4 × 10 × 40 / 50 = 32.'],
            ['Pour Ne = 50, quelle est la perte d’hétérozygotie par génération, 1 / (2 Ne) ?', ['0,5 %', '1 %', '2 %', '5 %'], 1, '1 / 100 = 1 %.'],
            ['Pour Ne = 32, quelle fraction de l’hétérozygotie initiale subsiste après 10 générations ?', ['Environ 85 %', 'Environ 50 %', 'Environ 98 %', 'Environ 30 %'], 0, '(1 − 1/64)^10 vaut environ 0,854.'],
            ['Qu’est-ce qu’une métapopulation ?', ['Un ensemble de populations locales reliées par des migrations, avec extinctions et recolonisations', 'Une population de très grande taille', 'Une espèce en voie d’extinction', 'Un type d’habitat'], 0, 'C’est le cadre de Levins : l’équilibre entre extinctions locales et recolonisations maintient l’ensemble.'],
            ['Quel est le rôle d’un corridor écologique ?', ['Relier des habitats fragmentés pour permettre les déplacements', 'Augmenter la pollution', 'Isoler des populations', 'Introduire des espèces invasives'], 0, 'Il favorise les échanges entre populations et limite la consanguinité.'],
            ['Introduire quelques pumas du Texas dans la population de panthères de Floride relève de…', ['La réintroduction ex situ', 'Le renforcement génétique', 'La chasse sélective', 'La création d’une réserve'], 1, 'L’apport d’individus d’une autre population visait à réduire la consanguinité.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les changements globaux',
          axe: 'Écologie et évolution — 3e année',
          lecon: {
            titre: 'Climat, terres, océans, azote : les bouleversements d’échelle planétaire',
            cours: `Les **changements globaux** désignent les modifications de l’environnement planétaire d’origine humaine qui affectent le fonctionnement du système Terre et la biodiversité. Ils agissent ensemble et se renforcent.

## Le changement climatique
- La concentration atmosphérique en **CO2** est passée d’environ 280 ppm avant l’ère industrielle à plus de 420 ppm au début des années 2020, par combustion d’énergies fossiles et déforestation.
- La température moyenne mondiale a augmenté d’environ **1,1 °C** par rapport à 1850-1900 (GIEC, sixième rapport).
- Conséquences biologiques : **déplacement des aires de répartition** vers les pôles et en altitude (de l’ordre de la dizaine de kilomètres par décennie en latitude, en médiane pour de nombreux groupes), **décalages phénologiques** (floraison, ponte, migration plus précoces), **blanchissement des coraux** lors de vagues de chaleur, baisse de la production de certains écosystèmes.
- Une **désynchronisation trophique** survient quand deux espèces en interaction avancent leur calendrier à des vitesses différentes : exemple de la mésange charbonnière, dont la ponte doit coïncider avec le pic de chenilles, lui-même avancé par le réchauffement du printemps.

## L’acidification des océans
Environ un quart du CO2 émis est absorbé par l’océan, où il forme de l’acide carbonique. Le pH moyen de surface a baissé d’environ **0,1 unité** depuis l’ère préindustrielle. Comme le pH est logarithmique, cela correspond à une concentration en ions H+ multipliée par 10^0,1 = 1,26, soit **+26 %**. La baisse de l’ion carbonate gêne la **calcification** des coraux, mollusques et plancton calcaire.

## Les changements d’usage des terres
Conversion de milieux naturels en terres agricoles ou urbaines, fragmentation, intensification agricole : c’est, selon l’évaluation mondiale de l’IPBES (2019), le principal facteur de perte de biodiversité terrestre, devant la surexploitation, le changement climatique, la pollution et les espèces exotiques envahissantes.

## Les cycles biogéochimiques perturbés
L’usage d’engrais et la combustion ont fortement augmenté la fixation d’azote réactif. L’excès d’azote et de phosphore s’écoule vers les eaux : **eutrophisation**, prolifération d’algues, **zones mortes** hypoxiques dans les eaux côtières.

## Les invasions biologiques
Le commerce et les transports déplacent des espèces au-delà de leurs barrières naturelles ; certaines deviennent **envahissantes** (jussie, frelon asiatique, renouée du Japon) et modifient les communautés. Les îles sont particulièrement vulnérables.

## Les limites planétaires
Le cadre de **Rockström et collègues (2009, révisé en 2015)** identifie neuf processus (climat, intégrité de la biosphère, cycles de l’azote et du phosphore, usage des sols, eau douce, acidification des océans, ozone stratosphérique, aérosols, nouvelles entités chimiques) dont le franchissement de seuils risque de déstabiliser le système. L’IPBES estimait en 2019 qu’environ **un million d’espèces** sont menacées d’extinction, que l’on décrit parfois comme une « sixième extinction de masse » par comparaison avec les cinq précédentes.

!> Le réchauffement n’est pas la seule cause de perte de biodiversité : à l’échelle mondiale, le changement d’usage des terres pèse davantage aujourd’hui. Et une baisse de pH de 0,1 n’est pas « petite » : elle représente une hausse de 26 % de l’acidité.

## Cas pratique
*Situation.* Sur un site d’étude, le pic d’abondance des chenilles est passé du jour 120 de l’année en 1990 au jour 108 en 2020. Sur la même période, le pic de besoin alimentaire des jeunes oiseaux, lié à leur date de ponte, est passé du jour 120 au jour 114. En 1990, les deux pics coïncidaient.

*Analyse.* Pour les chenilles : avance de 12 jours en 30 ans, soit 0,4 jour par an. Pour les oiseaux : avance de 6 jours, soit 0,2 jour par an. L’écart était de 120 − 120 = 0 jour en 1990 ; il est de 114 − 108 = 6 jours en 2020 : le besoin des jeunes oiseaux survient désormais 6 jours après le pic de nourriture. La survie des jeunes baisse si la période de forte demande est décalée du pic de ressource.

*Conclusion.* Une désynchronisation phénologique mesurée en jours suffit à créer un déséquilibre trophique : c’est un mécanisme par lequel le changement climatique affecte des populations sans qu’aucun habitat ne soit détruit.`,
          },
          questions: [
            ['Quelle est la teneur approximative en CO2 de l’atmosphère avant l’ère industrielle ?', ['180 ppm', '280 ppm', '380 ppm', '480 ppm'], 1, 'Environ 280 ppm, contre plus de 420 ppm au début des années 2020.'],
            ['De combien la température moyenne mondiale a-t-elle augmenté par rapport à 1850-1900 (ordre de grandeur du GIEC, sixième rapport) ?', ['Environ 0,1 °C', 'Environ 1,1 °C', 'Environ 3 °C', 'Environ 5 °C'], 1, 'Le sixième rapport du GIEC indique environ 1,1 °C.'],
            ['Que désigne un décalage phénologique ?', ['Un changement de la date d’événements saisonniers du cycle de vie', 'Un changement de la forme d’une espèce', 'La perte d’un habitat', 'Une extinction locale'], 0, 'Floraison, ponte ou migration surviennent plus tôt ou plus tard qu’avant.'],
            ['Les chenilles avancent leur pic de 12 jours en 30 ans. De combien par an en moyenne ?', ['0,4 jour', '4 jours', '0,04 jour', '1,2 jour'], 0, '12 / 30 = 0,4 jour par an.'],
            ['Dans l’exemple de désynchronisation, pourquoi les jeunes oiseaux sont-ils pénalisés ?', ['Leur pic de besoin a moins avancé que le pic de nourriture', 'Il y a trop de chenilles', 'Les adultes ne pondent plus', 'Les chenilles deviennent toxiques'], 0, 'Le décalage entre besoin et ressource réduit la survie des jeunes.'],
            ['Une baisse de pH de 0,1 unité correspond à une concentration en H+ multipliée par…', ['1,01', '1,26', '10', '0,1'], 1, '10 à la puissance 0,1 vaut environ 1,26, soit une hausse de 26 %.'],
            ['Quelle conséquence de l’acidification océanique est directement liée à la baisse de l’ion carbonate ?', ['Une gêne à la calcification des coraux et mollusques', 'Une hausse de la salinité', 'Une baisse de la température de surface', 'Une hausse de la photosynthèse des forêts'], 0, 'Les organismes calcificateurs ont plus de mal à fabriquer leur squelette ou coquille.'],
            ['Selon l’évaluation mondiale de l’IPBES (2019), quel est le principal facteur de perte de biodiversité terrestre ?', ['Le changement d’usage des terres', 'Le volcanisme', 'Le trafic aérien', 'Le rayonnement cosmique'], 0, 'La conversion et la fragmentation des milieux naturels viennent en tête.'],
            ['L’eutrophisation est causée principalement par…', ['Un excès d’azote et de phosphore dans les eaux', 'Un manque d’azote', 'Une baisse de température', 'La disparition du plancton'], 0, 'Les nutriments en excès font proliférer des algues, dont la décomposition épuise l’oxygène.'],
            ['Que peuvent devenir des espèces introduites par les activités humaines ?', ['Des espèces envahissantes modifiant les communautés', 'Des espèces nécessairement protégées', 'Des espèces exclues de toute liste', 'Des espèces strictement marines'], 0, 'Certaines prolifèrent hors de leur aire d’origine et affectent les espèces locales.'],
            ['Que représente le cadre des limites planétaires de Rockström et collègues (2009) ?', ['Des seuils de processus du système Terre à ne pas franchir', 'Des frontières politiques', 'Une liste d’espèces protégées', 'La limite de croissance d’une population'], 0, 'Il définit neuf processus et des seuils au-delà desquels le système risque d’être déstabilisé.'],
            ['Dans l’exemple, le pic des chenilles est au jour 108 et le pic de besoin des oiseaux au jour 114 en 2020 (ils coïncidaient en 1990). La désynchronisation vaut…', ['0 jour', '3 jours', '12 jours', '6 jours'], 3, '114 − 108 = 6 jours de décalage.'],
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
