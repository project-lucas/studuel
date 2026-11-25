// MARKETING ET COMMERCE INTERNATIONAL — L2 LEA (licence LEA anglais-espagnol, 2e année).
// Matière `lea-commerce-international`, classe « L2 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-commerce-international',
  nom: 'Marketing et commerce international',

  titreMigration: 'MARKETING ET COMMERCE INTERNATIONAL L2 LEA — MARKETING MIX, TECHNIQUES DU COMMERCE INTERNATIONAL, LOGISTIQUE ET DOUANE (3 chapitres)',

  motif: `Contenu de la matière lea-commerce-international de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Trois chapitres : le marketing mix ; les techniques du commerce international ; la logistique et la
douane. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et
12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le marketing mix',
          axe: 'Marketing et commerce international — 2e année',
          lecon: {
            titre: 'Produit, prix, distribution, communication : construire l’offre',
            cours: `Le **marketing mix** est l’ensemble cohérent des décisions qui composent l’offre commerciale d’une entreprise sur son marché cible. On le résume par les **4 P** (en anglais *product, price, place, promotion*) : produit, prix, distribution, communication. Pour les services, on ajoute souvent trois autres P : *people* (personnel), *process* (processus), *physical evidence* (preuves matérielles).

## La politique de produit
- **Gamme** : ensemble des produits d’une entreprise. Sa **largeur** est le nombre de lignes de produits, sa **profondeur** le nombre de variantes par ligne, sa **longueur** le nombre total de références.
- **Cycle de vie** : lancement, croissance, maturité, déclin. À chaque phase correspondent des stratégies : forte communication au lancement, différenciation à la maturité, abandon ou relance en déclin.
- **Marque, packaging, qualité, services associés** : éléments de la valeur perçue.
- **Positionnement** : la place du produit dans l’esprit du consommateur par rapport aux concurrents.

## La politique de prix
Trois approches de fixation :
| Méthode | Principe |
| à partir des coûts | coût de revient plus marge |
| à partir de la concurrence | alignement sur les prix du marché |
| à partir de la demande | valeur perçue par le client |
Autres notions : prix **psychologique** (9,99 au lieu de 10), stratégie d’**écrémage** (prix élevé puis baisse) ou de **pénétration** (prix bas pour conquérir des parts de marché).
*Exemple de calcul.* Coût de revient : 60. Prix de vente hors taxes : 75. Marge : 15. Taux de marge (sur le coût) : 15 divisé par 60 = 25 %. Taux de marque (sur le prix de vente) : 15 divisé par 75 = 20 %.
**Élasticité-prix** : variation de la demande en pourcentage divisée par variation du prix en pourcentage. Une élasticité de moins 2 signifie qu’une hausse de prix de 10 % entraîne une baisse de la demande de 20 %.
*Seuil de rentabilité.* Charges fixes : 30 000. Prix de vente : 50. Coût variable unitaire : 30. Marge sur coût variable : 20 par unité. Seuil : 30 000 divisé par 20 = 1 500 unités.

## La politique de distribution
- **Canaux** : direct (vente en ligne, magasins propres), court (un intermédiaire) ou long (grossiste puis détaillant).
- **Intensité** : **intensive** (partout), **sélective** (sélection de points de vente), **exclusive** (un seul distributeur par zone).
- **Omnicanal** : cohérence de l’expérience entre magasins, site et mobile.
- À l’international : choisir entre agent, distributeur, filiale commerciale ou plateforme en ligne.

## La politique de communication
Outils : **publicité**, **promotion des ventes**, **relations publiques**, **force de vente**, **marketing direct**, **communication digitale**. On distingue la stratégie **push** (pousser le produit vers le distributeur) et **pull** (créer la demande chez le consommateur).

## La cohérence du mix
Un produit haut de gamme exige un prix élevé, une distribution sélective et une communication valorisante. Le mix doit aussi s’**adapter** aux marchés étrangers (langue du packaging, normes, pouvoir d’achat, usages).

## Cas pratique
*Consigne.* Une PME lance en Espagne une gamme de cosmétiques naturels. Proposer un mix cohérent.

*Corrigé commenté.* **Produit** : gamme étroite (soin visage, soin corps), packaging et notices en espagnol, labels bio. **Prix** : positionnement moyen-haut, aligné sur les marques bio concurrentes, avec prix psychologiques ; stratégie d’écrémage au départ. **Distribution** : sélective, en parapharmacies et magasins bio, complétée par une boutique en ligne. **Communication** : réseaux sociaux, influenceurs espagnols, échantillons, présence en salon professionnel. La cohérence est assurée par un positionnement unique : naturel, qualité, éthique.

*Bilan.* Retenir les 4 P, savoir calculer marge, taux de marque, élasticité et seuil de rentabilité, et vérifier la cohérence de l’ensemble.`,
          },
          questions: [
            ['Que signifient les 4 P ?', ['Produit, prix, place (distribution), promotion', 'Personnel, processus, preuves, profit', 'Production, publicité, profit, pouvoir', 'Plan, projet, programme, performance'], 0, 'Les 4 P composent le marketing mix.'],
            ['La profondeur d’une gamme est…', ['le nombre de variantes par ligne de produits', 'le nombre de lignes', 'le nombre de pays', 'le prix moyen'], 0, 'La largeur compte les lignes, la profondeur les variantes.'],
            ['Quelle phase du cycle de vie suit la croissance ?', ['La maturité', 'Le lancement', 'Le déclin', 'La conception'], 0, 'Ordre : lancement, croissance, maturité, déclin.'],
            ['Coût de revient 60, prix de vente 75 : le taux de marge sur le coût est de…', ['15 %', '20 %', '25 %', '75 %'], 2, '15 divisé par 60 est égal à 25 %.'],
            ['Dans le même exemple, le taux de marque est de…', ['15 %', '20 %', '25 %', '60 %'], 1, '15 divisé par 75 est égal à 20 %.'],
            ['Une élasticité-prix de moins 2 signifie qu’une hausse de prix de 10 % fait…', ['baisser la demande de 20 %', 'monter la demande de 20 %', 'baisser la demande de 5 %', 'ne rien changer'], 0, 'Variation de la demande = élasticité multipliée par variation du prix, soit moins 20 %.'],
            ['Charges fixes 30 000, marge sur coût variable de 20 par unité : le seuil de rentabilité est de…', ['600 unités', '1 500 unités', '3 000 unités', '30 000 unités'], 1, '30 000 divisé par 20 donne 1 500 unités.'],
            ['Que désigne une distribution exclusive ?', ['Un seul distributeur par zone', 'Une vente dans tous les magasins', 'Une vente directe seulement', 'Une vente par correspondance'], 0, 'L’exclusivité réserve la zone à un seul distributeur.'],
            ['Que vise une stratégie « pull » ?', ['Créer la demande chez le consommateur final', 'Pousser des stocks chez le distributeur', 'Baisser les prix', 'Réduire la gamme'], 0, 'Le pull s’appuie sur la communication auprès du consommateur.'],
            ['Quelle stratégie de prix consiste à fixer un prix élevé au lancement puis à le baisser ?', ['L’écrémage', 'La pénétration', 'L’alignement', 'Le prix psychologique'], 0, 'L’écrémage cible d’abord les clients prêts à payer plus.'],
            ['Un prix de 9,99 au lieu de 10 est un prix…', ['psychologique', 'd’alignement', 'de revient', 'de transfert'], 0, 'Il joue sur la perception du consommateur.'],
            ['Pourquoi adapter le marketing mix à un marché étranger ?', ['À cause des langues, normes, pouvoirs d’achat et usages différents', 'Parce que les 4 P changent', 'Parce que le produit disparaît', 'Pour éviter la douane'], 0, 'Chaque marché a ses contraintes et ses attentes.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les techniques du commerce international',
          axe: 'Marketing et commerce international — 2e année',
          lecon: {
            titre: 'Modes d’entrée, moyens de paiement et gestion des risques',
            cours: `Vendre à l’étranger suppose de choisir un **mode d’entrée** sur le marché, de sécuriser le **paiement** et de maîtriser les **risques** (change, crédit, pays).

## Les modes d’entrée
| Mode | Principe | Avantage | Limite |
| **Export direct** | l’entreprise vend elle-même aux clients | marge et contrôle | ressources et connaissance du marché nécessaires |
| **Export indirect** | via une société de commerce ou de courtage | peu de risques | moins de contrôle |
| **Agent commercial** | mandataire indépendant payé à la commission | connaissance locale | contrôle limité |
| **Distributeur** | achète et revend en son nom | réseau existant | dépendance |
| **Filiale commerciale** | présence locale propre | maîtrise du marché | investissement |
| **Licence / franchise** | cession de droits | expansion rapide | risque de perte de savoir-faire |
| **Joint-venture** | entreprise commune avec un partenaire local | partage des risques | gouvernance complexe |
| **Investissement direct** | usine ou filiale de production | proximité | coût et risque élevés |

## Les moyens de paiement internationaux
Ils se classent selon la **sécurité pour l’exportateur** :
1. **Paiement à l’avance** : le plus sûr pour le vendeur, mais difficile à obtenir.
2. **Crédit documentaire** (*documentary credit*, lettre de crédit) : la banque de l’acheteur s’engage à payer le vendeur contre remise de documents conformes (facture, document de transport, assurance, certificats). Il peut être **irrévocable** et **confirmé** par une banque du pays du vendeur : sécurité maximale hors paiement anticipé.
3. **Remise documentaire** : la banque transmet les documents à l’acheteur contre paiement (**D/P**) ou contre acceptation d’une traite (**D/A**). Moins coûteuse, moins sûre.
4. **Virement international** (réseau **SWIFT**), chèque, **compte ouvert** : l’exportateur expédie et attend le paiement. Le plus risqué.
Les **garanties bancaires** (garantie de restitution d’acompte, garantie de bonne fin, garantie à première demande) et les **lettres de crédit stand-by** sécurisent les engagements.

## Les acteurs du crédit documentaire
| Acteur | Rôle |
| Donneur d’ordre | l’acheteur qui ouvre le crédit |
| Banque émettrice | la banque de l’acheteur |
| Banque notificatrice / confirmante | la banque du vendeur |
| Bénéficiaire | le vendeur |
Les documents doivent être **strictement conformes** aux termes du crédit ; sinon la banque peut refuser de payer.

## Les risques
- **Risque de change** : une variation du taux entre la facturation et l’encaissement modifie le montant reçu en monnaie locale. On peut le couvrir par un **contrat de change à terme**, en facturant dans la monnaie nationale ou par une assurance.
- **Risque de crédit** : l’acheteur ne paie pas. Protections : assurance-crédit, crédit documentaire, **affacturage**.
- **Risque pays** : politique, économique, transfert (blocage des devises). Il est évalué par des assureurs et des agences spécialisées.
- Des organismes publics soutiennent l’export (en France, Business France et Bpifrance Assurance Export, notamment).

## Cas pratique
*Consigne.* Une PME française vend 100 000 euros de machines à un client nouveau en Amérique du Sud. Quel moyen de paiement recommander ?

*Corrigé commenté.* Le client est inconnu et le risque pays est élevé : on recommande un **crédit documentaire irrévocable et confirmé**, car la banque confirmante française s’engage à payer sous réserve de documents conformes. Si le client refuse ce coût, on peut proposer un **acompte** significatif (garanti) puis un solde par crédit documentaire. La **remise documentaire** serait acceptable avec un client régulier. Il faut aussi prévoir la **couverture du risque de change** si la facture est libellée en monnaie locale.

*Bilan.* Savoir comparer les modes d’entrée, classer les moyens de paiement par sécurité et identifier les risques et leurs couvertures.`,
          },
          questions: [
            ['Quel mode d’entrée fonctionne par commission pour un mandataire indépendant ?', ['L’agent commercial', 'Le distributeur', 'La filiale', 'Le franchisé'], 0, 'L’agent est rémunéré à la commission et ne fait pas d’achat-revente.'],
            ['Un distributeur…', ['achète et revend en son nom', 'représente seulement la marque', 'ne vend jamais', 'est un banquier'], 0, 'Le distributeur est propriétaire des produits qu’il revend.'],
            ['Quel moyen de paiement est le plus sûr pour l’exportateur ?', ['Le paiement à l’avance', 'Le compte ouvert', 'La remise documentaire D/A', 'Le chèque'], 0, 'Le vendeur est payé avant d’expédier.'],
            ['Dans un crédit documentaire, qui s’engage à payer ?', ['La banque émettrice, après remise de documents conformes', 'Le transporteur', 'La douane', 'Le vendeur'], 0, 'La banque s’engage, sous condition de conformité des documents.'],
            ['Que signifie « confirmé » pour un crédit documentaire ?', ['Une banque du pays du vendeur ajoute son engagement', 'Le client a signé le contrat', 'La douane a validé la marchandise', 'Le paiement a eu lieu'], 0, 'La confirmation ajoute la garantie d’une seconde banque.'],
            ['Dans la remise documentaire D/P, les documents sont remis à l’acheteur…', ['contre paiement', 'contre acceptation d’une traite', 'gratuitement', 'après un an'], 0, 'D/P signifie documents contre paiement.'],
            ['Quel est le réseau interbancaire des virements internationaux ?', ['SWIFT', 'SEPA seulement', 'CMR', 'EORI'], 0, 'Le réseau SWIFT transmet les messages de paiement entre banques.'],
            ['Comment couvrir un risque de change ?', ['Par un contrat de change à terme', 'En augmentant la publicité', 'En changeant de transporteur', 'En supprimant la facture'], 0, 'Le cours est fixé à l’avance pour l’opération à venir.'],
            ['Que désigne le risque pays ?', ['Les risques politiques ou économiques liés au pays de l’acheteur', 'Une taxe nationale', 'Un retard de livraison', 'Un problème de langue'], 0, 'Il inclut guerre, instabilité, blocage des transferts.'],
            ['Quelle est la principale limite d’une joint-venture ?', ['La complexité de la gouvernance entre partenaires', 'L’absence de partenaire local', 'Le coût nul', 'L’interdiction légale'], 0, 'Deux partenaires doivent s’accorder sur la stratégie.'],
            ['L’affacturage permet de…', ['transférer les créances clients à un factor', 'fabriquer à l’étranger', 'changer de monnaie', 'obtenir une licence'], 0, 'Le factor finance et garantit tout ou partie des créances.'],
            ['Une remise documentaire est plus sûre qu’un crédit documentaire confirmé.', ['Vrai', 'Faux'], 1, 'Dans la remise documentaire, la banque ne s’engage pas à payer.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La logistique et la douane',
          axe: 'Marketing et commerce international — 2e année',
          lecon: {
            titre: 'Transport, documents d’expédition et formalités douanières',
            cours: `La **logistique** organise le flux physique des marchandises du producteur au client, en minimisant coûts et délais. En commerce international, elle se combine avec les **formalités douanières** qui encadrent le franchissement des frontières.

## Les modes de transport
| Mode | Avantages | Inconvénients |
| **Maritime** | coût bas, gros volumes (la majorité des échanges mondiaux en volume) | lent, aléas portuaires |
| **Aérien** | rapide, sûr, idéal pour les produits de valeur ou urgents | cher, capacité limitée |
| **Routier** | souple, porte-à-porte, très utilisé en Europe | sensible aux embouteillages, empreinte carbone |
| **Ferroviaire** | massifié, fiable sur de grandes distances | réseaux peu compatibles, rupture de charge |
| **Fluvial** | très bon marché pour les gros volumes | lent, réseau limité |
Le **transport multimodal** combine plusieurs modes avec un seul contrat. Le **conteneur** standardise les unités de charge : un conteneur de 20 pieds vaut **1 EVP** (équivalent vingt pieds), un conteneur de 40 pieds **2 EVP**.

## Les documents d’expédition
| Document | Rôle |
| **Facture commerciale** | prix, quantités, conditions de vente |
| **Liste de colisage** (*packing list*) | contenu précis de chaque colis |
| **Connaissement** (*bill of lading*, B/L) | transport maritime : reçu, contrat de transport, **titre de propriété** |
| **LTA** (lettre de transport aérien) | transport aérien, non négociable |
| **CMR** | lettre de voiture routière internationale |
| **Certificat d’origine** | prouve l’origine de la marchandise |
| **Certificat EUR.1** | origine préférentielle dans certains accords |
| **Certificat d’assurance** | couverture du transport |

## Les Incoterms
Les **Incoterms** de la Chambre de commerce internationale précisent, pour chaque vente, qui paie le transport, qui supporte les risques et où se fait le transfert (par exemple EXW, FCA, FOB, CIF, DAP, DDP). Ils sont approfondis en L3.

## La douane
- **Union douanière** : au sein de l’Union européenne, pas de droits de douane entre États membres et un **tarif extérieur commun** vis-à-vis des pays tiers.
- **Numéro EORI** : identifiant unique de l’opérateur pour les échanges avec les pays tiers.
- **Nomenclature** : le **système harmonisé** (SH) classe les marchandises selon un code international de 6 chiffres, complété en Europe par la nomenclature combinée (8 chiffres) et le **TARIC** (10 chiffres). Le classement détermine les droits et les contrôles.
- **Valeur en douane** : base de calcul des droits ; dans l’Union européenne, elle inclut en général le coût de transport et d’assurance jusqu’à l’entrée dans l’Union (valeur CIF).
- **Origine** : détermine l’application des droits préférentiels.
- **Déclaration en douane** : formalité obligatoire à l’import et à l’export hors UE.
- **Régimes douaniers** : mise à la consommation, entrepôt sous douane, admission temporaire, perfectionnement actif.
- **OEA** (opérateur économique agréé) : statut de fiabilité qui facilite les contrôles.

## Exemple chiffré à l’importation
Valeur en douane : 10 000 euros. Droit de douane : 5 %, soit 500 euros. Base de la TVA : 10 000 + 500 = 10 500. TVA de 20 % : 2 100 euros. Total des taxes dues : 2 600 euros.

## Cas pratique
*Consigne.* Une entreprise reçoit de Chine un conteneur de 40 pieds de pièces mécaniques. Quels documents et formalités doit-elle prévoir ?

*Corrigé commenté.* Elle réclame au vendeur la **facture commerciale**, la **liste de colisage**, le **connaissement maritime**, le **certificat d’origine**, éventuellement l’assurance. Elle dispose d’un **numéro EORI**. Le transitaire dépose la **déclaration en douane** après avoir classé les pièces selon la nomenclature (code SH) ; la valeur en douane sert à calculer les droits ; la **TVA à l’import** est due. Le conteneur compte 2 EVP et la durée de transport maritime doit être intégrée aux délais.

*Bilan.* Savoir choisir un mode de transport, identifier les documents et expliquer comment les droits de douane et la TVA à l’import se calculent.`,
          },
          questions: [
            ['Quel mode de transport assure la majorité des échanges mondiaux en volume ?', ['Le maritime', 'L’aérien', 'Le routier', 'Le fluvial'], 0, 'Faible coût et grande capacité du transport maritime.'],
            ['Un conteneur de 40 pieds équivaut à…', ['1 EVP', '2 EVP', '4 EVP', '40 EVP'], 1, 'Un 20 pieds vaut 1 EVP, un 40 pieds 2 EVP.'],
            ['Quel document est à la fois reçu, contrat de transport et titre de propriété en maritime ?', ['Le connaissement', 'La CMR', 'La LTA', 'La liste de colisage'], 0, 'Le connaissement (bill of lading) a cette triple fonction.'],
            ['Que désigne la CMR ?', ['La lettre de voiture routière internationale', 'Un certificat d’assurance', 'Un tarif douanier', 'Un code de nomenclature'], 0, 'CMR : convention et document du transport routier international.'],
            ['Que prouve un certificat d’origine ?', ['Le pays d’origine de la marchandise', 'Le paiement de la TVA', 'La conformité d’un crédit', 'L’identité du transporteur'], 0, 'L’origine détermine droits et contrôles.'],
            ['Que précisent les Incoterms ?', ['Qui paie le transport et supporte les risques entre vendeur et acheteur', 'Le taux de change', 'Le code SH', 'La langue du contrat'], 0, 'Les Incoterms répartissent frais, risques et formalités.'],
            ['Au sein de l’UE, vers les pays tiers s’applique…', ['un tarif extérieur commun', 'des droits nationaux différents', 'aucun droit de douane', 'un impôt de solidarité'], 0, 'L’union douanière repose sur un tarif douanier commun.'],
            ['Qu’est-ce que le numéro EORI ?', ['L’identifiant unique de l’opérateur pour les échanges avec les pays tiers', 'Un code de produit', 'Un numéro de conteneur', 'Une assurance'], 0, 'Il est nécessaire pour les formalités douanières.'],
            ['Valeur en douane 10 000 euros et droit de 5 % : le droit de douane est de…', ['50 euros', '500 euros', '5 000 euros', '2 000 euros'], 1, '5 % de 10 000 donne 500.'],
            ['Dans cet exemple, la base de la TVA à l’import est de…', ['10 000 euros', '10 500 euros', '12 000 euros', '500 euros'], 1, 'La base de la TVA = valeur en douane + droits de douane.'],
            ['La TVA à 20 % sur une base de 10 500 euros donne…', ['2 000 euros', '2 100 euros', '1 050 euros', '2 500 euros'], 1, '10 500 multiplié par 0,20 donne 2 100.'],
            ['Que facilite le statut d’OEA ?', ['Les contrôles douaniers pour un opérateur jugé fiable', 'L’achat d’un conteneur', 'Le paiement d’un crédit documentaire', 'La fixation du prix'], 0, 'L’opérateur économique agréé bénéficie de procédures simplifiées.'],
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
