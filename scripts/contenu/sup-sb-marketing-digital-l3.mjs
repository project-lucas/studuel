// MARKETING ET DIGITAL — L3 SPORTBIZ.
// Matière `sb-marketing-digital`, classe « L3 sportbiz »
// (bachelor 3e année, Sport Business Program). Les quatre chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// La 1re année a vu le panorama des marques, la culture urbaine et les bases
// du marketing : ici, on passe à la stratégie de marque (capital, architecture,
// extension), au sport fashion business, au web marketing chiffré et aux
// stratégies digitales. Marques, clubs et chiffres des cas pratiques : FICTIFS.

const brut = {
  slug: 'sb-marketing-digital',
  nom: 'Marketing et digital',

  titreMigration: 'MARKETING ET DIGITAL L3 SPORTBIZ (4 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, troisième année : la matière
sb-marketing-digital (classe « L3 sportbiz »).

Cette migration installe les 4 chapitres du programme : stratégie des marques de
sport, sport fashion business, web marketing, stratégies digitales. Chaque
chapitre : une leçon, un cas pratique chiffré et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Stratégie des marques de sport',
          axe: 'Marketing et digital — 3e année',
          lecon: {
            titre: 'Capital, architecture et extension de marque',
            cours: `Une **marque** n’est pas un logo : c’est **l’ensemble des perceptions et associations** qu’un nom évoque dans l’esprit des clients. Dans le sport, où les produits techniques se ressemblent de plus en plus, la marque fait souvent la différence entre deux chaussures de qualité comparable. La stratégie de marque répond à trois questions : que vaut ma marque, comment organiser mes marques entre elles, jusqu’où puis-je l’étendre ?

## Le capital de marque
Le **capital de marque** (*brand equity*) désigne la **valeur ajoutée qu’un nom apporte à un produit** : à produit égal, combien de plus le client accepte-t-il de payer, ou à quel point le préfère-t-il ? **David Aaker** le décompose en quatre dimensions :
- la **notoriété** (spontanée ou assistée) ;
- la **qualité perçue** ;
- les **associations** de marque (valeurs, athlètes, univers, origine) ;
- la **fidélité**.

**Kevin Lane Keller** propose une pyramide qui va de l’**identité** (le client reconnaît la marque) à la **signification** (performance et imagerie), puis aux **réponses** (jugements et sentiments) et enfin à la **résonance** (attachement, communauté, engagement actif).

> Une marque forte se reconnaît à ce qu’on lui pardonne un prix plus élevé et une erreur ponctuelle.

## Positionner la marque
Le **positionnement** fixe la place voulue dans l’esprit de la cible. Il s’exprime souvent dans une **plateforme de marque** : mission, vision, valeurs, promesse, preuves, personnalité. Dans le sport, les grands axes de positionnement sont la **performance** (la marque des champions), l’**accessibilité** (le sport pour tous à prix juste), le **style** (le sport comme mode de vie) et l’**engagement** (durabilité, inclusion).

## L’architecture de marque
Quand une entreprise possède plusieurs marques, elle doit les organiser.

| Architecture | Principe | Avantage | Risque |
| Marque monolithique (*branded house*) | Un seul nom pour toutes les offres | Investissement concentré, cohérence | Une crise touche tout |
| Maison de marques (*house of brands*) | Des marques indépendantes, la maison discrète | Chaque marque cible un segment | Coûts de communication multipliés |
| Marque endossée (*endorsed brand*) | Une marque propre, signée par la maison mère | Crédibilité transmise, liberté de ton | Équilibre délicat entre les deux noms |

Les grands groupes mêlent souvent ces logiques : une sous-marque peut naître d’un athlète (Jordan chez Nike, issue des chaussures Air Jordan lancées en 1984), et des distributeurs développent des **marques propres** par sport.

## L’extension de marque
L’**extension de marque** utilise un nom existant pour entrer dans une nouvelle catégorie : une marque de running qui lance du textile, une marque de football qui lance des lunettes. Elle réduit le coût de lancement grâce à la notoriété acquise. Elle réussit quand il existe un **lien perçu** (*fit*) entre la marque et la nouvelle catégorie : même usage, même expertise, même univers.

!> Une extension trop éloignée de la légitimité de la marque échoue souvent, et peut **diluer** son image : chaque produit raté affaiblit les associations qui faisaient la valeur du nom.

~ Diagnostic du capital → Choix de la catégorie cible → Test du fit → Lancement sous la marque ou sous une sous-marque

## Cas pratique
Une marque française fictive de chaussures de trail, reconnue pour sa technicité, hésite à lancer une ligne de vêtements de ville. Une étude auprès de 1 000 coureurs donne : notoriété assistée 62 %, qualité perçue jugée « excellente » par 70 % de ceux qui la connaissent, mais seulement 18 % l’associent au style.

**Analyse.** Le capital de marque repose sur la **performance** et l’**expertise montagne**. Une ligne urbaine sous le même nom présente un fit faible et un risque de dilution. Parmi les répondants, 1 000 × 0,62 × 0,70 ≈ **434** jugent la qualité excellente : c’est la base à protéger.

**Recommandation.**
- Étendre d’abord vers des catégories à fit fort : vestes techniques, sacs d’hydratation, bâtons.
- Pour le style urbain, créer une **sous-marque endossée** (« … by » la marque mère) qui emprunte la crédibilité technique sans engager le nom principal.
- Mesurer avant et après lancement la notoriété, la qualité perçue et les associations, pour vérifier que le capital de marque ne s’érode pas.`,
          },
          questions: [
            ['Qu’est-ce que le capital de marque (brand equity) ?', ['Le capital social de l’entreprise', 'La valeur ajoutée qu’un nom apporte à un produit', 'Le budget publicitaire annuel', 'Le nombre de magasins'], 1, 'Le capital de marque mesure ce que le nom ajoute : préférence et prix accepté à produit égal.'],
            ['Laquelle n’est PAS une dimension du capital de marque selon Aaker ?', ['La notoriété', 'La qualité perçue', 'Le nombre de salariés', 'La fidélité'], 2, 'Aaker retient notoriété, qualité perçue, associations et fidélité.'],
            ['Quel niveau se trouve au sommet de la pyramide de Keller ?', ['L’identité', 'La signification', 'Les réponses', 'La résonance'], 3, 'La résonance traduit l’attachement profond et l’engagement actif du client envers la marque.'],
            ['Une entreprise qui vend toutes ses offres sous un seul nom suit une architecture…', ['De maison de marques', 'Monolithique (branded house)', 'Endossée', 'De marque blanche'], 1, 'La branded house concentre tout sous un nom unique.'],
            ['Quel est le principal risque d’une architecture monolithique ?', ['Des coûts de communication multipliés', 'Une crise sur une offre touche toute la marque', 'L’impossibilité de communiquer', 'L’absence de notoriété'], 1, 'Toutes les offres partagent le même nom : un scandale ou un produit raté rejaillit sur l’ensemble.'],
            ['Une extension de marque réussit plus souvent quand…', ['La nouvelle catégorie est la plus éloignée possible', 'Il existe un lien perçu entre la marque et la nouvelle catégorie', 'Le prix est le plus bas du marché', 'La marque change de nom'], 1, 'Le fit, c’est-à-dire la cohérence perçue d’usage ou d’expertise, conditionne la crédibilité de l’extension.'],
            ['Une extension ratée peut diluer l’image de la marque mère.', ['Vrai', 'Faux'], 0, 'Un produit hors légitimité affaiblit les associations qui faisaient la valeur du nom.'],
            ['Une marque propre signée « by » sa maison mère illustre…', ['Une marque endossée', 'Une marque monolithique', 'Une marque de distributeur sans lien', 'Une contrefaçon'], 0, 'La marque endossée a son propre nom tout en bénéficiant de la caution de la maison mère.'],
            ['La maison de marques (house of brands) permet surtout…', ['De concentrer tout l’investissement sur un nom', 'De cibler des segments différents avec des marques indépendantes', 'De supprimer la communication', 'De fusionner tous les logos'], 1, 'Chaque marque parle à son segment, au prix de budgets de communication séparés.'],
            ['Une marque n’est rien d’autre que son logo.', ['Vrai', 'Faux'], 1, 'La marque est l’ensemble des perceptions et associations qu’un nom évoque ; le logo n’en est qu’un signe.'],
            ['Sur 500 sondés, 60 % connaissent la marque et 50 % d’entre eux la jugent excellente. Combien la jugent excellente ?', ['110', '150', '250', '300'], 1, '500 × 0,60 × 0,50 = 150 personnes.'],
            ['Quel document rassemble mission, valeurs, promesse et personnalité d’une marque ?', ['Le bilan comptable', 'La plateforme de marque', 'Le contrat de licence', 'Le plan de trésorerie'], 1, 'La plateforme de marque formalise le positionnement et guide toutes les prises de parole.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Sport fashion business',
          axe: 'Marketing et digital — 3e année',
          lecon: {
            titre: 'Quand le sport devient mode : collabs, drops, distribution et revente',
            cours: `Depuis une vingtaine d’années, la frontière entre vêtement de sport et vêtement de ville s’est effacée. L’**athleisure** (contraction d’*athletic* et *leisure*) désigne ces pièces de sport portées au quotidien : leggings, sweats, sneakers. Pour les marques, c’est un relais de croissance majeur, mais avec les règles de la mode : saisons, désirabilité, rareté.

## Pourquoi le sport est devenu mode
- **Le sneaker comme objet culturel** : né sur les terrains, adopté par le hip-hop et le skate, il est devenu un marqueur d’identité.
- **Le confort** comme valeur : le travail hybride a renforcé l’attrait des vêtements souples.
- **Les athlètes comme icônes de style** : leur garde-robe hors du terrain est aussi suivie que leurs performances.
- **Les réseaux sociaux**, où le produit se montre, se commente et se revend.

## Les collaborations
Une **collab** associe une marque de sport à un designer, une maison de luxe, un artiste, un club ou une autre marque, pour une collection en quantité limitée. Exemple célèbre : la collection *The Ten* de Nike avec Virgil Abloh (Off-White) en 2017.

| Ce qu’apporte la collab | À la marque de sport | Au partenaire |
| Image | Désirabilité, crédibilité mode | Accès au grand public, crédibilité culturelle |
| Clientèle | Nouveaux segments | Volumes et distribution mondiale |
| Communication | Bruit médiatique gratuit (earned media) | Visibilité |

!> Multiplier les collabs les banalise : quand chaque semaine apporte une nouvelle édition « limitée », la rareté n’est plus crédible et la marque perd son pouvoir d’attraction.

## Le drop et la rareté organisée
Le **drop** est une mise en vente d’un produit en **quantité limitée**, à une **date annoncée**, souvent sur l’application de la marque. Il s’appuie sur des mécanismes psychologiques connus : la **rareté**, l’**urgence** et la peur de manquer (*FOMO*). Pour éviter que les robots raflent tout, les marques organisent des **tirages au sort** (*raffles*) parmi les inscrits.

~ Teasing → Annonce de la date → Inscription au tirage → Drop → Contenus des acheteurs → Revente

> La rareté ne fonctionne que si le désir existe déjà : un drop sans communauté reste un stock invendu.

## La distribution
Les marques arbitrent entre deux grands modèles.
- **Le wholesale** : vendre à des distributeurs (enseignes de sport, boutiques spécialisées). Volume et couverture, mais marge partagée et contrôle limité de l’image.
- **Le direct-to-consumer (DTC)** : vendre en direct, en ligne ou en boutiques propres. Meilleure marge unitaire, accès aux **données clients**, mais coûts logistiques et marketing élevés.

Plusieurs grandes marques ont réduit fortement leurs distributeurs pour accélérer le DTC, puis ont dû renouer avec certains d’entre eux : le bon modèle est souvent **mixte**, avec une sélection de partenaires choisis pour leur image.

## Le marché de la revente
Le **marché secondaire** des sneakers et vêtements rares s’est structuré autour de plateformes spécialisées et de sites de seconde main. Il sert d’indicateur de désirabilité (un produit revendu au-dessus de son prix public est un succès d’image), mais la marque n’en touche pas les marges. Certaines marques lancent leurs propres programmes de reprise ou de seconde main, aussi pour des raisons environnementales.

## Cas pratique
Une marque fictive de baskets prépare un drop de 3 000 paires d’une collab avec un artiste, vendues 160 € TTC sur son application. Coût de revient : 38 € par paire ; budget de lancement (contenus, influence, événement) : 90 000 €. On raisonne sur le prix hors taxes, avec une TVA de 20 %.

Prix HT : 160 ÷ 1,2 ≈ **133,33 €**. Marge unitaire : 133,33 − 38 = **95,33 €**.

Si les 3 000 paires partent : 3 000 × 95,33 ≈ **286 000 €** de marge, soit environ **196 000 €** après le budget de lancement.

Seuil de rentabilité du drop : 90 000 ÷ 95,33 ≈ **945 paires**.

**Analyse.** Le risque financier est faible : moins d’un tiers du stock suffit à couvrir le lancement. Le vrai enjeu est l’image : si la paire se revend trois fois son prix, la marque a peut-être sous-estimé la demande, mais elle a gagné en désirabilité.

**Recommandation.** Garder le volume limité, organiser un tirage au sort réservé aux membres du programme de fidélité (pour collecter des données), et prévoir une deuxième édition dans un autre coloris six mois plus tard, sans rééditer la première.`,
          },
          questions: [
            ['Que désigne l’athleisure ?', ['Le sport de haut niveau', 'Les vêtements de sport portés au quotidien', 'Une technique d’entraînement', 'Un salon professionnel'], 1, 'Contraction d’athletic et leisure, l’athleisure désigne le vêtement de sport devenu tenue de ville.'],
            ['Qu’est-ce qu’un drop ?', ['Une baisse de prix en fin de saison', 'Une mise en vente en quantité limitée à une date annoncée', 'Un retour produit', 'Un défaut de fabrication'], 1, 'Le drop crée l’événement autour d’un stock limité et d’une date précise.'],
            ['Pourquoi les marques organisent-elles des tirages au sort (raffles) ?', ['Pour augmenter le prix', 'Pour limiter l’accaparement par des robots et répartir l’accès', 'Pour supprimer la vente en ligne', 'Pour vendre uniquement aux distributeurs'], 1, 'Le tirage au sort donne une chance équitable aux inscrits face aux achats automatisés.'],
            ['Quel avantage principal le DTC offre-t-il par rapport au wholesale ?', ['Des coûts logistiques plus faibles', 'Une meilleure marge unitaire et l’accès aux données clients', 'Une couverture géographique immédiate', 'L’absence de marketing'], 1, 'Vendre en direct évite de partager la marge et donne accès aux données des acheteurs.'],
            ['Multiplier les collaborations « limitées » renforce toujours la désirabilité d’une marque.', ['Vrai', 'Faux'], 1, 'Trop de collabs banalisent l’exclusivité : la rareté n’est plus crédible.'],
            ['Avec quel designer Nike a-t-il lancé la collection The Ten en 2017 ?', ['Virgil Abloh', 'Karl Lagerfeld', 'Stella McCartney', 'Yohji Yamamoto'], 0, 'The Ten est la collaboration de Nike avec Virgil Abloh, fondateur d’Off-White.'],
            ['Que signifie FOMO, souvent exploité par les drops ?', ['Free Online Marketing Offer', 'La peur de manquer quelque chose', 'Un format vidéo', 'Une règle de distribution'], 1, 'Fear Of Missing Out : la peur de rater une occasion pousse à acheter vite.'],
            ['Une paire est vendue 120 € TTC (TVA 20 %) et coûte 30 €. Quelle est la marge unitaire HT ?', ['70 €', '90 €', '100 €', '84 €'], 0, 'Prix HT : 120 ÷ 1,2 = 100 € ; marge : 100 − 30 = 70 €.'],
            ['Un lancement coûte 60 000 € et chaque paire dégage 80 € de marge. Combien de paires pour être rentable ?', ['480', '600', '750', '800'], 2, '60 000 ÷ 80 = 750 paires.'],
            ['La marque touche une part des marges réalisées sur le marché de la revente.', ['Vrai', 'Faux'], 1, 'Les plus-values de la revente reviennent aux revendeurs et aux plateformes, pas à la marque.'],
            ['Quel est le principal inconvénient du wholesale pour une marque ?', ['Une couverture trop faible', 'Une marge partagée et un contrôle limité de l’image', 'L’absence de volumes', 'L’impossibilité de vendre en magasin'], 1, 'Le distributeur prend sa marge et maîtrise la présentation du produit en rayon.'],
            ['Un produit revendu bien au-dessus de son prix public indique surtout…', ['Un échec commercial', 'Une forte désirabilité', 'Un défaut de qualité', 'Une erreur de TVA'], 1, 'La prime de revente mesure l’écart entre la demande et l’offre limitée.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Web marketing',
          axe: 'Marketing et digital — 3e année',
          lecon: {
            titre: 'SEO, SEA, emailing, affiliation et analytics : acquérir et convertir en ligne',
            cours: `Le **web marketing** regroupe les leviers qui attirent des internautes vers un site ou une application et les transforment en clients : billets, abonnements, maillots, inscriptions à une course. Sa force : **presque tout se mesure**. Sa difficulté : choisir les bons leviers et les bons indicateurs.

## Le tunnel de conversion
On représente souvent le parcours en ligne comme un entonnoir.

~ Impression → Clic → Visite → Ajout au panier → Achat → Rachat

Chaque étape perd des internautes ; le travail du web marketeur consiste à **attirer plus de monde en haut** et à **perdre moins de monde à chaque étape**.

## SEO et SEA
Le **SEO** (*Search Engine Optimization*, référencement naturel) vise à apparaître dans les résultats **non payants** des moteurs de recherche. Il repose sur trois piliers : la **technique** (vitesse, version mobile, structure), le **contenu** (pages qui répondent vraiment aux questions des internautes) et la **popularité** (liens venus d’autres sites). Ses résultats sont lents mais durables.

Le **SEA** (*Search Engine Advertising*, référencement payant) achète des annonces sur des mots clés, généralement **au coût par clic** fixé par enchères. Les résultats sont immédiats mais s’arrêtent avec le budget.

| Levier | Coût | Délai | Durée de l’effet |
| SEO | Temps et contenus | Plusieurs mois | Durable |
| SEA | Chaque clic payé | Immédiat | Tant qu’on paie |
| Emailing | Faible par envoi | Immédiat | Ponctuel, sur une base possédée |
| Affiliation | Commission sur vente | Rapide | Tant que les affiliés promeuvent |

## Emailing et affiliation
L’**emailing** s’adresse à une base de contacts **possédée** par la marque : c’est souvent le levier le plus rentable pour faire revenir un client. En France, l’envoi de prospection commerciale par email à des particuliers suppose en principe leur **consentement préalable**, avec un lien de désinscription dans chaque message. On mesure le taux d’ouverture (devenu moins fiable avec les protections de confidentialité des messageries), le **taux de clic** et la conversion.

L’**affiliation** rémunère des sites partenaires (comparateurs, blogs, médias) **à la performance**, le plus souvent par une commission sur les ventes qu’ils apportent.

## Les indicateurs clés
= CTR (taux de clic) = Clics ÷ Impressions × 100

= Taux de conversion = Achats ÷ Visites × 100

= CPC = Dépense ÷ Clics

= CPA = Dépense ÷ Achats

= ROAS = Chiffre d’affaires généré ÷ Dépense publicitaire

Un ROAS de 4 signifie 4 € de chiffre d’affaires pour 1 € de publicité. Attention : chiffre d’affaires n’est pas marge.

!> Un ROAS supérieur à 1 ne garantit pas la rentabilité : si la marge brute est de 25 %, il faut un ROAS d’au moins 4 pour que la publicité couvre son coût.

## Analytics et attribution
Les outils d’**analytics** suivent le comportement des visiteurs : sources de trafic, pages vues, parcours, conversions. La question délicate est l’**attribution** : quand un client a vu une annonce, cliqué sur un email puis tapé directement l’adresse du site, quel levier a vendu ? Le modèle **au dernier clic** surestime les leviers de fin de parcours ; les modèles **multi-touch** répartissent le mérite.

> Ce que l’on ne mesure pas, on ne peut pas l’améliorer ; mais ce que l’on mesure mal, on l’optimise dans la mauvaise direction.

## Cas pratique
Un club fictif de handball lance une campagne SEA pour vendre des packs de trois matchs à 60 €. Résultats sur un mois : 200 000 impressions, 5 000 clics, 4 000 € de dépense, 150 packs vendus. Marge sur un pack : 40 %.

CTR : 5 000 ÷ 200 000 × 100 = **2,5 %**. CPC : 4 000 ÷ 5 000 = **0,80 €**.

Taux de conversion des clics : 150 ÷ 5 000 × 100 = **3 %**. CPA : 4 000 ÷ 150 ≈ **26,67 €**.

Chiffre d’affaires : 150 × 60 = 9 000 €. ROAS : 9 000 ÷ 4 000 = **2,25**.

Marge : 9 000 × 0,40 = 3 600 €, inférieure aux 4 000 € dépensés : la campagne **perd 400 €**.

**Analyse.** Seuil de ROAS = 1 ÷ 0,40 = **2,5**. La campagne est juste en dessous.

**Recommandation.** Couper les mots clés les moins performants, renforcer la page d’achat pour gagner en conversion (un passage de 3 % à 3,5 % donnerait 175 packs, 10 500 € de CA, 4 200 € de marge, soit une campagne rentable), et relancer par email les acheteurs pour leur proposer l’abonnement saison, beaucoup moins coûteux à vendre.`,
          },
          questions: [
            ['Que désigne le SEO ?', ['Le référencement payant', 'Le référencement naturel dans les moteurs de recherche', 'L’envoi d’emails', 'La publicité à la télévision'], 1, 'Search Engine Optimization : apparaître dans les résultats non payants.'],
            ['Quel levier donne des résultats immédiats mais qui s’arrêtent avec le budget ?', ['Le SEO', 'Le SEA', 'Le bouche-à-oreille', 'La notoriété spontanée'], 1, 'Le SEA achète des clics : sans budget, plus d’annonces.'],
            ['Une annonce obtient 300 clics pour 20 000 impressions. Quel est son CTR ?', ['0,15 %', '1,5 %', '6,7 %', '15 %'], 1, '300 ÷ 20 000 × 100 = 1,5 %.'],
            ['Une campagne coûte 2 000 € et génère 50 ventes. Quel est le CPA ?', ['25 €', '40 €', '50 €', '100 €'], 1, '2 000 ÷ 50 = 40 € par vente.'],
            ['Une campagne de 5 000 € génère 15 000 € de chiffre d’affaires. Quel est le ROAS ?', ['0,33', '2', '3', '10 000'], 2, 'ROAS = 15 000 ÷ 5 000 = 3.'],
            ['Un ROAS supérieur à 1 garantit qu’une campagne est rentable.', ['Vrai', 'Faux'], 1, 'Le ROAS compare au chiffre d’affaires, pas à la marge : avec 25 % de marge, il faut un ROAS d’au moins 4.'],
            ['Avec une marge de 50 %, quel ROAS minimal faut-il pour couvrir la dépense publicitaire ?', ['0,5', '1', '2', '5'], 2, 'Seuil = 1 ÷ 0,50 = 2.'],
            ['Comment l’affiliation est-elle généralement rémunérée ?', ['Par un forfait annuel fixe', 'Par une commission sur les ventes apportées', 'Par le nombre d’impressions uniquement', 'Gratuitement'], 1, 'L’affiliation paie à la performance, le plus souvent sur les ventes générées.'],
            ['Quel est le principal défaut du modèle d’attribution au dernier clic ?', ['Il est trop complexe', 'Il surestime les leviers de fin de parcours', 'Il ignore les achats', 'Il est interdit en France'], 1, 'Tout le mérite revient au dernier contact, au détriment des leviers qui ont fait connaître l’offre.'],
            ['Sur 8 000 visites, 160 achats. Quel est le taux de conversion ?', ['0,2 %', '2 %', '5 %', '20 %'], 1, '160 ÷ 8 000 × 100 = 2 %.'],
            ['La prospection par email auprès de particuliers suppose en principe leur consentement préalable en France.', ['Vrai', 'Faux'], 0, 'L’emailing commercial vers des particuliers repose en principe sur leur accord préalable, avec désinscription possible.'],
            ['Lequel n’est PAS un pilier du SEO ?', ['La technique du site', 'Le contenu', 'La popularité par les liens', 'Le montant des enchères par clic'], 3, 'Les enchères au clic relèvent du SEA, pas du référencement naturel.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Stratégies digitales',
          axe: 'Marketing et digital — 3e année',
          lecon: {
            titre: 'Owned, paid, earned : bâtir une stratégie digitale dans le sport',
            cours: `Une **stratégie digitale** n’est pas une liste de comptes sur les réseaux sociaux : c’est un plan qui relie des **objectifs** (notoriété, engagement, ventes, données), des **cibles**, des **contenus** et des **canaux**, avec des indicateurs. Dans le sport, elle s’appuie sur un atout rare : une **communauté de fans** qui suit, commente et partage spontanément.

## Le modèle POEM
Le modèle **POEM** classe les médias selon qui les contrôle.

| Type de média | Définition | Exemples dans le sport | Atout | Limite |
| Owned (possédé) | Canaux de la marque | Site, application, newsletter, comptes officiels | Contrôle, coût faible | Audience à construire |
| Paid (payé) | Visibilité achetée | Social ads, SEA, influence rémunérée | Rapide, ciblé | S’arrête avec le budget |
| Earned (gagné) | Visibilité obtenue gratuitement | Partages, articles de presse, mèmes de fans | Crédible, viral | Non maîtrisé |

Une bonne stratégie les combine : le **paid** amorce la diffusion d’un contenu **owned** fort, qui génère de l’**earned** si les fans s’en emparent.

> Les plateformes sociales peuvent changer leurs règles du jour au lendemain : l’objectif est de faire passer les fans des réseaux vers des canaux possédés (application, newsletter).

## Social ads et community management
Les **social ads** permettent un ciblage fin (âge, centres d’intérêt, zone, audiences similaires à des clients existants) et un suivi précis. Elles servent aussi bien la notoriété (vidéo courte) que la conversion (publicité vers la billetterie).

Le **community manager** anime les communautés : il publie, répond, modère, détecte les tendances et les crises. Son ton suit le **tone of voice** du club. Indicateur central :

= Taux d’engagement = (Mentions j’aime + commentaires + partages + enregistrements) ÷ Portée × 100

Selon les plateformes et les outils, le dénominateur peut être la portée, les impressions ou le nombre d’abonnés : il faut toujours préciser la base pour comparer.

!> Le nombre d’abonnés est une métrique de vanité s’il ne s’accompagne pas d’engagement : un compte de 500 000 abonnés inactifs vaut moins qu’un compte de 50 000 fans qui réagissent.

## La data
La donnée est au cœur des stratégies digitales. Avec la fin progressive des cookies tiers et le renforcement des règles, les marques misent sur la **donnée first-party** : celle que les fans confient directement (compte billetterie, application, programme de fidélité). Elle permet de personnaliser les offres et de mesurer la valeur de chaque fan.

Le **RGPD** impose une base légale pour chaque traitement, l’information des personnes et la limitation de la conservation ; en France, le dépôt de cookies non essentiels (publicité, mesure non exemptée) suppose le **consentement** de l’internaute, qui doit pouvoir refuser aussi facilement qu’accepter.

## Plateformes et streaming
La consommation du sport se déplace vers le **streaming** et les **vidéos courtes**. Les détenteurs de droits (ligues, fédérations, organisateurs) arbitrent entre vendre leurs droits à des diffuseurs et développer leurs **propres plateformes** de diffusion, qui leur donnent un accès direct aux données des fans mais exigent des investissements lourds. Les clubs, eux, produisent des **contenus exclusifs** (coulisses, vestiaire, séries documentaires) pour exister en dehors des matchs.

~ Contenu gratuit sur les réseaux → Inscription sur l’application → Données first-party → Offre personnalisée → Abonnement ou achat

## Cas pratique
Un club fictif de volley de première division a 120 000 abonnés sur un réseau social, mais vend mal ses abonnements. Une vidéo de coulisses publiée la semaine dernière a touché 80 000 personnes et obtenu 3 200 mentions j’aime, 400 commentaires, 600 partages et 300 enregistrements.

Taux d’engagement : (3 200 + 400 + 600 + 300) ÷ 80 000 × 100 = 4 500 ÷ 80 000 × 100 ≈ **5,6 %**.

**Analyse.** Les contenus de coulisses engagent fortement (owned), mais rien ne fait passer les fans vers la billetterie. Le club ne connaît ni leurs noms ni leurs adresses : il ne possède pas de donnée first-party.

**Recommandation.**
- Owned : une série hebdomadaire de coulisses, dont l’épisode complet est réservé aux inscrits de l’application.
- Paid : 3 000 € de social ads pour pousser les meilleurs épisodes vers une audience locale ressemblant aux abonnés actuels.
- Earned : un jeu concours où les fans partagent leur avant-match, avec un consentement clair à la collecte de leur email.
- KPI : inscriptions à l’application, taux d’engagement, abonnements vendus aux inscrits.`,
          },
          questions: [
            ['Que regroupe la catégorie earned media ?', ['Les publicités achetées', 'La visibilité obtenue gratuitement : partages, articles, bouche-à-oreille', 'Le site officiel', 'L’application du club'], 1, 'L’earned media est la visibilité gagnée, sans paiement direct, grâce aux autres.'],
            ['Le site et l’application d’un club sont des médias…', ['Paid', 'Earned', 'Owned', 'Shared uniquement'], 2, 'Ils appartiennent au club, qui en contrôle entièrement le contenu.'],
            ['Quel est le principal atout du paid media ?', ['Il est gratuit', 'Il est rapide et ciblé', 'Il est toujours plus crédible', 'Il dure sans budget'], 1, 'La visibilité achetée se déclenche immédiatement et vise précisément une audience.'],
            ['Un post touche 50 000 personnes et totalise 2 000 interactions. Quel est son taux d’engagement sur la portée ?', ['0,4 %', '2,5 %', '4 %', '25 %'], 2, '2 000 ÷ 50 000 × 100 = 4 %.'],
            ['Le nombre d’abonnés suffit à mesurer la performance d’un compte.', ['Vrai', 'Faux'], 1, 'Sans engagement, les abonnés sont une métrique de vanité.'],
            ['Qu’est-ce que la donnée first-party ?', ['Une donnée achetée à un courtier', 'Une donnée confiée directement par le fan à la marque', 'Une donnée issue des cookies tiers', 'Une donnée publique de l’État'], 1, 'La donnée first-party est collectée en direct : compte billetterie, application, fidélité.'],
            ['Pourquoi faire passer les fans des réseaux sociaux vers des canaux possédés ?', ['Pour payer plus de publicité', 'Pour ne pas dépendre des règles changeantes des plateformes', 'Pour réduire l’engagement', 'Pour supprimer les comptes officiels'], 1, 'Un canal possédé garantit un accès direct au fan, quelles que soient les décisions des plateformes.'],
            ['En France, le dépôt de cookies publicitaires suppose…', ['Aucune formalité', 'Le consentement de l’internaute', 'Une simple déclaration en mairie', 'L’accord du moteur de recherche'], 1, 'Les cookies non essentiels nécessitent le consentement, avec un refus aussi simple que l’acceptation.'],
            ['Quel rôle tient le community manager ?', ['Négocier les droits TV', 'Animer, modérer et faire vivre les communautés en ligne', 'Gérer la paie des joueurs', 'Entretenir la pelouse'], 1, 'Il publie, répond, modère et détecte tendances et crises sur les réseaux.'],
            ['Que permet à un détenteur de droits le lancement de sa propre plateforme de diffusion ?', ['De supprimer toute dépense', 'Un accès direct aux données des fans, au prix d’investissements lourds', 'D’éviter toute concurrence', 'De ne plus produire de contenus'], 1, 'La diffusion en direct donne la relation client, mais coûte cher à construire et à animer.'],
            ['Pour comparer deux taux d’engagement, il faut vérifier qu’ils utilisent le même dénominateur.', ['Vrai', 'Faux'], 0, 'Portée, impressions ou abonnés donnent des taux très différents pour un même post.'],
            ['Dans le modèle POEM, quelle combinaison est la plus efficace ?', ['Le paid seul', 'Le paid qui amorce un contenu owned fort pour générer de l’earned', 'L’earned seul, sans contenu', 'Aucun média'], 1, 'Les trois types se renforcent : l’achat amorce, le contenu possédé convainc, le partage amplifie.'],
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
