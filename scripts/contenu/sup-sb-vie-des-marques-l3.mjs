// VIE DES MARQUES — L3 SPORTBIZ.
// Matière `sb-vie-des-marques`, classe « L3 sportbiz »
// (bachelor 3e année, Sport Business Program). Les cinq chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// La 1re année a vu la RSE, les sources du droit, les contrats et le droit à
// l’image : ici on aborde la marque en responsabilité — budgets et ROI, RSE
// et greenwashing, tendances, antidopage et intégrité, conformité juridique
// (concurrence, marques, propriété intellectuelle, RGPD, organisateur).
// Les marques et chiffres des cas pratiques sont FICTIFS.

const brut = {
  slug: 'sb-vie-des-marques',
  nom: 'Vie des marques',

  titreMigration: 'VIE DES MARQUES L3 SPORTBIZ (5 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, troisième année : la matière
sb-vie-des-marques (classe « L3 sportbiz »).

Cette migration installe les 5 chapitres du programme : gestion des budgets,
durabilité dans le sport, tendances et société, antidopage et corruption, culture
juridique. Chaque chapitre : une leçon, un cas pratique résolu (chiffré quand le
chapitre s’y prête) et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Gestion des budgets',
          axe: 'Vie des marques — 3e année',
          lecon: {
            titre: 'Allouer, suivre et rentabiliser le budget marketing',
            cours: `Le budget marketing d’une marque de sport finance tout ce qui la fait connaître et vendre : campagnes, sponsoring, ambassadeurs, contenus, événements, outils. Le **chef de produit** ou le **brand manager** n’a pas seulement à le dépenser : il doit l’**allouer** avec méthode, en **suivre les écarts** et prouver ce qu’il **rapporte**.

## Fixer l’enveloppe
Plusieurs méthodes servent à déterminer le montant global.

| Méthode | Principe | Limite |
| Pourcentage du chiffre d’affaires | Une part fixe des ventes passées ou prévues | Le budget baisse quand les ventes baissent, au moment où il faudrait relancer |
| Alignement sur la concurrence | Dépenser comme les concurrents | Copie une stratégie qui n’est pas la sienne |
| Objectifs et tâches | Chiffrer les actions nécessaires pour atteindre les objectifs | Plus long, mais le plus rigoureux |
| Ressources disponibles | Ce qu’il reste après les autres dépenses | Ne relie pas le budget aux objectifs |

La méthode **objectifs et tâches** est la plus défendable devant une direction financière : chaque euro est relié à un résultat attendu.

## Allouer le budget
L’allocation répartit l’enveloppe entre **produits**, **marchés**, **canaux** et **périodes**. Elle suit le calendrier commercial : rentrée, fêtes, début de saison sportive, grands événements. Une règle empirique souvent citée consiste à consacrer environ **70 %** aux actions éprouvées, **20 %** à leur amélioration et **10 %** à des tests nouveaux ; c’est un repère, pas une loi.

On distingue aussi les dépenses **de travail** (médias, activations qui touchent le client) et les dépenses **de fonctionnement** (production, agences, outils) : si les secondes deviennent trop lourdes, le message touche moins de monde.

## Suivre les écarts
Le budget se pilote dans un **tableau de suivi** mensuel : prévu, engagé (commandé), réalisé (facturé), écart.

= Écart = réalisé − prévu
= Écart en % = (réalisé − prévu) ÷ prévu × 100

Pour une dépense, un écart **positif est défavorable** (on a dépensé plus que prévu) ; pour une recette, un écart positif est favorable. Il faut ensuite **expliquer** l’écart (prix plus élevé, volume plus important, action non prévue) et décider : compenser sur un autre poste, demander une rallonge, ou revoir l’objectif. En cours d’année, le **reforecast** met à jour la prévision de fin d’exercice.

!> Dépenser tout le budget en fin d’année pour « ne pas le perdre » est une mauvaise pratique : elle fausse la mesure et affaiblit la crédibilité de l’équipe marketing.

## Mesurer le retour
Le **ROI marketing** compare ce que l’action a rapporté à ce qu’elle a coûté. Il doit se calculer sur la **marge** générée, et non sur le chiffre d’affaires, et sur les ventes **incrémentales**, c’est-à-dire celles qui n’auraient pas eu lieu sans l’action.

= ROI marketing = (marge brute incrémentale − coût de l’action) ÷ coût de l’action × 100
= ROAS = chiffre d’affaires généré par la publicité ÷ dépenses publicitaires

Le **ROAS** est un indicateur rapide pour la publicité en ligne, mais il ignore les coûts du produit. Les actions d’image (sponsoring, notoriété) se mesurent aussi par des indicateurs intermédiaires : notoriété, considération, préférence.

> Un ROAS de 4 peut cacher une perte si la marge du produit est faible : on décide sur la marge, pas sur le chiffre d’affaires.

## Cas pratique
*Smash*, marque fictive de raquettes de padel, dispose d’un budget marketing annuel de **500 000 €**. Au premier semestre, une campagne digitale a coûté **80 000 €** et généré **320 000 €** de chiffre d’affaires incrémental, avec un taux de marge brute de **45 %**.

Analyse : ROAS = 320 000 ÷ 80 000 = **4**. Marge brute incrémentale = 320 000 × 0,45 = **144 000 €**. ROI = (144 000 − 80 000) ÷ 80 000 × 100 = **80 %**.

Par ailleurs, le poste influence était prévu à **60 000 €** et atteint **72 000 €** : écart = 72 000 − 60 000 = **+ 12 000 €**, soit 12 000 ÷ 60 000 × 100 = **+ 20 %**, défavorable. L’analyse montre que deux créateurs ont été ajoutés en cours de route sans mesure dédiée.

Recommandation : reconduire la campagne digitale, rentable, au second semestre ; compenser le dépassement influence en réduisant de 12 000 € un poste d’affichage peu mesurable ; exiger un code promo par créateur pour mesurer chaque partenariat ; présenter un reforecast à la direction.`,
          },
          questions: [
            ['Quelle méthode de fixation du budget relie chaque euro à un objectif chiffré ?', ['Le pourcentage du chiffre d’affaires', 'L’alignement sur la concurrence', 'La méthode objectifs et tâches', 'Les ressources disponibles'], 2, 'On chiffre les actions nécessaires pour atteindre les objectifs.'],
            ['Quel défaut présente la méthode du pourcentage du chiffre d’affaires ?', ['Elle est interdite', 'Le budget baisse quand les ventes baissent, alors qu’il faudrait relancer', 'Elle est impossible à calculer', 'Elle ignore le chiffre d’affaires'], 1, 'Elle rend le marketing procyclique.'],
            ['La règle 70/20/10 d’allocation est une obligation légale.', ['Vrai', 'Faux'], 1, 'C’est un repère empirique, pas une règle de droit.'],
            ['Une dépense prévue à 40 000 € est réalisée à 46 000 €. Quel est l’écart en pourcentage ?', ['+ 6 %', '+ 15 %', '+ 13 %', '− 15 %'], 1, '(46 000 − 40 000) ÷ 40 000 × 100 = 15 %.'],
            ['Pour un poste de dépense, un écart positif (réalisé supérieur au prévu) est…', ['Favorable', 'Défavorable', 'Neutre', 'Impossible'], 1, 'On a dépensé plus que prévu.'],
            ['Qu’est-ce qu’un reforecast ?', ['Le budget de l’année précédente', 'La mise à jour en cours d’année de la prévision de fin d’exercice', 'Un audit fiscal', 'Un contrat avec une agence'], 1, 'Il ajuste la prévision à la réalité observée.'],
            ['Le ROI marketing doit se calculer de préférence sur…', ['Le chiffre d’affaires total de la marque', 'La marge brute incrémentale générée', 'Le nombre d’abonnés', 'Le budget total'], 1, 'La marge incrémentale reflète ce que l’action a vraiment rapporté.'],
            ['Une campagne coûte 50 000 € et génère 200 000 € de chiffre d’affaires. Quel est son ROAS ?', ['2', '4', '0,25', '150'], 1, '200 000 ÷ 50 000 = 4.'],
            ['Une campagne de 50 000 € génère 150 000 € de marge brute incrémentale. Quel est son ROI ?', ['100 %', '200 %', '300 %', '50 %'], 1, '(150 000 − 50 000) ÷ 50 000 × 100 = 200 %.'],
            ['Un ROAS supérieur à 1 garantit toujours une action rentable.', ['Vrai', 'Faux'], 1, 'Le ROAS ignore le coût du produit : avec une marge faible, l’action peut perdre de l’argent.'],
            ['Les ventes incrémentales sont…', ['Toutes les ventes de la période', 'Les ventes qui n’auraient pas eu lieu sans l’action', 'Les ventes à l’étranger', 'Les ventes soldées'], 1, 'On isole l’effet propre de l’action marketing.'],
            ['Comment mesurer précisément l’apport de chaque créateur de contenu partenaire ?', ['Par le nombre d’abonnés du créateur', 'Par un code promo ou un lien suivi propre à chacun', 'Par le prix payé', 'Par la satisfaction de l’équipe'], 1, 'Un code ou lien dédié attribue les ventes à chaque partenariat.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Durabilité dans le sport',
          axe: 'Vie des marques — 3e année',
          lecon: {
            titre: 'Construire une stratégie RSE crédible',
            cours: `En 1re année, on a défini la RSE. En 3e année, on se place dans la peau d’une marque d’articles de sport qui doit **bâtir une stratégie de durabilité** crédible, la mettre en œuvre dans ses produits et la communiquer **sans greenwashing**, dans un cadre légal de plus en plus strict.

## Partir des impacts réels
Une stratégie RSE sérieuse commence par une **analyse de matérialité** : identifier les enjeux qui comptent vraiment, pour l’entreprise et pour ses parties prenantes. La logique de **double matérialité** croise deux regards : l’impact de l’entreprise sur l’environnement et la société, et l’impact des enjeux de durabilité sur l’entreprise (risques, coûts, opportunités). C’est l’approche retenue par la directive européenne **CSRD** sur le reporting de durabilité, dont le calendrier et le périmètre ont été revus par l’Union européenne depuis 2025.

Pour le climat, on mesure les émissions selon trois périmètres.

| Périmètre | Contenu | Exemple pour une marque de sport |
| Scope 1 | Émissions directes | Chauffage des sièges, véhicules de l’entreprise |
| Scope 2 | Énergie achetée | Électricité des magasins et entrepôts |
| Scope 3 | Toutes les autres émissions indirectes | Matières premières, fabrication chez les fournisseurs, transport, usage et fin de vie des produits |

Pour une marque d’équipements, le **scope 3** représente en général l’essentiel des émissions : c’est donc là qu’il faut agir.

## Agir sur le produit : écoconception et économie circulaire
L’**écoconception** réduit les impacts dès la conception : matières recyclées ou moins émettrices, produits plus durables, réparables, mono-matière pour faciliter le recyclage. L’**économie circulaire** prolonge la vie des produits.

~ Concevoir durable → Réparer → Revendre en seconde main → Recycler

- **Réparation** : ateliers en magasin, pièces détachées, tutoriels.
- **Seconde main** : reprise des produits usagés, remise en état, revente.
- **Location** : pour les équipements utilisés rarement (ski, camping, vélo).
- **Recyclage** : filière de fin de vie.

La loi **AGEC** de 2020 (anti-gaspillage pour une économie circulaire) interdit notamment la destruction des invendus non alimentaires, qui doivent être donnés, réemployés ou recyclés. Une filière de **responsabilité élargie du producteur** existe pour les articles de sport et de loisirs depuis 2022 : les metteurs sur le marché financent la collecte et le traitement de leurs produits usagés.

> Le produit le plus durable est celui qu’on n’a pas besoin de remplacer : la longévité vaut souvent mieux qu’une matière « verte » fragile.

## Le greenwashing et le cadre légal
Le **greenwashing** consiste à donner une image écologique trompeuse : allégation vague (« produit responsable »), exagérée, invérifiable ou qui met en avant un détail pour masquer l’essentiel.

En France, une allégation environnementale trompeuse peut constituer une **pratique commerciale trompeuse**, sanctionnée pénalement. La loi **Climat et résilience** de 2021 encadre strictement l’affirmation qu’un produit est « neutre en carbone ». Au niveau européen, une directive de 2024 sur la transition verte des consommateurs interdit les allégations environnementales génériques non démontrées ; ses règles s’appliquent depuis l’automne 2026.

!> « Neutre en carbone » grâce à la seule compensation, ou « éco-responsable » sans preuve : ce sont exactement les formules que le droit vise désormais.

## Communiquer avec preuves
Une communication RSE crédible est **précise** (quel produit, quelle part de matière recyclée), **prouvée** (données, certifications reconnues), **proportionnée** (on ne transforme pas une collection capsule en engagement global) et **honnête** sur ce qui reste à faire.

## Cas pratique
*Sommet*, marque fictive de vêtements outdoor, veut lancer un programme de seconde main et communiquer sur son engagement environnemental. Son bilan montre que plus de 80 % de ses émissions viennent du scope 3.

Analyse : une campagne « marque éco-responsable » serait vague et risquée juridiquement. Le levier réel est la durée de vie des produits.

Recommandation :
- reprise en magasin des vestes usagées contre un bon d’achat, remise en état et revente sur un espace seconde main ;
- atelier de réparation et garantie allongée sur les modèles phares ;
- objectif chiffré et daté de part de matières recyclées, publié avec sa méthode ;
- communication factuelle : « 10 000 vestes réparées ou revendues cette année », plutôt que « marque verte » ;
- aucune allégation de neutralité carbone tant que l’entreprise ne peut pas la démontrer selon les exigences légales.`,
          },
          questions: [
            ['La double matérialité croise…', ['Deux bilans comptables', 'L’impact de l’entreprise sur le monde et l’impact des enjeux de durabilité sur l’entreprise', 'Deux marques concurrentes', 'Les ventes en ligne et en magasin'], 1, 'Elle combine impact sortant et risque entrant.'],
            ['Pour une marque d’articles de sport, où se situe en général l’essentiel des émissions ?', ['Scope 1', 'Scope 2', 'Scope 3', 'Hors périmètre'], 2, 'Matières, fabrication, transport et usage relèvent du scope 3.'],
            ['L’électricité consommée par les magasins d’une marque relève du…', ['Scope 1', 'Scope 2', 'Scope 3', 'Scope 4'], 1, 'Le scope 2 couvre l’énergie achetée.'],
            ['Concevoir un produit mono-matière pour faciliter son recyclage relève de…', ['L’écoconception', 'Le greenwashing', 'Le sponsoring', 'La compensation carbone'], 0, 'L’écoconception réduit les impacts dès la conception.'],
            ['La loi AGEC de 2020 interdit la destruction des invendus non alimentaires.', ['Vrai', 'Faux'], 0, 'Ils doivent être donnés, réemployés ou recyclés.'],
            ['La responsabilité élargie du producteur signifie que…', ['Le consommateur paie seul le recyclage', 'Les metteurs sur le marché financent la collecte et le traitement de leurs produits usagés', 'L’État fabrique les produits', 'Les produits sont garantis à vie'], 1, 'Le producteur porte la fin de vie de ce qu’il vend.'],
            ['Quelle allégation présente le plus fort risque de greenwashing ?', ['« Veste composée à 60 % de polyester recyclé »', '« Marque éco-responsable »', '« 10 000 produits réparés cette année »', '« Garantie de cinq ans sur ce modèle »'], 1, 'Elle est vague et invérifiable.'],
            ['En France, une allégation environnementale trompeuse peut constituer une pratique commerciale trompeuse.', ['Vrai', 'Faux'], 0, 'Elle est sanctionnable comme toute tromperie du consommateur.'],
            ['Quelle loi française de 2021 encadre l’affirmation qu’un produit est « neutre en carbone » ?', ['La loi Évin', 'La loi Climat et résilience', 'La loi Sapin II', 'La loi Toubon'], 1, 'Elle soumet cette allégation à des conditions strictes.'],
            ['Laquelle de ces actions relève de l’économie circulaire ?', ['Augmenter le nombre de collections par an', 'Reprendre les produits usagés pour les revendre en seconde main', 'Détruire les invendus', 'Doubler le budget publicitaire'], 1, 'La seconde main prolonge la vie des produits.'],
            ['Une communication RSE crédible doit être avant tout…', ['Spectaculaire et générale', 'Précise, prouvée et proportionnée', 'Réservée aux investisseurs', 'Sans aucun chiffre'], 1, 'Ces qualités la distinguent du greenwashing.'],
            ['Pour une marque d’équipements, quel levier réduit le plus directement le besoin de produire ?', ['Allonger la durée de vie des produits', 'Changer de logo', 'Multiplier les éditions limitées', 'Compenser ses émissions'], 0, 'Un produit qui dure évite d’en fabriquer un nouveau.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Tendances et société',
          axe: 'Vie des marques — 3e année',
          lecon: {
            titre: 'Lire les mutations du sport pour orienter la marque',
            cours: `Les marques de sport vivent au rythme de la société. Les pratiques changent, les publics se diversifient, les attentes évoluent. Une marque qui anticipe ces tendances crée des offres et des messages justes ; une marque qui les ignore, ou qui les récupère maladroitement, perd sa crédibilité.

## La féminisation du sport
La pratique et la visibilité du sport féminin progressent : plus de licenciées dans de nombreuses disciplines, compétitions mieux diffusées, athlètes devenues des figures de marque. En France, la loi du 2 mars 2022 visant à démocratiser le sport impose progressivement la **parité** dans les instances dirigeantes des fédérations.

Pour une marque, la féminisation ne se résume pas à une couleur. Elle suppose des **produits conçus pour la morphologie féminine** (brassières, chaussures, tailles), des **ambassadrices** sur la durée et des **investissements** dans les compétitions féminines.

!> La démarche dite « shrink it and pink it » (rétrécir un produit masculin et le colorer en rose) est l’exemple même de la féminisation ratée : elle ignore les besoins réels des sportives.

## Le sport santé
Face à la sédentarité, le sport devient un enjeu de **santé publique**. En France, un médecin peut prescrire une activité physique adaptée à certains patients, notamment ceux atteints d’une affection de longue durée, et des **maisons sport-santé** accompagnent les publics éloignés de la pratique. Pour les marques, cela ouvre des marchés : équipements pour seniors, objets connectés de suivi, programmes en entreprise, partenariats avec des mutuelles.

## L’esport
L’**esport** désigne la pratique compétitive des jeux vidéo. En France, la loi pour une République numérique de 2016 a donné un cadre aux compétitions de jeux vidéo et un contrat de travail spécifique aux joueurs professionnels salariés. L’esport attire un public jeune, connecté, difficile à toucher par les médias traditionnels. Des clubs de football ont créé des sections esport ; des marques y voient un territoire de sponsoring. La condition du succès : comprendre les codes de cette communauté, qui rejette vite une marque perçue comme opportuniste, et s’engager dans la durée aux côtés d’équipes, de joueurs ou de créateurs reconnus.

## Nouvelles pratiques et nouveaux publics
| Tendance | Ce qu’elle traduit | Opportunité pour une marque |
| Pratique autonome hors club | Liberté d’horaires, refus de la compétition | Applications, contenus d’entraînement, communautés |
| Essor du padel | Sport convivial, accessible, urbain | Équipements, centres, tournois amateurs |
| Running et trail | Défi personnel, nature, communauté | Événements, clubs de course de marque |
| Outdoor | Recherche de nature et de déconnexion | Produits durables, location, seconde main |
| Sport et bien-être | Yoga, mobilité, récupération | Lifestyle, textile confortable |

> Une tendance n’est pas une mode : elle s’appuie sur un changement profond des comportements et se vérifie sur plusieurs années.

## La génération Z
Les jeunes nés approximativement entre la fin des années 1990 et le début des années 2010 ont grandi avec le smartphone. On leur prête souvent plusieurs attentes, à vérifier sur chaque cible : **authenticité** (préférence pour des créateurs proches plutôt que des publicités lisses), **valeurs** (inclusion, environnement), **formats courts** et **participation** (co-création, communautés). Ils consomment le sport autant par les extraits et les créateurs que par les retransmissions complètes.

## Cas pratique
*Élan*, marque fictive de textile sportif, vend surtout à des hommes de 30 à 50 ans et voit ses ventes stagner. Elle veut rajeunir et féminiser sa clientèle.

Analyse : la marque risque deux erreurs, une collection féminine simplement recolorée et une communication « jeune » artificielle. Les tendances porteuses pour elle sont la pratique autonome, le running en groupe et la féminisation.

Recommandation :
- développer une gamme femme avec des testeuses, présentée avec des mesures réelles ;
- signer pour trois ans deux ambassadrices issues du running amateur et du trail, plutôt qu’une star éphémère ;
- créer des runs hebdomadaires gratuits dans trois villes, animés par la communauté et filmés en formats courts ;
- mesurer l’effet par la part de clientes et de moins de 25 ans dans les ventes, suivie chaque trimestre.`,
          },
          questions: [
            ['Que désigne l’expression « shrink it and pink it » ?', ['Une stratégie de prix', 'Le fait de rétrécir un produit masculin et de le colorer en rose pour les femmes', 'Un format vidéo court', 'Une technique de recyclage'], 1, 'C’est l’exemple type de féminisation ratée.'],
            ['La loi française du 2 mars 2022 visant à démocratiser le sport impose progressivement…', ['La gratuité des licences', 'La parité dans les instances dirigeantes des fédérations', 'L’interdiction du sponsoring', 'La diffusion gratuite des matchs'], 1, 'Elle renforce la place des femmes dans la gouvernance.'],
            ['Une féminisation réussie d’une gamme repose d’abord sur…', ['Une nouvelle couleur', 'Des produits conçus pour la morphologie et les besoins des sportives', 'Une baisse des prix', 'Un slogan humoristique'], 1, 'Le produit doit répondre à des besoins réels.'],
            ['En France, un médecin peut prescrire une activité physique adaptée à certains patients.', ['Vrai', 'Faux'], 0, 'C’est le principe du sport sur ordonnance, notamment pour les affections de longue durée.'],
            ['Quel est le rôle des maisons sport-santé ?', ['Former les arbitres', 'Accompagner vers la pratique les publics qui en sont éloignés', 'Organiser les championnats nationaux', 'Vendre des équipements'], 1, 'Elles orientent et accompagnent les personnes vers une activité adaptée.'],
            ['L’esport désigne…', ['Le sport diffusé en streaming', 'La pratique compétitive des jeux vidéo', 'Les paris sportifs en ligne', 'Le sport pratiqué avec une montre connectée'], 1, 'Il s’agit de compétitions de jeux vidéo.'],
            ['Quelle loi française de 2016 a donné un cadre aux compétitions de jeux vidéo ?', ['La loi pour une République numérique', 'La loi Évin', 'La loi Sapin II', 'La loi AGEC'], 0, 'Elle encadre les compétitions et le contrat des joueurs professionnels salariés.'],
            ['La pratique autonome hors club traduit surtout…', ['Un rejet total du sport', 'Une recherche de liberté et de flexibilité', 'Une obligation légale', 'Une hausse du prix des licences'], 1, 'Beaucoup de pratiquants veulent choisir leurs horaires et leur rythme.'],
            ['Qu’est-ce qui distingue une tendance d’une mode ?', ['La tendance dure quelques semaines', 'La tendance repose sur un changement profond et durable des comportements', 'La mode est mesurée par l’État', 'Il n’y a aucune différence'], 1, 'Une tendance se vérifie sur plusieurs années.'],
            ['On attribue souvent à la génération Z une préférence pour…', ['Les publicités très produites et lisses', 'L’authenticité et les créateurs proches', 'Les médias papier uniquement', 'Les contenus de plus d’une heure exclusivement'], 1, 'Ces attentes restent à vérifier sur chaque cible.'],
            ['Toutes les personnes de la génération Z ont exactement les mêmes attentes.', ['Vrai', 'Faux'], 1, 'Une génération n’est pas un segment homogène : il faut vérifier sur chaque cible.'],
            ['Pour mesurer si une marque a réellement rajeuni sa clientèle, quel indicateur est le plus pertinent ?', ['Le nombre de publications', 'La part des moins de 25 ans dans les ventes', 'Le budget dépensé', 'Le nombre de magasins'], 1, 'Il mesure directement l’évolution de la clientèle.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Antidopage et corruption',
          axe: 'Vie des marques — 3e année',
          lecon: {
            titre: 'L’intégrité du sport, un enjeu pour les marques',
            cours: `Une marque associe son nom à un athlète, un club ou une compétition parce qu’elle partage leurs valeurs. Un contrôle positif ou un match truqué peut détruire cette association en un jour. Comprendre comment fonctionnent l’**antidopage** et la **lutte contre la manipulation des compétitions** fait partie du métier de quiconque travaille dans le sponsoring.

## L’architecture de l’antidopage
| Acteur | Rôle |
| AMA (WADA en anglais) | Agence mondiale antidopage, créée en 1999 : rédige le Code mondial antidopage et la liste des interdictions, coordonne la lutte |
| AFLD | Agence française de lutte contre le dopage, autorité publique indépendante : contrôles, analyses, sanctions en France |
| Fédérations internationales | Appliquent le Code dans leur sport |
| TAS | Tribunal arbitral du sport, à Lausanne : juge en dernier recours de nombreux litiges sportifs |

Le **Code mondial antidopage**, entré en vigueur en 2004 et révisé depuis, harmonise les règles entre pays et entre sports. La **liste des interdictions** est mise à jour au moins une fois par an ; elle distingue les substances et méthodes interdites **en permanence** de celles interdites **en compétition** seulement.

## Les principes clés
- **Responsabilité objective** : le sportif est responsable de toute substance interdite retrouvée dans son organisme, qu’il ait eu ou non l’intention de se doper.
- **AUT** : une autorisation d’usage à des fins thérapeutiques permet à un sportif malade de prendre un médicament interdit, sur dossier médical.
- **Violations multiples** : le Code ne se limite pas au contrôle positif ; refuser un contrôle, falsifier un échantillon, posséder ou administrer une substance interdite sont aussi des violations.

!> « Je ne savais pas que ce complément contenait une substance interdite » n’exonère pas le sportif : la responsabilité objective s’applique, même si la sanction peut être réduite selon le degré de faute.

## Passeport biologique et localisation
Le **passeport biologique** suit dans le temps des marqueurs sanguins et stéroïdiens du sportif. Plutôt que de chercher la substance, il détecte des **variations anormales** qui révèlent un dopage.

La **localisation** impose aux sportifs inscrits dans un groupe cible de déclarer à l’avance où ils se trouvent, avec chaque jour un créneau de 60 minutes pendant lequel ils peuvent être contrôlés. **Trois manquements** (contrôle manqué ou défaut d’information) en douze mois constituent une violation des règles antidopage.

> L’antidopage moderne repose moins sur le contrôle du jour de la course que sur le suivi dans le temps et les contrôles inopinés.

## La manipulation des compétitions
La **manipulation d’une compétition** consiste à en modifier le déroulement ou le résultat de façon irrégulière pour en tirer un avantage, souvent lié à des **paris truqués** : perdre volontairement, provoquer un penalty, encaisser un but à un moment précis.

La **convention du Conseil de l’Europe sur la manipulation de compétitions sportives**, dite convention de Macolin (2014), organise la coopération entre États. En France, l’**ANJ** (Autorité nationale des jeux), qui a remplacé l’ARJEL en 2020, régule les paris en ligne et surveille les mouvements de paris suspects. Les acteurs d’une compétition ont l’interdiction de parier sur celle-ci, et la corruption sportive est une infraction pénale.

## Gouvernance et conflits d’intérêts
La corruption touche aussi la **gouvernance** : attribution de grands événements, élections dans les instances, contrats. Les réponses : comités d’éthique, déclarations d’intérêts, séparation des fonctions, transparence des comptes. En France, la loi du 1er mars 2017 visant à préserver l’éthique du sport a notamment renforcé les obligations éthiques des fédérations.

Un **conflit d’intérêts** existe quand un intérêt personnel peut influencer une décision prise au nom d’une organisation : un dirigeant qui attribue un marché à une société dont il est actionnaire, par exemple.

## Cas pratique
*Vitesse*, marque fictive de boissons énergétiques, sponsorise une cycliste professionnelle. Un journal annonce un contrôle positif ; la sportive se dit innocente et évoque un complément contaminé.

Analyse : la procédure n’est pas terminée, la présomption d’innocence s’applique, mais la responsabilité objective rend une sanction possible. La marque doit protéger son image sans condamner trop vite.

Recommandation : suspendre temporairement les contenus mettant en avant l’athlète, publier une déclaration courte et neutre, appliquer la **clause éthique** du contrat (suspension en cas de procédure, résiliation en cas de sanction définitive), et, pour l’avenir, intégrer dans tous les contrats une clause d’intégrité couvrant dopage, paris et comportements, ainsi qu’une sensibilisation des athlètes aux compléments alimentaires.`,
          },
          questions: [
            ['Quelle organisation rédige le Code mondial antidopage ?', ['L’AFLD', 'L’AMA (WADA)', 'Le CIO uniquement', 'L’ANJ'], 1, 'L’Agence mondiale antidopage rédige le Code et la liste des interdictions.'],
            ['En France, quelle autorité publique indépendante est chargée de la lutte contre le dopage ?', ['L’ANJ', 'L’AFLD', 'L’Arcom', 'La CNIL'], 1, 'L’Agence française de lutte contre le dopage contrôle, analyse et sanctionne.'],
            ['Le principe de responsabilité objective signifie que…', ['Le sportif n’est responsable que s’il avait l’intention de se doper', 'Le sportif est responsable de toute substance interdite retrouvée dans son organisme', 'Seul le médecin est responsable', 'Le club est toujours sanctionné à la place du sportif'], 1, 'L’intention n’est pas requise pour établir la violation.'],
            ['Une AUT permet…', ['De refuser un contrôle', 'D’utiliser un médicament interdit pour raison médicale justifiée', 'De parier sur sa compétition', 'De changer de nationalité sportive'], 1, 'L’autorisation d’usage à des fins thérapeutiques est accordée sur dossier médical.'],
            ['La liste des interdictions distingue des substances interdites en permanence et d’autres interdites en compétition seulement.', ['Vrai', 'Faux'], 0, 'Certaines substances ne sont interdites que pendant la période de compétition.'],
            ['Le passeport biologique repose sur…', ['La détection d’une substance précise le jour de la course', 'Le suivi dans le temps de marqueurs biologiques pour repérer des variations anormales', 'Le passeport d’identité du sportif', 'Un questionnaire déclaratif'], 1, 'Il révèle les effets du dopage plutôt que le produit lui-même.'],
            ['Combien de manquements à la localisation en douze mois constituent une violation des règles antidopage ?', ['Un', 'Deux', 'Trois', 'Cinq'], 2, 'Trois contrôles manqués ou défauts d’information en douze mois suffisent.'],
            ['Refuser de se soumettre à un contrôle antidopage n’est pas une violation si aucune substance n’est prouvée.', ['Vrai', 'Faux'], 1, 'Le refus de contrôle est en soi une violation des règles antidopage.'],
            ['Quelle autorité régule les paris en ligne en France et surveille les paris suspects ?', ['L’AFLD', 'L’ANJ', 'L’AMA', 'Le TAS'], 1, 'L’Autorité nationale des jeux a remplacé l’ARJEL en 2020.'],
            ['La convention de Macolin du Conseil de l’Europe porte sur…', ['Le dopage génétique', 'La manipulation des compétitions sportives', 'Les droits TV', 'La parité dans les fédérations'], 1, 'Elle organise la coopération contre la manipulation des compétitions.'],
            ['Un dirigeant de fédération attribue un marché à une société dont il est actionnaire. Il s’agit d’un…', ['Partenariat classique', 'Conflit d’intérêts', 'Naming', 'Contrat d’image'], 1, 'Son intérêt personnel peut influencer une décision prise au nom de la fédération.'],
            ['Quelle clause permet à un sponsor de suspendre ou résilier un contrat en cas de dopage avéré de l’athlète ?', ['La clause d’exclusivité', 'La clause éthique ou d’intégrité', 'La clause de non-concurrence', 'La clause de confidentialité'], 1, 'Elle protège l’image de la marque face aux manquements de l’athlète.'],
          ],
        },

        // ---------------------------------------------------------------- 5
        {
          titre: 'Culture juridique',
          axe: 'Vie des marques — 3e année',
          lecon: {
            titre: 'Responsabilité et conformité d’une marque de sport',
            cours: `En 1re année, on a vu les sources du droit, les contrats et le droit à l’image. En 3e année, on adopte le regard d’un responsable marketing qui doit **sécuriser** ses décisions : respecter le droit de la concurrence, protéger ses marques et ses contenus, utiliser les données des clients légalement et organiser des événements sans engager sa responsabilité à la légère.

## Le droit de la concurrence
Le droit de la concurrence protège le libre jeu du marché. Il interdit deux grandes familles de pratiques, prévues en droit européen par les articles 101 et 102 du Traité sur le fonctionnement de l’Union européenne et en droit français par le Code de commerce.

- Les **ententes** : accords entre entreprises pour fixer les prix, se répartir les marchés ou exclure un concurrent. Imposer aux revendeurs un prix de vente minimal en est un exemple classique.
- Les **abus de position dominante** : une entreprise très puissante sur un marché qui en profite pour évincer des concurrents ou imposer des conditions inéquitables.

En France, l’**Autorité de la concurrence** enquête et sanctionne. Le sport n’y échappe pas : en décembre 2023, la Cour de justice de l’Union européenne a jugé, dans l’affaire dite de la Super League, que les règles d’autorisation préalable des compétitions de la FIFA et de l’UEFA, telles qu’elles étaient rédigées, étaient contraires au droit de la concurrence.

## Protéger ses marques et lutter contre la contrefaçon
Une **marque** se protège par un **dépôt** : à l’INPI pour la France, à l’EUIPO pour l’Union européenne. Le dépôt vaut pour des **classes** de produits et services précises (principe de spécialité) et dure **dix ans, renouvelables indéfiniment**.

| Droit | Comment il naît | Ce qu’il protège |
| Marque | Par un dépôt | Un signe distinctif pour des produits ou services |
| Droit d’auteur | Par la création, sans dépôt | Une œuvre originale : photo, vidéo, logo, texte |
| Dessins et modèles | Par un dépôt | L’apparence d’un produit : forme d’une chaussure |
| Droit d’exploitation des manifestations | Par le Code du sport | Les droits des fédérations et organisateurs sur leurs compétitions |

La **contrefaçon** (reproduction ou imitation d’une marque sans autorisation) est un délit. La marque peut agir en justice et demander aux douanes de surveiller les importations. Les **emblèmes olympiques** bénéficient en France d’une protection spécifique prévue par le Code du sport.

## La propriété intellectuelle des contenus
Une photo, une vidéo ou une musique appartient à son auteur. Une marque qui veut réutiliser une photo d’un fan, une musique dans une vidéo ou les images d’un match doit obtenir les **droits** nécessaires. Les images d’une compétition relèvent du droit d’exploitation de son organisateur ; les diffuser sans autorisation expose à des poursuites.

!> Un contenu trouvé sur un réseau social n’est pas « libre de droits » : republier la photo d’un supporter sans son accord porte atteinte à ses droits d’auteur et, s’il est reconnaissable, à son droit à l’image.

## Le RGPD appliqué au marketing
Le **RGPD** encadre l’usage des données personnelles. Pour le marketing :

1. Chaque traitement repose sur une **base légale** : consentement, contrat, intérêt légitime…
2. La prospection commerciale par courriel auprès de particuliers exige en principe leur **consentement préalable**, sauf pour des produits analogues proposés à des clients existants.
3. Les **cookies** non essentiels nécessitent le consentement de l’internaute.
4. On ne collecte que les données **nécessaires** et on les conserve pour une **durée limitée**.
5. Les personnes peuvent exercer leurs droits : accès, rectification, effacement, opposition.

La **CNIL** contrôle et sanctionne ; les amendes peuvent atteindre 20 millions d’euros ou 4 % du chiffre d’affaires annuel mondial.

> La donnée client est un actif : mal collectée, elle devient un risque juridique et réputationnel.

## La responsabilité de l’organisateur d’événement
L’organisateur d’un événement sportif est tenu d’une **obligation de sécurité** envers les participants et les spectateurs. Les groupements sportifs et les organisateurs de manifestations doivent souscrire une **assurance de responsabilité civile**. En cas d’accident, la victime peut rechercher la responsabilité de l’organisateur s’il a commis une faute : parcours mal balisé, secours insuffisants, installation dangereuse.

## Cas pratique
*Riposte*, marque fictive de chaussures de basket, prépare un tournoi en extérieur, un jeu-concours en ligne et une campagne réutilisant des photos de fans.

Analyse et recommandation :
- vérifier que le nom de la nouvelle gamme est disponible et le déposer dans les bonnes classes avant le lancement ;
- demander par écrit l’autorisation des fans dont les photos seront réutilisées, avec la durée et les supports ;
- pour le jeu-concours, un règlement clair, un consentement distinct pour recevoir la newsletter, et une suppression des données des non-gagnants au terme d’une durée annoncée ;
- pour le tournoi, une assurance responsabilité civile, un dispositif de secours et un terrain contrôlé ;
- ne jamais imposer de prix minimal de revente aux magasins partenaires, ce qui constituerait une entente.`,
          },
          questions: [
            ['Imposer à ses revendeurs un prix de vente minimal relève…', ['D’une pratique libre', 'D’une entente anticoncurrentielle', 'Du droit d’auteur', 'Du RGPD'], 1, 'C’est une pratique classique sanctionnée par le droit de la concurrence.'],
            ['Quelles dispositions du droit européen interdisent ententes et abus de position dominante ?', ['Les articles 101 et 102 du TFUE', 'Le RGPD', 'Le Code mondial antidopage', 'La convention de Macolin'], 0, 'Les articles 101 et 102 du TFUE posent ces deux interdictions.'],
            ['En France, quelle institution enquête et sanctionne les pratiques anticoncurrentielles ?', ['La CNIL', 'L’Autorité de la concurrence', 'L’INPI', 'L’AFLD'], 1, 'L’Autorité de la concurrence est la gardienne du libre jeu du marché.'],
            ['En décembre 2023, dans l’affaire dite de la Super League, la CJUE a jugé que…', ['La Super League devait obligatoirement être créée', 'Les règles d’autorisation préalable de la FIFA et de l’UEFA, telles que rédigées, étaient contraires au droit de la concurrence', 'Le football échappait au droit européen', 'Les clubs ne pouvaient plus vendre de billets'], 1, 'La Cour a jugé ces règles contraires au droit de la concurrence dans leur rédaction d’alors.'],
            ['Combien de temps dure la protection d’une marque déposée en France ?', ['Cinq ans non renouvelables', 'Dix ans, renouvelables indéfiniment', 'Vingt ans maximum', 'À vie, sans formalité'], 1, 'Le dépôt protège dix ans et se renouvelle sans limite.'],
            ['Le droit d’auteur sur une photo naît…', ['D’un dépôt à l’INPI', 'De la création elle-même, sans dépôt', 'De la publication dans un journal', 'D’un enregistrement à la CNIL'], 1, 'L’œuvre originale est protégée du seul fait de sa création.'],
            ['Une photo publiée par un supporter sur un réseau social est libre de droits.', ['Vrai', 'Faux'], 1, 'Elle reste protégée par le droit d’auteur et, s’il est reconnaissable, par le droit à l’image.'],
            ['Le principe de spécialité signifie qu’une marque est protégée…', ['Dans tous les domaines', 'Pour les classes de produits et services désignées lors du dépôt', 'Uniquement dans le sport', 'Uniquement à l’étranger'], 1, 'La protection est limitée aux produits et services visés.'],
            ['Pour envoyer une newsletter commerciale à des particuliers qui ne sont pas clients, il faut en principe…', ['Leur consentement préalable', 'Une simple information après envoi', 'L’accord de la CNIL', 'Aucune formalité'], 0, 'La prospection par courriel auprès des particuliers repose en principe sur le consentement.'],
            ['Quel est le montant maximal des amendes prévues par le RGPD ?', ['10 000 €', '20 millions d’euros ou 4 % du chiffre d’affaires annuel mondial', '1 % du bénéfice', '500 000 €'], 1, 'Le plafond le plus élevé retient le montant supérieur des deux.'],
            ['L’organisateur d’un événement sportif est tenu d’une obligation de sécurité envers les participants et les spectateurs.', ['Vrai', 'Faux'], 0, 'Il doit prendre les mesures nécessaires pour assurer leur sécurité.'],
            ['Quel droit permet à une fédération de contrôler la diffusion des images de ses compétitions ?', ['Le droit des dessins et modèles', 'Le droit d’exploitation des manifestations sportives', 'Le droit de réponse', 'Le droit de rétractation'], 1, 'Le Code du sport reconnaît aux fédérations et organisateurs la propriété de ce droit.'],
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
