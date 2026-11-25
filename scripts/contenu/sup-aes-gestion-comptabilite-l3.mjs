// GESTION ET COMPTABILITÉ — L3 AES (licence d’administration économique et sociale, 3e année).
// Matière `aes-gestion-comptabilite`, classe « L3 aes ». Les trois titres de chapitres sont la clé
// en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-gestion-comptabilite',
  nom: 'Gestion et comptabilité',

  titreMigration: 'GESTION ET COMPTABILITÉ L3 AES — CONTRÔLE DE GESTION, GESTION FINANCIÈRE, MANAGEMENT STRATÉGIQUE (3 chapitres)',

  motif: `Contenu de la matière aes-gestion-comptabilite de la licence AES,
troisième année (classe « L3 aes »).

Trois chapitres : le contrôle de gestion et les budgets ; la gestion financière ; le management
stratégique. Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le contrôle de gestion et les budgets',
          axe: 'Gestion et comptabilité — 3e année',
          lecon: {
            titre: 'Budgets, écarts, seuil de rentabilité et tableaux de bord',
            cours: `Le **contrôle de gestion** est le processus par lequel les dirigeants s’assurent que les ressources sont obtenues et utilisées avec efficacité et efficience pour atteindre les objectifs de l’organisation. Selon la typologie d’Anthony, il se situe entre la planification stratégique (long terme) et le contrôle opérationnel (court terme).

## La démarche budgétaire
Le **budget** est la traduction chiffrée du plan d’action à court terme. Les budgets s’enchaînent :
1. **budget des ventes** (point de départ, car la demande conditionne tout) ;
2. **budget de production**, puis budgets des approvisionnements et des charges de personnel ;
3. **budget des investissements** ;
4. **budget de trésorerie**, qui rassemble les encaissements et décaissements ;
5. **budgets de synthèse** : compte de résultat et bilan prévisionnels.

On distingue le budget **fixe** et le budget **flexible**, ajusté au niveau réel d’activité pour comparer à coût égal.

## Le calcul et l’analyse des écarts
Un **écart** est la différence entre le réel et le prévu. Par convention : pour un produit, un écart positif est **favorable** (F) ; pour une charge, un écart positif est **défavorable** (D). Pour le chiffre d’affaires :
| Écart | Formule |
| Sur **quantité** | (Quantité réelle − quantité prévue) × prix prévu |
| Sur **prix** | (Prix réel − prix prévu) × quantité réelle |
| **Total** | Somme des deux = CA réel − CA prévu |

La même décomposition s’applique aux coûts (écart sur quantité consommée, écart sur coût unitaire). L’analyse sert à identifier les causes puis à déclencher des actions correctives.

## Coûts variables et seuil de rentabilité
Dans le modèle coût-volume-profit, on distingue les charges **variables** (proportionnelles à l’activité) et les charges **fixes** (indépendantes sur la période).
- **Marge sur coût variable (MCV)** = chiffre d’affaires − charges variables ; **taux de MCV** = MCV / chiffre d’affaires.
- **Seuil de rentabilité (SR)** = charges fixes / taux de MCV : le chiffre d’affaires pour lequel le résultat est nul.
- **Point mort** = (SR / chiffre d’affaires annuel) × 12 mois : la date à laquelle le seuil est atteint.
- **Marge de sécurité** = chiffre d’affaires − seuil de rentabilité ; **indice de sécurité** = marge de sécurité / chiffre d’affaires.
- **Levier opérationnel** = MCV / résultat d’exploitation : il mesure la sensibilité du résultat à une variation du chiffre d’affaires. Plus les charges fixes sont élevées, plus il est fort.

## Les outils de pilotage
Le **tableau de bord** réunit quelques indicateurs clés, suivis régulièrement. Le **Balanced Scorecard** (Kaplan et Norton, 1992) équilibre quatre axes : **financier, clients, processus internes, apprentissage organisationnel**. Les **centres de responsabilité** (de coûts, de profit, d’investissement) délimitent ce dont chaque manager répond, et les **prix de cession internes** valorisent les échanges entre centres. La **méthode ABC** répartit les charges indirectes selon les activités et leurs inducteurs de coûts, plutôt que selon une unité d’œuvre unique.

> Retenir : budgéter, mesurer les écarts, agir ; le seuil de rentabilité se calcule avec le taux de marge sur coût variable.

!> L’erreur classique : diviser les charges fixes par la marge unitaire pour obtenir un chiffre d’affaires. Cette division donne des quantités ; pour une valeur, on divise par le taux de MCV.

## Cas pratique
*Situation.* Une entreprise vend un produit 50 euros, avec 30 euros de charges variables par unité et 40 000 euros de charges fixes par an. Elle prévoit un chiffre d’affaires de 150 000 euros.

*Analyse.* MCV unitaire : 50 − 30 = 20 euros ; taux de MCV : 20 / 50 = 40 %. Seuil de rentabilité : 40 000 / 0,40 = **100 000 euros**, soit 2 000 unités. Marge de sécurité : 150 000 − 100 000 = 50 000 euros (indice de sécurité de 33,3 %). Résultat prévu : 150 000 × 0,40 − 40 000 = **20 000 euros**. Point mort : 100 000 / 150 000 × 12 = 8 mois, atteint à la fin du huitième mois.

*Conclusion.* Le seuil est de 100 000 euros et le résultat prévu de 20 000 euros.`,
          },
          questions: [
            ['Dans la démarche budgétaire, quel budget sert en général de point de départ ?', ['Le budget de trésorerie', 'Le budget des ventes', 'Le bilan prévisionnel', 'Le budget des investissements'], 1, 'La demande conditionne la production, les achats et le reste du plan.'],
            ['Que regroupe le budget de trésorerie ?', ['Les encaissements et les décaissements prévus', 'Uniquement les ventes', 'Les amortissements', 'Les stocks physiques'], 0, 'Il synthétise les flux prévisionnels de trésorerie.'],
            ['Un écart sur chiffre d’affaires de +5 000 euros est…', ['Favorable', 'Défavorable', 'Nul', 'Impossible à interpréter'], 0, 'Pour un produit, un écart positif signifie que le réel dépasse le prévu : il est favorable.'],
            ['Budget : 1 000 unités à 50 euros. Réel : 1 100 unités à 48 euros. Quel est l’écart sur quantité ?', ['+5 000 euros', '+2 800 euros', '−2 200 euros', '+4 800 euros'], 0, '(1 100 − 1 000) × 50 = +5 000 euros, favorable.'],
            ['Avec les mêmes données, quel est l’écart sur prix ?', ['−2 200 euros', '+2 000 euros', '−2 000 euros', '+2 200 euros'], 0, '(48 − 50) × 1 100 = −2 200 euros, défavorable.'],
            ['Avec les mêmes données, quel est l’écart total sur chiffre d’affaires ?', ['+2 800 euros', '+7 200 euros', '+5 000 euros', '−2 200 euros'], 0, 'Réel 52 800 moins prévu 50 000 = +2 800, soit +5 000 − 2 200.'],
            ['Quelle est la formule du seuil de rentabilité en valeur ?', ['Charges fixes / taux de marge sur coût variable', 'Charges variables / charges fixes', 'Chiffre d’affaires − charges fixes', 'Marge / prix de vente'], 0, 'Le seuil de rentabilité est le chiffre d’affaires qui annule le résultat.'],
            ['Charges fixes de 60 000 euros, taux de MCV de 30 %. Quel est le seuil de rentabilité ?', ['18 000 euros', '90 000 euros', '200 000 euros', '300 000 euros'], 2, '60 000 / 0,30 = 200 000 euros.'],
            ['Chiffre d’affaires de 300 000 euros, seuil de rentabilité de 200 000 euros. Quelle est la marge de sécurité ?', ['100 000 euros', '200 000 euros', '500 000 euros', '33 euros'], 0, '300 000 − 200 000 = 100 000 euros.'],
            ['Que mesure le levier opérationnel ?', ['La sensibilité du résultat d’exploitation à une variation du chiffre d’affaires', 'Le niveau d’endettement', 'La rentabilité des capitaux propres', 'Le délai de paiement des clients'], 0, 'Il se calcule par MCV divisée par résultat d’exploitation.'],
            ['Quels sont les quatre axes du Balanced Scorecard ?', ['Financier, clients, processus internes, apprentissage organisationnel', 'Achats, ventes, stocks, paie', 'Produit, prix, place, promotion', 'Forces, faiblesses, opportunités, menaces'], 0, 'Le Balanced Scorecard de Kaplan et Norton équilibre ces quatre perspectives.'],
            ['Que fait la méthode ABC ?', ['Elle répartit les charges indirectes selon les activités et leurs inducteurs', 'Elle ignore les charges fixes', 'Elle remplace le bilan', 'Elle calcule la TVA'], 0, 'Les inducteurs de coûts relient les ressources consommées aux activités.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La gestion financière',
          axe: 'Gestion et comptabilité — 3e année',
          lecon: {
            titre: 'Équilibre financier, rentabilité, levier et choix d’investissement',
            cours: `La **gestion financière** étudie comment l’entreprise finance ses activités, assure sa solvabilité et choisit ses investissements. Elle s’appuie sur l’analyse du bilan, du compte de résultat et des flux de trésorerie.

## L’équilibre financier
Le **bilan fonctionnel** regroupe les postes par fonction. Trois grandeurs en découlent :
| Grandeur | Formule | Sens |
| **Fonds de roulement net global (FRNG)** | Ressources stables − emplois stables | Marge de sécurité financée à long terme |
| **Besoin en fonds de roulement (BFR)** | Actif circulant d’exploitation − dettes d’exploitation | Besoin de financement du cycle d’exploitation |
| **Trésorerie nette (TN)** | FRNG − BFR | Équilibre de court terme |

Une trésorerie nette positive signale une situation saine ; négative, elle impose des concours bancaires. Le BFR dépend des délais de stockage, de crédit client et de crédit fournisseur.

## Les soldes de gestion et la capacité d’autofinancement
Les **soldes intermédiaires de gestion** décomposent la formation du résultat : marge commerciale, production de l’exercice, valeur ajoutée, **excédent brut d’exploitation (EBE)**, résultat d’exploitation, résultat courant, résultat net. La **capacité d’autofinancement (CAF)** mesure les ressources dégagées par l’activité : en méthode additive, **CAF = résultat net + dotations aux amortissements et provisions − reprises + valeur nette comptable des éléments cédés − produits des cessions**.

## Rentabilité et effet de levier
- **Rentabilité économique** = résultat d’exploitation après impôt / capitaux investis (actif économique) : elle mesure l’efficacité de l’activité indépendamment du financement.
- **Rentabilité financière** = résultat net / capitaux propres (ROE) : elle mesure ce que gagnent les actionnaires.

L’**effet de levier** relie les deux : **Rf = Re + (Re − i) × D / CP**, où i est le coût de la dette (après impôt) et D / CP le ratio d’endettement. Si Re > i, l’endettement augmente la rentabilité financière ; si Re < i, l’effet de levier est négatif et le risque aussi s’accroît.

## Le choix d’investissement
Un investissement engage des capitaux aujourd’hui pour des flux futurs. Les critères sont :
- la **valeur actuelle nette (VAN)** : somme des flux actualisés moins la dépense initiale. On accepte si **VAN > 0** ;
- le **taux de rendement interne (TRI)** : taux d’actualisation qui annule la VAN, à comparer au coût du capital ;
- l’**indice de profitabilité** : valeur actuelle des flux divisée par l’investissement ;
- le **délai de récupération**, simple mais qui ignore les flux postérieurs et l’actualisation.

Le facteur d’actualisation du flux de l’année n est 1 / (1 + t) puissance n. Pour des flux constants sur 3 ans à 10 %, le cumul des facteurs est de 2,4869.

## Le coût du capital
Le **coût moyen pondéré du capital (CMPC)** est la moyenne du coût des capitaux propres (ke) et de la dette après impôt, pondérée par leur part dans le financement : **CMPC = E / (E + D) × ke + D / (E + D) × kd × (1 − taux d’IS)**. C’est le taux d’actualisation naturel des investissements de risque moyen.

> Retenir : on mesure l’équilibre par le FRNG, le BFR et la trésorerie nette, on juge l’investissement par la VAN, et l’endettement amplifie la rentabilité tant que Re dépasse i.

!> L’erreur classique : accepter un projet parce que son délai de récupération est court. Ce critère ignore la valeur du temps et les flux après la récupération.

## Cas pratique
*Situation.* Un projet exige 100 000 euros et rapportera 50 000 euros par an pendant trois ans. Le taux d’actualisation est de 10 %.

*Analyse.* Valeur actuelle des flux : 50 000 × 2,4869 = 124 345 euros. VAN : 124 345 − 100 000 = **24 345 euros**, positive. L’indice de profitabilité vaut 124 345 / 100 000 = 1,24. Le délai de récupération simple est de deux ans (50 000 × 2 = 100 000).

*Conclusion.* Le projet crée de la valeur : il faut l’accepter.`,
          },
          questions: [
            ['Quelle est la formule du fonds de roulement net global ?', ['Ressources stables − emplois stables', 'Actif circulant − dettes totales', 'Capitaux propres − dettes', 'Chiffre d’affaires − charges'], 0, 'Le FRNG mesure l’excédent des ressources stables sur les emplois stables.'],
            ['Que mesure le besoin en fonds de roulement ?', ['Le besoin de financement du cycle d’exploitation', 'Le total des dettes', 'Le résultat net', 'La capacité d’endettement'], 0, 'BFR = actif circulant d’exploitation − dettes d’exploitation.'],
            ['FRNG de 80 000 euros et BFR de 50 000 euros. Quelle est la trésorerie nette ?', ['130 000 euros', '30 000 euros', '−30 000 euros', '4 000 euros'], 1, 'Trésorerie nette = FRNG − BFR = 30 000 euros.'],
            ['FRNG de 40 000 euros et BFR de 55 000 euros. Que dire de la trésorerie ?', ['Elle est positive', 'Elle est négative de 15 000 euros', 'Elle est nulle', 'Elle est de 95 000 euros'], 1, '40 000 − 55 000 = −15 000 euros : l’entreprise a besoin de concours bancaires.'],
            ['Que signifie l’abréviation EBE ?', ['Excédent brut d’exploitation', 'Écart budgétaire exceptionnel', 'Équilibre bancaire équilibré', 'Évaluation des biens d’entreprise'], 0, 'L’EBE est un solde intermédiaire de gestion avant amortissements.'],
            ['Quelle est la formule de la rentabilité financière ?', ['Résultat net / capitaux propres', 'Résultat d’exploitation / actif', 'EBE / chiffre d’affaires', 'Dettes / capitaux propres'], 0, 'C’est le ROE, mesure de la rentabilité pour les actionnaires.'],
            ['Re = 10 %, i = 4 % et D / CP = 1. Quelle est la rentabilité financière (formule du levier, hors fiscalité détaillée) ?', ['16 %', '14 %', '6 %', '10 %'], 0, 'Rf = 10 % + (10 % − 4 %) × 1 = 16 %.'],
            ['Quand l’effet de levier de l’endettement est-il positif ?', ['Quand la rentabilité économique dépasse le coût de la dette', 'Quand la dette est nulle', 'Quand le taux d’intérêt dépasse la rentabilité économique', 'Quand les capitaux propres sont négatifs'], 0, 'Si Re > i, chaque euro emprunté rapporte plus qu’il ne coûte.'],
            ['Quel est le critère d’acceptation d’un projet selon la VAN ?', ['VAN supérieure à zéro', 'VAN égale à l’investissement', 'VAN inférieure à zéro', 'VAN indépendante du taux'], 0, 'Une VAN positive signifie que le projet crée de la valeur au taux retenu.'],
            ['Que représente le taux de rendement interne ?', ['Le taux d’actualisation qui annule la VAN', 'Le taux de l’inflation', 'Le taux d’impôt', 'Le coût de la dette'], 0, 'On le compare au coût du capital pour décider.'],
            ['Quel inconvénient présente le délai de récupération ?', ['Il ignore les flux postérieurs à la récupération et l’actualisation', 'Il est impossible à calculer', 'Il exige un taux d’actualisation', 'Il ne s’applique qu’aux associations'], 0, 'C’est un critère simple mais insuffisant pour juger la rentabilité.'],
            ['Que pondère le CMPC ?', ['Le coût des capitaux propres et le coût de la dette après impôt', 'Le prix de vente et le coût de production', 'Les stocks et les créances', 'Les salaires et les cotisations'], 0, 'La pondération se fait selon la part de chaque source de financement.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le management stratégique',
          axe: 'Gestion et comptabilité — 3e année',
          lecon: {
            titre: 'Diagnostic, choix stratégiques et mise en œuvre',
            cours: `Le **management stratégique** vise à définir les choix de long terme d’une organisation : dans quels domaines d’activité elle se positionne, comment elle y gagne un avantage durable et comment elle organise ses ressources pour y parvenir. On distingue le **diagnostic**, le **choix** et la **mise en œuvre**.

## Le diagnostic externe
- L’analyse **PESTEL** examine l’environnement général : facteurs **politiques, économiques, socioculturels, technologiques, écologiques, légaux**.
- Le modèle des **cinq forces de Porter** (1979) évalue l’intensité concurrentielle d’un secteur :
  1. la **menace des nouveaux entrants** ;
  2. la **menace des produits de substitution** ;
  3. le **pouvoir de négociation des clients** ;
  4. le **pouvoir de négociation des fournisseurs** ;
  5. l’**intensité de la rivalité** entre concurrents existants.

Plus ces forces sont fortes, moins le secteur est rentable.

## Le diagnostic interne
La **chaîne de valeur** (Porter, 1985) décompose l’activité en **activités principales** (logistique interne, production, logistique externe, marketing et vente, services) et **activités de soutien** (infrastructure, ressources humaines, technologie, achats). Elle identifie les sources de marge. L’approche par les **ressources** (resource-based view) soutient que l’avantage concurrentiel vient de ressources **de valeur, rares, difficilement imitables et non substituables** (grille VRIN de Barney). La synthèse du diagnostic s’exprime dans la matrice **SWOT** (forces et faiblesses internes, opportunités et menaces externes).

## Les choix stratégiques
**Les stratégies génériques de Porter** :
| Stratégie | Principe |
| **Domination par les coûts** | Être le producteur au coût le plus bas du secteur |
| **Différenciation** | Offrir un produit perçu comme unique, à un prix supérieur |
| **Focalisation** | Cibler un segment étroit, par les coûts ou la différenciation |

**La matrice BCG** classe les domaines d’activité stratégiques selon le taux de croissance du marché et la part de marché relative :
| | Part relative élevée | Part relative faible |
| **Marché en forte croissance** | **Vedettes** : investir | **Dilemmes** (points d’interrogation) : choisir |
| **Marché en faible croissance** | **Vaches à lait** : générer du cash | **Poids morts** : abandonner ou réformer |

**La matrice d’Ansoff** présente quatre voies de croissance : **pénétration** (produits actuels, marchés actuels), **développement de marché** (produits actuels, nouveaux marchés), **développement de produit** (nouveaux produits, marchés actuels), **diversification** (nouveaux produits, nouveaux marchés).

Les modes de croissance sont **interne** (investissement), **externe** (fusion-acquisition) ou par **alliances** (partenariat, joint-venture).

## La mise en œuvre
La stratégie suppose une **structure** adaptée. Mintzberg distingue notamment la **structure simple**, la **bureaucratie mécaniste**, la **bureaucratie professionnelle**, la **structure divisionnalisée** et l’**adhocratie**. Le suivi passe par des indicateurs (tableau de bord, Balanced Scorecard) et par l’ajustement permanent : la stratégie délibérée rencontre des stratégies émergentes.

> Retenir : diagnostiquer l’environnement et les ressources, choisir une voie de croissance et un avantage concurrentiel, puis organiser et piloter la mise en œuvre.

!> L’erreur classique : confondre menace et faiblesse dans une analyse SWOT. Les menaces et les opportunités viennent de l’extérieur ; les forces et les faiblesses de l’intérieur.

## Cas pratique
*Situation.* Une entreprise de boissons commercialise trois produits : une eau gazeuse très vendue sur un marché stable, une boisson énergisante en croissance où elle est petite, et un soda de marque ancienne en déclin, peu vendu.

*Analyse.* L’eau gazeuse est une **vache à lait** : forte part, faible croissance, elle finance les autres activités. La boisson énergisante est un **dilemme** : marché porteur, part faible ; l’entreprise doit décider d’investir ou d’abandonner. Le soda est un **poids mort** : à désinvestir ou à réformer.

*Conclusion.* Il faut utiliser les liquidités de l’eau gazeuse pour soutenir (ou non) la boisson énergisante et se désengager du soda.`,
          },
          questions: [
            ['Que signifie le sigle PESTEL ?', ['Politique, économique, socioculturel, technologique, écologique, légal', 'Produit, entreprise, stock, trésorerie, emploi, levier', 'Prix, élasticité, segment, tarif, étude, lancement', 'Plan, étude, suivi, test, évaluation, livraison'], 0, 'PESTEL analyse l’environnement général de l’entreprise.'],
            ['Combien de forces compte le modèle de Porter de 1979 ?', ['Trois', 'Quatre', 'Cinq', 'Sept'], 2, 'Nouveaux entrants, substituts, clients, fournisseurs et rivalité entre concurrents.'],
            ['Laquelle de ces forces ne fait pas partie du modèle de Porter ?', ['La menace des produits de substitution', 'Le pouvoir de négociation des fournisseurs', 'Le niveau d’inflation', 'La menace des nouveaux entrants'], 2, 'L’inflation relève de l’environnement macroéconomique (PESTEL), non des cinq forces.'],
            ['Que décompose la chaîne de valeur de Porter ?', ['L’activité en activités principales et activités de soutien', 'Le bilan en actif et passif', 'Le marché en segments', 'Les effectifs par âge'], 0, 'Elle identifie où se crée la valeur et la marge.'],
            ['Que signifient les lettres VRIN dans la resource-based view ?', ['Valeur, rareté, imitation difficile, non-substituabilité', 'Vente, revenu, investissement, niveau', 'Volume, rendement, indice, norme', 'Valeur, risque, inflation, nécessité'], 0, 'Ces quatre caractéristiques rendent une ressource source d’avantage durable.'],
            ['Dans une analyse SWOT, une nouvelle réglementation défavorable à l’entreprise est…', ['Une faiblesse', 'Une menace', 'Une force', 'Une opportunité'], 1, 'Elle vient de l’extérieur et peut nuire à l’entreprise : c’est une menace.'],
            ['Quelle est la stratégie qui consiste à devenir le producteur au coût le plus bas ?', ['La domination par les coûts', 'La différenciation', 'La diversification', 'L’externalisation'], 0, 'C’est l’une des trois stratégies génériques de Porter.'],
            ['Dans la matrice BCG, un produit à forte part de marché relative sur un marché en faible croissance est…', ['Une vedette', 'Une vache à lait', 'Un dilemme', 'Un poids mort'], 1, 'Il génère de la trésorerie sans exiger de gros investissements.'],
            ['Dans la matrice BCG, un produit à faible part sur un marché en forte croissance est…', ['Un dilemme', 'Une vache à lait', 'Un poids mort', 'Une vedette'], 0, 'Le choix entre investir et abandonner se pose.'],
            ['Dans la matrice d’Ansoff, quelle stratégie vend des produits actuels sur de nouveaux marchés ?', ['La pénétration', 'Le développement de marché', 'Le développement de produit', 'La diversification'], 1, 'Produits actuels et nouveaux marchés : développement de marché.'],
            ['Une société rachète un concurrent pour croître. De quel mode de croissance s’agit-il ?', ['Croissance interne', 'Croissance externe', 'Alliance sans capital', 'Désinvestissement'], 1, 'La fusion-acquisition est une croissance externe.'],
            ['Quelle structure Mintzberg associe-t-il à une entreprise organisée en divisions par produits ou marchés ?', ['La structure divisionnalisée', 'La structure simple', 'L’adhocratie', 'La bureaucratie professionnelle'], 0, 'Chaque division fonctionne avec une certaine autonomie sous un siège central.'],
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
