// BIOLOGIE MOLÉCULAIRE — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-moleculaire`, classe « L2 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-moleculaire',
  nom: 'Biologie moléculaire',

  titreMigration: 'BIOLOGIE MOLÉCULAIRE L2 BIO — RÉPLICATION, TRANSCRIPTION, TRADUCTION, RÉGULATION PROCARYOTE (4 chapitres)',

  motif: `Contenu de la matière bio-moleculaire de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Quatre chapitres : la réplication de l’ADN, la transcription, la traduction et le code génétique,
la régulation de l’expression chez les procaryotes. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La réplication de l’ADN',
          axe: 'Biologie moléculaire — 2e année',
          lecon: {
            titre: 'Copier le génome : fourche, polymérases et télomères',
            cours: `Avant chaque division, une cellule copie tout son ADN. La réplication est **semi-conservative** : chaque molécule fille comporte un brin parental et un brin néoformé. **Meselson et Stahl (1958)** l’ont montré chez *E. coli* cultivée sur 15N (lourd) puis transférée sur 14N (léger) : après une génération, tout l’ADN a une densité intermédiaire (hybride) ; après deux générations, la moitié est hybride, l’autre moitié légère.

## Les acteurs de la fourche bactérienne
La réplication débute à une origine, **oriC** chez *E. coli* (une seule), reconnue par la protéine **DnaA**. Deux fourches progressent dans des sens opposés (réplication bidirectionnelle).
| Protéine | Rôle |
| Hélicase (DnaB) | Sépare les deux brins en consommant de l’ATP |
| Protéines SSB | Maintiennent les brins séparés |
| Topoisomérases (gyrase) | Relâchent les surenroulements devant la fourche |
| Primase (DnaG) | Synthétise de courtes amorces d’ARN |
| ADN polymérase III | Réplicase principale |
| ADN polymérase I | Retire les amorces d’ARN, comble par de l’ADN |
| ADN ligase | Scelle les coupures entre fragments |

## Les règles de la polymérisation
- Les ADN polymérases allongent seulement dans le sens **5′ vers 3′**, en ajoutant un nucléotide à l’extrémité **3′-OH** d’une amorce. Elles ne savent pas démarrer sans amorce.
- Les deux brins parentaux sont antiparallèles : le **brin avancé** est synthétisé de façon continue vers la fourche ; le **brin retardé** l’est de façon discontinue, en **fragments d’Okazaki** (1 000 à 2 000 nucléotides chez les bactéries, 100 à 200 chez les eucaryotes), chacun avec sa propre amorce.
- Les polymérases ont une activité **exonucléase 3′ vers 5′** de relecture, qui retire un nucléotide mal apparié. Avec la relecture et la réparation des mésappariements, le taux d’erreur final est d’environ une erreur pour 10^9 à 10^10 bases.

Cinétique : environ 1 000 nucléotides par seconde par fourche chez *E. coli*, environ 50 chez les eucaryotes.

## La réplication eucaryote
Le génome est copié à partir de **milliers d’origines** (reconnues par le complexe ORC ; l’hélicase **MCM** est chargée en G1 et activée en phase S), ce qui compense la lenteur de chaque fourche. L’**ADN polymérase α-primase** démarre, la **polymérase δ** réplique le brin retardé, la **polymérase ε** le brin avancé. L’anneau **PCNA** (pince coulissante) augmente la processivité ; le chargeur de pince RFC le met en place. Les amorces sont retirées par **RNase H** et **FEN1**. Les histones sont dupliquées en même temps que l’ADN pour reformer la chromatine.

## Les extrémités des chromosomes linéaires
La polymérase ne peut pas remplir la fin du brin retardé après retrait de la dernière amorce : le chromosome **raccourcit à chaque division** (problème de la réplication des extrémités). Les **télomères** (répétitions TTAGGG chez l’humain, de 5 à 15 kb) protègent le chromosome, et la **télomérase** (une transcriptase inverse portant son propre ARN matrice, TERC, et la sous-unité catalytique TERT) les allonge dans les cellules souches, germinales et la plupart des cellules cancéreuses. Dans les cellules somatiques sans télomérase, le raccourcissement conduit à la **sénescence**.

## Antibiotiques et antiviraux
Les **quinolones** inhibent la gyrase, la **rifampicine** la transcription (voir chapitre suivant), l’**aciclovir** (analogue de guanosine sans 3′-OH) bloque l’allongement de l’ADN viral. Les **didésoxynucléotides** (méthode de Sanger) arrêtent la synthèse faute de 3′-OH.

> La réplication est rapide, parallèle et fidèle : une amorce, un 3′-OH, une relecture.

!> L’erreur classique : dire que la polymérase lit dans le sens 5′ vers 3′. Elle lit la matrice de 3′ vers 5′ et synthétise le brin néoformé de 5′ vers 3′.

## Cas pratique
*Situation.* Le génome d’*E. coli* compte 4,6 × 10^6 paires de bases, avec une seule origine et deux fourches qui avancent à 1 000 nucléotides par seconde. Combien de temps dure la réplication ? Et pour une cellule humaine (3,2 × 10^9 pb par génome haploïde, 6,4 × 10^9 en diploïde), à 50 nucléotides par seconde par fourche, quel nombre minimal d’origines faut-il pour répliquer le génome en 8 heures ?

*Analyse.* Chez *E. coli* : chaque fourche couvre la moitié du génome, soit 2,3 × 10^6 pb, à 1 000 pb/s : 2 300 s, soit environ **38 minutes**. Chez l’humain : 8 h = 28 800 s ; une fourche copie 50 × 28 800 = 1,44 × 10^6 pb ; une origine, avec deux fourches, en copie 2,88 × 10^6. Il faut donc au minimum 6,4 × 10^9 / 2,88 × 10^6 ≈ **2 200 origines**.

*Conclusion.* Une seule origine suffit chez la bactérie, alors qu’il faut au moins plusieurs milliers d’origines actives chez l’humain. En réalité on en compte beaucoup plus, car toutes ne tirent pas en même temps et la phase S dure environ 8 à 10 heures.`,
          },
          questions: [
            ['Quelle expérience a démontré le caractère semi-conservatif de la réplication ?', ['Griffith', 'Meselson et Stahl', 'Hershey et Chase', 'Avery'], 1, 'Elle utilisait des isotopes lourd (15N) et léger (14N) et une centrifugation en gradient de densité.'],
            ['Après deux générations sur 14N, d’une culture initialement 15N, l’ADN est…', ['Entièrement hybride', 'Moitié hybride, moitié léger', 'Entièrement léger', 'Entièrement lourd'], 1, 'Deux molécules hybrides et deux légères pour quatre au total.'],
            ['Quelle enzyme synthétise les amorces d’ARN ?', ['L’ADN ligase', 'La primase', 'L’hélicase', 'La gyrase'], 1, 'La primase fournit le 3′-OH nécessaire à la polymérase.'],
            ['Dans quel sens une ADN polymérase allonge-t-elle un brin ?', ['3′ vers 5′', '5′ vers 3′', 'Les deux', 'Aucun sens fixe'], 1, 'Elle ajoute les nucléotides au 3′-OH libre.'],
            ['Que sont les fragments d’Okazaki ?', ['Des fragments d’ARN messager', 'Des segments d’ADN synthétisés de façon discontinue sur le brin retardé', 'Des télomères', 'Des amorces de la PCR'], 1, 'Ils sont ensuite reliés par l’ADN ligase.'],
            ['Quelle enzyme retire les amorces d’ARN chez E. coli et comble avec de l’ADN ?', ['ADN polymérase I', 'ADN polymérase III', 'Gyrase', 'Primase'], 0, 'La polymérase I possède une activité exonucléase 5′ vers 3′.'],
            ['Quelle enzyme soulage les surenroulements devant la fourche ?', ['La ligase', 'La topoisomérase (gyrase)', 'La télomérase', 'Les SSB'], 1, 'Les topoisomérases coupent et recollent l’ADN pour relâcher les tensions.'],
            ['Quelle polymérase eucaryote réplique principalement le brin retardé ?', ['δ', 'ε', 'γ', 'β'], 0, 'La polymérase δ réplique le brin retardé, ε le brin avancé.'],
            ['La télomérase est…', ['Une hélicase', 'Une transcriptase inverse portant son ARN matrice', 'Une ligase', 'Une primase bactérienne'], 1, 'Elle allonge les extrémités avec le motif TTAGGG.'],
            ['Pourquoi les chromosomes linéaires raccourcissent-ils sans télomérase ?', ['La polymérase ne peut combler l’extrémité du brin retardé après retrait de l’amorce', 'La ligase détruit l’extrémité', 'La primase se fixe au centromère', 'L’hélicase digère l’extrémité'], 0, 'Un fragment terminal ne peut pas être remplacé.'],
            ['Calcul : un génome de 4 × 10^6 pb, deux fourches à 1 000 pb/s. Durée de la réplication ?', ['1 000 s', '2 000 s', '4 000 s', '8 000 s'], 1, 'Chaque fourche copie 2 × 10^6 pb à 1 000 pb/s, soit 2 000 s.'],
            ['Pourquoi le génome eucaryote est-il répliqué à partir de nombreuses origines ?', ['Parce que les eucaryotes n’ont pas d’ADN polymérase de relecture','Parce que chaque fourche avance lentement et le génome est très grand', 'Parce que l’ARN n’est pas utilisé', 'Parce que la réplication est conservative'], 1, 'Environ 50 nt/s par fourche et 3 milliards de pb impose des milliers d’origines.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La transcription',
          axe: 'Biologie moléculaire — 2e année',
          lecon: {
            titre: 'De l’ADN à l’ARN : initiation, élongation, maturation',
            cours: `La **transcription** copie un segment d’ADN en ARN. Seul un des deux brins sert de **matrice** (brin transcrit ou brin matrice) ; l’ARN produit a la séquence du brin **codant** (avec U à la place de T). Contrairement à l’ADN polymérase, l’**ARN polymérase** n’a pas besoin d’amorce et ne possède pas de relecture efficace (environ 1 erreur pour 10^4 à 10^5 nucléotides). Elle synthétise toujours de 5′ vers 3′.

## La transcription chez les bactéries
L’ARN polymérase bactérienne a un cœur (**α2ββ′ω**), qui s’associe à un **facteur sigma (σ)** pour former l’**holoenzyme**. Le facteur σ reconnaît le **promoteur** : deux séquences consensus, à environ **−35** (TTGACA) et **−10** (TATAAT, boîte de Pribnow). La polymérase ouvre ensuite la double hélice sur 12 à 14 paires de bases (complexe ouvert) et démarre à la position **+1**. Après la synthèse d’une dizaine de nucléotides, σ se détache : c’est l’**élongation**, avec une bulle de transcription mobile.

La **terminaison** peut être :
- **indépendante de rho** : l’ARN forme une **épingle à cheveux** suivie d’une série d’uraciles, ce qui déstabilise l’hybride ARN-ADN ;
- **dépendante de rho** : la protéine Rho (hélicase ARN) rattrape la polymérase et dissocie le transcrit.

Chez les bactéries, la transcription et la traduction sont **couplées** (les ribosomes se fixent sur l’ARNm naissant), les ARNm sont souvent **polycistroniques**.

## La transcription chez les eucaryotes
Trois ARN polymérases nucléaires :
| Polymérase | Transcrits |
| I | ARN ribosomiques 28S, 18S et 5,8S (précurseur 45S, dans le nucléole) |
| II | ARN messagers, la plupart des snRNA et miARN |
| III | ARN de transfert, ARNr 5S, quelques petits ARN |

Pour la polymérase II, l’initiation exige les **facteurs généraux de transcription** (TFIID, dont la sous-unité **TBP** reconnaît la boîte **TATA** vers −25 à −30, TFIIB, TFIIH…). **TFIIH** a une activité hélicase et une kinase qui phosphoryle le domaine **CTD** de la polymérase, signe du passage à l’élongation. Des **activateurs** fixés sur des éléments distants (**enhancers**) et le complexe médiateur modulent la transcription (détail à la 3e année). L’**α-amanitine** (champignon Amanita phalloides) inhibe fortement la polymérase II ; la **rifampicine** inhibe la polymérase bactérienne (sous-unité β) mais pas les eucaryotes.

## La maturation des ARN messagers eucaryotes
Le transcrit primaire (pré-ARNm) subit, dans le noyau :
1. **Coiffe** (m7G) en 5′, liée par une liaison 5′-5′ : protège et facilite l’export et la traduction.
2. **Polyadénylation** en 3′ : coupure après le signal **AAUAAA** (reconnu par CPSF) puis ajout d’une queue de 200 à 250 adénines (poly-A) par la poly(A) polymérase.
3. **Épissage** : élimination des **introns** et jonction des **exons**, par le **spliceosome**, constitué de petits ARN nucléaires (snRNP **U1, U2, U4, U5, U6**). Les règles : début d’intron **GU**, fin **AG**, un site de branchement avec une adénine ; la réaction passe par un intermédiaire en **lasso** (deux transestérifications).

L’**épissage alternatif** assemble différemment les exons d’un même gène et donne plusieurs protéines : environ 90 à 95 % des gènes humains à plusieurs exons y sont soumis, ce qui explique que le protéome compte bien plus de protéines que le génome de gènes (environ 20 000 gènes codants).

> La transcription reproduit l’ADN en ARN sans amorce ; chez les eucaryotes, l’ARN messager n’est utilisable qu’après coiffe, épissage et polyadénylation.

!> L’erreur classique : croire que l’ARN a la séquence du brin matrice. Il est complémentaire du brin matrice, donc identique (à U près) au brin codant.

## Cas pratique
*Situation.* Un brin matrice d’ADN a la séquence 3′-TACGGATTCAAT-5′. Quelle est la séquence de l’ARN transcrit, puis quels sont le brin codant et le sens de synthèse ?

*Analyse.* L’ARN est complémentaire et antiparallèle du brin matrice : on apparie chaque base (A avec U, T avec A, C avec G, G avec C) : 3′-TACGGATTCAAT-5′ donne **5′-AUGCCUAAGUUA-3′**. Le brin codant est identique, avec T à la place de U : 5′-ATGCCTAAGTTA-3′.

*Conclusion.* L’ARN est synthétisé de 5′ vers 3′ et commence ici par AUG, le codon d’initiation. La rifampicine ou l’α-amanitine, selon l’organisme, bloqueraient cette synthèse.`,
          },
          questions: [
            ['Quelle sous-unité de l’ARN polymérase bactérienne reconnaît le promoteur ?', ['Le facteur σ', 'La sous-unité ω', 'La protéine Rho', 'Le CTD'], 0, 'Le facteur σ se fixe sur les séquences −35 et −10.'],
            ['La boîte de Pribnow est située vers…', ['−10', '−35', '+1', '+100'], 0, 'Il s’agit de la séquence TATAAT, vers −10.'],
            ['Quelle ARN polymérase eucaryote transcrit les ARN messagers ?', ['I', 'II', 'III', 'Aucune'], 1, 'La polymérase II transcrit les gènes codant des protéines.'],
            ['Quelle protéine reconnaît la boîte TATA chez les eucaryotes ?', ['TBP', 'Rho', 'Sigma', 'Ligase'], 0, 'TBP est une sous-unité de TFIID.'],
            ['Quelle toxine inhibe la polymérase II ?', ['La rifampicine', 'L’α-amanitine', 'La streptomycine', 'La colchicine'], 1, 'L’α-amanitine du champignon Amanita phalloides bloque l’élongation.'],
            ['Quelle séquence signale la polyadénylation des ARNm ?', ['TATAAT', 'AAUAAA', 'GU...AG', 'TTGACA'], 1, 'CPSF reconnaît AAUAAA, puis l’ARN est coupé et polyadénylé.'],
            ['Quels sont les dinucléotides qui bordent un intron ?', ['AU au début, GU à la fin', 'GU au début, AG à la fin', 'AG au début, GU à la fin', 'AA au début, UU à la fin'], 1, 'La règle GU-AG caractérise les introns du spliceosome.'],
            ['Quelle structure intermédiaire se forme lors de l’épissage ?', ['Une épingle à cheveux', 'Un lasso', 'Une bulle de réplication', 'Un nucléosome'], 1, 'L’intron est libéré sous forme de lasso, par un branchement sur une adénine.'],
            ['La terminaison indépendante de Rho repose sur…', ['Une épingle à cheveux suivie d’uraciles', 'Une queue poly-A', 'Une coiffe', 'Un facteur de relecture'], 0, 'L’épingle bloque la polymérase, la série d’uraciles déstabilise l’hybride.'],
            ['Un brin matrice est 3′-TACGGA-5′. L’ARN synthétisé est…', ['5′-AUGCCU-3′', '5′-UACGGA-3′', '3′-AUGCCU-5′', '5′-ATGCCT-3′'], 0, 'On apparie chaque base et on lit de 5′ vers 3′ : AUGCCU.'],
            ['Que permet l’épissage alternatif ?', ['De produire plusieurs protéines à partir d’un même gène', 'De répliquer l’ADN', 'De doubler les chromosomes', 'De coiffer l’ARN'], 0, 'Divers assemblages d’exons donnent des isoformes différentes.'],
            ['Quelle polymérase eucaryote synthétise le précurseur 45S des ARN ribosomiques ?', ['I', 'II', 'III', 'La polymérase mitochondriale seule'], 0, 'La polymérase I agit dans le nucléole.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La traduction et le code génétique',
          axe: 'Biologie moléculaire — 2e année',
          lecon: {
            titre: 'Du codon à la protéine : le code, l’ARNt et le ribosome',
            cours: `La **traduction** décode un ARN messager en une chaîne polypeptidique. L’information est lue par **groupes de trois nucléotides**, les **codons**, dans un **cadre de lecture** défini par le codon d’initiation.

## Le code génétique
- **64 codons** : 61 codons sens pour 20 acides aminés, et **3 codons stop** (UAA, UAG, UGA).
- **AUG** code la méthionine et sert de codon d’initiation.
- Il est **dégénéré** (redondant) : plusieurs codons pour un même acide aminé, le plus souvent différents par la troisième base. Il est **non chevauchant** et **sans ponctuation**.
- Il est **quasi universel** : de rares variantes existent (mitochondries, quelques espèces).

Quelques codons : AUG = Met, GCU = Ala, AAA = Lys, GGC = Gly, UUU = Phe, UGG = Trp, GAA = Glu.

## L’ARN de transfert et les aminoacyl-ARNt synthétases
L’**ARNt** (environ 76 nucléotides, structure en feuille de trèfle puis en L) porte un **anticodon** qui s’apparie au codon, et fixe l’acide aminé à son extrémité 3′ (séquence CCA). Les **aminoacyl-ARNt synthétases** (une par acide aminé, 20 au total) réalisent le chargement, en consommant de l’ATP, et assurent la fidélité du code : elles reconnaissent à la fois l’ARNt et l’acide aminé. Le **balancement (wobble)** de Crick autorise un appariement souple en troisième position du codon (G avec U, inosine avec A, U ou C), ce qui explique que moins de 61 ARNt suffisent.

## Le ribosome
| Caractère | Bactérie | Eucaryote (cytosol) |
| Ribosome | 70S | 80S |
| Petite sous-unité | 30S (ARNr 16S) | 40S (ARNr 18S) |
| Grande sous-unité | 50S (ARNr 23S et 5S) | 60S (ARNr 28S, 5,8S et 5S) |
| Reconnaissance du départ | Séquence de Shine-Dalgarno | Coiffe 5′, puis balayage jusqu’à l’AUG situé dans le contexte de Kozak |
| Acide aminé initial | N-formylméthionine | Méthionine |

Le ribosome a trois sites pour l’ARNt : **A** (aminoacyl), **P** (peptidyl) et **E** (sortie). La **liaison peptidique** est catalysée par l’**ARN ribosomique de la grande sous-unité** : le ribosome est un **ribozyme**.

## Les trois étapes
1. **Initiation** : la petite sous-unité se fixe à l’ARNm, l’ARNt initiateur (fMet-ARNt chez les bactéries) se place sur AUG au site P, avec les facteurs d’initiation (IF1 à IF3 chez les bactéries) et la grande sous-unité s’associe.
2. **Élongation** (cycle répété) : un aminoacyl-ARNt entre au site A avec **EF-Tu-GTP** ; la peptidyl-transférase transfère la chaîne sur lui ; **EF-G** (translocase, avec GTP) déplace le ribosome de trois nucléotides.
3. **Terminaison** : un codon stop au site A est reconnu par des **facteurs de relargage** (RF1, RF2 ; eRF1 chez les eucaryotes), qui libèrent la chaîne.

Coût énergétique : environ **4 liaisons riches en énergie** par liaison peptidique (2 pour le chargement de l’ARNt, 1 GTP pour EF-Tu, 1 GTP pour EF-G). Les bactéries peuvent traduire plusieurs fois le même ARNm en **polysomes**.

## Les antibiotiques ciblant le ribosome
La **streptomycine** et la **tétracycline** agissent sur la sous-unité 30S ; le **chloramphénicol** (peptidyl-transférase) et l’**érythromycine** sur la 50S ; la **puromycine** mime un aminoacyl-ARNt et arrête la chaîne. Ils épargnent les ribosomes 80S, d’où leur usage en thérapeutique.

> Trois nucléotides, un acide aminé : la précision du code vient des synthétases autant que de l’appariement codon-anticodon.

!> L’erreur classique : croire que le codon AUG n’apparaît qu’au début. AUG code aussi les méthionines internes ; l’initiation dépend du contexte (Shine-Dalgarno ou Kozak).

## Cas pratique
*Situation.* On considère l’ARNm 5′-GCAUGGCUAAAGGCUUUUGAGC-3′. Quelle est la protéine produite et combien de nucléotides compte au minimum l’ARNm d’une protéine de 300 acides aminés ?

*Analyse.* On cherche le premier AUG : GC AUG GCU AAA GGC UUU UGA GC. Lecture : AUG (Met), GCU (Ala), AAA (Lys), GGC (Gly), UUU (Phe), UGA (stop). La protéine est **Met-Ala-Lys-Gly-Phe** (5 acides aminés). Pour 300 acides aminés : 300 × 3 = 900 nucléotides de codons, plus 3 pour le codon stop : **903 nucléotides** au minimum, sans compter les régions non traduites.

*Conclusion.* Le cadre de lecture est fixé par l’AUG ; une délétion d’un nucléotide changerait tous les codons suivants et créerait en général un stop prématuré.`,
          },
          questions: [
            ['Combien de codons du code génétique codent un acide aminé ?', ['20', '61', '64', '3'], 1, 'Sur 64 codons, 3 sont des codons stop.'],
            ['Quels sont les codons stop ?', ['AUG, GUG, UUG', 'UAA, UAG, UGA', 'AAA, GGG, CCC', 'UUU, UUC, UUA'], 1, 'UAA, UAG et UGA ne sont reconnus par aucun ARNt.'],
            ['Que veut dire « code dégénéré » ?', ['Qu’il comporte des erreurs', 'Que plusieurs codons peuvent coder le même acide aminé', 'Qu’un codon code plusieurs acides aminés', 'Qu’il varie selon les cellules'], 1, 'La redondance porte surtout sur la troisième base.'],
            ['Quelle enzyme assure la fidélité du chargement d’un acide aminé sur un ARNt ?', ['La peptidyl-transférase', 'Une aminoacyl-ARNt synthétase', 'EF-G', 'La primase'], 1, 'Chaque synthétase reconnaît son acide aminé et son ARNt.'],
            ['Quel ARN catalyse la formation de la liaison peptidique ?', ['L’ARNm', 'L’ARNr de la grande sous-unité', 'L’ARNt', 'L’ARN de la télomérase'], 1, 'Le ribosome est un ribozyme.'],
            ['La séquence de Shine-Dalgarno sert chez les bactéries à…', ['Terminer la transcription', 'Positionner le ribosome sur le codon d’initiation', 'Couper l’intron', 'Marquer l’ARN pour la dégradation'], 1, 'Elle s’apparie avec l’ARNr 16S.'],
            ['Quel antibiotique agit sur la sous-unité 30S ?', ['Streptomycine', 'Chloramphénicol', 'Érythromycine', 'Pénicilline'], 0, 'La streptomycine et la tétracycline se fixent sur le 30S.'],
            ['Quel facteur déplace le ribosome d’un codon (translocation) ?', ['EF-Tu', 'EF-G', 'RF1', 'IF3'], 1, 'EF-G, avec hydrolyse du GTP, assure la translocation.'],
            ['Le ribosome eucaryote cytosolique est de type…', ['70S', '80S', '30S', '50S'], 1, 'Il comprend les sous-unités 40S et 60S.'],
            ['Calcul : combien de nucléotides faut-il au minimum, codon stop compris, pour coder une protéine de 100 acides aminés ?', ['100', '300', '303', '306'], 2, '100 × 3 + 3 (stop) = 303.'],
            ['Lecture : 5′-AUG GCU AAA UGA-3′. Quelle est la séquence peptidique ?', ['Met-Ala-Lys', 'Met-Ala-Lys-stop', 'Ala-Lys', 'Met-Lys-Ala'], 0, 'UGA est un stop : la chaîne s’arrête avant, soit Met-Ala-Lys.'],
            ['Dans le ribosome, la chaîne peptidique en cours d’élongation se trouve avant le transfert au site…', ['A', 'P', 'E', 'Aucun'], 1, 'Le peptidyl-ARNt occupe le site P ; l’aminoacyl-ARNt entrant, le site A.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La régulation de l’expression chez les procaryotes',
          axe: 'Biologie moléculaire — 2e année',
          lecon: {
            titre: 'Opérons, répresseurs et activateurs : l’exemple de lac et trp',
            cours: `Une bactérie ne fabrique les enzymes d’une voie que lorsqu’elles sont utiles. Cette économie repose sur la régulation, surtout au niveau de l’**initiation de la transcription**. Les gènes d’une même voie sont regroupés en **opéron** : un promoteur unique, un opérateur, plusieurs gènes de structure transcrits en un ARNm **polycistronique**.

## L’opéron lactose (Jacob et Monod, 1961)
- **lacZ** (β-galactosidase, qui coupe le lactose en glucose et galactose et isomérise en allolactose), **lacY** (perméase du lactose), **lacA** (transacétylase).
- **lacI**, gène voisin à son propre promoteur, code le **répresseur** Lac.
- **Opérateur** (lacO) : site de fixation du répresseur, qui recouvre le début de la région transcrite.

**Régulation négative.** Sans lactose, le répresseur se lie à l’opérateur et empêche la polymérase de progresser : l’opéron est éteint. Avec lactose, l’**allolactose** (l’inducteur naturel ; l’**IPTG** est un inducteur de laboratoire non métabolisable) se fixe sur le répresseur, change sa conformation et le libère de l’opérateur : l’opéron s’exprime. C’est un système **inductible**.

**Régulation positive.** Le glucose est la source préférée. Quand il manque, l’AMPc augmente et se lie à la protéine **CAP** (ou CRP) ; le complexe CAP-AMPc se fixe près du promoteur et recrute la polymérase. L’opéron lac est donc fortement exprimé seulement si **lactose présent ET glucose absent**. Ce phénomène est la **répression catabolique** (diauxie de Monod : le glucose est consommé avant le lactose).

## Mutants et tests de complémentation
| Génotype | Phénotype | Raison |
| lacI− | Constitutif | Le répresseur est inactif |
| lacIs | Non inductible | Le répresseur ne peut plus lier l’inducteur |
| lacOc | Constitutif | L’opérateur ne lie plus le répresseur |
| lacZ− | Pas de β-galactosidase | Gène de structure inactif |

On construit des **mérodiploïdes** : une souche portant deux copies du locus (un plasmide F′ en plus du chromosome).
- **lacI+ / lacI−** : le répresseur fonctionnel est une protéine diffusible ; il agit sur les deux copies de l’opérateur (action en **trans**) ; le phénotype est inductible (**lacI+ est dominant** sur lacI−).
- **lacOc** agit uniquement sur son propre opéron (action en **cis**). Si le chromosome porte lacOc lacZ+ et le plasmide lacO+ lacZ−, seule la copie lacZ+ liée à lacOc s’exprime de façon constitutive.
- **lacIs** est dominant sur lacI+ (en trans), car le répresseur muté lie l’opérateur de toutes les copies.

## L’opéron tryptophane
Chez *E. coli*, l’opéron **trp** code les enzymes de la synthèse du tryptophane. C’est un système **répressible** : le tryptophane, le **corépresseur**, active le répresseur (TrpR) qui se fixe sur l’opérateur. Un second niveau, l’**atténuation**, repose sur le couplage transcription-traduction : un petit peptide leader riche en codons Trp détermine si l’ARN forme une structure de terminaison ou d’anti-terminaison. Quand le tryptophane est abondant, le ribosome avance vite, une épingle de terminaison se forme et la transcription s’arrête prématurément ; quand il manque, le ribosome cale sur les codons Trp, et la transcription continue.

## Autres régulations
Facteurs σ alternatifs (choc thermique σ32), **riboswitchs** (ARN qui lie directement un métabolite), petits ARN régulateurs, systèmes à deux composants (capteur kinase et régulateur de réponse).

> L’opéron lac est une porte logique : il ne s’ouvre que si le lactose est présent et le glucose absent.

!> L’erreur classique : dire que le lactose se fixe directement sur le répresseur. L’inducteur réel est l’**allolactose**, dérivé du lactose par la β-galactosidase ; de plus, l’IPTG induit sans être un substrat.

## Cas pratique
*Situation.* On étudie des souches d’E. coli, cultivées sans lactose et avec glucose, puis avec lactose et sans glucose. Une souche A est lacI−, une souche B est lacOc, une souche C est lacI+ (normale). Que se passe-t-il pour la β-galactosidase ?

*Analyse.* Sans lactose avec glucose : C est éteinte (répresseur actif, CAP inactif). A (répresseur inactif) et B (opérateur inapte) produisent un peu de β-galactosidase de façon constitutive (la CAP inactive limite toutefois le niveau, le glucose étant présent). Avec lactose sans glucose : C produit beaucoup de β-galactosidase (répresseur levé par l’allolactose, CAP-AMPc actif) ; A et B en font à un niveau maximal.

*Conclusion.* Les mutants lacI− et lacOc sont constitutifs : l’induction est sans objet. Un test de mérodiploïde permet ensuite de les distinguer : lacI+ en trans complémente lacI− mais pas lacOc.`,
          },
          questions: [
            ['Quel est l’inducteur naturel de l’opéron lac ?', ['Le lactose', 'L’allolactose', 'Le glucose', 'Le tryptophane'], 1, 'L’allolactose, produit à partir du lactose, se fixe sur le répresseur.'],
            ['Que fait le répresseur Lac en l’absence de lactose ?', ['Il se fixe sur l’opérateur', 'Il active la polymérase', 'Il se lie à CAP', 'Il dégrade l’ARNm'], 0, 'Il bloque la progression de l’ARN polymérase.'],
            ['Dans quelles conditions l’opéron lac est-il fortement exprimé ?', ['Lactose présent et glucose présent', 'Lactose présent et glucose absent', 'Lactose absent et glucose absent', 'Lactose absent et glucose présent'], 1, 'Le lactose lève la répression, et l’absence de glucose permet l’activation par CAP-AMPc.'],
            ['Quel est l’effet d’une mutation lacI− ?', ['L’opéron est constitutif', 'L’opéron est non inductible', 'L’opéron ne s’exprime jamais', 'Le promoteur est détruit'], 0, 'Sans répresseur fonctionnel, la transcription n’est plus bloquée.'],
            ['Quelle mutation est dite cis-dominante ?', ['lacI−', 'lacOc', 'lacZ−', 'lacY−'], 1, 'Un opérateur muté n’agit que sur les gènes qui lui sont liés.'],
            ['Un mérodiploïde lacI+ / lacI− est…', ['Constitutif', 'Inductible', 'Non inductible', 'Léthal'], 1, 'Le répresseur normal diffuse et agit sur tous les opérateurs : lacI+ est dominant.'],
            ['Quelle molécule monte quand le glucose manque et active CAP ?', ['ATP', 'AMPc', 'NADH', 'Allolactose'], 1, 'Le complexe CAP-AMPc recrute la polymérase au promoteur.'],
            ['Dans l’opéron trp, le tryptophane agit comme…', ['Un inducteur', 'Un corépresseur', 'Un activateur', 'Un substrat de la perméase'], 1, 'Il active le répresseur TrpR ; l’opéron est répressible.'],
            ['Que permet l’IPTG en laboratoire ?', ['Il induit l’opéron lac sans être métabolisé', 'Il remplace le glucose', 'Il bloque la β-galactosidase', 'Il tue la bactérie'], 0, 'C’est un analogue non hydrolysable qui lie le répresseur.'],
            ['Quelle mutation rend l’opéron lac non inductible, même en présence de lactose ?', ['lacI−', 'lacIs', 'lacOc', 'lacA−'], 1, 'Le répresseur lacIs ne fixe plus l’inducteur et reste lié à l’opérateur.'],
            ['Un ARNm bactérien contenant plusieurs gènes est dit…', ['Monocistronique', 'Polycistronique', 'Épissé', 'Coiffé'], 1, 'Un opéron est transcrit en un seul ARNm couvrant plusieurs gènes.'],
            ['En atténuation de l’opéron trp, un excès de tryptophane conduit à…', ['La poursuite de la transcription', 'L’arrêt prématuré de la transcription', 'L’inhibition de la traduction du leader', 'La synthèse de plus d’enzymes'], 1, 'Le ribosome avance vite sur le leader et une épingle de terminaison se forme.'],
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
