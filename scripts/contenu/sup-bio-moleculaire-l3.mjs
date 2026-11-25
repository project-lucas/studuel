// BIOLOGIE MOLÉCULAIRE — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-moleculaire`, classe « L3 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-moleculaire',
  nom: 'Biologie moléculaire',

  titreMigration: 'BIOLOGIE MOLÉCULAIRE L3 BIO — RÉGULATION EUCARYOTE, CLONAGE ET PCR, CRISPR, ARN NON CODANTS (4 chapitres)',

  motif: `Contenu de la matière bio-moleculaire de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Quatre chapitres : la régulation de l’expression chez les eucaryotes, le clonage, la PCR
et le génie génétique, CRISPR et l’édition du génome, les ARN non codants.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La régulation de l’expression chez les eucaryotes',
          axe: 'Biologie moléculaire — 3e année',
          lecon: {
            titre: 'Régler un gène à chaque étape, de la chromatine à la protéine',
            cours: `Chez les eucaryotes, l’expression d’un gène est contrôlée à de multiples niveaux : accessibilité de la chromatine, initiation de la transcription, maturation de l’ARN, stabilité et traduction de l’ARNm, durée de vie de la protéine. Le contrôle de l’**initiation de la transcription** reste le plus important.

## Le promoteur et la machinerie de base
Pour l’ARN polymérase II, le **promoteur de base** (autour du site d’initiation) comprend souvent une **boîte TATA** (environ 25 à 30 pb en amont). La protéine **TBP**, sous-unité du facteur **TFIID**, s’y fixe et courbe l’ADN. Les facteurs généraux (TFIIA, B, D, E, F, H) et l’ARN polymérase II forment le **complexe de préinitiation**. **TFIIH** possède une activité hélicase qui ouvre l’ADN et une kinase qui phosphoryle le domaine C-terminal (CTD) de la polymérase, signal du passage à l’élongation. Cette machinerie seule donne un niveau d’expression **basal** faible.

## Les éléments régulateurs à distance
| Élément | Effet | Propriétés |
| Enhancer (activateur) | Augmente la transcription | Peut agir à des milliers de pb, en amont, en aval ou dans un intron, indépendamment de son orientation |
| Silencer | Réprime | Même indépendance de position |
| Insulateur | Bloque l’action d’un enhancer sur un promoteur voisin, ou la propagation de l’hétérochromatine | Délimite des domaines |
Un enhancer agit par **repliement de l’ADN en boucle** : des facteurs de transcription liés à l’enhancer contactent le promoteur par le complexe **Médiateur**, qui relie activateurs et polymérase.

## Les facteurs de transcription
Ils comportent un **domaine de liaison à l’ADN** et un **domaine d’activation** (ou de répression). Familles de domaines de liaison : **doigts de zinc**, **hélice-tour-hélice** et **homéodomaine**, **leucine zipper** (dimérisation par des leucines régulièrement espacées), **bHLH**. Les activateurs recrutent des **co-activateurs** comme les HAT, qui acétylent les histones et ouvrent la chromatine, et des complexes de remodelage dépendants de l’ATP. L’activité d’un facteur est régulée par sa synthèse, sa localisation (récepteurs de stéroïdes séquestrés dans le cytoplasme), sa phosphorylation ou la liaison d’un ligand. Chez la levure, Gal4 se lie à des séquences UAS en amont des gènes du galactose et active leur expression en présence de galactose.

## Après la transcription
- **Épissage alternatif** : à partir d’un même pré-ARNm, le **splicéosome** (snRNP U1, U2, U4/U6, U5) peut inclure ou exclure des exons, ce qui donne plusieurs protéines. Plus de 90 % des gènes humains à plusieurs exons subissent un épissage alternatif.
- **Polyadénylation alternative** : choix du site, qui modifie la longueur de l’extrémité 3’ non traduite et la régulation de l’ARNm.
- **Stabilité de l’ARNm** : les séquences riches en AU dans la région 3’ non traduite accélèrent la dégradation ; la queue poly(A) la protège.
- **Contrôle de la traduction** : la phosphorylation du facteur **eIF2α** réduit globalement l’initiation (stress). Cas particulier du fer : la **ferritine** et le **récepteur de la transferrine** sont régulés par les protéines IRP, qui se lient aux éléments IRE des ARNm. En carence en fer, IRP se lie à l’IRE situé en 5’ de l’ARNm de la ferritine et bloque sa traduction, et se lie aux IRE situés en 3’ de l’ARNm du récepteur de la transferrine et le stabilise.
- **Dégradation des protéines** : marquage par l’ubiquitine puis dégradation par le protéasome.

!> L’erreur classique : croire qu’un enhancer doit être situé juste devant le promoteur et dans le bon sens. Il agit à distance et dans les deux orientations, ce qui le distingue d’un élément de promoteur.

## Cas pratique
*Situation.* Un promoteur minimal est fusionné au gène rapporteur de la luciférase. Un fragment de 500 pb situé 1 500 pb en amont multiplie l’expression par 10 (activité relative 100, contre 10 sans le fragment). Cloné **en aval** du gène rapporteur et **à l’envers**, ce fragment donne encore une activité de 90.

*Analyse.* Le fragment augmente l’expression d’un facteur 10 quand il est présent. Il agit encore quand il est déplacé de l’autre côté du gène et retourné : il ne dépend ni de la position ni de l’orientation, ce qui est la définition d’un enhancer. Un élément de promoteur de base, lui, perdrait son activité.

*Conclusion.* Le fragment contient un enhancer. Pour identifier la protéine qui s’y fixe, on peut chercher le site de liaison par retard sur gel puis purifier le facteur par chromatographie d’affinité.`,
          },
          questions: [
            ['Quelle protéine reconnaît la boîte TATA ?', ['TBP, dans TFIID', 'TFIIH', 'Le Médiateur', 'L’histone H1'], 0, 'TBP se fixe à la boîte TATA et courbe l’ADN.'],
            ['Quelle activité de TFIIH est impliquée dans le passage à l’élongation ?', ['Elle phosphoryle le CTD de l’ARN polymérase II', 'Elle ajoute la coiffe', 'Elle coupe les introns', 'Elle méthyle l’ADN'], 0, 'TFIIH ouvre l’ADN (hélicase) et phosphoryle le CTD par son activité kinase.'],
            ['Quelle propriété définit un enhancer ?', ['Il doit être juste devant le promoteur dans le bon sens', 'Il agit à distance, quelle que soit sa position et son orientation', 'Il est transcrit en protéine', 'Il remplace le promoteur'], 1, 'Les enhancers agissent à distance, en amont ou en aval, dans les deux orientations.'],
            ['Que fait le complexe Médiateur ?', ['Il relie les activateurs fixés à l’ADN à la machinerie de transcription', 'Il coupe les introns', 'Il ajoute la queue poly(A)', 'Il traduit l’ARNm'], 0, 'Il fait le pont entre les facteurs liés à l’enhancer et la polymérase au promoteur.'],
            ['Quel domaine est un domaine de liaison à l’ADN ?', ['Le doigt de zinc', 'Le domaine SH2', 'Le domaine KDEL', 'Le domaine RGD'], 0, 'Les doigts de zinc, l’homéodomaine, le leucine zipper et le bHLH lient l’ADN.'],
            ['Quel est l’effet des HAT recrutées par un activateur ?', ['Condenser la chromatine', 'Acétyler les histones et ouvrir la chromatine', 'Méthyler l’ADN', 'Dégrader l’ARN'], 1, 'L’acétylation des histones relâche la chromatine et favorise la transcription.'],
            ['L’épissage alternatif permet…', ['De produire plusieurs protéines à partir d’un même gène', 'De répliquer l’ADN', 'De dégrader l’ADN', 'De fabriquer des ribosomes'], 0, 'Selon les exons inclus, un pré-ARNm peut donner plusieurs ARNm différents.'],
            ['Quel effet ont des séquences riches en AU dans la région 3’ non traduite d’un ARNm ?', ['Elles stabilisent l’ARNm', 'Elles accélèrent sa dégradation', 'Elles bloquent la transcription', 'Elles créent un intron'], 1, 'Ces séquences instables favorisent la dégradation de l’ARNm.'],
            ['En carence en fer, que fait la protéine IRP sur l’ARNm de la ferritine ?', ['Elle bloque sa traduction en se liant à l’IRE en 5’', 'Elle accélère sa traduction', 'Elle le coupe', 'Elle le polyadényle'], 0, 'Moins de ferritine est produite quand le fer manque, puisqu’il n’y a rien à stocker.'],
            ['La phosphorylation d’eIF2α a pour effet…', ['De réduire globalement l’initiation de la traduction', 'D’augmenter la transcription', 'D’activer l’épissage', 'De stabiliser la chromatine'], 0, 'Elle limite la synthèse protéique lors d’un stress cellulaire.'],
            ['Dans le cas pratique, le fragment fonctionne encore en aval et retourné. Qu’en conclut-on ?', ['C’est un enhancer', 'C’est un promoteur de base', 'C’est une boîte TATA', 'C’est un intron'], 0, 'Il est indépendant de la position et de l’orientation.'],
            ['Dans le cas pratique, l’activité passe de 10 à 100 avec le fragment. De quel facteur l’expression est-elle augmentée ?', ['2', '5', '10', '100'], 2, '100 / 10 = 10 : l’expression est multipliée par 10.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le clonage, la PCR et le génie génétique',
          axe: 'Biologie moléculaire — 3e année',
          lecon: {
            titre: 'Couper, copier, assembler, exprimer : la boîte à outils',
            cours: `Le **génie génétique** isole un fragment d’ADN, l’amplifie, le modifie et l’exprime dans un organisme hôte. Quatre outils suffisent à comprendre la majorité des protocoles : enzymes de restriction, ligase, vecteurs, PCR.

## Couper et coller
- **Enzymes de restriction** : coupent l’ADN à des séquences palindromiques précises (EcoRI : G↓AATTC, qui laisse des extrémités **cohésives** de quatre nucléotides). Deux fragments coupés par la même enzyme peuvent s’apparier.
- **ADN ligase du phage T4** : reforme la liaison phosphodiester entre extrémités accolées (consomme de l’ATP).

## Les vecteurs plasmidiques
Un plasmide de clonage porte : une **origine de réplication** (**ori**), un **gène de résistance** à un antibiotique (par exemple l’ampicilline) qui permet de sélectionner les bactéries transformées, et un **site de clonage multiple** (MCS) inséré dans le gène **lacZα**.

**Criblage bleu-blanc** : lacZα code un fragment de β-galactosidase qui, en présence d’**IPTG** (inducteur) et de **X-gal** (substrat), donne des colonies **bleues**. Un insert dans le MCS interrompt lacZα : les colonies recombinantes sont **blanches**. Les colonies bleues ont un plasmide sans insert.

## Les banques
- **Banque génomique** : fragments de l’ADN génomique (introns compris).
- **Banque d’ADNc** : copies, par transcriptase inverse, des ARNm d’un tissu ; sans intron, elle reflète les gènes exprimés dans ce tissu. Elle permet d’exprimer un gène eucaryote chez une bactérie, incapable d’épisser.

## La PCR
La **réaction de polymérisation en chaîne** amplifie exponentiellement une région encadrée par deux **amorces**. Un cycle comprend :
1. **dénaturation** (environ 95 °C) ;
2. **hybridation** des amorces (50 à 65 °C selon leur Tm) ;
3. **élongation** (environ 72 °C) par une polymérase thermostable, **Taq** (de *Thermus aquaticus*).
Après n cycles, on obtient jusqu’à **2ⁿ** copies par matrice : 30 cycles donnent environ 10⁹ copies. La **RT-PCR** part d’un ARN converti en ADNc. Le principe de la PCR a valu le prix Nobel de chimie 1993 à Mullis.

## La PCR quantitative (qPCR)
La fluorescence est mesurée à chaque cycle ; le **Ct** est le cycle auquel le signal dépasse un seuil : plus il y a de matrice au départ, plus le Ct est faible. Méthode du **ΔΔCt** : ΔCt = Ct(gène cible) − Ct(gène de référence) ; ΔΔCt = ΔCt(échantillon traité) − ΔCt(témoin) ; variation d’expression = **2^(−ΔΔCt)**, en supposant une efficacité de 100 % (le Ct baisse de 1 quand la quantité double).

## Exprimer une protéine recombinante
Le gène est placé sous un promoteur inductible (par exemple le système **T7** induit par l’**IPTG** dans *E. coli*), avec souvent une étiquette (**His-tag**) qui facilite la purification. Les protéines eucaryotes à modifications post-traductionnelles complexes sont préférentiellement produites dans des cellules d’insecte, de levure ou de mammifère.

## Détecter : les trois buvardages
**Southern** : ADN ; **Northern** : ARN ; **Western** : protéines.

## Modifier un organisme
La **transgenèse** introduit un gène dans le génome ; pour la souris, la **recombinaison homologue** dans des cellules ES permet d’obtenir des animaux **knock-out** (gène inactivé), après sélection des cellules ES modifiées et transfert dans un blastocyste.

!> L’erreur classique : croire que la PCR amplifie sans limite. Les réactifs s’épuisent et la courbe plafonne ; seule la phase exponentielle se prête à la quantification.

## Cas pratique
*Situation.* Un fragment de 1 000 pb est inséré dans le MCS d’un plasmide de 2 700 pb environ, coupé par EcoRI. Après transformation, on étale sur gélose avec ampicilline, IPTG et X-gal. On prélève une colonie blanche, on purifie son plasmide, on le digère par EcoRI et on l’analyse sur gel d’agarose.

*Analyse.* Les bactéries sans plasmide ne poussent pas (ampicilline). Les colonies bleues contiennent le vecteur refermé sans insert ; les colonies blanches ont un lacZα interrompu, donc a priori un insert. La digestion de ce plasmide par EcoRI libère deux fragments : environ 2 700 pb (le vecteur) et 1 000 pb (l’insert) ; le plasmide intact mesure environ 3 700 pb.

*Conclusion.* La présence d’une bande à 1 000 pb confirme le clonage. Un séquençage de l’insert vérifie sa séquence et son orientation (si l’insert est cloné avec une seule enzyme, il peut s’insérer dans les deux sens).`,
          },
          questions: [
            ['Quel type d’extrémités laisse EcoRI ?', ['Franches', 'Cohésives de quatre nucléotides', 'Franches de 6 pb', 'Aucune coupure'], 1, 'EcoRI coupe G↓AATTC et laisse des extrémités 5’ sortantes AATT.'],
            ['Quel est le rôle de la ligase T4 ?', ['Couper l’ADN', 'Former la liaison phosphodiester entre extrémités accolées', 'Amplifier l’ADN', 'Séquencer l’ADN'], 1, 'Elle soude les fragments en consommant de l’ATP.'],
            ['À quoi sert le gène de résistance à l’ampicilline d’un plasmide ?', ['À sélectionner les bactéries transformées', 'À répliquer le plasmide', 'À produire le X-gal', 'À couper l’ADN'], 0, 'Seules les bactéries portant le plasmide survivent sur ampicilline.'],
            ['Que donne, en criblage bleu-blanc, une colonie blanche ?', ['Un plasmide sans insert', 'Un plasmide dont lacZα est interrompu par un insert', 'Une bactérie non transformée', 'Une bactérie sans ampicilline'], 1, 'L’insert dans le MCS inactive lacZα : pas de β-galactosidase, pas de couleur bleue.'],
            ['Pourquoi utilise-t-on une banque d’ADNc pour exprimer un gène eucaryote chez E. coli ?', ['Parce qu’elle ne contient pas d’introns que la bactérie ne saurait épisser', 'Parce que l’ADNc est plus court de moitié', 'Parce que la bactérie a besoin d’introns', 'Parce que l’ADNc contient des promoteurs bactériens'], 0, 'Les bactéries n’épissent pas : l’ADNc, issu d’ARNm matures, ne comporte pas d’introns.'],
            ['Quelle enzyme est utilisée pour la PCR et pourquoi ?', ['Taq polymérase, thermostable', 'ADN ligase, spécifique', 'Transcriptase inverse, sans amorce', 'EcoRI, car elle coupe'], 0, 'Elle supporte les cycles à 95 °C.'],
            ['Combien de copies obtient-on au maximum à partir d’une molécule après 10 cycles ?', ['20', '100', '1 024', '10 000'], 2, '2¹⁰ = 1 024.'],
            ['Quelle étape de la PCR se fait à environ 72 °C ?', ['La dénaturation', 'L’hybridation', 'L’élongation', 'La ligature'], 2, 'La Taq synthétise le nouveau brin à environ 72 °C.'],
            ['En qPCR, un Ct plus faible traduit…', ['Moins de matrice de départ', 'Plus de matrice de départ', 'Une amplification impossible', 'Un défaut de la polymérase'], 1, 'Le seuil de fluorescence est atteint plus tôt quand il y a plus de matrice.'],
            ['Gène cible : Ct 24 (traité) et 27 (témoin) ; gène de référence : Ct 20 dans les deux. Quelle est la variation d’expression par la méthode 2^(−ΔΔCt) ?', ['Divisée par 8', 'Inchangée', 'Multipliée par 3', 'Multipliée par 8'], 3, 'ΔCt traité = 4, ΔCt témoin = 7, ΔΔCt = −3, donc 2³ = 8.'],
            ['Quel buvardage détecte une protéine ?', ['Southern', 'Northern', 'Western', 'Aucun'], 2, 'Le Western utilise un anticorps ; le Southern détecte l’ADN et le Northern l’ARN.'],
            ['Dans le cas pratique, la digestion par EcoRI du plasmide recombinant libère…', ['Un seul fragment de 3 700 pb', 'Deux fragments d’environ 2 700 et 1 000 pb', 'Aucun fragment', 'Deux fragments de 1 850 pb'], 1, 'Le vecteur et l’insert sont libérés, sous réserve que les sites de coupure soient conservés de part et d’autre de l’insert.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'CRISPR et l’édition du génome',
          axe: 'Biologie moléculaire — 3e année',
          lecon: {
            titre: 'Couper où l’on veut : CRISPR-Cas9 et ses descendants',
            cours: `CRISPR-Cas est à l’origine un système d’**immunité adaptative des bactéries et des archées** contre les phages : les bactéries intègrent des fragments d’ADN viral (**espaceurs**) dans leur locus CRISPR ; les ARN transcrits guident une nucléase Cas vers l’ADN viral correspondant pour le détruire. Charpentier et Doudna ont montré en 2012 qu’il pouvait être reprogrammé en outil d’édition du génome (prix Nobel de chimie 2020).

## Le système CRISPR-Cas9 le plus utilisé
- **Cas9** de *Streptococcus pyogenes* : nucléase à deux domaines (RuvC et HNH), qui coupe les deux brins.
- **ARN guide** (sgRNA) : fusion d’un crRNA de 20 nucléotides, complémentaire de la cible, et d’un tracrRNA. Il est conçu par le chercheur.
- **PAM** (motif adjacent au protospacer) : Cas9 ne coupe que si la cible est suivie de la séquence **5’-NGG-3’** ; ce motif est nécessaire à la reconnaissance et manque aux séquences de l’espaceur dans le génome bactérien, ce qui évite l’autocoupure.
La **cassure double brin franche** se fait environ **3 pb en amont du PAM**.

## Deux voies de réparation, deux résultats
| Voie | Mécanisme | Résultat | Usage |
| NHEJ (jonction d’extrémités non homologues) | Religation rapide, imparfaite | Petites insertions ou délétions (**indels**), souvent un décalage du cadre de lecture | Inactivation d’un gène (knock-out) |
| HDR (réparation par recombinaison homologue) | Utilise un modèle d’ADN donneur homologue | Remplacement ou insertion précis (knock-in) | Correction d’une mutation |
La HDR est surtout active en phases S et G2 ; elle est peu efficace dans les cellules qui ne se divisent pas.

## Les outils dérivés
- **dCas9** (nucléase inactive) fusionnée à un répresseur ou activateur : modulation de l’expression sans modifier l’ADN (CRISPRi, CRISPRa).
- **Éditeurs de base** : un dCas9 ou nickase fusionné à une désaminase change une base en une autre sans cassure double brin (cytosine en thymine, adénine en guanine).
- **Prime editing** : nickase fusionnée à une transcriptase inverse, qui écrit une séquence portée par un ARN guide étendu.
- **Cas12a** (PAM riche en T) et **Cas13** (cible l’ARN) élargissent la boîte à outils.

## Précision et risques
Des cibles **hors-cible** (off-target), proches de la séquence guide, peuvent être coupées. On réduit ce risque par le choix du guide, des variants de Cas9 de haute fidélité et la livraison transitoire. Des grandes délétions et des réarrangements ont aussi été décrits. Pour les cellules germinales ou l’embryon, des questions éthiques majeures s’ajoutent ; plusieurs pays interdisent la modification de la lignée germinale à visée reproductive.

## Applications thérapeutiques
Le premier traitement par CRISPR autorisé (fin 2023, Royaume-Uni puis États-Unis) est exagamglogene autotemcel (Casgevy) : des cellules souches hématopoïétiques du patient sont éditées hors du corps, au niveau de l’enhancer du gène BCL11A, pour réactiver l’hémoglobine fœtale dans la drépanocytose et la β-thalassémie, puis réinjectées.

!> L’erreur classique : croire que Cas9 coupe n’importe où. Elle exige à la fois la complémentarité du guide sur environ 20 nucléotides et la présence du PAM juste après.

## Cas pratique
*Situation.* On veut inactiver un gène dans une lignée cellulaire. Séquence du brin cible : 5’-GACTTCAGGTACCGTAAGCTAGG-3’. Le guide correspond aux 20 premiers nucléotides. Après transfection, on séquence 100 clones : 40 portent une insertion d’une paire de bases, 25 une délétion de 7 pb, 20 une délétion de 3 pb, 15 une délétion de 12 pb.

*Analyse.* Les 20 premiers nucléotides sont GACTTCAGGTACCGTAAGCT, suivis de AGG : le motif NGG est présent (PAM). La coupure a lieu environ 3 pb en amont du PAM. Les indels sont dus au NHEJ. Un indel dont la taille n’est pas multiple de 3 décale le cadre de lecture : +1 (40 clones) et −7 (25 clones), soit 65 clones sur 100. Les délétions de 3 et 12 pb conservent le cadre.

*Conclusion.* 65 % des clones ont un décalage du cadre, donc probablement un gène inactivé. Les 35 autres peuvent conserver une protéine presque entière, d’où l’intérêt d’isoler un clone et de vérifier l’absence de protéine.`,
          },
          questions: [
            ['À l’origine, à quoi sert CRISPR-Cas chez les bactéries ?', ['À la réplication de l’ADN', 'À une défense adaptative contre les phages', 'À la traduction', 'À l’épissage'], 1, 'Les espaceurs issus de phages guident Cas pour détruire l’ADN viral.'],
            ['Quel est le motif PAM de la Cas9 de Streptococcus pyogenes ?', ['5’-NGG-3’', '5’-TATA-3’', '5’-AUG-3’', '5’-CpG-3’'], 0, 'Le motif NGG doit suivre la séquence cible.'],
            ['Où coupe Cas9 par rapport au PAM ?', ['Environ 3 pb en amont du PAM', '100 pb en aval', 'Dans le PAM', 'Au hasard'], 0, 'La cassure double brin franche est située à environ 3 pb en amont du PAM.'],
            ['Quel est le résultat habituel d’une réparation par NHEJ ?', ['Un remplacement précis par un modèle', 'Des indels qui peuvent décaler le cadre de lecture', 'Une duplication du chromosome', 'Aucune modification'], 1, 'La religation imparfaite introduit de petites insertions ou délétions.'],
            ['Quelle voie permet une correction précise grâce à un ADN donneur ?', ['NHEJ', 'HDR', 'Épissage', 'Transcription'], 1, 'La réparation par recombinaison homologue copie la séquence du modèle apporté.'],
            ['Que fait une dCas9 fusionnée à un répresseur ?', ['Elle coupe l’ADN', 'Elle réduit l’expression d’un gène sans le couper', 'Elle réplique l’ADN', 'Elle édite l’ARN'], 1, 'Sans activité nucléase, elle adresse un régulateur au gène (CRISPRi).'],
            ['Qu’est-ce qu’un éditeur de base ?', ['Une enzyme qui change une base en une autre sans cassure double brin', 'Une ligase', 'Une polymérase thermostable', 'Un facteur de transcription'], 0, 'La désaminase fusionnée à une Cas inactive ou nickase modifie la base ciblée.'],
            ['Quel risque spécifique pose CRISPR-Cas9 ?', ['Des coupures hors-cible', 'L’absence totale de coupure', 'La production de PAM', 'L’inhibition de la réplication bactérienne seulement'], 0, 'Des sites voisins du guide peuvent être coupés.'],
            ['Quelle cible Casgevy utilise-t-il pour traiter la drépanocytose ?', ['L’enhancer du gène BCL11A, pour réactiver l’hémoglobine fœtale', 'Le gène CFTR', 'Le gène de l’insuline', 'Le gène de la dystrophine'], 0, 'L’édition de cet enhancer lève la répression de l’hémoglobine fœtale.'],
            ['Dans le cas pratique, quelle est la séquence PAM ?', ['AGG', 'GAC', 'GCT', 'CCG'], 0, 'Les 20 nucléotides du guide sont suivis de AGG, qui répond à NGG.'],
            ['Dans le cas pratique, quelle proportion de clones présente un décalage du cadre de lecture ?', ['35 %', '40 %', '65 %', '100 %'], 2, 'Les indels de +1 (40) et −7 (25) décalent le cadre : 65 clones sur 100.'],
            ['Pourquoi la HDR est-elle peu efficace dans des cellules qui ne se divisent plus ?', ['Elle est surtout active en phases S et G2', 'Elle exige une ligase absente', 'Elle ne fonctionne qu’en mitose', 'Elle est bloquée par l’ARN guide'], 0, 'Le chromatide sœur est disponible en S et G2 ; les cellules quiescentes utilisent surtout le NHEJ.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les ARN non codants',
          axe: 'Biologie moléculaire — 3e année',
          lecon: {
            titre: 'Des ARN qui ne font pas de protéine mais régulent tout',
            cours: `La majeure partie du génome humain est transcrite, mais seule une petite fraction code des protéines. Les **ARN non codants** (ARNnc) sont des ARN fonctionnels sans traduction en protéine. On distingue les ARN « de ménage » et les ARN **régulateurs**.

## Les ARN non codants de ménage
- **ARN ribosomiques (ARNr)** : constituants et catalyseurs du ribosome (l’activité peptidyl-transférase est portée par l’ARNr).
- **ARN de transfert (ARNt)** : adaptateurs entre codon et acide aminé.
- **snRNA** : composants du splicéosome.
- **snoARN** : guident la **méthylation en 2’-O** et la **pseudouridylation** des ARNr dans le nucléole.

## Les petits ARN régulateurs
| Type | Taille | Origine | Action |
| miARN | environ 22 nt | Gènes propres, structure en épingle | Se lient à la région 3’ non traduite d’ARNm cibles avec une complémentarité partielle : répression de la traduction et déstabilisation |
| siARN | environ 21-23 nt | ARN double brin exogène ou endogène | Complémentarité parfaite à la cible : clivage de l’ARNm |
| piARN | 24 à 31 nt | Clusters génomiques, lignée germinale | Protègent le génome contre les transposons, associés aux protéines PIWI |

## La biogenèse d’un miARN
1. Transcription par l’ARN polymérase II en un long **pri-miARN**.
2. Dans le noyau, le complexe **Drosha-DGCR8** coupe en un **pré-miARN** en épingle (environ 70 nt).
3. L’**exportine 5** l’exporte vers le cytoplasme.
4. **Dicer** coupe l’épingle en un duplex d’environ 22 nt.
5. Un brin est chargé dans la protéine **Argonaute** au sein du complexe **RISC**, qui sert de guide.
La reconnaissance repose principalement sur la région **« seed »** (nucléotides 2 à 8 du miARN). Un miARN peut réguler des centaines de cibles, et un ARNm peut être ciblé par plusieurs miARN. Les premiers miARN (lin-4, let-7) ont été découverts chez *C. elegans* par Ambros et Ruvkun (prix Nobel de médecine 2024).

## L’interférence par ARN
En 1998, Fire et Mello ont montré chez *C. elegans* qu’un ARN **double brin** réduit au silence le gène correspondant, bien plus efficacement qu’un ARN simple brin seul (prix Nobel 2006). Le mécanisme est celui des siARN : Dicer coupe l’ARN double brin, et RISC clive l’ARNm complémentaire. C’est un outil de laboratoire (extinction de gènes) et la base de médicaments.

## Les longs ARN non codants (lncARN)
Longs de **plus de 200 nucléotides**, souvent épissés et polyadénylés. Ils agissent comme guides, échafaudages ou leurres de protéines ou de miARN. Exemples : **XIST** (inactivation du X), HOTAIR, et de nombreux lncARN à expression tissu-spécifique. Les **ARN circulaires**, formés par épissage « en retour », sont très stables et peuvent éponger des miARN.

!> L’erreur classique : croire qu’un miARN coupe toujours sa cible. La complémentarité est le plus souvent partielle : il réprime la traduction et déstabilise l’ARNm ; le clivage est réservé aux cas de complémentarité quasi parfaite.

## Cas pratique
*Situation.* On transfecte des cellules avec un miARN, miR-X. Le 3’UTR d’un gène G est cloné derrière la luciférase. Activité relative de la luciférase : 100 sans miR-X ; 30 avec miR-X et le 3’UTR sauvage ; 98 avec miR-X quand les nucléotides 2 à 8 du site cible (appariés à la seed) sont mutés. Le taux de l’ARNm de G est réduit de 40 % par miR-X.

*Analyse.* La baisse de 100 à 30 indique une répression de 70 % par miR-X via le 3’UTR. La mutation du site d’appariement à la seed supprime l’effet (98) : l’action passe bien par ce site. L’ARNm baisse seulement de 40 % alors que la protéine baisse davantage : le miARN agit à la fois sur la stabilité et sur la traduction.

*Conclusion.* G est une cible directe de miR-X, par appariement de la seed au 3’UTR. La complémentarité partielle explique une répression modérée et non un clivage complet.`,
          },
          questions: [
            ['Quel complexe coupe le pri-miARN dans le noyau ?', ['Dicer', 'Drosha-DGCR8', 'Argonaute', 'Le splicéosome'], 1, 'Drosha-DGCR8 libère le pré-miARN en épingle, que Dicer coupera ensuite dans le cytoplasme.'],
            ['Quelle protéine coupe le pré-miARN en duplex dans le cytoplasme ?', ['Drosha', 'Dicer', 'Exportine 5', 'Taq'], 1, 'Dicer coupe l’épingle en un duplex d’environ 22 nucléotides.'],
            ['Quel est le rôle d’Argonaute dans RISC ?', ['Elle lie le petit ARN guide et exécute la répression ou le clivage', 'Elle exporte le pré-miARN', 'Elle synthétise l’ARN', 'Elle traduit l’ARNm'], 0, 'Argonaute est le cœur du complexe RISC.'],
            ['Quelle région d’un miARN est essentielle à la reconnaissance de la cible ?', ['La région seed (nucléotides 2 à 8)', 'Le nucléotide 22', 'La coiffe', 'La queue poly(A)'], 0, 'La seed s’apparie au 3’UTR de l’ARNm cible.'],
            ['Quelle est la différence principale entre siARN et miARN ?', ['Le siARN a une complémentarité parfaite et clive sa cible, le miARN une complémentarité partielle', 'Le miARN est toujours exogène', 'Le siARN est plus long de 200 nt', 'Il n’y en a aucune'], 0, 'Un siARN clive l’ARNm ; un miARN réprime surtout sa traduction et sa stabilité.'],
            ['Quelle équipe a découvert l’interférence par ARN chez C. elegans ?', ['Fire et Mello', 'Watson et Crick', 'Mullis et Sanger', 'Meselson et Stahl'], 0, 'Fire et Mello ont montré qu’un ARN double brin réduit au silence un gène (Nobel 2006).'],
            ['Que font les piARN ?', ['Ils protègent le génome de la lignée germinale contre les transposons', 'Ils forment les ribosomes', 'Ils éditent le génome', 'Ils transportent les acides aminés'], 0, 'Ils s’associent aux protéines PIWI pour réprimer les transposons.'],
            ['Quelle taille minimale a-t-on l’habitude de retenir pour un long ARN non codant ?', ['Plus de 20 nucléotides', 'Plus de 200 nucléotides', 'Plus de 20 kb', 'Plus de 2 Mb'], 1, 'Par convention, plus de 200 nt.'],
            ['Quel ARN non codant assure l’inactivation du chromosome X ?', ['XIST', 'let-7', 'ARNt', 'U1'], 0, 'XIST recouvre le X inactif.'],
            ['Quel rôle jouent les snoARN ?', ['Ils guident la méthylation 2’-O et la pseudouridylation des ARNr', 'Ils clivent l’ARNm', 'Ils forment le splicéosome', 'Ils lient la transferrine'], 0, 'Ces modifications ont lieu dans le nucléole, guidées par les snoARN.'],
            ['Dans le cas pratique, la mutation de la région d’appariement à la seed rend l’activité de la luciférase proche de 100. Qu’en déduit-on ?', ['L’effet de miR-X passe par ce site du 3’UTR', 'miR-X n’a aucun effet', 'La luciférase est dégradée', 'Le miARN agit sur l’ADN'], 0, 'Sans site fonctionnel, la répression disparaît : la cible est directe.'],
            ['Dans le cas pratique, de combien la luciférase est-elle réprimée avec le 3’UTR sauvage ?', ['30 %', '40 %', '70 %', '98 %'], 2, '100 − 30 = 70 : réduction de 70 %.'],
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
