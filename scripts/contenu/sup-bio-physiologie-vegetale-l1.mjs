// BIOLOGIE ET PHYSIOLOGIE VÉGÉTALES — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-physiologie-vegetale`, classe « L1 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-physiologie-vegetale',
  nom: 'Biologie et physiologie végétales',

  titreMigration: 'BIOLOGIE ET PHYSIOLOGIE VÉGÉTALES L1 BIO — ORGANISATION DE LA PLANTE, CELLULE VÉGÉTALE, GRANDS GROUPES (3 chapitres)',

  motif: `Contenu de la matière bio-physiologie-vegetale de la licence Sciences de la vie,
première année (classe « L1 bio »).

Trois chapitres : l’organisation de la plante (racine, tige, feuille), la cellule végétale,
les grands groupes de végétaux. Chaque chapitre : une leçon rédigée au niveau L1, terminée par
un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’organisation de la plante : racine, tige, feuille',
          axe: 'Biologie et physiologie végétales — 1re année',
          lecon: {
            titre: 'Le plan d’organisation d’une plante à fleurs',
            cours: `Une plante terrestre est fixée dans le sol et vit à l’interface de deux milieux : l’air, où elle capte la lumière et le CO2, et le sol, où elle puise l’eau et les sels minéraux. Cette double contrainte explique son organisation en un **appareil aérien** (tige, feuilles, fleurs) et un **appareil racinaire**.

## Les tissus de la plante
- **Méristèmes** : tissus de cellules indifférenciées qui se divisent. Les **méristèmes primaires** (apicaux, au sommet des tiges et des racines) assurent la croissance en longueur ; les **méristèmes secondaires** (**cambium** et **phellogène**) assurent la croissance en épaisseur.
- **Tissus de revêtement** : l’**épiderme** recouvert d’une **cuticule** cireuse, qui limite la perte d’eau.
- **Tissus fondamentaux** : parenchymes (réserve, photosynthèse), collenchyme et sclérenchyme (soutien).
- **Tissus conducteurs** : le **xylème** et le **phloème**.

| Tissu | Contenu transporté | Sens | Cellules |
| Xylème | Sève brute (eau et sels minéraux) | Des racines vers les feuilles | Vaisseaux : cellules mortes aux parois lignifiées |
| Phloème | Sève élaborée (surtout saccharose) | Des organes sources vers les organes puits | Tubes criblés (vivants) et cellules compagnes |

L’expérience de l’**anneau de Malpighi** (décortication circulaire d’une tige) le prouve : le phloème, retiré avec l’écorce, ne conduit plus la sève élaborée, qui s’accumule et fait gonfler la tige au-dessus de l’anneau.

## La racine
De l’extrémité vers la base, on distingue la **coiffe** (protège le méristème), la **zone d’élongation**, la **zone pilifère** (poils absorbants, zone d’absorption de l’eau et des sels) et la zone de ramification. En coupe : l’**épiderme**, le **cortex**, l’**endoderme** (dont les parois portent le **cadre de Caspary**, une barrière hydrophobe qui oblige l’eau à passer par les cellules), le **péricycle** (qui donne les racines latérales) et le cylindre central avec xylème et phloème. Un système **pivotant** (carotte, chêne) s’oppose à un système **fasciculé** (blé, maïs).

## La tige
Elle porte les feuilles aux **nœuds**, séparés par des **entre-nœuds**. Elle comporte un **bourgeon apical** et des **bourgeons axillaires** (à l’aisselle des feuilles) à l’origine des ramifications. Elle assure le soutien, la conduction et parfois la réserve (pomme de terre, tubercule caulinaire). Ses faisceaux de xylème et de phloème forment des **faisceaux libéroligneux**.

## La feuille
Elle comprend un **limbe** et souvent un **pétiole**. En coupe : épiderme supérieur, **parenchyme palissadique** (cellules allongées, riches en chloroplastes, siège principal de la photosynthèse), **parenchyme lacuneux** (méats, circulation des gaz), épiderme inférieur percé de **stomates**. Les **nervures** contiennent xylème (en haut) et phloème (en bas). Les **stomates** (deux cellules de garde) régulent les échanges de gaz et la **transpiration**.

## Monocotylédones et eudicotylédones
| Caractère | Monocotylédones | Eudicotylédones |
| Cotylédons | 1 | 2 |
| Nervures | Parallèles | Ramifiées |
| Racines | Fasciculées | Pivotantes |
| Faisceaux de la tige | Dispersés | Disposés en cercle |
| Pièces florales | Multiples de 3 | Multiples de 4 ou 5 |

> Une plante pousse par ses extrémités : les méristèmes apicaux allongent, le cambium épaissit.

!> L’erreur classique : inverser les sens de circulation des sèves. La sève brute monte par le xylème ; la sève élaborée circule dans le phloème, des feuilles vers les organes consommateurs ou de réserve, dans les deux sens suivant les saisons.

## Cas pratique
*Situation.* Une coupe transversale de tige montre des faisceaux libéroligneux dispersés sans disposition en cercle ; la feuille de la même plante présente des nervures parallèles et la racine est fasciculée. À quel groupe appartient-elle ? On réalise aussi une décortication annulaire sur la branche d’un arbre.

*Analyse.* Faisceaux dispersés, nervures parallèles, racines fasciculées : ce sont des caractères de **monocotylédone** (comme le maïs). Sur la branche décortiquée, le phloème est supprimé : la sève élaborée ne peut plus descendre, elle s’accumule au bord supérieur de l’anneau qui gonfle, tandis que le xylème, intact, continue à alimenter les feuilles en sève brute à court terme.

*Conclusion.* Le phloème, dans l’écorce, conduit la sève élaborée ; l’arbre dont l’écorce est enlevée sur tout le tour finit par mourir, privé de l’apport de sucres vers ses racines.`,
          },
          questions: [
            ['Quel tissu assure la croissance en épaisseur ?', ['Le méristème apical', 'Le cambium', 'L’épiderme', 'Le xylème'], 1, 'Le cambium et le phellogène sont des méristèmes secondaires.'],
            ['Que transporte le xylème ?', ['La sève élaborée', 'La sève brute (eau et sels minéraux)', 'Le saccharose uniquement', 'Des hormones animales'], 1, 'Le xylème conduit l’eau et les sels minéraux vers les parties aériennes.'],
            ['De quelles cellules est composé le phloème ?', ['Vaisseaux morts lignifiés', 'Tubes criblés et cellules compagnes', 'Trachéides', 'Cellules de garde'], 1, 'Les tubes criblés sont des cellules vivantes assistées de cellules compagnes.'],
            ['Quel rôle joue le cadre de Caspary de l’endoderme ?', ['Faire passer l’eau par les cellules, en bloquant le passage entre elles', 'Absorber la lumière', 'Fabriquer la sève élaborée', 'Ouvrir les stomates'], 0, 'Cette barrière hydrophobe oblige l’eau et les sels à franchir les membranes.'],
            ['Où se trouvent les poils absorbants ?', ['Sur la tige', 'Dans la zone pilifère de la racine', 'Sur la face inférieure de la feuille', 'Dans le bourgeon apical'], 1, 'Ils augmentent la surface d’absorption de l’eau et des sels.'],
            ['Quelle structure régule la transpiration et les échanges gazeux de la feuille ?', ['La cuticule', 'Le stomate', 'Le pétiole', 'La coiffe'], 1, 'Deux cellules de garde ouvrent ou ferment l’ostiole.'],
            ['Quel parenchyme foliaire est le plus riche en chloroplastes ?', ['Le lacuneux', 'Le palissadique', 'L’épiderme', 'Le cortex racinaire'], 1, 'Les cellules allongées du parenchyme palissadique sont le siège principal de la photosynthèse.'],
            ['Quelle est l’organisation des faisceaux de la tige des monocotylédones ?', ['En cercle', 'Dispersés', 'Absents', 'En spirale unique'], 1, 'Chez les eudicotylédones, ils sont disposés en cercle.'],
            ['Quelle plante a un système racinaire fasciculé ?', ['Le chêne', 'Le maïs', 'La carotte', 'Le pissenlit'], 1, 'Le maïs, comme les céréales, est une monocotylédone à racines fasciculées.'],
            ['Que montre l’expérience de l’anneau de Malpighi ?', ['Que le xylème conduit la sève élaborée', 'Que le phloème conduit la sève élaborée', 'Que la tige ne contient pas de vaisseaux', 'Que les feuilles absorbent l’eau'], 1, 'Après décortication, la sève élaborée s’accumule au-dessus de l’anneau.'],
            ['La cuticule limite les pertes d’eau de la plante.', ['Vrai', 'Faux'], 0, 'C’est une couche cireuse qui recouvre l’épiderme des parties aériennes.'],
            ['Où se forment les racines latérales ?', ['Dans la coiffe', 'Dans le péricycle', 'Dans l’épiderme', 'Dans le phloème secondaire'], 1, 'Le péricycle, couche du cylindre central, génère les racines latérales.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La cellule végétale',
          axe: 'Biologie et physiologie végétales — 1re année',
          lecon: {
            titre: 'Paroi, vacuole, plastes : ce qui fait la cellule végétale',
            cours: `Comme la cellule animale, la cellule végétale est eucaryote : noyau, mitochondries, réticulum endoplasmique, appareil de Golgi, ribosomes. Elle s’en distingue par trois structures caractéristiques : la **paroi**, la **grande vacuole** et les **plastes**. Elle n’a pas de centrioles, et ses lysosomes sont remplacés pour une part par la vacuole.

## La paroi pecto-cellulosique
La paroi est située **à l’extérieur de la membrane plasmique**. Elle donne forme et résistance à la cellule, résiste à la pression interne et protège.
- **Lamelle moyenne** : riche en **pectines**, elle cimente deux cellules voisines.
- **Paroi primaire** : fine, extensible, faite de **microfibrilles de cellulose** (glucose β(1→4)) noyées dans une matrice d’**hémicelluloses** et de **pectines**.
- **Paroi secondaire** : épaisse, déposée à l’intérieur de la primaire après la croissance, parfois imprégnée de **lignine** (bois, vaisseaux du xylème), qui la rigidifie.

Les **plasmodesmes** sont des canaux qui traversent les parois et relient les cytoplasmes de cellules voisines, formant un continuum : le **symplasme**. L’espace des parois constitue l’**apoplasme**.

## La vacuole
Entourée d’une membrane, le **tonoplaste**, elle peut occuper **jusqu’à 90 %** du volume d’une cellule mature. Elle stocke l’eau, les ions, les sucres, des pigments (anthocyanes), des déchets et des composés de défense. Elle sert aussi de compartiment de dégradation (équivalent fonctionnel du lysosome).

## Les plastes
Les **plastes** sont des organites entourés d’une double enveloppe, possédant leur propre ADN, issus de **proplastes** et, comme les mitochondries, d’origine **endosymbiotique** (cyanobactérie).
| Plaste | Rôle |
| Chloroplaste | Photosynthèse (chlorophylles) |
| Amyloplaste | Stockage de l’amidon (tubercule, graines) |
| Chromoplaste | Pigments caroténoïdes (fruits, fleurs, carotte) |

Le **chloroplaste** (4 à 10 µm environ) a une double membrane, un **stroma** où se déroulent les réactions de fixation du carbone, et un système de **thylacoïdes** empilés en **grana**, qui portent la **chlorophylle a et b** et la chaîne de transfert d’électrons.

## L’eau et la cellule : potentiel hydrique
L’eau se déplace vers le potentiel hydrique le plus faible. Le **potentiel hydrique** d’une cellule est Ψ = Ψs + Ψp. Ψs, **potentiel osmotique**, est toujours négatif et dépend de la concentration en solutés (Ψs = −i · C · R · T, soit environ −2,44 MPa pour une solution 1 mol/L de soluté non dissocié à 20 °C). Ψp, **pression de turgescence**, est positive : la cellule gonflée pousse sur sa paroi. En eau pure Ψ = 0.

Dans une solution **hypotonique**, l’eau entre, la vacuole gonfle, la membrane plaque la paroi : la cellule est **turgescente**. Dans une solution **hypertonique**, l’eau sort, la membrane se décolle de la paroi : c’est la **plasmolyse**. La **turgescence** maintient les tissus non lignifiés dressés : une plante qui manque d’eau **flétrit**.

> La paroi retient la pression : c’est elle qui permet à la cellule végétale de gonfler sans éclater.

!> L’erreur classique : dire que la cellule végétale n’a pas de mitochondries parce qu’elle a des chloroplastes. Elle a les deux : les chloroplastes fabriquent des sucres, les mitochondries les oxydent pour produire de l’ATP, de jour comme de nuit.

## Cas pratique
*Situation.* Une cellule de pomme de terre a Ψs = −1,0 MPa et une pression de turgescence Ψp = +0,6 MPa. On la plonge dans une solution de saccharose 0,3 mol/L à 20 °C (RT ≈ 2,44 MPa·L/mol, saccharose non dissocié, i = 1). Que se passe-t-il ?

*Analyse.* Potentiel de la cellule : Ψ = −1,0 + 0,6 = **−0,4 MPa**. Potentiel de la solution (pression nulle) : Ψ = Ψs = −0,3 × 2,44 ≈ **−0,73 MPa**. L’eau va vers le potentiel le plus bas : celui de la solution est **plus négatif** que celui de la cellule, donc l’eau **sort** de la cellule.

*Conclusion.* La cellule perd de l’eau jusqu’à ce que son potentiel égale −0,73 MPa : comme son Ψs reste voisin de −1,0 MPa, sa pression de turgescence tombe à environ +0,27 MPa (−0,73 = −1,0 + Ψp). Elle est moins turgescente, mais **pas plasmolysée**, car la solution est moins concentrée que son contenu. Pour obtenir une plasmolyse, il faut une solution dont le Ψs est inférieur à −1,0 MPa, par exemple du saccharose à 0,5 mol/L (Ψs ≈ −1,22 MPa) : la pression de turgescence s’annule et la membrane se décolle de la paroi.`,
          },
          questions: [
            ['De quoi sont faites les microfibrilles de la paroi primaire ?', ['De chitine', 'De cellulose', 'D’amidon', 'De lignine'], 1, 'La cellulose, polymère de glucose β(1→4), forme les microfibrilles.'],
            ['Quel constituant rigidifie la paroi secondaire du bois ?', ['La pectine', 'La lignine', 'Le glycogène', 'Le collagène'], 1, 'La lignine, imprégnant la paroi, la rend rigide et imperméable.'],
            ['Quelle structure relie les cytoplasmes de deux cellules végétales voisines ?', ['Les desmosomes', 'Les plasmodesmes', 'Les jonctions serrées', 'Les centrioles'], 1, 'Les plasmodesmes traversent les parois et forment le symplasme.'],
            ['Quelle est la membrane qui entoure la vacuole ?', ['Le tonoplaste', 'La lamelle moyenne', 'L’enveloppe nucléaire', 'La thylacoïde'], 0, 'Le tonoplaste délimite la grande vacuole centrale.'],
            ['Quel plaste stocke l’amidon ?', ['Le chloroplaste', 'L’amyloplaste', 'Le chromoplaste', 'Le proplaste'], 1, 'On le trouve dans les tubercules et les graines.'],
            ['Où se trouvent les pigments chlorophylliens ?', ['Dans le stroma', 'Dans les membranes des thylacoïdes', 'Dans la vacuole', 'Dans la paroi'], 1, 'Les thylacoïdes portent les chlorophylles et la chaîne de transfert d’électrons.'],
            ['Quelle valeur prend le potentiel hydrique de l’eau pure à pression atmosphérique ?', ['−1 MPa', '0', '+1 MPa', '−100 MPa'], 1, 'Par convention, Ψ = 0 pour l’eau pure.'],
            ['La plasmolyse survient lorsqu’une cellule est placée dans une solution…', ['Hypotonique', 'Hypertonique', 'Isotonique à pression nulle', 'D’eau pure'], 1, 'L’eau sort et la membrane se détache de la paroi.'],
            ['Une cellule a Ψs = −0,8 MPa et Ψp = +0,5 MPa. Quel est son Ψ ?', ['−1,3 MPa', '−0,3 MPa', '+0,3 MPa', '+1,3 MPa'], 1, 'Ψ = Ψs + Ψp = −0,8 + 0,5 = −0,3 MPa.'],
            ['Les chloroplastes possèdent leur propre ADN.', ['Vrai', 'Faux'], 0, 'Comme les mitochondries, ils ont un ADN circulaire hérité de leur origine endosymbiotique.'],
            ['Quelle structure est absente des cellules végétales ?', ['Les mitochondries', 'Les ribosomes', 'Les centrioles', 'Le noyau'], 2, 'Les cellules de plantes à fleurs n’ont pas de centrioles.'],
            ['Quel rôle joue la turgescence ?', ['Elle produit de l’ATP', 'Elle maintient les tissus tendus, et donc la plante dressée', 'Elle fabrique la lignine', 'Elle fixe le CO2'], 1, 'La pression interne plaque la membrane contre la paroi et raidit les tissus.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les grands groupes de végétaux',
          axe: 'Biologie et physiologie végétales — 1re année',
          lecon: {
            titre: 'Des mousses aux plantes à fleurs : la conquête du milieu terrestre',
            cours: `Les **végétaux** (au sens large) regroupent les organismes photosynthétiques eucaryotes. Les **algues** sont des organismes surtout aquatiques, dont les groupes ne forment pas un ensemble monophylétique unique : les algues vertes sont les plus proches des plantes terrestres. Les **plantes terrestres (embryophytes)** ont colonisé le milieu terrestre il y a plus de 400 millions d’années, en acquérant des adaptations à la sécheresse et à la gravité.

## Les adaptations à la vie aérienne
- **Cuticule** et **stomates** : limitent et régulent la perte d’eau.
- **Tissus conducteurs** (xylème et phloème) : transport de l’eau sur de longues distances ; **lignine** : soutien.
- **Racines** : ancrage et absorption.
- **Spores** à paroi résistante, puis **graine** (embryon protégé et réserve) : dissémination hors de l’eau.
- **Pollen** : libère la fécondation de l’eau libre.

## Le cycle de vie : l’alternance de générations
Toutes les plantes alternent une phase **haploïde** (n), le **gamétophyte**, qui produit les gamètes, et une phase **diploïde** (2n), le **sporophyte**, qui produit des spores par méiose. Au fil de l’évolution, le **gamétophyte se réduit** et le **sporophyte devient dominant**.

## Les bryophytes
Mousses, hépatiques, anthocérotes. Ni racines, ni vaisseaux conducteurs vrais : de petite taille, dépendantes de l’humidité. Le **gamétophyte** feuillu est la génération **dominante** ; le sporophyte (capsule sur une soie) y reste fixé et en dépend. La **fécondation** exige de l’**eau** : les gamètes mâles (spermatozoïdes flagellés) nagent jusqu’à l’oosphère. Dissémination par spores.

## Les ptéridophytes (fougères et alliées)
Premières plantes **vasculaires** : xylème, phloème, vraies racines, vraies feuilles. Le **sporophyte** est dominant (la fronde de la fougère) ; il porte des **sores** de sporanges qui libèrent des **spores**. Une spore donne un petit **prothalle** (gamétophyte), indépendant, chlorophyllien. La fécondation dépend encore de l’eau. Pas de graine.

## Les spermatophytes (plantes à graines)
Le gamétophyte est microscopique et vit dans le sporophyte ; la **graine** protège l’embryon, et le **pollen** transporte les gamètes mâles sans eau.
- **Gymnospermes** (« graine nue ») : conifères, ginkgo, cycas. Ovules **non enfermés** dans un ovaire, portés sur des écailles de **cônes**. Pollen transporté surtout par le vent.
- **Angiospermes** (« graine dans un contenant ») : plantes à fleurs, de loin le groupe le plus diversifié. L’ovule est enfermé dans un **ovaire** qui devient le **fruit** ; **fleur** pour la reproduction ; **double fécondation** (une pour l’embryon, une pour l’albumen, le tissu nourricier de la graine). La pollinisation passe par les insectes, d’autres animaux, le vent ou l’eau.

| Groupe | Vaisseaux | Génération dominante | Graine | Fleur et fruit |
| Bryophytes | Non | Gamétophyte | Non | Non |
| Ptéridophytes | Oui | Sporophyte | Non | Non |
| Gymnospermes | Oui | Sporophyte | Oui, nue | Non |
| Angiospermes | Oui | Sporophyte | Oui, dans un fruit | Oui |

> De la mousse à la fleur, le gamétophyte rétrécit, le sporophyte grandit, et l’eau libre cesse d’être nécessaire à la fécondation.

!> L’erreur classique : ranger les fougères avec les mousses sous prétexte qu’elles aiment l’humidité et ne font pas de fleurs. Les fougères possèdent des vaisseaux et un sporophyte dominant : elles sont plus proches des plantes à graines.

## Cas pratique
*Situation.* On rapporte quatre échantillons : A, plantule feuillue minuscule portant une capsule sur une soie, sans vaisseaux ; B, grande fronde avec des sores bruns sous les pennes ; C, rameau portant des cônes dont les écailles portent des graines apparentes ; D, branche avec fleurs et fruits charnus. Les classer.

*Analyse.* A : pas de vaisseaux, sporophyte (capsule) dépendant du gamétophyte feuillu : **bryophyte** (mousse). B : plante vasculaire à sores, sans graine : **ptéridophyte** (fougère). C : graines portées sur des écailles de cône, non enfermées : **gymnosperme** (conifère). D : fleurs et fruits : **angiosperme**.

*Conclusion.* Ces quatre échantillons illustrent l’ordre d’apparition évolutive des innovations : vaisseaux (B), graine (C), puis fleur et fruit (D).`,
          },
          questions: [
            ['Chez quel groupe le gamétophyte est-il la génération dominante ?', ['Fougères', 'Bryophytes', 'Gymnospermes', 'Angiospermes'], 1, 'Chez les mousses, le gamétophyte feuillu est la plante visible.'],
            ['Quelle innovation apparaît avec les ptéridophytes ?', ['La fleur', 'Les tissus vasculaires', 'Le fruit', 'La graine'], 1, 'Les fougères sont les premières plantes à vaisseaux de la série présentée ici.'],
            ['Qu’appelle-t-on sores chez la fougère ?', ['Des amas de sporanges', 'Des racines', 'Des fleurs', 'Des graines'], 0, 'Les sores, sous les frondes, contiennent les sporanges qui libèrent les spores.'],
            ['Quelle plante n’a pas de graine ?', ['Le pin', 'Le blé', 'La fougère', 'Le chêne'], 2, 'Les fougères se dispersent par spores.'],
            ['Les gymnospermes sont caractérisés par…', ['Des fleurs et des fruits', 'Des graines nues, non enfermées dans un ovaire', 'L’absence de tissus vasculaires', 'Un gamétophyte dominant'], 1, 'Les ovules sont portés à l’air libre sur des écailles, par exemple de cônes.'],
            ['La double fécondation est caractéristique…', ['Des mousses', 'Des fougères', 'Des gymnospermes', 'Des angiospermes'], 3, 'Une fécondation forme l’embryon, l’autre l’albumen.'],
            ['Chez les angiospermes, le fruit provient…', ['Du pollen', 'De l’ovaire', 'De la racine', 'Des stomates'], 1, 'L’ovaire, qui contient les ovules, se transforme en fruit.'],
            ['Quelle plante est une gymnosperme ?', ['Le sapin', 'La tomate', 'Le maïs', 'La rose'], 0, 'Les conifères, dont le sapin, sont des gymnospermes.'],
            ['La fécondation des mousses nécessite de l’eau.', ['Vrai', 'Faux'], 0, 'Les spermatozoïdes flagellés nagent jusqu’à l’oosphère.'],
            ['Quelle phase du cycle est haploïde ?', ['Le sporophyte', 'Le gamétophyte', 'Le zygote', 'L’embryon'], 1, 'Le gamétophyte (n) produit les gamètes ; le sporophyte (2n) produit les spores.'],
            ['Quelle adaptation permet aux plantes à graines de se passer d’eau libre pour la fécondation ?', ['Les stomates', 'Le pollen', 'Les poils absorbants', 'La cuticule'], 1, 'Le grain de pollen transporte les gamètes mâles par le vent ou les animaux.'],
            ['Dans l’évolution des plantes, le gamétophyte…', ['Devient de plus en plus grand', 'Se réduit, le sporophyte devenant dominant', 'Disparaît chez les mousses', 'Reste identique'], 1, 'Du gamétophyte dominant des mousses au gamétophyte microscopique des plantes à graines.'],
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
