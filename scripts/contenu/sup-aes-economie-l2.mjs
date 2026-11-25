// ÉCONOMIE GÉNÉRALE — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-economie`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-economie',
  nom: 'Économie générale',

  titreMigration: 'ÉCONOMIE GÉNÉRALE L2 AES — MARCHÉ DU TRAVAIL, POLITIQUES ÉCONOMIQUES, ÉCONOMIE INTERNATIONALE (3 chapitres)',

  motif: `Contenu de la matière aes-economie de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : le marché du travail et le chômage ; les politiques économiques ; l’économie
internationale. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le marché du travail et le chômage',
          axe: 'Économie générale — 2e année',
          lecon: {
            titre: 'Offre, demande de travail et chômage : mesures et théories',
            cours: `Le **marché du travail** met en relation l’**offre de travail** (les actifs qui proposent leur travail) et la **demande de travail** (les entreprises qui recrutent). Le prix en est le **salaire**.

## Les grandeurs à maîtriser
La **population active** regroupe les actifs occupés (ayant un emploi) et les chômeurs. Les inactifs (étudiants, retraités, personnes au foyer) en sont exclus.
| Indicateur | Formule |
| **Taux d’activité** | Population active ÷ population en âge de travailler × 100 |
| **Taux d’emploi** | Actifs occupés ÷ population en âge de travailler × 100 |
| **Taux de chômage** | Chômeurs ÷ population active × 100 |

Selon le **Bureau international du travail (BIT)**, un chômeur est une personne de 15 ans ou plus qui est **sans emploi**, **disponible** pour travailler dans les deux semaines, et qui a **cherché activement** un emploi dans le mois précédent (ou en a trouvé un qui commence dans les trois mois). Ce critère diffère de l’inscription à **France Travail** (ex-Pôle emploi), dont la catégorie A est une donnée administrative.

## Les formes de chômage
- **Frictionnel** : temps nécessaire à la rencontre entre offres et demandes d’emploi.
- **Structurel** : inadéquation durable entre qualifications offertes et demandées, rigidités.
- **Conjoncturel** (ou keynésien) : insuffisance de la demande globale en période de ralentissement.
- **Classique** : salaire réel trop élevé par rapport à la productivité.

## Les grandes théories
| Approche | Idée centrale |
| **Néoclassique** | Le marché s’équilibre par le salaire ; le chômage est volontaire ou dû aux rigidités (salaire minimum, indemnisation) |
| **Keynésienne** | Le niveau d’emploi dépend de la **demande effective** ; le chômage involontaire est possible, il faut soutenir la demande |
| **Salaires d’efficience** | Une entreprise peut payer au-dessus du salaire d’équilibre pour motiver et fidéliser |
| **Insiders-outsiders** | Les salariés en place protègent leurs emplois au détriment des chômeurs |
| **Segmentation** | Marché dual : emplois stables et protégés d’un côté, emplois précaires (CDD, intérim) de l’autre |

La **courbe de Phillips** (1958) décrit à l’origine une relation inverse entre le taux de chômage et la croissance des salaires. Elle a été reformulée en lien avec l’inflation et a conduit à la notion de **taux de chômage naturel** (ou NAIRU : taux de chômage qui n’accélère pas l’inflation).

## Les politiques de l’emploi
- **Passives** : indemnisation du chômage, préretraites ; elles traitent les conséquences.
- **Actives** : formation, aides à l’embauche, accompagnement ; elles agissent sur l’offre et la demande de travail.
- Le **salaire minimum** (SMIC en France depuis 1970) garantit un revenu plancher ; sa hausse soutient le pouvoir d’achat, mais peut, selon l’approche néoclassique, freiner l’embauche des moins qualifiés, un débat qui reste ouvert.
- La loi pour le plein emploi du 18 décembre 2023 a créé le réseau **France Travail** à compter du 1er janvier 2024.

> Retenir : le taux de chômage au sens du BIT se calcule sur la population active, jamais sur la population totale.

!> L’erreur classique : confondre taux de chômage et taux d’emploi. Le premier a pour dénominateur la population active, le second la population en âge de travailler.

## Cas pratique
*Situation.* Un pays compte 40 millions de personnes de 15 à 64 ans, dont 27,6 millions occupent un emploi et 2,4 millions sont au chômage au sens du BIT.

*Analyse.*
- Population active = 27,6 + 2,4 = 30 millions.
- Taux d’activité = 30 ÷ 40 × 100 = 75 %.
- Taux d’emploi = 27,6 ÷ 40 × 100 = 69 %.
- Taux de chômage = 2,4 ÷ 30 × 100 = 8 %.

*Conclusion.* Le taux de chômage (8 %) est supérieur au poids des chômeurs dans la population totale ; seul le calcul sur la population active est correct.`,
          },
          questions: [
            ['Que regroupe la population active ?', ['Les actifs occupés et les chômeurs', 'Les actifs occupés et les retraités', 'Tous les habitants du pays', 'Les chômeurs et les étudiants'], 0, 'La population active est composée des actifs occupés et des chômeurs.'],
            ['Un pays compte 30 millions d’actifs dont 2,4 millions de chômeurs. Quel est le taux de chômage ?', ['6 %', '8 %', '9 %', '12 %'], 1, '2,4 ÷ 30 × 100 = 8 %.'],
            ['Un pays compte 40 millions de personnes en âge de travailler et 27,6 millions d’actifs occupés. Quel est le taux d’emploi ?', ['60 %', '69 %', '75 %', '80 %'], 1, '27,6 ÷ 40 × 100 = 69 %.'],
            ['Quelle condition n’est PAS exigée d’un chômeur au sens du BIT ?', ['Être sans emploi', 'Être disponible dans les deux semaines', 'Être inscrit à France Travail', 'Avoir cherché activement un emploi'], 2, 'L’inscription administrative ne fait pas partie des critères du BIT.'],
            ['Le chômage lié au temps nécessaire pour qu’un demandeur d’emploi trouve une offre adaptée est…', ['Structurel', 'Frictionnel', 'Conjoncturel', 'Volontaire'], 1, 'Le chômage frictionnel résulte des délais de mise en relation sur le marché.'],
            ['Pour Keynes, le niveau de l’emploi dépend avant tout…', ['Du salaire nominal', 'De la demande effective', 'Du prix de l’énergie', 'Des taux de change'], 1, 'Quand la demande effective est insuffisante, le chômage involontaire peut durer.'],
            ['La courbe de Phillips décrit à l’origine…', ['Une relation inverse entre chômage et croissance des salaires', 'Une relation entre taux de change et inflation', 'La répartition des revenus', 'La courbe de l’offre de monnaie'], 0, 'Phillips a observé en 1958 un lien inverse entre chômage et variation des salaires.'],
            ['Le NAIRU est…', ['Le taux de chômage qui n’accélère pas l’inflation', 'Le taux d’activité maximal', 'Le salaire minimum légal', 'Le taux de chômage des jeunes'], 0, 'C’est le taux de chômage compatible avec une inflation stable.'],
            ['Dans la théorie des insiders-outsiders, les insiders sont…', ['Les chômeurs de longue durée', 'Les salariés en place qui protègent leur emploi', 'Les employeurs étrangers', 'Les actionnaires'], 1, 'Les salariés en place disposent d’un pouvoir de négociation au détriment des demandeurs d’emploi.'],
            ['Une aide à l’embauche d’un jeune sans qualification est une politique de l’emploi…', ['Passive', 'Active', 'Monétaire', 'Fiscale uniquement'], 1, 'Les politiques actives visent à créer ou faciliter l’accès à l’emploi.'],
            ['Un étudiant qui ne cherche pas d’emploi est comptabilisé comme…', ['Chômeur', 'Actif occupé', 'Inactif', 'Sous-employé'], 2, 'Sans emploi et sans recherche active, il est inactif au sens du BIT.'],
            ['Le chômage conjoncturel s’explique principalement par…', ['L’insuffisance de la demande globale pendant un ralentissement', 'L’inadéquation durable des qualifications', 'Le délai de recherche d’un emploi', 'Le choix de ne pas travailler'], 0, 'En période de ralentissement, la baisse de la demande réduit la production et l’emploi.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les politiques économiques',
          axe: 'Économie générale — 2e année',
          lecon: {
            titre: 'Politique budgétaire, politique monétaire et carré magique',
            cours: `Une **politique économique** est l’ensemble des actions des pouvoirs publics pour atteindre des objectifs macroéconomiques. Nicholas Kaldor les résume dans le **carré magique** : la **croissance**, le **plein emploi**, la **stabilité des prix** et l’**équilibre extérieur**. Ces objectifs sont en partie contradictoires : de là le choix d’un **policy mix**, c’est-à-dire d’une combinaison de politiques.

## La politique budgétaire
Elle utilise les **dépenses** et les **recettes** de l’État (impôts, déficit).
- **Relance** : hausse des dépenses publiques ou baisse des impôts pour soutenir la demande.
- **Rigueur** (ou austérité) : baisse des dépenses ou hausse des impôts pour réduire le déficit.
Les **stabilisateurs automatiques** (impôt progressif, prestations chômage) amortissent les chocs sans décision nouvelle.

### Le multiplicateur keynésien
Dans un modèle simple sans impôt ni échanges extérieurs, une dépense supplémentaire initiale se multiplie par :

k = 1 ÷ (1 − c), où c est la **propension marginale à consommer**.

Avec c = 0,8, k = 1 ÷ 0,2 = 5 : une dépense supplémentaire de 1 milliard d’euros accroît le revenu de 5 milliards. Dans la réalité, l’épargne, l’impôt et les importations réduisent le multiplicateur.

Limites de la relance : l’**effet d’éviction** (le financement du déficit par emprunt peut faire monter les taux et décourager l’investissement privé), l’endettement et les fuites par les importations.

## La politique monétaire
Elle agit sur la quantité de monnaie et le coût du crédit. Dans la **zone euro**, elle est conduite par la **Banque centrale européenne** (BCE), dont l’objectif principal est la **stabilité des prix**, avec une cible d’inflation de **2 % à moyen terme**. Ses instruments :
| Instrument | Effet attendu |
| **Taux directeurs** | Leur hausse renchérit le crédit et freine la demande ; leur baisse l’encourage |
| **Opérations d’open market** | Achat ou vente de titres pour fournir ou retirer de la liquidité |
| **Réserves obligatoires** | Part des dépôts que les banques doivent détenir en réserve |
| **Politiques non conventionnelles** | Rachats massifs de titres lorsque les taux sont très bas |

## Les règles européennes
Le traité de **Maastricht** (1992) a posé des critères de convergence, repris par le **Pacte de stabilité et de croissance** : un **déficit public** limité à **3 % du PIB** et une **dette publique** limitée à **60 % du PIB**. Les États de la zone euro ne conduisent plus de politique monétaire nationale : la politique budgétaire reste leur principal levier.

## La politique de l’offre
Elle cherche à améliorer la compétitivité et la capacité de production : allègement des charges des entreprises, flexibilité du marché du travail, formation, concurrence, innovation. Elle s’oppose, dans l’esprit, à la politique de la demande d’inspiration keynésienne, mais les deux sont souvent combinées.

> Retenir : la politique monétaire (taux) est conduite par la BCE pour la zone euro, la politique budgétaire par chaque État, dans le cadre des règles européennes.

!> L’erreur classique : croire que la relance budgétaire n’a que des avantages. Elle peut creuser le déficit, alimenter les importations et provoquer un effet d’éviction.

## Cas pratique
*Situation.* Un État décide d’investir 10 milliards d’euros supplémentaires dans la rénovation des écoles. La propension marginale à consommer est de 0,75. L’économie est supposée fermée et sans impôt.

*Analyse.* k = 1 ÷ (1 − 0,75) = 1 ÷ 0,25 = 4. L’augmentation du revenu national est égale à 10 × 4 = 40 milliards d’euros. En pratique, le gain réel serait inférieur : une partie du revenu supplémentaire est épargnée ou dépensée en produits importés.

*Conclusion.* Plus la propension à consommer est élevée, plus le multiplicateur est fort ; mais les fuites réduisent son effet.`,
          },
          questions: [
            ['Quels sont les quatre objectifs du carré magique de Kaldor ?', ['Croissance, plein emploi, stabilité des prix, équilibre extérieur', 'Croissance, profit, dette, impôt', 'Salaire, prix, change, taux', 'Inflation, déficit, dette, commerce'], 0, 'Le carré magique résume les objectifs de la politique économique.'],
            ['Quelle est la formule du multiplicateur keynésien simple ?', ['k = 1 ÷ (1 − c)', 'k = 1 ÷ c', 'k = c ÷ (1 − c)', 'k = 1 − c'], 0, 'Le multiplicateur est l’inverse de la propension marginale à épargner : 1 ÷ (1 − c).'],
            ['Avec une propension marginale à consommer de 0,8, quel est le multiplicateur ?', ['1,25', '4', '5', '8'], 2, 'k = 1 ÷ (1 − 0,8) = 1 ÷ 0,2 = 5.'],
            ['Avec c = 0,75 et une dépense publique supplémentaire de 10 milliards d’euros, de combien le revenu augmente-t-il dans le modèle simple ?', ['20 milliards', '30 milliards', '40 milliards', '75 milliards'], 2, 'k = 4, donc 10 × 4 = 40 milliards d’euros.'],
            ['L’effet d’éviction désigne…', ['La baisse de l’investissement privé provoquée par un financement public coûteux', 'L’expulsion d’un locataire', 'La fermeture d’une frontière', 'La baisse de l’épargne des ménages uniquement'], 0, 'L’emprunt public peut faire monter les taux d’intérêt et décourager l’investissement privé.'],
            ['Quelle institution conduit la politique monétaire de la zone euro ?', ['La Commission européenne', 'La Banque centrale européenne', 'Le Parlement européen', 'Chaque banque nationale seule'], 1, 'La BCE définit et met en œuvre la politique monétaire de la zone euro.'],
            ['Quel est l’objectif principal de la BCE ?', ['Le plein emploi', 'La stabilité des prix', 'L’équilibre du budget de chaque État', 'La croissance à tout prix'], 1, 'Le traité fixe comme objectif principal le maintien de la stabilité des prix.'],
            ['Une hausse des taux directeurs a pour effet attendu…', ['De freiner le crédit et la demande', 'D’augmenter les salaires', 'De baisser la dette publique immédiatement', 'De stimuler l’investissement'], 0, 'Le crédit devient plus cher : la demande de crédit et l’inflation ralentissent.'],
            ['Quel plafond de déficit public le Pacte de stabilité et de croissance retient-il ?', ['1 % du PIB', '3 % du PIB', '6 % du PIB', '10 % du PIB'], 1, 'Le déficit public ne doit pas dépasser 3 % du PIB.'],
            ['Quel plafond de dette publique ce pacte retient-il ?', ['30 % du PIB', '60 % du PIB', '100 % du PIB', '120 % du PIB'], 1, 'La dette publique de référence est de 60 % du PIB.'],
            ['Un impôt progressif sur le revenu est un exemple de…', ['Stabilisateur automatique', 'Politique monétaire', 'Politique de change', 'Mesure protectionniste'], 0, 'Il amortit les chocs sans nouvelle décision : l’impôt baisse quand les revenus baissent.'],
            ['Une politique de l’offre vise notamment à…', ['Améliorer la compétitivité et la capacité de production', 'Soutenir la demande par des subventions uniquement', 'Fixer les prix par décret', 'Augmenter les droits de douane'], 0, 'Elle agit sur les coûts, l’innovation, la flexibilité et la concurrence.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’économie internationale',
          axe: 'Économie générale — 2e année',
          lecon: {
            titre: 'Commerce international, balance des paiements et taux de change',
            cours: `L’**économie internationale** étudie les échanges de biens, de services et de capitaux entre pays, ainsi que les monnaies qui les rendent possibles.

## Les théories du commerce international
| Théorie | Auteur | Idée |
| **Avantage absolu** | Adam Smith (1776) | Chaque pays se spécialise dans ce qu’il produit à moindre coût absolu |
| **Avantages comparatifs** | David Ricardo (1817) | Un pays gagne à se spécialiser dans la production où son désavantage est le plus faible, même s’il est moins efficace partout |
| **Dotations factorielles** (HOS) | Heckscher, Ohlin, Samuelson | Un pays exporte les biens qui utilisent intensivement le facteur dont il est abondamment doté |
| **Commerce intra-branche** | Krugman | Les économies d’échelle et la différenciation des produits expliquent l’échange de biens similaires entre pays comparables |

### Exemple de Ricardo (heures de travail par unité)
| | Drap | Vin |
| Angleterre | 100 | 120 |
| Portugal | 90 | 80 |

Le Portugal est plus efficace pour les deux biens (avantage absolu), mais le **coût d’opportunité** diffère :
- une unité de vin coûte 80 ÷ 90 = 0,89 drap au Portugal, contre 120 ÷ 100 = 1,2 drap en Angleterre : le Portugal se spécialise dans le vin ;
- une unité de drap coûte 100 ÷ 120 = 0,83 vin en Angleterre, contre 90 ÷ 80 = 1,125 vin au Portugal : l’Angleterre se spécialise dans le drap.

Les deux pays gagnent à échanger.

## Libre-échange et protectionnisme
Le **libre-échange** favorise la spécialisation, la concurrence et la baisse des prix. Le **protectionnisme** protège les producteurs nationaux (droits de douane, quotas, normes) : argument de l’industrie naissante, défense de l’emploi, mais risque de représailles et de hausse des prix. L’**Organisation mondiale du commerce** (OMC), créée en 1995 pour succéder au GATT de 1947, organise les négociations et règle les différends commerciaux.

## La balance des paiements
Elle enregistre toutes les transactions d’un pays avec le reste du monde :
- le **compte des transactions courantes** : biens, services, revenus primaires et secondaires ;
- le **compte de capital** ;
- le **compte financier** : investissements directs, de portefeuille, autres investissements.

Le **taux de couverture** est égal à (exportations ÷ importations) × 100.

## Le taux de change
C’est le prix d’une monnaie exprimé dans une autre.
- Avec un **change flottant**, le prix se forme sur le marché : une monnaie s’**apprécie** ou se **déprécie**.
- Avec un **change fixe**, la parité est fixée : on parle de **dévaluation** (baisse) ou de **réévaluation** (hausse) décidées par les autorités.

Une dépréciation de la monnaie rend les exportations moins chères en devises et les importations plus chères : elle favorise la balance commerciale si la **condition de Marshall-Lerner** est vérifiée (la somme des élasticités-prix des exportations et des importations est supérieure à 1). À court terme, la balance peut d’abord se dégrader : c’est l’effet de **courbe en J**.

Le système de **Bretton Woods** (1944) reposait sur des changes fixes autour du dollar ; il s’est effondré au début des années 1970. L’**euro** est monnaie unique depuis 1999 (pièces et billets depuis 2002).

> Retenir : un pays gagne à l’échange en se spécialisant selon ses avantages comparatifs, et non selon ses avantages absolus.

!> L’erreur classique : croire qu’un pays plus efficace pour tout n’a rien à gagner au commerce. Ricardo montre le contraire : seul compte le coût d’opportunité.

## Cas pratique
*Situation.* Un pays exporte 450 milliards d’euros de biens et en importe 500 milliards. Sa monnaie se déprécie de 10 % face au dollar.

*Analyse.* Taux de couverture = 450 ÷ 500 × 100 = 90 % : le solde commercial est déficitaire de 50 milliards. La dépréciation rend les exportations plus compétitives en dollars et les importations plus chères ; si la condition de Marshall-Lerner est remplie, le déficit se réduira après un ajustement de court terme (courbe en J).

*Conclusion.* Une dépréciation peut améliorer le solde commercial, mais pas immédiatement.`,
          },
          questions: [
            ['Qui a formulé la théorie des avantages comparatifs en 1817 ?', ['Adam Smith', 'David Ricardo', 'John Maynard Keynes', 'Paul Krugman'], 1, 'Ricardo a démontré que la spécialisation selon l’avantage comparatif profite à tous les pays.'],
            ['Selon Ricardo, un pays moins efficace dans tous les domaines…', ['A intérêt à ne rien échanger', 'Peut tout de même gagner à l’échange en se spécialisant', 'Doit fermer ses frontières', 'Doit importer tous les biens'], 1, 'Seul compte le coût d’opportunité, pas l’efficacité absolue.'],
            ['Dans l’exemple de Ricardo, où le vin est-il relativement le moins coûteux à produire ?', ['En Angleterre', 'Au Portugal', 'Aux deux endroits de la même façon', 'Nulle part'], 1, 'Une unité de vin coûte 0,89 drap au Portugal, contre 1,2 en Angleterre.'],
            ['La théorie HOS explique le commerce par…', ['Les différences de dotations en facteurs de production', 'La publicité', 'Les droits de douane', 'La langue'], 0, 'Chaque pays exporte les biens intensifs en facteur abondant.'],
            ['Quel auteur explique le commerce intra-branche par les économies d’échelle et la différenciation ?', ['Ricardo', 'Heckscher', 'Krugman', 'Smith'], 2, 'Krugman a renouvelé la théorie du commerce international avec les rendements croissants.'],
            ['L’OMC a été créée en…', ['1944', '1947', '1995', '2008'], 2, 'L’OMC a succédé au GATT en 1995.'],
            ['Le taux de couverture se calcule par…', ['Importations ÷ exportations × 100', 'Exportations ÷ importations × 100', 'Exportations − importations', 'Exportations + importations'], 1, 'Un taux inférieur à 100 % traduit un déficit commercial.'],
            ['Un pays exporte 450 milliards et importe 500 milliards. Quel est son taux de couverture ?', ['80 %', '90 %', '111 %', '50 %'], 1, '450 ÷ 500 × 100 = 90 %.'],
            ['Quel compte de la balance des paiements retrace les échanges de biens et de services ?', ['Le compte financier', 'Le compte des transactions courantes', 'Le compte de capital', 'Le compte d’épargne'], 1, 'Le compte des transactions courantes comprend biens, services et revenus.'],
            ['Dans un régime de change flottant, une hausse du prix d’une monnaie s’appelle…', ['Une réévaluation', 'Une appréciation', 'Une dévaluation', 'Une dépréciation'], 1, 'Réévaluation et dévaluation concernent les changes fixes ; appréciation et dépréciation, les changes flottants.'],
            ['Une dépréciation de la monnaie nationale rend en principe…', ['Les exportations plus chères en devises', 'Les importations plus chères en monnaie nationale', 'Les importations moins chères', 'Les exportations impossibles'], 1, 'Les produits étrangers coûtent davantage de monnaie nationale.'],
            ['L’effet de courbe en J signifie que…', ['Le solde commercial peut d’abord se dégrader avant de s’améliorer après une dépréciation', 'Le taux de change suit une courbe stable', 'Les exportations baissent toujours', 'Le PIB suit une courbe en J'], 0, 'À court terme, les volumes s’ajustent lentement : l’effet prix domine d’abord.'],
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
