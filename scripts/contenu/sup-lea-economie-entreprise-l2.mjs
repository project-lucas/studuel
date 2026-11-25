// ÉCONOMIE ET GESTION DE L’ENTREPRISE — L2 LEA (licence LEA anglais-espagnol, 2e année).
// Matière `lea-economie-entreprise`, classe « L2 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-economie-entreprise',
  nom: 'Économie et gestion de l’entreprise',

  titreMigration: 'ÉCONOMIE ET GESTION DE L’ENTREPRISE L2 LEA — MACROÉCONOMIE OUVERTE, ANALYSE FINANCIÈRE, MANAGEMENT (3 chapitres)',

  motif: `Contenu de la matière lea-economie-entreprise de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Trois chapitres : la macroéconomie ouverte ; l’analyse financière ; le management des organisations.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La macroéconomie ouverte',
          axe: 'Économie et gestion de l’entreprise — 2e année',
          lecon: {
            titre: 'Balance des paiements, taux de change et compétitivité',
            cours: `Une économie **ouverte** échange des biens, des services et des capitaux avec le reste du monde. La **macroéconomie ouverte** étudie ces échanges et leurs effets sur la croissance, l’emploi et l’inflation. Les outils clés sont la balance des paiements et le taux de change.

## La balance des paiements
Elle enregistre toutes les opérations entre résidents et non-résidents d’un pays sur une période.
| Compte | Contenu |
| **Compte des transactions courantes** | échanges de biens (balance commerciale) et de services, revenus primaires (salaires, dividendes, intérêts), revenus secondaires (transferts) |
| **Compte de capital** | transferts en capital, petites opérations d’actifs non financiers |
| **Compte financier** | investissements directs, investissements de portefeuille, autres investissements, avoirs de réserve |
En principe, la balance est équilibrée par construction : un déficit courant est financé par un excédent du compte financier, c’est-à-dire par des entrées de capitaux ou un endettement extérieur.
**Balance commerciale** = exportations de biens moins importations de biens. Le **taux de couverture** = exportations divisées par importations, multiplié par cent. Exemple : exportations de 120 et importations de 150 donnent un solde de moins 30 et un taux de couverture de 80 %.

## Le taux de change
C’est le prix d’une monnaie en unités d’une autre. Si 1 euro vaut 1,10 dollar, un produit vendu 100 euros coûte 110 dollars à l’étranger.
- **Appréciation / dépréciation** : hausse ou baisse d’une monnaie dans un régime de change **flottant**.
- **Réévaluation / dévaluation** : décision officielle dans un régime de change **fixe**.
- Une **dépréciation** rend les exportations moins chères pour l’étranger et les importations plus chères : elle améliore la compétitivité-prix mais augmente les prix des produits importés (inflation importée).
- Le **taux de change réel** tient compte des écarts de prix entre pays. Il mesure la compétitivité : un taux réel élevé pénalise les exportations.
Selon la **condition de Marshall-Lerner**, une dépréciation améliore la balance commerciale si la hausse des volumes exportés compense le renchérissement des importations. À court terme, l’effet peut être inverse, c’est la **courbe en J**.

## Les régimes de change et le trilemme
| Régime | Exemple |
| change fixe | caisse d’émission, dollarisation, ancien système de parités |
| change flottant | dollar, yen, livre sterling |
| union monétaire | zone euro |
Le **triangle d’incompatibilité** (ou trilemme de Mundell) énonce qu’un pays ne peut avoir en même temps : un **taux de change fixe**, la **libre circulation des capitaux** et une **politique monétaire autonome**. Il doit renoncer à l’un des trois.

## Économie ouverte et politique économique
- Le **multiplicateur keynésien** est plus faible en économie ouverte : une partie du revenu supplémentaire s’échappe en **importations** (fuite).
- Une politique de relance budgétaire peut creuser le déficit extérieur.
- La **parité des pouvoirs d’achat** (PPA) compare les niveaux de vie en corrigeant des différences de prix.
- Les institutions : **FMI** (stabilité monétaire), **OMC** (règles commerciales), **banques centrales**.

## Cas pratique
*Consigne.* La monnaie d’un pays se déprécie de 10 %. Une entreprise exporte des machines à 1 000 euros pièce et importe des composants. Analyser les conséquences.

*Corrigé commenté.* Les clients étrangers paient moins cher dans leur monnaie : la demande de machines peut augmenter, ce qui améliore la compétitivité-prix. En revanche, le prix en euros des composants importés augmente, ce qui pèse sur les coûts. L’effet net dépend de la **part des importations dans les coûts** et de l’**élasticité** de la demande. À court terme, la valeur des importations peut croître avant que les volumes exportés ne réagissent : c’est la courbe en J.

*Bilan.* Retenir la structure de la balance des paiements, l’effet d’une variation du taux de change sur les prix et la compétitivité, et le trilemme de Mundell.`,
          },
          questions: [
            ['Quel compte de la balance des paiements enregistre les échanges de biens et de services ?', ['Le compte des transactions courantes', 'Le compte financier', 'Le compte de capital', 'Le compte de résultat'], 0, 'Les biens et services figurent au compte des transactions courantes.'],
            ['Exportations de 120 et importations de 150 : le taux de couverture est de…', ['125 %', '80 %', '30 %', '120 %'], 1, '120 divisé par 150, multiplié par cent, donne 80 %.'],
            ['Une dépréciation de la monnaie nationale…', ['renchérit les exportations', 'rend les exportations moins chères pour l’étranger', 'supprime l’inflation', 'rend la monnaie plus forte'], 1, 'Les produits nationaux deviennent moins chers en monnaie étrangère.'],
            ['Que désigne une dévaluation ?', ['Une baisse officielle de la parité dans un régime de change fixe', 'Une baisse due au marché en change flottant', 'Une hausse de la monnaie', 'Un contrôle des prix'], 0, 'La dévaluation est une décision officielle ; la dépréciation vient du marché.'],
            ['Que dit le trilemme de Mundell ?', ['Change fixe, libre circulation des capitaux et politique monétaire autonome sont incompatibles ensemble', 'Le change doit toujours être fixe', 'La monnaie doit être dollarisée', 'Les déficits sont impossibles'], 0, 'Un pays doit renoncer à l’un des trois éléments.'],
            ['Pourquoi le multiplicateur est-il plus faible en économie ouverte ?', ['Une partie du revenu se perd en importations', 'Les prix baissent', 'Les impôts disparaissent', 'La monnaie est fixe'], 0, 'Les importations constituent une fuite hors du circuit national.'],
            ['Que représente la courbe en J ?', ['Une dégradation initiale puis une amélioration de la balance commerciale après une dépréciation', 'La croissance de la population', 'L’évolution des taux d’intérêt', 'Le cycle du crédit'], 0, 'À court terme les volumes réagissent lentement alors que les importations coûtent plus cher.'],
            ['Si 1 euro vaut 1,10 dollar, un produit à 100 euros coûte…', ['90 dollars', '100 dollars', '110 dollars', '120 dollars'], 2, '100 multiplié par 1,10 donne 110 dollars.'],
            ['Le compte financier enregistre notamment…', ['les investissements directs et de portefeuille', 'les salaires versés en France', 'les droits de douane', 'les impôts sur les sociétés'], 0, 'Il retrace les mouvements de capitaux.'],
            ['Un déficit courant est financé par…', ['des entrées de capitaux ou un endettement extérieur', 'une hausse automatique des exportations', 'la création de monnaie obligatoire', 'une baisse des importations'], 0, 'La balance des paiements est équilibrée : le déficit courant est compensé au compte financier.'],
            ['La PPA sert à…', ['comparer les niveaux de vie en corrigeant les différences de prix', 'fixer les taux d’intérêt', 'calculer les impôts', 'mesurer la dette publique'], 0, 'La parité des pouvoirs d’achat compare ce que l’on peut acheter dans chaque pays.'],
            ['Une monnaie flotte quand…', ['son cours est fixé par l’offre et la demande', 'l’État fixe sa valeur', 'elle est liée à l’or', 'elle est abolie'], 0, 'Dans un régime flottant, le marché détermine le taux de change.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’analyse financière',
          axe: 'Économie et gestion de l’entreprise — 2e année',
          lecon: {
            titre: 'Lire un bilan et un compte de résultat : SIG, équilibre financier, ratios',
            cours: `L’**analyse financière** permet d’évaluer la santé d’une entreprise à partir de ses documents comptables : le **bilan** (photographie du patrimoine à une date) et le **compte de résultat** (flux de produits et de charges sur l’exercice). Elle répond à trois questions : l’entreprise est-elle **rentable**, **solvable**, **équilibrée** ?

## Les soldes intermédiaires de gestion (SIG)
Les SIG décomposent le résultat étape par étape.
| Solde | Calcul |
| Marge commerciale | ventes de marchandises moins coût d’achat des marchandises vendues |
| Valeur ajoutée | production et marge commerciale moins consommations en provenance des tiers |
| **Excédent brut d’exploitation (EBE)** | valeur ajoutée + subventions d’exploitation moins impôts et taxes moins charges de personnel |
| Résultat d’exploitation | EBE + autres produits moins autres charges, moins dotations aux amortissements |
| Résultat net | résultat courant et exceptionnel, moins impôt sur les bénéfices |
L’EBE mesure la performance économique avant amortissements, frais financiers et impôt.
La **capacité d’autofinancement (CAF)** est le flux de trésorerie potentiel généré par l’activité : en simplifiant, résultat net plus dotations aux amortissements.

## L’équilibre financier du bilan
- **Fonds de roulement net global (FRNG)** = ressources stables (capitaux propres + dettes financières à long terme) moins emplois stables (immobilisations). Un FRNG positif signifie que les ressources stables financent tout l’actif immobilisé, avec un surplus.
- **Besoin en fonds de roulement (BFR)** = stocks + créances clients moins dettes fournisseurs et autres dettes d’exploitation. Il représente le besoin de financement du cycle d’exploitation.
- **Trésorerie nette (TN)** = FRNG moins BFR.
*Exemple chiffré.* Capitaux propres : 400 ; dettes financières à long terme : 200 ; immobilisations : 500. FRNG = 600 moins 500 = 100. Stocks : 60 ; créances : 100 ; dettes fournisseurs : 100. BFR = 60 + 100 moins 100 = 60. Trésorerie nette = 100 moins 60 = 40.

## Les ratios
| Ratio | Calcul | Interprétation |
| Autonomie financière | capitaux propres divisés par total du passif | indépendance vis-à-vis des créanciers |
| Liquidité générale | actif circulant divisé par dettes à court terme | capacité à payer les dettes à court terme, au moins 1 |
| Rentabilité financière | résultat net divisé par capitaux propres | rendement pour l’actionnaire |
| Rentabilité économique | résultat d’exploitation divisé par capitaux investis | performance de l’outil économique |
| Taux de marge | EBE divisé par chiffre d’affaires | marge brute d’exploitation |
Le **levier financier** : si la rentabilité économique est supérieure au coût de la dette, l’endettement augmente la rentabilité financière ; sinon il la dégrade.

## Les limites
Les ratios n’ont de sens que comparés à ceux des années précédentes et du secteur. Un bilan est une image à une date et peut être embellie ; l’analyse financière doit être complétée par une étude stratégique.

## Cas pratique
*Consigne.* Une entreprise a un chiffre d’affaires de 1 000, un résultat net de 50 et des capitaux propres de 400. Son actif circulant est de 260 et ses dettes à court terme de 200. Calculer la rentabilité financière, la liquidité générale et la marge nette (résultat net divisé par chiffre d’affaires), puis commenter.

*Corrigé commenté.* Rentabilité financière : 50 divisé par 400 = 12,5 %. Liquidité générale : 260 divisé par 200 = 1,3, donc supérieure à 1 : l’entreprise couvre ses dettes à court terme. Marge nette : 50 divisé par 1 000 = 5 %. Commentaire : l’entreprise est rentable et solvable à court terme. Une comparaison avec le secteur serait nécessaire pour juger de la performance.

*Bilan.* Savoir lire un SIG, calculer FRNG, BFR et trésorerie, et interpréter quelques ratios en les comparant.`,
          },
          questions: [
            ['Que mesure le bilan ?', ['Le patrimoine de l’entreprise à une date donnée', 'Les flux de l’année', 'Les impôts à payer', 'Le nombre de salariés'], 0, 'Le bilan est une photographie du patrimoine à une date.'],
            ['Quel document retrace les produits et les charges de l’exercice ?', ['Le compte de résultat', 'Le bilan', 'Le grand livre uniquement', 'Le registre du personnel'], 0, 'Le compte de résultat décrit l’activité sur un exercice.'],
            ['Comment se calcule le FRNG ?', ['Ressources stables moins emplois stables', 'Stocks plus créances', 'Actif moins passif', 'Dettes moins créances'], 0, 'FRNG = capitaux propres + dettes financières durables moins immobilisations.'],
            ['Avec 400 de capitaux propres, 200 de dettes financières à long terme et 500 d’immobilisations, le FRNG est de…', ['100', '500', '600', '300'], 0, '600 moins 500 donne 100.'],
            ['Avec un FRNG de 100 et un BFR de 60, la trésorerie nette est de…', ['160', '40', '60', '100'], 1, 'TN = FRNG moins BFR = 40.'],
            ['Quel solde mesure la performance économique avant amortissements, frais financiers et impôts ?', ['L’EBE', 'Le résultat net', 'La CAF', 'La marge commerciale'], 0, 'L’excédent brut d’exploitation mesure la performance de l’exploitation.'],
            ['Qu’indique un ratio de liquidité générale supérieur à 1 ?', ['L’actif circulant couvre les dettes à court terme', 'L’entreprise perd de l’argent', 'Les dettes sont nulles', 'Le capital est insuffisant'], 0, 'L’entreprise peut a priori payer ses dettes à court terme.'],
            ['Comment se calcule la rentabilité financière ?', ['Résultat net divisé par capitaux propres', 'Chiffre d’affaires divisé par actif', 'Dettes divisées par capitaux', 'EBE moins impôts'], 0, 'Elle mesure le rendement pour les actionnaires.'],
            ['Un résultat net de 50 et des capitaux propres de 400 donnent une rentabilité financière de…', ['8 %', '12,5 %', '20 %', '50 %'], 1, '50 divisé par 400 est égal à 12,5 %.'],
            ['Que représente le BFR ?', ['Le besoin de financement du cycle d’exploitation', 'Le bénéfice final', 'Les dettes bancaires', 'Les immobilisations'], 0, 'BFR = stocks + créances moins dettes d’exploitation.'],
            ['Quand l’effet de levier est-il favorable ?', ['Quand la rentabilité économique dépasse le coût de la dette', 'Quand il n’y a pas de dette', 'Quand le BFR est négatif', 'Quand le résultat est nul'], 0, 'Si l’actif rapporte plus que la dette ne coûte, l’endettement améliore la rentabilité financière.'],
            ['Un ratio financier isolé suffit à juger une entreprise.', ['Vrai', 'Faux'], 1, 'Il faut le comparer à l’historique et au secteur.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le management des organisations',
          axe: 'Économie et gestion de l’entreprise — 2e année',
          lecon: {
            titre: 'Des écoles classiques aux structures organisationnelles',
            cours: `Le **management** est l’ensemble des pratiques qui permettent d’atteindre les objectifs d’une organisation avec ses ressources humaines et matérielles. Son histoire se lit comme une succession d’écoles de pensée.

## Les écoles classiques
| École | Auteur | Idée centrale |
| **Organisation scientifique du travail** (OST) | Frederick W. Taylor (début du XXe siècle) | analyse des tâches, division du travail, chronométrage, rémunération au rendement ; « one best way » |
| **Fordisme** | Henry Ford | travail à la chaîne, standardisation, hauts salaires pour créer une consommation de masse |
| **Théorie administrative** | Henri Fayol | cinq fonctions du chef : prévoir, organiser, commander, coordonner, contrôler |
| **Bureaucratie** | Max Weber | autorité légale-rationnelle, règles écrites, hiérarchie, spécialisation |

## L’école des relations humaines
Les expériences de **Elton Mayo** à la Western Electric (usine de Hawthorne, années 1920-1930) montrent que la **reconnaissance** et les relations de groupe influencent la productivité autant que les conditions matérielles. Ensuite :
- **Maslow** : hiérarchie des besoins (physiologiques, sécurité, appartenance, estime, accomplissement).
- **Herzberg** : théorie des deux facteurs : les facteurs d’**hygiène** (salaire, conditions de travail) évitent l’insatisfaction ; les facteurs de **motivation** (responsabilité, reconnaissance, travail intéressant) créent la satisfaction.
- **McGregor** : **théorie X** (l’homme évite le travail, il faut contrôler) et **théorie Y** (l’homme peut s’impliquer, il faut lui faire confiance).

## Les styles de commandement
Selon **Kurt Lewin** : **autoritaire** (le chef décide seul), **démocratique** (décision participative) et **laisser-faire** (liberté totale). L’efficacité dépend du contexte, de la maturité de l’équipe et de la tâche : c’est l’approche **contingente**.

## Les structures
| Structure | Principe | Avantage | Limite |
| fonctionnelle | regroupement par fonction (production, vente, finance) | expertise, économies d’échelle | cloisonnement |
| divisionnelle | divisions par produit ou zone géographique | autonomie, réactivité | coûts de duplication |
| matricielle | double hiérarchie (fonction et projet) | flexibilité | conflits d’autorité |
| en réseau / par projet | équipes temporaires | innovation | coordination difficile |
**Henry Mintzberg** distingue cinq configurations : structure simple, bureaucratie mécaniste, bureaucratie professionnelle, structure divisionnalisée, adhocratie.

## Les fonctions de l’entreprise
Production, commercial, finance, ressources humaines, recherche et développement. Le manager exerce des rôles interpersonnels, d’information et de décision.

## Cas pratique
*Consigne.* Une entreprise de logiciels de 200 salariés a beaucoup d’équipes projets et souffre de conflits entre chefs de produit et directeurs techniques. Proposer une analyse et une solution.

*Corrigé commenté.* Le problème est probablement lié à une **structure matricielle** mal arbitrée : deux hiérarchies, donc deux chefs pour un même salarié. On peut clarifier les rôles (qui décide quoi), nommer un arbitre, formaliser les priorités et organiser des réunions de coordination. Sur le plan de la motivation, selon **Herzberg**, il faut ajouter des facteurs de reconnaissance et d’autonomie et pas seulement de la rémunération. Le **style de commandement** devra être plutôt démocratique pour des ingénieurs qualifiés.

*Bilan.* Retenir les auteurs et leurs idées clés (Taylor, Fayol, Weber, Mayo, Maslow, Herzberg, McGregor, Mintzberg) et les quatre grandes structures.`,
          },
          questions: [
            ['Quelle idée est associée à Taylor ?', ['L’organisation scientifique du travail', 'La bureaucratie', 'La théorie Y', 'L’adhocratie'], 0, 'Taylor analyse les tâches et cherche le « one best way ».'],
            ['Quelles sont les cinq fonctions du chef selon Fayol ?', ['Prévoir, organiser, commander, coordonner, contrôler', 'Produire, vendre, financer, recruter, innover', 'Planifier, payer, punir, promouvoir, protéger', 'Acheter, stocker, livrer, facturer, encaisser'], 0, 'C’est la célèbre liste de Fayol.'],
            ['Que montrent les expériences de Hawthorne ?', ['L’importance de la reconnaissance et des relations humaines', 'L’inutilité des salaires', 'La supériorité du chronométrage', 'Le rôle de la technologie seule'], 0, 'Elles fondent l’école des relations humaines.'],
            ['Dans la théorie de Herzberg, quel facteur est un facteur d’hygiène ?', ['Le salaire et les conditions de travail', 'La reconnaissance', 'La responsabilité', 'L’accomplissement'], 0, 'Les facteurs d’hygiène évitent l’insatisfaction sans créer la motivation.'],
            ['La théorie Y de McGregor suppose que…', ['les salariés peuvent s’impliquer s’ils sont en confiance', 'les salariés fuient le travail', 'il faut tout contrôler', 'seul l’argent motive'], 0, 'La théorie Y fait confiance à l’initiative des salariés.'],
            ['Quel style de commandement associe tous les membres à la décision ?', ['Démocratique', 'Autoritaire', 'Laisser-faire', 'Bureaucratique'], 0, 'Le style démocratique repose sur la décision participative.'],
            ['Quelle structure repose sur une double hiérarchie ?', ['La structure matricielle', 'La structure fonctionnelle', 'La structure simple', 'La structure en divisions seulement'], 0, 'Chaque salarié dépend d’un responsable de fonction et d’un responsable de projet.'],
            ['Quel auteur décrit la bureaucratie rationnelle ?', ['Max Weber', 'Henry Ford', 'Elton Mayo', 'Abraham Maslow'], 0, 'Weber décrit l’organisation fondée sur des règles et une hiérarchie.'],
            ['Que caractérise le fordisme ?', ['Travail à la chaîne et production standardisée', 'Artisanat', 'Travail à domicile', 'Économie de services'], 0, 'Ford combine standardisation, chaîne et hauts salaires.'],
            ['La pyramide des besoins est l’œuvre de…', ['Maslow', 'Taylor', 'Fayol', 'Mintzberg'], 0, 'Maslow hiérarchise les besoins du physiologique à l’accomplissement.'],
            ['L’approche contingente affirme que…', ['le meilleur style dépend du contexte', 'un seul style est efficace', 'il faut toujours obéir', 'la structure ne compte pas'], 0, 'Il n’y a pas de « one best way » universel.'],
            ['Une structure divisionnelle est organisée par…', ['produit ou zone géographique', 'fonction uniquement', 'projet temporaire', 'âge des salariés'], 0, 'Les divisions regroupent les activités par marché ou produit.'],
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
