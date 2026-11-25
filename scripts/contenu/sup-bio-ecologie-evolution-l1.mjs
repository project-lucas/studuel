// ÉCOLOGIE ET ÉVOLUTION — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-ecologie-evolution`, classe « L1 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-ecologie-evolution',
  nom: 'Écologie et évolution',

  titreMigration: 'ÉCOLOGIE ET ÉVOLUTION L1 BIO — DARWIN ET LA SYNTHÈSE, BIODIVERSITÉ ET CLASSIFICATION, ÉCOSYSTÈMES ET FLUX D’ÉNERGIE (3 chapitres)',

  motif: `Contenu de la matière bio-ecologie-evolution de la licence Sciences de la vie,
première année (classe « L1 bio »).

Trois chapitres : la théorie de l’évolution de Darwin à la synthèse, la biodiversité et la
classification du vivant, les écosystèmes et les flux d’énergie. Chaque chapitre : une leçon
rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La théorie de l’évolution : de Darwin à la synthèse',
          axe: 'Écologie et évolution — 1re année',
          lecon: {
            titre: 'Comprendre l’évolution : du darwinisme à la théorie synthétique',
            cours: `L’**évolution biologique** désigne les changements des caractères héréditaires des populations au fil des générations. Sa compréhension a une histoire : de **Lamarck** à **Darwin**, puis à la **théorie synthétique** du XXe siècle.

## Lamarck et Darwin
**Jean-Baptiste de Lamarck** (1809) est le premier à proposer une théorie transformiste : les espèces changent. Son mécanisme, fondé sur l’usage ou le non-usage des organes et sur la transmission des caractères acquis, est réfuté : un caractère acquis au cours de la vie (la musculature d’un haltérophile) ne se transmet pas aux descendants par les gènes.

**Charles Darwin** publie en 1859 *L’Origine des espèces*, parallèlement aux idées d’**Alfred Russel Wallace**. Il propose la **sélection naturelle**, qui découle de quatre observations :
1. Les individus d’une population **varient**.
2. Une part de cette variation est **héréditaire**.
3. Les populations produisent **plus de descendants** que le milieu ne peut en nourrir : il y a une compétition pour les ressources.
4. Les individus dont les caractères conviennent le mieux au milieu **survivent et se reproduisent davantage** : leurs caractères deviennent plus fréquents.

Darwin ne connaît pas les gènes. La lacune est comblée par la **théorie synthétique de l’évolution** (années 1930-1940, avec Fisher, Haldane, Wright, Dobzhansky, Mayr), qui associe sélection naturelle et génétique des populations.

## Évolution = changement des fréquences alléliques
La théorie synthétique définit l’évolution comme la **variation de la fréquence des allèles** dans une population au cours des générations. Elle peut agir par quatre mécanismes :
| Mécanisme | Effet |
| Mutation | Crée de nouveaux allèles, source ultime de la variation |
| Sélection naturelle | Augmente la fréquence des allèles favorables (adaptation) |
| Dérive génétique | Variation aléatoire des fréquences, forte dans les petites populations |
| Migration (flux de gènes) | Échange d’allèles entre populations |

La **valeur sélective** (fitness) d’un génotype est son **succès reproducteur** relatif, c’est-à-dire le nombre de descendants fertiles qu’il laisse. La sélection peut être **stabilisante** (favorise les valeurs moyennes), **directionnelle** (favorise un extrême) ou **disruptive** (favorise les deux extrêmes).

La **dérive** se manifeste par l’**effet fondateur** (quelques individus colonisent un milieu) ou le **goulot d’étranglement** (réduction brutale de la population). Elle diminue la diversité génétique.

## Quelques exemples
- **Phalène du bouleau** (*Biston betularia*) : lors de la révolution industrielle en Angleterre, la forme sombre a augmenté en fréquence dans les régions polluées, où elle était moins repérée par les oiseaux prédateurs sur des troncs noircis ; les expériences de Kettlewell (années 1950) ont illustré cette sélection.
- **Résistance aux antibiotiques** : un antibiotique sélectionne les bactéries portant un allèle de résistance.
- **Drépanocytose et paludisme** : l’hétérozygote pour l’allèle de l’hémoglobine S est mieux protégé contre le paludisme, d’où une fréquence élevée de l’allèle dans certaines régions : c’est un **avantage de l’hétérozygote**.

## Les preuves de l’évolution
Les **fossiles** (formes de transition comme *Tiktaalik*), l’**anatomie comparée** (membres homologues de vertébrés construits sur un même plan), l’**embryologie**, la **biogéographie** et la **biologie moléculaire** (code génétique quasi universel, similitude des séquences entre espèces apparentées) convergent.

> La sélection trie la variation existante ; elle ne la crée pas, et elle ne vise aucun but.

!> L’erreur classique : dire que les individus « s’adaptent » en cours de vie et transmettent cette adaptation, ou que l’évolution est un progrès dirigé. C’est une population qui évolue, par tri de caractères héréditaires préexistants.

## Cas pratique
*Situation.* Dans une population de bactéries, un allèle de résistance à un antibiotique est présent chez 1 % des individus. En présence de l’antibiotique, ces bactéries ont une valeur sélective de 1,2 contre 1 pour les sensibles. Comment évolue la fréquence ?

*Analyse.* Pour un organisme haploïde, le rapport p / q (résistantes / sensibles) est multiplié par 1,2 à chaque génération. Au départ : 0,01 / 0,99 ≈ 0,0101. Après 25 générations : 0,0101 × 1,2²⁵ ≈ 0,0101 × 95 ≈ 0,96, donc p ≈ 0,96 / 1,96 ≈ **0,49**. Après 40 générations : 0,0101 × 1,2⁴⁰ ≈ 0,0101 × 1 470 ≈ 14,9, donc p ≈ **0,94**.

*Conclusion.* Même avec un avantage modéré, la fréquence d’un allèle rare reste faible longtemps puis grimpe vite (courbe en S). Sous traitement continu, les résistantes deviennent majoritaires en quelques dizaines de générations, soit quelques jours pour des bactéries qui se divisent toutes les 20 à 30 minutes.`,
          },
          questions: [
            ['Qui a publié L’Origine des espèces en 1859 ?', ['Lamarck', 'Darwin', 'Mendel', 'Linné'], 1, 'Charles Darwin y expose la sélection naturelle.'],
            ['Quelle idée de Lamarck est aujourd’hui réfutée ?', ['Les espèces changent', 'La transmission des caractères acquis', 'Le rôle du milieu', 'L’existence de fossiles'], 1, 'Un caractère acquis au cours de la vie ne se transmet pas par les gènes.'],
            ['Quelle condition n’est pas nécessaire à la sélection naturelle ?', ['Une variation entre individus', 'Un caractère héréditaire', 'Une reproduction différentielle', 'Une volonté d’adaptation'], 3, 'La sélection ne suppose aucune intention.'],
            ['Comment la théorie synthétique définit-elle l’évolution ?', ['Un progrès vers la complexité', 'Un changement de fréquences alléliques dans une population', 'La transmission des caractères acquis', 'L’apparition d’organes par besoin'], 1, 'C’est la variation de la fréquence des allèles au fil des générations.'],
            ['Quel mécanisme est la source ultime de nouveaux allèles ?', ['La dérive', 'La sélection', 'La mutation', 'La migration'], 2, 'Les autres mécanismes redistribuent ou trient des allèles existants.'],
            ['La dérive génétique est la plus forte dans…', ['Les grandes populations', 'Les petites populations', 'Les populations infinies', 'Aucune'], 1, 'Dans un petit effectif, le hasard modifie plus fortement les fréquences.'],
            ['Le goulot d’étranglement correspond à…', ['Une réduction brutale d’effectif', 'Une colonisation par de nombreux individus', 'Une mutation avantageuse', 'Un flux de gènes'], 0, 'Il réduit la diversité génétique par un tirage aléatoire de survivants.'],
            ['Qu’est-ce que la valeur sélective ?', ['La taille de l’individu', 'Le succès reproducteur relatif d’un génotype', 'La durée de vie', 'La force physique'], 1, 'C’est le nombre relatif de descendants fertiles laissés.'],
            ['Quelle sélection favorise les individus aux valeurs moyennes ?', ['Directionnelle', 'Disruptive', 'Stabilisante', 'Sexuelle'], 2, 'La sélection stabilisante élimine les extrêmes.'],
            ['L’avantage de l’hétérozygote est illustré par…', ['La phalène du bouleau', 'La drépanocytose et le paludisme', 'Les pinsons de Darwin', 'La résistance aux antibiotiques'], 1, 'L’hétérozygote AS est mieux protégé contre le paludisme et ne souffre pas de drépanocytose.'],
            ['Dans une population de bactéries, la sélection par un antibiotique conduit à…', ['La création d’un allèle de résistance chez toutes les bactéries', 'L’augmentation de la fréquence des bactéries déjà résistantes', 'La disparition de la variation', 'La transmission d’un caractère acquis'], 1, 'L’antibiotique trie les variants existants.'],
            ['Les membres antérieurs de la chauve-souris et de la baleine, construits sur un même plan, sont…', ['Analogues', 'Homologues', 'Identiques', 'Sans lien'], 1, 'Des organes homologues ont une origine évolutive commune malgré des fonctions différentes.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La biodiversité et la classification du vivant',
          axe: 'Écologie et évolution — 1re année',
          lecon: {
            titre: 'Nommer, mesurer et classer la diversité du vivant',
            cours: `La **biodiversité** désigne la diversité du vivant à trois niveaux : **génétique** (variation des allèles au sein d’une espèce), **spécifique** (nombre et abondance des espèces) et **écosystémique** (variété des milieux et des communautés). Environ **2 millions d’espèces** ont été décrites, bien moins que le nombre réel d’espèces, qui reste très incertain.

## Nommer les espèces
**Carl von Linné** (*Systema Naturae*, 1735, éditions suivantes) fixe la **nomenclature binominale** : un nom d’espèce comporte un **genre** (majuscule) puis une **épithète spécifique** (minuscule), en italique : *Homo sapiens*. Les rangs emboîtés de la classification linnéenne sont : domaine, règne, embranchement (phylum), classe, ordre, famille, genre, espèce.

## La notion d’espèce
Le **concept biologique d’espèce** (Ernst Mayr) définit une espèce comme un ensemble de populations naturelles dont les individus peuvent se reproduire entre eux en donnant des descendants fertiles, et sont **isolés reproductivement** d’autres ensembles. Il ne s’applique pas aux organismes à reproduction asexuée ni aux fossiles : d’autres concepts (morphologique, phylogénétique) le complètent.

## Les trois domaines du vivant
À partir de la comparaison de l’ARN ribosomique, **Carl Woese** montre en 1977 que les procaryotes comptent deux lignées très distinctes ; il propose en 1990 les trois **domaines** :
| Domaine | Cellule | Exemples |
| Bacteria | Procaryote | *Escherichia coli*, cyanobactéries |
| Archaea | Procaryote | Méthanogènes, halophiles, thermophiles |
| Eukarya | Eucaryote | Animaux, plantes, champignons, protistes |

Les Archaea sont, du point de vue moléculaire, plus proches des eucaryotes que des bactéries.

## La classification phylogénétique
La classification moderne reflète les **liens de parenté**. Elle s’appuie sur la **cladistique** (Willi Hennig) : on regroupe des espèces selon les **caractères dérivés partagés** (apomorphies ou synapomorphies), hérités d’un ancêtre commun exclusif. Un **clade** (groupe monophylétique) comprend un ancêtre commun et **tous** ses descendants.

- **Monophylétique** : ancêtre + tous ses descendants (mammifères).
- **Paraphylétique** : ancêtre + une partie seulement des descendants (les « poissons », « reptiles » classiques excluant les oiseaux ou les mammifères).
- **Polyphylétique** : groupe dont les membres n’ont pas un ancêtre commun exclusif.

Les oiseaux descendent de dinosaures théropodes : ils sont plus proches des crocodiles que des lézards.

## Construire un arbre
On dresse une **matrice** de présence (1) ou d’absence (0) de caractères pour chaque espèce, avec un **groupe externe** (espèce éloignée, qui permet de déterminer l’état ancestral). On regroupe d’abord les espèces qui partagent le plus de nouveautés.

## Mesurer et protéger la biodiversité
Un **point chaud** (hotspot) de biodiversité concentre une grande richesse d’espèces, dont beaucoup d’endémiques, menacée par les activités humaines. La **liste rouge de l’UICN** classe les espèces par degré de menace (préoccupation mineure, vulnérable, en danger, en danger critique). Les causes principales de l’érosion actuelle sont la perte et la fragmentation des habitats, la surexploitation, les pollutions, les espèces invasives et le changement climatique.

> Classer, ce n’est pas ranger par ressemblance : c’est reconstruire l’histoire des parentés.

!> L’erreur classique : croire que « poissons » ou « reptiles » forment des clades. Un groupe n’est valide que s’il contient l’ancêtre commun et tous ses descendants ; les reptiles traditionnels excluent les oiseaux, pourtant descendants du même ancêtre.

## Cas pratique
*Situation.* On compare quatre espèces : lamproie (groupe externe), truite, lézard, souris. Caractères : mâchoires (truite, lézard, souris), quatre membres (lézard, souris), amnios (lézard, souris), poils (souris). Quel arbre en déduire ?

*Analyse.* La lamproie, groupe externe, n’a aucun de ces caractères dérivés. Les **mâchoires** réunissent truite, lézard et souris : leur ancêtre commun est postérieur à celui de la lamproie. Les **quatre membres** et l’**amnios** réunissent lézard et souris, à l’exclusion de la truite. Les **poils** n’appartiennent qu’à la souris, qui se place à part.

*Conclusion.* L’arbre est (lamproie, (truite, (lézard, souris))). Le lézard est donc plus proche de la souris que de la truite : le groupe « poissons » serait paraphylétique, car la truite et la lamproie n’ont pas d’ancêtre commun exclusif.`,
          },
          questions: [
            ['Qui a instauré la nomenclature binominale ?', ['Darwin', 'Linné', 'Woese', 'Mayr'], 1, 'Carl von Linné a fixé la règle genre + épithète spécifique.'],
            ['Comment s’écrit correctement le nom d’espèce de l’être humain ?', ['homo Sapiens', 'Homo sapiens', 'HOMO SAPIENS', 'Homo Sapiens'], 1, 'Genre en majuscule initiale, épithète en minuscule, le tout en italique.'],
            ['Quel est l’ordre correct des rangs de la classification, du plus large au plus étroit ?', ['Genre, famille, ordre, classe', 'Classe, ordre, famille, genre', 'Ordre, classe, genre, famille', 'Famille, genre, ordre, classe'], 1, 'Classe, ordre, famille, genre, puis espèce.'],
            ['Quels sont les trois domaines du vivant ?', ['Animaux, plantes, champignons', 'Bacteria, Archaea, Eukarya', 'Procaryotes, virus, eucaryotes', 'Bryophytes, ptéridophytes, spermatophytes'], 1, 'Ils ont été proposés par Woese à partir de l’ARN ribosomique.'],
            ['Qui a défini le concept biologique d’espèce ?', ['Linné', 'Mayr', 'Hennig', 'Wallace'], 1, 'Ernst Mayr l’a fondé sur l’interfécondité et l’isolement reproducteur.'],
            ['Qu’est-ce qu’un clade ?', ['Un groupe de ressemblance', 'Un ancêtre commun et tous ses descendants', 'Un groupe sans ancêtre commun', 'Un genre'], 1, 'C’est un groupe monophylétique.'],
            ['Les « poissons » forment un groupe…', ['Monophylétique', 'Paraphylétique', 'Polyphylétique obligatoirement', 'Un clade valide'], 1, 'Ils excluent les tétrapodes, descendants des mêmes ancêtres.'],
            ['Quel groupe d’animaux actuels est le plus proche des crocodiles ?', ['Les lézards', 'Les serpents', 'Les oiseaux', 'Les tortues uniquement'], 2, 'Oiseaux et crocodiles forment un clade, celui des archosaures.'],
            ['Un caractère dérivé partagé par plusieurs espèces suggère…', ['Une convergence obligatoire', 'Un ancêtre commun exclusif', 'Une absence de parenté', 'Un hasard'], 1, 'C’est l’indice de parenté retenu en cladistique.'],
            ['À quoi sert le groupe externe dans la construction d’un arbre ?', ['À augmenter le nombre d’espèces', 'À déterminer l’état ancestral des caractères', 'À mesurer la biodiversité', 'À nommer les espèces'], 1, 'Il permet de distinguer caractères ancestraux et dérivés.'],
            ['Les trois niveaux de la biodiversité sont…', ['Génétique, spécifique, écosystémique', 'Aérienne, terrestre, marine', 'Rare, commune, invasive', 'Producteurs, consommateurs, décomposeurs'], 0, 'La biodiversité se mesure des gènes aux écosystèmes.'],
            ['Un point chaud de biodiversité est…', ['Une région volcanique', 'Une région riche en espèces dont beaucoup d’endémiques et fortement menacée', 'Un désert', 'Une zone polluée sans espèces'], 1, 'On les protège en priorité pour leur forte valeur de conservation.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les écosystèmes et les flux d’énergie',
          axe: 'Écologie et évolution — 1re année',
          lecon: {
            titre: 'Comment l’énergie et la matière circulent dans un écosystème',
            cours: `Un **écosystème** associe une **biocénose** (l’ensemble des êtres vivants d’un milieu) et un **biotope** (le milieu physique et chimique qu’ils occupent). Ses éléments interagissent et échangent de l’énergie et de la matière. L’**écologie** étudie ces relations.

## Les niveaux trophiques
- **Producteurs primaires** (autotrophes) : plantes, algues, cyanobactéries. Ils fixent l’énergie lumineuse par photosynthèse et fabriquent de la matière organique à partir de CO2.
- **Consommateurs** (hétérotrophes) : de premier ordre (**herbivores**), de deuxième ordre (carnivores qui mangent des herbivores), de troisième ordre, etc. Les **omnivores** occupent plusieurs niveaux.
- **Décomposeurs** (bactéries, champignons) et **détritivores** : dégradent la matière morte et libèrent les sels minéraux.

Une **chaîne trophique** est une suite linéaire (herbe → sauterelle → grenouille → couleuvre → rapace). Dans la réalité, les relations forment un **réseau trophique**, plus complexe et plus stable.

## L’énergie : un flux à sens unique
L’énergie solaire est captée par les producteurs ; à chaque transfert, une grande part est perdue sous forme de **chaleur** (respiration, métabolisme) ou non consommée. L’énergie **ne se recycle pas** : elle entre sous forme de lumière et sort sous forme de chaleur.

On distingue :
- la **production primaire brute (PPB)** : toute la matière organique fabriquée par photosynthèse ;
- la **production primaire nette (PPN)** = PPB − respiration des producteurs (R), énergie disponible pour les consommateurs.

Le **rendement écologique** d’un transfert est le rapport entre l’énergie assimilée au niveau supérieur et celle du niveau inférieur. Il est de l’ordre de **10 %** en moyenne (règle approximative, qui varie en pratique d’environ 5 à 20 % selon les cas). Ainsi, les chaînes trophiques comptent rarement plus de quatre ou cinq maillons, et la biomasse des carnivores supérieurs est faible.

La photosynthèse ne convertit en matière organique qu’une faible part de l’énergie lumineuse reçue (de l’ordre de 1 à 2 % pour l’ensemble de la biosphère).

## Les pyramides écologiques
On représente les niveaux trophiques par des rectangles superposés : pyramide des **énergies** (toujours pointue), des **biomasses** et des **nombres**. Les pyramides de biomasse ou de nombres peuvent être inversées dans certains milieux (océan : le phytoplancton, à renouvellement très rapide, a une biomasse inférieure à celle du zooplancton qui s’en nourrit).

## Les cycles de la matière
Contrairement à l’énergie, la **matière** circule en **cycles biogéochimiques** : les atomes passent du milieu aux êtres vivants et reviennent au milieu.
- **Carbone** : fixé par la photosynthèse, restitué par la respiration, la décomposition et la combustion ; les réservoirs sont l’atmosphère, l’océan, la biomasse et les roches.
- **Azote** : l’azote de l’air N2 est fixé par certaines bactéries (**fixation**, notamment des légumineuses à nodosités), transformé en nitrates (**nitrification**) absorbés par les plantes, puis renvoyé à l’atmosphère par **dénitrification**.
- **Phosphore** : cycle surtout sédimentaire, sans phase gazeuse notable ; élément limitant, son excès provoque l’**eutrophisation** des eaux.

## Bioaccumulation
Certains polluants (mercure, pesticides organochlorés comme le DDT) s’accumulent dans les tissus et se **concentrent le long de la chaîne** : c’est l’**amplification trophique** ou bioamplification. Les prédateurs supérieurs sont les plus exposés.

> L’énergie traverse l’écosystème en s’épuisant ; la matière y tourne en boucle.

!> L’erreur classique : parler d’un « cycle de l’énergie » ou croire que les décomposeurs recyclent l’énergie. Ils recyclent la matière ; l’énergie finit en chaleur.

## Cas pratique
*Situation.* Dans une prairie, la production primaire nette est de 20 000 kJ·m⁻²·an⁻¹. Les herbivores assimilent 2 000, les carnivores de premier ordre 300, ceux de second ordre 30 (mêmes unités). Calculer les rendements.

*Analyse.* Producteurs → herbivores : 2 000 / 20 000 = **10 %**. Herbivores → carnivores 1 : 300 / 2 000 = **15 %**. Carnivores 1 → carnivores 2 : 30 / 300 = **10 %**. Rendement global, des producteurs aux carnivores de second ordre : 30 / 20 000 = **0,15 %**.

*Conclusion.* Les rendements restent proches de 10 %. Moins de 0,2 % de la production nette arrive au sommet, ce qui explique le petit nombre de prédateurs de sommet et la brièveté des chaînes trophiques.`,
          },
          questions: [
            ['Qu’est-ce qu’un écosystème ?', ['Une biocénose seule', 'Un biotope seul', 'Une biocénose et son biotope en interaction', 'Une population d’une espèce'], 2, 'L’écosystème est l’ensemble formé des êtres vivants et de leur milieu.'],
            ['Quel organisme est un producteur primaire ?', ['Le lièvre', 'Le champignon décomposeur', 'Le phytoplancton', 'Le loup'], 2, 'Il fabrique de la matière organique par photosynthèse.'],
            ['Quel rôle jouent les décomposeurs ?', ['Ils produisent de la matière organique par photosynthèse', 'Ils dégradent la matière morte et libèrent des sels minéraux', 'Ils chassent les herbivores', 'Ils stockent l’énergie solaire'], 1, 'Bactéries et champignons ferment le cycle de la matière.'],
            ['Que devient l’essentiel de l’énergie perdue à chaque niveau trophique ?', ['Elle est recyclée', 'Elle est dissipée en chaleur', 'Elle est stockée indéfiniment', 'Elle devient de la matière minérale'], 1, 'La respiration dissipe l’énergie sous forme de chaleur.'],
            ['Quel est le rendement écologique moyen d’un transfert, en première approximation ?', ['1 %', '10 %', '50 %', '90 %'], 1, 'On retient environ 10 %, avec de fortes variations selon les cas.'],
            ['La production primaire nette est égale à…', ['La PPB plus la respiration', 'La PPB moins la respiration des producteurs', 'La respiration seule', 'La biomasse des herbivores'], 1, 'PPN = PPB − R.'],
            ['Quelle pyramide est toujours pointue ?', ['Des nombres', 'Des biomasses', 'Des énergies', 'Aucune'], 2, 'L’énergie ne peut que diminuer à chaque transfert.'],
            ['Quel processus transforme les nitrates en azote gazeux ?', ['La nitrification', 'La dénitrification', 'La photosynthèse', 'La fixation'], 1, 'La dénitrification restitue N2 à l’atmosphère.'],
            ['Quelle bactérie vit en symbiose avec les légumineuses et fixe l’azote de l’air ?', ['Les Rhizobium', 'Escherichia coli', 'Les cyanobactéries uniquement', 'Aucune'], 0, 'Les nodosités racinaires abritent des bactéries fixatrices d’azote.'],
            ['Les polluants qui se concentrent le long de la chaîne alimentaire illustrent…', ['L’amplification trophique', 'La photosynthèse', 'L’eutrophisation', 'La sélection naturelle'], 0, 'Les prédateurs supérieurs accumulent les plus fortes teneurs.'],
            ['L’énergie circule en cycle, comme la matière.', ['Vrai', 'Faux'], 1, 'L’énergie est dissipée en chaleur ; seule la matière se recycle.'],
            ['Dans une chaîne, 40 000 kJ de producteurs donnent 4 000 kJ d’herbivores puis 400 kJ de carnivores. Quel est le rendement du dernier transfert ?', ['1 %', '10 %', '25 %', '100 %'], 1, '400 / 4 000 = 10 %.'],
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
