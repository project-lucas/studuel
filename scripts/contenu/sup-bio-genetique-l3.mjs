// GÉNÉTIQUE ET HÉRÉDITÉ — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-genetique`, classe « L3 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-genetique',
  nom: 'Génétique et hérédité',

  titreMigration: 'GÉNÉTIQUE L3 BIO — GÉNÉTIQUE QUANTITATIVE, GÉNOMIQUE ET SÉQUENÇAGE, ÉPIGÉNÉTIQUE (3 chapitres)',

  motif: `Contenu de la matière bio-genetique de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Trois chapitres : la génétique quantitative, la génomique et le séquençage, l’épigénétique.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La génétique quantitative',
          axe: 'Génétique et hérédité — 3e année',
          lecon: {
            titre: 'Quand beaucoup de gènes et le milieu façonnent un caractère',
            cours: `La plupart des caractères (taille, masse, rendement d’une culture, tension artérielle) ne se répartissent pas en classes nettes : ils varient de façon **continue**. Ils sont **polygéniques** (de nombreux gènes à petits effets) et soumis à l’environnement. La génétique quantitative les étudie par des moyennes, des variances et des corrélations entre apparentés.

## Pourquoi une distribution en cloche
Pour n locus diallèliques à effets additifs, le nombre de classes phénotypiques est **2 × n + 1**. Dans la F2 issue de deux lignées pures extrêmes, la proportion de descendants aussi extrêmes qu’un parent est (1/4)^n : 1/16 avec deux locus, 1/64 avec trois. Quand n augmente, les classes se fondent en une distribution normale, d’autant plus que l’environnement ajoute de la variation.

## La décomposition de la variance
La variance phénotypique se décompose : **VP = VG + VE** (en l’absence d’interaction génotype-milieu).
- **VG**, variance génétique, se décompose en variance **additive (VA)**, de **dominance (VD)** et d’**épistasie (VI)**.
- **VE**, variance environnementale.

| Héritabilité | Formule | Sens |
| Au sens large H² | VG / VP | Part de la variation due à tous les effets génétiques |
| Au sens étroit h² | VA / VP | Part transmissible de façon prévisible aux descendants |

Une héritabilité est une propriété d’une **population dans un environnement donné**, non d’un individu : elle ne dit pas dans quelle proportion un caractère est « génétique » chez une personne. Elle varie si l’environnement change. Une héritabilité élevée n’exclut pas une grande influence du milieu sur la moyenne (la taille moyenne a beaucoup augmenté au XXe siècle alors que son héritabilité est élevée).

## Estimer l’héritabilité
- **Jumeaux** : les monozygotes (MZ) partagent la totalité de leur génome, les dizygotes (DZ) en moyenne la moitié des allèles variables. La formule de Falconer estime **H² ≈ 2 × (rMZ − rDZ)**, r étant la corrélation intra-paire du caractère.
- **Régression parents-descendants** : la pente de la régression de la valeur des descendants sur la moyenne des parents estime h².
- **Études d’adoption**, comparaisons d’apparentés plus ou moins proches.

## La réponse à la sélection
L’**équation du sélectionneur** : **R = h² × S**, où S est le **différentiel de sélection** (écart entre la moyenne des parents retenus et celle de la population) et R la **réponse** (gain de la génération suivante). Plus h² est faible, plus la réponse est faible.

## Localiser les gènes : QTL et GWAS
Un **QTL** (locus de caractère quantitatif) est une région du génome associée à une part de la variation d’un caractère. On le cartographie en croisant deux lignées contrastées et en cherchant des marqueurs dont l’allèle est lié au phénotype. Chez l’humain, les **études d’association pangénomiques (GWAS)** comparent la fréquence de millions de SNP entre sujets atteints et témoins, avec un seuil de significativité très strict (environ 5 × 10⁻⁸) à cause des tests multiples. Elles identifient de nombreux variants, chacun d’effet faible : une part de l’héritabilité reste « manquante ».

!> L’erreur classique : conclure d’une héritabilité de 80 % que « 80 % de ce caractère est génétique chez un individu ». L’héritabilité décrit la part de la variance dans une population, à un moment donné.

## Cas pratique
*Situation.* Dans un élevage, la masse moyenne à l’abattage est de 100 kg et l’héritabilité au sens étroit est de 0,4. On retient pour la reproduction des animaux dont la moyenne est de 120 kg. Par ailleurs, chez l’humain, la corrélation intra-paire d’un caractère est de 0,8 chez les MZ et de 0,5 chez les DZ.

*Analyse.* Le différentiel de sélection est S = 120 − 100 = 20 kg. La réponse est R = 0,4 × 20 = 8 kg, soit une moyenne de 108 kg à la génération suivante. Par la formule de Falconer, H² ≈ 2 × (0,8 − 0,5) = 0,6.

*Conclusion.* Le gain attendu est de 8 kg, inférieur au différentiel de 20 kg : l’héritabilité inférieure à 1 amortit la sélection. L’héritabilité estimée de 0,6 dans les jumeaux montre qu’une part forte, mais non totale, de la variation est génétique dans cette population.`,
          },
          questions: [
            ['Combien de classes phénotypiques donnent 3 locus diallèliques à effets additifs ?', ['3', '6', '7', '9'], 2, 'Le nombre de classes est 2 × n + 1 = 2 × 3 + 1 = 7.'],
            ['Quelle formule définit l’héritabilité au sens étroit ?', ['VG / VP', 'VA / VP', 'VE / VP', 'VD / VG'], 1, 'h² = VA / VP, la part additive de la variance phénotypique.'],
            ['Que représente VP ?', ['La variance génétique seule', 'La variance phénotypique totale', 'La variance de dominance', 'La variance de l’échantillonnage'], 1, 'VP = VG + VE en l’absence d’interaction génotype-milieu.'],
            ['Une héritabilité de 0,6 signifie que…', ['60 % du caractère est génétique chez chaque individu', '60 % de la variance observée dans la population est d’origine génétique', 'Le caractère ne dépend pas du milieu', '60 % des enfants héritent du caractère'], 1, 'L’héritabilité concerne la variance d’une population, pas un individu.'],
            ['L’équation du sélectionneur s’écrit…', ['R = S / h²', 'R = h² × S', 'R = VG × S', 'R = H² + S'], 1, 'La réponse est le produit de l’héritabilité au sens étroit par le différentiel de sélection.'],
            ['Moyenne de la population 100 kg, parents retenus 120 kg, h² = 0,4. Quelle est la moyenne attendue de la génération suivante ?', ['104 kg', '108 kg', '112 kg', '120 kg'], 1, 'R = 0,4 × 20 = 8 kg, donc 108 kg.'],
            ['Avec rMZ = 0,8 et rDZ = 0,5, quelle est l’héritabilité estimée par Falconer ?', ['0,3', '0,6', '0,8', '1,3'], 1, 'H² ≈ 2 × (0,8 − 0,5) = 0,6.'],
            ['Dans une F2 issue de lignées pures extrêmes, quelle proportion de descendants égale un parent extrême pour 3 locus additifs ?', ['1/4', '1/16', '1/64', '1/256'], 2, 'La proportion est (1/4)³ = 1/64.'],
            ['Qu’est-ce qu’un QTL ?', ['Un gène unique responsable d’une maladie monogénique', 'Une région du génome associée à une part de la variation d’un caractère quantitatif', 'Un chromosome sexuel', 'Une mutation létale'], 1, 'Un QTL est un locus de caractère quantitatif repéré par cartographie.'],
            ['Pourquoi exige-t-on un seuil de p très faible (environ 5 × 10⁻⁸) dans une GWAS ?', ['Parce que les SNP sont rares', 'À cause du très grand nombre de tests réalisés', 'Parce que les échantillons sont petits', 'Parce que l’ADN est dégradé'], 1, 'Des millions de tests simultanés imposent une correction stricte contre les faux positifs.'],
            ['Si l’environnement devient plus homogène dans une population, que devient l’héritabilité d’un caractère ?', ['Elle augmente, car VE diminue', 'Elle diminue', 'Elle devient nulle', 'Elle reste forcément identique'], 0, 'VP diminue par baisse de VE alors que VG reste, donc VG / VP augmente.'],
            ['Pourquoi une héritabilité élevée n’empêche-t-elle pas la moyenne d’un caractère de changer avec le milieu ?', ['Parce que l’héritabilité mesure la variance, pas la valeur moyenne', 'Parce que l’héritabilité est toujours nulle', 'Parce que le milieu modifie l’ADN', 'Parce que la moyenne est génétique'], 0, 'La taille moyenne a augmenté avec la nutrition tout en gardant une forte héritabilité.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La génomique et le séquençage',
          axe: 'Génétique et hérédité — 3e année',
          lecon: {
            titre: 'Lire un génome : technologies, assemblage et variants',
            cours: `La **génomique** étudie les génomes entiers : leur séquence, leur organisation et leur variation. Elle repose sur la capacité à lire des milliards de nucléotides à un coût abordable.

## Les générations de séquençage
| Technique | Principe | Longueur des lectures | Usage |
| Sanger | Arrêt de la synthèse par des didésoxynucléotides (ddNTP) marqués, séparation par électrophorèse capillaire | 500 à 1 000 pb | Séquences ciblées, vérification de clones |
| Illumina (NGS) | Amplification en pont sur lame, synthèse avec nucléotides terminateurs fluorescents réversibles | 100 à 300 pb | Génomes, exomes, RNA-seq |
| Longues lectures (PacBio, Nanopore) | Lecture d’une molécule unique (fluorescence ou courant électrique à travers un pore) | Dizaines de kb et plus | Assemblage, structure, répétitions |

Les ddNTP n’ont pas de groupe 3’-OH : l’ADN polymérase ne peut plus ajouter de nucléotide, et chaque terminaison d’une base donnée fournit un fragment de longueur connue. Le séquençage à haut débit fait lire en parallèle des millions de fragments : chaque **lecture** est courte, mais la redondance compense.

## La couverture
La **couverture (profondeur)** moyenne est C = N × L / G, avec N le nombre de lectures, L leur longueur et G la taille du génome. Pour 600 millions de lectures de 150 pb sur un génome de 3 Gpb : C = (600 × 10⁶ × 150) / (3 × 10⁹) = 30×. Une couverture de 30× est classique pour détecter des variants de façon fiable : chaque position est lue en moyenne 30 fois.

## Assembler ou aligner
- **Assemblage de novo** : recomposer le génome sans référence. Les lectures qui se chevauchent forment des **contigs**, ordonnés en **scaffolds**. Les séquences répétées gênent les lectures courtes ; les lectures longues les franchissent.
- **Alignement sur une référence** : chaque lecture est placée sur un génome de référence, puis les différences sont appelées comme **variants**.

## Les variants
- **SNV/SNP** : substitution d’un nucléotide (un SNP est fréquent dans la population, par convention plus de 1 %).
- **Indels** : petites insertions ou délétions.
- **Variants structuraux** : grandes délétions, duplications (variation du nombre de copies, CNV), inversions, translocations.

## Le génome humain
Le projet génome humain s’est achevé en 2003 (génome haploïde d’environ **3,1 milliards de paires de bases**). Seulement environ **1,5 %** code des protéines (exons) pour environ 20 000 gènes codants ; une grande partie du génome est constituée de séquences répétées et de séquences régulatrices. La séquence complète de bout en bout, sans lacune, a été publiée en 2022 par le consortium T2T.

## Autres applications
- **Exome** : séquençage des seuls exons (environ 1,5 % du génome), moins coûteux, riche en variants causaux de maladies mendéliennes.
- **RNA-seq** : séquençage des ARN pour quantifier l’expression et détecter l’épissage.
- **Métagénomique** : séquençage de l’ADN d’un milieu (microbiote) sans culture.

!> L’erreur classique : croire qu’une lecture de séquençage est une séquence complète de chromosome. Une lecture est un court fragment ; c’est l’assemblage ou l’alignement qui reconstitue le génome.

## Cas pratique
*Situation.* L’exome d’un enfant atteint d’une maladie rare révèle 25 000 variants. On filtre : fréquence dans les bases de populations inférieure à 0,1 %, effet sur la protéine (non-sens, décalage du cadre de lecture, faux-sens prédit délétère), puis cohérence avec la transmission dans la famille (maladie récessive : variants hétérozygotes chez chacun des parents).

*Analyse.* Les filtres de fréquence et d’effet éliminent la grande majorité des variants bénins. Il reste deux variants dans le même gène, l’un hérité du père, l’autre de la mère : l’enfant est hétérozygote composite, un allèle altéré de chaque parent, ce qui explique une maladie récessive.

*Conclusion.* Le gène candidat est identifié par filtres successifs. Il reste à confirmer par séquençage Sanger chez la famille, et par un test fonctionnel avant de conclure à l’origine de la maladie.`,
          },
          questions: [
            ['Pourquoi les ddNTP arrêtent-ils la synthèse d’ADN dans la méthode de Sanger ?', ['Ils n’ont pas de groupe 3’-OH', 'Ils inhibent la polymérase', 'Ils sont dégradés', 'Ils s’apparient mal avec l’adénine'], 0, 'Sans 3’-OH, aucun nucléotide ne peut être ajouté à la chaîne.'],
            ['Quelle longueur de lecture donne en général le séquençage Illumina ?', ['10 à 30 pb', '100 à 300 pb', '10 à 100 kb', '1 Mb'], 1, 'Illumina fournit des lectures courtes, mais en très grand nombre.'],
            ['Quel avantage ont les lectures longues ?', ['Elles coûtent toujours moins cher', 'Elles franchissent les séquences répétées et facilitent l’assemblage', 'Elles évitent tout assemblage', 'Elles ne comportent aucune erreur'], 1, 'Une lecture assez longue couvre une répétition entière et la positionne.'],
            ['Quelle est la couverture pour 600 millions de lectures de 150 pb sur un génome de 3 Gpb ?', ['3×', '10×', '30×', '300×'], 2, 'C = (N × L) / G = (6 × 10⁸ × 150) / (3 × 10⁹) = 30.'],
            ['Un contig est…', ['Un ensemble de lectures qui se chevauchent en une séquence continue', 'Un chromosome complet', 'Un gène sans intron', 'Un SNP rare'], 0, 'Les contigs sont ensuite ordonnés en scaffolds.'],
            ['Quelle part du génome humain code environ des protéines ?', ['Environ 1,5 %', 'Environ 15 %', 'Environ 50 %', 'Environ 98 %'], 0, 'Les exons ne représentent qu’environ 1,5 % de la séquence.'],
            ['Quelle est la taille approximative du génome humain haploïde ?', ['3,1 millions de paires de bases', '3,1 milliards de paires de bases', '31 milliards de paires de bases', '310 000 paires de bases'], 1, 'Le génome haploïde humain compte environ 3,1 milliards de paires de bases.'],
            ['Qu’est-ce qu’un exome ?', ['L’ensemble des exons du génome', 'L’ensemble des ARN d’une cellule', 'L’ensemble des protéines', 'L’ensemble des promoteurs'], 0, 'Le séquençage de l’exome cible environ 1,5 % du génome, riche en variants causaux.'],
            ['À quoi sert le RNA-seq ?', ['À séquencer le génome mitochondrial uniquement', 'À quantifier l’expression des gènes et à détecter l’épissage', 'À déterminer la structure de protéines', 'À mesurer la méthylation seule'], 1, 'Il séquence les ARN, donc l’expression des gènes.'],
            ['Dans le cas pratique, quel profil explique une maladie récessive chez l’enfant ?', ['Un seul variant hétérozygote hérité du père', 'Deux variants dans le même gène, un de chaque parent', 'Un variant fréquent à 20 % dans la population', 'Un SNP synonyme'], 1, 'L’hétérozygotie composite combine deux allèles altérés d’origine différente.'],
            ['Pourquoi filtre-t-on les variants selon leur fréquence dans la population ?', ['Parce qu’une maladie rare est causée par un variant rare', 'Parce que les variants fréquents sont toujours pathogènes', 'Pour réduire la couverture', 'Pour accélérer la lecture'], 0, 'Un variant fréquent chez des sujets sains a peu de chances de causer une maladie rare.'],
            ['Quelle est la différence entre un SNP et un variant structural ?', ['Un SNP est une substitution d’un nucléotide, un variant structural un réarrangement de grande taille', 'Un SNP est une duplication de chromosome', 'Un variant structural est toujours bénin', 'Il n’y a aucune différence'], 0, 'Les CNV, inversions et translocations touchent de grands segments.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’épigénétique',
          axe: 'Génétique et hérédité — 3e année',
          lecon: {
            titre: 'Des marques sur l’ADN et les histones qui règlent l’expression',
            cours: `L’**épigénétique** étudie les modifications **héritables à la division cellulaire** de l’état d’expression des gènes, sans changement de la séquence d’ADN. Elle explique comment des cellules de même génome (neurone, hépatocyte) maintiennent des programmes d’expression différents.

## La méthylation de l’ADN
Chez les mammifères, la méthylation concerne la cytosine des dinucléotides **CpG** (5-méthylcytosine). Les **îlots CpG**, riches en CpG, se trouvent souvent au niveau des promoteurs : non méthylés quand le gène est exprimé, **méthylés quand il est réduit au silence**.
- **DNMT1** : méthyltransférase de **maintenance**, qui copie la marque sur le nouveau brin après la réplication (l’ADN hémiméthylé est son substrat).
- **DNMT3A et DNMT3B** : méthyltransférases **de novo**.
- **TET** : enzymes qui oxydent la 5-méthylcytosine, étape vers la déméthylation.
La méthylation du promoteur réprime par recrutement de protéines liant l’ADN méthylé et de complexes de remodelage de la chromatine.

## Les modifications des histones
Les extrémités des histones sont modifiées par des « écrivains », lues par des « lecteurs » et effacées par des « effaceurs ».
| Marque | Effet habituel |
| H3K4me3 | Promoteurs actifs |
| H3K27ac | Enhancers et promoteurs actifs |
| H3K9me3 | Hétérochromatine constitutive (silence) |
| H3K27me3 | Silence par les complexes Polycomb |
L’acétylation des lysines par les **HAT** neutralise leur charge positive, relâche la chromatine et favorise la transcription ; les **HDAC** retirent les acétyles et condensent la chromatine. Des inhibiteurs de HDAC sont utilisés en cancérologie.

## L’inactivation du chromosome X
Chez la femelle de mammifère, un des deux X est inactivé dans chaque cellule, de façon aléatoire à l’embryon précoce, puis maintenu dans toute la lignée : l’ARN non codant **XIST**, produit par le X inactif, le recouvre ; il en résulte une hétérochromatine, le **corps de Barr**. Les femelles sont donc des **mosaïques**, comme la robe des chattes écaille-de-tortue.

## L’empreinte parentale
Pour un petit nombre de gènes, **un seul allèle est exprimé selon son origine parentale** (empreinte). Elle est posée dans la lignée germinale et maintenue après fécondation.
- **Syndrome de Prader-Willi** : absence de la région 15q11-q13 d’origine **paternelle** (délétion ou disomie uniparentale maternelle).
- **Syndrome d’Angelman** : absence de la région d’origine **maternelle**, avec perte de fonction du gène **UBE3A**.
Les deux maladies ont donc la même région en cause, mais des phénotypes différents selon l’origine du défaut.

## Environnement et épigénome
Chez la souris **agouti viable yellow**, la méthylation d’un rétrotransposon près du gène agouti détermine la couleur du pelage (jaune si non méthylé, brun s’il est méthylé) ; un régime maternel riche en donneurs de méthyles déplace la distribution des couleurs chez les petits. Chez l’humain, des études associent des conditions précoces de vie à des modifications de la méthylation, mais la causalité y reste difficile à établir.

## Lire la méthylation
Le **séquençage après traitement au bisulfite** convertit les cytosines **non méthylées** en uraciles (lus T après PCR), tandis que les **5-méthylcytosines restent des C**. En comparant à la séquence d’origine, un C conservé en position CpG est méthylé.

!> L’erreur classique : dire que l’épigénétique change le gène. La séquence est inchangée ; ce sont des marques chimiques sur l’ADN ou les histones qui modifient l’expression.

## Cas pratique
*Situation.* Séquence d’origine : 5’-ATCGGCTACGTCA-3’. Après traitement au bisulfite et séquençage, on lit 5’-ATCGGTTACGTTA-3’.

*Analyse.* La séquence d’origine comporte deux dinucléotides CpG (positions 3-4 et 9-10) et deux autres cytosines (positions 6 et 12). Après traitement, les cytosines des positions 6 et 12 sont lues T : elles n’étaient pas méthylées. Celles des positions 3 et 9, en CpG, restent C : elles étaient protégées, donc méthylées.

*Conclusion.* Les deux CpG du fragment sont méthylés. Si cet ADN provient d’un promoteur, cela évoque un gène réduit au silence.`,
          },
          questions: [
            ['Quelle enzyme copie la méthylation sur le nouveau brin après la réplication ?', ['DNMT1', 'DNMT3A', 'TET', 'HDAC'], 0, 'DNMT1 reconnaît l’ADN hémiméthylé et rétablit la marque.'],
            ['La méthylation d’un îlot CpG de promoteur est généralement associée à…', ['L’activation du gène', 'Le silence du gène', 'La réplication de l’ADN', 'La traduction'], 1, 'La méthylation du promoteur réprime la transcription.'],
            ['Quelle marque d’histone caractérise les promoteurs actifs ?', ['H3K4me3', 'H3K9me3', 'H3K27me3', 'Aucune'], 0, 'H3K4me3 marque le promoteur des gènes transcrits.'],
            ['Quel effet a l’acétylation des histones par les HAT ?', ['Condenser la chromatine', 'Relâcher la chromatine et favoriser la transcription', 'Dégrader l’ADN', 'Bloquer la réplication'], 1, 'Elle neutralise la charge positive des lysines et relâche l’interaction avec l’ADN.'],
            ['Quel ARN non codant recouvre le chromosome X inactif ?', ['XIST', 'UBE3A', 'H19', 'miR-21'], 0, 'XIST est produit par le X inactif et le recouvre, ce qui l’entraîne vers l’hétérochromatine.'],
            ['Pourquoi les femelles de mammifères sont-elles mosaïques pour les gènes du X ?', ['Parce qu’un X est inactivé au hasard dans chaque cellule précoce', 'Parce qu’elles perdent un X dans la lignée germinale', 'Parce que les deux X sont toujours actifs', 'Parce qu’elles ont trois X'], 0, 'Selon la cellule, c’est le X paternel ou maternel qui est inactif, et ce choix se transmet aux cellules filles.'],
            ['Le syndrome de Prader-Willi résulte de l’absence de la région 15q11-q13…', ['D’origine paternelle', 'D’origine maternelle', 'Du chromosome X', 'Du chromosome Y'], 0, 'Dans Prader-Willi, c’est la région paternelle qui manque ou n’est pas exprimée.'],
            ['Quel gène est impliqué dans le syndrome d’Angelman ?', ['UBE3A', 'XIST', 'CFTR', 'BRCA1'], 0, 'La perte de fonction de l’allèle maternel de UBE3A cause ce syndrome.'],
            ['Que devient une cytosine non méthylée au traitement par le bisulfite ?', ['Elle reste C', 'Elle est convertie en uracile, lue T après PCR', 'Elle devient A', 'Elle est supprimée'], 1, 'Seules les cytosines non méthylées sont désaminées par le bisulfite.'],
            ['Dans le cas pratique, la séquence après bisulfite est ATCGGTTACGTTA. Que peut-on dire des CpG ?', ['Les deux CpG sont méthylés', 'Les deux CpG sont non méthylés', 'Un seul est méthylé', 'On ne peut rien dire'], 0, 'Les C des CpG sont conservés, donc protégés par la méthylation.'],
            ['Quelle enzyme participe à la déméthylation de l’ADN en oxydant la 5-méthylcytosine ?', ['TET', 'DNMT1', 'HAT', 'Ligase'], 0, 'Les enzymes TET oxydent la 5-méthylcytosine, première étape de sa suppression.'],
            ['La couleur du pelage de la souris agouti viable yellow dépend de…', ['La séquence du gène agouti, qui est mutée', 'La méthylation d’un rétrotransposon près du gène agouti', 'Un virus', 'L’âge de la souris seulement'], 1, 'Le niveau de méthylation à ce locus règle l’expression du gène et donc la couleur.'],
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
