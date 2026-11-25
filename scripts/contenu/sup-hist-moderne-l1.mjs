// HISTOIRE MODERNE — L1 HISTOIRE (licence d’histoire, 1re année).
// Matière `hist-moderne`, classe « L1 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-moderne',
  nom: 'Histoire moderne',

  titreMigration: 'HISTOIRE MODERNE L1 HISTOIRE — RENAISSANCE, DÉCOUVERTES, RÉFORMES, ANCIEN RÉGIME (4 chapitres)',

  motif: `Contenu de la matière hist-moderne de la licence d’histoire,
première année (classe « L1 histoire »).

Quatre chapitres : la Renaissance et l’humanisme ; les Grandes Découvertes ; les Réformes
protestante et catholique ; la société d’Ancien Régime. Chaque chapitre : une leçon rédigée au
niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La Renaissance et l’humanisme',
          axe: 'Histoire moderne — 1re année',
          lecon: {
            titre: 'Retour aux textes, nouveau regard sur l’homme',
            cours: `La **Renaissance** désigne le mouvement culturel qui, en Italie à partir du XIVe siècle puis dans toute l’Europe aux XVe et XVIe siècles, redécouvre l’Antiquité grecque et latine et en tire une nouvelle manière de penser, d’écrire et de créer. Le mot même est une invention d’historiens : les contemporains parlent de « renaissance des lettres », mais ne se pensent pas coupés du Moyen Âge.

## Les foyers italiens
L’Italie est fortement urbanisée, riche de commerce et de banque : **Florence**, Venise, Milan, Rome. Les **Médicis**, banquiers florentins, pratiquent le **mécénat** (Laurent le Magnifique à la fin du XVe siècle). Les cités rivales rivalisent pour attirer artistes et savants. L’arrivée de savants byzantins après la prise de **Constantinople** (1453) stimule l’étude du grec.

## L’humanisme
L’**humanisme** est un mouvement intellectuel qui place l’étude des textes antiques (les « humanités ») et la dignité de l’homme au cœur de l’éducation. Méthode : retourner aux **sources** dans leur langue d’origine et les éditer avec rigueur (**philologie**).
- **Pétrarque** (XIVe siècle) en est un précurseur.
- **Lorenzo Valla** démontre en 1440 que la « donation de Constantin » est un faux, par l’analyse du latin du texte.
- **Érasme** (v. 1466-1536), le « prince des humanistes », publie l’**Éloge de la folie** (1511) et la première édition imprimée du Nouveau Testament en grec (1516).
- **Thomas More** écrit **Utopie** (1516).
- **Rabelais** et **Montaigne** (les **Essais**, 1580) en sont les grandes voix françaises.

## L’imprimerie
Vers 1450, **Gutenberg** met au point à Mayence l’impression avec caractères mobiles ; la **Bible à 42 lignes** est imprimée vers 1455. L’imprimerie multiplie les livres, abaisse leur coût, standardise les textes, diffuse les idées humanistes (et bientôt celles des Réformes). En 1500, des centaines d’ateliers fonctionnent dans plus de deux cents villes d’Europe.

## Les arts et les sciences
Les artistes utilisent la **perspective**, étudient l’anatomie et les proportions, signent leurs œuvres : **Léonard de Vinci** (mort à Amboise en 1519), **Michel-Ange**, **Raphaël**. En sciences, **Copernic** propose en 1543 un système héliocentrique (le **De revolutionibus**), que **Galilée** défend avec la lunette astronomique à partir de 1610.

## La Renaissance en France
**François Ier** (1515-1547), vainqueur à **Marignan** en 1515, accueille Léonard de Vinci et construit des châteaux (Chambord). Il fonde en **1530** les lecteurs royaux (futur Collège de France) et, par l’**ordonnance de Villers-Cotterêts** (1539), impose le français pour les actes de justice et d’administration.

> La Renaissance n’est pas une rupture soudaine, mais un déplacement du regard : on lit les Anciens directement, on observe, on compare.

!> L’erreur classique : opposer un Moyen Âge « obscur » à une Renaissance « lumineuse ». Les historiens parlent de renaissances successives (carolingienne, du XIIe siècle) et soulignent la continuité.

## Cas pratique
*Sujet.* « L’humanisme est-il une rupture avec la culture médiévale ? »

*Analyse.* Éléments de rupture : retour aux textes antiques dans leur langue, critique philologique (Valla), place accordée à la dignité de l’homme, rôle de l’imprimerie. Éléments de continuité : les humanistes sont souvent chrétiens (Érasme), les universités et les ordres religieux transmettent et conservent les textes, et la scolastique ne disparaît pas.

*Conclusion.* L’humanisme prolonge et transforme une culture déjà lettrée : il renouvelle les méthodes plus qu’il ne rompt avec la foi. La réponse nuancée s’appuie sur des exemples précis plutôt que sur des étiquettes.`,
          },
          questions: [
            ['Quel événement de 1453 attire en Italie des savants byzantins ?', ['La chute de Constantinople', 'La bataille de Marignan', 'La découverte de l’Amérique', 'La bulle d’or'], 0, 'La prise de Constantinople par les Ottomans pousse des lettrés grecs vers l’Occident.'],
            ['Quelle famille de banquiers pratique le mécénat à Florence ?', ['Les Habsbourg', 'Les Médicis', 'Les Tudors', 'Les Valois'], 1, 'Les Médicis commandent œuvres et études.'],
            ['Quel humaniste est surnommé le « prince des humanistes » ?', ['Érasme', 'Luther', 'Calvin', 'Copernic'], 0, 'Érasme est le plus célèbre humaniste européen.'],
            ['Que démontre Lorenzo Valla en 1440 ?', ['Que la Terre tourne', 'Que la donation de Constantin est un faux', 'Que l’imprimerie est inutile', 'Que le grec est supérieur au latin'], 1, 'Par l’analyse du latin, il prouve la fausseté du document.'],
            ['Où Gutenberg met-il au point l’imprimerie à caractères mobiles ?', ['À Venise', 'À Mayence', 'À Paris', 'À Londres'], 1, 'Il travaille à Mayence ; la Bible à 42 lignes date d’environ 1455.'],
            ['Quelle ordonnance de 1539 impose le français dans les actes de justice ?', ['L’ordonnance de Villers-Cotterêts', 'L’édit de Nantes', 'La paix d’Augsbourg', 'Le concordat de Bologne'], 0, 'Elle fait du français la langue des actes officiels.'],
            ['Quelle œuvre de Copernic expose en 1543 un système héliocentrique ?', ['De revolutionibus', 'Utopie', 'Les Essais', 'L’Éloge de la folie'], 0, 'Il place le Soleil au centre du système.'],
            ['Quel souverain remporte Marignan en 1515 et protège les arts ?', ['Louis XI', 'François Ier', 'Henri IV', 'Louis XIV'], 1, 'François Ier accueille Léonard de Vinci et fonde les lecteurs royaux en 1530.'],
            ['L’humanisme valorise le retour aux textes antiques dans leur langue d’origine.', ['Vrai', 'Faux'], 0, 'C’est sa méthode centrale : philologie et éditions de sources.'],
            ['Quel auteur publie les Essais en 1580 ?', ['Rabelais', 'Montaigne', 'Érasme', 'Thomas More'], 1, 'Montaigne y mêle réflexion personnelle et culture antique.'],
            ['Que permet la perspective aux artistes de la Renaissance ?', ['Représenter la profondeur de l’espace', 'Peindre sans modèle', 'Imiter les icônes byzantines', 'Supprimer les couleurs'], 0, 'Elle organise l’espace selon des règles géométriques.'],
            ['Pourquoi les historiens nuancent-ils l’opposition Moyen Âge sombre et Renaissance lumineuse ?', ['Il n’y a pas eu de Renaissance', 'Parce que des renaissances et des continuités existent avant et après', 'Parce que le Moyen Âge n’avait pas de livres', 'Parce que la Renaissance est un mythe religieux'], 1, 'La culture médiévale connaît ses propres renaissances, et la scolastique persiste.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les Grandes Découvertes',
          axe: 'Histoire moderne — 1re année',
          lecon: {
            titre: 'Explorer, conquérir, mettre en relation : le monde s’agrandit',
            cours: `Aux XVe et XVIe siècles, des navigateurs européens, d’abord portugais puis espagnols, explorent les côtes d’Afrique, atteignent l’Asie par l’Atlantique et abordent l’Amérique. On parle de **Grandes Découvertes** ; l’expression est eurocentrée (les terres étaient habitées) et les historiens parlent aussi d’**expansion européenne** ou de première mondialisation.

## Les causes
- **Économiques** : accéder directement aux **épices** et aux produits d’Asie, évitant les intermédiaires musulmans et italiens ; trouver de l’or.
- **Religieuses et politiques** : prolonger la Reconquista, évangéliser, acquérir gloire et puissance pour les monarchies.
- **Techniques** : la **caravelle**, navire maniable ; la **boussole** ; l’**astrolabe** ; des cartes plus précises (portulans) et le progrès des savoirs géographiques.

## L’expansion portugaise
Sous l’impulsion du prince **Henri le Navigateur**, le Portugal longe les côtes africaines. **Bartolomeu Dias** double le cap de Bonne-Espérance en **1488** ; **Vasco de Gama** atteint **Calicut** (Inde) en **1498**. Le Portugal établit des comptoirs fortifiés le long de la route des Indes, et touche le Brésil avec **Cabral** en 1500.

## Christophe Colomb et l’Espagne
Navigateur génois au service des Rois Catholiques (**Isabelle de Castille** et **Ferdinand d’Aragon**), **Colomb** veut atteindre l’Asie par l’ouest. Il aborde les Antilles le **12 octobre 1492** : il croit être en Asie. Le **traité de Tordesillas** (**1494**) partage entre Espagne et Portugal les terres à découvrir par une ligne tracée dans l’Atlantique. **Magellan** (mort aux Philippines en 1521) puis **Elcano** réalisent le premier tour du monde (1519-1522).

## La conquête de l’Amérique
- **Hernán Cortés** renverse l’empire aztèque (chute de Tenochtitlan en **1521**).
- **Francisco Pizarro** s’empare de l’empire inca (capture d’Atahualpa à Cajamarca en 1532-1533).

Les conquistadors profitent de leur armement, des alliances avec des peuples hostiles aux dominants et, surtout, des **maladies** européennes (variole) qui déciment les populations amérindiennes. Les conquérants reçoivent des terres et des Indiens en **encomienda**. Les mines d’argent, comme **Potosí** (1545), enrichissent la monarchie espagnole.

## Les débats et les conséquences
Le dominicain **Bartolomé de Las Casas** dénonce les abus contre les Indiens, et la **controverse de Valladolid** (1550-1551) débat de leur nature et de leur traitement. Les besoins de main-d’œuvre développent la **traite atlantique** des esclaves africains. Les échanges entre continents (plantes, animaux, maladies, métaux précieux) bouleversent les économies : on parle d’**échange colombien**. D’autres puissances suivent : la France explore le Saint-Laurent (**Cartier**, 1534) et fonde **Québec** (Champlain, 1608).

> Les Découvertes sont aussi une conquête : elles mettent le monde en relation, et mettent en place des dominations.

!> L’erreur classique : croire que Colomb a découvert « un monde vide » ou qu’il savait avoir trouvé un continent nouveau. Il pensait avoir atteint l’Asie ; les terres étaient habitées par des millions de personnes.

## Cas pratique
*Sujet.* « Le traité de Tordesillas (1494) : un partage du monde ? »

*Analyse.* Le texte résulte d’une négociation directe entre l’Espagne et le Portugal, après les bulles du pape de 1493 qui avaient donné une première répartition. Il trace une ligne dans l’Atlantique : l’ouest revient à l’Espagne, l’est au Portugal ; ce qui explique plus tard la présence portugaise au Brésil. Le traité ignore les peuples concernés et les autres puissances.

*Conclusion.* Tordesillas montre comment deux monarchies ibériques s’arrogent le droit de partager des espaces qu’elles ne connaissent pas, et préfigure les rivalités coloniales. Il n’a de valeur que pour ses signataires : les autres puissances le contestent.`,
          },
          questions: [
            ['Quel navigateur portugais double le cap de Bonne-Espérance en 1488 ?', ['Vasco de Gama', 'Bartolomeu Dias', 'Magellan', 'Cabral'], 1, 'Dias ouvre la route de l’océan Indien.'],
            ['Quelle ville de l’Inde atteint Vasco de Gama en 1498 ?', ['Goa', 'Calicut', 'Malacca', 'Macao'], 1, 'Calicut est atteinte après le contournement de l’Afrique.'],
            ['Quelle date marque l’arrivée de Colomb aux Antilles ?', ['1453', '1492', '1519', '1534'], 1, 'Le 12 octobre 1492.'],
            ['Quel traité de 1494 partage entre Espagne et Portugal les terres à découvrir ?', ['Tordesillas', 'Verdun', 'Cateau-Cambrésis', 'Westphalie'], 0, 'Une ligne dans l’Atlantique répartit les zones d’influence.'],
            ['Qui renverse l’empire aztèque en 1519-1521 ?', ['Pizarro', 'Cortés', 'Dias', 'Cartier'], 1, 'Hernán Cortés prend Tenochtitlan en 1521.'],
            ['Quel empire est détruit par Pizarro ?', ['L’empire inca', 'L’empire aztèque', 'L’empire mongol', 'L’empire ottoman'], 0, 'Pizarro capture l’Inca Atahualpa à Cajamarca.'],
            ['Quelle cause principale explique la chute démographique des Amérindiens ?', ['Les maladies venues d’Europe', 'La famine due au climat', 'L’émigration vers l’Asie', 'Les guerres entre Aztèques et Incas'], 0, 'La variole et d’autres maladies sont les premières causes.'],
            ['Que désigne l’encomienda ?', ['Un navire de commerce', 'L’attribution d’Indiens à un colon, avec obligation de les évangéliser', 'Une monnaie', 'Un impôt royal portugais'], 1, 'Elle permet d’exploiter le travail des Indiens en échange de leur évangélisation.'],
            ['Colomb pensait avoir atteint l’Asie.', ['Vrai', 'Faux'], 0, 'Il est mort convaincu d’avoir touché les abords de l’Asie.'],
            ['Quel dominicain dénonce les abus de la conquête espagnole ?', ['Las Casas', 'Cortés', 'Magellan', 'Elcano'], 0, 'Bartolomé de Las Casas défend les Indiens ; sa position est au cœur de la controverse de Valladolid.'],
            ['Quelle expédition réalise le premier tour du monde (1519-1522) ?', ['Celle de Magellan et Elcano', 'Celle de Dias', 'Celle de Colomb', 'Celle de Cartier'], 0, 'Magellan meurt en 1521 ; Elcano ramène les survivants.'],
            ['Pourquoi l’expression « Grandes Découvertes » est-elle discutée ?', ['Parce que les terres étaient déjà habitées', 'Parce qu’il n’y a eu aucune exploration', 'Parce qu’elle date du XXe siècle', 'Parce qu’elle exclut le Portugal'], 0, 'Elle adopte le point de vue des Européens.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les Réformes protestante et catholique',
          axe: 'Histoire moderne — 1re année',
          lecon: {
            titre: 'La rupture de la chrétienté occidentale au XVIe siècle',
            cours: `Au XVIe siècle, la chrétienté latine se divise. Une contestation de l’Église romaine, la **Réforme protestante**, donne naissance à de nouvelles Églises ; l’Église catholique se réforme à son tour, souvent appelée **Réforme catholique** ou **Contre-Réforme**.

## Les causes de la crise
L’Église est critiquée pour ses abus : vente des **indulgences** (remise des peines du péché contre argent), cumul des charges, richesse du haut clergé, ignorance de nombreux prêtres. L’humanisme (Érasme) pousse à un retour à l’Évangile. L’**imprimerie** diffuse les textes et les controverses.

## Luther et la Réforme allemande
Le moine et professeur **Martin Luther** affiche, selon la tradition, ses **95 thèses** contre les indulgences à **Wittenberg** en **1517**. Il en tire une doctrine :
- **Sola fide** : le salut vient de la seule foi, non des œuvres.
- **Sola scriptura** : seule l’Écriture fait autorité.
- **Sacerdoce universel** : tous les chrétiens sont prêtres par le baptême.
Excommunié, il comparaît devant la **diète de Worms** (1521) devant l’empereur **Charles Quint**, qui le met au ban de l’Empire. Protégé par l’électeur de Saxe, il traduit la Bible en allemand. Les princes allemands se divisent. La **paix d’Augsbourg** (1555) pose le principe selon lequel la religion du prince s’impose à ses sujets (**cujus regio, ejus religio**) entre catholiques et luthériens.

## Zwingli, Calvin et l’extension de la Réforme
- **Zwingli** réforme Zurich.
- **Jean Calvin**, Français réfugié à Genève, publie l’**Institution de la religion chrétienne** (1536) ; il insiste sur la **prédestination** et organise une Église dotée de pasteurs et de consistoires. Le calvinisme se diffuse en France (huguenots), aux Pays-Bas, en Écosse.
- **Henri VIII** rompt avec Rome en Angleterre : l’**Acte de Suprématie** (1534) le fait chef de l’Église d’Angleterre (anglicanisme), pour des raisons à la fois politiques et dynastiques.

## La réponse catholique
- Le **concile de Trente** (1545-1563) réaffirme les dogmes (sacrements, autorité du pape, place des œuvres), réforme le clergé (séminaires pour former les prêtres, obligation de résidence des évêques).
- La **Compagnie de Jésus**, fondée par **Ignace de Loyola** (reconnue en 1540), forme une élite pour l’éducation et la mission.
- L’**Index** (liste de livres interdits) et l’**Inquisition** contrôlent la doctrine.
- L’art baroque exprime le renouveau catholique.

## Conséquences
L’unité religieuse de l’Occident est brisée. Les conflits religieux se mêlent aux conflits politiques : **guerres de Religion** en France (à partir de 1562), guerre de Trente Ans dans l’Empire (1618-1648). Les États affirment leur contrôle sur la religion. Le développement de l’alphabétisation en pays protestant (lecture de la Bible) est souvent noté.

> Les Réformes sont un moment religieux, mais aussi politique : elles changent la relation entre les princes, les Églises et les sujets.

!> L’erreur classique : réduire la Réforme à la seule affaire des indulgences. Les indulgences sont le déclencheur, mais la rupture porte sur le salut, l’autorité de l’Écriture et le rôle du clergé.

## Cas pratique
*Document.* Les 95 thèses de Luther (1517) : texte latin destiné d’abord au débat entre théologiens.

*Analyse.* L’auteur est un moine agissant dans le cadre d’une discussion universitaire, non un chef de parti. Le texte critique l’usage des indulgences, sans rejeter encore l’autorité du pape. La diffusion par l’imprimerie, en latin puis en allemand, fait sortir le débat du cercle des clercs.

*Conclusion.* Le texte est le point de départ d’une crise qui échappe à son auteur. Il faut garder à l’esprit que la rupture est progressive (1517-1521) et que la légende de l’affichage spectaculaire est discutée par les historiens.`,
          },
          questions: [
            ['En quelle année Luther publie-t-il les 95 thèses ?', ['1492', '1517', '1555', '1598'], 1, 'Elles dénoncent la vente des indulgences.'],
            ['Dans quelle ville Luther est-il professeur ?', ['Wittenberg', 'Genève', 'Rome', 'Mayence'], 0, 'À Wittenberg, en Saxe.'],
            ['Que signifie sola fide ?', ['Seule l’Écriture', 'Par la foi seule', 'Par les œuvres seules', 'Par le pape seul'], 1, 'Pour Luther, la foi seule justifie.'],
            ['Quel empereur met Luther au ban de l’Empire à Worms (1521) ?', ['Charles Quint', 'François Ier', 'Henri VIII', 'Louis XIV'], 0, 'Charles Quint préside la diète.'],
            ['Quelle paix de 1555 pose le principe cujus regio, ejus religio ?', ['Augsbourg', 'Westphalie', 'Nantes', 'Cateau-Cambrésis'], 0, 'Chaque prince choisit entre catholicisme et luthéranisme.'],
            ['Quel réformateur écrit l’Institution de la religion chrétienne ?', ['Calvin', 'Zwingli', 'Luther', 'Érasme'], 0, 'Publiée en 1536, elle expose la doctrine calviniste.'],
            ['Quelle doctrine calviniste affirme que Dieu a choisi d’avance les élus ?', ['La prédestination', 'La transsubstantiation', 'L’indulgence', 'Le sacerdoce universel'], 0, 'Elle est centrale dans le calvinisme.'],
            ['Quel roi devient chef de l’Église d’Angleterre en 1534 ?', ['Henri VIII', 'Édouard VI', 'Élisabeth Ire', 'Jacques Ier'], 0, 'L’Acte de Suprématie le fait chef de l’Église anglicane.'],
            ['Le concile de Trente se tient entre 1545 et 1563.', ['Vrai', 'Faux'], 0, 'Il réforme l’Église catholique et définit ses dogmes.'],
            ['Quel ordre est fondé par Ignace de Loyola ?', ['Les jésuites', 'Les franciscains', 'Les cisterciens', 'Les templiers'], 0, 'La Compagnie de Jésus est reconnue en 1540.'],
            ['Quel rôle joue l’imprimerie dans la Réforme ?', ['Elle diffuse rapidement textes et controverses', 'Elle est interdite par tous les princes', 'Elle n’existe pas encore', 'Elle sert uniquement à imprimer des cartes'], 0, 'Elle fait circuler les thèses et la Bible en langue vulgaire.'],
            ['Pourquoi la rupture ne se réduit-elle pas à la seule question des indulgences ?', ['Parce qu’il s’agit aussi de l’autorité de l’Écriture, du salut et du clergé', 'Parce que les indulgences n’existaient pas', 'Parce que Luther les approuvait', 'Parce que le pape les avait abolies'], 0, 'Les indulgences sont le déclencheur d’un désaccord doctrinal plus large.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La société d’Ancien Régime',
          axe: 'Histoire moderne — 1re année',
          lecon: {
            titre: 'Privilèges, ordres et rythmes de la France d’avant 1789',
            cours: `L’expression **Ancien Régime** est forgée en 1789 par les révolutionnaires pour désigner ce qu’ils veulent abolir : la monarchie, les privilèges, la société d’ordres. Pour les historiens, elle désigne la France (et plus largement l’Europe) des XVIe-XVIIIe siècles. La population française passe d’environ 20 millions d’habitants vers 1700 à environ 28 millions en 1789, la plus peuplée d’Europe hors Russie.

## Une société d’ordres
La société est divisée en trois **ordres**, hiérarchisés selon la **fonction** et le **privilège** (droit particulier), non selon la richesse.
| Ordre | Part approximative | Particularités |
| **Clergé** | Environ 0,5 % | Premier ordre ; exempt de taille, possède de vastes biens, tient l’état civil |
| **Noblesse** | Environ 1 % | Exempte de taille, droits honorifiques et seigneuriaux, service militaire |
| **Tiers état** | Plus de 98 % | Paysans, artisans, bourgeois ; paie l’impôt |

La **noblesse** est diverse : noblesse d’**épée** (ancienne, militaire), noblesse de **robe** (qui exerce des charges de justice ou d’administration), noblesse de cour. Le **tiers état** regroupe paysans (environ 85 % de la population), artisans, commerçants, bourgeois, hommes de loi, et au bas de l’échelle journaliers et mendiants.

## Une société inégalitaire mais pas figée
La **mobilité sociale** existe : un bourgeois enrichi peut acheter une **charge** (la **vénalité des offices**) qui, au bout de plusieurs générations, confère la noblesse. Le mariage, la fortune, le service de l’État permettent des ascensions. La **fortune** distingue des groupes à l’intérieur de chaque ordre : un curé de campagne a peu de choses en commun avec un évêque.

## Les prélèvements
Le tiers état supporte l’essentiel de l’impôt royal (**taille**, **capitation**, **vingtièmes**) et des prélèvements indirects (**gabelle**, impôt sur le sel), auxquels s’ajoutent la **dîme** due à l’Église et les droits seigneuriaux. Les privilégiés sont en grande partie exemptés de la taille.

## Les rythmes démographiques
La démographie d’Ancien Régime est dite **« à régime ancien »** : natalité élevée (autour de 35 à 40 pour mille), **mortalité** élevée aussi, notamment infantile. L’espérance de vie à la naissance est de l’ordre de 25 à 30 ans, mais un adulte qui a dépassé l’enfance vit bien plus longtemps. Les **crises de subsistance** (mauvaises récoltes, hausse du prix du pain) et les **épidémies** (peste, la dernière grande à Marseille en 1720) font brutalement monter la mortalité. La **ville** est une minorité : environ 15 à 20 % de la population.

## La vie économique
L’économie est surtout **agricole**. Les paysans vivent de la terre, selon des rythmes imposés par les saisons et les récoltes. L’artisanat urbain est organisé en **corporations** (métiers jurés). Le commerce maritime, notamment colonial (Bordeaux, Nantes), enrichit les ports au XVIIIe siècle.

> Une société d’ordres est une société de statuts : ce qu’on est compte plus que ce qu’on possède.

!> L’erreur classique : confondre ordre et classe sociale. Un ordre se définit par un statut juridique et des privilèges ; une classe, par la place dans l’économie. Un noble pauvre reste noble.

## Cas pratique
*Sujet.* « La société d’ordres est-elle une société figée ? »

*Analyse.* Rigidité : les privilèges sont transmis par la naissance, les ordres sont juridiquement distincts, les impôts sont inégaux. Souplesse : la vénalité des offices, l’enrichissement bourgeois, les mariages entre argent et noblesse, la diversité interne des ordres.

*Conclusion.* La société d’ordres est hiérarchisée et inégalitaire, mais des passerelles existent ; c’est l’écart croissant au XVIIIe siècle entre ces possibilités et les privilèges maintenus qui nourrit la contestation, avant 1789.`,
          },
          questions: [
            ['Qui forge l’expression « Ancien Régime » ?', ['Les révolutionnaires de 1789', 'Louis XIV', 'Les humanistes', 'Napoléon'], 0, 'Ils désignent ainsi ce qu’ils veulent abolir.'],
            ['Quels sont les trois ordres de la société ?', ['Clergé, noblesse, tiers état', 'Paysans, bourgeois, rois', 'Nobles, marchands, artisans', 'Prêtres, soldats, juges'], 0, 'Hiérarchie par fonction et privilège.'],
            ['Quelle proportion approximative de la population forme le tiers état ?', ['Environ 50 %', 'Environ 75 %', 'Plus de 98 %', 'Environ 10 %'], 2, 'Clergé et noblesse sont minuscules, le reste appartient au tiers.'],
            ['La noblesse de robe tient son statut…', ['Des charges de justice ou d’administration', 'De la seule guerre', 'D’une origine étrangère', 'Du clergé'], 0, 'Elle s’est constituée par les offices.'],
            ['Que désigne la vénalité des offices ?', ['L’achat de charges publiques', 'Un impôt', 'Une corvée', 'Un prêt seigneurial'], 0, 'Elle permet à des bourgeois d’acquérir des charges menant à la noblesse.'],
            ['Quel impôt indirect frappe le sel ?', ['La gabelle', 'La taille', 'La dîme', 'La capitation'], 0, 'La gabelle est très impopulaire.'],
            ['Quelle est l’espérance de vie à la naissance d’ordinaire ?', ['10 ans', 'Entre 25 et 30 ans', '50 ans', '70 ans'], 1, 'À cause de la mortalité infantile élevée.'],
            ['Quelle ville est touchée par la dernière grande peste de France en 1720 ?', ['Marseille', 'Lyon', 'Paris', 'Bordeaux'], 0, 'La peste de 1720 frappe Marseille et la Provence.'],
            ['Une crise de subsistance est provoquée par la hausse brutale du prix du pain.', ['Vrai', 'Faux'], 0, 'Les mauvaises récoltes font monter les prix et la mortalité.'],
            ['Quelle part de la population est paysanne ?', ['Environ 85 %', 'Environ 20 %', 'Environ 50 %', 'Environ 5 %'], 0, 'La France reste massivement rurale.'],
            ['Pourquoi ne faut-il pas confondre ordre et classe sociale ?', ['Parce que l’ordre repose sur un statut juridique et des privilèges', 'Parce que les classes n’existent pas', 'Parce que les ordres sont économiques', 'Parce que les nobles sont tous riches'], 0, 'Un noble appauvri reste noble : le critère est le statut.'],
            ['Que montre l’existence des charges achetées par les bourgeois ?', ['Une mobilité sociale possible', 'Une société sans inégalités', 'La disparition de la noblesse', 'La fin des corporations'], 0, 'La société d’ordres laisse des passerelles.'],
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
