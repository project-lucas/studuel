// ESPAGNOL : CIVILISATION ET MONDE DES AFFAIRES — L2 LEA (licence LEA anglais-espagnol, 2e année).
// Matière `lea-espagnol-civilisation`, classe « L2 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-espagnol-civilisation',
  nom: 'Espagnol : civilisation et monde des affaires',

  titreMigration: 'ESPAGNOL CIVILISATION ET MONDE DES AFFAIRES L2 LEA — ÉCONOMIE ESPAGNOLE, ÉCONOMIES D’AMÉRIQUE LATINE, GRANDES ENTREPRISES HISPANIQUES (3 chapitres)',

  motif: `Contenu de la matière lea-espagnol-civilisation de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Trois chapitres : l’économie espagnole ; les économies d’Amérique latine ; les grandes entreprises du
monde hispanique. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’économie espagnole',
          axe: 'Espagnol : civilisation et monde des affaires — 2e année',
          lecon: {
            titre: 'De l’entrée dans l’Europe à la crise de 2008 et au rebond',
            cours: `L’**Espagne** (*España*) est la quatrième économie de la zone euro, après l’Allemagne, la France et l’Italie. Son histoire économique récente est celle d’un rattrapage rapide, d’un modèle de croissance vulnérable, d’une crise très dure puis d’une reprise. Les mots à connaître : *el PIB, el paro, la burbuja inmobiliaria, el sector servicios, la economía sumergida* (travail au noir).

## Le rattrapage européen
Après la dictature (jusqu’en 1975) et la Transition, l’Espagne adhère à la **Communauté économique européenne en 1986**, puis adopte l’**euro** (1999 pour la monnaie scripturale, 2002 pour les billets et pièces). Les fonds structurels européens financent routes, trains à grande vitesse (AVE) et aéroports. Le pays s’ouvre, attire les investissements étrangers et devient en quelques décennies un pays développé.

## Les secteurs de l’économie
| Secteur | Caractères |
| Services | grande majorité de l’emploi et du PIB, avec le **tourisme** (un des premiers pays touristiques du monde, environ un huitième du PIB), le commerce, la banque |
| Industrie | automobile (usines Seat, Ford, Renault, Volkswagen…), chimie, agroalimentaire |
| Agriculture | huile d’olive (premier producteur mondial), fruits, légumes, vin ; régions du Sud et du Levant |
| Énergies renouvelables | éolien et solaire très développés, groupes comme Iberdrola |
| Construction | moteur du boom de 1997-2007, puis secteur sinistré |
Les exportations visent d’abord les partenaires européens, en particulier la France, l’Allemagne, le Portugal et l’Italie.

## Le boom et la crise
De la fin des années 1990 à 2007, l’Espagne connaît une croissance forte portée par la **construction** et le crédit bon marché : on parle de modèle du « soleil et de la brique » (*sol y ladrillo*). La **bulle immobilière** éclate en 2008. Les conséquences sont lourdes : faillites, chute des banques régionales (*cajas de ahorros*), chômage qui dépasse **26 %** de la population active en 2013 et touche plus de la moitié des jeunes, hausse de la dette publique. En 2012, l’Espagne obtient de ses partenaires européens une ligne de crédit destinée à recapitaliser son secteur bancaire. Le mouvement des **indignés** (15-M, 2011) exprime le malaise social.

## La reprise et les défis
Les réformes (marché du travail en 2012, assainissement bancaire) et les exportations soutiennent une reprise à partir de 2014. La pandémie de 2020 frappe fortement le tourisme et le PIB. L’Espagne reçoit ensuite une part importante des fonds européens **Next Generation EU**, affectés à la transition écologique et au numérique. Les défis restent :
- un marché du travail **dual**, où les contrats temporaires étaient très répandus, ce que la réforme de 2021 a cherché à réduire ;
- un chômage encore élevé par rapport à la moyenne européenne, surtout chez les jeunes ;
- des **déséquilibres régionaux** : la Catalogne, Madrid et le Pays basque sont parmi les régions les plus riches, l’Andalousie et l’Estrémadure parmi les moins favorisées ;
- la dette publique et le coût du logement.

## Cas pratique
*Consigne.* Rédiger en espagnol un court paragraphe de synthèse : « Explique por qué la crisis de 2008 fue tan grave en España. »

*Corrigé commenté.* « La crisis de 2008 fue especialmente grave en España porque el crecimiento anterior dependía en gran parte de la construcción y del crédito. Al estallar la burbuja inmobiliaria, se destruyeron millones de empleos y el paro superó el 26 % en 2013. Además, muchas cajas de ahorros quebraron y el Estado tuvo que pedir ayuda europea para recapitalizar los bancos. » Le paragraphe enchaîne cause (modèle de croissance fragile), mécanisme (éclatement de la bulle), conséquences (chômage, banques) et mesures (aide européenne).

*Bilan.* Retenir quatre repères : 1986 (CEE), 1999-2002 (euro), 2008 (crise), 2014 (reprise), ainsi que les spécificités du modèle : tourisme, construction, dualité du marché du travail.`,
          },
          questions: [
            ['En quelle année l’Espagne adhère-t-elle à la CEE ?', ['1975', '1986', '1999', '2002'], 1, 'L’Espagne et le Portugal rejoignent la CEE en 1986.'],
            ['Que désigne « la burbuja inmobiliaria » ?', ['la bulle immobilière', 'une société de transport', 'une taxe', 'un syndicat'], 0, 'La bulle immobilière éclate en 2008.'],
            ['Quel taux de chômage l’Espagne dépasse-t-elle en 2013 ?', ['Environ 6 %', 'Environ 12 %', 'Plus de 26 %', 'Environ 50 %'], 2, 'Le chômage dépasse 26 % de la population active en 2013.'],
            ['Quel produit agricole l’Espagne est-elle première productrice mondiale ?', ['L’huile d’olive', 'Le blé', 'Le café', 'Le riz'], 0, 'L’Espagne est le premier producteur d’huile d’olive.'],
            ['Quel secteur a porté la croissance de 1997 à 2007 ?', ['La construction et le crédit', 'L’informatique', 'L’aéronautique', 'Les mines'], 0, 'Le modèle « sol y ladrillo » reposait sur la construction et le crédit bon marché.'],
            ['Que sont les « cajas de ahorros » ?', ['Des caisses d’épargne régionales', 'Des casinos', 'Des coopératives agricoles', 'Des ministères'], 0, 'Elles ont été très touchées par l’éclatement de la bulle.'],
            ['Quel mouvement social naît en 2011 ?', ['Les indignés (15-M)', 'Les gilets jaunes', 'La Movida', 'La Transition'], 0, 'Le mouvement du 15-M exprime la colère face à la crise et au chômage.'],
            ['Quels fonds européens soutiennent la reprise après la pandémie ?', ['Next Generation EU', 'Le plan Marshall', 'Le FMI', 'Le Mercosur'], 0, 'L’Espagne en reçoit une part importante pour la transition écologique et numérique.'],
            ['Le marché du travail espagnol est dit « dual » car…', ['il oppose contrats stables et contrats temporaires', 'il oppose hommes et femmes', 'il oppose public et privé', 'il combine deux monnaies'], 0, 'La dualité oppose salariés protégés et salariés en contrat temporaire.'],
            ['Quelle région est parmi les plus riches d’Espagne ?', ['La Catalogne', 'L’Estrémadure', 'La Manche rurale', 'Les Canaries seulement'], 0, 'La Catalogne, Madrid et le Pays basque comptent parmi les plus riches.'],
            ['L’Espagne est la quatrième économie de la zone euro.', ['Vrai', 'Faux'], 0, 'Après l’Allemagne, la France et l’Italie.'],
            ['Que signifie « la economía sumergida » ?', ['L’économie immergée dans la mer', 'L’économie non déclarée, le travail au noir', 'L’économie touristique', 'L’économie maritime'], 1, 'Elle désigne l’activité non déclarée.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les économies d’Amérique latine',
          axe: 'Espagnol : civilisation et monde des affaires — 2e année',
          lecon: {
            titre: 'Matières premières, cycles de crise et intégration au commerce mondial',
            cours: `L’**Amérique latine** (*América Latina*) regroupe une vingtaine de pays, de cultures et de niveaux de développement variés. Leur point commun est une insertion dans l’économie mondiale fondée à l’origine sur les **matières premières**, avec des cycles de croissance et de crise. Les deux plus grandes économies sont le **Brésil** (lusophone) et le **Mexique**.

## Un siècle de modèles économiques
- **Modèle agro-exportateur** (jusqu’aux années 1930) : exportation de produits agricoles et miniers vers l’Europe, puis les États-Unis.
- **Industrialisation par substitution des importations** (ISI, des années 1930 aux années 1970) : on protège et développe l’industrie nationale par des droits de douane, avec le soutien de la **CEPAL** (Commission économique pour l’Amérique latine, créée en 1948).
- **Crise de la dette des années 1980**, dite la « décennie perdue » (*la década perdida*) : endettement, inflation forte, interventions du FMI.
- **Consensus de Washington** (années 1990) : privatisations, ouverture commerciale, stabilité monétaire.
- **Boom des matières premières** (années 2000) puis ralentissement : croissance, baisse de la pauvreté, mais dépendance aux cours.

## Les ressources
| Pays | Ressource ou secteur clé |
| Chili | cuivre (premier producteur mondial), vin, fruits |
| Pérou | cuivre, or, argent |
| Venezuela | pétrole (les plus grandes réserves prouvées) |
| Argentine | soja, viande, céréales, lithium |
| Bolivie, Chili, Argentine | « triangle du lithium » |
| Colombie | café, pétrole, charbon, fleurs |
| Mexique | industrie manufacturière, pétrole, automobile |
| Brésil | soja, minerai de fer, pétrole offshore, café, viande |

## Le Mexique, une économie intégrée à l’Amérique du Nord
L’**ALENA** (1994) intègre le Mexique au marché des États-Unis et du Canada ; il est remplacé en 2020 par le **T-MEC** (USMCA). Les **maquiladoras**, usines d’assemblage proches de la frontière, exportent vers les États-Unis. Les **remesas** (transferts d’argent des migrants) forment une ressource majeure.

## Les fragilités structurelles
- **Dépendance aux matières premières** : les cours mondiaux déterminent les recettes publiques.
- **Informalité** : une part importante des travailleurs n’a ni contrat ni protection sociale.
- **Inégalités** parmi les plus fortes du monde.
- **Instabilité monétaire** : inflation et crises de change, par exemple en Argentine (défaut de 2001) ; **dollarisation** de l’Équateur (2000) et du Salvador (2001).
- **Faible investissement** en infrastructures, éducation et innovation.

## Les points forts
Des classes moyennes en croissance, une population jeune, des ressources agricoles et énergétiques, une montée des services et du numérique (technologie financière, commerce en ligne), et des projets d’intégration régionale (Mercosur, Alliance du Pacifique, vus en L3).

## Cas pratique
*Consigne.* Expliquer en français pourquoi une baisse du prix du cuivre pèse sur l’économie chilienne.

*Corrigé commenté.* Le cuivre représente une part majeure des exportations chiliennes. Quand son prix baisse, les revenus d’exportation reculent, les recettes fiscales liées aux mines diminuent, la monnaie nationale (le peso) a tendance à se déprécier et l’investissement minier ralentit. L’exemple illustre la **dépendance aux matières premières** : l’économie suit les cycles des cours mondiaux, ce qui explique les politiques de fonds de stabilisation et de diversification.

*Bilan.* Retenir les grandes étapes (agro-exportation, ISI, décennie perdue, consensus de Washington, boom des matières premières) et les fragilités structurelles.`,
          },
          questions: [
            ['Quelles sont les deux premières économies d’Amérique latine ?', ['Le Brésil et le Mexique', 'Le Chili et le Pérou', 'Le Venezuela et la Bolivie', 'Cuba et le Panama'], 0, 'Brésil et Mexique sont les deux premières économies de la région.'],
            ['Que désigne l’ISI ?', ['L’industrialisation par substitution des importations', 'Un institut de statistiques', 'Un impôt sur les sociétés', 'Un traité de libre-échange'], 0, 'On protège l’industrie nationale par des droits de douane.'],
            ['Qu’est-ce que la CEPAL ?', ['La Commission économique des Nations unies pour l’Amérique latine', 'Une banque privée', 'Un syndicat', 'Un parti politique'], 0, 'Créée en 1948, elle étudie le développement de la région.'],
            ['Que désigne « la década perdida » ?', ['Les années 1980, marquées par la crise de la dette', 'Les années 1950', 'Les années 2000', 'La période coloniale'], 0, 'Crise de la dette, inflation et stagnation dans les années 1980.'],
            ['Quel pays est le premier producteur mondial de cuivre ?', ['Le Chili', 'Le Venezuela', 'L’Argentine', 'Le Costa Rica'], 0, 'Le cuivre est la principale ressource du Chili.'],
            ['Quel accord remplace l’ALENA en 2020 ?', ['Le T-MEC (USMCA)', 'Le Mercosur', 'L’Alliance du Pacifique', 'Le CAFTA'], 0, 'Le T-MEC remplace l’ALENA, en vigueur depuis 1994.'],
            ['Que sont les maquiladoras ?', ['Des usines d’assemblage exportatrices près de la frontière américaine', 'Des banques coopératives', 'Des syndicats', 'Des plantations de café'], 0, 'Elles assemblent des biens destinés surtout aux États-Unis.'],
            ['Que désignent les « remesas » ?', ['Les transferts d’argent des migrants vers leur pays', 'Des remises de dette', 'Des marchés', 'Des brevets'], 0, 'Les remesas sont une ressource majeure pour plusieurs pays.'],
            ['Quel pays a dollarisé son économie en 2000 ?', ['L’Équateur', 'L’Argentine', 'Le Chili', 'Le Mexique'], 0, 'L’Équateur a adopté le dollar en 2000, le Salvador en 2001.'],
            ['L’informalité du travail est une fragilité structurelle de nombreuses économies de la région.', ['Vrai', 'Faux'], 0, 'Beaucoup de travailleurs n’ont ni contrat ni protection sociale.'],
            ['Que résume le « consensus de Washington » ?', ['Privatisations, ouverture commerciale et stabilité monétaire', 'Nationalisations et protectionnisme', 'Création de l’euro', 'Planification soviétique'], 0, 'Politique libérale promue dans les années 1990.'],
            ['Quel pays détient les plus grandes réserves de pétrole prouvées d’Amérique latine ?', ['Le Venezuela', 'Le Costa Rica', 'L’Uruguay', 'Le Paraguay'], 0, 'Le Venezuela possède les plus importantes réserves prouvées.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les grandes entreprises du monde hispanique',
          axe: 'Espagnol : civilisation et monde des affaires — 2e année',
          lecon: {
            titre: 'Multinationales espagnoles et « multilatinas »',
            cours: `Les entreprises du monde hispanique sont devenues des acteurs mondiaux. On distingue les **multinationales espagnoles**, qui se sont internationalisées surtout à partir des années 1990, et les **multilatinas**, entreprises d’Amérique latine qui investissent dans la région et au-delà.

## Les grandes entreprises espagnoles
| Entreprise | Secteur | Repères |
| **Inditex** | mode et distribution | siège à Arteixo (Galice), fondée par Amancio Ortega ; marques Zara, Pull&Bear, Massimo Dutti, Bershka ; modèle de **réactivité** : peu de stocks, livraison rapide |
| **Banco Santander** | banque | siège en Cantabrie et à Madrid ; forte présence en Amérique latine, au Royaume-Uni et en Europe |
| **BBVA** | banque | fortes activités au Mexique et en Amérique du Sud |
| **Telefónica** | télécommunications | opérateur historique espagnol, grande présence en Amérique latine |
| **Iberdrola** | énergie | leader des énergies renouvelables, présence aux États-Unis, au Royaume-Uni et au Brésil |
| **Repsol** | pétrole et énergie | s’est implantée en Argentine, dont la participation à YPF a été nationalisée en 2012 |
| **Mercadona** | grande distribution | Valence, entreprise non cotée au modèle de prix bas et de produits de marque propre |
Les secteurs forts sont la banque, les télécommunications, l’énergie, les infrastructures (grands groupes de construction) et la mode.

## La « seconde conquête »
Dans les années 1990, les entreprises espagnoles profitent des **privatisations** latino-américaines pour acheter des banques, des opérateurs de téléphone et des compagnies d’énergie. Cette expansion rapide a parfois été qualifiée de **seconde conquête** de l’Amérique. Les atouts sont la langue commune, les liens culturels et des entreprises prêtes à investir à l’étranger. Les risques sont l’instabilité politique, les nationalisations et les crises de change.

## Les multilatinas
| Entreprise | Pays | Secteur |
| **Pemex** | Mexique | pétrole, entreprise publique née de la nationalisation de 1938 |
| **América Móvil** | Mexique | télécommunications (groupe de Carlos Slim) |
| **Cemex** | Mexique | ciment |
| **Grupo Bimbo** | Mexique | boulangerie industrielle |
| **FEMSA** | Mexique | boissons et commerce de proximité (OXXO) |
| **Petrobras** | Brésil | pétrole, société d’économie mixte créée en 1953 |
| **Vale** | Brésil | mines (minerai de fer) |
| **Embraer** | Brésil | construction aéronautique |
| **Codelco** | Chili | cuivre, entreprise publique |
| **Falabella** | Chili | grands magasins et distribution |
| **Ecopetrol** | Colombie | pétrole |
| **Mercado Libre** | Argentine | commerce en ligne, fondée en 1999 |

## Ce que ces exemples montrent
- Les **entreprises publiques** jouent encore un rôle majeur dans l’énergie et les mines.
- Les **groupes familiaux** (Slim, Ortega) sont puissants.
- Le **numérique** fait émerger de nouveaux acteurs (Mercado Libre) et des entreprises de technologie financière.
- L’**internationalisation** passe par des acquisitions, la langue commune et les diasporas.

## Cas pratique
*Consigne.* Comparer en quelques lignes Inditex et Pemex : nature, stratégie, risques.

*Corrigé commenté.* Inditex est un groupe privé et coté, spécialisé dans la **mode rapide**, dont la force est la chaîne d’approvisionnement : des boutiques réapprovisionnées en petites séries selon la demande. Pemex est une **entreprise publique** pétrolière dont le chiffre d’affaires dépend du prix du pétrole et dont l’État est actionnaire. Inditex est exposée aux risques de consommation et de mode ; Pemex aux cours du brut, à l’endettement et à des décisions politiques. Le premier exemple illustre une stratégie de **distribution intégrée**, le second un rôle d’**instrument de politique économique**.

*Bilan.* Savoir associer chaque entreprise à son secteur, son pays, son statut (public ou privé) et sa stratégie.`,
          },
          questions: [
            ['Quelle entreprise espagnole possède Zara ?', ['Inditex', 'Mango', 'Mercadona', 'Iberdrola'], 0, 'Zara est la marque emblématique d’Inditex.'],
            ['Où est installé le siège d’Inditex ?', ['À Arteixo, en Galice', 'À Barcelone', 'À Valence', 'À Bilbao'], 0, 'Le siège d’Inditex se trouve à Arteixo, près de La Corogne.'],
            ['Quel est le secteur d’Iberdrola ?', ['L’énergie, notamment renouvelable', 'La mode', 'Les télécommunications', 'La distribution'], 0, 'Iberdrola est un des leaders des énergies renouvelables.'],
            ['Que désigne « multilatina » ?', ['Une entreprise d’Amérique latine qui s’internationalise', 'Une entreprise espagnole', 'Un traité', 'Un syndicat'], 0, 'Ce terme désigne les grandes entreprises latino-américaines à vocation internationale.'],
            ['Quel est le statut de Pemex ?', ['Entreprise publique mexicaine du pétrole', 'Banque privée chilienne', 'Chaîne de supermarchés', 'Opérateur de téléphone'], 0, 'Pemex naît de la nationalisation de 1938.'],
            ['Quel est le secteur de Petrobras ?', ['Le pétrole', 'Le tourisme', 'Les banques', 'Les médias'], 0, 'Petrobras est la société pétrolière brésilienne créée en 1953.'],
            ['Quelle entreprise latino-américaine a été fondée en 1999 pour le commerce en ligne ?', ['Mercado Libre', 'Falabella', 'Vale', 'Cemex'], 0, 'Mercado Libre est une plateforme argentine de commerce en ligne.'],
            ['Quel groupe est lié à Carlos Slim ?', ['América Móvil', 'Embraer', 'Codelco', 'Repsol'], 0, 'América Móvil est le groupe de télécommunications de Carlos Slim.'],
            ['Que désigne la « seconde conquête » ?', ['L’expansion des entreprises espagnoles en Amérique latine dans les années 1990', 'La conquête de Mexico', 'L’indépendance de Cuba', 'La création de l’euro'], 0, 'Les privatisations ont permis aux groupes espagnols d’acheter des actifs latino-américains.'],
            ['Quelle entreprise espagnole a vu sa participation dans YPF nationalisée en Argentine en 2012 ?', ['Repsol', 'Telefónica', 'Inditex', 'BBVA'], 0, 'L’Argentine reprend le contrôle de la majorité du capital d’YPF détenu par Repsol.'],
            ['Codelco est une entreprise…', ['publique chilienne de cuivre', 'privée espagnole de mode', 'mexicaine de ciment', 'colombienne de café'], 0, 'Codelco est l’entreprise publique chilienne du cuivre.'],
            ['Mercadona est une entreprise de…', ['grande distribution, basée à Valence', 'banque', 'aéronautique', 'télécommunications'], 0, 'Mercadona est une chaîne de supermarchés valencienne non cotée.'],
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
