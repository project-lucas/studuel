// ÉCONOMIE ET GESTION DE L’ENTREPRISE — L3 LEA (licence de langues étrangères appliquées anglais-espagnol, 3e année).
// Matière `lea-economie-entreprise`, classe « L3 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-economie-entreprise',
  nom: 'Économie et gestion de l’entreprise',

  titreMigration: 'ÉCONOMIE ET GESTION DE L’ENTREPRISE L3 LEA — ÉCONOMIE INTERNATIONALE, STRATÉGIE D’ENTREPRISE, CONTRÔLE DE GESTION (3 chapitres)',

  motif: `Contenu de la matière lea-economie-entreprise de la licence LEA anglais-espagnol,
troisième année (classe « L3 lea »).

Trois chapitres : l’économie internationale ; la stratégie d’entreprise ; le contrôle de gestion.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’économie internationale',
          axe: 'Économie et gestion de l’entreprise — 3e année',
          lecon: {
            titre: 'Avantages comparatifs, balance des paiements, change et institutions du commerce mondial',
            cours: `L’**économie internationale** étudie les échanges de biens, de services et de capitaux entre pays, ainsi que les mécanismes monétaires qui les accompagnent. Elle éclaire les décisions d’une entreprise exportatrice ou implantée à l’étranger : pourquoi échanger, qui y gagne, comment le taux de change modifie les prix, quelles règles encadrent le commerce.

## Les théories du commerce international
- **Avantage absolu** (Adam Smith, 1776) : un pays se spécialise dans ce qu’il produit à moindre coût.
- **Avantage comparatif** (David Ricardo, 1817) : même un pays moins efficace dans tous les domaines a intérêt à se spécialiser dans le domaine où son **désavantage est le plus faible**.
- **Dotations en facteurs** (modèle Heckscher-Ohlin) : un pays exporte les biens qui utilisent intensivement le facteur dont il est le mieux doté (travail, capital, terres).
- **Nouvelle théorie du commerce** (Paul Krugman, années 1980) : les **économies d’échelle** et la différenciation des produits expliquent le commerce entre pays semblables (voitures allemandes contre voitures françaises).

## Exemple chiffré : l’avantage comparatif
Deux pays produisent du drap et du vin. Temps de travail nécessaire pour une unité :
| | Drap | Vin |
| Angleterre | 100 heures | 120 heures |
| Portugal | 90 heures | 80 heures |

Le Portugal est plus efficace pour les deux produits (avantage absolu). Mais son coût d’opportunité du vin est 80 / 90, soit environ 0,89 unité de drap, alors que celui de l’Angleterre est 120 / 100, soit 1,2 unité de drap. Le Portugal a donc l’avantage comparatif dans le vin, l’Angleterre dans le drap. Si chacun se spécialise et échange, la production totale augmente : les deux pays gagnent.

## Protectionnisme et libre-échange
- **Droit de douane** (*tariff*) : taxe sur les importations ; **quota** : limite de quantité ; **subvention** : aide aux producteurs ; **barrières non tarifaires** : normes, formalités.
- Arguments protectionnistes : protéger les **industries naissantes**, l’emploi, la sécurité nationale. Arguments libre-échangistes : prix plus bas, choix, concurrence, innovation.
- Les **règles du commerce** relèvent de l’**Organisation mondiale du commerce** (OMC, 1995), qui succède au GATT de 1947, et dispose d’un organe de règlement des différends.

## La balance des paiements
Elle enregistre toutes les opérations entre résidents et non-résidents d’un pays sur une période. Elle comprend :
- le **compte des transactions courantes** : balance commerciale (biens), services, revenus primaires (salaires, revenus d’investissements), revenus secondaires (transferts) ;
- le **compte de capital** (transferts en capital) ;
- le **compte financier** : investissements directs, investissements de portefeuille, autres investissements, avoirs de réserve.
Par construction, l’ensemble est équilibré : un déficit courant est financé par des entrées de capitaux.

## Le taux de change
- **Taux de change** : prix d’une monnaie en une autre. Exemple : 1 euro = 1,10 dollar.
- **Appréciation** : la monnaie gagne de la valeur (1 euro = 1,20 dollar) ; les exportations deviennent plus chères en monnaie étrangère, les importations moins chères. **Dépréciation** : l’inverse. En régime de change fixe on parle de **réévaluation** et de **dévaluation**.
- **Régimes** : change **fixe** (parité maintenue par la banque centrale), **flottant** (déterminé par l’offre et la demande), **intermédiaire** (flottement dirigé).
- **Parité de pouvoir d’achat** : à long terme, le taux de change tend à égaliser le prix d’un même panier de biens entre pays.
- Une entreprise s’expose au **risque de change** : si elle facture en dollars et que le dollar baisse face à l’euro, ses recettes en euros diminuent.

## Les investissements directs à l’étranger
Un **investissement direct à l’étranger** (IDE) est une prise de participation durable (en général au moins dix pour cent du capital) dans une entreprise étrangère, ou la création d’une filiale. Les entreprises **multinationales** choisissent entre exporter, concéder une licence, s’associer ou s’implanter directement.

## Les institutions
- **Fonds monétaire international** (FMI) : stabilité monétaire, prêts aux pays en difficulté de paiement.
- **Banque mondiale** : financement du développement.
- **OMC** : règles du commerce.
- **Banques centrales** : politique monétaire, gestion du change.

## Cas pratique
*Consigne.* Une entreprise française vend pour 100 000 dollars de machines aux États-Unis, payables dans trois mois. Au jour de la vente, 1 euro = 1,10 dollar. Quel est le risque ?

*Corrigé.* Au cours du jour, l’entreprise espère 100 000 / 1,10, soit environ 90 909 euros. Si, dans trois mois, l’euro passe à 1,20 dollar (appréciation de l’euro), elle recevra 100 000 / 1,20, soit environ 83 333 euros : une perte de change d’environ 7 576 euros. À l’inverse, si l’euro baisse à 1,00 dollar, elle recevra 100 000 euros. L’entreprise peut se couvrir par un contrat à terme ou en facturant en euros.

*Bilan.* L’échange est avantageux grâce aux avantages comparatifs ; la balance des paiements décrit les flux ; le taux de change influence les prix et crée un risque à couvrir.`,
          },
          questions: [
            ['Qui a formulé la théorie de l’avantage comparatif ?', ['David Ricardo', 'Karl Marx', 'John Keynes', 'Milton Friedman'], 0, 'Ricardo a énoncé la loi des avantages comparatifs au début du XIXe siècle.'],
            ['Selon la théorie de l’avantage comparatif, un pays moins efficace en tout…', ['n’a aucun intérêt à échanger', 'a intérêt à se spécialiser là où son désavantage est le plus faible', 'doit produire tout lui-même', 'doit fermer ses frontières'], 1, 'Le pays se spécialise dans le bien où il est relativement le moins désavantagé.'],
            ['Dans l’exemple chiffré, quel pays a l’avantage comparatif dans le vin ?', ['Le Portugal', 'L’Angleterre', 'Aucun', 'Les deux'], 0, 'Le coût d’opportunité du vin est plus faible au Portugal (environ 0,89 drap contre 1,2).'],
            ['Quel économiste associe commerce et économies d’échelle ?', ['Paul Krugman', 'Adam Smith', 'David Ricardo', 'Thomas Malthus'], 0, 'Krugman a fondé la nouvelle théorie du commerce international.'],
            ['Quelle organisation a remplacé le GATT en 1995 ?', ['L’OMC', 'Le FMI', 'La Banque mondiale', 'L’OCDE'], 0, 'L’Organisation mondiale du commerce.'],
            ['Que comprend le compte des transactions courantes ?', ['Biens, services, revenus', 'Uniquement les capitaux', 'Uniquement les impôts', 'Les réserves de change'], 0, 'Il regroupe balance commerciale, services, revenus primaires et secondaires.'],
            ['Si 1 euro passe de 1,10 à 1,20 dollar, l’euro…', ['s’apprécie', 'se déprécie', 'est dévalué', 'reste stable'], 0, 'L’euro gagne de la valeur : il s’apprécie.'],
            ['Quel effet a l’appréciation de la monnaie nationale sur les exportations ?', ['Elles deviennent moins chères', 'Elles deviennent plus chères en monnaie étrangère', 'Aucun effet', 'Elles sont interdites'], 1, 'Les produits nationaux coûtent plus cher aux acheteurs étrangers.'],
            ['Qu’est-ce qu’un change flottant ?', ['Un taux fixé par décret', 'Un taux déterminé par l’offre et la demande', 'Un taux sans devise', 'Un taux du FMI'], 1, 'Le cours résulte des échanges sur le marché des changes.'],
            ['Qu’est-ce qu’un IDE ?', ['Une prise de participation durable dans une entreprise étrangère', 'Un impôt', 'Un prêt à court terme', 'Une assurance'], 0, 'Un investissement direct à l’étranger vise un contrôle ou une influence durable.'],
            ['Pour 100 000 dollars à 1,10 dollar pour 1 euro, combien reçoit-on environ ?', ['90 909 euros', '110 000 euros', '100 000 euros', '121 000 euros'], 0, '100 000 divisé par 1,10 donne environ 90 909 euros.'],
            ['Quel est le rôle du FMI ?', ['Stabilité monétaire et prêts aux pays en difficulté', 'Fixer les droits de douane', 'Gérer les brevets', 'Financer les entreprises privées'], 0, 'Le Fonds monétaire international surveille le système monétaire et prête aux États en difficulté de paiement.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La stratégie d’entreprise',
          axe: 'Économie et gestion de l’entreprise — 3e année',
          lecon: {
            titre: 'Diagnostic stratégique, choix des domaines d’activité, stratégies de base et croissance',
            cours: `La **stratégie d’entreprise** définit les orientations à long terme : dans quels métiers l’entreprise est présente, comment elle s’y différencie, comment elle croît. Elle précède et guide les décisions opérationnelles. Elle s’appuie sur un **diagnostic** de l’environnement et des ressources, puis sur un **choix** et sa **mise en œuvre**.

## Les niveaux de stratégie
- **Stratégie d’entreprise** (ou de groupe) : choix des domaines d’activité (portefeuille).
- **Stratégie d’activité** (ou concurrentielle) : comment l’entreprise l’emporte dans chaque domaine.
- **Stratégies fonctionnelles** : production, marketing, finance, ressources humaines, déclinant les choix précédents.

## Le diagnostic externe
- **Analyse PESTEL** : environnement **P**olitique, **É**conomique, **S**ocial, **T**echnologique, **E**nvironnemental, **L**égal.
- **Les cinq forces de Porter** (1979) : menace des **nouveaux entrants**, pouvoir de négociation des **fournisseurs**, des **clients**, menace des **produits de substitution**, **intensité de la rivalité** entre concurrents. Plus ces forces sont fortes, moins le secteur est rentable.
- **Facteurs clés de succès** : ce qui permet de réussir dans un secteur donné.

## Le diagnostic interne
- **Ressources et compétences** : actifs tangibles (usines, capital) et intangibles (marque, savoir-faire, brevets). Une compétence est **distinctive** si elle est de valeur, rare, difficile à imiter.
- **Chaîne de valeur** (Porter, 1985) : activités principales (logistique d’entrée, production, logistique de sortie, marketing et ventes, services) et activités de soutien (infrastructure, ressources humaines, technologie, achats) qui créent la marge.
- **Matrice SWOT** (ou FFOM) : **forces** et **faiblesses** (interne), **opportunités** et **menaces** (externe).

## Les stratégies de base de Porter
| Stratégie | Principe | Condition |
| **domination par les coûts** | être le moins cher du secteur | volumes, économies d’échelle |
| **différenciation** | offrir un produit perçu comme unique | marque, qualité, innovation |
| **focalisation** | viser un segment étroit par les coûts ou la différenciation | niche spécifique |

Une entreprise « entre deux chaises », sans avantage en coût ni en différenciation, risque d’être en position fragile.

## Le portefeuille d’activités : la matrice BCG
Le **Boston Consulting Group** classe les activités selon deux axes : la **croissance du marché** et la **part de marché relative**.
| | Part relative forte | Part relative faible |
| Croissance forte | **Vedette** (*star*) | **Dilemme** (*question mark*) |
| Croissance faible | **Vache à lait** (*cash cow*) | **Poids mort** (*dog*) |

Les vaches à lait dégagent de la trésorerie pour financer les dilemmes qu’il faut transformer en vedettes ; on désinvestit des poids morts.

## Les voies de croissance
- **Matrice d’Ansoff** (1957) : quatre options croisant produits et marchés.
| | Produits existants | Produits nouveaux |
| Marchés existants | pénétration du marché | développement de produits |
| Marchés nouveaux | développement de marchés (ex. export) | diversification |

- **Croissance interne** (organique) : investir soi-même ; **croissance externe** : acquisition, fusion, prise de participation ; **partenariat** : alliance, coentreprise (*joint venture*), licence, franchise.
- **Intégration verticale** : maîtriser des étapes en amont (fournisseurs) ou en aval (distribution) ; **externalisation** (*outsourcing*) : confier une activité à un tiers pour se concentrer sur son cœur de métier.
- **Diversification** : en rapport avec les compétences (concentrique) ou sans rapport (conglomérale).

## L’internationalisation
Une entreprise peut : exporter, concéder une licence, franchiser, créer une coentreprise, ouvrir une filiale. Le choix dépend des ressources, du risque, du contrôle recherché et de la distance culturelle et réglementaire. Les stratégies vont de la **standardisation** mondiale à l’**adaptation locale**.

## La mise en œuvre
Transformer la stratégie en **plans d’action**, **budgets**, **organisation** et **indicateurs**. Un projet stratégique réussit si la direction l’explique et si les salariés y adhèrent. Les **tableaux de bord** permettent de suivre sa réalisation.

## Cas pratique
*Situation.* Une PME française fabrique des chaussures en cuir, haut de gamme, vendues en France. Elle envisage de vendre en Espagne et d’ajouter une ligne de sacs.

*Analyse.* Vendre en Espagne : **développement de marchés** (produit existant, marché nouveau) ; ajouter des sacs sur le marché français : **développement de produits** ; sacs en Espagne : **diversification**, plus risquée. Son avantage repose sur la **différenciation** (qualité, savoir-faire) plus que sur les coûts. Elle peut débuter par un distributeur local ou un agent avant de créer une filiale, afin de limiter le risque.

*Bilan.* Une bonne stratégie combine un diagnostic lucide, un choix cohérent de domaines et d’avantage concurrentiel, et un mode de croissance adapté aux ressources.`,
          },
          questions: [
            ['Que signifie le sigle PESTEL ?', ['Politique, Économique, Social, Technologique, Environnemental, Légal', 'Prix, Étude, Stock, Taux, Emploi, Loi', 'Production, Entreprise, Stratégie, Temps, Employés, Lieu', 'Projet, Échéance, Suivi, Test, Évaluation, Limite'], 0, 'PESTEL est l’analyse du macro-environnement.'],
            ['Combien y a-t-il de forces dans le modèle de Porter ?', ['Trois', 'Cinq', 'Sept', 'Neuf'], 1, 'Nouveaux entrants, fournisseurs, clients, substituts, rivalité.'],
            ['Quelle stratégie de Porter vise à être le moins cher du secteur ?', ['La différenciation', 'La domination par les coûts', 'La focalisation', 'La diversification'], 1, 'La domination par les coûts cherche le prix de revient le plus bas.'],
            ['Dans la matrice BCG, une activité à forte part de marché relative et à faible croissance est…', ['Une vedette', 'Une vache à lait', 'Un dilemme', 'Un poids mort'], 1, 'La vache à lait génère de la trésorerie.'],
            ['Dans la matrice BCG, une activité à forte croissance et à faible part relative est…', ['Un dilemme', 'Une vedette', 'Une vache à lait', 'Un poids mort'], 0, 'Le dilemme demande des investissements et reste incertain.'],
            ['Vendre un produit existant sur un marché nouveau relève, selon Ansoff, du…', ['développement de marchés', 'développement de produits', 'pénétration du marché', 'diversification'], 0, 'Produit existant et marché nouveau : développement de marchés.'],
            ['Quelle option d’Ansoff est la plus risquée ?', ['La pénétration', 'La diversification', 'Le développement de produits', 'Le développement de marchés'], 1, 'Produits nouveaux et marchés nouveaux : le risque est le plus grand.'],
            ['Que désigne la « chaîne de valeur » ?', ['Les activités qui créent la marge de l’entreprise', 'La chaîne d’un magasin', 'Un indicateur boursier', 'Un contrat de franchise'], 0, 'La chaîne de valeur décompose les activités créatrices de valeur.'],
            ['Que désigne le sigle SWOT ?', ['Forces, faiblesses, opportunités, menaces', 'Stratégie, travail, offre, taux', 'Stock, vente, organisation, temps', 'Salaire, objectif, week-end, test'], 0, 'SWOT : strengths, weaknesses, opportunities, threats.'],
            ['Une coentreprise (joint venture) est…', ['Une société créée à plusieurs partenaires pour un projet commun', 'Un contrat de travail', 'Une filiale entièrement détenue', 'Un impôt'], 0, 'Des partenaires créent une entité commune et partagent risques et profits.'],
            ['Qu’est-ce que l’externalisation ?', ['Confier une activité à un prestataire extérieur', 'Fermer l’entreprise', 'Exporter ses produits', 'Embaucher des salariés'], 0, 'Outsourcing : se recentrer sur son cœur de métier.'],
            ['Quelle stratégie vise un segment étroit du marché ?', ['La focalisation', 'La pénétration', 'La domination globale', 'La diversification conglomérale'], 0, 'La focalisation cible une niche.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le contrôle de gestion',
          axe: 'Économie et gestion de l’entreprise — 3e année',
          lecon: {
            titre: 'Coûts, seuil de rentabilité, budgets, écarts et tableaux de bord',
            cours: `Le **contrôle de gestion** est le processus qui aide les dirigeants à atteindre les objectifs fixés : il mesure les **coûts**, prépare les **budgets**, compare le **réalisé au prévu**, analyse les **écarts** et propose des actions correctives. Il se distingue de l’**audit** (vérification de la régularité des comptes) et de la **comptabilité générale** (obligatoire, tournée vers l’extérieur) : il est interne, tourné vers l’avenir et le pilotage.

## Les charges : classements
- **Charges directes** : affectées sans ambiguïté à un produit (matières premières, main-d’œuvre de production). **Charges indirectes** : communes à plusieurs produits (loyer, énergie, direction), réparties par des **clés de répartition**.
- **Charges variables** : proportionnelles au volume (matières). **Charges fixes** : indépendantes du volume à court terme (loyer, salaires administratifs).

## La méthode des coûts complets
Elle calcule le coût de revient d’un produit en y imputant toutes les charges.
- **Coût d’achat** = prix d’achat + frais d’achat.
- **Coût de production** = coût d’achat des matières consommées + charges de production.
- **Coût de revient** = coût de production + charges de distribution et d’administration.
- **Résultat** = chiffre d’affaires − coût de revient.

*Exemple.* Une entreprise fabrique deux produits A et B. Charges indirectes : 12 000 euros, réparties selon les heures machines : A utilise 60 % des heures, B 40 %. A reçoit 7 200 euros, B 4 800 euros. Si A coûte en charges directes 20 000 euros, son coût de production total est 27 200 euros.

## La méthode des coûts variables et le seuil de rentabilité
- **Marge sur coût variable** (MCV) = chiffre d’affaires − charges variables. **Taux de marge sur coût variable** = MCV / chiffre d’affaires.
- **Seuil de rentabilité** (*break-even point*) : chiffre d’affaires pour lequel le résultat est nul. Il vaut **charges fixes / taux de MCV**.
- **Résultat** = MCV − charges fixes.

*Exemple chiffré.* Prix de vente unitaire 50 euros ; coût variable unitaire 30 euros ; charges fixes 40 000 euros.
- MCV unitaire : 50 − 30 = 20 euros ; taux de MCV : 20 / 50 = 40 %.
- Seuil de rentabilité en valeur : 40 000 / 0,40 = 100 000 euros ; en quantité : 40 000 / 20 = 2 000 unités.
- Si l’entreprise vend 2 500 unités : chiffre d’affaires 125 000 euros ; MCV 50 000 euros ; résultat 50 000 − 40 000 = 10 000 euros.
- **Marge de sécurité** : (2 500 − 2 000) / 2 500 = 20 % : les ventes peuvent baisser de 20 % avant la perte.

## Les coûts par activités (méthode ABC)
La méthode **ABC** (*Activity-Based Costing*) regroupe les charges indirectes par **activités** (commandes, livraisons, réglages), mesure leur consommation par des **inducteurs de coût** (nombre de commandes) et affecte les coûts aux produits selon cette consommation. Elle est plus fine que les clés de répartition globales.

## Le budget
Un **budget** est un plan chiffré, à court terme, qui traduit la stratégie en objectifs.
- **Budget des ventes** (point de départ) ; **budget de production** ; **budget des approvisionnements** ; **budget des investissements** ; **budget de trésorerie**.
- Le **budget général** réunit ces budgets en un compte de résultat et un bilan prévisionnels.
- La **gestion budgétaire** suit un cycle : prévoir, exécuter, mesurer, analyser les écarts, corriger.

## L’analyse des écarts
Un **écart** est la différence entre le réalisé et le prévu. Il est **favorable** s’il améliore le résultat, **défavorable** sinon.

*Exemple.* Budget : 2 000 unités à 50 euros, soit 100 000 euros. Réalisé : 1 800 unités à 50 euros, soit 90 000 euros.
- Écart sur chiffre d’affaires : 90 000 − 100 000 = − 10 000 euros (défavorable).
- Il vient entièrement de la **quantité** : (1 800 − 2 000) × 50 = − 10 000 euros ; l’écart sur **prix** est nul.
Si le prix réel avait été 48 euros, l’écart sur prix serait (48 − 50) × 1 800 = − 3 600 euros, et l’écart sur quantité resterait − 10 000 euros, pour un écart total de − 13 600 euros par rapport à 100 000 euros (la somme des écarts retrouve exactement le total).

## Le tableau de bord
Outil de pilotage synthétique : quelques **indicateurs** clés (chiffre d’affaires, marge, délai de livraison, taux de satisfaction, taux de rebut) comparés à un objectif, mis à jour régulièrement. Un bon tableau de bord est **court**, **pertinent** et orienté vers l’action. La méthode du **Balanced Scorecard** (Kaplan et Norton) équilibre quatre axes : financier, client, processus internes, apprentissage.

## Cas pratique
*Situation.* Une entreprise vend un produit 80 euros, avec un coût variable de 50 euros et 90 000 euros de charges fixes. Quel est le seuil de rentabilité, et quel résultat pour 4 000 unités vendues ?

*Corrigé.* MCV unitaire : 30 euros ; taux de MCV : 30 / 80 = 37,5 %. Seuil en quantité : 90 000 / 30 = 3 000 unités ; en valeur : 3 000 × 80 = 240 000 euros. Pour 4 000 unités : MCV = 4 000 × 30 = 120 000 euros ; résultat = 120 000 − 90 000 = 30 000 euros. Marge de sécurité : (4 000 − 3 000) / 4 000 = 25 %.

*Bilan.* Le contrôle de gestion répond à trois questions : combien coûte chaque produit, à partir de quel volume gagne-t-on de l’argent, et pourquoi le réalisé s’écarte-t-il du prévu ?`,
          },
          questions: [
            ['Quel est le rôle principal du contrôle de gestion ?', ['Piloter la performance en comparant le réalisé au prévu', 'Vérifier la régularité des comptes pour l’État', 'Recruter des salariés', 'Fixer les prix de l’énergie'], 0, 'Il mesure, budgète, analyse les écarts et propose des corrections.'],
            ['Une charge indirecte est…', ['Commune à plusieurs produits', 'Toujours variable', 'Toujours nulle', 'Affectée à un seul produit sans ambiguïté'], 0, 'Elle doit être répartie par des clés.'],
            ['La marge sur coût variable est égale à…', ['Chiffre d’affaires moins charges variables', 'Chiffre d’affaires moins charges fixes', 'Résultat moins charges', 'Charges fixes plus variables'], 0, 'MCV = chiffre d’affaires − charges variables.'],
            ['Prix 50, coût variable 30, charges fixes 40 000 : quel est le seuil en quantité ?', ['2 000 unités', '800 unités', '4 000 unités', '1 333 unités'], 0, '40 000 divisé par une MCV unitaire de 20 donne 2 000 unités.'],
            ['Avec les mêmes données, quel est le seuil de rentabilité en valeur ?', ['100 000 euros', '80 000 euros', '40 000 euros', '200 000 euros'], 0, '2 000 unités × 50 euros = 100 000 euros.'],
            ['Avec ces mêmes données et 2 500 unités vendues, quel est le résultat ?', ['10 000 euros', '50 000 euros', '125 000 euros', '0 euro'], 0, 'MCV 50 000 euros moins charges fixes 40 000 euros.'],
            ['Que mesure la marge de sécurité ?', ['La baisse de ventes supportable avant la perte', 'La taille des stocks', 'Le taux d’intérêt', 'Le nombre de salariés'], 0, 'Elle se calcule par (ventes − seuil) / ventes.'],
            ['Que signifie ABC dans « méthode ABC » ?', ['Activity-Based Costing', 'Annual Budget Control', 'Average Basic Cost', 'Accounting By Company'], 0, 'Méthode des coûts par activités.'],
            ['Un écart défavorable est un écart qui…', ['améliore le résultat', 'dégrade le résultat', 'est toujours nul', 'concerne l’audit'], 1, 'Un écart défavorable réduit le résultat.'],
            ['Par quel budget commence en général le processus budgétaire ?', ['Les ventes', 'La trésorerie', 'Les investissements', 'Les salaires'], 0, 'Le budget des ventes détermine ensuite production et approvisionnements.'],
            ['Budget 100 000 euros, réalisé 90 000 euros avec prix inchangé : de quel type est l’écart ?', ['Défavorable, sur quantité', 'Favorable, sur prix', 'Nul', 'Défavorable, sur prix'], 0, 'Le prix est inchangé : tout l’écart vient de la quantité.'],
            ['Qu’est-ce qu’un tableau de bord ?', ['Un outil synthétique d’indicateurs de pilotage', 'Un tableau de la comptabilité générale', 'Un contrat', 'Une facture'], 0, 'Il suit quelques indicateurs clés par rapport aux objectifs.'],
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
