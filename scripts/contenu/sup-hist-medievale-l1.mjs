// HISTOIRE MÉDIÉVALE — L1 HISTOIRE (licence d’histoire, 1re année).
// Matière `hist-medievale`, classe « L1 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-medievale',
  nom: 'Histoire médiévale',

  titreMigration: 'HISTOIRE MÉDIÉVALE L1 HISTOIRE — CAROLINGIENS, FÉODALITÉ, ÉGLISE, BYZANCE ET ISLAM (4 chapitres)',

  motif: `Contenu de la matière hist-medievale de la licence d’histoire,
première année (classe « L1 histoire »).

Quatre chapitres : des royaumes barbares à l’empire carolingien ; la féodalité et la seigneurie ;
l’Église et la société médiévale ; Byzance et l’Islam. Chaque chapitre : une leçon rédigée au
niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Des royaumes barbares à l’empire carolingien',
          axe: 'Histoire médiévale — 1re année',
          lecon: {
            titre: 'De la fin de l’Empire romain d’Occident à Charlemagne',
            cours: `Le Moyen Âge s’ouvre, par convention, avec la fin de l’Empire romain d’Occident, symboliquement en **476**, quand le chef germanique **Odoacre** dépose le dernier empereur, Romulus Augustule. Cette date est un repère commode, non une rupture brutale : les transformations sont lentes et les populations romanisées demeurent.

## Les royaumes barbares
Aux Ve-VIe siècles, des peuples germaniques installés dans l’Empire fondent des **royaumes** : Wisigoths (Toulouse puis Tolède), Ostrogoths de **Théodoric** en Italie, Burgondes, Vandales en Afrique du Nord, **Francs** en Gaule. Les rois s’appuient sur l’aristocratie romaine et sur l’Église. On parle aujourd’hui de **migrations** plutôt que d’« invasions » pour souligner la diversité des mouvements, souvent négociés.

## Clovis et les Mérovingiens
**Clovis**, roi des Francs, bat les Wisigoths à **Vouillé** en **507** et unifie une grande partie de la Gaule. Son **baptême**, que la tradition place vers **496** (la date reste discutée), le rallie au christianisme catholique, ce qui lui assure l’appui des évêques. La dynastie **mérovingienne** partage le royaume entre les fils du roi à sa mort ; les rois s’affaiblissent au profit des **maires du palais**.

## L’ascension des Carolingiens
- **Charles Martel** arrête une expédition arabo-berbère près de **Poitiers** en **732** : bataille longtemps grossie par la tradition, dont l’importance réelle est débattue.
- **Pépin le Bref** devient roi des Francs en **751** avec l’appui du pape, et reçoit l’onction ; en 756, la « donation de Pépin » fonde les États pontificaux.

## Charlemagne
Roi des Francs en **768**, il conquiert le royaume des Lombards (774), soumet les Saxons au terme de guerres longues (772-804), crée des marches contre les Arabes d’Espagne et les Avars. Le jour de **Noël 800**, à Rome, le pape **Léon III** le couronne **empereur**. Ce geste lie les Francs à Rome et à l’Église ; il irrite Byzance, qui se considère comme le seul Empire romain.

## Le gouvernement de l’Empire
- Le **comte** représente le roi dans un territoire (comté).
- Les **missi dominici**, envoyés par couple (un clerc, un laïc), contrôlent les comtes.
- Les **capitulaires** sont les textes de loi, divisés en chapitres.
- L’**assemblée annuelle** des grands associe l’aristocratie aux décisions.
- La **renaissance carolingienne** : école du palais, l’érudit **Alcuin**, copie des textes antiques, nouvelle écriture claire (la **minuscule caroline**).

## Le morcellement
**Louis le Pieux** (814-840) succède à son père. Après sa mort, ses fils se disputent l’empire. Les **serments de Strasbourg** (842) sont l’un des plus anciens textes écrits en langue romane et en langue germanique. Le **traité de Verdun** (843) partage l’empire en trois : Francie occidentale (Charles le Chauve), Francie orientale (Louis le Germanique), royaume du milieu (Lothaire). Les raids des **Vikings**, des **Sarrasins** et des **Hongrois** aggravent l’affaiblissement du pouvoir central.

> Charlemagne rassemble en une génération un vaste ensemble que ses successeurs ne parviennent pas à garder uni.

!> L’erreur classique : attribuer à Charlemagne l’invention de l’école pour tous. La renaissance carolingienne concerne surtout le clergé et l’élite, pour former des cadres et corriger les textes.

## Cas pratique
*Sujet.* « Le couronnement impérial de Charlemagne en 800 : quelles significations ? »

*Analyse.* Les sources principales sont les annales franques et la biographie du souverain par Éginhard, auteur proche de la cour. Les récits divergent : le pape fait-il l’empereur, ou Charlemagne accepte-t-il l’acte ? On repère trois enjeux : pour le pape, la protection du souverain le plus puissant ; pour Charlemagne, un titre qui consacre ses conquêtes ; pour Byzance, une usurpation.

*Conclusion.* Le couronnement de 800 fonde la tradition d’un empire d’Occident lié à l’Église, mais son sens est débattu : l’historien restitue les divergences des sources.`,
          },
          questions: [
            ['Quelle date marque, par convention, la fin de l’Empire romain d’Occident ?', ['410', '476', '507', '800'], 1, 'En 476, Odoacre dépose Romulus Augustule.'],
            ['Quelle victoire de Clovis sur les Wisigoths date de 507 ?', ['Poitiers', 'Vouillé', 'Tolbiac', 'Verdun'], 1, 'La bataille de Vouillé donne à Clovis une grande partie de la Gaule du Sud-Ouest.'],
            ['Quelle dynastie précède les Carolingiens chez les Francs ?', ['Les Capétiens', 'Les Mérovingiens', 'Les Ottoniens', 'Les Lombards'], 1, 'Clovis est le plus célèbre des rois mérovingiens.'],
            ['En quelle année Pépin le Bref devient-il roi des Francs ?', ['732', '751', '768', '843'], 1, 'Il reçoit l’appui du pape et l’onction en 751.'],
            ['Quand Charlemagne est-il couronné empereur à Rome ?', ['Noël 800', 'Pâques 768', 'Noël 843', 'Noël 962'], 0, 'Le pape Léon III le couronne le jour de Noël 800.'],
            ['Quel est le rôle des missi dominici ?', ['Commander l’armée', 'Contrôler les comtes au nom de l’empereur', 'Lever l’impôt de la dîme', 'Rédiger les évangiles'], 1, 'Envoyés par deux, ils vérifient l’action des comtes.'],
            ['Que sont les capitulaires ?', ['Des écoles du palais', 'Des textes de loi divisés en chapitres', 'Des monnaies', 'Des abbayes'], 1, 'Ils rassemblent les décisions normatives du souverain.'],
            ['Quel traité de 843 partage l’empire carolingien entre trois petits-fils de Charlemagne ?', ['Le traité de Verdun', 'Le traité de Paris', 'Le traité de Worms', 'Le traité de Troyes'], 0, 'Le traité de Verdun crée trois royaumes.'],
            ['Les serments de Strasbourg (842) sont rédigés en latin classique exclusivement.', ['Vrai', 'Faux'], 1, 'Ils sont rédigés en langue romane et en langue germanique.'],
            ['Quelle expression désigne le renouveau intellectuel sous Charlemagne ?', ['La Réforme', 'La renaissance carolingienne', 'Le siècle des Lumières', 'La scolastique'], 1, 'Alcuin, l’école du palais et la minuscule caroline en sont les marques.'],
            ['Pourquoi l’historien préfère-t-il parler de migrations plutôt que d’invasions ?', ['Parce qu’il n’y a eu aucune violence', 'Parce que les mouvements sont divers et souvent négociés', 'Parce que les Romains ont gagné', 'Parce que les sources sont abondantes'], 1, 'Le mot « migrations » rend compte de la diversité des installations.'],
            ['Quelle donation de 756 est à l’origine des États pontificaux ?', ['La donation de Constantin', 'La donation de Pépin', 'La donation de Clovis', 'La donation d’Éginhard'], 1, 'Pépin remet au pape des territoires conquis sur les Lombards.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La féodalité et la seigneurie',
          axe: 'Histoire médiévale — 1re année',
          lecon: {
            titre: 'Fidélités entre guerriers, dépendances entre paysans',
            cours: `La **féodalité** et la **seigneurie** décrivent deux réalités qu’il faut distinguer. La **féodo-vassalité** organise les relations entre membres de l’aristocratie ; la **seigneurie** organise la domination sur les paysans. Le terme « féodalité » est une construction des historiens et des juristes ultérieurs, non un mot des médiévaux.

## Le contexte : la fragmentation du pouvoir
Après le morcellement de l’empire carolingien et la pression des raids vikings, sarrasins et hongrois, le pouvoir royal s’affaiblit. En 987, **Hugues Capet** devient roi de la Francie occidentale, mais son autorité directe est limitée à un domaine réduit. Des princes, puis des seigneurs locaux, exercent de fait des pouvoirs de commandement et de justice. Les historiens discutent de l’ampleur d’une **mutation féodale** autour de l’an mil, certains y voyant une rupture rapide, d’autres une évolution lente.

## Le lien vassalique
Le **vassal** s’engage envers un **seigneur** par deux gestes :
- l’**hommage** : le vassal place ses mains jointes dans celles du seigneur ;
- le **serment de fidélité** (la foi), prêté sur des reliques ou l’Évangile.

Le seigneur lui remet un **fief**, le plus souvent une terre, lors de l’**investiture**. Le vassal doit l’**aide** (surtout militaire, le service de l’ost, et financière) et le **conseil** ; le seigneur doit la **protection** et l’entretien. Un même homme peut être vassal de plusieurs seigneurs, ce qui complique les fidélités. Le fief devient héréditaire.

## Les châteaux et le ban
À partir du Xe-XIe siècle se multiplient les **châteaux** (d’abord de terre et de bois, les mottes castrales, puis de pierre). Le **châtelain** exerce le **ban** : le droit de commander, de juger et de contraindre les habitants du territoire. C’est la **seigneurie banale**.

## La seigneurie rurale
| Élément | Contenu |
| **Réserve** | Terres exploitées directement par le seigneur (corvées) |
| **Tenures** | Terres confiées aux paysans, qui paient cens et champart |
| **Corvées** | Journées de travail dues sur la réserve |
| **Banalités** | Taxes pour l’usage du moulin, du four, du pressoir |
| **Justice** | Droit de juger et de percevoir des amendes |

Les paysans sont de statuts variés : **paysans libres** et **serfs**. Le serf est attaché à la terre ; il subit la **mainmorte** (taxe à sa mort), le **formariage** (taxe pour épouser quelqu’un hors de la seigneurie) et le **chevage** (redevance personnelle). Le servage recule entre le XIIe et le XIVe siècle, notamment par les affranchissements.

## Les trois ordres
Au début du XIe siècle, des évêques comme **Adalbéron de Laon** et **Gérard de Cambrai** décrivent une société idéale en trois ordres : ceux qui prient (**oratores**), ceux qui combattent (**bellatores**), ceux qui travaillent (**laboratores**). Ce modèle est un discours, qui sert à justifier l’ordre établi, non une description exacte.

## La chevalerie et la paix
Le **chevalier** est un guerrier à cheval, reçu par l’**adoubement**. L’Église tente de limiter la violence par la **paix de Dieu** (protection de certaines personnes et de certains lieux) et la **trêve de Dieu** (interdiction de combattre certains jours).

## L’essor agricole
Du XIe au XIIIe siècle, la population augmente grâce à de meilleures techniques : charrue à versoir, **assolement triennal**, collier d’épaule pour les chevaux, moulin à eau, et grâce aux **défrichements**.

> Le mot « féodalité » recouvre deux mondes qui ne se recoupent pas : celui des guerriers liés par la fidélité, celui des paysans liés par la dépendance.

!> L’erreur classique : croire que tous les paysans étaient des serfs, ou que tous les nobles étaient vassaux du roi. Les statuts sont variés et les chaînes de vassalité, enchevêtrées.

## Cas pratique
*Document.* Galbert de Bruges décrit les hommages prêtés au comte de Flandre Guillaume Cliton en 1127, après l’assassinat de son prédécesseur Charles le Bon : chaque vassal prête hommage, puis fidélité, et reçoit l’investiture.

*Analyse.* Le récit montre la ritualisation du lien : le geste (mains jointes), la parole (la foi), l’objet (l’investiture). Il montre aussi que le lien est contractuel et réciproque. L’auteur est un clerc local, témoin des événements, mais son récit est écrit avec ses propres préoccupations.

*Conclusion.* Le document illustre le caractère formel et réciproque de la vassalité. Il est précieux pour les gestes ; il ne dit rien du monde paysan, ce qui rappelle de distinguer vassalité et seigneurie.`,
          },
          questions: [
            ['Quel geste caractérise l’hommage vassalique ?', ['Le baiser de paix', 'Les mains jointes placées dans celles du seigneur', 'Le don d’une couronne', 'L’échange d’anneaux'], 1, 'Le vassal place ses mains jointes dans celles du seigneur.'],
            ['Que reçoit le vassal lors de l’investiture ?', ['Un fief', 'Un titre royal', 'Une tenure servile', 'Un évêché'], 0, 'Le fief est le bien concédé en échange des services.'],
            ['Qu’est-ce que le ban seigneurial ?', ['Le droit de commander, juger et contraindre', 'Une assemblée de paysans', 'Une monnaie', 'Un impôt royal'], 0, 'Le ban est un pouvoir de commandement sur un territoire.'],
            ['Que sont les banalités ?', ['Des taxes pour l’usage du moulin, du four ou du pressoir', 'Des terres de la réserve', 'Des fêtes religieuses', 'Des peines d’exil'], 0, 'Le seigneur impose l’usage de ses équipements, moyennant paiement.'],
            ['Quelle redevance frappe un serf qui se marie hors de la seigneurie ?', ['La mainmorte', 'Le formariage', 'Le champart', 'Le cens'], 1, 'Le formariage est une taxe sur le mariage à l’extérieur.'],
            ['Quel modèle présente la société en oratores, bellatores et laboratores ?', ['Les trois ordres', 'Les trois états', 'La trilogie carolingienne', 'Les trois classes romaines'], 0, 'Ce modèle apparaît chez Adalbéron de Laon et Gérard de Cambrai.'],
            ['Quelle innovation agricole accroît les rendements entre XIe et XIIIe siècle ?', ['La machine à vapeur', 'L’assolement triennal', 'Le tracteur', 'La pomme de terre'], 1, 'Il permet de mieux utiliser les terres ; il s’ajoute à la charrue à versoir.'],
            ['La paix de Dieu vise à…', ['Abolir la chevalerie', 'Protéger certaines personnes et certains lieux de la violence', 'Interdire le commerce', 'Reconnaître le pouvoir du roi'], 1, 'L’Église protège clercs, paysans et lieux sacrés.'],
            ['Un vassal ne peut avoir qu’un seul seigneur.', ['Vrai', 'Faux'], 1, 'Un vassal peut tenir des fiefs de plusieurs seigneurs, ce qui complique les fidélités.'],
            ['Qui devient roi de la Francie occidentale en 987 ?', ['Charles le Chauve', 'Hugues Capet', 'Louis le Pieux', 'Pépin le Bref'], 1, 'Il fonde la dynastie capétienne.'],
            ['Pourquoi dit-on que le modèle des trois ordres est un discours ?', ['Il décrit exactement la société', 'Il justifie un ordre social présenté comme voulu par Dieu', 'Il est postérieur à la Révolution', 'Il vient des paysans'], 1, 'Ce sont des clercs qui le formulent : il légitime la hiérarchie sociale.'],
            ['Quelle terre le seigneur exploite-t-il directement avec les corvées ?', ['La tenure', 'La réserve', 'Le fief de dignité', 'Le communal'], 1, 'La réserve est cultivée pour le seigneur par le travail dû des paysans.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’Église et la société médiévale',
          axe: 'Histoire médiévale — 1re année',
          lecon: {
            titre: 'Une institution qui encadre la vie des hommes et se dispute le pouvoir',
            cours: `Au Moyen Âge, l’**Église** n’est pas seulement une institution religieuse : elle encadre la naissance, le mariage, la mort, le calendrier, l’enseignement et la charité, et elle est un grand propriétaire foncier. L’historien étudie à la fois sa **puissance** et ses **crises**.

## Le clergé
- Le **clergé séculier** vit « dans le siècle » : évêques, curés de paroisse.
- Le **clergé régulier** suit une **règle** : moines et moniales.

La **paroisse** est le cadre de la vie religieuse quotidienne : baptême, messe, mariage, sépulture. La **dîme**, prélèvement sur les récoltes, finance l’Église. Les **sacrements** (baptême, eucharistie, mariage…) structurent l’existence.

## Le monachisme
**Benoît de Nursie** rédige vers 530 la **règle** (« Ora et labora » résume cet idéal de prière et de travail) et fonde le **Mont-Cassin**. Les abbayes sont des centres de culture, de copie de manuscrits et de défrichement.
- **Cluny**, fondée en **910**, devient chef d’un vaste ordre, indépendant des pouvoirs laïques, qui privilégie la liturgie.
- **Cîteaux** (1098) puis **Clairvaux** (1115), avec **Bernard de Clairvaux**, prônent un retour à la simplicité et au travail manuel.

## La réforme grégorienne
Au XIe siècle, l’Église veut se libérer de l’emprise des laïcs. Elle combat la **simonie** (vente des charges ecclésiastiques) et le **nicolaïsme** (mariage ou concubinage des clercs). Le pape **Grégoire VII** (1073-1085) affirme la supériorité du pape dans les **Dictatus papae** (1075). Il s’oppose à l’empereur germanique Henri IV dans la **querelle des Investitures** : qui nomme les évêques, le pape ou l’empereur ? Henri IV doit s’humilier à **Canossa** (1077), mais le conflit dure. Le **concordat de Worms** (1122) établit un compromis : l’élection et l’investiture spirituelle reviennent à l’Église, l’empereur donne les droits temporels.

## Les ordres mendiants et l’orthodoxie
Au début du XIIIe siècle, **François d’Assise** et **Dominique** fondent des ordres **mendiants** (franciscains, dominicains), qui prêchent en ville et vivent de dons. En réaction à l’**hérésie** (les **cathares** du Midi), l’Église organise la **croisade des Albigeois** (à partir de 1209) puis l’**Inquisition** (années 1230). Le **IVe concile de Latran** (1215) réorganise la vie chrétienne et impose la confession annuelle.

## L’art et la pensée
L’Église commande les édifices (églises romanes, cathédrales gothiques) et domine la vie intellectuelle : les écoles cathédrales puis les universités (XIIIe siècle).

> L’Église médiévale est à la fois un pouvoir spirituel, un pouvoir foncier et un cadre social : séparer ces dimensions serait anachronique.

!> L’erreur classique : voir l’Église comme un bloc uniforme. Entre un curé rural, un moine de Cluny et un pape, les intérêts et les pratiques divergent, et l’Église connaît des réformes et des contestations.

## Cas pratique
*Sujet.* « La querelle des Investitures : un conflit sur les évêques, ou sur le pouvoir ? »

*Analyse.* Nommer les évêques revient à contrôler terres et revenus, car les évêques tiennent de grands domaines et sont des auxiliaires de l’empereur. Pour le pape, l’enjeu est la liberté de l’Église ; pour l’empereur, la maîtrise d’un personnel essentiel au gouvernement. Étapes : Dictatus papae (1075), excommunication d’Henri IV, Canossa (1077), concordat de Worms (1122).

*Conclusion.* Le conflit porte sur la nomination des évêques mais engage la définition du rapport entre pouvoir spirituel et pouvoir temporel. Le compromis de 1122 n’est pas une victoire totale du pape, mais il limite l’emprise des laïcs.`,
          },
          questions: [
            ['Qui rédige vers 530 la règle qui régit le monachisme occidental ?', ['Bernard de Clairvaux', 'Benoît de Nursie', 'François d’Assise', 'Grégoire VII'], 1, 'La règle de saint Benoît structure la vie des moines.'],
            ['En quelle année Cluny est-elle fondée ?', ['529', '910', '1098', '1215'], 1, 'L’abbaye de Cluny est fondée en 910.'],
            ['Quel ordre est fondé en 1098 pour revenir à une vie plus simple ?', ['Cîteaux', 'Cluny', 'Les dominicains', 'Les templiers'], 0, 'Les cisterciens veulent revenir à la rigueur de la règle bénédictine.'],
            ['Que désigne la simonie ?', ['La vente des charges ecclésiastiques', 'Le mariage des laïcs', 'Le pèlerinage', 'L’impôt royal'], 0, 'La réforme grégorienne la combat.'],
            ['Quel texte de 1075 affirme la supériorité du pape ?', ['Les Dictatus papae', 'Les Institutes', 'Les serments de Strasbourg', 'La règle bénédictine'], 0, 'Attribués à Grégoire VII, ils proclament l’autorité du pape.'],
            ['Quel épisode de 1077 voit Henri IV demander l’absolution du pape ?', ['Canossa', 'Worms', 'Clermont', 'Cluny'], 0, 'À Canossa, l’empereur se soumet pour lever son excommunication.'],
            ['Quel accord de 1122 règle en partie la querelle des Investitures ?', ['Le concordat de Worms', 'Le traité de Verdun', 'Les capitulaires', 'La paix de Dieu'], 0, 'Il distingue l’investiture spirituelle et les droits temporels.'],
            ['Quels ordres sont dits mendiants ?', ['Les clunisiens', 'Les franciscains et les dominicains', 'Les cisterciens', 'Les bénédictins'], 1, 'Ils vivent de dons et prêchent en ville.'],
            ['La dîme est un prélèvement destiné à financer l’Église.', ['Vrai', 'Faux'], 0, 'Elle porte principalement sur les récoltes.'],
            ['Quel groupe hérétique du Midi est visé par la croisade lancée à partir de 1209 ?', ['Les cathares', 'Les hussites', 'Les protestants', 'Les lollards'], 0, 'La croisade des Albigeois combat les cathares.'],
            ['Que distingue le clergé régulier du clergé séculier ?', ['Il suit une règle monastique', 'Il est marié', 'Il est laïc', 'Il est nommé par le roi'], 0, 'Moines et moniales vivent selon une règle.'],
            ['Pourquoi nommer les évêques est-il un enjeu de pouvoir au XIe siècle ?', ['Ils n’ont aucun bien', 'Ils tiennent de grandes terres et servent l’empereur', 'Ils commandent les armées pontificales', 'Ils sont tirés au sort'], 1, 'Contrôler les évêques revient à contrôler domaines et administrateurs.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Byzance et l’Islam',
          axe: 'Histoire médiévale — 1re année',
          lecon: {
            titre: 'Deux mondes autour de la Méditerranée orientale',
            cours: `Pendant que l’Occident se reconstruit, deux grandes puissances dominent la Méditerranée orientale : l’**Empire byzantin**, héritier de Rome, et le monde **musulman**, né au VIIe siècle. Les deux se combattent, commercent et échangent.

## Byzance
L’**Empire byzantin** est la partie orientale de l’Empire romain, qui survit avec **Constantinople** pour capitale (la « ville de Constantin », aujourd’hui Istanbul). Sa langue est le grec ; sa religion, le christianisme (orthodoxe) ; son souverain, le **basileus**, se veut lieutenant de Dieu.
- **Justinien** (527-565) tente la reconquête de l’Occident (Italie, Afrique), fait compiler le droit romain (le **Corpus juris civilis**) et édifie **Sainte-Sophie** (537).
- Sous **Héraclius** (610-641), l’Empire est attaqué par les Perses puis les Arabes, qui lui prennent la Syrie, la Palestine et l’Égypte.
- L’**iconoclasme** (querelle sur le culte des images) divise l’Empire de 726-730 à 843 environ, avec une interruption ; le « triomphe de l’orthodoxie » en 843 rétablit le culte des icônes.
- **Basile II** (976-1025) mène l’Empire à son apogée médiévale.
- Le **schisme de 1054** consacre la rupture entre Églises d’Orient et d’Occident.
- En **1071**, la défaite de **Manzikert** face aux Turcs seldjoukides affaiblit l’Asie Mineure.
- En **1204**, la quatrième croisade prend et pille Constantinople. L’Empire est restauré en 1261, mais reste affaibli ; Constantinople tombe devant les Ottomans en **1453**.

## La naissance de l’Islam
**Muhammad** reçoit, selon la tradition musulmane, des révélations à La Mecque vers 610. Persécuté, il émigre à Médine en **622** : c’est l’**Hégire**, point de départ du calendrier musulman. Il meurt en **632**. Le **Coran** (parole de Dieu) et la **sunna** (tradition du Prophète) fondent la religion. Les **cinq piliers** de l’islam sont : la profession de foi (chahada), la prière, l’aumône, le jeûne du ramadan, le pèlerinage à La Mecque.

## Les conquêtes arabes
Les premiers califes (Abu Bakr, Omar, Othman, Ali) conquièrent en quelques décennies la Syrie, l’Égypte et la Perse ; sous les Omeyyades, l’expansion se poursuit en Afrique du Nord puis, en 711, en Espagne wisigothique. Les causes en sont multiples : affaiblissement des Empires byzantin et perse après leurs guerres, mobilité des armées, ralliement de populations, politique de tolérance relative envers les non-musulmans (qui paient un impôt).

## Les califats
- Les **Omeyyades** (661-750) installent la capitale à **Damas**.
- Les **Abbassides** (à partir de 750) fondent **Bagdad** (762) : cité de commerce et de savoirs, où l’on traduit des textes grecs.
- Une division apparaît entre **sunnites** (majoritaires) et **chiites**, à propos de la succession du Prophète.
- Le califat se fragmente : un émirat omeyyade subsiste à Cordoue, **Abd al-Rahman III** y prend le titre de calife en 929. Les Fatimides, chiites, tiennent l’Égypte. Les Mongols prennent Bagdad en 1258.

## Échanges et savoirs
Les savants du monde musulman (médecine, mathématiques, astronomie, optique) font progresser les sciences et transmettent des textes grecs à l’Occident, notamment par l’Espagne et la Sicile. Les chiffres dits « arabes » viennent de l’Inde par l’intermédiaire des savants arabes.

> Byzance et l’Islam ne sont pas des marges de l’Occident : ils sont au Moyen Âge les mondes les plus riches et les plus urbanisés autour de la Méditerranée.

!> L’erreur classique : croire que la bataille de Poitiers (732) arrête « l’Islam » en Europe. C’est un épisode militaire parmi d’autres, dont l’importance a été amplifiée a posteriori ; al-Andalus reste musulman pendant des siècles.

## Cas pratique
*Sujet.* « Comment expliquer la rapidité des conquêtes arabes (632-711) ? »

*Analyse.* On croise des facteurs militaires (armées mobiles, chefs efficaces), politiques (Byzance et la Perse épuisées par une longue guerre (602-628), populations parfois hostiles à leur pouvoir) et religieux et fiscaux (cohésion autour de l’islam, souplesse envers les peuples soumis).

*Conclusion.* La rapidité tient moins à un seul facteur qu’à la rencontre d’un dynamisme arabe et de deux empires fragilisés. L’empire se construit ensuite durablement par l’administration et la langue.`,
          },
          questions: [
            ['Quelle ville est la capitale de l’Empire byzantin ?', ['Alexandrie', 'Constantinople', 'Ravenne', 'Bagdad'], 1, 'Constantinople, fondée par Constantin, en est le centre.'],
            ['Quel empereur fait édifier Sainte-Sophie et compiler le droit romain ?', ['Héraclius', 'Justinien', 'Basile II', 'Constantin'], 1, 'Justinien (527-565) est le grand législateur et bâtisseur byzantin.'],
            ['Que signifie l’Hégire en 622 ?', ['La mort de Muhammad', 'L’émigration de Muhammad à Médine', 'La prise de Jérusalem', 'La fondation de Bagdad'], 1, 'Elle ouvre le calendrier musulman.'],
            ['En quelle année Muhammad meurt-il ?', ['610', '622', '632', '661'], 2, 'Il meurt en 632 ; ses successeurs prennent le titre de califes.'],
            ['Quel est l’un des cinq piliers de l’islam ?', ['La croisade', 'Le pèlerinage à La Mecque', 'La dîme', 'L’iconoclasme'], 1, 'Profession de foi, prière, aumône, jeûne et pèlerinage.'],
            ['Quelle dynastie de califes installe sa capitale à Damas ?', ['Les Abbassides', 'Les Omeyyades', 'Les Fatimides', 'Les Seldjoukides'], 1, 'Les Omeyyades règnent de 661 à 750 à Damas.'],
            ['Quelle ville est fondée en 762 par les Abbassides ?', ['Le Caire', 'Bagdad', 'Cordoue', 'Tolède'], 1, 'Bagdad devient un centre commercial et intellectuel.'],
            ['Quelle querelle religieuse oppose Byzance de 726-730 à 843 ?', ['Le schisme cathare', 'L’iconoclasme', 'Les Investitures', 'Le nicolaïsme'], 1, 'Elle porte sur la place des images saintes.'],
            ['Le schisme entre Églises d’Orient et d’Occident date de 1054.', ['Vrai', 'Faux'], 0, 'La rupture est consommée en 1054 par l’excommunication mutuelle.'],
            ['Quelle défaite de Byzance face aux Turcs seldjoukides date de 1071 ?', ['Manzikert', 'Poitiers', 'Vouillé', 'Cannes'], 0, 'Manzikert ouvre l’Asie Mineure aux Turcs.'],
            ['Quel événement de 1204 frappe Constantinople ?', ['Sa prise et son pillage par les croisés', 'Sa fondation', 'Sa prise par les Ottomans', 'Sa destruction par un séisme'], 0, 'La quatrième croisade prend la ville, le 13 avril 1204 : l’Empire latin s’y installe jusqu’en 1261.'],
            ['Pourquoi dit-on que la victoire de Poitiers (732) doit être relativisée ?', ['Elle n’a pas eu lieu', 'Son importance a été amplifiée par la tradition', 'Les Arabes l’ont gagnée', 'Elle est postérieure à 1000'], 1, 'Il s’agit d’un épisode militaire dont la portée a été exagérée plus tard.'],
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
