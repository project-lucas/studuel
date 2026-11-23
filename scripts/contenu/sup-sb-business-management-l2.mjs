// BUSINESS ET MANAGEMENT — L2 SPORTBIZ.
// Matière `sb-business-management`, classe « L2 sportbiz » (bachelor 2e année,
// Sport Business Program). Les cinq chapitres suivent le programme : un titre
// modifié là-bas doit l’être ici (le titre est la clé du chapitre en base).
//
// La 1re année a posé les bases (4P, SWOT, PAC, seuil de rentabilité, sources du
// droit, CDD du sportif, droit à l’image). Ici on approfondit : Ansoff et pipeline
// B2B, négociation raisonnée, management d’équipe, lecture du compte de résultat
// et du bilan, contrats commerciaux du sport. Tous les clubs, marques et montants
// des cas pratiques sont FICTIFS.

const brut = {
  slug: 'sb-business-management',
  nom: 'Business et management',

  titreMigration: 'BUSINESS ET MANAGEMENT L2 SPORTBIZ (5 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, deuxième année : la matière
sb-business-management (classe « L2 sportbiz »).

Cette migration installe les 5 chapitres du programme : stratégie de développement
commercial, négociation commerciale, management opérationnel, gestion, culture
juridique. Chaque chapitre : une leçon appliquée au sport, un cas pratique résolu
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Stratégie de développement commercial',
          axe: 'Business et management — 2e année',
          lecon: {
            titre: 'Choisir où croître et remplir son pipeline B2B',
            cours: `En 1re année, le plan d’action commerciale répondait à la question « comment vendre ? ». La **stratégie de développement commercial** se place un cran au-dessus : **où chercher la croissance**, auprès de quels clients, avec quelles offres, et comment organiser la vente pour que les contrats tombent régulièrement. Dans un club ou une agence, l’essentiel de cette croissance vient du **B2B** : partenariats, hospitalités, séminaires, naming.

## La matrice d’Ansoff : quatre routes de croissance
Proposée par Igor Ansoff en 1957, la matrice croise **les marchés** (actuels ou nouveaux) et **les produits** (actuels ou nouveaux).

| Stratégie | Marché | Produit | Exemple pour un club |
| Pénétration | Actuel | Actuel | Vendre plus de loges aux entreprises déjà partenaires |
| Développement de marché | Nouveau | Actuel | Proposer les loges aux entreprises du département voisin |
| Développement de produit | Actuel | Nouveau | Créer une offre de séminaires au stade les jours sans match |
| Diversification | Nouveau | Nouveau | Lancer une section esport pour un public de gamers |

Le **risque augmente** à mesure qu’on s’éloigne de ce que l’on connaît : la pénétration est la route la plus sûre, la diversification la plus risquée, car l’organisation ne maîtrise ni le client ni l’offre.

> Une stratégie de croissance commence presque toujours par la pénétration : vendre davantage à ceux qui vous connaissent déjà coûte moins cher que conquérir des inconnus.

## Le B2B du sport : ce que l’on vend vraiment
Une entreprise n’achète pas « une loge » : elle achète **un outil pour atteindre ses propres objectifs**. On distingue quatre grandes familles de bénéfices.

- **Les hospitalités** : recevoir clients et prospects dans un cadre émotionnel, fidéliser, conclure des affaires.
- **La visibilité** : présence de la marque sur les maillots, panneaux, écrans, réseaux.
- **L’activation** : jeux-concours, contenus, produits co-brandés qui exploitent le partenariat.
- **La RSE et la marque employeur** : actions dans les quartiers, places offertes aux salariés.

Vendre en B2B, c’est donc d’abord **comprendre l’objectif du décideur** (directeur marketing, dirigeant de PME, DRH) avant de lui proposer un « package ».

## Prospecter avec méthode
La prospection ne consiste pas à appeler tout l’annuaire. On définit d’abord le **client idéal** : secteur, taille, implantation locale, budget probable, proximité avec les valeurs du club. On constitue ensuite un **fichier qualifié**, puis une **séquence de contacts** : mail personnalisé, appel, invitation à un match, rendez-vous.

~ Ciblage → Premier contact → Découverte des besoins → Proposition → Négociation → Signature

Chaque étape a son taux de passage. Les suivre permet de savoir où le processus fuit.

## Le pipeline commercial
Le **pipeline** est la photographie de toutes les affaires en cours, rangées par étape. À chaque étape on associe une **probabilité de signature**. La **valeur pondérée** du pipeline donne une prévision réaliste du chiffre d’affaires à venir.

= Valeur pondérée = Somme des (montant de chaque affaire × probabilité de signature)

!> L’erreur classique : additionner les montants bruts des affaires en cours et les présenter comme le chiffre d’affaires de la saison. Une affaire en phase de découverte n’a qu’une faible chance d’aboutir ; seule la valeur pondérée est un prévisionnel honnête.

Un bon commercial suit aussi la **durée du cycle de vente** (souvent plusieurs mois pour un partenariat) et la **taille moyenne des contrats**. Les grands comptes reçoivent un suivi dédié, le **key account management** : un interlocuteur unique, un bilan de saison, une proposition de renouvellement préparée bien avant l’échéance.

## Cas pratique
Un club de basket fictif de première division veut gagner **200 000 €** de nouvelles recettes B2B la saison prochaine. Son pipeline actuel :

| Étape | Affaires | Montant moyen | Probabilité |
| Découverte | 20 | 10 000 € | 10 % |
| Proposition envoyée | 12 | 12 000 € | 40 % |
| Négociation | 6 | 15 000 € | 70 % |

**Calcul.** Découverte : 20 × 10 000 × 0,10 = **20 000 €**. Proposition : 12 × 12 000 × 0,40 = **57 600 €**. Négociation : 6 × 15 000 × 0,70 = **63 000 €**. Valeur pondérée : **140 600 €**. Le montant brut, lui, atteint 200 000 + 144 000 + 90 000 = 434 000 €, un chiffre trompeur.

Il manque 200 000 − 140 600 = **59 400 €**. Une nouvelle affaire entrant en découverte vaut en moyenne 10 000 × 0,10 = 1 000 € pondérés : il faut donc environ **60 nouveaux prospects qualifiés**.

**Recommandation.** Pénétration d’abord : proposer une montée en gamme (loge plutôt que siège VIP) aux partenaires actuels, qui signent plus vite. Développement de produit ensuite : une offre « séminaire et match » pour les jours de semaine. Prospection ciblée des PME locales du secteur du bâtiment et de la banque, avec une invitation à un match comme premier rendez-vous. Revue du pipeline chaque lundi.`,
          },
          questions: [
            ['Dans la matrice d’Ansoff, vendre un produit existant sur un nouveau marché s’appelle…', ['La pénétration de marché', 'Le développement de marché', 'Le développement de produit', 'La diversification'], 1, 'Le produit reste le même, seul le marché change : c’est le développement de marché.'],
            ['Quelle stratégie d’Ansoff est en principe la plus risquée ?', ['La pénétration', 'Le développement de marché', 'Le développement de produit', 'La diversification'], 3, 'La diversification combine un nouveau produit et un nouveau marché, deux inconnues à la fois.'],
            ['Un club propose à ses partenaires actuels de passer d’un siège VIP à une loge. Quelle stratégie d’Ansoff applique-t-il ?', ['Pénétration de marché', 'Développement de marché', 'Diversification', 'Intégration verticale'], 0, 'Il vend davantage une offre existante (l’hospitalité) à ses clients actuels : c’est de la pénétration.'],
            ['Un club de football crée une offre de séminaires d’entreprise dans son stade les jours sans match, pour ses partenaires. C’est…', ['De la pénétration', 'Du développement de produit', 'Du développement de marché', 'De la diversification'], 1, 'Le marché (les entreprises partenaires) est connu, l’offre est nouvelle : développement de produit.'],
            ['Trois affaires de 20 000 € chacune sont en négociation avec une probabilité de 50 %. Quelle est leur valeur pondérée ?', ['10 000 €', '30 000 €', '60 000 €', '120 000 €'], 1, '3 × 20 000 × 0,5 = 30 000 €.'],
            ['La somme des montants bruts des affaires en cours est une bonne prévision du chiffre d’affaires.', ['Vrai', 'Faux'], 1, 'Toutes les affaires ne signeront pas ; seule la valeur pondérée par la probabilité donne un prévisionnel réaliste.'],
            ['Que recouvre le key account management ?', ['La gestion des clés du stade', 'Le suivi dédié des clients les plus importants', 'La prospection téléphonique de masse', 'Le calcul du seuil de rentabilité'], 1, 'Les grands comptes reçoivent un interlocuteur unique et un suivi personnalisé pour sécuriser leur renouvellement.'],
            ['Par quoi commence une prospection B2B bien menée ?', ['Appeler le plus d’entreprises possible', 'Définir le profil du client idéal', 'Envoyer la grille tarifaire à tout le fichier', 'Baisser les prix'], 1, 'On cible d’abord les entreprises qui ont le plus de chances d’acheter, puis on construit le fichier.'],
            ['Une entreprise qui invite ses meilleurs clients en loge cherche surtout…', ['De la visibilité télévisée', 'Un outil de relation client et de fidélisation', 'Une réduction d’impôt', 'Un droit de vote au club'], 1, 'L’hospitalité sert à recevoir, fidéliser et conclure des affaires dans un cadre émotionnel.'],
            ['Il manque 30 000 € pondérés et une nouvelle affaire en découverte vaut 8 000 € avec 10 % de probabilité. Combien de prospects faut-il ajouter ?', ['4', '30', '38', '300'], 2, 'Une affaire vaut 8 000 × 0,10 = 800 € pondérés ; 30 000 ÷ 800 = 37,5, soit 38 prospects.'],
            ['L’activation d’un partenariat désigne…', ['La signature du contrat', 'Les actions qui exploitent le partenariat au-delà du simple logo', 'Le paiement de la première échéance', 'La résiliation anticipée'], 1, 'Jeux-concours, contenus, produits co-brandés : l’activation fait vivre le partenariat auprès du public.'],
            ['Suivre le taux de passage entre chaque étape du processus de vente permet de repérer où les affaires se perdent.', ['Vrai', 'Faux'], 0, 'Un taux de passage faible à une étape précise signale le point à corriger (relance, proposition, prix).'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Négociation commerciale',
          axe: 'Business et management — 2e année',
          lecon: {
            titre: 'Négocier un partenariat sans y laisser sa marge',
            cours: `Négocier, c’est **rechercher un accord entre deux parties qui ont des intérêts en partie communs et en partie opposés**. Dans le sport business, on négocie tout le temps : un contrat de partenariat, le prix d’une loge, un contrat de prestation avec un traiteur, les droits d’un événement. Une bonne négociation ne se gagne pas à la table : elle se **prépare**.

## Préparer : objectif, prix de réserve, MESORE
Avant tout rendez-vous, on fixe trois repères.

- **L’objectif** : le résultat ambitieux mais défendable que l’on vise.
- **Le prix de réserve** (ou point de rupture) : la limite au-delà de laquelle on préfère ne pas conclure.
- **La MESORE**, ou **BATNA** en anglais (*Best Alternative To a Negotiated Agreement*) : la **meilleure solution de rechange** si la négociation échoue.

La MESORE détermine le **pouvoir de négociation** : plus votre solution de rechange est bonne, moins vous avez besoin de l’accord, et plus vous pouvez tenir vos positions. Le prix de réserve se fixe donc au regard de la MESORE.

> Ne négociez jamais sans connaître votre solution de rechange : c’est elle qui vous dit quand il faut savoir dire non.

## La ZOPA, zone d’accord possible
La **ZOPA** (*Zone Of Possible Agreement*) est **l’intervalle entre le prix de réserve du vendeur et celui de l’acheteur**. Si le vendeur ne descend pas sous 250 000 € et que l’acheteur peut monter jusqu’à 300 000 €, la ZOPA va de 250 000 à 300 000 €. Si les deux prix de réserve ne se chevauchent pas, il n’y a pas d’accord possible sur le seul prix : il faut ajouter d’autres éléments à la discussion.

= ZOPA = de prix de réserve du vendeur à prix de réserve de l’acheteur

## La méthode de Harvard : la négociation raisonnée
Formalisée par Roger Fisher et William Ury dans *Getting to Yes* (1981), la **négociation raisonnée** repose sur quatre principes.

1. **Traiter séparément les personnes et le problème** : être doux avec les personnes, ferme sur le fond.
2. **Se concentrer sur les intérêts, pas sur les positions** : derrière « je ne paierai pas plus de 200 000 € » se cache peut-être une contrainte de budget annuel, que l’on peut lever en étalant le paiement.
3. **Imaginer des options à bénéfice mutuel** : élargir le gâteau avant de le partager (durée, activation, places, contenus).
4. **S’appuyer sur des critères objectifs** : prix de marché, audiences mesurées, contrats comparables.

## Concessions et contreparties
Une concession ne se donne jamais : **elle s’échange**. La formule de base est conditionnelle : « **si** vous vous engagez sur trois saisons, **alors** je peux revoir le prix annuel ». Trois règles complètent la méthode.

- Faire des **concessions décroissantes** (10 000 €, puis 5 000 €, puis 2 000 €) pour signaler qu’on approche de sa limite.
- Céder d’abord sur ce qui **coûte peu et vaut beaucoup** pour l’autre (places en tribune, visite du centre d’entraînement).
- Garder une **monnaie d’échange** pour la fin.

!> L’erreur classique : accorder une remise dès la première objection sur le prix. L’acheteur comprend que le prix n’était pas sérieux et en demande davantage, sans rien donner en échange.

## Traiter les objections
L’objection n’est pas un refus : c’est souvent une **demande d’information ou de réassurance**. La méthode **CRAC** aide à la traiter.

| Étape | Ce que l’on fait | Exemple |
| Creuser | Questionner pour comprendre | « Trop cher par rapport à quoi ? » |
| Reformuler | Montrer qu’on a compris | « Si je comprends bien, c’est le budget de cette année qui coince » |
| Argumenter | Répondre au vrai frein | « On peut étaler sur deux exercices » |
| Contrôler | Vérifier que l’objection est levée | « Cela répond-il à votre inquiétude ? » |

## Cas pratique
Un club de rugby fictif négocie un partenariat maillot avec une banque régionale. Côté club : objectif **350 000 € par an**, MESORE une offre ferme d’un énergéticien à **240 000 €**, prix de réserve fixé à **250 000 €**. Côté banque (inconnu du club) : budget maximal **300 000 €**, MESORE un partenariat avec un club de handball à 280 000 €.

**Analyse.** La ZOPA va de 250 000 à 300 000 €. L’objectif du club est hors de portée sur le seul prix. En creusant, le club découvre l’intérêt réel de la banque : recruter de jeunes clients et valoriser son engagement local.

**Recommandation.** Proposer **285 000 € par an sur trois saisons** au lieu d’un an, soit 855 000 € sécurisés, en échange d’options à faible coût pour le club : une opération « première licence offerte » dans les écoles de rugby, des contenus vidéo avec les joueurs, 20 places par match pour les jeunes clients de la banque. Le club reste au-dessus de son prix de réserve, la banque sous son budget, et chacun obtient ce qui compte pour lui.`,
          },
          questions: [
            ['Que signifie MESORE ?', ['Meilleure solution de rechange', 'Marge estimée sur résultat', 'Méthode de sortie de réunion', 'Montant estimé de remise'], 0, 'La MESORE, équivalent de la BATNA anglaise, est la meilleure option si la négociation échoue.'],
            ['Plus la MESORE d’un négociateur est solide…', ['Plus il doit céder vite', 'Plus son pouvoir de négociation est fort', 'Moins il doit préparer le rendez-vous', 'Plus la ZOPA disparaît'], 1, 'Celui qui dispose d’une bonne alternative a moins besoin de l’accord et peut tenir ses positions.'],
            ['Le vendeur ne descend pas sous 80 000 € ; l’acheteur peut aller jusqu’à 95 000 €. Quelle est la ZOPA ?', ['De 0 à 80 000 €', 'De 80 000 à 95 000 €', 'De 95 000 à 175 000 €', 'Il n’y a pas de ZOPA'], 1, 'La ZOPA est l’intervalle entre les deux prix de réserve : de 80 000 à 95 000 €.'],
            ['Le vendeur exige au moins 120 000 € ; l’acheteur ne peut dépasser 100 000 €. Sur le seul prix…', ['La ZOPA va de 100 000 à 120 000 €', 'Il n’existe pas de zone d’accord', 'L’accord se fera à 110 000 €', 'L’acheteur est obligé de céder'], 1, 'Les prix de réserve ne se chevauchent pas : il faut ajouter d’autres éléments (durée, contreparties) pour créer un accord.'],
            ['Lequel de ces principes appartient à la méthode de Harvard ?', ['Ne jamais faire de concession', 'Se concentrer sur les intérêts plutôt que sur les positions', 'Annoncer son prix de réserve dès le début', 'Gagner le plus possible au détriment de l’autre'], 1, 'La négociation raisonnée cherche les intérêts cachés derrière les positions affichées.'],
            ['Qui sont les auteurs de Getting to Yes, ouvrage fondateur de la négociation raisonnée ?', ['Philip Kotler et Kevin Keller', 'Roger Fisher et William Ury', 'Igor Ansoff et Michael Porter', 'Paul Hersey et Ken Blanchard'], 1, 'Roger Fisher et William Ury, du Harvard Negotiation Project, ont publié Getting to Yes en 1981.'],
            ['Une concession bien menée se formule plutôt ainsi…', ['« D’accord, je baisse de 10 %. »', '« Si vous signez pour trois saisons, alors je revois le prix annuel. »', '« C’est mon dernier prix, à prendre ou à laisser. »', '« Je vous fais un geste sans condition. »'], 1, 'Une concession s’échange contre une contrepartie, d’où la forme conditionnelle « si… alors ».'],
            ['Des concessions décroissantes (10 000 €, puis 5 000 €, puis 2 000 €) signalent à l’autre partie qu’on approche de sa limite.', ['Vrai', 'Faux'], 0, 'La taille des concessions qui diminue montre que la marge de manœuvre se réduit.'],
            ['Dans la méthode CRAC, que signifie le C final ?', ['Conclure', 'Contrôler', 'Concéder', 'Comparer'], 1, 'Après avoir creusé, reformulé et argumenté, on contrôle que l’objection est bien levée.'],
            ['Un prospect dit « c’est trop cher ». Quelle est la meilleure première réaction ?', ['Accorder immédiatement une remise', 'Demander « trop cher par rapport à quoi ? »', 'Mettre fin au rendez-vous', 'Répéter le prix plus lentement'], 1, 'Il faut d’abord creuser pour comprendre le vrai frein avant d’y répondre.'],
            ['Accorder une remise dès la première objection renforce la crédibilité du prix annoncé.', ['Vrai', 'Faux'], 1, 'Céder tout de suite laisse penser que le prix n’était pas sérieux et invite à demander davantage.'],
            ['Un partenaire signe 285 000 € par an sur trois saisons. Quel montant total le club sécurise-t-il ?', ['285 000 €', '570 000 €', '855 000 €', '950 000 €'], 2, '285 000 × 3 = 855 000 €.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Management opérationnel',
          axe: 'Business et management — 2e année',
          lecon: {
            titre: 'Animer une équipe au quotidien',
            cours: `Le **management opérationnel** est le management **du quotidien et du terrain** : organiser le travail d’une équipe, répartir les tâches, suivre l’avancement, motiver et corriger. Il se distingue du management stratégique, qui fixe les grandes orientations. En sortie de bachelor, on devient vite responsable d’une équipe de billetterie, d’un pôle partenariats ou d’une équipe de bénévoles sur un événement : c’est ce métier-là.

## Adapter son style : le management situationnel
Paul Hersey et Ken Blanchard ont montré qu’**il n’existe pas de style de management idéal** : le bon style dépend de **l’autonomie du collaborateur** sur la tâche concernée, c’est-à-dire de sa compétence et de sa motivation.

| Style | Comportement du manager | Pour quel collaborateur |
| Directif | Dit quoi faire, comment, et contrôle de près | Débutant, peu compétent sur la tâche |
| Persuasif | Explique, convainc, reste présent | En progression, encore hésitant |
| Participatif | Écoute, associe aux décisions, soutient | Compétent mais manquant de confiance |
| Délégatif | Fixe l’objectif et laisse faire | Compétent et motivé, autonome |

Un même collaborateur peut appeler un style directif sur une tâche nouvelle et un style délégatif sur une tâche qu’il maîtrise.

> Le bon manager ne choisit pas un style une fois pour toutes : il choisit, pour chaque personne et chaque tâche, le style dont elle a besoin aujourd’hui.

## Fixer des objectifs et déléguer
Un objectif d’équipe est **SMART** (vu en 1re année) et décliné en objectifs individuels. **Déléguer**, c’est **confier à un collaborateur une mission avec l’autorité et les moyens de la réaliser**, tout en restant responsable du résultat devant sa propre hiérarchie.

1. Choisir la bonne personne et la bonne mission.
2. Expliquer l’objectif, le délai, les moyens et le niveau d’autonomie.
3. Convenir des points d’étape.
4. Laisser faire, sans reprendre la main au premier écart.
5. Faire le bilan et reconnaître le travail accompli.

La **matrice RACI** clarifie qui fait quoi sur un projet : **R**éalise, **A**pprouve (celui qui rend des comptes, un seul par tâche), **C**onsulté, **I**nformé.

!> L’erreur classique : déléguer une tâche sans déléguer l’autorité. Le collaborateur doit revenir demander l’accord à chaque étape, perd du temps et se démotive ; ce n’est pas de la délégation, c’est de l’exécution sous contrôle.

## Prioriser et planifier
La **matrice d’Eisenhower** classe les tâches selon deux critères, l’urgence et l’importance : ce qui est **important et urgent** se fait tout de suite, **important et non urgent** se planifie, **urgent et peu important** se délègue, **ni urgent ni important** s’abandonne.

Pour un projet, le **diagramme de Gantt** place chaque tâche sur une ligne du temps, avec sa durée et ses dépendances. Le **chemin critique** est la suite de tâches qui ne peuvent prendre aucun retard sans retarder la fin du projet.

## Réunions et feedback
Une réunion utile a **un objectif, un ordre du jour, une durée, un animateur** et se termine par un **relevé de décisions** : qui fait quoi, pour quand. La réunion d’équipe hebdomadaire courte vaut mieux qu’une longue réunion mensuelle.

Le **feedback** se donne vite, en privé quand il est correctif, et porte sur des faits. La méthode **DESC** structure un recadrage : **D**écrire les faits, **E**xprimer leur effet, **S**pécifier ce que l’on attend, présenter les **C**onséquences positives du changement.

## Cas pratique
Léa, 23 ans, devient responsable billetterie d’un club de handball fictif. Son équipe : Hugo, vendeur expérimenté et autonome ; Inès, arrivée il y a un mois ; Malik, bon technicien mais démotivé depuis qu’il a été écarté d’un projet. Objectif : passer de **2 000 à 2 400 abonnés** avant la reprise, soit **+20 %**.

**Analyse.** Les profils appellent des styles différents : délégatif pour Hugo, directif pour Inès sur la vente par téléphone, participatif pour Malik, compétent mais à remobiliser.

**Recommandation.** Confier à Hugo la campagne entreprises avec un objectif de 150 abonnements et un point toutes les deux semaines. Former Inès avec un script d’appel et une écoute de ses premiers appels, objectif 100 abonnements. Associer Malik au choix du nouvel outil de billetterie et lui confier le tableau de bord des ventes, objectif 150 abonnements par la relance des anciens abonnés. Total visé : 150 + 100 + 150 = **400 abonnements**. Une réunion de 30 minutes chaque lundi, avec un relevé de décisions, et une matrice RACI partagée pour la campagne.`,
          },
          questions: [
            ['Selon Hersey et Blanchard, le style de management doit dépendre…', ['De la personnalité du manager uniquement', 'De l’autonomie du collaborateur sur la tâche', 'Du chiffre d’affaires de l’entreprise', 'De l’ancienneté du manager'], 1, 'Le management situationnel adapte le style à la compétence et à la motivation du collaborateur pour chaque tâche.'],
            ['Quel style convient à un collaborateur débutant sur une tâche nouvelle ?', ['Délégatif', 'Participatif', 'Directif', 'Laisser-faire total'], 2, 'Le débutant a besoin d’instructions précises et d’un suivi rapproché : style directif.'],
            ['Un collaborateur compétent et motivé, autonome sur sa mission, appelle plutôt un style…', ['Directif', 'Persuasif', 'Délégatif', 'Autoritaire'], 2, 'On fixe l’objectif et on laisse faire : le style délégatif valorise son autonomie.'],
            ['Dans une matrice RACI, combien de personnes doivent être « A » (approuve) pour une tâche ?', ['Aucune', 'Une seule', 'Deux au minimum', 'Toute l’équipe'], 1, 'Un seul responsable final par tâche évite la dilution des responsabilités.'],
            ['Quand un manager délègue une mission, il n’est plus du tout responsable du résultat.', ['Vrai', 'Faux'], 1, 'Le manager délègue l’autorité et la tâche, mais reste responsable du résultat devant sa hiérarchie.'],
            ['Dans la matrice d’Eisenhower, une tâche importante mais non urgente doit être…', ['Faite immédiatement', 'Planifiée', 'Déléguée', 'Abandonnée'], 1, 'Important et non urgent : on lui réserve un créneau dans l’agenda pour qu’elle ne devienne pas urgente.'],
            ['Que désigne le chemin critique d’un projet ?', ['Les tâches les plus coûteuses', 'La suite de tâches dont tout retard retarde la fin du projet', 'Les tâches confiées au manager', 'Les tâches facultatives'], 1, 'Les tâches du chemin critique n’ont aucune marge : leur retard se répercute sur la date de fin.'],
            ['Que signifie le D de la méthode DESC ?', ['Décider', 'Décrire les faits', 'Déléguer', 'Démontrer'], 1, 'On commence par décrire objectivement les faits, sans jugement.'],
            ['Un feedback correctif se donne de préférence…', ['En réunion devant toute l’équipe', 'En privé, rapidement et sur des faits', 'Par écrit plusieurs semaines après', 'Uniquement lors de l’entretien annuel'], 1, 'Le recadrage en privé, proche des faits, est mieux reçu et plus utile.'],
            ['Une équipe de billetterie passe de 2 000 à 2 400 abonnés. Quelle est la hausse ?', ['+4 %', '+16,7 %', '+20 %', '+40 %'], 2, '(2 400 − 2 000) ÷ 2 000 × 100 = 20 %.'],
            ['Une réunion efficace se termine par un relevé de décisions précisant qui fait quoi et pour quand.', ['Vrai', 'Faux'], 0, 'Sans relevé de décisions, les actions ne sont ni attribuées ni suivies.'],
            ['Déléguer une tâche en exigeant une validation à chaque étape revient surtout à…', ['Une délégation exemplaire', 'Une exécution sous contrôle qui démotive', 'Un style délégatif', 'Une matrice RACI'], 1, 'Sans autorité déléguée, le collaborateur n’a pas de marge et perd en motivation.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Gestion',
          axe: 'Business et management — 2e année',
          lecon: {
            titre: 'Lire le compte de résultat et le bilan d’une organisation sportive',
            cours: `Un responsable commercial ou un chef de projet doit savoir lire les **comptes** de son organisation : savoir si elle gagne de l’argent, d’où il vient, si elle peut payer ses dettes et financer ses projets. Deux documents suffisent pour commencer : le **compte de résultat**, qui raconte l’année, et le **bilan**, qui photographie le patrimoine à une date.

## Le compte de résultat simplifié
Le **compte de résultat** confronte les **produits** (ce que l’organisation a gagné sur l’exercice) et les **charges** (ce qu’elle a consommé). La différence est le **résultat** : un bénéfice s’il est positif, une perte s’il est négatif.

= Résultat = Produits − Charges

On distingue les opérations d’**exploitation** (l’activité courante : billetterie, partenariats, salaires), les opérations **financières** (intérêts d’emprunt) et les opérations **exceptionnelles**. Dans un club professionnel, les mutations de joueurs pèsent souvent lourd et se lisent à part.

!> L’erreur classique : confondre chiffre d’affaires et bénéfice, ou résultat et trésorerie. Un club peut afficher un bénéfice et manquer de liquidités si ses partenaires paient tard.

## Les soldes intermédiaires de gestion
Les **SIG** décomposent la formation du résultat, étape par étape.

1. **Marge commerciale** = ventes de marchandises − coût d’achat des marchandises vendues (la boutique).
2. **Valeur ajoutée** = marge commerciale + production vendue (billetterie, partenariats, prestations) − consommations externes (sous-traitance, loyers, énergie).
3. **Excédent brut d’exploitation (EBE)** = valeur ajoutée + subventions d’exploitation − impôts et taxes − charges de personnel.
4. **Résultat d’exploitation** = EBE − dotations aux amortissements et provisions (+ autres produits, − autres charges).
5. **Résultat net** = résultat d’exploitation + résultat financier + résultat exceptionnel − impôt sur les bénéfices.

> L’EBE mesure ce que l’activité courante rapporte avant toute question de financement et d’investissement : c’est l’indicateur préféré des banquiers.

## Le bilan simplifié
Le **bilan** présente à gauche l’**actif** (ce que l’organisation possède ou ce qu’on lui doit) et à droite le **passif** (comment ces biens sont financés). Les deux totaux sont toujours égaux.

| Actif | Passif |
| Immobilisations : tribunes, matériel, logiciels | Capitaux propres : apports, réserves, résultat |
| Stocks : maillots et produits de la boutique | Dettes financières : emprunts bancaires |
| Créances : partenaires et clients qui n’ont pas encore payé | Dettes d’exploitation : fournisseurs, salaires, charges sociales |
| Trésorerie : banque et caisse | Produits constatés d’avance : abonnements encaissés pour des matchs à venir |

## Fonds de roulement, BFR et trésorerie
= Fonds de roulement (FR) = Capitaux propres + Dettes financières − Immobilisations

= BFR = Stocks + Créances − Dettes d’exploitation (et produits constatés d’avance)

= Trésorerie nette = FR − BFR

Le **fonds de roulement** est l’excédent de ressources stables après financement des investissements. Le **besoin en fonds de roulement** est l’argent immobilisé par le décalage entre encaissements et décaissements. Un club qui encaisse ses **abonnements en début de saison** dispose d’une ressource : son BFR peut être faible, voire négatif.

## Quelques ratios simples
| Ratio | Calcul | Ce qu’il dit |
| Taux de marge d’EBE | EBE ÷ chiffre d’affaires | La rentabilité de l’activité courante |
| Rentabilité nette | Résultat net ÷ chiffre d’affaires | Ce qui reste sur 100 € vendus |
| Autonomie financière | Capitaux propres ÷ total du bilan | La part financée par les propriétaires |
| Liquidité générale | Actif circulant ÷ dettes à court terme | La capacité à payer les dettes proches |

## Cas pratique
Un club de volley fictif, en k€. Produits : billetterie 600, partenariats 1 200, ventes de la boutique 200, subventions d’exploitation 400. Charges : achats de marchandises 120, charges externes 500, impôts et taxes 40, personnel 1 500, dotations aux amortissements 100, charges financières 20, impôt sur les sociétés 30.

**SIG.** Marge commerciale : 200 − 120 = **80**. Valeur ajoutée : 80 + 1 800 − 500 = **1 380**. EBE : 1 380 + 400 − 40 − 1 500 = **240**. Résultat d’exploitation : 240 − 100 = **140**. Résultat net : 140 − 20 − 30 = **90**. Le chiffre d’affaires vaut 1 800 + 200 = **2 000** (les subventions n’en font pas partie) : taux de marge d’EBE 240 ÷ 2 000 = **12 %**, rentabilité nette 90 ÷ 2 000 = **4,5 %**.

**Bilan.** Immobilisations 800, stocks 50, créances 350, trésorerie 100 ; capitaux propres 500, emprunts 400, dettes d’exploitation 250, abonnements encaissés d’avance 150. Total : **1 300** de chaque côté.

FR = 500 + 400 − 800 = **100**. BFR = 50 + 350 − 250 − 150 = **0**. Trésorerie = 100 − 0 = **100**, ce qui correspond bien à la banque. Autonomie financière : 500 ÷ 1 300 ≈ **38,5 %**. Liquidité générale : 500 ÷ 400 = **1,25**.

**Recommandation.** Le club est rentable mais ses **créances partenaires (350)** sont élevées : facturer un acompte à la signature et un échéancier trimestriel ferait baisser le BFR et grossir la trésorerie, utile avant d’investir dans un nouvel écran géant.`,
          },
          questions: [
            ['Le compte de résultat décrit…', ['Le patrimoine à une date donnée', 'Les produits et les charges d’un exercice', 'Uniquement les mouvements de la banque', 'La liste des actionnaires'], 1, 'Le compte de résultat raconte l’année ; le bilan photographie le patrimoine à une date.'],
            ['Valeur ajoutée 1 000 k€, subventions d’exploitation 200 k€, impôts et taxes 50 k€, charges de personnel 900 k€. Quel est l’EBE ?', ['50 k€', '250 k€', '350 k€', '1 150 k€'], 1, 'EBE = 1 000 + 200 − 50 − 900 = 250 k€.'],
            ['Une boutique vend 300 k€ de marchandises achetées 180 k€. Quelle est la marge commerciale ?', ['120 k€', '180 k€', '300 k€', '480 k€'], 0, 'Marge commerciale = 300 − 180 = 120 k€.'],
            ['Capitaux propres 600, dettes financières 300, immobilisations 700. Quel est le fonds de roulement ?', ['100', '200', '900', '1 600'], 1, 'FR = 600 + 300 − 700 = 200.'],
            ['Stocks 40, créances 260, dettes d’exploitation 220. Quel est le BFR ?', ['20', '80', '300', '520'], 1, 'BFR = 40 + 260 − 220 = 80.'],
            ['Avec un fonds de roulement de 200 et un BFR de 80, la trésorerie nette vaut…', ['80', '120', '200', '280'], 1, 'Trésorerie nette = FR − BFR = 200 − 80 = 120.'],
            ['Dans le bilan, les abonnements encaissés en juillet pour des matchs à venir apparaissent…', ['À l’actif, en créances', 'Au passif, en produits constatés d’avance', 'Dans les immobilisations', 'Dans les capitaux propres'], 1, 'L’argent est reçu mais le service reste à rendre : c’est une ressource inscrite au passif.'],
            ['Un club bénéficiaire ne peut jamais manquer de trésorerie.', ['Vrai', 'Faux'], 1, 'Résultat et trésorerie diffèrent : des partenaires qui paient tard peuvent vider la banque d’un club bénéficiaire.'],
            ['Capitaux propres 400 k€ pour un total de bilan de 1 600 k€. Quelle est l’autonomie financière ?', ['4 %', '25 %', '40 %', '400 %'], 1, '400 ÷ 1 600 = 0,25, soit 25 %.'],
            ['Résultat net 60 k€ pour un chiffre d’affaires de 1 500 k€. Quelle est la rentabilité nette ?', ['0,4 %', '4 %', '6 %', '25 %'], 1, '60 ÷ 1 500 = 0,04, soit 4 %.'],
            ['Les subventions d’exploitation font partie du chiffre d’affaires.', ['Vrai', 'Faux'], 1, 'Le chiffre d’affaires ne comprend que les ventes de biens et de services ; les subventions s’ajoutent plus bas, dans le calcul de l’EBE.'],
            ['Quel levier fait baisser le BFR d’un club ?', ['Allonger le délai de paiement accordé aux partenaires', 'Facturer un acompte à la signature des partenariats', 'Augmenter les stocks de la boutique', 'Payer les fournisseurs plus tôt'], 1, 'Encaisser plus tôt réduit les créances, donc le besoin en fonds de roulement.'],
          ],
        },

        // ---------------------------------------------------------------- 5
        {
          titre: 'Culture juridique',
          axe: 'Business et management — 2e année',
          lecon: {
            titre: 'Les contrats commerciaux du sport',
            cours: `En 1re année, on a vu les sources du droit, les structures des clubs et les conditions de validité d’un contrat. En 2e année, on passe aux **contrats que l’on négocie et que l’on rédige** dans le sport business : parrainage, partenariat, licence de marque, mandat d’agent, droits de l’organisateur, billetterie.

## Parrainage et partenariat
Le **contrat de parrainage** (sponsoring) est un contrat par lequel une entreprise apporte **de l’argent, des produits ou des services** à un club, un athlète ou un événement, **en échange de contreparties** : visibilité, hospitalités, droit d’utiliser des signes et des images. C’est un échange commercial, à distinguer du **mécénat**, qui est un soutien sans contrepartie équivalente et ouvre droit à une réduction d’impôt.

Le terme **contrat de partenariat** désigne en pratique un parrainage enrichi : activation, contenus communs, engagements RSE, parfois exclusivité sectorielle. Les clauses à surveiller :

- **L’objet et les contreparties**, listées précisément (emplacements, nombre de places, contenus).
- **L’exclusivité** : le club s’interdit de signer avec un concurrent du partenaire dans le même secteur.
- **La durée**, le renouvellement et un éventuel **droit de préférence** au profit du partenaire sortant.
- **Les clauses de performance ou de relégation** : une descente de division réduit souvent le montant.
- **La clause d’image et de moralité**, qui permet de sortir du contrat en cas de scandale.
- **La résiliation** et ses conséquences financières.

Certains secteurs sont encadrés : la **loi Évin** interdit le parrainage par les marques d’alcool et de tabac.

## La licence de marque
Par une **licence**, le titulaire d’une marque (le club, la fédération) **autorise** un licencié à l’exploiter, par exemple pour fabriquer et vendre des produits dérivés, **sans lui en transférer la propriété**. C’est la différence avec la **cession**, qui vend la marque. La licence fixe les **produits** autorisés, le **territoire**, la **durée**, l’exclusivité éventuelle, le contrôle de qualité et la **redevance**, souvent un pourcentage des ventes avec un minimum garanti. On l’inscrit au registre de l’INPI pour la rendre opposable aux tiers.

= Redevance due = le plus élevé entre (Ventes HT × Taux de redevance) et le Minimum garanti

## L’agent sportif
L’**agent sportif** met en relation un sportif ou un entraîneur et un club en vue d’un contrat. En France, le Code du sport impose : une **licence d’agent** délivrée par la **fédération délégataire** après examen, un **contrat écrit** avec son client, et un plafond de rémunération de **10 % du montant du contrat** conclu. **Aucune rémunération** ne peut être versée à l’occasion d’un contrat concernant un **sportif mineur**. Exercer sans licence est une infraction pénale.

!> L’erreur classique : croire que l’agent peut toucher une commission des deux côtés. Il agit pour le compte d’une seule partie, et le contrat précise laquelle le rémunère.

## Les droits de l’organisateur
Le **Code du sport** reconnaît aux fédérations et aux organisateurs la **propriété du droit d’exploitation** des manifestations qu’ils organisent : retransmission, images, paris. Ce droit fonde la vente des **droits audiovisuels** et permet d’agir contre l’**ambush marketing**, le marketing d’embuscade d’une marque qui s’associe à un événement sans en être partenaire.

## La billetterie et le consommateur
Vendre un billet à un particulier, c’est conclure un contrat de consommation : information claire sur le **prix total**, frais compris, avant le paiement. En ligne, le **droit de rétractation de 14 jours** ne s’applique pas aux **prestations de loisirs fournies à une date déterminée**, ce qui couvre un billet de match. En cas d’annulation de l’événement, le billet doit en revanche être remboursé.

Le **Code pénal** punit d’une **amende de 15 000 €** (30 000 € en récidive) la **revente habituelle de billets sans l’autorisation de l’organisateur**, par exemple sur une plateforme non agréée.

> Avant de signer : qui détient les droits, que reçoit exactement chaque partie, comment sort-on du contrat ?

| Contrat | Ce que l’on obtient | Clause sensible |
| Parrainage, partenariat | Visibilité, hospitalités, activation | Exclusivité, relégation |
| Licence de marque | Droit d’exploiter une marque | Redevance, minimum garanti |
| Mandat d’agent | Accompagnement dans une négociation | Commission plafonnée à 10 % |
| Billet | Accès à un événement daté | Pas de rétractation, revente encadrée |

## Cas pratique
Une marque fictive de boissons isotoniques veut s’associer à un club de football de deuxième division : maillot, produits co-brandés, et un attaquant de 19 ans comme ambassadeur.

**Analyse.** Le maillot relève d’un **contrat de partenariat** : prévoir l’exclusivité « boissons sans alcool », une baisse de 20 % en cas de relégation et une clause de moralité. Les gourdes co-brandées supposent une **licence de marque** du club : redevance de 8 % des ventes HT avec un minimum garanti de 20 000 €. Si les ventes atteignent 300 000 €, la redevance vaut 300 000 × 8 % = **24 000 €** ; si elles ne sont que de 150 000 €, elles donneraient 12 000 €, et le club touche le minimum de **20 000 €**. L’attaquant, majeur, signe un contrat d’image individuel, distinct de son contrat de travail ; son agent licencié, si le contrat vaut 3 saisons × 50 000 €, soit 150 000 €, touchera au plus **15 000 €**.

**Recommandation.** Trois contrats distincts, chacun avec ses contreparties, sa durée et sa sortie, relus par un juriste avant signature.`,
          },
          questions: [
            ['Qu’est-ce qui distingue le parrainage du mécénat ?', ['Le parrainage est réservé aux associations', 'Le parrainage prévoit des contreparties commerciales, le mécénat non', 'Le mécénat est interdit dans le sport', 'Il n’y a aucune différence'], 1, 'Le parrainage est un échange commercial (visibilité contre argent) ; le mécénat est un soutien sans contrepartie équivalente.'],
            ['Une clause d’exclusivité sectorielle dans un contrat de partenariat signifie que…', ['Le partenaire est le seul à pouvoir assister aux matchs', 'Le club ne signe pas avec un concurrent du partenaire dans le même secteur', 'Le partenaire ne peut pas sponsoriser d’autres clubs', 'Le contrat ne peut pas être résilié'], 1, 'Le club s’engage à ne pas associer un concurrent direct du partenaire, par exemple une autre banque.'],
            ['Quelle loi interdit le parrainage sportif par les marques d’alcool ?', ['La loi Évin', 'La loi Toubon', 'La loi Bosman', 'La loi Macron'], 0, 'La loi Évin de 1991 encadre la publicité pour l’alcool et interdit le parrainage par ces marques.'],
            ['Par une licence de marque, le club…', ['Vend définitivement sa marque', 'Autorise un tiers à exploiter sa marque sans lui en transférer la propriété', 'Renonce à sa marque', 'Dépose une nouvelle marque'], 1, 'La licence est une autorisation d’exploitation ; la cession, elle, transfère la propriété.'],
            ['Redevance de 10 % des ventes HT, minimum garanti 30 000 €, ventes de 250 000 €. Combien touche le club ?', ['25 000 €', '30 000 €', '55 000 €', '250 000 €'], 1, '10 % × 250 000 = 25 000 €, inférieur au minimum garanti : le club touche 30 000 €.'],
            ['Quel est le plafond de rémunération d’un agent sportif fixé par le Code du sport ?', ['5 % du montant du contrat', '10 % du montant du contrat', '20 % du montant du contrat', 'Aucun plafond'], 1, 'La rémunération de l’agent ne peut excéder 10 % du montant du contrat conclu.'],
            ['Un agent sportif peut être rémunéré pour le contrat professionnel d’un joueur de 16 ans.', ['Vrai', 'Faux'], 1, 'Aucune rémunération ne peut être versée à l’occasion d’un contrat concernant un sportif mineur.'],
            ['Qui délivre la licence d’agent sportif en France ?', ['Le ministère de la Justice', 'La fédération délégataire de la discipline', 'La CNIL', 'Le club employeur'], 1, 'La licence est délivrée par la fédération délégataire, après un examen.'],
            ['Une marque qui s’associe à un grand événement sans en être partenaire officiel pratique…', ['Le naming', 'L’ambush marketing', 'Le mécénat', 'La licence croisée'], 1, 'Le marketing d’embuscade profite de l’événement sans payer les droits ; l’organisateur peut agir grâce à son droit d’exploitation.'],
            ['Un billet de match acheté en ligne par un particulier…', ['Bénéficie toujours de 14 jours de rétractation', 'N’ouvre pas de droit de rétractation, car c’est un loisir à date déterminée', 'Peut être revendu librement à n’importe quel prix', 'N’a pas à afficher les frais avant paiement'], 1, 'Les prestations de loisirs fournies à une date déterminée sont exclues du droit de rétractation.'],
            ['La revente habituelle de billets sans l’autorisation de l’organisateur est une infraction pénale en France.', ['Vrai', 'Faux'], 0, 'Le Code pénal la punit d’une amende de 15 000 €, portée à 30 000 € en récidive.'],
            ['Un joueur signe un contrat de 3 saisons à 80 000 € par saison. Quelle commission maximale peut toucher son agent ?', ['8 000 €', '16 000 €', '24 000 €', '48 000 €'], 2, 'Montant du contrat : 3 × 80 000 = 240 000 € ; 10 % donnent 24 000 €.'],
          ],
        },
      ],
    },
  ],
}

// Les bonnes réponses des QCM à quatre options sont réparties par une rotation
// déterministe (position de la question + rang du chapitre) : la source garde la
// lecture naturelle, le quiz sert des positions variées. Les UUID de questions ne
// dépendent ni des options ni de leur ordre. Les vrai/faux restent inchangés.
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
