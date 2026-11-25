// MARKETING ET COMMERCE INTERNATIONAL — L1 LEA (licence LEA anglais-espagnol, 1re année).
// Matière `lea-commerce-international`, classe « L1 lea ». Les deux titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-commerce-international',
  nom: 'Marketing et commerce international',

  titreMigration: 'MARKETING ET COMMERCE INTERNATIONAL L1 LEA — FONDAMENTAUX DU MARKETING, ÉTUDE DE MARCHÉ (2 chapitres)',

  motif: `Contenu de la matière lea-commerce-international de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Deux chapitres : les fondamentaux du marketing ; l’étude de marché. Chaque chapitre : une leçon
rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les fondamentaux du marketing',
          axe: 'Marketing et commerce international — 1re année',
          lecon: {
            titre: 'Du besoin au positionnement : comprendre la démarche marketing',
            cours: `Le **marketing** est l’ensemble des méthodes et des moyens dont dispose une organisation pour **comprendre les besoins** de ses clients et **y répondre de façon rentable**, mieux que ses concurrents. Il ne se réduit ni à la publicité ni à la vente : il commence **avant** la production, par l’étude de la demande, et se poursuit **après** la vente, par la fidélisation.

## Besoin, désir, demande
- Le **besoin** est un manque ressenti (se nourrir, se déplacer).
- Le **désir** est la forme que prend le besoin selon la culture et la personnalité (un burger, un sushi).
- La **demande** est le désir soutenu par le pouvoir d’achat.
Une même entreprise peut ainsi répondre au même besoin de déplacement par des produits très différents : un vélo, un scooter, un abonnement de transport.

## Les orientations de l’entreprise
| Orientation | Idée centrale | Risque |
| **Production** | Produire en grande quantité à bas prix | Ignorer les attentes |
| **Produit** | Miser sur la qualité du produit | « Myopie marketing » |
| **Vente** | Pousser les clients à acheter | Insatisfaction |
| **Marché (marketing)** | Partir des besoins du client | Coût de l’étude |

Aujourd’hui, l’approche **orientée marché** domine : on part du client, pas du produit.

## B2C et B2B
Le marketing **B2C** (*business to consumer*) s’adresse aux consommateurs finaux ; le **B2B** (*business to business*) aux entreprises. En B2B, les décisions sont plus rationnelles, les cycles de vente plus longs, les montants plus élevés et les acheteurs moins nombreux.

## La démarche en trois temps
1. **Analyse** : étude du marché, de la concurrence, de l’environnement et des clients.
2. **Stratégie** : la démarche **SPC**, c’est-à-dire **segmentation**, **ciblage**, **positionnement**.
3. **Action** : le **marketing mix**, plan d’action qui combine les leviers.

### La segmentation
Elle divise le marché en groupes homogènes, selon des critères :
- **géographiques** (région, taille de ville) ;
- **sociodémographiques** (âge, revenu, profession) ;
- **psychographiques** (style de vie, valeurs) ;
- **comportementaux** (fréquence d’achat, fidélité, bénéfices recherchés).

### Le ciblage et le positionnement
Le **ciblage** choisit un ou plusieurs segments à servir. Le **positionnement** définit la **place** que l’on veut occuper dans l’esprit des clients par rapport aux concurrents (prix, qualité, innovation, proximité). Un bon positionnement est **clair, différenciant et crédible**.

## Le marketing mix : les 4P
| P | Anglais | Contenu |
| Produit | *Product* | Qualité, gamme, marque, emballage |
| Prix | *Price* | Niveau, remises, conditions de paiement |
| Place (distribution) | *Place* | Circuits, magasins, logistique |
| Promotion | *Promotion* | Publicité, relations publiques, promotion des ventes, vente directe |

Pour les services, on ajoute souvent trois P : **People** (personnel), **Process** (processus), **Physical evidence** (preuves matérielles).

## Le cycle de vie d’un produit
Il comprend quatre phases : **lancement** (ventes faibles, investissements élevés), **croissance** (ventes en forte hausse), **maturité** (ventes stables, concurrence vive), **déclin** (baisse des ventes). Le marketing s’adapte à chaque phase.

## Part de marché
**Part de marché = ventes de l’entreprise ÷ ventes totales du marché**. Une entreprise qui vend pour 2 millions d’euros sur un marché de 20 millions détient 2 / 20 = **10 %** de part de marché.

## Cas pratique
*Situation.* Une entreprise lance une boisson énergétique d’origine végétale, sans sucre ajouté.

*Segmentation.* Jeunes actifs urbains de 25 à 40 ans (sociodémographique), pratiquant du sport au moins deux fois par semaine (comportemental), attentifs à leur alimentation (psychographique).

*Ciblage et positionnement.* Cible : ce segment. Positionnement : « l’énergie naturelle, sans compromis sur le goût ».

*Mix.* **Produit** : canette de 33 cl, trois parfums. **Prix** : légèrement supérieur aux boissons classiques (positionnement qualité). **Place** : salles de sport, magasins bio, site marchand. **Promotion** : partenariats avec des clubs, réseaux sociaux.

*Contrôle.* Si la boisson vend 500 000 euros sur un marché de 10 millions d’euros, sa part de marché est de **5 %**.`,
          },
          questions: [
            ['Quel est l’objectif principal du marketing ?', ['Imprimer des affiches', 'Comprendre les besoins du client et y répondre de façon rentable', 'Augmenter les impôts', 'Réduire le nombre de clients'], 1, 'Le marketing relie les besoins du marché à l’offre de l’entreprise.'],
            ['Qu’est-ce que la demande ?', ['Un simple manque ressenti', 'Un désir soutenu par un pouvoir d’achat', 'Un produit', 'Un prix'], 1, 'La demande suppose un pouvoir d’achat.'],
            ['Que signifie B2B ?', ['Business to Business', 'Brand to Brand', 'Buy to Buy', 'Back to Back'], 0, 'Le B2B s’adresse aux entreprises, le B2C aux consommateurs.'],
            ['Que signifie « SPC » ?', ['Segmentation, ciblage, positionnement', 'Service, prix, client', 'Stratégie, produit, concurrent', 'Stock, promotion, communication'], 0, 'C’est la démarche stratégique du marketing.'],
            ['Quel critère de segmentation est comportemental ?', ['La région', 'L’âge', 'La fréquence d’achat', 'Le revenu'], 2, 'La fréquence d’achat décrit un comportement.'],
            ['Que définit le positionnement ?', ['L’emplacement d’un magasin', 'La place visée dans l’esprit des clients par rapport aux concurrents', 'Le taux de TVA', 'La couleur d’un emballage'], 1, 'Un positionnement est une promesse différenciante.'],
            ['Quels sont les 4P du marketing mix ?', ['Produit, prix, place, promotion', 'Personnel, processus, plan, perte', 'Production, profit, public, paiement', 'Prospect, publicité, partenaire, politique'], 0, 'Produit, prix, place (distribution), promotion.'],
            ['Dans quelle phase du cycle de vie les ventes progressent-elles fortement ?', ['Lancement', 'Croissance', 'Maturité', 'Déclin'], 1, 'La phase de croissance voit les ventes augmenter rapidement.'],
            ['Une entreprise réalise 2 M€ de ventes sur un marché de 20 M€. Sa part de marché est…', ['2 %', '10 %', '20 %', '40 %'], 1, '2 / 20 = 10 %.'],
            ['Le marketing commence seulement après la production.', ['Vrai', 'Faux'], 1, 'Il commence par l’étude des besoins, avant la conception du produit.'],
            ['Quel levier relève du « Place » ?', ['La publicité télévisée', 'Les circuits de distribution', 'Le prix psychologique', 'L’emballage'], 1, 'Place = distribution : circuits, magasins, logistique.'],
            ['Pourquoi l’approche orientée marché est-elle dominante ?', ['Parce qu’elle part des attentes du client plutôt que du produit', 'Parce qu’elle supprime la concurrence', 'Parce qu’elle élimine les coûts', 'Parce qu’elle interdit les promotions'], 0, 'On produit ce qui répond à un besoin identifié.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’étude de marché',
          axe: 'Marketing et commerce international — 1re année',
          lecon: {
            titre: 'Collecter, analyser, décider : méthodes et chiffres d’une étude de marché',
            cours: `Une **étude de marché** est un travail de collecte et d’analyse d’informations pour **réduire l’incertitude** avant une décision : lancer un produit, entrer sur un marché étranger, fixer un prix. Elle est particulièrement importante à l’export, où l’on connaît moins bien les clients et la réglementation.

## Ce que l’on étudie
- **Le marché** : taille (en valeur et en volume), croissance, tendances, saisonnalité.
- **La demande** : qui achète, combien, comment, pourquoi (profil, motivations, freins).
- **L’offre et la concurrence** : concurrents directs et indirects, prix, positionnement, parts de marché.
- **L’environnement** : réglementation, économie, culture, technologie.

## Les sources d’information
| Type | Description | Exemples |
| **Études documentaires** (données secondaires) | Informations déjà existantes, peu coûteuses | INSEE, Eurostat, douanes, chambres de commerce, presse spécialisée, études sectorielles |
| **Études de terrain** (données primaires) | Informations collectées pour le besoin précis de l’étude | Enquêtes, entretiens, observations, tests |

On commence toujours par l’étude **documentaire**, puis on complète par le terrain pour ce qui manque.

## Études qualitatives et quantitatives
- **Qualitative** : comprendre les **motivations** et les perceptions, sur de petits groupes : **entretiens individuels**, **réunions de groupe** (*focus groups*), observation. Elle ne permet pas de généraliser en chiffres.
- **Quantitative** : **mesurer** et chiffrer sur un grand échantillon : **questionnaires**, sondages. Elle permet des pourcentages et des comparaisons.
Les deux sont complémentaires : la qualitative prépare le questionnaire de la quantitative.

## L’échantillonnage
On interroge un **échantillon** représentatif de la population cible.
- **Méthodes probabilistes** : chaque individu a une chance connue d’être tiré (tirage aléatoire simple, aléatoire stratifié).
- **Méthode des quotas** (empirique) : l’échantillon reproduit la structure de la population (âge, sexe, profession).

La **marge d’erreur** diminue avec la taille de l’échantillon. Pour un échantillon aléatoire et un intervalle de confiance de 95 %, elle vaut environ **1 / √n** : avec n = 400, ±5 points ; avec n = 1 000, ±3,2 points. Quadrupler l’échantillon divise la marge d’erreur par deux.

## Le questionnaire
- **Questions fermées** (oui/non, choix multiple, échelle) : faciles à traiter.
- **Questions ouvertes** : riches, mais difficiles à dépouiller.
- **Échelle de Likert** : accord de 1 à 5.
Bonnes pratiques : questions simples, une idée par question, vocabulaire neutre, pas de question orientée, **test préalable** sur quelques personnes. Le dépouillement comprend le **tri à plat** (résultats question par question) et le **tri croisé** (croisement de deux variables, par exemple l’achat selon l’âge).

## L’estimation du marché potentiel
*Exemple.* Dans une ville de 20 000 habitants, 30 % sont intéressés par un nouveau service, et un client intéressé achète en moyenne 2 fois par an à 5 euros.
- Clients potentiels : 20 000 × 30 % = **6 000**.
- Chiffre d’affaires potentiel : 6 000 × 2 × 5 € = **60 000 euros par an**.
Cette estimation est une borne haute : il faut ensuite appliquer une part de marché réaliste.

## L’export
À l’international, on ajoute : les **barrières** (douanières, réglementaires), la **culture** (langue, habitudes d’achat), le **pouvoir d’achat** et la **distribution locale**. Les sites de la **Business France**, des **douanes** et des **chambres de commerce** fournissent des données.

## Cas pratique
*Situation.* Une entreprise de cosmétiques naturels veut vendre au Portugal.

*Démarche.* (1) Étude documentaire : taille du marché portugais des cosmétiques, réglementation européenne, concurrents. (2) Étude qualitative : quelques entretiens avec des acheteurs de pharmacies. (3) Étude quantitative : questionnaire à 400 consommatrices, marge d’erreur d’environ 5 points. (4) Analyse : tri croisé achat × âge.

*Décision.* Si 25 % des interrogées se disent prêtes à acheter, avec une marge de ±5 points, la proportion réelle se situe entre 20 % et 30 %. L’entreprise bâtit alors son plan d’affaires en retenant la valeur basse par prudence.`,
          },
          questions: [
            ['À quoi sert une étude de marché ?', ['À réduire l’incertitude avant une décision', 'À remplacer la comptabilité', 'À fixer les impôts', 'À recruter du personnel'], 0, 'Elle éclaire une décision commerciale.'],
            ['Quelles données sont dites « secondaires » ?', ['Collectées spécialement pour l’étude', 'Déjà existantes (INSEE, presse…)', 'Inventées', 'Sans valeur'], 1, 'Les données secondaires existent déjà, souvent à faible coût.'],
            ['Quel type d’étude explore les motivations sur de petits groupes ?', ['Quantitative', 'Qualitative', 'Statistique', 'Comptable'], 1, 'Entretiens et réunions de groupe sont qualitatifs.'],
            ['Le questionnaire auprès de 1 000 personnes est avant tout…', ['une étude qualitative', 'une étude quantitative', 'une étude documentaire', 'une observation'], 1, 'Il permet de mesurer et chiffrer sur un grand échantillon.'],
            ['Que reproduit la méthode des quotas ?', ['Un tirage au sort pur', 'La structure de la population (âge, sexe, profession)', 'Les concurrents', 'Les ventes'], 1, 'Elle impose des proportions d’âge, de sexe, etc.'],
            ['Avec n = 400, la marge d’erreur approximative à 95 % est de…', ['±1 point', '±5 points', '±10 points', '±20 points'], 1, '1 / √400 = 0,05, soit ±5 points.'],
            ['Quelle est la marge d’erreur approximative avec n = 100 ?', ['±1 point', '±5 points', '±10 points', '±50 points'], 2, '1 / √100 = 0,10, soit ±10 points.'],
            ['Que fait le tri croisé ?', ['Il classe les questions par ordre alphabétique', 'Il croise deux variables, par exemple l’achat selon l’âge', 'Il élimine les réponses ouvertes', 'Il calcule la TVA'], 1, 'Il met en relation deux variables du questionnaire.'],
            ['Une question ouverte est plus facile à traiter statistiquement qu’une question fermée.', ['Vrai', 'Faux'], 1, 'Les réponses ouvertes demandent un codage préalable.'],
            ['Dans une ville de 20 000 habitants, 30 % sont intéressés. Combien de clients potentiels ?', ['600', '3 000', '6 000', '30 000'], 2, '20 000 × 30 % = 6 000.'],
            ['6 000 clients achètent 2 fois par an à 5 euros. Chiffre d’affaires potentiel ?', ['6 000 euros', '30 000 euros', '60 000 euros', '600 000 euros'], 2, '6 000 × 2 × 5 = 60 000 euros.'],
            ['Pourquoi tester un questionnaire avant de le diffuser ?', ['Pour détecter les questions ambiguës ou orientées', 'Pour économiser de l’échantillon', 'Pour supprimer toute marge d’erreur', 'Pour éviter de le saisir'], 0, 'Un test préalable repère les erreurs de formulation.'],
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
