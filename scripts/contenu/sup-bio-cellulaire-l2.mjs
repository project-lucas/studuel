// BIOLOGIE DE LA CELLULE — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-cellulaire`, classe « L2 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-cellulaire',
  nom: 'Biologie de la cellule',

  titreMigration: 'BIOLOGIE DE LA CELLULE L2 BIO — TRAFIC, SIGNALISATION, ADHÉRENCE, APOPTOSE (4 chapitres)',

  motif: `Contenu de la matière bio-cellulaire de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Quatre chapitres : le trafic intracellulaire, la signalisation cellulaire, l’adhérence
et la matrice extracellulaire, l’apoptose. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le trafic intracellulaire',
          axe: 'Biologie de la cellule — 2e année',
          lecon: {
            titre: 'Adresses et vésicules : comment une protéine trouve son compartiment',
            cours: `Une cellule humaine fabrique des milliers de protéines différentes, toutes traduites à partir de ribosomes du cytosol, et chacune doit rejoindre le bon compartiment. Le tri repose sur des **signaux d’adressage** (courtes séquences peptidiques) reconnus par des récepteurs, et sur un transport par **vésicules** entre les compartiments du système endomembranaire.

## Les signaux d’adressage
| Destination | Signal | Particularité |
| Noyau | NLS (séquence riche en lysines et arginines) | Importation à travers le pore, protéine repliée |
| RE | Peptide signal hydrophobe N-terminal | Adressage co-traductionnel |
| Mitochondrie | Pré-séquence amphiphile N-terminale | Importation post-traductionnelle, protéine dépliée (TOM, TIM) |
| Peroxysome | PTS1 (séquence SKL en C-terminal) | Importation de protéines repliées |
| Rétention dans le RE | KDEL en C-terminal | Retour depuis le Golgi |

## L’import nucléaire et le rôle de Ran
Une protéine à NLS est liée dans le cytosol par l’**importine α/β** et franchit le pore nucléaire. La direction est donnée par la GTPase **Ran** : **Ran-GTP** est abondante dans le noyau (le facteur d’échange RCC1 y est nucléaire), **Ran-GDP** dans le cytosol (l’activateur de GTPase RanGAP y est cytosolique). Dans le noyau, Ran-GTP se fixe à l’importine β et libère le cargo. Le gradient de Ran-GTP assure ainsi l’orientation du transport.

## Entrée dans le RE : la voie co-traductionnelle
1. Le peptide signal émerge du ribosome et est reconnu par la **SRP** (particule de reconnaissance du signal), qui suspend la traduction.
2. La SRP amène le complexe au **récepteur de la SRP** du RE, puis le ribosome se fixe au **translocon Sec61**.
3. La traduction reprend, la chaîne traverse le canal dans la lumière du RE ; une **signal peptidase** coupe le peptide signal.
4. Dans le RE, les chaperons (**BiP**, calnexine, calréticuline) aident au repliement ; une chaîne glucidique **Glc3Man9GlcNAc2** est transférée sur les asparagines (N-glycosylation) ; les ponts disulfure se forment. Les protéines mal repliées activent la réponse **UPR** ou sont dégradées par le protéasome.

## Du RE au Golgi, puis au-delà
- **Vésicules COPII** (GTPase **Sar1**, complexes Sec23/24 et Sec13/31) : transport antérograde RE vers Golgi.
- **Vésicules COPI** (GTPase **Arf1**, coatomère) : transport rétrograde Golgi vers RE ; les protéines résidentes du RE échappées, portant **KDEL**, sont récupérées par un récepteur KDEL.
- **Clathrine** (adaptines **AP1** au réseau trans-golgien, **AP2** à la membrane plasmique) : bourgeonnement vers les endosomes et endocytose par récepteurs. La **dynamine**, GTPase, pince le col de la vésicule.

Le Golgi modifie les glycanes et trie les protéines au réseau trans-golgien (TGN) vers la sécrétion constitutive, la sécrétion régulée (granules) ou les lysosomes.

## L’adressage lysosomal
Au cis-Golgi, une **GlcNAc-phosphotransférase** ajoute un **mannose-6-phosphate (M6P)** aux hydrolases acides. Au TGN, les récepteurs au M6P les capturent, les emportent par vésicules à clathrine vers l’endosome ; le pH acide (environ 5,5 dans l’endosome tardif) détache l’enzyme et le récepteur est recyclé. Sans M6P, les hydrolases sont sécrétées : c’est la maladie des cellules à inclusions (mucolipidose II).

## Spécificité de la fusion
Chaque vésicule porte une **v-SNARE** qui s’apparie à une **t-SNARE** du compartiment cible ; les protéines **Rab** et leurs effecteurs assurent l’arrimage préalable. L’appariement des SNARE rapproche les bicouches et déclenche la fusion.

> L’adressage est un code postal : un signal court suffit à diriger, et la spécificité de fusion fait que chaque colis n’est accepté qu’au bon guichet.

!> L’erreur classique : croire que toute protéine sécrétée est traduite dans le cytosol puis importée. Les protéines du RE, du Golgi, des lysosomes et de la sécrétion entrent dans le RE pendant leur traduction ; les protéines cytosoliques sont traduites sur des ribosomes libres.

## Cas pratique
*Situation.* On exprime dans des cellules une version de l’enzyme PDI (protéine résidente du RE, terminée par KDEL) dont les quatre derniers acides aminés ont été supprimés. On observe où la protéine se trouve par immunofluorescence.

*Analyse.* La protéine possède son peptide signal : elle entre donc normalement dans le RE et poursuit jusqu’au Golgi par COPII. Sans KDEL, le récepteur KDEL du Golgi ne la reconnaît pas : elle n’est pas rapatriée par les vésicules COPI.

*Conclusion.* La protéine est entraînée dans la voie de sécrétion et retrouvée dans le milieu de culture, au lieu de rester dans le RE. Cela montre que la rétention d’une protéine du RE est un mécanisme actif de récupération, et non une simple incapacité à sortir.`,
          },
          questions: [
            ['Quel rôle joue la SRP dans l’adressage au RE ?', ['Elle clive le peptide signal', 'Elle reconnaît le peptide signal émergent et suspend la traduction', 'Elle ajoute la chaîne glucidique', 'Elle ferme le pore nucléaire'], 1, 'La SRP lie le peptide signal et amène le ribosome au translocon Sec61.'],
            ['Où se trouve surtout la forme Ran-GTP ?', ['Dans le cytosol', 'Dans le noyau', 'Dans le lysosome', 'Dans la matrice mitochondriale'], 1, 'RCC1, le facteur d’échange de Ran, est nucléaire : Ran-GTP y domine et libère le cargo de l’importine.'],
            ['Quel signal en C-terminal retient une protéine dans la lumière du RE ?', ['SKL', 'KDEL', 'NLS', 'M6P'], 1, 'KDEL est reconnu par un récepteur qui rapatrie la protéine du Golgi vers le RE par COPI.'],
            ['Quel manteau recouvre les vésicules allant du RE vers le Golgi ?', ['COPI', 'COPII', 'Clathrine seule', 'Aucun manteau'], 1, 'COPII, assemblé par la GTPase Sar1, assure le transport antérograde.'],
            ['Dans la mucolipidose II, les hydrolases lysosomales sont sécrétées. Quelle étape est déficiente ?', ['La phosphorylation du mannose par la GlcNAc-phosphotransférase', 'La traduction sur le RER', 'La synthèse du cholestérol', 'La pompe Na+/K+'], 0, 'Sans mannose-6-phosphate, les enzymes ne sont pas captées par leur récepteur au TGN.'],
            ['Quel est le rôle de la dynamine ?', ['Elle ajoute des sucres aux protéines', 'Elle pince et détache la vésicule à clathrine', 'Elle clive le peptide signal', 'Elle fusionne les membranes'], 1, 'La dynamine est une GTPase qui assure la scission du col de la vésicule.'],
            ['Les v-SNARE et t-SNARE servent à…', ['Fabriquer l’ATP', 'Assurer la spécificité et déclencher la fusion vésicule-membrane cible', 'Dégrader les protéines mal repliées', 'Marquer les protéines par ubiquitine'], 1, 'Leur appariement rapproche les bicouches et provoque la fusion.'],
            ['Une protéine cytosolique soluble est traduite…', ['Sur le RE rugueux', 'Sur des ribosomes libres', 'Dans le noyau', 'Dans l’appareil de Golgi'], 1, 'Sans peptide signal, la traduction se poursuit sur des ribosomes libres du cytosol.'],
            ['On traite des cellules par un analogue non hydrolysable du GTP : les vésicules COPII gardent leur manteau et ne fusionnent pas avec le Golgi. Quelle protéine est touchée ?', ['Sar1', 'Dynamine', 'KDEL', 'Catalase'], 0, 'L’hydrolyse du GTP par Sar1 permet le décapage du manteau ; sans elle, les vésicules ne peuvent pas fusionner.'],
            ['Le peptide signal d’une protéine sécrétée est éliminé par…', ['La signal peptidase dans la lumière du RE', 'Le protéasome', 'La catalase', 'La clathrine'], 0, 'La signal peptidase coupe le peptide signal après la translocation.'],
            ['La N-glycosylation débute dans le RE par le transfert d’un oligosaccharide sur…', ['Une sérine', 'Une asparagine', 'Une cystéine', 'Un résidu de glycine'], 1, 'Le Glc3Man9GlcNAc2 est transféré sur l’asparagine d’une séquence Asn-X-Ser/Thr.'],
            ['Dans une cellule, une protéine sans signal particulier (ni peptide signal, ni NLS, ni pré-séquence) aura le plus probablement pour destination finale…', ['Le noyau', 'Le cytosol', 'La mitochondrie', 'Le lysosome'], 1, 'L’absence de signal laisse la protéine dans le cytosol : c’est la destination par défaut.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La signalisation cellulaire',
          axe: 'Biologie de la cellule — 2e année',
          lecon: {
            titre: 'Recevoir, relayer, amplifier : les voies de signalisation',
            cours: `Une cellule perçoit son environnement par des **récepteurs** : un **ligand** (hormone, neurotransmetteur, facteur de croissance) se fixe sur un récepteur, ce qui déclenche une cascade de **transduction** et une réponse (modification d’activité enzymatique, d’expression génique, de forme). La signalisation peut être **endocrine** (hormone dans le sang), **paracrine** (cellule voisine), **autocrine** (la cellule émettrice elle-même) ou par contact.

## Quatre grandes familles de récepteurs
| Famille | Exemple | Mécanisme |
| Canaux ioniques ligand-dépendants | Récepteur nicotinique de l’acétylcholine | Le ligand ouvre le canal, réponse en millisecondes |
| Récepteurs couplés aux protéines G (RCPG) | Récepteur β-adrénergique | Sept domaines transmembranaires, activation d’une protéine G |
| Récepteurs à activité enzymatique (RTK) | Récepteur de l’insuline, de l’EGF | Autophosphorylation sur tyrosines |
| Récepteurs intracellulaires | Récepteurs des stéroïdes | Le ligand lipophile traverse la membrane et agit sur la transcription |

## Les RCPG et les protéines G
La protéine G hétérotrimérique (**Gα, Gβ, Gγ**) est inactive avec du **GDP** sur Gα. La fixation du ligand pousse Gα à échanger le GDP contre du **GTP** : Gα-GTP se sépare du dimère βγ et active un effecteur. L’**hydrolyse du GTP** par Gα met fin au signal.
- **Gs** active l’**adénylate cyclase**, qui produit l’**AMPc** à partir de l’ATP ; l’AMPc active la **protéine kinase A (PKA)**. La **phosphodiestérase** dégrade l’AMPc en AMP (la caféine l’inhibe).
- **Gi** inhibe l’adénylate cyclase.
- **Gq** active la **phospholipase C** : le PIP2 donne le **DAG**, qui active la protéine kinase C, et l’**IP3**, qui ouvre un canal du RE et libère du **Ca2+**. Le calcium agit par la calmoduline.

Deux toxines illustrent le mécanisme : la **toxine cholérique** bloque Gαs en état actif (diarrhée par AMPc élevé dans l’entérocyte) ; la **toxine de la coqueluche** bloque Gi.

## Les RTK et la voie Ras-MAP kinase
La fixation du ligand provoque la **dimérisation** du récepteur et l’**autophosphorylation** de tyrosines. Les protéines à domaine **SH2** s’y fixent. Voie classique : **Grb2** puis **SOS** (facteur d’échange) activent **Ras** (GDP vers GTP), qui active la cascade **Raf, MEK, ERK** ; ERK entre dans le noyau et phosphoryle des facteurs de transcription. Une autre voie passe par la **PI3 kinase** et **Akt** (survie, métabolisme ; voie majeure de l’insuline). Des mutations qui bloquent l’activité GTPasique de Ras le maintiennent actif : ce sont des **oncogènes** très fréquents dans les cancers.

## Amplification et terminaison
Un seul récepteur active plusieurs protéines G, chaque enzyme produit de nombreux seconds messagers : le signal est **amplifié** à chaque étape. Il est aussi **arrêté** : hydrolyse du GTP, phosphodiestérases, phosphatases, internalisation du récepteur.

## Récepteurs des stéroïdes
Le **cortisol**, les hormones sexuelles se lient à des récepteurs cytosoliques ou nucléaires ; le complexe se fixe sur des éléments de réponse de l’ADN et modifie la transcription : la réponse est plus lente (heures) mais durable.

> Un signal = un récepteur, un relais (protéine G, kinase), des seconds messagers, une amplification, puis un arrêt.

!> L’erreur classique : dire que l’AMPc est la molécule qui se lie au récepteur. L’AMPc est un second messager intracellulaire ; le premier messager est le ligand extracellulaire.

## Cas pratique
*Situation.* Dans un hépatocyte, l’adrénaline se lie à un récepteur β-adrénergique. Supposons, pour illustrer l’amplification, qu’un récepteur activé engage 100 protéines Gs, que chaque adénylate cyclase active produise 100 AMPc, et que chaque PKA active phosphoryle 10 molécules de l’enzyme suivante.

*Analyse.* Un récepteur donne 100 Gs actives, soit 100 adénylate cyclases, donc 100 × 100 = 10 000 AMPc, puis, au niveau de la PKA, 10 000 × 10 = 100 000 molécules d’enzyme phosphorylées (ordre de grandeur pédagogique, chaque coefficient étant arbitraire). Le résultat final est la dégradation du glycogène et la libération de glucose.

*Conclusion.* Une faible concentration d’hormone suffit à produire une grande réponse parce que la cascade amplifie. Inversement, la caféine, en inhibant la phosphodiestérase, prolonge le signal AMPc.`,
          },
          questions: [
            ['Quel second messager est produit par l’adénylate cyclase ?', ['IP3', 'AMPc', 'DAG', 'Ca2+'], 1, 'L’adénylate cyclase convertit l’ATP en AMP cyclique.'],
            ['Quand une protéine G hétérotrimérique est-elle active ?', ['Quand Gα porte du GDP', 'Quand Gα porte du GTP', 'Quand Gα, Gβ et Gγ sont toujours associées', 'Quand elle est phosphorylée sur la tyrosine'], 1, 'L’échange GDP/GTP sur Gα active la protéine G ; l’hydrolyse du GTP l’éteint.'],
            ['Quel effecteur est activé par la protéine Gq ?', ['L’adénylate cyclase', 'La phospholipase C', 'La phosphodiestérase', 'La Na+/K+-ATPase'], 1, 'La phospholipase C coupe le PIP2 en IP3 et DAG.'],
            ['Que fait l’IP3 ?', ['Active la PKA', 'Ouvre un canal du RE et libère du Ca2+', 'Phosphoryle Ras', 'Dégrade l’AMPc'], 1, 'L’IP3 se lie à un récepteur-canal du réticulum endoplasmique.'],
            ['Quelle est l’action de la toxine cholérique ?', ['Elle bloque Gαs actif, d’où un AMPc élevé', 'Elle bloque la pompe Na+/K+', 'Elle inhibe la phospholipase C', 'Elle coupe le peptide signal'], 0, 'Gαs reste activée, l’adénylate cyclase produit trop d’AMPc dans l’entérocyte.'],
            ['Quel domaine reconnaît les tyrosines phosphorylées d’un RTK ?', ['Le domaine SH2', 'Le domaine KDEL', 'Le domaine NLS', 'Le domaine TATA'], 0, 'Les protéines adaptatrices comme Grb2 se fixent par leur domaine SH2.'],
            ['Quel est l’ordre correct de la cascade MAP kinase ?', ['ERK, MEK, Raf', 'Raf, MEK, ERK', 'MEK, ERK, Raf', 'Ras, ERK, Raf, SOS'], 1, 'Raf phosphoryle MEK, qui phosphoryle ERK.'],
            ['Pourquoi une mutation de Ras qui inhibe son activité GTPasique est-elle oncogène ?', ['Ras est inactif en permanence', 'Ras reste lié au GTP, donc actif, et stimule la prolifération', 'Ras est dégradé par le protéasome', 'Ras ne peut plus se lier à la membrane'], 1, 'Sans hydrolyse du GTP, Ras ne s’éteint plus.'],
            ['La caféine prolonge un signal AMPc car elle inhibe…', ['L’adénylate cyclase', 'La phosphodiestérase', 'La protéine kinase A', 'La calmoduline'], 1, 'La phosphodiestérase dégrade l’AMPc ; son inhibition en augmente la durée de vie.'],
            ['Un récepteur de stéroïde agit principalement en…', ['Ouvrant un canal ionique', 'Régulant la transcription de gènes', 'Activant la phospholipase C', 'Modifiant la pompe Na+/K+'], 1, 'Le complexe hormone-récepteur se fixe sur l’ADN, d’où une réponse lente mais durable.'],
            ['Dans l’exemple chiffré du cas pratique, combien de molécules d’AMPc sont produites à partir d’un récepteur (100 Gs, 100 AMPc par cyclase) ?', ['100', '1 000', '10 000', '100 000'], 2, '100 cyclases actives × 100 AMPc = 10 000 AMPc.'],
            ['La signalisation par contact direct entre cellules voisines est dite…', ['Endocrine', 'Paracrine', 'Juxtacrine', 'Exocrine'], 2, 'La signalisation juxtacrine passe par des molécules liées à la membrane qui se lient au récepteur de la cellule voisine.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’adhérence et la matrice extracellulaire',
          axe: 'Biologie de la cellule — 2e année',
          lecon: {
            titre: 'Tenir ensemble : jonctions, adhérences et matrice',
            cours: `Dans un tissu, les cellules sont reliées entre elles par des **jonctions** et ancrées à la **matrice extracellulaire** (MEC), un maillage de protéines et de polysaccharides qu’elles sécrètent. Ces structures donnent au tissu sa cohésion, sa résistance mécanique et sa polarité, et transmettent des signaux.

## Les jonctions intercellulaires
| Jonction | Protéines | Lien au cytosquelette | Rôle |
| Jonction serrée | Claudines, occludine, ZO | Actine | Étanchéité, barrière entre milieux, polarité apicale/basolatérale |
| Jonction adhérente | Cadhérines, caténines | Actine | Adhérence, ceinture d’adhérence |
| Desmosome | Desmogléine, desmocolline (cadhérines), desmoplakine | Filaments intermédiaires (kératines) | Résistance mécanique |
| Jonction communicante (gap) | Connexines (six forment un connexon) | Aucun | Passage direct d’ions et de petites molécules |

- Les **cadhérines** sont des protéines d’adhérence **dépendantes du Ca2+** : en l’absence de calcium, les tissus se dissocient. L’adhérence est surtout **homophile** (cadhérine E avec cadhérine E). La perte de cadhérine E est liée à l’acquisition d’un caractère invasif des cellules tumorales.
- Les **jonctions communicantes** laissent passer des molécules jusqu’à environ **1 000 Da** (ions, AMPc, IP3) : elles assurent le couplage électrique des cardiomyocytes.

## Les adhérences à la matrice : les intégrines
Les **intégrines** sont des hétérodimères αβ transmembranaires qui se lient à la matrice par un côté et au cytosquelette par l’autre.
- **Adhérences focales** : intégrines liées à des filaments d’actine par la taline et la vinculine, avec la kinase **FAK** : elles servent aussi de point de départ à la signalisation.
- **Hémidesmosomes** : intégrine α6β4 liée à la laminine de la lame basale et aux filaments intermédiaires.
La signalisation est **bidirectionnelle** : la cellule peut modifier l’affinité de ses intégrines (dedans vers dehors), et la matrice renseigne la cellule sur son environnement (dehors vers dedans).

## La matrice extracellulaire
- **Collagènes** : famille majeure. Le collagène I (os, peau, tendons) forme des fibres. Sa **triple hélice** est faite de répétitions **Gly-X-Y** (la glycine, plus petit acide aminé, occupe le centre) ; les prolines sont hydroxylées en **hydroxyproline** par une enzyme dépendante de la **vitamine C**, ce qui stabilise la triple hélice. Le collagène IV forme le réseau de la **lame basale**.
- **Élastine** : fibres élastiques réticulées, qui permettent aux tissus (artères, poumon) de reprendre leur forme.
- **Protéoglycanes** : protéine centrale + chaînes de glycosaminoglycanes (GAG), très chargés négativement, qui retiennent l’eau et le Na+ ; l’**acide hyaluronique** est un GAG non lié à une protéine.
- **Glycoprotéines d’adhérence** : la **fibronectine** (séquence **RGD** reconnue par des intégrines) et la **laminine** (lame basale).

## Quand l’adhérence défaille
- **Scorbut** : carence en vitamine C, collagène mal hydroxylé, fragilité des vaisseaux et gencives.
- **Pemphigus vulgaire** : auto-anticorps dirigés contre la desmogléine, perte de cohésion entre kératinocytes, bulles de la peau et des muqueuses.
- **Syndrome d’Ehlers-Danlos** : mutations des collagènes, hyperlaxité cutanée et articulaire.

> Le calcium et la vitamine C ne sont pas des détails : sans calcium les cadhérines lâchent, sans vitamine C le collagène s’affaiblit.

!> L’erreur classique : croire que seules les jonctions relient les cellules entre elles. Les cellules sont aussi liées à la matrice, par les intégrines, qui sont des récepteurs de la MEC et non des protéines d’adhérence entre cellules.

## Cas pratique
*Situation.* Un patient présente des bulles flasques sur la peau et dans la bouche. Une biopsie en immunofluorescence montre des anticorps fixés autour des kératinocytes, et les cellules de l’épiderme sont séparées les unes des autres.

*Analyse.* La séparation se fait entre les cellules de l’épiderme (et non entre l’épiderme et la lame basale) et le dépôt d’anticorps dessine le contour des kératinocytes : la cible est une protéine des **desmosomes**, la **desmogléine**, une cadhérine.

*Conclusion.* Le diagnostic est un **pemphigus**, maladie auto-immune. La cohésion mécanique de l’épiderme dépend des desmosomes ; leur attaque fait perdre l’adhérence entre kératinocytes, avec clivage intra-épidermique et bulle.`,
          },
          questions: [
            ['Quelle jonction établit l’étanchéité entre le milieu apical et le milieu basolatéral d’un épithélium ?', ['La jonction communicante', 'La jonction serrée', 'L’hémidesmosome', 'Le desmosome'], 1, 'Les claudines et l’occludine scellent l’espace intercellulaire.'],
            ['Quels filaments du cytosquelette sont reliés aux desmosomes ?', ['L’actine', 'Les microtubules', 'Les filaments intermédiaires', 'Aucun'], 2, 'Les desmosomes s’ancrent aux filaments intermédiaires (kératines dans l’épithélium).'],
            ['De quel ion dépendent les cadhérines ?', ['Na+', 'K+', 'Ca2+', 'Cl−'], 2, 'Sans calcium, les cadhérines perdent leur adhérence et les cellules se dissocient.'],
            ['Combien de connexines forment un connexon ?', ['2', '4', '6', '12'], 2, 'Six connexines forment un connexon, deux connexons juxtaposés un canal de jonction communicante.'],
            ['Les intégrines sont…', ['Des protéines d’adhérence entre cellules identiques', 'Des hétérodimères reliant la matrice au cytosquelette', 'Des composants de la lame basale', 'Des enzymes du collagène'], 1, 'Elles sont des récepteurs transmembranaires de la MEC, liés au cytosquelette.'],
            ['Pourquoi la vitamine C est-elle indispensable à la synthèse d’un collagène solide ?', ['Elle est nécessaire à l’hydroxylation des prolines', 'Elle fabrique la glycine', 'Elle relie les fibres à la laminine', 'Elle active l’élastine'], 0, 'L’hydroxyproline stabilise la triple hélice ; sans vitamine C, c’est le scorbut.'],
            ['Quelle séquence de la fibronectine est reconnue par les intégrines ?', ['KDEL', 'RGD', 'SKL', 'NLS'], 1, 'Le motif Arg-Gly-Asp est le site de liaison cellulaire.'],
            ['Dans la répétition Gly-X-Y de la triple hélice de collagène, quel résidu occupe toujours la première position ?', ['La proline', 'La glycine', 'La lysine', 'La sérine'], 1, 'La glycine, de petite taille, se place au centre de l’hélice.'],
            ['Le pemphigus vulgaire est dû à des auto-anticorps dirigés contre…', ['La desmogléine', 'La laminine', 'Le collagène IV', 'L’élastine'], 0, 'Ces anticorps attaquent les desmosomes des kératinocytes.'],
            ['Quelle structure est la cible d’anticorps dans une maladie où l’épiderme se détache de la lame basale ?', ['Les desmosomes', 'Les jonctions serrées', 'Les hémidesmosomes', 'Les connexons'], 2, 'Les hémidesmosomes ancrent les kératinocytes basaux à la lame basale.'],
            ['Les jonctions communicantes laissent passer des molécules de masse inférieure à environ…', ['1 Da', '1 000 Da', '100 000 Da', '10 millions de Da'], 1, 'Les ions, l’AMPc et l’IP3 passent, mais pas les protéines.'],
            ['Le réseau de la lame basale est principalement formé de collagène…', ['I', 'II', 'IV', 'X'], 2, 'Le collagène IV forme un réseau non fibrillaire de la lame basale.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'L’apoptose',
          axe: 'Biologie de la cellule — 2e année',
          lecon: {
            titre: 'La mort cellulaire programmée',
            cours: `L’**apoptose** est une mort cellulaire **programmée**, active et contrôlée. Elle élimine des cellules en excès ou dangereuses (embryogenèse, par exemple la disparition des palmures des doigts, sélection des lymphocytes, cellules à ADN lésé). Chez l’adulte, des milliards de cellules meurent chaque jour par apoptose. À l’inverse de la **nécrose**, la cellule ne libère pas son contenu dans le milieu : il n’y a pas d’inflammation.

## Apoptose et nécrose
| Caractère | Apoptose | Nécrose |
| Cause | Programme, signal contrôlé | Lésion aiguë (ischémie, toxine) |
| Cellule | Rétrécit | Gonfle puis éclate |
| Noyau | Condensation de la chromatine | Dégradation diffuse |
| ADN | Coupé en fragments multiples de 180 à 200 paires de bases (échelle) | Dégradation aléatoire (traînée) |
| Membrane | Intacte, bourgeonnement | Rompue |
| Inflammation | Non | Oui |
| Fin | Corps apoptotiques phagocytés | Contenu libéré |

## Les caspases, exécutantes de la mort
Les **caspases** sont des protéases à cystéine dans le site actif, qui coupent après un acide aspartique. Elles sont produites sous forme inactive (**procaspases**) et activées en cascade.
- **Caspases initiatrices** : caspase 8 (voie extrinsèque), caspase 9 (voie intrinsèque).
- **Caspases effectrices** : caspases 3, 6, 7. Elles coupent des centaines de protéines, dont les lamines (désassemblage du noyau) et l’inhibiteur de la DNase **CAD** (CAD libérée coupe l’ADN entre les nucléosomes, d’où l’échelle).

Les cellules apoptotiques exposent sur le feuillet externe de la membrane la **phosphatidylsérine**, normalement interne, qui signale aux phagocytes de les engloutir (détectable par l’annexine V).

## La voie extrinsèque (récepteurs de mort)
Un ligand de mort comme **FasL** se fixe sur le récepteur **Fas** : des molécules adaptatrices (**FADD**) recrutent la procaspase 8, formant le complexe **DISC** ; la caspase 8 active les caspases effectrices. Cette voie permet par exemple aux lymphocytes T cytotoxiques de tuer des cellules cibles.

## La voie intrinsèque (mitochondriale)
Déclenchée par des dommages à l’ADN, un stress, un manque de facteurs de croissance, elle est contrôlée par la famille **Bcl-2** :
- **anti-apoptotiques** : Bcl-2, Bcl-xL, qui bloquent les protéines pro-apoptotiques ;
- **pro-apoptotiques effectrices** : **Bax** et **Bak**, qui perméabilisent la membrane externe de la mitochondrie ;
- **protéines à domaine BH3 seul** (Bim, Puma, Noxa, activées par p53) : détectent le stress et inhibent les anti-apoptotiques.

La membrane externe devenue perméable libère le **cytochrome c**, qui se lie à **Apaf-1** et forme l’**apoptosome** : celui-ci active la **caspase 9**, qui active la caspase 3. La mitochondrie libère aussi **Smac/DIABLO**, qui neutralise les inhibiteurs de caspases (IAP). La protéine **p53** déclenche l’apoptose si l’ADN ne peut être réparé.

## Un modèle : le nématode
Chez *Caenorhabditis elegans*, 131 des 1 090 cellules produites au cours du développement de l’hermaphrodite meurent de façon programmée. Les gènes **ced-3** (caspase), **ced-4** (équivalent d’Apaf-1) et **ced-9** (équivalent de Bcl-2) ont permis à Brenner, Horvitz et Sulston d’obtenir le prix Nobel 2002.

## Dérèglements
Trop peu d’apoptose favorise le **cancer** (par exemple la surexpression de Bcl-2 dans le lymphome folliculaire, due à la translocation t(14;18)) et les maladies auto-immunes. Trop d’apoptose intervient dans les maladies neurodégénératives et dans l’infarctus.

> Une cellule sous apoptose ne meurt pas en désordre : elle se démonte selon un plan, et les voisins la nettoient sans inflammation.

!> L’erreur classique : dire que l’apoptose est « un accident » comme la nécrose. Elle est génétiquement programmée, consomme de l’énergie (ATP) et laisse la membrane intacte.

## Cas pratique
*Situation.* On traite deux lots de cellules : un lot par un agent qui abîme l’ADN, l’autre par un poison qui bloque la production d’ATP et rompt la membrane. On extrait l’ADN et on le sépare par électrophorèse.

*Analyse.* Dans le premier lot, p53 est stabilisée, active Puma et Noxa, Bax perméabilise la mitochondrie, le cytochrome c active l’apoptosome puis la caspase 3 libère CAD : l’ADN est coupé entre les nucléosomes et apparaît en **échelle** de bandes espacées d’environ 180 à 200 pb. Dans le second lot, la dégradation est aléatoire : l’ADN forme une **traînée**.

*Conclusion.* L’échelle d’ADN signe l’apoptose, la traînée la nécrose. De plus, seule l’apoptose exige de l’ATP : un empoisonnement massif qui l’épuise bascule la mort vers la nécrose.`,
          },
          questions: [
            ['Quelle enzyme-clé de la voie intrinsèque est activée par l’apoptosome ?', ['Caspase 3', 'Caspase 8', 'Caspase 9', 'Catalase'], 2, 'L’apoptosome (cytochrome c, Apaf-1) active la caspase 9, qui active ensuite la caspase 3.'],
            ['Quelle molécule est libérée par la mitochondrie pour déclencher l’apoptose ?', ['L’ATP', 'Le cytochrome c', 'Le NADH', 'La catalase'], 1, 'Le cytochrome c se lie à Apaf-1 dans le cytosol.'],
            ['Quel complexe recrute la procaspase 8 dans la voie extrinsèque ?', ['L’apoptosome', 'Le DISC (Fas, FADD)', 'Le spliceosome', 'Le translocon'], 1, 'Le récepteur Fas, FADD et la procaspase 8 forment le DISC.'],
            ['Quelle protéine de la famille Bcl-2 est anti-apoptotique ?', ['Bax', 'Bak', 'Bcl-2', 'Puma'], 2, 'Bcl-2 et Bcl-xL protègent la membrane mitochondriale ; Bax et Bak la perméabilisent.'],
            ['L’électrophorèse de l’ADN d’une cellule apoptotique montre…', ['Une traînée continue', 'Une échelle de fragments multiples de 180 à 200 pb', 'Un seul gros fragment', 'Aucune bande'], 1, 'CAD coupe l’ADN entre les nucléosomes.'],
            ['Quelle molécule du feuillet externe signale une cellule apoptotique aux phagocytes ?', ['Le cholestérol', 'La phosphatidylsérine', 'La fibronectine', 'L’actine'], 1, 'Elle est normalement dans le feuillet interne ; son exposition est détectée par l’annexine V.'],
            ['Chez C. elegans, quel gène code l’équivalent de la caspase ?', ['ced-3', 'ced-4', 'ced-9', 'lin-12'], 0, 'ced-3 est la caspase, ced-4 l’équivalent d’Apaf-1, ced-9 de Bcl-2.'],
            ['Dans le lymphome folliculaire, la translocation t(14;18) provoque la surexpression de…', ['p53', 'Bcl-2', 'Bax', 'Caspase 3'], 1, 'Un excès de Bcl-2 protège les cellules de l’apoptose et favorise leur accumulation.'],
            ['La nécrose se distingue de l’apoptose car…', ['Elle libère le contenu cellulaire et provoque une inflammation', 'Elle exige de l’ATP', 'Elle laisse la membrane intacte', 'Elle est génétiquement programmée'], 0, 'La rupture de la membrane libère le contenu et appelle une réponse inflammatoire.'],
            ['La caspase 3 est une caspase…', ['Initiatrice de la voie extrinsèque', 'Effectrice', 'Anti-apoptotique', 'Mitochondriale membranaire'], 1, 'Les caspases 3, 6 et 7 sont effectrices et coupent de nombreuses protéines cibles.'],
            ['Quel rôle joue p53 dans une cellule à ADN lésé non réparable ?', ['Elle inhibe Puma et Noxa', 'Elle active Puma et Noxa, ce qui conduit à l’apoptose', 'Elle active Bcl-2', 'Elle bloque Bax'], 1, 'p53 active la transcription de gènes BH3 seul pro-apoptotiques.'],
            ['La survenue d’une apoptose se reconnaît à…', ['Un gonflement et un éclatement de la cellule', 'Un rétrécissement, une condensation de la chromatine et des corps apoptotiques', 'Une rupture soudaine de la membrane plasmique', 'Un afflux de lymphocytes sur place'], 1, 'Ces signes morphologiques distinguent l’apoptose de la nécrose.'],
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
