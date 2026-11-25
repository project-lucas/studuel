// HISTOIRE MÉDIÉVALE — L3 HISTOIRE (licence d’histoire, 3e année).
// Matière `hist-medievale`, classe « L3 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-medievale',
  nom: 'Histoire médiévale',

  titreMigration: 'HISTOIRE MÉDIÉVALE L3 HISTOIRE — CRISES, GUERRE DE CENT ANS, UNIVERSITÉS (3 chapitres)',

  motif: `Contenu de la matière hist-medievale de la licence d’histoire,
troisième année (classe « L3 histoire »).

Trois chapitres : les crises de la fin du Moyen Âge ; la guerre de Cent Ans ;
cultures et savoirs, les universités. Chaque chapitre :
une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les crises de la fin du Moyen Âge',
          axe: 'Histoire médiévale — 3e année',
          lecon: {
            titre: 'Famines, peste, révoltes, schisme : le « long XIVe siècle »',
            cours: `Après l’essor des XIe-XIIIe siècles, l’Occident connaît aux XIVe et XVe siècles une série de chocs : famines, pestes, guerres, révoltes, schisme de l’Église. Les historiens parlent de **crise de la fin du Moyen Âge**, tout en discutant le mot : s’agit-il d’une crise unique, d’un enchaînement de crises, ou d’une mutation ? **Johan Huizinga** parlait, en 1919, de l’« automne du Moyen Âge » ; l’historiographie récente met plutôt en avant une transformation des structures sociales et économiques.

## Les causes d’un retournement
- **Le plafond démographique** : vers 1300, l’Europe est très peuplée. Selon l’interprétation « malthusienne » (**Michael Postan**), la terre ne suffit plus à nourrir tous les hommes.
- **Le refroidissement et les dérèglements climatiques** du début du XIVe siècle perturbent les récoltes.
- **La crise du système seigneurial**, selon l’école marxiste française (**Guy Bois**, *Crise du féodalisme*, 1976) : baisse des revenus seigneuriaux, pression accrue sur les paysans.
- **Les guerres** (guerre de Cent Ans, conflits en Italie et en Espagne) et la fiscalité qui les finance.

## La Grande famine (1315-1317)
Des pluies exceptionnelles ruinent les récoltes de 1315 en Europe du Nord ; la mortalité est forte, les prix du grain s’envolent. L’événement affaiblit les populations avant la peste.

## La Peste noire (1347-1353)
Elle arrive d’Asie centrale par les routes commerciales : des navires venus de la mer Noire la portent à **Messine** en octobre 1347, puis Gênes, Venise et **Marseille**. En quelques années, elle touche l’Europe entière. Les estimations de la mortalité varient selon les régions, mais on admet généralement qu’**un tiers environ de la population européenne** a disparu. Les épidémies reviennent ensuite (1361, 1374…), frappant souvent les enfants.

Le pathogène, la bactérie *Yersinia pestis*, a été identifié par la génétique à partir de squelettes de cimetières de peste (travaux des années 2010). Les réactions sont variées : fuite des riches, processions, **flagellants**, et surtout **persécution des juifs**, accusés d’empoisonner les puits (massacre de Strasbourg en 1349), malgré la protection du pape Clément VI.

## Conséquences économiques et sociales
| Effet | Description |
| Rareté de la main-d’œuvre | Hausse des salaires, tentatives de blocage (ordonnance de 1349 en Angleterre, statut des travailleurs de 1351) |
| Baisse de la rente foncière | Désertions de villages, terres retournées à l’herbe |
| Mobilité accrue | Affranchissements, mobilité des paysans vers les villes |
| Frappe monétaire | Dévaluations, manque de métal précieux (« disette de monnaie » du XVe siècle) |

## Les révoltes
- **Jacquerie** (1358) : soulèvement de paysans d’Île-de-France et de Picardie, au lendemain de Poitiers, durement réprimé.
- **Ciompi** à Florence (1378) : les ouvriers de la laine réclament une représentation politique.
- **Révolte des travailleurs anglais** (1381), conduite par Wat Tyler, contre la poll tax.
- **Révoltes urbaines** de Flandre (Gand) et de France (les Maillotins, 1382).

Ces révoltes ne sont pas des soulèvements de misérables : elles impliquent souvent des artisans, des paysans aisés et des notables, et révèlent la contestation de la fiscalité plus que de l’ordre social.

## La crise de l’Église
Les papes résident à **Avignon** de 1309 à 1376. Le retour à Rome de Grégoire XI s’achève, à sa mort, en un **Grand Schisme d’Occident** (1378-1417) : deux, puis trois papes se disputent l’obéissance. Le concile de **Constance** (1414-1418) y met fin avec l’élection de **Martin V** (1417) et condamne au bûcher le réformateur tchèque **Jan Hus** (1415). Le **conciliarisme** affirme la supériorité du concile sur le pape.

> La crise n’est pas qu’une chute : elle redistribue les richesses, les pouvoirs et les idées.

!> L’erreur classique : réduire le XIVe siècle à la peste. La famine de 1315-1317, la guerre, la fiscalité et le schisme forment un ensemble plus large.

## Cas pratique
*Document.* Le **Décaméron** de Boccace, composé vers 1349-1353, s’ouvre sur une description de la peste de 1348 à Florence, puis met en scène dix jeunes gens qui se réfugient à la campagne et se racontent des histoires.

*Analyse.* L’auteur est un témoin lettré de la ville ; sa description (morts abandonnés, liens familiaux rompus, désordre des mœurs) est littéraire et organisée pour introduire le recueil. Elle est précieuse pour l’atmosphère et les comportements, moins pour le chiffre des morts.

*Conclusion.* Le texte éclaire les réactions d’une société urbaine face à l’épidémie, mais il doit être croisé avec des sources chiffrées (registres de décès, testaments, rôles fiscaux) pour mesurer l’impact démographique.`,
          },
          questions: [
            ['Quel historien néerlandais parle en 1919 de l’« automne du Moyen Âge » ?', ['Huizinga', 'Marc Bloch', 'Georges Duby', 'Pirenne'], 0, 'Johan Huizinga décrit la culture de la fin du Moyen Âge comme un temps d’épuisement des formes.'],
            ['Quelle thèse Michael Postan défend-il sur la crise du XIVe siècle ?', ['Une lecture malthusienne : surpopulation par rapport aux ressources', 'Une lecture religieuse', 'Une lecture purement climatique', 'Une lecture monétaire'], 0, 'La terre ne suffirait plus à nourrir la population très nombreuse de 1300.'],
            ['Quelle période est celle de la Grande famine ?', ['1315-1317', '1347-1353', '1378-1417', '1492-1498'], 0, 'Elle est provoquée par des pluies exceptionnelles et des mauvaises récoltes.'],
            ['Par quelle ville sicilienne la Peste noire entre-t-elle en Europe en 1347 ?', ['Messine', 'Palerme', 'Syracuse', 'Naples'], 0, 'Des navires venus de la mer Noire la portent à Messine.'],
            ['Quelle proportion de la population européenne la peste a-t-elle emportée, selon les estimations courantes ?', ['Environ un dixième', 'Environ un tiers', 'Environ les trois quarts', 'Moins d’un pour cent'], 1, 'On admet un tiers environ, avec de fortes variations régionales.'],
            ['Qui a-t-on accusé d’empoisonner les puits pendant la peste ?', ['Les clercs', 'Les juifs', 'Les marchands italiens', 'Les nobles'], 1, 'Cette accusation entraîne des massacres, comme à Strasbourg en 1349.'],
            ['Quel soulèvement paysan éclate en 1358 en Île-de-France et en Picardie ?', ['La Jacquerie', 'La révolte des Ciompi', 'La révolte des Maillotins', 'La révolte de Wat Tyler'], 0, 'Elle suit le désastre de Poitiers et est réprimée avec violence.'],
            ['Qui sont les Ciompi ?', ['Des paysans français', 'Les ouvriers de la laine de Florence', 'Des chevaliers anglais', 'Des marchands génois'], 1, 'Leur révolte éclate à Florence en 1378.'],
            ['Où les papes résident-ils de 1309 à 1376 ?', ['À Avignon', 'À Rome', 'À Constance', 'À Pise'], 0, 'C’est la période dite de la papauté d’Avignon.'],
            ['Quel concile met fin au Grand Schisme d’Occident ?', ['Constance', 'Nicée', 'Latran IV', 'Trente'], 0, 'Il élit Martin V en 1417.'],
            ['Quel théologien tchèque est condamné au bûcher à Constance en 1415 ?', ['Jan Hus', 'Wyclif', 'Luther', 'Calvin'], 0, 'Son supplice est suivi des guerres hussites.'],
            ['Pourquoi le récit de la peste de Boccace doit-il être manié avec précaution ?', ['C’est une œuvre littéraire composée pour introduire un recueil', 'C’est un registre fiscal', 'Il a été écrit un siècle plus tard par un historien', 'C’est un acte notarié'], 0, 'Le témoignage est travaillé littérairement et ne donne pas de chiffres fiables.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La guerre de Cent Ans',
          axe: 'Histoire médiévale — 3e année',
          lecon: {
            titre: 'Une guerre dynastique, un laboratoire de l’État (1337-1453)',
            cours: `Le nom « guerre de Cent Ans » est une invention d’historiens du XIXe siècle : il désigne en réalité une suite de conflits entre les rois de France et d’Angleterre entre **1337 et 1453**, entrecoupés de trêves. Les causes sont dynastiques et féodales, les conséquences politiques, fiscales et militaires.

## Les origines
- **Le problème féodal** : le roi d’Angleterre est, comme duc de Guyenne, vassal du roi de France pour cette terre ; l’hommage est source de tensions.
- **La question flamande** : le comté de Flandre, producteur de drap, dépend à la fois de la laine anglaise et du roi de France.
- **La succession de 1328** : Charles IV meurt sans héritier mâle. Les barons choisissent **Philippe VI de Valois**, cousin du défunt, plutôt qu’Édouard III d’Angleterre, petit-fils de Philippe le Bel par sa mère. La **loi salique**, qui exclurait la transmission par les femmes, n’est invoquée qu’après coup.
- En 1337, la confiscation de la Guyenne par Philippe VI et la revendication de la couronne par Édouard III (1340) ouvrent la guerre.

## Les grandes phases
| Date | Événement |
| 1346 | Défaite française à **Crécy** ; prise de Calais (1347) |
| 1356 | Défaite de **Poitiers** : le roi Jean II le Bon est capturé |
| 1360 | Traité de **Brétigny** : Édouard III obtient de vastes territoires et une rançon |
| 1364-1380 | Charles V et **Du Guesclin** reprennent la plupart des terres perdues |
| 1407-1435 | Guerre civile entre Armagnacs et Bourguignons |
| 1415 | Défaite d’**Azincourt** face à Henri V |
| 1420 | Traité de **Troyes** : Henri V devient héritier de Charles VI |
| 1429 | **Jeanne d’Arc** délivre Orléans ; sacre de Charles VII à Reims |
| 1435 | Traité d’**Arras** : la Bourgogne quitte le camp anglais |
| 1450-1453 | Victoires de **Formigny** et de **Castillon** : les Anglais ne gardent que Calais |

## Jeanne d’Arc
Jeune paysanne de Domrémy, elle se présente à Charles VII en 1429, affirmant avoir reçu des voix. Après Orléans (8 mai 1429) et le sacre de Reims (17 juillet 1429), elle est prise à Compiègne par les Bourguignons (1430), vendue aux Anglais et jugée à Rouen par un tribunal d’Église présidé par Pierre Cauchon. Elle est brûlée le **30 mai 1431**. Un procès de réhabilitation (1455-1456) l’innocente ; elle est canonisée en 1920. Le procès de condamnation, dont les minutes sont conservées, est une source majeure, mais elle est écrite par ses juges.

## Une guerre qui change l’État
- **La fiscalité royale** : pour financer la guerre se mettent en place des impôts réguliers (la **taille**, les aides, la gabelle), avec un consentement des États et une pression croissante du pouvoir royal.
- **L’armée** : après les défaites, Charles VII crée les **compagnies d’ordonnance** (1445), première armée permanente, et développe l’artillerie.
- **Le sentiment d’appartenance** : les historiens discutent de la naissance d’un sentiment « national », avec des prudences : loyautés dynastiques, régionales et religieuses restent fortes.
- **Les compagnies** et les ravages (chevauchées, pillages) pèsent sur les campagnes.

> La guerre de Cent Ans fait du roi de France un souverain plus fiscal, plus militaire et plus central.

!> L’erreur classique : voir dans la guerre une lutte « France contre Angleterre » avant la lettre. Les camps sont dynastiques, avec des alliances croisées (Bourgogne, Bretagne, Gascogne).

## Cas pratique
*Document.* Le **traité de Troyes** (21 mai 1420) est conclu entre Charles VI, le duc de Bourgogne Philippe le Bon et Henri V d’Angleterre : le dauphin Charles est écarté de la succession, Henri V épouse Catherine de France et devient héritier et régent du royaume.

*Analyse.* Le texte est un acte officiel qui s’appuie sur le contexte de la guerre civile entre Armagnacs et Bourguignons et sur l’incapacité du roi, atteint de crises de folie. Il présente le dauphin comme indigne. Le texte est un instrument de propagande autant qu’un acte juridique.

*Conclusion.* Le traité montre le rôle de la guerre civile dans le succès anglais. Il est contesté par le camp de Charles VII, qui s’appuie sur les lois fondamentales du royaume (indisponibilité de la couronne), et Jeanne d’Arc en fait un enjeu symbolique avec le sacre de Reims.`,
          },
          questions: [
            ['Quelles dates délimitent traditionnellement la guerre de Cent Ans ?', ['1337-1453', '1214-1328', '1453-1559', '1328-1515'], 0, 'La confiscation de la Guyenne (1337) ouvre le conflit, Castillon (1453) le clôt.'],
            ['Quel roi de France est choisi en 1328 après la mort de Charles IV ?', ['Philippe VI de Valois', 'Jean II', 'Charles V', 'Louis XI'], 0, 'Les barons préfèrent Philippe VI à Édouard III d’Angleterre.'],
            ['Quelle défaite de 1346 voit la chevalerie française battue par les archers anglais ?', ['Crécy', 'Poitiers', 'Azincourt', 'Castillon'], 0, 'Édouard III y bat Philippe VI.'],
            ['Quel roi de France est capturé à Poitiers en 1356 ?', ['Jean II le Bon', 'Charles VI', 'Philippe VI', 'Charles VII'], 0, 'Sa rançon pèse lourdement sur le royaume.'],
            ['Quel traité de 1360 accorde de vastes territoires à Édouard III ?', ['Brétigny', 'Troyes', 'Arras', 'Verdun'], 0, 'Il est suivi de la reprise de la guerre sous Charles V.'],
            ['Quel connétable de Charles V reprend une grande partie des terres perdues ?', ['Du Guesclin', 'Dunois', 'Bayard', 'La Hire'], 0, 'Bertrand du Guesclin mène une guerre d’usure.'],
            ['Quelle défaite de 1415 est subie face à Henri V ?', ['Azincourt', 'Crécy', 'Formigny', 'Orléans'], 0, 'Henri V l’emporte sur une armée française désorganisée.'],
            ['Que prévoit le traité de Troyes en 1420 ?', ['Henri V devient héritier de Charles VI', 'Charles VII est sacré', 'La Guyenne devient indépendante', 'La paix perpétuelle sans conditions'], 0, 'Le dauphin Charles est écarté de la succession.'],
            ['Quel épisode marque la première grande victoire de Jeanne d’Arc en 1429 ?', ['La délivrance d’Orléans', 'La prise de Calais', 'Castillon', 'Le traité d’Arras'], 0, 'Elle est suivie du sacre de Charles VII à Reims.'],
            ['Quel traité de 1435 détache le duc de Bourgogne du camp anglais ?', ['Arras', 'Brétigny', 'Troyes', 'Vervins'], 0, 'Philippe le Bon se réconcilie avec Charles VII.'],
            ['Quelle institution Charles VII crée-t-il en 1445 ?', ['Les compagnies d’ordonnance', 'La Sorbonne', 'Les États généraux', 'Le Parlement'], 0, 'Elles forment le noyau d’une armée permanente.'],
            ['Pourquoi les minutes du procès de condamnation de Jeanne d’Arc demandent-elles une lecture critique ?', ['Elles ont été écrites par ses juges, dans un contexte politique', 'Elles sont un faux du XIXe siècle', 'Elles ont été rédigées par Jeanne elle-même', 'Elles sont en anglais seulement'], 0, 'Le tribunal est présidé par Pierre Cauchon, partisan des Anglais ; il faut les confronter au procès de réhabilitation.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Cultures et savoirs : les universités',
          axe: 'Histoire médiévale — 3e année',
          lecon: {
            titre: 'Naissance et vie des universités médiévales (XIIe-XVe siècles)',
            cours: `Les **universités** sont une création du Moyen Âge occidental. Le mot latin *universitas* désigne une corporation de maîtres et d’étudiants, qui défend ses privilèges face aux pouvoirs (évêque, roi, ville). **Jacques Le Goff** (*Les intellectuels au Moyen Âge*, 1957) a montré que ces milieux forment une catégorie nouvelle : des hommes qui vivent de leur savoir, dans les villes.

## Des écoles aux universités
Aux XIe-XIIe siècles, les **écoles cathédrales** et les écoles urbaines se développent : à Paris, Abélard attire les étudiants. Au tournant du XIIIe siècle, les maîtres s’organisent en corporations :
- **Bologne** (fin du XIIe siècle) : droit, à l’initiative des étudiants, qui engagent les maîtres ;
- **Paris** : arts et théologie, corporation de maîtres, privilège de Philippe Auguste (1200), statuts de Robert de Courçon (1215) ;
- **Oxford** (vers 1200), **Cambridge** (1209), **Montpellier** (médecine), puis Salamanque, Padoue, Toulouse (1229).
Les universités sont ensuite fondées par des papes, des rois et des princes : Prague (1348), Cracovie (1364), Vienne (1365), Heidelberg (1386).

## Organisation
| Élément | Description |
| **Facultés** | Arts (préparatoire), droit (civil et canon), médecine, théologie |
| **Nations** | Regroupements d’étudiants et maîtres par origine (à Paris : France, Picardie, Normandie, Angleterre-Allemagne) |
| **Grades** | Bachelier, licencié (autorisation d’enseigner, licentia docendi), maître ou docteur |
| **Collèges** | Maisons fondées pour loger des étudiants pauvres : Sorbonne (vers 1257, Robert de Sorbon) |

Les étudiants sont des **clercs** et jouissent du privilège ecclésiastique (juridiction de l’Église). Les maîtres obtiennent le droit de grève et de dissolution (« cessatio »). La bulle **Parens scientiarum** (1231) de Grégoire IX, souvent appelée « grande charte » de l’Université de Paris, reconnaît son autonomie face à l’évêque.

## L’enseignement
- La **lectio** : lecture commentée d’un texte de référence (Aristote, Bible, Sentences de Pierre Lombard, Digeste).
- La **disputatio** : débat contradictoire sur une question, qui structure la **scolastique**. Les **quodlibets** sont des disputes ouvertes sur toute question.
- La **Somme** : synthèse systématique, forme d’exposition par questions, objections et réponses.

## Savoirs et controverses
Dès le XIIe siècle, les traductions de l’arabe et du grec (Tolède, Sicile) rendent accessibles **Aristote**, Avicenne, Averroès. Les maîtres tentent de concilier foi et raison : **Albert le Grand** et **Thomas d’Aquin** (*Somme théologique*, vers 1265-1274). Des tensions existent : en 1270 et 1277, l’évêque de Paris **Étienne Tempier** condamne des propositions d’inspiration aristotélicienne. Les ordres mendiants (dominicains, franciscains) entrent dans l’université et provoquent une querelle avec les séculiers dans les années 1250.

## Un monde étudiant
La vie étudiante est faite de pauvreté, de violence (rixes avec la ville, comme en 1229 à Paris) et de mobilité. Beaucoup n’obtiennent pas de grade. Les diplômés alimentent l’Église, les cours princières et l’administration royale, ce qui prépare l’essor d’un personnel de juristes qui servira l’État.

> L’université est une corporation autonome qui produit des clercs et des experts pour l’Église et les États.

!> L’erreur classique : voir le Moyen Âge comme un temps d’obscurantisme sans pensée. L’université est un lieu de débat intense, même dans un cadre religieux.

## Cas pratique
*Document.* La bulle **Parens scientiarum** (13 avril 1231), adressée par Grégoire IX aux maîtres et étudiants de Paris, met fin aux troubles qui avaient suivi la grève de 1229-1231. Elle reconnaît leur droit de se donner des statuts, de suspendre les cours et fixe les règles d’obtention de la licence.

*Analyse.* L’acte est pontifical : il montre le rôle du pape comme protecteur de l’université contre l’évêque et le roi. Il consacre l’autonomie corporative. Le texte est rédigé en latin juridique, avec des formules d’autorité.

*Conclusion.* La bulle est un jalon essentiel de l’histoire institutionnelle : elle transforme une corporation de fait en institution reconnue. Elle ne dit rien de la vie quotidienne, que d’autres sources (statuts, comptes de collèges, chroniques) éclairent.`,
          },
          questions: [
            ['Que désigne au départ le mot universitas ?', ['Une corporation de maîtres et d’étudiants', 'Un bâtiment', 'Un diplôme', 'Une bibliothèque'], 0, 'L’université est d’abord une communauté organisée en corporation.'],
            ['Quelle université médiévale est née autour de l’étude du droit ?', ['Bologne', 'Oxford', 'Paris', 'Montpellier'], 0, 'Bologne est la première grande université de droit.'],
            ['Quelle ville est réputée pour la médecine à l’époque médiévale ?', ['Montpellier', 'Toulouse', 'Heidelberg', 'Prague'], 0, 'Montpellier est un centre majeur d’enseignement médical.'],
            ['Quelle faculté est préparatoire aux autres ?', ['Les arts', 'La théologie', 'La médecine', 'Le droit canon'], 0, 'On y étudie les arts libéraux avant d’accéder aux facultés supérieures.'],
            ['Que désigne la lectio ?', ['La lecture commentée d’un texte de référence', 'Un examen oral', 'Une fête', 'Un impôt'], 0, 'Le maître lit et commente.'],
            ['Que désigne la disputatio ?', ['Un débat contradictoire sur une question', 'Une procession', 'Une prière', 'Un récital'], 0, 'Elle structure la méthode scolastique.'],
            ['Quel auteur de la Somme théologique tente de concilier foi et raison ?', ['Thomas d’Aquin', 'Abélard', 'Bernard de Clairvaux', 'Guillaume d’Ockham'], 0, 'Il intègre la pensée d’Aristote à la théologie chrétienne.'],
            ['Quel philosophe grec voit ses œuvres redécouvertes grâce aux traductions du XIIe siècle ?', ['Aristote', 'Platon seulement', 'Épicure', 'Plotin seulement'], 0, 'Les textes d’Aristote, avec leurs commentaires arabes, bouleversent l’enseignement.'],
            ['Quelle bulle de 1231 est surnommée la grande charte de l’Université de Paris ?', ['Parens scientiarum', 'Unam sanctam', 'Clericis laicos', 'Ad extirpanda'], 0, 'Elle est promulguée par Grégoire IX.'],
            ['Qui fonde vers 1257 le collège de la Sorbonne ?', ['Robert de Sorbon', 'Robert de Courçon', 'Saint Louis', 'Philippe Auguste'], 0, 'C’est d’abord un collège pour étudiants pauvres en théologie.'],
            ['Quel évêque de Paris condamne en 1277 des propositions aristotéliciennes ?', ['Étienne Tempier', 'Guillaume de Champeaux', 'Maurice de Sully', 'Pierre Cauchon'], 0, 'Ces condamnations manifestent les tensions entre théologie et philosophie.'],
            ['Pourquoi la bulle Parens scientiarum est-elle importante ?', ['Elle reconnaît l’autonomie de l’université face à l’évêque', 'Elle fonde Oxford', 'Elle interdit l’étude d’Aristote pour toujours', 'Elle crée l’Inquisition'], 0, 'Elle consacre le droit des maîtres à se donner des statuts et à suspendre les cours.'],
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
