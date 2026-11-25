// CHIMIE POUR LE VIVANT — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-chimie-vivant`, classe « L2 bio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-chimie-vivant',
  nom: 'Chimie pour le vivant',

  titreMigration: 'CHIMIE POUR LE VIVANT L2 BIO — CINÉTIQUE, OXYDORÉDUCTION, MÉCANISMES RÉACTIONNELS (3 chapitres)',

  motif: `Contenu de la matière bio-chimie-vivant de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Trois chapitres : la cinétique chimique, les réactions d’oxydoréduction, les mécanismes
réactionnels en chimie organique. Chaque chapitre : une leçon rédigée au niveau L2, terminée
par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La cinétique chimique',
          axe: 'Chimie pour le vivant — 2e année',
          lecon: {
            titre: 'Vitesse, ordre, demi-vie et loi d’Arrhenius',
            cours: `La thermodynamique dit si une réaction est possible ; la **cinétique** dit à quelle vitesse elle se déroule. Une réaction peut être très favorable (ΔG fortement négatif) et pourtant extrêmement lente : la combustion du glucose en est un exemple, rendue possible dans la cellule grâce aux enzymes.

## La vitesse de réaction
Pour A donne des produits, la **vitesse de disparition** est v = − d[A]/dt (en mol par litre et par seconde). Pour une réaction aA + bB donne des produits, la **vitesse de réaction** s’écrit v = − (1/a) d[A]/dt. La **loi de vitesse**, déterminée expérimentalement, est de la forme **v = k × [A]^α × [B]^β**. Les exposants α et β sont les **ordres partiels** et leur somme est l’**ordre global**. Ils ne se déduisent pas des coefficients stœchiométriques (sauf pour une réaction élémentaire). **k** est la **constante de vitesse**, dont l’unité dépend de l’ordre.

## Les lois intégrées
| Ordre | Loi de vitesse | Loi intégrée | Temps de demi-réaction | Unité de k |
| 0 | v = k | [A] = [A]0 − k × t | [A]0 / (2k) | mol/L/s |
| 1 | v = k × [A] | ln [A] = ln [A]0 − k × t | ln 2 / k | 1/s |
| 2 | v = k × [A]^2 | 1/[A] = 1/[A]0 + k × t | 1 / (k × [A]0) | L/mol/s |

Pour reconnaître l’ordre, on trace [A], ln [A] ou 1/[A] en fonction du temps : la courbe qui donne **une droite** désigne l’ordre. En ordre 1, la demi-vie ne dépend pas de la concentration initiale : c’est le cas de la désintégration radioactive et de l’élimination de nombreux médicaments. Après n demi-vies, il reste (1/2)^n de la quantité initiale.

## La méthode des vitesses initiales
On mesure la vitesse initiale pour différentes concentrations initiales. Si, en doublant [A] à [B] constante, la vitesse double, alors α = 1 ; si elle est multipliée par 4, α = 2 ; si elle ne change pas, α = 0.

## Influence de la température : loi d’Arrhenius
La constante de vitesse suit **k = A × e^(− Ea / (R × T))**, avec **Ea** l’énergie d’activation (J/mol), R = 8,314 J/mol/K et T la température absolue (K). Pour deux températures : **ln (k2 / k1) = (Ea / R) × (1/T1 − 1/T2)**. Plus Ea est grande, plus la réaction est sensible à la température. Une règle empirique dit que de nombreuses réactions vont environ 2 fois plus vite pour 10 K de plus, ce qui correspond à Ea de l’ordre de 50 kJ/mol à température ambiante.

## Mécanismes et catalyse
Une réaction se décompose souvent en **étapes élémentaires** ; la plus lente, l’**étape cinétiquement déterminante**, impose la vitesse globale. Un **catalyseur** augmente la vitesse en offrant un chemin de plus faible énergie d’activation, sans modifier ΔG ni l’état d’équilibre, et il est régénéré. Les **enzymes** sont des catalyseurs biologiques, aussi sélectifs que puissants (facteurs de 10^6 à 10^17). Elles agissent en stabilisant l’état de transition.

> Une loi de vitesse se mesure, elle ne se devine pas ; la température agit de façon exponentielle par l’énergie d’activation.

!> L’erreur classique : écrire que l’ordre est égal aux coefficients stœchiométriques. L’ordre est expérimental ; il ne coïncide avec les coefficients que pour une réaction élémentaire.

## Cas pratique
*Situation.* L’hydrolyse d’un ester dans un tampon est d’ordre 1 avec k = 0,0231 par minute à 25 °C. Par ailleurs, l’énergie d’activation de la réaction est de 50 kJ/mol.

*Analyse.* La demi-vie vaut t1/2 = ln 2 / k = 0,693 / 0,0231 = 30 minutes. Après 90 minutes (3 demi-vies), il reste (1/2)^3 = 1/8 de l’ester, soit 12,5 %. Pour passer de 298 K à 308 K : ln (k2 / k1) = (50 000 / 8,314) × (1/298 − 1/308) = 6 014 × 1,09 × 10^-4 = environ 0,655, donc k2 / k1 = environ 1,93.

*Conclusion.* La demi-vie est de 30 minutes ; il reste 12,5 % de l’ester au bout d’une heure et demie ; et une élévation de 10 K multiplie la vitesse par un facteur proche de 2 (1,9), ce qui est en accord avec la règle empirique.`,
          },
          questions: [
            ['Dans quelle unité s’exprime la constante de vitesse d’une réaction d’ordre 1 ?', ['mol/L/s', '1/s', 'L/mol/s', 'Sans unité'], 1, 'v = k × [A] impose k en inverse du temps.'],
            ['Le temps de demi-réaction d’une réaction d’ordre 1 vaut…', ['[A]0 / (2k)', 'ln 2 / k', '1 / (k × [A]0)', 'k / ln 2'], 1, 'Il ne dépend pas de la concentration initiale.'],
            ['Pour k = 0,0231 par minute (ordre 1), la demi-vie est d’environ…', ['3 min', '30 min', '300 min', '0,3 min'], 1, 't1/2 = 0,693 / 0,0231 = 30 minutes.'],
            ['Combien reste-t-il d’un composé d’ordre 1 après 3 demi-vies ?', ['1/3', '1/6', '1/8', '1/16'], 2, 'Il reste (1/2)^3 = 1/8.'],
            ['Quel tracé est une droite pour une réaction d’ordre 2 ?', ['[A] en fonction de t', 'ln [A] en fonction de t', '1/[A] en fonction de t', 'k en fonction de t'], 2, 'La loi intégrée de l’ordre 2 est 1/[A] = 1/[A]0 + k × t.'],
            ['Quand [A] double, la vitesse est multipliée par 4 à [B] constante. Quel est l’ordre partiel par rapport à A ?', ['0', '1', '2', '4'], 2, 'v proportionnelle à [A]^α, donc 2^α = 4 et α = 2.'],
            ['Que fait un catalyseur ?', ['Il modifie la constante d’équilibre', 'Il abaisse l’énergie d’activation', 'Il augmente ΔG', 'Il est consommé'], 1, 'Il ouvre un chemin plus rapide sans changer l’équilibre.'],
            ['Que signifie une énergie d’activation élevée ?', ['Une réaction rapide à toute température', 'Une grande sensibilité de la vitesse à la température', 'Un équilibre favorable aux produits', 'Une réaction d’ordre 0'], 1, 'Plus Ea est grande, plus k varie avec T.'],
            ['Quelle est la loi d’Arrhenius ?', ['k = A × e^(− Ea / (R × T))', 'k = A × ln (T)', 'k = Ea × R × T', 'k = e^(T / Ea)'], 0, 'k décroît exponentiellement avec Ea / (R × T).'],
            ['Pour une réaction d’ordre 0 de [A]0 = 0,10 mol/L et k = 0,01 mol/L/min, la demi-vie vaut…', ['5 min', '10 min', '20 min', '50 min'], 0, 't1/2 = [A]0 / (2k) = 0,10 / 0,02 = 5 min.'],
            ['Dans un mécanisme en deux étapes, la vitesse globale est imposée par…', ['L’étape la plus rapide', 'L’étape la plus lente', 'La dernière étape toujours', 'Aucune étape'], 1, 'L’étape cinétiquement déterminante limite le débit global.'],
            ['Les enzymes accélèrent les réactions biologiques en…', ['Déplaçant l’équilibre vers les produits', 'Stabilisant l’état de transition', 'Chauffant la cellule', 'Augmentant la concentration en substrat'], 1, 'Elles abaissent la barrière énergétique sans changer l’équilibre.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les réactions d’oxydoréduction',
          axe: 'Chimie pour le vivant — 2e année',
          lecon: {
            titre: 'Électrons échangés : potentiels, pile, loi de Nernst et dosage',
            cours: `Une réaction d’**oxydoréduction** est un transfert d’électrons : un **réducteur** cède des électrons et s’oxyde ; un **oxydant** en capte et se réduit. Elle est omniprésente dans le vivant : respiration, photosynthèse, métabolisme énergétique.

## Couples et nombres d’oxydation
Un couple oxydant/réducteur (Ox/Red) vérifie la demi-équation **Ox + n e− = Red**. Le **nombre d’oxydation** (n.o.) d’un élément mesure son degré d’oxydation : n.o. de l’oxygène −II (sauf dans les peroxydes), de l’hydrogène +I (sauf dans les hydrures), d’un ion monoatomique égal à sa charge. Une oxydation correspond à une augmentation du n.o., une réduction à une diminution.

Pour équilibrer une équation en milieu acide :
1. écrire les demi-équations de chaque couple ;
2. équilibrer les atomes autres que O et H ;
3. équilibrer O avec H2O, puis H avec H+ ;
4. équilibrer les charges avec les électrons ;
5. multiplier pour que le nombre d’électrons échangés soit le même, puis additionner.

Exemple (dosage du fer) : MnO4− + 8 H+ + 5 e− = Mn2+ + 4 H2O et Fe2+ = Fe3+ + e−. L’équation globale est **MnO4− + 5 Fe2+ + 8 H+ donne Mn2+ + 5 Fe3+ + 4 H2O**.

## Potentiels standard et prévision
Chaque couple a un **potentiel standard E°** (en volts) mesuré par rapport à l’électrode standard à hydrogène (E° = 0). Plus E° est élevé, plus l’oxydant est fort. La réaction spontanée se fait entre l’oxydant du couple de **plus haut E°** et le réducteur du couple de **plus bas E°**.
| Couple | E° (V) à 25 °C |
| Zn2+/Zn | −0,76 |
| Fe2+/Fe | −0,44 |
| H+/H2 | 0,00 |
| Cu2+/Cu | +0,34 |
| MnO4−/Mn2+ | +1,51 |

## La pile
Une **pile** convertit l’énergie d’une réaction redox spontanée en énergie électrique. À l’**anode** (pôle −), il y a **oxydation** ; à la **cathode** (pôle +), il y a **réduction** ; les électrons circulent de l’anode vers la cathode dans le circuit extérieur, et le **pont salin** ferme le circuit par migration d’ions. La **force électromotrice** est **E = E°cathode − E°anode**. La pile Daniell (Zn/Cu) a E° = 0,34 − (−0,76) = 1,10 V.

## Lien avec la thermodynamique
**ΔG° = − n × F × E°**, où F = 96 485 C/mol est la constante de Faraday. Pour la pile Daniell (n = 2) : ΔG° = − 2 × 96 485 × 1,10 = − 212 kJ/mol. Un E° positif correspond à une réaction spontanée. À l’équilibre, E = 0.

## La loi de Nernst
Le potentiel d’un couple dépend des concentrations : **E = E° + (0,059 / n) × log ([Ox] / [Red])** à 25 °C (avec 0,059 V en pratique). Si [Ox] = [Red], E = E°. Quand la concentration de l’oxydant est multipliée par 10 pour n = 1, E augmente de 0,059 V.

## Les potentiels biologiques
En biochimie, on utilise le potentiel standard à pH 7, noté **E°’**. Le couple NAD+/NADH a E°’ = −0,32 V et le couple O2/H2O a E°’ = +0,82 V. Les électrons du NADH (très réducteur) cheminent dans la chaîne respiratoire vers l’O2 (très oxydant). La différence est de 1,14 V, soit ΔG°’ = − 2 × 96,485 × 1,14 = environ − 220 kJ/mol.

> L’électron va toujours vers le potentiel plus haut : le réducteur le plus fort rencontre l’oxydant le plus fort.

!> L’erreur classique : inverser anode et cathode. L’oxydation a toujours lieu à l’anode et la réduction à la cathode, quel que soit le signe de l’électrode (pôle − pour une pile, pôle + pour une électrolyse).

## Cas pratique
*Situation.* On dose 20,0 mL d’une solution de Fe2+ par une solution de permanganate de potassium à 0,020 mol/L en milieu acide. L’équivalence est obtenue pour 15,0 mL de permanganate versé.

*Analyse.* À l’équivalence, n(Fe2+) = 5 × n(MnO4−). n(MnO4−) = 0,020 × 0,0150 = 3,0 × 10^-4 mol. Donc n(Fe2+) = 5 × 3,0 × 10^-4 = 1,5 × 10^-3 mol. La concentration est C = 1,5 × 10^-3 / 0,0200 = 0,075 mol/L.

*Conclusion.* La solution de fer II est à 0,075 mol/L. Le dosage est auto-indicateur : la première goutte de permanganate en excès colore la solution en rose persistant.`,
          },
          questions: [
            ['Qu’est-ce qu’un oxydant ?', ['Une espèce qui cède des électrons', 'Une espèce qui capte des électrons', 'Une espèce qui cède des protons', 'Une espèce sans charge'], 1, 'Un oxydant se réduit en captant des électrons.'],
            ['Quel est le nombre d’oxydation du manganèse dans MnO4− ?', ['+II', '+IV', '+VII', '−I'], 2, 'Mn + 4 × (−II) = −I donc n.o. = +VII.'],
            ['Dans la pile Daniell, quelle réaction a lieu à l’anode ?', ['Cu2+ + 2 e− donne Cu', 'Zn donne Zn2+ + 2 e−', 'H2 donne 2 H+ + 2 e−', 'Cu donne Cu2+ + 2 e−'], 1, 'Le zinc, du couple de plus bas potentiel, est oxydé.'],
            ['Quelle est la force électromotrice standard de la pile Zn/Cu (E°Cu = +0,34 V, E°Zn = −0,76 V) ?', ['0,42 V', '1,10 V', '−1,10 V', '0,76 V'], 1, 'E = 0,34 − (−0,76) = 1,10 V.'],
            ['Quelle est la relation entre ΔG° et E° ?', ['ΔG° = n × F × E°', 'ΔG° = − n × F × E°', 'ΔG° = E° / (n × F)', 'ΔG° = − E° / n'], 1, 'Un E° positif donne un ΔG° négatif : réaction spontanée.'],
            ['Pour la pile Daniell (n = 2, E° = 1,10 V, F = 96 485 C/mol), ΔG° vaut environ…', ['− 106 kJ/mol', '− 212 kJ/mol', '+ 212 kJ/mol', '− 424 kJ/mol'], 1, 'ΔG° = − 2 × 96 485 × 1,10 = environ − 212 kJ/mol.'],
            ['Dans l’équation du dosage MnO4− par Fe2+, combien de Fe2+ réagissent avec un MnO4− ?', ['1', '2', '5', '8'], 2, 'MnO4− capte 5 électrons et chaque Fe2+ en cède un.'],
            ['On verse à l’équivalence 10,0 mL de MnO4− à 0,010 mol/L sur 25,0 mL de Fe2+. Quelle est la concentration de Fe2+ ?', ['0,010 mol/L', '0,020 mol/L', '0,040 mol/L', '0,050 mol/L'], 1, 'n(Fe2+) = 5 × 1,0 × 10^-4 = 5,0 × 10^-4 mol, soit 5,0 × 10^-4 / 0,0250 = 0,020 mol/L.'],
            ['Un couple a E° = 0,50 V et n = 1. Si [Ox] = 10 × [Red], le potentiel vaut environ…', ['0,44 V', '0,50 V', '0,56 V', '0,65 V'], 2, 'E = 0,50 + 0,059 × log 10 = 0,559 V.'],
            ['Quelle réaction de couples E°(Fe3+/Fe2+) = +0,77 V et E°(Cu2+/Cu) = +0,34 V est spontanée ?', ['Cu2+ oxyde Fe2+', 'Fe3+ oxyde Cu', 'Fe2+ oxyde Cu2+', 'Aucune'], 1, 'L’oxydant du couple de plus haut E° (Fe3+) oxyde le réducteur du couple de plus bas E° (Cu).'],
            ['Dans la chaîne respiratoire, pourquoi les électrons du NADH vont-ils vers l’O2 ?', ['Parce que E°’ de O2/H2O est bien plus élevé que celui de NAD+/NADH', 'Parce que le NADH est un oxydant fort', 'Parce que l’O2 est un réducteur', 'Parce que ΔG est positif'], 0, 'L’O2, oxydant très fort, capte spontanément les électrons du NADH.'],
            ['À l’équilibre d’une pile, la fem vaut…', ['E°', '0', 'La valeur maximale', '1 V'], 1, 'Quand la réaction n’a plus de tendance spontanée, la pile est « usée » : E = 0.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les mécanismes réactionnels en chimie organique',
          axe: 'Chimie pour le vivant — 2e année',
          lecon: {
            titre: 'Nucléophiles, électrophiles : substitution, élimination, addition',
            cours: `Un **mécanisme réactionnel** décrit étape par étape le déplacement des électrons lors d’une réaction. On le représente par des **flèches courbes** qui partent de la source d’électrons (doublet ou liaison) et pointent vers l’atome qui les reçoit.

## Nucléophiles et électrophiles
Un **nucléophile** (Nu−, H2O, NH3, HO−) est riche en électrons et attaque un site pauvre en électrons. Un **électrophile** (carbocation, carbone du carbonyle, H+) est pauvre en électrons. Les réactions organiques se comprennent comme la rencontre d’un nucléophile et d’un électrophile. Une **base** capte un proton, un nucléophile attaque un carbone ; un même réactif peut jouer les deux rôles.

## Substitution nucléophile : SN2 et SN1
| Critère | SN2 | SN1 |
| Étapes | Une seule | Deux (carbocation intermédiaire) |
| Loi de vitesse | v = k × [RX] × [Nu] (ordre 2) | v = k × [RX] (ordre 1) |
| Substrat favorable | Méthyle, primaire | Tertiaire (carbocation stable) |
| Stéréochimie | Inversion de configuration (inversion de Walden) | Racémisation |
| Solvant favorable | Aprotique polaire (acétone, DMSO) | Protique polaire (eau, alcools) |
| Nucléophile | Fort | Peu important |

En SN2, le nucléophile attaque par l’arrière du carbone, à l’opposé du groupe partant. En SN1, le groupe partant s’en va d’abord (étape lente), puis le nucléophile attaque le carbocation plan de chaque côté. Un bon **groupe partant** (I−, Br−, tosylate) est une base faible stable.

## Élimination : E2 et E1
Les éliminations produisent un **alcène** : une base arrache un H en β du groupe partant. En **E2**, la réaction est concertée (une étape, v = k × [RX] × [base]), avec H et groupe partant en position anti. En **E1**, elle passe par le même carbocation que la SN1. La **règle de Zaïtsev** prédit l’alcène majoritaire : le plus substitué, donc le plus stable. L’élimination est favorisée par la chaleur et les bases fortes encombrées ; la substitution par les bons nucléophiles peu basiques.

## Addition électrophile sur les alcènes
L’alcène, riche en électrons, attaque un électrophile (H+ de HBr). Le carbocation le plus stable se forme, puis le bromure s’y fixe. La **règle de Markovnikov** énonce que l’hydrogène se fixe sur le carbone le plus hydrogéné ; ainsi, HBr + propène donne le **2-bromopropane** majoritaire. Les carbocations sont d’autant plus stables qu’ils sont substitués (tertiaire supérieur à secondaire supérieur à primaire).

## Addition nucléophile sur le carbonyle
Le carbone du groupe C=O est électrophile. Le nucléophile l’attaque et la liaison π se déplace sur l’oxygène, ce qui donne un alcoolate, protoné ensuite. Les **aldéhydes** sont plus réactifs que les **cétones** (moins encombrés, carbone plus électrophile). L’addition d’un alcool donne un **hémiacétal** : c’est la forme cyclique des sucres. Une amine donne une imine, base de nombreux processus biochimiques.

## Substitution électrophile aromatique
Le benzène, stabilisé par aromaticité, ne subit pas d’addition mais une **substitution électrophile aromatique** (nitration, halogénation, sulfonation) : l’électrophile attaque le cycle, forme un intermédiaire cationique (complexe de Wheland), puis perd un proton, ce qui restaure l’aromaticité.

> Pour prévoir une réaction : repérer le nucléophile, l’électrophile, le groupe partant, puis la stabilité de l’intermédiaire.

!> L’erreur classique : écrire une SN2 sur un carbone tertiaire. L’encombrement bloque l’attaque par l’arrière ; un substrat tertiaire réagit par SN1 ou E1, ou par E2 avec une base forte.

## Cas pratique
*Situation.* On compare deux réactions : (a) le bromure de tert-butyle dans l’eau, (b) le bromométhane avec HO− dans l’acétone. Dans chaque cas, on double la concentration du substrat et celle du nucléophile.

*Analyse.* (a) Le substrat est tertiaire dans un solvant protique : mécanisme SN1, v = k × [RX]. Doubler [RX] double la vitesse, et la concentration du nucléophile (l’eau, solvant) n’intervient pas. (b) Le substrat est méthylé dans un solvant aprotique avec un nucléophile fort : SN2, v = k × [RX] × [Nu]. Doubler les deux concentrations multiplie la vitesse par 2 × 2 = 4.

*Conclusion.* La vitesse est multipliée par 2 en SN1 et par 4 en SN2. De plus, (a) donne un mélange racémique si le carbone est stéréogène, (b) conduit à une inversion de configuration.`,
          },
          questions: [
            ['Quelle est la loi de vitesse d’une SN2 ?', ['v = k × [RX]', 'v = k × [RX] × [Nu]', 'v = k × [Nu]', 'v = k'], 1, 'Une seule étape concertée fait intervenir substrat et nucléophile.'],
            ['Quelle est la conséquence stéréochimique d’une SN2 sur un carbone stéréogène ?', ['Rétention de configuration', 'Inversion de configuration', 'Racémisation', 'Aucune'], 1, 'Le nucléophile attaque en face du groupe partant : inversion de Walden.'],
            ['Quel intermédiaire existe dans une SN1 ?', ['Un carbanion', 'Un carbocation', 'Un radical', 'Un carbène'], 1, 'Le groupe partant s’en va d’abord et laisse un carbocation plan.'],
            ['Quel substrat réagit le mieux par SN2 ?', ['Tertiaire', 'Secondaire encombré', 'Primaire ou méthyle', 'Aromatique'], 2, 'Le faible encombrement permet l’attaque par l’arrière.'],
            ['Un bon groupe partant est…', ['Une base forte', 'Une base faible, stable une fois partie', 'Toujours HO−', 'Toujours H−'], 1, 'I−, Br− ou le tosylate sont des bases faibles stables.'],
            ['Que prédit la règle de Zaïtsev ?', ['L’alcène le plus substitué est majoritaire', 'L’alcène le moins substitué est majoritaire', 'La substitution l’emporte toujours', 'L’alcool est majoritaire'], 0, 'L’alcène le plus substitué est le plus stable.'],
            ['HBr s’additionne sur le propène. Quel produit majoritaire se forme ?', ['1-bromopropane', '2-bromopropane', '1,2-dibromopropane', 'Propane'], 1, 'Markovnikov : H sur le carbone le plus hydrogéné, Br sur le carbone le plus substitué.'],
            ['Quel carbocation est le plus stable ?', ['Méthyle', 'Primaire', 'Secondaire', 'Tertiaire'], 3, 'Les groupes alkyle donneurs stabilisent la charge positive.'],
            ['On double [RX] et [Nu] dans une SN2. Par quel facteur la vitesse est-elle multipliée ?', ['2', '3', '4', '8'], 2, 'v = k × [RX] × [Nu] : 2 × 2 = 4.'],
            ['On double [Nu] seulement dans une SN1. Que devient la vitesse ?', ['Doublée', 'Quadruplée', 'Inchangée', 'Divisée par 2'], 2, 'Le nucléophile n’intervient pas dans l’étape lente.'],
            ['Pourquoi un aldéhyde est-il plus réactif qu’une cétone envers un nucléophile ?', ['Il est moins encombré et son carbone est plus électrophile', 'Il n’a pas de groupe C=O', 'Il est aromatique', 'Il est chargé négativement'], 0, 'Un seul groupe alkyle autour du C=O donne un carbone plus accessible et plus pauvre en électrons.'],
            ['L’attaque d’un alcool sur un aldéhyde ou une cétone donne…', ['Un hémiacétal', 'Un alcène', 'Un acide', 'Un halogénoalcane'], 0, 'C’est ce qui donne la forme cyclique des sucres.'],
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
