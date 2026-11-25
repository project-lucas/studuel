// SOURCES ET SCIENCES AUXILIAIRES — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-sciences-auxiliaires`, classe « L2 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-sciences-auxiliaires',
  nom: 'Sources et sciences auxiliaires',

  titreMigration: 'SOURCES ET SCIENCES AUXILIAIRES L2 HISTOIRE — PALÉOGRAPHIE, ÉPIGRAPHIE, ARCHIVES ET LEUR CLASSEMENT (3 chapitres)',

  motif: `Contenu de la matière hist-sciences-auxiliaires de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Trois chapitres : la paléographie ; l’épigraphie ; les archives et leur classement.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La paléographie',
          axe: 'Sources et sciences auxiliaires — 2e année',
          lecon: {
            titre: 'Lire les écritures anciennes : formes, abréviations, supports',
            cours: `La **paléographie** (du grec *palaios*, ancien, et *graphein*, écrire) est la science qui étudie les **écritures anciennes** : elle apprend à les **déchiffrer**, à les **dater** et à les **situer**. Elle est une discipline auxiliaire de l’histoire, mais aussi un outil de critique des sources : une écriture peut trahir un faux ou une copie tardive. Elle se développe à partir des travaux du bénédictin **Jean Mabillon** (*De re diplomatica*, 1681), qui fonde la critique des écritures.

## Les écritures latines : repères
| Écriture | Période | Caractères |
| **Capitale** (romaine) | Antiquité | Lettres majuscules, droites, gravées ou écrites ; modèle des inscriptions |
| **Onciale** et **semi-onciale** | IVe-VIIIe siècle | Lettres arrondies, utilisées pour les livres |
| **Cursive** | Antiquité et haut Moyen Âge | Écriture rapide des actes et des lettres, difficile à lire |
| **Minuscule caroline** | À partir de la fin du VIIIe siècle | Claire, régulière, diffusée sous Charlemagne et ses successeurs ; ancêtre de nos minuscules |
| **Gothique** | XIIe-XVe siècle | Lettres anguleuses, resserrées, nombreuses abréviations ; variétés (textura, cursive, bâtarde) |
| **Humanistique** | XVe siècle | Retour à une écriture claire, inspirée de la caroline, créée à Florence par des humanistes ; fonde l’écriture romaine d’imprimerie |

Après l’invention de l’imprimerie à caractères mobiles par **Gutenberg** (vers 1450), l’écriture manuscrite continue d’exister pour les actes, la correspondance, les archives. En France, aux XVIe-XVIIe siècles, l’écriture dite « secrétaire » domine les actes avant l’écriture ronde du XVIIIe siècle.

## Les abréviations
Le copiste gagne du temps et de la place en abrégeant. Les principaux procédés :
- **suspension** : on garde le début du mot (« ep » pour episcopus) ;
- **contraction** : on garde le début et la fin (« dns » pour dominus) ;
- **signes spéciaux** : un trait ou tilde au-dessus de la lettre indique une omission ; des signes conventionnels remplacent des syllabes (une boucle pour « us », un signe barré pour « per » ou « pro ») ;
- **sigles** : lettres initiales de formules courantes.

Savoir **résoudre** une abréviation demande de connaître le latin, les formules et le contexte.

## Les supports et le livre
- **Papyrus** : en Égypte, utilisé dans l’Antiquité et jusqu’au haut Moyen Âge ;
- **Parchemin** : peau d’animal préparée, support dominant au Moyen Âge pour les livres et actes importants ;
- **Papier** : fabriqué à partir de chiffons, connu en Occident à partir du XIIe siècle et fabriqué en Italie dès le XIIIe siècle (Fabriano), il se répand ensuite largement ; on étudie les **filigranes** (marques visibles par transparence) pour le dater (*filigranologie*).

Le **codex** (cahiers cousus et reliés) remplace progressivement le **volumen** (rouleau) à partir des premiers siècles de notre ère. L’étude matérielle du livre manuscrit (cahiers, réglure, reliure, décor) relève de la **codicologie**, discipline voisine. Les manuscrits sont produits dans des **scriptoria** monastiques puis dans des ateliers urbains laïcs, et certains sont enluminés.

## Méthode de lecture
1. **Observer** le document : support, mise en page, état.
2. **Identifier** la famille d’écriture et la période.
3. **Repérer** les lettres ambiguës (par exemple u, n, m, i en écriture gothique, faites de traits verticaux semblables).
4. **Résoudre** les abréviations en fonction du contexte.
5. **Transcrire** selon des règles explicites : transcription **diplomatique** (fidèle à l’original) ou **normalisée** (ponctuation et majuscules modernisées). L’École nationale des chartes publie des conseils pour l’édition des textes médiévaux.
6. **Dater** et situer par recoupement : écriture, support, filigrane, contenu.

## Limites
La paléographie ne donne pas de date précise : l’écriture évolue lentement, et un scribe âgé peut conserver les formes de sa jeunesse. On ne date jamais un manuscrit sur la seule écriture ; on fait converger plusieurs indices.

> Lire une écriture ancienne, c’est reconstituer un code partagé entre des scribes et leurs lecteurs.

!> L’erreur classique : croire qu’une écriture est un indice de date exact, ou lire une abréviation sans tenir compte du contexte, ce qui donne des contresens.

## Cas pratique
*Situation.* Un manuscrit sur parchemin, en écriture gothique, contient une formule abrégée « dns » surmontée d’un trait.

*Analyse.* Le trait indique une abréviation par contraction : « dns » se lit **dominus**, « seigneur ». Le contexte (acte de donation, formule d’adresse à un seigneur) le confirme. L’écriture gothique et le parchemin orientent vers le XIIIe ou XIVe siècle, hypothèse à confirmer par d’autres indices.

*Conclusion.* La lecture combine reconnaissance d’une écriture, résolution d’abréviations et recoupement avec le contexte, sans certitude sur la date à partir de la seule écriture.`,
          },
          questions: [
            ['Que signifie le mot paléographie ?', ['Étude des écritures anciennes', 'Étude des monnaies', 'Étude des sceaux', 'Étude des fossiles'], 0, 'Du grec palaios, ancien, et graphein, écrire.'],
            ['Qui fonde la critique des écritures avec De re diplomatica ?', ['Jean Mabillon', 'Lorenzo Valla', 'Marc Bloch', 'Charles Seignobos'], 0, 'L’ouvrage date de 1681.'],
            ['Quelle écriture, claire et régulière, se diffuse à partir de la fin du VIIIe siècle ?', ['La minuscule caroline', 'La capitale romaine', 'La gothique', 'La cursive romaine'], 0, 'Elle est l’ancêtre de nos minuscules.'],
            ['Quelle écriture anguleuse domine du XIIe au XVe siècle ?', ['La gothique', 'L’onciale', 'La caroline', 'L’humanistique'], 0, 'Elle comporte de nombreuses abréviations.'],
            ['Dans quelle ville est créée l’écriture humanistique au XVe siècle ?', ['Florence', 'Paris', 'Cologne', 'Londres'], 0, 'Des humanistes reviennent à une écriture plus claire.'],
            ['Que désigne une suspension ?', ['Une abréviation qui garde le début du mot', 'Un trait décoratif', 'Un sceau', 'Une signature'], 0, 'On abrège en supprimant la fin du mot.'],
            ['Comment se lit l’abréviation « dns » ?', ['Dominus', 'Deus', 'Donatio', 'Decanus'], 0, 'C’est une contraction de dominus avec un trait d’abréviation.'],
            ['Quel support domine pour les livres et actes importants au Moyen Âge ?', ['Le parchemin', 'Le papyrus', 'Le papier numérique', 'La tablette de cire seule'], 0, 'Le papier ne se répand que progressivement.'],
            ['Que désignent les filigranes ?', ['Des marques visibles par transparence dans le papier, utiles pour dater', 'Des décors de couverture', 'Des signatures de copistes', 'Des sceaux de cire'], 0, 'Leur étude est la filigranologie.'],
            ['Quelle étude porte sur la matérialité du livre manuscrit ?', ['La codicologie', 'La diplomatique', 'La numismatique', 'La sigillographie'], 0, 'Elle examine cahiers, réglure, reliure, décor.'],
            ['Qu’est-ce qu’une transcription diplomatique ?', ['Une transcription fidèle à l’original', 'Une traduction en français moderne', 'Un résumé', 'Une photographie'], 0, 'Elle conserve les formes du texte original.'],
            ['Pourquoi ne peut-on pas dater un manuscrit sur la seule écriture ?', ['L’écriture évolue lentement et peut être conservée par un scribe âgé', 'Les écritures n’évoluent pas', 'Toutes les écritures sont identiques', 'Les manuscrits n’ont pas d’écriture'], 0, 'Il faut croiser avec le support, le filigrane et le contenu.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’épigraphie',
          axe: 'Sources et sciences auxiliaires — 2e année',
          lecon: {
            titre: 'Lire la pierre et le bronze : inscriptions grecques et latines',
            cours: `L’**épigraphie** (du grec *epigraphê*, inscription) est l’étude des **inscriptions** gravées sur des supports durables : pierre, bronze, mais aussi métal, os, céramique. Elle est une source majeure pour l’Antiquité, mais aussi pour le Moyen Âge. Une inscription est un document **de première main**, produit à l’époque, destiné à être vu.

## Les grandes familles d’inscriptions
| Type | Exemples |
| **Honorifiques** | Dédicaces à un personnage, à un empereur, à un bienfaiteur |
| **Funéraires** | Épitaphes, stèles, sarcophages : informations sur l’état civil, le métier, la famille |
| **Votives et religieuses** | Remerciements à un dieu, règlements de sanctuaires |
| **Publiques et juridiques** | Lois, décrets, traités, listes de magistrats, comptes publics |
| **Milliaires** | Bornes routières donnant le nom de l’empereur et la distance |
| **Instrumentum domesticum** | Marques sur amphores, tuiles, lampes, graffiti |
| **Defixiones** | Tablettes de plomb de malédiction, adressées aux puissances infernales |

Exemples célèbres : le **décret de Rosette** (196 av. J.-C.), les **Res Gestae** d’Auguste (copie bilingue d’Ancyre), la **Table claudienne de Lyon** (bronze portant un discours de l’empereur Claude de 48 apr. J.-C. au Sénat, découverte à Lyon en 1528), l’**édit du Maximum** de Dioclétien (301).

## Les corpus
Les inscriptions sont réunies dans des **corpus** :
- ***Corpus Inscriptionum Graecarum*** (Boeckh, 1825) puis ***Inscriptiones Graecae*** (IG) ;
- ***Corpus Inscriptionum Latinarum*** (**CIL**), entreprise de l’Académie de Berlin lancée par **Theodor Mommsen** dans les années 1850 ;
- ***L’Année épigraphique*** (depuis 1888) recense les nouveautés ;
- le ***Supplementum Epigraphicum Graecum*** (SEG) ;
- des bases de données en ligne.

## Lire une inscription
Une inscription latine est écrite en capitales, sans espaces systématiques, avec de nombreuses **abréviations** et des **ligatures**. L’épigraphiste en fait une **transcription** puis une **restitution** :
- les **parenthèses rondes** indiquent le développement d’une abréviation : D(is) M(anibus) ;
- les **crochets droits** indiquent des lettres perdues restituées par l’éditeur ;
- on précise la **lecture**, la **traduction**, le **commentaire**, la **datation**.

Une formule funéraire très courante : **D M** (Dis Manibus, « aux dieux Mânes »), suivi du nom du défunt, de son âge (« vixit annis »), puis de **H S E** (hic situs est, « il repose ici »).

## L’onomastique et le cursus
Un citoyen romain porte les **tria nomina** : prénom (praenomen), nom de famille (nomen), surnom (cognomen), parfois la filiation et la **tribu**. Les inscriptions honorifiques énumèrent le **cursus honorum** d’un notable : questure, préture, consulat, ainsi que ses fonctions militaires ou provinciales. Elles permettent d’étudier l’administration de l’empire, les carrières, les élites locales.

## Ce que l’épigraphie apporte
- l’**histoire sociale** : esclaves, affranchis, métiers, familles ;
- l’**histoire politique et administrative** : lois, décrets, titulature impériale, institutions des cités ;
- l’**histoire religieuse** : cultes, associations ;
- les **langues**, l’**onomastique** ;
- la **vie quotidienne** : petits métiers, graffiti, marques.

## Limites et débats
Les inscriptions sont conservées par **hasard** et de manière très inégale ; elles sont souvent mutilées, remployées, déplacées. Elles reflètent l’image que les commanditaires veulent donner : une épitaphe flatte, un décret honorifique célèbre. L’historien américain **Ramsay MacMullen** (1982) a parlé d’**« habitude épigraphique »** : la quantité d’inscriptions varie selon les époques et les régions en fonction d’une **mode** de graver, et non seulement selon la population ou la richesse. Le nombre d’inscriptions latines augmente fortement au Haut-Empire avant de diminuer au IIIe siècle, ce qui ne reflète pas directement l’histoire démographique.

> Une inscription est un texte public : elle dit ce que quelqu’un a voulu faire savoir, à un moment précis.

!> L’erreur classique : tirer des statistiques d’un corpus d’inscriptions comme s’il était représentatif de la société entière. Il l’est très partiellement.

## Cas pratique
*Document.* Une épitaphe latine de forme courante : D(is) M(anibus), nom du défunt, âge au décès (vixit annis…), dédicant (épouse ou affranchi), H(ic) S(itus) E(st).

*Analyse.* L’épigraphiste développe les abréviations, identifie le statut du défunt par ses noms (nom de famille, surnom, éventuellement filiation, mention d’affranchi), note l’âge et la relation avec le dédicant. La pierre donne des indices sur la famille et le niveau de vie, mais le choix de l’épitaphe est celui du dédicant, qui met en avant les qualités et la piété.

*Conclusion.* L’épitaphe informe sur la démographie, la famille et les mentalités, avec les biais d’un document funéraire destiné à honorer.`,
          },
          questions: [
            ['Qu’est-ce que l’épigraphie ?', ['L’étude des inscriptions', 'L’étude des écritures sur papier', 'L’étude des monnaies', 'L’étude des sceaux'], 0, 'Elle étudie les textes gravés sur des supports durables.'],
            ['Que signifie l’abréviation D M ?', ['Dis Manibus, aux dieux Mânes', 'Divus Maximus', 'Dominus Magnus', 'De Marco'], 0, 'C’est la formule d’ouverture de nombreuses épitaphes.'],
            ['Que signifie H S E ?', ['Hic situs est, il repose ici', 'Hoc senatus edixit', 'Honor sacerdotis eius', 'Herculi sacrum erexit'], 0, 'Formule funéraire courante.'],
            ['Quel corpus recueille les inscriptions latines ?', ['Le Corpus Inscriptionum Latinarum', 'Les Inscriptiones Graecae', 'La Patrologie latine', 'Le Digeste'], 0, 'Il a été lancé par Mommsen à Berlin.'],
            ['Qui lance le CIL dans les années 1850 ?', ['Theodor Mommsen', 'Marc Bloch', 'Jean Mabillon', 'August Boeckh'], 0, 'Mommsen en dirige l’entreprise à l’Académie de Berlin.'],
            ['Que désigne un milliaire ?', ['Une borne routière inscrite', 'Une tablette de malédiction', 'Un décret athénien', 'Une marque sur amphore'], 0, 'Elle indique l’empereur et la distance.'],
            ['Que sont les defixiones ?', ['Des tablettes de malédiction', 'Des décrets de cité', 'Des lois impériales', 'Des listes de consuls'], 0, 'Elles sont souvent en plomb.'],
            ['Quelle découverte de 1528 à Lyon porte un discours de l’empereur Claude ?', ['La Table claudienne', 'La pierre de Rosette', 'L’édit du Maximum', 'Le Monumentum Ancyranum'], 0, 'La table de bronze reproduit un discours de 48 apr. J.-C.'],
            ['Que désignent les tria nomina ?', ['Les trois éléments du nom d’un citoyen romain', 'Les trois pouvoirs de l’État', 'Les trois ordres', 'Les trois provinces gauloises'], 0, 'Prénom, nom de famille et surnom.'],
            ['Comment note-t-on en général le développement d’une abréviation dans une édition ?', ['Entre parenthèses rondes', 'En gras', 'En italique obligatoire', 'Par un astérisque'], 0, 'On écrit par exemple D(is) M(anibus).'],
            ['Que désigne l’habitude épigraphique selon MacMullen ?', ['La mode de graver, qui varie selon les époques et lieux', 'La passion pour la lecture', 'Une loi romaine', 'Un style d’écriture'], 0, 'Le nombre d’inscriptions dépend aussi de pratiques culturelles.'],
            ['Pourquoi un corpus d’inscriptions n’est-il pas représentatif de toute la société ?', ['Les inscriptions sont conservées par hasard et reflètent surtout ceux qui pouvaient graver', 'Elles sont toutes fausses', 'Elles ne concernent que les esclaves', 'Elles n’existent qu’à Rome'], 0, 'Le hasard et les choix des commanditaires créent des biais.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les archives et leur classement',
          axe: 'Sources et sciences auxiliaires — 2e année',
          lecon: {
            titre: 'Produire, conserver, classer, communiquer : l’archivistique',
            cours: `En droit français, les **archives** sont l’ensemble des documents, quels que soient leur date, leur forme et leur support, produits ou reçus par une personne physique ou morale, un service ou un organisme public ou privé, dans l’exercice de son activité (Code du patrimoine). L’**archivistique** est la discipline qui s’occupe de leur collecte, de leur tri, de leur classement, de leur conservation et de leur communication. Pour l’historien, comprendre comment une archive est produite et classée est une condition de la critique.

## Les trois âges des archives
| Âge | Utilisation | Lieu habituel |
| **Archives courantes** | Usage quotidien par le service producteur | Service |
| **Archives intermédiaires** | Conservation provisoire, usage rare, délais légaux | Local de pré-archivage |
| **Archives définitives** (historiques) | Conservation permanente, valeur historique | Service d’archives |

Entre les deux dernières étapes, un **tri** (évaluation, **élimination** réglementaire) conserve une faible part des documents produits ; aucun historien ne peut donc travailler sans penser à ce qui n’a pas été gardé.

## Les institutions
- Les **Archives nationales**, nées pendant la Révolution (1790), conservent les archives de l’État central. Elles sont réparties entre Paris (Hôtel de Soubise), **Pierrefitte-sur-Seine** (ouvert en 2013, pour les fonds postérieurs à 1789), Fontainebleau (archives contemporaines) et Roubaix (archives du monde du travail).
- Les **Archives départementales**, créées en 1796 à l’échelle de chaque département, conservent notamment l’état civil, les registres paroissiaux, les archives judiciaires, notariales, préfectorales.
- Les **archives communales**, les archives diplomatiques, le **Service historique de la Défense** (Vincennes), les archives privées (familles, entreprises, associations).

La loi du **3 janvier 1979** puis celle du **15 juillet 2008** organisent l’accès : les archives publiques sont en principe **communicables de plein droit**, avec des **délais** plus longs (de 25 à 100 ans selon les cas) pour protéger la vie privée, la défense nationale, les procédures judiciaires. Des **dérogations** peuvent être demandées. Le portail **FranceArchives** (2017) donne un accès commun aux instruments de recherche.

## Le classement : deux principes fondateurs
- **Respect des fonds** : formulé par **Natalis de Wailly** dans la circulaire de **1841**, il impose de ne pas mélanger les documents de producteurs différents. Un **fonds** est l’ensemble des documents produits par un même organisme ou une même personne ;
- **Respect de l’ordre primitif** : on conserve l’ordre dans lequel le producteur avait classé ses papiers, car cet ordre est lui-même une information.

Le classement permet de comprendre qui a produit les documents, dans quel but, de quelle manière.

## Les cadres de classement
Les archives départementales anciennes sont classées par **séries** désignées par des lettres :
| Période | Séries | Contenu |
| Ancien Régime | **A à I** | A actes du pouvoir souverain ; B cours et juridictions ; C administrations provinciales ; G clergé séculier ; H clergé régulier |
| Révolution | **L** | Administrations de la période 1790-an VIII |
| Époque contemporaine (1800-1940) | **K à Z** | M administration générale et économie ; O administration communale ; P finances ; R affaires militaires ; S travaux publics ; T instruction publique ; U justice ; Z sous-préfectures |
| Depuis 1940 | **W** | Versements récents |

Les documents entrés par dons ou achats, hors versements, sont généralement rangés en série **J**. Une **cote** (lettre, numéro) permet d’identifier un document précisément. Elle doit toujours figurer dans les références.

## Les instruments de recherche
Pour s’orienter, on consulte un **état des fonds**, puis des **inventaires** : **répertoire numérique**, inventaire analytique, qui décrivent les fonds. On identifie le producteur, la période, la cote, on commande le document en salle de lecture, on respecte les règles de manipulation.

## Les enjeux
- **Archives numériques** : leur conservation exige de garantir l’intégrité, la lisibilité et l’authenticité dans le temps ;
- **Tri et mémoire** : ce qui n’est pas conservé disparaît ; les archives des dominés sont moins nombreuses ;
- **Accès** : l’ouverture des archives sensibles est un enjeu de mémoire et de recherche, notamment pour la guerre d’Algérie, la période de Vichy ou des affaires judiciaires.

> Une archive n’est pas un reflet du passé : c’est ce qu’une institution a produit, trié et classé.

!> L’erreur classique : classer ou citer un document sans sa cote, ou regrouper des pièces de fonds différents par thème, ce qui détruit l’information sur leur origine.

## Cas pratique
*Situation.* Un étudiant cherche la correspondance du maire d’une commune au XIXe siècle.

*Analyse.* Il identifie le producteur (la commune) puis la série de l’administration communale (série O aux archives départementales pour cette période), consulte l’état des fonds, puis le répertoire de la sous-série concernée. Il relève les cotes, commande les documents, tient compte du fait que les lettres du maire peuvent aussi être conservées dans les archives de la préfecture (série M) ou de la sous-préfecture (série Z), sous un autre producteur.

*Conclusion.* Chercher en archives, c’est penser les circuits de l’administration : qui produit, qui reçoit, qui conserve.`,
          },
          questions: [
            ['Comment définit-on les archives en droit français ?', ['Documents produits ou reçus dans l’exercice d’une activité, quels que soient leur forme et leur support', 'Seulement les documents anciens', 'Seulement les documents écrits à la main', 'Seulement les documents de l’État'], 0, 'La définition est large et concerne aussi les archives privées.'],
            ['Quels sont les trois âges des archives ?', ['Courantes, intermédiaires, définitives', 'Anciennes, modernes, contemporaines', 'Publiques, privées, mixtes', 'Brouillons, copies, originaux'], 0, 'Le cycle de vie conduit au tri puis à la conservation définitive.'],
            ['Pourquoi fait-on un tri avant la conservation définitive ?', ['Il est impossible et inutile de tout conserver', 'Pour détruire toutes les archives', 'Pour les rendre secrètes', 'Pour les vendre'], 0, 'Seule une partie présente une valeur historique ou juridique.'],
            ['Quand sont créées les Archives nationales ?', ['En 1790', 'En 1870', 'En 1945', 'En 2013'], 0, 'Elles naissent pendant la Révolution française.'],
            ['Quel site des Archives nationales ouvre en 2013 ?', ['Pierrefitte-sur-Seine', 'Versailles', 'Vincennes', 'Lyon'], 0, 'Il accueille les fonds postérieurs à 1789.'],
            ['Que conservent notamment les archives départementales ?', ['L’état civil et les registres paroissiaux', 'Les traités internationaux', 'Les archives de l’armée de terre', 'Les brevets européens'], 0, 'Elles conservent aussi les archives notariales et préfectorales.'],
            ['Qu’est-ce que le respect des fonds ?', ['Ne pas mélanger les documents de producteurs différents', 'Classer par thème', 'Classer par date seulement', 'Détruire les doublons'], 0, 'Principe formulé par Natalis de Wailly en 1841.'],
            ['Qu’est-ce que le respect de l’ordre primitif ?', ['Conserver l’ordre choisi par le producteur', 'Classer par ordre alphabétique', 'Trier par longueur', 'Classer en fonction de l’actualité'], 0, 'Cet ordre renseigne sur l’activité du producteur.'],
            ['Que désigne la série O dans les archives départementales ?', ['L’administration communale', 'La justice', 'Les affaires militaires', 'Les finances'], 0, 'Elle concerne la période contemporaine.'],
            ['À quoi sert une cote ?', ['Identifier précisément un document', 'Mesurer sa valeur marchande', 'Indiquer son auteur', 'Fixer sa durée de conservation'], 0, 'Elle doit toujours figurer dans les références.'],
            ['Que désigne la série W dans les archives départementales ?', ['Les versements postérieurs à 1940', 'L’Ancien Régime', 'La Révolution', 'L’état civil'], 0, 'Elle regroupe des fonds récents.'],
            ['Pourquoi le tri est-il un enjeu pour l’historien ?', ['Ce qui n’est pas conservé disparaît et les archives des dominés sont plus rares', 'Il garantit l’exhaustivité des fonds', 'Il supprime les biais', 'Il ne concerne que les archives privées'], 0, 'L’historien doit s’interroger sur les silences de l’archive.'],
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
