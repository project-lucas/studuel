// GESTION ET COMPTABILITÉ — L1 AES (licence d’administration économique et sociale, 1re année).
// Matière `aes-gestion-comptabilite`, classe « L1 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-gestion-comptabilite',
  nom: 'Gestion et comptabilité',

  titreMigration: 'GESTION ET COMPTABILITÉ L1 AES — PRINCIPES, BILAN ET COMPTE DE RÉSULTAT, OPÉRATIONS COURANTES (3 chapitres)',

  motif: `Contenu de la matière aes-gestion-comptabilite de la licence AES,
première année (classe « L1 aes »).

Trois chapitres : les principes de la comptabilité générale ; le bilan et le compte de résultat ;
les opérations courantes. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un
cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les principes de la comptabilité générale',
          axe: 'Gestion et comptabilité — 1re année',
          lecon: {
            titre: 'La partie double, le plan comptable et les principes comptables',
            cours: `La **comptabilité générale** enregistre de manière chronologique, complète et sincère les opérations d’une entreprise afin d’en donner une **image fidèle** à ses dirigeants, ses associés, ses banquiers, l’administration fiscale et les tiers. Elle est **obligatoire** pour les commerçants et les sociétés, et suit le **plan comptable général** (PCG), qui fixe la liste des comptes, leurs intitulés et les règles d’évaluation.

## L’exercice comptable
Il dure en principe **douze mois** (le plus souvent l’année civile). À la clôture, l’entreprise établit ses **comptes annuels** : bilan, compte de résultat et annexe.

## Les principes comptables fondamentaux
- **Continuité d’exploitation** : on suppose que l’entreprise poursuivra son activité.
- **Permanence des méthodes** : les méthodes d’évaluation et de présentation ne changent pas d’un exercice à l’autre sans justification.
- **Indépendance des exercices** : chaque exercice reçoit les charges et les produits qui le concernent, quelle que soit la date d’encaissement ou de paiement.
- **Prudence** : on ne prend pas en compte les profits incertains, mais on constate les risques et les pertes probables.
- **Coût historique** : les actifs sont inscrits à leur coût d’acquisition.
- **Image fidèle** : les comptes doivent refléter la situation réelle, le patrimoine et le résultat.

## Les comptes et les classes
Le PCG regroupe les comptes en sept classes :
| Classe | Contenu |
| 1 | Comptes de capitaux (capital, réserves, résultat, emprunts) |
| 2 | Comptes d’immobilisations |
| 3 | Comptes de stocks et d’en-cours |
| 4 | Comptes de tiers (clients, fournisseurs, État, personnel) |
| 5 | Comptes financiers (banque, caisse) |
| 6 | Comptes de charges |
| 7 | Comptes de produits |

## La partie double
Toute opération est enregistrée dans **deux comptes au moins** : l’un est **débité**, l’autre **crédité**, pour un **montant égal**. Le **débit** est la partie gauche d’un compte, le **crédit** la partie droite. Règle de fonctionnement :
- les comptes d’**actif** (immobilisations, stocks, clients, banque) augmentent au **débit** ;
- les comptes de **passif** (capital, dettes, emprunts) augmentent au **crédit** ;
- les **charges** augmentent au **débit** ;
- les **produits** augmentent au **crédit**.

Les écritures sont d’abord portées au **journal** (ordre chronologique), puis reportées au **grand livre** (compte par compte). La **balance** liste tous les comptes avec leurs totaux : le total des débits égale toujours le total des crédits.

## Les pièces justificatives
Aucune écriture sans pièce : facture, relevé bancaire, bulletin de paie, contrat. Les documents doivent être conservés dix ans.

> L’égalité débit = crédit est le garde-fou de la comptabilité : une écriture déséquilibrée est une erreur.

!> L’erreur classique : croire que « débit » veut dire « diminution » et « crédit » « augmentation ». Tout dépend du type de compte : le débit augmente un compte de charges ou d’actif, et diminue un compte de produits ou de dettes.

## Cas pratique
*Opération.* L’entreprise Delmas achète à crédit des marchandises : 2 000 euros hors taxes, TVA à 20 %.

*Calcul.* TVA = 2 000 × 0,20 = 400 euros ; dette envers le fournisseur : 2 400 euros TTC.

*Écriture.*
| Compte | Débit | Crédit |
| 607 Achats de marchandises | 2 000 | |
| 44566 TVA déductible sur biens et services | 400 | |
| 401 Fournisseurs | | 2 400 |

*Contrôle.* Total débit = 2 400 = total crédit. La charge (607) et la créance sur l’État (TVA) sont portées au débit, la dette fournisseur au crédit.`,
          },
          questions: [
            ['Que signifie la comptabilité en partie double ?', ['Chaque opération est enregistrée au débit d’un compte et au crédit d’un autre, pour le même montant', 'On tient deux comptabilités différentes', 'Tout est enregistré deux fois par deux personnes', 'On sépare ventes et achats'], 0, 'Le débit total égale toujours le crédit total.'],
            ['Dans quelle classe de comptes figurent les charges ?', ['Classe 1', 'Classe 4', 'Classe 6', 'Classe 7'], 2, 'La classe 6 regroupe les charges, la classe 7 les produits.'],
            ['Dans quelle classe figure le compte banque (512) ?', ['Classe 2', 'Classe 3', 'Classe 4', 'Classe 5'], 3, 'La classe 5 regroupe les comptes financiers : banque et caisse.'],
            ['Comment augmente un compte de charges ?', ['Au débit', 'Au crédit', 'Par virement', 'Il n’augmente jamais'], 0, 'Les charges s’enregistrent au débit.'],
            ['Comment augmente un compte de produits ?', ['Au débit', 'Au crédit', 'Les deux', 'Aucun des deux'], 1, 'Les produits s’enregistrent au crédit.'],
            ['Que dit le principe d’indépendance des exercices ?', ['Les comptes sont tenus sans lien avec la fiscalité', 'Chaque exercice reçoit les charges et produits qui le concernent', 'Les exercices sont tous de même résultat', 'Les stocks ne changent pas'], 1, 'Un produit ou une charge est rattaché à l’exercice qui le génère, non à la date de paiement.'],
            ['Quel principe commande de ne pas comptabiliser un profit incertain ?', ['La prudence', 'La continuité d’exploitation', 'La permanence des méthodes', 'Le coût historique'], 0, 'On constate les pertes probables mais pas les gains seulement espérés.'],
            ['Un achat de marchandises : 2 000 euros hors taxes, TVA 20 %. Quelle somme doit-on au fournisseur ?', ['2 000 euros', '2 200 euros', '2 400 euros', '2 800 euros'], 2, '2 000 + 400 de TVA = 2 400 euros TTC.'],
            ['Dans l’écriture d’un achat de marchandises à crédit, quel compte est crédité ?', ['607 Achats de marchandises', '401 Fournisseurs', '512 Banque', '707 Ventes'], 1, 'La dette envers le fournisseur augmente au crédit.'],
            ['La durée normale d’un exercice comptable est de…', ['Six mois', 'Douze mois', 'Dix-huit mois', 'Vingt-quatre mois'], 1, 'L’exercice dure en principe douze mois.'],
            ['Le plan comptable général est facultatif pour les entreprises.', ['Vrai', 'Faux'], 1, 'Il s’impose aux entreprises soumises à l’obligation comptable.'],
            ['À quoi sert la balance ?', ['À lister les comptes avec leurs totaux et vérifier l’égalité débit = crédit', 'À calculer les impôts', 'À établir le contrat de travail', 'À estimer la valeur boursière'], 0, 'Un écart entre total des débits et total des crédits signale une erreur.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le bilan et le compte de résultat',
          axe: 'Gestion et comptabilité — 1re année',
          lecon: {
            titre: 'Photographier le patrimoine, mesurer la performance',
            cours: `Les **comptes annuels** comprennent deux états de synthèse complémentaires : le **bilan**, photographie du patrimoine à une date, et le **compte de résultat**, film de l’activité sur une période.

## Le bilan
Il est présenté en deux colonnes qui s’équilibrent toujours : **actif = passif**.
| Actif (ce que possède l’entreprise) | Passif (d’où vient l’argent) |
| **Actif immobilisé** : biens durables (terrains, bâtiments, machines, brevets) | **Capitaux propres** : capital, réserves, résultat |
| **Actif circulant** : stocks, créances clients | **Provisions** pour risques et charges |
| **Trésorerie** : banque, caisse | **Dettes** : emprunts, fournisseurs, dettes fiscales et sociales |

Les actifs sont classés par ordre de liquidité croissante (du plus durable au plus liquide), les passifs par exigibilité croissante. Les **capitaux propres** représentent ce qui revient aux propriétaires ; les **dettes** ce qui est dû aux tiers.

Les immobilisations qui se déprécient sont **amorties** : l’**amortissement** constate la perte de valeur due à l’usage, au temps ou à l’obsolescence. Le bilan présente la valeur **nette** : valeur brute moins amortissements cumulés.

## Le compte de résultat
Il présente les **produits** (ventes, production vendue, produits financiers…) et les **charges** (achats consommés, charges externes, salaires, amortissements, intérêts, impôts) de l’exercice. Sa lecture par niveaux :
| Niveau | Contenu |
| **Résultat d’exploitation** | Produits d’exploitation − charges d’exploitation |
| **Résultat financier** | Produits financiers − charges financières (intérêts) |
| **Résultat exceptionnel** | Opérations non courantes |
| **Résultat net** | Résultat avant impôt − impôt sur les sociétés |

**Résultat = produits − charges.** Un solde positif est un **bénéfice**, négatif une **perte**. Le résultat net s’ajoute aux capitaux propres au bilan.

## Charges décaissables et charges calculées
Les **achats** et salaires donnent lieu à un décaissement. Les **dotations aux amortissements** sont des charges **calculées** : elles diminuent le résultat sans sortie d’argent immédiate. Elles répartissent le coût d’un bien sur sa durée d’utilisation.

## Lien entre les deux états
Le résultat du compte de résultat figure au passif du bilan, dans les capitaux propres. Un bénéfice augmente les capitaux propres, une perte les diminue. Pour comprendre une entreprise, on lit les deux documents ensemble.

> Le bilan répond à la question « que possède et que doit l’entreprise ? », le compte de résultat à « a-t-elle gagné de l’argent sur l’année ? ».

!> L’erreur classique : confondre résultat et trésorerie. Une entreprise peut afficher un bénéfice et manquer de liquidités si ses clients paient tard, ou être déficitaire mais disposer de trésorerie.

## Cas pratique
*Données de l’exercice (en euros).* Ventes : 500 000 ; achats consommés : 200 000 ; charges externes : 80 000 ; salaires et charges sociales : 120 000 ; dotations aux amortissements : 20 000 ; charges financières : 10 000 ; impôt sur les bénéfices : 15 000.

*Résultat d’exploitation.* 500 000 − 200 000 − 80 000 − 120 000 − 20 000 = **80 000**.

*Résultat courant (après résultat financier).* 80 000 − 10 000 = 70 000.

*Résultat net.* 70 000 − 15 000 = **55 000** euros.

*Bilan correspondant.* Actif : immobilisations nettes 300 000 + stocks 80 000 + clients 60 000 + disponibilités 40 000 = **480 000**. Passif : capitaux propres 300 000 (capital 200 000, réserves 45 000, résultat 55 000) + emprunts 120 000 + fournisseurs 60 000 = **480 000**. Les deux colonnes s’équilibrent.`,
          },
          questions: [
            ['Quelle égalité caractérise toujours le bilan ?', ['Actif = passif', 'Actif = capitaux propres', 'Produits = charges', 'Dettes = créances'], 0, 'Le total de l’actif est égal au total du passif.'],
            ['Que représente le résultat de l’exercice ?', ['Les produits moins les charges', 'Les ventes moins les achats seulement', 'La trésorerie finale', 'Le capital social'], 0, 'Résultat = produits − charges.'],
            ['Dans quelle catégorie du bilan classe-t-on une machine de production ?', ['Actif immobilisé', 'Actif circulant', 'Capitaux propres', 'Dettes'], 0, 'Un bien durable utilisé pendant plusieurs exercices est une immobilisation.'],
            ['Où se situent les stocks ?', ['Dans l’actif immobilisé', 'Dans l’actif circulant', 'Au passif', 'Dans les capitaux propres'], 1, 'Les stocks sont destinés à être vendus ou consommés : actif circulant.'],
            ['Un emprunt bancaire de 120 000 euros figure…', ['À l’actif, en trésorerie', 'Au passif, dans les dettes', 'Au compte de résultat, en produits', 'Dans les capitaux propres'], 1, 'C’est une dette envers un tiers.'],
            ['Ventes 500 000, achats consommés 200 000, charges externes 80 000, salaires 120 000, amortissements 20 000. Quel est le résultat d’exploitation ?', ['60 000', '70 000', '80 000', '100 000'], 2, '500 000 − 200 000 − 80 000 − 120 000 − 20 000 = 80 000.'],
            ['Avec un résultat d’exploitation de 80 000, des charges financières de 10 000 et un impôt de 15 000, le résultat net est…', ['55 000', '65 000', '70 000', '95 000'], 0, '80 000 − 10 000 − 15 000 = 55 000.'],
            ['La dotation aux amortissements est…', ['Une dépense immédiate de trésorerie', 'Une charge calculée qui ne correspond pas à un décaissement immédiat', 'Un produit', 'Une dette'], 1, 'Elle répartit le coût d’un bien sur sa durée d’utilisation.'],
            ['Que fait un bénéfice sur les capitaux propres ?', ['Il les diminue', 'Il les augmente', 'Il n’a aucun effet', 'Il les convertit en dettes'], 1, 'Le résultat net s’ajoute aux capitaux propres.'],
            ['Le bilan décrit l’activité de l’entreprise sur toute la période.', ['Vrai', 'Faux'], 1, 'Le bilan est une photographie à une date ; le compte de résultat décrit l’activité sur la période.'],
            ['Une machine achetée 10 000 euros a été amortie de 4 000 euros. Sa valeur nette au bilan est…', ['4 000', '6 000', '10 000', '14 000'], 1, 'Valeur nette = valeur brute − amortissements cumulés = 6 000.'],
            ['Une entreprise bénéficiaire peut manquer de trésorerie, notamment parce que…', ['Ses clients paient tard', 'Son capital est trop élevé', 'Ses produits sont trop faibles', 'Ses charges sont nulles'], 0, 'Le résultat comptable ne se confond pas avec les liquidités disponibles.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les opérations courantes',
          axe: 'Gestion et comptabilité — 1re année',
          lecon: {
            titre: 'Achats, ventes, TVA, règlements, salaires, immobilisations',
            cours: `Les **opérations courantes** sont celles qui rythment la vie quotidienne de l’entreprise : acheter, vendre, payer, encaisser, rémunérer, investir. Chaque opération produit au moins une écriture au journal.

## La TVA
La **taxe sur la valeur ajoutée** est un impôt sur la consommation, collecté par l’entreprise pour le compte de l’État. Taux en métropole : **20 %** (normal), **10 %** et **5,5 %** (réduits), **2,1 %** (particulier). Pour l’entreprise assujettie :
- la **TVA collectée** (compte 44571) sur les ventes est une dette envers l’État ;
- la **TVA déductible** (compte 44566 sur biens et services, 44562 sur immobilisations) sur les achats est une créance ;
- la **TVA à décaisser** (compte 44551) = TVA collectée − TVA déductible.
La TVA n’est donc pas une charge pour l’entreprise : elle est supportée par le client final.
Passage du HT au TTC : TTC = HT × 1,20 au taux de 20 % ; HT = TTC / 1,20.

## Les achats et les ventes
**Vente de marchandises à crédit : 1 000 euros HT, TVA 20 %.**
| Compte | Débit | Crédit |
| 411 Clients | 1 200 | |
| 707 Ventes de marchandises | | 1 000 |
| 44571 TVA collectée | | 200 |

**Achat** (voir le chapitre précédent) : débit 607 et 44566, crédit 401.

## Les règlements
Quand le client paie par virement : débit **512 Banque**, crédit **411 Clients**. Quand l’entreprise règle un fournisseur : débit **401**, crédit **512**. Le paiement en espèces passe par le compte **530 Caisse**.

## Rabais, remises, ristournes et avoirs
Les **réductions commerciales** (rabais, remises, ristournes) diminuent le prix et sont accordées sur facture ou par **avoir** (document qui annule en tout ou en partie une facture). L’**escompte de règlement** est une réduction pour paiement anticipé, traité comme un produit ou une charge financière.

## Les salaires
Le salaire brut est une charge : débit **641 Rémunérations du personnel**. Les cotisations patronales sont une charge supplémentaire (compte 645). Les sommes dues sont créditées aux comptes de tiers : le net à payer aux salariés (421), les cotisations aux organismes sociaux (431). Le versement du salaire diminue la banque (crédit 512).

## Les immobilisations et l’amortissement
L’achat d’un bien durable est une **immobilisation** : par exemple débit **218 Autres immobilisations corporelles**, avec la TVA déductible sur immobilisations (44562), crédit **404 Fournisseurs d’immobilisations** ou banque. L’**amortissement linéaire** répartit le coût sur la durée d’utilisation :
annuité = valeur d’origine / durée d’utilisation.
La dotation de l’exercice est portée au débit de **681 Dotations aux amortissements** et au crédit du compte d’**amortissements** de la classe 28.

> TVA, achats et ventes forment le socle : tout est ensuite une question de comptes de tiers (4) et de comptes de gestion (6 et 7).

!> L’erreur classique : enregistrer la TVA déductible en charge. C’est une créance sur l’État qui vient s’imputer sur la TVA collectée.

## Cas pratique
*Situation.* Sur un mois, une entreprise a collecté 5 000 euros de TVA sur ses ventes et supporté 3 200 euros de TVA déductible sur ses achats.

*Calcul.* TVA à décaisser = 5 000 − 3 200 = **1 800 euros**, reversés à l’État.

*Amortissement.* Elle a acheté un véhicule 12 000 euros HT, amorti sur 5 ans en linéaire : annuité = 12 000 / 5 = **2 400 euros** par an (écriture : 681 au débit, le compte d’amortissement de la classe 28 au crédit).

*Vente.* Un client doit 600 euros TTC : le HT est 600 / 1,20 = **500 euros**, la TVA 100 euros.`,
          },
          questions: [
            ['Quel est le taux normal de la TVA en France métropolitaine ?', ['5,5 %', '10 %', '20 %', '25 %'], 2, 'Le taux normal est de 20 %.'],
            ['Quelle est la TVA à décaisser ?', ['TVA collectée moins TVA déductible', 'TVA déductible moins TVA collectée', 'La somme des deux', 'Le produit des deux'], 0, 'On reverse à l’État la différence quand la TVA collectée est supérieure.'],
            ['La TVA collectée est 5 000 euros et la TVA déductible 3 200. Que doit l’entreprise à l’État ?', ['1 800 euros', '3 200 euros', '5 000 euros', '8 200 euros'], 0, '5 000 − 3 200 = 1 800.'],
            ['Une vente de marchandises à crédit : 1 000 euros HT, TVA 20 %. Quel montant est débité au compte clients ?', ['1 000', '1 100', '1 200', '800'], 2, 'Le client doit le TTC : 1 000 + 200 = 1 200.'],
            ['Quel compte est crédité par une vente de marchandises ?', ['607', '707', '401', '641'], 1, 'Le compte 707 enregistre les produits de ventes de marchandises.'],
            ['Un client règle sa facture par virement. Quelle est l’écriture ?', ['Débit 512, crédit 411', 'Débit 411, crédit 512', 'Débit 607, crédit 512', 'Débit 401, crédit 411'], 0, 'La banque augmente (débit) et la créance sur le client s’éteint (crédit).'],
            ['Un prix TTC de 600 euros avec TVA à 20 %. Quel est le prix HT ?', ['480', '500', '520', '580'], 1, '600 / 1,20 = 500.'],
            ['Quel compte enregistre les rémunérations du personnel ?', ['641', '681', '707', '512'], 0, 'Le compte 641 est le compte de charges des rémunérations.'],
            ['Un véhicule acheté 12 000 euros HT est amorti en linéaire sur 5 ans. Quelle est l’annuité ?', ['1 200', '2 000', '2 400', '3 000'], 2, '12 000 / 5 = 2 400.'],
            ['Quel compte est débité par la dotation aux amortissements ?', ['681', '218', '512', '401'], 0, 'La dotation est une charge : compte 681.'],
            ['La TVA déductible sur les achats est une charge de l’entreprise.', ['Vrai', 'Faux'], 1, 'C’est une créance sur l’État qui s’impute sur la TVA collectée.'],
            ['Un avoir de fournisseur sert à…', ['Annuler tout ou partie d’une facture', 'Augmenter le prix', 'Régler une dette fiscale', 'Constater un amortissement'], 0, 'L’avoir est le document qui corrige à la baisse une facture déjà émise.'],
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
