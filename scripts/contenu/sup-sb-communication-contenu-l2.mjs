// COMMUNICATION ET CRÉATION DE CONTENU — L2 SPORTBIZ.
// Matière `sb-communication-contenu`, classe « L2 sportbiz »
// (bachelor 2e année, Sport Business Program). Les quatre chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// La 1re année a posé les bases (médias, pyramide inversée, communiqué,
// culture graphique) : ici on applique (plan de communication, crise,
// influence et loi de 2023, social media management, copywriting et brief
// créatif, atelier graphique). Les clubs, marques et chiffres des cas
// pratiques sont FICTIFS.

const brut = {
  slug: 'sb-communication-contenu',
  nom: 'Communication et création de contenu',

  titreMigration: 'COMMUNICATION ET CRÉATION DE CONTENU L2 SPORTBIZ (4 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, deuxième année : la matière
sb-communication-contenu (classe « L2 sportbiz »).

Quatre chapitres : communication dans le sport, influence, relations presse et
social media management, techniques rédactionnelles, atelier de création graphique.
Chaque chapitre : une leçon appliquée, un cas pratique résolu et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Communication dans le sport',
          axe: 'Communication et création de contenu — 2e année',
          lecon: {
            titre: 'Construire un plan de communication et tenir dans la crise',
            cours: `Un club, une fédération, une marque ou un événement sportif communiquent en permanence : résultats, transferts, billetterie, partenaires, engagement sociétal. Sans méthode, cette parole part dans tous les sens. Le **plan de communication** lui donne une direction ; la **communication de crise** la protège quand tout dérape.

## Les grandes formes de communication
| Forme | Objet | Exemple dans un club |
| Institutionnelle | L’organisation, ses valeurs, son projet | Présentation du projet de formation du club |
| Commerciale | Les offres à vendre | Campagne de réabonnement |
| Interne | Les salariés, bénévoles, joueurs | Lettre d’information aux équipes |
| Événementielle | Un temps fort | Lancement du nouveau maillot |
| Sociétale | Les engagements RSE | Programme sport et santé dans les quartiers |

Dans le sport, la communication a une contrainte unique : **l’actualité sportive décide du calendrier**. Une défaite le samedi peut rendre inaudible la campagne prévue le dimanche.

## Les étapes du plan de communication
1. **Le diagnostic** : situation, image actuelle, forces et faiblesses, concurrence pour l’attention (autres clubs, autres loisirs).
2. **Les objectifs** : cognitifs (faire connaître), affectifs (faire aimer), conatifs (faire agir), formulés de façon mesurable.
3. **Les cibles** : cœur de cible, cible principale, cibles secondaires et relais d’opinion (journalistes, influenceurs, élus).
4. **Le message** : une idée centrale, une **promesse** et sa **preuve**, un ton.
5. **Les moyens** : médias payés, possédés, gagnés ; hors-média (événements, partenariats).
6. **Le calendrier et le budget**.
7. **L’évaluation** : indicateurs fixés dès le départ.

~ Diagnostic → Objectifs → Cibles → Message → Moyens → Calendrier et budget → Évaluation

> Un bon plan de communication tient sur une phrase : dire quoi, à qui, pour obtenir quoi.

## La communication de crise
Une **crise** est un événement qui **menace la réputation ou l’activité** et dont l’opinion s’empare : comportement violent d’un joueur, incident en tribune, panne de billetterie un jour de finale, accusation de harcèlement, faillite d’un partenaire.

On distingue trois temps.

- **Avant** : cartographier les risques, désigner une **cellule de crise** (dirigeant, communication, juridique, sécurité), préparer des messages d’attente et un porte-parole formé.
- **Pendant** : réagir vite avec un **message d’attente** (on sait, on agit, on revient vers vous), établir les faits, parler d’une seule voix, reconnaître les torts s’il y en a, annoncer des actions concrètes.
- **Après** : analyser ce qui s’est passé, corriger, reconstruire la confiance dans la durée.

!> L’erreur classique : le silence ou le démenti hâtif. Ne rien dire laisse les autres raconter l’histoire ; nier avant d’avoir vérifié les faits transforme un incident en scandale quand la vérité sort.

## Mesurer l’efficacité
On évalue les **retombées** (articles, reprises, ton positif ou négatif), l’**audience** de ses propres canaux, l’**engagement** et surtout l’**effet sur l’objectif** : abonnements vendus, notoriété mesurée par enquête, participants à un événement.

## Cas pratique
Un club fictif de basket féminin de première division veut faire passer son affluence moyenne de **1 500** à **2 000** spectateurs. Budget de communication de la saison : **50 000 €**.

**Analyse.** Le club est apprécié de ses habitués mais peu connu des familles de l’agglomération. L’objectif est d’abord cognitif, puis conatif. Hausse visée : (2 000 − 1 500) ÷ 1 500 × 100 ≈ **33 %**.

**Recommandation.** Message : « Le meilleur spectacle sportif de la ville, en famille. » Répartition du budget :

| Poste | Part | Montant |
| Publicité ciblée sur les réseaux | 40 % | 20 000 € |
| Affichage local | 25 % | 12 500 € |
| Journée portes ouvertes et animations | 20 % | 10 000 € |
| Production de contenus | 15 % | 7 500 € |

Total : 50 000 €. Le club prépare aussi une fiche de crise (panne de billetterie, incident en tribune) avec message d’attente et porte-parole désigné. Évaluation : affluence par match, part de billets « famille », notoriété mesurée avant et après la saison.`,
          },
          questions: [
            ['Quelle est la première étape d’un plan de communication ?', ['Le diagnostic', 'Le choix des médias', 'La rédaction du message', 'L’évaluation'], 0, 'On analyse d’abord la situation avant de fixer des objectifs et de choisir des moyens.'],
            ['Une campagne de réabonnement relève de la communication…', ['Commerciale', 'Institutionnelle', 'Interne', 'De crise'], 0, 'Elle vise à vendre une offre précise : c’est de la communication commerciale.'],
            ['Un objectif de communication conatif vise à…', ['Faire agir la cible', 'Faire connaître la marque', 'Faire aimer la marque', 'Mesurer les retombées'], 0, 'Le conatif porte sur le comportement : acheter, s’abonner, venir.'],
            ['Le message d’attente en situation de crise sert à…', ['Montrer qu’on est informé et qu’on agit, en attendant les faits établis', 'Nier les accusations immédiatement', 'Annoncer des sanctions définitives', 'Remplacer toute autre communication'], 0, 'Il occupe le terrain sans affirmer ce qui n’est pas encore vérifié.'],
            ['Face à une crise, garder le silence est généralement la meilleure stratégie.', ['Vrai', 'Faux'], 1, 'Le silence laisse les autres raconter l’histoire à la place de l’organisation.'],
            ['Qui ne fait normalement pas partie d’une cellule de crise ?', ['Le supporter le plus actif sur les réseaux', 'Le dirigeant', 'Le responsable de la communication', 'Le juriste'], 0, 'La cellule réunit les décideurs et experts internes : direction, communication, juridique, sécurité.'],
            ['Les journalistes et les élus sont, dans un plan de communication, des…', ['Relais d’opinion', 'Cœurs de cible', 'Concurrents', 'Supports possédés'], 0, 'Ils ne sont pas forcément clients mais influencent la cible : ce sont des relais.'],
            ['Un club passe de 1 200 à 1 500 spectateurs de moyenne. Quelle est la hausse ?', ['25 %', '20 %', '30 %', '300 %'], 0, '(1 500 − 1 200) ÷ 1 200 × 100 = 25 %.'],
            ['Un programme sport et santé dans les quartiers relève de la communication…', ['Sociétale', 'Commerciale', 'De crise', 'Interne'], 0, 'Il met en avant les engagements de responsabilité sociale de l’organisation.'],
            ['Dans un message de communication, la preuve sert à…', ['Rendre la promesse crédible', 'Fixer le budget', 'Choisir les cibles', 'Remplacer le slogan'], 0, 'Une promesse sans preuve n’est qu’une affirmation ; la preuve la rend crédible.'],
            ['Dans le sport, l’actualité sportive peut bouleverser le calendrier de communication prévu.', ['Vrai', 'Faux'], 0, 'Un résultat, une blessure ou un transfert peuvent rendre une campagne inaudible ou inadaptée.'],
            ['Sur un budget de 60 000 €, 35 % sont consacrés à la publicité sur les réseaux. Quel montant cela représente-t-il ?', ['21 000 €', '35 000 €', '17 000 €', '25 000 €'], 0, '60 000 × 35 % = 21 000 €.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Influence, relations presse et social media management',
          axe: 'Communication et création de contenu — 2e année',
          lecon: {
            titre: 'Faire parler de soi : influenceurs, journalistes et réseaux',
            cours: `Une organisation sportive ne peut pas tout dire elle-même : elle a besoin que d’autres parlent d’elle. Les **journalistes** apportent la crédibilité, les **influenceurs** l’accès à des communautés, et le **social media management** organise la présence quotidienne sur les réseaux.

## Le marketing d’influence
Le **marketing d’influence** consiste à **s’associer à des créateurs de contenu** pour qu’ils présentent une marque, un produit ou un événement à leur communauté. On classe souvent les influenceurs par taille d’audience.

| Type | Abonnés (ordre de grandeur) | Atout | Limite |
| Nano | moins de 10 000 | Proximité, confiance forte | Portée faible |
| Micro | 10 000 à 100 000 | Communauté engagée et ciblée | Il en faut plusieurs |
| Macro | 100 000 à 1 million | Large portée | Engagement souvent plus faible |
| Méga, célébrités | plus de 1 million | Notoriété massive | Coût élevé, ciblage large |

Le bon choix dépend de l’objectif : la **notoriété** appelle la portée, la **conversion** appelle la confiance et la cohérence avec la cible.

= Taux d’engagement = Interactions ÷ Abonnés × 100

## Le cadre légal : la loi du 9 juin 2023
La France encadre l’**influence commerciale** par une loi du **9 juin 2023**. Ses principes essentiels :

- Toute collaboration rémunérée doit être signalée clairement par la mention **« Publicité »** ou **« Collaboration commerciale »**, visible pendant toute la durée du contenu.
- Les images retouchées ou générées par intelligence artificielle doivent être signalées (« Image retouchée », « Image virtuelle »).
- La promotion de certains produits et services est **interdite** (par exemple la chirurgie esthétique), et celle des **jeux d’argent et paris sportifs** est très encadrée, notamment pour protéger les mineurs.
- Au-delà d’un certain montant, un **contrat écrit** est obligatoire, et l’annonceur peut être tenu **solidairement responsable** des manquements de l’influenceur.

!> L’erreur classique : croire que le produit offert gratuitement n’est pas une rémunération. Un avantage en nature contre un contenu reste une collaboration commerciale à signaler.

## Les relations presse
Les **relations presse** visent à obtenir des **retombées gagnées** (articles, reportages) auprès des journalistes. Les outils : le **communiqué** (vu en 1re année), le **dossier de presse** (plus complet, avec chiffres, biographies, visuels), la **conférence de presse**, l’**accréditation** aux matchs, l’**interview** et la relation suivie avec quelques journalistes clés. Un fichier presse à jour et des visuels prêts à l’emploi font gagner du temps aux rédactions.

> Un journaliste n’est pas un canal publicitaire : il cherche une information, un angle, une histoire. On lui apporte une actualité, pas une réclame.

## Le social media management
Le **social media manager** pilote la présence d’une organisation sur les réseaux sociaux. Ses outils :

1. La **ligne éditoriale** : ce dont on parle, ce dont on ne parle pas, le ton, le rôle de chaque réseau.
2. Le **calendrier éditorial** : le planning des publications, qui croise les temps forts sportifs (matchs, mercato), commerciaux (soldes, nouveau maillot) et les rubriques récurrentes.
3. La **modération** et l’**animation de communauté** : répondre, apaiser, signaler les contenus haineux.
4. Le **reporting** : des indicateurs suivis chaque mois.

Les principaux **KPI sociaux** : la **portée** (comptes touchés), les **impressions** (affichages), le **taux d’engagement**, la **croissance d’abonnés**, le **taux de clic** vers le site et les **conversions**.

## Cas pratique
Une marque fictive de boissons isotoniques dispose de **20 000 €** pour promouvoir un semi-marathon. Deux options : un macro-influenceur (500 000 abonnés, engagement de 1 %) pour 20 000 €, ou dix micro-influenceurs coureurs (30 000 abonnés chacun, engagement de 4 %) à 2 000 € l’un.

**Analyse.** Macro : 500 000 × 1 % = **5 000** interactions, soit 20 000 ÷ 5 000 = **4 €** par interaction. Micro : 10 × 30 000 × 4 % = **12 000** interactions, soit 20 000 ÷ 12 000 ≈ **1,67 €** par interaction. Les micro-influenceurs touchent moins de monde (300 000 abonnés cumulés) mais une cible de coureurs, cohérente avec le produit.

**Recommandation.** Choisir les dix micro-influenceurs, avec un contrat écrit pour chacun, la mention « Collaboration commerciale » sur chaque contenu, un code promo personnel pour mesurer les ventes, et un communiqué aux médias locaux pour compléter par des retombées gagnées.`,
          },
          questions: [
            ['Quelle mention la loi du 9 juin 2023 impose-t-elle sur un contenu d’influence rémunéré ?', ['« Publicité » ou « Collaboration commerciale »', '« Contenu sponsorisé facultatif »', '« Avis personnel »', 'Aucune mention'], 0, 'La collaboration doit être signalée clairement par l’une de ces mentions, pendant toute la durée du contenu.'],
            ['Un compte de 40 000 abonnés obtient 1 600 interactions sur une publication. Quel est son taux d’engagement ?', ['4 %', '25 %', '1,6 %', '40 %'], 0, '1 600 ÷ 40 000 × 100 = 4 %.'],
            ['Un influenceur de 50 000 abonnés se classe généralement parmi les…', ['Micro-influenceurs', 'Nano-influenceurs', 'Macro-influenceurs', 'Méga-influenceurs'], 0, 'Entre 10 000 et 100 000 abonnés, on parle couramment de micro-influenceur.'],
            ['Un produit offert en échange d’une publication n’a pas besoin d’être signalé.', ['Vrai', 'Faux'], 1, 'Un avantage en nature contre un contenu est une collaboration commerciale à signaler.'],
            ['Quel document de relations presse est le plus complet ?', ['Le dossier de presse', 'Le communiqué de presse', 'Le tweet', 'L’accréditation'], 0, 'Le dossier de presse rassemble chiffres, biographies, historique et visuels, quand le communiqué annonce une seule actualité.'],
            ['La ligne éditoriale d’un compte définit…', ['Les sujets traités, le ton et le rôle de chaque réseau', 'Les horaires de bureau du community manager', 'Le budget publicitaire annuel', 'La liste des journalistes'], 0, 'Elle fixe ce dont on parle, comment on en parle et sur quel réseau.'],
            ['Que distingue-t-on entre portée et impressions ?', ['La portée compte les comptes touchés, les impressions les affichages', 'Ce sont deux mots pour la même chose', 'La portée compte les clics, les impressions les ventes', 'Les impressions ne concernent que la presse papier'], 0, 'Un même compte peut voir une publication plusieurs fois : impressions ≥ portée.'],
            ['Pour un objectif de conversion auprès d’une cible précise, on privilégie souvent…', ['Des micro-influenceurs cohérents avec la cible', 'Une célébrité généraliste', 'Une campagne d’affichage national', 'Aucun influenceur'], 0, 'La confiance et la cohérence de la communauté comptent plus que la portée brute pour faire agir.'],
            ['Le calendrier éditorial d’un club croise notamment…', ['Les temps forts sportifs, commerciaux et les rubriques récurrentes', 'Uniquement les dates de match', 'Les congés des salariés', 'Les résultats financiers'], 0, 'Il planifie les publications autour du sportif, du commercial et des rendez-vous réguliers.'],
            ['Une campagne de 6 000 € génère 3 000 interactions. Quel est le coût par interaction ?', ['2 €', '0,5 €', '20 €', '3 €'], 0, '6 000 ÷ 3 000 = 2 € par interaction.'],
            ['L’annonceur peut être tenu solidairement responsable des manquements d’un influenceur qu’il rémunère.', ['Vrai', 'Faux'], 0, 'La loi de 2023 prévoit une responsabilité solidaire entre l’annonceur et l’influenceur.'],
            ['Quel est l’apport principal des relations presse par rapport à la publicité ?', ['La crédibilité d’un tiers indépendant', 'Le contrôle total du message', 'Un coût proportionnel aux clics', 'Une diffusion garantie'], 0, 'Un article est jugé plus crédible qu’une publicité, mais l’organisation ne maîtrise ni sa parution ni son contenu.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Techniques rédactionnelles',
          axe: 'Communication et création de contenu — 2e année',
          lecon: {
            titre: 'Écrire pour convaincre : copywriting, SEO et brief créatif',
            cours: `En 1re année, tu as appris à écrire clair : pyramide inversée, 5W, communiqué de presse. En 2e année, l’écriture devient un **outil de performance** : un texte doit faire cliquer, s’inscrire, acheter, être trouvé sur un moteur de recherche, ou guider le travail d’un graphiste. C’est le métier de **concepteur-rédacteur** et de **copywriter**.

## Le ton de marque
Avant d’écrire, on fixe le **ton de marque** (*tone of voice*) : la manière constante dont une organisation s’exprime. Il se décrit par quelques couples « on est… mais pas… ».

| On est | Mais pas | Exemple de phrase |
| Passionné | Excessif | « Ce derby, on l’attend depuis six mois. » |
| Direct | Agressif | « Places limitées : réserve maintenant. » |
| Accessible | Familier à l’excès | « Viens vivre ton premier match avec nous. » |

Le ton peut varier selon le réseau, mais la personnalité reste la même.

## Les structures de copywriting
Le **copywriting** est l’écriture qui pousse à l’action. Deux structures très utilisées :

- **PAS** : **Problème**, **Agitation**, **Solution**. On nomme un problème du lecteur, on en montre les conséquences, puis on apporte la solution.
- **AIDA**, vue en 1re année, appliquée au texte : un titre qui capte l’attention, un développement qui crée l’intérêt et le désir, un **appel à l’action** (*call to action*, CTA) final.

Un bon titre suit souvent la règle des **4U** : **Utile**, **Urgent**, **Unique**, **Ultra-spécifique**. « Dernières places pour le derby de samedi : −20 % jusqu’à minuit » coche les quatre cases ; « Venez au match » n’en coche aucune.

> Un appel à l’action efficace commence par un verbe et dit exactement ce qui se passe au clic : « Je réserve ma place », pas « Cliquez ici ».

## Écrire pour être trouvé : le SEO rédactionnel
Le **référencement naturel** dépend beaucoup du texte. Les règles de base :

1. Partir de l’**intention de recherche** : que veut vraiment l’internaute qui tape « maillot domicile enfant » ? Acheter, comparer, vérifier une taille ?
2. Placer le **mot-clé principal** dans la balise **title**, le titre principal de la page et le premier paragraphe.
3. Rédiger une **méta-description** incitative : elle s’affiche sous le lien dans les résultats et pousse au clic.
4. Structurer avec des intertitres et écrire des paragraphes courts.
5. Écrire d’abord **pour l’humain** : un texte bourré de mots-clés est pénalisé et illisible.

!> L’erreur classique : copier la description du fabricant sur chaque fiche produit. Le texte est identique sur des dizaines de sites, il n’apporte rien au lecteur et rien au référencement.

## Tester plutôt que deviner
L’**A/B test** compare deux versions d’un texte (objet d’e-mail, titre, bouton) envoyées à deux groupes comparables. La version qui obtient le meilleur résultat est retenue.

= Taux d’ouverture = E-mails ouverts ÷ E-mails délivrés × 100

= Taux de clic = Clics ÷ E-mails délivrés × 100

## Le brief créatif
Le **brief créatif** est le document qui **transmet une commande** à un graphiste, un vidéaste ou une agence. Il tient sur une page et répond à des questions précises : contexte, objectif, cible, **message unique**, ton, contraintes (formats, charte, mentions légales), livrables, délai, budget. Un brief flou produit des allers-retours coûteux ; un brief précis fait gagner des jours.

## Cas pratique
Un club fictif de handball prépare sa campagne de réabonnement par e-mail auprès de **40 000 contacts**. Il teste deux objets sur 20 000 contacts chacun.

- Objet A : « Réabonnement 2026-2027 ouvert » → **22 %** d’ouverture, **3 %** de clics.
- Objet B : « Ta place au derby est réservée… jusqu’au 15 juin » → **28 %** d’ouverture, **4,5 %** de clics.

**Analyse.** Clics A = 20 000 × 3 % = **600** ; clics B = 20 000 × 4,5 % = **900**, soit 50 % de clics en plus. L’objet B est personnel (« ta place »), spécifique (le derby) et urgent (une date limite).

**Recommandation.** Retenir B pour les relances, et réécrire le corps de l’e-mail en PAS : le problème (« les meilleures places partent en premier »), l’agitation (« l’an dernier, la tribune centrale était complète en dix jours »), la solution (réabonnement anticipé), puis un bouton « Je garde ma place ».`,
          },
          questions: [
            ['Que signifie la structure PAS en copywriting ?', ['Problème, Agitation, Solution', 'Prix, Avantage, Service', 'Présentation, Argument, Signature', 'Promesse, Action, Satisfaction'], 0, 'On nomme un problème, on en montre les conséquences, puis on apporte la solution.'],
            ['Quel appel à l’action est le plus efficace ?', ['« Je réserve ma place »', '« Cliquez ici »', '« En savoir plus éventuellement »', '« Lien »'], 0, 'Un bon CTA commence par un verbe et dit exactement ce qui se passe au clic.'],
            ['La règle des 4U pour un titre regroupe…', ['Utile, Urgent, Unique, Ultra-spécifique', 'Universel, Unifié, Usuel, Utopique', 'Urbain, Unique, Utile, Uniforme', 'Urgent, Usuel, Universel, Uni'], 0, 'Un titre performant apporte un bénéfice, une urgence, une singularité et de la précision.'],
            ['Sur 10 000 e-mails délivrés, 2 500 sont ouverts. Quel est le taux d’ouverture ?', ['25 %', '4 %', '2,5 %', '40 %'], 0, '2 500 ÷ 10 000 × 100 = 25 %.'],
            ['La méta-description d’une page sert surtout à…', ['Donner envie de cliquer dans les résultats de recherche', 'Remplacer le contenu de la page', 'Cacher des mots-clés au lecteur', 'Fixer le prix du produit'], 0, 'Elle s’affiche sous le lien dans les résultats et incite au clic.'],
            ['Répéter le mot-clé le plus souvent possible améliore toujours le référencement.', ['Vrai', 'Faux'], 1, 'Le bourrage de mots-clés rend le texte illisible et peut être pénalisé par les moteurs.'],
            ['Un A/B test consiste à…', ['Comparer deux versions d’un texte sur deux groupes comparables', 'Relire un texte deux fois', 'Traduire un texte en deux langues', 'Envoyer le même e-mail deux fois'], 0, 'On mesure laquelle des deux versions obtient le meilleur résultat.'],
            ['Le ton de marque se définit utilement par des couples du type…', ['« On est… mais pas… »', '« Prix bas, marge haute »', '« Avant, après »', '« Question, réponse »'], 0, 'Ces couples fixent une personnalité et ses limites, par exemple direct mais pas agressif.'],
            ['Quel élément n’a pas sa place dans un brief créatif ?', ['Le résultat final déjà dessiné par le commanditaire', 'La cible', 'Le message unique', 'Les formats à livrer'], 0, 'Le brief donne le cadre et les contraintes ; c’est au créatif de proposer la réponse visuelle.'],
            ['Avant de rédiger une page optimisée pour le SEO, on part de…', ['L’intention de recherche de l’internaute', 'La longueur maximale du texte', 'La couleur du site', 'Le nombre de concurrents'], 0, 'Comprendre ce que veut l’internaute permet d’écrire la réponse qu’il cherche.'],
            ['Copier la description du fabricant sur ses fiches produits est une bonne pratique de référencement.', ['Vrai', 'Faux'], 1, 'Un texte identique sur des dizaines de sites n’apporte rien au lecteur ni au référencement.'],
            ['20 000 e-mails délivrés génèrent 700 clics. Quel est le taux de clic ?', ['3,5 %', '7 %', '0,35 %', '35 %'], 0, '700 ÷ 20 000 × 100 = 3,5 %.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Atelier de création graphique',
          axe: 'Communication et création de contenu — 2e année',
          lecon: {
            titre: 'Du brief au kit de visuels : produire vite et juste',
            cours: `La culture graphique de 1re année (couleur, typographie, composition, charte) devient ici une **méthode de production**. Un club publie des dizaines de visuels par semaine : annonce de match, composition d’équipe, score en direct, score final, joueur du match, anniversaires, offres partenaires. Sans méthode, chaque visuel prend du temps et la marque perd sa cohérence.

## Du brief à la livraison
Un projet graphique suit un enchaînement précis.

~ Brief → Moodboard → Pistes créatives → Choix et ajustements → Déclinaisons → Livraison

1. **Le brief** : objectif, cible, message, contraintes, formats, délai (voir les techniques rédactionnelles).
2. **Le moodboard** (planche de tendances) : une sélection d’images, couleurs, typographies et textures qui fixe **l’univers visuel** avant de dessiner. Il permet de valider une direction avec le client en quelques minutes.
3. **Les pistes créatives** : deux ou trois propositions différentes, pas dix variantes de la même idée.
4. **Le choix et les ajustements**, puis les **déclinaisons** dans tous les formats.

> Le moodboard évite le pire malentendu : découvrir après trois jours de travail que le client imaginait autre chose.

## La charte graphique appliquée
La **charte graphique** fixe les règles d’usage de l’identité visuelle. En production, elle se traduit par des règles concrètes :

- **Le logo** : versions autorisées (couleur, blanc, noir), **zone de protection** autour de lui, taille minimale, déformations interdites.
- **Les couleurs** : codes **RVB** pour l’écran, **CMJN** pour l’impression, références de nuancier pour les couleurs exactes.
- **Les typographies** : une pour les titres, une pour le texte, avec leurs graisses.
- **Les éléments graphiques** : motifs, formes, traitement photo (détourage, filtre, cadrage des joueurs).

!> L’erreur classique : étirer un logo pour le faire entrer dans un format ou changer sa couleur « parce que ça rend mieux sur ce fond ». On utilise la version prévue par la charte, jamais une version bricolée.

## Les déclinaisons de formats
Un même visuel doit exister dans plusieurs formats, chacun avec ses proportions.

| Usage | Proportion | Dimensions courantes en pixels |
| Story, Reels, TikTok | 9:16 | 1080 × 1920 |
| Publication portrait Instagram | 4:5 | 1080 × 1350 |
| Publication carrée | 1:1 | 1080 × 1080 |
| Miniature vidéo YouTube | 16:9 | 1280 × 720 |

On ne se contente pas de recadrer : on **recompose**. En 9:16, on garde des **zones de sécurité** en haut et en bas, où l’interface de l’application masque le contenu (nom du compte, boutons, légende).

## Les templates : produire en série
Un **template** (gabarit) est un modèle réutilisable où seuls les éléments variables changent : photo du joueur, score, adversaire, date. Il garantit la **cohérence** et fait gagner un temps considérable les jours de match, quand le score final doit être publié dans la minute.

## Lisibilité et accessibilité
Un visuel sur réseau social est vu en une seconde, sur petit écran. Règles : **un message principal**, une hiérarchie nette (le score avant le reste), peu de texte, et un **contraste suffisant** entre texte et fond. Les recommandations d’accessibilité du web (WCAG) demandent un rapport de contraste d’au moins **4,5:1** pour un texte de taille normale.

## Cas pratique
Un club fictif de football de troisième division publie **6 visuels par journée** (annonce, composition, mi-temps, score final, joueur du match, remerciements partenaires) sur **34 journées**. Chaque visuel créé de zéro prend **45 minutes** ; avec un template, **15 minutes**.

**Analyse.** Nombre de visuels = 6 × 34 = **204**. Sans template : 204 × 45 = 9 180 minutes, soit **153 heures**. Avec template : 204 × 15 = 3 060 minutes, soit **51 heures**. Gain : 153 − 51 = **102 heures** sur la saison.

**Recommandation.** Investir en début de saison dans un kit de six templates, chacun décliné en 9:16, 4:5 et 1:1, construit à partir d’un moodboard validé par la direction et conforme à la charte (logo en version prévue, couleurs RVB, deux typographies). Les heures gagnées servent à produire des contenus vidéo, plus engageants.`,
          },
          questions: [
            ['À quoi sert un moodboard ?', ['Fixer l’univers visuel d’un projet avant de dessiner', 'Calculer le budget du projet', 'Imprimer les visuels finaux', 'Remplacer la charte graphique'], 0, 'La planche de tendances valide une direction visuelle rapidement, avant la production.'],
            ['Quelles dimensions correspondent à une story au format 9:16 ?', ['1080 × 1920 pixels', '1080 × 1080 pixels', '1280 × 720 pixels', '1080 × 1350 pixels'], 0, '1080 × 1920 respecte la proportion verticale 9:16.'],
            ['Pour une impression, on utilise les codes couleur…', ['CMJN', 'RVB', 'Hexadécimaux uniquement', 'Aucun code'], 0, 'Le CMJN correspond aux encres d’impression ; le RVB est réservé aux écrans.'],
            ['La zone de protection d’un logo est…', ['L’espace libre minimal à laisser autour de lui', 'La partie du logo qu’on peut couper', 'Le dépôt de la marque à l’INPI', 'Le fond coloré obligatoire'], 0, 'Aucun autre élément ne doit empiéter sur cet espace, pour que le logo reste lisible.'],
            ['On peut étirer un logo pour l’adapter à un format si le résultat semble plus joli.', ['Vrai', 'Faux'], 1, 'La charte interdit les déformations : on utilise une version prévue du logo, jamais une version bricolée.'],
            ['Pourquoi garder des zones de sécurité en haut et en bas d’un visuel 9:16 ?', ['L’interface de l’application y masque le contenu', 'Pour réduire le poids du fichier', 'Parce que la loi l’impose', 'Pour placer obligatoirement le logo'], 0, 'Nom du compte, boutons et légende recouvrent ces zones : le message important doit rester au centre.'],
            ['Un template est…', ['Un modèle réutilisable où seuls les éléments variables changent', 'Une police de caractères', 'Un logiciel de retouche', 'Un type de papier d’impression'], 0, 'Le gabarit garantit la cohérence et accélère la production en série.'],
            ['Quel rapport de contraste minimal les WCAG recommandent-elles pour un texte de taille normale ?', ['4,5:1', '1,5:1', '2:1', '10:1'], 0, 'Le seuil de 4,5:1 assure une lecture confortable pour le plus grand nombre.'],
            ['Combien de pistes créatives présente-t-on généralement à un client ?', ['Deux ou trois propositions différentes', 'Une seule, sans alternative', 'Une vingtaine de variantes proches', 'Aucune avant la livraison'], 0, 'Quelques pistes vraiment distinctes permettent un choix clair sans noyer le client.'],
            ['Un club publie 5 visuels par journée sur 30 journées, à 20 minutes chacun. Combien d’heures cela représente-t-il ?', ['50 heures', '150 heures', '100 heures', '30 heures'], 0, '5 × 30 = 150 visuels ; 150 × 20 = 3 000 minutes, soit 50 heures.'],
            ['Décliner un visuel du format carré au format 9:16 se résume à un simple recadrage.', ['Vrai', 'Faux'], 1, 'On recompose le visuel pour sa nouvelle proportion et ses zones de sécurité, au lieu de seulement le recadrer.'],
            ['Sur un visuel de score final, quel élément doit dominer la hiérarchie visuelle ?', ['Le score', 'La liste des partenaires', 'La date de création du club', 'Le texte des mentions légales'], 0, 'Le visuel est vu en une seconde : l’information principale doit être lue en premier.'],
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
