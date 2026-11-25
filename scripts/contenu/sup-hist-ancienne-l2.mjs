// HISTOIRE ANCIENNE — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-ancienne`, classe « L2 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-ancienne',
  nom: 'Histoire ancienne',

  titreMigration: 'HISTOIRE ANCIENNE L2 HISTOIRE — HELLÉNISME, CRISE DE LA RÉPUBLIQUE, PRINCIPAT, RELIGION (4 chapitres)',

  motif: `Contenu de la matière hist-ancienne de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Quatre chapitres : Alexandre et le monde hellénistique ; la crise de la République romaine ;
Auguste et le principat ; la religion des Grecs et des Romains. Chaque chapitre :
une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Alexandre et le monde hellénistique',
          axe: 'Histoire ancienne — 2e année',
          lecon: {
            titre: 'D’Alexandre aux royaumes des Diadoques : un monde grec élargi',
            cours: `Entre 336 et 323 av. J.-C., Alexandre III de Macédoine détruit l’empire perse achéménide et ouvre la Méditerranée orientale à un nouveau monde, dit **hellénistique**. Le terme est une invention de l’historien allemand **Droysen** (1833) : pour lui, il désigne la diffusion de la culture grecque en Orient. L’historiographie récente insiste au contraire sur les échanges et les héritages locaux, et ne parle plus d’une simple « hellénisation ».

## Philippe II, le préalable
Roi de Macédoine de 359 à 336, **Philippe II** dote son royaume d’une armée de métier (la phalange à longues piques, les sarisses, et la cavalerie des Compagnons), exploite les mines d’or du Pangée et impose son hégémonie aux cités grecques à **Chéronée (338)**. La **ligue de Corinthe** (337) fait de lui le chef d’une expédition contre la Perse. Il est assassiné en 336 : Alexandre, âgé de vingt ans, lui succède.

## La conquête (334-323)
| Date | Événement |
| 334 | Victoire du **Granique** sur les satrapes perses |
| 333 | Victoire d’**Issos** sur Darius III |
| 332-331 | Siège de Tyr, entrée en Égypte, fondation d’**Alexandrie** |
| 331 | Victoire de **Gaugamèles** : l’empire perse est brisé |
| 330 | Incendie de Persépolis, mort de Darius |
| 326 | Bataille de l’**Hydaspe** contre Poros, en Inde ; l’armée refuse d’aller plus loin |
| 324 | Noces de Suse : unions entre Macédoniens et Perses |
| 323 | Mort d’Alexandre à Babylone |

Alexandre gouverne en reprenant une partie de l’appareil perse (satrapies, cérémonial) et fonde des cités, souvent nommées Alexandrie. Son projet réel est discuté : fusion des peuples, pure ambition, ou pragmatisme d’un conquérant qui doit administrer un territoire immense. Les sources principales (Arrien, Plutarque, Quinte-Curce, Diodore) sont écrites plusieurs siècles après lui et s’appuient sur des témoignages aujourd’hui perdus.

## Les royaumes des Diadoques
Alexandre meurt sans héritier adulte. Ses généraux, les **Diadoques** (« successeurs »), se déchirent. La bataille d’**Ipsos (301)** consacre l’échec de l’unité. Trois grandes monarchies se stabilisent :
- les **Lagides** (Ptolémée) en Égypte, avec Alexandrie, son Musée et sa Bibliothèque ;
- les **Séleucides** (Séleucos) en Syrie et en Orient, royaume immense et difficile à tenir ;
- les **Antigonides** en Macédoine (Antigone Gonatas s’y installe durablement vers 276).

S’y ajoutent des États plus petits comme le royaume de **Pergame** des Attalides. Les cités grecques subsistent, mais sous l’ombre des rois, qui les ménagent par le titre d’évergète (bienfaiteur).

## Une société, une culture
Le monde hellénistique repose sur une classe dirigeante gréco-macédonienne et sur des populations locales. La **koinè**, grec commun, sert de langue administrative. Les villes nouvelles (Alexandrie, Antioche) attirent des colons. Les rois pratiquent un **évergétisme** royal et, dans plusieurs royaumes, un culte du souverain. La science s’épanouit à Alexandrie (Euclide, Ératosthène, Archimède à Syracuse).

## La fin : Rome
Rome intervient progressivement. Magnésie du Sipyle (190) affaiblit les Séleucides, la paix d’Apamée (188) les rejette au-delà du Taurus. **Pydna (168)** met fin à la monarchie antigonide ; la Macédoine devient province après 148 et Corinthe est détruite en 146. Le dernier royaume, l’Égypte lagide, disparaît après **Actium (31)** et la mort de Cléopâtre VII (30).

> L’hellénisme est moins une uniformisation qu’un ensemble de rencontres entre le monde grec et les mondes locaux.

!> L’erreur classique : voir en Alexandre un unificateur planifié. Ses intentions sont mal connues, et son empire ne survit pas à sa mort.

## Cas pratique
*Document.* La pierre de **Rosette** porte un décret de prêtres égyptiens de 196 av. J.-C. en l’honneur de Ptolémée V, rédigé en hiéroglyphes, en démotique et en grec. Elle est découverte en 1799 ; Champollion s’en sert pour déchiffrer les hiéroglyphes en 1822.

*Analyse.* Le texte est un document de première main : il montre un roi grec qui gouverne l’Égypte avec le concours du clergé local, lequel lui rend hommage selon les formes traditionnelles. Les trois écritures révèlent la coexistence de deux populations et de deux traditions.

*Conclusion.* Le décret illustre un compromis entre la monarchie lagide et les élites indigènes, plutôt qu’une simple hellénisation. Il est à lire comme un document de propagande royale, produit dans un contexte de troubles internes.`,
          },
          questions: [
            ['Qui invente le terme « hellénistique » en 1833 ?', ['Droysen', 'Mommsen', 'Syme', 'Polybe'], 0, 'Johann Gustav Droysen publie alors son Histoire de l’hellénisme.'],
            ['Quelle bataille de 338 av. J.-C. assure l’hégémonie de Philippe II sur la Grèce ?', ['Chéronée', 'Issos', 'Ipsos', 'Pydna'], 0, 'À Chéronée, Philippe II bat Athènes et Thèbes.'],
            ['Quelle bataille de 331 av. J.-C. brise définitivement l’armée de Darius III ?', ['Granique', 'Gaugamèles', 'Hydaspe', 'Ipsos'], 1, 'Gaugamèles ouvre à Alexandre la route de Babylone et de Suse.'],
            ['Où Alexandre meurt-il en 323 av. J.-C. ?', ['À Babylone', 'À Alexandrie', 'À Pella', 'À Persépolis'], 0, 'Il meurt à Babylone, à trente-deux ans.'],
            ['Comment appelle-t-on les généraux qui se partagent son héritage ?', ['Les Diadoques', 'Les Épigones', 'Les stratèges', 'Les satrapes'], 0, 'Diadoques signifie « successeurs ».'],
            ['Quelle bataille de 301 av. J.-C. consacre l’échec de l’unité de l’empire ?', ['Ipsos', 'Zama', 'Actium', 'Magnésie'], 0, 'Ipsos voit la défaite d’Antigone le Borgne et la fin du rêve unitaire.'],
            ['Quelle dynastie règne sur l’Égypte hellénistique ?', ['Les Séleucides', 'Les Lagides', 'Les Attalides', 'Les Antigonides'], 1, 'Les Lagides descendent de Ptolémée, compagnon d’Alexandre.'],
            ['Quelle ville abrite le Musée et la grande Bibliothèque des Lagides ?', ['Antioche', 'Pergame', 'Alexandrie', 'Pella'], 2, 'Alexandrie est le grand centre savant du monde hellénistique.'],
            ['Quel événement de 168 av. J.-C. met fin à la monarchie antigonide ?', ['La bataille de Pydna', 'La bataille de Cannes', 'La paix d’Apamée', 'La mort d’Alexandre'], 0, 'Paul-Émile bat Persée à Pydna.'],
            ['Quelle date marque la fin du royaume lagide, avec la mort de Cléopâtre VII ?', ['146 av. J.-C.', '31 av. J.-C.', '30 av. J.-C.', '27 av. J.-C.'], 2, 'Après Actium (31), l’Égypte tombe aux mains d’Octave en 30.'],
            ['Pourquoi la pierre de Rosette est-elle précieuse pour l’historien ?', ['Elle livre le même décret en trois écritures, dont le grec', 'Elle raconte la vie d’Alexandre', 'Elle contient les lois de Solon', 'Elle date de l’époque romaine'], 0, 'Le texte grec a permis de déchiffrer les hiéroglyphes et il montre le compromis entre roi et prêtres.'],
            ['La notion d’« hellénisation » est aujourd’hui critiquée parce qu’elle…', ['Ignore la persistance des cultures locales et les échanges', 'Désigne une conquête arabe', 'Concerne seulement Rome', 'Date du XXe siècle'], 0, 'On insiste désormais sur les interactions et les héritages locaux, non sur une diffusion à sens unique.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La crise de la République romaine',
          axe: 'Histoire ancienne — 2e année',
          lecon: {
            titre: 'Des Gracques à Actium : un siècle de guerres civiles (133-31 av. J.-C.)',
            cours: `La République romaine s’effondre en un siècle. Les Romains eux-mêmes, de Salluste à Cicéron, y ont vu une crise morale ; les historiens modernes cherchent des causes structurelles : conquête, inégalités, armée, institutions mal adaptées à un empire.

## Les causes profondes
- **Agraire et sociale** : l’expansion enrichit l’élite, qui accumule de grands domaines (latifundia) ; une partie des petits paysans, appelés longtemps sous les armes, perd ses terres, et la masse des citoyens pauvres s’entasse à Rome.
- **Politique** : l’élite sénatoriale se divise entre **optimates** (défenseurs de la prééminence du Sénat) et **populares** (qui s’appuient sur le peuple et les tribuns) ; ces mots désignent des méthodes, non des partis.
- **Militaire** : les armées de plus en plus longues dépendent de leur général pour la solde et les terres.
- **Provinciale et italienne** : les alliés italiens réclament la citoyenneté.

## Les Gracques
**Tiberius Gracchus**, tribun de la plèbe en 133, propose une loi agraire limitant l’occupation de l’ager publicus ; il est tué lors d’une émeute. Son frère **Caius**, tribun en 123-122, élargit le programme (distributions de blé, colonies, réforme judiciaire) ; il meurt en 121 après le premier sénatus-consulte ultime. Pour la première fois, la violence entre dans la vie politique romaine.

## Marius, Sylla et les armées de clientèle
Le consul **Marius** (107) ouvre le recrutement aux citoyens sans fortune, ce qui lie les légionnaires à leur chef. La **guerre sociale (91-88)** pousse Rome à donner la citoyenneté aux Italiens. Puis les rivalités personnelles dégénèrent : **Sylla** marche sur Rome en 88, devient dictateur de 82 à 79 et renforce le Sénat par une réforme constitutionnelle, sans durablement stabiliser le régime.

## Pompée, Crassus, César
| Date | Événement |
| 73-71 | Révolte de **Spartacus** |
| 63 | Consulat de Cicéron, conjuration de Catilina |
| 60 | Premier triumvirat : accord privé entre Pompée, Crassus et César |
| 58-50 | Conquête des Gaules par César |
| 53 | Mort de Crassus à Carrhes, contre les Parthes |
| 49 | César franchit le Rubicon ; guerre civile |
| 48 | Victoire de César sur Pompée à **Pharsale** |
| 44 | Dictature perpétuelle de César, assassiné aux ides de mars |

## La fin de la République
Après la mort de César, Octave, Antoine et Lépide forment le **second triumvirat** (43), légalisé par la loi Titia. Ils vengent César à **Philippes** (42). Puis Octave et Antoine s’affrontent : la victoire d’Octave à **Actium** (31) ouvre la voie du principat.

## Débats historiographiques
**Ronald Syme**, dans *The Roman Revolution* (1939), lit la crise comme la victoire d’une faction par la prosopographie, c’est-à-dire l’étude des réseaux familiaux et des alliances de l’élite. **Fergus Millar** a défendu, à partir de 1984, une vision plus démocratique de la République, insistant sur le rôle des assemblées populaires. Les historiens discutent aussi de l’idée d’une « fatalité » : la chute était-elle inévitable ?

> La crise ne vient pas d’un seul homme : elle naît de l’écart entre un régime de cité et un empire.

!> L’erreur classique : opposer les populares, « démocrates », aux optimates, « conservateurs », comme deux partis. Ce sont des manières d’agir, au sein d’une même élite.

## Cas pratique
*Sujet problématisé.* « Les Gracques sont-ils des révolutionnaires ? »

*Analyse.* Leur programme est une réforme agraire, appuyée sur une loi plus ancienne, dans l’intérêt, disent-ils, de la défense de Rome. Mais ils contournent le Sénat et passent par le vote du peuple, ce qui choque une partie de l’élite. La riposte violente du Sénat est plus nouvelle que leur programme.

*Conclusion.* Ils ne cherchent pas à renverser la République, mais leur méthode ouvre la brèche d’une violence politique que la République ne saura plus refermer.`,
          },
          questions: [
            ['En quelle année Tiberius Gracchus est-il tribun de la plèbe ?', ['133 av. J.-C.', '121 av. J.-C.', '88 av. J.-C.', '63 av. J.-C.'], 0, 'Son tribunat de 133 s’achève par sa mort violente.'],
            ['Quelle réforme de Marius lie les soldats à leur général ?', ['Il supprime les légions', 'Il ouvre le recrutement aux citoyens sans fortune', 'Il crée une flotte permanente', 'Il impose le service obligatoire à vie'], 1, 'Les légionnaires pauvres attendent solde et terres de leur chef.'],
            ['Quelle guerre de 91 à 88 av. J.-C. conduit à étendre la citoyenneté aux Italiens ?', ['La guerre sociale', 'La guerre servile', 'La guerre de Jugurtha', 'La guerre des Gaules'], 0, 'Les alliés italiens se révoltent pour obtenir la citoyenneté.'],
            ['Quelle charge exceptionnelle Sylla exerce-t-il de 82 à 79 av. J.-C. ?', ['Consul à vie', 'Dictateur', 'Tribun de la plèbe', 'Censeur'], 1, 'Sylla est dictateur pour réformer la constitution.'],
            ['Quels hommes forment le premier triumvirat en 60 av. J.-C. ?', ['Pompée, Crassus, César', 'Octave, Antoine, Lépide', 'Marius, Sylla, Cicéron', 'Caton, Brutus, Cassius'], 0, 'Il s’agit d’un accord privé, non d’une magistrature.'],
            ['Qui meurt à Carrhes en 53 av. J.-C. ?', ['Pompée', 'Crassus', 'Antoine', 'Brutus'], 1, 'Crassus est vaincu et tué par les Parthes.'],
            ['Quelle bataille de 48 av. J.-C. oppose César à Pompée ?', ['Pharsale', 'Philippes', 'Actium', 'Zama'], 0, 'César l’emporte à Pharsale, en Thessalie.'],
            ['Que signifie la date des ides de mars 44 av. J.-C. ?', ['L’assassinat de César', 'Le début de la guerre sociale', 'La victoire d’Actium', 'La mort de Cicéron'], 0, 'César est assassiné au Sénat le 15 mars 44.'],
            ['Quelle bataille de 42 av. J.-C. permet aux triumvirs de vaincre les assassins de César ?', ['Philippes', 'Pharsale', 'Cannes', 'Pydna'], 0, 'Octave et Antoine y battent Brutus et Cassius.'],
            ['Quelle bataille de 31 av. J.-C. donne la victoire à Octave sur Antoine ?', ['Actium', 'Zama', 'Cannes', 'Mutina'], 0, 'Actium clôt un siècle de guerres civiles.'],
            ['Qui sont les populares ?', ['Un parti organisé', 'Des sénateurs qui s’appuient sur le peuple et les tribuns', 'Les soldats de Marius', 'Les plébéiens pauvres seuls'], 1, 'C’est une méthode politique, non un parti structuré.'],
            ['Quelle méthode Ronald Syme utilise-t-il dans The Roman Revolution ?', ['La prosopographie, l’étude des réseaux de l’élite', 'La statistique des monnaies', 'L’archéologie sous-marine', 'La philologie homérique'], 0, 'Il lit la fin de la République comme une lutte de factions et de familles.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Auguste et le principat',
          axe: 'Histoire ancienne — 2e année',
          lecon: {
            titre: 'Une monarchie qui ne dit pas son nom : Auguste fonde le principat',
            cours: `Vainqueur d’Actium (31 av. J.-C.), Octave règne seul sur le monde romain jusqu’à sa mort en 14 apr. J.-C. Il invente un régime nouveau, le **principat**, qui garde la façade républicaine : il se dit **princeps**, « premier des citoyens ». L’historien se demande comment une monarchie de fait a pu s’imposer sous les apparences d’une restauration.

## Les étapes de l’installation
- **28-27 av. J.-C.** : Octave célèbre le retour à la légalité. En **janvier 27**, il dit rendre ses pouvoirs au Sénat et au peuple ; le Sénat lui décerne le surnom d’**Augustus**, tout en lui confiant, pour dix ans renouvelables, les provinces où stationnent les légions.
- **23 av. J.-C.** : il reçoit la **puissance tribunicienne** (sans être tribun) et un **imperium** proconsulaire supérieur à celui des autres gouverneurs.
- **12 av. J.-C.** : il devient **grand pontife** (pontifex maximus).
- **2 av. J.-C.** : le titre de **père de la patrie** lui est attribué.

Ses pouvoirs sont légaux ; c’est leur accumulation qui est inédite. Il ne prend jamais le titre de roi, honni depuis 509.

## Les piliers du régime
| Domaine | Mesures |
| Armée | Légions permanentes (une trentaine à l’origine, réduites à 25 après le désastre de Varus), solde et retraite financées par l’**aerarium militare** (6 apr. J.-C.) |
| Capitale | Préfet de la ville, cohortes urbaines, **vigiles** contre les incendies, **garde prétorienne** |
| Provinces | Provinces du peuple (gouvernées par des proconsuls) et provinces impériales (légats choisis par Auguste) |
| Ordres | Sénat épuré, ordre équestre associé à l’administration (préfet d’Égypte, préfet du prétoire) |
| Société | Lois de 18 av. J.-C. sur le mariage et les mœurs, restauration religieuse |

L’**Égypte**, riche en blé, est placée sous administration personnelle du prince, avec un préfet de rang équestre.

## Propagande et image
Auguste mobilise tous les médias : monnaies, monuments (l’**Ara Pacis**, 13-9 av. J.-C.), poésie (Virgile, Horace, Properce), architecture (le forum d’Auguste). Le thème de la **Pax Augusta** célèbre la paix après les guerres civiles ; elle repose pourtant sur une armée puissante et de nombreuses campagnes aux frontières. Les **Res Gestae Divi Augusti**, texte rédigé par Auguste et gravé à son mausolée, nous sont surtout connues par une copie bilingue d’Ancyre (Ankara) ; c’est un bilan officiel de son règne, non un récit neutre.

## Frontières et succession
Après la conquête de l’Espagne du Nord et des Alpes, Rome pousse jusqu’au Danube et tente la Germanie. En **9 apr. J.-C.**, le gouverneur **Varus** perd trois légions à **Teutobourg** : Auguste renonce à la Germanie au-delà du Rhin. La question de la succession domine la fin du règne : Tibère, son beau-fils, lui succède en 14. Naît ainsi la dynastie **julio-claudienne**, qui s’achève avec Néron (68).

## Interprétations
Tacite, au début des *Annales*, juge qu’Auguste a attiré les Romains par le repos et la paix pour mieux les asservir. L’historiographie moderne (Syme) y voit la victoire d’un chef de parti. D’autres soulignent le consensus réel dont il a bénéficié : le régime est accepté parce qu’il met fin aux guerres civiles et ménage l’élite.

> Le principat est une monarchie déguisée en République restaurée.

!> L’erreur classique : dater l’Empire de 27 av. J.-C. comme si Auguste s’était proclamé empereur. Les Romains ne parlent pas d’« empire » au sens de régime ; le mot imperator désigne un titre militaire.

## Cas pratique
*Document.* Les Res Gestae Divi Augusti énumèrent les actions du prince : il écrit avoir transféré le pouvoir au Sénat et au peuple en 27, et affirme avoir surpassé tous les autres en autorité tout en n’ayant pas plus de pouvoir que ses collègues dans chaque magistrature.

*Analyse.* L’auteur est Auguste lui-même, à la fin de sa vie : le texte est un bilan rédigé à sa gloire, destiné à l’opinion romaine. Il insiste sur la légalité et le consensus, et passe sous silence les proscriptions de 43.

*Conclusion.* Le document est précieux pour connaître l’image que le prince veut donner, mais il doit être confronté à Suétone, Tacite, Dion Cassius et aux monnaies pour mesurer la réalité du pouvoir.`,
          },
          questions: [
            ['Quel surnom le Sénat décerne-t-il à Octave en janvier 27 av. J.-C. ?', ['Augustus', 'Imperator', 'Rex', 'Dictator'], 0, 'Augustus a une résonance religieuse, sans connotation royale.'],
            ['Que signifie le mot princeps ?', ['Premier des citoyens', 'Roi', 'Chef des armées seulement', 'Gouverneur de province'], 0, 'Le prince est le premier parmi des citoyens théoriquement égaux.'],
            ['Quel pouvoir Auguste reçoit-il en 23 av. J.-C., sans être tribun ?', ['La puissance tribunicienne', 'La dictature', 'La censure à vie', 'Le consulat à vie'], 0, 'Elle lui donne notamment le droit de veto et l’inviolabilité.'],
            ['Quelle fonction religieuse Auguste prend-il en 12 av. J.-C. ?', ['Vestale', 'Grand pontife', 'Augure', 'Flamine de Jupiter'], 1, 'Il devient pontifex maximus à la mort de Lépide.'],
            ['Quel texte est rédigé par Auguste lui-même et connu par la copie d’Ancyre ?', ['Les Annales', 'Les Res Gestae Divi Augusti', 'Les Vies parallèles', 'Ab Urbe condita'], 1, 'C’est le bilan officiel de son règne, gravé à son mausolée.'],
            ['Quelle institution finance la solde et la retraite des soldats à partir de 6 apr. J.-C. ?', ['L’aerarium militare', 'Le fiscus', 'Le tribut des alliés', 'La censure'], 0, 'Elle stabilise l’armée professionnelle.'],
            ['Quelle défaite de 9 apr. J.-C. fait renoncer Auguste à la Germanie au-delà du Rhin ?', ['Teutobourg (Varus)', 'Carrhes', 'Cannes', 'Pydna'], 0, 'Varus y perd trois légions.'],
            ['Quel monument célèbre la Pax Augusta ?', ['L’Ara Pacis', 'Le Colisée', 'Le Panthéon d’Hadrien', 'La colonne Trajane'], 0, 'L’Ara Pacis est consacré entre 13 et 9 av. J.-C.'],
            ['Quel pays est gouverné par un préfet de rang équestre, sous administration personnelle du prince ?', ['La Gaule', 'L’Égypte', 'L’Hispanie', 'La Sicile'], 1, 'L’Égypte, riche en blé, est une province réservée.'],
            ['Quelle dynastie suit Auguste ?', ['Les Flaviens', 'Les Julio-Claudiens', 'Les Antonins', 'Les Sévères'], 1, 'Tibère, Caligula, Claude et Néron en sont les princes.'],
            ['Pourquoi les Res Gestae ne peuvent-elles pas être lues comme un récit neutre ?', ['Elles sont un bilan écrit par Auguste pour sa propre gloire', 'Elles sont une œuvre grecque', 'Elles datent du IIIe siècle', 'Elles sont anonymes'], 0, 'L’auteur est juge et partie, ce qui impose la critique du document.'],
            ['Pourquoi Auguste ne prend-il jamais le titre de roi ?', ['Parce que la royauté est honnie depuis la chute de Tarquin', 'Parce que le Sénat l’interdit à Rome pour dix ans', 'Parce que Rome est une démocratie directe', 'Parce que ce titre est réservé aux dieux'], 0, 'La haine de la royauté, héritée de 509, impose de préserver les apparences républicaines.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La religion des Grecs et des Romains',
          axe: 'Histoire ancienne — 2e année',
          lecon: {
            titre: 'Polythéismes civiques : rites, sanctuaires et cités',
            cours: `Les religions grecque et romaine sont des **polythéismes**. Elles ne connaissent ni Église, ni dogme, ni livre révélé : elles reposent sur des **rites** accomplis dans le cadre de la cité. L’historien parle d’**orthopraxie** (le bon geste) plutôt que d’orthodoxie (la bonne croyance). Il faut éviter de projeter sur elles les catégories du christianisme.

## Dieux, rites, sanctuaires en Grèce
- **Panthéon** : Zeus, Héra, Athéna, Apollon, Artémis, Poséidon, Déméter, Dionysos… dont les « douze dieux » ; chaque cité a ses divinités poliades (Athéna à Athènes) et ses héros.
- **Rites** : le **sacrifice** (thusia) d’un animal suivi d’un repas partagé, la **libation**, la procession, la prière, l’offrande votive.
- **Sanctuaires** : lieux délimités (le **temenos**), dont le temple abrite la statue du dieu et dont l’autel, à l’extérieur, sert aux sacrifices.
- **Fêtes** : Panathénées à Athènes, Dionysies, concours panhelléniques à Olympie, Delphes, Corinthe et Némée.
- **Oracles et mystères** : la Pythie d’**Apollon à Delphes** répond aux consultations des cités et des particuliers ; les **mystères d’Éleusis**, consacrés à Déméter et Coré, offrent aux initiés une espérance après la mort. Le contenu précis de l’initiation reste mal connu, car il était tenu secret.

## La religion romaine
Les Romains attendent des dieux la **pax deorum**, le bon accord avec eux, que garantit l’exacte exécution des rites : c’est la logique du **do ut des**, « je donne pour que tu donnes ».
| Collège ou prêtre | Rôle |
| **Pontifes** | Surveillent le calendrier, le droit sacré et les rites ; le **grand pontife** les préside |
| **Augures** | Interprètent les signes, notamment le vol des oiseaux, avant toute décision publique |
| **Haruspices** | Lisent les entrailles et les prodiges, d’origine étrusque |
| **Vestales** | Six prêtresses qui entretiennent le feu de Vesta |
| **Flamines** | Prêtres de divinités particulières, dont Jupiter |

Les prêtrises sont des charges tenues par des magistrats et des sénateurs : **religion et politique sont inséparables**. Le Capitole, avec **Jupiter Optimus Maximus**, est le grand centre de la cité.

## Ouverture et contrôle
Rome accueille des cultes étrangers sous contrôle : **Cybèle** (la Magna Mater) en 205-204 av. J.-C. lors de la guerre contre Hannibal, puis **Isis**, **Mithra** et d’autres cultes à mystères, plus individuels. Quand un culte paraît menaçant, le Sénat réprime : l’affaire des **Bacchanales** (186 av. J.-C.) en est l’exemple.

## Empire et culte impérial
Sous l’Empire, le **culte impérial** associe le prince aux honneurs divins : dans les provinces grecques, on adore le souverain vivant ; à Rome, la divinisation (apothéose) concerne les empereurs défunts. Ce culte est un lien politique et civique, non l’expression d’une foi intime.

## Débats historiographiques
L’idée d’une « religion civique » (**polis religion**, thèse défendue notamment par Christiane Sourvinou-Inwood) souligne que la religion est inséparable de la cité. Elle est discutée : des historiens montrent l’importance de la piété individuelle, des associations privées et des cultes à mystères. Le terme de « croyance » lui-même est débattu pour l’Antiquité.

> Dans la cité antique, on ne « croit » pas d’abord : on fait ce qu’il faut, au bon moment, avec les bonnes personnes.

!> L’erreur classique : voir dans le polythéisme gréco-romain une religion de pure mythologie, sans pratique, ou au contraire une « Église » avec clergé professionnel et dogme.

## Cas pratique
*Document.* Le **sénatus-consulte des Bacchanales** de 186 av. J.-C., connu par l’inscription de bronze trouvée à Tiriolo (Calabre) et par le récit de Tite-Live (livre XXXIX), interdit les associations bachiques privées en Italie, sauf autorisation du Sénat.

*Analyse.* L’inscription est une source de première main, document officiel du Sénat à l’intention des Italiens. Le récit de Tite-Live, écrit sous Auguste, dramatise l’affaire. Le Sénat ne condamne pas Bacchus, qui a ses autels à Rome, mais des assemblées secrètes qu’il ne contrôle pas.

*Conclusion.* La répression montre que la cité tolère les cultes étrangers tant qu’ils restent dans son cadre et sous son contrôle : la religion est un enjeu politique.`,
          },
          questions: [
            ['Que signifie l’orthopraxie dans les religions antiques ?', ['L’exactitude du geste rituel', 'La croyance au dogme', 'La lecture d’un livre sacré', 'Le rejet des rites'], 0, 'Ce qui compte est l’accomplissement correct des rites.'],
            ['Comment s’appelle l’espace délimité d’un sanctuaire grec ?', ['Le temenos', 'L’agora', 'La chôra', 'Le gymnase'], 0, 'Le temenos est l’enceinte sacrée dont le temple et l’autel font partie.'],
            ['Quel dieu parle par la Pythie à Delphes ?', ['Zeus', 'Apollon', 'Poséidon', 'Dionysos'], 1, 'La Pythie est la prêtresse d’Apollon.'],
            ['À quelle divinité sont consacrés les mystères d’Éleusis ?', ['Déméter', 'Athéna', 'Isis', 'Mithra'], 0, 'Déméter et sa fille Coré (Perséphone) en sont les déesses.'],
            ['Que désigne la pax deorum à Rome ?', ['Le bon accord entre les dieux et la cité', 'Un traité entre deux cités', 'Une trêve olympique', 'Un impôt religieux'], 0, 'Elle est maintenue par le respect des rites.'],
            ['Quels prêtres interprètent le vol des oiseaux avant une décision publique ?', ['Les pontifes', 'Les augures', 'Les Vestales', 'Les flamines'], 1, 'Les augures consultent les auspices.'],
            ['Quelle déesse est entretenue par les Vestales ?', ['Vesta', 'Junon', 'Cérès', 'Minerve'], 0, 'Elles entretiennent le feu de Vesta, symbole de la cité.'],
            ['Quel culte est introduit à Rome en 205-204 av. J.-C., pendant la guerre contre Hannibal ?', ['Celui de Cybèle', 'Celui d’Isis', 'Celui de Mithra', 'Celui du Christ'], 0, 'La Magna Mater arrive d’Asie Mineure.'],
            ['Quelle affaire de 186 av. J.-C. est liée à une répression d’un culte privé ?', ['Les Bacchanales', 'Les Lupercales', 'Les Saturnales', 'Les Panathénées'], 0, 'Le Sénat interdit les associations bachiques non autorisées.'],
            ['Le culte impérial est avant tout…', ['Une expression d’une foi intime obligatoire', 'Un lien civique et politique entre les sujets et le prince', 'Un monothéisme', 'Une religion privée des élites'], 1, 'Il manifeste la loyauté envers le souverain plus qu’une croyance personnelle.'],
            ['Que soutient la thèse de la polis religion ?', ['La religion est indissociable de la cité', 'La religion grecque est purement individuelle', 'Les Grecs n’ont pas de rites', 'Les cultes sont tous venus d’Orient'], 0, 'Elle fait de la religion une dimension de la vie civique, thèse discutée aujourd’hui.'],
            ['Pourquoi le récit de Tite-Live sur les Bacchanales demande-t-il précaution ?', ['Il est écrit sous Auguste, bien après les faits, et dramatise l’affaire', 'Il est contemporain de 186', 'Il est écrit par un témoin direct', 'Il n’existe qu’en grec'], 0, 'Tite-Live écrit environ un siècle et demi après les faits : il faut le confronter à l’inscription de Tiriolo.'],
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
