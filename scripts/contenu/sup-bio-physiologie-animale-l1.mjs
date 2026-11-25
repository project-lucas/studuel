// PHYSIOLOGIE ANIMALE — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-physiologie-animale`, classe « L1 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-physiologie-animale',
  nom: 'Physiologie animale',

  titreMigration: 'PHYSIOLOGIE ANIMALE L1 BIO — TISSUS ET ORGANES, CIRCULATION ET RESPIRATION, NUTRITION ET DIGESTION (3 chapitres)',

  motif: `Contenu de la matière bio-physiologie-animale de la licence Sciences de la vie,
première année (classe « L1 bio »).

Trois chapitres : l’organisation des animaux (tissus et organes), la circulation et la
respiration, la nutrition et la digestion. Chaque chapitre : une leçon rédigée au niveau L1,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’organisation des animaux : tissus et organes',
          axe: 'Physiologie animale — 1re année',
          lecon: {
            titre: 'Des cellules à l’organisme : tissus, organes et homéostasie',
            cours: `Un animal pluricellulaire est organisé en **niveaux emboîtés** : cellules, **tissus**, **organes**, **appareils** (ou systèmes), organisme. Un **tissu** est un ensemble de cellules de même type, associées à leur matrice extracellulaire, qui assurent ensemble une fonction. Un **organe** associe plusieurs tissus. Un **appareil** coordonne plusieurs organes (appareil digestif, circulatoire…).

## Pourquoi des organes spécialisés ?
Plus un organisme est gros, plus son rapport **surface / volume** diminue : un cube de 1 cm de côté présente 6 cm² pour 1 cm³ (rapport 6), un cube de 2 cm de côté 24 cm² pour 8 cm³ (rapport 3). Les cellules profondes ne peuvent plus échanger directement avec l’extérieur : il faut des **surfaces d’échange** (poumons, intestin) et un **système de transport** (sang).

## Les quatre grands types de tissus
| Tissu | Caractères | Exemples |
| Épithélial | Cellules jointives, polarisées, reposant sur une lame basale, peu de matrice, non vascularisé | Épiderme, revêtement de l’intestin, glandes |
| Conjonctif | Cellules dispersées dans une abondante matrice (fibres de collagène, substance fondamentale) | Tissu conjonctif lâche, os, cartilage, tissu adipeux, sang |
| Musculaire | Cellules contractiles | Strié squelettique, strié cardiaque, lisse |
| Nerveux | Neurones (signal électrique) et cellules gliales (soutien) | Cerveau, nerfs |

- Les **épithéliums de revêtement** protègent et échangent (absorption intestinale, filtration) ; les **épithéliums glandulaires** sécrètent (glandes exocrines vers l’extérieur ou une cavité, glandes endocrines dans le sang).
- Le **tissu conjonctif** relie, soutient, nourrit. Le **sang** est un tissu conjonctif liquide.
- Le **muscle strié squelettique** est volontaire (cellules plurinucléées, très longues) ; le **muscle strié cardiaque** est involontaire, avec des disques intercalaires ; le **muscle lisse** est involontaire (parois des viscères et des vaisseaux).

## L’homéostasie
Dès le XIXe siècle, **Claude Bernard** décrit le **milieu intérieur** (le liquide qui baigne les cellules) et affirme que sa **constance** est la condition d’une vie libre. **Walter Cannon** forge en 1929 le terme d’**homéostasie** : maintien des variables physiologiques (température, glycémie, pH sanguin, pression artérielle) autour de valeurs de consigne.

Un système de régulation comprend un **capteur** (récepteur), un **centre intégrateur** (comparateur), un **effecteur** et une **boucle de rétroaction** :
- **rétrocontrôle négatif** (le plus fréquent) : la réponse s’oppose à la variation. Exemple : la température centrale (environ 37 °C) ; si elle monte, la sudation et la vasodilatation cutanée la font baisser.
- **rétrocontrôle positif** : la réponse amplifie la variation (contractions de l’utérus et ocytocine pendant l’accouchement) ; il s’arrête quand l’événement est accompli.

La **glycémie** à jeun est maintenue autour de **1 g/L** (soit environ 5,5 mmol/L) par l’**insuline** (hypoglycémiante) et le **glucagon** (hyperglycémiant), sécrétés par le pancréas endocrine.

## Tissus et régénération
Les cellules ont des capacités de renouvellement très inégales : l’épithélium intestinal se renouvelle en quelques jours, la peau en quelques semaines, alors que les neurones et les cardiomyocytes ne se renouvellent presque pas.

> Un organe n’est pas un tissu : l’estomac, par exemple, associe épithélium, conjonctif, muscle lisse et tissu nerveux.

!> L’erreur classique : confondre homéostasie (maintien de l’équilibre) et immobilité. Les variables oscillent autour d’une valeur de consigne grâce à une régulation permanente.

## Cas pratique
*Situation.* Une personne mange un repas riche en glucides. Décrire la régulation de la glycémie, du capteur à l’effecteur.

*Analyse.* L’absorption du glucose fait **monter la glycémie** au-dessus de la valeur de consigne. Les **cellules β des îlots de Langerhans** du pancréas détectent cette hausse (capteur et centre intégrateur) et sécrètent de l’**insuline**. L’insuline stimule l’entrée du glucose dans le muscle et le tissu adipeux et sa mise en réserve en glycogène dans le foie : c’est l’effet **effecteur**. La glycémie redescend, ce qui réduit la sécrétion d’insuline.

*Conclusion.* C’est un **rétrocontrôle négatif**. À distance du repas, quand la glycémie baisse, les cellules α sécrètent du glucagon qui libère du glucose hépatique : les deux hormones agissent en sens opposé et maintiennent la glycémie autour de 1 g/L.`,
          },
          questions: [
            ['Quel tissu est caractérisé par des cellules jointives reposant sur une lame basale ?', ['Le tissu conjonctif', 'Le tissu épithélial', 'Le tissu nerveux', 'Le tissu musculaire'], 1, 'Les cellules épithéliales sont jointives, polarisées et ancrées sur une lame basale.'],
            ['Quel tissu est riche en matrice extracellulaire ?', ['Le tissu épithélial', 'Le tissu conjonctif', 'Le tissu nerveux', 'Aucun'], 1, 'Dans le tissu conjonctif, les cellules sont dispersées dans une abondante matrice.'],
            ['Le sang est…', ['Un épithélium', 'Un tissu conjonctif liquide', 'Un tissu musculaire', 'Un organe nerveux'], 1, 'Le plasma constitue la matrice liquide, dans laquelle circulent des cellules.'],
            ['Quel muscle est strié mais involontaire ?', ['Le muscle squelettique', 'Le muscle cardiaque', 'Le muscle lisse', 'Aucun'], 1, 'Le myocarde est strié et échappe à la volonté.'],
            ['Qui a décrit la notion de milieu intérieur ?', ['Walter Cannon', 'Claude Bernard', 'Louis Pasteur', 'Charles Darwin'], 1, 'Claude Bernard a posé la constance du milieu intérieur comme condition de la vie libre.'],
            ['Quel terme Cannon a-t-il proposé en 1929 ?', ['Métabolisme', 'Homéostasie', 'Allostasie', 'Rétroaction'], 1, 'L’homéostasie désigne le maintien des variables physiologiques autour d’une consigne.'],
            ['La régulation de la température corporelle autour de 37 °C est un exemple de…', ['Rétrocontrôle négatif', 'Rétrocontrôle positif', 'Régulation sans effecteur', 'Hérédité'], 0, 'La réponse s’oppose à la variation de température.'],
            ['Les contractions utérines amplifiées par l’ocytocine pendant l’accouchement illustrent…', ['Un rétrocontrôle négatif', 'Un rétrocontrôle positif', 'Une homéostasie du pH', 'Un réflexe sans centre'], 1, 'La réponse amplifie le stimulus jusqu’à la naissance.'],
            ['Quelle hormone fait baisser la glycémie ?', ['Le glucagon', 'L’insuline', 'L’adrénaline', 'Le cortisol'], 1, 'L’insuline stimule le stockage du glucose dans le foie, le muscle et le tissu adipeux.'],
            ['Quel est le rapport surface/volume d’un cube de 3 cm de côté ?', ['1', '2', '3', '6'], 1, 'Surface 6 × 9 = 54 cm², volume 27 cm³ : 54 / 27 = 2.'],
            ['Un organe est constitué de plusieurs tissus.', ['Vrai', 'Faux'], 0, 'L’estomac, par exemple, associe épithélium, conjonctif, muscle lisse et tissu nerveux.'],
            ['Quelle valeur de glycémie à jeun correspond à la valeur de consigne chez l’adulte ?', ['0,1 g/L', '1 g/L', '5 g/L', '10 g/L'], 1, 'Environ 1 g/L, soit 5,5 mmol/L.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La circulation et la respiration',
          axe: 'Physiologie animale — 1re année',
          lecon: {
            titre: 'Transporter et échanger les gaz : cœur, sang et poumons',
            cours: `Les cellules consomment du dioxygène (O2) et rejettent du dioxyde de carbone (CO2). Chez un mammifère, deux appareils coopèrent : l’**appareil respiratoire** met le sang en contact avec l’air, et l’**appareil circulatoire** distribue les gaz aux organes.

## La circulation sanguine
Le circuit est **fermé** (le sang circule dans des vaisseaux) et **double** : deux boucles en série.
- **Petite circulation (pulmonaire)** : ventricule droit → artères pulmonaires → poumons → veines pulmonaires → oreillette gauche. Le sang s’y charge en O2.
- **Grande circulation (systémique)** : ventricule gauche → aorte → organes → veines caves → oreillette droite.

Le cœur compte **quatre cavités** (deux oreillettes, deux ventricules) séparées par des **valves** qui imposent un sens unique. Le ventricule gauche, qui éjecte dans la grande circulation, a la paroi la plus épaisse. Le sang des artères pulmonaires est pauvre en O2 ; celui des veines pulmonaires en est riche : c’est l’exception à la règle « artère = sang oxygéné ».

| Vaisseau | Paroi | Rôle |
| Artères | Épaisse, élastique | Conduisent le sang du cœur aux organes, sous haute pression |
| Capillaires | Une seule couche de cellules | Lieu des échanges avec les tissus |
| Veines | Fine, avec des valvules | Ramènent le sang au cœur, basse pression |

Le **débit cardiaque** vaut **fréquence cardiaque × volume d’éjection systolique** : au repos, environ 70 battements/min × 70 mL ≈ **5 L/min**. La pression artérielle normale est d’environ **120/80 mmHg** (systolique/diastolique).

## Le sang
Le **plasma** (environ 55 % du volume) transporte nutriments, hormones et déchets ; les **hématies** (globules rouges, sans noyau chez les mammifères), les leucocytes et les plaquettes forment le reste. L’**hématocrite** (part des hématies) est d’environ 45 %.

## Le transport de O2 et de CO2
Une molécule d’**hémoglobine** (Hb) fixe jusqu’à **4 O2** (un par groupement hème, atome de fer). La courbe de saturation en fonction de la pression partielle d’O2 est **sigmoïde** (coopérativité). L’hémoglobine libère plus d’O2 quand le pH baisse ou que le CO2 augmente (**effet Bohr**), donc surtout dans les tissus actifs. Un gramme d’Hb peut fixer environ **1,34 mL d’O2**.

Le **CO2** est transporté surtout sous forme d’**ions hydrogénocarbonate** (HCO3−, environ 70 %), formés dans l’hématie grâce à l’**anhydrase carbonique**, le reste dissous ou lié à l’hémoglobine.

## Ventilation et échanges
L’air contient environ 21 % de O2 et 0,04 % de CO2. À l’**inspiration**, le diaphragme se contracte et se déplace vers le bas, les côtes se soulèvent : le volume thoracique augmente, la pression intrapulmonaire baisse et l’air entre. L’expiration au repos est passive.

Les échanges se font par **diffusion** dans les **alvéoles pulmonaires** (de l’ordre de 300 millions), à paroi très fine et richement vascularisées, qui offrent une très grande surface. Au niveau alvéolaire, PO2 ≈ 100 mmHg dans l’air alvéolaire contre ≈ 40 mmHg dans le sang arrivant : O2 diffuse vers le sang ; PCO2 ≈ 46 mmHg dans le sang veineux contre ≈ 40 mmHg dans l’alvéole : CO2 diffuse vers l’air. Les gaz suivent toujours leur gradient de pression partielle.

> Le cœur est une double pompe : le côté droit alimente les poumons, le côté gauche tout le reste.

!> L’erreur classique : croire que le sang veineux est toujours désoxygéné et que le sang artériel est toujours oxygéné. Dans la circulation pulmonaire, c’est l’inverse.

## Cas pratique
*Situation.* Un adulte au repos a une concentration d’hémoglobine de 150 g/L, un débit cardiaque de 5 L/min et une consommation de dioxygène de 250 mL/min. Quelle fraction de l’oxygène transporté est utilisée ?

*Analyse.* Capacité du sang : 150 × 1,34 ≈ **200 mL d’O2 par litre** (pour un sang entièrement saturé). Transport par minute : 5 × 200 = **1 000 mL/min**. Fraction extraite : 250 / 1 000 = **25 %**.

*Conclusion.* Au repos, les tissus n’extraient qu’un quart de l’oxygène apporté : le sang veineux revient encore à environ 75 % de saturation. Pendant l’effort, le débit cardiaque peut être multiplié par quatre et l’extraction augmente, ce qui permet de multiplier la consommation d’oxygène de façon importante.`,
          },
          questions: [
            ['Combien de cavités compte le cœur des mammifères ?', ['2', '3', '4', '6'], 2, 'Deux oreillettes et deux ventricules.'],
            ['Quel vaisseau emporte le sang du ventricule gauche vers les organes ?', ['L’artère pulmonaire', 'L’aorte', 'La veine cave', 'La veine pulmonaire'], 1, 'L’aorte est l’artère de la grande circulation.'],
            ['Quel sang circule dans les veines pulmonaires ?', ['Du sang pauvre en O2', 'Du sang riche en O2', 'De la lymphe', 'Du plasma sans hématies'], 1, 'Elles ramènent le sang qui vient de s’oxygéner dans les poumons.'],
            ['Quelle est la formule du débit cardiaque ?', ['Pression × volume', 'Fréquence cardiaque × volume d’éjection systolique', 'Fréquence cardiaque + volume', 'Hématocrite × pression'], 1, 'Par exemple 70 battements/min × 70 mL ≈ 5 L/min.'],
            ['Où se font principalement les échanges entre sang et tissus ?', ['Dans les artères', 'Dans les capillaires', 'Dans les veines', 'Dans les valves'], 1, 'La paroi d’une seule couche cellulaire permet la diffusion.'],
            ['Combien de molécules de O2 une molécule d’hémoglobine peut-elle fixer ?', ['1', '2', '4', '8'], 2, 'Quatre groupements hème, chacun fixant une molécule de O2.'],
            ['La courbe de saturation de l’hémoglobine en O2 est…', ['Linéaire', 'Hyperbolique', 'Sigmoïde', 'En créneau'], 2, 'La coopérativité entre sous-unités donne une courbe en S.'],
            ['Quelle forme prend principalement le transport du CO2 dans le sang ?', ['CO2 gazeux', 'Ions hydrogénocarbonate', 'Carboxyhémoglobine uniquement', 'Carbonate de calcium'], 1, 'Environ 70 % du CO2 est transporté sous forme de HCO3−.'],
            ['À l’inspiration au repos, le diaphragme…', ['Se relâche et monte', 'Se contracte et descend', 'Reste immobile', 'Se contracte et monte'], 1, 'Sa contraction augmente le volume thoracique, la pression chute et l’air entre.'],
            ['Dans l’alvéole, quel gaz diffuse du sang vers l’air ?', ['L’oxygène', 'Le dioxyde de carbone', 'L’azote', 'L’hydrogène'], 1, 'La PCO2 du sang veineux est supérieure à celle de l’air alvéolaire.'],
            ['Avec 150 g/L d’hémoglobine, quelle est la capacité du sang en O2 (1,34 mL par g) ?', ['Environ 20 mL/L', 'Environ 200 mL/L', 'Environ 2 000 mL/L', 'Environ 2 mL/L'], 1, '150 × 1,34 ≈ 201 mL d’O2 par litre.'],
            ['Les artères pulmonaires transportent du sang pauvre en dioxygène.', ['Vrai', 'Faux'], 0, 'Elles amènent aux poumons le sang qui revient des organes.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La nutrition et la digestion',
          axe: 'Physiologie animale — 1re année',
          lecon: {
            titre: 'Digérer, absorber, répartir : la chaîne de la nutrition',
            cours: `Un animal est **hétérotrophe** : il ne fabrique pas sa matière organique et doit la trouver dans ses aliments. La **nutrition** regroupe l’ingestion, la digestion, l’absorption et l’utilisation des nutriments. La **digestion** transforme des macromolécules en molécules assez petites pour franchir l’épithélium intestinal : c’est une **hydrolyse** enzymatique.

## Les besoins
- **Macronutriments** : glucides, lipides, protéines (apportent énergie et matière). Énergie : environ **4 kcal/g** pour les glucides et les protéines, **9 kcal/g** pour les lipides.
- **Micronutriments** : vitamines, sels minéraux, oligoéléments, nécessaires en faibles quantités.
- **Eau** et **fibres** (cellulose, non digérées, favorisent le transit).
- Nutriments **essentiels** : acides gras et acides aminés que l’organisme ne sait pas fabriquer.

## Le trajet des aliments
| Segment | Principales actions |
| Bouche | Mastication ; **amylase salivaire** commence l’hydrolyse de l’amidon |
| Œsophage | Transit par ondes péristaltiques |
| Estomac | Brassage ; acide chlorhydrique (pH 1 à 2) ; **pepsine** qui hydrolyse les protéines ; mucus protecteur |
| Intestin grêle | Digestion principale et absorption |
| Gros intestin | Absorption d’eau et d’ions ; microbiote ; formation des fèces |

Dans le **duodénum**, le bol acide arrive en contact avec le **suc pancréatique** (riche en ions hydrogénocarbonate qui neutralisent l’acidité, et en enzymes : amylase pancréatique, lipase, trypsine, chymotrypsine) et la **bile**. La bile, fabriquée par le foie et stockée dans la vésicule biliaire, ne contient pas d’enzyme digestive mais des **sels biliaires** qui **émulsionnent** les graisses, augmentant la surface d’action des lipases.

## Les enzymes et leurs produits
| Nutriment | Enzymes | Produits absorbés |
| Amidon | Amylases (salivaire, pancréatique), puis maltase | Glucose |
| Saccharose, lactose | Saccharase, lactase | Glucose, fructose, galactose |
| Protéines | Pepsine, trypsine, chymotrypsine, peptidases | Acides aminés, petits peptides |
| Triglycérides | Lipase pancréatique | Acides gras et monoglycérides |

## L’absorption
La paroi de l’intestin grêle est repliée en **villosités**, elles-mêmes couvertes de **microvillosités** (bordure en brosse) : cette organisation multiplie très fortement la surface d’échange.
- **Glucose, acides aminés, vitamines hydrosolubles** : passent dans les capillaires sanguins, puis la **veine porte** vers le **foie**.
- **Acides gras et monoglycérides** : resynthétisés en triglycérides dans l’entérocyte, enrobés dans des **chylomicrons**, ils gagnent les **vaisseaux chylifères** (lymphe), puis le sang.

L’absorption du glucose dans l’entérocyte se fait par cotransport avec Na+ (SGLT1), puis il sort par diffusion facilitée (GLUT2).

## Régulation
Hormones digestives : **gastrine** (stimule la sécrétion gastrique), **sécrétine** (stimule les ions hydrogénocarbonate du pancréas), **cholécystokinine** (CCK, libère la bile et les enzymes). Le système nerveux entérique (« deuxième cerveau ») contrôle aussi le transit.

> Digérer, c’est hydrolyser : chaque enzyme coupe une liaison précise, et le produit final est ce qui peut passer dans le sang.

!> L’erreur classique : dire que la bile est une enzyme ou que la digestion est terminée dans l’estomac. La bile émulsionne ; l’essentiel de la digestion et de l’absorption a lieu dans l’intestin grêle.

## Cas pratique
*Situation.* Un repas contient 60 g de glucides, 20 g de protéines et 30 g de lipides. Calculer l’apport énergétique et suivre le devenir du glucide (amidon) et du lipide.

*Analyse.* Énergie : glucides 60 × 4 = 240 kcal ; protéines 20 × 4 = 80 kcal ; lipides 30 × 9 = 270 kcal. Total = **590 kcal**, dont 270 / 590 ≈ 46 % viennent des lipides.

Amidon : amylase salivaire (début), puis amylase pancréatique et maltase de la bordure en brosse → glucose, absorbé par les capillaires, puis la veine porte vers le foie. Lipides : émulsion par la bile, hydrolyse par la lipase pancréatique, absorption sous forme d’acides gras et de monoglycérides, assemblage en chylomicrons, passage dans la lymphe.

*Conclusion.* Les glucides rejoignent le foie directement par le sang, tandis que les lipides prennent la voie lymphatique et contournent le foie lors de leur premier passage.`,
          },
          questions: [
            ['Quelle enzyme de la salive commence la digestion de l’amidon ?', ['La pepsine', 'L’amylase salivaire', 'La lipase', 'La trypsine'], 1, 'Elle hydrolyse l’amidon en maltose dès la bouche.'],
            ['Quel est le pH approximatif du suc gastrique ?', ['1 à 2', '5 à 6', '7 à 8', '10 à 11'], 0, 'L’acide chlorhydrique rend l’estomac très acide, favorable à la pepsine.'],
            ['Quelle enzyme gastrique hydrolyse les protéines ?', ['L’amylase', 'La pepsine', 'La lactase', 'La lipase pancréatique'], 1, 'La pepsine est active en milieu acide.'],
            ['Quel est le rôle de la bile ?', ['Hydrolyser les protéines', 'Émulsionner les graisses', 'Neutraliser l’amidon', 'Absorber le glucose'], 1, 'Les sels biliaires divisent les gouttelettes lipidiques et facilitent l’action des lipases.'],
            ['Où est fabriquée la bile ?', ['Dans la vésicule biliaire', 'Dans le pancréas', 'Dans le foie', 'Dans l’estomac'], 2, 'Le foie la produit ; la vésicule la stocke et la concentre.'],
            ['Quel est le produit final de l’hydrolyse complète de l’amidon ?', ['Le maltose', 'Le glucose', 'Le glycérol', 'Les acides aminés'], 1, 'La maltase transforme le maltose en glucose.'],
            ['Quels produits d’hydrolyse des triglycérides sont absorbés ?', ['Glucose et fructose', 'Acides gras et monoglycérides', 'Acides aminés', 'Glycérol seulement'], 1, 'La lipase pancréatique libère des acides gras et des monoglycérides.'],
            ['Par quelle voie les lipides alimentaires rejoignent-ils la circulation ?', ['Veine porte', 'Vaisseaux chylifères, sous forme de chylomicrons', 'Artères hépatiques', 'Voie respiratoire'], 1, 'Les chylomicrons passent dans la lymphe avant d’atteindre le sang.'],
            ['Où le glucose absorbé est-il d’abord conduit ?', ['Vers le foie par la veine porte', 'Vers les poumons', 'Directement vers le cerveau', 'Vers la vésicule'], 0, 'Le sang de l’intestin grêle passe par la veine porte avant de gagner la circulation générale.'],
            ['Les villosités et microvillosités servent à…', ['Augmenter la surface d’absorption', 'Produire de la bile', 'Neutraliser l’acidité', 'Stocker les graisses'], 0, 'Elles multiplient la surface d’échange de l’intestin grêle.'],
            ['La bile contient des enzymes digestives des lipides.', ['Vrai', 'Faux'], 1, 'Elle contient des sels biliaires, qui émulsionnent les lipides ; la lipase vient du pancréas.'],
            ['Un repas contient 50 g de glucides et 10 g de lipides. Quelle est son énergie (4 kcal/g et 9 kcal/g) ?', ['290 kcal', '240 kcal', '590 kcal', '140 kcal'], 0, '50 × 4 + 10 × 9 = 200 + 90 = 290 kcal.'],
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
