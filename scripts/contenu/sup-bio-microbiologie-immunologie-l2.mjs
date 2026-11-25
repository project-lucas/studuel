// MICROBIOLOGIE ET IMMUNOLOGIE — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-microbiologie-immunologie`, classe « L2 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-microbiologie-immunologie',
  nom: 'Microbiologie et immunologie',

  titreMigration: 'MICROBIOLOGIE ET IMMUNOLOGIE L2 BIO — CELLULE BACTÉRIENNE, CROISSANCE, VIRUS, IMMUNITÉ INNÉE (4 chapitres)',

  motif: `Contenu de la matière bio-microbiologie-immunologie de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Quatre chapitres : la cellule bactérienne, la croissance et le métabolisme bactériens, les
virus, l’immunité innée. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un
cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La cellule bactérienne',
          axe: 'Microbiologie et immunologie — 2e année',
          lecon: {
            titre: 'Paroi, nucléoïde, appendices : l’organisation d’une bactérie',
            cours: `Les bactéries sont des **procaryotes** : leur ADN n’est pas entouré d’une enveloppe nucléaire. Leur taille est de l’ordre de 1 à 5 µm. Elles se divisent par **scissiparité** (division binaire) et se répartissent en trois formes principales : **coques** (sphériques), **bacilles** (bâtonnets) et **spirilles** (hélicoïdales).

## L’organisation interne
- **Le nucléoïde** : un chromosome circulaire généralement unique, sans histones, replié et attaché à la membrane. Il peut s’y ajouter des **plasmides**, petits ADN circulaires extra-chromosomiques portant souvent des gènes de résistance ou de virulence, transmissibles entre bactéries.
- **Les ribosomes 70S** (sous-unités 30S et 50S), distincts des ribosomes eucaryotes 80S : cette différence explique que certains antibiotiques (tétracyclines, aminosides, macrolides) ciblent la bactérie sans toucher la cellule hôte.
- La **membrane plasmique**, sans stérols (sauf chez les mycoplasmes), porte la chaîne respiratoire et l’ATP synthase, car il n’y a pas de mitochondrie.

## La paroi : peptidoglycane et coloration de Gram
La paroi donne la forme et résiste à la pression osmotique. Elle est faite de **peptidoglycane** : des chaînes alternant N-acétylglucosamine et acide N-acétylmuramique, reliées par des ponts peptidiques. Deux grands types de parois sont distingués par la **coloration de Gram** (cristal violet, lugol, décoloration à l’alcool, contre-coloration à la fuchsine) :
| Caractère | Gram positif | Gram négatif |
| Couleur après Gram | Violet | Rose |
| Peptidoglycane | Épais, plusieurs couches | Mince, une couche |
| Membrane externe | Absente | Présente, avec lipopolysaccharide (LPS, endotoxine) |
| Espace périplasmique | Réduit | Net |
| Acides teichoïques | Présents | Absents |
| Exemples | Staphylococcus, Bacillus | Escherichia coli, Pseudomonas |

La couche épaisse des Gram positifs retient le cristal violet après l’alcool ; chez les Gram négatifs, l’alcool dissout la membrane externe, le violet est lavé et la bactérie prend la fuchsine. Le **lysozyme** (larmes, salive) coupe le peptidoglycane. La **pénicilline** inhibe la formation des ponts peptidiques (enzymes transpeptidases) : elle agit surtout sur les bactéries en croissance. Les **mycoplasmes**, sans paroi, sont naturellement insensibles. Les mycobactéries ont une paroi riche en acides mycoliques (coloration de Ziehl-Neelsen, bacilles acido-alcoolo-résistants).

## Les structures externes
| Structure | Nature | Rôle |
| Capsule | Polysaccharides | Protège de la phagocytose, adhérence |
| Flagelle | Filament de flagelline, moteur rotatif | Mobilité, chimiotactisme |
| Pili (fimbriae) | Protéines | Adhérence ; le pilus sexuel permet la conjugaison |
| Endospore | Structure de résistance (Bacillus, Clostridium) | Survie à la chaleur, à la dessiccation |

L’**endospore** n’est pas une forme de reproduction : une bactérie en produit une seule, et elle peut germer des années plus tard. La stérilisation à l’autoclave (121 °C, 15 à 20 minutes) vise à la détruire.

> Une bactérie se lit par sa paroi : Gram, forme, structures externes orientent le diagnostic et le choix de l’antibiotique.

!> L’erreur classique : dire qu’une bactérie à Gram négatif n’a pas de paroi, parce qu’elle est rose. Elle a un peptidoglycane mince entouré d’une membrane externe ; elle ne retient simplement pas le violet.

## Cas pratique
*Situation.* Un frottis d’un échantillon de pus, coloré par la méthode de Gram, montre des bacilles roses. Le laboratoire cherche à comprendre pourquoi la pénicilline G pénètre mal dans ces bactéries.

*Analyse.* Des bacilles roses sont des Gram négatifs : ils ont un peptidoglycane mince et une membrane externe riche en LPS. Cette membrane est peu perméable à de grosses molécules hydrophiles comme la pénicilline G, qui doit passer par des protéines de canal (porines) pour atteindre ses cibles dans l’espace périplasmique.

*Conclusion.* Les Gram négatifs sont souvent moins sensibles à la pénicilline G que les Gram positifs, à cause de la barrière que représente la membrane externe, et l’endotoxine LPS libérée peut déclencher une réaction inflammatoire intense.`,
          },
          questions: [
            ['Quelle est la constante de sédimentation du ribosome d’une bactérie ?', ['60S', '70S', '80S', '90S'], 1, 'Les ribosomes bactériens sont 70S (30S + 50S), distincts des 80S eucaryotes.'],
            ['Quel composant forme la paroi des bactéries ?', ['Cellulose', 'Chitine', 'Peptidoglycane', 'Pectine'], 2, 'Le peptidoglycane est propre aux bactéries.'],
            ['Après coloration de Gram, une bactérie à Gram négatif est…', ['Violette', 'Rose', 'Incolore', 'Verte'], 1, 'Elle perd le cristal violet à l’alcool et prend la contre-coloration à la fuchsine.'],
            ['Quelle structure est présente uniquement chez les bactéries à Gram négatif ?', ['La membrane externe avec LPS', 'Les acides teichoïques', 'La capsule', 'Les ribosomes 70S'], 0, 'La membrane externe à lipopolysaccharide caractérise les Gram négatifs.'],
            ['Quel est le rôle d’un plasmide ?', ['Il remplace le nucléoïde', 'Il porte des gènes accessoires comme des résistances aux antibiotiques', 'Il forme la paroi', 'Il fait fonctionner le flagelle'], 1, 'Les plasmides sont des ADN accessoires, transmissibles entre bactéries.'],
            ['Comment la pénicilline agit-elle ?', ['Elle bloque les ribosomes 30S', 'Elle inhibe la formation des ponts du peptidoglycane', 'Elle coupe l’ADN', 'Elle inhibe la chaîne respiratoire'], 1, 'Elle bloque les transpeptidases, la paroi devient fragile et la bactérie en croissance éclate.'],
            ['Un antibiotique qui bloque le ribosome 70S mais pas le ribosome 80S est utile car…', ['Il n’atteint pas la cellule hôte', 'Il cible une différence entre bactérie et cellule eucaryote', 'Il détruit la paroi', 'Il agit sur le noyau'], 1, 'La différence de structure des ribosomes fonde la toxicité sélective.'],
            ['Que fait le lysozyme ?', ['Il coupe le peptidoglycane', 'Il synthétise la capsule', 'Il active le flagelle', 'Il dégrade l’ARN'], 0, 'Cette enzyme des larmes et de la salive attaque la paroi bactérienne.'],
            ['Quel est le rôle d’une endospore ?', ['Reproduction', 'Résistance à des conditions défavorables', 'Mobilité', 'Échange de plasmides'], 1, 'L’endospore résiste à la chaleur et à la dessiccation ; elle ne multiplie pas la bactérie.'],
            ['Quelle structure protège une bactérie de la phagocytose ?', ['Le flagelle', 'La capsule', 'Le nucléoïde', 'Le ribosome'], 1, 'La capsule polysaccharidique masque la paroi aux phagocytes.'],
            ['Pourquoi les mycoplasmes sont-ils insensibles à la pénicilline ?', ['Ils n’ont pas de paroi de peptidoglycane', 'Ils ont une paroi très épaisse', 'Ils sont eucaryotes', 'Ils sont des virus'], 0, 'Sans paroi, la cible de l’antibiotique n’existe pas.'],
            ['Quelle observation peut-on faire après un frottis Gram montrant des coques violettes en grappes ?', ['Gram négatif', 'Gram positif', 'Virus', 'Champignon filamenteux'], 1, 'Le violet signale une paroi épaisse de Gram positif.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La croissance et le métabolisme bactériens',
          axe: 'Microbiologie et immunologie — 2e année',
          lecon: {
            titre: 'Courbe de croissance, besoins et voies énergétiques',
            cours: `La **croissance bactérienne** est l’augmentation du nombre d’individus par divisions successives. Chaque division double la population : après n divisions, N = N0 × 2^n, avec n = t / g, où **g** est le **temps de génération** (durée d’un doublement) et t la durée de culture. Pour *Escherichia coli* en milieu riche à 37 °C, g est d’environ 20 minutes.

## La courbe de croissance en milieu fermé
On suit le nombre de bactéries (ou la densité optique) au cours du temps en échelle logarithmique. Quatre phases se succèdent :
| Phase | Ce qui se passe |
| Latence | Adaptation, synthèse d’enzymes, pas de division notable |
| Exponentielle | Divisions à vitesse maximale constante, ligne droite en échelle logarithmique |
| Stationnaire | Épuisement des nutriments, accumulation de déchets : divisions et morts s’équilibrent |
| Déclin | La mortalité l’emporte |

Le **taux de croissance** µ = ln 2 / g (en phase exponentielle). On mesure la croissance par la **turbidité** (densité optique à 600 nm, qui compte vivants et morts) ou par la **numération sur boîte** (unités formant colonie, UFC, qui compte seulement les vivants).

## Les facteurs de croissance
- **Température** : psychrophiles (froid), **mésophiles** (20 à 45 °C, la plupart des pathogènes humains), thermophiles (45 à 80 °C), hyperthermophiles.
- **pH** : la plupart des bactéries préfèrent un pH voisin de 7 (neutrophiles) ; acidophiles et alcalophiles existent.
- **Dioxygène** : **aérobies strictes**, **anaérobies strictes** (l’O2 est toxique), **anaérobies facultatives** (comme *E. coli*, qui utilisent l’O2 si présent), **microaérophiles**, **aérotolérantes**.
- **Pression osmotique** et nutriments (sources de carbone, azote, phosphore, soufre, facteurs de croissance).

## Les types trophiques
Les bactéries se classent selon la **source d’énergie** (lumière : photo- ; réactions chimiques : chimio-) et la **source de carbone** (matière organique : hétérotrophe ; CO2 : autotrophe).
| Type | Énergie | Carbone | Exemple |
| Photoautotrophe | Lumière | CO2 | Cyanobactéries |
| Chimio-organohétérotrophe | Composés organiques | Organique | E. coli, la plupart des pathogènes |
| Chimiolithoautotrophe | Composés minéraux (NH4+, H2S, Fe2+) | CO2 | Bactéries nitrifiantes |

## Catabolisme : respiration et fermentation
- La **respiration aérobie** oxyde totalement le glucose en CO2 et H2O avec l’O2 comme accepteur final d’électrons : environ 30 à 32 ATP par glucose (la chaîne respiratoire est dans la membrane plasmique).
- La **respiration anaérobie** utilise un autre accepteur final (nitrate, sulfate).
- La **fermentation** n’utilise pas de chaîne respiratoire : le NADH est réoxydé par un composé organique et le rendement n’est que de **2 ATP** par glucose (glycolyse). Fermentation **lactique** (lactobacilles : yaourt), **alcoolique** (levures), **butyrique**, des acides mixtes (E. coli).

Les **milieux de culture** apportent ces besoins ; un milieu sélectif favorise certaines espèces, un milieu différentiel révèle une propriété (par exemple, la fermentation du lactose).

> La croissance exponentielle est une ligne droite en échelle logarithmique ; le métabolisme explique ce que la bactérie consomme et ce qu’elle rejette.

!> L’erreur classique : écrire que la densité optique mesure le nombre de bactéries vivantes. Elle mesure la turbidité, donc les cellules vivantes et mortes ; seule la numération sur boîte compte les vivants.

## Cas pratique
*Situation.* Une culture d’*E. coli* contient 1 000 bactéries par mL au début de la phase exponentielle (g = 20 minutes). On veut estimer la population après 3 heures sans limitation.

*Analyse.* 3 heures = 180 minutes, soit n = 180 / 20 = 9 générations. N = 1 000 × 2^9 = 1 000 × 512 = 512 000 bactéries par mL. Le taux de croissance est µ = ln 2 / 20 = environ 0,035 par minute.

*Conclusion.* En 3 heures, la population est multipliée par 512 et atteint environ 5,1 × 10^5 bactéries par mL, à condition que les nutriments ne s’épuisent pas ; en réalité, la phase stationnaire interviendra plus tôt.`,
          },
          questions: [
            ['Combien de générations en 2 heures pour une bactérie de temps de génération 30 minutes ?', ['2', '4', '6', '8'], 1, 'n = 120 / 30 = 4.'],
            ['Une culture de 100 bactéries se divise 5 fois sans mortalité. Quel est l’effectif final ?', ['500', '1 000', '3 200', '10 000'], 2, 'N = 100 × 2^5 = 3 200.'],
            ['Quelle phase correspond à une droite en échelle logarithmique ?', ['Latence', 'Exponentielle', 'Stationnaire', 'Déclin'], 1, 'La vitesse de croissance est alors constante.'],
            ['En phase stationnaire…', ['Les divisions s’arrêtent totalement et toute cellule meurt immédiatement', 'Le nombre de nouvelles cellules compense approximativement celui des cellules mortes', 'Le temps de génération est minimal', 'Les bactéries sont en adaptation initiale'], 1, 'L’épuisement des nutriments et les déchets équilibrent divisions et morts.'],
            ['Quelle méthode compte uniquement les bactéries vivantes ?', ['La densité optique', 'La numération sur boîte (UFC)', 'La pesée du culot', 'La mesure de la turbidité'], 1, 'Une UFC provient d’une cellule capable de se diviser.'],
            ['Une bactérie qui meurt en présence d’oxygène est…', ['Aérobie stricte', 'Anaérobie stricte', 'Anaérobie facultative', 'Aérotolérante'], 1, 'L’O2 est toxique pour une anaérobie stricte.'],
            ['Quel est le rendement approximatif en ATP de la fermentation d’un glucose ?', ['2', '10', '30', '38 exactement'], 0, 'La fermentation ne repose que sur la glycolyse : 2 ATP nets.'],
            ['Une bactérie utilise la lumière comme énergie et le CO2 comme source de carbone. Elle est…', ['Chimio-organohétérotrophe', 'Photoautotrophe', 'Chimiolithoautotrophe', 'Photohétérotrophe'], 1, 'C’est le cas des cyanobactéries.'],
            ['Quelle bactérie est mésophile ?', ['Une bactérie des sources chaudes à 85 °C', 'Escherichia coli à 37 °C', 'Une bactérie des glaces polaires', 'Une archée des fumeurs noirs'], 1, 'Les mésophiles croissent entre 20 et 45 °C environ.'],
            ['Quel est le temps de génération si une population double toutes les 40 minutes ?', ['20 minutes', '40 minutes', '80 minutes', '160 minutes'], 1, 'C’est par définition la durée d’un doublement.'],
            ['Pourquoi E. coli, anaérobie facultatif, croît-elle mieux en présence d’O2 ?', ['L’O2 est un accepteur final plus efficace en énergie que la fermentation', 'L’O2 est son aliment', 'L’O2 supprime les ribosomes', 'L’O2 active la fermentation lactique'], 0, 'La respiration aérobie donne bien plus d’ATP que la fermentation.'],
            ['Un milieu qui permet de distinguer les bactéries qui fermentent le lactose par un changement de couleur est…', ['Sélectif', 'Différentiel', 'Minimal', 'Stérile'], 1, 'Un milieu différentiel révèle une propriété métabolique par un indicateur.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les virus',
          axe: 'Microbiologie et immunologie — 2e année',
          lecon: {
            titre: 'Parasites intracellulaires obligatoires : structure et cycles viraux',
            cours: `Un **virus** est une particule infectieuse sans métabolisme propre : il ne peut se multiplier qu’à l’intérieur d’une cellule hôte, dont il détourne la machinerie. C’est un **parasite intracellulaire obligatoire**. Hors de la cellule, la particule (le **virion**) est inerte.

## La structure
Un virion comprend toujours :
- un **génome**, constitué d’ADN ou d’ARN (jamais les deux), simple ou double brin ;
- une **capside** protéique faite de **capsomères**, de symétrie hélicoïdale ou icosaédrique ;
- parfois une **enveloppe**, dérivée de membranes de la cellule hôte, portant des glycoprotéines virales (gp120 du VIH, hémagglutinine de la grippe). Les virus enveloppés sont plus fragiles (sensibles aux détergents et à l’alcool) que les virus nus.

## Le cycle viral général
1. **Attachement** : une protéine virale reconnaît un récepteur de la cellule, ce qui explique le **tropisme** (cellules et espèces atteintes).
2. **Pénétration**, puis **décapsidation**.
3. **Réplication** du génome et **expression** des gènes viraux grâce à la machinerie de l’hôte.
4. **Assemblage** des nouveaux virions.
5. **Libération** par lyse de la cellule ou par bourgeonnement (virus enveloppés).

## Les bactériophages : lytique et lysogène
Un **bactériophage** infecte une bactérie. Le cycle **lytique** conduit à la lyse de la bactérie et à la libération de nouveaux phages. Dans le cycle **lysogène**, le génome du phage tempéré (comme le phage lambda) s’intègre dans le chromosome bactérien sous forme de **prophage**, transmis aux cellules filles ; certains stress (UV, par exemple) l’induisent à repasser en cycle lytique. Un prophage peut apporter à la bactérie de nouveaux gènes, comme celui de la toxine diphtérique.

**Hershey et Chase (1952)** ont marqué l’ADN du phage T2 par le phosphore 32 et ses protéines par le soufre 35. Après infection et agitation, le 32P est dans les bactéries et le 35S reste à l’extérieur : c’est **l’ADN** qui porte l’information génétique.

## Les rétrovirus et le VIH
Les rétrovirus ont un génome d’**ARN simple brin** et une enzyme, la **transcriptase inverse**, qui le convertit en ADN double brin. Une **intégrase** insère cet ADN dans le génome de l’hôte (**provirus**). Le VIH se fixe par la gp120 sur le récepteur **CD4** et un corécepteur (CCR5), infectant les lymphocytes T auxiliaires, dont la disparition progressive conduit au **sida**. La transcriptase inverse, sans correction d’erreurs, génère une forte variabilité.

## Le virus de la grippe
Le génome du virus grippal est constitué de **8 segments d’ARN simple brin**. Deux glycoprotéines de surface, l’**hémagglutinine (HA)** et la **neuraminidase (NA)**, définissent les sous-types (H1N1…). Les mutations ponctuelles provoquent la **dérive antigénique**, qui impose de réviser le vaccin chaque année ; le **réassortiment** des segments lors d’une co-infection peut produire un virus nouveau (**cassure antigénique**) à l’origine de pandémies.

## Les agents voisins
Les **viroïdes** sont des ARN circulaires nus infectant les plantes ; les **prions** sont des protéines infectieuses, sans acide nucléique. Ce ne sont pas des virus.

> Un virus apporte un plan (le génome) et emprunte l’usine (la cellule) : sans hôte, aucune réplication.

!> L’erreur classique : dire qu’un virus est un être vivant composé de cellules. Le virus n’est pas une cellule, n’a ni métabolisme ni ribosome, et ne peut ni croître ni se diviser seul.

## Cas pratique
*Situation.* Pour titrer une suspension de phage, on la dilue au 10^-6 (dilution 1 pour 1 000 000), on mélange 0,1 mL de cette dilution à une pelouse de bactéries et on compte 100 plages de lyse (une plage vient d’un seul phage).

*Analyse.* Le titre est le nombre d’unités formant plages (UFP) par mL de la suspension initiale : 100 plages / (0,1 mL × 10^-6) = 100 / 10^-7 = 10^9 UFP par mL.

*Conclusion.* La suspension initiale contient 10^9 UFP par mL. Cette méthode ne compte que les phages infectieux, capables de produire une plage de lyse.`,
          },
          questions: [
            ['Pourquoi un virus est-il dit parasite intracellulaire obligatoire ?', ['Il ne se multiplie que dans une cellule hôte', 'Il vit uniquement dans l’eau', 'Il a un métabolisme propre', 'Il possède des ribosomes'], 0, 'Il n’a pas de machinerie propre de synthèse ni de métabolisme.'],
            ['De quoi une capside est-elle faite ?', ['De lipides', 'De protéines (capsomères)', 'D’ADN', 'De peptidoglycane'], 1, 'La capside est une coque protéique entourant le génome.'],
            ['Quel est l’effet d’un détergent sur un virus enveloppé ?', ['Aucun effet', 'Il dissout l’enveloppe lipidique et inactive le virus', 'Il l’active', 'Il le rend nu et plus résistant'], 1, 'L’enveloppe est une membrane lipidique fragile.'],
            ['Dans le cycle lysogène…', ['La bactérie éclate aussitôt', 'Le génome du phage s’intègre au chromosome sous forme de prophage', 'Le phage détruit la capside', 'Aucun ADN n’est injecté'], 1, 'Le prophage est transmis aux cellules filles lors des divisions.'],
            ['Que montre l’expérience de Hershey et Chase ?', ['Les protéines sont le support de l’hérédité', 'L’ADN est le support de l’information génétique du phage', 'Le soufre est dans l’ADN', 'Les phages n’ont pas de génome'], 1, 'Le 32P (ADN) entre dans la bactérie, le 35S (protéines) reste dehors.'],
            ['Quelle enzyme rétrotranscrit l’ARN du VIH en ADN ?', ['ADN polymérase de la bactérie', 'Transcriptase inverse', 'Hélicase', 'Ligase'], 1, 'La transcriptase inverse fait une copie ADN à partir de l’ARN viral.'],
            ['Quel récepteur le VIH reconnaît-il par la gp120 ?', ['CD8', 'CD4', 'CD19', 'CMH II seul'], 1, 'Le VIH infecte les lymphocytes T qui portent CD4.'],
            ['Pourquoi doit-on réviser chaque année le vaccin antigrippal ?', ['Le virus mute progressivement (dérive antigénique)', 'Le vaccin s’évapore', 'La grippe est bactérienne', 'Le vaccin est un antibiotique'], 0, 'Des mutations de HA et NA modifient les antigènes de surface.'],
            ['Le réassortiment du virus de la grippe est possible parce que…', ['Son génome est segmenté en 8 fragments', 'Il est à ADN', 'Il n’a pas d’enveloppe', 'Il est un prion'], 0, 'Lors d’une co-infection, les segments peuvent être échangés.'],
            ['On titre un phage : 50 plages sont comptées avec 0,1 mL de dilution 10^-5. Quel est le titre de la suspension initiale ?', ['5 × 10^5 UFP/mL', '5 × 10^6 UFP/mL', '5 × 10^7 UFP/mL', '5 × 10^8 UFP/mL'], 2, '50 / (0,1 × 10^-5) = 50 / 10^-6 = 5 × 10^7 UFP/mL.'],
            ['Un prion est…', ['Un virus à ARN', 'Une protéine infectieuse sans acide nucléique', 'Un ARN circulaire', 'Une bactérie sans paroi'], 1, 'Un prion n’a pas de génome et n’est pas un virus.'],
            ['Quelle étape d’un virus enveloppé fait intervenir un bourgeonnement ?', ['L’attachement', 'La libération des virions', 'La décapsidation', 'La transcription inverse'], 1, 'Les virions sortent en emportant un morceau de membrane de la cellule hôte.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'L’immunité innée',
          axe: 'Microbiologie et immunologie — 2e année',
          lecon: {
            titre: 'La première ligne de défense : barrières, phagocytes, complément',
            cours: `L’**immunité innée** est la défense immédiate, non spécifique d’un agent précis, présente dès la naissance et sans mémoire. Elle agit dans les minutes et les heures qui suivent l’infection et prépare l’immunité adaptative.

## Les barrières
Les **barrières physiques et chimiques** empêchent l’entrée des microbes : peau (kératine, acidité), muqueuses et mucus (cils des voies respiratoires), **lysozyme** (larmes, salive), pH acide de l’estomac, flore commensale qui entre en compétition avec les pathogènes.

## Les cellules de l’immunité innée
| Cellule | Rôle principal |
| Neutrophile | Phagocyte abondant, premier arrivé sur le site infectieux |
| Macrophage | Phagocyte tissulaire, sécrète des cytokines, présente des antigènes |
| Cellule dendritique | Capte l’antigène et le présente aux lymphocytes T : pont vers l’immunité adaptative |
| Cellule NK | Tue les cellules infectées ou tumorales |
| Mastocyte, éosinophile | Allergie, défense contre les parasites |

## La reconnaissance du non-soi
Les cellules innées reconnaissent des motifs communs à de nombreux microbes, les **PAMP** (motifs moléculaires associés aux pathogènes), grâce à des **récepteurs de reconnaissance de motifs (PRR)**, dont les **récepteurs de type Toll (TLR)**. Quelques exemples : **LPS** par **TLR4**, **flagelline** par **TLR5**, **ARN double brin** viral par **TLR3**, **ADN bactérien non méthylé (CpG)** par **TLR9**. L’activation des PRR déclenche la production de cytokines inflammatoires.

## La phagocytose
Le phagocyte engloutit le microbe dans un **phagosome**, qui fusionne avec un lysosome en **phagolysosome**. La destruction repose sur l’enzyme NADPH oxydase, qui produit des dérivés réactifs de l’oxygène (**explosion oxydative**), et sur les enzymes lysosomales. Un déficit de la NADPH oxydase est la **granulomatose septique chronique** : infections graves à répétition par des bactéries et des champignons.

## L’inflammation
Elle se traduit par quatre signes classiques : **rougeur, chaleur, tuméfaction, douleur**. Les macrophages sécrètent **IL-1, IL-6, TNF-α** : vasodilatation, perméabilité capillaire accrue, expression de molécules d’adhérence, et fièvre. Des **chimiokines** guident les neutrophiles, qui traversent la paroi du vaisseau (**diapédèse**) jusqu’au foyer. Les anaphylatoxines C3a et C5a y contribuent.

## Le complément
C’est un ensemble d’une trentaine de protéines plasmatiques activées en cascade, par trois voies : **classique** (complexes anticorps-antigène), des **lectines** (sucres microbiens) et **alternative** (surfaces microbiennes). Toutes convergent vers la **C3 convertase**, qui clive C3. Trois effets :
- **Opsonisation** : C3b recouvre le microbe et facilite la phagocytose ;
- **Inflammation** : C3a et C5a attirent les cellules ;
- **Lyse** : C5b à C9 forment le **complexe d’attaque membranaire (MAC)**, un pore dans la membrane du microbe.

## Interférons et cellules NK
Les cellules infectées par un virus sécrètent des **interférons de type I** (α, β), qui induisent un état antiviral dans les cellules voisines. Les cellules **NK** détectent les cellules qui ont perdu leurs molécules du CMH de classe I, souvent modifiées lors d’une infection virale ou d’une tumeur (« reconnaissance du soi manquant »).

> L’immunité innée détecte des motifs, pas des antigènes précis : elle réagit vite, mais sans mémoire.

!> L’erreur classique : dire que l’immunité innée est spécifique d’un seul microbe. Les PRR reconnaissent des motifs partagés par de grandes classes de microbes ; la spécificité fine appartient à l’immunité adaptative.

## Cas pratique
*Situation.* Un patient présente des méningites à *Neisseria meningitidis* à répétition. Le bilan montre un déficit en composant terminal du complément (C5 à C9).

*Analyse.* Les composants C5 à C9 forment le MAC. Sans lui, l’opsonisation par C3b et l’inflammation fonctionnent, mais la lyse directe des bactéries est impossible. Or les *Neisseria*, bactéries Gram négatives à paroi mince, sont particulièrement sensibles à la lyse par le MAC.

*Conclusion.* Le déficit du MAC explique la sensibilité particulière à *Neisseria* : l’immunité innée n’est pas totalement perdue, mais un bras précis (la lyse) manque. D’où l’intérêt d’une vaccination contre le méningocoque chez ces patients.`,
          },
          questions: [
            ['Quelle caractéristique distingue l’immunité innée de l’immunité adaptative ?', ['Elle est spécifique d’un antigène et à mémoire', 'Elle est rapide et sans mémoire', 'Elle n’existe que chez les vertébrés âgés', 'Elle dépend uniquement des anticorps'], 1, 'L’immunité innée agit tout de suite mais ne garde pas de mémoire.'],
            ['Quel récepteur reconnaît le LPS bactérien ?', ['TLR3', 'TLR4', 'TLR5', 'TLR9'], 1, 'TLR4 détecte le lipopolysaccharide des Gram négatifs.'],
            ['Que reconnaît TLR3 ?', ['L’ARN double brin viral', 'La flagelline', 'Le peptidoglycane seul', 'Le LPS'], 0, 'TLR3 est un détecteur d’ARN double brin, signal d’infection virale.'],
            ['Quelles sont les cellules les plus abondantes arrivant en premier sur un site d’infection bactérienne ?', ['Les lymphocytes B', 'Les neutrophiles', 'Les plasmocytes', 'Les hématies'], 1, 'Les neutrophiles sont recrutés dans les premières heures.'],
            ['Quelle molécule recouvre un microbe pour faciliter sa phagocytose ?', ['C3b', 'C5b-9', 'Interféron', 'TNF'], 0, 'Le fragment C3b est un opsonine.'],
            ['Que forme le MAC (C5b à C9) ?', ['Un pore dans la membrane du microbe', 'Une capsule', 'Un anticorps', 'Un récepteur'], 0, 'Le complexe d’attaque membranaire provoque la lyse.'],
            ['Quelle voie d’activation du complément fait intervenir des anticorps ?', ['La voie alternative', 'La voie classique', 'La voie des lectines', 'Aucune'], 1, 'La voie classique est déclenchée par les complexes antigène-anticorps.'],
            ['Quel déficit provoque la granulomatose septique chronique ?', ['Un déficit de NADPH oxydase', 'Un déficit en immunoglobulines', 'Un déficit de CD4', 'Un déficit de C3'], 0, 'Sans explosion oxydative, les phagocytes tuent mal les microbes ingérés.'],
            ['Quel signe n’appartient pas à l’inflammation aiguë classique ?', ['Rougeur', 'Chaleur', 'Douleur', 'Paralysie'], 3, 'Les quatre signes sont rougeur, chaleur, tuméfaction et douleur.'],
            ['Les cellules NK s’activent contre une cellule qui…', ['Exprime beaucoup de CMH I', 'A perdu ses molécules de CMH de classe I', 'Est un globule rouge', 'Est un neutrophile'], 1, 'C’est la reconnaissance du soi manquant.'],
            ['Quel est le rôle des interférons de type I ?', ['Provoquer la lyse directe des bactéries', 'Induire un état antiviral dans les cellules voisines', 'Fabriquer des anticorps', 'Activer la voie classique du complément'], 1, 'Ils limitent la réplication virale dans les cellules voisines.'],
            ['Pourquoi un déficit en C5-C9 rend-il surtout sensible à Neisseria ?', ['Parce que ces bactéries sont tuées surtout par le MAC', 'Parce qu’il supprime les neutrophiles', 'Parce qu’il supprime les anticorps', 'Parce que Neisseria est un virus'], 0, 'Les Neisseria sont particulièrement sensibles à la lyse par le complexe d’attaque membranaire.'],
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
