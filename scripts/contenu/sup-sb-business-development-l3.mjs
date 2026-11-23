// BUSINESS DEVELOPMENT — L3 SPORTBIZ.
// Matière `sb-business-development`, classe « L3 sportbiz »
// (bachelor 3e année, Sport Business Program). Les quatre chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// La 1re année a vu le plan d’action commerciale et la gestion commerciale de
// base (panier moyen, marge, seuil de rentabilité) : ici, on passe au
// management d’une force de vente, aux grands comptes, aux KPI et au CRM, au
// sponsoring et au mécénat. Entreprises et clubs des cas pratiques : FICTIFS.

const brut = {
  slug: 'sb-business-development',
  nom: 'Business development',

  titreMigration: 'BUSINESS DEVELOPMENT L3 SPORTBIZ (4 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, troisième année : la matière
sb-business-development (classe « L3 sportbiz »).

Cette migration installe les 4 chapitres du programme : management des équipes,
stratégie de développement commercial, outils de gestion commerciale, sponsoring
et mécénat. Chaque chapitre : une leçon, un cas pratique chiffré et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Management des équipes',
          axe: 'Business development — 3e année',
          lecon: {
            titre: 'Recruter, fixer les objectifs et animer une équipe commerciale',
            cours: `Dans un club, une agence d’hospitalité ou une marque d’équipement, le chiffre d’affaires repose souvent sur une **équipe commerciale** : chargés de partenariats, vendeurs de loges, account managers. La manager, c’est piloter quatre leviers : **recruter**, **fixer des objectifs**, **rémunérer** et **animer**.

## Recruter les bons profils
Un mauvais recrutement coûte cher : le temps de formation, les ventes manquées, l’image laissée aux clients. On part d’un **profil de poste** précis : type de vente (prospection de nouveaux clients ou fidélisation de comptes existants), cycle de vente court ou long, cible (PME locales ou grands groupes).

| Type de commercial | Mission principale | Qualités recherchées |
| Chasseur (*hunter*) | Conquérir de nouveaux clients | Ténacité, résistance au refus, énergie |
| Éleveur (*farmer*) | Développer les clients existants | Écoute, rigueur, sens de la relation longue |
| Account manager grands comptes | Piloter quelques clients stratégiques | Vision, négociation, coordination interne |

Pour réduire la part de subjectivité, l’entretien gagne à être **structuré** (mêmes questions pour tous les candidats) et complété par une **mise en situation** : simuler un appel de prospection ou un rendez-vous avec un partenaire.

## Fixer des objectifs
Un objectif commercial est **SMART** : spécifique, mesurable, atteignable, réaliste, temporellement défini. « Vendre plus de loges » n’en est pas un ; « signer 12 nouvelles loges saisonnières avant le 30 juin » en est un. On combine :
- des **objectifs quantitatifs** : chiffre d’affaires, nombre de contrats, marge ;
- des **objectifs qualitatifs** ou d’activité : nombre de rendez-vous, taux de renouvellement, qualité de la saisie dans le CRM.

!> Un objectif hors d’atteinte démotive autant qu’un objectif trop facile : au-delà d’un certain écart, le commercial décroche et cesse d’essayer.

## La rémunération variable
La rémunération d’un commercial combine en général un **fixe** et un **variable** lié aux résultats. Plus le cycle de vente est court et l’action individuelle décisive, plus la part variable peut être élevée. Le variable se construit souvent avec :
- un **seuil de déclenchement** (rien en dessous de 80 % de l’objectif, par exemple) ;
- un **paiement proportionnel** à l’atteinte ;
- éventuellement un **plafond** ou un **accélérateur** au-delà de 100 %.

= Taux d’atteinte = Réalisé ÷ Objectif × 100

> Le plan de rémunération oriente les comportements : on obtient ce que l’on paie. Payer seulement le chiffre d’affaires pousse à brader les prix ; intégrer la marge l’évite.

## Animer : les rituels
Une équipe commerciale se pilote par des **rituels** réguliers.
1. **Réunion hebdomadaire** courte : résultats, opportunités, blocages.
2. **Revue de pipeline** : chaque affaire en cours, son stade, sa probabilité.
3. **Entretien individuel** (*one-to-one*) mensuel : objectifs, difficultés, développement.
4. **Accompagnement terrain** : le manager assiste à un rendez-vous puis débriefe.
5. **Célébration** des signatures : la reconnaissance est un puissant moteur.

## Cas pratique
Une agence fictive de billetterie hospitalité emploie quatre commerciaux. Plan de rémunération : fixe annuel de 32 000 € et variable cible de 8 000 € à 100 % d’objectif. Le variable est nul sous 80 % d’atteinte, proportionnel entre 80 % et 100 %, et un accélérateur verse 1,5 fois le pourcentage au-delà de 100 %, plafonné à 120 %.

Objectif annuel de Sarah : 400 000 €. Réalisé : 440 000 €.

Taux d’atteinte : 440 000 ÷ 400 000 × 100 = **110 %**.

Variable : 8 000 € pour les premiers 100 %, puis 10 points au-delà × 1,5 = 15 % de 8 000 € = 1 200 €. Total : **9 200 €**, soit une rémunération de **41 200 €**.

Objectif de Tom : 400 000 €. Réalisé : 300 000 €, soit **75 %** : sous le seuil, variable **nul**.

**Analyse.** L’écart entre les deux ne dit pas tout : Tom a peut-être un portefeuille moins riche. La revue de pipeline montre qu’il a beaucoup de rendez-vous mais peu de signatures.

**Recommandation.** Pour Tom, un accompagnement terrain sur trois rendez-vous et un travail sur la conclusion de la vente ; pour l’équipe, ajouter un critère de marge au variable afin d’éviter les remises excessives en fin d’année.`,
          },
          questions: [
            ['Quel type de commercial est surtout chargé de conquérir de nouveaux clients ?', ['L’éleveur (farmer)', 'Le chasseur (hunter)', 'Le contrôleur de gestion', 'L’assistant commercial'], 1, 'Le chasseur prospecte et ouvre de nouveaux comptes ; l’éleveur développe les clients existants.'],
            ['« Vendre plus de loges cette saison » est un objectif SMART.', ['Vrai', 'Faux'], 1, 'Il n’est ni chiffré ni daté précisément : il n’est donc pas mesurable.'],
            ['Un commercial réalise 270 000 € pour un objectif de 300 000 €. Quel est son taux d’atteinte ?', ['80 %', '90 %', '111 %', '27 %'], 1, '270 000 ÷ 300 000 × 100 = 90 %.'],
            ['À quoi sert un seuil de déclenchement dans un plan de variable ?', ['À verser une prime dès la première vente', 'À ne payer le variable qu’au-delà d’un niveau minimal d’atteinte', 'À plafonner le salaire fixe', 'À calculer les congés payés'], 1, 'Sous le seuil, aucun variable n’est versé : la prime récompense une performance réelle.'],
            ['Payer le variable uniquement sur le chiffre d’affaires risque surtout de…', ['Réduire le nombre de rendez-vous', 'Pousser les commerciaux à accorder des remises excessives', 'Augmenter la marge', 'Supprimer la prospection'], 1, 'Sans critère de marge, vendre moins cher pour signer vite devient rationnel pour le commercial.'],
            ['Qu’est-ce qu’une revue de pipeline ?', ['Un audit comptable annuel', 'Le passage en revue des affaires en cours, de leur stade et de leur probabilité', 'Un entretien de recrutement', 'La vérification des notes de frais'], 1, 'La revue de pipeline permet d’anticiper les ventes et d’aider sur les affaires bloquées.'],
            ['Pourquoi structurer un entretien de recrutement ?', ['Pour raccourcir la durée du contrat', 'Pour comparer les candidats sur les mêmes critères et limiter la subjectivité', 'Pour éviter toute mise en situation', 'Pour fixer le salaire à l’avance'], 1, 'Poser les mêmes questions à tous rend les candidatures comparables.'],
            ['Un plan prévoit un variable cible de 6 000 € payé proportionnellement entre 80 % et 100 %. À 90 % d’atteinte, combien est versé ?', ['3 000 €', '4 800 €', '5 400 €', '6 000 €'], 2, '90 % de 6 000 € = 5 400 €.'],
            ['Quel rituel consiste à assister à un rendez-vous client puis à débriefer ?', ['La réunion hebdomadaire', 'L’accompagnement terrain', 'L’entretien annuel', 'La revue budgétaire'], 1, 'Observer le commercial en situation réelle permet un feedback précis et concret.'],
            ['Lequel est un objectif d’activité plutôt que de résultat ?', ['Le chiffre d’affaires signé', 'La marge réalisée', 'Le nombre de rendez-vous obtenus', 'Le nombre de contrats signés'], 2, 'Le nombre de rendez-vous mesure l’effort commercial, en amont du résultat.'],
            ['Plus le cycle de vente est long et collectif, plus la part variable doit être élevée.', ['Vrai', 'Faux'], 1, 'C’est l’inverse : un cycle long et collectif rend la contribution individuelle difficile à isoler, on y privilégie le fixe.'],
            ['Un accélérateur dans un plan de rémunération…', ['Réduit le variable au-delà de l’objectif', 'Augmente le taux de prime au-delà de 100 % d’atteinte', 'Avance la date de paiement du fixe', 'Supprime le seuil de déclenchement'], 1, 'L’accélérateur récompense davantage chaque point de dépassement de l’objectif.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Stratégie de développement commercial',
          axe: 'Business development — 3e année',
          lecon: {
            titre: 'Grands comptes, prévisions de ventes, prix et distribution omnicanale',
            cours: `En première année, le plan d’action commerciale fixait des objectifs et des actions. En troisième année, on raisonne en **portefeuille** : quels clients prioriser, comment les développer dans la durée, comment prévoir les ventes et fixer les prix, par quels canaux vendre.

## Segmenter son portefeuille
La **loi de Pareto** se vérifie souvent en B2B : une minorité de clients génère la majorité du chiffre d’affaires (le fameux 80/20 est un ordre de grandeur, pas une loi exacte). On classe donc ses clients, par exemple en **ABC** :

| Classe | Poids dans le CA | Traitement commercial |
| A, grands comptes | La majorité du CA, peu de clients | Account manager dédié, plan de compte, visites régulières |
| B, comptes de développement | Part intermédiaire | Suivi régulier, potentiel à faire grandir |
| C, petits comptes | Beaucoup de clients, peu de CA | Offres standard, vente à distance ou en ligne |

## L’account management et le key account plan
Un **grand compte** (*key account*) n’est pas seulement un gros client : c’est un client **stratégique**, par son volume, son potentiel ou son image. Le **key account management** (KAM) organise la relation autour d’un responsable unique qui coordonne toutes les équipes de l’entreprise pour ce client.

Le **key account plan** (plan de compte) est le document de référence. Il contient :
1. Le **diagnostic** du client : son activité, ses enjeux, son organigramme et ses décideurs.
2. L’**historique** : ce qu’il achète, ce qu’il pense de nous, nos concurrents chez lui.
3. Les **objectifs** à un et trois ans : chiffre d’affaires, nouvelles offres, renouvellement.
4. Le **plan d’actions** : rendez-vous, événements, propositions, avec un responsable et une date.
5. Les **indicateurs de suivi**.

!> L’erreur classique est de dépendre d’un seul interlocuteur chez le client : s’il part, le contrat part avec lui. On cartographie le décideur, l’acheteur, l’utilisateur et les prescripteurs.

## Prévoir les ventes
La **prévision des ventes** (*forecast*) sert à piloter le budget, les recrutements et la trésorerie. La méthode la plus courante en B2B est le **pipeline pondéré** : chaque affaire est multipliée par la probabilité de signature associée à son stade.

= Prévision pondérée = Somme des (montant de l’affaire × probabilité de signature)

On peut aussi s’appuyer sur l’historique (ventes de la saison précédente corrigées de la tendance) ou sur le jugement des commerciaux, à recouper.

## Fixer les prix
Trois logiques se combinent.
- **Par les coûts** : coût de revient plus une marge. Simple, mais ignore le client.
- **Par la concurrence** : se positionner au-dessus, au même niveau ou en dessous.
- **Par la valeur perçue** : ce que le client est prêt à payer pour ce qu’il retire de l’offre. C’est la logique la plus rentable pour les offres d’hospitalité ou de partenariat.

Le sport utilise beaucoup la **tarification dynamique** : le prix d’un billet varie selon l’affiche, la date et la demande.

> Un bon prix se défend par la valeur créée pour le client, pas par le coût supporté par le vendeur.

## Distribuer en omnicanal
Une stratégie **omnicanale** fait travailler ensemble tous les canaux (boutique du stade, site, application, revendeurs, commerciaux) pour que le client passe de l’un à l’autre sans rupture : réserver en ligne, retirer en boutique, être relancé par un commercial qui connaît son historique.

## Cas pratique
Un club fictif de rugby de Pro D2 veut développer ses partenariats. Son portefeuille compte 120 partenaires ; les 15 premiers représentent 62 % du CA partenariats, qui s’élève à 3 M€.

Pipeline au 1er mars pour la saison suivante :
- Nouveau partenaire maillot, 400 000 €, stade négociation, probabilité 50 %.
- Renouvellement d’un partenaire de loge, 120 000 €, proposition acceptée oralement, 80 %.
- Trois PME, 30 000 € chacune, premier rendez-vous, 20 %.

Prévision pondérée : 400 000 × 0,5 + 120 000 × 0,8 + 90 000 × 0,2 = 200 000 + 96 000 + 18 000 = **314 000 €**.

**Analyse.** Les 15 premiers partenaires pèsent 0,62 × 3 M€ = **1,86 M€** : ce sont les comptes A. Le pipeline dépend fortement d’une seule affaire.

**Recommandation.** Nommer un account manager pour les comptes A, avec un plan de compte chacun ; sécuriser la négociation maillot en impliquant le président ; et, pour réduire la dépendance, lancer un pack PME standard vendu en ligne et par un commercial dédié.`,
          },
          questions: [
            ['Que suggère la loi de Pareto appliquée à un portefeuille clients ?', ['Tous les clients rapportent autant', 'Une minorité de clients génère souvent la majorité du chiffre d’affaires', 'Les petits clients sont les plus rentables', 'Il faut avoir exactement 80 clients'], 1, 'Le 80/20 est un ordre de grandeur : une petite part des clients pèse lourd dans le CA.'],
            ['Un grand compte se définit seulement par son volume d’achat.', ['Vrai', 'Faux'], 1, 'Un key account est stratégique aussi par son potentiel ou son image, pas uniquement par son volume actuel.'],
            ['Quel document organise la relation avec un client stratégique ?', ['Le bilan comptable', 'Le key account plan', 'Le règlement intérieur', 'Le communiqué de presse'], 1, 'Le plan de compte réunit diagnostic, objectifs, actions et indicateurs pour un grand compte.'],
            ['Une affaire de 200 000 € a 30 % de probabilité de signature. Quelle est sa valeur pondérée ?', ['30 000 €', '60 000 €', '140 000 €', '200 000 €'], 1, '200 000 × 0,30 = 60 000 €.'],
            ['Pourquoi cartographier plusieurs interlocuteurs chez un grand compte ?', ['Pour multiplier les factures', 'Pour ne pas dépendre d’une seule personne qui pourrait partir', 'Pour éviter de rencontrer le décideur', 'Pour réduire le prix'], 1, 'Si l’unique contact quitte l’entreprise, la relation commerciale peut disparaître avec lui.'],
            ['Quelle logique de prix est la plus adaptée à une offre d’hospitalité haut de gamme ?', ['Le prix par les coûts uniquement', 'Le prix par la valeur perçue', 'Le prix le plus bas du marché', 'Le prix fixé au hasard'], 1, 'Le client paie pour l’expérience et le réseau qu’il en retire : c’est la valeur perçue qui fixe le prix.'],
            ['La tarification dynamique consiste à…', ['Fixer un prix unique toute la saison', 'Faire varier le prix selon la demande, l’affiche ou la date', 'Supprimer les abonnements', 'Vendre uniquement en boutique'], 1, 'Le prix s’ajuste en temps réel à la demande, comme dans l’aérien.'],
            ['Dans une classification ABC, les comptes C reçoivent en général…', ['Un account manager dédié', 'Des offres standard et une vente à distance ou en ligne', 'Un plan de compte détaillé', 'Une visite hebdomadaire du directeur'], 1, 'Les petits comptes sont servis à moindre coût par des offres standardisées.'],
            ['Une stratégie omnicanale cherche avant tout à…', ['Multiplier les canaux sans lien entre eux', 'Faire passer le client d’un canal à l’autre sans rupture', 'Supprimer la vente en ligne', 'Réserver la vente aux commerciaux'], 1, 'L’omnicanal relie les canaux autour d’une vision unique du client.'],
            ['Pipeline : 100 000 € à 50 % et 50 000 € à 40 %. Quelle prévision pondérée ?', ['70 000 €', '75 000 €', '150 000 €', '90 000 €'], 0, '100 000 × 0,5 + 50 000 × 0,4 = 50 000 + 20 000 = 70 000 €.'],
            ['Quelle est la principale faiblesse du prix fixé par les coûts ?', ['Il est impossible à calculer', 'Il ignore ce que le client est prêt à payer', 'Il est interdit par la loi', 'Il ne couvre jamais les coûts'], 1, 'Coût plus marge ne tient compte ni de la valeur perçue ni de la concurrence.'],
            ['Le key account management repose sur un responsable unique qui coordonne les équipes pour le client.', ['Vrai', 'Faux'], 0, 'L’account manager est le point d’entrée et le chef d’orchestre de la relation avec le grand compte.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Outils de gestion commerciale',
          axe: 'Business development — 3e année',
          lecon: {
            titre: 'CRM, KPI et tableaux de bord : piloter l’activité commerciale',
            cours: `Un directeur commercial ne pilote pas à l’intuition : il s’appuie sur des **outils** qui centralisent les données clients, mesurent l’activité et anticipent les ventes. Les trois briques : le **CRM**, les **KPI** et le **tableau de bord**.

## Le CRM
Le **CRM** (*Customer Relationship Management*, gestion de la relation client) est le logiciel qui **centralise toutes les informations sur les clients et prospects** : coordonnées, historique des échanges, achats, opportunités en cours, tickets de service. Dans un club, il relie la billetterie, la boutique, les partenaires et l’application.

Ses usages principaux :
- **Suivre le pipeline** : chaque opportunité, son stade, son montant, sa probabilité.
- **Ne rien oublier** : relances, échéances de renouvellement, anniversaires de contrat.
- **Segmenter** : cibler les abonnés qui n’ont pas renouvelé, les partenaires d’un secteur.
- **Partager** l’information : si un commercial part, son portefeuille reste documenté.

!> Un CRM ne vaut que ce que valent ses données : une saisie incomplète ou en retard rend les prévisions fausses. La qualité de saisie doit être un objectif de l’équipe.

Les données personnelles qu’il contient sont soumises au **RGPD** : finalité déterminée, conservation limitée, droits des personnes respectés.

## Les KPI commerciaux
Un **KPI** (*Key Performance Indicator*) est un indicateur choisi parce qu’il mesure un résultat qui compte pour l’objectif. Les plus courants :

| KPI | Ce qu’il mesure | Usage |
| Taux de transformation | Part des opportunités devenues ventes | Efficacité de la conclusion |
| CA par commercial | Productivité individuelle | Comparer, dimensionner l’équipe |
| Panier moyen | Montant moyen par vente | Montée en gamme, ventes additionnelles |
| Churn (taux d’attrition) | Part des clients perdus sur la période | Fidélisation |
| Coût d’acquisition client (CAC) | Coût pour gagner un client | Rentabilité de la prospection |
| Valeur vie client (CLV) | Marge générée sur toute la relation | Combien investir par client |

= Taux de transformation = Ventes conclues ÷ Opportunités × 100

= Churn = Clients perdus sur la période ÷ Clients en début de période × 100

= CAC = Dépenses commerciales et marketing d’acquisition ÷ Nouveaux clients

= CLV ≈ Marge annuelle par client × Durée moyenne de la relation en années

> Un client vaut la peine d’être acquis tant que sa valeur vie dépasse nettement son coût d’acquisition.

## Le tableau de bord
Le **tableau de bord** commercial rassemble **quelques KPI**, comparés à l’**objectif** et à la **période précédente**, avec des codes couleur pour repérer les écarts. Il se met à jour régulièrement (chaque semaine pour l’activité, chaque mois pour les résultats). Règle d’or : peu d’indicateurs, mais chacun déclenche une décision.

## Le forecast
Le **forecast** est la prévision de ventes de la période, tirée du pipeline du CRM. On compare chaque semaine le forecast à l’objectif : un écart identifié tôt laisse le temps d’agir (relances, offre promotionnelle, prospection supplémentaire).

~ Saisie dans le CRM → Pipeline → Forecast → Comparaison à l’objectif → Actions correctrices

## Cas pratique
Une salle d’escalade fictive vend des abonnements annuels à 480 € aux entreprises de sa ville (abonnements offerts à leurs salariés). Données de l’année :
- 250 entreprises contactées, 80 rendez-vous, 20 contrats signés.
- Dépenses de prospection : 12 000 €.
- Clients entreprises au 1er janvier : 60 ; 9 n’ont pas renouvelé.
- Chaque entreprise cliente achète en moyenne 10 abonnements, avec une marge de 40 %, et reste en moyenne 4 ans.

Taux de transformation des rendez-vous : 20 ÷ 80 × 100 = **25 %**.

Churn : 9 ÷ 60 × 100 = **15 %**.

CAC : 12 000 ÷ 20 = **600 €** par entreprise.

Marge annuelle par entreprise : 10 × 480 × 0,40 = **1 920 €**. CLV ≈ 1 920 × 4 = **7 680 €**.

**Analyse.** Le ratio CLV ÷ CAC vaut 7 680 ÷ 600 = 12,8 : l’acquisition est très rentable. Le point faible est le churn de 15 %.

**Recommandation.** Augmenter l’effort de prospection, puisqu’un client rapporte bien plus qu’il ne coûte ; installer dans le CRM une alerte trois mois avant chaque échéance pour organiser une visite de renouvellement ; suivre dans le tableau de bord mensuel trois KPI : rendez-vous, taux de transformation et churn.`,
          },
          questions: [
            ['Que signifie CRM ?', ['Customer Relationship Management', 'Commercial Revenue Margin', 'Client Return Measure', 'Cost Reduction Method'], 0, 'Le CRM est la gestion de la relation client et le logiciel qui la porte.'],
            ['Sur 40 opportunités, 10 ont été signées. Quel est le taux de transformation ?', ['4 %', '10 %', '25 %', '40 %'], 2, '10 ÷ 40 × 100 = 25 %.'],
            ['Un club comptait 500 abonnés au début de saison et en a perdu 60. Quel est le churn ?', ['6 %', '12 %', '60 %', '8,3 %'], 1, '60 ÷ 500 × 100 = 12 %.'],
            ['Une campagne de prospection coûte 15 000 € et apporte 30 nouveaux clients. Quel est le CAC ?', ['300 €', '450 €', '500 €', '2 000 €'], 2, '15 000 ÷ 30 = 500 € par client.'],
            ['Un client génère 1 000 € de marge par an et reste 5 ans. Quelle est sa valeur vie approximative ?', ['200 €', '1 000 €', '5 000 €', '6 000 €'], 2, 'CLV ≈ 1 000 × 5 = 5 000 €.'],
            ['Un bon tableau de bord commercial contient le plus d’indicateurs possible.', ['Vrai', 'Faux'], 1, 'Trop d’indicateurs noient l’essentiel : on retient quelques KPI qui déclenchent chacun une décision.'],
            ['Que mesure le panier moyen ?', ['Le nombre de clients', 'Le montant moyen dépensé par vente', 'La marge annuelle', 'Le taux de clients perdus'], 1, 'Panier moyen = chiffre d’affaires ÷ nombre de ventes.'],
            ['Quel est le principal risque d’un CRM mal renseigné ?', ['Une baisse des prix', 'Des prévisions de ventes fausses', 'Une hausse du panier moyen', 'Une amende automatique'], 1, 'Le forecast et les analyses reposent sur les données saisies : incomplètes, elles faussent tout.'],
            ['Dans quel cas l’acquisition de clients est-elle rentable ?', ['Quand le CAC dépasse la CLV', 'Quand la CLV dépasse nettement le CAC', 'Quand le churn est de 100 %', 'Quand le panier moyen est nul'], 1, 'Un client rapporte plus qu’il ne coûte à gagner lorsque sa valeur vie excède son coût d’acquisition.'],
            ['Le forecast commercial est…', ['Le bilan de l’année écoulée', 'La prévision de ventes de la période tirée du pipeline', 'La liste des clients perdus', 'Le prix de vente conseillé'], 1, 'Le forecast projette les ventes à venir à partir des opportunités en cours.'],
            ['Les données personnelles d’un CRM sont soumises au RGPD.', ['Vrai', 'Faux'], 0, 'Le CRM traite des données de personnes physiques : finalité, durée de conservation et droits des personnes s’appliquent.'],
            ['Quel KPI suit en priorité la fidélisation des clients ?', ['Le CAC', 'Le churn', 'Le nombre d’appels sortants', 'Le CA par commercial'], 1, 'Le churn mesure la part de clients perdus : plus il est bas, meilleure est la fidélisation.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Sponsoring et mécénat',
          axe: 'Business development — 3e année',
          lecon: {
            titre: 'Sponsoring et mécénat : deux logiques, deux régimes, une mesure du retour',
            cours: `Les entreprises financent le sport de deux manières que l’on confond souvent : le **sponsoring** (ou **parrainage**) et le **mécénat**. La différence n’est pas qu’une affaire de vocabulaire : elle change la logique du partenariat, son traitement fiscal et la façon d’en mesurer le retour.

## Deux logiques différentes
Le **sponsoring** est une **opération commerciale** : l’entreprise apporte de l’argent, du matériel ou des services en échange de **contreparties proportionnées** (visibilité sur le maillot, hospitalité, droits d’utiliser l’image du club). Il vise un objectif marketing : notoriété, image, ventes, relations clients.

Le **mécénat** est un **soutien sans contrepartie équivalente** à une œuvre ou un organisme d’**intérêt général** : une association sportive amateur, un programme d’insertion par le sport, un fonds de dotation. L’entreprise peut être citée discrètement, mais elle ne « achète » pas une visibilité.

| Critère | Sponsoring | Mécénat |
| Nature | Prestation commerciale | Don |
| Contreparties | Proportionnées à l’apport | Faibles, sans commune mesure avec le don |
| Bénéficiaire | Club, ligue, athlète, événement | Organisme d’intérêt général |
| Traitement fiscal | Charge déductible du résultat | Réduction d’impôt sous conditions |
| Objectif principal | Retour marketing | Engagement sociétal, RSE |

## Le régime fiscal du mécénat en France
Les versements d’une entreprise à un organisme éligible ouvrent droit à une **réduction d’impôt de 60 %** du montant versé (le taux est réduit à **40 %** pour la fraction des dons qui dépasse **2 millions d’euros** par an, sauf exceptions). Les versements sont retenus **dans la limite de 20 000 € ou de 5 ‰ du chiffre d’affaires hors taxes** si ce second montant est plus élevé. L’excédent est **reportable sur les cinq exercices suivants**.

= Réduction d’impôt = 60 % × versements retenus dans la limite du plafond

Les contreparties doivent rester **dans une disproportion marquée** avec le don ; en pratique, l’administration tolère des contreparties de faible valeur (on cite souvent une limite d’environ un quart du don), mais ce seuil se vérifie au cas par cas.

!> Un club professionnel constitué en société (SASP) n’est pas un organisme d’intérêt général : lui verser de l’argent avec un logo sur le maillot, c’est du sponsoring, pas du mécénat. Requalifier l’un en l’autre expose à un redressement fiscal.

Le **sponsoring**, lui, est une dépense engagée dans l’intérêt de l’entreprise : il est **déductible du résultat** comme une charge, à condition d’être justifié par des contreparties réelles. Il est soumis à la TVA, puisque c’est une prestation.

## Mesurer le retour : ROI et ROO
Le **ROI** (*Return On Investment*) rapporte le gain financier au coût de l’opération.

= ROI = (Gain attribuable − Coût total) ÷ Coût total × 100

Le coût total inclut le contrat **et l’activation** (événements, campagnes autour du partenariat), qui représente souvent une somme importante en plus des droits.

Le **ROO** (*Return On Objectives*) évalue l’atteinte d’objectifs non financiers fixés au départ : notoriété assistée, image, nombre de clients invités, engagement des salariés.

> Un partenariat sans objectifs écrits au départ ne peut pas être évalué à l’arrivée : on fixe les KPI avant de signer.

## Cas pratique
Une PME fictive de matériaux de construction réalise 8 M€ de chiffre d’affaires HT. Elle verse 50 000 € à une association sportive amateur reconnue d’intérêt général pour un programme d’accès au sport dans les quartiers, et signe par ailleurs un contrat de sponsoring de 80 000 € avec le club professionnel de sa ville.

**Mécénat.** Plafond : 5 ‰ × 8 000 000 = **40 000 €**, supérieur à 20 000 €, donc on retient 40 000 €. Réduction cette année : 60 % × 40 000 = **24 000 €**. Excédent de 10 000 € reportable : il ouvrira jusqu’à 6 000 € de réduction sur un exercice suivant, dans la limite du plafond de cet exercice.

**Sponsoring.** Les 80 000 € et 20 000 € d’activation sont des charges déductibles. La PME attribue au partenariat 9 nouveaux chantiers apportant 15 000 € de marge chacun, soit 135 000 €.

ROI = (135 000 − 100 000) ÷ 100 000 × 100 = **35 %**.

**Recommandation.** Garder les deux dispositifs séparés, avec des conventions distinctes ; ne demander à l’association qu’une mention discrète ; fixer pour le sponsoring des objectifs écrits (chantiers signés, clients invités, notoriété locale) pour en suivre à la fois le ROI et le ROO.`,
          },
          questions: [
            ['Quelle est la différence fondamentale entre sponsoring et mécénat ?', ['Aucune, ce sont des synonymes', 'Le sponsoring attend des contreparties proportionnées, le mécénat est un soutien sans contrepartie équivalente', 'Le mécénat est réservé aux clubs professionnels', 'Le sponsoring est toujours gratuit'], 1, 'Le sponsoring est une opération commerciale ; le mécénat, un don à un organisme d’intérêt général.'],
            ['Quel est le taux de réduction d’impôt de base pour le mécénat d’entreprise en France ?', ['25 %', '40 %', '60 %', '75 %'], 2, 'Les versements éligibles ouvrent droit à une réduction de 60 %, dans la limite d’un plafond.'],
            ['Une entreprise réalise 2 M€ de CA HT. Quel plafond de versements s’applique au mécénat ?', ['10 000 €', '20 000 €', '40 000 €', '100 000 €'], 1, '5 ‰ de 2 M€ = 10 000 €, inférieur à 20 000 € : on retient le plus élevé des deux, 20 000 €.'],
            ['Que devient la fraction des dons qui dépasse le plafond ?', ['Elle est perdue', 'Elle est reportable sur les cinq exercices suivants', 'Elle est remboursée par l’État', 'Elle devient du sponsoring'], 1, 'L’excédent de versements peut être reporté sur les cinq exercices suivants.'],
            ['Verser de l’argent à un club professionnel en SASP contre un logo sur le maillot est du mécénat.', ['Vrai', 'Faux'], 1, 'C’est une prestation de visibilité au profit d’une société commerciale : c’est du sponsoring.'],
            ['Comment le sponsoring est-il traité fiscalement pour l’entreprise ?', ['Il ouvre droit à une réduction d’impôt de 60 %', 'C’est une charge déductible du résultat', 'Il est interdit de le déduire', 'Il est exonéré de TVA par principe'], 1, 'Le sponsoring est une dépense engagée dans l’intérêt de l’entreprise, donc déductible comme une charge.'],
            ['Un partenariat coûte 200 000 € et génère 260 000 € de gain attribuable. Quel est le ROI ?', ['23 %', '30 %', '60 %', '130 %'], 1, '(260 000 − 200 000) ÷ 200 000 × 100 = 30 %.'],
            ['Que mesure le ROO ?', ['Le résultat d’exploitation', 'L’atteinte d’objectifs non financiers fixés au départ', 'Le coût de l’activation', 'Le chiffre d’affaires du club'], 1, 'Le Return On Objectives évalue notoriété, image, engagement, au regard des objectifs fixés.'],
            ['Pourquoi inclure l’activation dans le coût d’un sponsoring ?', ['Elle est facultative et négligeable', 'Elle représente souvent une dépense importante qui fausse le ROI si on l’oublie', 'Elle est payée par le club', 'Elle est déduite du chiffre d’affaires du sponsor'], 1, 'Sans l’activation, le coût est sous-estimé et le ROI surévalué.'],
            ['Une entreprise de 10 M€ de CA HT verse 30 000 € en mécénat éligible. Quelle réduction d’impôt cette année ?', ['12 000 €', '18 000 €', '30 000 €', '50 000 €'], 1, 'Plafond : 5 ‰ × 10 M€ = 50 000 € ; les 30 000 € sont retenus, 60 % × 30 000 = 18 000 €.'],
            ['Dans le mécénat, les contreparties accordées à l’entreprise doivent rester…', ['Égales au montant du don', 'Dans une disproportion marquée avec le don', 'Supérieures au don', 'Obligatoirement financières'], 1, 'Des contreparties trop importantes requalifieraient l’opération en prestation commerciale.'],
            ['Un partenariat sans objectifs écrits peut être évalué précisément à la fin du contrat.', ['Vrai', 'Faux'], 1, 'Sans objectifs ni KPI fixés au départ, il n’existe aucune référence pour mesurer le retour.'],
          ],
        },
      ],
    },
  ],
}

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
