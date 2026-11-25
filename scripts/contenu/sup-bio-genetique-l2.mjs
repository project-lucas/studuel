// GÉNÉTIQUE ET HÉRÉDITÉ — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-genetique`, classe « L2 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-genetique',
  nom: 'Génétique et hérédité',

  titreMigration: 'GÉNÉTIQUE ET HÉRÉDITÉ L2 BIO — GÉNÉTIQUE BACTÉRIENNE, MUTATIONS ET RÉPARATION, HARDY-WEINBERG (3 chapitres)',

  motif: `Contenu de la matière bio-genetique de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Trois chapitres : la génétique bactérienne, les mutations et la réparation de l’ADN,
la génétique des populations (Hardy-Weinberg). Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La génétique bactérienne',
          axe: 'Génétique et hérédité — 2e année',
          lecon: {
            titre: 'Échanger des gènes sans reproduction sexuée : conjugaison, transformation, transduction',
            cours: `Une bactérie est **haploïde** : son génome est un chromosome circulaire (environ 4,6 millions de paires de bases chez *Escherichia coli*), souvent accompagné de **plasmides**. Elle se divise par scissiparité et ne fait pas de méiose ; pourtant, les bactéries échangent des gènes, par trois mécanismes de **transfert horizontal**. Ces transferts sont à l’origine de la diffusion rapide de la résistance aux antibiotiques.

## Les trois voies de transfert
| Mécanisme | Vecteur | Matériel transféré | Découverte |
| Transformation | Aucun (ADN nu du milieu) | Fragment d’ADN | Griffith (1928), Avery, MacLeod et McCarty (1944) |
| Conjugaison | Contact par un pilus | Plasmide ou chromosome | Lederberg et Tatum (1946) |
| Transduction | Bactériophage | Fragment bactérien empaqueté par erreur | Zinder et Lederberg (1952) |

## La transformation
En 1928, Griffith montre que des pneumocoques de type R inoffensifs, mélangés à des pneumocoques S tués par la chaleur, deviennent virulents : un « principe transformant » est passé des cellules mortes aux cellules vivantes. Avery, MacLeod et McCarty établissent en 1944 que ce principe est l’**ADN**. Une bactérie est dite **compétente** quand elle peut absorber l’ADN extérieur ; la compétence est naturelle chez certaines espèces, artificielle (choc thermique, électroporation) chez d’autres.

## La conjugaison
Le **facteur F** (fertilité) est un plasmide d’environ 100 kb qui porte les gènes **tra** (formation du pilus sexuel et transfert). Une bactérie **F+** (donneuse) forme un pilus, s’accole à une bactérie **F−** (receveuse) et lui transfère une copie du plasmide, par réplication en cercle roulant : la receveuse devient F+.

- Quand F s’intègre au chromosome, la souche est **Hfr** (haute fréquence de recombinaison). Le transfert commence à l’origine de transfert oriT, **à l’intérieur de F**, et entraîne le chromosome à vitesse constante. Le transfert complet dure environ 100 minutes ; l’union est presque toujours rompue avant, et les gènes de F, entrés en dernier, ne sont presque jamais transférés : la receveuse reste **F−**.
- F peut se détacher en emportant un fragment de chromosome : c’est un **F′**.

## La cartographie par conjugaison interrompue
Jacob et Wollman (1957) mélangent une souche Hfr et une souche F−, puis interrompent le contact dans un mixeur à intervalles réguliers. Un gène apparaît chez les receveuses à un temps précis après le début du transfert : l’ordre d’entrée donne l’**ordre des gènes**, et le temps d’entrée leur distance en **minutes**. La carte d’*E. coli* compte 100 minutes. Pour sélectionner les recombinants, on utilise la **contre-sélection** : un antibiotique tue la souche donneuse (par exemple une résistance à la streptomycine du receveur) et un milieu sans nutriment sélectionne des prototrophes.

## La transduction
- **Généralisée** (phage P1, tête contenant environ 2 minutes de la carte d’E. coli) : lors de l’assemblage, un fragment quelconque de l’ADN bactérien est empaqueté au lieu de l’ADN du phage. La **cotransduction** de deux gènes (transfert dans la même particule) est d’autant plus fréquente que ces gènes sont proches : elle permet de cartographier à fine échelle.
- **Spécialisée** (phage λ, tempéré) : le prophage inséré dans le chromosome s’excise de façon imprécise et emporte les gènes voisins du site d’intégration (**gal** ou **bio**) ; seuls ces gènes sont transduits.

## Les éléments mobiles
Les **plasmides R** portent des gènes de résistance aux antibiotiques ; les **transposons** (séquences d’insertion, transposons composites) sautent d’un site à l’autre, d’un plasmide au chromosome, et assemblent des résistances multiples. Un **intégron** capture des cassettes de gènes.

> Le transfert horizontal n’est pas de la reproduction : la bactérie reçoit un fragment, le génome de la receveuse devient mosaïque, mais la division reste clonale.

!> L’erreur classique : croire que la conjugaison produit un zygote. Il n’y a qu’un transfert unidirectionnel d’ADN du donneur vers le receveur ; le receveur est un **mérozygote** (diploïde partiel), qui ne conserve qu’un fragment de l’ADN reçu après recombinaison.

## Cas pratique
*Situation.* Une souche Hfr est croisée avec une souche F− auxotrophe. On interrompt la conjugaison à différents temps. Le gène A est détecté chez les receveuses à partir de 8 minutes, le gène B à 18 minutes, le gène C à 30 minutes. La souche F− est résistante à la streptomycine ; on la sélectionne sur milieu avec streptomycine.

*Analyse.* L’ordre d’entrée est A, puis B, puis C. Distance A-B : 18 − 8 = 10 minutes ; distance B-C : 30 − 18 = 12 minutes ; distance A-C : 30 − 8 = 22 minutes, soit la somme des deux, ce qui confirme la linéarité de la carte. La streptomycine tue les donneuses sensibles et ne laisse que les receveuses.

*Conclusion.* La carte donne l’ordre A-B-C avec des intervalles de 10 et 12 minutes. Si A est proche de l’origine de transfert, le gène F de fertilité est loin (dernier à entrer) : les receveuses restent F−.`,
          },
          questions: [
            ['Quelle expérience a montré que l’ADN est le principe transformant ?', ['Griffith (1928)', 'Avery, MacLeod et McCarty (1944)', 'Meselson et Stahl (1958)', 'Jacob et Monod (1961)'], 1, 'Après Griffith, ils ont montré que seul l’ADN purifié transforme les bactéries.'],
            ['Quel mécanisme de transfert fait intervenir un bactériophage ?', ['La transformation', 'La conjugaison', 'La transduction', 'La scissiparité'], 2, 'La transduction transfère de l’ADN bactérien par l’intermédiaire d’une particule virale.'],
            ['Quelle structure établit le contact lors de la conjugaison ?', ['Le flagelle', 'Le pilus sexuel', 'La capsule', 'Le septum'], 1, 'Le pilus est codé par les gènes tra du facteur F.'],
            ['Pourquoi les receveuses d’un croisement Hfr × F− restent-elles presque toujours F− ?', ['Le facteur F est détruit', 'Les gènes de F entrent en dernier et le transfert est interrompu avant', 'Les F− résistent au transfert', 'F est dégradé par une enzyme'], 1, 'Le transfert de 100 minutes est rarement complet : F reste donc dans la donneuse.'],
            ['Dans une expérience de conjugaison interrompue, les gènes entrent à 5, 17 et 40 minutes. Quelle est la distance entre les deux premiers ?', ['5 min', '12 min', '17 min', '22 min'], 1, 'Distance = 17 − 5 = 12 minutes.'],
            ['La transduction spécialisée par le phage λ transfère…', ['N’importe quel gène bactérien', 'Seulement les gènes voisins du site d’intégration du prophage', 'Uniquement des plasmides', 'Uniquement le facteur F'], 1, 'Une excision imprécise emporte les gènes gal ou bio voisins.'],
            ['Dans la transduction généralisée, la cotransduction de deux gènes est…', ['Indépendante de la distance', 'Plus fréquente pour des gènes proches', 'Plus fréquente pour des gènes éloignés', 'Impossible'], 1, 'Deux gènes proches ont plus de chances d’être empaquetés dans la même particule.'],
            ['Que désigne un F′ ?', ['Un plasmide F portant un fragment du chromosome', 'Un phage défectueux', 'Une souche F−', 'Un transposon'], 0, 'F′ résulte d’une excision anormale qui emporte des gènes chromosomiques.'],
            ['Une souche Hfr est une souche dans laquelle…', ['F est intégré au chromosome', 'F est libre dans le cytosol', 'F est absent', 'F est dans un phage'], 0, 'Une Hfr transfère des gènes chromosomiques à haute fréquence.'],
            ['La résistance à des antibiotiques se propage entre bactéries surtout par…', ['Mitose', 'Plasmides conjugatifs et transposons', 'Méiose', 'Fusion de noyaux'], 1, 'Les plasmides R se transfèrent par conjugaison, les transposons assemblent les résistances.'],
            ['La carte génétique d’E. coli construite par conjugaison interrompue est graduée en…', ['Centimorgans', 'Minutes', 'Paires de bases uniquement', 'Pourcentage de recombinaison uniquement'], 1, 'Le temps d’entrée d’un gène est son abscisse sur une carte de 100 minutes.'],
            ['Une bactérie compétente est une bactérie…', ['Résistante aux antibiotiques', 'Capable d’absorber de l’ADN du milieu', 'Capable de faire une méiose', 'Dépourvue de plasmide'], 1, 'La compétence conditionne la transformation.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les mutations et la réparation de l’ADN',
          axe: 'Génétique et hérédité — 2e année',
          lecon: {
            titre: 'Altérer l’ADN, le réparer : mutations et mécanismes de réparation',
            cours: `Une **mutation** est une modification héréditaire de la séquence de l’ADN. Elle est la source de la variation génétique, mais aussi de maladies. L’ADN est chimiquement fragile : on estime que chaque cellule humaine perd environ 10 000 purines par jour par dépurination spontanée, et subit des désaminations (cytosine en uracile). Si les systèmes de réparation n’existaient pas, l’information serait vite perdue.

## Les types de mutations
| Type | Effet sur l’ADN | Conséquence sur la protéine |
| Substitution, transition | Purine par purine (A/G) ou pyrimidine par pyrimidine (C/T) | Variable |
| Substitution, transversion | Purine par pyrimidine, ou l’inverse | Variable |
| Mutation silencieuse | Codon synonyme | Aucune |
| Faux-sens | Codon d’un autre acide aminé | Acide aminé changé |
| Non-sens | Codon stop prématuré | Protéine tronquée |
| Insertion ou délétion | Ajout ou perte de nucléotides | Décalage du cadre de lecture si ce n’est pas un multiple de 3 |

Un exemple de faux-sens : la drépanocytose, où la substitution GAG en GTG remplace un acide glutamique par une valine dans la β-globine. Une insertion ou une délétion d’un nombre de nucléotides non multiple de trois décale tout le cadre en aval.

## Les agents mutagènes
- **Spontanés** : erreurs de réplication (taux final d’environ 10−9 à 10−10 par base après relecture et réparation), tautomérie des bases, dépurination, désamination.
- **Chimiques** : analogues de bases (**5-bromouracile**, qui mime la thymine mais s’apparie parfois à G), **agents alkylants** (EMS, qui alkyle la guanine), **agents intercalants** (proflavine, bromure d’éthidium : insertions et délétions), acide nitreux (désamination).
- **Physiques** : **UV** (dimères de thymine par cyclobutane), **rayonnements ionisants** (cassures de l’ADN).

Le **test d’Ames** utilise des souches de *Salmonella* auxotrophes pour l’histidine : un composé mutagène, souvent activé par un extrait de foie, provoque des réversions en prototrophes ; le nombre de colonies mesure le pouvoir mutagène.

## Les systèmes de réparation
- **Photoréactivation** : la **photolyase** (bactéries, pas chez l’humain) rompt les dimères de thymine grâce à la lumière visible.
- **Réparation par excision de bases (BER)** : une **ADN glycosylase** retire la base anormale (uracile, base oxydée), une endonucléase AP coupe le brin, la polymérase et la ligase comblent.
- **Réparation par excision de nucléotides (NER)** : répare les lésions volumineuses déformant la double hélice (dimères de thymine, adduits). Un fragment d’environ 30 nucléotides est excisé puis resynthétisé. Son déficit cause le **xeroderma pigmentosum** (hypersensibilité aux UV, cancers cutanés).
- **Réparation des mésappariements (MMR)** : chez *E. coli*, **MutS** reconnaît le mésappariement, **MutL** recrute **MutH**, qui coupe le brin non méthylé (le brin néosynthétisé est transitoirement hémi-méthylé par Dam, ce qui permet de reconnaître le brin fautif). Chez l’humain, les gènes MSH2 et MLH1 sont mutés dans le **syndrome de Lynch** (cancer colorectal héréditaire sans polypose).
- **Réparation des cassures double brin** : la **jonction d’extrémités non homologues (NHEJ)**, rapide mais source d’erreurs (protéines Ku70/Ku80), et la **recombinaison homologue**, fidèle car elle utilise la chromatide sœur comme matrice (protéines **BRCA1, BRCA2, RAD51**). Des mutations de BRCA1 et BRCA2 prédisposent aux cancers du sein et de l’ovaire.

> Une lésion qui échappe à la réparation avant la réplication devient mutation, définitivement transmise aux cellules filles.

!> L’erreur classique : croire que toute mutation est nuisible. Beaucoup sont silencieuses ou neutres, et certaines sont favorables : c’est la matière première de l’évolution.

## Cas pratique
*Situation.* Un enfant présente une photosensibilité extrême, des taches pigmentaires sur la peau exposée au soleil et des lésions précancéreuses précoces. Les fibroblastes du patient sont irradiés par des UV, puis on mesure la réparation de l’ADN.

*Analyse.* Les UV provoquent des dimères de thymine, lésions volumineuses réparées par le **NER**. Les cellules du patient ne réparent pas ces dimères, alors que leur réparation des cassures double brin est normale.

*Conclusion.* Le diagnostic est un **xeroderma pigmentosum**, maladie récessive du NER. Les dimères non réparés bloquent la réplication ou provoquent des mutations, d’où les cancers cutanés précoces. Le traitement consiste en une photoprotection stricte.`,
          },
          questions: [
            ['Une transition est le remplacement…', ['D’une purine par une pyrimidine', 'D’une purine par une purine ou d’une pyrimidine par une pyrimidine', 'D’une base par une délétion', 'De tout le codon'], 1, 'A/G ou C/T sont des transitions ; purine/pyrimidine, des transversions.'],
            ['Une mutation créant un codon stop prématuré est dite…', ['Silencieuse', 'Faux-sens', 'Non-sens', 'De décalage'], 2, 'Elle produit une protéine tronquée.'],
            ['La délétion d’un seul nucléotide dans un gène provoque…', ['Une mutation silencieuse', 'Un décalage du cadre de lecture', 'Un faux-sens uniquement', 'Aucun effet'], 1, 'Le cadre est décalé en aval du site.'],
            ['La drépanocytose résulte du remplacement de GAG par GTG. Quel type de mutation est-ce ?', ['Non-sens', 'Faux-sens', 'Silencieuse', 'Décalage du cadre'], 1, 'Un acide glutamique est remplacé par une valine.'],
            ['Quelle lésion est typiquement provoquée par les UV ?', ['Des cassures double brin', 'Des dimères de thymine', 'Des délétions de gènes', 'Des insertions de transposons'], 1, 'Deux thymines voisines forment un cyclobutane.'],
            ['Quel système répare les dimères de thymine chez l’humain ?', ['La photolyase', 'Le NER', 'Le MMR', 'Le NHEJ'], 1, 'La photolyase est absente chez l’humain ; le NER excise la lésion.'],
            ['Quel système répare des erreurs d’appariement après la réplication ?', ['BER', 'NER', 'MMR', 'NHEJ'], 2, 'MutS reconnaît le mésappariement, MutH coupe le brin non méthylé.'],
            ['Une mutation des gènes BRCA1 ou BRCA2 affecte…', ['La photoréactivation', 'La recombinaison homologue', 'La transcription seule', 'La traduction'], 1, 'Ces protéines participent à la réparation des cassures double brin sans erreur.'],
            ['Quelle enzyme initie la réparation par excision de bases ?', ['Une ADN glycosylase', 'La photolyase', 'MutS', 'La télomérase'], 0, 'La glycosylase retire la base altérée, laissant un site abasique.'],
            ['Le test d’Ames sert à…', ['Détecter les cassures chromosomiques', 'Évaluer le pouvoir mutagène d’un composé avec des souches de Salmonella', 'Mesurer la vitesse de réplication', 'Séquencer un génome'], 1, 'Il mesure la réversion de mutations d’auxotrophie pour l’histidine.'],
            ['Pourquoi les nouvelles chaînes d’ADN d’E. coli sont-elles reconnues comme fautives par le système MMR ?', ['Elles sont plus longues', 'Elles sont transitoirement non méthylées', 'Elles sont d’une autre base', 'Elles contiennent de l’uracile'], 1, 'Dam méthyle l’adénine avec retard : le brin non méthylé est le brin néosynthétisé.'],
            ['Un agent intercalant comme le bromure d’éthidium provoque surtout…', ['Des transitions', 'Des insertions ou délétions', 'Des dimères de thymine', 'Des transversions uniquement'], 1, 'Il s’insère entre les bases et provoque des décalages du cadre.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La génétique des populations : Hardy-Weinberg',
          axe: 'Génétique et hérédité — 2e année',
          lecon: {
            titre: 'Fréquences alléliques, équilibre et forces évolutives',
            cours: `La génétique des populations étudie la distribution des allèles dans un groupe d’individus qui se reproduisent entre eux et sa variation au cours des générations. Elle décrit deux grandeurs : les **fréquences alléliques** (proportion de chaque allèle) et les **fréquences génotypiques** (proportion de chaque génotype).

## Le principe de Hardy-Weinberg
Pour un gène à deux allèles A (fréquence p) et a (fréquence q), avec p + q = 1, une population **panmictique** (accouplements au hasard), de grande taille, sans mutation, sans migration, sans sélection, atteint en **une seule génération** l’équilibre :

p² + 2pq + q² = 1

- p² : fréquence des homozygotes AA
- 2pq : fréquence des hétérozygotes Aa
- q² : fréquence des homozygotes aa

À l’équilibre, les fréquences alléliques **ne changent plus** d’une génération à l’autre. Dans une population donnée, les fréquences se calculent à partir des effectifs : p = (2 × nAA + nAa) / (2N).

## Vérifier l’équilibre : le test du chi-deux
On compare les effectifs observés aux effectifs attendus avec : chi² = somme de (observé − attendu)² / attendu. Le nombre de degrés de liberté est le nombre de classes moins 1 moins le nombre de paramètres estimés : 3 − 1 − 1 = **1** pour deux allèles. Le seuil de non-rejet à 5 % est **3,84**.

## Les maladies récessives
La fréquence d’une maladie autosomique récessive est q². Les porteurs sains sont bien plus nombreux : **2pq**, soit environ **2q** quand q est petit.
Exemple : maladie de fréquence 1/2 500, donc q² = 0,0004 et q = 0,02 ; p = 0,98 ; porteurs = 2 × 0,98 × 0,02 ≈ 0,039, soit environ 1 personne sur 25. Les malades (1/2 500) ne représentent donc qu’une faible part des porteurs.

## Gènes liés à l’X
Les hommes sont hémizygotes : la fréquence d’un allèle récessif chez les hommes vaut q. Chez les femmes, la fréquence des atteintes est q². Pour le daltonisme, si 8 % des hommes sont atteints, q = 0,08 et la fréquence des femmes atteintes est q² = 0,0064, soit 0,64 %.

## Les forces qui déplacent l’équilibre
- **Mutation** : apporte de nouveaux allèles, lentement (taux de l’ordre de 10−5 à 10−8).
- **Sélection naturelle** : modifie la fréquence des allèles selon leur effet sur la **valeur sélective** (fitness) ; contre un allèle récessif létal, l’élimination est très lente quand q est petit, car l’allèle se cache dans les hétérozygotes.
- **Dérive génétique** : fluctuations au hasard, d’autant plus fortes que la population est petite (effet fondateur, goulot d’étranglement).
- **Migration (flux de gènes)** : mélange des fréquences entre populations.
- **Consanguinité et accouplements non aléatoires** : modifient les fréquences génotypiques (excès d’homozygotes) sans changer les fréquences alléliques. Le coefficient de consanguinité F mesure la probabilité que deux allèles soient identiques par descendance.
- Une population mélangeant deux sous-populations d’allèles différents présente un déficit d’hétérozygotes : c’est l’**effet Wahlund**.

> Hardy-Weinberg est un modèle de référence : ses écarts renseignent sur l’action des forces évolutives.

!> L’erreur classique : confondre fréquence allélique et fréquence génotypique. Une maladie à 1 sur 10 000 ne signifie pas que l’allèle est présent chez 1 sur 10 000 personnes : q = 0,01, et un individu sur 50 environ est porteur.

## Cas pratique
*Situation.* Dans un échantillon de 1 000 personnes, on trouve 298 génotypes AA, 489 Aa et 213 aa. La population est-elle à l’équilibre de Hardy-Weinberg ?

*Analyse.* Fréquence de A : p = (2 × 298 + 489) / 2 000 = 1 085 / 2 000 = 0,5425 ; q = 0,4575. Effectifs attendus : AA = 0,5425² × 1 000 ≈ 294,3 ; Aa = 2 × 0,5425 × 0,4575 × 1 000 ≈ 496,4 ; aa = 0,4575² × 1 000 ≈ 209,3. Chi² = (298 − 294,3)² / 294,3 + (489 − 496,4)² / 496,4 + (213 − 209,3)² / 209,3 ≈ 0,047 + 0,110 + 0,065 ≈ **0,22**.

*Conclusion.* 0,22 est inférieur à 3,84 (1 degré de liberté, seuil de 5 %) : on ne rejette pas l’hypothèse d’équilibre de Hardy-Weinberg.`,
          },
          questions: [
            ['À l’équilibre de Hardy-Weinberg, que vaut la fréquence des hétérozygotes ?', ['p²', '2pq', 'q²', 'p + q'], 1, 'Le terme central de p² + 2pq + q² = 1 représente les hétérozygotes.'],
            ['Une maladie récessive touche 1 personne sur 10 000. Que vaut q ?', ['0,0001', '0,001', '0,01', '0,1'], 2, 'q² = 0,0001, donc q = 0,01.'],
            ['Dans le cas de q = 0,01, quelle est la fréquence approximative des porteurs sains ?', ['0,0001', '0,02', '0,2', '0,5'], 1, '2pq = 2 × 0,99 × 0,01 ≈ 0,0198, soit environ 1 personne sur 50.'],
            ['Combien de degrés de liberté pour tester l’équilibre H-W d’un gène à deux allèles ?', ['0', '1', '2', '3'], 1, '3 classes − 1 − 1 paramètre estimé (la fréquence allélique) = 1.'],
            ['Quel seuil du chi² à 1 degré de liberté correspond à un risque de 5 % ?', ['0,05', '1,00', '3,84', '10'], 2, 'Une valeur observée supérieure à 3,84 conduit à rejeter l’hypothèse.'],
            ['Quelle est la fréquence de p dans un échantillon de 100 personnes avec 36 AA, 48 Aa, 16 aa ?', ['0,36', '0,6', '0,16', '0,48'], 1, 'p = (2 × 36 + 48) / 200 = 120 / 200 = 0,6.'],
            ['Quelle force évolutive est la plus puissante dans une très petite population ?', ['La mutation', 'La dérive génétique', 'La migration', 'La méiose'], 1, 'Le hasard de l’échantillonnage des gamètes y a un effet considérable.'],
            ['Si 8 % des hommes sont daltoniens (récessif lié à l’X), quelle proportion des femmes l’est ?', ['8 %', '16 %', '0,64 %', '4 %'], 2, 'Chez les femmes, la fréquence est q² = 0,08² = 0,0064.'],
            ['La consanguinité modifie…', ['Les fréquences alléliques seulement', 'Les fréquences génotypiques (excès d’homozygotes)', 'Le taux de mutation', 'Le nombre de chromosomes'], 1, 'Elle augmente la proportion d’homozygotes sans changer les fréquences alléliques.'],
            ['Une population fondatrice issue de quelques individus illustre…', ['La sélection', 'L’effet fondateur (dérive)', 'La mutation', 'La recombinaison'], 1, 'Un petit échantillon ne représente pas les fréquences de la population d’origine.'],
            ['Quelle condition n’appartient pas à celles de Hardy-Weinberg ?', ['Accouplements au hasard', 'Grande taille de population', 'Absence de sélection', 'Forte consanguinité'], 3, 'La consanguinité est un accouplement non aléatoire, donc contraire aux conditions.'],
            ['Pourquoi un allèle récessif létal disparaît-il très lentement ?', ['Parce qu’il est dominant', 'Parce qu’il se cache chez les hétérozygotes porteurs', 'Parce que la mutation l’entretient seule', 'Parce que la population est petite'], 1, 'Quand q est petit, la quasi-totalité des allèles est dans des hétérozygotes protégés de la sélection.'],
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
