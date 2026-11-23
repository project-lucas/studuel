// MARKETING, COMMUNICATION ET DÉVELOPPEMENT COMMERCIAL — L1 SPORTBIZ.
// Matière `sb-marketing-developpement-commercial`, classe « L1 sportbiz »
// (bachelor 1re année, Sport Business Program). Les six chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// Les notions sont générales (4P, STP, SWOT, AIDA, NPS, KPI, marge, seuil de
// rentabilité, communiqué de presse…) et illustrées par le sport. Tous les
// clubs, salles et événements chiffrés des cas pratiques sont FICTIFS.

const brut = {
  slug: 'sb-marketing-developpement-commercial',
  nom: 'Marketing, communication et développement commercial',

  titreMigration: 'MARKETING, COMMUNICATION ET DÉVELOPPEMENT COMMERCIAL L1 SPORTBIZ (6 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, première année : la matière
sb-marketing-developpement-commercial (classe « L1 sportbiz »).

Cette migration installe les 6 chapitres du programme : introduction au marketing
et à la communication, connaissance des médias, management de l’expérience client,
plan d’action commerciale, gestion commerciale et construction budgétaire,
techniques rédactionnelles. Chaque chapitre : une leçon illustrée par le sport,
un cas pratique résolu (chiffré quand le chapitre s’y prête) et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Introduction au marketing et à la communication',
          axe: 'Marketing, communication et développement commercial — 1re année',
          lecon: {
            titre: 'Le marketing : partir du client pour vendre mieux',
            cours: `Le **marketing** est l’ensemble des démarches par lesquelles une organisation **part des besoins de ses clients** pour concevoir, faire connaître et vendre une offre qui y répond mieux que la concurrence. Il ne se résume pas à la publicité : la publicité n’est qu’un outil de la communication, qui n’est elle-même qu’une des variables du marketing. Un club qui fixe le prix de ses abonnements, choisit ses horaires de match ou crée une application pour ses supporters fait du marketing.

## Une démarche orientée client
On distingue trois temps dans toute démarche marketing.

1. **Le marketing d’études** : comprendre le marché (clients, concurrents, tendances) par des enquêtes, des données de billetterie, de la veille.
2. **Le marketing stratégique** : choisir à qui l’on s’adresse et quelle place on veut occuper.
3. **Le marketing opérationnel** : agir concrètement sur l’offre, le prix, la distribution et la communication.

Dans le sport, le marketing a un double visage. Le **marketing du sport** vend le sport lui-même : billets, abonnements, maillots, cours de fitness. Le **marketing par le sport** utilise le sport comme support pour vendre autre chose : une banque qui sponsorise un maillot, une marque de boisson partenaire d’un marathon.

## Segmenter, cibler, positionner
La démarche stratégique se résume par trois lettres : **STP**.

~ Segmentation → Ciblage → Positionnement

La **segmentation** découpe le marché en groupes de clients **homogènes à l’intérieur et différents entre eux** : familles, étudiants, entreprises, fans historiques. Les critères peuvent être sociodémographiques (âge, revenu), géographiques, comportementaux (fréquence de venue) ou psychologiques (recherche d’ambiance, de performance).

Le **ciblage** consiste à choisir le ou les segments que l’on va servir, selon leur taille, leur accessibilité et leur rentabilité.

Le **positionnement** est **la place que l’offre veut occuper dans l’esprit de la cible** par rapport aux concurrents. Une salle de sport peut se positionner sur le prix bas, une autre sur le coaching haut de gamme : ce ne sont pas les mêmes clients.

> On ne peut pas plaire à tout le monde : un positionnement clair est un choix, donc un renoncement.

## Le marketing mix
Le **marketing mix** rassemble les variables d’action du marketing opérationnel. Le modèle le plus connu est celui des **4P**, formulé par Jerome McCarthy en 1960.

= Marketing mix = Produit + Prix + Distribution (Place) + Communication (Promotion)

| Variable | Question posée | Exemple dans un club |
| Produit | Que vend-on ? | Le match, l’ambiance, l’hospitalité, le maillot |
| Prix | Combien, pour qui ? | Tarif réduit étudiant, pack famille, loges |
| Distribution | Où et comment acheter ? | Billetterie en ligne, guichets, revendeurs |
| Communication | Comment le faire savoir ? | Réseaux sociaux, affichage, partenariats médias |

Ces variables doivent être **cohérentes entre elles et avec le positionnement**. Une offre présentée comme premium mais bradée en permanence perd sa crédibilité.

!> L’erreur classique : confondre marketing et communication. La communication n’est qu’un des 4P ; sans bon produit, bon prix et bonne distribution, la meilleure campagne ne remplit pas une tribune.

## Communiquer : un émetteur, un message, une cible
Toute communication répond aux questions du modèle de Lasswell : **qui dit quoi, par quel canal, à qui, avec quel effet ?** Elle poursuit trois grands objectifs : **cognitif** (faire connaître), **affectif** (faire aimer) et **conatif** (faire agir : acheter, s’abonner, venir).

Le modèle **AIDA** décrit le chemin que doit faire parcourir un message : **Attention, Intérêt, Désir, Action**. Une affiche de match capte l’attention (visuel fort), suscite l’intérêt (l’affiche du soir), le désir (l’ambiance, la star adverse) et pousse à l’action (le lien ou le QR code de la billetterie).

## Cas pratique
Un club de handball fictif de deuxième division joue dans une salle de **3 000 places** et accueille en moyenne **1 800 spectateurs**. Le président veut atteindre 2 400 spectateurs la saison prochaine.

= Taux de remplissage = Spectateurs ÷ Capacité × 100

Aujourd’hui : 1 800 ÷ 3 000 × 100 = **60 %**. L’objectif correspond à 2 400 ÷ 3 000 × 100 = **80 %**, soit 600 spectateurs de plus par match.

**Analyse.** Les données de billetterie montrent un public surtout composé d’habitués adultes ; les familles et les étudiants de la ville sont peu présents.

**Recommandation.** Cibler deux segments, les familles et les étudiants, avec un positionnement de « sortie conviviale du samedi soir ». Produit : animations avant match et zone enfants. Prix : pack famille et tarif étudiant. Distribution : billetterie mobile et partenariat avec les associations étudiantes. Communication : campagne sur les réseaux suivant le schéma AIDA, avec un appel à l’action vers la billetterie.`,
          },
          questions: [
            ['Qui a formulé le modèle des 4P en 1960 ?', ['Philip Kotler', 'Jerome McCarthy', 'Michael Porter', 'Abraham Maslow'], 1, 'Jerome McCarthy a proposé en 1960 le modèle Produit, Prix, Place, Promotion.'],
            ['Dans quel ordre se déroule la démarche STP ?', ['Segmentation, ciblage, positionnement', 'Positionnement, segmentation, ciblage', 'Ciblage, segmentation, positionnement', 'Segmentation, positionnement, ciblage'], 0, 'On découpe d’abord le marché, puis on choisit ses segments, enfin on définit la place à occuper dans leur esprit.'],
            ['Le positionnement d’une offre désigne…', ['Son emplacement en rayon', 'La place qu’elle veut occuper dans l’esprit de la cible face aux concurrents', 'Son classement dans un championnat', 'Le nombre de points de vente'], 1, 'Le positionnement est une image voulue dans l’esprit du client, définie par rapport à la concurrence.'],
            ['Une banque qui sponsorise le maillot d’un club fait…', ['Du marketing du sport', 'Du marketing par le sport', 'De la distribution', 'De la segmentation'], 1, 'La banque utilise le sport comme support pour promouvoir sa propre marque : c’est du marketing par le sport.'],
            ['Que signifie le modèle AIDA ?', ['Attention, Intérêt, Désir, Action', 'Analyse, Idée, Diffusion, Achat', 'Audience, Impact, Distribution, Avis', 'Attention, Image, Diffusion, Adhésion'], 0, 'AIDA décrit les quatre étapes qu’un message doit faire franchir : Attention, Intérêt, Désir, Action.'],
            ['Un objectif de communication conatif vise à…', ['Faire connaître', 'Faire aimer', 'Faire agir', 'Faire comprendre la concurrence'], 2, 'Le conatif concerne le comportement : acheter, s’abonner, venir au stade.'],
            ['Le marketing se résume à faire de la publicité.', ['Vrai', 'Faux'], 1, 'La publicité n’est qu’un outil de la communication, elle-même une seule des variables du marketing mix.'],
            ['Une salle de 5 000 places accueille 3 500 spectateurs. Quel est son taux de remplissage ?', ['35 %', '50 %', '70 %', '143 %'], 2, '3 500 ÷ 5 000 × 100 = 70 %.'],
            ['Dans les 4P, la billetterie en ligne d’un club relève de…', ['Du produit', 'Du prix', 'De la distribution', 'De la communication'], 2, 'La billetterie en ligne est un canal par lequel le client achète : c’est la distribution (Place).'],
            ['Un segment de marché bien construit est…', ['Homogène à l’intérieur et différent des autres segments', 'Le plus large possible', 'Composé uniquement des clients actuels', 'Défini par un seul critère d’âge'], 0, 'Les membres d’un segment se ressemblent entre eux et se distinguent des autres segments, ce qui justifie une offre adaptée.'],
            ['Une offre présentée comme haut de gamme mais vendue en promotion permanente brouille son positionnement.', ['Vrai', 'Faux'], 0, 'Les variables du mix doivent être cohérentes avec le positionnement ; un prix bradé contredit l’image premium.'],
            ['Dans le modèle de Lasswell, « par quel canal » désigne…', ['L’émetteur du message', 'Le média ou le support utilisé', 'La cible visée', 'L’effet obtenu'], 1, 'Le canal est le moyen de transmission du message : un média, un support, un réseau social.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Connaissance des médias',
          axe: 'Marketing, communication et développement commercial — 1re année',
          lecon: {
            titre: 'Choisir et mesurer ses médias',
            cours: `Communiquer, c’est d’abord choisir **où** parler à sa cible. Un message excellent diffusé là où la cible n’est pas ne sert à rien. Connaître les médias, leurs atouts, leurs limites et leurs indicateurs, c’est la base du métier de chargé de communication ou de chef de produit.

## Média, support, hors-média
Un **média** est une **catégorie de moyens de diffusion** : la télévision, la radio, la presse, l’affichage, le cinéma, internet. Un **support** est **un vecteur précis à l’intérieur d’un média** : une chaîne de télévision, un titre de presse sportive, un compte Instagram.

On appelle **hors-média** les techniques de communication qui ne passent pas par l’achat d’espace publicitaire dans ces médias : relations presse, événementiel, **sponsoring**, marketing direct, promotion des ventes. Dans le sport, le hors-média pèse lourd : un partenariat maillot ou un village partenaire sur un marathon relèvent du hors-média.

## Les grands médias et leurs atouts
| Média | Atouts | Limites |
| Télévision | Très forte audience, image et son, émotion | Coût élevé, ciblage large |
| Radio | Réactivité, répétition, ancrage local | Pas d’image, écoute souvent distraite |
| Presse | Crédibilité, ciblage par titre, lecture attentive | Audience en baisse pour le papier |
| Affichage | Forte couverture locale, impact visuel | Message très court |
| Internet et réseaux sociaux | Ciblage fin, interaction, mesure précise | Saturation, attention brève |

> Il n’y a pas de bon média dans l’absolu : il y a le média où se trouve la cible, au bon moment, pour un coût acceptable.

## Payé, possédé, gagné, partagé
Le numérique a rendu utile une autre classification, dite **PESO**.

- **Paid** (payé) : l’espace acheté, comme une publicité sponsorisée sur un réseau social ou un spot radio.
- **Earned** (gagné) : la visibilité obtenue sans payer, comme un article de presse ou un reportage sur l’événement.
- **Shared** (partagé) : les partages, commentaires et vidéos publiés par les fans.
- **Owned** (possédé) : les canaux que l’on contrôle, comme le site du club, son application, sa newsletter, ses comptes officiels.

Un club combine les quatre : il publie sur ses canaux possédés, sponsorise ses meilleures publications, obtient des retombées presse et compte sur ses supporters pour relayer.

## Mesurer : audience, couverture, GRP, CPM
L’**audience** est le nombre de personnes exposées à un support. La **couverture** est le **pourcentage de la cible touché au moins une fois** par la campagne. La **répétition** (ou fréquence moyenne) est le nombre moyen de fois où une personne touchée a vu le message.

= GRP = Couverture (en %) × Répétition moyenne

Le **GRP** (*Gross Rating Point*) mesure la pression publicitaire sur la cible : 50 % de couverture avec une répétition de 3 donnent 150 GRP.

= CPM = Coût de la campagne ÷ Nombre de contacts × 1 000

Le **coût pour mille** permet de comparer des supports de tailles différentes : c’est le prix payé pour 1 000 contacts.

!> L’erreur classique : choisir le support au CPM le plus bas. Un CPM faible sur un public qui n’est pas la cible coûte en réalité plus cher qu’un CPM élevé parfaitement ciblé.

## Le sport, un contenu recherché par les médias
Le sport en direct est un contenu précieux pour les diffuseurs : il se regarde surtout en direct, rassemble des audiences importantes et attire donc les annonceurs. Les **droits de diffusion** sont devenus une recette majeure du sport professionnel. Pour un club, cela signifie que la visibilité de ses partenaires dépend aussi de la couverture médiatique des compétitions, ce qui pèse dans la négociation d’un contrat de sponsoring.

## Cas pratique
Une marque fictive de chaussures de running prépare le lancement d’un modèle avant un grand marathon. Sa cible : les coureurs de 25 à 45 ans. Elle hésite entre deux supports.

| Support | Coût | Contacts estimés | CPM |
| Magazine spécialisé running | 6 000 € | 300 000 | 20 € |
| Spot sur une radio généraliste | 15 000 € | 1 000 000 | 15 € |

Calcul pour le magazine : 6 000 ÷ 300 000 × 1 000 = **20 €**. Pour la radio : 15 000 ÷ 1 000 000 × 1 000 = **15 €**.

**Analyse.** La radio a le CPM le plus bas, mais la grande majorité de ses auditeurs ne court pas. Le magazine touche presque uniquement la cible.

**Recommandation.** Retenir le magazine (paid), le compléter par un stand au village du marathon (hors-média), des contenus sur les comptes de la marque (owned) et un envoi de paires à des coureurs influents pour susciter des publications (earned et shared). Suivre ensuite les ventes et le trafic du site pendant les semaines de la campagne.`,
          },
          questions: [
            ['Quelle est la différence entre un média et un support ?', ['Aucune, ce sont des synonymes', 'Le média est une catégorie, le support un vecteur précis de cette catégorie', 'Le support est toujours numérique', 'Le média est gratuit, le support payant'], 1, 'La presse est un média ; un titre de presse sportive précis est un support.'],
            ['Une campagne coûte 24 000 € pour 800 000 contacts. Quel est son CPM ?', ['3 €', '19,20 €', '30 €', '33,30 €'], 2, '24 000 ÷ 800 000 × 1 000 = 30 €.'],
            ['Une campagne touche 60 % de la cible avec une répétition moyenne de 2,5. Combien de GRP ?', ['62,5', '120', '150', '240'], 2, 'GRP = 60 × 2,5 = 150.'],
            ['Une campagne de 200 GRP atteint une couverture de 50 %. Quelle est la répétition moyenne ?', ['2', '4', '10', '100'], 1, 'Répétition = GRP ÷ couverture = 200 ÷ 50 = 4.'],
            ['Dans le modèle PESO, l’application officielle d’un club est un média…', ['Paid', 'Earned', 'Shared', 'Owned'], 3, 'Le club contrôle son application : c’est un canal possédé (owned).'],
            ['Un article de presse spontané sur le nouveau centre d’entraînement d’un club relève du média…', ['Paid', 'Earned', 'Owned', 'Hors-média payé'], 1, 'La visibilité est obtenue sans achat d’espace : c’est un média gagné (earned).'],
            ['Le sponsoring est classé parmi les techniques hors-média.', ['Vrai', 'Faux'], 0, 'Le sponsoring ne passe pas par l’achat d’espace publicitaire dans les grands médias : il appartient au hors-média.'],
            ['La couverture d’une campagne mesure…', ['Le nombre total de diffusions', 'Le pourcentage de la cible touché au moins une fois', 'Le coût pour mille contacts', 'Le nombre de partages'], 1, 'La couverture est la part de la cible exposée au moins une fois au message.'],
            ['Quel est l’atout principal de l’affichage pour annoncer un match local ?', ['Un message long et détaillé', 'Une forte couverture locale et un impact visuel', 'Un ciblage individuel très fin', 'L’interaction avec le public'], 1, 'L’affichage touche beaucoup de monde sur une zone donnée, avec un message court et visuel.'],
            ['Le support au CPM le plus bas est toujours le plus efficace.', ['Vrai', 'Faux'], 1, 'Un CPM bas sur un public hors cible gaspille le budget ; c’est le coût par contact utile qui compte.'],
            ['Pourquoi le sport en direct intéresse-t-il particulièrement les diffuseurs et les annonceurs ?', ['Parce qu’il est gratuit à produire', 'Parce qu’il se regarde surtout en direct et rassemble de fortes audiences', 'Parce qu’il est interdit de le rediffuser', 'Parce qu’il ne vise que les jeunes'], 1, 'Le direct concentre l’audience au moment de la diffusion, donc devant les publicités.'],
            ['Quel média offre en général la plus grande réactivité et un fort ancrage local, mais sans image ?', ['La télévision', 'La radio', 'Le cinéma', 'La presse magazine'], 1, 'La radio peut diffuser un message très vite et localement, mais elle ne transmet que le son.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Management de l’expérience client',
          axe: 'Marketing, communication et développement commercial — 1re année',
          lecon: {
            titre: 'Concevoir, mesurer et améliorer l’expérience client',
            cours: `L’**expérience client** est **l’ensemble des perceptions et des émotions qu’un client retire de toutes ses interactions avec une organisation**, avant, pendant et après l’achat. Dans le sport, elle est décisive : on ne maîtrise pas le résultat du match, mais on maîtrise l’accueil, l’attente, l’ambiance, la qualité de la buvette et la facilité d’achat du billet.

## De la relation client à l’expérience client
La **relation client** désigne les échanges entre l’entreprise et ses clients : service client, réponses aux réclamations, fichier clients. L’**expérience client** va plus loin : elle prend le point de vue du client sur l’ensemble de son parcours, y compris les moments où l’entreprise ne parle pas directement avec lui (trouver une place de parking, attendre au contrôle d’accès).

Le **CRM** (*Customer Relationship Management*) est l’outil et la démarche de gestion de la relation client : une base de données qui centralise l’historique de chaque client (achats, abonnements, réclamations) pour personnaliser les échanges.

> Un supporter ne compare pas seulement votre stade aux autres stades : il le compare aux meilleures expériences qu’il vit ailleurs, au concert comme en ligne.

## Le parcours client et ses points de contact
Le **parcours client** décrit **toutes les étapes vécues par le client**, du premier contact à la fidélisation. Chaque interaction est un **point de contact** : site de billetterie, mail de confirmation, agent de sécurité, écran géant, application.

~ Découverte → Achat → Venue → Expérience sur place → Après-match → Réachat

Cartographier ce parcours permet de repérer les **irritants** (ce qui agace : file d’attente, application qui plante) et les **moments de vérité**, ces instants où le client se fait une opinion décisive, comme l’entrée dans la tribune ou la réponse à une réclamation.

| Phase | Points de contact | Irritant possible |
| Avant | Site, réseaux, billetterie, mail | Paiement compliqué, frais cachés |
| Pendant | Accès, placement, buvette, animations | Attente trop longue, sono inaudible |
| Après | Mail de remerciement, enquête, réseaux | Aucun suivi, réclamation sans réponse |

## Mesurer l’expérience
Trois indicateurs reviennent dans toutes les entreprises.

Le **NPS** (*Net Promoter Score*) repose sur une question : « Sur une échelle de 0 à 10, recommanderiez-vous ce club à un proche ? ». Les **promoteurs** notent 9 ou 10, les **passifs** 7 ou 8, les **détracteurs** de 0 à 6.

= NPS = % de promoteurs − % de détracteurs

Le NPS va donc de −100 à +100 ; il n’est pas un pourcentage.

Le **CSAT** (*Customer Satisfaction Score*) mesure la satisfaction sur une interaction précise. Le **CES** (*Customer Effort Score*) mesure **l’effort** que le client a dû fournir (acheter, se faire rembourser).

Dans un club, un indicateur de fidélité très suivi est le taux de réabonnement.

= Taux de réabonnement = Abonnés qui renouvellent ÷ Abonnés de la saison précédente × 100

!> L’erreur classique : croire qu’un client satisfait est forcément fidèle. Un client « assez satisfait » part dès qu’une offre plus attirante apparaît ; seul l’attachement crée la fidélité.

## Fidéliser : de la satisfaction à l’attachement
On admet généralement qu’il coûte plus cher de conquérir un nouveau client que de conserver un client existant. D’où l’intérêt de la **fidélisation** : programmes de fidélité (points, avantages abonnés), personnalisation grâce au CRM, accès exclusifs (entraînements ouverts, rencontres avec les joueurs), communauté de supporters animée sur les réseaux. Le but est de transformer un client satisfait en **ambassadeur** qui recommande le club.

## Cas pratique
Un club de football fictif compte **6 000 abonnés**. À la fin de la saison, **4 800** renouvellent leur abonnement. Une enquête auprès de 1 000 abonnés donne : 450 notes de 9 ou 10, 350 notes de 7 ou 8, 200 notes de 0 à 6.

Taux de réabonnement : 4 800 ÷ 6 000 × 100 = **80 %**, donc 20 % d’abonnés perdus.

NPS : 45 % de promoteurs − 20 % de détracteurs = **+25**.

**Analyse.** Les verbatims des détracteurs citent deux irritants : l’attente à la buvette à la mi-temps et l’absence de réponse aux mails. Ce sont des moments de vérité ratés, sans lien avec les résultats sportifs.

**Recommandation.** Ouvrir la commande sur l’application avec retrait sans attente, fixer un délai de réponse aux mails de 48 heures, puis relancer personnellement, via le CRM, les abonnés détracteurs avant la campagne de réabonnement. Mesurer le NPS et le taux de réabonnement l’an prochain pour juger l’effet.`,
          },
          questions: [
            ['Dans le NPS, quelles notes correspondent aux promoteurs ?', ['7 à 10', '8 à 10', '9 et 10', '10 uniquement'], 2, 'Les promoteurs donnent 9 ou 10 ; 7 et 8 sont des passifs.'],
            ['Une enquête donne 60 % de promoteurs, 25 % de passifs et 15 % de détracteurs. Quel est le NPS ?', ['+45', '+60', '+75', '+85'], 0, 'NPS = 60 − 15 = +45 ; les passifs ne comptent pas dans le calcul.'],
            ['Le NPS ne peut jamais être négatif.', ['Vrai', 'Faux'], 1, 'S’il y a plus de détracteurs que de promoteurs, le NPS est négatif ; il va de −100 à +100.'],
            ['Que mesure le Customer Effort Score (CES) ?', ['Le chiffre d’affaires par client', 'L’effort fourni par le client pour accomplir une démarche', 'Le nombre de réclamations', 'La notoriété de la marque'], 1, 'Le CES évalue la facilité ou la difficulté d’une démarche, comme acheter un billet ou se faire rembourser.'],
            ['Dans quelle catégorie un client qui donne la note 6 est-il classé au NPS ?', ['Promoteur', 'Passif', 'Détracteur', 'Neutre, non compté'], 2, 'Toutes les notes de 0 à 6 sont des détracteurs.'],
            ['Un point de contact est…', ['Le numéro de téléphone du service client uniquement', 'Toute interaction entre le client et l’organisation au long du parcours', 'Le guichet de la billetterie uniquement', 'Un indicateur de satisfaction'], 1, 'Site, mail, agent d’accueil, application : chaque interaction est un point de contact.'],
            ['Un club avait 5 000 abonnés ; 4 250 renouvellent. Quel est le taux de réabonnement ?', ['75 %', '80 %', '85 %', '117,6 %'], 2, '4 250 ÷ 5 000 × 100 = 85 %.'],
            ['Un client satisfait est toujours un client fidèle.', ['Vrai', 'Faux'], 1, 'La satisfaction ne suffit pas : un client simplement satisfait peut partir vers une offre plus attirante.'],
            ['À quoi sert principalement un CRM ?', ['À calculer le seuil de rentabilité', 'À centraliser l’historique des clients pour personnaliser la relation', 'À acheter de l’espace publicitaire', 'À fixer le calendrier des matchs'], 1, 'Le CRM rassemble les données de chaque client (achats, échanges) pour adapter la relation.'],
            ['Une longue file d’attente à la buvette pendant la mi-temps est…', ['Un point fort', 'Un irritant du parcours client', 'Un indicateur de NPS', 'Un média gagné'], 1, 'C’est une source d’agacement dans le parcours, à corriger en priorité.'],
            ['Dans quel ordre se déroule le parcours d’un spectateur ?', ['Venue, découverte, achat, après-match', 'Découverte, achat, venue, après-match', 'Achat, découverte, après-match, venue', 'Après-match, venue, achat, découverte'], 1, 'Le spectateur découvre l’offre, achète, vient au match, puis vit l’après-match qui prépare le réachat.'],
            ['Quel est l’objectif ultime de la fidélisation ?', ['Faire baisser les prix', 'Transformer le client satisfait en ambassadeur qui recommande', 'Réduire le nombre de points de contact', 'Remplacer la conquête de nouveaux clients'], 1, 'Un client attaché revient et recommande, ce qui attire de nouveaux clients à moindre coût.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Plan d’action commerciale',
          axe: 'Marketing, communication et développement commercial — 1re année',
          lecon: {
            titre: 'Construire un plan d’action commerciale',
            cours: `Le **plan d’action commerciale** (PAC) est **le document qui traduit la stratégie en actions concrètes** : qui fait quoi, auprès de quelle cible, quand, avec quel budget et pour quel résultat. C’est la feuille de route d’une équipe commerciale sur une période donnée, souvent une saison ou une année.

## La logique du PAC
Un PAC suit toujours le même enchaînement.

~ Diagnostic → Objectifs → Cibles → Actions → Budget et planning → Contrôle

Sauter une étape, c’est prendre un risque : des actions sans diagnostic visent au hasard, des objectifs sans indicateurs ne se contrôlent pas.

## Le diagnostic : la matrice SWOT
La **matrice SWOT** croise deux regards. En interne, on relève les **forces** (*Strengths*) et les **faiblesses** (*Weaknesses*) de l’organisation, sur lesquelles elle a la main. En externe, on relève les **opportunités** (*Opportunities*) et les **menaces** (*Threats*) de l’environnement, qu’elle ne contrôle pas.

| | Positif | Négatif |
| Interne | Forces : équipements récents, coachs reconnus | Faiblesses : parking insuffisant, site web vieillissant |
| Externe | Opportunités : essor du sport en entreprise | Menaces : ouverture d’une salle low cost à proximité |

!> L’erreur classique : ranger un élément externe dans les forces ou les faiblesses. L’arrivée d’un concurrent n’est pas une faiblesse de l’entreprise, c’est une menace de son environnement.

Le SWOT sert à décider : **s’appuyer sur ses forces pour saisir les opportunités, corriger les faiblesses qui exposent aux menaces**.

## Fixer des objectifs SMART
Un objectif commercial doit être **SMART** : **Spécifique** (précis), **Mesurable** (chiffré), **Atteignable**, **Réaliste** et **Temporellement défini** (avec une échéance).

« Vendre plus d’abonnements » n’est pas un objectif. « Passer de 800 à 950 adhérents d’ici au 31 août » en est un.

À chaque objectif correspondent un ou plusieurs **KPI** (*Key Performance Indicators*), les **indicateurs clés de performance** qui permettront de mesurer l’avancement : nombre d’adhérents, taux de conversion, chiffre d’affaires, taux de réabonnement.

= Taux de conversion = Nombre d’achats ÷ Nombre de prospects (ou de visiteurs) × 100

## Choisir les actions
Les actions se rangent en trois familles.

- **La conquête** : attirer de nouveaux clients par la prospection (démarchage des entreprises, salons), les offres d’essai, la publicité, le parrainage.
- **La fidélisation** : garder les clients actuels grâce aux avantages abonnés, au suivi personnalisé, aux événements réservés.
- **Le développement** : vendre davantage aux clients existants, par la **vente additionnelle** (une place de parking avec le billet) ou la **montée en gamme** (passer d’une place en tribune à une place en loge).

L’entonnoir de vente, ou **funnel**, aide à dimensionner la conquête : sur 100 personnes touchées, combien deviennent des prospects, puis des clients ?

> Un bon PAC ne liste pas toutes les actions possibles : il choisit les quelques actions qui répondent le mieux aux objectifs, avec le budget disponible.

## Planifier, budgéter, contrôler
Chaque action reçoit un **responsable**, une **date**, un **budget** et un **indicateur**. Le planning se présente souvent sous forme de calendrier ou de diagramme de Gantt. Le **tableau de bord** réunit les KPI et permet de comparer chaque mois le réalisé au prévu, pour corriger le tir avant la fin de la période.

## Cas pratique
Une salle de fitness fictive compte **800 adhérents**. Son objectif SMART : **950 adhérents au 31 août**. Chaque année, elle perd **25 %** de ses adhérents. Ses séances d’essai gratuites se transforment en adhésion dans **35 %** des cas.

**Calcul.** Adhérents perdus sur l’année : 800 × 25 % = **200**. Pour arriver à 950, il faut 950 − (800 − 200) = **350** nouvelles adhésions.

= Séances d’essai nécessaires = Nouvelles adhésions visées ÷ Taux de conversion

350 ÷ 0,35 = **1 000** séances d’essai à générer sur l’année, soit environ 84 par mois.

**Analyse.** Le diagnostic SWOT fait apparaître une force (coachs reconnus), une faiblesse (taux de départ élevé), une opportunité (demande des entreprises du quartier) et une menace (une salle low cost ouvre à proximité).

**Recommandation.** Conquête : démarcher les entreprises voisines pour proposer des séances d’essai collectives. Fidélisation : bilan offert au troisième mois pour réduire les départs, car chaque point de départ évité réduit le nombre d’essais à générer. Contrôle mensuel de trois KPI : séances d’essai réalisées, taux de conversion, nombre d’adhérents.`,
          },
          questions: [
            ['Dans une matrice SWOT, les forces et les faiblesses concernent…', ['L’environnement externe', 'L’organisation elle-même', 'Uniquement les concurrents', 'Uniquement les clients'], 1, 'Forces et faiblesses relèvent de l’interne ; opportunités et menaces de l’environnement.'],
            ['L’ouverture d’une salle de sport concurrente à proximité est, pour une salle existante…', ['Une force', 'Une faiblesse', 'Une opportunité', 'Une menace'], 3, 'C’est un élément externe défavorable : une menace.'],
            ['Des vestiaires vétustes sont, pour un club…', ['Une faiblesse', 'Une menace', 'Une opportunité', 'Un KPI'], 0, 'C’est un élément interne défavorable, sur lequel le club a la main : une faiblesse.'],
            ['Lequel de ces objectifs est SMART ?', ['Vendre plus de maillots', 'Devenir le club préféré de la région', 'Vendre 2 000 abonnements avant le 1er septembre', 'Améliorer notre image'], 2, 'Il est précis, chiffré et daté, donc mesurable et contrôlable.'],
            ['Un site de billetterie reçoit 1 200 visites et enregistre 60 achats. Quel est le taux de conversion ?', ['2 %', '5 %', '12 %', '20 %'], 1, '60 ÷ 1 200 × 100 = 5 %.'],
            ['Avec un taux de conversion de 20 %, combien de prospects faut-il pour signer 50 nouveaux partenaires ?', ['70', '100', '250', '1 000'], 2, '50 ÷ 0,20 = 250 prospects.'],
            ['Proposer une place de parking à un spectateur qui achète son billet est un exemple de…', ['Vente additionnelle', 'Prospection', 'Segmentation', 'Média gagné'], 0, 'On vend un produit complémentaire à un client déjà acheteur : c’est de la vente additionnelle.'],
            ['Un PAC peut se passer de budget et de calendrier s’il liste bien les actions.', ['Vrai', 'Faux'], 1, 'Sans budget, responsable ni échéance, les actions ne peuvent être ni financées ni contrôlées.'],
            ['Que désigne un KPI ?', ['Un indicateur clé de performance', 'Un outil de segmentation', 'Un type de média', 'Un contrat de sponsoring'], 0, 'Le KPI est un indicateur chiffré qui mesure l’avancement vers un objectif.'],
            ['Quel est l’ordre logique d’un plan d’action commerciale ?', ['Actions, objectifs, diagnostic, contrôle', 'Diagnostic, objectifs, actions, contrôle', 'Objectifs, contrôle, diagnostic, actions', 'Budget, actions, diagnostic, objectifs'], 1, 'On analyse la situation, on fixe des objectifs, on choisit les actions, puis on contrôle les résultats.'],
            ['Démarcher des entreprises pour leur proposer des loges est une action de…', ['Fidélisation', 'Conquête', 'Contrôle', 'Diagnostic'], 1, 'Il s’agit d’attirer de nouveaux clients : c’est une action de conquête par la prospection.'],
            ['Le tableau de bord sert à comparer régulièrement le réalisé au prévu pour corriger les actions en cours de route.', ['Vrai', 'Faux'], 0, 'C’est son rôle : suivre les KPI pendant la période pour réagir avant qu’il ne soit trop tard.'],
          ],
        },

        // ---------------------------------------------------------------- 5
        {
          titre: 'Gestion commerciale et construction budgétaire',
          axe: 'Marketing, communication et développement commercial — 1re année',
          lecon: {
            titre: 'Marges, seuil de rentabilité et budget prévisionnel',
            cours: `Une action commerciale n’est réussie que si elle est **rentable**. Le commercial doit donc savoir lire quelques indicateurs de gestion, calculer une marge et construire un budget. Tous les montants de ce chapitre s’entendent **hors taxes** (HT), sauf mention contraire.

## Les indicateurs de base
= Chiffre d’affaires = Prix de vente unitaire × Quantités vendues

Le **chiffre d’affaires** (CA) mesure le volume des ventes, pas le bénéfice. Pour savoir ce que dépense chaque client, on calcule le **panier moyen**.

= Panier moyen = Chiffre d’affaires ÷ Nombre de transactions

Une boutique de club qui réalise 45 000 € de ventes en 1 500 passages en caisse a un panier moyen de **30 €**. Pour augmenter le CA, on peut jouer sur trois leviers : le nombre de clients, la fréquence d’achat ou le panier moyen.

## Marge, taux de marge et taux de marque
= Marge = Prix de vente − Coût d’achat (ou coût de revient)

La marge peut s’exprimer en pourcentage de deux manières, à ne pas confondre.

= Taux de marge = Marge ÷ Coût d’achat × 100

= Taux de marque = Marge ÷ Prix de vente × 100

Un maillot acheté 30 € et revendu 50 € dégage une marge de 20 €. Son **taux de marge** est 20 ÷ 30 × 100 ≈ **66,7 %** ; son **taux de marque** est 20 ÷ 50 × 100 = **40 %**.

!> L’erreur classique : confondre taux de marge et taux de marque. Le premier se calcule sur le coût d’achat, le second sur le prix de vente ; le taux de marge est donc toujours plus élevé que le taux de marque.

## Charges fixes, charges variables et seuil de rentabilité
Les **charges fixes** ne dépendent pas du volume d’activité : loyer, salaires permanents, location d’une salle pour un événement. Les **charges variables** évoluent avec les quantités vendues : coût des goodies offerts à chaque participant, commission de billetterie sur chaque billet.

= Marge sur coût variable = Chiffre d’affaires − Charges variables

La **marge sur coût variable** (MCV) sert d’abord à couvrir les charges fixes. Le **seuil de rentabilité** est **le chiffre d’affaires à partir duquel l’activité ne perd plus d’argent** : la MCV couvre exactement les charges fixes, le résultat est nul.

= Seuil de rentabilité = Charges fixes ÷ Taux de marge sur coût variable

On peut aussi raisonner en quantités : seuil en unités = charges fixes ÷ MCV unitaire. Le **point mort** est la date à laquelle le seuil est atteint.

= Point mort (en jours) = Seuil de rentabilité ÷ Chiffre d’affaires annuel × 360

> Au-delà du seuil de rentabilité, chaque vente supplémentaire rapporte en bénéfice toute sa marge sur coût variable, puisque les charges fixes sont déjà couvertes.

## Construire un budget prévisionnel
Le **budget prévisionnel** chiffre à l’avance **les charges et les produits** d’un projet ou d’une période. Il se présente en deux colonnes qui doivent s’équilibrer ou dégager un excédent. Côté produits : billetterie, inscriptions, sponsoring, subventions, ventes annexes. Côté charges : location, communication, personnel, matériel, assurances.

On construit un budget avec **prudence** : produits estimés sans optimisme excessif, charges complètes, et une ligne d’imprévus. Pendant le projet, on compare le réalisé au prévu : l’**écart** (réalisé − prévu) signale ce qu’il faut corriger.

## Cas pratique
Une association fictive organise un tournoi de padel sur une journée, ouvert à **64 équipes** au plus. Inscription : **120 € par équipe**. Charges variables par équipe (balles, repas, cadeaux) : **40 €**. Charges fixes : location des terrains 3 000 €, communication 1 500 €, staff et arbitrage 2 000 €, assurance 500 €, soit **7 000 €**.

**Calcul.** MCV par équipe : 120 − 40 = **80 €**. Seuil de rentabilité : 7 000 ÷ 80 = 87,5, soit **88 équipes**. Or le tournoi n’en accueille que 64 : même complet, il perdrait 7 000 − 64 × 80 = **1 880 €**.

**Recommandation.** Trouver un partenaire. Avec un sponsor apportant **2 500 €**, les charges fixes restant à couvrir tombent à 4 500 € : seuil = 4 500 ÷ 80 = 56,25, soit **57 équipes**.

| Budget prévisionnel (64 équipes) | Montant |
| Inscriptions : 64 × 120 € | 7 680 € |
| Sponsoring | 2 500 € |
| Total des produits | 10 180 € |
| Charges variables : 64 × 40 € | 2 560 € |
| Charges fixes | 7 000 € |
| Total des charges | 9 560 € |
| Résultat prévisionnel | 620 € |

Le projet devient rentable s’il réunit au moins 57 équipes ; les inscriptions doivent donc être suivies chaque semaine.`,
          },
          questions: [
            ['Une boutique réalise 45 000 € de chiffre d’affaires en 1 500 transactions. Quel est le panier moyen ?', ['15 €', '30 €', '33 €', '300 €'], 1, '45 000 ÷ 1 500 = 30 €.'],
            ['Une écharpe est achetée 8 € et vendue 20 €. Quel est son taux de marque ?', ['40 %', '60 %', '150 %', '250 %'], 1, 'Marge = 12 € ; taux de marque = 12 ÷ 20 × 100 = 60 %.'],
            ['La même écharpe (achetée 8 €, vendue 20 €) a un taux de marge de…', ['60 %', '100 %', '150 %', '250 %'], 2, 'Taux de marge = 12 ÷ 8 × 100 = 150 %.'],
            ['Le taux de marge et le taux de marque sont deux noms du même indicateur.', ['Vrai', 'Faux'], 1, 'Le taux de marge se calcule sur le coût d’achat, le taux de marque sur le prix de vente.'],
            ['Une entreprise a 30 000 € de charges fixes et un taux de marge sur coût variable de 40 %. Quel est son seuil de rentabilité ?', ['12 000 €', '42 000 €', '75 000 €', '120 000 €'], 2, '30 000 ÷ 0,40 = 75 000 €.'],
            ['Un seuil de rentabilité de 75 000 € pour un chiffre d’affaires annuel régulier de 150 000 € donne un point mort atteint au bout de…', ['90 jours', '180 jours', '200 jours', '360 jours'], 1, '75 000 ÷ 150 000 × 360 = 180 jours, soit vers la fin juin.'],
            ['Un billet est vendu 25 € avec 5 € de charges variables ; les charges fixes sont de 40 000 €. Combien de billets faut-il vendre pour atteindre le seuil ?', ['1 333', '1 600', '2 000', '8 000'], 2, 'MCV unitaire = 20 € ; 40 000 ÷ 20 = 2 000 billets.'],
            ['Lequel de ces éléments est une charge fixe pour une salle de sport ?', ['Le loyer des locaux', 'Les serviettes offertes à chaque client', 'La commission bancaire sur chaque paiement', 'Les boissons offertes à chaque séance'], 0, 'Le loyer ne varie pas avec le nombre de clients ; les autres éléments augmentent avec l’activité.'],
            ['Au-delà du seuil de rentabilité, chaque vente supplémentaire dégage un bénéfice égal à sa marge sur coût variable.', ['Vrai', 'Faux'], 0, 'Les charges fixes étant couvertes, toute la MCV de la vente supplémentaire devient du bénéfice.'],
            ['La marge sur coût variable se calcule ainsi…', ['Chiffre d’affaires − charges fixes', 'Chiffre d’affaires − charges variables', 'Charges fixes − charges variables', 'Prix de vente × quantités'], 1, 'MCV = CA − charges variables ; elle sert ensuite à couvrir les charges fixes.'],
            ['Un budget prévoyait 12 000 € de billetterie ; le réalisé est de 10 500 €. Quel est l’écart ?', ['+1 500 €', '−1 500 €', '−12,5 €', '+22 500 €'], 1, 'Écart = réalisé − prévu = 10 500 − 12 000 = −1 500 €, un écart défavorable.'],
            ['Qu’est-ce qu’un budget prévisionnel ?', ['Le bilan comptable de l’année écoulée', 'Le chiffrage à l’avance des charges et des produits d’un projet', 'La liste des clients à relancer', 'Le calendrier des actions de communication'], 1, 'Il anticipe dépenses et recettes pour vérifier que le projet est finançable et rentable.'],
          ],
        },

        // ---------------------------------------------------------------- 6
        {
          titre: 'Techniques rédactionnelles',
          axe: 'Marketing, communication et développement commercial — 1re année',
          lecon: {
            titre: 'Écrire pour informer, convaincre et être lu',
            cours: `Dans les métiers du sport business, on écrit tous les jours : communiqués de presse, publications sur les réseaux, articles de site, mails à des partenaires, propositions commerciales. Le lecteur est pressé et sollicité de toutes parts. **Écrire, c’est faciliter la lecture** : aller à l’essentiel, être clair, donner envie de lire la suite.

## Les règles d’une écriture claire
- **Une idée par phrase**, des phrases courtes, souvent moins de vingt mots.
- **La voix active** plutôt que la voix passive : « Le club signe un attaquant » plutôt que « Un attaquant a été signé par le club ».
- **Des mots concrets et des chiffres** plutôt que des adjectifs vagues : « 3 000 jeunes licenciés » dit plus que « de très nombreux jeunes ».
- **Le présent de l’indicatif** pour l’actualité, qui rend le texte vivant.
- La **chasse au jargon** : un sigle se développe à sa première apparition.

> Un texte est réussi quand le lecteur comprend l’essentiel en lisant seulement le titre et la première phrase.

## La pyramide inversée et les 5W
La **pyramide inversée** consiste à **placer l’information la plus importante en premier**, puis les détails par ordre d’importance décroissante. Contrairement à la dissertation, qui garde sa conclusion pour la fin, l’écriture journalistique commence par la conclusion.

~ L’essentiel → Les détails importants → Le contexte → Les informations secondaires

Ce plan a un avantage pratique : on peut **couper le texte par la fin** sans perdre l’essentiel. L’essentiel répond aux **5W** du journalisme anglo-saxon, que l’on appelle en français le **QQOQCP** : **Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ?** (*Who, What, Where, When, Why*, auxquels on ajoute *How*).

!> L’erreur classique : raconter dans l’ordre chronologique (« La saison dernière, le club avait entamé des discussions… ») et livrer la vraie nouvelle au troisième paragraphe, que la plupart des lecteurs n’atteindront pas.

## Le communiqué de presse
Le **communiqué de presse** est un texte envoyé aux journalistes pour leur annoncer une information et leur donner envie d’en parler. Ce n’est pas une publicité : le journaliste reste libre de le reprendre ou non. Il tient le plus souvent sur une page.

| Élément | Rôle |
| Logo, date, lieu | Identifier l’émetteur et situer l’information |
| Titre | Donner la nouvelle en une ligne, informatif et précis |
| Chapô | Résumer l’essentiel en deux à quatre lignes, avec les 5W |
| Corps du texte | Développer en pyramide inversée, avec une citation d’un dirigeant |
| À propos | Présenter l’organisation en quelques lignes, texte réutilisé à chaque communiqué |
| Contact presse | Nom, téléphone et mail de la personne à joindre |

Un communiqué peut porter un **embargo** : la mention demande aux journalistes de ne pas publier avant une date et une heure précises.

## Écrire pour le web et les réseaux sociaux
À l’écran, on lit moins qu’on ne **balaie** : l’œil parcourt le titre, les intertitres, le début des paragraphes. On écrit donc pour être repéré.

- Un **titre explicite** qui contient le mot-clé que l’internaute tape dans un moteur de recherche : c’est la base du **référencement naturel** (SEO).
- Des **intertitres**, des paragraphes courts, des listes à puces.
- Des **liens** utiles et un **appel à l’action** clair (*call to action*) : « Je prends ma place », « Je m’inscris ».

Sur les réseaux sociaux, on adapte le format au réseau : accroche dès la première ligne, ton plus direct, visuel ou vidéo, mention des partenaires et des joueurs. Le même message ne s’écrit pas de la même manière sur LinkedIn, pour des partenaires, et sur TikTok, pour de jeunes supporters.

## Cas pratique
Un club de basket fictif, le « BC Rivière », signe un partenariat de trois saisons avec une enseigne régionale de magasins de sport. La première version du communiqué commence ainsi : « Depuis plusieurs mois, notre club, fondé en 1962, réfléchit à son développement… ».

**Analyse.** La nouvelle (le partenariat) est absente du titre et du début ; le texte suit l’ordre chronologique et ne répond pas aux 5W.

**Recommandation.** Réécrire en pyramide inversée.

- Titre : « Le BC Rivière s’associe à une enseigne régionale de sport pour trois saisons ».
- Chapô : qui (le club et l’enseigne), quoi (un partenariat maillot et une opération dans les écoles), où (dans les salles et les magasins de la région), quand (dès la saison prochaine), pourquoi (développer la pratique des jeunes).
- Corps : le détail de l’accord, puis une citation du président, enfin le contexte et l’histoire du club.
- Fin : un « À propos » du club et le contact presse.

Pour les réseaux, une version courte : une photo des deux dirigeants avec le maillot, une phrase d’accroche et un lien vers le communiqué complet.`,
          },
          questions: [
            ['Le principe de la pyramide inversée consiste à…', ['Garder l’information principale pour la conclusion', 'Placer l’information la plus importante en premier', 'Raconter les faits dans l’ordre chronologique', 'Commencer par une citation du dirigeant'], 1, 'L’essentiel vient d’abord, puis les détails par ordre d’importance décroissante.'],
            ['Avec la pyramide inversée, on peut couper un article par la fin sans perdre l’essentiel.', ['Vrai', 'Faux'], 0, 'Les informations les moins importantes étant à la fin, les retirer ne touche pas à l’essentiel.'],
            ['À quoi correspond le QQOQCP ?', ['Qui, quoi, où, quand, comment, pourquoi', 'Qualité, quantité, offre, quotient, coût, prix', 'Question, question, objectif, quand, cible, public', 'Qui, quand, objectif, quoi, contrat, partenaire'], 0, 'Le QQOQCP est l’équivalent français des 5W du journalisme.'],
            ['Dans un communiqué de presse, le chapô sert à…', ['Présenter l’organisation en fin de texte', 'Résumer l’essentiel de l’information en quelques lignes', 'Indiquer le contact presse', 'Remercier les partenaires'], 1, 'Le chapô, placé sous le titre, donne l’essentiel et répond aux 5W.'],
            ['La rubrique « À propos » d’un communiqué de presse…', ['Présente brièvement l’organisation émettrice', 'Contient la citation du président', 'Donne la date de l’embargo', 'Résume la nouvelle en une phrase'], 0, 'C’est un court texte de présentation de l’organisation, repris d’un communiqué à l’autre.'],
            ['Un communiqué de presse est un espace publicitaire acheté dans un journal.', ['Vrai', 'Faux'], 1, 'Le communiqué est envoyé gratuitement aux journalistes, qui restent libres de le reprendre ou non.'],
            ['Que signifie un embargo sur un communiqué de presse ?', ['Le communiqué est confidentiel et ne doit jamais être publié', 'Les journalistes ne doivent pas publier avant une date et une heure fixées', 'Le communiqué est réservé à la presse étrangère', 'Le club refuse toute interview'], 1, 'L’embargo fixe le moment à partir duquel l’information peut être publiée.'],
            ['Quelle phrase est écrite à la voix active ?', ['Un attaquant a été recruté par le club', 'Le match a été remporté par les visiteurs', 'Le club recrute un attaquant', 'Les billets ont été vendus en une heure'], 2, 'Le sujet fait l’action : « Le club recrute » est à la voix active.'],
            ['Pour être bien référencé par un moteur de recherche, le titre d’un article web doit…', ['Être le plus long possible', 'Contenir le mot-clé que tape l’internaute', 'Éviter toute information précise', 'Être écrit en majuscules'], 1, 'Le mot-clé dans un titre explicite aide le moteur et l’internaute à identifier le sujet.'],
            ['« Je prends ma place » en bas d’une publication de match est…', ['Un chapô', 'Un appel à l’action', 'Un embargo', 'Un intertitre'], 1, 'C’est une invitation explicite à agir, le call to action.'],
            ['Comment lit-on le plus souvent un texte à l’écran ?', ['Mot à mot, du début à la fin', 'En balayant titres, intertitres et débuts de paragraphes', 'Uniquement la dernière phrase', 'En commençant par les liens'], 1, 'À l’écran, l’œil balaie ; d’où l’importance des titres, intertitres et paragraphes courts.'],
            ['Quelle est la meilleure première phrase pour annoncer un nouveau partenaire ?', ['« Depuis sa création, le club a toujours cherché à se développer. »', '« Le club signe un partenariat de trois saisons avec une enseigne régionale de sport. »', '« Nous sommes très heureux et fiers de vous annoncer une grande nouvelle. »', '« La saison dernière a été riche en émotions. »'], 1, 'Elle donne immédiatement la nouvelle, avec des faits précis, selon la pyramide inversée.'],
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
