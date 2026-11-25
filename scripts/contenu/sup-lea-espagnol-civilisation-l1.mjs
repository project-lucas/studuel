// ESPAGNOL : CIVILISATION ET MONDE DES AFFAIRES — L1 LEA (licence LEA anglais-espagnol, 1re année).
// Matière `lea-espagnol-civilisation`, classe « L1 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-espagnol-civilisation',
  nom: 'Espagnol : civilisation et monde des affaires',

  titreMigration: 'ESPAGNOL CIVILISATION L1 LEA — ESPAGNE CONTEMPORAINE, COMMUNAUTÉS AUTONOMES, AMÉRIQUE LATINE (3 chapitres)',

  motif: `Contenu de la matière lea-espagnol-civilisation de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Trois chapitres : l’Espagne contemporaine, de la Transition à nos jours ; les communautés
autonomes ; les repères de l’Amérique latine. Chaque chapitre : une leçon rédigée au niveau L1,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’Espagne contemporaine : de la Transition à nos jours',
          axe: 'Espagnol : civilisation et monde des affaires — 1re année',
          lecon: {
            titre: 'De la dictature à la démocratie : la Transition et ses suites',
            cours: `L’Espagne contemporaine est le fruit d’un passage rapide et négocié de la **dictature** à la **démocratie** : la **Transición** (*la Transición española*). Pour la comprendre, il faut partir du régime qu’elle remplace.

## Le franquisme (1939-1975)
Après la **guerre civile** (1936-1939), le général **Francisco Franco** instaure un régime autoritaire : parti unique, censure, répression des opposants, rôle central de l’Église catholique. Après une période d’isolement et d’autarcie, l’Espagne s’ouvre économiquement à partir de la fin des années 1950 (**Plan de stabilisation de 1959**) : croissance forte, essor du tourisme, émigration vers l’Europe. Franco meurt le **20 novembre 1975**.

## La Transition (1975-1982)
Franco avait désigné **Juan Carlos de Bourbon** pour lui succéder à titre de roi. Contre toute attente, le roi appuie la démocratisation, avec le chef du gouvernement **Adolfo Suárez**.
- **1976** : la **loi pour la réforme politique** permet le passage à la démocratie depuis l’intérieur des institutions franquistes.
- **1977** : légalisation du Parti communiste, **premières élections libres** depuis 1936 (15 juin), **pactes de la Moncloa** (accord politique et économique entre gouvernement, partis et syndicats).
- **6 décembre 1978** : la **Constitution** est approuvée par référendum. Elle fait de l’Espagne une **monarchie parlementaire** et un **État social et démocratique de droit**, avec des communautés autonomes.
- **23 février 1981** : tentative de coup d’État (« 23-F ») du lieutenant-colonel **Tejero** au Congrès ; elle échoue, notamment grâce à l’attitude du roi.
- **1982** : victoire du **PSOE** de **Felipe González**, première alternance, qui consolide la démocratie.

## Les institutions
Le **roi** est chef de l’État, à rôle symbolique et d’arbitrage. Les **Cortes Generales** comprennent le **Congreso de los Diputados** (350 députés) et le **Senado**. Le chef du gouvernement s’appelle le **Presidente del Gobierno** ; il est investi par le Congrès.

## L’ouverture à l’Europe et au monde
| Date | Événement |
| 1986 | Entrée dans la Communauté économique européenne (1er janvier) ; maintien dans l’OTAN approuvé par référendum |
| 1992 | Jeux olympiques de Barcelone et Exposition universelle de Séville |
| 1999-2002 | Participation à l’euro (billets et pièces en 2002) |

L’Espagne devient une économie moderne, portée par le tourisme, la construction, les services, puis l’industrie et l’exportation.

## Les secousses récentes
- **2008** : la crise financière met fin à la bulle immobilière ; le chômage grimpe fortement, notamment chez les jeunes.
- **2011** : le mouvement des **indignados** (« 15-M ») dénonce la crise et la classe politique.
- **2014** : le roi **Juan Carlos Ier abdique** ; **Felipe VI** lui succède.
- **2017** : référendum d’indépendance de la Catalogne déclaré illégal par la justice espagnole, crise politique majeure.
- Le paysage politique s’est fragmenté : au bipartisme **PP** (droite) et **PSOE** (gauche) se sont ajoutés de nouveaux partis, ce qui rend les coalitions plus fréquentes.

## Vocabulaire utile
*la dictadura, la democracia, la monarquía parlamentaria, las elecciones, el referéndum, el golpe de Estado, la crisis, el paro* (le chômage), *la deuda* (la dette).

## Cas pratique
*Sujet.* « La Transition espagnole est-elle une rupture ou une réforme ? »

*Plan.* (1) Un changement de régime négocié : réforme de l’intérieur (1976), légalisation des partis, élections libres (1977) ; les pactes de la Moncloa montrent le rôle du consensus. (2) Une rupture par le résultat : Constitution de 1978, démocratie pluraliste, droits fondamentaux, État des autonomies. (3) Des limites : peu de justice pour les victimes du franquisme à l’époque, débat actuel sur la mémoire historique (*memoria histórica*).

*Conclusion.* La Transition est à la fois **réforme dans la méthode** et **rupture dans le résultat**, un modèle de passage pacifique à la démocratie, que l’on discute aujourd’hui.`,
          },
          questions: [
            ['En quelle année Franco meurt-il ?', ['1936', '1975', '1978', '1982'], 1, 'Franco meurt le 20 novembre 1975.'],
            ['Quel roi accompagne la transition démocratique ?', ['Alphonse XIII', 'Juan Carlos Ier', 'Philippe II', 'Ferdinand VII'], 1, 'Juan Carlos, successeur désigné de Franco, soutient la démocratisation.'],
            ['Quand ont lieu les premières élections libres depuis 1936 ?', ['1975', '1977', '1981', '1986'], 1, 'Elles ont lieu le 15 juin 1977.'],
            ['Que sont les pactes de la Moncloa ?', ['Un traité avec la France', 'Un accord politique et économique de 1977', 'Une constitution régionale', 'Un plan militaire'], 1, 'Gouvernement, partis et syndicats s’accordent sur la transition économique.'],
            ['Quand la Constitution espagnole est-elle approuvée par référendum ?', ['6 décembre 1978', '23 février 1981', '1er janvier 1986', '20 novembre 1975'], 0, 'Elle est approuvée le 6 décembre 1978.'],
            ['Que désigne le « 23-F » ?', ['La mort de Franco', 'Une tentative de coup d’État en 1981', 'L’entrée dans l’OTAN', 'Le référendum catalan'], 1, 'Le 23 février 1981, Tejero tente un coup d’État au Congrès.'],
            ['Quel parti remporte les élections de 1982 avec Felipe González ?', ['PP', 'PSOE', 'UCD', 'Vox'], 1, 'Le PSOE gagne en 1982 : c’est la première alternance.'],
            ['En quelle année l’Espagne entre-t-elle dans la CEE ?', ['1973', '1986', '1992', '2002'], 1, 'L’adhésion a lieu le 1er janvier 1986.'],
            ['Combien de députés compte le Congreso de los Diputados ?', ['100', '350', '435', '650'], 1, 'Le Congrès compte 350 députés.'],
            ['Les indignados (15-M) apparaissent en 2011.', ['Vrai', 'Faux'], 0, 'Ce mouvement dénonce la crise et la classe politique.'],
            ['Qui succède à Juan Carlos Ier en 2014 ?', ['Felipe VI', 'Adolfo Suárez', 'Felipe González', 'Carlos IV'], 0, 'Juan Carlos abdique en faveur de son fils, Felipe VI.'],
            ['Que signifie « el paro » en espagnol économique ?', ['La dette', 'Le chômage', 'La croissance', 'Le salaire'], 1, 'El paro désigne le chômage.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les communautés autonomes',
          axe: 'Espagnol : civilisation et monde des affaires — 1re année',
          lecon: {
            titre: 'L’État des autonomies : 17 communautés, des langues et des pouvoirs inégaux',
            cours: `L’Espagne n’est ni un État unitaire centralisé comme la France traditionnelle, ni un État fédéral comme l’Allemagne : c’est un **État des autonomies** (*Estado de las autonomías*), invention de la **Constitution de 1978**. Son titre VIII organise le territoire en **communautés autonomes** (*comunidades autónomas*) qui disposent de compétences propres, sans souveraineté.

## Une organisation territoriale
L’Espagne compte **17 communautés autonomes** et **2 villes autonomes**, **Ceuta** et **Melilla**, situées en Afrique du Nord. Chaque communauté a un **statut d’autonomie**, adopté par une loi organique, qui précise ses institutions et ses compétences : un **parlement**, un **gouvernement** et un **président**.

| Communauté | Capitale | Trait notable |
| Andalucía | Séville | La plus peuplée, agriculture et tourisme |
| Cataluña | Barcelone | Industrie, services, langue catalane, mouvement indépendantiste |
| Comunidad de Madrid | Madrid | Capitale de l’Espagne, services, sièges d’entreprises |
| Comunidad Valenciana | Valence | Agrumes, tourisme, industrie |
| País Vasco | Vitoria | Industrie, régime financier particulier |
| Galicia | Saint-Jacques-de-Compostelle | Pêche, langue galicienne |
| Canarias | Las Palmas et Santa Cruz | Archipel atlantique, tourisme |
| Illes Balears | Palma | Tourisme |

Les autres sont l’Aragon, les Asturies, la Cantabrie, la Castille-et-León, la Castille-La Manche, l’Estrémadure, la Murcie, la Navarre et La Rioja.

## Les compétences
Les communautés gèrent des domaines importants : **santé**, **éducation**, **services sociaux**, **urbanisme**, **police autonome** dans certains cas (Catalogne, Pays basque). L’État conserve la défense, les affaires étrangères, la justice, la monnaie, la sécurité sociale de base. Les communautés ont un degré d’autonomie inégal : la Constitution distingue historiquement des voies d’accès rapides pour les « nationalités historiques » (Catalogne, Pays basque, Galice).

## Les régimes financiers particuliers
Le **Pays basque** et la **Navarre** possèdent un régime fiscal à part : ils perçoivent presque tous les impôts sur leur territoire et reversent une contribution à l’État. Ce régime, hérité des **fueros** (privilèges historiques), est appelé *concierto económico* au Pays basque et *convenio económico* en Navarre. Les autres communautés dépendent d’un système de financement commun plus redistributif.

## Les langues
Le **castillan** (*castellano*, c’est-à-dire l’espagnol) est la langue officielle de l’État. Quatre autres langues sont **co-officielles** dans leur territoire : le **catalan** (Catalogne, Baléares, avec le valencien dans la Communauté valencienne), le **galicien** (*gallego*), le **basque** (*euskera*) et, en Catalogne, l’**occitan aranais** (*aranés*). Les enfants y suivent leur scolarité en partie dans la langue régionale, ce qui fait débat.

## Tensions et débats
- **Catalogne** : sentiment d’inégalité fiscale, revendication d’indépendance, référendum de 2017 jugé illégal par la justice.
- **Pays basque** : le groupe terroriste **ETA** a mis fin à la violence en 2011 et s’est dissous en 2018.
- Les régions riches (Madrid, Catalogne, Pays basque) et les régions moins riches (Estrémadure, Andalousie) posent la question de la **solidarité interterritoriale**.

## Vocabulaire utile
*la comunidad autónoma, el estatuto de autonomía, la competencia, la lengua cooficial, la financiación autonómica, la independencia.*

## Cas pratique
*Question.* Pourquoi dit-on que l’Espagne est un « État des autonomies » plutôt qu’un État fédéral ?

*Analyse.* Les communautés disposent de pouvoirs législatifs et exécutifs étendus, mais la Constitution est unique et affirme l’unité de la nation espagnole. L’État conserve la compétence de l’organisation de base des pouvoirs et ne partage pas la souveraineté avec les entités. Les compétences des communautés sont définies par leur statut et peuvent varier de l’une à l’autre, ce qui n’est pas le cas d’un fédéralisme uniforme.

*Conclusion.* L’Espagne est un État décentralisé de type **quasi fédéral** par ses effets, mais pas par son principe juridique. Ce système a permis de concilier unité et diversité, au prix de tensions régulières, notamment en Catalogne.`,
          },
          questions: [
            ['Combien l’Espagne compte-t-elle de communautés autonomes ?', ['15', '17', '19', '50'], 1, 'Il y a 17 communautés autonomes et 2 villes autonomes.'],
            ['Quelles sont les deux villes autonomes espagnoles ?', ['Ceuta et Melilla', 'Cadix et Algésiras', 'Palma et Ibiza', 'Bilbao et Saint-Sébastien'], 0, 'Ceuta et Melilla sont situées en Afrique du Nord.'],
            ['Quel texte organise l’État des autonomies ?', ['La loi de 1812', 'La Constitution de 1978', 'Le traité de Rome', 'La loi de 1931'], 1, 'Le titre VIII de la Constitution de 1978 en fixe le cadre.'],
            ['Quelle est la langue officielle de l’État espagnol ?', ['Le castillan', 'Le catalan', 'Le basque', 'Le galicien'], 0, 'Le castillan est la langue officielle ; d’autres langues sont co-officielles dans leur territoire.'],
            ['Quelle langue est co-officielle en Galice ?', ['Le galicien', 'Le basque', 'Le catalan', 'L’aranais'], 0, 'Le galicien (gallego) est co-officiel en Galice.'],
            ['Quel régime fiscal particulier possèdent le Pays basque et la Navarre ?', ['Un régime foral, avec concierto ou convenio économico', 'Une exonération totale', 'Aucun impôt', 'Le même que les autres communautés'], 0, 'Ils perçoivent presque tous les impôts et reversent une contribution à l’État.'],
            ['Quelle est la capitale de la Catalogne ?', ['Valence', 'Séville', 'Barcelone', 'Bilbao'], 2, 'Barcelone est la capitale de la communauté catalane.'],
            ['Quelle compétence est généralement gérée par les communautés ?', ['La défense nationale', 'La santé et l’éducation', 'La monnaie', 'Les affaires étrangères'], 1, 'Santé et éducation sont largement décentralisées.'],
            ['Les communautés autonomes ont toutes exactement les mêmes compétences.', ['Vrai', 'Faux'], 1, 'Les statuts d’autonomie peuvent créer des différences de compétences.'],
            ['Que désigne « aranés » ?', ['Une variété d’occitan parlée en Catalogne', 'Un dialecte basque', 'Une langue du Maroc', 'Une langue de Navarre'], 0, 'L’aranais est l’occitan du Val d’Aran.'],
            ['Quelle est la capitale de l’Espagne ?', ['Barcelone', 'Madrid', 'Séville', 'Valence'], 1, 'Madrid est à la fois capitale de l’État et d’une communauté autonome.'],
            ['Pourquoi l’Espagne n’est-elle pas juridiquement un État fédéral ?', ['Parce que la Constitution est unique et affirme l’unité de la nation, sans souveraineté partagée', 'Parce qu’il n’y a pas de parlements régionaux', 'Parce que les régions sont des États indépendants', 'Parce qu’elle n’a pas de roi'], 0, 'Les communautés sont autonomes mais non souveraines : on parle d’État des autonomies.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les repères de l’Amérique latine',
          axe: 'Espagnol : civilisation et monde des affaires — 1re année',
          lecon: {
            titre: 'De la conquête aux indépendances : des repères pour un continent',
            cours: `L’**Amérique latine** désigne les pays d’Amérique où l’on parle des langues issues du latin : l’**espagnol** (dans la plus grande partie), le **portugais** (Brésil) et le français (Haïti, notamment). Dans le cadre de ce cours, on se concentre surtout sur l’**Amérique hispanique**, c’est-à-dire les pays de langue espagnole, du Mexique à l’Argentine, auxquels s’ajoutent Cuba et la République dominicaine.

## La conquête et la colonisation
- **1492** : **Christophe Colomb**, au service des Rois catholiques, atteint les Antilles.
- **1519-1521** : **Hernán Cortés** conquiert l’empire aztèque (Tenochtitlan tombe en 1521).
- **1532-1533** : **Francisco Pizarro** conquiert l’empire inca.
- L’empire espagnol d’Amérique s’organise en **vice-royautés** : **Nouvelle-Espagne** (1535, capitale Mexico), **Pérou** (1542, Lima), puis **Nouvelle-Grenade** (1717) et **Río de la Plata** (1776).
Les conséquences sont lourdes : effondrement démographique des populations indigènes (maladies, travail forcé), traite d’esclaves africains, métissage (*mestizaje*), diffusion de l’espagnol et du catholicisme, exploitation de l’argent (Potosí).

## Les indépendances (1810-1825)
Les guerres d’indépendance commencent après l’invasion de l’Espagne par Napoléon (1808), qui affaiblit le pouvoir colonial. Deux grandes figures :
- **Simón Bolívar**, au nord (Venezuela, Colombie, Équateur, Pérou, Bolivie) ;
- **José de San Martín**, au sud (Argentine, Chili, Pérou).
| Pays | Indépendance (repère) |
| Argentine | 1816 (déclaration) |
| Chili | 1818 |
| Colombie | 1819 (bataille de Boyacá) |
| Mexique | 1821 |
| Pérou | 1821 (proclamée), victoire d’Ayacucho en 1824 |
| Bolivie | 1825 |
| Cuba | 1898 : fin de la domination espagnole après la guerre hispano-américaine, indépendance en 1902 |

Le Brésil, colonie portugaise, devient indépendant en **1822**. L’idée d’une grande nation unie, rêvée par Bolívar, échoue : l’Amérique hispanique se fragmente en États distincts.

## Des États aux situations contrastées
Après l’indépendance, les élites créoles (*criollos*) dominent, les inégalités sociales restent fortes, et la période est marquée par les **caudillos**, chefs politiques et militaires. Au XXe siècle alternent régimes civils et dictatures, révolutions (Mexique en 1910, Cuba en 1959) et retours à la démocratie à partir des années 1980.

## Quelques repères géographiques et économiques
- Le **Mexique** est le pays hispanophone le plus peuplé (environ 130 millions d’habitants).
- L’économie de la région repose en grande partie sur l’**exportation de matières premières** : cuivre (Chili), pétrole (Venezuela, Mexique), café (Colombie), soja et viande (Argentine, Brésil).
- Les accords régionaux comme le **Mercosur** (traité d’Asunción, 1991) cherchent à organiser le commerce.
- Les monnaies portent des noms variés : **peso** (Mexique, Argentine, Colombie, Chili…), **sol** (Pérou), **boliviano** (Bolivie), **dólar** (Équateur, Salvador).

## Vocabulaire utile
*la conquista, el virreinato, la independencia, el criollo, el mestizaje, el caudillo, las materias primas, la deuda externa.*

## Cas pratique
*Consigne.* Classer chronologiquement : le débarquement de Colomb, la chute de Tenochtitlan, la proclamation de l’indépendance du Mexique, la bataille de Boyacá.

*Corrigé.* 1492 (Colomb) ; 1521 (chute de Tenochtitlan) ; 1819 (Boyacá, qui permet la libération de la Colombie) ; 1821 (indépendance du Mexique). Ce classement montre deux temps : quelques décennies de conquête (1492-1530) puis la période des indépendances (1810-1825).

*Commentaire.* Les indépendances sont d’abord le fait d’élites créoles, qui rejettent la domination de la métropole tout en conservant une société inégale. L’indépendance politique ne supprime ni les inégalités, ni la dépendance économique à l’égard de l’exportation de matières premières.`,
          },
          questions: [
            ['En quelle année Christophe Colomb atteint-il les Antilles ?', ['1453', '1492', '1519', '1588'], 1, 'Colomb atteint les Antilles en 1492.'],
            ['Qui conquiert l’empire aztèque ?', ['Francisco Pizarro', 'Hernán Cortés', 'Simón Bolívar', 'José de San Martín'], 1, 'Cortés prend Tenochtitlan en 1521.'],
            ['Qui conquiert l’empire inca ?', ['Hernán Cortés', 'Francisco Pizarro', 'Bolívar', 'Colomb'], 1, 'Pizarro conquiert l’empire inca à partir de 1532.'],
            ['Quelle vice-royauté a Mexico pour capitale ?', ['Nouvelle-Espagne', 'Pérou', 'Río de la Plata', 'Nouvelle-Grenade'], 0, 'La Nouvelle-Espagne est créée en 1535.'],
            ['Quel événement affaiblit le pouvoir espagnol en 1808 ?', ['L’invasion de l’Espagne par Napoléon', 'La mort de Colomb', 'La guerre de Cent Ans', 'La traite des Noirs'], 0, 'L’occupation napoléonienne ouvre une crise de légitimité dans l’empire.'],
            ['Quel libérateur est associé au nord de l’Amérique du Sud ?', ['San Martín', 'Bolívar', 'Cortés', 'Pizarro'], 1, 'Simón Bolívar libère le Venezuela, la Colombie, l’Équateur…'],
            ['Quel libérateur est associé à l’Argentine, au Chili et au Pérou ?', ['Bolívar', 'San Martín', 'Franco', 'Juárez'], 1, 'José de San Martín mène la campagne du sud.'],
            ['En quelle année le Mexique devient-il indépendant ?', ['1810', '1821', '1898', '1910'], 1, 'L’indépendance est consommée en 1821.'],
            ['Cuba devient indépendante au XIXe siècle comme le reste de l’Amérique hispanique.', ['Vrai', 'Faux'], 1, 'Cuba reste espagnole jusqu’en 1898 ; l’indépendance formelle date de 1902.'],
            ['Que désigne un « criollo » ?', ['Un descendant d’Espagnols né en Amérique', 'Un esclave africain', 'Un indigène', 'Un gouverneur envoyé d’Espagne'], 0, 'Les criollos, élites locales, mènent les indépendances.'],
            ['Quelle est la monnaie du Pérou ?', ['Le peso', 'Le sol', 'Le boliviano', 'Le dollar'], 1, 'Le sol est la monnaie péruvienne.'],
            ['Pourquoi dit-on que l’indépendance politique n’a pas mis fin à la dépendance économique ?', ['Les économies restent largement fondées sur l’exportation de matières premières', 'Parce que l’Espagne reste souveraine', 'Parce qu’aucune monnaie n’existe', 'Parce que les pays n’ont pas de gouvernement'], 0, 'Après les indépendances, les économies restent centrées sur les exportations primaires.'],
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
