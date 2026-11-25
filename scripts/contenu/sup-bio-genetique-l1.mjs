// GÉNÉTIQUE ET HÉRÉDITÉ — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-genetique`, classe « L1 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-genetique',
  nom: 'Génétique et hérédité',

  titreMigration: 'GÉNÉTIQUE ET HÉRÉDITÉ L1 BIO — MENDEL, MÉIOSE, LIAISON GÉNÉTIQUE, HÉRÉDITÉ LIÉE AU SEXE (4 chapitres)',

  motif: `Contenu de la matière bio-genetique de la licence Sciences de la vie,
première année (classe « L1 bio »).

Quatre chapitres : les lois de Mendel, la méiose et le brassage génétique, la liaison
génétique et les cartes, l’hérédité liée au sexe. Chaque chapitre : une leçon rédigée au
niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les lois de Mendel',
          axe: 'Génétique et hérédité — 1re année',
          lecon: {
            titre: 'Mendel et la transmission des caractères',
            cours: `Entre 1856 et 1865, le moine **Gregor Mendel** croise des pois (*Pisum sativum*) et compte les descendants de chaque croisement. Son travail, publié en 1866, ne sera redécouvert qu’en 1900. Sa démarche est exemplaire : lignées pures, un caractère à la fois, comptage statistique de grands effectifs.

## Vocabulaire
- **Gène** : unité d’information génétique ; **allèle** : version d’un gène.
- **Génotype** : ensemble des allèles portés ; **phénotype** : caractère observable.
- **Homozygote** (AA ou aa) : deux allèles identiques ; **hétérozygote** (Aa) : deux allèles différents.
- **Dominant** : allèle qui s’exprime chez l’hétérozygote ; **récessif** : allèle qui ne s’exprime que chez l’homozygote.
- **Lignée pure** : descendance homozygote qui donne toujours le même phénotype.

## Le monohybridisme
On croise deux lignées pures qui diffèrent par un caractère (graines lisses AA × graines ridées aa).
- **1re loi (uniformité de la F1)** : tous les hybrides de première génération sont identiques et hétérozygotes (Aa), et de phénotype dominant.
- **2e loi (disjonction des allèles)** : au cours de la formation des gamètes, les deux allèles d’un gène se séparent ; chaque gamète n’en reçoit qu’un. Aa × Aa donne en F2 : 1/4 AA, 1/2 Aa, 1/4 aa. Proportions génotypiques **1 : 2 : 1**, phénotypiques **3 : 1**.

Le **croisement-test** (test-cross) d’un individu de phénotype dominant avec un homozygote récessif (aa) révèle son génotype : si l’individu est AA, tous les descendants sont dominants ; s’il est Aa, on obtient **1/2 dominants et 1/2 récessifs**.

## Le dihybridisme
On croise deux lignées pures différant par deux caractères (graines **lisses jaunes** AABB × **ridées vertes** aabb). La F1 est AaBb, uniforme. En F2, si les gènes sont sur des chromosomes différents (**gènes indépendants**) :

| Phénotype F2 | Proportion |
| lisse jaune | 9/16 |
| lisse vert | 3/16 |
| ridé jaune | 3/16 |
| ridé vert | 1/16 |

C’est la **3e loi (indépendance des caractères)** : les allèles de deux gènes se répartissent indépendamment dans les gamètes. Le croisement-test d’une F1 donne alors **1/4 de chaque** phénotype. Cette loi n’est valable que pour des gènes situés sur des chromosomes différents ou très éloignés ; voir la liaison génétique.

## Au-delà de la dominance stricte
- **Dominance incomplète** : l’hétérozygote a un phénotype intermédiaire (fleurs roses du Belle-de-nuit : F2 de proportion 1 : 2 : 1).
- **Codominance** : les deux allèles s’expriment (groupe sanguin AB).
- **Allèles multiples** : le groupe ABO dépend d’un gène à trois allèles (A, B, O) ; A et B sont codominants, O récessif.
- **Allèles létaux** : un génotype homozygote peut être non viable, ce qui modifie les proportions attendues (2 : 1 au lieu de 3 : 1).

## Probabilités et test du χ²
Les événements indépendants se **multiplient** : la probabilité d’obtenir aabb à partir de AaBb × AaBb est 1/4 × 1/4 = **1/16**. Pour juger si des résultats observés collent aux proportions théoriques, on calcule **χ² = Σ (O − E)² / E**, comparé à un seuil lu dans une table pour le degré de liberté (nombre de classes − 1). Au seuil de 5 %, ce seuil vaut **7,81 pour 3 degrés de liberté**.

> Chaque individu porte deux allèles par gène, chaque gamète en reçoit un seul : tout Mendel tient dans cette phrase.

!> L’erreur classique : croire que 3 : 1 se retrouve toujours dans de petits effectifs. Ce sont des probabilités ; sur 4 descendants, on peut très bien n’en avoir aucun de récessif.

## Cas pratique
*Situation.* Mendel obtient en F2 d’un dihybridisme, sur 556 graines : 315 lisses jaunes, 101 lisses vertes, 108 ridées jaunes, 32 ridées vertes. Ces résultats sont-ils conformes à 9 : 3 : 3 : 1 ?

*Analyse.* Effectifs attendus : 556 × 9/16 ≈ 312,75 ; 556 × 3/16 ≈ 104,25 (deux fois) ; 556 × 1/16 ≈ 34,75. Calcul du χ² : (315 − 312,75)² / 312,75 ≈ 0,016 ; (101 − 104,25)² / 104,25 ≈ 0,101 ; (108 − 104,25)² / 104,25 ≈ 0,135 ; (32 − 34,75)² / 34,75 ≈ 0,218. Somme : χ² ≈ **0,47**.

*Conclusion.* Avec 3 degrés de liberté, 0,47 est très inférieur à 7,81 : l’écart est attribuable au hasard d’échantillonnage. Les données sont **compatibles** avec 9 : 3 : 3 : 1, donc avec l’indépendance des deux gènes.`,
          },
          questions: [
            ['Quel est le génotype de tous les hybrides F1 issus de AA × aa ?', ['AA', 'Aa', 'aa', 'Variable'], 1, 'Chaque gamète parental donne un allèle différent : tous les hybrides sont Aa.'],
            ['Quelle proportion phénotypique obtient-on en F2 d’un monohybridisme à dominance stricte ?', ['1 : 1', '3 : 1', '9 : 3 : 3 : 1', '1 : 2 : 1'], 1, 'Trois quarts de phénotype dominant, un quart de récessif.'],
            ['Un croisement-test se fait avec…', ['Un homozygote dominant', 'Un homozygote récessif', 'Un hétérozygote', 'Un individu de génotype inconnu'], 1, 'Le partenaire aa ne donne que des gamètes a : les phénotypes des descendants révèlent les gamètes du testé.'],
            ['Quelle proportion de descendants récessifs attend-on d’un croisement-test d’un hétérozygote Aa ?', ['0', '1/4', '1/2', '3/4'], 2, 'Aa × aa donne 1/2 Aa et 1/2 aa.'],
            ['Quelle proportion de AaBb × AaBb est de phénotype double récessif (gènes indépendants) ?', ['1/4', '1/8', '3/16', '1/16'], 3, '1/4 × 1/4 = 1/16.'],
            ['Quelle est la proportion de lisses jaunes en F2 d’un dihybridisme ?', ['9/16', '3/16', '1/16', '1/4'], 0, 'Les doubles dominants représentent 9/16.'],
            ['Quelle proportion phénotypique donne la dominance incomplète en F2 ?', ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '2 : 1'], 1, 'Les trois génotypes ont trois phénotypes distincts.'],
            ['Le groupe sanguin AB est un exemple de…', ['Dominance stricte', 'Codominance', 'Allèle létal', 'Hérédité liée au sexe'], 1, 'Les deux allèles A et B s’expriment simultanément.'],
            ['La 2e loi de Mendel affirme que les deux allèles d’un gène se séparent à la formation des gamètes.', ['Vrai', 'Faux'], 0, 'C’est la disjonction des allèles.'],
            ['Quel est le degré de liberté d’un test du χ² à quatre classes phénotypiques ?', ['1', '2', '3', '4'], 2, 'Nombre de classes − 1 = 3.'],
            ['Un χ² calculé de 0,47 avec 3 degrés de liberté (seuil à 5 % : 7,81) permet de…', ['Rejeter l’hypothèse testée', 'Ne pas rejeter l’hypothèse testée', 'Affirmer que les gènes sont liés', 'Conclure à un allèle létal'], 1, 'Le χ² est inférieur au seuil : l’écart est compatible avec le hasard.'],
            ['Un allèle létal à l’état homozygote modifie la proportion F2 d’un monohybridisme en…', ['3 : 1', '2 : 1', '1 : 1', '9 : 3 : 3 : 1'], 1, 'Les homozygotes létaux disparaissent : il reste 2/3 d’hétérozygotes et 1/3 d’homozygotes viables.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La méiose et le brassage génétique',
          axe: 'Génétique et hérédité — 1re année',
          lecon: {
            titre: 'Réduire le nombre de chromosomes et brasser les allèles',
            cours: `La **méiose** est la division cellulaire qui produit des **cellules haploïdes** (n chromosomes) à partir d’une cellule diploïde (2n). Elle précède la formation des gamètes chez les animaux. Associée à la **fécondation**, qui rétablit la diploïdie, elle maintient constant le nombre de chromosomes d’une espèce (2n = 46 chez l’être humain, soit 23 paires d’homologues).

## Deux divisions successives
Une phase S unique précède deux divisions sans réplication entre elles.

| Étape | Ce qui se passe | Résultat |
| Méiose I (réductionnelle) | Séparation des chromosomes **homologues** | 2 cellules n chromosomes à 2 chromatides |
| Méiose II (équationnelle) | Séparation des **chromatides sœurs**, comme une mitose | 4 cellules n chromosomes à 1 chromatide |

La prophase I est longue et complexe. Les homologues s’**apparient** (synapse, par le complexe synaptonémal), formant des **bivalents** ; des **chiasmas**, lieux d’échanges, apparaissent. En métaphase I, les bivalents se placent sur l’équateur ; en anaphase I, **chaque homologue** (à deux chromatides) migre vers un pôle. En anaphase II, ce sont les chromatides qui se séparent.

## Deux sources de brassage
Une même personne ne produit pas deux fois le même gamète.
1. **Brassage interchromosomique** : en métaphase I, l’orientation de chaque paire d’homologues est aléatoire et indépendante. Pour n paires, on obtient **2ⁿ** combinaisons possibles de chromosomes : 2²³ ≈ **8,4 millions** de gamètes différents chez l’être humain, sans compter le crossing-over.
2. **Brassage intrachromosomique** : le **crossing-over** (enjambement) en prophase I échange des segments entre chromatides non sœurs d’homologues. Il crée des chromosomes recombinés portant de nouvelles associations d’allèles.

À la fécondation, la rencontre aléatoire d’un spermatozoïde et d’un ovule ajoute une troisième source de diversité : avec 2²³ gamètes possibles de chaque côté, il y a 2⁴⁶ ≈ 7 × 10¹³ zygotes possibles pour un couple, sans crossing-over.

## Gamétogenèse
- **Spermatogenèse** : une cellule diploïde donne **4 spermatozoïdes** fonctionnels, de façon continue à partir de la puberté.
- **Ovogenèse** : une cellule donne **un seul ovule** (les autres produits sont des globules polaires non fonctionnels). La méiose est bloquée en prophase I pendant des années, puis en métaphase II jusqu’à la fécondation.

## Mitose et méiose
| Caractère | Mitose | Méiose |
| Divisions | 1 | 2 |
| Cellules obtenues | 2 | 4 |
| Nombre de chromosomes | 2n conservé | n |
| Cellules filles | identiques à la mère | génétiquement différentes |
| Rôle | Croissance, renouvellement | Formation des gamètes |

## Erreurs de méiose
Une **non-disjonction** (échec de la séparation d’une paire d’homologues ou de chromatides) donne des gamètes à n + 1 ou n − 1 chromosomes. La fécondation par un gamète n + 1 produit une **trisomie**, comme la **trisomie 21** (47 chromosomes dont trois chromosomes 21), liée à l’âge de la mère dans la majorité des cas.

> Le brassage est une fabrique de diversité : deux frères ne portent qu’environ la moitié de leurs allèles en commun, car chaque gamète est un tirage unique.

!> L’erreur classique : dire que la méiose I sépare les chromatides. Elle sépare les chromosomes homologues ; ce sont les chromatides sœurs qui se séparent en méiose II (comme en mitose).

## Cas pratique
*Situation.* Une espèce possède 2n = 6 chromosomes. Combien de types de gamètes peut-on obtenir sans crossing-over ? Quelle est l’origine de la diversité si l’on en tient compte ?

*Analyse.* Il y a n = 3 paires d’homologues : 2³ = **8 gamètes** différents. Un individu hétérozygote pour plusieurs gènes les répartit selon l’orientation aléatoire des paires. Chez l’espèce humaine, 2²³ ≈ 8,4 millions de gamètes sans crossing-over.

*Conclusion.* En ajoutant le crossing-over (au moins un par paire de bivalents), le nombre de combinaisons possibles devient pratiquement illimité. Cela explique pourquoi les enfants d’un même couple sont tous génétiquement distincts, sauf les vrais jumeaux.`,
          },
          questions: [
            ['Quelle division méiotique est dite réductionnelle ?', ['La méiose I', 'La méiose II', 'La mitose', 'La phase S'], 0, 'C’est la méiose I qui sépare les homologues et divise le nombre de chromosomes par deux.'],
            ['Combien de cellules produit une méiose complète ?', ['2', '3', '4', '8'], 2, 'Deux divisions successives donnent quatre cellules haploïdes.'],
            ['Que se sépare-t-il en anaphase II ?', ['Les chromosomes homologues', 'Les chromatides sœurs', 'Les bivalents', 'Les chromosomes sexuels uniquement'], 1, 'La méiose II ressemble à une mitose : les chromatides sœurs se séparent.'],
            ['Quand a lieu le crossing-over ?', ['Prophase I', 'Anaphase II', 'Télophase I', 'Phase S'], 0, 'Les chiasmas se forment entre chromatides non sœurs en prophase I.'],
            ['Combien de combinaisons de chromosomes peut-on obtenir sans crossing-over chez une espèce à n paires d’homologues ?', ['2n', 'n²', '2ⁿ', 'n!'], 2, 'Chaque paire s’oriente indépendamment : deux possibilités par paire, soit 2ⁿ.'],
            ['Combien de types de gamètes peut-on obtenir, sans crossing-over, pour 2n = 8 ?', ['4', '8', '16', '256'], 2, 'n = 4 paires, 2⁴ = 16.'],
            ['Quel est le produit d’une ovogenèse complète ?', ['4 ovules fonctionnels', '1 ovule fonctionnel et des globules polaires', '2 ovules fonctionnels', '8 globules polaires'], 1, 'La répartition du cytoplasme est très inégale : un seul ovule est fonctionnel.'],
            ['La trisomie 21 résulte généralement…', ['D’une mutation ponctuelle', 'D’une non-disjonction méiotique', 'D’un crossing-over', 'D’une erreur de réplication'], 1, 'Un gamète à n + 1 chromosomes (deux chromosomes 21) rencontre un gamète normal.'],
            ['La méiose conserve le nombre de chromosomes 2n dans les cellules filles.', ['Vrai', 'Faux'], 1, 'Les cellules filles sont haploïdes (n) ; la mitose, elle, conserve 2n.'],
            ['Le brassage interchromosomique résulte…', ['Du crossing-over', 'De la répartition aléatoire des homologues en métaphase I', 'D’une mutation', 'De la réplication'], 1, 'Chaque paire d’homologues s’oriente au hasard de part et d’autre de l’équateur.'],
            ['Chez l’être humain (2n = 46), combien de gamètes différents peut produire un individu sans crossing-over ?', ['46', '23', 'Environ 8,4 millions', 'Environ 70 000 milliards'], 2, '2²³ = 8 388 608.'],
            ['Quelle est la différence essentielle entre mitose et méiose ?', ['La mitose a deux divisions', 'La méiose produit des cellules haploïdes génétiquement différentes', 'La mitose a un crossing-over', 'La méiose produit deux cellules identiques'], 1, 'La méiose réduit le nombre de chromosomes et brasse les allèles.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La liaison génétique et les cartes',
          axe: 'Génétique et hérédité — 1re année',
          lecon: {
            titre: 'Quand les gènes voyagent ensemble : la recombinaison et les cartes',
            cours: `La 3e loi de Mendel suppose des gènes indépendants, donc portés par des chromosomes différents. Or un organisme a des milliers de gènes pour quelques dizaines de chromosomes : beaucoup de gènes sont portés par **le même chromosome**. On les dit **liés**.

## Gènes liés ou indépendants
Au début du XXe siècle, **Thomas Hunt Morgan** étudie la drosophile (*Drosophila melanogaster*) et observe, dans un croisement-test dihybride, des proportions qui ne ressemblent pas à 1 : 1 : 1 : 1.

On écrit le génotype d’un individu en séparant les deux chromosomes homologues par une barre : **AB / ab** signifie qu’un chromosome porte A et B, l’autre a et b.

Pour un croisement-test AB/ab × ab/ab :
- si les gènes sont **indépendants**, on obtient 4 phénotypes en proportions **égales** (25 % chacun) ;
- si les gènes sont **liés sans crossing-over**, on obtient seulement 2 phénotypes **parentaux**, 50 % chacun ;
- si les gènes sont **liés avec crossing-over**, on obtient 4 phénotypes : deux **parentaux majoritaires** (> 50 % au total) et deux **recombinés minoritaires** (< 50 % au total).

## La fréquence de recombinaison
= Fréquence de recombinaison = nombre de recombinants / nombre total de descendants × 100

Elle **ne dépasse jamais 50 %** : à 50 %, l’association est celle de gènes indépendants (cas de gènes très éloignés sur un chromosome, ou sur des chromosomes différents). Plus deux gènes sont éloignés, plus un crossing-over a de chances de se produire entre eux, donc plus la fréquence de recombinaison est élevée.

## Les cartes génétiques
En 1913, **Alfred Sturtevant**, élève de Morgan, propose de s’appuyer sur cette fréquence pour **ordonner et espacer** les gènes sur un chromosome : c’est la **carte génétique**. Une fréquence de recombinaison de **1 % équivaut à 1 centimorgan (cM)**.

Pour trois gènes A, B, C, on utilise les distances deux à deux : les deux gènes les plus éloignés sont les extrémités, le troisième est au milieu, et la plus grande distance est la **somme** des deux petites (en première approximation).

Limite : les distances sont additives seulement pour de **faibles distances**. Au-delà, des **doubles crossing-over** passent inaperçus (ils rétablissent la combinaison parentale), et la fréquence de recombinaison **sous-estime** la distance réelle. Cette carte indique un ordre et une distance en recombinaison, non une distance physique en paires de bases.

## Aujourd’hui
Les cartes génétiques ont servi à localiser des gènes de maladies avant le séquençage du génome, grâce à des marqueurs liés (microsatellites, SNP). L’analyse de liaison reste utile pour repérer les régions du génome associées à un trait dans les familles.

> Gènes indépendants : 25 % de chaque classe. Gènes liés : les parentaux dominent, et la fréquence de recombinants, au plus 50 %, mesure la distance.

!> L’erreur classique : confondre cM et paires de bases. 1 cM correspond, chez l’être humain, à environ un million de paires de bases en moyenne, mais ce rapport varie beaucoup d’une région à l’autre.

## Cas pratique
*Situation.* On réalise le croisement-test AB/ab × ab/ab chez la drosophile. Sur 1 000 descendants : 420 AB, 410 ab, 90 Ab, 80 aB. Dans une seconde expérience portant sur trois autres gènes X, Y et Z, on mesure X–Y = 10 cM, Y–Z = 15 cM et X–Z = 25 cM.

*Analyse.* Première expérience : les parentaux (AB et ab) sont majoritaires, les gènes sont **liés**. Les recombinants sont Ab et aB : 90 + 80 = 170. Fréquence de recombinaison : 170 / 1 000 × 100 = **17 %**, soit 17 cM. Seconde expérience : la plus grande distance (25) est la somme des deux autres (10 + 15), donc l’ordre est **X – Y – Z**, avec Y au milieu.

*Conclusion.* Les gènes A et B sont liés, à environ 17 cM : sur 100 gamètes, environ 17 sont recombinés. Quand les distances sont additives, l’ordre se lit directement : le gène central est celui qui est proche des deux autres.`,
          },
          questions: [
            ['Dans un croisement-test dihybride avec gènes indépendants, quelles proportions attend-on ?', ['50 % - 50 %', '25 % pour chacun des quatre phénotypes', '9 : 3 : 3 : 1', '75 % - 25 %'], 1, 'Un double hétérozygote produit quatre types de gamètes équiprobables.'],
            ['Quelle valeur maximale ne dépasse jamais la fréquence de recombinaison ?', ['25 %', '50 %', '75 %', '100 %'], 1, 'À 50 %, on retrouve la situation de gènes indépendants.'],
            ['1 cM correspond à…', ['1 % de recombinaison', '1 paire de bases', '10 % de recombinaison', '1 nanomètre'], 0, 'Le centimorgan est l’unité de distance génétique, fixée sur 1 % de recombinaison.'],
            ['Dans AB/ab × ab/ab, quels descendants sont recombinés ?', ['AB et ab', 'Ab et aB', 'AB et aB', 'Aucun'], 1, 'Les recombinés portent une association nouvelle d’allèles, absente chez les parents.'],
            ['Un croisement-test donne 480 AB, 470 ab, 25 Ab, 25 aB. Quelle est la fréquence de recombinaison ?', ['2,5 %', '5 %', '10 %', '50 %'], 1, '50 recombinants sur 1 000, soit 5 %.'],
            ['Si deux gènes sont liés et que la recombinaison est de 0 %, le croisement-test donne…', ['4 phénotypes en proportions égales', '2 phénotypes parentaux seulement', '3 phénotypes', 'Aucun descendant'], 1, 'Sans crossing-over, seuls les chromosomes parentaux sont transmis.'],
            ['Qui a proposé la première carte génétique en 1913 ?', ['Mendel', 'Sturtevant', 'Watson', 'Meselson'], 1, 'Alfred Sturtevant, élève de Morgan, a ordonné des gènes de drosophile.'],
            ['Pourquoi la fréquence de recombinaison sous-estime-t-elle les grandes distances ?', ['À cause des doubles crossing-over', 'À cause des mutations', 'À cause de la mitose', 'Elle ne les sous-estime pas'], 0, 'Un double crossing-over entre deux gènes restitue la combinaison parentale.'],
            ['Les gènes situés sur des chromosomes différents sont indépendants.', ['Vrai', 'Faux'], 0, 'Leur recombinaison atteint 50 % grâce au brassage interchromosomique.'],
            ['Avec A–B = 8 cM, B–C = 12 cM et A–C = 20 cM, quel est l’ordre des gènes ?', ['B – A – C', 'A – B – C', 'A – C – B', 'On ne peut pas savoir'], 1, 'La plus grande distance est la somme des deux autres : B est au milieu.'],
            ['Quel organisme a servi à Morgan pour établir la théorie chromosomique de l’hérédité ?', ['Le pois', 'La drosophile', 'Le maïs uniquement', 'La souris'], 1, 'Les travaux de Morgan sur la drosophile ont fait le lien entre gènes et chromosomes.'],
            ['Dans un croisement-test avec gènes liés, les phénotypes parentaux sont…', ['Minoritaires', 'Majoritaires', 'Absents', 'À 25 % chacun'], 1, 'Les recombinés, issus des crossing-over, sont minoritaires (moins de 50 % au total).'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'L’hérédité liée au sexe',
          axe: 'Génétique et hérédité — 1re année',
          lecon: {
            titre: 'Gènes portés par les chromosomes sexuels',
            cours: `Chez l’être humain, comme chez les mammifères et la drosophile, le sexe est déterminé par une paire de chromosomes particuliers, les **gonosomes** : **XX chez la femme, XY chez l’homme**. Les 22 autres paires sont des **autosomes**. Le chromosome X est grand et porte plus de 800 gènes ; le chromosome Y est petit, avec un gène déterminant du sexe, **SRY**, qui déclenche le développement testiculaire.

## Les régions des gonosomes
Les chromosomes X et Y ne sont homologues que sur de petites régions (**régions pseudo-autosomiques**) qui permettent leur appariement en méiose. Presque tous les gènes du X n’ont **pas d’équivalent sur le Y**. L’homme est donc **hémizygote** pour ces gènes : il n’a qu’un seul allèle, qui s’exprime même s’il est récessif.

## Hérédité récessive liée au X
Maladies classiques : **hémophilie A**, **daltonisme** (rouge-vert), myopathie de Duchenne. Caractéristiques :
- **Beaucoup plus d’hommes atteints** que de femmes : un seul allèle récessif suffit chez le garçon. Pour le daltonisme rouge-vert, environ 8 % des hommes et 0,5 % des femmes sont touchés dans les populations d’origine européenne.
- Une femme n’est atteinte que si elle est homozygote récessive (X^a X^a) ; hétérozygote, elle est **conductrice** (porteuse saine).
- **Transmission croisée** : un homme atteint transmet l’allèle à **toutes ses filles** (porteuses) et à aucun de ses fils (qui reçoivent son Y). Un garçon reçoit son X de sa mère.
- Il n’y a **jamais de transmission de père à fils**.

## Hérédité dominante liée au X
Un seul allèle dominant suffit à provoquer le trait, chez les hommes comme chez les femmes. Un homme atteint transmet le trait à **toutes ses filles** et **à aucun fils**. Exemple : le rachitisme vitamino-résistant (hypophosphatémie liée à l’X).

## Hérédité liée à l’Y et mitochondriale
Les gènes portés par l’Y se transmettent **de père en fils** uniquement. L’hérédité **mitochondriale** (ADN mitochondrial) est strictement **maternelle** : le zygote reçoit ses mitochondries de l’ovule, pas du spermatozoïde ; une femme atteinte transmet à tous ses enfants, un homme atteint à aucun.

## Les cas qui comptent
Morgan découvre en 1910 chez la drosophile le gène **white** (yeux blancs), porté par le X : première preuve que des gènes se trouvent sur des chromosomes précis. Chez les femmes, l’un des deux X est **inactivé** au hasard dans chaque cellule (hypothèse de **Mary Lyon**, 1961) : il forme le **corpuscule de Barr**. Un tissu de femme hétérozygote est donc une mosaïque de cellules exprimant l’un ou l’autre X.

> Père atteint, fils sains : si le trait se transmet de père à fils, il n’est pas lié au X.

!> L’erreur classique : croire qu’un homme conducteur peut exister pour une maladie récessive liée au X. Un homme porteur de l’allèle est atteint (hémizygote) ; le terme de conductrice ne s’applique qu’aux femmes hétérozygotes.

## Cas pratique
*Situation.* Une femme conductrice de l’hémophilie A (X^H X^h) a des enfants avec un homme sain (X^H Y). Quels sont les risques ?

*Analyse.* Gamètes de la mère : X^H et X^h (1/2 chacun). Gamètes du père : X^H et Y (1/2 chacun). Enfants possibles, chacun avec probabilité 1/4 :
- X^H X^H : fille saine ;
- X^H X^h : fille conductrice ;
- X^H Y : garçon sain ;
- X^h Y : garçon hémophile.

*Conclusion.* Aucune fille n’est atteinte. La moitié des garçons sont hémophiles : le risque pour un enfant quelconque d’être atteint est de **1/4**, mais de **1/2 pour un garçon**. La moitié des filles sont conductrices, comme leur mère.`,
          },
          questions: [
            ['Quelle est la formule chromosomique d’une femme normale ?', ['XY', 'XX', 'XXY', 'X0'], 1, 'Les femmes possèdent deux chromosomes X, les hommes un X et un Y.'],
            ['Quel gène du chromosome Y déclenche le développement testiculaire ?', ['SRY', 'BRCA1', 'HbS', 'CFTR'], 0, 'SRY est le gène déterminant du sexe masculin.'],
            ['Qu’appelle-t-on hémizygote ?', ['Un individu portant deux allèles différents', 'Un individu qui ne porte qu’un seul allèle d’un gène (homme pour un gène du X)', 'Un individu sans chromosome sexuel', 'Un individu triploïde'], 1, 'L’homme n’a qu’un X : son seul allèle s’exprime, même récessif.'],
            ['Un homme daltonien (récessif lié à X) et une femme non porteuse ont des enfants. Quel est le phénotype de leurs filles ?', ['Daltoniennes', 'Saines mais conductrices', 'Saines et non porteuses', 'Une sur deux est daltonienne'], 1, 'Chaque fille reçoit le X paternel porteur de l’allèle : conductrice.'],
            ['Dans une hérédité récessive liée au X, un père atteint…', ['Transmet toujours l’allèle à ses fils', 'Ne transmet jamais l’allèle à ses fils', 'Ne transmet jamais l’allèle à ses filles', 'Transmet l’allèle à la moitié de ses filles'], 1, 'Ses fils reçoivent son Y, pas son X.'],
            ['Mère conductrice de l’hémophilie × père sain : quel est le risque pour un garçon d’être atteint ?', ['0', '1/4', '1/2', '1'], 2, 'Un garçon reçoit l’un des deux X de sa mère avec la même probabilité.'],
            ['Mère conductrice × père sain : quelle probabilité d’avoir un enfant atteint, sans connaître le sexe ?', ['1/8', '1/4', '1/2', '3/4'], 1, 'Il faut un garçon (1/2) qui reçoit X^h (1/2) : 1/4.'],
            ['Pourquoi le daltonisme touche-t-il beaucoup plus d’hommes que de femmes ?', ['L’allèle est dominant', 'Les hommes sont hémizygotes pour les gènes du X', 'Les femmes ont deux Y', 'Le gène est porté par le Y'], 1, 'Un seul allèle récessif suffit chez l’homme, deux sont nécessaires chez la femme.'],
            ['Un trait mitochondrial est transmis par la mère à tous ses enfants.', ['Vrai', 'Faux'], 0, 'Les mitochondries du zygote proviennent de l’ovule.'],
            ['Que désigne le corpuscule de Barr ?', ['Un chromosome Y condensé', 'Un chromosome X inactivé', 'Un nucléole', 'Un chromosome surnuméraire'], 1, 'Dans chaque cellule féminine, un X est inactivé au hasard.'],
            ['Dans une hérédité dominante liée au X, un homme atteint transmet le trait…', ['À tous ses fils', 'À toutes ses filles et à aucun fils', 'À la moitié de ses enfants', 'À aucun de ses enfants'], 1, 'Ses filles reçoivent son X porteur de l’allèle dominant, ses fils reçoivent son Y.'],
            ['Quel chercheur a découvert le gène white de la drosophile en 1910 ?', ['Morgan', 'Mendel', 'Watson', 'Avery'], 0, 'Morgan l’a décrit comme premier exemple de gène lié au X.'],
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
