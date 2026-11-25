// PHYSIOLOGIE ANIMALE — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-physiologie-animale`, classe « L3 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-physiologie-animale',
  nom: 'Physiologie animale',

  titreMigration: 'PHYSIOLOGIE ANIMALE L3 BIO — REPRODUCTION, NEUROPHYSIOLOGIE SENSORIELLE, MILIEUX EXTRÊMES (3 chapitres)',

  motif: `Contenu de la matière bio-physiologie-animale de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Trois chapitres : la physiologie de la reproduction, la neurophysiologie sensorielle,
les adaptations aux milieux extrêmes. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La physiologie de la reproduction',
          axe: 'Physiologie animale — 3e année',
          lecon: {
            titre: 'L’axe gonadotrope, les gamètes et le cycle ovarien',
            cours: `La reproduction des mammifères est pilotée par l’**axe hypothalamo-hypophyso-gonadique** : l’hypothalamus sécrète la **GnRH** de façon **pulsatile** ; elle stimule dans l’antéhypophyse la sécrétion des gonadotrophines **FSH** et **LH** ; celles-ci agissent sur les gonades, qui sécrètent des stéroïdes sexuels et des gamètes. Les stéroïdes et l’**inhibine** exercent un rétrocontrôle sur l’hypothalamus et l’hypophyse. Une GnRH administrée de façon continue (et non pulsatile) désensibilise l’hypophyse : c’est le principe de certains traitements.

## Le testicule
| Cellule | Cible hormonale | Production |
| Cellule de Leydig (interstitielle) | LH | Testostérone |
| Cellule de Sertoli (tubes séminifères) | FSH et testostérone | Soutien et nutrition des cellules germinales, protéine de liaison aux androgènes (ABP), **inhibine B**, barrière hémato-testiculaire |
- **Spermatogenèse** : spermatogonies, spermatocytes (méiose), spermatides, spermatozoïdes ; environ **74 jours** chez l’homme. Elle est continue.
- **Rétrocontrôle** : la testostérone freine la sécrétion de GnRH et de LH ; l’inhibine B freine la FSH.

## L’ovaire et le cycle de 28 jours
**Théorie des deux cellules** : sous l’effet de la LH, les cellules de la **thèque** produisent des androgènes ; sous l’effet de la FSH, les cellules de la **granulosa**, qui possèdent l’**aromatase**, les convertissent en **œstradiol**.
- **Phase folliculaire** (jours 1 à 14) : la FSH recrute des follicules, un seul devient dominant ; l’œstradiol monte. Tant qu’il reste modéré, il exerce un rétrocontrôle **négatif**.
- **Ovulation** : un taux élevé et prolongé d’œstradiol (environ deux jours) change le rétrocontrôle en **positif** et déclenche le **pic de LH**, qui provoque la rupture du follicule : l’ovulation survient environ 36 heures après le début de la montée de LH, soit 10 à 12 heures après le pic. L’ovocyte reprend la méiose (arrêté en prophase I, il se bloque ensuite en métaphase II jusqu’à la fécondation).
- **Phase lutéale** (jours 15 à 28) : le follicule rompu devient le **corps jaune**, qui sécrète surtout de la **progestérone** (et de l’œstradiol), et prépare l’endomètre. Sans fécondation, le corps jaune régresse en environ 14 jours : les hormones chutent, les règles surviennent.
La durée de la phase lutéale est stable (environ 14 jours) : c’est la phase folliculaire qui varie d’un cycle long à un cycle court.

## Fécondation et début de grossesse
- Les spermatozoïdes acquièrent leur pouvoir fécondant dans les voies génitales féminines (**capacitation**).
- La **réaction acrosomique** libère des enzymes qui permettent de traverser la zone pellucide.
- La fusion déclenche la **réaction corticale** de l’ovocyte, qui modifie la zone pellucide et **bloque la polyspermie**.
- L’embryon s’implante vers le 7e jour. Le **trophoblaste** sécrète l’**hormone chorionique gonadotrope (hCG)**, analogue de la LH, qui maintient le corps jaune pendant les premières semaines : c’est la molécule détectée par les tests de grossesse.

## Contraception hormonale
Une pilule œstroprogestative maintient des taux stables d’hormones, qui suppriment par rétrocontrôle négatif la FSH et la LH : pas de développement folliculaire, pas de **pic de LH**, donc pas d’ovulation ; la glaire cervicale épaissie gêne aussi les spermatozoïdes.

!> L’erreur classique : croire que l’œstradiol exerce toujours un rétrocontrôle négatif. Le pic de LH préovulatoire vient précisément d’un rétrocontrôle positif de l’œstradiol à un taux élevé et soutenu.

## Cas pratique
*Situation.* Un homme de 32 ans consulte pour infertilité : azoospermie (aucun spermatozoïde). Les dosages indiquent une testostérone normale, une LH normale, une **FSH élevée** et une **inhibine B très basse**. Le volume testiculaire est diminué.

*Analyse.* La testostérone et la LH normales montrent que les cellules de Leydig fonctionnent et que l’axe hypothalamo-hypophysaire répond. L’inhibine B est produite par les cellules de Sertoli, au contact des cellules germinales : sa baisse traduit une atteinte des tubes séminifères. Sans inhibine, le rétrocontrôle sur la FSH disparaît et la FSH s’élève.

*Conclusion.* Il s’agit d’une atteinte testiculaire tubulaire primaire (cause périphérique), non d’un déficit hypophysaire : dans ce dernier cas, la FSH, la LH et la testostérone seraient basses.`,
          },
          questions: [
            ['Sous quelle forme la GnRH doit-elle être sécrétée pour stimuler efficacement l’hypophyse ?', ['En continu', 'De façon pulsatile', 'Uniquement la nuit', 'Une seule fois par mois'], 1, 'Une stimulation continue désensibilise les cellules gonadotropes.'],
            ['Quelle cellule du testicule produit la testostérone sous l’effet de la LH ?', ['La cellule de Leydig', 'La cellule de Sertoli', 'Le spermatocyte', 'La cellule du canal déférent'], 0, 'Les cellules de Leydig, interstitielles, répondent à la LH.'],
            ['Quelle hormone, produite par les cellules de Sertoli, freine la sécrétion de FSH ?', ['L’inhibine B', 'La testostérone', 'La progestérone', 'La hCG'], 0, 'L’inhibine B exerce un rétrocontrôle négatif sélectif sur la FSH.'],
            ['Quelle est la durée approximative de la spermatogenèse chez l’homme ?', ['7 jours', '74 jours', '280 jours', '2 ans'], 1, 'Environ 74 jours depuis la spermatogonie jusqu’au spermatozoïde.'],
            ['Dans la théorie des deux cellules, quelle cellule possède l’aromatase ?', ['La cellule de la thèque', 'La cellule de la granulosa', 'L’ovocyte', 'Le corps jaune uniquement'], 1, 'Les cellules de la granulosa convertissent les androgènes thécaux en œstradiol.'],
            ['Qu’est-ce qui déclenche le pic de LH préovulatoire ?', ['Un taux élevé et soutenu d’œstradiol, qui devient un rétrocontrôle positif', 'Une chute de progestérone', 'La hCG', 'L’inhibine B'], 0, 'Un œstradiol élevé pendant environ deux jours bascule le rétrocontrôle.'],
            ['Quelle hormone domine pendant la phase lutéale ?', ['La progestérone', 'La FSH', 'La testostérone', 'L’inhibine seule'], 0, 'Le corps jaune sécrète surtout de la progestérone.'],
            ['Pourquoi la phase lutéale dure-t-elle environ 14 jours dans la plupart des cycles ?', ['Parce que le corps jaune a une durée de vie d’environ 14 jours en l’absence de grossesse', 'Parce que la phase folliculaire est constante', 'Parce que la progestérone est détruite en 14 jours par le foie', 'Parce que la FSH est stable'], 0, 'C’est donc la phase folliculaire qui explique les variations de durée du cycle.'],
            ['Quelle hormone du trophoblaste maintient le corps jaune au début de la grossesse ?', ['La hCG', 'La FSH', 'L’inhibine', 'La GnRH'], 0, 'La hCG, analogue de la LH, est détectée par les tests de grossesse.'],
            ['Quel événement bloque la polyspermie ?', ['La réaction acrosomique', 'La réaction corticale de l’ovocyte', 'La capacitation', 'L’ovulation'], 1, 'La réaction corticale modifie la zone pellucide après la fusion.'],
            ['Comment une pilule œstroprogestative empêche-t-elle l’ovulation ?', ['Elle supprime la FSH et la LH par rétrocontrôle négatif, donc le pic de LH', 'Elle détruit les ovocytes', 'Elle augmente la FSH', 'Elle bloque la spermatogenèse'], 0, 'Sans pic de LH, il n’y a pas d’ovulation.'],
            ['Dans le cas pratique : testostérone et LH normales, FSH élevée, inhibine B basse, azoospermie. Quel diagnostic est le plus cohérent ?', ['Un déficit hypophysaire', 'Une atteinte primaire des tubes séminifères (cellules de Sertoli)', 'Un déficit en cellules de Leydig', 'Une prise de GnRH continue'], 1, 'L’inhibine basse lève le frein sur la FSH ; les cellules de Leydig fonctionnent.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La neurophysiologie sensorielle',
          axe: 'Physiologie animale — 3e année',
          lecon: {
            titre: 'Transduire un stimulus en message nerveux',
            cours: `Un **récepteur sensoriel** convertit un stimulus physique ou chimique en signal électrique : c’est la **transduction**. Elle produit un **potentiel de récepteur**, variation **graduée** du potentiel de membrane, qui, au-delà d’un seuil, déclenche des potentiels d’action. Le message est codé par la **fréquence** des potentiels d’action (intensité), par l’identité du récepteur et de la voie (qualité), et par la **localisation** de la zone stimulée (champ récepteur).

## Propriétés générales
- **Adaptation** : réponse **phasique** (diminue vite pendant un stimulus maintenu, comme un corpuscule de Pacini) ou **tonique** (se maintient, comme un récepteur d’étirement).
- **Inhibition latérale** : une cellule activée freine ses voisines, ce qui accentue les contrastes (rétine, peau).
- **Échelle logarithmique** : la perception suit approximativement le logarithme de l’intensité (loi de Weber-Fechner). Le **décibel** exprime un niveau d’intensité sonore : 10 × log(I/I0) ; une augmentation de 20 dB correspond à une intensité multipliée par 100 (pression acoustique multipliée par 10).

## La vision : phototransduction
Dans la rétine, les **bâtonnets** (vision peu lumineuse, sensibilité élevée) et les **cônes** (vision des couleurs, forte acuité) contiennent des pigments formés d’une opsine et de rétinal.
Dans le **noir**, un taux élevé de **GMPc** maintient ouverts des canaux cationiques : la cellule est **dépolarisée** et libère du glutamate en continu.
Sous la **lumière** :
1. le rétinal passe de la forme 11-cis à la forme tout-trans, ce qui active la **rhodopsine** ;
2. celle-ci active la protéine G **transducine** ;
3. la transducine active la phosphodiestérase (PDE6), qui **hydrolyse le GMPc** ;
4. les canaux se ferment : le photorécepteur s’**hyperpolarise** et libère **moins** de glutamate.
Le photorécepteur est donc un récepteur qui répond à la lumière par une hyperpolarisation. L’amplification est très forte : un seul photon active de nombreuses transducines.

Les **cellules bipolaires** ON ou OFF, puis les **cellules ganglionnaires**, ont des champs récepteurs à centre et périphérie antagonistes. La vision des couleurs repose sur trois types de cônes (opsines **S, M, L**, sensibles environ au bleu, au vert et au rouge) ; les gènes des opsines M et L sont sur le chromosome X, d’où la fréquence plus grande du daltonisme chez l’homme.

## L’audition
Le son fait vibrer le tympan puis les osselets, la platine de l’étrier et le liquide de la **cochlée**. L’**organe de Corti** repose sur la membrane basilaire dont les propriétés varient : étroite et rigide à la **base** (**hautes fréquences**), large et souple à l’**apex** (**basses fréquences**) : c’est la **tonotopie**. Les stéréocils des **cellules ciliées** s’inclinent et tirent sur des liens qui ouvrent des canaux de transduction mécano-sensibles ; le **K⁺** de l’endolymphe, riche en potassium, entre et **dépolarise** la cellule. Les cellules ciliées **externes** amplifient la vibration (prestine), les cellules ciliées **internes** transmettent l’information au nerf auditif.

## L’olfaction et le goût
Environ **400** gènes de récepteurs olfactifs fonctionnels chez l’humain (récepteurs couplés aux protéines G). Chaque neurone n’exprime qu’**un seul** type de récepteur ; un odorant est reconnu par une combinaison de récepteurs. La voie passe par la protéine **Golf**, l’adénylate cyclase et l’**AMPc**, qui ouvre des canaux cationiques (Buck et Axel, prix Nobel 2004). Le goût distingue cinq saveurs de base (sucré, salé, acide, amer, umami).

!> L’erreur classique : croire que les photorécepteurs se dépolarisent à la lumière. Ils se dépolarisent dans le noir et s’hyperpolarisent à la lumière.

## Cas pratique
*Situation.* Une patiente se plaint d’une vision de nuit très diminuée depuis l’adolescence, puis d’un champ visuel de plus en plus réduit (vision « en tunnel ») ; l’acuité centrale est longtemps conservée. L’examen révèle une rétinite pigmentaire due à une mutation du gène de la rhodopsine.

*Analyse.* La rhodopsine est le pigment des bâtonnets, qui servent à la vision peu lumineuse et sont nombreux en périphérie de la rétine. Leur dégénérescence abolit d’abord la vision nocturne, puis réduit le champ périphérique. Les cônes, concentrés dans la fovéa, restent longtemps fonctionnels, d’où l’acuité centrale préservée.

*Conclusion.* La mutation d’un composant de la phototransduction des bâtonnets explique le tableau. Les cônes finissent souvent par être atteints à leur tour, faute de soutien des bâtonnets.`,
          },
          questions: [
            ['Qu’est-ce que la transduction sensorielle ?', ['La conversion d’un stimulus en signal électrique', 'La fusion de deux neurones', 'La libération d’un neurotransmetteur seulement', 'La dégradation d’un stimulus'], 0, 'Un récepteur convertit l’énergie du stimulus en variation de potentiel membranaire.'],
            ['Comment l’intensité d’un stimulus est-elle codée dans une fibre nerveuse ?', ['Par l’amplitude des potentiels d’action', 'Par la fréquence des potentiels d’action', 'Par la durée des potentiels d’action', 'Par la vitesse de l’axone'], 1, 'Les potentiels d’action sont tout ou rien : l’intensité est codée par leur fréquence.'],
            ['Quel type de récepteur s’adapte rapidement à un stimulus maintenu ?', ['Un récepteur phasique', 'Un récepteur tonique', 'Un récepteur de la douleur uniquement', 'Aucun'], 0, 'Un récepteur phasique, comme le corpuscule de Pacini, répond surtout au début et aux changements.'],
            ['Une augmentation de 20 dB correspond à une intensité sonore multipliée par…', ['2', '10', '20', '100'], 3, 'Le niveau en dB vaut 10 × log(I/I0) : +20 dB = intensité × 100.'],
            ['Dans le noir, un photorécepteur est…', ['Hyperpolarisé et silencieux', 'Dépolarisé et libère du glutamate en continu', 'Mort', 'Sans canaux ioniques'], 1, 'Le GMPc élevé maintient les canaux ouverts : la cellule est dépolarisée.'],
            ['Quel effet la lumière a-t-elle sur le GMPc du bâtonnet ?', ['Elle l’augmente', 'Elle l’hydrolyse par la PDE6 : sa concentration baisse', 'Elle n’a aucun effet', 'Elle le transforme en AMPc'], 1, 'La transducine active la PDE6, qui hydrolyse le GMPc ; les canaux se ferment.'],
            ['Quelle protéine G intervient dans la phototransduction ?', ['La transducine', 'Gs', 'Golf', 'Gq'], 0, 'La rhodopsine activée active la transducine.'],
            ['Quelle partie de la membrane basilaire répond aux hautes fréquences ?', ['L’apex', 'La base', 'Le milieu uniquement', 'Toute la membrane de la même façon'], 1, 'À la base, la membrane est étroite et rigide : hautes fréquences ; basses fréquences à l’apex.'],
            ['Quel ion pénètre dans la cellule ciliée pour la dépolariser ?', ['K⁺ de l’endolymphe', 'Cl⁻', 'Mg²⁺', 'H⁺'], 0, 'L’endolymphe est très riche en potassium, ce qui est une particularité de la cochlée.'],
            ['En olfaction, combien de types de récepteurs olfactifs un neurone exprime-t-il ?', ['Un seul', 'Une dizaine', 'Environ 400', 'Tous'], 0, 'Chaque neurone sensoriel olfactif exprime un seul gène de récepteur olfactif.'],
            ['Pourquoi le daltonisme rouge-vert est-il plus fréquent chez l’homme ?', ['Les gènes des opsines M et L sont portés par le chromosome X', 'Parce que les hommes n’ont pas de cônes', 'Parce que les opsines sont sur le Y', 'Parce qu’il est lié à l’âge'], 0, 'Un homme n’a qu’un X : une mutation sur un seul allèle se manifeste.'],
            ['Dans le cas pratique, pourquoi l’acuité visuelle centrale est-elle longtemps conservée ?', ['Les cônes de la fovéa restent fonctionnels', 'Les bâtonnets sont concentrés à la fovéa', 'La mutation touche seulement le nerf optique', 'Le cristallin compense'], 0, 'La mutation de la rhodopsine touche les bâtonnets, abondants en périphérie.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les adaptations aux milieux extrêmes',
          axe: 'Physiologie animale — 3e année',
          lecon: {
            titre: 'Froid, chaleur, altitude, plongée : tenir quand le milieu est hostile',
            cours: `Les animaux vivent dans des milieux où la température, l’eau, l’oxygène ou la pression sont très éloignés des valeurs « moyennes ». Les adaptations sont **comportementales**, **physiologiques** (réversibles à l’échelle de l’individu : **acclimatation**) ou **génétiques** (transmises sur les générations : **adaptation** au sens évolutif).

## L’effet de la température : le Q10
Les vitesses des réactions augmentent avec la température. Le coefficient **Q10** est le rapport de la vitesse mesurée à T + 10 °C sur la vitesse à T. Il est souvent proche de 2 à 3 pour des processus biologiques : une chute de 10 °C divise la vitesse par 2 à 3. Pour des ectothermes (reptiles, poissons), le métabolisme suit la température du milieu ; les endothermes maintiennent une température interne constante au prix d’un coût énergétique élevé.

## Le froid
- **Isolation** : fourrure, plumes, graisse sous-cutanée ; **échangeurs à contre-courant** dans les pattes et les nageoires (le sang artériel chaud réchauffe le sang veineux froid et limite les pertes).
- **Thermogenèse sans frisson** : le **tissu adipeux brun** découple la respiration mitochondriale grâce à la protéine **UCP1**, qui dissipe le gradient de protons en chaleur plutôt qu’en ATP.
- **Hibernation** : baisse drastique du métabolisme et de la température corporelle, avec réveils périodiques.
- **Antigels** : des glycoprotéines antigel chez des poissons antarctiques empêchent la croissance des cristaux de glace ; certains insectes accumulent du glycérol.

## La chaleur et la sécheresse
- Les animaux du désert limitent l’évaporation (cuticule, terriers) ; le **rat-kangourou** vit sans boire en utilisant l’eau métabolique de ses aliments et produit une **urine très concentrée** : son rein a de longues anses de Henlé, qui permettent un gradient osmotique corticopapillaire élevé.
- Le **dromadaire** tolère une déshydratation importante (perte pouvant atteindre environ un quart de la masse corporelle, avec un volume plasmatique relativement préservé), laisse sa température varier d’environ 34 à 41 °C pour économiser l’eau de sudation, et réhydrate très vite.

## L’altitude : le manque d’oxygène
La pression partielle d’O₂ diminue avec l’altitude (la fraction d’O₂ reste de 21 %, mais la pression totale baisse), donc l’hémoglobine est moins saturée.
- **Acclimatation chez le non-natif** : hyperventilation, augmentation de l’**érythropoïétine (EPO)** puis de l’hématocrite en quelques jours à semaines, augmentation du **2,3-bisphosphoglycérate**, qui diminue l’affinité de l’hémoglobine pour l’oxygène et facilite sa libération aux tissus.
- **Adaptation des populations andines et tibétaines** : les Tibétains présentent des variants du gène **EPAS1** (codant HIF-2α) associés à une hémoglobine moins élevée que la normale à altitude, tandis que les Andins ont un hématocrite élevé. Le **lama** et la vigogne ont une hémoglobine de plus grande affinité pour l’oxygène.

## La plongée : l’exemple des phoques
Les phoques de Weddell effectuent de longues apnées (plus d’une heure). Adaptations :
- **réflexe de plongée** : **bradycardie** et **vasoconstriction périphérique** qui réservent l’oxygène au cœur et au cerveau ;
- **stocks d’O₂** : volume sanguin et hématocrite élevés, rate qui se contracte pour libérer des globules, concentration très élevée de **myoglobine** dans les muscles ;
- **tolérance** à l’hypoxie et au lactate, métabolisme ralenti.

## Pression et profondeur
Les poissons des grands fonds accumulent des **piézolytes** comme l’oxyde de triméthylamine (**TMAO**), qui stabilisent les protéines contre l’effet de la pression.

!> L’erreur classique : croire que l’acclimatation et l’adaptation sont la même chose. L’acclimatation est un ajustement réversible d’un individu ; l’adaptation est un changement génétique sélectionné sur plusieurs générations.

## Cas pratique
*Situation.* On modélise une plongée par des valeurs pédagogiques. Un phoque dispose d’un stock d’oxygène de 60 mL par kg. En nage active à la surface, il consomme 12 mL d’O₂ par kg et par minute ; en plongée, avec bradycardie et vasoconstriction, 3 mL par kg et par minute.

*Analyse.* Avec une consommation de surface, l’autonomie aérobie serait de 60 / 12 = 5 minutes. En plongée, elle devient 60 / 3 = 20 minutes, soit 4 fois plus. Cet écart explique que l’adaptation de la consommation compte autant que l’augmentation du stock d’oxygène.

*Conclusion.* Une longue plongée repose sur un grand stock d’oxygène (sang, myoglobine) et surtout sur une baisse de la dépense par bradycardie, vasoconstriction et métabolisme ralenti. Ces chiffres sont illustratifs : les valeurs réelles varient selon les espèces et les conditions.`,
          },
          questions: [
            ['Que mesure le Q10 ?', ['Le rapport de vitesse d’une réaction entre T + 10 °C et T', 'La température maximale supportée', 'La quantité d’ATP produite', 'Le nombre de globules rouges'], 0, 'Un Q10 de 2 signifie que la vitesse double pour chaque élévation de 10 °C.'],
            ['Avec un Q10 de 2, que devient la vitesse métabolique d’un poisson quand la température de l’eau baisse de 20 °C ?', ['Elle est divisée par 2', 'Elle est divisée par 4', 'Elle est multipliée par 4', 'Elle ne change pas'], 1, 'Deux baisses de 10 °C divisent la vitesse par 2 × 2 = 4.'],
            ['Quel est le rôle de la protéine UCP1 du tissu adipeux brun ?', ['Dissiper le gradient de protons en chaleur', 'Produire davantage d’ATP', 'Stocker les lipides', 'Transporter l’oxygène'], 0, 'Le découplage de la respiration mitochondriale produit de la chaleur.'],
            ['À quoi servent les échangeurs à contre-courant dans les pattes d’un oiseau en milieu froid ?', ['À limiter les pertes de chaleur', 'À augmenter la pression artérielle', 'À stocker de l’eau', 'À faire transpirer l’animal'], 0, 'Le sang artériel chaud réchauffe le sang veineux qui revient du pied.'],
            ['Quel est le rôle des glycoprotéines antigel de certains poissons antarctiques ?', ['Empêcher la croissance des cristaux de glace', 'Produire de la chaleur', 'Transporter l’oxygène', 'Augmenter la salinité'], 0, 'Elles se fixent à de petits cristaux de glace et limitent leur croissance.'],
            ['Pourquoi le rat-kangourou peut-il produire une urine très concentrée ?', ['Parce que son rein a de longues anses de Henlé', 'Parce qu’il boit beaucoup', 'Parce qu’il n’a pas de rein', 'Parce qu’il sue abondamment'], 0, 'De longues anses de Henlé permettent un gradient osmotique élevé dans la médullaire.'],
            ['Comment le dromadaire économise-t-il l’eau de sudation ?', ['En laissant sa température corporelle varier d’environ 34 à 41 °C', 'En maintenant 37 °C strictement', 'En stockant l’eau dans sa bosse', 'En ne respirant pas'], 0, 'La bosse stocke de la graisse, non de l’eau ; la variation de température retarde la sudation.'],
            ['Pourquoi l’hémoglobine est-elle moins saturée en altitude ?', ['Parce que la pression partielle d’O₂ est plus faible', 'Parce que la fraction d’O₂ de l’air tombe à 5 %', 'Parce que l’hémoglobine est détruite', 'Parce que le CO₂ augmente fortement'], 0, 'La fraction d’O₂ reste de 21 %, mais la pression totale baisse, donc la pression partielle aussi.'],
            ['Quelle hormone augmente la production de globules rouges en altitude ?', ['L’érythropoïétine (EPO)', 'L’insuline', 'La progestérone', 'L’inhibine'], 0, 'L’hypoxie stimule la sécrétion d’EPO par le rein.'],
            ['Que se passe-t-il lors du réflexe de plongée ?', ['Bradycardie et vasoconstriction périphérique', 'Tachycardie et vasodilatation', 'Arrêt du cœur', 'Hyperventilation prolongée'], 0, 'L’oxygène est réservé au cœur et au cerveau.'],
            ['Dans le cas pratique, quelle est l’autonomie aérobie en plongée (60 mL/kg, consommation 3 mL/kg/min) ?', ['5 minutes', '20 minutes', '60 minutes', '180 minutes'], 1, '60 / 3 = 20 minutes.'],
            ['Quelle est la différence entre acclimatation et adaptation ?', ['L’acclimatation est un ajustement réversible d’un individu, l’adaptation un changement génétique sélectionné', 'Elles sont identiques', 'L’acclimatation est génétique', 'L’adaptation dure quelques jours'], 0, 'L’acclimatation est individuelle et réversible ; l’adaptation concerne des populations sur plusieurs générations.'],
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
