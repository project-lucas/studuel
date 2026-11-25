// BIOLOGIE ET PHYSIOLOGIE VÉGÉTALES — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-physiologie-vegetale`, classe « L3 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-physiologie-vegetale',
  nom: 'Biologie et physiologie végétales',

  titreMigration: 'BIOLOGIE ET PHYSIOLOGIE VÉGÉTALES L3 BIO — FLORAISON, STRESS, BIOTECHNOLOGIES (3 chapitres)',

  motif: `Contenu de la matière bio-physiologie-vegetale de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Trois chapitres : le développement et la floraison, les réponses au stress,
les biotechnologies végétales. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le développement et la floraison',
          axe: 'Biologie et physiologie végétales — 3e année',
          lecon: {
            titre: 'Passer du feuillage à la fleur : lumière, saison et gènes d’identité',
            cours: `Le développement d’une plante est **postembryonnaire** et **modulaire** : les méristèmes produisent en continu de nouveaux organes. Le passage à la floraison est une décision irréversible pour le méristème apical : il cesse de fabriquer des feuilles pour fabriquer des fleurs. Cette décision intègre la lumière, la température et l’âge de la plante.

## Percevoir la lumière : les photorécepteurs
- Les **phytochromes** existent sous deux formes interconvertibles : **Pr**, qui absorbe le rouge (environ 660 nm), et **Pfr**, forme active, qui absorbe le rouge lointain (environ 730 nm). Un éclair de rouge convertit Pr en Pfr ; un éclair de rouge lointain fait l’inverse. Dans l’obscurité, Pfr revient lentement vers Pr.
- Les **cryptochromes** et les **phototropines** perçoivent la lumière bleue (régulation de la floraison, phototropisme).
- La **photomorphogenèse** désigne l’ensemble des effets de la lumière sur la forme : à la lumière, l’hypocotyle reste court et les cotylédons s’ouvrent ; à l’obscurité, la plantule s’étiole (étiolement).

## Le photopériodisme
| Type de plante | Condition de floraison | Exemples |
| Jours courts (JC) | Nuit supérieure à une durée critique | Chrysanthème, soja, riz |
| Jours longs (JL) | Nuit inférieure à une durée critique | Épinard, blé de printemps, Arabidopsis |
| Indifférente | Floraison indépendante de la photopériode | Tomate, maïs de nombreuses variétés |

Ce qui compte est la durée de la **nuit continue**, non celle du jour : interrompre la nuit d’une plante de jours courts par un bref éclair de lumière rouge empêche la floraison, et cet effet est annulé par un éclair de rouge lointain appliqué juste après. La plante mesure donc la nuit par l’intermédiaire du phytochrome et d’une horloge circadienne.

## Le signal de floraison : le florigène
La photopériode est perçue par les **feuilles**, mais la fleur se forme à l’**apex** : un signal circule donc. Des greffes entre plantes induites et non induites l’ont montré. Ce signal, appelé historiquement **florigène**, est la protéine **FT** (Flowering Locus T) :
1. En jours longs chez Arabidopsis, la protéine **CONSTANS (CO)** n’est stable qu’en présence de lumière à une phase précise de l’horloge ; elle active l’expression du gène **FT** dans le phloème des feuilles.
2. La protéine FT est transportée par le **phloème** jusqu’au méristème apical.
3. Elle s’y associe au facteur de transcription **FD** et active des gènes d’identité du méristème floral comme **SOC1**, **LEAFY (LFY)** et **APETALA1 (AP1)**.

## Le froid : la vernalisation
Beaucoup d’espèces bisannuelles ou de céréales d’hiver ne fleurissent qu’après un **froid prolongé**. Chez Arabidopsis, le gène **FLC** réprime la floraison ; le froid prolongé le réduit au silence par une modification des histones (marque répressive H3K27me3, déposée par le complexe PRC2). Cette mémoire épigénétique persiste après le retour de la chaleur puis est effacée à la génération suivante.

## L’identité des organes floraux : le modèle ABC(E)
La fleur est organisée en quatre verticilles, de l’extérieur vers l’intérieur : sépales, pétales, étamines, carpelles. Le modèle ABC associe trois fonctions de gènes homéotiques (gènes MADS-box) :
- **A seule** : sépales ;
- **A + B** : pétales ;
- **B + C** : étamines ;
- **C seule** : carpelles.
Les fonctions A et C sont **antagonistes** : en l’absence de C, A s’étend à toute la fleur. Les gènes de type E (SEPALLATA) sont nécessaires à l’action des trois autres.

!> Le florigène n’est pas une hormone classique à effet généralisé : c’est une protéine produite dans la feuille et active dans l’apex. Une plante de jours courts ne mesure pas la durée du jour mais celle de la nuit ininterrompue.

## Cas pratique
*Situation.* Une plante de jours courts a une nuit critique de 9 h. On l’expose à quatre traitements : (1) 8 h de lumière, 16 h d’obscurité ; (2) 16 h de lumière, 8 h d’obscurité ; (3) comme (1), avec un éclair de rouge au milieu de la nuit ; (4) comme (3), mais l’éclair de rouge est suivi immédiatement d’un éclair de rouge lointain.

*Analyse.* (1) Nuit de 16 h supérieure à 9 h : floraison. (2) Nuit de 8 h inférieure à 9 h : pas de floraison. (3) L’éclair convertit Pr en Pfr et coupe la nuit en deux nuits de 8 h, chacune inférieure à la nuit critique : pas de floraison. (4) Le rouge lointain reconvertit Pfr en Pr : l’effet est annulé, la nuit est de nouveau perçue comme continue : floraison.

*Conclusion.* La floraison dépend de la durée de nuit continue, et c’est le phytochrome qui la mesure, comme le prouve la réversibilité rouge / rouge lointain.`,
          },
          questions: [
            ['Quelle famille de photorécepteurs perçoit le rouge et le rouge lointain ?', ['Les phytochromes', 'Les cryptochromes', 'Les phototropines', 'Les caroténoïdes'], 0, 'Les phytochromes alternent entre la forme Pr (rouge) et la forme Pfr (rouge lointain).'],
            ['Quelle forme du phytochrome est la forme active, majoritaire après un éclair de lumière rouge ?', ['Pr', 'Pfr', 'La chlorophylle b', 'Un complexe FT-FD'], 1, 'Le rouge convertit Pr en Pfr, qui est la forme biologiquement active.'],
            ['Une plante de jours courts fleurit lorsque…', ['Le jour dépasse une durée critique', 'La nuit dépasse une durée critique', 'La température dépasse 25 °C', 'Elle a subi un froid prolongé'], 1, 'Ce qui déclenche la floraison est une nuit supérieure à la nuit critique.'],
            ['Un éclair de lumière rouge au milieu de la nuit d’une plante de jours courts induite…', ['Provoque la floraison', 'Empêche la floraison', 'Accélère la germination', 'Est sans effet'], 1, 'Il interrompt la nuit, qui n’atteint plus la durée critique : la floraison est inhibée.'],
            ['Un éclair de rouge lointain appliqué juste après l’éclair de rouge de la nuit…', ['Renforce l’inhibition', 'Annule l’effet du rouge', 'Fait mourir la plante', 'Remplace la vernalisation'], 1, 'Il reconvertit Pfr en Pr : la réversibilité prouve l’intervention du phytochrome.'],
            ['Où le signal de floraison FT est-il produit puis où agit-il ?', ['Produit dans l’apex, agit dans les racines', 'Produit dans les feuilles, agit dans le méristème apical', 'Produit dans les racines, agit dans les feuilles', 'Produit et agit dans les feuilles'], 1, 'FT est synthétisé dans le phloème des feuilles et transporté jusqu’au méristème apical.'],
            ['Chez Arabidopsis en jours longs, quel rôle joue la protéine CONSTANS ?', ['Elle réprime FLC', 'Elle active l’expression de FT', 'Elle fabrique la chlorophylle', 'Elle transporte l’auxine'], 1, 'CO, stabilisée par la lumière, active le gène FT dans les feuilles.'],
            ['Une feuille d’une plante induite est greffée sur une plante non induite, qui se met à fleurir. Que conclut-on ?', ['La floraison est contrôlée par un signal transmissible', 'La floraison dépend uniquement de la température', 'Le phytochrome migre dans la sève brute', 'La greffe produit une mutation'], 0, 'Un signal produit par la feuille induite est transmis à la plante receveuse.'],
            ['Chez Arabidopsis, que provoque la vernalisation sur le gène FLC ?', ['Elle en augmente la transcription', 'Elle le réprime durablement par des marques épigénétiques', 'Elle le supprime de l’ADN', 'Elle le transforme en FT'], 1, 'Le froid prolongé réprime FLC par la marque H3K27me3 ; la floraison devient possible.'],
            ['Dans le modèle ABC, quel organe se forme là où s’expriment les fonctions B et C ?', ['Les sépales', 'Les pétales', 'Les étamines', 'Les carpelles'], 2, 'B + C donne les étamines ; A + B les pétales ; C seule les carpelles.'],
            ['Un mutant sans fonction B a une fleur dont les verticilles, de l’extérieur vers l’intérieur, sont…', ['Sépales, pétales, étamines, carpelles', 'Sépales, sépales, carpelles, carpelles', 'Pétales, pétales, étamines, étamines', 'Carpelles, étamines, pétales, sépales'], 1, 'Sans B, on obtient A seul (sépales) aux deux verticilles externes et C seul (carpelles) aux deux internes.'],
            ['Une plante de jours courts a une nuit critique de 9 h. Quelle photopériode induit sa floraison ?', ['15 h de jour, 9 h de nuit en continu', '16 h de jour, 8 h de nuit', '14 h de jour, 10 h de nuit', '15 h de jour avec 8 h de nuit puis un éclair rouge'], 2, 'Seule la nuit de 10 h dépasse la nuit critique de 9 h.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les réponses au stress',
          axe: 'Biologie et physiologie végétales — 3e année',
          lecon: {
            titre: 'Rester sur place et survivre : l’ajustement des plantes aux contraintes',
            cours: `Une plante ne peut pas fuir. Face à une contrainte, elle ajuste sa physiologie et son expression génique. On distingue les **stress abiotiques** (eau, sel, froid, chaleur, lumière excessive) et les **stress biotiques** (pathogènes, herbivores).

## Le stress hydrique et l’acide abscissique
La sécheresse fait monter la concentration d’**acide abscissique (ABA)**, synthétisé notamment dans les racines et les feuilles. Dans les cellules de garde, l’ABA déclenche une cascade : entrée de calcium, ouverture de canaux anioniques, sortie de K+ et d’anions, perte de turgescence et **fermeture des stomates**. La transpiration diminue, au prix d’une baisse d’entrée de CO2.

À plus long terme, la plante réalise un **ajustement osmotique** : accumulation de solutés compatibles (**proline**, glycine bétaïne, sucres) qui abaissent le potentiel hydrique cellulaire sans perturber le métabolisme, et de protéines protectrices de type **LEA**.

## Le stress salin
L’ion Na+ est toxique à forte concentration, et il concurrence K+. Les plantes limitent ses effets de trois façons :
- l’**exclusion** à l’entrée de la racine, par l’antiport Na+/H+ **SOS1** de la membrane plasmique (voie de signalisation SOS) ;
- la **séquestration dans la vacuole** par les antiports **NHX** ;
- le maintien d’un **rapport K+/Na+** élevé dans les tissus, bon indicateur de tolérance.
Les **halophytes** tolèrent des milieux très salés ; la plupart des cultures sont des **glycophytes**.

## Froid et chaleur
- **Froid** : une exposition à des températures basses non létales provoque l’**acclimatation**. Les facteurs de transcription **CBF/DREB1** activent des gènes COR, la composition des membranes évolue vers davantage d’acides gras insaturés (la fluidité est conservée), des solutés s’accumulent. Le gel lui-même est dangereux surtout par la déshydratation causée par la glace extracellulaire.
- **Chaleur** : des facteurs de choc thermique (HSF) activent les **protéines de choc thermique (HSP)**, chaperons qui évitent l’agrégation des protéines dénaturées.

## Les espèces réactives de l’oxygène (ERO)
Tous les stress augmentent la production d’ERO (peroxyde d’hydrogène, anion superoxyde). À faible dose, ce sont des **signaux** ; à forte dose, elles endommagent lipides, protéines et ADN. Les défenses enzymatiques sont la **superoxyde dismutase (SOD)**, la **catalase** et l’**ascorbate peroxydase**, associées à des antioxydants (ascorbate, glutathion).

## Les stress biotiques : une immunité à deux niveaux
1. **PTI** (immunité déclenchée par des motifs) : des récepteurs membranaires reconnaissent des motifs conservés des microbes (PAMP), par exemple **FLS2** qui reconnaît un peptide de la flagelline (flg22). Réponse : flux de calcium, explosion oxydative, renforcement de la paroi.
2. **ETI** (immunité déclenchée par des effecteurs) : des protéines intracellulaires de type **NLR**, codées par des gènes de résistance (R), reconnaissent des effecteurs du pathogène. Elle conduit souvent à la **réaction hypersensible**, mort cellulaire localisée qui bloque l’agent infectieux.
3. **Résistance systémique acquise (SAR)** : un signal médié par l’**acide salicylique** et la protéine **NPR1** prépare les tissus distants. La défense contre les herbivores et les nécrotrophes passe plutôt par le **jasmonate** et l’éthylène.

!> L’ABA n’est pas seulement « l’hormone qui dort » : en conditions de sécheresse, c’est le principal signal de fermeture des stomates. Et un rapport K+/Na+ bas, plus que la teneur en Na+ seule, signale une plante qui souffre du sel.

## Cas pratique
*Situation.* Deux lignées de blé poussent sur un sol salé. Lignée A : Na+ 40 µmol par gramme de matière sèche, K+ 200 ; lignée B : Na+ 160, K+ 80. Par ailleurs, un mutant incapable de synthétiser l’ABA flétrit très vite, même si le sol est humide.

*Analyse.* Rapport K+/Na+ : A = 200 / 40 = 5 ; B = 80 / 160 = 0,5. La lignée A maintient un rapport élevé, signe d’une meilleure exclusion ou séquestration du sodium : elle est plus tolérante. Pour le mutant, sans ABA les stomates restent ouverts et la transpiration n’est pas contrôlée : la plante perd plus d’eau qu’elle n’en absorbe. Un apport d’ABA exogène corrigerait le phénotype, ce qui confirme que l’hormone est en cause.

*Conclusion.* La tolérance au sel se lit dans le rapport K+/Na+ (ici dix fois plus favorable pour A) ; l’ABA est nécessaire au contrôle stomatique.`,
          },
          questions: [
            ['Quelle hormone déclenche la fermeture des stomates en cas de sécheresse ?', ['L’acide abscissique', 'L’auxine', 'La gibbérelline', 'La cytokinine'], 0, 'L’ABA provoque la sortie d’ions des cellules de garde, leur perte de turgescence et la fermeture.'],
            ['Que se passe-t-il dans les cellules de garde lors de la fermeture stomatique ?', ['Entrée massive de K+ et gonflement', 'Sortie de K+ et d’anions, perte de turgescence', 'Synthèse de chlorophylle', 'Division cellulaire'], 1, 'La sortie d’ions entraîne celle de l’eau : les cellules de garde deviennent flasques et les stomates se ferment.'],
            ['Quel soluté compatible s’accumule lors d’un ajustement osmotique ?', ['La proline', 'La chlorophylle', 'La cellulose', 'Le nitrate'], 0, 'La proline abaisse le potentiel hydrique cellulaire sans perturber les protéines.'],
            ['Quel transporteur exclut Na+ de la cellule racinaire ?', ['NHX', 'SOS1', 'FLS2', 'CBF'], 1, 'SOS1 est un antiport Na+/H+ de la membrane plasmique qui expulse le sodium.'],
            ['Quel est le rôle des antiports NHX ?', ['Séquestrer Na+ dans la vacuole', 'Fixer l’azote', 'Hydrolyser l’amidon', 'Percevoir la flagelline'], 0, 'Ils transfèrent Na+ du cytosol à la vacuole, ce qui le rend moins nuisible.'],
            ['Le rapport K+/Na+ d’une lignée vaut 0,5 contre 5 pour une autre, sur sol salé. Que conclure ?', ['La première est plus tolérante', 'La seconde est plus tolérante', 'Les deux le sont autant', 'Le rapport ne renseigne pas sur la tolérance'], 1, 'Un rapport élevé traduit une meilleure exclusion ou séquestration de Na+ et une meilleure tolérance.'],
            ['Quels gènes les facteurs CBF/DREB1 activent-ils lors de l’acclimatation au froid ?', ['Des gènes COR de tolérance', 'Des gènes de la photosynthèse', 'Des gènes de la floraison', 'Les gènes de résistance NLR'], 0, 'CBF/DREB1 activent les gènes COR, qui protègent la cellule du froid et du gel.'],
            ['À quoi servent les protéines HSP lors d’un coup de chaleur ?', ['À produire de la chaleur', 'À empêcher l’agrégation de protéines dénaturées', 'À ouvrir les stomates', 'À synthétiser l’ABA'], 1, 'Les HSP sont des chaperons qui protègent ou replient les protéines endommagées.'],
            ['Quelle enzyme dismute l’anion superoxyde en peroxyde d’hydrogène ?', ['La catalase', 'La superoxyde dismutase', 'La rubisco', 'L’ATP synthase'], 1, 'La SOD transforme O2 moins en H2O2, ensuite éliminé par la catalase ou l’ascorbate peroxydase.'],
            ['Qu’est-ce que FLS2 ?', ['Un récepteur membranaire reconnaissant la flagelline bactérienne', 'Un facteur de floraison', 'Un transporteur de sodium', 'Une enzyme antioxydante'], 0, 'FLS2 reconnaît le motif flg22 de la flagelline : c’est un récepteur de la PTI.'],
            ['La réaction hypersensible est…', ['Une mort cellulaire localisée qui bloque le pathogène', 'Une croissance accélérée des racines', 'Une fermeture des stomates par l’ABA', 'La production d’un fruit parthénocarpique'], 0, 'Elle est typique de l’ETI : les cellules infectées meurent et limitent la progression du pathogène.'],
            ['Un mutant incapable de synthétiser l’ABA flétrit sur sol humide. Quelle explication est la plus probable ?', ['Ses stomates restent ouverts et la transpiration n’est plus contrôlée', 'Ses racines n’absorbent plus de sels', 'Sa photosynthèse est trop efficace', 'Il produit trop de florigène'], 0, 'Sans ABA, la fermeture stomatique ne se fait pas : la perte d’eau dépasse l’absorption.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les biotechnologies végétales',
          axe: 'Biologie et physiologie végétales — 3e année',
          lecon: {
            titre: 'Cultiver des cellules, transférer des gènes : outils et usages',
            cours: `Les biotechnologies végétales exploitent deux propriétés : la **totipotence** des cellules végétales (une cellule différenciée peut régénérer une plante entière) et la capacité de **transférer des gènes** dans leur génome.

## La culture in vitro
- Un fragment de plante (explant) est cultivé de façon stérile sur un milieu défini : sels minéraux, sucre et **régulateurs de croissance**.
- **Skoog et Miller (1957)** ont montré, sur le tabac, que l’orientation du développement dépend du rapport **auxine/cytokinine** : rapport élevé, formation de racines ; rapport faible, formation de tiges feuillées ; rapport intermédiaire, prolifération d’un amas indifférencié, le **cal**.
- Applications : **micropropagation** (clonage de masse, plantes indemnes de virus à partir de méristèmes), **culture d’anthères ou de microspores** pour obtenir des **haploïdes doublés** (lignées parfaitement homozygotes en une génération), **culture de protoplastes** (cellules sans paroi, fusion possible).

## Transformer une plante
| Méthode | Principe | Remarque |
| Agrobacterium tumefaciens | La bactérie transfère dans la cellule un fragment de son plasmide Ti, l’ADN-T | Méthode la plus utilisée pour les dicotylédones ; adaptée aux monocotylédones |
| Biolistique | Microprojectiles d’or ou de tungstène enrobés d’ADN | Pas de limite d’espèce, insertions souvent multiples |
| Électroporation de protoplastes | Choc électrique perméabilisant la membrane | Demande une régénération depuis des protoplastes |

Dans la nature, l’ADN-T porte des gènes d’**oncogenèse** qui provoquent la tumeur du collet. On utilise des souches **désarmées** : ces gènes sont retirés et remplacés par le **gène d’intérêt** et un **gène de sélection** (par exemple la résistance à la kanamycine, gène nptII), qui permet de ne régénérer que les cellules transformées.

## Exemples de plantes transgéniques
- **Maïs Bt** : exprime une protéine Cry de la bactérie *Bacillus thuringiensis*, toxique pour certains insectes lépidoptères.
- **Tolérance à un herbicide** : par exemple gène bactérien d’une EPSP synthase insensible au glyphosate.
- **Riz doré** : biosynthèse de bêta-carotène dans l’endosperme, contre la carence en vitamine A.

## L’édition du génome
Avec **CRISPR-Cas9**, une nucléase guidée par un ARN coupe l’ADN à un site choisi ; la réparation par jonction d’extrémités non homologues produit de petites mutations (inactivation d’un gène), la réparation dirigée par une matrice permet des changements précis. On peut obtenir des plantes modifiées dont la construction CRISPR a été éliminée par croisement. En 2018, la Cour de justice de l’Union européenne a jugé que les organismes obtenus par les techniques récentes de mutagenèse relèvent de la directive sur les OGM.

!> Un OGM n’est pas toujours un « transgénique » : l’édition du génome peut modifier une plante sans y laisser de gène étranger, mais en droit européen elle reste soumise à la réglementation OGM depuis 2018. Les haploïdes doublés ne sont pas des OGM : c’est une technique de culture.

## Cas pratique
*Situation.* Des disques foliaires de tabac sont transformés par Agrobacterium (ADN-T avec le gène nptII), puis placés sur un milieu contenant de la kanamycine. Des plantes régénèrent. On autoféconde une plante T0 et l’on sème 300 graines de la génération T1 sur kanamycine : 222 sont résistantes, 78 sensibles.

*Analyse.* Une insertion unique à l’état hétérozygote donne, après autofécondation, 3 résistantes pour 1 sensible, soit 225 et 75 attendues sur 300. Test du khi-deux : (222 − 225)² / 225 + (78 − 75)² / 75 = 0,04 + 0,12 = 0,16. Avec 1 degré de liberté, le seuil à 5 % est 3,84 : 0,16 est inférieur, on ne rejette pas l’hypothèse du 3 : 1.

*Conclusion.* Les données sont compatibles avec un transgène inséré en un seul locus, transmis comme un gène mendélien dominant.`,
          },
          questions: [
            ['Que signifie la totipotence des cellules végétales ?', ['Une cellule différenciée peut régénérer une plante entière', 'Toutes les cellules sont identiques', 'Les cellules végétales ne se divisent pas', 'Seules les cellules du pollen sont fertiles'], 0, 'La totipotence est la base de la culture in vitro et de la régénération après transformation.'],
            ['Un milieu de culture à fort rapport auxine/cytokinine favorise…', ['La formation de tiges', 'La formation de racines', 'La mort des cellules', 'La fusion de protoplastes'], 1, 'Selon Skoog et Miller, un rapport élevé oriente vers la rhizogenèse, un rapport faible vers la caulogenèse.'],
            ['Un rapport auxine/cytokinine intermédiaire conduit à…', ['La formation d’un cal indifférencié', 'Des racines exclusivement', 'Des fleurs', 'L’arrêt de toute croissance'], 0, 'Un rapport intermédiaire entretient la prolifération de cellules indifférenciées (le cal).'],
            ['Quel intérêt présente la culture d’anthères pour la sélection ?', ['Obtenir des haploïdes doublés homozygotes en une génération', 'Fabriquer du pollen stérile', 'Ajouter des gènes de bactéries', 'Augmenter la photosynthèse'], 0, 'Le doublement des chromosomes d’un haploïde donne une lignée totalement homozygote.'],
            ['Qu’est-ce que l’ADN-T ?', ['Le fragment du plasmide Ti transféré dans la cellule végétale', 'Un ADN mitochondrial', 'L’ADN du chloroplaste', 'Un ARN de transfert'], 0, 'L’ADN-T est la partie du plasmide Ti d’Agrobacterium qui s’intègre au génome de l’hôte.'],
            ['Pourquoi utilise-t-on des souches d’Agrobacterium « désarmées » ?', ['Pour retirer les gènes oncogènes de l’ADN-T', 'Pour supprimer la bactérie du sol', 'Pour accélérer la tumeur', 'Pour inactiver la kanamycine'], 0, 'Les gènes d’oncogenèse sont remplacés par le gène d’intérêt : la plante transformée ne développe pas de tumeur.'],
            ['À quoi sert le gène de sélection nptII ?', ['À rendre les cellules transformées résistantes à la kanamycine', 'À produire une toxine insecticide', 'À fabriquer du bêta-carotène', 'À inactiver CRISPR'], 0, 'Seules les cellules transformées survivent sur le milieu contenant l’antibiotique.'],
            ['Quelle est la particularité de la biolistique ?', ['Elle projette de l’ADN sur des microparticules métalliques', 'Elle utilise un virus', 'Elle ne fonctionne que sur Arabidopsis', 'Elle exige un plasmide Ti'], 0, 'Des particules d’or ou de tungstène enrobées d’ADN sont propulsées dans les cellules.'],
            ['Quelle protéine rend le maïs Bt toxique pour certains insectes ?', ['Une protéine Cry de Bacillus thuringiensis', 'Une EPSP synthase', 'La rubisco', 'La flagelline'], 0, 'Les protéines Cry de Bacillus thuringiensis sont toxiques pour des larves de lépidoptères.'],
            ['Que cherche à corriger le riz doré ?', ['Une carence en vitamine A', 'Une carence en fer', 'Une sensibilité à la salinité', 'Une sensibilité aux virus'], 0, 'Il produit du bêta-carotène, précurseur de la vitamine A, dans le grain.'],
            ['Sur 300 plantules T1, on attend 225 résistantes et 75 sensibles. Quel rapport mendélien cela représente-t-il ?', ['1 : 1', '3 : 1', '9 : 3 : 3 : 1', '2 : 1'], 1, 'Un transgène unique hétérozygote, dominant, donne 3 résistantes pour 1 sensible en autofécondation.'],
            ['On observe 222 résistantes et 78 sensibles ; le khi-deux vaut 0,16, le seuil à 5 % pour 1 ddl est 3,84. Que conclure ?', ['On rejette le 3 : 1', 'On ne rejette pas le 3 : 1', 'Il y a deux insertions indépendantes', 'Le test est impossible'], 1, 'Le khi-deux est inférieur au seuil : l’écart n’est pas significatif, compatible avec une insertion unique.'],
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
