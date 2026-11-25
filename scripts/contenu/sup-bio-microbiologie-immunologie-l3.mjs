// MICROBIOLOGIE ET IMMUNOLOGIE — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-microbiologie-immunologie`, classe « L3 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-microbiologie-immunologie',
  nom: 'Microbiologie et immunologie',

  titreMigration: 'MICROBIOLOGIE ET IMMUNOLOGIE L3 BIO — IMMUNITÉ ADAPTATIVE, ANTICORPS, ANTIBIOTIQUES, HÔTE-PATHOGÈNE (4 chapitres)',

  motif: `Contenu de la matière bio-microbiologie-immunologie de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Quatre chapitres : l’immunité adaptative (lymphocytes B et T), les anticorps et la vaccination,
les antibiotiques et la résistance, les interactions hôte-pathogène. Chaque chapitre : une leçon
rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’immunité adaptative : lymphocytes B et T',
          axe: 'Microbiologie et immunologie — 3e année',
          lecon: {
            titre: 'Reconnaître avec précision et se souvenir : les lymphocytes B et T',
            cours: `L’**immunité adaptative** se distingue de l’immunité innée par trois propriétés : une **spécificité** fine pour un antigène, une **diversité** immense des récepteurs, et une **mémoire** qui rend la seconde rencontre plus rapide et plus forte. Elle repose sur les lymphocytes B (immunité humorale, anticorps) et T (immunité cellulaire).

## Les récepteurs : BCR et TCR
- Le **BCR** est une immunoglobuline membranaire qui reconnaît un antigène natif (protéine, glucide, lipide) en solution ou à la surface d’un pathogène.
- Le **TCR** (le plus souvent **αβ**) ne reconnaît qu’un **peptide présenté par une molécule du CMH** (complexe majeur d’histocompatibilité).

| Caractéristique | CMH de classe I | CMH de classe II |
| Cellules qui l’expriment | Toutes les cellules nucléées | Cellules présentatrices d’antigène (cellules dendritiques, macrophages, lymphocytes B) |
| Origine des peptides | Protéines cytosoliques (virus, protéines tumorales) | Protéines captées par endocytose |
| Longueur du peptide | 8 à 10 acides aminés | environ 13 à 25 acides aminés |
| Lymphocytes T qui reconnaissent | CD8 (cytotoxiques) | CD4 (auxiliaires) |

## Créer la diversité : la recombinaison V(D)J
Les gènes des chaînes des BCR et des TCR sont assemblés à partir de segments **V, (D) et J** par la recombinase **RAG1/RAG2**. La diversité provient de la **combinatoire** des segments, de l’association de deux chaînes (lourde et légère pour le BCR) et de la **diversité jonctionnelle** (addition ou perte de nucléotides aux jonctions, par la TdT). Un déficit en RAG empêche toute maturation lymphocytaire (immunodéficience combinée sévère).

## Éduquer les lymphocytes T dans le thymus
- **Sélection positive** : survivent les thymocytes dont le TCR reconnaît les molécules du CMH du soi (restriction par le CMH) ; elle détermine le choix CD4 ou CD8.
- **Sélection négative** : meurent les thymocytes dont le TCR reconnaît trop fortement des peptides du soi (présentés notamment grâce au facteur **AIRE**), ce qui établit la **tolérance centrale**.
Une partie des lymphocytes autoréactifs devient des **lymphocytes T régulateurs** (FOXP3).

## Activation et différenciation des lymphocytes T
Un lymphocyte T naïf exige **trois signaux** de la cellule dendritique : (1) le complexe peptide-CMH reconnu par le TCR, (2) la **costimulation** (CD28 avec B7), (3) des **cytokines** qui orientent la différenciation. Les lymphocytes T CD4 donnent :
- **Th1** (IFN-γ) : défense contre les pathogènes intracellulaires, activation des macrophages ;
- **Th2** (IL-4, IL-5, IL-13) : défense contre les helminthes, allergie ;
- **Th17** (IL-17) : défense contre les bactéries et champignons extracellulaires ;
- **Tfh** : aide aux lymphocytes B dans les centres germinatifs ;
- **Treg** (FOXP3) : suppression de la réponse.
Les lymphocytes T CD8 deviennent des **CTL**, qui tuent leur cible infectée par libération de **perforine** et de **granzymes** ou par la voie Fas.

## Les lymphocytes B
Un lymphocyte B activé par son antigène, avec l’aide d’un Tfh (réponse **T-dépendante**), forme un **centre germinatif** où se produisent l’**hypermutation somatique** des gènes V (maturation d’affinité, grâce à l’enzyme **AID**) et la **commutation de classe** (IgM vers IgG, IgA ou IgE). Les cellules obtenues deviennent des **plasmocytes** sécréteurs d’anticorps ou des **lymphocytes B mémoire**.

!> La diversité du BCR et du TCR se crée avant tout contact avec l’antigène : l’antigène ne « fabrique » pas le récepteur, il **sélectionne** les clones qui le portent déjà (théorie de la sélection clonale). L’hypermutation somatique, elle, n’existe que pour le BCR.

## Cas pratique
*Situation.* Pour une chaîne lourde d’immunoglobuline, on dispose de 40 segments V, 25 segments D et 6 segments J fonctionnels ; pour la chaîne légère kappa, de 40 segments V et 5 segments J. On cherche le nombre de combinaisons de récepteurs, sans diversité jonctionnelle.

*Analyse.* Chaîne lourde : 40 × 25 × 6 = 6 000. Chaîne légère : 40 × 5 = 200. Association des deux chaînes : 6 000 × 200 = 1 200 000, soit 1,2 million de récepteurs différents. La diversité jonctionnelle et l’hypermutation somatique multiplient ce nombre de plusieurs ordres de grandeur.

*Conclusion.* Quelques dizaines de segments géniques suffisent, par combinatoire, à produire plus d’un million de récepteurs différents avant même la rencontre avec l’antigène.`,
          },
          questions: [
            ['Quelle est la caractéristique propre à l’immunité adaptative ?', ['La mémoire immunologique', 'La phagocytose par les neutrophiles', 'La barrière cutanée', 'La sécrétion de lysozyme'], 0, 'Spécificité, diversité et mémoire distinguent l’immunité adaptative.'],
            ['Que reconnaît le TCR αβ ?', ['Un antigène natif en solution', 'Un peptide présenté par une molécule du CMH', 'Un lipopolysaccharide', 'Une toxine libre'], 1, 'Le TCR reconnaît un peptide associé au CMH (restriction par le CMH).'],
            ['Quels lymphocytes T reconnaissent les peptides présentés par le CMH de classe II ?', ['Les CD8', 'Les CD4', 'Les plasmocytes', 'Les cellules NK'], 1, 'Les CD4 sont restreints par le CMH II, les CD8 par le CMH I.'],
            ['Quelles cellules expriment le CMH de classe I ?', ['Seulement les lymphocytes B', 'Toutes les cellules nucléées', 'Seulement les macrophages', 'Seulement les globules rouges'], 1, 'Presque toutes les cellules nucléées, ce qui permet de signaler une infection intracellulaire.'],
            ['Quelle enzyme catalyse la recombinaison V(D)J ?', ['AID', 'RAG1/RAG2', 'La transcriptase inverse', 'La perforine'], 1, 'RAG1/RAG2 assemblent les segments V, D et J des gènes de récepteurs.'],
            ['Quel est le rôle de la sélection négative dans le thymus ?', ['Éliminer les thymocytes qui reconnaissent trop fortement le soi', 'Éliminer les thymocytes qui reconnaissent le CMH', 'Créer la diversité des récepteurs', 'Produire des anticorps'], 0, 'Elle établit la tolérance centrale en éliminant les clones autoréactifs.'],
            ['Quel est le deuxième signal d’activation d’un lymphocyte T naïf ?', ['La costimulation (CD28 avec B7)', 'La reconnaissance du CMH seul', 'La sécrétion d’IgG', 'La phagocytose'], 0, 'Sans costimulation, la reconnaissance du peptide seule conduit à l’anergie ou à la tolérance.'],
            ['Quelle sous-population de lymphocytes T CD4 active les macrophages contre les pathogènes intracellulaires, grâce à l’IFN-γ ?', ['Th1', 'Th2', 'Treg', 'Tfh'], 0, 'Les Th1 sécrètent l’IFN-γ, activateur des macrophages.'],
            ['Quel mécanisme les lymphocytes T CD8 cytotoxiques utilisent-ils pour tuer une cellule infectée ?', ['La libération de perforine et de granzymes', 'La sécrétion d’IgE', 'La production de lysozyme', 'La commutation de classe'], 0, 'La perforine perfore la membrane et les granzymes déclenchent l’apoptose.'],
            ['Où se produisent l’hypermutation somatique et la commutation de classe ?', ['Dans le thymus', 'Dans les centres germinatifs des organes lymphoïdes secondaires', 'Dans la moelle osseuse rouge uniquement', 'Dans le sang périphérique'], 1, 'Ces processus ont lieu dans les centres germinatifs, avec l’aide des Tfh.'],
            ['Combien de combinaisons obtient-on avec 40 V, 25 D et 6 J pour la chaîne lourde et 40 V et 5 J pour la chaîne légère ?', ['6 200', '1 200 000', '240 000', '30 000 000'], 1, '6 000 × 200 = 1 200 000.'],
            ['La théorie de la sélection clonale affirme que…', ['L’antigène modifie le récepteur d’un lymphocyte pour s’y adapter', 'L’antigène sélectionne et fait proliférer les clones dont le récepteur préexistant le reconnaît', 'Tous les lymphocytes sont identiques', 'Seuls les anticorps sont diversifiés'], 1, 'La diversité préexiste ; l’antigène sélectionne les clones adaptés.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les anticorps et la vaccination',
          axe: 'Microbiologie et immunologie — 3e année',
          lecon: {
            titre: 'Structure et fonction des anticorps, et principe de la protection vaccinale',
            cours: `Les **anticorps** (immunoglobulines, Ig) sont des glycoprotéines produites par les plasmocytes. Ils neutralisent les pathogènes ou les toxines et les désignent à d’autres effecteurs.

## Structure
Une IgG est formée de **deux chaînes lourdes** et de **deux chaînes légères** reliées par des ponts disulfure. Les domaines variables des deux chaînes forment le **site de liaison à l’antigène** (régions hypervariables, ou CDR) ; le fragment **Fab** porte le site de liaison, le fragment **Fc** porte les fonctions effectrices et se lie aux récepteurs Fc et au complément.

## Les cinq classes
| Classe | Particularité | Rôle principal |
| IgM | Pentamère à la sécrétion, première classe produite | Réponse primaire, activation du complément |
| IgG | Plus abondante dans le sang, traverse le placenta | Réponse secondaire, neutralisation, opsonisation, immunité du nouveau-né |
| IgA | Dimère sécrétoire | Immunité des muqueuses, lait maternel |
| IgE | Fixée sur les mastocytes | Défense antiparasitaire (helminthes), allergie |
| IgD | Récepteur de lymphocyte B naïf | Fonction sécrétée peu comprise |

## Les fonctions effectrices
- **Neutralisation** : l’anticorps bloque l’adhésion d’un virus ou l’action d’une toxine.
- **Opsonisation** : la fixation facilite la phagocytose, via les récepteurs Fc.
- **Activation du complément** (voie classique : IgM, IgG).
- **ADCC** (cytotoxicité cellulaire dépendante des anticorps) : les cellules NK reconnaissent par leur récepteur Fc une cellule recouverte d’IgG.

## Réponses primaire et secondaire
La **réponse primaire** (premier contact) apparaît après quelques jours, avec surtout des IgM, puis des IgG de faible affinité. La **réponse secondaire** (second contact) est plus rapide, plus intense et dominée par des **IgG de forte affinité**, grâce aux cellules mémoire.

## Les anticorps monoclonaux
Köhler et Milstein (1975) ont obtenu des **hybridomes** en fusionnant un lymphocyte B immunisé avec une cellule de myélome : chaque clone produit un anticorps unique. Utilisés en diagnostic (ELISA) et en thérapeutique (anticancéreux, maladies auto-immunes).

## Vaccination
Le vaccin induit une **mémoire** sans maladie. Les grandes familles :
- **vivants atténués** (rougeole, ROR, fièvre jaune) : réponse forte, contre-indiqués chez les immunodéprimés ;
- **inactivés** ou **sous-unités** (grippe, hépatite B) ;
- **conjugués** (pneumocoque, méningocoque) : un polyoside lié à une protéine pour recruter les lymphocytes T ;
- **à ARN messager** et **à vecteur viral** : codent un antigène produit par les cellules de l’hôte.
Un **adjuvant** (sel d’aluminium par exemple) renforce la réponse. Le rappel entretient la mémoire.

## Mesures épidémiologiques
- **Seuil d’immunité collective** = 1 − 1 / R0, où R0 est le nombre moyen de cas secondaires dans une population entièrement sensible.
- **Efficacité vaccinale** VE = (1 − risque chez les vaccinés / risque chez les non-vaccinés) × 100.

!> L’efficacité d’un vaccin lors d’un essai (VE) n’est pas la proportion de vaccinés qui ne tombent pas malades : c’est la réduction relative du risque par rapport au groupe non vacciné. Et un vaccin conjugué est utile précisément parce que les polyosides seuls sont des antigènes T-indépendants.

## Cas pratique
*Situation.* Essai : 20 000 personnes vaccinées, 10 cas ; 20 000 personnes ayant reçu un placebo, 100 cas. Par ailleurs, la rougeole a un R0 d’environ 15.

*Analyse.* Risque chez les vaccinés : 10 / 20 000 = 0,05 %. Risque chez les placebos : 100 / 20 000 = 0,5 %. Rapport : 0,1. VE = (1 − 0,1) × 100 = 90 %. Pour la rougeole, le seuil d’immunité collective est 1 − 1 / 15 = 0,933, soit environ 93 % de personnes immunisées. Comme aucun vaccin n’est efficace à 100 %, la couverture vaccinale doit être supérieure à ce seuil.

*Conclusion.* Le vaccin réduit le risque de 90 % ; pour une maladie très contagieuse comme la rougeole, il faut une couverture vaccinale très élevée pour bloquer la circulation du virus.`,
          },
          questions: [
            ['Combien de chaînes polypeptidiques possède une IgG monomérique ?', ['Deux', 'Quatre', 'Six', 'Dix'], 1, 'Deux chaînes lourdes et deux chaînes légères.'],
            ['Quel fragment d’une IgG porte le site de liaison à l’antigène ?', ['Le fragment Fc', 'Le fragment Fab', 'Le fragment constant seul', 'Le pont disulfure'], 1, 'Les domaines variables du fragment Fab forment le site de liaison.'],
            ['Quelle classe d’anticorps traverse le placenta ?', ['IgM', 'IgG', 'IgA', 'IgE'], 1, 'Les IgG maternelles protègent le nouveau-né par passage transplacentaire.'],
            ['Quelle classe est un pentamère et domine la réponse primaire ?', ['IgM', 'IgA', 'IgE', 'IgD'], 0, 'Les IgM sont produites en premier et activent efficacement le complément.'],
            ['Quelle classe est sécrétée sous forme de dimère à la surface des muqueuses ?', ['IgG', 'IgA', 'IgM', 'IgE'], 1, 'Les IgA sécrétoires protègent les muqueuses et sont présentes dans le lait.'],
            ['Quelle classe d’anticorps est liée aux mastocytes et aux allergies ?', ['IgE', 'IgG', 'IgM', 'IgA'], 0, 'Les IgE fixées aux mastocytes déclenchent la dégranulation et défendent contre les helminthes.'],
            ['Qu’est-ce que l’opsonisation ?', ['La fixation d’anticorps ou de complément sur un pathogène qui en facilite la phagocytose', 'La destruction de la membrane bactérienne par la perforine', 'La production d’IgE', 'La fusion de cellules'], 0, 'Les récepteurs Fc ou du complément des phagocytes reconnaissent les opsonines.'],
            ['Dans la réponse secondaire, par rapport à la réponse primaire, on observe…', ['Une réponse plus tardive et plus faible', 'Une réponse plus rapide, plus intense, avec des IgG de forte affinité', 'Uniquement des IgM', 'Aucune production d’anticorps'], 1, 'La mémoire accélère et amplifie la production d’IgG affinées.'],
            ['Comment obtient-on des anticorps monoclonaux selon Köhler et Milstein ?', ['Par fusion d’un lymphocyte B immunisé avec une cellule de myélome', 'En injectant l’antigène à un animal et en prélevant le sérum', 'Par PCR', 'Par fusion de deux plasmocytes de souris naïves'], 0, 'Les hybridomes sont immortels et sécrètent un anticorps unique.'],
            ['Pourquoi un vaccin conjugué (pneumocoque) est-il plus efficace chez le nourrisson qu’un polyoside seul ?', ['La protéine porteuse recrute l’aide des lymphocytes T', 'Il contient un virus vivant', 'Il contient plus d’adjuvant', 'Il est administré par voie orale'], 0, 'Le polyoside seul est T-indépendant et induit peu de mémoire chez le nourrisson ; la conjugaison rend la réponse T-dépendante.'],
            ['Le R0 de la rougeole est d’environ 15. Quel est le seuil d’immunité collective (1 − 1 / R0) ?', ['Environ 67 %', 'Environ 85 %', 'Environ 93 %', 'Environ 100 %'], 2, '1 − 1 / 15 = 0,933.'],
            ['Dans un essai, 10 cas parmi 20 000 vaccinés et 100 cas parmi 20 000 non vaccinés. Quelle est l’efficacité vaccinale ?', ['10 %', '50 %', '90 %', '99 %'], 2, 'VE = (1 − 10 / 100) × 100 = 90 %.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les antibiotiques et la résistance',
          axe: 'Microbiologie et immunologie — 3e année',
          lecon: {
            titre: 'Cibler la bactérie, contourner l’antibiotique : modes d’action et résistance',
            cours: `Un **antibiotique** est une substance qui inhibe la croissance (**bactériostatique**) ou tue (**bactéricide**) des bactéries, avec une **toxicité sélective** : sa cible n’existe pas, ou diffère, chez l’hôte.

## Cibles et familles
| Cible | Familles | Mécanisme |
| Paroi (peptidoglycane) | β-lactamines (pénicillines, céphalosporines, carbapénèmes) | Inhibent les protéines de liaison aux pénicillines (PLP) qui assemblent le peptidoglycane |
| Paroi | Glycopeptides (vancomycine) | Se lient au motif D-Ala-D-Ala des précurseurs |
| Ribosome 30S | Aminosides, tétracyclines | Erreurs de lecture, blocage de la fixation de l’ARNt |
| Ribosome 50S | Macrolides, chloramphénicol | Blocage de l’élongation |
| ADN | Quinolones | Inhibent l’ADN gyrase et la topo-isomérase IV |
| ARN polymérase | Rifampicine | Bloque la transcription |
| Folates | Sulfamides, triméthoprime | Bloquent deux étapes de la synthèse des folates |
| Membrane | Polymyxines | Désorganisent la membrane externe |

## Mesurer la sensibilité
- **CMI** (concentration minimale inhibitrice) : plus petite concentration qui empêche toute croissance visible après 18 à 24 h, déterminée par une série de dilutions en milieu liquide.
- **CMB** (concentration minimale bactéricide) : plus petite concentration qui tue au moins 99,9 % de l’inoculum.
- **Antibiogramme** par diffusion en gélose : le diamètre de la zone d’inhibition autour d’un disque est comparé à des seuils pour classer la souche **S** (sensible), **I** (sensible à forte exposition) ou **R** (résistante). Les seuils (concentrations critiques) sont fixés par des comités (EUCAST, CA-SFM).

## Mécanismes de résistance
1. **Inactivation enzymatique** : β-lactamases (hydrolysent le cycle β-lactame), dont les BLSE (spectre étendu) et les carbapénémases.
2. **Modification de la cible** : PLP2a codée par le gène **mecA** chez le SARM (staphylocoque doré résistant à la méticilline) ; modification de D-Ala-D-Ala en D-Ala-D-Lac (gène **vanA**) pour la vancomycine ; mutations de la gyrase pour les quinolones.
3. **Efflux actif** par des pompes membranaires.
4. **Diminution de la perméabilité** (perte de porines chez les bactéries à Gram négatif).

## Origine et diffusion de la résistance
Elle naît par **mutation** ou par **acquisition de gènes** par **transfert horizontal** : **conjugaison** (plasmides, transposons, intégrons), **transformation**, **transduction**. L’antibiotique exerce une **pression de sélection** qui fait proliférer les bactéries résistantes : l’usage excessif ou inadapté (en santé humaine, en élevage) accélère le phénomène. Une même bactérie peut cumuler plusieurs résistances (multirésistante, voire toto-résistante).

## Limiter la résistance
Prescrire seulement quand c’est nécessaire, choisir la molécule la plus étroite et la durée la plus courte efficaces, faire des associations lorsque c’est justifié, hygiène et vaccination, surveillance épidémiologique, développement de nouvelles molécules, de phages thérapeutiques.

!> Une bactérie ne devient pas résistante « parce qu’elle s’adapte au traitement » : la résistance préexiste dans une fraction de la population ou est acquise par transfert de gènes, et l’antibiotique sélectionne ensuite ces bactéries. Et les antibiotiques n’ont aucun effet sur les virus.

## Cas pratique
*Situation.* On inocule la même quantité de bactéries dans des tubes contenant un antibiotique à 0,5 ; 1 ; 2 ; 4 ; 8 et 16 mg/L. Après 24 h, les tubes à 0,5, 1 et 2 mg/L sont troubles, ceux à 4, 8 et 16 mg/L sont limpides. On repique 10 microlitres de chacun des tubes limpides sur gélose : on obtient des colonies pour 4 mg/L, aucune pour 8 et 16 mg/L. Pour cet exercice, on fixe des seuils fictifs : S si CMI ≤ 2 mg/L, R si CMI > 8 mg/L.

*Analyse.* La CMI est la plus petite concentration sans croissance visible : 4 mg/L. La CMB est la plus petite concentration sans colonie au repiquage : 8 mg/L. Le rapport CMB / CMI est de 2 : l’antibiotique est considéré comme bactéricide (rapport inférieur ou égal à 4). Avec une CMI de 4 mg/L, supérieure à 2 et non supérieure à 8, la souche est classée « I » (sensible à forte exposition).

*Conclusion.* CMI = 4 mg/L, CMB = 8 mg/L, souche de catégorie intermédiaire : la posologie doit être majorée si l’antibiotique est utilisé.`,
          },
          questions: [
            ['Quelle propriété est essentielle pour un antibiotique ?', ['Une toxicité sélective pour la bactérie', 'Une action sur toutes les cellules', 'Une action uniquement sur les virus', 'Une action uniquement sur les champignons'], 0, 'Sa cible doit être absente ou différente chez l’hôte.'],
            ['Quelle est la cible des β-lactamines ?', ['Le ribosome 30S', 'Les protéines de liaison aux pénicillines (PLP), qui synthétisent le peptidoglycane', 'L’ADN gyrase', 'L’ARN polymérase'], 1, 'Elles bloquent l’assemblage du peptidoglycane de la paroi.'],
            ['Quelle enzyme bactérienne est la cible des quinolones ?', ['L’ADN gyrase (topo-isomérase)', 'La β-lactamase', 'La transpeptidase', 'La catalase'], 0, 'Les quinolones inhibent l’ADN gyrase et la topo-isomérase IV, nécessaires à la réplication.'],
            ['Quel antibiotique inhibe l’ARN polymérase bactérienne ?', ['La rifampicine', 'La vancomycine', 'La gentamicine', 'Le triméthoprime'], 0, 'La rifampicine se lie à l’ARN polymérase et bloque la transcription.'],
            ['Qu’est-ce que la CMI ?', ['La plus petite concentration d’antibiotique qui empêche toute croissance visible', 'La concentration qui tue 99,9 % des bactéries', 'La dose maximale tolérée par le patient', 'Le diamètre d’une zone d’inhibition'], 0, 'La CMI se lit comme le premier tube limpide d’une gamme de dilutions.'],
            ['Quelle est la différence entre CMB et CMI ?', ['La CMB tue au moins 99,9 % de l’inoculum, la CMI empêche seulement la croissance', 'La CMB est toujours plus basse que la CMI', 'Elles sont toujours identiques', 'La CMB se mesure en millimètres'], 0, 'La CMB mesure l’effet bactéricide, la CMI l’effet bactériostatique minimal.'],
            ['Quel gène code la protéine PLP2a des staphylocoques dorés résistants à la méticilline ?', ['mecA', 'vanA', 'nptII', 'recA'], 0, 'mecA code une PLP de faible affinité pour les β-lactamines.'],
            ['Que modifie le gène vanA chez les entérocoques ?', ['Il remplace D-Ala-D-Ala par D-Ala-D-Lac, cible de la vancomycine', 'Il détruit le ribosome', 'Il dégrade les β-lactamines', 'Il bloque la gyrase'], 0, 'La vancomycine se lie beaucoup moins bien à D-Ala-D-Lac.'],
            ['Quel mécanisme de transfert horizontal utilise un pilus pour échanger un plasmide entre deux bactéries ?', ['La transformation', 'La conjugaison', 'La transduction', 'La fission binaire'], 1, 'La conjugaison est un transfert de plasmide par contact direct via un pilus sexuel.'],
            ['Pourquoi l’usage excessif d’antibiotiques accélère-t-il la résistance ?', ['Il exerce une pression de sélection en faveur des bactéries résistantes', 'Il crée des mutations dirigées vers la résistance', 'Il stimule la division bactérienne', 'Il détruit le microbiote sans effet sélectif'], 0, 'Les bactéries sensibles sont éliminées, les résistantes prolifèrent.'],
            ['Dans une gamme de dilutions, les tubes troubles sont à 0,5, 1 et 2 mg/L et les tubes limpides à 4, 8 et 16 mg/L. Que vaut la CMI ?', ['2 mg/L', '4 mg/L', '8 mg/L', '16 mg/L'], 1, 'La CMI est la plus petite concentration sans croissance : 4 mg/L.'],
            ['Avec une CMI de 4 mg/L, des seuils fictifs S ≤ 2 et R > 8 mg/L, la souche est…', ['Sensible', 'Intermédiaire (sensible à forte exposition)', 'Résistante', 'Impossible à classer'], 1, '4 est supérieur à 2 et inférieur ou égal à 8 : catégorie I.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les interactions hôte-pathogène',
          axe: 'Microbiologie et immunologie — 3e année',
          lecon: {
            titre: 'Infecter, échapper, persister : la rencontre entre l’hôte et le microbe',
            cours: `Une **infection** résulte d’une rencontre entre un microbe et un hôte. Elle peut rester **asymptomatique**, devenir une **maladie**, ou persister. Le **pouvoir pathogène** d’un microbe (capacité à causer une maladie) dépend de sa **virulence** et de l’état de l’hôte.

## Les facteurs de virulence
- **Adhésines et pili** : fixation aux cellules de l’hôte (étape préalable à la colonisation).
- **Invasines** : pénétration dans les cellules (*Listeria*, *Salmonella*, *Shigella*).
- **Capsule** : masque la bactérie aux phagocytes (pneumocoque, méningocoque).
- **Toxines** : les **exotoxines** sont des protéines sécrétées (toxine botulique, tétanique, diphtérique, cholérique) ; l’**endotoxine** est le **lipide A du LPS** des bactéries à Gram négatif, reconnu par le récepteur TLR4 des cellules immunitaires.
- **Systèmes de sécrétion**, par exemple de type III, qui injectent des effecteurs dans la cellule hôte.
- **Sidérophores** : captent le fer, nutriment limitant dans l’organisme.

## Les modes de vie des pathogènes
| Type | Particularité | Exemples |
| Extracellulaire | Se multiplie hors des cellules ; défense par anticorps, complément, phagocytose | Streptococcus pneumoniae |
| Intracellulaire facultatif | Survit dans le macrophage | Mycobacterium tuberculosis, Listeria |
| Intracellulaire obligatoire | Se multiplie seulement dans une cellule | Virus, Chlamydia, Plasmodium (stade hépatique) |

*M. tuberculosis* empêche la fusion du phagosome avec le lysosome dans le macrophage. Les **granulomes** tuberculeux, formés autour des macrophages infectés par des lymphocytes T, confinent l’infection ; la réponse Th1 (IFN-γ) est la clé de la défense.

## Échapper à l’immunité
- **Variation antigénique** : le trypanosome change sa glycoprotéine de surface (VSG), *Plasmodium falciparum* ses protéines PfEMP1 (famille var).
- **Dérive antigénique et cassure antigénique** du virus grippal : la **dérive** est faite de petites mutations (vaccin à adapter chaque année) ; la **cassure** est un réassortiment de segments génomiques entre virus de souches ou d’espèces différentes, à l’origine de pandémies.
- **Latence** : le virus herpès persiste dans les neurones sans expression productive.
- **Interférence avec le CMH** : certains virus réduisent l’expression du CMH de classe I.
- **Superantigènes** (toxine du choc toxique staphylococcique) : activation massive et non spécifique de lymphocytes T.

## Choc septique
Le LPS lié au TLR4 déclenche la libération de **TNF-α, IL-1 et IL-6** ; une production massive provoque vasodilatation, chute de la pression artérielle et défaillance d’organes : c’est le **choc septique**.

## Le microbiote
Le microbiote intestinal exerce une **résistance à la colonisation** (compétition pour les nutriments, production de substances antimicrobiennes) et éduque le système immunitaire. Sa perturbation (antibiotiques) favorise des infections opportunistes, comme celle à *Clostridioides difficile*.

## Établir la causalité
Les **postulats de Koch** exigent que l’agent soit retrouvé chez tous les malades, isolé en culture pure, reproduise la maladie chez un hôte sain, et soit réisolé. Les **postulats moléculaires de Falkow** relient une maladie à un gène : l’inactivation du gène diminue la virulence, et sa réintroduction (**complémentation**) la restaure.

!> Virulence et pouvoir pathogène ne sont pas synonymes : un microbe peut être très virulent mais peu pathogène chez un hôte immunisé. Et une cassure antigénique n’est pas une mutation ponctuelle : c’est un échange de segments entiers de génome.

## Cas pratique
*Situation.* On compare la dose létale 50 (DL50) chez la souris : souche sauvage, 10^3 bactéries ; mutant dont le gène d’un système de sécrétion de type III est supprimé, 10^6 bactéries ; mutant complémenté par une copie plasmidique du gène, 2 × 10^3 bactéries.

*Analyse.* Le rapport de DL50 mutant / sauvage est de 10^6 / 10^3 = 1 000, soit 3 log d’atténuation : le gène est un facteur de virulence. Le mutant complémenté retrouve une DL50 proche de celle de la souche sauvage (facteur 2) : la perte de virulence est bien due à l’absence du gène, et non à une mutation secondaire. Les postulats de Falkow sont respectés.

*Conclusion.* Le système de sécrétion de type III est un déterminant majeur de la virulence de cette bactérie.`,
          },
          questions: [
            ['Quel est le rôle des adhésines ?', ['Fixer le microbe aux cellules de l’hôte', 'Détruire les anticorps', 'Produire de l’énergie', 'Inactiver les antibiotiques'], 0, 'L’adhésion est l’étape préalable à la colonisation.'],
            ['Que fait la capsule d’un pneumocoque ?', ['Elle le protège de la phagocytose', 'Elle sécrète des toxines', 'Elle lui permet de fixer l’azote', 'Elle détruit le complément chez l’hôte seulement'], 0, 'La capsule masque les motifs reconnus par les phagocytes.'],
            ['Qu’est-ce que l’endotoxine des bactéries à Gram négatif ?', ['Le lipide A du LPS', 'Une protéine sécrétée', 'Un plasmide', 'La capsule'], 0, 'Le lipide A du LPS est reconnu par le TLR4 et déclenche l’inflammation.'],
            ['Quel récepteur reconnaît le LPS ?', ['TLR4', 'CD8', 'Le BCR', 'Le récepteur Fc'], 0, 'TLR4, associé à MD-2 et CD14, détecte le LPS.'],
            ['Quelle cytokine fait partie de celles qui provoquent le choc septique ?', ['TNF-α', 'IL-4', 'IFN-γ seul', 'IL-13'], 0, 'TNF-α, IL-1 et IL-6 déclenchent vasodilatation et défaillance d’organes lorsqu’elles sont produites massivement.'],
            ['Que fait Mycobacterium tuberculosis dans le macrophage ?', ['Il empêche la fusion du phagosome avec le lysosome', 'Il est détruit immédiatement', 'Il produit de l’insuline', 'Il fabrique des anticorps'], 0, 'Il bloque la maturation du phagosome et survit dans la cellule.'],
            ['Quelle réponse lymphocytaire est essentielle contre les bactéries intracellulaires comme la tuberculose ?', ['La réponse Th1 avec IFN-γ', 'La réponse Th2 avec IgE', 'Une réponse anticorps seule', 'Une réponse Treg seule'], 0, 'L’IFN-γ active les macrophages et permet le contrôle intracellulaire.'],
            ['Comment le trypanosome échappe-t-il aux anticorps ?', ['Par variation antigénique de sa glycoprotéine de surface (VSG)', 'En se cachant dans le noyau', 'En produisant des IgE', 'En fusionnant avec les lymphocytes'], 0, 'Il change périodiquement de VSG, ce qui rend les anticorps antérieurs inefficaces.'],
            ['Quelle est la différence entre dérive et cassure antigéniques du virus grippal ?', ['La dérive correspond à de petites mutations, la cassure à un réassortiment de segments du génome', 'La dérive est un réassortiment, la cassure une mutation ponctuelle', 'Elles sont identiques', 'La cassure n’existe que chez les bactéries'], 0, 'La cassure peut produire un virus nouveau auquel la population n’est pas immunisée, d’où des pandémies.'],
            ['Que désigne la résistance à la colonisation ?', ['La protection exercée par le microbiote contre l’installation de pathogènes', 'La résistance aux antibiotiques', 'La résistance des virus à la chaleur', 'L’immunité vaccinale'], 0, 'Compétition pour les nutriments et substances antimicrobiennes limitent l’installation de pathogènes.'],
            ['Que montre une DL50 de 10^3 pour la souche sauvage et de 10^6 pour un mutant ?', ['Le gène muté est un facteur de virulence (atténuation de 3 log)', 'Le mutant est plus virulent', 'Les deux souches ont la même virulence', 'Le gène est essentiel à la croissance in vitro'], 0, 'Il faut mille fois plus de bactéries mutantes pour obtenir le même effet létal.'],
            ['Pourquoi construit-on un mutant complémenté dans les postulats moléculaires de Falkow ?', ['Pour montrer que la perte de virulence est bien due au gène inactivé', 'Pour augmenter la résistance aux antibiotiques', 'Pour fabriquer un vaccin vivant', 'Pour supprimer le plasmide'], 0, 'La restauration de la virulence par réintroduction du gène prouve le lien de causalité.'],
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
