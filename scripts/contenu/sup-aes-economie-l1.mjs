// ÉCONOMIE GÉNÉRALE — L1 AES (licence d’administration économique et sociale, 1re année).
// Matière `aes-economie`, classe « L1 aes ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-economie',
  nom: 'Économie générale',

  titreMigration: 'ÉCONOMIE GÉNÉRALE L1 AES — COURANTS, MICROÉCONOMIE, MACROÉCONOMIE, MONNAIE (4 chapitres)',

  motif: `Contenu de la matière aes-economie de la licence AES,
première année (classe « L1 aes »).

Quatre chapitres : les grands courants de la pensée économique ; la microéconomie ;
la macroéconomie ; la monnaie et le financement. Chaque chapitre : une leçon rédigée
au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les grands courants de la pensée économique',
          axe: 'Économie générale — 1re année',
          lecon: {
            titre: 'Des mercantilistes à Keynes : comment les économistes expliquent la richesse',
            cours: `La pensée économique se construit par controverses. Chaque école répond à des problèmes de son époque et propose sa définition de la **richesse** et du rôle de l’**État**.

## Mercantilistes et physiocrates
Les **mercantilistes** (XVIe-XVIIe siècles) identifient la richesse d’une nation à l’accumulation de métaux précieux. L’État doit encourager les exportations, limiter les importations et dégager un excédent commercial (Colbert en est l’illustration en France). Les **physiocrates**, au XVIIIe siècle, font de la **terre** l’unique source de richesse ; **François Quesnay** décrit la circulation des richesses dans son *Tableau économique* (1758). Ils défendent le « laisser faire, laisser passer ».

## L’école classique
- **Adam Smith**, dans les *Recherches sur la nature et les causes de la richesse des nations* (1776), met en avant la **division du travail**, source de gains de productivité, et l’idée d’une **main invisible** : en poursuivant leur intérêt personnel, les agents contribuent à l’intérêt général grâce au marché.
- **David Ricardo** formule la théorie des **avantages comparatifs** : un pays gagne à se spécialiser dans la production où il est relativement le plus efficace, même s’il est moins performant partout.
- **Jean-Baptiste Say** énonce la **loi des débouchés** : l’offre crée sa propre demande, donc il ne peut y avoir de crise de surproduction générale.
- **Thomas Malthus** met en garde contre une croissance de la population plus rapide que celle des subsistances.

Pour les classiques, le marché conduit spontanément à l’équilibre ; l’État doit rester limité à ses missions régaliennes.

## Marx
**Karl Marx** (*Le Capital*, 1867) analyse le capitalisme comme un rapport social entre bourgeoisie, qui possède les moyens de production, et prolétariat, qui vend sa force de travail. Le profit provient de la **plus-value**, part du travail non rémunérée. Il prévoit des crises récurrentes.

## La révolution marginaliste
Dans les années 1870, **Walras**, **Jevons** et **Menger** fondent l’analyse **néoclassique** : la valeur d’un bien dépend de son **utilité marginale**. Walras construit la théorie de l’équilibre général : tous les marchés s’ajustent simultanément par les prix.

## Keynes
Après la crise de 1929, **John Maynard Keynes** publie la *Théorie générale de l’emploi, de l’intérêt et de la monnaie* (1936). Il montre que le niveau de production dépend de la **demande effective** (consommation et investissement) et qu’une économie peut rester durablement en sous-emploi. L’État doit alors soutenir la demande par la dépense publique : c’est la politique de **relance**.

## Après Keynes
- **Milton Friedman** et les **monétaristes** : l’inflation est avant tout un phénomène monétaire, causé par une croissance trop rapide de la masse monétaire ; ils critiquent l’activisme budgétaire.
- **Joseph Schumpeter** : le moteur du capitalisme est l’**innovation** et la **destruction créatrice**, par laquelle de nouvelles activités remplacent les anciennes.
- Les **nouveaux classiques** et les **nouveaux keynésiens** discutent le rôle des anticipations et des rigidités de prix.

> Aucun courant n’a le dernier mot : chacun éclaire un aspect (marché, répartition, demande, monnaie, innovation) et dépend du contexte historique.

!> L’erreur classique : confondre loi de Say et théorie keynésienne. Say affirme que l’offre crée sa demande ; Keynes soutient que la demande détermine la production.

## Cas pratique
*Situation.* En 1932, la production a fortement reculé et le chômage est massif aux États-Unis. Comment un économiste classique et un économiste keynésien analysent-ils la situation ?

*Analyse.* Le classique attend que les prix et salaires baissent pour restaurer l’équilibre et refuse d’intervenir. Le keynésien constate un manque de demande effective et recommande une dépense publique (grands travaux, soutien des revenus) dont l’effet est amplifié par le multiplicateur.

*Conclusion.* Les deux lectures divergent sur la capacité du marché à se rééquilibrer seul ; l’expérience des années 1930 a favorisé la lecture keynésienne jusqu’aux années 1970.`,
          },
          questions: [
            ['Quel économiste est l’auteur des Recherches sur la nature et les causes de la richesse des nations (1776) ?', ['Adam Smith', 'Karl Marx', 'John Maynard Keynes', 'François Quesnay'], 0, 'Adam Smith y présente la division du travail et la main invisible.'],
            ['Pour les physiocrates, quelle est l’unique source de richesse ?', ['Le commerce extérieur', 'La terre', 'L’industrie', 'La monnaie'], 1, 'Quesnay et son école font de l’agriculture la seule activité productive.'],
            ['Que dit la loi des débouchés de Say ?', ['La demande crée l’offre', 'L’offre crée sa propre demande', 'Les prix sont toujours rigides', 'L’État doit relancer la demande'], 1, 'Pour Say, la production distribue des revenus qui permettent d’acheter la production.'],
            ['Quelle théorie, due à Ricardo, justifie le libre-échange ?', ['Les avantages comparatifs', 'La loi de l’utilité marginale', 'La destruction créatrice', 'Le multiplicateur'], 0, 'Chaque pays gagne à se spécialiser là où il est relativement le plus efficace.'],
            ['Dans la Théorie générale (1936), qu’est-ce qui détermine le niveau de production selon Keynes ?', ['L’offre de monnaie seule', 'La demande effective', 'La population', 'Les ressources naturelles'], 1, 'Keynes affirme que la production s’ajuste à la demande effective.'],
            ['Quel concept de Marx désigne la part du travail non rémunérée captée par le capitaliste ?', ['La rente', 'La plus-value', 'L’utilité marginale', 'La main invisible'], 1, 'La plus-value est à l’origine du profit dans l’analyse de Marx.'],
            ['Quel économiste associe l’innovation à la « destruction créatrice » ?', ['Schumpeter', 'Malthus', 'Walras', 'Friedman'], 0, 'Schumpeter décrit le capitalisme comme un processus de renouvellement permanent.'],
            ['La révolution marginaliste des années 1870 fonde la valeur sur…', ['Le travail incorporé', 'L’utilité marginale', 'La terre', 'Les métaux précieux'], 1, 'La valeur d’un bien dépend de l’utilité de la dernière unité consommée.'],
            ['Pour les mercantilistes, un pays s’enrichit en…', ['Dégageant un excédent commercial et en accumulant des métaux précieux', 'Supprimant les droits de douane', 'Taxant l’agriculture', 'Interdisant l’exportation'], 0, 'La richesse se mesure alors au stock d’or et d’argent.'],
            ['Pour les économistes classiques, le marché tend spontanément vers l’équilibre.', ['Vrai', 'Faux'], 0, 'Les classiques font confiance aux mécanismes de prix pour restaurer l’équilibre.'],
            ['Selon Friedman et les monétaristes, l’inflation est avant tout…', ['Un phénomène monétaire', 'Un effet de la démographie', 'Un effet du commerce extérieur', 'Un effet du progrès technique'], 0, 'Ils l’expliquent par une croissance trop forte de la masse monétaire.'],
            ['En période de chômage massif dû à un manque de demande, quelle politique un keynésien recommande-t-il ?', ['Réduire les dépenses publiques', 'Soutenir la demande par la dépense publique', 'Supprimer toute intervention', 'Interdire les importations'], 1, 'La relance budgétaire compense l’insuffisance de la demande privée.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La microéconomie : le consommateur et le producteur',
          axe: 'Économie générale — 1re année',
          lecon: {
            titre: 'Utilité, coûts, offre, demande et équilibre de marché',
            cours: `La **microéconomie** étudie le comportement des agents individuels (ménages, entreprises) et la formation des prix sur les marchés. Elle suppose en général que les agents sont **rationnels** : ils cherchent à maximiser leur satisfaction ou leur profit sous contrainte.

## Le consommateur
- L’**utilité** mesure la satisfaction tirée de la consommation. L’**utilité marginale** est la satisfaction apportée par une unité supplémentaire ; elle est **décroissante** : la dixième bouteille d’eau procure moins que la première.
- Le consommateur dispose d’une **contrainte budgétaire** (son revenu). Il atteint son optimum lorsque, pour deux biens X et Y, le rapport utilité marginale sur prix est égal : Um(X) / Px = Um(Y) / Py.
- La **demande** est décroissante du prix, toutes choses égales par ailleurs.

## Les élasticités
L’**élasticité-prix de la demande** mesure la sensibilité de la quantité demandée à une variation du prix :
e = (variation relative de la quantité) / (variation relative du prix).
- Si |e| > 1, la demande est **élastique** (biens de luxe, substituts proches).
- Si |e| < 1, elle est **inélastique** (biens de première nécessité).
- L’**élasticité-revenu** distingue les biens **normaux** (positive) et les biens **inférieurs** (négative).

## Le producteur
Le **coût total** se décompose en coûts fixes et coûts variables : CT = CF + CV. On définit :
- le **coût moyen** : CT / q ;
- le **coût marginal** : coût de la dernière unité produite ;
- la **recette** : R = prix × quantité.
Le **profit** est la différence entre recette et coût. En concurrence, il est maximal lorsque la **recette marginale égale le coût marginal**.

## Le marché et l’équilibre
En **concurrence pure et parfaite**, on suppose l’atomicité (nombreux petits offreurs et demandeurs), l’homogénéité du produit, la transparence de l’information, la libre entrée et sortie et la mobilité des facteurs. Le prix d’équilibre est celui qui égalise offre et demande. En cas de prix supérieur, il y a **excédent d’offre** ; en cas de prix inférieur, **excédent de demande**.

Un **monopole** (un seul offreur) fixe un prix supérieur au coût marginal. Un **prix plafond** fixé sous le prix d’équilibre provoque une pénurie ; un **prix plancher** au-dessus provoque un excédent.

> Le prix de marché est un signal : il indique la rareté relative et coordonne les décisions sans planification centrale.

!> L’erreur classique : confondre déplacement le long de la courbe et déplacement de la courbe. Un changement du prix du bien déplace le long de la courbe de demande ; un changement de revenu ou de goûts déplace toute la courbe.

## Cas pratique
*Données.* La demande est Q = 100 − 2P et l’offre Q = 20 + 2P (P en euros, Q en milliers d’unités).

*Équilibre.* On égalise : 100 − 2P = 20 + 2P, soit 80 = 4P, donc **P = 20 euros**. La quantité d’équilibre est Q = 100 − 2 × 20 = **60** milliers d’unités.

*Élasticité au point d’équilibre.* La pente de la demande est dQ/dP = −2. L’élasticité vaut −2 × (20 / 60) = −0,67 : en valeur absolue inférieure à 1, la demande est inélastique en ce point.

*Contrôle de prix.* Si l’État fixe un prix plafond de 10 euros, la demande atteint 100 − 20 = 80 et l’offre 20 + 20 = 40 : il manque 40 milliers d’unités, c’est une pénurie.`,
          },
          questions: [
            ['Que signifie la loi de l’utilité marginale décroissante ?', ['Chaque unité supplémentaire consommée apporte moins de satisfaction que la précédente', 'La demande diminue quand le revenu augmente', 'Le coût baisse avec la quantité', 'Les prix baissent avec le temps'], 0, 'La satisfaction additionnelle diminue au fur et à mesure que la consommation augmente.'],
            ['La demande est Q = 100 − 2P et l’offre Q = 20 + 2P. Quel est le prix d’équilibre ?', ['10', '15', '20', '40'], 2, '100 − 2P = 20 + 2P donne P = 20.'],
            ['Avec ces mêmes fonctions, quelle est la quantité d’équilibre ?', ['40', '60', '80', '100'], 1, 'Q = 100 − 2 × 20 = 60.'],
            ['Une élasticité-prix de −2 signifie que la demande est…', ['Inélastique', 'Élastique', 'Parfaitement rigide', 'Croissante avec le prix'], 1, 'Une valeur absolue supérieure à 1 indique une demande élastique.'],
            ['Un bien dont l’élasticité-revenu est négative est un bien…', ['Normal', 'De luxe', 'Inférieur', 'Public'], 2, 'La demande d’un bien inférieur baisse quand le revenu augmente.'],
            ['Comment s’exprime le coût total ?', ['CT = CF + CV', 'CT = CF × CV', 'CT = recette − profit', 'CT = prix × quantité'], 0, 'Le coût total est la somme des coûts fixes et des coûts variables.'],
            ['En concurrence, le profit est maximal lorsque…', ['La recette marginale égale le coût marginal', 'Le coût fixe est nul', 'Le prix est le plus élevé possible', 'La quantité vendue est la plus faible'], 0, 'Tant que la recette marginale dépasse le coût marginal, produire une unité de plus augmente le profit.'],
            ['Une entreprise a un coût total CT = 500 + 10q. Quel est son coût moyen pour q = 50 ?', ['10', '20', '25', '50'], 1, 'CT = 500 + 500 = 1 000 ; 1 000 / 50 = 20.'],
            ['Le prix passe de 10 à 11 (hausse de 10 %) et la quantité demandée de 200 à 180 (baisse de 10 %). L’élasticité-prix est…', ['0', '−0,1', '−1', '−10'], 2, 'Variation relative de la quantité (−10 %) divisée par celle du prix (+10 %) : −1.'],
            ['Un prix plafond fixé sous le prix d’équilibre provoque…', ['Un excédent d’offre', 'Une pénurie', 'Une baisse du coût', 'Aucun effet'], 1, 'À ce prix, la demande dépasse l’offre.'],
            ['Quelle condition ne fait PAS partie de la concurrence pure et parfaite ?', ['Atomicité des agents', 'Homogénéité du produit', 'Transparence du marché', 'Un seul vendeur contrôlant le prix'], 3, 'Un vendeur unique caractérise le monopole, non la concurrence parfaite.'],
            ['Une hausse du revenu qui augmente la demande d’un bien normal déplace la courbe de demande vers la droite.', ['Vrai', 'Faux'], 0, 'Un changement de revenu déplace toute la courbe de demande.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La macroéconomie : le circuit et les agrégats',
          axe: 'Économie générale — 1re année',
          lecon: {
            titre: 'PIB, circuit économique, multiplicateur, inflation et chômage',
            cours: `La **macroéconomie** étudie l’économie dans son ensemble, à partir d’**agrégats** : PIB, consommation, investissement, emploi, prix.

## Le circuit économique
L’économie est représentée comme un circuit entre cinq groupes d’agents : les **ménages**, les **entreprises**, les **administrations publiques**, les **institutions financières** et le **reste du monde**. Les flux sont **réels** (biens, services, travail) et **monétaires** (revenus, dépenses, épargne, impôts). Les ménages fournissent du travail, perçoivent des revenus, consomment et épargnent ; les entreprises produisent et investissent ; l’État prélève des impôts et dépense.

## Le produit intérieur brut (PIB)
Le **PIB** mesure la richesse créée sur un territoire pendant une période (généralement l’année). Trois optiques mènent au même résultat :
| Optique | Calcul |
| **Production** | Somme des valeurs ajoutées + impôts sur les produits − subventions |
| **Dépenses** | PIB = C + I + G + X − M |
| **Revenus** | Rémunérations + excédent brut d’exploitation + impôts sur la production, nets des subventions |

La **valeur ajoutée** est la production moins les consommations intermédiaires. Dans l’optique des dépenses : C la consommation des ménages, I l’investissement, G les dépenses publiques, X les exportations, M les importations.

Le **PIB nominal** est exprimé aux prix courants ; le **PIB réel** aux prix d’une année de base, ce qui retire l’effet de l’inflation. La **croissance économique** est la variation du PIB réel. Le **PIB par habitant** est le PIB divisé par la population. Le PIB ne mesure ni le patrimoine, ni le travail domestique, ni les dégâts environnementaux.

## Le multiplicateur keynésien
Si la **propension marginale à consommer** c est la part d’un revenu supplémentaire consacrée à la consommation, le multiplicateur vaut k = 1 / (1 − c). Une hausse initiale de la dépense ΔI augmente le revenu de ΔY = k × ΔI : chaque euro dépensé devient un revenu, dont une fraction est à son tour dépensée.

## L’inflation
L’**inflation** est une hausse générale et durable des prix, mesurée en France par l’**indice des prix à la consommation (IPC)**. Taux d’inflation = (IPC final − IPC initial) / IPC initial × 100. Elle réduit le pouvoir d’achat de la monnaie.

## Le chômage
Au sens du **BIT**, un chômeur est une personne en âge de travailler **sans emploi**, **disponible** dans les quinze jours et qui **recherche activement** un emploi. Le **taux de chômage** est le nombre de chômeurs divisé par la population active (actifs occupés + chômeurs).

> Le PIB est un flux de production, pas un indicateur de bien-être : il faut le compléter par d’autres mesures (inégalités, environnement, espérance de vie).

!> L’erreur classique : additionner les productions au lieu des valeurs ajoutées. On compterait plusieurs fois les consommations intermédiaires (le blé, puis la farine, puis le pain).

## Cas pratique
*Données.* Dans un pays : C = 1 200, I = 300, G = 400, X = 250, M = 200 (en milliards d’euros).

*PIB.* 1 200 + 300 + 400 + 250 − 200 = **1 950** milliards.

*Multiplicateur.* Avec c = 0,8, k = 1 / (1 − 0,8) = 5. Une hausse de l’investissement de 10 milliards augmente le revenu de 5 × 10 = **50** milliards (dans le modèle simple, sans importations ni impôts).

*Chômage.* Si le pays compte 3 millions de chômeurs pour 30 millions d’actifs, le taux est 3 / 30 = **10 %**.`,
          },
          questions: [
            ['Quelle est la formule du PIB dans l’optique des dépenses ?', ['C + I + G + X − M', 'C + I − G + X + M', 'C × I × G', 'Revenu − épargne'], 0, 'Consommation, investissement, dépenses publiques, plus exportations nettes des importations.'],
            ['Dans un pays, C = 1 200, I = 300, G = 400, X = 250 et M = 200. Quel est le PIB ?', ['1 700', '1 950', '2 150', '2 350'], 1, '1 200 + 300 + 400 + 250 − 200 = 1 950.'],
            ['La valeur ajoutée est égale à…', ['La production moins les consommations intermédiaires', 'Les ventes plus les stocks', 'Les salaires plus les impôts', 'Le profit seul'], 0, 'Elle mesure la richesse réellement créée par l’unité de production.'],
            ['Une entreprise produit pour 800 et utilise 500 de consommations intermédiaires. Sa valeur ajoutée est…', ['300', '500', '800', '1 300'], 0, '800 − 500 = 300.'],
            ['La propension marginale à consommer vaut 0,8. Quel est le multiplicateur ?', ['1,25', '4', '5', '8'], 2, 'k = 1 / (1 − 0,8) = 5.'],
            ['Avec ce multiplicateur de 5, une hausse de l’investissement de 20 augmente le revenu de…', ['25', '50', '100', '200'], 2, '5 × 20 = 100.'],
            ['Quel critère ne fait pas partie de la définition du chômeur au sens du BIT ?', ['Être sans emploi', 'Être disponible dans les quinze jours', 'Rechercher activement un emploi', 'Être inscrit depuis plus d’un an à un organisme public'], 3, 'La durée d’inscription n’est pas un critère BIT.'],
            ['3 millions de chômeurs pour 30 millions d’actifs : quel est le taux de chômage ?', ['3 %', '9 %', '10 %', '33 %'], 2, '3 / 30 = 10 %.'],
            ['L’IPC passe de 100 à 103 en un an. Le taux d’inflation est…', ['0,3 %', '3 %', '10,3 %', '103 %'], 1, '(103 − 100) / 100 = 3 %.'],
            ['Le PIB réel est calculé…', ['Aux prix courants', 'Aux prix d’une année de base', 'Sans les services', 'En heures de travail'], 1, 'Il neutralise l’effet de l’inflation pour mesurer la croissance.'],
            ['Un PIB de 2 000 milliards d’euros pour 50 millions d’habitants donne un PIB par habitant de…', ['4 000 euros', '40 000 euros', '400 000 euros', '100 000 euros'], 1, '2 000 milliards / 50 millions = 40 000 euros.'],
            ['Le PIB mesure le patrimoine accumulé par un pays.', ['Vrai', 'Faux'], 1, 'Le PIB est un flux de richesse créée sur une période ; le patrimoine est un stock.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La monnaie et le financement',
          axe: 'Économie générale — 1re année',
          lecon: {
            titre: 'Fonctions de la monnaie, création monétaire et financement de l’économie',
            cours: `La **monnaie** est un instrument accepté par tous dans les échanges. Elle a remplacé le troc, qui exige une double coïncidence des besoins.

## Les trois fonctions de la monnaie
1. **Intermédiaire des échanges** : on l’accepte parce qu’on est sûr que d’autres l’accepteront.
2. **Unité de compte** : elle exprime les valeurs dans une même unité, ce qui permet de comparer les prix.
3. **Réserve de valeur** : elle permet de reporter un pouvoir d’achat dans le temps, à condition que sa valeur reste stable.

## Les formes de la monnaie
- La **monnaie fiduciaire** : pièces et billets, fondés sur la confiance dans l’émetteur ;
- La **monnaie scripturale** : écritures sur les comptes bancaires ; elle représente l’essentiel de la masse monétaire ;
- La **monnaie électronique** : paiements dématérialisés.
La **masse monétaire** est mesurée par des agrégats de liquidité croissante : **M1** (billets, pièces et dépôts à vue), **M2** (M1 plus certains dépôts à terme ou avec préavis) et **M3** (M2 plus d’autres instruments très liquides).

## La création monétaire
Les **banques commerciales** créent de la monnaie en accordant des **crédits** : en créditant le compte d’un emprunteur, elles créent un dépôt qui n’existait pas. Les **crédits font les dépôts**. Cette création est encadrée par la banque centrale et par des règles prudentielles (fonds propres).

## La banque centrale
La **Banque centrale européenne** (BCE), dont le siège est à **Francfort**, forme avec les banques centrales nationales le Système européen de banques centrales. Son objectif principal est la **stabilité des prix** (inflation proche de 2 % à moyen terme). Elle agit par ses **taux directeurs** : une hausse rend le crédit plus coûteux, freine la demande et l’inflation ; une baisse stimule le crédit. Elle peut aussi acheter des titres sur les marchés pour injecter des liquidités.

## Le financement de l’économie
| Mode | Principe | Exemple |
| **Financement direct** (par les marchés) | L’agent à capacité de financement place son épargne directement dans des titres | Actions, obligations |
| **Financement indirect** (intermédié) | Les banques collectent l’épargne et prêtent | Crédit bancaire |

Une **action** est un titre de propriété d’une fraction du capital d’une société ; une **obligation** est un titre de créance, qui donne droit à des intérêts et au remboursement.

## L’intérêt et l’inflation
Le **taux d’intérêt nominal** est le taux affiché. Le **taux d’intérêt réel**, qui tient compte de l’inflation, est approximativement égal au taux nominal moins le taux d’inflation. Un taux réel négatif réduit la valeur de l’épargne.

## La théorie quantitative
L’équation de Fisher s’écrit M × V = P × Q : la masse monétaire M multipliée par la vitesse de circulation V égale le niveau général des prix P multiplié par le volume des transactions Q. Si V et Q sont constants, une hausse de M entraîne une hausse proportionnelle de P.

> La monnaie n’est pas qu’un instrument d’échange : elle repose sur la confiance, et sa création est liée au crédit.

!> L’erreur classique : croire que la monnaie en circulation est surtout composée de billets. L’essentiel est de la monnaie scripturale, créée par le crédit.

## Cas pratique
*Situation.* Un épargnant place 10 000 euros à 4 % pendant que l’inflation est de 2,5 % par an.

*Analyse.* Le taux nominal est 4 %, le taux réel approximatif 4 − 2,5 = **1,5 %** : son pouvoir d’achat progresse de 1,5 % environ. Au bout d’un an, il perçoit 400 euros d’intérêts, soit 10 400 euros ; mais à prix constants, ce capital n’en vaut qu’environ 10 146 (10 400 / 1,025).

*Conclusion.* Pour juger un placement, on compare toujours le taux nominal à l’inflation.`,
          },
          questions: [
            ['Quelles sont les trois fonctions de la monnaie ?', ['Intermédiaire des échanges, unité de compte, réserve de valeur', 'Production, distribution, consommation', 'Épargne, investissement, impôt', 'Crédit, dépôt, change'], 0, 'Ce sont les trois fonctions classiques de la monnaie.'],
            ['Que désigne la monnaie scripturale ?', ['Les pièces', 'Les écritures sur les comptes bancaires', 'Les billets de la banque centrale', 'L’or'], 1, 'Elle correspond aux soldes des comptes, qui représentent l’essentiel de la masse monétaire.'],
            ['Comment les banques commerciales créent-elles de la monnaie ?', ['En imprimant des billets', 'En accordant des crédits', 'En achetant de l’or', 'En collectant l’impôt'], 1, 'Un crédit crée un dépôt : les crédits font les dépôts.'],
            ['Quel est l’objectif principal de la BCE ?', ['Le plein emploi', 'La stabilité des prix', 'La croissance du PIB', 'L’équilibre du budget des États'], 1, 'Les traités lui assignent d’abord la stabilité des prix.'],
            ['Où est situé le siège de la BCE ?', ['Paris', 'Bruxelles', 'Francfort', 'Luxembourg'], 2, 'La BCE siège à Francfort-sur-le-Main.'],
            ['Un placement rapporte 5 % alors que l’inflation est de 2 %. Le taux réel approximatif est…', ['−3 %', '2 %', '3 %', '7 %'], 2, 'Taux réel ≈ nominal − inflation = 3 %.'],
            ['Une entreprise émet des obligations. Elle se finance…', ['Par un crédit bancaire', 'Directement sur les marchés', 'Par une subvention', 'Par l’impôt'], 1, 'L’émission de titres est un financement direct, sans intermédiaire bancaire.'],
            ['Une obligation est…', ['Un titre de propriété d’une fraction du capital', 'Un titre de créance', 'Une monnaie', 'Une assurance'], 1, 'L’obligataire est un créancier, l’actionnaire un associé.'],
            ['La BCE relève ses taux directeurs. L’effet attendu est…', ['Un crédit plus coûteux et un ralentissement de la demande', 'Un crédit moins cher', 'Une hausse de la masse monétaire', 'Une hausse immédiate des salaires'], 0, 'Un taux plus élevé freine l’emprunt, donc la demande et l’inflation.'],
            ['Qu’est-ce que l’inflation ?', ['Une hausse du prix d’un seul bien', 'Une hausse générale et durable des prix', 'Une baisse des taux d’intérêt', 'Une hausse du chômage'], 1, 'Elle correspond à une hausse du niveau général des prix.'],
            ['La monnaie fiduciaire représente l’essentiel de la masse monétaire en zone euro.', ['Vrai', 'Faux'], 1, 'L’essentiel de la masse monétaire est de la monnaie scripturale.'],
            ['Avec MV = PQ, V et Q constants, une hausse de M de 10 % entraîne…', ['Une hausse de P de 10 %', 'Une baisse de P de 10 %', 'Une hausse de Q de 10 %', 'Aucun effet'], 0, 'La théorie quantitative lie proportionnellement la masse monétaire aux prix.'],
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
