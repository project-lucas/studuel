// ÉCONOMIE ET GESTION DE L’ENTREPRISE — L1 LEA (licence LEA anglais-espagnol, 1re année).
// Matière `lea-economie-entreprise`, classe « L1 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-economie-entreprise',
  nom: 'Économie et gestion de l’entreprise',

  titreMigration: 'ÉCONOMIE ET GESTION DE L’ENTREPRISE L1 LEA — MÉCANISMES ÉCONOMIQUES, ENTREPRISE ET ENVIRONNEMENT, COMPTABILITÉ (3 chapitres)',

  motif: `Contenu de la matière lea-economie-entreprise de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Trois chapitres : les grands mécanismes économiques ; l’entreprise et son environnement ;
l’initiation à la comptabilité. Chaque chapitre : une leçon rédigée au niveau L1, terminée par
un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les grands mécanismes économiques',
          axe: 'Économie et gestion de l’entreprise — 1re année',
          lecon: {
            titre: 'Rareté, marché, prix, croissance : les notions de base de l’économiste',
            cours: `L’**économie** étudie la manière dont les individus, les entreprises et les États utilisent des **ressources rares** pour satisfaire des besoins illimités. La **rareté** impose des **choix**, et tout choix a un **coût d’opportunité** : ce à quoi l’on renonce en choisissant autre chose.

## Les agents économiques et le circuit
On distingue cinq grandes catégories d’**agents économiques** : les **ménages** (consomment, travaillent, épargnent), les **entreprises** (produisent des biens et services), les **administrations publiques** (État, collectivités, sécurité sociale), les **institutions financières** (banques, assurances) et le **reste du monde**. Le **circuit économique** décrit les flux entre eux : les ménages fournissent du travail et reçoivent des revenus ; ils les dépensent en consommation ; les entreprises produisent et investissent.

## Le marché, l’offre et la demande
Sur un **marché**, la **demande** (quantité que les acheteurs souhaitent acquérir) est généralement **décroissante** avec le prix, et l’**offre** (quantité que les producteurs veulent vendre) **croissante**. Le **prix d’équilibre** est celui pour lequel offre et demande sont égales.

*Exemple chiffré.* Demande : Qd = 100 − 2p ; offre : Qs = 20 + 2p. À l’équilibre, Qd = Qs, donc 100 − 2p = 20 + 2p, soit 80 = 4p et **p = 20**. La quantité échangée est Q = 100 − 40 = **60**. Si la demande augmente (Qd = 120 − 2p), l’équilibre devient 120 − 2p = 20 + 2p, d’où p = 25 et Q = 70 : le prix et la quantité augmentent.

## L’élasticité-prix de la demande
L’**élasticité-prix** mesure la sensibilité de la demande aux variations de prix :
**e = variation relative de la quantité demandée ÷ variation relative du prix.**
*Exemple.* Le prix augmente de 10 %, la quantité demandée baisse de 20 % : e = −20 / 10 = **−2**. On retient la valeur absolue : |e| = 2 > 1, la demande est **élastique** (très sensible au prix). Si |e| < 1, elle est **inélastique** (le pain, l’essence à court terme). Une entreprise dont la demande est élastique perd en chiffre d’affaires si elle augmente son prix.

## Les grandeurs macroéconomiques
| Notion | Définition | Exemple |
| **PIB** | Valeur de la production de biens et services d’un pays sur une période, mesurée en valeur ajoutée | PIB nominal et PIB réel |
| **Croissance** | Variation du PIB **en volume** (réel), d’une période à l’autre | +2 % par an |
| **Inflation** | Hausse générale et durable des prix, mesurée par l’indice des prix à la consommation (IPC) | IPC 100 devenu 102,5 : +2,5 % |
| **Chômage** | Selon le BIT : personne sans emploi, disponible et qui cherche activement un emploi | Taux de chômage |

Pour passer du **PIB nominal** (aux prix courants) au **PIB réel** (à prix constants), on corrige de l’inflation : si le PIB nominal augmente de 10 % et que les prix montent de 4 %, la croissance réelle est d’environ 1,10 / 1,04 − 1, soit **5,8 %**.

## L’intervention de l’État
L’État intervient pour corriger les **défaillances du marché** (pollution, monopoles), redistribuer (impôts, prestations) et stabiliser la conjoncture : la **politique budgétaire** (dépenses et impôts) et la **politique monétaire** (taux d’intérêt, menée par la banque centrale, par exemple la **BCE** pour la zone euro).

## Cas pratique
*Situation.* Le marché de la baguette a pour demande Qd = 1 000 − 400p et pour offre Qs = 200 + 400p (quantités en centaines).

*Résolution.* À l’équilibre : 1 000 − 400p = 200 + 400p, donc 800 = 800p et **p = 1 euro**. La quantité d’équilibre est Q = 1 000 − 400 = **600** (centaines). Si le prix était fixé à 0,70 euro, la demande serait 1 000 − 280 = 720 et l’offre 200 + 280 = 480 : il y aurait une **pénurie** de 240.

*Conclusion.* Un prix inférieur à l’équilibre crée une pénurie, un prix supérieur crée un excédent : le marché tend, en concurrence, à revenir à son équilibre.`,
          },
          questions: [
            ['Qu’est-ce que le coût d’opportunité ?', ['Le prix d’achat d’un bien', 'Ce à quoi l’on renonce en faisant un choix', 'Le coût de production', 'Le montant des impôts'], 1, 'Choisir une option, c’est renoncer à la meilleure alternative.'],
            ['Si Qd = 100 − 2p et Qs = 20 + 2p, quel est le prix d’équilibre ?', ['10', '20', '30', '40'], 1, '100 − 2p = 20 + 2p donne 4p = 80, donc p = 20.'],
            ['Avec ces mêmes fonctions, quelle est la quantité d’équilibre ?', ['40', '50', '60', '80'], 2, 'Q = 100 − 2 × 20 = 60.'],
            ['Que se passe-t-il, toutes choses égales, quand la demande augmente ?', ['Le prix d’équilibre baisse', 'Le prix et la quantité d’équilibre augmentent', 'Le prix reste fixe', 'L’offre disparaît'], 1, 'La courbe de demande se déplace vers la droite : prix et quantité montent.'],
            ['Le prix augmente de 10 % et la quantité demandée baisse de 20 %. Quelle est l’élasticité-prix ?', ['−0,5', '−1', '−2', '−10'], 2, 'e = −20 / 10 = −2 : demande élastique.'],
            ['Une demande est inélastique lorsque la valeur absolue de l’élasticité est…', ['supérieure à 1', 'égale à 2', 'inférieure à 1', 'négative'], 2, 'Si |e| < 1, la demande réagit peu aux variations de prix.'],
            ['Que mesure le PIB ?', ['La dette de l’État', 'La valeur de la production d’un pays sur une période', 'Le nombre de chômeurs', 'Le niveau des prix'], 1, 'Le PIB mesure la production de richesses d’un pays (valeur ajoutée).'],
            ['Si l’IPC passe de 100 à 102,5, le taux d’inflation est de…', ['1,025 %', '2,5 %', '25 %', '102,5 %'], 1, '(102,5 − 100) / 100 = 2,5 %.'],
            ['Un taux de chômage selon le BIT concerne une personne sans emploi, disponible et qui cherche un emploi.', ['Vrai', 'Faux'], 0, 'C’est la définition du chômage au sens du BIT.'],
            ['Quel organisme conduit la politique monétaire de la zone euro ?', ['Le Parlement européen', 'La Banque centrale européenne', 'Le FMI', 'La Commission européenne'], 1, 'La BCE fixe les taux directeurs de la zone euro.'],
            ['Un prix fixé en dessous du prix d’équilibre provoque…', ['un excédent', 'une pénurie', 'aucun effet', 'la disparition de la demande'], 1, 'À un prix trop bas, la demande dépasse l’offre.'],
            ['Si le PIB nominal augmente de 10 % et l’inflation de 4 %, la croissance réelle est d’environ…', ['14 %', '4 %', '5,8 %', '0 %'], 2, 'On déflate : 1,10 / 1,04 − 1 ≈ 5,8 %, et non 10 − 4 = 6 points exactement.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’entreprise et son environnement',
          axe: 'Économie et gestion de l’entreprise — 1re année',
          lecon: {
            titre: 'Qu’est-ce qu’une entreprise ? Formes, fonctions et analyse de l’environnement',
            cours: `Une **entreprise** est une organisation économique, juridiquement autonome, qui **combine des facteurs de production** (travail, capital) pour produire des biens ou des services destinés à la vente, avec l’objectif de dégager un **profit**. Elle doit aussi tenir compte d’objectifs sociaux et environnementaux.

## Les secteurs d’activité
| Secteur | Activités | Exemples |
| Primaire | Extraction et production de ressources naturelles | Agriculture, pêche, mines |
| Secondaire | Transformation des matières premières | Industrie, construction |
| Tertiaire | Services | Commerce, banque, transport, éducation |

Dans les économies développées, le **secteur tertiaire** emploie la grande majorité des actifs.

## La taille des entreprises
On classe les entreprises selon leur **effectif**, leur chiffre d’affaires et leur bilan : **microentreprises** (moins de 10 salariés), **PME** (petites et moyennes entreprises, moins de 250 salariés), **ETI** (entreprises de taille intermédiaire, moins de 5 000 salariés) et **grandes entreprises**.

## Les formes juridiques
| Forme | Associés | Responsabilité | Remarque |
| Entreprise individuelle | 1 | Biens personnels protégés depuis 2022 (séparation des patrimoines) | Création simple |
| **SARL** | 2 à 100 (1 si EURL) | Limitée aux apports | Capital librement fixé, 1 euro minimum |
| **SA** | 2 au moins (7 si cotée) | Limitée aux apports | Capital minimum de 37 000 euros |
| **SAS** | 1 ou plus | Limitée aux apports | Grande liberté statutaire |

La **responsabilité limitée** protège le patrimoine personnel des associés : ils ne risquent que leurs apports.

## Les grandes fonctions
La fonction **production** (fabriquer), **commerciale** (vendre et communiquer), **financière** (trouver et gérer l’argent), **ressources humaines** (recruter, former, rémunérer), **recherche et développement** (innover), **logistique** (acheminer, stocker). Elles sont coordonnées par la **direction**.

## La valeur ajoutée
La **valeur ajoutée** (VA) est la richesse créée par l’entreprise : **production − consommations intermédiaires**.
*Exemple.* Une entreprise réalise 500 000 euros de chiffre d’affaires et achète pour 200 000 euros de matières et services extérieurs : VA = 500 000 − 200 000 = **300 000 euros**. La VA sert à rémunérer le personnel, l’État (impôts), les prêteurs et les associés.

## L’environnement de l’entreprise
- **Micro-environnement** : clients, fournisseurs, concurrents, distributeurs.
- **Macro-environnement** : analyse **PESTEL** : facteurs **P**olitiques, **E**conomiques, **S**ociaux, **T**echnologiques, **E**nvironnementaux, **L**égaux.
- **Parties prenantes** : toute personne ou groupe concerné par l’activité (salariés, clients, actionnaires, riverains, État).

## Le diagnostic stratégique : la matrice SWOT
La matrice **SWOT** (Strengths, Weaknesses, Opportunities, Threats) croise le diagnostic **interne** (forces, faiblesses) et **externe** (opportunités, menaces) :
- *Forces* : savoir-faire, marque réputée, emplacement ;
- *Faiblesses* : dépendance à un client, trésorerie fragile ;
- *Opportunités* : croissance du marché, évolution de la réglementation favorable ;
- *Menaces* : nouveaux concurrents, hausse du coût des matières premières.

## Cas pratique
*Situation.* Une boulangerie artisanale employant 8 salariés envisage d’ouvrir une seconde boutique.

*Analyse.* Taille : **microentreprise** (moins de 10 salariés), secteur **tertiaire/secondaire** selon la part de fabrication. Forces : qualité reconnue, clientèle fidèle. Faiblesses : trésorerie limitée, dépendance à un seul fournisseur de farine. Opportunités : quartier en développement, demande de produits locaux. Menaces : concurrence des supermarchés, hausse du prix de l’énergie.

*Décision.* Le diagnostic conduit à tester d’abord un projet limité (un point de vente mobile) avant de s’engager, pour limiter le risque financier. Si la boutique réalise 300 000 euros de ventes pour 120 000 euros d’achats extérieurs, sa VA est de 180 000 euros.`,
          },
          questions: [
            ['À quel secteur appartient une banque ?', ['Primaire', 'Secondaire', 'Tertiaire', 'Aucun'], 2, 'Les services, dont la banque, forment le secteur tertiaire.'],
            ['Quel est l’effectif maximal d’une PME ?', ['10 salariés', '50 salariés', '250 salariés', '5 000 salariés'], 2, 'Une PME compte moins de 250 salariés.'],
            ['Quel est le capital minimal d’une SA ?', ['1 euro', '1 500 euros', '37 000 euros', '100 000 euros'], 2, 'Le capital minimum d’une société anonyme est de 37 000 euros.'],
            ['Dans une SARL, la responsabilité des associés est…', ['Illimitée', 'Limitée à leurs apports', 'Nulle pour toujours', 'Celle de l’État'], 1, 'La responsabilité est limitée aux apports.'],
            ['Que représente la valeur ajoutée ?', ['Le chiffre d’affaires', 'La production moins les consommations intermédiaires', 'Les bénéfices après impôt', 'La trésorerie'], 1, 'VA = production − consommations intermédiaires.'],
            ['Une entreprise a un chiffre d’affaires de 500 000 euros et 200 000 euros de consommations intermédiaires. Sa VA est…', ['200 000 euros', '300 000 euros', '500 000 euros', '700 000 euros'], 1, '500 000 − 200 000 = 300 000 euros.'],
            ['Que signifie le « P » de PESTEL ?', ['Production', 'Politique', 'Prix', 'Profit'], 1, 'Politique, Économique, Social, Technologique, Environnemental, Légal.'],
            ['Dans une matrice SWOT, les opportunités et menaces sont…', ['Internes', 'Externes', 'Juridiques', 'Comptables'], 1, 'Les opportunités et les menaces viennent de l’environnement.'],
            ['Une faiblesse dans un SWOT relève du diagnostic interne.', ['Vrai', 'Faux'], 0, 'Forces et faiblesses concernent l’entreprise elle-même.'],
            ['Un nouveau concurrent qui s’installe est classé comme…', ['Une force', 'Une menace', 'Une faiblesse', 'Une opportunité'], 1, 'C’est un facteur externe défavorable.'],
            ['Que désigne une partie prenante ?', ['Un actionnaire uniquement', 'Toute personne ou groupe concerné par l’activité de l’entreprise', 'Un concurrent', 'Un fournisseur seulement'], 1, 'Les parties prenantes incluent salariés, clients, riverains, État…'],
            ['Pourquoi choisit-on souvent une société à responsabilité limitée ?', ['Pour payer moins d’impôts à coup sûr', 'Pour protéger le patrimoine personnel des associés', 'Pour ne tenir aucune comptabilité', 'Pour ne pas avoir de statuts'], 1, 'La responsabilité limitée aux apports protège le patrimoine personnel.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’initiation à la comptabilité',
          axe: 'Économie et gestion de l’entreprise — 1re année',
          lecon: {
            titre: 'Bilan, compte de résultat, partie double : lire et écrire les comptes',
            cours: `La **comptabilité** enregistre les opérations d’une entreprise pour en donner une image fidèle à ses dirigeants, ses associés, ses banquiers et l’administration fiscale. En France, elle suit le **Plan comptable général** (PCG). Les deux principaux documents de synthèse sont le **bilan** et le **compte de résultat**.

## Le bilan : une photographie du patrimoine
Le **bilan** décrit, à une date donnée, ce que l’entreprise **possède** (actif) et ce qu’elle **doit** (passif).
| Actif (emplois) | Passif (ressources) |
| **Immobilisations** : terrains, machines, brevets | **Capitaux propres** : capital, réserves, résultat |
| **Stocks** | **Dettes financières** : emprunts |
| **Créances** : clients | **Dettes d’exploitation** : fournisseurs, État |
| **Trésorerie** : banque, caisse | |

L’égalité fondamentale est **actif = passif**. Si l’actif vaut 100 000 euros et les dettes 40 000, les capitaux propres valent 60 000 euros.

## Le compte de résultat : un film de l’activité
Il retrace sur une **période** (souvent l’année) les **produits** (ce que l’entreprise gagne) et les **charges** (ce qu’elle dépense) : **résultat = produits − charges**. Avec 80 000 euros de produits et 65 000 euros de charges, le résultat est **bénéfice de 15 000 euros**. Si les charges dépassent les produits, c’est une **perte**.

## Le plan comptable : les sept classes
| Classe | Contenu | Exemples |
| 1 | Capitaux | Capital, réserves, emprunts |
| 2 | Immobilisations | Matériel, brevets |
| 3 | Stocks | Marchandises, matières |
| 4 | Comptes de tiers | Clients, fournisseurs, TVA |
| 5 | Comptes financiers | Banque, caisse |
| 6 | Charges | Achats, salaires |
| 7 | Produits | Ventes, produits financiers |

## La partie double
Chaque opération est enregistrée **deux fois** : une fois au **débit** d’un compte, une fois au **crédit** d’un autre, pour des montants égaux. Total des débits = total des crédits.

*Exemple.* L’entreprise achète à crédit 1 000 euros HT de marchandises, avec 20 % de TVA (200 euros). Écriture :
- **Débit** compte 607 *Achats de marchandises* : 1 000
- **Débit** compte 44566 *TVA déductible* : 200
- **Crédit** compte 401 *Fournisseurs* : 1 200

## La TVA
La **taxe sur la valeur ajoutée** est supportée par le consommateur final. L’entreprise reverse à l’État la **TVA collectée** sur ses ventes, diminuée de la **TVA déductible** sur ses achats. Avec 600 euros collectés et 200 euros déductibles, elle verse 400 euros.

## L’amortissement
Une immobilisation perd de la valeur avec le temps : on l’**amortit**. En amortissement **linéaire**, la dotation annuelle est égale à la valeur d’origine divisée par la durée d’utilisation. *Machine de 12 000 euros amortie sur 5 ans* : 12 000 / 5 = **2 400 euros par an** de charge.

## Cas pratique
*Situation.* Une jeune société débute avec 50 000 euros de capital versés en banque. Elle achète du matériel pour 12 000 euros (payé par chèque) et des marchandises pour 6 000 euros HT, TVA 20 %, à crédit (la TVA sur le matériel est laissée de côté pour simplifier).

*Bilan après ces opérations (TVA incluse sur la dette fournisseur).*
- Actif : matériel 12 000, stock 6 000, TVA déductible (créance sur l’État) 1 200, banque 50 000 − 12 000 = 38 000. Total : **57 200**.
- Passif : capital 50 000, dette fournisseur 7 200. Total : **57 200**.

*Contrôle.* Actif = passif : la comptabilité en partie double est équilibrée.`,
          },
          questions: [
            ['Quelle égalité vérifie le bilan ?', ['Actif = passif', 'Produits = charges', 'Actif = capitaux propres', 'Débit = TVA'], 0, 'L’actif (emplois) est financé par le passif (ressources).'],
            ['L’actif de 100 000 euros et les dettes de 40 000 euros donnent des capitaux propres de…', ['40 000 euros', '60 000 euros', '100 000 euros', '140 000 euros'], 1, 'Capitaux propres = actif − dettes = 60 000.'],
            ['Que décrit le compte de résultat ?', ['Le patrimoine à une date donnée', 'Les produits et charges d’une période', 'Les dettes uniquement', 'Les stocks'], 1, 'Il retrace l’activité et le résultat de l’exercice.'],
            ['Avec 80 000 euros de produits et 65 000 euros de charges, le résultat est…', ['un bénéfice de 15 000 euros', 'une perte de 15 000 euros', 'un bénéfice de 145 000 euros', 'nul'], 0, 'Produits − charges = 15 000.'],
            ['À quelle classe du PCG appartiennent les comptes de charges ?', ['Classe 2', 'Classe 4', 'Classe 6', 'Classe 7'], 2, 'Les charges sont en classe 6, les produits en classe 7.'],
            ['Dans l’écriture d’achat de marchandises à crédit, le compte fournisseurs est…', ['débité de 1 200', 'crédité de 1 200', 'crédité de 1 000', 'débité de 1 000'], 1, 'La dette envers le fournisseur (401) est créditée du montant TTC.'],
            ['Que signifie « partie double » ?', ['Chaque opération est enregistrée au débit et au crédit pour le même montant', 'Chaque compte est tenu en deux exemplaires', 'La comptabilité est tenue par deux personnes', 'Les opérations sont comptées deux fois'], 0, 'Total des débits = total des crédits.'],
            ['Une société collecte 600 euros de TVA et en déduit 200 euros. Elle verse à l’État…', ['200 euros', '400 euros', '600 euros', '800 euros'], 1, 'TVA à payer = collectée − déductible = 400.'],
            ['Une machine de 12 000 euros amortie linéairement sur 5 ans coûte en dotation annuelle…', ['1 200 euros', '2 400 euros', '3 000 euros', '12 000 euros'], 1, '12 000 / 5 = 2 400 euros.'],
            ['Le stock de marchandises figure à l’actif du bilan.', ['Vrai', 'Faux'], 0, 'Les stocks appartiennent à l’actif circulant.'],
            ['Que représentent les capitaux propres ?', ['Les dettes envers les banques', 'Les ressources apportées ou accumulées par les associés', 'Les créances clients', 'Les charges de l’exercice'], 1, 'Capital, réserves et résultat appartiennent aux associés.'],
            ['Dans le cas pratique, quel est le montant de la banque après l’achat du matériel ?', ['50 000 euros', '38 000 euros', '44 000 euros', '12 000 euros'], 1, '50 000 − 12 000 = 38 000 euros.'],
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
