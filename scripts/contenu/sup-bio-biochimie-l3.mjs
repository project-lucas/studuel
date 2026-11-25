// BIOCHIMIE STRUCTURALE ET MÉTABOLIQUE — L3 BIO (licence Sciences de la vie, 3e année).
// Matière `bio-biochimie`, classe « L3 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-biochimie',
  nom: 'Biochimie structurale et métabolique',

  titreMigration: 'BIOCHIMIE L3 BIO — RÉGULATION DU MÉTABOLISME, REPLIEMENT DES PROTÉINES, PURIFICATION (3 chapitres)',

  motif: `Contenu de la matière bio-biochimie de la licence Sciences de la vie,
troisième année (classe « L3 bio »).

Trois chapitres : la régulation du métabolisme, la structure et le repliement des protéines,
les techniques de purification et d’analyse. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La régulation du métabolisme',
          axe: 'Biochimie structurale et métabolique — 3e année',
          lecon: {
            titre: 'Qui commande les flux : enzymes clés, hormones et énergie',
            cours: `Le métabolisme n’est pas une somme de voies indépendantes : il est coordonné pour répondre à l’état nutritionnel et aux besoins énergétiques. Dans chaque voie, le contrôle porte surtout sur quelques **enzymes clés**, qui catalysent des étapes **loin de l’équilibre**.

## Quelles enzymes régulent un flux ?
Une réaction proche de l’équilibre (rapport Q des concentrations proche de la constante d’équilibre, ΔG voisin de 0) s’adapte aux variations de substrat sans être régulée. Les étapes régulatrices ont un **ΔG très négatif** dans la cellule, donc irréversibles : c’est le cas de l’hexokinase, de la phosphofructokinase-1 (PFK-1) et de la pyruvate kinase dans la glycolyse. Les voies opposées (glycolyse et néoglucogenèse) sont séparées au niveau de ces étapes par des enzymes distinctes, ce qui permet de les réguler séparément et d’éviter les **cycles futiles** (dissipation d’ATP).

## Trois niveaux de régulation
| Niveau | Délai | Mécanisme | Exemple |
| Allostérie | Secondes | Effecteur lié hors du site actif, rétro-inhibition | PFK-1 inhibée par l’ATP et le citrate |
| Modification covalente | Secondes à minutes | Phosphorylation par kinases, déphosphorylation par phosphatases | Glycogène phosphorylase |
| Quantité d’enzyme | Heures | Régulation de l’expression génique, dégradation | Enzymes de la lipogenèse induites par l’insuline |

## La PFK-1, enzyme pacemaker de la glycolyse
La PFK-1 transforme le fructose-6-phosphate en fructose-1,6-bisphosphate. Elle est **inhibée** par l’ATP (et le citrate, signal d’abondance) et **activée** par l’AMP et surtout par le **fructose-2,6-bisphosphate**, activateur le plus puissant dans le foie, qui est un signal de l’état nourri : l’insuline augmente sa concentration, le glucagon la diminue. Le fructose-2,6-bisphosphate inhibe aussi la fructose-1,6-bisphosphatase de la néoglucogenèse.

## Le glycogène : phosphorylation en cascade
- **Glucagon** (foie) ou **adrénaline** (foie, muscle) : récepteur couplé à une protéine G, adénylate cyclase, **AMPc**, **PKA**, qui active la **phosphorylase kinase**, laquelle phosphoryle la **glycogène phosphorylase** (forme a active) : dégradation du glycogène. La PKA inactive en même temps la glycogène synthase par phosphorylation.
- **Insuline** : active des phosphatases (protéine phosphatase 1), qui déphosphorylent ces enzymes : la glycogène synthase devient active, la phosphorylase inactive.
Dans le foie, la glycogénolyse libère du glucose dans le sang (présence de glucose-6-phosphatase). Dans le muscle, elle alimente la glycolyse locale, et le glucose-6-phosphate ne peut pas être libéré dans le sang.

## Le capteur d’énergie : l’AMPK
Quand le rapport AMP/ATP augmente, la **protéine kinase activée par l’AMP (AMPK)** est activée. Elle phosphoryle des cibles pour **activer les voies productrices d’ATP** (captation du glucose, oxydation des acides gras) et **inactiver les voies consommatrices** (synthèse d’acides gras par inactivation de l’**acétyl-CoA carboxylase**, synthèse du cholestérol). La metformine, antidiabétique, agit en partie par ce biais.

## L’intégration entre organes
- **État nourri** (insuline) : stockage du glucose en glycogène, synthèse d’acides gras et de triglycérides.
- **Jeûne court** (glucagon) : glycogénolyse hépatique, puis néoglucogenèse.
- **Jeûne prolongé** : lipolyse, β-oxydation, production de corps cétoniques par le foie (le cerveau en consomme), épargne des protéines musculaires.

!> L’erreur classique : croire que l’insuline et le glucagon agissent sur des enzymes différentes de la même voie sans se croiser. Les deux hormones régulent, en sens opposé, les mêmes enzymes clés par phosphorylation et déphosphorylation.

## Cas pratique
*Situation.* Un hépatocyte est exposé à du glucagon. On dose la glycogène phosphorylase : l’activité est multipliée, mais la glycogène synthase est presque éteinte. On traite en parallèle des cellules par un inhibiteur de la PKA : les deux effets disparaissent.

*Analyse.* Le glucagon augmente l’AMPc, donc la PKA ; celle-ci active (via la phosphorylase kinase) la phosphorylase et phosphoryle la synthase, qui s’inactive. L’inhibition de la PKA coupe la cascade, ce qui prouve que les deux effets dépendent d’elle.

*Conclusion.* Une même kinase oriente le flux vers la dégradation du glycogène et empêche en même temps sa resynthèse : un cycle futile est ainsi évité.`,
          },
          questions: [
            ['Quelle propriété ont les étapes d’une voie souvent soumises à régulation ?', ['Elles sont proches de l’équilibre', 'Elles sont loin de l’équilibre, avec un ΔG très négatif', 'Elles sont toujours réversibles', 'Elles n’utilisent jamais d’enzyme'], 1, 'Les enzymes clés catalysent des étapes irréversibles dans la cellule, donc contrôlables.'],
            ['Quel est l’activateur le plus puissant de la PFK-1 hépatique ?', ['Le fructose-2,6-bisphosphate', 'Le citrate', 'L’ATP', 'Le glucagon directement'], 0, 'Le fructose-2,6-bisphosphate active la PFK-1 et inhibe la fructose-1,6-bisphosphatase.'],
            ['Quel effecteur inhibe la PFK-1 ?', ['L’AMP', 'L’ATP et le citrate', 'Le fructose-2,6-bisphosphate', 'L’insuline directement'], 1, 'L’ATP et le citrate signalent l’abondance d’énergie et de substrats.'],
            ['Quelle forme de la glycogène phosphorylase est la plus active ?', ['La forme déphosphorylée', 'La forme phosphorylée (a)', 'La forme liée à l’insuline', 'La forme liée au glucose-6-phosphatase'], 1, 'La phosphorylation par la phosphorylase kinase active la dégradation du glycogène.'],
            ['Quel second messager relaie l’action du glucagon dans l’hépatocyte ?', ['AMPc', 'IP3', 'Ca2+ seul', 'GMP cyclique'], 0, 'Le récepteur du glucagon active Gs, l’adénylate cyclase et donc la PKA.'],
            ['Quel effet l’insuline a-t-elle sur la glycogène synthase ?', ['Elle l’inactive par phosphorylation', 'Elle l’active par déphosphorylation', 'Elle la dégrade', 'Elle n’a aucun effet'], 1, 'Les phosphatases activées par l’insuline déphosphorylent et activent la glycogène synthase.'],
            ['Pourquoi le muscle ne libère-t-il pas de glucose dans le sang après glycogénolyse ?', ['Il n’a pas de glycogène', 'Il n’a pas de glucose-6-phosphatase', 'Il n’a pas de phosphorylase', 'Il n’exprime pas l’insuline'], 1, 'Sans glucose-6-phosphatase, le glucose-6-phosphate reste dans le muscle et alimente sa glycolyse.'],
            ['Quand l’AMPK est-elle activée ?', ['Quand le rapport AMP/ATP augmente', 'Quand l’ATP est abondant', 'Quand l’insuline est élevée', 'Quand le citrate est élevé'], 0, 'L’AMPK détecte une baisse du niveau d’énergie cellulaire.'],
            ['Quel est l’effet de l’AMPK sur l’acétyl-CoA carboxylase ?', ['Activation', 'Inactivation par phosphorylation, d’où baisse de la synthèse d’acides gras', 'Dégradation', 'Aucun'], 1, 'L’AMPK freine les voies consommatrices d’ATP comme la synthèse d’acides gras.'],
            ['Pourquoi la glycolyse et la néoglucogenèse utilisent-elles des enzymes différentes aux étapes irréversibles ?', ['Pour les réguler indépendamment et éviter un cycle futile', 'Parce qu’elles ont lieu dans des organites différents seulement', 'Parce que la néoglucogenèse ne consomme pas d’énergie', 'Parce que la glycolyse est réversible'], 0, 'Deux jeux d’enzymes permettent un contrôle séparé et évitent la dissipation d’ATP.'],
            ['Après un jeûne prolongé, quel combustible alternatif le cerveau utilise-t-il en partie ?', ['Les corps cétoniques', 'Les acides gras libres directement', 'Le glycogène musculaire', 'Le cholestérol'], 0, 'Le foie produit des corps cétoniques à partir de l’acétyl-CoA issu de la β-oxydation.'],
            ['Dans le cas pratique, l’inhibiteur de la PKA supprime les deux effets du glucagon. Cela montre que…', ['Les deux effets passent par la PKA', 'Le glucagon agit sans récepteur', 'La phosphorylase n’est pas régulée', 'L’AMPc est dégradé par la PKA'], 0, 'La PKA est le relais commun de l’activation de la phosphorylase et de l’inactivation de la synthase.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La structure et le repliement des protéines',
          axe: 'Biochimie structurale et métabolique — 3e année',
          lecon: {
            titre: 'De la séquence à la forme : comment une chaîne trouve sa structure',
            cours: `La fonction d’une protéine dépend de sa conformation tridimensionnelle. Celle-ci est dictée par la **séquence en acides aminés**, mais dans la cellule, le repliement est aidé et contrôlé.

## Les niveaux de structure
- **Primaire** : séquence des acides aminés, liés par des liaisons peptidiques.
- **Secondaire** : motifs locaux stabilisés par des liaisons hydrogène du squelette (hélice α, feuillet β).
- **Tertiaire** : repliement global d’une chaîne.
- **Quaternaire** : assemblage de plusieurs chaînes (l’hémoglobine compte quatre sous-unités).

## Les structures secondaires
| Structure | Caractéristiques |
| Hélice α | 3,6 résidus par tour, pas de 5,4 Å, élévation de 1,5 Å par résidu ; liaisons H entre le C=O du résidu i et le N–H du résidu i+4 |
| Feuillet β | Brins étendus, liaisons H entre brins voisins, parallèles ou antiparallèles |
| Coude β | Inversion de direction de la chaîne, souvent riche en glycine et proline |

La liaison peptidique est plane, avec un caractère partiel de double liaison. Seuls les angles **φ et ψ** autour du carbone α sont libres ; le diagramme de **Ramachandran** montre les zones permises, restreintes par les encombrements stériques. La proline est un briseur d’hélice α, et la glycine, sans chaîne latérale, est la plus flexible.

## Les forces du repliement
Dans l’eau, l’**effet hydrophobe** est la force motrice : les chaînes apolaires s’enfouissent au cœur, les chaînes polaires restent à la surface. S’y ajoutent liaisons hydrogène, interactions ioniques et van der Waals, et, dans les protéines extracellulaires, les **ponts disulfure** entre cystéines (liaison covalente).

## Anfinsen et le paradoxe de Levinthal
Anfinsen a montré avec la **ribonucléase A** que l’urée (qui rompt les interactions non covalentes) et le β-mercaptoéthanol (qui réduit les ponts disulfure) dénaturent la protéine et abolissent son activité. Après élimination de ces agents, l’enzyme retrouve sa conformation et son activité : **toute l’information du repliement est dans la séquence** (prix Nobel 1972). Le **paradoxe de Levinthal** fait remarquer qu’une chaîne ne peut pas explorer toutes les conformations possibles au hasard : le repliement suit des voies privilégiées, vers un **paysage énergétique** en entonnoir.

## Les assistants du repliement
- **Chaperons** (Hsp70 par exemple) : se fixent à des segments hydrophobes exposés des chaînes naissantes ou dénaturées et empêchent leur agrégation.
- **Chaperonines** (GroEL/GroES chez *E. coli*) : chambre cylindrique, dépendante de l’ATP, qui isole une protéine pour la replier.
- **PDI** (protéine disulfure isomérase) : catalyse la formation et le réarrangement des ponts disulfure dans le RE.
- **Peptidyl-prolyl isomérases** : accélèrent l’isomérisation cis-trans de la proline.

## Quand le repliement échoue
- **Mucoviscidose** : la mutation la plus fréquente, **ΔF508** de CFTR (perte d’une phénylalanine), entraîne un mauvais repliement : la protéine est dégradée avant d’atteindre la membrane.
- **Maladies amyloïdes** : le peptide Aβ s’agrège en fibrilles riches en feuillets β dans la maladie d’Alzheimer.
- **Prions** : la forme infectieuse PrPSc, riche en feuillets β, convertit la forme normale PrPC en sa propre conformation. L’agent infectieux est une protéine, sans acide nucléique.

!> L’erreur classique : croire que seule la structure secondaire est stabilisée par des liaisons hydrogène. L’effet hydrophobe, non lié à une attraction mais à l’entropie de l’eau, est la force principale du repliement tertiaire.

## Cas pratique
*Situation.* On traite la ribonucléase A par de l’urée 8 M et du β-mercaptoéthanol : l’activité tombe à zéro. Première expérience : on élimine d’abord l’urée en gardant le β-mercaptoéthanol, puis on retire celui-ci et on laisse les ponts se former à l’air. Seconde expérience : on élimine d’abord le β-mercaptoéthanol, l’urée étant encore présente. L’activité retrouvée est respectivement de près de 100 % et d’environ 1 %.

*Analyse.* Dans la seconde expérience, la protéine, encore dépliée, s’oxyde au hasard : elle forme de mauvais ponts disulfure (parmi 105 appariements possibles pour 8 cystéines, un seul est correct, soit environ 1 %). Dans la première expérience, le repliement s’opère avant la formation des ponts, qui se forment alors sur la bonne structure.

*Conclusion.* La séquence dicte la structure, mais l’ordre des événements compte. Dans la cellule, la PDI joue le rôle de correcteur en réarrangeant les mauvais ponts.`,
          },
          questions: [
            ['Combien de résidus par tour comporte une hélice α ?', ['2', '3,6', '5,4', '10'], 1, 'L’hélice α compte 3,6 résidus par tour.'],
            ['Entre quels résidus se forment les liaisons H d’une hélice α ?', ['i et i+1', 'i et i+4', 'i et i+10', 'Entre brins voisins'], 1, 'Le C=O du résidu i s’associe au N–H du résidu i+4.'],
            ['Quelle est la longueur d’une hélice α de 30 résidus (1,5 Å par résidu) ?', ['15 Å', '45 Å', '162 Å', '300 Å'], 1, '30 × 1,5 Å = 45 Å.'],
            ['Quelle force est considérée comme le moteur principal du repliement d’une protéine soluble ?', ['L’effet hydrophobe', 'Les ponts disulfure', 'La liaison peptidique', 'Les liaisons ioniques seules'], 0, 'L’enfouissement des chaînes apolaires au cœur de la protéine est favorisé par l’entropie de l’eau.'],
            ['Que montre l’expérience d’Anfinsen sur la ribonucléase A ?', ['Que la séquence contient toute l’information du repliement', 'Que les chaperons sont indispensables', 'Que l’urée est un cofacteur', 'Que la protéine ne se replie jamais seule'], 0, 'La protéine dénaturée retrouve sa structure et son activité après élimination des agents.'],
            ['Quel acide aminé est un briseur d’hélice α ?', ['L’alanine', 'La proline', 'La leucine', 'La lysine'], 1, 'Le cycle de la proline impose un angle φ fixe et supprime un donneur de liaison H.'],
            ['Quel rôle joue la PDI ?', ['Elle clive le peptide signal', 'Elle catalyse la formation et le réarrangement des ponts disulfure', 'Elle hydrolyse l’ATP', 'Elle ajoute des sucres'], 1, 'La PDI agit dans le RE pour obtenir les bons ponts disulfure.'],
            ['Que fait GroEL/GroES ?', ['Il forme une chambre dépendante de l’ATP où une protéine se replie', 'Il dégrade les protéines', 'Il synthétise des protéines', 'Il glycosyle les protéines'], 0, 'Les chaperonines isolent la protéine non repliée pour éviter son agrégation.'],
            ['Quelle est la cause moléculaire de la mucoviscidose la plus fréquente ?', ['Une délétion de la phénylalanine 508 de CFTR, qui altère son repliement', 'Un excès de PDI', 'Une mutation de l’hémoglobine', 'Un déficit en chaperons du noyau'], 0, 'ΔF508 mène à une protéine mal repliée, dégradée avant d’atteindre la membrane.'],
            ['La forme infectieuse du prion PrPSc est surtout riche en…', ['Hélices α', 'Feuillets β', 'Ponts disulfure', 'Glucides'], 1, 'PrPSc, riche en feuillets β, convertit PrPC en sa propre conformation.'],
            ['Dans le cas pratique, pourquoi l’enzyme retrouve-t-elle environ 1 % d’activité si les ponts se forment dans la protéine dépliée ?', ['Les ponts se forment au hasard, une seule combinaison sur 105 est correcte', 'L’urée détruit les cystéines', 'Le β-mercaptoéthanol clive la chaîne', 'L’enzyme n’a pas de cystéine'], 0, 'Pour 8 cystéines il existe 105 appariements possibles, soit environ 1 % de bons ponts au hasard.'],
            ['Que représente le paradoxe de Levinthal ?', ['L’impossibilité d’un repliement par exploration aléatoire de toutes les conformations', 'La stabilité des ponts disulfure', 'L’absence de chaperons chez les bactéries', 'La dégradation des prions'], 0, 'Le repliement suit donc des voies privilégiées, comme dans un entonnoir énergétique.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les techniques de purification et d’analyse',
          axe: 'Biochimie structurale et métabolique — 3e année',
          lecon: {
            titre: 'Isoler une protéine, la caractériser, la quantifier',
            cours: `Étudier une protéine suppose souvent de l’isoler d’un mélange de milliers d’autres. La purification enchaîne des étapes qui exploitent chacune une propriété différente : **solubilité, charge, taille, affinité**.

## De la cellule à l’extrait
1. **Lyse** des cellules (sonication, broyage, détergent) dans un tampon contenant des inhibiteurs de protéases, à 4 °C.
2. **Centrifugation différentielle** : noyaux, mitochondries, microsomes, puis cytosol (surnageant à 100 000 g) se séparent selon leur taille et densité.
3. **Précipitation** par le sulfate d’ammonium (relargage) : les protéines précipitent selon leur solubilité à forte force ionique.

## Les chromatographies
| Technique | Propriété exploitée | Principe |
| Échange d’ions | Charge nette | Une protéine chargée se lie à une résine de charge opposée, éluée par un gradient de sel ou un changement de pH |
| Tamisage moléculaire (exclusion) | Taille | Les grosses molécules, exclues des pores, sortent en premier ; les petites sortent en dernier |
| Affinité | Interaction spécifique | Ligand fixé à la résine (substrat, anticorps, étiquette His fixée sur nickel, éluée par l’imidazole) |
| Hydrophobe | Zones hydrophobes | Fixation à forte concentration de sel |

Une protéine de pI 8 à pH 7 porte une charge nette positive : elle se fixe sur un échangeur de **cations** (résine chargée négativement comme la carboxyméthyl-cellulose). À un pH supérieur à son pI, elle serait négative et se fixerait sur un échangeur d’anions.

## L’électrophorèse
- **SDS-PAGE** : le **SDS** (détergent anionique) dénature les protéines et leur confère une charge négative proportionnelle à leur masse. Dans un gel de polyacrylamide, elles migrent vers l’anode **uniquement selon leur masse** : les petites vont le plus loin. Le β-mercaptoéthanol réduit les ponts disulfure. Un marqueur de masses permet d’estimer la masse (relation linéaire entre la distance et le logarithme de la masse).
- **Focalisation isoélectrique** : séparation dans un gradient de pH, chaque protéine s’arrête à son pI (charge nette nulle).
- **Électrophorèse bidimensionnelle** : focalisation isoélectrique puis SDS-PAGE ; sépare des milliers de protéines selon pI et masse.
- **Western blot** : transfert sur membrane, puis détection par un anticorps spécifique, ce qui identifie une protéine précise.

## Quantifier : dosage et tableau de purification
Les dosages de **Bradford** (bleu de Coomassie) et à l’acide bicinchoninique mesurent les protéines. On suit une purification par un **tableau** : protéines totales, activité totale (unités), **activité spécifique** (unités par mg de protéines), **rendement** (activité conservée, en %) et **facteur de purification** (rapport des activités spécifiques).

## Identifier : spectrométrie de masse
Après digestion par la trypsine (coupe après lysine et arginine), les peptides sont ionisés (**MALDI** ou **électrospray**) et séparés selon leur rapport masse/charge. L’empreinte des peptides ou leur fragmentation (MS/MS) identifient la protéine par comparaison avec des banques de séquences. La **dégradation d’Edman** lit la séquence N-terminale.

!> L’erreur classique : croire que la meilleure étape est celle qui donne le meilleur rendement. Un bon protocole vise l’équilibre entre rendement et pureté.

## Cas pratique
*Situation.* Purification d’une enzyme : extrait brut, 1 000 mg de protéines et 5 000 unités ; après sulfate d’ammonium, 200 mg et 4 500 unités ; après échange d’ions, 25 mg et 3 600 unités.

*Analyse.* Activité spécifique : 5 U/mg (extrait), 22,5 U/mg (sulfate), 144 U/mg (échange d’ions). Rendement final : 3 600 / 5 000 = 72 %. Facteur de purification : 144 / 5 = environ 29.

*Conclusion.* L’enzyme est environ 29 fois plus pure qu’au départ, avec 72 % de l’activité conservée. L’étape d’échange d’ions apporte le meilleur gain de pureté (facteur de 6,4 par rapport à l’étape précédente, contre 4,5 pour le sulfate d’ammonium), en éliminant environ 87 % des protéines restantes pour une perte d’activité de 20 %.`,
          },
          questions: [
            ['Quelle propriété le SDS-PAGE exploite-t-il pour séparer les protéines ?', ['La charge nette native', 'La masse, grâce à une charge uniforme apportée par le SDS', 'Le point isoélectrique', 'L’affinité pour un ligand'], 1, 'Le SDS donne une charge négative proportionnelle à la masse ; la migration dépend donc de la masse.'],
            ['En chromatographie d’exclusion (tamisage moléculaire), quelles molécules sortent en premier ?', ['Les petites', 'Les grosses, exclues des pores', 'Les plus chargées', 'Les plus hydrophobes'], 1, 'Les grosses molécules ne pénètrent pas dans les pores et parcourent un trajet plus court.'],
            ['Une protéine de pI 8 est dans un tampon à pH 7. Sur quel échangeur se fixera-t-elle ?', ['Un échangeur de cations (résine chargée négativement)', 'Un échangeur d’anions', 'Aucun', 'Une colonne de tamisage uniquement'], 0, 'Sa charge nette est positive à pH 7 (pH inférieur au pI).'],
            ['Quel agent élue une protéine à étiquette His fixée sur une colonne de nickel ?', ['L’imidazole', 'Le SDS', 'Le sulfate d’ammonium', 'L’urée à 8 M uniquement'], 0, 'L’imidazole entre en compétition avec les histidines pour le nickel.'],
            ['Que permet un western blot ?', ['De mesurer le pI', 'De détecter une protéine donnée par un anticorps après transfert sur membrane', 'De séquencer l’ADN', 'De séparer par taille uniquement'], 1, 'Après SDS-PAGE, le transfert sur membrane puis l’anticorps identifient la protéine cible.'],
            ['À quoi sert le β-mercaptoéthanol dans un tampon d’échantillon pour SDS-PAGE ?', ['À réduire les ponts disulfure', 'À charger les protéines', 'À précipiter les acides nucléiques', 'À colorer le gel'], 0, 'Il rompt les ponts disulfure pour que la migration ne dépende que de la masse des chaînes.'],
            ['Dans l’électrophorèse bidimensionnelle, les deux dimensions séparent selon…', ['La masse puis la masse', 'Le pI puis la masse', 'La charge puis la charge', 'L’affinité puis le pI'], 1, 'Focalisation isoélectrique (pI) puis SDS-PAGE (masse).'],
            ['Que signifie le facteur de purification ?', ['Le rapport entre l’activité spécifique finale et initiale', 'Le pourcentage de protéines perdues', 'La quantité d’unités finales', 'Le nombre d’étapes'], 0, 'C’est le rapport des activités spécifiques, en unités par mg de protéines.'],
            ['Dans le cas pratique, quelle est l’activité spécifique après sulfate d’ammonium ?', ['4,5 U/mg', '22,5 U/mg', '144 U/mg', '4 500 U/mg'], 1, '4 500 U / 200 mg = 22,5 U/mg.'],
            ['Dans le cas pratique, quel est le rendement final de la purification ?', ['29 %', '50 %', '72 %', '144 %'], 2, '3 600 / 5 000 = 72 % de l’activité de départ.'],
            ['La trypsine coupe les protéines après…', ['Les résidus lysine et arginine', 'Les résidus aromatiques', 'Les cystéines', 'Les prolines'], 0, 'Elle coupe après lysine ou arginine, ce qui donne des peptides adaptés à la spectrométrie de masse.'],
            ['En spectrométrie de masse, les peptides ionisés sont séparés selon…', ['Leur rapport masse/charge', 'Leur pI', 'Leur hydrophobicité uniquement', 'Leur affinité'], 0, 'La mesure du rapport m/z des ions donne une empreinte qui identifie la protéine.'],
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
