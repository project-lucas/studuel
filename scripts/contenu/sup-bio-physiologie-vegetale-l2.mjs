// BIOLOGIE ET PHYSIOLOGIE VÉGÉTALES — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-physiologie-vegetale`, classe « L2 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-physiologie-vegetale',
  nom: 'Biologie et physiologie végétales',

  titreMigration: 'BIOLOGIE ET PHYSIOLOGIE VÉGÉTALES L2 BIO — PHOTOSYNTHÈSE, EAU ET MINÉRAUX, HORMONES, REPRODUCTION (4 chapitres)',

  motif: `Contenu de la matière bio-physiologie-vegetale de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Quatre chapitres : la photosynthèse, la nutrition hydrique et minérale, les hormones
végétales, la reproduction des plantes à fleurs. Chaque chapitre : une leçon rédigée au
niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La photosynthèse',
          axe: 'Biologie et physiologie végétales — 2e année',
          lecon: {
            titre: 'De la lumière au sucre : phase photochimique et cycle de Calvin',
            cours: `La photosynthèse convertit l’énergie lumineuse en énergie chimique : à partir de CO2 et d’eau, la cellule végétale synthétise des glucides et libère du dioxygène. Elle se déroule dans le **chloroplaste** et se décompose en deux phases couplées : une phase **photochimique** (membranes des thylakoïdes) qui produit de l’ATP et du NADPH, et une phase **biochimique** (stroma) qui utilise cet ATP et ce NADPH pour fixer le carbone.

## La phase photochimique
| Élément | Localisation | Rôle |
| Photosystème II (PSII, centre P680) | Thylakoïde | Absorbe la lumière, oxyde l’eau (photolyse) et libère O2 |
| Plastoquinone, cytochrome b6f, plastocyanine | Thylakoïde | Chaîne de transfert d’électrons, pompage de protons vers la lumière du thylakoïde |
| Photosystème I (PSI, centre P700) | Thylakoïde | Réexcite les électrons, qui vont à la ferrédoxine |
| Ferrédoxine-NADP réductase | Côté stroma | Réduit NADP+ en NADPH |
| ATP synthase | Thylakoïde | Utilise le gradient de protons pour synthétiser l’ATP (photophosphorylation) |

Le trajet des électrons de l’eau vers le NADP+ est appelé **schéma en Z**. La photolyse de l’eau libère des protons dans la lumière du thylakoïde et l’oxygène de la photosynthèse provient de l’**eau**, pas du CO2. Le gradient de protons ainsi créé entraîne l’ATP synthase, selon le même principe chimiosmotique que dans la mitochondrie.

## Le cycle de Calvin-Benson
Il se déroule dans le stroma en trois temps :
1. **Carboxylation** : la **Rubisco** (ribulose-1,5-bisphosphate carboxylase/oxygénase) fixe le CO2 sur le ribulose-1,5-bisphosphate (RuBP, 5 carbones) ; le produit instable se scinde en deux molécules d’acide 3-phosphoglycérique (3-PGA, 3 carbones).
2. **Réduction** : le 3-PGA est phosphorylé (ATP) puis réduit (NADPH) en glycéraldéhyde-3-phosphate (G3P).
3. **Régénération** du RuBP, qui consomme de l’ATP.

Pour fixer **trois CO2**, le cycle consomme **9 ATP et 6 NADPH** et produit une molécule de G3P nette (cinq G3P sur six servent à régénérer le RuBP). Pour un hexose, il faut donc **6 CO2, 18 ATP et 12 NADPH**.

## La photorespiration et les plantes C4 et CAM
La Rubisco a aussi une activité **oxygénase** : quand l’O2 est abondant et le CO2 rare (forte chaleur, stomates fermés), elle fixe l’O2 sur le RuBP. La **photorespiration** qui s’ensuit consomme de l’énergie et libère du CO2 : elle diminue le rendement. Deux adaptations la limitent :
- **Plantes C4** (maïs, canne à sucre) : le CO2 est d’abord fixé dans les cellules du mésophylle par la **PEP carboxylase** (qui n’a pas d’activité oxygénase) en un acide à 4 carbones, transporté vers les cellules de la gaine périvasculaire, où il libère du CO2 pour la Rubisco. La séparation est **spatiale**.
- **Plantes CAM** (cactus, ananas) : les stomates s’ouvrent la **nuit** pour fixer le CO2 en acide malique stocké dans la vacuole, puis le cycle de Calvin fonctionne le jour stomates fermés. La séparation est **temporelle**.

## Les facteurs qui limitent la photosynthèse
L’intensité photosynthétique augmente avec la lumière jusqu’à un **plateau de saturation** ; au **point de compensation lumineuse**, la photosynthèse compense exactement la respiration (échange net de CO2 nul). La concentration en CO2, la température et la disponibilité en eau (fermeture des stomates) interviennent aussi. On sépare les pigments (chlorophylles a et b, caroténoïdes) par chromatographie ; le **spectre d’action** coïncide globalement avec le spectre d’absorption de la chlorophylle (pics dans le bleu et le rouge).

> La phase photochimique fabrique l’ATP et le NADPH, le cycle de Calvin les dépense pour construire du sucre à partir du CO2.

!> L’erreur classique : écrire que l’O2 dégagé provient du CO2. Il provient de la photolyse de l’eau, ce que prouve l’usage d’eau marquée à l’isotope 18 de l’oxygène.

## Cas pratique
*Situation.* On veut estimer le coût énergétique de la synthèse d’une molécule de glucose (6 carbones) par le cycle de Calvin, sans photorespiration.

*Analyse.* Un glucose contient 6 carbones, donc il faut fixer 6 CO2. Le cycle fixe 3 CO2 pour 9 ATP et 6 NADPH : pour 6 CO2, on double, soit 18 ATP et 12 NADPH. Chaque NADPH exige 2 électrons issus de l’eau : 12 NADPH correspondent à 24 électrons, soit 6 molécules d’O2 libérées (4 électrons par O2).

*Conclusion.* La synthèse d’un glucose coûte 18 ATP et 12 NADPH et libère 6 O2, ce qui correspond à l’équation 6 CO2 + 6 H2O donne C6H12O6 + 6 O2.`,
          },
          questions: [
            ['Quelle est l’origine de l’oxygène libéré par la photosynthèse ?', ['Le CO2', 'L’eau', 'Le glucose', 'Le NADPH'], 1, 'La photolyse de l’eau au niveau du photosystème II libère l’O2.'],
            ['Où se déroule le cycle de Calvin ?', ['Dans la lumière du thylakoïde', 'Dans le stroma du chloroplaste', 'Dans la matrice mitochondriale', 'Dans le cytosol'], 1, 'Les enzymes du cycle de Calvin sont solubles dans le stroma.'],
            ['Quelle enzyme fixe le CO2 sur le RuBP ?', ['La PEP carboxylase', 'La Rubisco', 'L’ATP synthase', 'La catalase'], 1, 'La Rubisco catalyse la carboxylation du RuBP en deux molécules de 3-PGA.'],
            ['Combien d’ATP et de NADPH faut-il pour fixer 3 CO2 dans le cycle de Calvin ?', ['3 ATP et 3 NADPH', '6 ATP et 9 NADPH', '9 ATP et 6 NADPH', '12 ATP et 12 NADPH'], 2, 'Le cycle consomme 9 ATP et 6 NADPH pour produire un G3P net à partir de 3 CO2.'],
            ['Combien d’ATP faut-il pour synthétiser un hexose par le cycle de Calvin ?', ['9', '12', '18', '36'], 2, 'Un hexose demande 6 CO2, soit deux tours à 9 ATP.'],
            ['Quel est le rôle du gradient de protons à travers la membrane du thylakoïde ?', ['Il réduit le NADP+', 'Il fait fonctionner l’ATP synthase', 'Il fixe le CO2', 'Il clive l’eau'], 1, 'Le retour des protons par l’ATP synthase permet la synthèse d’ATP.'],
            ['Chez une plante C4, la première fixation du CO2 est assurée par…', ['La Rubisco dans la gaine périvasculaire', 'La PEP carboxylase dans le mésophylle', 'La catalase', 'La plastocyanine'], 1, 'La PEP carboxylase fixe le CO2 sous forme d’acide à 4 carbones, sans activité oxygénase.'],
            ['Quelle plante ouvre ses stomates la nuit pour fixer le CO2 ?', ['Le blé', 'Le maïs', 'Le cactus', 'Le haricot'], 2, 'Les plantes CAM stockent le CO2 en acide malique la nuit, ce qui limite la perte d’eau.'],
            ['Que se passe-t-il au point de compensation lumineuse ?', ['La photosynthèse est nulle', 'La photosynthèse égale la respiration', 'La photosynthèse est maximale', 'Les stomates sont fermés'], 1, 'Le bilan net d’échange de CO2 est nul : la fixation compense la respiration.'],
            ['Par temps très chaud, stomates fermés, quel processus augmente ?', ['La photorespiration', 'La photolyse', 'La fermentation alcoolique', 'La fixation C4 chez le blé'], 0, 'Le CO2 baisse et l’O2 monte dans la feuille : la Rubisco fixe plus d’O2.'],
            ['On éclaire des chloroplastes isolés en l’absence de CO2 : que s’accumule-t-il dans le stroma ?', ['Du glucose', 'De l’ATP et du NADPH', 'Du RuBP consommé', 'De l’amidon'], 1, 'Sans CO2, le cycle de Calvin ne consomme pas l’ATP et le NADPH produits par la phase photochimique.'],
            ['Dans la chaîne photochimique, quelle molécule est directement réduite en NADPH ?', ['Le NADP+', 'Le FAD', 'La plastoquinone', 'Le cytochrome b6f'], 0, 'La ferrédoxine-NADP réductase transfère les électrons de la ferrédoxine au NADP+.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La nutrition hydrique et minérale',
          axe: 'Biologie et physiologie végétales — 2e année',
          lecon: {
            titre: 'Du sol à la feuille : le potentiel hydrique et les éléments minéraux',
            cours: `Une plante prélève dans le sol l’eau et les ions minéraux, les conduit jusqu’aux feuilles et en perd la majeure partie par transpiration. Ce transport s’explique par des différences de **potentiel hydrique**.

## Le potentiel hydrique
Le potentiel hydrique **Ψ** (en mégapascals, MPa) mesure la tendance de l’eau à quitter un compartiment. L’eau se déplace spontanément vers le **potentiel le plus bas**. Pour une cellule : Ψ = Ψs + Ψp, où **Ψs** est le potentiel osmotique (toujours négatif, il traduit la présence de solutés) et **Ψp** le potentiel de pression (positif quand la cellule est turgescente). L’eau pure à pression atmosphérique a Ψ = 0. Pour une solution idéale, Ψs = − R × T × C (à 20 °C, R × T vaut environ 2,44 MPa par mole par litre).
- Une cellule **turgescente** a un Ψp positif ; en **plasmolyse** (solution externe hypertonique), la membrane se décolle de la paroi et Ψp tend vers 0.
- Le gradient de Ψ va du **sol** (peu négatif) à la **racine**, au **xylème**, à la **feuille**, puis à l’**atmosphère** (très négatif).

## Le trajet de l’eau dans la racine
L’eau entre par les poils absorbants puis traverse le cortex par la voie **apoplastique** (parois), **symplastique** (plasmodesmes) ou transmembranaire (aquaporines). À l’**endoderme**, la **bande de Caspary**, imprégnée de subérine, bloque la voie apoplastique : l’eau et les ions doivent traverser une membrane, ce qui permet à la plante de contrôler ce qui entre dans le cylindre central.

## La montée de la sève brute
La sève brute (eau et ions) monte dans le **xylème** (vaisseaux morts) essentiellement par **aspiration** : la transpiration crée une tension en haut, transmise par la **cohésion** des molécules d’eau (théorie de la cohésion-tension). La poussée racinaire n’y contribue que faiblement. La sève élaborée (sucres) circule dans le **phloème** des feuilles vers les organes consommateurs (théorie du flux de masse, de la source vers le puits).

## La transpiration et les stomates
L’eau s’évapore surtout par les **stomates**, délimités par deux **cellules de garde**. Leur ouverture dépend de la turgescence : l’entrée de potassium accroît la pression osmotique, l’eau entre, les cellules gonflent et ouvrent l’ostiole. En cas de déficit hydrique, l’**acide abscissique** provoque la fermeture. Le stomate arbitre entre perte d’eau et entrée de CO2.

## Les éléments minéraux
| Catégorie | Éléments | Exemples de rôle |
| Macroéléments | N, P, K, Ca, Mg, S | N : protéines et chlorophylle ; P : ATP, acides nucléiques ; K : osmorégulation ; Mg : centre de la chlorophylle |
| Oligoéléments | Fe, Mn, Zn, Cu, B, Mo, Cl, Ni | Fe : cytochromes et chlorophylle ; Mo : nitrate réductase |

Une carence se lit sur les feuilles : le **jaunissement des feuilles âgées** (chlorose) évoque un manque d’azote ou de magnésium (éléments mobiles dans la plante), celui des jeunes feuilles un manque de fer ou de soufre (peu mobiles). L’azote est absorbé surtout sous forme de **nitrate** (réduit en nitrite par la nitrate réductase, puis en ammonium par la nitrite réductase). Les **légumineuses** s’associent à des bactéries (rhizobiums) dans des nodosités ; la **nitrogénase** réduit le diazote atmosphérique en ammonium. Les **mycorhizes**, associations avec des champignons, améliorent l’absorption du phosphore et de l’eau.

> L’eau suit un gradient de potentiel hydrique, tiré par la transpiration ; la bande de Caspary impose le filtre cellulaire aux ions.

!> L’erreur classique : croire que l’eau monte dans le xylème poussée par le bas. Pour un grand arbre, c’est l’aspiration créée par la transpiration qui prédomine.

## Cas pratique
*Situation.* Une cellule de racine a un Ψs de − 0,8 MPa et un Ψp de 0,5 MPa. On la plonge dans une solution dont le Ψ vaut − 0,5 MPa (sans pression).

*Analyse.* Ψ de la cellule = Ψs + Ψp = − 0,8 + 0,5 = − 0,3 MPa. Le Ψ de la solution (− 0,5 MPa) est plus bas que celui de la cellule (− 0,3 MPa). L’eau se déplace vers le potentiel le plus bas, donc elle sort de la cellule.

*Conclusion.* La cellule perd de l’eau : Ψp diminue jusqu’à l’équilibre des potentiels. Si la perte est forte, la cellule se plasmolyse. Pour qu’elle absorbe de l’eau, il faudrait une solution de Ψ supérieur à − 0,3 MPa.`,
          },
          questions: [
            ['Dans quel sens l’eau se déplace-t-elle spontanément ?', ['Vers le potentiel hydrique le plus haut', 'Vers le potentiel hydrique le plus bas', 'Toujours vers la racine', 'Toujours vers la vacuole'], 1, 'L’eau va des potentiels les plus élevés vers les plus bas.'],
            ['Une cellule a Ψs = − 1,0 MPa et Ψp = 0,4 MPa. Quel est son potentiel hydrique ?', ['− 1,4 MPa', '− 0,6 MPa', '0,6 MPa', '1,4 MPa'], 1, 'Ψ = Ψs + Ψp = − 1,0 + 0,4 = − 0,6 MPa.'],
            ['Quelle structure bloque la voie apoplastique dans la racine ?', ['Les stomates', 'La bande de Caspary de l’endoderme', 'Les poils absorbants', 'Les plasmodesmes'], 1, 'La bande de Caspary, imprégnée de subérine, impose le passage par le symplasme.'],
            ['Quelle théorie explique la montée de la sève brute dans un grand arbre ?', ['La poussée racinaire seule', 'La cohésion-tension', 'Le flux de masse de Münch', 'La diffusion simple'], 1, 'La transpiration crée une tension transmise par la cohésion des molécules d’eau.'],
            ['Quel tissu conduit la sève brute ?', ['Le phloème', 'Le xylème', 'Le parenchyme palissadique', 'L’épiderme'], 1, 'Le xylème conduit l’eau et les ions des racines vers les feuilles.'],
            ['Quelle hormone provoque la fermeture des stomates en cas de sécheresse ?', ['L’auxine', 'L’acide abscissique', 'La gibbérelline', 'La cytokinine'], 1, 'L’acide abscissique déclenche la perte de turgescence des cellules de garde.'],
            ['Pourquoi les stomates s’ouvrent-ils quand les cellules de garde absorbent du potassium ?', ['La paroi se dissout', 'Le Ψs baisse, l’eau entre et la turgescence augmente', 'Le CO2 se fixe sur la paroi', 'Les chloroplastes disparaissent'], 1, 'L’entrée de solutés abaisse Ψs, l’eau pénètre et les cellules gonflent.'],
            ['Quel élément minéral est le constituant central de la chlorophylle ?', ['Le fer', 'Le magnésium', 'Le calcium', 'Le potassium'], 1, 'Le magnésium occupe le centre du noyau porphyrique de la chlorophylle.'],
            ['Des feuilles âgées jaunissent tandis que les jeunes feuilles restent vertes. Quelle carence est la plus vraisemblable ?', ['Fer', 'Azote', 'Soufre', 'Bore'], 1, 'L’azote est mobile : la plante le reprend dans les feuilles âgées pour les jeunes.'],
            ['Que catalyse la nitrogénase des bactéries des nodosités ?', ['La réduction du nitrate', 'La réduction du N2 en ammonium', 'La photolyse de l’eau', 'La fixation du CO2'], 1, 'La nitrogénase transforme le diazote atmosphérique en ammonium.'],
            ['On place une cellule végétale dans une solution fortement hypertonique. Qu’observe-t-on ?', ['La turgescence augmente', 'La plasmolyse', 'L’éclatement de la cellule', 'Rien'], 1, 'L’eau sort, le protoplaste se rétracte et se décolle de la paroi.'],
            ['Quelle voie de l’eau passe par les plasmodesmes ?', ['La voie apoplastique', 'La voie symplastique', 'La voie du xylème', 'La voie gazeuse'], 1, 'La voie symplastique relie les cytoplasmes des cellules par les plasmodesmes.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les hormones végétales',
          axe: 'Biologie et physiologie végétales — 2e année',
          lecon: {
            titre: 'Des messagers pour grandir, fleurir, mûrir : les phytohormones',
            cours: `Les **hormones végétales** (ou phytohormones) sont des molécules actives à très faible concentration, produites dans un organe et agissant sur celui-ci ou à distance. Contrairement aux hormones animales, elles ne sont pas fabriquées par des glandes spécialisées, et un même effet résulte presque toujours de l’**équilibre** entre plusieurs hormones plutôt que d’une seule.

## Les grandes familles
| Hormone | Sites de synthèse | Effets principaux |
| Auxine (AIA) | Apex de la tige, jeunes feuilles | Élongation cellulaire, tropismes, dominance apicale, racines adventives |
| Gibbérellines | Jeunes feuilles, graines | Élongation de la tige, germination, levée de dormance |
| Cytokinines | Extrémité des racines | Division cellulaire, retard de la sénescence, bourgeons latéraux |
| Acide abscissique (ABA) | Feuilles, racines | Dormance, fermeture des stomates, réponse au stress |
| Éthylène | Tous les tissus (gaz) | Maturation des fruits, abscission, sénescence |

## L’auxine et les tropismes
La croissance des coléoptiles vers la lumière (**phototropisme**) a été analysée par Darwin, puis par Went : l’auxine produite à l’apex migre du côté **ombragé**, où elle stimule davantage l’élongation. La tige se courbe donc vers la lumière. Le **transport polarisé** de l’auxine, de l’apex vers la base, repose sur des transporteurs d’efflux (protéines PIN). La **théorie de la croissance acide** explique l’action : l’auxine active des pompes à protons de la membrane plasmique, l’acidification de la paroi relâche les liaisons entre les fibres, et la turgescence étire alors la cellule. La **dominance apicale** désigne l’inhibition des bourgeons latéraux par l’auxine de l’apex : couper l’apex lève cette inhibition et la plante se ramifie.

## Gibbérellines, cytokinines et leur équilibre
Les gibbérellines provoquent l’allongement des entre-nœuds ; à la germination d’une graine de céréale, elles déclenchent dans la couche à aleurone la synthèse d’**amylase**, qui libère les sucres de l’albumen. Les cytokinines stimulent la division cellulaire. **En culture in vitro**, le rapport auxine sur cytokinine commande l’organogenèse (Skoog et Miller) : un rapport **élevé** favorise la formation de racines, un rapport **faible** celle de tiges feuillées, un rapport intermédiaire un amas de cellules indifférenciées (cal).

## Acide abscissique et éthylène
L’ABA maintient la dormance des graines et provoque la fermeture des stomates lors d’un déficit hydrique. L’**éthylène** est un gaz qui déclenche la maturation des fruits **climactériques** (tomate, banane, pomme), caractérisés par un pic de respiration et de production d’éthylène ; il intervient aussi dans l’abscission des feuilles et des fruits. Un seul fruit mûr dans un sac accélère la maturation des fruits voisins parce que l’éthylène diffuse. À noter que les **brassinostéroïdes** (élongation) et les **jasmonates** (défense contre les agresseurs) complètent cette liste.

## Les récepteurs
Les phytohormones agissent par des récepteurs : celui de l’éthylène est lié au réticulum endoplasmique ; celui de l’auxine est une protéine d’ubiquitination (TIR1) qui conduit à la dégradation de répresseurs de la transcription. Par exemple, l’auxine active des gènes en levant leur inhibition.

> Une phytohormone ne se comprend que dans un équilibre : auxine et cytokinines s’opposent sur les bourgeons, gibbérellines et ABA s’opposent sur la germination.

!> L’erreur classique : dire que l’auxine s’accumule du côté éclairé. Elle migre du côté ombragé, ce qui explique que ce côté croisse plus vite et que la tige se courbe vers la lumière.

## Cas pratique
*Situation.* Pour une culture in vitro de tabac, on prépare trois milieux : A (beaucoup d’auxine, peu de cytokinine), B (peu d’auxine, beaucoup de cytokinine), C (quantités égales).

*Analyse.* Le rapport auxine sur cytokinine est élevé en A, faible en B et voisin de 1 en C. D’après Skoog et Miller, un rapport élevé oriente vers la formation de racines, un rapport faible vers celle de tiges feuillées.

*Conclusion.* On obtient des racines en A, des tiges feuillées en B et un cal peu différencié en C. Le destin de l’organe dépend donc de la proportion des hormones et non de la présence d’une seule.`,
          },
          questions: [
            ['Quelle hormone est responsable de la dominance apicale ?', ['La cytokinine', 'L’auxine', 'L’éthylène', 'L’acide abscissique'], 1, 'L’auxine de l’apex inhibe le développement des bourgeons latéraux.'],
            ['Dans le phototropisme, où l’auxine s’accumule-t-elle ?', ['Du côté éclairé', 'Du côté ombragé', 'Uniquement dans les racines', 'Dans les feuilles âgées'], 1, 'L’auxine migre du côté ombragé, qui s’allonge davantage.'],
            ['Quelle hormone est un gaz impliqué dans la maturation des fruits climactériques ?', ['L’auxine', 'La gibbérelline', 'L’éthylène', 'La cytokinine'], 2, 'L’éthylène déclenche et coordonne la maturation de la banane ou de la tomate.'],
            ['Quelle hormone déclenche la synthèse d’amylase dans la couche à aleurone lors de la germination des céréales ?', ['L’éthylène', 'La gibbérelline', 'L’ABA', 'L’auxine'], 1, 'Les gibbérellines induisent l’amylase qui libère les sucres de l’albumen.'],
            ['En culture in vitro, un rapport auxine sur cytokinine élevé favorise…', ['La formation de racines', 'La formation de tiges feuillées', 'La mort des cellules', 'La maturation d’un fruit'], 0, 'Skoog et Miller : un rapport élevé oriente vers les racines.'],
            ['En culture in vitro, un rapport auxine sur cytokinine faible favorise…', ['La formation de racines', 'La formation de tiges feuillées', 'L’abscission', 'La dormance'], 1, 'Un rapport faible en faveur de la cytokinine oriente vers les bourgeons et les tiges feuillées.'],
            ['Que se passe-t-il si l’on coupe l’apex d’une tige ?', ['Les bourgeons latéraux se développent', 'La tige s’allonge plus vite', 'Les racines meurent', 'Les feuilles tombent'], 0, 'La source d’auxine disparaît : la dominance apicale est levée.'],
            ['Quelle hormone maintient la dormance d’une graine ?', ['La gibbérelline', 'L’acide abscissique', 'La cytokinine', 'L’éthylène'], 1, 'L’ABA inhibe la germination ; les gibbérellines la favorisent.'],
            ['Dans la théorie de la croissance acide, l’auxine provoque…', ['Une alcalinisation de la paroi', 'Une acidification de la paroi par des pompes à protons', 'La synthèse de chlorophylle', 'Un raidissement de la paroi'], 1, 'La paroi acidifiée se relâche et la turgescence étire la cellule.'],
            ['On place une pomme mûre dans un sac avec des bananes vertes : elles mûrissent plus vite. Pourquoi ?', ['La pomme dégage de l’éthylène', 'La pomme dégage de l’auxine liquide', 'Les bananes manquent d’eau', 'Le sac produit de l’ABA'], 0, 'L’éthylène gazeux diffuse et déclenche la maturation des fruits voisins.'],
            ['Quelle hormone retarde la sénescence des feuilles ?', ['L’éthylène', 'La cytokinine', 'L’acide abscissique', 'Le jasmonate'], 1, 'Les cytokinines retardent la dégradation de la chlorophylle et la sénescence.'],
            ['Quelle propriété distingue les phytohormones des hormones animales ?', ['Elles ne sont pas fabriquées par des glandes spécialisées', 'Elles n’agissent jamais à faible dose', 'Elles sont toujours des protéines', 'Elles n’ont aucun récepteur'], 0, 'Les phytohormones sont produites par divers tissus et agissent à très faible concentration.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La reproduction des plantes à fleurs',
          axe: 'Biologie et physiologie végétales — 2e année',
          lecon: {
            titre: 'De la fleur à la graine : gamétophytes et double fécondation',
            cours: `Chez les **angiospermes**, la reproduction sexuée a lieu dans la **fleur**. Le cycle est **haplodiplophasique** : le **sporophyte** (la plante, 2n) produit par méiose des spores, qui donnent des **gamétophytes** haploïdes (n), très réduits, lesquels produisent les gamètes.

## La fleur
Une fleur complète comporte, de l’extérieur vers l’intérieur : les **sépales** (calice), les **pétales** (corolle), les **étamines** (organe mâle : filet et anthère) et le **pistil** formé d’un ou plusieurs **carpelles** (stigmate, style, ovaire contenant les **ovules**). Une fleur est **hermaphrodite** si elle porte étamines et carpelles, **unisexuée** sinon.

## Le gamétophyte mâle : le grain de pollen
Dans les anthères, des cellules mères subissent la **méiose** et donnent quatre **microspores** haploïdes. Chaque microspore subit une **mitose** et devient un grain de pollen à **deux cellules** : une cellule **végétative** et une cellule **générative**, qui se divise en deux **gamètes mâles** (cellules spermatiques), soit avant la libération du pollen, soit dans le tube pollinique.

## Le gamétophyte femelle : le sac embryonnaire
Dans l’ovule, une cellule mère de mégaspores subit la méiose et donne quatre **mégaspores** ; **trois dégénèrent** et la quatrième subit trois mitoses successives pour donner un **sac embryonnaire à huit noyaux et sept cellules** :
- l’**oosphère** (gamète femelle) entourée de deux synergides ;
- la **cellule centrale**, qui renferme **deux noyaux polaires** ;
- trois cellules antipodes.

## Pollinisation et double fécondation
La **pollinisation** est le transport du pollen sur le stigmate (vent, insectes…). Le grain germe : le tube pollinique pénètre dans le style puis atteint l’ovule par le micropyle. La **double fécondation**, propre aux angiospermes, associe :
| Gamète mâle | Gamète femelle | Produit | Ploïdie |
| Premier gamète | Oosphère | Zygote, futur embryon | 2n |
| Second gamète | Cellule centrale (2 noyaux polaires) | Albumen, tissu nourricier | 3n |

## De l’ovule à la graine, de l’ovaire au fruit
L’ovule fécondé devient la **graine** (embryon, albumen ou cotylédons de réserve, téguments). L’**ovaire** devient le **fruit**, qui protège la graine et favorise sa dispersion (animaux, vent, eau). On distingue des fruits charnus (cerise) et secs (noisette). Le fruit contient la graine, la graine contient l’embryon.

## Éviter l’autofécondation et diversifier
Plusieurs mécanismes favorisent le croisement : fleurs unisexuées, maturation décalée des organes mâles et femelles (**dichogamie**), **auto-incompatibilité** génétique (le pistil rejette le pollen de la même plante). La coévolution plantes-pollinisateurs explique la diversité des fleurs. La reproduction **asexuée** (bouturage, stolons, tubercules) donne des clones.

> Deux fécondations, deux produits : un zygote diploïde qui deviendra l’embryon, un albumen triploïde qui le nourrira.

!> L’erreur classique : confondre pollinisation et fécondation. La pollinisation est le dépôt du pollen sur le stigmate ; la fécondation est la fusion des gamètes dans l’ovule.

## Cas pratique
*Situation.* Une espèce de plante à fleurs a 2n = 20 chromosomes. On cherche les nombres de chromosomes dans un grain de pollen (cellule végétative), dans l’oosphère, dans le zygote et dans l’albumen.

*Analyse.* Le grain de pollen est un gamétophyte haploïde : n = 10. L’oosphère est haploïde : 10. Le zygote résulte de la fusion d’un gamète mâle (10) et de l’oosphère (10) : 20. L’albumen résulte de la fusion d’un gamète mâle (10) avec les deux noyaux polaires (10 + 10) : 30.

*Conclusion.* Pollen 10, oosphère 10, zygote 20 (2n), albumen 30 (3n). La triploïdie de l’albumen est la signature de la double fécondation.`,
          },
          questions: [
            ['Combien de noyaux contient un sac embryonnaire mature ?', ['4', '6', '8', '16'], 2, 'Trois mitoses à partir d’une mégaspore donnent huit noyaux dans sept cellules.'],
            ['Quelle est la ploïdie de l’albumen ?', ['n', '2n', '3n', '4n'], 2, 'Il résulte de la fusion d’un gamète mâle avec les deux noyaux polaires.'],
            ['Une plante a 2n = 24. Combien de chromosomes l’albumen contient-il ?', ['12', '24', '36', '48'], 2, 'L’albumen est triploïde : 3 × 12 = 36.'],
            ['Le grain de pollen est…', ['Un sporophyte diploïde', 'Un gamétophyte mâle haploïde', 'Un gamète mâle unique', 'Un zygote'], 1, 'Il provient d’une microspore haploïde et produit les gamètes mâles.'],
            ['Où se forment les microspores ?', ['Dans l’ovule', 'Dans l’anthère', 'Dans le stigmate', 'Dans le fruit'], 1, 'Les cellules mères de microspores de l’anthère subissent la méiose.'],
            ['Quelle différence entre pollinisation et fécondation ?', ['Elles sont synonymes', 'La pollinisation est le transport du pollen, la fécondation la fusion des gamètes', 'La pollinisation produit l’embryon', 'La fécondation se fait sur le stigmate'], 1, 'Le pollen arrive au stigmate avant que les gamètes ne fusionnent dans l’ovule.'],
            ['Quelle structure de l’ovaire devient la graine ?', ['Le stigmate', 'L’ovule fécondé', 'Le style', 'Le sépale'], 1, 'L’ovule fécondé devient la graine ; l’ovaire devient le fruit.'],
            ['Qu’est-ce que l’auto-incompatibilité ?', ['Le rejet par le pistil du pollen de la même plante', 'La stérilité des étamines', 'L’absence de pétales', 'Un type de bouturage'], 0, 'Ce mécanisme génétique empêche l’autofécondation.'],
            ['De combien de mégaspores sur quatre le sac embryonnaire dérive-t-il ?', ['De une', 'De deux', 'De trois', 'De quatre'], 0, 'Trois mégaspores dégénèrent, une seule donne le gamétophyte femelle.'],
            ['Que fusionne le second gamète mâle lors de la double fécondation ?', ['L’oosphère', 'Les synergides', 'La cellule centrale', 'Les antipodes'], 2, 'Il rejoint la cellule centrale à deux noyaux polaires et forme l’albumen.'],
            ['Un horticulteur multiplie un pommier par bouture. Les plantes obtenues sont…', ['Des clones identiques génétiquement', 'Toutes très différentes', 'Triploïdes', 'Stériles par nature'], 0, 'La multiplication végétative sans méiose conserve le génotype.'],
            ['Quel organe devient le fruit ?', ['L’ovaire', 'L’anthère', 'Le sépale', 'Le tube pollinique'], 0, 'La paroi de l’ovaire donne le fruit qui entoure la graine.'],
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
