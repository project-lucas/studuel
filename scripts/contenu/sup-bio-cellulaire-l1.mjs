// BIOLOGIE DE LA CELLULE — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-cellulaire`, classe « L1 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-cellulaire',
  nom: 'Biologie de la cellule',

  titreMigration: 'BIOLOGIE DE LA CELLULE L1 BIO — COMPARTIMENTS, MEMBRANE, CYTOSQUELETTE, CYCLE CELLULAIRE (4 chapitres)',

  motif: `Contenu de la matière bio-cellulaire de la licence Sciences de la vie,
première année (classe « L1 bio »).

Quatre chapitres : la cellule eucaryote et ses compartiments, la membrane plasmique
et les échanges, le cytosquelette, le cycle cellulaire et la mitose. Chaque chapitre :
une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La cellule eucaryote et ses compartiments',
          axe: 'Biologie de la cellule — 1re année',
          lecon: {
            titre: 'Une cellule, des compartiments : le plan d’organisation eucaryote',
            cours: `La **théorie cellulaire** (Schleiden, Schwann, puis Virchow) tient en trois idées : tout être vivant est fait d’une ou de plusieurs cellules, la cellule est l’unité structurale et fonctionnelle du vivant, et toute cellule provient d’une cellule préexistante. Parmi les cellules, on distingue deux grands plans d’organisation : **procaryote** (bactéries, archées) et **eucaryote** (animaux, végétaux, champignons, protistes).

## Procaryote et eucaryote
| Caractère | Procaryote | Eucaryote |
| Taille courante | 1 à 10 µm | 10 à 100 µm |
| ADN | Chromosome circulaire dans le nucléoïde, sans enveloppe | Chromosomes linéaires dans un noyau délimité par une enveloppe |
| Organites membranaires | Absents | Nombreux (RE, Golgi, mitochondries…) |
| Ribosomes | 70S | 80S (cytosoliques) |

La **compartimentation** est la grande innovation eucaryote : chaque compartiment réunit des enzymes et des conditions chimiques propres (pH, ions), ce qui permet à des réactions incompatibles de coexister dans une même cellule.

## Le noyau
Il est limité par une **enveloppe nucléaire** à deux membranes, percée de **pores nucléaires** qui contrôlent le passage des ARN et des protéines. Il contient la **chromatine** (ADN associé aux histones) et le **nucléole**, site de synthèse des ARN ribosomiques et d’assemblage des sous-unités ribosomiques. La membrane externe est en continuité avec le réticulum endoplasmique.

## Le système endomembranaire
- **Réticulum endoplasmique rugueux (RER)** : couvert de ribosomes, il synthétise les protéines destinées à la sécrétion, à la membrane ou aux lysosomes, et amorce leur glycosylation.
- **Réticulum endoplasmique lisse (REL)** : synthèse des lipides, détoxication, stockage du calcium (réticulum sarcoplasmique du muscle).
- **Appareil de Golgi** : empilement de saccules polarisés (face cis côté RE, face trans côté sécrétion). Il modifie, trie et expédie les protéines et les lipides.
- **Lysosomes** : vésicules à pH acide (environ 4,5 à 5) contenant des **hydrolases acides** ; ils digèrent les molécules captées par endocytose et les organites usagés (autophagie).
- **Peroxysomes** : renferment des oxydases qui produisent du peroxyde d’hydrogène H2O2, décomposé par la **catalase** ; ils participent à l’oxydation de certains acides gras.

## Les organites énergétiques
La **mitochondrie** possède une **double membrane** : la membrane interne forme des **crêtes** qui augmentent la surface où fonctionne la chaîne respiratoire ; la **matrice** contient l’ADN mitochondrial circulaire, des ribosomes de type procaryote et les enzymes du cycle de Krebs. Elle produit l’essentiel de l’ATP en aérobiose. Le **chloroplaste** (cellule végétale) assure la photosynthèse et possède aussi un ADN propre.

La **théorie endosymbiotique** (Lynn Margulis, 1967) explique ces organites : ils descendent de bactéries phagocytées par une cellule ancestrale. Arguments : double membrane, ADN circulaire, ribosomes proches de ceux des bactéries, division par scissiparité.

## Ribosomes et cytosol
Le **cytosol** est la phase aqueuse où se déroulent la glycolyse et une grande partie de la synthèse protéique. Les ribosomes eucaryotes (80S) comptent une grande sous-unité 60S et une petite 40S. Libres, ils fabriquent les protéines cytosoliques ; fixés au RE, les protéines sécrétées.

## Observer la cellule
Le microscope optique a une résolution d’environ **0,2 µm** : il montre le noyau et les grands organites. Le microscope électronique, dont la résolution se compte en nanomètres, révèle les membranes, les ribosomes et les crêtes mitochondriales.

> Une cellule ne se réduit pas à une liste d’organites : c’est un réseau de compartiments reliés par des vésicules qui bourgeonnent et fusionnent.

!> L’erreur classique : dire que les ribosomes sont des organites à membrane, ou que les procaryotes n’ont « pas d’ADN ». Les ribosomes n’ont pas de membrane et les procaryotes ont bien un ADN, simplement non enfermé dans un noyau.

## Cas pratique
*Situation.* Une cellule acineuse du pancréas exocrine sécrète en grande quantité une enzyme digestive, l’amylase. On marque brièvement des acides aminés radioactifs, puis on suit le marquage au cours du temps (expérience de Palade).

*Analyse.* Le marquage apparaît d’abord dans le **RER**, lieu de synthèse de la chaîne polypeptidique entrant dans la lumière du réticulum. Il passe ensuite dans les **saccules du Golgi**, où la protéine est modifiée et triée, puis dans des **vésicules de sécrétion** qui s’accumulent près de la membrane.

*Conclusion.* La voie de sécrétion suit l’ordre RER, Golgi, vésicules de sécrétion, **exocytose** vers l’extérieur de la cellule. Cela explique que ces cellules soient riches en RER et en Golgi développés.`,
          },
          questions: [
            ['Quel organite est le site principal de production d’ATP en aérobiose ?', ['Le lysosome', 'La mitochondrie', 'L’appareil de Golgi', 'Le peroxysome'], 1, 'La chaîne respiratoire de la membrane interne mitochondriale produit l’essentiel de l’ATP.'],
            ['Quelle est la taille courante d’une cellule procaryote ?', ['1 à 10 µm', '10 à 100 µm', '0,1 à 1 nm', '1 à 10 mm'], 0, 'Les bactéries mesurent le plus souvent quelques micromètres, contre 10 à 100 µm pour les eucaryotes.'],
            ['Les ribosomes cytosoliques eucaryotes sont de type…', ['70S', '80S', '50S', '30S'], 1, 'Ils comptent une sous-unité 60S et une sous-unité 40S, soit un ribosome 80S.'],
            ['Quelle enzyme décompose le peroxyde d’hydrogène dans le peroxysome ?', ['La catalase', 'L’amylase', 'L’ATP synthase', 'La lipase'], 0, 'La catalase transforme H2O2 en eau et dioxygène.'],
            ['Le pH interne d’un lysosome est…', ['Basique, autour de 9', 'Neutre, autour de 7', 'Acide, autour de 4,5 à 5', 'Identique à celui de la matrice mitochondriale'], 2, 'Les hydrolases lysosomales sont actives en milieu acide.'],
            ['Dans la voie de sécrétion, quel est l’ordre correct ?', ['Golgi, RER, exocytose', 'RER, Golgi, vésicules de sécrétion, exocytose', 'Lysosome, Golgi, RER', 'Noyau, lysosome, membrane'], 1, 'La protéine naît dans le RER, mûrit dans le Golgi, puis est exportée par exocytose.'],
            ['La théorie endosymbiotique s’appuie notamment sur le fait que les mitochondries…', ['Sont dépourvues de membrane', 'Possèdent un ADN circulaire et des ribosomes proches de ceux des bactéries', 'Sont plus grandes que le noyau', 'Contiennent des hydrolases acides'], 1, 'Ces caractères rapprochent la mitochondrie d’une bactérie ancestrale.'],
            ['Le nucléole est le site de…', ['La synthèse des lipides', 'La digestion intracellulaire', 'La synthèse des ARN ribosomiques et l’assemblage des sous-unités de ribosomes', 'La production d’ATP'], 2, 'Le nucléole est une région du noyau consacrée à la biogenèse des ribosomes.'],
            ['L’enveloppe nucléaire est constituée de deux membranes.', ['Vrai', 'Faux'], 0, 'Elle comprend une membrane externe, continue avec le RE, et une membrane interne, percées de pores nucléaires.'],
            ['Quel organite est riche en hydrolases acides destinées à la digestion intracellulaire ?', ['Le réticulum endoplasmique lisse', 'Le lysosome', 'Le nucléole', 'Le chloroplaste'], 1, 'Le lysosome est le compartiment de dégradation des macromolécules.'],
            ['Les crêtes mitochondriales sont des replis de…', ['La membrane externe', 'La membrane interne', 'La membrane plasmique', 'L’enveloppe nucléaire'], 1, 'Les replis de la membrane interne augmentent la surface portant la chaîne respiratoire.'],
            ['Le microscope optique permet de distinguer deux points distants d’environ…', ['0,2 µm', '0,2 nm', '20 µm', '2 mm'], 0, 'La limite de résolution du microscope optique est de l’ordre de 0,2 µm, ce qui exclut l’observation des ribosomes.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La membrane plasmique et les échanges',
          axe: 'Biologie de la cellule — 1re année',
          lecon: {
            titre: 'Une frontière sélective : structure et transports membranaires',
            cours: `La membrane plasmique sépare le milieu intracellulaire du milieu extérieur. Elle n’est pas une paroi étanche mais une **barrière sélective** : elle laisse passer certaines substances, en retient d’autres, et reçoit des signaux. Elle est très fine (de l’ordre de 7 à 10 nm) et ne se voit au microscope électronique que sous la forme de deux feuillets sombres.

## Le modèle de la mosaïque fluide
Proposé par **Singer et Nicolson en 1972**, il décrit la membrane comme une **bicouche lipidique** dans laquelle flottent des protéines.
- Les **phospholipides** sont **amphiphiles** : une tête hydrophile tournée vers l’eau, deux queues d’acides gras hydrophobes tournées vers l’intérieur de la bicouche.
- Le **cholestérol** (cellules animales) régule la fluidité : il l’abaisse à haute température et empêche la rigidification à basse température.
- Les **protéines intrinsèques** (transmembranaires) traversent la bicouche ; les **protéines extrinsèques** sont accrochées à une face.
- Les **glucides** forment, liés aux lipides ou aux protéines, le **glycocalyx** du feuillet externe (reconnaissance cellulaire, groupes sanguins).

La membrane est **asymétrique** (les deux feuillets n’ont pas la même composition) et **fluide** : lipides et protéines diffusent latéralement dans le plan de la bicouche, tandis que le passage d’un feuillet à l’autre (flip-flop) est rare sans enzyme.

## Les transports passifs
Ils se font dans le sens du **gradient de concentration**, sans dépense d’énergie.
- **Diffusion simple** : pour les petites molécules apolaires (O2, CO2) et, lentement, l’eau et l’urée, à travers les lipides.
- **Diffusion facilitée** : par des **canaux** (canaux ioniques, aquaporines) ou des **transporteurs** (GLUT pour le glucose). Elle est spécifique et saturable pour les transporteurs.
- **Osmose** : diffusion de l’eau à travers une membrane semi-perméable, du compartiment le moins concentré en solutés vers le plus concentré.

## Les transports actifs
Ils vont **contre le gradient** et exigent de l’énergie.
- **Actif primaire** : l’énergie vient directement de l’hydrolyse de l’ATP. Exemple : la **pompe Na+/K+-ATPase**, qui expulse **3 Na+** et fait entrer **2 K+** par ATP consommé. Elle maintient une concentration en Na+ élevée dehors (environ 145 mmol/L) et basse dedans (environ 12), l’inverse pour K+ (environ 140 dedans, 4 à 5 dehors).
- **Actif secondaire** : le gradient de Na+ créé par la pompe entraîne un autre soluté. Exemple : le **cotransport glucose-Na+ (SGLT)** de l’intestin et du rein, un symport.

## Endocytose et exocytose
Pour les grosses particules ou les macromolécules, la cellule utilise des vésicules : **endocytose** (phagocytose pour les grosses particules, pinocytose pour les liquides, endocytose par récepteurs avec puits recouverts de clathrine) et **exocytose** (fusion d’une vésicule avec la membrane).

## Tonicité
Une solution est **isotonique** à la cellule si elle n’induit aucun mouvement net d’eau. **Hypotonique** : l’eau entre, la cellule gonfle (lyse possible pour une cellule animale). **Hypertonique** : l’eau sort, la cellule se ratatine. Le sérum physiologique, NaCl à 9 g/L, est isotonique au plasma (environ 300 mOsm/L).

> Un transport passif suit la pente ; un transport actif remonte la pente en payant de l’énergie.

!> L’erreur classique : croire que la diffusion facilitée est un transport actif parce qu’elle utilise une protéine. Elle n’exige aucune énergie et suit le gradient.

## Cas pratique
*Situation.* On plonge des hématies dans une solution de NaCl à 9 g/L, puis dans de l’eau pure. Masse molaire de NaCl : 58,5 g/mol.

*Analyse.* Concentration à 9 g/L : 9 / 58,5 ≈ 0,154 mol/L, soit 154 mmol/L. NaCl se dissociant en Na+ et Cl−, l’osmolarité vaut environ 2 × 154 ≈ **308 mOsm/L**, proche de celle du plasma : la solution est **isotonique**, les hématies gardent leur forme.

*Conclusion.* Dans l’eau pure, le milieu extérieur est **hypotonique** : l’eau entre dans les hématies, qui gonflent puis éclatent (hémolyse), car elles n’ont pas de paroi. Dans une solution fortement salée, elles se rétractent.`,
          },
          questions: [
            ['Quel modèle décrit la membrane comme une bicouche lipidique parsemée de protéines mobiles ?', ['Le modèle de la double hélice', 'Le modèle de la mosaïque fluide', 'Le modèle clé-serrure', 'Le modèle du cycle de Krebs'], 1, 'Singer et Nicolson l’ont proposé en 1972.'],
            ['Un phospholipide est dit amphiphile car il possède…', ['Deux têtes hydrophobes', 'Une tête hydrophile et des queues hydrophobes', 'Un seul acide gras', 'Une charge globale nulle'], 1, 'La tête polaire aime l’eau, les chaînes d’acides gras la fuient.'],
            ['Quel rôle joue le cholestérol dans la membrane animale ?', ['Il fabrique de l’ATP', 'Il régule la fluidité membranaire', 'Il forme les canaux ioniques', 'Il transporte le glucose'], 1, 'Il tamponne la fluidité en fonction de la température.'],
            ['Quel transport nécessite de l’énergie issue de l’ATP ?', ['La diffusion simple de O2', 'La diffusion facilitée du glucose par GLUT', 'La pompe Na+/K+-ATPase', 'L’osmose'], 2, 'La pompe Na+/K+ hydrolyse l’ATP pour déplacer les ions contre leur gradient.'],
            ['Combien d’ions sont échangés à chaque cycle de la pompe Na+/K+-ATPase ?', ['1 Na+ sort, 1 K+ entre', '2 Na+ sortent, 3 K+ entrent', '3 Na+ sortent, 2 K+ entrent', '3 Na+ entrent, 2 K+ sortent'], 2, 'Elle expulse 3 Na+ et fait entrer 2 K+ pour une molécule d’ATP.'],
            ['L’osmose est le déplacement de…', ['Solutés vers le milieu le plus dilué', 'L’eau vers le milieu le plus concentré en solutés', 'L’eau vers le milieu le moins concentré', 'Ions grâce à l’ATP'], 1, 'L’eau traverse la membrane semi-perméable vers le compartiment le plus riche en solutés.'],
            ['Des hématies dans de l’eau pure…', ['Se ratatinent', 'Restent inchangées', 'Gonflent et éclatent', 'Se divisent'], 2, 'Le milieu est hypotonique : l’eau entre jusqu’à la lyse.'],
            ['Le cotransport glucose-Na+ de l’intestin est un exemple de…', ['Diffusion simple', 'Transport actif secondaire', 'Exocytose', 'Phagocytose'], 1, 'Le gradient de Na+ créé par la pompe fournit l’énergie à l’entrée du glucose.'],
            ['La diffusion facilitée par un canal ou un transporteur exige de l’énergie.', ['Vrai', 'Faux'], 1, 'Elle suit le gradient de concentration : c’est un transport passif.'],
            ['Quelle est la concentration approximative de K+ dans le cytosol d’une cellule animale ?', ['4 mmol/L', '140 mmol/L', '1 mmol/L', '1 000 mmol/L'], 1, 'K+ est concentré à l’intérieur (environ 140 mmol/L) et rare à l’extérieur (4 à 5 mmol/L).'],
            ['Quel est le rôle du glycocalyx ?', ['Produire de l’énergie', 'Participer à la reconnaissance cellulaire', 'Stocker le calcium', 'Synthétiser les protéines'], 1, 'Les glucides du feuillet externe interviennent dans la reconnaissance entre cellules et dans les groupes sanguins.'],
            ['Une solution de NaCl à 9 g/L (M = 58,5 g/mol) a une osmolarité proche de…', ['154 mOsm/L', '308 mOsm/L', '9 mOsm/L', '58 mOsm/L'], 1, 'Concentration 0,154 mol/L, et NaCl libère deux particules : environ 308 mOsm/L.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le cytosquelette',
          axe: 'Biologie de la cellule — 1re année',
          lecon: {
            titre: 'Le squelette dynamique de la cellule',
            cours: `Le **cytosquelette** est un réseau de filaments protéiques qui donne sa forme à la cellule, positionne ses organites, assure le transport intracellulaire et permet à la cellule de se déplacer et de se diviser. Il est **dynamique** : il se construit et se détruit en permanence. Trois familles de filaments existent.

## Vue d’ensemble
| Filament | Diamètre | Sous-unité | Polarité | Rôles principaux |
| Microfilaments (actine) | environ 7 nm | Actine G | Oui (+ et −) | Forme, mouvement, contraction, cortex |
| Filaments intermédiaires | environ 10 nm | Protéines variées (kératines, vimentine, lamines…) | Non | Résistance mécanique |
| Microtubules | environ 25 nm | Hétérodimère de tubuline α et β | Oui (+ et −) | Transport, fuseau, cils et flagelles |

## Les microfilaments d’actine
L’**actine G** (globulaire) se polymérise en **actine F** (filamenteuse), formant deux brins hélicoïdaux. Les filaments sont polarisés : l’extrémité **+** s’allonge plus vite que l’extrémité **−**. La polymérisation consomme de l’ATP.

Ils forment le **cortex cellulaire** sous la membrane, les **microvillosités** des entérocytes, les **pseudopodes** des cellules migratrices et l’**anneau contractile** de la cytocinèse. Associée à la **myosine** (moteur), l’actine permet la **contraction musculaire** et les mouvements cellulaires.

## Les filaments intermédiaires
Ils sont constitués de protéines fibreuses qui s’associent en structures en cordes, très résistantes à la traction. Ils n’ont **pas de polarité** et aucun moteur ne se déplace dessus. Leur nature dépend du tissu : **kératines** dans les cellules épithéliales (poils, ongles), **vimentine** dans les cellules conjonctives, **neurofilaments** dans les neurones, **lamines** qui tapissent l’intérieur de l’enveloppe nucléaire.

## Les microtubules
Ce sont des tubes creux de **13 protofilaments** formés de dimères de **tubuline α/β**. Ils partent d’un centre organisateur, le **centrosome** (formé de deux centrioles entourés de matériel péricentriolaire), l’extrémité **−** y restant ancrée et l’extrémité **+** poussant vers la périphérie.

Ils présentent l’**instabilité dynamique** : alternance de phases de croissance et de raccourcissement rapide, en lien avec l’hydrolyse du **GTP** porté par la tubuline β.

Les **protéines motrices** utilisent l’ATP pour se déplacer sur les microtubules : les **kinésines** vont en général vers l’extrémité **+** (vers la périphérie), les **dynéines** vers l’extrémité **−** (vers le centre). Elles transportent vésicules et organites.

Les microtubules forment aussi le **fuseau mitotique** et l’**axonème** des **cils** et des flagelles (structure **9 + 2** : neuf doublets périphériques et deux microtubules centraux).

## Les drogues du cytosquelette
- **Colchicine** : empêche la polymérisation de la tubuline, bloque la mitose.
- **Taxol (paclitaxel)** : stabilise les microtubules, bloque aussi la mitose ; utilisé en chimiothérapie.
- **Cytochalasine** : bloque la polymérisation de l’actine ; **phalloïdine** : stabilise l’actine F.

> Trois filaments, trois rôles : l’actine pour bouger, les filaments intermédiaires pour résister, les microtubules pour transporter et séparer.

!> L’erreur classique : attribuer une polarité et des moteurs aux filaments intermédiaires. Seuls l’actine et les microtubules sont polarisés et supportent des moteurs.

## Cas pratique
*Situation.* On traite des cellules en division avec de la colchicine. Quelques heures plus tard, une proportion importante des cellules observées est arrêtée avec des chromosomes condensés, sans fuseau visible.

*Analyse.* La colchicine empêche la polymérisation de la tubuline : le **fuseau mitotique** ne peut pas se former. Sans fuseau, les chromosomes ne peuvent pas être alignés puis séparés ; le point de contrôle du fuseau maintient les cellules **bloquées avant l’anaphase**, à la fin de la prométaphase ou en métaphase.

*Conclusion.* Cette propriété est exploitée pour établir des **caryotypes** : en accumulant des cellules en métaphase, on obtient des chromosomes bien condensés à compter. Les molécules qui touchent les microtubules servent aussi en chimiothérapie, car les cellules tumorales se divisent vite.`,
          },
          questions: [
            ['Quelle sous-unité constitue les microtubules ?', ['L’actine G', 'L’hétérodimère de tubuline α et β', 'La kératine', 'La myosine'], 1, 'Les microtubules sont des polymères de dimères de tubuline α/β.'],
            ['Quel est le diamètre approximatif d’un microtubule ?', ['7 nm', '10 nm', '25 nm', '100 nm'], 2, 'Les microtubules mesurent environ 25 nm, contre 7 nm pour l’actine et 10 nm pour les filaments intermédiaires.'],
            ['Quels filaments ne possèdent aucune polarité ?', ['Les microfilaments d’actine', 'Les microtubules', 'Les filaments intermédiaires', 'Tous les filaments ont une polarité'], 2, 'Les filaments intermédiaires sont symétriques et sans moteur associé.'],
            ['Quelle protéine motrice se déplace en général vers l’extrémité + des microtubules ?', ['La dynéine', 'La kinésine', 'La myosine', 'La lamine'], 1, 'Les kinésines vont vers l’extrémité +, les dynéines vers l’extrémité −.'],
            ['Quelle structure forme l’axonème d’un cil ?', ['9 doublets de microtubules plus 2 microtubules centraux', '9 triplets sans microtubule central', '2 filaments d’actine', '13 filaments intermédiaires'], 0, 'L’organisation 9 + 2 est typique des cils et flagelles eucaryotes.'],
            ['Quel filament forme l’anneau contractile de la cytocinèse ?', ['L’actine associée à la myosine', 'La tubuline seule', 'La kératine', 'Les lamines'], 0, 'L’anneau d’actine et de myosine étrangle la cellule en division.'],
            ['La colchicine…', ['Stabilise les microtubules', 'Empêche la polymérisation de la tubuline', 'Dépolymérise l’actine', 'Bloque la pompe Na+/K+'], 1, 'Elle prive la cellule de fuseau mitotique et bloque la mitose.'],
            ['Quelle propriété décrit l’alternance de croissance et de raccourcissement rapide des microtubules ?', ['La dérive membranaire', 'L’instabilité dynamique', 'La glycosylation', 'La transcytose'], 1, 'Elle est liée à l’hydrolyse du GTP porté par la tubuline β.'],
            ['Les lamines tapissent la face interne de l’enveloppe nucléaire.', ['Vrai', 'Faux'], 0, 'Les lamines sont des filaments intermédiaires qui forment la lamina nucléaire.'],
            ['Le centrosome est le principal centre organisateur des…', ['Microfilaments', 'Filaments intermédiaires', 'Microtubules', 'Fibres de collagène'], 2, 'L’extrémité − des microtubules est ancrée au centrosome.'],
            ['Quelle famille de protéines forme les filaments intermédiaires des cellules épithéliales ?', ['Les kératines', 'Les neurofilaments', 'Les histones', 'Les cyclines'], 0, 'Les kératines sont typiques des épithéliums, de la peau, des poils et des ongles.'],
            ['Quel médicament de chimiothérapie bloque la mitose en stabilisant les microtubules ?', ['La colchicine', 'Le paclitaxel (taxol)', 'La cytochalasine', 'La pénicilline'], 1, 'Le taxol fige les microtubules, empêchant le fuseau de fonctionner normalement.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le cycle cellulaire et la mitose',
          axe: 'Biologie de la cellule — 1re année',
          lecon: {
            titre: 'Se diviser sans perdre d’information : cycle et mitose',
            cours: `Le **cycle cellulaire** est la succession ordonnée d’événements qui conduit une cellule à doubler son contenu, puis à se diviser en deux cellules filles génétiquement identiques. Chez une cellule humaine en culture, il dure en moyenne une vingtaine d’heures, dont une heure environ pour la mitose.

## Les phases du cycle
| Phase | Événement principal |
| G1 | Croissance, synthèse de protéines, activité normale de la cellule |
| S | Réplication de l’ADN : chaque chromosome passe à deux chromatides |
| G2 | Préparation à la mitose, vérification de la réplication |
| M | Mitose (division du noyau) puis cytocinèse (division du cytoplasme) |

G1, S et G2 forment l’**interphase**. Une cellule qui cesse de se diviser entre en **G0** (quiescence ou différenciation terminale, comme un neurone).

## La mitose
La mitose se déroule en cinq temps, auxquels succède la cytocinèse.
1. **Prophase** : la chromatine se condense, les chromosomes deviennent visibles, deux **centrosomes** s’écartent et organisent le **fuseau mitotique**.
2. **Prométaphase** : l’enveloppe nucléaire se désagrège, les microtubules s’attachent aux **kinétochores** des chromosomes.
3. **Métaphase** : les chromosomes s’alignent sur la **plaque équatoriale**.
4. **Anaphase** : la cohésine qui lie les chromatides sœurs est coupée ; les chromatides, devenues des chromosomes à une chromatide, migrent vers les pôles.
5. **Télophase** : les chromosomes se décondensent, l’enveloppe nucléaire se reforme.

La **cytocinèse** sépare ensuite le cytoplasme : par un **anneau contractile** d’actine et de myosine chez l’animal, par un **phragmoplaste** formant une plaque cellulaire chez les végétaux.

## Ce que devient l’ADN
Pour une cellule diploïde humaine (2n = 46) : en **G1**, 46 chromosomes à une chromatide (quantité d’ADN notée 2c). Après la phase S, 46 chromosomes à deux chromatides (4c). En **métaphase**, toujours 46 chromosomes et 4c. En **anaphase**, les chromatides se séparent : on compte 92 chromosomes à une chromatide, toujours 4c au total dans la cellule. Après la division : 2 cellules à 46 chromosomes et 2c chacune.

## La régulation par cyclines et CDK
Les transitions sont pilotées par des **kinases dépendantes des cyclines (CDK)**. Une CDK n’est active que liée à une **cycline**, dont la concentration varie au fil du cycle.
- **Cycline D-CDK4/6** : entrée en G1, passage du point de restriction.
- **Cycline E-CDK2** : passage G1/S.
- **Cycline A-CDK2** : phase S.
- **Cycline B-CDK1** (le **MPF**, facteur promoteur de la mitose) : entrée en mitose.

## Les points de contrôle
- **G1/S** : l’ADN est-il intact, la cellule assez grande, les signaux de croissance présents ? La protéine **p53** active **p21**, un inhibiteur de CDK, si l’ADN est endommagé.
- **G2/M** : la réplication est-elle complète et sans erreur ?
- **Métaphase/anaphase** (point de contrôle du fuseau) : tous les kinétochores sont-ils attachés ?

> Le cycle ne progresse que si le point de contrôle précédent est franchi : une cellule n’entre pas en mitose avec de l’ADN abîmé.

!> L’erreur classique : confondre chromosome et chromatide. En métaphase, un chromosome possède deux chromatides ; en anaphase, chaque chromatide devient un chromosome à part entière, d’où 92 chromosomes pour 46 au départ.

## Cas pratique
*Situation.* Une cellule humaine (2n = 46) est observée à plusieurs moments. Combien de chromosomes et quelle quantité d’ADN (en c) contient-elle à chaque étape ?

*Analyse.*
- **G1** : 46 chromosomes, 2c.
- **Fin de G2** : 46 chromosomes à deux chromatides, 4c.
- **Métaphase** : 46 chromosomes, 4c.
- **Anaphase** : 92 chromosomes à une chromatide, 4c.
- **Fin de télophase, cytocinèse accomplie** : chaque cellule fille a 46 chromosomes, 2c.

*Conclusion.* La quantité d’ADN double en phase S et se divise en deux à la cytocinèse ; le nombre de chromosomes ne change qu’en anaphase, de façon transitoire.`,
          },
          questions: [
            ['Dans quelle phase l’ADN est-il répliqué ?', ['G1', 'S', 'G2', 'Métaphase'], 1, 'S, comme synthèse : chaque chromosome passe à deux chromatides.'],
            ['Quelle suite d’événements décrit correctement la mitose ?', ['Prophase, métaphase, anaphase, télophase', 'Métaphase, prophase, télophase, anaphase', 'Anaphase, prophase, métaphase, télophase', 'Prophase, anaphase, métaphase, télophase'], 0, 'On compte aussi la prométaphase entre prophase et métaphase.'],
            ['Combien de chromosomes (à une chromatide) compte une cellule humaine en anaphase ?', ['23', '46', '92', '184'], 2, 'Les 46 chromosomes à deux chromatides donnent 92 chromosomes à une chromatide.'],
            ['Combien de chromatides compte un chromosome humain en métaphase ?', ['Une', 'Deux', 'Quatre', 'Aucune'], 1, 'Après la phase S, chaque chromosome est formé de deux chromatides sœurs.'],
            ['Quel complexe est le MPF, moteur de l’entrée en mitose ?', ['Cycline D-CDK4', 'Cycline E-CDK2', 'Cycline B-CDK1', 'p53-p21'], 2, 'Le facteur promoteur de la mitose est le complexe cycline B-CDK1.'],
            ['Quelle protéine active p21 en cas de lésion de l’ADN et bloque le cycle en G1 ?', ['p53', 'Actine', 'Cycline A', 'Myosine'], 0, 'p53 déclenche la synthèse de p21, inhibiteur de CDK.'],
            ['Quel état désigne une cellule qui a quitté le cycle sans se diviser ?', ['G2', 'G0', 'M', 'S'], 1, 'G0 correspond à la quiescence ou à la différenciation terminale.'],
            ['À quelle structure les microtubules du fuseau s’attachent-ils sur les chromosomes ?', ['Au nucléole', 'Aux kinétochores', 'Aux ribosomes', 'À la lamina'], 1, 'Les kinétochores, assemblés au centromère, captent les microtubules.'],
            ['La cytocinèse végétale se fait par un anneau contractile d’actine et de myosine.', ['Vrai', 'Faux'], 1, 'Chez les végétaux, un phragmoplaste édifie une plaque cellulaire ; l’anneau contractile est animal.'],
            ['Quelle est la quantité d’ADN d’une cellule diploïde humaine en métaphase, relativement à G1 (2c) ?', ['2c', '4c', '8c', 'c'], 1, 'L’ADN a doublé en phase S et ne se partage qu’à la fin de la division.'],
            ['Que vérifie le point de contrôle du fuseau, entre métaphase et anaphase ?', ['Que l’ADN est répliqué', 'Que tous les kinétochores sont attachés au fuseau', 'Que la cellule est assez grande', 'Que le pH est acide'], 1, 'Il évite l’anaphase tant qu’un chromosome n’est pas correctement attaché.'],
            ['Durant quelle phase de la mitose les chromosomes s’alignent-ils à l’équateur de la cellule ?', ['Prophase', 'Métaphase', 'Anaphase', 'Télophase'], 1, 'La métaphase est la phase d’alignement sur la plaque équatoriale.'],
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
