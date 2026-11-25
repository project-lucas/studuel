// HISTOIRE ANCIENNE — L3 HISTOIRE (licence d’histoire, 3e année).
// Matière `hist-ancienne`, classe « L3 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-ancienne',
  nom: 'Histoire ancienne',

  titreMigration: 'HISTOIRE ANCIENNE L3 HISTOIRE — EMPIRE ET PROVINCES, ANTIQUITÉ TARDIVE, ÉCONOMIE ET SOCIÉTÉ (3 chapitres)',

  motif: `Contenu de la matière hist-ancienne de la licence d’histoire,
troisième année (classe « L3 histoire »).

Trois chapitres : l’Empire romain et ses provinces ; l’Antiquité tardive ;
l’économie et la société dans le monde romain. Chaque chapitre :
une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’Empire romain et ses provinces',
          axe: 'Histoire ancienne — 3e année',
          lecon: {
            titre: 'Gouverner un monde : le Haut-Empire et ses provinces (Ier-IIIe siècles)',
            cours: `Du principe d’Auguste à l’édit de Caracalla, l’Empire romain est un espace de plusieurs millions de km² gouverné avec très peu de fonctionnaires. En L3, la question n’est plus de décrire les institutions du principat, mais de comprendre **comment un pouvoir central léger tient un monde divers** : par les cités, par l’armée, par l’impôt et par les élites locales.

## Un cadre chronologique
| Période | Repères |
| 27 av. J.-C. – 68 | Julio-Claudiens (d’Auguste à Néron) |
| 69-96 | Flaviens (Vespasien, Titus, Domitien), après l’année des quatre empereurs (69) |
| 96-192 | Antonins : Nerva, **Trajan**, **Hadrien**, Antonin le Pieux, Marc Aurèle, Commode |
| 193-235 | Sévères, dont Septime Sévère et Caracalla |

L’extension maximale est atteinte sous **Trajan** : conquête de la Dacie (101-106), annexion de l’Arabie (106), campagne contre les Parthes (114-117), aussitôt abandonnée en partie par son successeur. **Hadrien** (117-138) choisit la consolidation : mur d’Hadrien en Bretagne (à partir de 122), organisation du **limes**, frontière fortifiée et zone de contact plus qu’une barrière étanche.

## Le gouvernement des provinces
- Les provinces **sénatoriales** (Asie, Afrique, Narbonnaise…) sont confiées à des proconsuls tirés au sort ; les provinces **impériales**, où stationnent les légions, à des légats choisis par le prince ; l’Égypte reste sous un préfet de rang équestre.
- Un gouverneur ne dispose que d’un petit état-major et de quelques soldats détachés. L’essentiel de l’administration quotidienne est assuré par les **cités**.
- La cité (civitas) est la cellule de base : un territoire, un conseil de notables (**décurions**), des magistrats annuels. Elle lève l’impôt local, entretient les édifices et rend une justice de proximité. Les statuts varient : **colonies** (de citoyens romains), **municipes** (droit latin ou romain), cités pérégrines.
- L’**impôt** repose sur le recensement : impôt foncier (tributum soli) et impôt sur la personne (tributum capitis) dans de nombreuses provinces, auxquels s’ajoutent douanes et taxes sur les affranchissements. Les publicains disparaissent peu à peu au profit d’une perception confiée aux cités et à des procurateurs équestres.

## L’armée, outil de gouvernement
Une trentaine de légions, soit environ 150 000 hommes, et un nombre comparable d’auxiliaires (non-citoyens, qui reçoivent la citoyenneté après vingt-cinq ans de service, attestée par les diplômes militaires). L’armée est stationnée aux frontières, mais ses camps deviennent des pôles économiques et urbains (Cologne, Vienne en Autriche, York).

## Romanisation : un concept discuté
L’historiographie ancienne (Mommsen, puis Haverfield) décrivait une **romanisation** : diffusion volontaire d’un modèle supérieur. Depuis les années 1990, les travaux de **Greg Woolf** (*Becoming Roman*, 1998) parlent d’une construction collective où les élites provinciales adoptent des codes romains pour leur propre promotion. **David Mattingly** insiste au contraire sur les rapports de domination et sur des « expériences discordantes ». On parle aussi d’acculturation, d’interactions ou de **créolisation**. Les cultes locaux persistent, souvent associés à des dieux romains (interpretatio).

## La citoyenneté
La citoyenneté s’étend peu à peu : Claude admet des notables gaulois au Sénat, les empereurs flaviens accordent le droit latin à l’Espagne. En **212**, la **constitution antonine** de Caracalla donne la citoyenneté à presque tous les hommes libres de l’Empire (exclusion des déditices). Les motifs – fiscaux, égalitaires, religieux – restent débattus ; la source principale est un papyrus très mutilé de Giessen.

> Rome règne moins par la contrainte permanente que par la collaboration des élites locales.

!> L’erreur classique : croire que la romanisation est un phénomène uniforme et à sens unique. Les provinces conservent langues, dieux et usages, et le résultat diffère d’une région à l’autre.

## Cas pratique
*Document.* La correspondance de **Pline le Jeune** avec Trajan (livre X des *Lettres*) date de son gouvernement de Bithynie-Pont, vers 111-113. Pline y consulte l’empereur sur la réparation d’aqueducs, la gestion des finances des cités, la création d’une brigade de pompiers, puis sur la conduite à tenir envers les chrétiens.

*Analyse.* Le gouverneur, envoyé par le prince, demande conseil pour des décisions qu’on attendrait d’un administrateur local : cela montre que l’empereur est le sommet d’un système de recours, mais aussi la faiblesse des moyens administratifs sur place. Les réponses de Trajan sont brèves et prudentes (ne pas rechercher les chrétiens, refuser les dénonciations anonymes, interdire les associations qui pourraient devenir politiques).

*Conclusion.* Le dossier éclaire à la fois la lourdeur de la décision centrale, le rôle des cités dans l’entretien des équipements et la méfiance du pouvoir envers les groupes non encadrés. Il faut toutefois rester prudent : la collection a été publiée par Pline et reflète l’image qu’il veut donner de sa charge.`,
          },
          questions: [
            ['Sous quel empereur l’Empire romain atteint-il sa plus grande extension ?', ['Auguste', 'Trajan', 'Septime Sévère', 'Constantin'], 1, 'Les conquêtes de Dacie et d’Arabie, puis la campagne parthe de 114-117, donnent à Trajan l’extension maximale.'],
            ['Quelle politique Hadrien adopte-t-il vis-à-vis des frontières ?', ['Une expansion continue', 'La consolidation et l’organisation du limes', 'L’abandon de la Bretagne', 'Le retrait au-delà du Rhin'], 1, 'Hadrien fait construire un mur en Bretagne et stabilise la frontière.'],
            ['Quelle est la cellule de base de l’administration de l’Empire ?', ['La province', 'La légion', 'La cité', 'Le diocèse'], 2, 'Les cités, dirigées par leurs notables, assurent l’essentiel de l’administration quotidienne.'],
            ['Que désigne le terme « décurions » ?', ['Des officiers de cavalerie uniquement', 'Les membres du conseil d’une cité', 'Les gouverneurs de province', 'Les publicains'], 1, 'L’ordre des décurions est le conseil des notables qui dirige la cité.'],
            ['Quel est le statut de l’Égypte sous le Haut-Empire ?', ['Province sénatoriale', 'Province administrée par un préfet équestre', 'État allié', 'Cité libre'], 1, 'Domaine personnel du prince, l’Égypte est dirigée par un préfet de rang équestre.'],
            ['Que reçoit un soldat auxiliaire après vingt-cinq ans de service ?', ['Un domaine en Italie', 'La citoyenneté romaine', 'Le titre de décurion', 'La liberté, s’il est esclave'], 1, 'Les diplômes militaires attestent cette concession de citoyenneté.'],
            ['Quel événement de 212 modifie profondément la citoyenneté ?', ['L’édit de Milan', 'La constitution antonine de Caracalla', 'Le partage de l’Empire', 'La réforme de Dioclétien'], 1, 'Caracalla étend la citoyenneté à presque tous les hommes libres de l’Empire.'],
            ['Qui publie en 1998 le livre Becoming Roman, qui renouvelle la notion de romanisation ?', ['Greg Woolf', 'Ronald Syme', 'Moses Finley', 'Peter Brown'], 0, 'Woolf présente la romanisation comme une construction menée par les élites provinciales.'],
            ['Quelle idée David Mattingly défend-il à propos de la romanisation ?', ['Elle a été totalement volontaire', 'Elle masque des rapports de domination et des expériences discordantes', 'Elle n’a jamais existé en Gaule', 'Elle concerne seulement l’armée'], 1, 'Il met l’accent sur les inégalités et sur la diversité des réactions.'],
            ['Qui est le gouverneur de Bithynie-Pont qui écrit à Trajan vers 111-113 ?', ['Tacite', 'Pline le Jeune', 'Suétone', 'Sénèque'], 1, 'Le livre X de ses Lettres est la correspondance avec l’empereur.'],
            ['Pourquoi la correspondance de Pline est-elle précieuse pour l’historien ?', ['Elle est un texte privé jamais publié', 'Elle montre le fonctionnement de la décision impériale et l’administration d’une province', 'Elle raconte la conquête de la Dacie', 'Elle contient les lois de Dioclétien'], 1, 'Le gouverneur consulte le prince sur des questions très concrètes, ce qui révèle les circuits de l’administration.'],
            ['Pourquoi la correspondance de Pline demande-t-elle prudence ?', ['Elle est publiée par Pline lui-même et donne l’image qu’il veut laisser', 'Elle est un faux du IVe siècle', 'Elle a été écrite par Trajan', 'Elle est en grec'], 0, 'La mise en recueil est un acte d’auteur : il faut critiquer la source.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’Antiquité tardive',
          axe: 'Histoire ancienne — 3e année',
          lecon: {
            titre: 'Du IIIe au VIIe siècle : déclin ou transformation ?',
            cours: `L’**Antiquité tardive** désigne, selon les auteurs, la période comprise entre le IIIe et le VIIe-VIIIe siècle. La notion s’impose avec **Peter Brown** (*The World of Late Antiquity*, 1971), qui y voit une période créative de transformations religieuses et culturelles, et non seulement une décadence. Elle s’oppose à la lecture ancienne, de Gibbon (*Histoire du déclin et de la chute de l’Empire romain*, 1776-1788) à la tradition scolaire, qui parlait de « bas-Empire » et de chute.

## La crise du IIIe siècle (235-284)
Entre 235 et 284, les empereurs se succèdent à un rythme rapide, souvent proclamés par les armées. Les menaces extérieures (Perses sassanides, qui capturent Valérien en 260, Goths, Alamans) et la fragmentation politique (empire des Gaules, royaume de Palmyre) mettent l’Empire en péril. La monnaie se dégrade, l’argent du denier diminuant fortement. Les historiens discutent de l’ampleur de la crise, très inégale selon les régions : certaines provinces connaissent peu de troubles.

## La refondation tétrarchique et constantinienne
- **Dioclétien** (284-305) instaure la **tétrarchie** (293) : deux Augustes et deux Césars. Il multiplie les provinces et les regroupe en diocèses, sépare le civil du militaire, réorganise l’impôt (capitatio-iugatio) ; l’**édit du Maximum** (301) tente de plafonner les prix. Il lance en 303 la dernière grande persécution des chrétiens.
- **Constantin** (306-337) l’emporte à **Pont Milvius** (312), s’associe à la politique de tolérance dite **édit de Milan** (313), en réalité un accord avec Licinius dont la forme exacte est débattue. Il convoque le concile de **Nicée** (325), fonde **Constantinople** (330) et frappe une monnaie d’or stable, le **solidus**.
- **Théodose** (379-395) fait du christianisme nicéen la religion de l’Empire par l’édit de Thessalonique (380) ; après sa mort (395), l’Empire est partagé durablement entre ses fils.

## Les « invasions » : un débat
| Date | Événement |
| 376 | Les Goths franchissent le Danube |
| 378 | Défaite romaine d’**Andrinople** : l’empereur Valens est tué |
| 406 | Passage du Rhin par Vandales, Alains et Suèves |
| 410 | Sac de Rome par Alaric |
| 451 | Bataille des champs Catalauniques contre Attila |
| 476 | Odoacre dépose Romulus Augustule ; Zénon reste seul empereur |

Deux lectures s’opposent. Certains historiens, tels **Bryan Ward-Perkins** (*La chute de Rome*, 2005), insistent sur la violence et l’effondrement matériel. D’autres, comme **Walter Goffart**, parlent d’accommodation : des fédérés installés par traités, sans rupture brutale. Les royaumes romano-barbares (Wisigoths, Burgondes, Francs, Ostrogoths) maintiennent souvent les cadres romains, la langue latine et l’Église.

## L’Orient et le christianisme
L’Empire d’Orient survit. **Justinien** (527-565) rédige le *Corpus iuris civilis*, reconquiert l’Afrique vandale et l’Italie ostrogothique, mais l’effort épuise l’Empire, touché par la peste dite de Justinien (541-542). Le christianisme structure la société : évêques, monachisme, hagiographie. L’évêque devient notable de la cité.

> L’Antiquité tardive est un temps de mutations où se mêlent ruptures et continuités.

!> L’erreur classique : situer « la chute de Rome » en 476 comme un événement net. Les contemporains n’y ont vu qu’un changement politique en Occident, et l’Empire romain continue à Constantinople.

## Cas pratique
*Sujet problématisé.* « 476 : fin de l’Empire romain d’Occident ? »

*Analyse.* En 476, Odoacre, chef militaire d’origine barbare, dépose le jeune Romulus Augustule et renvoie les insignes impériaux à Constantinople. Les contemporains n’y voient pas encore une fin : Odoacre gouverne l’Italie avec l’aval formel de l’empereur Zénon et conserve le Sénat. Le déclin du pouvoir occidental est plus ancien : perte de l’Afrique en 439, rôle croissant des généraux (Aetius, Ricimer).

*Conclusion.* 476 est une date commode mais fragile : c’est plutôt une étape d’un long processus qu’une rupture. L’historien préférera parler de transformation, sans nier la violence et l’appauvrissement de certaines régions.`,
          },
          questions: [
            ['Quel historien lance en 1971 la notion d’Antiquité tardive avec The World of Late Antiquity ?', ['Peter Brown', 'Edward Gibbon', 'Mommsen', 'Henri Pirenne'], 0, 'Brown y décrit une période de créativité culturelle et religieuse.'],
            ['Quel empereur instaure la tétrarchie en 293 ?', ['Constantin', 'Dioclétien', 'Théodose', 'Justinien'], 1, 'Deux Augustes et deux Césars se partagent le gouvernement.'],
            ['Quel texte de 301 tente de plafonner les prix ?', ['Le Code théodosien', 'L’édit du Maximum', 'L’édit de Milan', 'La constitution antonine'], 1, 'L’édit du Maximum de Dioclétien est un échec face à l’inflation.'],
            ['Quelle victoire de 312 assure le pouvoir à Constantin en Occident ?', ['Pont Milvius', 'Andrinople', 'Actium', 'Philippes'], 0, 'Il bat Maxence à Pont Milvius, près de Rome.'],
            ['Quelle monnaie d’or stable est frappée à partir de Constantin ?', ['Le denier', 'Le sesterce', 'Le solidus', 'L’as'], 2, 'Le solidus restera la base du système monétaire byzantin.'],
            ['Quel concile de 325 est convoqué par Constantin ?', ['Chalcédoine', 'Nicée', 'Éphèse', 'Constance'], 1, 'Nicée condamne l’arianisme et fixe un premier credo.'],
            ['Quelle décision de 380 fait du christianisme nicéen la religion de l’Empire ?', ['L’édit de Thessalonique', 'L’édit de Caracalla', 'L’édit de Nantes', 'L’édit de Gallien'], 0, 'Il est promulgué sous Théodose.'],
            ['Quelle bataille de 378 voit mourir l’empereur Valens ?', ['Andrinople', 'Pharsale', 'Actium', 'Poitiers'], 0, 'Les Goths y écrasent l’armée romaine.'],
            ['Qui dépose Romulus Augustule en 476 ?', ['Alaric', 'Attila', 'Odoacre', 'Théodoric'], 2, 'Odoacre renvoie les insignes impériaux à Constantinople.'],
            ['Quelle position Bryan Ward-Perkins défend-il dans La chute de Rome ?', ['Une transformation sans violence', 'Un effondrement réel de la civilisation matérielle', 'Une chute due seulement au christianisme', 'Une continuité totale'], 1, 'Il critique les lectures qui minimisent la violence et l’appauvrissement.'],
            ['Quel empereur d’Orient fait rédiger le Corpus iuris civilis ?', ['Justinien', 'Héraclius', 'Constance II', 'Zénon'], 0, 'Son règne (527-565) est aussi celui des reconquêtes.'],
            ['Pourquoi la date de 476 est-elle jugée fragile par les historiens ?', ['Elle est inconnue', 'Les contemporains n’y voient pas une fin et l’Empire subsiste à Constantinople', 'Elle date du Moyen Âge', 'Elle concerne l’Orient'], 1, 'Le processus de déclin occidental est long et l’Empire d’Orient continue.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Économie et société dans le monde romain',
          axe: 'Histoire ancienne — 3e année',
          lecon: {
            titre: 'Terres, esclaves, marchés : l’économie romaine en débat',
            cours: `L’économie romaine est l’un des grands débats de l’histoire ancienne : s’agit-il d’une économie **primitive**, encastrée dans la société, ou d’une économie de marché intégrée à l’échelle méditerranéenne ? Le sujet engage les sources (textes, papyrus, archéologie) et leur interprétation.

## Le débat historiographique
- **Mikhaïl Rostovtzeff** (années 1920-1930) adopte une lecture « moderniste » : commerce, bourgeoisie, crise comparée à celle du monde contemporain.
- **Moses Finley** (*L’économie antique*, 1973) défend une lecture « primitiviste » : les élites investissent peu dans la production, cherchent le statut plus que le profit ; la cité consomme plus qu’elle ne produit.
- Depuis les années 1990, l’archéologie (épaves, amphores, prospections) invite à nuancer. **Peregrine Horden et Nicholas Purcell** (*The Corrupting Sea*, 2000) insistent sur la connectivité des micro-régions méditerranéennes. **Walter Scheidel** et d’autres tentent d’estimer croissance, population et inégalités avec des méthodes quantitatives.

## L’agriculture, base de la richesse
L’essentiel de la population est rurale. On trouve des exploitations de toute taille : petites propriétés paysannes, **villae** de rapport où le propriétaire absent confie la gestion à un régisseur (vilicus), grands domaines (**latifundia**) en Italie, Sicile, Afrique. Les cultures dominantes forment la **triade méditerranéenne** : blé, vigne, olivier. La ville de Rome, qui compte environ un million d’habitants au plus haut, dépend du blé d’Égypte, d’Afrique et de Sicile ; l’**annone** organise cet approvisionnement et la distribution de blé à des citoyens.

## Production, commerce et monnaie
- L’artisanat est dispersé : ateliers, collèges d’artisans, production en série de céramique (sigillée d’Arezzo puis de Gaule).
- Le **commerce maritime** domine le transport de masse : le coût d’un voyage par mer est très inférieur à celui du transport terrestre. Les épaves attestent d’énormes cargaisons d’amphores. Le **Monte Testaccio**, colline artificielle de Rome formée de fragments d’amphores à huile (surtout de Bétique, au sud de l’Espagne), témoigne de l’ampleur du trafic.
- La monnaie circule dans tout l’Empire : or (aureus), argent (denier), bronze. L’État frappe, paie l’armée en espèces et lève l’impôt en monnaie, ce qui stimule les échanges. Les dévaluations du IIIe siècle déstabilisent ce système jusqu’au solidus de Constantin.

## La société : hiérarchie et statuts
| Groupe | Caractéristiques |
| **Ordre sénatorial** | Cens élevé (un million de sesterces), accès aux grandes magistratures |
| **Ordre équestre** | Cens de quatre cent mille sesterces, carrières administratives et militaires |
| **Décurions** | Notables des cités, charges et dépenses civiques (évergétisme) |
| **Plèbe** | Citoyens libres modestes, parfois clients d’un patron |
| **Affranchis** | Anciens esclaves, citoyens avec des limites pour eux et leurs enfants |
| **Esclaves** | Sans droits juridiques, mais très divers : travail agricole, domestique, qualifié |

Le **patronat** et la **clientèle** relient riches et pauvres par des services réciproques. L’**évergétisme**, don volontaire des notables à leur cité (édifices, jeux, distributions), assure leur prestige.

## L’esclavage
Rome est l’une des rares sociétés antiques à en faire une composante structurelle. L’approvisionnement vient de la guerre, de la naissance (vernae), du commerce et de l’exposition d’enfants. Les affranchissements fréquents créent une catégorie d’affranchis qui s’enrichit parfois très visiblement. Les révoltes (Spartacus, 73-71 av. J.-C.) restent exceptionnelles. Les estimations sont très débattues, car les sources manquent.

> L’économie romaine est un entrelacs de logiques de statut et de logiques de marché.

!> L’erreur classique : opposer de façon tranchée une Antiquité « sans économie » à une économie « moderne ». Les sources montrent un mélange, inégal selon les lieux et les époques.

## Cas pratique
*Document.* Les fouilles du **Monte Testaccio** ont permis de recenser des milliers de fragments portant des inscriptions peintes (tituli picti) indiquant le poids de l’amphore, le nom du producteur ou du transporteur et des contrôles fiscaux.

*Analyse.* La source est archéologique et épigraphique : elle prouve que l’huile de Bétique était expédiée massivement vers Rome, avec une administration qui contrôlait la chaîne. Elle ne dit rien du prix final ni de la place de l’huile dans les revenus de chaque acteur. L’accumulation de tessons (environ cinquante-trois millions d’amphores selon les estimations) est un indice de production en série.

*Conclusion.* Le Monte Testaccio nuance la lecture primitiviste en montrant un commerce structuré, mais il reflète aussi l’action de l’État, qui assure l’approvisionnement de la capitale : on ne peut parler de simple marché libre.`,
          },
          questions: [
            ['Quel historien défend dans L’économie antique (1973) une lecture « primitiviste » ?', ['Moses Finley', 'Mikhaïl Rostovtzeff', 'Peter Brown', 'Greg Woolf'], 0, 'Finley insiste sur l’importance du statut dans les comportements économiques.'],
            ['Que soutient Rostovtzeff sur l’économie romaine ?', ['Une lecture moderniste, avec une bourgeoisie commerçante', 'Une économie sans monnaie', 'Une économie sans esclaves', 'Une absence de villes'], 0, 'Il compare le monde romain aux sociétés modernes.'],
            ['Quelle œuvre de 2000 met en avant la connectivité des micro-régions méditerranéennes ?', ['The Corrupting Sea', 'Becoming Roman', 'The Roman Revolution', 'L’économie antique'], 0, 'Horden et Purcell l’ont écrite.'],
            ['Quelles productions forment la triade méditerranéenne ?', ['Blé, vigne, olivier', 'Blé, lin, coton', 'Vigne, riz, orge', 'Olivier, maïs, vigne'], 0, 'Ce sont les trois cultures de base du monde romain.'],
            ['Que désigne l’annone ?', ['L’approvisionnement en blé de Rome', 'Une monnaie d’or', 'Un impôt sur les successions', 'Un collège de prêtres'], 0, 'L’annone organise le ravitaillement de la capitale.'],
            ['Pourquoi le transport maritime domine-t-il le commerce de masse ?', ['Il coûte bien moins cher que le transport terrestre', 'Il est interdit sur terre', 'Il est gratuit', 'Il est réservé à l’armée'], 0, 'Le transport par mer est beaucoup moins coûteux pour de lourdes charges.'],
            ['Que représente le Monte Testaccio ?', ['Un amas de fragments d’amphores, surtout à huile', 'Un temple', 'Un aqueduc', 'Une carrière de marbre'], 0, 'C’est une colline artificielle de tessons d’amphores.'],
            ['D’où vient surtout l’huile des amphores du Monte Testaccio ?', ['De Bétique', 'De Gaule Belgique', 'D’Égypte', 'De Syrie'], 0, 'La Bétique est une province du sud de l’Espagne.'],
            ['Quel est le cens exigé pour entrer dans l’ordre sénatorial ?', ['Un million de sesterces', 'Dix mille sesterces', 'Quatre cent mille sesterces', 'Aucun cens'], 0, 'Le cens équestre est de quatre cent mille sesterces.'],
            ['Qu’est-ce que l’évergétisme ?', ['Le don volontaire des notables à leur cité', 'Un impôt sur les esclaves', 'Une loi agraire', 'Un culte impérial'], 0, 'Il assure prestige et reconnaissance aux donateurs.'],
            ['Que désigne le terme verna ?', ['Un esclave né dans la maison du maître', 'Un affranchi impérial', 'Un auxiliaire', 'Un gouverneur'], 0, 'Les vernae sont nés esclaves dans la maison.'],
            ['Pourquoi les tituli picti du Monte Testaccio sont-ils précieux ?', ['Ils renseignent sur l’origine, le poids et le contrôle de l’huile', 'Ils racontent la vie d’Auguste', 'Ils donnent des lois de la République', 'Ils prouvent l’absence de commerce'], 0, 'Ces inscriptions révèlent l’organisation d’une chaîne commerciale contrôlée.'],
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
