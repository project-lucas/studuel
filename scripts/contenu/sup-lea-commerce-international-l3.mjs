// MARKETING ET COMMERCE INTERNATIONAL — L3 LEA (licence de langues étrangères appliquées anglais-espagnol, 3e année).
// Matière `lea-commerce-international`, classe « L3 lea ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-commerce-international',
  nom: 'Marketing et commerce international',

  titreMigration: 'MARKETING ET COMMERCE INTERNATIONAL L3 LEA — MARKETING INTERNATIONAL, NÉGOCIATION INTERCULTURELLE, FINANCEMENT ET RISQUES À L’EXPORT, MARKETING DIGITAL (4 chapitres)',

  motif: `Contenu de la matière lea-commerce-international de la licence LEA anglais-espagnol,
troisième année (classe « L3 lea »).

Quatre chapitres : le marketing international ; la négociation interculturelle ; le financement et les
risques à l’export ; le marketing digital. Chaque chapitre : une leçon rédigée au niveau L3, terminée
par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le marketing international',
          axe: 'Marketing et commerce international — 3e année',
          lecon: {
            titre: 'Choisir ses marchés, son mode d’entrée et adapter son marketing mix',
            cours: `Le **marketing international** applique les outils du marketing à plusieurs marchés étrangers. Il pose trois questions : **où** aller, **comment** y entrer, **quoi** adapter. Contrairement à l’exportation opportuniste, il suppose une démarche méthodique, car la distance géographique, culturelle et réglementaire multiplie les risques.

## Choisir les marchés : la sélection progressive
La démarche procède par **entonnoirs successifs**.
1. **Tri macro** : un grand nombre de pays est examiné avec quelques critères : taille du marché (population, produit intérieur brut), niveau de vie, croissance, risque-pays, accords commerciaux avec la France ou l’Union européenne.
2. **Analyse fine** : pour les pays retenus, on étudie la demande du produit, la concurrence, les circuits de distribution, la réglementation, les droits de douane, les normes.
3. **Choix final** : on combine l’**attractivité du marché** (taille, croissance, accès) et la **compétitivité de l’entreprise** (position, ressources) dans une matrice, et on hiérarchise les pays.

Les sources utiles : Business France, les douanes, la Banque mondiale, l’OMC, l’Organisation de coopération et de développement économiques, les études de marché sectorielles et les salons professionnels. Pour le **risque-pays**, des organismes spécialisés publient des notations, comme Coface.

## Les modes d’entrée
| Mode | Principe | Contrôle | Risque et investissement |
| **exportation indirecte** | via un intermédiaire (agent, négociant) installé dans le pays d’origine | faible | faibles |
| **exportation directe** | l’entreprise vend elle-même ou via un distributeur étranger | moyen | modérés |
| **licence** | cession du droit d’exploiter une marque, un brevet contre redevance | faible | faibles |
| **franchise** | transfert d’un concept complet contre redevance | moyen | modérés |
| **coentreprise** (*joint venture*) | société créée avec un partenaire local | partagé | moyens |
| **filiale** de production ou de vente | implantation propre | élevé | élevés |
| **acquisition** | rachat d’une entreprise locale | élevé | très élevés |

Le choix dépend du **potentiel** du marché, des **ressources**, du **risque**, du degré de **contrôle** souhaité et des obstacles réglementaires.

## Standardisation ou adaptation ?
- **Standardisation** (ou globalisation) : un produit, une marque, un message identiques partout ; économies d’échelle, image cohérente.
- **Adaptation** : modifier l’offre selon chaque marché : goûts, normes, langue, pouvoir d’achat, culture.
- **Compromis** : « penser global, agir local » (*think global, act local*), ou **glocalisation** : socle commun et adaptations ciblées.
L’adaptation concerne les **normes** (tension électrique, étiquetage, tailles), la **culture** (couleurs, symboles, religion), les **usages** (conditionnement, fréquence d’achat) et le **pouvoir d’achat**.

## Le marketing mix international
- **Produit** : adaptation du produit, de l’emballage, du nom (vérifier qu’une marque ne signifie rien de fâcheux dans la langue locale), des garanties et du service.
- **Prix** : le prix à l’export est plus élevé que le prix national à cause des coûts supplémentaires, ce qu’on appelle l’**escalade des prix** (*price escalation*). Il faut tenir compte des **droits de douane**, du **transport**, de l’**assurance**, des **marges des intermédiaires**, des **taxes** et du **taux de change**.
- **Distribution** : choix du circuit (direct, agent, distributeur, grande distribution, commerce en ligne), logistique, délais.
- **Communication** : message, langue, canaux ; traduction ou transcréation (adaptation créative) ; contraintes légales (publicité comparative, produits sensibles).

## Exemple chiffré : l’escalade des prix
Un produit sort d’usine à 100 euros. Avec 10 euros de transport, 5 euros d’assurance, 8 % de droits de douane sur la valeur en douane (115 euros), 20 % de marge pour l’importateur et 25 % de marge pour le distributeur, puis une taxe de 20 %, le prix en rayon dépasse le double du prix départ usine.
- Valeur en douane : 100 + 10 + 5 = 115 euros.
- Droits de douane : 115 × 0,08 = 9,20 euros ; coût rendu : 124,20 euros.
- Marge de l’importateur 20 % : 124,20 × 1,20 = 149,04 euros.
- Marge du distributeur 25 % : 149,04 × 1,25 = 186,30 euros.
- Taxe de 20 % : 186,30 × 1,20 = 223,56 euros.
Le consommateur paie environ 2,2 fois le prix départ usine, ce qui peut rendre le produit inaccessible dans un marché sensible au prix.

## Le plan de marketing international
Il comprend : un diagnostic, des objectifs chiffrés, la stratégie de ciblage, le mix, un plan d’action, un budget et des indicateurs de suivi. Il doit être révisé périodiquement.

## Cas pratique
*Situation.* Une PME française de cosmétiques naturels hésite entre le Japon et le Brésil.

*Analyse.* Japon : marché mûr, exigeant sur la qualité, la réglementation et l’emballage, avec une distribution structurée ; entrée possible par un distributeur local. Brésil : marché vaste et en croissance, mais avec des droits de douane élevés, des procédures d’importation lourdes et un risque de change ; une coentreprise ou un partenaire local peut aider. Elle utilisera une matrice attractivité-compétitivité, commencera par un seul marché, testera son produit auprès de consommateurs locaux, puis généralisera.

*Bilan.* Le marketing international repose sur la sélection méthodique des marchés, le choix d’un mode d’entrée proportionné aux ressources et une adaptation raisonnée du mix.`,
          },
          questions: [
            ['Quelle démarche est recommandée pour choisir les marchés ?', ['Entonnoirs successifs', 'Choix au hasard', 'Suivre les concurrents sans analyse', 'Choisir le pays le plus proche'], 0, 'On trie les pays avec des critères de plus en plus fins.'],
            ['Quel organisme public français aide les entreprises à l’export ?', ['Business France', 'La Cour des comptes', 'Le Sénat', 'L’Insee uniquement'], 0, 'Business France accompagne les exportateurs.'],
            ['Quel mode d’entrée offre le plus de contrôle mais aussi le plus de risque ?', ['La filiale ou l’acquisition', 'L’exportation indirecte', 'La licence', 'Le simple envoi de catalogue'], 0, 'Une implantation propre donne le contrôle mais mobilise des capitaux.'],
            ['Qu’est-ce qu’une licence ?', ['La cession du droit d’exploiter une marque ou un brevet contre redevance', 'Un permis de conduire', 'Une société commune', 'Une filiale'], 0, 'Le licencié exploite le droit et verse une redevance.'],
            ['Que désigne la glocalisation ?', ['Un socle commun avec des adaptations locales', 'La fermeture des frontières', 'Une monnaie unique', 'Une vente en ligne'], 0, 'Think global, act local.'],
            ['Qu’est-ce que l’escalade des prix ?', ['La hausse du prix due aux coûts supplémentaires de l’export', 'La baisse des prix à l’export', 'Un rabais de quantité', 'Un prix fixe mondial'], 0, 'Transport, droits, marges et taxes élèvent le prix final.'],
            ['Dans l’exemple chiffré, quelle est la valeur en douane ?', ['115 euros', '100 euros', '124,20 euros', '186,30 euros'], 0, 'Prix, transport et assurance : 100 + 10 + 5.'],
            ['Quel est le coût rendu après droits de douane de 8 % dans l’exemple ?', ['124,20 euros', '115 euros', '149,04 euros', '120 euros'], 0, '115 plus 9,20 de droits donne 124,20 euros.'],
            ['Que signifie « transcréation » ?', ['Adapter créativement un message à une culture', 'Traduire mot à mot', 'Créer une société', 'Acheter une marque'], 0, 'La transcréation adapte le sens et l’effet du message, pas seulement les mots.'],
            ['Que désigne le risque-pays ?', ['Le risque lié à la situation politique et économique d’un pays', 'Le risque de météo', 'Le risque d’inventaire', 'Le risque d’une panne informatique'], 0, 'Il regroupe risques politique, économique, financier et de transfert.'],
            ['Quel élément du mix peut nécessiter de changer le nom d’un produit ?', ['Le produit', 'Le prix', 'La distribution', 'La logistique'], 0, 'Une marque peut avoir un sens fâcheux dans une autre langue.'],
            ['Quelle est une coentreprise ?', ['Une société créée avec un partenaire local', 'Un contrat de transport', 'Un salon professionnel', 'Un impôt'], 0, 'Joint venture : le risque et le contrôle sont partagés.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La négociation interculturelle',
          axe: 'Marketing et commerce international — 3e année',
          lecon: {
            titre: 'Préparer et conduire une négociation entre cultures : modèles, méthodes, pièges',
            cours: `La **négociation commerciale internationale** réunit des partenaires qui ne partagent ni la même langue, ni les mêmes usages, ni la même conception du temps ou de la relation. Une erreur de style peut faire échouer un accord pourtant intéressant. La compétence **interculturelle** consiste à repérer ces écarts, à les respecter et à adapter son comportement sans caricaturer l’autre.

## La négociation en général
- **Position** : ce que chacun demande (« je veux 100 »). **Intérêt** : ce qui motive la demande (« j’ai besoin d’une livraison fiable »).
- **Négociation distributive** (ou compétitive) : un gain pour l’un est une perte pour l’autre (le prix). **Négociation intégrative** : on cherche des solutions qui créent de la valeur pour les deux (délais, volumes, service, paiement).
- **Méthode de Harvard** (Fisher et Ury, 1981) : séparer les personnes du problème, se concentrer sur les **intérêts** plutôt que sur les positions, imaginer des options à bénéfice mutuel, utiliser des critères objectifs.
- **BATNA** (*Best Alternative To a Negotiated Agreement*) : la meilleure solution de repli si la négociation échoue. Elle fixe le **seuil de rupture** : plus elle est bonne, plus on négocie fermement.
- **Zone d’accord possible** (ZOPA) : intervalle où l’accord est acceptable pour les deux.

*Exemple chiffré.* Le vendeur n’accepterait pas moins de 90 euros l’unité (son seuil), l’acheteur ne paierait pas plus de 110 euros. La zone d’accord possible va de 90 à 110 euros : l’accord se fera quelque part dans cet intervalle, selon l’habileté de chacun. Si le seuil du vendeur était 120 euros, il n’y aurait aucune zone d’accord, sauf à modifier les conditions (volume, délai, paiement).

## Les phases de la négociation
1. **Préparation** : objectifs, seuils, BATNA, informations sur l’autre partie et sa culture, composition de l’équipe, ordre du jour.
2. **Ouverture** : contact, établissement de la relation, cadre.
3. **Exploration** : questions, besoins, intérêts.
4. **Proposition et marchandage** : offres, concessions échelonnées, contreparties (« si... alors... »).
5. **Conclusion** : accord, reformulation, contrat écrit.
6. **Suivi** : mise en œuvre, relation durable.

## Les grilles de lecture des cultures
- **Contexte fort et contexte faible** (Edward Hall) : dans les cultures à **contexte faible** (États-Unis, Allemagne), le message est explicite et passe par les mots, le contrat est détaillé ; dans les cultures à **contexte fort** (Japon, Chine, pays arabes, Amérique latine), le sens dépend du contexte, de la relation et du non-dit.
- **Temps monochrone et polychrone** (Hall) : monochrone, on fait une chose à la fois, on respecte les horaires (Allemagne, Suisse) ; polychrone, plusieurs activités simultanées, souplesse du calendrier, priorité à la relation (nombreux pays d’Amérique latine et du bassin méditerranéen).
- **Dimensions de Geert Hofstede** : distance hiérarchique, individualisme ou collectivisme, masculinité ou féminité, contrôle de l’incertitude, orientation à long terme, indulgence. Elles donnent des tendances nationales moyennes, non des vérités sur les individus.
- **Erin Meyer** (*The Culture Map*) : huit échelles, dont la communication, la manière de donner un retour (direct ou indirect), la prise de décision (consensuelle ou descendante), la confiance (fondée sur la tâche ou sur la relation).

## Quelques tendances prudentes
| Pays ou zone | Traits souvent observés |
| Allemagne | préparation approfondie, ponctualité, franchise, précision du contrat |
| États-Unis | rapidité, pragmatisme, contrat détaillé, informalité |
| Royaume-Uni | euphémisme, humour, courtoisie indirecte |
| Japon | consensus, hiérarchie, échange de cartes de visite avec respect, décisions prises collectivement et lentement |
| Chine | importance des relations de confiance (*guanxi*) et de la « face » (*mianzi*), banquets, patience |
| Pays arabes | relation personnelle, hospitalité, rôle de la parole donnée |
| Amérique latine | chaleur, relation avant l’affaire, hiérarchie |
| France | débat d’idées, argumentation, hiérarchie, rôle de la logique |

Ces tendances sont des **hypothèses** à vérifier, non des règles : les personnes, les générations et les entreprises varient.

## Les pièges
- **Ethnocentrisme** : juger l’autre à l’aune de ses propres normes.
- **Stéréotype** : appliquer une généralité à un individu.
- **Malentendu linguistique** : un « oui » peut signifier « j’ai compris » et non « j’accepte » ; un « ça va être difficile » peut signifier non.
- **Gestes** : le geste du pouce levé, l’usage de la main gauche, la distance physique ont des sens variables.
- **Cadeaux** : certains cadeaux sont appréciés, d’autres perçus comme des tentatives de corruption.

## Bonnes pratiques
1. S’informer sur la culture de l’interlocuteur et sur ses attentes.
2. Écouter, reformuler, poser des questions ouvertes.
3. Adapter le rythme et le style sans renier ses valeurs.
4. Travailler avec un **interprète** ou un intermédiaire de confiance quand la langue est un obstacle.
5. Confirmer par écrit les points d’accord.
6. Distinguer pratiques culturelles et comportements personnels.

## Cas pratique
*Situation.* Une équipe commerciale française négocie un contrat avec des acheteurs japonais. Après deux réunions, les Japonais disent : « Nous allons y réfléchir. » Les Français s’impatientent.

*Analyse.* Au Japon, les décisions se prennent collectivement, par consensus, et peuvent exiger un travail préalable en interne. La phrase ne signifie ni refus ni accord. Les Français doivent rester patients, maintenir le contact, proposer de fournir des documents complémentaires, respecter la hiérarchie dans l’équipe adverse, et éviter de presser, ce qui pourrait faire perdre la face à leurs interlocuteurs.

*Bilan.* Négocier entre cultures, c’est préparer ses seuils et son BATNA, comprendre les différences de contexte et de temps, éviter stéréotypes et ethnocentrisme, et construire la confiance avant l’accord.`,
          },
          questions: [
            ['Que signifie BATNA ?', ['Best Alternative To a Negotiated Agreement', 'Basic Accord To Negotiate Abroad', 'Budget And Tax Negotiation Analysis', 'Business Attitude Toward Negotiators'], 0, 'C’est la meilleure solution de repli en cas d’échec.'],
            ['Quelle distinction oppose position et intérêt ?', ['La position est ce que l’on demande, l’intérêt est ce qui motive la demande', 'Aucune', 'L’intérêt est un prix', 'La position est un contrat'], 0, 'On gagne à négocier sur les intérêts plutôt que sur les positions.'],
            ['Qui est à l’origine de la distinction contexte fort et contexte faible ?', ['Edward Hall', 'Adam Smith', 'Michael Porter', 'Philip Kotler'], 0, 'Edward T. Hall, anthropologue américain.'],
            ['Dans une culture à contexte faible, le message est…', ['explicite, porté par les mots', 'surtout implicite', 'toujours oral', 'toujours silencieux'], 0, 'Aux États-Unis ou en Allemagne, on dit les choses clairement.'],
            ['Un temps polychrone signifie…', ['Plusieurs activités simultanées et souplesse du calendrier', 'Un horaire strict, une seule tâche', 'Un travail de nuit', 'Une absence d’horaires'], 0, 'La relation prime souvent sur le calendrier.'],
            ['Que représente la ZOPA ?', ['La zone d’accord possible entre les seuils des deux parties', 'Une zone douanière', 'Une monnaie', 'Un type de contrat'], 0, 'C’est l’intervalle où l’accord est acceptable pour les deux.'],
            ['Si le vendeur accepte au minimum 90 et l’acheteur au maximum 110, la zone d’accord est…', ['entre 90 et 110', 'au-dessus de 110', 'au-dessous de 90', 'inexistante'], 0, 'Tout prix entre les deux seuils est acceptable.'],
            ['Que désigne « guanxi » en Chine ?', ['Les relations de confiance et de réseau', 'Un plat', 'Une monnaie', 'Un impôt'], 0, 'Le guanxi désigne les liens personnels qui facilitent les affaires.'],
            ['Quel est le danger de l’ethnocentrisme ?', ['Juger l’autre selon ses propres normes', 'Parler trop de langues', 'Voyager trop', 'Avoir un interprète'], 0, 'Il empêche de comprendre les pratiques de l’autre.'],
            ['Les dimensions de Hofstede décrivent…', ['des tendances moyennes nationales, non des individus', 'des lois juridiques', 'des taux de change', 'des types de contrats'], 0, 'Il s’agit de moyennes à manier avec prudence.'],
            ['Quelle est la bonne attitude face à un « Nous allons y réfléchir » japonais ?', ['Rester patient et fournir des informations', 'Exiger une signature immédiate', 'Quitter la salle', 'Baisser le prix aussitôt'], 0, 'Le consensus demande du temps ; la pression est contre-productive.'],
            ['Dans la méthode de Harvard, on recommande de…', ['séparer les personnes du problème', 'attaquer l’interlocuteur', 'cacher toutes les informations', 'négocier uniquement sur le prix'], 0, 'On traite le problème, pas la personne, et on cherche des intérêts communs.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le financement et les risques à l’export',
          axe: 'Marketing et commerce international — 3e année',
          lecon: {
            titre: 'Risques, moyens de paiement, assurance, financement et couverture de change',
            cours: `Exporter, c’est vendre à un client éloigné, souvent inconnu, dans une autre monnaie et sous une autre loi. Le vendeur subit des **risques** plus grands qu’en France et dispose de **techniques** pour s’en protéger et pour **financer** le délai de paiement. Savoir les choisir est une compétence centrale du commerce international.

## Les risques à l’export
| Risque | Définition | Exemple |
| **risque commercial** | défaut ou insolvabilité du client | l’acheteur ne paie pas |
| **risque politique** | événement lié à l’État : guerre, expropriation, embargo, blocage des transferts | impossibilité de transférer les devises |
| **risque de change** | variation du taux de change entre la facturation et l’encaissement | recette en euros réduite |
| **risque de transport** | perte, avarie, retard de la marchandise | conteneur endommagé |
| **risque de crédit-pays** | situation économique générale d’un pays | crise de la dette |
| **risque de fabrication** | annulation après début de production | commande spécifique annulée |

## Les moyens de paiement internationaux
Du plus risqué pour le vendeur au plus sûr :
1. **Compte ouvert** (*open account*) : le vendeur expédie, puis le client paie à échéance. Confiance totale, risque maximal.
2. **Virement** : simple et peu coûteux ; sécurisé s’il est effectué **avant** l’expédition (paiement d’avance).
3. **Chèque, effet de commerce** : peu sûrs à l’international.
4. **Remise documentaire** : le vendeur envoie les documents à sa banque, qui les transmet à la banque de l’acheteur. Deux variantes : **documents contre paiement** (D/P), l’acheteur obtient les documents seulement en payant ; **documents contre acceptation** (D/A), il les obtient en acceptant une traite à échéance. La banque n’est pas garante du paiement.
5. **Crédit documentaire** : engagement d’une banque à payer le vendeur si celui-ci présente des **documents conformes** aux conditions fixées. Règles uniformes de la CCI (RUU 600). Il est **irrévocable** en pratique. Il peut être **confirmé** par une banque du pays du vendeur, qui ajoute son propre engagement, en cas de doute sur la banque émettrice ou sur le pays.
6. **Garantie bancaire à première demande** et **lettre de crédit stand-by** : sûretés qui se déclenchent sur simple demande du bénéficiaire.

### Les acteurs du crédit documentaire
- **Donneur d’ordre** : l’acheteur, qui demande l’ouverture.
- **Banque émettrice** : banque de l’acheteur, qui s’engage.
- **Banque notificatrice ou confirmante** : banque du vendeur.
- **Bénéficiaire** : le vendeur.
Les documents exigés sont typiquement la **facture commerciale**, le **connaissement** (transport maritime), la **police d’assurance**, le **certificat d’origine**, la **liste de colisage**. Le principe est celui de l’**indépendance** : les banques examinent les documents, non les marchandises. Une divergence même minime peut permettre à la banque de refuser le paiement : la **conformité stricte** est capitale.

## L’assurance-crédit à l’export
L’**assurance-crédit** garantit le vendeur contre l’insolvabilité de l’acheteur et contre certains risques politiques. Des assureurs privés comme Coface proposent des contrats ; **Bpifrance Assurance Export** gère pour le compte de l’État des assurances publiques, notamment pour les risques à moyen et long terme. L’assuré supporte une quotité non garantie.

## Le financement
- **Crédit fournisseur** : le vendeur accorde un délai de paiement à l’acheteur, en général refinancé auprès de sa banque (mobilisation de créance, escompte).
- **Crédit acheteur** : une banque prête directement à l’acheteur, qui paie comptant le vendeur ; usuel pour les gros contrats d’équipement.
- **Affacturage** (*factoring*) : cession des créances commerciales à un factor, qui avance les fonds et peut assurer le recouvrement.
- **Forfaitage** : rachat sans recours, à forfait, de créances à moyen terme, avec transfert du risque au financeur.
- **Préfinancement** : financement de la production avant livraison.
- **Avances en devises** : emprunt dans la devise de la facture, remboursé par l’encaissement, ce qui couvre le change.

## La couverture du risque de change
- **Contrat à terme** (*forward*) : on fixe aujourd’hui le cours auquel on échangera les devises à une date future. Le résultat est connu, mais on renonce à une évolution favorable.
- **Option de change** : droit, non obligation, d’échanger à un cours fixé, contre le paiement d’une prime.
- **Facturation en euros** : transfère le risque à l’acheteur, mais peut réduire la compétitivité.
- **Compensation naturelle** (*netting*) : acheter et vendre dans la même devise pour réduire l’exposition.

*Exemple chiffré.* Un exportateur vend pour 200 000 dollars, payables dans six mois. Au cours du jour, 1 euro = 1,10 dollar, il escompte 200 000 / 1,10, soit environ 181 818 euros. Il se couvre par un contrat à terme à 1,12 (le cours à terme de l’euro est supérieur au cours du jour, car les taux d’intérêt du dollar sont plus élevés) : il recevra 200 000 / 1,12, soit environ 178 571 euros, quoi qu’il arrive. Sans couverture, si l’euro monte à 1,20, il ne recevrait que 166 667 euros ; s’il baisse à 1,00, il recevrait 200 000 euros.

## Cas pratique
*Situation.* Une PME vend des machines pour 500 000 euros à un client dans un pays à risque politique élevé, jamais livré auparavant. Quelle technique choisir ?

*Corrigé.* Un **crédit documentaire irrévocable et confirmé** protège la PME : l’engagement d’une banque solide du pays du vendeur couvre le risque commercial et le risque politique. Elle exigera des documents rigoureusement conformes. En complément, une **assurance-crédit** peut couvrir le risque politique, et si la facture est en devises, une couverture de change. Le coût du crédit documentaire doit être intégré au prix.

*Bilan.* À l’export, on évalue les risques, on choisit le moyen de paiement selon la confiance et le pays, on finance le délai accordé et on couvre le change.`,
          },
          questions: [
            ['Quel moyen de paiement est le plus risqué pour le vendeur ?', ['Le compte ouvert', 'Le crédit documentaire confirmé', 'Le virement d’avance', 'La garantie à première demande'], 0, 'Il expédie avant d’être payé, sans garantie.'],
            ['Dans une remise documentaire D/P, l’acheteur obtient les documents…', ['en payant', 'en promettant seulement', 'gratuitement', 'sans banque'], 0, 'D/P : documents contre paiement.'],
            ['La banque est-elle garante du paiement dans une remise documentaire ?', ['Non', 'Oui, toujours', 'Oui, si l’acheteur est sérieux', 'Seulement en Europe'], 0, 'Elle n’est qu’un intermédiaire, ce qui la distingue du crédit documentaire.'],
            ['Quel organisme édicte les RUU 600 ?', ['La Chambre de commerce internationale', 'L’OMC', 'La Banque de France', 'L’ONU'], 0, 'Les règles et usances uniformes sont éditées par la CCI.'],
            ['Que signifie qu’un crédit documentaire est « confirmé » ?', ['Une banque du pays du vendeur ajoute son propre engagement', 'Il est signé deux fois', 'Il est gratuit', 'Il est valable à vie'], 0, 'La banque confirmante garantit le paiement en plus de la banque émettrice.'],
            ['Que vérifient les banques dans un crédit documentaire ?', ['La conformité des documents', 'La qualité des marchandises', 'Le prix du marché', 'La solvabilité du transporteur'], 0, 'Principe d’indépendance : elles ne contrôlent pas les marchandises.'],
            ['Quel document prouve le transport maritime ?', ['Le connaissement', 'Le bon de commande', 'Le devis', 'Le contrat de travail'], 0, 'Le connaissement, ou bill of lading.'],
            ['Que fait Coface ?', ['Propose notamment de l’assurance-crédit et des notations de risque-pays', 'Vend des marchandises', 'Gère les douanes', 'Édite les Incoterms'], 0, 'Coface est un assureur-crédit.'],
            ['Qu’est-ce que l’affacturage ?', ['La cession de créances à un factor qui avance les fonds', 'Un impôt', 'La vente d’un brevet', 'Un contrat de transport'], 0, 'Le factor finance et peut recouvrer les créances.'],
            ['À quoi sert un contrat à terme de change ?', ['À fixer aujourd’hui un cours pour une opération future', 'À acheter un immeuble', 'À payer des impôts', 'À prêter à un client'], 0, 'On connaît à l’avance le montant en monnaie nationale.'],
            ['Dans l’exemple, avec un terme à 1,12, que recevra l’exportateur pour 200 000 dollars ?', ['Environ 178 571 euros', 'Environ 181 818 euros', 'Environ 166 667 euros', '200 000 euros'], 0, '200 000 divisé par 1,12 donne environ 178 571 euros.'],
            ['Quelle différence entre option et contrat à terme de change ?', ['L’option est un droit, le terme une obligation', 'Aucune', 'Le terme est un droit, l’option une obligation', 'L’option est gratuite et sans limite'], 0, 'L’option donne un droit contre une prime ; le terme engage les deux parties.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le marketing digital',
          axe: 'Marketing et commerce international — 3e année',
          lecon: {
            titre: 'Référencement, publicité en ligne, réseaux sociaux, indicateurs et cadre juridique',
            cours: `Le **marketing digital** regroupe les actions de marketing menées par les canaux numériques : sites web, moteurs de recherche, réseaux sociaux, e-mails, applications, places de marché. Il est particulièrement précieux à l’international, car il permet de toucher des clients éloignés à moindre coût et de mesurer précisément les résultats. Il impose aussi de s’adapter à chaque pays : langue, usages, plateformes, réglementation.

## Les leviers principaux
| Levier | Principe | Mesure |
| **SEO** (*Search Engine Optimization*) | référencement naturel : apparaître dans les résultats non payants | position, trafic organique |
| **SEA** (*Search Engine Advertising*) | liens sponsorisés payants sur les moteurs | coût par clic, conversions |
| **Réseaux sociaux** (*social media*) | contenu, communauté, publicité ciblée | engagement, portée, conversions |
| **E-mailing** | messages envoyés à une base d’adresses | taux d’ouverture, de clic |
| **Marketing de contenu** | articles, vidéos, guides pour attirer et fidéliser | trafic, leads |
| **Affiliation** | des partenaires touchent une commission sur les ventes | coût d’acquisition |
| **Marketing d’influence** | des créateurs recommandent un produit | portée, conversions |
| **Places de marché** (*marketplaces*) | vendre via une plateforme tierce | ventes, avis |

## Le tunnel de conversion
Le parcours du client se décrit comme un **tunnel** : **attirer** (visiteurs), **convaincre** (prospects, *leads*), **convertir** (acheteurs), **fidéliser** (clients réguliers) et **recommander**. À chaque étape, une partie des personnes disparaît ; l’enjeu est d’en perdre le moins possible. L’**inbound marketing** attire le client par un contenu utile, au lieu de l’interrompre par la publicité.

## Les indicateurs
- **Impression** : affichage d’une publicité. **Clic** : action de l’internaute.
- **CTR** (taux de clic) = clics / impressions.
- **CPC** (coût par clic), **CPM** (coût pour mille impressions), **CPA** (coût par acquisition).
- **Taux de conversion** = acheteurs / visiteurs.
- **Panier moyen** : montant moyen d’une commande.
- **CAC** (coût d’acquisition client) et **valeur vie client** (*customer lifetime value*) : une acquisition est rentable si la valeur vie dépasse largement le coût.
- **ROAS** (*Return On Ad Spend*) = chiffre d’affaires généré / dépense publicitaire.

*Exemple chiffré.* Budget publicitaire : 2 000 euros ; CPC : 0,50 euro.
- Clics : 2 000 / 0,50 = 4 000.
- Taux de conversion de 2 % : 4 000 × 0,02 = 80 ventes.
- Panier moyen de 60 euros : chiffre d’affaires = 80 × 60 = 4 800 euros.
- ROAS = 4 800 / 2 000 = 2,4 ; CPA = 2 000 / 80 = 25 euros.
Si la marge brute est de 40 % (soit 1 920 euros), la campagne ne couvre pas son coût de 2 000 euros : il faut améliorer la conversion, le panier ou le coût du clic. Un ROAS de 2,4 n’est donc pas toujours rentable : tout dépend de la marge.

## Le marketing digital à l’international
- **Localisation** : traduire le site, adapter les prix et la monnaie, les unités, les formats de date, les images ; l’adaptation culturelle dépasse la traduction.
- **Référencement international** : balises de langue et de pays (*hreflang*), structure par domaine national ou sous-répertoire, mots-clés propres à chaque langue (le mot cherché n’est pas la traduction littérale).
- **Plateformes** : Google domine dans de nombreux pays, mais pas partout ; en Chine, les réseaux dominants sont locaux (WeChat, Weibo, Douyin) ; il faut étudier le paysage de chaque pays.
- **Paiement et livraison** : proposer les moyens de paiement locaux, des frais et des délais de livraison clairs, des retours faciles.
- **Places de marché** : permettent de tester un marché sans site propre.
- **Fiscalité** : dans l’Union, pour les ventes à distance aux particuliers, un guichet unique en matière de TVA (OSS) facilite la déclaration depuis 2021.

## Le cadre juridique
- **RGPD** (règlement général sur la protection des données, applicable depuis le 25 mai 2018) : toute entreprise traitant des données de personnes dans l’Union doit respecter des principes : licéité, finalité, minimisation, sécurité, information, **consentement** pour les cookies non essentiels, droits d’accès, de rectification et d’effacement. La **CNIL** est l’autorité française de contrôle ; les sanctions peuvent être lourdes.
- **Droit de la consommation** : information précise, droit de rétractation de quatorze jours pour les ventes à distance aux consommateurs dans l’Union, avec des exceptions.
- **Publicité** : loyale et identifiable ; les contenus sponsorisés doivent être signalés.
- **Propriété intellectuelle** : droits sur les images, les musiques, les marques.

## Cas pratique
*Situation.* Une marque française de thé en ligne veut vendre en Espagne. Budget de test : 3 000 euros.

*Proposition.* Traduire et localiser le site en espagnol d’Espagne, avec les prix en euros, la livraison locale et des moyens de paiement familiers aux clients. Lancer un test en SEA sur des mots-clés espagnols, mesurer CTR, CPC, conversion et CPA. Créer des contenus en espagnol (guides de dégustation) pour le SEO. Constituer une base d’e-mails avec consentement explicite. Tester ensuite un partenariat avec des créateurs locaux. Après quelques semaines, comparer le CAC à la marge par commande pour décider d’augmenter ou non le budget.

*Bilan.* Le marketing digital permet d’agir à l’international à un coût maîtrisé : il se pilote par les chiffres, s’adapte à chaque marché et s’exerce dans le cadre du RGPD et du droit de la consommation.`,
          },
          questions: [
            ['Que signifie SEO ?', ['Search Engine Optimization', 'Sales Execution Office', 'Social Engagement Overview', 'Site Entry Order'], 0, 'Optimisation pour les moteurs de recherche : référencement naturel.'],
            ['Que désigne le SEA ?', ['La publicité payante sur les moteurs de recherche', 'Le référencement naturel', 'Un réseau social', 'Un logiciel de comptabilité'], 0, 'Search Engine Advertising : liens sponsorisés.'],
            ['Comment calcule-t-on le CTR ?', ['Clics divisés par impressions', 'Ventes divisées par clics', 'Budget divisé par ventes', 'Impressions divisées par clics'], 0, 'Le taux de clic est le rapport des clics aux impressions.'],
            ['Avec 2 000 euros et un CPC de 0,50 euro, combien de clics ?', ['4 000', '1 000', '2 000', '400'], 0, '2 000 divisé par 0,50 donne 4 000 clics.'],
            ['Avec 4 000 clics et 2 % de conversion, combien de ventes ?', ['80', '8', '800', '40'], 0, '4 000 multiplié par 0,02 donne 80 ventes.'],
            ['Avec 4 800 euros de chiffre d’affaires pour 2 000 euros de dépense, quel est le ROAS ?', ['2,4', '0,4', '4,8', '24'], 0, '4 800 divisé par 2 000 donne 2,4.'],
            ['Que désigne le CPA ?', ['Le coût par acquisition', 'Le coût par affichage', 'Le chiffre par agent', 'Le client par année'], 0, 'Il mesure le coût pour obtenir un client ou une vente.'],
            ['Que désigne « hreflang » ?', ['Une balise indiquant langue et pays d’une page', 'Une monnaie', 'Un type de cookie', 'Un réseau social'], 0, 'Elle aide les moteurs à servir la bonne version linguistique.'],
            ['Quel texte européen protège les données personnelles ?', ['Le RGPD', 'Le GATT', 'Rome I', 'Les Incoterms'], 0, 'Règlement général sur la protection des données.'],
            ['Quelle autorité française contrôle la protection des données ?', ['La CNIL', 'La Cour des comptes', 'L’Assemblée nationale', 'La Banque de France'], 0, 'La Commission nationale de l’informatique et des libertés.'],
            ['Quel est le délai légal de rétractation pour une vente à distance à un consommateur dans l’Union ?', ['Quatorze jours', 'Sept jours', 'Trente jours', 'Aucun'], 0, 'Quatorze jours, sauf exceptions.'],
            ['Pourquoi ne suffit-il pas de traduire un site pour l’international ?', ['Les usages, mots-clés, paiements et plateformes diffèrent', 'Parce que les ordinateurs sont différents', 'Parce que les moteurs n’existent pas', 'Parce que la traduction est interdite'], 0, 'La localisation adapte l’ensemble de l’expérience, pas seulement la langue.'],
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
