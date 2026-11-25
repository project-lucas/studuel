// BIOLOGIE DE LA CELLULE — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-cellulaire`, classe « L3 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-cellulaire',
  nom: 'Biologie de la cellule',

  titreMigration: 'BIOLOGIE DE LA CELLULE L3 BIO — CELLULES SOUCHES, CANCER, IMAGERIE (3 chapitres)',

  motif: `Contenu de la matière bio-cellulaire de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Trois chapitres : les cellules souches et la différenciation, la cellule cancéreuse,
les techniques d’imagerie cellulaire. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les cellules souches et la différenciation',
          axe: 'Biologie de la cellule — 3e année',
          lecon: {
            titre: 'Rester souche ou se spécialiser : le choix du destin cellulaire',
            cours: `Une **cellule souche** se définit par deux propriétés : l’**auto-renouvellement** (elle se divise en conservant son état) et la **potentialité de différenciation** (elle peut donner des cellules spécialisées). Le destin d’une cellule n’est pas inscrit dans une modification de l’ADN, mais dans un état **épigénétique** et un jeu de **facteurs de transcription** qui se maintiennent d’une division à l’autre.

## Les degrés de potentialité
| Type | Capacité | Exemples |
| Totipotente | Donne un organisme entier, annexes embryonnaires comprises | Zygote et premiers blastomères |
| Pluripotente | Donne tous les feuillets de l’embryon, pas les annexes | Cellules de la masse cellulaire interne du blastocyste (cellules ES), cellules iPS |
| Multipotente | Donne les types cellulaires d’une lignée | Cellules souches hématopoïétiques, mésenchymateuses |
| Unipotente | Donne un seul type cellulaire | Cellules souches de la spermatogenèse (spermatogonies) |

## Division asymétrique et niche
Une cellule souche adulte peut se diviser de façon **asymétrique** : une cellule fille reste souche, l’autre s’engage dans la différenciation. Une division **symétrique** donne deux cellules souches (expansion) ou deux cellules engagées (épuisement du stock). L’équilibre dépend de la **niche**, microenvironnement fait de cellules voisines, de matrice et de signaux. Dans la crypte intestinale, les cellules souches à **Lgr5** se maintiennent au fond de la crypte grâce à la voie **Wnt** sécrétée par les cellules de Paneth ; en remontant, les cellules quittent la zone riche en Wnt et se différencient.

## Les signaux qui orientent le destin
- **Gradients de morphogènes** : une même molécule induit des destins différents selon sa concentration (modèle du drapeau français de Wolpert).
- **Voie Notch** : signalisation par contact ; l’**inhibition latérale** fait qu’une cellule qui s’engage empêche ses voisines d’en faire autant, ce qui crée des motifs de cellules différentes.
- **Facteurs de transcription maîtres** : MyoD, exprimé dans des fibroblastes, suffit à les convertir en cellules musculaires.

## Reprogrammer une cellule
- **Gurdon (1962)** : le noyau d’une cellule intestinale de têtard de xénope, transplanté dans un ovocyte énucléé, peut donner un têtard : la différenciation est réversible, le génome reste complet.
- **Dolly (1996)** : transfert d’un noyau de cellule mammaire adulte dans un ovocyte énucléé de brebis.
- **iPS (Yamanaka, 2006 chez la souris, 2007 chez l’humain)** : quatre facteurs, **OCT4, SOX2, KLF4 et c-MYC**, reprogramment des fibroblastes en cellules pluripotentes induites. Gurdon et Yamanaka ont reçu le prix Nobel en 2012.

Les cellules iPS évitent le recours à l’embryon et permettent de produire des cellules du patient lui-même, mais elles posent des risques : instabilité génétique, et formation de **tératomes** si des cellules indifférenciées subsistent après greffe.

## Maintien de la pluripotence
Dans les cellules ES de souris, **OCT4, SOX2 et NANOG** forment un réseau qui s’auto-entretient et réprime les gènes de différenciation. Les promoteurs de ces derniers portent des marques dites bivalentes (H3K4me3 activatrice et H3K27me3 répressive), ce qui les garde prêts à s’activer. Les cellules ES de souris sont maintenues pluripotentes en culture par le facteur **LIF** ; son retrait lance la différenciation.

!> L’erreur classique : croire qu’une cellule différenciée a perdu des gènes. Les expériences de Gurdon et de Dolly montrent que le génome est conservé : ce sont l’expression et l’état de la chromatine qui changent.

## Cas pratique
*Situation.* On transduit des fibroblastes humains avec OCT4, SOX2, KLF4 et c-MYC. Après trois semaines apparaissent des colonies compactes exprimant NANOG et des marqueurs de pluripotence. Injectées sous la peau d’une souris immunodéficiente, elles forment une masse contenant du cartilage, de l’épithélium intestinal et du tissu nerveux.

*Analyse.* L’expression des marqueurs montre un état pluripotent. La masse (tératome) contient des dérivés des trois feuillets (mésoderme pour le cartilage, endoderme pour l’épithélium intestinal, ectoderme pour le tissu nerveux) : c’est le test fonctionnel de la pluripotence. L’utilisation d’une souris immunodéficiente évite le rejet de la greffe humaine.

*Conclusion.* Les fibroblastes ont été reprogrammés en cellules iPS. Le même résultat, tératome compris, rappelle le risque tumoral d’une greffe de cellules insuffisamment différenciées.`,
          },
          questions: [
            ['Quelle cellule est totipotente ?', ['Une cellule souche hématopoïétique', 'Le zygote', 'Une cellule iPS', 'Une cellule souche mésenchymateuse'], 1, 'Seul le zygote (et les tout premiers blastomères) peut donner l’organisme entier et les annexes.'],
            ['Quelle est la caractéristique d’une cellule pluripotente ?', ['Elle donne un seul type cellulaire', 'Elle donne tous les types de l’embryon mais pas les annexes', 'Elle ne se divise jamais', 'Elle donne seulement le sang'], 1, 'Pluripotente : tous les feuillets de l’embryon, sans les annexes embryonnaires.'],
            ['Quels sont les quatre facteurs de la reprogrammation de Yamanaka ?', ['OCT4, SOX2, KLF4, c-MYC', 'MyoD, Notch, Wnt, LIF', 'p53, Rb, Ras, Myc', 'NANOG, LIF, BMP, FGF'], 0, 'OCT4, SOX2, KLF4 et c-MYC suffisent à induire la pluripotence dans des fibroblastes.'],
            ['Que démontre l’expérience de Gurdon sur le xénope ?', ['Que la différenciation supprime des gènes', 'Que le noyau d’une cellule différenciée peut redonner un organisme entier', 'Que les cellules ES sont immortelles', 'Que Wnt induit la différenciation'], 1, 'Le noyau différencié, placé dans un ovocyte énucléé, a permis un développement complet : le génome est conservé.'],
            ['Dans une division asymétrique d’une cellule souche…', ['Les deux cellules filles restent souches', 'Une fille reste souche, l’autre s’engage dans la différenciation', 'Les deux filles meurent', 'Le nombre de chromosomes est divisé par deux'], 1, 'La division asymétrique maintient le stock de cellules souches tout en produisant des cellules engagées.'],
            ['Dans la crypte intestinale, les cellules souches Lgr5 se maintiennent grâce à…', ['La voie Wnt', 'L’insuline', 'La voie du TNF', 'Le LIF'], 0, 'Wnt, sécrété notamment par les cellules de Paneth, maintient l’état souche au fond de la crypte.'],
            ['L’inhibition latérale par la voie Notch a pour effet de…', ['Rendre toutes les cellules voisines identiques', 'Faire qu’une cellule qui s’engage empêche ses voisines de faire de même', 'Bloquer la division cellulaire', 'Provoquer l’apoptose'], 1, 'Elle crée des motifs de cellules différentes au sein d’un groupe équivalent.'],
            ['La conversion de fibroblastes en cellules musculaires par MyoD illustre…', ['Le rôle d’un facteur de transcription maître', 'Une mutation de l’ADN', 'La transcription inverse', 'La phagocytose'], 0, 'Un facteur de transcription maître suffit à imposer un programme d’expression propre à une lignée.'],
            ['Quel risque est propre à une greffe de cellules pluripotentes mal différenciées ?', ['La formation de tératomes', 'L’absence de division', 'La perte du génome mitochondrial', 'Une carence en LIF'], 0, 'Des cellules pluripotentes résiduelles peuvent former un tératome.'],
            ['Dans un test de tératome, la présence de cartilage, d’épithélium intestinal et de tissu nerveux montre que les cellules injectées donnent…', ['Un seul feuillet', 'Les trois feuillets embryonnaires', 'Seulement des annexes', 'Uniquement du mésoderme'], 1, 'Cartilage (mésoderme), épithélium intestinal (endoderme) et tissu nerveux (ectoderme) : trois feuillets.'],
            ['Pourquoi utilise-t-on une souris immunodéficiente pour un test de tératome avec des cellules humaines ?', ['Pour accélérer la division', 'Pour éviter le rejet immunitaire de la greffe', 'Pour bloquer l’angiogenèse', 'Pour supprimer les mitochondries'], 1, 'Sans système immunitaire fonctionnel, les cellules humaines greffées ne sont pas rejetées.'],
            ['Les cellules ES de souris restent indifférenciées en culture grâce au LIF. Que se passe-t-il si on le retire ?', ['Elles se différencient spontanément', 'Elles deviennent totipotentes', 'Elles se transforment toutes en neurones', 'Elles arrêtent définitivement leur cycle'], 0, 'Le retrait du LIF lève le maintien de la pluripotence et lance la différenciation vers divers types.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La cellule cancéreuse',
          axe: 'Biologie de la cellule — 3e année',
          lecon: {
            titre: 'Du déséquilibre prolifération-mort à la métastase',
            cours: `Un **cancer** résulte de l’accumulation, dans une cellule et sa descendance, d’altérations génétiques et épigénétiques qui lui font échapper aux contrôles de la prolifération, de la mort et de l’organisation tissulaire. C’est une maladie **clonale** et **multi-étapes** : plusieurs altérations successives sont nécessaires, ce qui explique l’augmentation de l’incidence avec l’âge.

## Deux familles de gènes
| Famille | Effet de l’altération | Type de mutation | Exemples |
| Proto-oncogènes (devenus oncogènes) | Gain de fonction : signal de prolifération permanent | Dominante (un seul allèle suffit) | Ras, c-Myc, HER2, BCR-ABL |
| Gènes suppresseurs de tumeur | Perte de fonction : le frein disparaît | Récessive au niveau cellulaire (les deux allèles) | p53, Rb, APC, BRCA1, BRCA2 |

Une mutation du codon 12 de Ras abolit l’activité GTPasique : Ras reste lié au GTP. La translocation **t(9;22)**, ou **chromosome de Philadelphie**, fusionne BCR et ABL ; la kinase BCR-ABL est active en permanence dans la leucémie myéloïde chronique, et l’**imatinib**, inhibiteur de cette kinase, en est le traitement ciblé.

## L’hypothèse de Knudson (deux coups)
Le **rétinoblastome**, tumeur de la rétine de l’enfant, résulte de l’inactivation des deux copies du gène **RB1**. Dans la forme **héréditaire**, l’enfant naît avec un premier allèle muté (premier coup germinal), un seul coup somatique suffit : tumeurs précoces, souvent bilatérales et multiples. Dans la forme **sporadique**, les deux coups sont somatiques : tumeur plus tardive, unilatérale. Dans la tumeur, on observe une **perte d’hétérozygotie** : l’allèle sain est perdu.

## Rb et p53, deux verrous
- **Rb** non phosphorylée lie le facteur **E2F** et bloque le passage G1 vers S ; la phosphorylation par les complexes cycline D-CDK4/6 libère E2F.
- **p53**, « gardienne du génome », est stabilisée après lésion de l’ADN (kinases ATM/Chk2), active la transcription de **p21** (arrêt du cycle), de gènes de réparation ou, si les dommages sont trop importants, de gènes pro-apoptotiques (Puma, Noxa). Elle est mutée dans environ la moitié des cancers humains. Son inhibiteur physiologique est **Mdm2**, qui l’adresse au protéasome.

## Les caractéristiques acquises (Hanahan et Weinberg)
- Signaux de prolifération entretenus et insensibilité aux signaux d’arrêt ;
- résistance à l’apoptose ;
- **potentiel de réplication illimité** : la **télomérase** (sous-unité catalytique hTERT) allonge les télomères et contourne la limite de Hayflick (environ 50 divisions pour des fibroblastes humains) ;
- **angiogenèse** soutenue par le facteur **VEGF** ;
- reprogrammation énergétique : **effet Warburg**, consommation élevée de glucose et production de lactate même en présence d’oxygène ;
- échappement au système immunitaire ;
- **invasion et métastase**.

## Invasion et métastase
Dans la **transition épithélio-mésenchymateuse**, la cellule perd l’**E-cadhérine** et ses jonctions, gagne en mobilité, dégrade la matrice par des **métalloprotéases**, franchit la lame basale, entre dans le sang ou la lymphe, puis colonise un organe à distance. Peu de cellules survivent à ce parcours : la métastase est un événement rare par cellule, mais la cause principale de mortalité.

!> L’erreur classique : dire qu’une seule mutation suffit à faire un cancer. Il faut plusieurs altérations successives, et un oncogène activé seul déclenche souvent apoptose ou sénescence.

## Cas pratique
*Situation.* Un enfant présente un rétinoblastome bilatéral. Son père a eu, enfant, une tumeur de la rétine. L’ADN sanguin de l’enfant montre une mutation de RB1 à l’état hétérozygote ; l’ADN de la tumeur montre la même mutation, sans allèle normal.

*Analyse.* La mutation est présente dans toutes les cellules (sang compris) : c’est un premier coup germinal, transmis par le père. Dans la tumeur, l’allèle sain a disparu : second coup somatique, par perte d’hétérozygotie. Deux coups sont nécessaires dans une même cellule, mais comme un premier coup est déjà présent partout, un seul coup suffit, d’où le caractère précoce et bilatéral.

*Conclusion.* C’est la forme héréditaire du rétinoblastome, qui illustre la nature récessive d’un gène suppresseur au niveau cellulaire et l’hypothèse de Knudson. Les apparentés peuvent bénéficier d’un test génétique.`,
          },
          questions: [
            ['Quel est l’effet d’une mutation oncogénique d’un proto-oncogène ?', ['Perte de fonction récessive', 'Gain de fonction dominant au niveau cellulaire', 'Disparition du gène', 'Inactivation de la télomérase'], 1, 'Un seul allèle muté suffit à produire un signal de prolifération permanent.'],
            ['Quelle famille comprend p53, Rb et APC ?', ['Les oncogènes', 'Les gènes suppresseurs de tumeur', 'Les gènes de ménage', 'Les gènes de la télomérase'], 1, 'Ce sont des freins de la prolifération dont la perte favorise le cancer.'],
            ['Le chromosome de Philadelphie correspond à…', ['t(14;18)', 't(9;22) avec fusion BCR-ABL', 'Une trisomie 21', 'Une délétion de RB1'], 1, 'La fusion BCR-ABL est une kinase constitutivement active dans la leucémie myéloïde chronique.'],
            ['Le traitement ciblé de la leucémie myéloïde chronique est…', ['L’imatinib', 'La cortisone', 'L’insuline', 'La pénicilline'], 0, 'L’imatinib inhibe la kinase BCR-ABL.'],
            ['Dans la forme héréditaire du rétinoblastome, que transmet le parent ?', ['Une mutation somatique tumorale', 'Un premier allèle RB1 muté (premier coup germinal)', 'Un oncogène viral', 'Un excès de télomérase'], 1, 'L’enfant naît avec un coup initial dans toutes ses cellules ; un seul coup somatique suffit ensuite.'],
            ['Que signifie la perte d’hétérozygotie dans une tumeur RB1 ?', ['Les deux allèles sont normaux', 'L’allèle sain a été perdu', 'Le gène a été dupliqué', 'La mutation est réparée'], 1, 'La cellule tumorale ne garde que l’allèle muté : le second coup.'],
            ['Quel complexe maintient E2F inactif ?', ['Rb non phosphorylée', 'p53 phosphorylée', 'Mdm2', 'La télomérase'], 0, 'Rb non phosphorylée lie E2F et bloque l’entrée en phase S.'],
            ['Quelle protéine déclenche l’arrêt du cycle en induisant p21 après lésion de l’ADN ?', ['p53', 'Ras', 'VEGF', 'E-cadhérine'], 0, 'p53 stabilisée active la transcription de p21, inhibiteur de CDK.'],
            ['Quel est le rôle de la télomérase dans une cellule tumorale ?', ['Elle dégrade l’ADN', 'Elle allonge les télomères et permet un nombre illimité de divisions', 'Elle phosphoryle Rb', 'Elle active Ras'], 1, 'Elle contourne la limite de Hayflick en compensant le raccourcissement des télomères.'],
            ['L’effet Warburg désigne…', ['Une forte consommation de glucose avec production de lactate même en présence d’oxygène', 'Une mort cellulaire par manque d’ATP', 'La fusion de mitochondries', 'Une baisse de la glycolyse'], 0, 'Les cellules tumorales privilégient la glycolyse aérobie.'],
            ['Quelle modification caractérise la transition épithélio-mésenchymateuse ?', ['Un gain d’E-cadhérine', 'Une perte d’E-cadhérine et un gain de mobilité', 'Un arrêt de la sécrétion de métalloprotéases', 'Une augmentation des jonctions serrées'], 1, 'La cellule perd ses jonctions et devient mobile et invasive.'],
            ['Une tumeur rétinienne apparaît à 5 ans, unilatérale, sans antécédent familial. Quelle forme est la plus probable ?', ['Héréditaire à deux coups germinaux', 'Sporadique, avec deux coups somatiques', 'Liée à un chromosome de Philadelphie', 'Due à un excès de LIF'], 1, 'Une tumeur unilatérale unique sans histoire familiale évoque deux coups somatiques indépendants.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les techniques d’imagerie cellulaire',
          axe: 'Biologie de la cellule — 3e année',
          lecon: {
            titre: 'Voir la cellule : de la lumière aux électrons',
            cours: `Aucune technique d’imagerie ne montre tout : chacune est un compromis entre **résolution** (plus petite distance séparant deux points distincts), **contraste**, **vitalité** de l’échantillon et **spécificité** moléculaire. Choisir la méthode, c’est choisir la question à laquelle on peut répondre.

## Les limites de la microscopie photonique
La résolution latérale est limitée par la diffraction (**critère d’Abbe**) :

d = λ / (2 × NA)

où λ est la longueur d’onde et NA l’ouverture numérique de l’objectif. Avec λ = 500 nm et NA = 1,4 (objectif à immersion d’huile), d ≈ 179 nm, soit environ 0,2 µm. Le **grossissement** total est le produit des grossissements de l’objectif et de l’oculaire (100 × 10 = 1 000), mais il n’améliore pas la résolution : au-delà de la limite, on agrandit une image floue.

## Fluorescence
Une molécule fluorescente absorbe à une longueur d’onde et émet à une longueur d’onde plus grande. Deux voies de marquage :
- **Immunofluorescence** : anticorps primaire spécifique, puis anticorps secondaire fluorescent ; cellules fixées et perméabilisées.
- **Protéines fluorescentes** : la **GFP**, issue de la méduse *Aequorea victoria* (prix Nobel de chimie 2008 : Shimomura, Chalfie, Tsien), est fusionnée à la protéine d’intérêt, ce qui permet de suivre sa localisation dans des **cellules vivantes**.

## Microscopies avancées
| Technique | Principe | Intérêt |
| Confocale | Un sténopé élimine la lumière hors plan focal | Coupes optiques, reconstruction 3D |
| TIRF | Onde évanescente éclairant les 100 premiers nm | Événements à la membrane plasmique |
| FRAP | Photoblanchiment d’une zone, suivi du retour de fluorescence | Mobilité d’une protéine |
| FRET | Transfert d’énergie entre deux fluorophores très proches (moins de 10 nm) | Interaction entre protéines |
| Super-résolution (STED, PALM, STORM) | Contournement de la limite de diffraction | Résolution de quelques dizaines de nm (prix Nobel 2014 : Betzig, Hell, Moerner) |

## Microscopie électronique
Les électrons ont une longueur d’onde bien plus courte que la lumière : la résolution atteint le nanomètre ou mieux.
- **MET (transmission)** : coupes ultrafines (environ 70 nm), contrastées par des métaux lourds ; structure interne des organites. Immunomarquage par des **billes d’or**.
- **MEB (balayage)** : image de la **surface**, relief des cellules.
- **Cryo-microscopie électronique** : échantillon congelé très rapidement en glace vitreuse, sans fixation ni coloration, pour déterminer la structure de complexes macromoléculaires (prix Nobel 2017 : Dubochet, Frank, Henderson).
Aucune cellule n’est vivante en microscopie électronique : l’échantillon est sous vide.

## Trier et quantifier : la cytométrie en flux
Les cellules, marquées par des anticorps fluorescents, passent une à une devant un laser : on mesure pour chacune la taille (diffusion avant), la complexité (diffusion latérale) et la fluorescence. Le **FACS** trie physiquement les sous-populations.

!> L’erreur classique : confondre grossissement et résolution. Un fort grossissement sans résolution suffisante ne révèle aucun détail nouveau.

## Cas pratique
*Situation.* Une protéine membranaire fusionnée à la GFP est observée en cellules vivantes. On photoblanchit un disque de la membrane. L’intensité moyenne de la zone vaut 100 avant le blanchiment, 10 juste après, et remonte à un plateau de 70.

*Analyse.* La fraction mobile se calcule par (plateau − intensité après) / (intensité avant − intensité après) = (70 − 10) / (100 − 10) = 60 / 90, soit environ 67 %. Le tiers restant, immobile, ne se renouvelle pas dans la durée de l’expérience.

*Conclusion.* Environ deux tiers des protéines diffusent librement dans la membrane, un tiers est retenu (ancrage au cytosquelette ou complexes). Un test avec un composé qui dépolymérise l’actine permettrait de savoir si la fraction immobile en dépend.`,
          },
          questions: [
            ['Quelle est la résolution théorique d’un objectif d’ouverture numérique 1,4 avec une lumière de 500 nm ?', ['Environ 18 nm', 'Environ 180 nm', 'Environ 1,8 µm', 'Environ 18 µm'], 1, 'd = 500 / (2 × 1,4) ≈ 179 nm.'],
            ['Quel est le grossissement total d’un objectif ×100 avec un oculaire ×10 ?', ['10', '110', '1 000', '10 000'], 2, 'Les grossissements se multiplient : 100 × 10 = 1 000.'],
            ['Quelle technique permet de suivre une protéine dans une cellule vivante ?', ['Une fusion à la GFP', 'Une coupe ultrafine en MET', 'La fixation au formol', 'L’immunofluorescence sur cellules fixées'], 0, 'La GFP fusionnée à la protéine d’intérêt est exprimée par la cellule vivante elle-même.'],
            ['La microscopie confocale se distingue par…', ['L’emploi d’électrons', 'Un sténopé qui élimine la lumière hors plan focal', 'Une congélation à très basse température', 'Un marquage à l’or colloïdal'], 1, 'Elle donne des coupes optiques et permet une reconstruction en trois dimensions.'],
            ['Quelle technique mesure la mobilité d’une protéine par retour de fluorescence après photoblanchiment ?', ['FRET', 'FRAP', 'MEB', 'FACS'], 1, 'Le FRAP (Fluorescence Recovery After Photobleaching) suit la diffusion de molécules dans la zone blanchie.'],
            ['Le FRET renseigne sur…', ['La taille de la cellule', 'La proximité (moins de 10 nm) de deux protéines marquées', 'La quantité d’ADN', 'Le pH du lysosome'], 1, 'Le transfert d’énergie n’a lieu que si donneur et accepteur sont très proches.'],
            ['Quelle microscopie observe la surface et le relief d’une cellule ?', ['MET', 'MEB', 'Confocale en transmission', 'Contraste de phase'], 1, 'La microscopie électronique à balayage forme une image de surface.'],
            ['Quelle technique permet de déterminer la structure de complexes macromoléculaires sans coloration, dans la glace vitreuse ?', ['La cryo-microscopie électronique', 'Le MEB', 'Le FRAP', 'La cytométrie en flux'], 0, 'La cryo-ME (prix Nobel 2017) conserve la structure native des complexes.'],
            ['Quelle limite s’applique à la microscopie électronique ?', ['Elle ne dépasse pas 200 nm de résolution', 'Les échantillons ne sont pas vivants', 'Elle exige la GFP', 'Elle ne permet pas de voir d’organites'], 1, 'L’observation se fait sous vide, sur des échantillons fixés ou congelés.'],
            ['La cytométrie en flux permet de…', ['Mesurer, cellule par cellule, la taille et la fluorescence', 'Observer la structure atomique d’un ribosome', 'Voir le relief d’une surface', 'Mesurer le potentiel de membrane'], 0, 'Les cellules défilent une à une devant le laser ; le FACS peut ensuite les trier.'],
            ['Dans le cas pratique FRAP : avant 100, après blanchiment 10, plateau 70. Quelle est la fraction mobile ?', ['30 %', '67 %', '70 %', '90 %'], 1, '(70 − 10) / (100 − 10) = 60 / 90 ≈ 67 %.'],
            ['Pourquoi augmenter le grossissement d’un microscope photonique ne permet-il pas de voir un objet de 50 nm ?', ['Parce que la lumière est trop intense', 'Parce que la diffraction limite la résolution à environ 200 nm', 'Parce que les cellules sont trop épaisses', 'Parce que l’oculaire est inadapté'], 1, 'La résolution dépend de la longueur d’onde et de l’ouverture numérique, pas du grossissement.'],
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
