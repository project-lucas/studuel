// HISTOIRE MÉDIÉVALE — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-medievale`, classe « L2 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-medievale',
  nom: 'Histoire médiévale',

  titreMigration: 'HISTOIRE MÉDIÉVALE L2 HISTOIRE — VILLES ET COMMERCE, ÉTAT ROYAL, CROISADES, CHARTES ET CHRONIQUES (4 chapitres)',

  motif: `Contenu de la matière hist-medievale de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Quatre chapitres : l’essor des villes et du commerce ; la construction de l’État royal en France ;
les croisades ; les sources médiévales, chartes et chroniques. Chaque chapitre :
une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’essor des villes et du commerce',
          axe: 'Histoire médiévale — 2e année',
          lecon: {
            titre: 'Croissance, villes et échanges en Occident (XIe-XIIIe siècle)',
            cours: `Du XIe au XIIIe siècle, l’Occident connaît une longue croissance : hausse de la population, extension des terres cultivées, renaissance des villes, intensification des échanges. Elle se brise au XIVe siècle avec la Grande Famine (1315-1317) puis la Peste noire (1347-1353).

## Les moteurs de la croissance
- **Agricole** : charrue à versoir, collier d’épaule pour l’attelage du cheval, assolement triennal, développement des moulins à eau puis à vent. Les **défrichements** gagnent forêts et marais, souvent sous l’impulsion des seigneurs et des abbayes cisterciennes.
- **Démographique** : la population de l’Occident augmente nettement jusque vers 1300, sans que l’on puisse donner de chiffres précis pour l’ensemble.
- **Politique** : la paix relative des Églises et des princes (paix de Dieu) permet la circulation.

## Les foyers urbains
Deux grands foyers dominent :
| Région | Villes | Spécialités |
| Italie du Nord | Venise, Gênes, Pise, Florence, Milan | Commerce maritime avec l’Orient, banque, draperie |
| Flandre et Nord | Bruges, Gand, Ypres, Arras | Draperie de laine, commerce de la mer du Nord |

Ailleurs, des villes plus modestes sont des marchés régionaux. Les **villes neuves** et les **bastides** du Sud-Ouest (Monpazier, 1284) sont fondées par des seigneurs ou le roi, avec des franchises pour attirer les habitants.

## Les foires et les routes
Les **foires de Champagne** (Troyes, Provins, Lagny, Bar-sur-Aube) sont, aux XIIe et XIIIe siècles, un grand lieu d’échange entre marchands du Nord et du Sud, sous la protection des comtes. Leur déclin au XIVe siècle s’explique par l’essor des routes maritimes directes entre l’Italie et la Flandre, par la montée de la fiscalité royale et par la guerre. Au Nord, la **Hanse**, réseau de villes marchandes autour de Lübeck, domine la Baltique aux XIIIe-XIVe siècles.

## Les instruments du commerce
La **lettre de change** permet de transférer de l’argent sans le transporter. Des monnaies d’or réapparaissent : florin de Florence (1252), ducat de Venise (1284). Le roi de France frappe le **gros tournois** en 1266. Des sociétés marchandes et des banquiers italiens financent le commerce et les princes.

## Les villes et le pouvoir : communes et franchises
Les bourgeois obtiennent des libertés :
- **communes jurées**, fondées sur un serment d’entraide entre habitants (Laon : commune de 1128, confirmée par Louis VI après des troubles) ;
- **chartes de franchises**, concédées par un seigneur, qui limitent ses droits : celle de **Lorris** (1155, Louis VII) sert de modèle à de nombreuses villes ;
- **consulats** dans le Midi, **échevinages** dans le Nord.

Un conseil de notables gouverne la ville, souvent dominé par les familles de riches marchands (le patriciat). Ces conflits sociaux opposent aussi le « popolo » (en Italie) ou les métiers aux élites.

## Les villes et la culture
Les villes sont aussi des lieux de savoir : **universités** (Bologne, Paris, Oxford, XIIe-XIIIe siècles) et **ordres mendiants** (franciscains, dominicains, vers 1210-1220), qui s’installent en ville pour prêcher à une population nombreuse. Les cathédrales gothiques, chantiers d’une durée de plusieurs générations, en sont l’emblème.

## Débat historiographique
**Henri Pirenne** (*Les villes du Moyen Âge*, 1925 ; *Mahomet et Charlemagne*, 1937) fait du commerce le moteur de la renaissance urbaine : la ville naît d’abord du marchand. Cette thèse est nuancée : les villes naissent aussi de pôles religieux, administratifs et ruraux, et les marchands n’agissent pas seuls. Le rôle du seigneur, de l’évêque et de la campagne est désormais pleinement reconnu.

> La croissance médiévale est d’abord rurale ; la ville en est la vitrine, mais pas la seule cause.

!> L’erreur classique : opposer des villes « libres » à des campagnes « serves ». Les villes restent presque toujours soumises à un seigneur ou au roi, avec des libertés limitées.

## Cas pratique
*Document.* Une charte de franchises du type de celle de **Lorris** (1155) fixe les droits dus au seigneur, limite certaines exigences arbitraires, garantit la sécurité des habitants et des échanges.

*Analyse.* La charte est un acte écrit émis par une autorité qui concède des droits. Elle ne révèle pas une conquête de liberté à elle seule : le seigneur y trouve aussi un intérêt (attirer des habitants, des revenus réguliers). Elle fixe des franchises, non une indépendance politique.

*Conclusion.* Elle illustre le compromis entre les habitants et le pouvoir seigneurial : un système de droits écrits, plus qu’une révolution urbaine.`,
          },
          questions: [
            ['Quelle innovation agricole permet d’atteler efficacement le cheval aux XIe-XIIe siècles ?', ['Le collier d’épaule', 'La herse à disques', 'Le tracteur', 'Le semoir mécanique'], 0, 'Le collier d’épaule, avec la charrue à versoir, améliore la traction et les rendements.'],
            ['Quelles villes de Champagne accueillent les grandes foires ?', ['Troyes et Provins', 'Lille et Gand', 'Lyon et Marseille', 'Bordeaux et Toulouse'], 0, 'Troyes, Provins, Lagny et Bar-sur-Aube forment le cycle des foires.'],
            ['Qu’est-ce que la Hanse ?', ['Un réseau de villes marchandes autour de la Baltique et de la mer du Nord', 'Une dynastie royale', 'Un ordre mendiant', 'Une monnaie d’or'], 0, 'Autour de Lübeck, la Hanse domine le commerce du Nord.'],
            ['Quel instrument permet de transférer de l’argent sans le transporter ?', ['La lettre de change', 'Le denier', 'Le florin', 'Le gros tournois'], 0, 'Elle facilite les paiements à distance.'],
            ['Quelle monnaie d’or est frappée à Florence à partir de 1252 ?', ['Le florin', 'Le ducat', 'Le denier', 'Le sou'], 0, 'Le florin devient une monnaie de référence.'],
            ['Quel roi accorde la charte de Lorris en 1155 ?', ['Louis VII', 'Philippe Auguste', 'Louis IX', 'Philippe IV'], 0, 'Louis VII concède les franchises de Lorris, modèle de nombreuses chartes.'],
            ['Que désigne une commune jurée ?', ['Une association d’habitants unis par serment', 'Une abbaye', 'Un impôt royal', 'Un fief'], 0, 'Le serment lie les membres, qui obtiennent des libertés.'],
            ['Quelle région italienne domine le commerce avec l’Orient ?', ['Venise et Gênes', 'La Sicile seulement', 'Le Piémont', 'Les Pouilles'], 0, 'Venise et Gênes sont les grandes puissances maritimes.'],
            ['Quelle crise du début du XIVe siècle interrompt la croissance ?', ['La Grande Famine de 1315-1317', 'La Révolution française', 'La guerre de Trente Ans', 'La Réforme'], 0, 'Elle précède la Peste noire, qui frappe l’Occident à partir de 1347.'],
            ['Quels ordres s’installent en ville pour prêcher à partir de 1210-1220 ?', ['Les ordres mendiants', 'Les chevaliers teutoniques', 'Les cisterciens', 'Les templiers'], 0, 'Franciscains et dominicains choisissent la ville pour leur apostolat.'],
            ['Que soutient Henri Pirenne sur l’origine des villes ?', ['Elles naissent du commerce et des marchands', 'Elles naissent de la Révolution', 'Elles sont d’origine seulement romaine', 'Elles n’existent pas avant 1500'], 0, 'Sa thèse est aujourd’hui nuancée par le rôle de l’Église, du seigneur et de la campagne.'],
            ['Pourquoi une charte de franchises ne prouve-t-elle pas, seule, l’indépendance d’une ville ?', ['Elle est concédée par un seigneur qui y trouve aussi un intérêt et garde son autorité', 'Elle est écrite en latin', 'Elle est toujours fausse', 'Elle ne concerne que le Nord'], 0, 'Elle fixe des droits dans le cadre du pouvoir seigneurial, sans rompre avec lui.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La construction de l’État royal en France',
          axe: 'Histoire médiévale — 2e année',
          lecon: {
            titre: 'Des Capétiens à Charles VII : le roi, l’impôt et l’administration',
            cours: `En 987, **Hugues Capet** est élu roi des Francs. Les premiers Capétiens ne contrôlent directement que le **domaine royal**, autour de Paris et d’Orléans, mais ils héritent d’un prestige sacré (le sacre de Reims) et d’une légitimité féodale : le roi est le suzerain de tous les grands seigneurs. Du XIIe au XVe siècle, la monarchie accroît son territoire, ses agents, ses revenus : c’est la **genèse de l’État**, thème classique, mais débattu.

## Le temps de l’accumulation (Xe-XIIe siècle)
Le roi est d’abord un seigneur parmi les autres, mais un seigneur sacré. La dynastie profite de la succession héréditaire continue, de l’alliance avec l’Église (Suger, abbé de Saint-Denis, conseiller de Louis VI et Louis VII) et de l’affaiblissement des grandes principautés. Le mariage d’Aliénor d’Aquitaine avec Henri Plantagenêt (1152) crée toutefois un grand ensemble anglo-angevin qui menace le roi.

## Philippe Auguste (1180-1223)
- **Conquête** : en 1204, il reprend la Normandie à Jean sans Terre, puis l’Anjou, le Maine, la Touraine et une partie du Poitou.
- **Bouvines (1214)** : victoire sur la coalition formée par Jean sans Terre, l’empereur Otton IV et le comte de Flandre. Elle consolide le prestige royal.
- **Administration** : il installe des **baillis** (au Nord) et des **sénéchaux** (au Sud), agents du roi chargés de la justice, des finances et de l’armée, rémunérés et révocables. Les **prévôts** gèrent les petites circonscriptions. Il fixe l’archive royale à Paris et fait construire le Louvre et l’enceinte de Paris.

## Louis IX (1226-1270)
Louis IX, futur saint (canonisé en 1297), unifie la monnaie royale, développe l’**appel au roi** et la justice du Parlement, envoie des **enquêteurs** (1247) contrôler les officiers. Il rend la justice royale plus accessible, tout en incarnant la monarchie chrétienne. Il part en croisade deux fois et meurt à Tunis en 1270.

## Philippe IV le Bel (1285-1314)
| Domaine | Action |
| Conseil | Juristes (**légistes**) comme Guillaume de Nogaret et Pierre Flote |
| Papauté | Conflit avec Boniface VIII ; attentat d’**Anagni** (1303) |
| Finance | Mutations monétaires, taxation du clergé, arrestation des Templiers (1307) |
| Opinion | Premiers **états généraux** en 1302 |
| Guerre | Revers de **Courtrai** (1302) contre les milices flamandes |

La monarchie défend la souveraineté du roi face au pape et à l’empereur : « le roi est empereur en son royaume », formule des juristes.

## La guerre de Cent Ans et la fiscalité (1337-1453)
La guerre contraint la monarchie à lever des impôts. Après le désastre de **Poitiers (1356)**, où Jean II est capturé, les états généraux de 1357, menés par **Étienne Marcel**, réclament un contrôle ; Charles V restaure l’autorité et fixe des impôts durables (fouage, aides, gabelle). Sous **Charles VII**, la monarchie obtient la **taille permanente** et crée en 1445 les **compagnies d’ordonnance**, début d’une armée permanente. La Pragmatique Sanction de Bourges (1438) affirme l’autonomie de l’Église gallicane. La victoire de **Castillon** (1453) clôt la guerre.

## Débats historiographiques
Les ouvrages de **Joseph Strayer** (*Les origines médiévales de l’État moderne*) et de **Bernard Guenée** (*L’Occident aux XIVe et XVe siècles : les États*) ont posé la question de l’État médiéval. Les historiens discutent le terme : l’« État » s’impose-t-il dès Philippe le Bel ou seulement plus tard ? Certains préfèrent parler de « monarchie féodale » ou de « genèse », pour ne pas projeter une organisation moderne.

> L’État royal se construit par la guerre, l’impôt et le droit, mais lentement et avec des résistances.

!> L’erreur classique : croire que la France est un État unifié dès Philippe Auguste. Les grandes principautés (Bretagne, Bourgogne, Aquitaine) conservent une large autonomie jusqu’au XVe siècle.

## Cas pratique
*Document.* Le chapelain de Philippe Auguste, **Guillaume le Breton**, raconte Bouvines dans la *Philippide* et dans sa chronique des gestes du roi.

*Analyse.* L’auteur est au service du roi : le texte est un éloge, qui présente le roi comme protégé de Dieu et héros de la victoire. Il est utile pour la mémoire royale et le récit des événements, mais incomplet et partial. Il faut le croiser avec d’autres chroniques et des sources diplomatiques.

*Conclusion.* Bouvines est un jalon de la construction monarchique, mais son récit participe lui-même de cette construction : il fabrique le prestige du roi.`,
          },
          questions: [
            ['En quelle année Hugues Capet est-il élu roi ?', ['987', '843', '1066', '1214'], 0, 'Son élection en 987 ouvre la dynastie capétienne.'],
            ['Quelle conquête de Philippe Auguste en 1204 est décisive ?', ['La Normandie', 'La Provence', 'La Bretagne', 'La Bourgogne'], 0, 'Il reprend la Normandie à Jean sans Terre.'],
            ['Quelle bataille de 1214 consolide le prestige de Philippe Auguste ?', ['Bouvines', 'Poitiers', 'Castillon', 'Courtrai'], 0, 'Il bat la coalition d’Otton IV, de Jean sans Terre et du comte de Flandre.'],
            ['Quels agents du roi administrent le Nord du royaume sous Philippe Auguste ?', ['Les baillis', 'Les consuls', 'Les chevaliers', 'Les échevins'], 0, 'Les baillis, au Nord, et les sénéchaux, au Sud, représentent le roi.'],
            ['Quand Louis IX est-il canonisé ?', ['1297', '1270', '1226', '1328'], 0, 'Il meurt à Tunis en 1270 et est canonisé en 1297.'],
            ['Quel événement oppose Philippe le Bel à Boniface VIII en 1303 ?', ['L’attentat d’Anagni', 'Le sacre de Reims', 'La bataille de Bouvines', 'L’appel de Clermont'], 0, 'Nogaret conduit l’action contre le pape à Anagni.'],
            ['Quelle assemblée est réunie pour la première fois en 1302 ?', ['Les états généraux', 'Le Parlement de Paris', 'Le concile de Latran', 'La Diète'], 0, 'Philippe le Bel y cherche l’appui de l’opinion contre le pape.'],
            ['Quelle défaite de 1356 voit la capture du roi Jean II ?', ['Poitiers', 'Crécy', 'Azincourt', 'Castillon'], 0, 'La captivité du roi ouvre une crise politique et fiscale.'],
            ['Qui dirige les états généraux de 1357 à Paris ?', ['Étienne Marcel', 'Guillaume de Nogaret', 'Suger', 'Jacques Cœur'], 0, 'Le prévôt des marchands réclame un contrôle sur l’impôt.'],
            ['Que crée Charles VII en 1445 ?', ['Les compagnies d’ordonnance, armée permanente', 'Les états généraux', 'La gabelle', 'Le Parlement'], 0, 'Elles préparent une armée royale permanente.'],
            ['Quelle bataille de 1453 met fin à la guerre de Cent Ans ?', ['Castillon', 'Bouvines', 'Poitiers', 'Courtrai'], 0, 'À Castillon, l’artillerie royale écrase les Anglais.'],
            ['Pourquoi Guillaume le Breton ne suffit-il pas pour étudier Bouvines ?', ['Il est chapelain du roi et écrit un éloge', 'Il écrit en arabe', 'Il n’a jamais connu Philippe Auguste', 'Il écrit au XVIIe siècle'], 0, 'Son récit est partial : il faut le croiser avec d’autres sources.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les croisades',
          axe: 'Histoire médiévale — 2e année',
          lecon: {
            titre: 'Guerres saintes, États latins et mémoire des croisades (1095-1291)',
            cours: `Le mot **croisade** apparaît plus tard que les faits : les contemporains parlent de « voyage » ou de « pèlerinage armé ». Il désigne une expédition militaire proclamée par le pape, assortie d’une **indulgence** et d’un vœu, dont l’objectif est Jérusalem ou la défense des États chrétiens d’Orient. Les croisades durent environ deux siècles et sont encore l’objet de débats vifs sur leurs causes et leur mémoire.

## L’appel de Clermont et la première croisade (1095-1099)
En novembre **1095**, au concile de Clermont, le pape **Urbain II** appelle les chevaliers d’Occident à secourir les chrétiens d’Orient et à délivrer Jérusalem. La demande vient aussi de l’empereur byzantin Alexis Ier Comnène, qui souhaite des troupes face aux Turcs seldjoukides. Les armées (princes, chevaliers, mais aussi foules populaires) gagnent l’Orient, prennent **Nicée** et **Antioche**, puis **Jérusalem** le 15 juillet **1099**, avec un massacre de la population. Ils fondent des **États latins** : comté d’Édesse, principauté d’Antioche, comté de Tripoli et royaume de Jérusalem.

## Les croisades suivantes
| Croisade | Dates | Repères |
| Deuxième | 1147-1149 | Après la chute d’Édesse (1144) ; prêchée par Bernard de Clairvaux ; échec devant Damas |
| Troisième | 1189-1192 | Après **Hattin** (1187) et la reprise de Jérusalem par **Saladin** ; Frédéric Barberousse meurt en route, Philippe Auguste et Richard Cœur de Lion ; paix de 1192 laissant la côte aux chrétiens |
| Quatrième | 1202-1204 | Détournée vers **Constantinople**, prise en 1204 ; empire latin |
| Sixième | 1228-1229 | Frédéric II obtient Jérusalem par traité avec le sultan d’Égypte |
| Septième | 1248-1250 | Louis IX en Égypte, vaincu à **Mansourah**, prisonnier puis libéré contre rançon |
| Huitième | 1270 | Louis IX meurt devant Tunis |

La chute de **Saint-Jean-d’Acre** en **1291** marque la fin de la présence latine continentale en Terre sainte.

## Les ordres militaires
Les **Templiers** (fondés vers 1119-1120) et les **Hospitaliers** unissent vie religieuse et combat. Ils tiennent des forteresses et acquièrent de vastes richesses en Occident. Les Templiers sont supprimés par le pape en 1312, à la suite du procès conduit par Philippe le Bel.

## D’autres croisades
Le mot s’applique aussi à des expéditions en Occident : la **Reconquista** en Espagne, les croisades baltes, et la **croisade des Albigeois** (1209) contre les cathares du Languedoc, qui permet au roi de France d’étendre son influence dans le Midi.

## Mobiles et interprétations
Les historiens discutent des motivations : **foi** et désir de pénitence (l’indulgence), esprit chevaleresque, quête de terres et de richesses, pression démographique. Les interprétations anciennes ont parfois vu dans les croisades un premier colonialisme ou un moyen d’évacuer les cadets de la noblesse ; les travaux récents (**Jonathan Riley-Smith**, **Jean Flori** pour la France) insistent sur la motivation religieuse sans nier les autres. Dans le monde musulman, l’idée de **jihad** contre les Francs se renforce au XIIe siècle, avec Zengi, Nur al-Din puis Saladin.

> La croisade est une guerre sainte pénitentielle, décidée par l’autorité du pape et vécue par les participants comme un acte de piété.

!> L’erreur classique : réduire les croisades à une guerre de religion « chrétiens contre musulmans ». Des alliances croisent les camps, et la quatrième croisade s’en prend à une cité chrétienne.

## Cas pratique
*Document.* Le discours de **Clermont** (1095) n’est connu que par plusieurs relations écrites après la prise de Jérusalem : Foucher de Chartres, Robert le Moine, Baudri de Bourgueil, Guibert de Nogent.

*Analyse.* Aucun texte n’est un procès-verbal du discours : chaque chroniqueur écrit après l’événement, en connaissant le succès de 1099, et reconstruit un discours selon sa sensibilité. Les versions diffèrent sur l’insistance sur Jérusalem ou sur l’aide aux chrétiens d’Orient.

*Conclusion.* On ne peut pas citer le discours d’Urbain II comme un texte authentique : il faut l’étudier à travers la mémoire de ceux qui l’ont rapporté.`,
          },
          questions: [
            ['Qui lance l’appel de Clermont en 1095 ?', ['Urbain II', 'Grégoire VII', 'Innocent III', 'Boniface VIII'], 0, 'Le pape Urbain II appelle à secourir les chrétiens d’Orient.'],
            ['Quand les croisés prennent-ils Jérusalem ?', ['1099', '1187', '1204', '1291'], 0, 'La première croisade s’achève par la prise de la ville le 15 juillet 1099.'],
            ['Quel est l’un des quatre États latins fondés après la première croisade ?', ['Le comté d’Édesse', 'L’empire de Nicée', 'Le califat de Cordoue', 'Le duché de Bretagne'], 0, 'Édesse, Antioche, Tripoli et Jérusalem forment les États latins.'],
            ['Quelle bataille de 1187 voit la défaite des croisés face à Saladin ?', ['Hattin', 'Mansourah', 'Poitiers', 'Bouvines'], 0, 'Hattin ouvre la reprise de Jérusalem par Saladin.'],
            ['Quelle ville la quatrième croisade prend-elle en 1204 ?', ['Constantinople', 'Jérusalem', 'Damas', 'Tunis'], 0, 'Elle est détournée vers la capitale byzantine, une cité chrétienne.'],
            ['Quel souverain obtient Jérusalem par traité, sans bataille, en 1229 ?', ['Frédéric II', 'Louis IX', 'Richard Cœur de Lion', 'Frédéric Barberousse'], 0, 'Il négocie avec le sultan d’Égypte.'],
            ['Où Louis IX est-il vaincu lors de la septième croisade ?', ['À Mansourah', 'À Hattin', 'À Acre', 'À Antioche'], 0, 'Il est vaincu et capturé en Égypte en 1250.'],
            ['Où meurt Louis IX en 1270 ?', ['Devant Tunis', 'À Jérusalem', 'À Paris', 'À Constantinople'], 0, 'Il meurt au cours de la huitième croisade.'],
            ['Quelle chute de 1291 marque la fin des États latins continentaux ?', ['Celle de Saint-Jean-d’Acre', 'Celle de Jérusalem', 'Celle d’Édesse', 'Celle de Constantinople'], 0, 'Acre est prise par les Mamelouks.'],
            ['Quels ordres combinent vie religieuse et combat ?', ['Les Templiers et les Hospitaliers', 'Les franciscains', 'Les cisterciens', 'Les bénédictins'], 0, 'Les ordres militaires défendent les États latins.'],
            ['Quelle expédition de 1209 vise des hérétiques du Languedoc ?', ['La croisade des Albigeois', 'La croisade des enfants', 'La première croisade', 'La croisade de Nicopolis'], 0, 'Elle vise les cathares et profite au roi de France.'],
            ['Pourquoi le discours de Clermont est-il difficile à citer ?', ['Il n’en reste que des reconstructions écrites après 1099', 'Il est écrit en arabe', 'Il a été gravé sur pierre', 'Il est contemporain d’Alexandre'], 0, 'Chaque récit dépend de la sensibilité de son auteur et du succès de la croisade.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les sources médiévales : chartes et chroniques',
          axe: 'Histoire médiévale — 2e année',
          lecon: {
            titre: 'Lire un acte, lire un récit : critique des sources du Moyen Âge',
            cours: `L’historien du Moyen Âge dispose de sources **écrites en latin pour l’essentiel**, produites en grande partie par l’Église et les pouvoirs. Elles sont inégalement réparties : abondantes pour les puissants, rares pour les humbles. Deux grandes familles dominent : les **actes de la pratique** (chartes, registres, comptes) et les **récits** (chroniques, annales, vies de saints).

## La charte
La **charte** est un acte écrit à valeur juridique : donation, vente, privilège, accord, franchise. Son étude relève de la **diplomatique**, science fondée par le bénédictin **Jean Mabillon** (*De re diplomatica*, 1681), qui établit des critères pour distinguer vrai et faux.

Une charte royale ou épiscopale suit un formulaire :
| Partie | Contenu |
| Protocole | Invocation, suscription (nom de l’auteur), adresse |
| Texte | Notification, exposé des motifs, dispositif (la décision), clauses finales |
| Eschatocole | Date, signes de validation, souscriptions, **sceau** |

Une charte est le plus souvent conservée par le **bénéficiaire**, qui y trouve une preuve de son droit : une abbaye garde les actes de ses donations. Beaucoup sont recopiées dans des **cartulaires**, recueils de copies : l’original est parfois perdu, et la copie peut être retouchée.

## Faux et falsifications
Les faux sont nombreux : on fabrique ou on retouche des actes pour défendre des droits. Le plus célèbre est la **Donation de Constantin**, démontrée fausse au XVe siècle par **Lorenzo Valla** (1440). Un faux reste une source : il renseigne sur les revendications de son époque et de ses auteurs, même s’il ment sur le passé qu’il invoque.

## Les récits
- **Annales** : récit année par année, souvent bref, tenu dans les monastères ;
- **Chroniques** : récit continu, parfois remontant à la Création ;
- **Gestes** : récits des faits d’un personnage ou d’une dynastie ;
- **Hagiographie** : vies de saints, qui visent l’édification et obéissent à des modèles.

Exemples : les **Grandes Chroniques de France**, rédigées à Saint-Denis à partir du XIIIe siècle, expriment le point de vue de la monarchie ; **Joinville** (*Vie de saint Louis*, vers 1309) livre un témoignage d’un proche du roi ; **Froissart** (XIVe siècle) raconte la guerre de Cent Ans selon le goût de la chevalerie.

## Autres sources
Les **polyptyques** (recensement des terres d’un domaine, comme celui de Saint-Germain-des-Prés au IXe siècle), les **terriers**, les **comptes** des princes et des villes, les **registres notariaux** italiens à partir du XIIIe siècle et le **Domesday Book** (1086), enquête ordonnée par Guillaume le Conquérant, offrent des données économiques et sociales. S’y ajoutent l’archéologie, les sources iconographiques, les sceaux.

## Critiquer une source
Questions de méthode :
1. **Qui** écrit, pour qui, dans quelle institution ?
2. **Quand** par rapport aux faits ?
3. **Quel usage** : preuve, mémoire, édification, propagande ?
4. **Comment** le document est-il parvenu jusqu’à nous (original, copie, cartulaire) ?
5. **Que taisent** les sources ?

> Une source médiévale est un objet fabriqué pour un usage : elle ne reflète jamais la réalité de manière neutre.

!> L’erreur classique : lire une chronique comme un compte rendu objectif. Le chroniqueur est souvent un clerc ou un officier du pouvoir qu’il décrit.

## Cas pratique
*Document.* Une charte de donation à une abbaye au XIIe siècle, connue par une copie dans le cartulaire de l’abbaye.

*Analyse.* L’acte a été conservé par le bénéficiaire, ce qui peut en faire un faux, une copie améliorée ou un acte authentique : il faut examiner la langue, les formules, la cohérence des dates et des témoins avec d’autres actes. Il renseigne sur la pratique du don, la pénitence et les réseaux sociaux (donateur, témoins), mais pas sur ceux qui n’ont pas donné.

*Conclusion.* La charte est une source de première main sur les droits et les relations, à condition d’établir son authenticité et de tenir compte de qui l’a conservée et pourquoi.`,
          },
          questions: [
            ['Qu’est-ce qu’une charte ?', ['Un acte écrit à valeur juridique', 'Une chronique de bataille', 'Une vie de saint', 'Un poème'], 0, 'Elle consigne un droit : donation, vente, privilège.'],
            ['Quelle science étudie les actes ?', ['La diplomatique', 'La numismatique', 'La dendrochronologie', 'La sigillographie seulement'], 0, 'La diplomatique est l’étude critique des actes.'],
            ['Qui fonde la diplomatique en 1681 ?', ['Jean Mabillon', 'Lorenzo Valla', 'Froissart', 'Marc Bloch'], 0, 'Son De re diplomatica pose des critères d’authenticité.'],
            ['Qu’est-ce qu’un cartulaire ?', ['Un recueil de copies d’actes', 'Un recueil de monnaies', 'Une carte de pèlerinage', 'Un registre de naissance'], 0, 'Les abbayes y recopient leurs titres de propriété.'],
            ['Qui démontre en 1440 que la Donation de Constantin est un faux ?', ['Lorenzo Valla', 'Jean Mabillon', 'Joinville', 'Suger'], 0, 'Valla s’appuie sur l’analyse de la langue du texte.'],
            ['Quel genre raconte les faits année par année ?', ['Les annales', 'Les gestes', 'Les polyptyques', 'Les cartulaires'], 0, 'Les annales sont souvent tenues dans les monastères.'],
            ['Quelle œuvre est rédigée par un proche de Louis IX vers 1309 ?', ['La Vie de saint Louis de Joinville', 'La Philippide', 'Le Domesday Book', 'Les Annales de Saint-Bertin'], 0, 'Joinville a connu le roi : son témoignage est précieux mais personnel.'],
            ['Que fait le Domesday Book en 1086 ?', ['Il recense terres et biens en Angleterre sur ordre du roi', 'Il raconte la bataille d’Hastings', 'Il contient les lois de Louis IX', 'Il décrit les croisades'], 0, 'Guillaume le Conquérant ordonne l’enquête.'],
            ['Pourquoi un faux reste-t-il utile à l’historien ?', ['Il renseigne sur les revendications de son époque', 'Il est toujours exact', 'Il est écrit par un empereur', 'Il remplace les originaux'], 0, 'Il montre ce que l’on cherchait à prouver et pourquoi.'],
            ['Qui conserve généralement une charte de donation ?', ['Le bénéficiaire', 'Le donateur seul', 'Le roi', 'Le pape'], 0, 'Le bénéficiaire garde l’acte comme preuve de son droit.'],
            ['Que désigne l’eschatocole d’un acte ?', ['La partie finale : date, signes de validation, sceau', 'L’invocation', 'Le nom du donateur', 'Le texte de la décision'], 0, 'C’est la fin de l’acte, qui contient les éléments de validation.'],
            ['Pourquoi une chronique n’est-elle pas un récit neutre ?', ['Son auteur écrit depuis une institution, pour un public et un but', 'Elle est écrite en vers', 'Elle date du XXe siècle', 'Elle ne contient aucun fait'], 0, 'Le clerc ou l’officier présente les faits selon son point de vue.'],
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
