// HISTOIRE MODERNE — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-moderne`, classe « L2 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-moderne',
  nom: 'Histoire moderne',

  titreMigration: 'HISTOIRE MODERNE L2 HISTOIRE — LOUIS XIV, GUERRES DE RELIGION, LUMIÈRES, EMPIRES COLONIAUX (4 chapitres)',

  motif: `Contenu de la matière hist-moderne de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Quatre chapitres : la monarchie absolue de Louis XIV ; les guerres de Religion ;
l’Europe des Lumières ; les empires coloniaux et la traite. Chaque chapitre :
une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La monarchie absolue de Louis XIV',
          axe: 'Histoire moderne — 2e année',
          lecon: {
            titre: 'Gouverner, représenter, combattre : le règne de Louis XIV (1643-1715)',
            cours: `Roi à quatre ans en 1643, **Louis XIV** règne soixante-douze ans. Son règne est resté le modèle de la **monarchie absolue**, mais les historiens contemporains en proposent une lecture plus nuancée : l’absolutisme est-il un régime réel, une théorie, ou un mythe construit ?

## Du roi enfant au règne personnel
La minorité est dominée par **Mazarin** et marquée par la **Fronde** (1648-1653), révolte des parlementaires puis des princes, qui laisse au jeune roi un souvenir durable de désordre. À la mort de Mazarin, en **mars 1661**, Louis XIV annonce qu’il gouvernera sans principal ministre : c’est le **gouvernement personnel**. Il fait arrêter le surintendant **Fouquet** à l’automne 1661.

## Les instruments du pouvoir
| Domaine | Moyens |
| Conseils | Conseil d’en haut, restreint, où le roi décide avec quelques ministres |
| Ministres | **Colbert** (finances, marine, manufactures), **Le Tellier** puis **Louvois** (guerre), Lionne (affaires étrangères) |
| Provinces | **Intendants** de justice, police et finances, envoyés par le roi ; ils renforcent son emprise |
| Armée | Effectifs en hausse constante, réforme de Louvois, forteresses de Vauban |
| Économie | Colbertisme : manufactures, compagnies de commerce, politique de puissance |

## Représentation et cour
Louis XIV fait de sa personne le centre de la monarchie : le **Roi-Soleil**, les arts mis au service de sa gloire (Le Brun, Lully, Molière, Le Nôtre). Il installe la cour à **Versailles** en **1682**. La cour de Versailles est, pour **Norbert Elias** (*La société de cour*, 1969), un instrument de contrôle de la noblesse par l’étiquette et la dépendance aux faveurs. D’autres historiens montrent que les nobles gardent des ressources propres, des clientèles et des fonctions locales : le roi négocie plus qu’il n’impose.

## La religion du roi
Le roi se veut garant de l’unité religieuse. Il combat le jansénisme et, par l’**édit de Fontainebleau** (**octobre 1685**), **révoque l’édit de Nantes** : le culte protestant est interdit, des dizaines de milliers de huguenots émigrent malgré l’interdiction. Dans la même veine, la thèse du **droit divin** est développée par **Bossuet** dans la *Politique tirée de l’Écriture sainte* : le roi tient son pouvoir de Dieu, mais il n’est pas arbitraire, car il doit respecter les lois de Dieu et du royaume.

## Les guerres
- **Dévolution** (1667-1668) ;
- **guerre de Hollande** (1672-1678), paix de Nimègue ;
- **guerre de la Ligue d’Augsbourg** (1688-1697) ;
- **guerre de Succession d’Espagne** (1701-1714), qui s’achève par les traités d’**Utrecht** (1713) et de **Rastatt** (1714) : le petit-fils du roi, Philippe V, reste roi d’Espagne, mais les couronnes ne seront pas réunies.

Ces guerres presque continues épuisent les finances ; les dernières années sont marquées par les famines de 1693-1694 et 1709, les impôts nouveaux (capitation en 1695, dixième en 1710) et une impopularité croissante. Louis XIV meurt le **1er septembre 1715**.

## Un absolutisme débattu
**Roland Mousnier** a décrit une monarchie absolue enserrée dans une société d’ordres ; plus récemment, **Nicolas Henshall** a parlé d’un « mythe de l’absolutisme » : la monarchie gouverne par négociation, s’appuie sur les élites locales et les officiers qui détiennent leur charge. **Peter Burke** a étudié la « fabrication de Louis XIV » par l’image. Le mot « absolu » veut dire délié des lois humaines, non arbitraire.

> Un roi absolu n’est pas un tyran : il est soumis à Dieu et aux lois fondamentales du royaume, mais sans contrôle humain.

!> L’erreur classique : attribuer à Louis XIV la formule « L’État, c’est moi ». Elle est apocryphe : aucune source contemporaine fiable ne la lui attribue.

## Cas pratique
*Document.* Les *Mémoires pour l’instruction du dauphin* sont des écrits du roi sur son métier, rédigés avec l’aide de collaborateurs pour l’éducation de son fils, surtout pour les années 1661-1668.

*Analyse.* Le texte expose une doctrine de gouvernement : le roi seul décide, il doit connaître lui-même les affaires, et il entend maintenir chacun à sa place. C’est un texte de justification, écrit rétrospectivement, qui donne une cohérence à ce qui fut aussi une adaptation aux circonstances.

*Conclusion.* Il fait connaître l’image que Louis XIV veut laisser de son pouvoir ; il faut la confronter à la pratique réelle (négociations, résistances, échecs financiers).`,
          },
          questions: [
            ['Quel mouvement de 1648 à 1653 marque la minorité de Louis XIV ?', ['La Fronde', 'La Ligue', 'La Jacquerie', 'Les Camisards'], 0, 'La Fronde laisse au roi un souvenir de désordre.'],
            ['Quand commence le gouvernement personnel de Louis XIV ?', ['1661', '1643', '1682', '1715'], 0, 'Il gouverne seul après la mort de Mazarin en mars 1661.'],
            ['Quel ministre dirige les finances, la marine et les manufactures ?', ['Colbert', 'Louvois', 'Mazarin', 'Fouquet'], 0, 'Colbert est le grand ministre du commerce et des finances.'],
            ['Qui sont les intendants ?', ['Des commissaires envoyés par le roi dans les provinces', 'Des parlementaires', 'Des évêques', 'Des généraux'], 0, 'Ils renforcent l’emprise du roi sur les provinces.'],
            ['En quelle année la cour s’installe-t-elle à Versailles ?', ['1682', '1661', '1715', '1598'], 0, 'En 1682, Versailles devient le siège de la cour et du gouvernement.'],
            ['Qui a analysé La société de cour comme un instrument de contrôle de la noblesse ?', ['Norbert Elias', 'Roland Mousnier', 'Marc Bloch', 'Fernand Braudel'], 0, 'Elias l’a publié en 1969.'],
            ['Quel acte de 1685 révoque l’édit de Nantes ?', ['L’édit de Fontainebleau', 'L’édit de Saint-Germain', 'La paix d’Alès', 'La Pragmatique Sanction'], 0, 'Il interdit le culte protestant en France.'],
            ['Quels traités mettent fin à la guerre de Succession d’Espagne ?', ['Utrecht et Rastatt', 'Westphalie', 'Nimègue', 'Vervins'], 0, 'Utrecht (1713) et Rastatt (1714) en sont les principaux.'],
            ['Quand meurt Louis XIV ?', ['1715', '1685', '1789', '1661'], 0, 'Il meurt le 1er septembre 1715.'],
            ['Qui écrit la Politique tirée de l’Écriture sainte, défense du droit divin ?', ['Bossuet', 'Fénelon', 'Voltaire', 'Montesquieu'], 0, 'Bossuet y défend le caractère sacré de la monarchie.'],
            ['Que veut dire « absolu » pour un roi de l’époque ?', ['Délié des lois humaines, mais soumis à Dieu et aux lois du royaume', 'Tyrannique', 'Élu', 'Contrôlé par le Parlement'], 0, 'L’absolutisme n’est pas l’arbitraire.'],
            ['Pourquoi la phrase « L’État, c’est moi » doit-elle être écartée ?', ['Elle est apocryphe', 'Elle est prononcée à Versailles en 1682', 'Elle figure dans l’édit de Nantes', 'Elle est de Colbert'], 0, 'Aucune source fiable ne l’attribue à Louis XIV.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les guerres de Religion',
          axe: 'Histoire moderne — 2e année',
          lecon: {
            titre: 'Huit guerres, une pacification : la France de 1562 à 1598',
            cours: `Les **guerres de Religion** déchirent le royaume de France de 1562 à 1598. Elles naissent de la diffusion de la Réforme (Luther en 1517, puis Calvin à Genève) dans un royaume dont le roi, sacré à Reims, se veut protecteur de l’unité catholique. Elles mêlent enjeux religieux, rivalités de grandes familles et affaiblissement de la monarchie.

## Les origines
- **Une minorité protestante** : les **huguenots** forment une minorité de quelques millions, recrutée dans la noblesse, l’artisanat et la bourgeoisie, surtout dans le Midi, l’Ouest et la vallée du Rhône.
- **Un pouvoir fragilisé** : la mort accidentelle d’Henri II en 1559 laisse le trône à des rois enfants (François II, Charles IX), sous l’influence de **Catherine de Médicis**.
- **Des clans nobiliaires** : les **Guise** (catholiques) s’opposent aux **Bourbons** (Condé, Antoine de Navarre) et aux **Châtillon** (Coligny).
- **Des tentatives de conciliation** : colloque de **Poissy** (1561), politique du chancelier **Michel de L’Hospital** ; l’édit de janvier 1562 accorde un culte limité.

## Les grandes étapes
| Date | Événement |
| 1560 | Conjuration d’Amboise |
| 1er mars 1562 | Massacre de **Wassy** : début de la première guerre |
| 1563 | Paix d’Amboise |
| 24 août 1572 | **Massacre de la Saint-Barthélemy** à Paris, étendu à plusieurs villes |
| 1576 | Création de la **Ligue** catholique, dominée par les Guise |
| 1588 | Journée des Barricades, assassinat du duc de Guise |
| 1589 | Assassinat d’Henri III par Jacques Clément ; Henri de Navarre devient Henri IV |
| 1593-1594 | Conversion d’Henri IV, sacre à Chartres, entrée à Paris |
| 13 avril 1598 | **Édit de Nantes** |
| 1598 | Paix de Vervins avec l’Espagne |

## La Saint-Barthélemy
Elle éclate à Paris quelques jours après le mariage d’Henri de Navarre et de Marguerite de Valois, et après une tentative d’assassinat contre Coligny. Coligny et de nombreux chefs protestants sont tués, puis la violence populaire s’étend. Les historiens discutent de l’origine : décision de la couronne pour éliminer des chefs, dérive d’une violence populaire, rôle des Guise. **Arlette Jouanna** y voit un « crime d’État » issu d’une décision du roi sous la pression des circonstances.

## Violence et culture
**Natalie Zemon Davis** (*Les rites de la violence*) a montré que la violence religieuse suit des rituels : profanation, purification, imitation de justice. **Denis Crouzet** (*Les guerriers de Dieu*) insiste sur une angoisse eschatologique : les acteurs croient défendre le salut du royaume. Ces lectures s’opposent à une explication purement sociale ou politique.

## L’édit de Nantes (1598)
Henri IV pacifie le royaume en imposant un compromis. L’édit comprend des articles généraux, des articles particuliers et des brevets secrets :
- **liberté de conscience** pour tous ;
- **culte public limité** : dans certains lieux (villes et seigneuries où il existait déjà en 1596-1597) ;
- égalité des droits civils : accès aux charges ;
- **places de sûreté** accordées aux protestants pour huit ans, et chambres mi-parties dans certains parlements.

Il s’agit d’une paix imposée par le roi, qui ne proclame pas la tolérance au sens moderne : le catholicisme reste religion du royaume.

> Les guerres de Religion sont d’abord une crise de la souveraineté : qui est le roi, et à quelle foi appartient-il ?

!> L’erreur classique : voir dans l’édit de Nantes une proclamation de la liberté religieuse moderne. C’est une concession pragmatique, révocable (elle sera révoquée en 1685).

## Cas pratique
*Sujet problématisé.* « L’édit de Nantes met-il fin aux guerres de Religion par la tolérance ? »

*Analyse.* Il met fin aux guerres par la coexistence organisée : le roi est catholique, il reconnaît aux protestants des droits et des garanties militaires. C’est une paix négociée, qui repose sur la force du roi et sur la lassitude des deux camps. Elle ne règle pas la question de fond (deux confessions dans un royaume qui se veut d’une seule foi).

*Conclusion.* L’édit est une pacification, non une tolérance : l’expression de l’autorité du roi. Sa révocation en 1685 montre la fragilité de ce compromis.`,
          },
          questions: [
            ['Quel événement du 1er mars 1562 marque le début des guerres de Religion ?', ['Le massacre de Wassy', 'La Saint-Barthélemy', 'L’édit de Nantes', 'La journée des Barricades'], 0, 'Les hommes du duc de Guise massacrent des protestants à Wassy.'],
            ['Qui exerce une forte influence pendant la minorité de Charles IX ?', ['Catherine de Médicis', 'Marie de Médicis', 'Anne d’Autriche', 'Mazarin'], 0, 'Elle est régente puis conseillère du roi.'],
            ['Quelle famille catholique domine la Ligue ?', ['Les Guise', 'Les Bourbons', 'Les Montmorency', 'Les Condé'], 0, 'La Ligue est dirigée par les Guise.'],
            ['Quand a lieu la Saint-Barthélemy ?', ['24 août 1572', '1er mars 1562', '13 avril 1598', '2 août 1589'], 0, 'Elle commence dans la nuit du 23 au 24 août 1572.'],
            ['Quel chef protestant est assassiné au début de la Saint-Barthélemy ?', ['Coligny', 'Condé', 'Henri de Navarre', 'Guise'], 0, 'L’amiral de Coligny est tué en premier.'],
            ['Qui assassine Henri III en 1589 ?', ['Jacques Clément', 'Ravaillac', 'Damiens', 'Balthazar Gérard'], 0, 'Ce moine dominicain tue le roi à Saint-Cloud.'],
            ['Quel roi se convertit au catholicisme en 1593 ?', ['Henri IV', 'Henri III', 'Charles IX', 'Louis XIII'], 0, 'Henri de Navarre abjure pour être accepté de la majorité des Français.'],
            ['Quelle date marque l’édit de Nantes ?', ['1598', '1562', '1685', '1610'], 0, 'L’édit est signé le 13 avril 1598.'],
            ['Que garantissent les places de sûreté ?', ['Une protection militaire aux protestants', 'Un culte catholique obligatoire', 'La suppression de l’impôt', 'La liberté de la presse'], 0, 'Elles sont accordées pour une durée limitée.'],
            ['Quelle historienne parle de la Saint-Barthélemy comme d’un crime d’État ?', ['Arlette Jouanna', 'Natalie Zemon Davis', 'Madeleine Rebérioux', 'Annie Kriegel'], 0, 'Elle l’analyse comme une décision de la couronne.'],
            ['Que souligne Natalie Zemon Davis sur la violence religieuse ?', ['Elle suit des rites et des formes de justice populaire', 'Elle n’existe pas', 'Elle est réservée aux nobles', 'Elle est purement économique'], 0, 'Les gestes de violence répondent à des codes religieux et sociaux.'],
            ['Pourquoi l’édit de Nantes n’est-il pas une tolérance au sens moderne ?', ['Le catholicisme reste religion du royaume et l’édit est révocable', 'Il interdit le culte protestant', 'Il est rédigé en allemand', 'Il est voté par le peuple'], 0, 'C’est une concession du roi, non un droit fondamental.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’Europe des Lumières',
          axe: 'Histoire moderne — 2e année',
          lecon: {
            titre: 'Raison, critique et sociabilité : les Lumières au XVIIIe siècle',
            cours: `Les **Lumières** désignent un mouvement intellectuel européen du XVIIIe siècle qui entend éclairer les esprits par la raison, l’expérience et la critique des préjugés. Le philosophe **Kant**, dans *Qu’est-ce que les Lumières ?* (1784), les définit comme la sortie de l’homme de l’état de minorité qu’il s’impose à lui-même, et reprend la devise latine *Sapere aude*, « ose savoir ».

## Les racines
Les Lumières héritent de la révolution scientifique (Galilée, Newton, *Principia*, 1687), du rationalisme (Descartes), de l’empirisme de **Locke** et de la « crise de la conscience européenne » que décrit **Paul Hazard** (1935) autour de 1680-1715.

## Les grands auteurs
| Auteur | Œuvres | Idée centrale |
| **Montesquieu** | *Lettres persanes* (1721), *De l’esprit des lois* (1748) | Diversité des lois selon les climats et les régimes ; séparation des pouvoirs |
| **Voltaire** | *Lettres philosophiques* (1734), *Traité sur la tolérance* (1763) | Critique du fanatisme ; défense de la tolérance après l’affaire Calas |
| **Rousseau** | *Discours sur l’inégalité* (1755), *Du contrat social* et *Émile* (1762) | Souveraineté du peuple, éducation, critique de la société |
| **Diderot** et **d’Alembert** | *Encyclopédie* (1751-1772) | Rassembler et diffuser les savoirs |
| **Beccaria** | *Des délits et des peines* (1764) | Critique de la torture et de la peine de mort |
| **Adam Smith** | *La richesse des nations* (1776) | Libéralisme économique |

## Lieux et réseaux
Les Lumières s’appuient sur la **République des Lettres**, réseau de savants qui échangent par lettres, sur les **académies**, les **salons** (animés souvent par des femmes comme Mme Geoffrin), les **cafés**, les **loges maçonniques** (première Grande Loge à Londres en 1717) et sur l’**imprimé** : journaux, livres, diffusion en français dans toute l’Europe. Le public s’élargit, mais il reste surtout urbain, alphabétisé et élitiste.

## Le « despotisme éclairé »
Certains souverains cherchent à appliquer des réformes inspirées des Lumières : **Frédéric II** de Prusse (1740-1786), **Catherine II** de Russie (1762-1796), **Joseph II** d’Autriche (1780-1790), qui promulgue en 1781 un édit de tolérance et supprime le servage personnel. L’expression est discutée : les réformes renforcent l’État autant qu’elles libèrent les sujets, et les rois restent absolus.

## Une Europe plurielle
Les Lumières ne sont pas seulement françaises : Lumières écossaises (Hume, Smith), allemandes (*Aufklärung*, Kant, Lessing), italiennes (Beccaria). Elles ne sont ni homogènes ni toujours opposées à la religion : beaucoup d’auteurs sont déistes, d’autres chrétiens.

## Limites et débats
Les Lumières n’ont pas aboli l’esclavage et ont parfois nourri des hiérarchies raciales ; certains philosophes restent ambigus sur les femmes. **Daniel Mornet** y a vu les « origines intellectuelles » de la Révolution ; **Roger Chartier** retourne la perspective : ce sont les Français qui ont fait de la Révolution l’héritage des Lumières. **Jonathan Israel** oppose des Lumières « radicales » (Spinoza) à des Lumières modérées.

> Les Lumières sont moins un système de doctrines qu’une manière de questionner : l’autorité, la tradition, la croyance.

!> L’erreur classique : réduire les Lumières à un mouvement français et antireligieux, ou les rendre responsables à elles seules de la Révolution.

## Cas pratique
*Document.* L’article « Autorité politique » de l’*Encyclopédie* (Diderot, 1751) affirme qu’aucun homme n’a reçu de la nature le droit de commander aux autres.

*Analyse.* Le texte est publié dans un ouvrage collectif soumis à la censure, qui a dû être diffusé avec précaution. La phrase est une critique du droit divin sans attaque frontale : l’autorité vient d’un consentement et reste limitée par la loi.

*Conclusion.* Le texte reflète une critique politique réelle, mais prudente, et il faut tenir compte du contexte de la censure et de l’auteur.`,
          },
          questions: [
            ['Quelle devise latine Kant reprend-il pour définir les Lumières ?', ['Sapere aude', 'Carpe diem', 'Cogito ergo sum', 'Ora et labora'], 0, 'Elle signifie « ose savoir ».'],
            ['Quel ouvrage de Montesquieu paraît en 1748 ?', ['De l’esprit des lois', 'Du contrat social', 'Candide', 'L’Émile'], 0, 'Montesquieu y étudie les lois et la séparation des pouvoirs.'],
            ['Quelle affaire inspire à Voltaire le Traité sur la tolérance ?', ['L’affaire Calas', 'L’affaire Dreyfus', 'L’affaire des Poisons', 'L’affaire du Collier'], 0, 'Jean Calas, protestant, est exécuté à Toulouse en 1762.'],
            ['Quel ouvrage de Rousseau paraît en 1762 ?', ['Du contrat social', 'Les Lettres persanes', 'La Richesse des nations', 'Les Confessions'], 0, 'Il paraît la même année que l’Émile.'],
            ['Qui dirige l’Encyclopédie avec d’Alembert ?', ['Diderot', 'Voltaire', 'Rousseau', 'Buffon'], 0, 'Diderot en est l’âme, de 1751 à 1772.'],
            ['Quel penseur italien critique la torture dans Des délits et des peines (1764) ?', ['Beccaria', 'Machiavel', 'Vico', 'Galilée'], 0, 'Beccaria plaide pour des peines proportionnées.'],
            ['Quel réseau savant échange par lettres à travers l’Europe ?', ['La République des Lettres', 'La Hanse', 'La Ligue', 'La Sorbonne'], 0, 'Elle relie savants et écrivains.'],
            ['Quel souverain promulgue un édit de tolérance en 1781 ?', ['Joseph II', 'Frédéric II', 'Louis XVI', 'Catherine II'], 0, 'Joseph II d’Autriche l’accorde aux protestants et orthodoxes.'],
            ['Quelle date marque la première Grande Loge maçonnique de Londres ?', ['1717', '1517', '1789', '1648'], 0, 'La franc-maçonnerie moderne s’organise alors.'],
            ['Qui décrit une « crise de la conscience européenne » vers 1680-1715 ?', ['Paul Hazard', 'Daniel Mornet', 'Jonathan Israel', 'Roger Chartier'], 0, 'Son ouvrage date de 1935.'],
            ['Quelle limite faut-il rappeler à propos des Lumières ?', ['Elles n’ont pas aboli l’esclavage et touchent surtout un public lettré urbain', 'Elles sont uniquement françaises', 'Elles rejettent toute religion', 'Elles sont nées en 1800'], 0, 'Leur diffusion est élitiste et leurs positions sur l’esclavage et les femmes sont ambiguës.'],
            ['Pourquoi l’article de l’Encyclopédie doit-il être lu avec le contexte de la censure ?', ['Les auteurs avancent avec prudence pour éviter l’interdiction', 'Il est écrit par le roi', 'Il est anonyme', 'Il date du XIXe siècle'], 0, 'La censure royale pèse sur l’entreprise : les formulations sont parfois détournées.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les empires coloniaux et la traite',
          axe: 'Histoire moderne — 2e année',
          lecon: {
            titre: 'Conquêtes, plantations et traite atlantique (XVe-XVIIIe siècle)',
            cours: `À partir de la fin du XVe siècle, des puissances européennes bâtissent des **empires coloniaux** en Amérique, puis en Asie et en Afrique. Leur économie repose sur des produits tropicaux, sur le travail contraint et, pour une large part, sur la **traite négrière**. Cette histoire est au cœur des interrogations actuelles sur la mondialisation et sur les mémoires.

## Les empires ibériques
- **Colomb** atteint les Antilles en **1492** ; le traité de **Tordesillas** (1494) partage le monde entre Espagne et Portugal.
- La conquête du Mexique par **Cortés** (1519-1521) et du Pérou par **Pizarro** (1532) s’appuie sur la supériorité militaire, les alliances indigènes, les épidémies qui ravagent les populations amérindiennes.
- L’Espagne organise l’**encomienda**, puis des vice-royautés (Nouvelle-Espagne, Pérou). Les mines d’argent de **Potosí** (1545) alimentent le commerce mondial.
- **Las Casas** dénonce les abus dans la *Très brève relation de la destruction des Indes* (1552) ; la controverse de **Valladolid** (1550-1551) oppose ses vues à celles de Sepúlveda.
- Le Portugal tient des comptoirs en Afrique et en Asie et colonise le **Brésil**.

## Les empires du Nord
Hollandais (Compagnie des Indes orientales, 1602), Anglais (**Jamestown**, 1607) et Français (**Québec**, 1608, Champlain ; puis Antilles) fondent des colonies et des comptoirs. La **plantation** sucrière (Barbade, Jamaïque, Martinique, Guadeloupe, Saint-Domingue) devient la base d’un système économique reposant sur les esclaves africains. La France obtient officiellement la partie occidentale de Saint-Domingue en 1697 (traité de Ryswick).

## La traite atlantique
| Élément | Repères |
| Ampleur | Environ 12 millions d’Africains embarqués entre XVIe et XIXe siècle (estimation de la base Slave Voyages), dont plus de 10 millions arrivés vivants |
| Période d’essor | Surtout le XVIIIe siècle |
| Schéma | **Commerce triangulaire** : produits manufacturés vers l’Afrique, captifs vers l’Amérique (**passage du milieu**), sucre, café, coton vers l’Europe |
| Ports européens | Nantes, Bordeaux, La Rochelle, Liverpool, Bristol, Lisbonne |

La traite repose aussi sur des intermédiaires africains. D’autres traites existent : transsaharienne, orientale, intra-africaine. La **mortalité** est très forte à la capture, pendant la traversée, puis dans les plantations.

## Le droit : le Code noir
L’édit de mars **1685**, dit **Code noir**, est rédigé sous Louis XIV pour les îles d’Amérique. Il organise l’esclavage : l’article 44 déclare les esclaves « meubles », il impose le baptême, encadre la discipline et les châtiments, et prévoit des conditions d’affranchissement. Il renforce le pouvoir des maîtres tout en encadrant partiellement leur arbitraire.

## Résistances et abolitions
Les esclaves résistent par la fuite (marronnage), les révoltes, le refus du travail. À **Saint-Domingue**, la révolte de **1791** aboutit à l’indépendance d’**Haïti** en **1804**. La Convention abolit l’esclavage en **1794** ; Bonaparte le rétablit en 1802. La Grande-Bretagne interdit la traite en 1807 et abolit l’esclavage dans ses colonies en 1833 (effectif en 1834) ; la France l’abolit définitivement en **1848** (Victor Schœlcher).

## Débats historiographiques
**Eric Williams** (*Capitalisme et esclavage*, 1944) lie l’essor industriel britannique au profit de la traite et de l’esclavage ; la thèse est très discutée. **Olivier Pétré-Grenouilleau** (*Les traites négrières*, 2004) a ouvert une polémique sur la définition de « crime contre l’humanité » et le rôle des traites non atlantiques. L’historiographie s’intéresse aussi aux voix des esclaves et à l’agentivité des Africains.

> L’esclavage colonial n’est pas un accident de l’histoire moderne, il en est un rouage central.

!> L’erreur classique : réduire la traite à un épisode périphérique ou croire que seuls les Européens y ont participé. Le système implique des marchands européens, des intermédiaires africains et des planteurs.

## Cas pratique
*Document.* Le Code noir de 1685 est un texte royal, destiné à fixer le statut des esclaves aux îles.

*Analyse.* C’est une source normative : il montre ce que le pouvoir veut établir, non la pratique réelle. L’article qui range l’esclave parmi les meubles dit la logique du système ; d’autres articles prévoient des protections que les maîtres n’appliquent guère.

*Conclusion.* Le texte révèle l’intervention de l’État monarchique dans l’organisation de l’esclavage ; il doit être confronté aux témoignages, aux registres de plantation et aux archives judiciaires.`,
          },
          questions: [
            ['Quel traité de 1494 partage le monde entre l’Espagne et le Portugal ?', ['Tordesillas', 'Utrecht', 'Ryswick', 'Westphalie'], 0, 'Tordesillas trace une ligne de partage entre les deux couronnes.'],
            ['Qui conquiert le Mexique entre 1519 et 1521 ?', ['Cortés', 'Pizarro', 'Colomb', 'Champlain'], 0, 'Hernán Cortés renverse l’empire aztèque.'],
            ['Quelles mines d’argent, découvertes en 1545, alimentent le commerce mondial ?', ['Potosí', 'Golconde', 'Kimberley', 'Klondike'], 0, 'Potosí, dans le Pérou espagnol, est l’une des grandes mines d’argent.'],
            ['Quel dominicain dénonce les abus de la conquête espagnole ?', ['Las Casas', 'Sepúlveda', 'Cortés', 'Champlain'], 0, 'Il écrit en 1552 la Très brève relation de la destruction des Indes.'],
            ['Quelle ville du Canada Champlain fonde-t-il en 1608 ?', ['Québec', 'Montréal', 'Halifax', 'Ottawa'], 0, 'Québec devient le centre de la Nouvelle-France.'],
            ['Que désigne le passage du milieu ?', ['La traversée de l’Atlantique par les captifs africains', 'La route de la soie', 'Le détroit de Magellan', 'La frontière du Rhin'], 0, 'C’est le segment du commerce triangulaire consacré au transport des captifs.'],
            ['Quel texte de 1685 organise l’esclavage aux îles d’Amérique françaises ?', ['Le Code noir', 'Le Code civil', 'L’édit de Nantes', 'Le Code Michaud'], 0, 'Il est promulgué sous Louis XIV.'],
            ['Quel événement de 1804 suit la révolte de 1791 à Saint-Domingue ?', ['L’indépendance d’Haïti', 'La création du Brésil', 'La fin de la traite espagnole', 'Le traité de Paris'], 0, 'Haïti devient la première république noire indépendante.'],
            ['Quelle année voit l’abolition définitive de l’esclavage en France ?', ['1848', '1794', '1802', '1833'], 0, 'Le décret est préparé par Victor Schœlcher en 1848.'],
            ['Quel pays interdit la traite des Noirs en 1807 ?', ['La Grande-Bretagne', 'La France', 'L’Espagne', 'Le Portugal'], 0, 'L’abolition de l’esclavage suit en 1833.'],
            ['Qui a écrit Capitalisme et esclavage (1944) ?', ['Eric Williams', 'Olivier Pétré-Grenouilleau', 'Marc Bloch', 'Fernand Braudel'], 0, 'Williams relie profits de la traite et révolution industrielle britannique.'],
            ['Pourquoi le Code noir ne décrit-il pas à lui seul la réalité de l’esclavage ?', ['C’est une norme du pouvoir, que les maîtres appliquent inégalement', 'Il est écrit par des esclaves', 'Il date du XIXe siècle', 'Il n’a jamais été appliqué nulle part'], 0, 'Il faut le confronter aux archives judiciaires et aux témoignages.'],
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
