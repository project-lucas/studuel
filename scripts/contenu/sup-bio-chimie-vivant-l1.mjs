// CHIMIE POUR LE VIVANT — L1 BIO (licence Sciences de la vie, 1re année).
// Matière `bio-chimie-vivant`, classe « L1 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-chimie-vivant',
  nom: 'Chimie pour le vivant',

  titreMigration: 'CHIMIE POUR LE VIVANT L1 BIO — ATOME ET LIAISON, SOLUTIONS ACIDES ET BASES, CHIMIE ORGANIQUE, THERMODYNAMIQUE (4 chapitres)',

  motif: `Contenu de la matière bio-chimie-vivant de la licence Sciences de la vie,
première année (classe « L1 bio »).

Quatre chapitres : l’atome et la liaison chimique, les solutions aqueuses, les acides et les
bases, la chimie organique (fonctions et isomérie), la thermodynamique chimique. Chaque chapitre :
une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’atome et la liaison chimique',
          axe: 'Chimie pour le vivant — 1re année',
          lecon: {
            titre: 'De l’atome à la molécule d’eau : structure électronique et liaisons',
            cours: `Le vivant est fait de quelques éléments seulement : **C, H, O, N** (plus de 95 % de la masse d’une cellule), puis **P, S**, et des ions comme Na+, K+, Ca2+, Mg2+, Cl−. Comprendre leur comportement passe par la structure de l’atome.

## L’atome
Un atome comprend un **noyau** (protons de charge +, neutrons neutres) entouré d’**électrons** de charge −. Le **numéro atomique Z** est le nombre de protons (donc d’électrons dans l’atome neutre) ; le **nombre de masse A** est la somme protons + neutrons. Des **isotopes** ont le même Z mais des A différents : le carbone 12 (6 neutrons), le carbone 13, et le carbone 14, radioactif, utilisé pour la datation.

La **masse molaire atomique** s’exprime en g/mol : une mole contient **6,02 × 10²³ entités** (nombre d’Avogadro).

## La structure électronique
Les électrons occupent des **orbitales** regroupées en **couches** (n = 1, 2, 3…) et **sous-couches** (s, p, d). Capacités : s = 2 électrons, p = 6, d = 10. Trois règles les remplissent :
- **Klechkowski** : on remplit par énergie croissante (1s, 2s, 2p, 3s, 3p, 4s, 3d…) ;
- **Pauli** : une orbitale contient au plus 2 électrons, de spins opposés ;
- **Hund** : dans des orbitales de même énergie, on place d’abord un électron par orbitale, spins parallèles.

Exemples : O (Z = 8) : 1s² 2s² 2p⁴ ; N (Z = 7) : 1s² 2s² 2p³ ; C (Z = 6) : 1s² 2s² 2p². Les **électrons de valence** (dernière couche) font la chimie : 4 pour le carbone, 5 pour l’azote, 6 pour l’oxygène, 1 pour l’hydrogène.

## Électronégativité
Elle mesure la tendance d’un atome à attirer les électrons d’une liaison. Sur l’échelle de Pauling : H 2,1 ; C 2,5 ; N 3,0 ; O 3,5 ; F 4,0. Elle augmente vers la droite et vers le haut du tableau périodique.

## Les liaisons
- **Covalente** : mise en commun d’une paire d’électrons (simple), de deux (double), de trois (triple). **Apolaire** si les atomes ont la même électronégativité (H–H, C–C), **polaire** sinon (O–H, N–H) : l’atome le plus électronégatif porte une charge partielle δ−.
- **Ionique** : transfert d’électrons entre atomes d’électronégativité très différente (NaCl).
- **Règle de l’octet** : les atomes tendent à s’entourer de 8 électrons (2 pour H).

## Géométrie et polarité des molécules
La méthode **VSEPR** place les doublets (liants et non liants) le plus loin possible les uns des autres :
| Molécule | Doublets | Forme | Angle approx. |
| CH4 | 4 liants | Tétraèdre | 109,5° |
| NH3 | 3 liants + 1 non liant | Pyramide | 107° |
| H2O | 2 liants + 2 non liants | Coudée | 104,5° |
| CO2 | 2 doubles liaisons | Linéaire | 180° |

Une molécule est **polaire** si les moments dipolaires des liaisons ne s’annulent pas. L’eau est polaire (forme coudée). Le CO2 est apolaire malgré ses liaisons C=O polaires, car sa géométrie linéaire annule les moments.

## Les liaisons faibles
La **liaison hydrogène** unit un H porté par un atome très électronégatif (O, N) à un doublet d’un autre O ou N voisin. Elle vaut environ **20 kJ/mol**, contre environ 400 kJ/mol pour une liaison covalente. Elle explique les propriétés de l’eau (température d’ébullition élevée), la double hélice de l’ADN et la structure des protéines. Les **forces de van der Waals** sont encore plus faibles et agissent entre molécules apolaires. Les **interactions hydrophobes** regroupent les groupes apolaires dans l’eau.

> Les liaisons covalentes fabriquent les molécules, les liaisons faibles façonnent leur forme et leurs interactions.

!> L’erreur classique : conclure qu’une molécule à liaisons polaires est forcément polaire. Il faut tenir compte de la géométrie : CO2 est apolaire, H2O est polaire.

## Cas pratique
*Situation.* Établir la structure électronique de l’oxygène, prévoir la forme de la molécule d’eau et expliquer son caractère polaire.

*Analyse.* O, Z = 8 : 1s² 2s² 2p⁴, soit 6 électrons de valence : il lui manque deux électrons pour atteindre l’octet, donc il forme **deux liaisons covalentes** avec deux H et garde **deux doublets non liants**. Quatre doublets autour de O : géométrie de base tétraédrique, molécule **coudée** (environ 104,5°). Les liaisons O–H sont polaires (3,5 contre 2,1) : O porte δ−, chaque H δ+. À cause de la forme coudée, les moments dipolaires ne s’annulent pas.

*Conclusion.* L’eau est une molécule **polaire**, capable de former des liaisons hydrogène : bon solvant pour les ions et les molécules polaires, d’où son rôle central dans le vivant.`,
          },
          questions: [
            ['Que représente le numéro atomique Z ?', ['Le nombre de neutrons', 'Le nombre de protons', 'La somme protons + neutrons', 'La masse molaire'], 1, 'Z est le nombre de protons, égal au nombre d’électrons de l’atome neutre.'],
            ['Quelle est la structure électronique de l’oxygène (Z = 8) ?', ['1s² 2s² 2p²', '1s² 2s² 2p⁴', '1s² 2s² 2p⁶', '1s² 2s⁴'], 1, '8 électrons : 2 + 2 + 4.'],
            ['Combien d’électrons de valence possède le carbone ?', ['2', '4', '6', '8'], 1, 'C : 1s² 2s² 2p², soit 4 électrons sur la couche externe.'],
            ['Quel atome est le plus électronégatif ?', ['H', 'C', 'N', 'O'], 3, 'Dans cette liste, O (3,5) est le plus électronégatif.'],
            ['Des isotopes ont…', ['Le même Z et des A différents', 'Le même A et des Z différents', 'Le même nombre de neutrons', 'Des propriétés chimiques très différentes'], 0, 'Ils ne diffèrent que par le nombre de neutrons.'],
            ['Combien d’entités contient une mole ?', ['6,02 × 10²³', '6,02 × 10³²', '3,14 × 10²³', '1,6 × 10⁻¹⁹'], 0, 'C’est le nombre d’Avogadro.'],
            ['Quelle est la géométrie de la molécule d’eau ?', ['Linéaire', 'Coudée', 'Plane triangulaire', 'Tétraédrique'], 1, 'Deux doublets liants et deux non liants autour de O donnent une forme coudée.'],
            ['Pourquoi le CO2 est-il apolaire ?', ['Ses liaisons sont apolaires', 'Sa géométrie linéaire annule les moments dipolaires', 'Il n’a pas de liaisons', 'Il contient du carbone'], 1, 'Les deux moments C=O sont opposés et se compensent.'],
            ['Quelle est la forme de CH4 ?', ['Plane carrée', 'Pyramidale', 'Tétraédrique', 'Linéaire'], 2, 'Quatre doublets liants s’éloignent au maximum : angle de 109,5°.'],
            ['Quel type de liaison unit deux molécules d’eau voisines ?', ['Covalente', 'Ionique', 'Hydrogène', 'Métallique'], 2, 'Le H d’une molécule est attiré par le doublet de l’oxygène de la voisine.'],
            ['Une liaison hydrogène est plus forte qu’une liaison covalente.', ['Vrai', 'Faux'], 1, 'Elle vaut environ 20 kJ/mol, contre 400 kJ/mol pour une covalente.'],
            ['Quelle règle impose au plus 2 électrons par orbitale, de spins opposés ?', ['La règle de Hund', 'Le principe de Pauli', 'La règle de Klechkowski', 'La règle de l’octet'], 1, 'C’est le principe d’exclusion de Pauli.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les solutions aqueuses, les acides et les bases',
          axe: 'Chimie pour le vivant — 1re année',
          lecon: {
            titre: 'pH, acides, bases et tampons : la chimie des milieux biologiques',
            cours: `Le milieu cellulaire est une **solution aqueuse**. La plupart des réactions biologiques dépendent de la concentration en ions H3O+ : le **pH**. Le pH sanguin est maintenu entre **7,38 et 7,42**.

## Concentrations et dilutions
La **concentration molaire** d’un soluté est **C = n / V** (mol/L), n étant la quantité de matière. La concentration massique vaut C × M. Lors d’une **dilution**, la quantité de soluté est conservée : **C1 × V1 = C2 × V2**. Exemple : diluer 10 mL à 1 mol/L jusqu’à 100 mL donne 0,1 mol/L.

## Acide et base : la théorie de Brønsted
Un **acide** cède un proton H+ ; une **base** en capte un. Un acide HA forme avec sa base conjuguée A− un **couple** : HA + H2O ⇌ A− + H3O+.

Le **pH = −log [H3O+]**. L’**autoprotolyse** de l’eau donne **Ke = [H3O+] × [OH−] = 10⁻¹⁴** à 25 °C, donc pH + pOH = 14. Milieu **neutre** : pH 7 ; **acide** : pH < 7 ; **basique** : pH > 7. Une unité de pH correspond à un facteur 10 sur [H3O+].

## Acides forts et faibles
Un **acide fort** (HCl) se dissocie **totalement** : pH = −log C. Une **base forte** (NaOH) : pH = 14 + log C. Un **acide faible** (acide acétique, acide lactique) se dissocie **partiellement**, selon sa constante **Ka** :

= Ka = [A−][H3O+] / [HA] et pKa = −log Ka

Plus le pKa est petit, plus l’acide est fort. Pour un acide faible peu dissocié, pH ≈ ½ (pKa − log C). Exemples de pKa : acide acétique 4,76 ; acide lactique 3,9 ; ion ammonium NH4+ 9,25.

## Les solutions tampons
Une **solution tampon** résiste aux variations de pH lorsqu’on y ajoute un peu d’acide ou de base. Elle contient un **acide faible et sa base conjuguée** en quantités comparables. Son pH suit la relation d’**Henderson-Hasselbalch** :

= pH = pKa + log ([A−] / [HA])

Un tampon est le plus efficace pour un pH proche du pKa (à ±1 unité). Quand [A−] = [HA], pH = pKa : c’est aussi le pH à la **demi-équivalence** d’un titrage d’un acide faible.

Dans l’organisme : le tampon **hydrogénocarbonate / CO2** du sang (pKa apparent 6,1), le tampon **phosphate** intracellulaire, les protéines (histidine, hémoglobine).

## Le dosage acide-base
On ajoute une solution de concentration connue (le titrant) jusqu’à l’**équivalence**, où les quantités de réactifs sont dans les proportions stœchiométriques : **Ca × Va = Cb × Vb** pour un acide et une base monoprotiques. Le repérage se fait par un indicateur coloré ou la courbe de pH.

> Un tampon ne supprime pas la variation de pH : il l’amortit, tant qu’il reste de l’acide faible et de la base conjuguée.

!> L’erreur classique : confondre acide fort et acide concentré. La force dépend de la dissociation (pKa), la concentration est une autre grandeur.

## Cas pratique
*Situation.* Calculer le pH du sang à partir du couple CO2 / HCO3−. Concentration en HCO3− : 24 mmol/L ; pression partielle de CO2 : 40 mmHg ; solubilité du CO2 : 0,03 mmol/L par mmHg ; pKa = 6,1.

*Analyse.* CO2 dissous = 0,03 × 40 = **1,2 mmol/L**. Rapport [HCO3−] / [CO2] = 24 / 1,2 = **20**. pH = 6,1 + log 20 = 6,1 + 1,30 = **7,40**.

*Conclusion.* Le pH normal est bien retrouvé. Si la ventilation diminue et que la PCO2 monte à 60 mmHg, le CO2 dissous passe à 1,8 mmol/L et le pH vaut 6,1 + log(24 / 1,8) ≈ 6,1 + 1,12 = **7,22** : acidose respiratoire. Respirer plus vite fait baisser la PCO2 et remonte le pH.`,
          },
          questions: [
            ['Quel est le pH d’une solution d’acide chlorhydrique à 0,01 mol/L ?', ['1', '2', '3', '12'], 1, 'Acide fort : pH = −log 0,01 = 2.'],
            ['Quel est le pH d’une solution de soude (NaOH) à 0,001 mol/L à 25 °C ?', ['3', '7', '11', '14'], 2, 'Base forte : pH = 14 + log 0,001 = 11.'],
            ['On dilue 10 mL d’une solution à 1 mol/L jusqu’à 100 mL. Quelle est la nouvelle concentration ?', ['0,01 mol/L', '0,1 mol/L', '1 mol/L', '10 mol/L'], 1, 'C1V1 = C2V2 : 1 × 10 / 100 = 0,1.'],
            ['Que vaut le produit ionique de l’eau à 25 °C ?', ['10⁻⁷', '10⁻¹⁴', '1', '14'], 1, 'Ke = [H3O+][OH−] = 10⁻¹⁴.'],
            ['Dans une solution de pH 3, quelle est la concentration en H3O+ ?', ['10⁻³ mol/L', '10⁻¹¹ mol/L', '3 mol/L', '10³ mol/L'], 0, '[H3O+] = 10⁻pH.'],
            ['Quel acide est le plus fort ?', ['pKa = 9,25', 'pKa = 4,76', 'pKa = 3,9', 'pKa = 6,1'], 2, 'Plus le pKa est faible, plus l’acide est fort.'],
            ['Quel est le pH d’un tampon acétate avec [A−] = 0,2 mol/L, [HA] = 0,1 mol/L (pKa = 4,76) ?', ['4,46', '4,76', '5,06', '5,76'], 2, 'pH = 4,76 + log 2 ≈ 4,76 + 0,30 = 5,06.'],
            ['Quand [A−] = [HA], le pH vaut…', ['0', '7', 'pKa', '14'], 2, 'Le terme log 1 vaut zéro : pH = pKa.'],
            ['Qu’est-ce qui caractérise un acide selon Brønsted ?', ['Il capte un proton', 'Il cède un proton', 'Il capte un électron', 'Il cède un électron'], 1, 'L’acide est un donneur de proton, la base un accepteur.'],
            ['Un tampon est efficace pour un pH situé…', ['À ±1 unité du pKa', 'À 7 uniquement', 'Loin du pKa', 'Au-delà de 12'], 0, 'C’est là que les deux formes sont en quantités comparables.'],
            ['Un acide fort est forcément un acide concentré.', ['Vrai', 'Faux'], 1, 'La force dépend de la dissociation, la concentration est une autre grandeur.'],
            ['Quel est le pH du sang si la concentration en HCO3− est de 24 mmol/L et le CO2 dissous de 1,2 mmol/L (pKa 6,1) ?', ['6,1', '7,4', '7,7', '8,4'], 1, 'pH = 6,1 + log 20 ≈ 7,40.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La chimie organique : fonctions et isomérie',
          axe: 'Chimie pour le vivant — 1re année',
          lecon: {
            titre: 'Groupes fonctionnels et isomères : le langage de la chimie du carbone',
            cours: `La **chimie organique** étudie les composés du carbone. L’atome de carbone, tétravalent, forme des chaînes, des cycles et des liaisons multiples : il est à la base de toutes les biomolécules. La réactivité d’une molécule dépend de ses **groupes fonctionnels**.

## Les chaînes carbonées
Préfixes : **méth-** (1 C), **éth-** (2), **prop-** (3), **but-** (4), **pent-** (5), **hex-** (6). Les **alcanes** (liaisons simples, CnH2n+2) sont apolaires et peu réactifs. Un **alcène** porte une double liaison C=C, un **alcyne** une triple. Les composés **aromatiques** (benzène C6H6) possèdent un cycle à électrons délocalisés.

## Les principaux groupes fonctionnels
| Fonction | Groupe | Exemple |
| Alcool | –OH | Éthanol ; glycérol |
| Aldéhyde | –CHO | Propanal ; glucose (forme ouverte) |
| Cétone | C=O entre deux carbones | Propanone (acétone) ; fructose |
| Acide carboxylique | –COOH | Acide acétique ; acides gras |
| Ester | –COO– | Triglycérides |
| Amine | –NH2 | Acides aminés ; dopamine |
| Amide | –CO–NH– | Liaison peptidique |
| Thiol | –SH | Cystéine |
| Éther | –O– | Éther diéthylique |

Un alcool est **primaire**, **secondaire** ou **tertiaire** selon le nombre de carbones liés au carbone porteur du –OH. L’oxydation ménagée d’un alcool primaire donne un aldéhyde puis un acide ; celle d’un secondaire donne une cétone ; un tertiaire ne s’oxyde pas.

## L’isomérie
Deux **isomères** ont la **même formule brute** mais des structures différentes.

**Isomérie de constitution** (l’enchaînement des atomes diffère) :
- de **chaîne** : butane et méthylpropane (C4H10) ;
- de **position** : propan-1-ol et propan-2-ol ;
- de **fonction** : éthanol et éther diméthylique (C2H6O) ; propanal et propanone (C3H6O).

**Stéréoisomérie** (même enchaînement, disposition spatiale différente) :
- **Z/E** (ou cis/trans) autour d’une double liaison C=C non libre à la rotation ;
- **énantiomères** : images l’une de l’autre dans un miroir, non superposables. Ils sont liés à un **carbone asymétrique** (lié à quatre groupes différents). Deux énantiomères ont les mêmes propriétés physiques, mais font tourner le plan de la lumière polarisée de façon opposée (**activité optique**), et réagissent différemment avec les molécules chirales du vivant. Un mélange à parts égales est un **racémique**, optiquement inactif ;
- **diastéréoisomères** : stéréoisomères qui ne sont pas images l’un de l’autre dans un miroir. Pour n carbones asymétriques, jusqu’à **2ⁿ** stéréoisomères.

## Et dans le vivant ?
Les **acides aminés** des protéines sont de série L, les **oses** naturels de série D : le vivant utilise un seul énantiomère. Un médicament peut avoir un énantiomère actif et un autre sans effet ou toxique.

> Formule brute identique ne veut pas dire molécule identique : la fonction et la forme dans l’espace décident de l’activité.

!> L’erreur classique : croire que deux énantiomères sont deux molécules « différentes de formule ». Ils ont la même formule et le même enchaînement ; seule leur disposition spatiale diffère, comme une main gauche et une main droite.

## Cas pratique
*Situation.* On étudie la formule brute C3H6O et l’acide lactique CH3–CH(OH)–COOH.

*Analyse.* À la formule C3H6O correspondent notamment le **propanal** CH3–CH2–CHO (aldéhyde) et la **propanone** CH3–CO–CH3 (cétone) : ce sont des **isomères de fonction**. Dans l’acide lactique, le carbone central est lié à H, OH, CH3 et COOH : quatre groupes différents, donc **un carbone asymétrique** et **2 énantiomères**, l’acide L-lactique (le plus courant dans le muscle) et l’acide D-lactique.

*Conclusion.* Deux molécules de même formule brute peuvent avoir des fonctions et des propriétés chimiques différentes. Avec un seul carbone asymétrique, on compte 2¹ = 2 stéréoisomères, qui sont des énantiomères.`,
          },
          questions: [
            ['Quelle est la formule générale des alcanes ?', ['CnH2n', 'CnH2n+2', 'CnH2n−2', 'CnHn'], 1, 'Les alcanes saturés ont pour formule CnH2n+2.'],
            ['Quel groupe caractérise un acide carboxylique ?', ['–OH', '–CHO', '–COOH', '–NH2'], 2, 'Le groupe carboxyle –COOH.'],
            ['Quelle fonction porte la liaison peptidique ?', ['Ester', 'Amide', 'Éther', 'Cétone'], 1, 'La liaison peptidique est une fonction amide, –CO–NH–.'],
            ['La propanone est…', ['Un aldéhyde', 'Une cétone', 'Un alcool', 'Un ester'], 1, 'Son groupe C=O est lié à deux carbones.'],
            ['Quelle fonction est présente dans les triglycérides ?', ['Éther', 'Ester', 'Amine', 'Thiol'], 1, 'Les acides gras sont liés au glycérol par des liaisons ester.'],
            ['Le propanal et la propanone sont des isomères…', ['De chaîne', 'De position', 'De fonction', 'Optiques'], 2, 'Ils ont la même formule C3H6O avec des fonctions différentes.'],
            ['Qu’est-ce qu’un carbone asymétrique ?', ['Un carbone doublement lié', 'Un carbone lié à quatre groupes différents', 'Un carbone d’un cycle', 'Un carbone terminal'], 1, 'C’est le centre de chiralité.'],
            ['Combien de stéréoisomères au maximum pour une molécule à 3 carbones asymétriques ?', ['3', '6', '8', '9'], 2, '2³ = 8.'],
            ['Deux énantiomères…', ['Ont des propriétés physiques différentes', 'Font tourner la lumière polarisée en sens opposés', 'Ont des formules brutes différentes', 'Sont superposables'], 1, 'Leur activité optique est opposée, de même valeur absolue.'],
            ['Un mélange racémique est…', ['Optiquement actif', 'Un mélange équimolaire de deux énantiomères', 'Un seul énantiomère', 'Un mélange de diastéréoisomères'], 1, 'Les pouvoirs rotatoires s’annulent : il est optiquement inactif.'],
            ['L’éthanol et l’éther diméthylique sont isomères.', ['Vrai', 'Faux'], 0, 'Ils ont la même formule C2H6O mais des fonctions différentes (alcool et éther).'],
            ['L’oxydation ménagée d’un alcool secondaire donne…', ['Un aldéhyde', 'Une cétone', 'Un acide carboxylique', 'Rien'], 1, 'Un alcool secondaire est oxydé en cétone.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La thermodynamique chimique',
          axe: 'Chimie pour le vivant — 1re année',
          lecon: {
            titre: 'Énergie, désordre et spontanéité des réactions',
            cours: `La **thermodynamique chimique** prévoit si une transformation est possible, et quelle énergie elle échange. Elle s’applique à une cellule comme à un réacteur : une réaction métabolique n’a lieu spontanément que si elle est thermodynamiquement favorable.

## Le système et le premier principe
Un **système** est la portion d’univers étudiée ; le reste est le **milieu extérieur**. Il peut être ouvert, fermé ou isolé. Une cellule vivante est un système **ouvert**.

Le **premier principe** traduit la **conservation de l’énergie** : **ΔU = Q + W** (variation d’énergie interne = chaleur + travail reçus). À pression constante, la chaleur échangée est la variation d’**enthalpie H** : **Qp = ΔH**.
- **ΔH < 0** : réaction **exothermique** (libère de la chaleur).
- **ΔH > 0** : réaction **endothermique** (en absorbe).

## L’enthalpie standard et la loi de Hess
L’**enthalpie standard de formation ΔfH°** est la variation d’enthalpie lors de la formation d’une mole de composé à partir des corps simples, à l’état standard. Par convention, elle est nulle pour un corps simple dans son état de référence. La **loi de Hess** permet de calculer l’enthalpie d’une réaction :

= ΔrH° = Σ ν ΔfH°(produits) − Σ ν ΔfH°(réactifs)

(ν : coefficients stœchiométriques.)

## Entropie et deuxième principe
L’**entropie S** mesure le **désordre** (le nombre de façons de répartir l’énergie et la matière). Le **deuxième principe** affirme que l’entropie de l’univers (système + milieu) **augmente** lors de toute transformation spontanée. Fusion, vaporisation, dissolution, augmentation du nombre de molécules gazeuses : l’entropie augmente.

## L’enthalpie libre et la spontanéité
Pour un système à température et pression constantes, le critère combine les deux principes :

= ΔG = ΔH − T ΔS

- **ΔG < 0** : transformation **spontanée** (exergonique) ;
- **ΔG > 0** : non spontanée (endergonique), elle exige un apport d’énergie ;
- **ΔG = 0** : équilibre.

Le signe de ΔG dépend de la température quand ΔH et ΔS ont le même signe. Une réaction exothermique (ΔH < 0) qui augmente l’entropie (ΔS > 0) est spontanée à toute température.

Le lien avec l’équilibre : **ΔG° = −RT ln K**, avec R = 8,314 J·mol⁻¹·K⁻¹. À 298 K, RT ln 10 ≈ 5,7 kJ/mol : un ΔG° de −5,7 kJ/mol correspond à K ≈ 10. Hors équilibre, ΔG = ΔG° + RT ln Q (Q : quotient de réaction).

## Application au vivant : le couplage énergétique
L’hydrolyse de l’**ATP** en ADP et phosphate inorganique libère, en conditions standard biochimiques (pH 7), ΔG°’ ≈ **−30,5 kJ/mol** ; dans la cellule, avec les concentrations réelles, elle libère davantage. Une réaction défavorable (ΔG > 0) est rendue possible par un **couplage** à l’hydrolyse de l’ATP : la somme des deux ΔG est négative.

Les êtres vivants sont des systèmes ouverts qui maintiennent un ordre local élevé (faible entropie) en augmentant l’entropie du milieu : ils dissipent de la chaleur. Cela ne contredit pas le deuxième principe.

> Une réaction spontanée n’est pas forcément rapide : ΔG renseigne sur la possibilité, la cinétique (enzymes) sur la vitesse.

!> L’erreur classique : croire qu’une réaction exothermique est toujours spontanée. Le critère est ΔG, qui fait intervenir aussi l’entropie et la température.

## Cas pratique
*Situation.* Calculer l’enthalpie de combustion du glucose : C6H12O6 (s) + 6 O2 (g) → 6 CO2 (g) + 6 H2O (l). ΔfH° (kJ/mol) : glucose −1 273 ; CO2 −393,5 ; H2O (l) −285,8 ; O2 : 0.

*Analyse.* ΔrH° = 6 × (−393,5) + 6 × (−285,8) − (−1 273) = −2 361 − 1 714,8 + 1 273 = **−2 802,8 kJ/mol**. Réaction très exothermique. Par gramme (M = 180 g/mol) : 2 803 / 180 ≈ **15,6 kJ/g**, soit environ 3,7 kcal/g, en accord avec la valeur de 4 kcal/g des glucides.

*Fusion de la glace à 25 °C.* ΔH = +6,01 kJ/mol, ΔS = +22,0 J/mol/K : ΔG = 6 010 − 298 × 22,0 ≈ −546 J/mol < 0 : spontanée. À 0 °C (273 K) : 6 010 − 273 × 22,0 ≈ 0 : équilibre.

*Conclusion.* La combustion du glucose libère une grande quantité d’énergie, dont la cellule récupère une partie sous forme d’ATP. Une transformation endothermique peut être spontanée si le gain d’entropie compense.`,
          },
          questions: [
            ['Quelle grandeur égale la chaleur échangée à pression constante ?', ['ΔU', 'ΔH', 'ΔS', 'ΔG'], 1, 'À pression constante, Qp = ΔH.'],
            ['Une réaction avec ΔH < 0 est dite…', ['Endothermique', 'Exothermique', 'Athermique', 'Isotherme'], 1, 'Elle libère de la chaleur vers le milieu extérieur.'],
            ['Que mesure l’entropie ?', ['La chaleur', 'Le désordre', 'La température', 'La pression'], 1, 'L’entropie quantifie le nombre de façons de répartir l’énergie et la matière.'],
            ['Quel est le critère de spontanéité à T et P constantes ?', ['ΔH < 0 seulement', 'ΔS > 0 seulement', 'ΔG < 0', 'ΔU = 0'], 2, 'ΔG = ΔH − TΔS ; une transformation spontanée a ΔG < 0.'],
            ['Que vaut ΔG pour ΔH = −50 kJ/mol et ΔS = −100 J/mol/K à 300 K ?', ['−20 kJ/mol', '−80 kJ/mol', '+20 kJ/mol', '+80 kJ/mol'], 0, 'ΔG = −50 000 − 300 × (−100) = −50 000 + 30 000 = −20 000 J/mol.'],
            ['Une réaction avec ΔH < 0 et ΔS > 0 est…', ['Jamais spontanée', 'Spontanée à toute température', 'Spontanée seulement à basse température', 'À l’équilibre'], 1, 'ΔG = ΔH − TΔS est toujours négatif.'],
            ['Que vaut ΔfH° d’un corps simple dans son état de référence, comme O2 ?', ['−1', '0', '+1', 'Variable'], 1, 'Par convention, elle est nulle.'],
            ['Quelle relation relie ΔG° à la constante d’équilibre ?', ['ΔG° = RT ln K', 'ΔG° = −RT ln K', 'ΔG° = K/RT', 'ΔG° = −K'], 1, 'Un K supérieur à 1 correspond à un ΔG° négatif.'],
            ['Un ΔG° de −5,7 kJ/mol à 298 K correspond à K d’environ…', ['0,1', '1', '10', '1 000'], 2, 'K = exp(5 700 / (8,314 × 298)) ≈ exp(2,3) ≈ 10.'],
            ['Que fait le couplage avec l’hydrolyse de l’ATP ?', ['Il rend possible une réaction défavorable', 'Il ralentit toutes les réactions', 'Il crée de l’énergie', 'Il supprime l’entropie'], 0, 'La somme des ΔG des deux réactions couplées est négative.'],
            ['Une cellule vivante est un système isolé.', ['Vrai', 'Faux'], 1, 'Elle échange matière et énergie avec le milieu : c’est un système ouvert.'],
            ['Pour 2 H2 + O2 → 2 H2O (l), on donne ΔfH°(H2O, l) = −285,8 kJ/mol. Que vaut ΔrH° ?', ['−285,8 kJ/mol', '−571,6 kJ/mol', '+571,6 kJ/mol', '0'], 1, 'Deux moles d’eau formées : 2 × (−285,8) = −571,6 kJ.'],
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
