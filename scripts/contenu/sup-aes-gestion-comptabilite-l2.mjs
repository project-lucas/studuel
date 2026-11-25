// GESTION ET COMPTABILITÉ — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-gestion-comptabilite`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-gestion-comptabilite',
  nom: 'Gestion et comptabilité',

  titreMigration: 'GESTION ET COMPTABILITÉ L2 AES — OPÉRATIONS D’INVENTAIRE, ANALYSE FINANCIÈRE, COÛTS (3 chapitres)',

  motif: `Contenu de la matière aes-gestion-comptabilite de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : les opérations d’inventaire ; l’analyse financière ; la comptabilité de gestion
et les coûts. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu avec calculs, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les opérations d’inventaire',
          axe: 'Gestion et comptabilité — 2e année',
          lecon: {
            titre: 'Amortissements, dépréciations, régularisations et stocks',
            cours: `À la clôture de l’exercice, l’entreprise ajuste ses comptes pour que le bilan et le compte de résultat donnent une **image fidèle** de sa situation. Ces ajustements sont les **opérations d’inventaire**. Elles respectent le principe d’**indépendance des exercices** : chaque charge et chaque produit sont rattachés à l’exercice qui les a engendrés.

## Les amortissements
L’**amortissement** constate la perte de valeur, définitive et irréversible, d’une immobilisation due à l’usage, au temps ou à l’obsolescence. Il se calcule sur la **base amortissable** (valeur d’origine, diminuée de la valeur résiduelle éventuelle).
- **Linéaire** : annuité = valeur d’origine ÷ durée d’utilisation ; taux = 1 ÷ durée. Au cours de la première année, on applique un **prorata temporis**.
- **Dégressif** : taux linéaire multiplié par un coefficient fiscal, appliqué à la valeur nette comptable.

L’écriture au 31 décembre débite le compte **6811** (dotations aux amortissements) et crédite un compte du groupe **28** (par exemple 28154 pour le matériel industriel). La **valeur nette comptable** (VNC) est égale à la valeur d’origine moins les amortissements cumulés.

*Exemple.* Un matériel industriel de 24 000 euros HT, acheté le 1er avril N, est amorti en linéaire sur 5 ans. Annuité : 24 000 ÷ 5 = 4 800 euros. Prorata de N : 9 mois ÷ 12, soit 4 800 × 9 ÷ 12 = 3 600 euros.

## Les dépréciations et les provisions
- **Dépréciation** : perte de valeur **probable mais réversible** d’un actif (stock, créance, titre). Dotation au débit du compte **6817** pour les actifs circulants (**6816** pour les immobilisations), crédit des comptes **39** (stocks) ou **49** (créances) ; **reprise** au compte 7817 si la perte disparaît.
- **Provision** : passif dont l’échéance ou le montant sont incertains (litige, garantie, restructuration), dotée au compte **6815** et créditée au compte **15**.

Pour une créance douteuse, on transfère d’abord la créance au compte **416** (clients douteux), puis on déprécie le **montant hors taxes** attendu en perte.

## Les régularisations
| Opération | Compte | Sens |
| **Charges constatées d’avance** | 486 | Charge payée mais relative à l’exercice suivant |
| **Produits constatés d’avance** | 487 | Produit encaissé mais relatif à l’exercice suivant |
| **Charges à payer** | 408 (factures non parvenues) ou 4286, 4386, 4486 | Charge de l’exercice non encore facturée ou payée |
| **Produits à recevoir** | 418 (clients, factures à établir) ou 4687 | Produit acquis non encore facturé |

*Exemple.* Une prime d’assurance annuelle de 1 200 euros est payée le 1er octobre N. Au 31 décembre, trois mois sur douze sont consommés : 9 ÷ 12 × 1 200 = 900 euros relèvent de N+1. Écriture : débit 486 de 900, crédit 616 de 900.

## Les stocks
La **variation de stocks** compare le stock initial (SI) et le stock final (SF) :
- pour les marchandises : compte **6037**, avec **stock initial annulé** (débit 6037, crédit 37) puis **stock final constaté** (débit 37, crédit 6037) ;
- pour les matières premières : compte **6031** et stocks du compte **31** ;
- pour les produits : compte **71** et stocks des comptes **33, 34, 35**.

Variation de stock de marchandises = SI − SF : un résultat négatif signifie que le stock a augmenté, ce qui diminue la charge.

Le stock est évalué au **coût d’acquisition** ; on peut recourir à la méthode du **coût moyen unitaire pondéré (CMUP)** ou du **premier entré, premier sorti (PEPS)**. À l’inventaire, on compare au **prix de marché** : si ce dernier est inférieur, on constate une dépréciation.

> Retenir : l’amortissement est certain et définitif, la dépréciation probable et réversible, la provision porte sur un risque ou une charge.

!> L’erreur classique : inverser le stock initial et le stock final dans l’écriture de variation. Le stock initial sort (crédit du compte 37), le stock final entre (débit du compte 37).

## Cas pratique
*Situation.* Une entreprise a un stock de marchandises de 18 000 euros au 1er janvier et de 21 000 euros au 31 décembre. Un client lui doit 6 000 euros TTC (5 000 euros HT, TVA 20 %) ; on estime qu’il ne paiera que 60 % de la créance hors taxes.

*Analyse.*
- Annulation du stock initial : débit 6037 de 18 000 euros, crédit 37 de 18 000 euros.
- Constatation du stock final : débit 37 de 21 000 euros, crédit 6037 de 21 000 euros.
- Variation de stock = 18 000 − 21 000 = −3 000 euros : le stock augmente, la charge diminue de 3 000 euros.
- Créance douteuse : perte probable = 5 000 × 40 % = 2 000 euros. Écriture : débit 6817 de 2 000, crédit 491 de 2 000.

*Conclusion.* Chaque ajustement est rattaché à l’exercice concerné et respecte le principe de prudence.`,
          },
          questions: [
            ['Que constate un amortissement ?', ['La perte de valeur irréversible d’une immobilisation', 'Une perte possible et réversible d’un stock', 'Un risque de litige', 'Une charge payée d’avance'], 0, 'L’amortissement étale le coût d’une immobilisation sur sa durée d’utilisation.'],
            ['Quelle est l’annuité linéaire d’une machine de 24 000 euros amortie sur 5 ans ?', ['2 400 euros', '4 000 euros', '4 800 euros', '6 000 euros'], 2, '24 000 ÷ 5 = 4 800 euros.'],
            ['La machine de 24 000 euros est acquise le 1er avril et amortie sur 5 ans en linéaire. Quelle est la dotation de la première année ?', ['4 800 euros', '3 600 euros', '2 400 euros', '1 200 euros'], 1, '4 800 × 9 ÷ 12 = 3 600 euros (prorata de neuf mois).'],
            ['Quel compte est débité pour constater une dotation aux amortissements ?', ['6811', '6815', '6817', '486'], 0, 'Le compte 6811 enregistre les dotations aux amortissements des immobilisations.'],
            ['Une assurance annuelle de 1 200 euros est payée le 1er octobre. Quel montant constitue une charge constatée d’avance au 31 décembre ?', ['300 euros', '600 euros', '900 euros', '1 200 euros'], 2, 'Neuf mois sur douze concernent l’exercice suivant : 9 ÷ 12 × 1 200 = 900 euros.'],
            ['Quel compte enregistre les charges constatées d’avance ?', ['408', '418', '486', '487'], 2, 'Le compte 486 correspond aux charges constatées d’avance.'],
            ['Que représente le compte 487 ?', ['Des produits constatés d’avance', 'Des charges à payer', 'Des clients douteux', 'Un amortissement'], 0, 'C’est un produit encaissé mais relatif à l’exercice suivant.'],
            ['Un stock de marchandises passe de 18 000 euros à 21 000 euros. Quelle est la variation de stock (SI − SF) ?', ['Plus 3 000 euros', 'Moins 3 000 euros', 'Plus 39 000 euros', 'Zéro'], 1, '18 000 − 21 000 = −3 000 euros : le stock a augmenté.'],
            ['Quelle est la différence essentielle entre amortissement et dépréciation ?', ['L’amortissement est irréversible, la dépréciation est réversible', 'Il n’y en a aucune', 'La dépréciation est irréversible', 'L’amortissement concerne les stocks'], 0, 'La dépréciation peut être reprise si la perte de valeur disparaît.'],
            ['Pour déprécier une créance douteuse, on s’appuie sur le montant…', ['Toutes taxes comprises', 'Hors taxes de la perte probable', 'De la TVA seulement', 'Du capital de l’entreprise'], 1, 'La dépréciation porte sur la perte probable évaluée hors taxes ; la TVA suit ses propres règles.'],
            ['Une provision pour litige prud’homal est enregistrée…', ['Au crédit d’un compte 15', 'Au débit du compte 486', 'Au crédit du compte 28', 'Au crédit du compte 37'], 0, 'Une provision pour risques et charges est inscrite dans les comptes du groupe 15.'],
            ['Pour des factures de fournisseurs non encore reçues à la clôture, on enregistre…', ['Des charges à payer, compte 408', 'Des produits à recevoir, compte 418', 'Des charges constatées d’avance, compte 486', 'Des dépréciations, compte 49'], 0, 'Le compte 408 enregistre les factures non parvenues.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’analyse financière',
          axe: 'Gestion et comptabilité — 2e année',
          lecon: {
            titre: 'SIG, CAF, équilibre financier et ratios',
            cours: `L’**analyse financière** exploite le bilan et le compte de résultat pour apprécier la **rentabilité**, la **solvabilité** et l’**équilibre financier** d’une entreprise.

## Les soldes intermédiaires de gestion (SIG)
Ils décomposent le résultat en étapes successives :
| Solde | Calcul |
| **Marge commerciale** | Ventes de marchandises − coût d’achat des marchandises vendues |
| **Production de l’exercice** | Production vendue + production stockée + production immobilisée |
| **Valeur ajoutée** | Marge commerciale + production − consommations en provenance de tiers |
| **Excédent brut d’exploitation (EBE)** | Valeur ajoutée + subventions d’exploitation − impôts et taxes − charges de personnel |
| **Résultat d’exploitation** | EBE + reprises et autres produits − dotations aux amortissements et provisions − autres charges |
| **Résultat courant avant impôts** | Résultat d’exploitation + résultat financier |
| **Résultat de l’exercice** | Résultat courant + résultat exceptionnel − impôt sur les bénéfices − participation des salariés |

L’**EBE** mesure la performance économique avant amortissements, frais financiers et impôt sur les bénéfices.

## La capacité d’autofinancement (CAF)
La CAF est le flux potentiel de trésorerie dégagé par l’activité et disponible pour investir, rembourser les dettes et verser des dividendes. **Méthode additive** :

CAF = résultat net + dotations aux amortissements et provisions − reprises + valeur nette comptable des éléments d’actif cédés − produits des cessions.

## Le bilan fonctionnel
Le bilan est regroupé selon les **cycles** de l’entreprise :
- **Fonds de roulement net global (FRNG)** = ressources stables − emplois stables ; il mesure le financement permanent excédentaire des actifs circulants.
- **Besoin en fonds de roulement (BFR)** = actif circulant d’exploitation (stocks, créances clients) − dettes d’exploitation (fournisseurs, dettes fiscales et sociales).
- **Trésorerie nette (TN)** = FRNG − BFR = trésorerie de l’actif − trésorerie du passif.

Une trésorerie positive traduit un FRNG qui finance l’intégralité du BFR ; une trésorerie négative oblige à recourir à des concours bancaires courants.

## Les principaux ratios
| Ratio | Formule | Interprétation |
| **Autonomie financière** | Capitaux propres ÷ total du passif | Poids des fonds propres |
| **Endettement** | Dettes financières ÷ capitaux propres | Un ratio supérieur à 1 signale un fort recours à la dette |
| **Rentabilité financière** | Résultat net ÷ capitaux propres | Rémunération des actionnaires |
| **Rentabilité économique** | Résultat d’exploitation ÷ capitaux investis | Performance de l’outil de production |
| **Liquidité générale** | Actif circulant ÷ dettes à court terme | Capacité à payer à court terme (idéalement supérieur à 1) |
| **Délai clients** | Créances clients TTC ÷ chiffre d’affaires TTC × 360 | Nombre de jours de crédit accordé |

L’**effet de levier** montre que l’endettement augmente la rentabilité financière tant que la rentabilité économique est supérieure au coût de la dette ; dans le cas contraire, il l’aggrave.

> Retenir : les SIG expliquent comment se forme le résultat ; le FRNG, le BFR et la trésorerie expliquent comment l’entreprise finance son cycle d’exploitation.

!> L’erreur classique : confondre le résultat net et la CAF. Les amortissements et provisions, charges sans décaissement, sont réintégrés dans la CAF.

## Cas pratique
*Situation.* Une entreprise commerciale enregistre : ventes de marchandises 500 000 euros, coût d’achat des marchandises vendues 300 000 euros, autres charges externes 50 000 euros, impôts et taxes 10 000 euros, charges de personnel 90 000 euros. Son bilan fait apparaître des ressources stables de 450 000 euros, des emplois stables de 300 000 euros, un BFR de 120 000 euros.

*Analyse.*
- Marge commerciale = 500 000 − 300 000 = 200 000 euros.
- Valeur ajoutée = 200 000 − 50 000 = 150 000 euros.
- EBE = 150 000 − 10 000 − 90 000 = 50 000 euros.
- FRNG = 450 000 − 300 000 = 150 000 euros.
- Trésorerie nette = 150 000 − 120 000 = 30 000 euros.

*Conclusion.* L’entreprise dégage un EBE positif et un FRNG qui finance le BFR avec une marge de sécurité de 30 000 euros.`,
          },
          questions: [
            ['Quel solde se calcule par ventes de marchandises moins coût d’achat des marchandises vendues ?', ['La valeur ajoutée', 'La marge commerciale', 'L’EBE', 'La CAF'], 1, 'C’est la définition de la marge commerciale.'],
            ['Ventes de marchandises 500 000 euros, coût d’achat des marchandises vendues 300 000 euros. Quelle est la marge commerciale ?', ['150 000 euros', '200 000 euros', '300 000 euros', '800 000 euros'], 1, '500 000 − 300 000 = 200 000 euros.'],
            ['Quelle est la valeur ajoutée pour une marge commerciale de 200 000 euros et des consommations de tiers de 50 000 euros (sans production) ?', ['150 000 euros', '200 000 euros', '250 000 euros', '50 000 euros'], 0, 'Valeur ajoutée = marge commerciale + production − consommations de tiers = 150 000 euros.'],
            ['Valeur ajoutée 150 000 euros, impôts et taxes 10 000 euros, charges de personnel 90 000 euros. Quel est l’EBE ?', ['40 000 euros', '50 000 euros', '60 000 euros', '250 000 euros'], 1, '150 000 − 10 000 − 90 000 = 50 000 euros.'],
            ['Que mesure l’EBE ?', ['La performance économique avant amortissements, frais financiers et impôt sur les bénéfices', 'Le résultat net après impôt', 'Le total des dettes', 'Le montant des stocks'], 0, 'C’est le solde d’exploitation avant les charges calculées et financières.'],
            ['Comment se calcule le FRNG ?', ['Ressources stables − emplois stables', 'Actif circulant − passif circulant uniquement', 'Capitaux propres − dettes', 'Résultat net + amortissements'], 0, 'Le fonds de roulement net global compare ressources et emplois stables.'],
            ['Que représente le besoin en fonds de roulement ?', ['Le besoin de financement lié au cycle d’exploitation', 'La trésorerie disponible', 'Le montant des immobilisations', 'Les dividendes à verser'], 0, 'Le BFR est égal aux stocks et créances d’exploitation moins les dettes d’exploitation.'],
            ['FRNG de 150 000 euros et BFR de 120 000 euros. Quelle est la trésorerie nette ?', ['−30 000 euros', '30 000 euros', '270 000 euros', '120 000 euros'], 1, 'TN = FRNG − BFR = 30 000 euros.'],
            ['Que se passe-t-il quand le FRNG est inférieur au BFR ?', ['La trésorerie nette est négative', 'La trésorerie nette est excédentaire', 'Il n’y a plus de BFR', 'Les capitaux propres sont nuls'], 0, 'L’entreprise doit financer son cycle par des concours bancaires courants.'],
            ['Le ratio résultat net ÷ capitaux propres mesure…', ['La rentabilité financière', 'La liquidité générale', 'L’autonomie financière', 'Le taux d’endettement'], 0, 'C’est la rentabilité des capitaux apportés par les actionnaires (ROE).'],
            ['Dans la méthode additive de la CAF, les dotations aux amortissements sont…', ['Ajoutées au résultat net', 'Soustraites du résultat net', 'Ignorées', 'Remplacées par la TVA'], 0, 'Ce sont des charges calculées, sans décaissement : on les réintègre.'],
            ['L’effet de levier de l’endettement est favorable quand…', ['La rentabilité économique dépasse le coût de la dette', 'Le coût de la dette dépasse la rentabilité économique', 'Les capitaux propres sont nuls', 'Les stocks augmentent'], 0, 'Le surplus de rentabilité bénéficie aux actionnaires.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La comptabilité de gestion : les coûts',
          axe: 'Gestion et comptabilité — 2e année',
          lecon: {
            titre: 'Coût complet, coûts variables et seuil de rentabilité',
            cours: `La **comptabilité de gestion** (ou analytique) est un outil interne qui calcule des **coûts** pour éclairer les décisions : fixer des prix, choisir un produit, mesurer la performance. Contrairement à la comptabilité générale, elle n’est pas encadrée par la loi.

## Les charges et leur classement
- **Charges directes** : affectables sans calcul à un produit (matières premières, main-d’œuvre du produit).
- **Charges indirectes** : communes à plusieurs produits ; elles doivent être **réparties**.
- **Charges incorporables** (celles de la comptabilité générale à retenir) et **charges supplétives** (rémunération théorique de l’exploitant ou des capitaux propres).

## La méthode du coût complet
Les charges indirectes sont regroupées par **sections homogènes** (approvisionnement, atelier, distribution), puis imputées aux produits à l’aide d’une **unité d’œuvre** (heure de machine, heure de main-d’œuvre, unité produite) :

Coût de l’unité d’œuvre = total des charges de la section ÷ nombre d’unités d’œuvre.

Les coûts se calculent par étapes :
| Coût | Composition |
| **Coût d’achat** | Prix d’achat + charges d’approvisionnement |
| **Coût de production** | Coût d’achat des matières consommées + charges directes de production + charges indirectes de production |
| **Coût de revient** | Coût de production des produits vendus + charges de distribution |
| **Résultat analytique** | Prix de vente − coût de revient |

Cette méthode repose sur le choix de **clés de répartition** : elle donne le coût moyen d’un produit, mais ne dit pas ce qui varie vraiment avec le volume.

## La méthode des coûts variables
Les charges se séparent en **charges variables** (proportionnelles au volume : matières, commissions) et **charges fixes** (indépendantes du volume à court terme : loyers, assurances).
- **Marge sur coût variable (MCV)** = chiffre d’affaires − charges variables.
- **Taux de marge sur coût variable** = MCV ÷ chiffre d’affaires.
- **Résultat** = MCV − charges fixes.

### Le seuil de rentabilité
C’est le chiffre d’affaires pour lequel le résultat est nul :

Seuil de rentabilité (en euros) = charges fixes ÷ taux de marge sur coût variable.

Le **point mort** est la date à laquelle le seuil est atteint : (seuil ÷ chiffre d’affaires annuel) × 12 mois (ou 360 jours). La **marge de sécurité** est égale au chiffre d’affaires réalisé moins le seuil de rentabilité.

## Les coûts standards et les écarts
Le **coût préétabli** (ou standard) fixe un objectif ; on calcule ensuite l’**écart** entre coût réel et coût préétabli, que l’on décompose en écarts sur quantité, sur prix, sur rendement. Un écart défavorable (coût réel supérieur) appelle une action corrective.

> Retenir : le coût complet sert à fixer un prix moyen ; les coûts variables servent à décider (accepter une commande supplémentaire, mesurer un seuil).

!> L’erreur classique : intégrer les charges fixes dans un calcul de décision à court terme sur une commande supplémentaire. Si les charges fixes ne varient pas, seule la marge sur coût variable compte.

## Cas pratique
*Situation.* Un atelier supporte 30 000 euros de charges indirectes pour 1 500 heures de machine. Par ailleurs, une entreprise vend un produit 50 euros pièce ; le coût variable unitaire est de 30 euros et les charges fixes annuelles de 60 000 euros. Elle réalise 200 000 euros de chiffre d’affaires.

*Analyse.*
- Coût de l’unité d’œuvre = 30 000 ÷ 1 500 = 20 euros par heure de machine. Un produit utilisant 400 heures reçoit 400 × 20 = 8 000 euros de charges indirectes d’atelier.
- MCV unitaire = 50 − 30 = 20 euros ; taux = 20 ÷ 50 = 40 %.
- Seuil de rentabilité = 60 000 ÷ 0,40 = 150 000 euros, soit 150 000 ÷ 50 = 3 000 pièces.
- Marge de sécurité = 200 000 − 150 000 = 50 000 euros, soit 25 % du chiffre d’affaires.

*Conclusion.* L’entreprise couvre ses charges à partir de 3 000 pièces vendues et dispose d’une marge de sécurité de 25 %.`,
          },
          questions: [
            ['Qu’est-ce qu’une charge directe ?', ['Une charge affectable sans calcul à un produit', 'Une charge commune à tous les produits', 'Une charge fixe', 'Une charge exceptionnelle'], 0, 'Elle se rattache directement à un produit, contrairement à la charge indirecte.'],
            ['Que permet l’unité d’œuvre ?', ['Imputer les charges indirectes aux produits', 'Calculer l’impôt sur les sociétés', 'Fixer le capital social', 'Déterminer la TVA'], 0, 'Elle sert de base d’imputation des charges d’une section aux produits.'],
            ['Une section a 30 000 euros de charges pour 1 500 heures de machine. Quel est le coût de l’unité d’œuvre ?', ['15 euros', '20 euros', '25 euros', '45 euros'], 1, '30 000 ÷ 1 500 = 20 euros par heure.'],
            ['Comment se calcule le coût d’achat ?', ['Prix d’achat + charges d’approvisionnement', 'Prix de vente − marge', 'Charges fixes + charges variables', 'Coût de production + distribution'], 0, 'Le coût d’achat intègre les frais de transport, d’assurance, de stockage à l’approvisionnement.'],
            ['Quel coût inclut les charges de distribution ?', ['Le coût d’achat', 'Le coût de production', 'Le coût de revient', 'Le coût de l’unité d’œuvre'], 2, 'Le coût de revient ajoute la distribution au coût de production des produits vendus.'],
            ['Un produit se vend 50 euros avec un coût variable unitaire de 30 euros. Quel est le taux de marge sur coût variable ?', ['20 %', '40 %', '60 %', '167 %'], 1, '(50 − 30) ÷ 50 = 40 %.'],
            ['Quelles sont les charges fixes par définition ?', ['Indépendantes du volume d’activité à court terme', 'Proportionnelles aux ventes', 'Toujours nulles', 'Toujours des salaires'], 0, 'Un loyer ou une assurance ne varient pas avec le volume produit.'],
            ['Charges fixes de 60 000 euros et taux de marge sur coût variable de 40 %. Quel est le seuil de rentabilité en euros ?', ['24 000 euros', '100 000 euros', '150 000 euros', '240 000 euros'], 2, '60 000 ÷ 0,40 = 150 000 euros.'],
            ['Avec un prix de vente de 50 euros et un seuil de 150 000 euros, combien de pièces faut-il vendre pour atteindre le seuil ?', ['1 500', '3 000', '4 000', '7 500'], 1, '150 000 ÷ 50 = 3 000 pièces.'],
            ['Chiffre d’affaires de 200 000 euros et seuil de rentabilité de 150 000 euros. Quelle est la marge de sécurité ?', ['25 000 euros', '50 000 euros', '75 000 euros', '350 000 euros'], 1, '200 000 − 150 000 = 50 000 euros.'],
            ['Une entreprise reçoit une commande supplémentaire sans changer ses charges fixes. Quelle grandeur doit guider sa décision à court terme ?', ['La marge sur coût variable', 'Le coût complet moyen', 'Le résultat de l’an passé', 'Le capital social'], 0, 'Si les charges fixes ne varient pas, seule la contribution de la commande à la marge compte.'],
            ['Un écart défavorable entre coût réel et coût préétabli signifie que…', ['Le coût réel est supérieur au coût préétabli', 'Le coût réel est inférieur au coût préétabli', 'Il n’y a pas de différence', 'Le prix de vente est trop élevé'], 0, 'L’écart défavorable révèle une dérive des coûts par rapport à l’objectif.'],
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
