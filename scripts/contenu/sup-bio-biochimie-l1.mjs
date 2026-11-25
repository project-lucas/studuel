// BIOCHIMIE STRUCTURALE ET MÉTABOLIQUE — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-biochimie`, classe « L1 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-biochimie',
  nom: 'Biochimie structurale et métabolique',

  titreMigration: 'BIOCHIMIE STRUCTURALE ET MÉTABOLIQUE L1 BIO — GLUCIDES, LIPIDES, PROTÉINES, ACIDES NUCLÉIQUES (4 chapitres)',

  motif: `Contenu de la matière bio-biochimie de la licence Sciences de la vie,
première année (classe « L1 bio »).

Quatre chapitres : les glucides, les lipides, les acides aminés et les protéines,
les acides nucléiques. Chaque chapitre : une leçon rédigée au niveau L1, terminée par
un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les glucides',
          axe: 'Biochimie structurale et métabolique — 1re année',
          lecon: {
            titre: 'Des oses aux polyosides : structure et fonctions des glucides',
            cours: `Les **glucides** (ou sucres) sont des molécules de formule brute souvent proche de Cn(H2O)n. Ils sont la première source d’énergie de la plupart des cellules, une forme de réserve (amidon, glycogène), un matériau de structure (cellulose, chitine) et des signaux de reconnaissance à la surface des cellules.

## Les oses
Un **ose** est un glucide simple, non hydrolysable. Il possède un groupe carbonyle et plusieurs groupes hydroxyle.
- **Aldose** : le carbonyle est un aldéhyde en bout de chaîne (glucose, galactose).
- **Cétose** : le carbonyle est une cétone (fructose).
- Selon le nombre de carbones : triose, tétrose, pentose (ribose), hexose (glucose, C6H12O6).

Les oses ont des **carbones asymétriques**, donc des stéréoisomères. La série **D** ou **L** est donnée par la configuration du carbone asymétrique le plus éloigné du carbonyle ; les oses naturels sont presque tous de série **D**. Le D-glucose possède 4 carbones asymétriques : 2⁴ = 16 stéréoisomères pour les aldohexoses.

## La cyclisation
En solution, un ose existe surtout sous forme **cyclique** : le carbonyle réagit avec un hydroxyle de la même molécule (hémiacétal). Le glucose forme un cycle à six atomes (**pyranose**), le fructose un cycle à cinq (**furanose**). Le carbone du carbonyle devient le **carbone anomérique**, qui donne deux **anomères**, α et β, interconvertis par mutarotation. Dans le D-glucose, l’anomère β a l’OH anomérique du côté « équatorial » et est un peu plus stable.

## Les diholosides
Deux oses liés par une **liaison osidique** (glycosidique), avec perte d’une molécule d’eau.
| Diholoside | Composition | Liaison | Pouvoir réducteur |
| Maltose | glucose + glucose | α(1→4) | Oui |
| Lactose | galactose + glucose | β(1→4) | Oui |
| Saccharose | glucose + fructose | α(1→β2) | Non |

Le **pouvoir réducteur** d’un glucide tient à un carbone anomérique libre (non engagé dans la liaison), qui peut s’ouvrir et réduire la liqueur de Fehling. Dans le saccharose, les deux carbones anomériques participent à la liaison : il n’est donc pas réducteur. Son hydrolyse libère un mélange de glucose et de fructose, réducteur (sucre inverti).

## Les polyosides
- **Amidon** (réserve végétale) : mélange d’**amylose** (chaîne linéaire de glucose liés en α(1→4)) et d’**amylopectine** (α(1→4) avec des ramifications α(1→6) environ tous les 24 à 30 résidus).
- **Glycogène** (réserve animale, foie et muscles) : structure proche de l’amylopectine mais plus ramifiée (une ramification α(1→6) tous les 8 à 12 résidus environ), ce qui libère rapidement du glucose.
- **Cellulose** (paroi végétale) : glucose liés en **β(1→4)**, chaînes parallèles associées par des liaisons hydrogène en fibrilles très résistantes. L’être humain n’a pas d’enzyme pour l’hydrolyser : c’est une fibre alimentaire.
- **Chitine** (paroi des champignons, exosquelette des arthropodes) : polymère de N-acétylglucosamine.

## Fonctions biologiques
Glucose : carburant de la cellule, dégradé par la glycolyse. Ribose et désoxyribose : constituants des acides nucléiques. Glycoprotéines et glycolipides : reconnaissance cellulaire, groupes sanguins ABO.

> Même glucose, deux liaisons différentes : α(1→4) donne l’amidon digérable, β(1→4) donne la cellulose indigeste pour l’humain.

!> L’erreur classique : croire que « tout sucre est réducteur » ou confondre amidon et cellulose. Le saccharose, glucide du quotidien, n’est pas réducteur, et la différence amidon-cellulose tient uniquement à la configuration α ou β de la liaison.

## Cas pratique
*Situation.* Un diholoside inconnu est hydrolysé par un acide : on obtient du glucose et du galactose en quantités égales. Le diholoside réduit la liqueur de Fehling.

*Analyse.* Le produit de départ est formé de glucose et de galactose : c’est donc le **lactose** (le maltose donnerait deux glucoses, le saccharose du glucose et du fructose). Le test de Fehling positif prouve qu’un carbone anomérique est libre, ce qui est cohérent : le lactose conserve un carbone anomérique libre sur le glucose.

*Conclusion.* Il s’agit du lactose, de liaison β(1→4), digéré par la lactase. Une carence en lactase provoque l’intolérance au lactose : le sucre non digéré fermente dans le côlon.`,
          },
          questions: [
            ['Quel ose est un cétose ?', ['Le glucose', 'Le galactose', 'Le fructose', 'Le ribose'], 2, 'Le fructose porte un groupe cétone ; le glucose et le galactose sont des aldoses.'],
            ['Combien de stéréoisomères possède un aldohexose (4 carbones asymétriques) ?', ['4', '8', '16', '32'], 2, '2 à la puissance 4 donne 16 stéréoisomères.'],
            ['Le cycle à six atomes du glucose est appelé…', ['Furanose', 'Pyranose', 'Pentose', 'Benzène'], 1, 'Le glucose forme un cycle pyranose, le fructose un cycle furanose.'],
            ['Quelle liaison relie les unités de glucose de l’amylose ?', ['β(1→4)', 'α(1→4)', 'α(1→6)', 'Peptidique'], 1, 'L’amylose est une chaîne linéaire de glucose en α(1→4).'],
            ['Quel diholoside n’est pas réducteur ?', ['Le maltose', 'Le lactose', 'Le saccharose', 'Aucun'], 2, 'Dans le saccharose, les deux carbones anomériques sont engagés dans la liaison.'],
            ['Quelle est la composition du lactose ?', ['Glucose + glucose', 'Galactose + glucose', 'Glucose + fructose', 'Galactose + fructose'], 1, 'Le lactose est un galactose lié en β(1→4) à un glucose.'],
            ['Quel polyoside est la réserve glucidique des cellules animales ?', ['L’amidon', 'La cellulose', 'Le glycogène', 'La chitine'], 2, 'Le glycogène est stocké dans le foie et les muscles.'],
            ['Pourquoi l’être humain ne digère-t-il pas la cellulose ?', ['Elle est composée de fructose', 'Il n’a pas d’enzyme capable d’hydrolyser les liaisons β(1→4)', 'Elle est insoluble dans l’acide', 'Elle contient des liaisons peptidiques'], 1, 'Nos enzymes digestives sont spécifiques des liaisons α ; la cellulose est une fibre.'],
            ['Le glycogène est plus ramifié que l’amylopectine.', ['Vrai', 'Faux'], 0, 'Il porte une ramification α(1→6) tous les 8 à 12 résidus environ, contre 24 à 30 pour l’amylopectine.'],
            ['Que désigne le carbone anomérique ?', ['Le carbone portant le groupe CH2OH', 'Le carbone du carbonyle devenu asymétrique lors de la cyclisation', 'Le dernier carbone de la chaîne', 'Un carbone porteur d’un phosphate'], 1, 'La cyclisation crée un nouveau centre asymétrique, source des anomères α et β.'],
            ['Quel glucide constitue l’exosquelette des arthropodes ?', ['La cellulose', 'La chitine', 'L’amidon', 'Le glycogène'], 1, 'La chitine est un polymère de N-acétylglucosamine.'],
            ['L’hydrolyse acide du saccharose libère…', ['Deux molécules de glucose', 'Un glucose et un fructose', 'Un glucose et un galactose', 'Deux molécules de fructose'], 1, 'On obtient un mélange équimolaire de glucose et de fructose, appelé sucre inverti.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les lipides',
          axe: 'Biochimie structurale et métabolique — 1re année',
          lecon: {
            titre: 'Réserve, membrane, signal : les familles de lipides',
            cours: `Les **lipides** forment un ensemble hétérogène défini par une propriété physique : ils sont **insolubles dans l’eau** et solubles dans les solvants organiques (éther, chloroforme). Ils jouent trois grands rôles : **réserve d’énergie**, **constituants des membranes** et **molécules de signalisation** (hormones stéroïdes, eicosanoïdes).

## Les acides gras
Un **acide gras** est une chaîne carbonée terminée par un groupe carboxyle COOH. La plupart ont un nombre pair de carbones (14 à 22 en général).
- **Saturé** : sans double liaison (acide palmitique 16:0, acide stéarique 18:0).
- **Insaturé** : une ou plusieurs doubles liaisons, presque toujours de configuration **cis**, ce qui coude la chaîne (acide oléique 18:1, acide linoléique 18:2, acide α-linolénique 18:3).

La notation 18:1 signifie 18 carbones et une double liaison. On repère aussi la position de la première double liaison à partir de l’extrémité méthyle : **oméga-6** (acide linoléique) et **oméga-3** (acide α-linolénique). Ces deux acides gras sont **essentiels** : l’être humain ne sait pas les synthétiser et doit les trouver dans l’alimentation.

Les chaînes saturées, droites, s’empilent bien : point de fusion élevé (graisses solides à température ambiante). Les chaînes insaturées coudées s’empilent mal : point de fusion bas (huiles liquides).

## Les triglycérides
Un **triglycéride** (triacylglycérol) est un **glycérol** dont les trois hydroxyles sont estérifiés par trois acides gras. C’est la forme de **réserve énergétique** des cellules adipeuses : lipides très concentrés (peu hydratés), contrairement au glycogène.

La **saponification** (hydrolyse alcaline d’un triglycéride par la soude ou la potasse) donne du glycérol et des **savons** (sels d’acides gras).

## Les lipides membranaires
- **Glycérophospholipides** : glycérol, deux acides gras, un phosphate lié à un groupement polaire (choline dans la phosphatidylcholine). Ils sont **amphiphiles** et forment les bicouches.
- **Sphingolipides** : construits sur la sphingosine (sphingomyéline, très présente dans la gaine de myéline).
- **Cholestérol** : stéroïde à quatre cycles, sans acide gras, intercalé entre les phospholipides des membranes animales.

## Les stéroïdes et autres lipides
Le **cholestérol** est le précurseur des **hormones stéroïdes** (cortisol, œstrogènes, testostérone), de la vitamine D et des **acides biliaires**. Les **vitamines A, D, E, K** sont liposolubles. Les **eicosanoïdes** (prostaglandines) dérivent de l’acide arachidonique (20:4).

## Le transport sanguin
Insolubles, les lipides circulent dans le sang dans des **lipoprotéines** : chylomicrons (lipides alimentaires), **VLDL**, **LDL** (apportent le cholestérol aux tissus) et **HDL** (le ramènent vers le foie). Un LDL-cholestérol élevé est un facteur de risque cardiovasculaire.

## Apport énergétique
Un gramme de lipides fournit environ **9 kcal** (38 kJ), contre environ **4 kcal** (17 kJ) pour un gramme de glucides ou de protéines.

> Un lipide se reconnaît à sa solubilité, pas à une structure unique : acide gras, triglycéride, phospholipide et stéroïde n’ont presque rien de commun, sinon leur hydrophobie.

!> L’erreur classique : classer le cholestérol parmi les triglycérides ou croire qu’il est toujours nocif. Il est indispensable (membranes, hormones) ; c’est son excès sanguin qui pose problème.

## Cas pratique
*Situation.* On compare deux réserves énergétiques de 10 g : l’une de triglycérides, l’autre de glucides (glycogène sec). Laquelle fournit le plus d’énergie, et de combien ?

*Analyse.* Triglycérides : 10 g × 9 kcal/g = **90 kcal**. Glucides : 10 g × 4 kcal/g = **40 kcal**. Le rapport est de 90 / 40 = 2,25.

*Conclusion.* À masse sèche égale, les lipides stockent un peu plus de deux fois plus d’énergie. Le glycogène étant stocké associé à de l’eau, l’avantage réel des lipides est encore plus grand : c’est pourquoi l’organisme stocke l’énergie à long terme dans le tissu adipeux.`,
          },
          questions: [
            ['Que signifie la notation 18:2 pour un acide gras ?', ['18 carbones et 2 doubles liaisons', '18 doubles liaisons et 2 carbones', '18 groupes COOH', '18 g pour 2 mL'], 0, 'Le premier nombre est le nombre de carbones, le second le nombre de doubles liaisons.'],
            ['Quel acide gras est essentiel pour l’être humain ?', ['L’acide palmitique', 'L’acide stéarique', 'L’acide linoléique', 'L’acide oléique'], 2, 'L’acide linoléique (oméga-6) ne peut pas être synthétisé par l’organisme.'],
            ['Pourquoi les huiles sont-elles liquides à température ambiante ?', ['Elles contiennent surtout des acides gras insaturés cis, aux chaînes coudées', 'Elles contiennent de l’eau', 'Elles sont constituées de glucides', 'Elles ne contiennent pas de glycérol'], 0, 'Les chaînes coudées s’empilent mal, ce qui abaisse le point de fusion.'],
            ['Un triglycéride est constitué de…', ['Un glycérol et trois acides gras', 'Trois glycérols et un acide gras', 'Un glycérol, deux acides gras et un phosphate', 'Quatre cycles carbonés'], 0, 'Les trois hydroxyles du glycérol sont estérifiés par trois acides gras.'],
            ['Quel lipide membranaire est un stéroïde ?', ['La phosphatidylcholine', 'La sphingomyéline', 'Le cholestérol', 'Le triglycéride'], 2, 'Le cholestérol possède un noyau de quatre cycles et pas d’acide gras.'],
            ['La saponification d’un triglycéride produit…', ['Des protéines et de l’eau', 'Du glycérol et des savons', 'Du glucose et du fructose', 'Du cholestérol'], 1, 'L’hydrolyse alcaline libère le glycérol et les sels d’acides gras.'],
            ['Quelle lipoprotéine ramène le cholestérol des tissus vers le foie ?', ['Le chylomicron', 'Le VLDL', 'Le LDL', 'Le HDL'], 3, 'Le HDL assure le transport inverse du cholestérol.'],
            ['Quel apport énergétique correspond à 1 g de lipides ?', ['Environ 4 kcal', 'Environ 7 kcal', 'Environ 9 kcal', 'Environ 20 kcal'], 2, 'Environ 9 kcal, soit 38 kJ ; glucides et protéines apportent environ 4 kcal par gramme.'],
            ['Le cholestérol est un précurseur des hormones stéroïdes.', ['Vrai', 'Faux'], 0, 'Cortisol, œstrogènes, testostérone et vitamine D en dérivent.'],
            ['Quel lipide est abondant dans la gaine de myéline ?', ['La sphingomyéline', 'Le triglycéride', 'Le glycogène', 'L’acide oléique libre'], 0, 'La sphingomyéline est un sphingolipide enrichi dans la myéline.'],
            ['Le glycérophospholipide est dit amphiphile parce qu’il possède…', ['Un seul acide gras', 'Une tête polaire et des chaînes hydrophobes', 'Une charge nulle', 'Une structure cyclique'], 1, 'La tête phosphatée aime l’eau, les deux chaînes d’acides gras s’en détournent.'],
            ['Quelles vitamines sont liposolubles ?', ['B et C', 'A, D, E et K', 'B1 et B12', 'C seulement'], 1, 'Les vitamines A, D, E et K se dissolvent dans les lipides.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les acides aminés et les protéines',
          axe: 'Biochimie structurale et métabolique — 1re année',
          lecon: {
            titre: 'De l’acide aminé à la protéine repliée',
            cours: `Les **protéines** sont les acteurs de presque toutes les fonctions cellulaires : catalyse (enzymes), structure (collagène), transport (hémoglobine), défense (anticorps), signalisation. Elles sont toutes construites avec les mêmes **20 acides aminés protéinogènes**.

## L’acide aminé
Un acide aminé possède, autour d’un **carbone α**, un groupe **amine** (NH2), un groupe **carboxyle** (COOH), un hydrogène et une **chaîne latérale R** qui le distingue des autres. Sauf la glycine (R = H), le carbone α est asymétrique : les acides aminés des protéines sont de série **L**.

En solution, l’acide aminé est un **zwitterion** (ion dipolaire : NH3+ et COO−). Sa charge dépend du pH. Le **point isoélectrique (pI)** est le pH où sa charge nette est nulle. Pour un acide aminé à deux groupes ionisables, pI = (pK1 + pK2) / 2.

Selon la chaîne latérale R, on distingue :
- **apolaires** (hydrophobes) : alanine, valine, leucine, isoleucine, phénylalanine… ;
- **polaires neutres** : sérine, thréonine, cystéine, asparagine, glutamine… ;
- **acides** (chargés − à pH 7) : aspartate, glutamate ;
- **basiques** (chargés + à pH 7) : lysine, arginine, histidine.

Neuf acides aminés sont **essentiels** pour l’adulte (valine, leucine, isoleucine, lysine, méthionine, phénylalanine, thréonine, tryptophane, histidine) : il faut les apporter par l’alimentation.

## La liaison peptidique
Elle unit le COOH d’un acide aminé au NH2 du suivant, avec **perte d’une molécule d’eau**. C’est une liaison **amide**, plane et rigide (caractère partiel de double liaison), de configuration trans. Un peptide de n acides aminés comporte **n − 1 liaisons peptidiques**. Par convention, on écrit la séquence de l’extrémité **N-terminale** (NH2 libre) vers l’extrémité **C-terminale** (COOH libre).

## Les quatre niveaux de structure
| Niveau | Contenu | Liaisons impliquées |
| Primaire | Séquence des acides aminés | Liaisons peptidiques |
| Secondaire | Hélice α, feuillet β | Liaisons hydrogène du squelette |
| Tertiaire | Repliement 3D d’une chaîne | Interactions hydrophobes, ioniques, hydrogène, ponts disulfure |
| Quaternaire | Association de plusieurs chaînes | Liaisons faibles, ponts disulfure |

L’**hélice α** compte environ 3,6 résidus par tour ; le **feuillet β** associe des brins côte à côte. Le **pont disulfure** (liaison covalente S-S) unit deux cystéines. L’**hémoglobine** est un exemple de structure quaternaire : quatre sous-unités (deux α, deux β).

La structure primaire détermine la structure tridimensionnelle (expériences d’Anfinsen) : un repliement correct est indispensable à la fonction. Une substitution unique, comme dans l’**hémoglobine S** de la drépanocytose (glutamate remplacé par une valine), suffit à modifier la fonction.

## Dénaturation
La chaleur, un pH extrême, des détergents ou des sels de métaux lourds **rompent les liaisons faibles** sans toucher à la structure primaire : la protéine perd sa conformation et sa fonction (l’albumine du blanc d’œuf coagule à la cuisson).

> La séquence écrit la forme, la forme porte la fonction.

!> L’erreur classique : croire que la dénaturation brise les liaisons peptidiques. Elle ne détruit que les structures secondaire, tertiaire et quaternaire ; la séquence reste intacte.

## Cas pratique
*Situation.* On synthétise le dipeptide Gly-Ala. Masses molaires : glycine 75 g/mol, alanine 89 g/mol, eau 18 g/mol. On cherche aussi le pI de la glycine (pK1 = 2,34 ; pK2 = 9,60).

*Analyse.* La formation de la liaison peptidique libère une molécule d’eau : M(Gly-Ala) = 75 + 89 − 18 = **146 g/mol**. Le dipeptide compte une seule liaison peptidique (n − 1 = 1). Pour la glycine, pI = (2,34 + 9,60) / 2 = **5,97**.

*Conclusion.* À pH 5,97 la glycine est globalement neutre ; à pH plus bas elle porte une charge nette positive, à pH plus haut une charge négative. En électrophorèse, elle ne migrerait pas à ce pH.`,
          },
          questions: [
            ['Quel acide aminé n’est pas chiral ?', ['L’alanine', 'La sérine', 'La glycine', 'La leucine'], 2, 'Sa chaîne latérale est un simple hydrogène : le carbone α n’est pas asymétrique.'],
            ['Combien de liaisons peptidiques contient un tripeptide ?', ['1', '2', '3', '4'], 1, 'Un peptide de n résidus contient n − 1 liaisons peptidiques.'],
            ['Que libère la formation d’une liaison peptidique ?', ['Du CO2', 'Une molécule d’eau', 'De l’ammoniac', 'Du dihydrogène'], 1, 'C’est une condensation entre un COOH et un NH2, avec perte d’eau.'],
            ['Quel acide aminé a une chaîne latérale chargée positivement à pH 7 ?', ['L’aspartate', 'Le glutamate', 'La lysine', 'La valine'], 2, 'La lysine, avec l’arginine et l’histidine, est basique.'],
            ['Quelle liaison relie deux cystéines dans une protéine ?', ['Une liaison hydrogène', 'Un pont disulfure', 'Une liaison ionique', 'Une liaison peptidique'], 1, 'Le pont disulfure S-S est une liaison covalente entre deux cystéines.'],
            ['Quel niveau de structure correspond à l’hélice α ?', ['Primaire', 'Secondaire', 'Tertiaire', 'Quaternaire'], 1, 'Hélice α et feuillet β sont des structures secondaires stabilisées par des liaisons hydrogène.'],
            ['Quelle est la structure quaternaire de l’hémoglobine ?', ['Une chaîne unique', 'Quatre sous-unités (deux α et deux β)', 'Deux sous-unités identiques', 'Huit sous-unités'], 1, 'L’hémoglobine adulte est un tétramère α2β2.'],
            ['Le pI d’un acide aminé à deux groupes ionisables vaut…', ['pK1 − pK2', 'pK1 × pK2', '(pK1 + pK2) / 2', 'pK1 + pK2'], 2, 'C’est la moyenne des deux pK encadrant la forme neutre.'],
            ['La dénaturation d’une protéine brise ses liaisons peptidiques.', ['Vrai', 'Faux'], 1, 'Elle rompt seulement les liaisons faibles : la structure primaire reste intacte.'],
            ['Quelle est la masse molaire du dipeptide Gly-Ala (Gly 75, Ala 89, eau 18) ?', ['164 g/mol', '146 g/mol', '182 g/mol', '89 g/mol'], 1, '75 + 89 − 18 = 146 g/mol.'],
            ['Quel acide aminé est essentiel chez l’adulte ?', ['La glycine', 'L’alanine', 'La lysine', 'La sérine'], 2, 'La lysine fait partie des neuf acides aminés essentiels.'],
            ['Dans la drépanocytose, quelle modification porte l’hémoglobine S ?', ['La perte d’une sous-unité', 'Le remplacement d’un glutamate par une valine dans la chaîne β', 'L’ajout d’un pont disulfure', 'La perte du fer'], 1, 'Une seule substitution d’acide aminé modifie la solubilité de l’hémoglobine désoxygénée.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les acides nucléiques',
          axe: 'Biochimie structurale et métabolique — 1re année',
          lecon: {
            titre: 'ADN et ARN : structure et propriétés',
            cours: `Les **acides nucléiques** stockent et transmettent l’information génétique : l’**ADN** (acide désoxyribonucléique) la conserve, les **ARN** (acides ribonucléiques) l’expriment. Ce sont des polymères de **nucléotides**.

## Le nucléotide
Un **nucléotide** est formé de trois éléments : une **base azotée**, un **pentose** et un **groupe phosphate**. Sans le phosphate, on parle de **nucléoside**.
- **Bases puriques** (deux cycles) : **adénine (A)** et **guanine (G)**.
- **Bases pyrimidiques** (un cycle) : **cytosine (C)**, **thymine (T)** et **uracile (U)**.
- Pentose : **désoxyribose** dans l’ADN, **ribose** dans l’ARN.

| Caractère | ADN | ARN |
| Sucre | Désoxyribose | Ribose |
| Bases | A, T, G, C | A, U, G, C |
| Structure | Double brin (double hélice) | Généralement simple brin |
| Rôle | Conservation de l’information | Messager, transport, structure, catalyse |

## Le brin polynucléotidique
Les nucléotides sont reliés par des **liaisons phosphodiester** : le phosphate en **5’** d’un nucléotide s’unit à l’hydroxyle en **3’** du précédent. Chaque brin est donc **orienté** : une extrémité **5’** (phosphate libre) et une extrémité **3’** (hydroxyle libre). On lit la séquence de 5’ vers 3’.

## La double hélice
Le modèle de **Watson et Crick (1953)**, appuyé sur la diffraction des rayons X de Rosalind Franklin et Maurice Wilkins, décrit l’ADN comme deux brins **antiparallèles** enroulés autour d’un axe commun.
- Les bases sont à l’intérieur, le squelette sucre-phosphate à l’extérieur.
- Les bases s’apparient par **liaisons hydrogène** : **A=T (2 liaisons)** et **G≡C (3 liaisons)**. Une purine s’apparie toujours avec une pyrimidine.
- Dans l’ADN de forme B, le plus courant : environ **10 paires de bases par tour**, un pas d’environ **3,4 nm**, soit **0,34 nm entre deux paires de bases**, diamètre d’environ 2 nm.

La **règle de Chargaff** découle de l’appariement : dans un ADN double brin, A = T et G = C. Un ADN riche en G≡C est plus stable : il faut plus de chaleur pour séparer ses brins (température de fusion plus élevée).

## Complémentarité et antiparallélisme
Le brin complémentaire de 5’-ATGCCG-3’ s’écrit 3’-TACGGC-5’, soit **5’-CGGCAT-3’** si on le lit de 5’ vers 3’.

## Les ARN
- **ARN messager (ARNm)** : copie d’un gène, porte l’information vers les ribosomes.
- **ARN de transfert (ARNt)** : apporte les acides aminés au ribosome ; repliement en forme de trèfle.
- **ARN ribosomique (ARNr)** : constituant principal des ribosomes, le plus abondant.
- D’autres ARN régulateurs ou catalytiques existent (ribozymes).

## Ordres de grandeur
Le génome humain haploïde compte environ **3,1 milliards de paires de bases**. Les nucléotides jouent d’autres rôles : l’**ATP** est un nucléotide, source d’énergie, et l’AMP cyclique est un messager intracellulaire.

> L’ADN conserve, l’ARN exprime : même alphabet à une lettre près (T devient U), mais structure et destin différents.

!> L’erreur classique : écrire le brin complémentaire sans tenir compte de l’antiparallélisme, ou apparier A avec G. L’adénine s’apparie avec la thymine (ou l’uracile dans l’ARN), la guanine avec la cytosine.

## Cas pratique
*Situation.* Un fragment d’ADN double brin contient 22 % d’adénine. On veut connaître la composition en bases et la longueur d’un fragment de 1 000 paires de bases.

*Analyse.* Règle de Chargaff : A = T = 22 %. Reste 100 − 44 = 56 % pour G et C, soit **G = C = 28 %**. Le taux de GC est de 56 %. La longueur : 1 000 × 0,34 nm = **340 nm**, soit 0,34 µm. Le fragment possède 1 000 / 10 = 100 tours d’hélice.

*Conclusion.* Avec 56 % de GC, cet ADN est assez stable : ses brins se séparent à une température plus élevée qu’un ADN pauvre en GC.`,
          },
          questions: [
            ['Quelle est la composition d’un nucléotide ?', ['Base azotée, pentose, phosphate', 'Base azotée et acide aminé', 'Pentose et acide gras', 'Glucose et phosphate'], 0, 'Sans le phosphate, on parle de nucléoside.'],
            ['Quelle base est présente dans l’ARN mais absente de l’ADN ?', ['La thymine', 'L’uracile', 'La guanine', 'L’adénine'], 1, 'L’uracile remplace la thymine dans l’ARN.'],
            ['Quelle base est une pyrimidine ?', ['L’adénine', 'La guanine', 'La cytosine', 'Aucune'], 2, 'Cytosine, thymine et uracile sont pyrimidiques ; adénine et guanine sont puriques.'],
            ['Combien de liaisons hydrogène relient G et C ?', ['1', '2', '3', '4'], 2, 'G≡C compte 3 liaisons hydrogène, A=T seulement 2.'],
            ['Quelle liaison relie deux nucléotides successifs d’un même brin ?', ['Une liaison hydrogène', 'Une liaison phosphodiester', 'Une liaison peptidique', 'Une liaison glycosidique'], 1, 'Le phosphate en 5’ s’unit à l’hydroxyle en 3’ du nucléotide précédent.'],
            ['Dans une double hélice, les deux brins sont…', ['Parallèles', 'Antiparallèles', 'Identiques', 'Sans orientation'], 1, 'L’un va de 5’ vers 3’, l’autre de 3’ vers 5’.'],
            ['Un ADN contient 30 % de thymine. Quel est son pourcentage de cytosine ?', ['20 %', '30 %', '40 %', '70 %'], 0, 'A = T = 30 %, il reste 40 % pour G + C, donc C = 20 %.'],
            ['Quel est le brin complémentaire de 5’-ATGC-3’, lu de 5’ vers 3’ ?', ['5’-TACG-3’', '5’-GCAT-3’', '5’-CGTA-3’', '5’-ATGC-3’'], 1, 'Le complémentaire est 3’-TACG-5’, soit 5’-GCAT-3’.'],
            ['La distance entre deux paires de bases successives de l’ADN-B est d’environ 0,34 nm.', ['Vrai', 'Faux'], 0, 'Avec 10 paires de bases par tour, le pas de l’hélice est de 3,4 nm.'],
            ['Quel ARN est le constituant principal des ribosomes ?', ['ARNm', 'ARNt', 'ARNr', 'ARN de transfert-messager'], 2, 'L’ARN ribosomique forme l’ossature et le centre catalytique des ribosomes.'],
            ['Quel ADN est le plus difficile à dénaturer par la chaleur ?', ['Celui qui est riche en A-T', 'Celui qui est riche en G-C', 'Celui qui est simple brin', 'Aucune différence'], 1, 'Les paires G≡C, à trois liaisons hydrogène, stabilisent la double hélice.'],
            ['Quelle équipe a proposé le modèle de la double hélice en 1953 ?', ['Mendel et Morgan', 'Watson et Crick', 'Meselson et Stahl', 'Jacob et Monod'], 1, 'Watson et Crick, en s’appuyant sur les clichés de diffraction de Rosalind Franklin.'],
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
