// HISTOIRE MODERNE — L3 HISTOIRE (licence d’histoire, 3e année).
// Matière `hist-moderne`, classe « L3 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-moderne',
  nom: 'Histoire moderne',

  titreMigration: 'HISTOIRE MODERNE L3 HISTOIRE — RÉVOLUTION FRANÇAISE, CONSULAT ET EMPIRE, ÉCONOMIE ET POPULATION (3 chapitres)',

  motif: `Contenu de la matière hist-moderne de la licence d’histoire,
troisième année (classe « L3 histoire »).

Trois chapitres : la Révolution française ; le Consulat et l’Empire ;
l’économie et la population à l’époque moderne. Chaque chapitre :
une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La Révolution française',
          axe: 'Histoire moderne — 3e année',
          lecon: {
            titre: 'De 1789 à brumaire : une révolution et ses interprétations',
            cours: `La Révolution française (1789-1799) est l’un des objets les plus travaillés de l’historiographie. En L3, l’enjeu est double : maîtriser la chronologie et comprendre les **débats d’interprétation** qui l’entourent, car chaque génération d’historiens y a lu ses propres questions.

## Les grandes séquences
| Date | Événement |
| 5 mai 1789 | Ouverture des **États généraux** à Versailles |
| 17 juin 1789 | Le tiers état se proclame Assemblée nationale |
| 20 juin 1789 | **Serment du Jeu de paume** |
| 14 juillet 1789 | Prise de la Bastille |
| 4 août 1789 | Abolition des privilèges (nuit du 4 août) |
| 26 août 1789 | **Déclaration des droits de l’homme et du citoyen** |
| 1790 | Constitution civile du clergé (12 juillet) |
| 20-21 juin 1791 | **Fuite de Varennes** |
| 3 septembre 1791 | Première Constitution : monarchie constitutionnelle |
| 20 avril 1792 | Déclaration de guerre à l’Autriche |
| 10 août 1792 | Prise des Tuileries : chute de la monarchie |
| 20 septembre 1792 | Victoire de **Valmy** ; la Convention se réunit |
| 21 septembre 1792 | Abolition de la royauté ; la République est proclamée le lendemain |
| 21 janvier 1793 | Exécution de Louis XVI |

## La Terreur (1793-1794)
Menacée par la guerre étrangère, par l’insurrection de la **Vendée** (mars 1793) et par la crise économique, la Convention met en place un gouvernement d’exception : **Comité de salut public** (avril 1793), Tribunal révolutionnaire, **loi des suspects** (17 septembre 1793), maximum des prix. La Terreur fait plusieurs dizaines de milliers de victimes (on avance en général un ordre de grandeur de 17 000 condamnations à mort officielles, auxquelles s’ajoutent de nombreux morts sans jugement, en particulier en Vendée). Le **9 thermidor an II (27 juillet 1794)**, **Robespierre** est renversé et exécuté.

## Directoire et brumaire
La Constitution de l’an III (1795) crée le **Directoire**, régime instable entre royalistes et jacobins, qui compense par des coups de force (fructidor 1797) et dépend de plus en plus de l’armée. Le **coup d’État du 18 brumaire an VIII** (9 novembre 1799) porte Bonaparte au pouvoir.

## Les acquis durables
Égalité civile, abolition de la féodalité, laïcisation de l’état civil (1792), division du royaume en départements (1790), système métrique, vente des biens nationaux, liberté de conscience. Mais la Révolution connaît aussi l’esclavage maintenu dans les colonies après l’abolition du 4 février 1794 (rétabli en 1802) et l’exclusion politique des femmes.

## Les interprétations
- **Tocqueville** (*L’Ancien Régime et la Révolution*, 1856) insiste sur la continuité avec la centralisation monarchique.
- L’école dite **jacobine** (**Albert Mathiez**, **Albert Soboul**) la lit comme une révolution bourgeoise et populaire, avec l’alliance des sans-culottes.
- **François Furet** (*Penser la Révolution française*, 1978) critique ce récit et met l’accent sur le politique, le discours et la dynamique du « dérapage » vers la Terreur.
- **Mona Ozouf** étudie les fêtes et les représentations ; **Timothy Tackett** les expériences individuelles des députés ; les approches récentes parlent aussi d’une révolution atlantique (Haïti, 1791-1804).

> La Révolution est à la fois rupture (droits, égalité civile) et continuité (État centralisé).

!> L’erreur classique : réduire la Révolution à la Terreur, ou au contraire ignorer la violence politique qui l’accompagne.

## Cas pratique
*Document.* La **Déclaration des droits de l’homme et du citoyen** (26 août 1789) proclame dans son article premier que « les hommes naissent et demeurent libres et égaux en droits » et dans l’article 3 que le principe de toute souveraineté réside essentiellement dans la nation.

*Analyse.* Le texte est rédigé par l’Assemblée constituante, dans un cadre où la monarchie subsiste. Il affirme des droits naturels universels (liberté, propriété, sûreté, résistance à l’oppression) mais en laisse l’application à la loi. Il ne dit rien de l’esclavage, du droit de vote des femmes ni de la condition des juifs ou des protestants, qui seront traités ensuite par d’autres décrets.

*Conclusion.* La Déclaration est un texte fondateur, qui définit un projet plus qu’il ne décrit une réalité sociale. Elle devient une référence politique mondiale, ce qui explique la richesse de ses lectures et des débats sur ses limites.`,
          },
          questions: [
            ['Quel événement du 20 juin 1789 marque la résistance du tiers état ?', ['Le serment du Jeu de paume', 'La prise de la Bastille', 'La fuite de Varennes', 'Valmy'], 0, 'Les députés jurent de ne pas se séparer avant d’avoir donné une constitution à la France.'],
            ['Quel texte est adopté le 26 août 1789 ?', ['La Déclaration des droits de l’homme et du citoyen', 'La Constitution de l’an III', 'Le Code civil', 'Le Concordat'], 0, 'Elle précède la Constitution de 1791.'],
            ['Quel événement des 20-21 juin 1791 ruine la confiance dans Louis XVI ?', ['La fuite de Varennes', 'Le serment du Jeu de paume', 'Le 9 thermidor', 'Le 18 brumaire'], 0, 'Le roi, arrêté à Varennes, est ramené à Paris.'],
            ['Quelle victoire de septembre 1792 arrête l’invasion prussienne ?', ['Valmy', 'Fleurus', 'Marengo', 'Iéna'], 0, 'Elle est remportée le 20 septembre 1792.'],
            ['Quelle date est celle de l’exécution de Louis XVI ?', ['21 janvier 1793', '14 juillet 1789', '27 juillet 1794', '9 novembre 1799'], 0, 'Il est guillotiné place de la Révolution.'],
            ['Quelle loi du 17 septembre 1793 élargit la répression ?', ['La loi des suspects', 'La loi Le Chapelier', 'La loi agraire', 'La loi Jourdan'], 0, 'Elle permet d’arrêter largement les personnes jugées suspectes.'],
            ['Que se passe-t-il le 9 thermidor an II ?', ['Robespierre est renversé', 'Bonaparte prend le pouvoir', 'La monarchie tombe', 'La Bastille est prise'], 0, 'La chute de Robespierre met fin à la Terreur.'],
            ['Quel régime est instauré par la Constitution de l’an III ?', ['Le Directoire', 'Le Consulat', 'La monarchie constitutionnelle', 'L’Empire'], 0, 'Il dure de 1795 à 1799.'],
            ['Quelle date marque le coup d’État qui porte Bonaparte au pouvoir ?', ['18 brumaire an VIII (9 novembre 1799)', '9 thermidor an II', '10 août 1792', '4 août 1789'], 0, 'Il ouvre la voie au Consulat.'],
            ['Quel historien publie Penser la Révolution française en 1978 ?', ['François Furet', 'Albert Soboul', 'Albert Mathiez', 'Georges Lefebvre'], 0, 'Furet critique la lecture jacobine et insiste sur le politique.'],
            ['Que soutient l’école de Mathiez et Soboul ?', ['La Révolution est bourgeoise et populaire, avec les sans-culottes', 'La Révolution est un complot', 'La Révolution est seulement religieuse', 'La Révolution est un simple coup d’État'], 0, 'Elle met en avant les classes sociales.'],
            ['Pourquoi la Déclaration de 1789 est-elle un texte à lire avec recul ?', ['Elle formule un projet et ne règle ni l’esclavage ni les droits politiques des femmes', 'Elle est un faux', 'Elle date de 1815', 'Elle est écrite par Napoléon'], 0, 'Le texte énonce des principes dont l’application reste à construire.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le Consulat et l’Empire',
          axe: 'Histoire moderne — 3e année',
          lecon: {
            titre: 'Bonaparte, Napoléon : consolider la Révolution et conquérir l’Europe (1799-1815)',
            cours: `Le Consulat (1799-1804) et le Premier Empire (1804-1815) forment une séquence où Napoléon Bonaparte, général devenu chef d’État, **stabilise la France révolutionnaire** par des institutions durables, avant de mener une politique de conquêtes qui s’achève par la défaite. La question centrale : Napoléon est-il l’héritier de la Révolution ou son fossoyeur ?

## Le Consulat : un pouvoir fort et des institutions
La Constitution de l’an VIII (décembre 1799) donne l’essentiel du pouvoir au **Premier consul**, Bonaparte ; elle est approuvée par plébiscite. Il devient consul à vie en 1802. Ses grandes réalisations :
- **L’administration** : les **préfets** (loi du 28 pluviôse an VIII, février 1800) incarnent la centralisation.
- **Les finances** : **Banque de France** (1800), franc « germinal » (1803), qui reste stable pendant plus d’un siècle.
- **La paix religieuse** : le **Concordat** de 1801, signé avec Pie VII, reconnaît le catholicisme comme « religion de la majorité des Français », sans religion d’État.
- **Le droit** : le **Code civil** (21 mars 1804) fixe l’égalité devant la loi, la liberté individuelle, la propriété, mais maintient l’autorité maritale et paternelle.
- **L’éducation** : lycées (1802), université impériale (1808).
- **Les honneurs** : **Légion d’honneur** (1802), noblesse d’Empire (1808).

## L’Empire
Bonaparte est proclamé empereur en 1804 et sacré à Notre-Dame le **2 décembre 1804** en présence de Pie VII, qui n’y pose pas la couronne : Napoléon se couronne lui-même. Le régime est autoritaire : police de Fouché, censure de la presse, limitation du Corps législatif.

## Guerres et domination européenne
| Date | Événement |
| 21 octobre 1805 | Défaite navale de **Trafalgar** |
| 2 décembre 1805 | Victoire d’**Austerlitz** sur l’Autriche et la Russie |
| 1806 | Victoire d’Iéna, **blocus continental** contre le Royaume-Uni |
| 1808 | Début de la guerre d’Espagne, qui s’enlise |
| 1809 | Victoire de Wagram |
| 1812 | Campagne de Russie : désastre de la Grande Armée |
| 1813 | Défaite de **Leipzig** (bataille des Nations) |
| 6 avril 1814 | Première abdication ; exil à l’île d’Elbe |
| 18 juin 1815 | **Waterloo**, après les Cent-Jours ; exil à Sainte-Hélène |

L’Empire est un système de **domination** : annexions (Hollande, Hanséatiques, Rome), États satellites confiés à la famille (Joseph, Louis, Jérôme, Murat), États alliés. Le **Code civil**, le système métrique et la fin de la féodalité sont exportés, mais l’occupation, les réquisitions, la conscription et le blocus suscitent des résistances (Espagne, Tyrol, Prusse), qui nourrissent les nationalismes européens.

## Une société remodelée
La noblesse d’Empire fait entrer les notables de la Révolution dans une élite fondée sur le mérite et la fortune (**masses de granit**, 1802). Les biens nationaux sont garantis. Mais la conscription (plus de deux millions d’hommes mobilisés au total) et la guerre pèsent lourdement sur les familles, et l’esclavage est rétabli dans les colonies par la loi de 1802.

## Le débat historiographique
Les interprétations varient : **héritier** de la Révolution (il en garde l’égalité civile et l’État moderne), **fossoyeur** (il détruit la liberté politique), ou **continuateur de l’absolutisme**. Le **« mythe napoléonien »** se construit à partir du *Mémorial de Sainte-Hélène* (1823), et sert à la Monarchie de Juillet puis au Second Empire.

> Napoléon grave dans le droit les acquis civils de 1789 tout en supprimant les libertés politiques.

!> L’erreur classique : voir Napoléon comme un simple militaire. Ses institutions civiles (préfets, Code civil, Banque de France) ont une postérité bien plus longue que ses conquêtes.

## Cas pratique
*Document.* Le **Code civil des Français** (promulgué le 21 mars 1804) comprend plus de deux mille articles. Il pose l’égalité devant la loi, la liberté du travail, le caractère sacré de la propriété, la laïcité de l’état civil, mais l’article 213 impose à l’épouse l’obéissance à son mari.

*Analyse.* Le texte est un acte législatif, rédigé par des juristes (Tronchet, Portalis, Bigot de Préameneu, Maleville) sous l’autorité de Bonaparte. Il synthétise le droit coutumier, le droit romain et les acquis révolutionnaires. Il consolide une société de propriétaires et de familles patriarcales.

*Conclusion.* Le Code est un compromis : il garde l’essentiel des principes de 1789 pour les hommes, mais renforce l’autorité masculine. Il est exporté en Europe et reste la base du droit civil français.`,
          },
          questions: [
            ['Quelle institution consulaire de 1800 symbolise la centralisation administrative ?', ['Les préfets', 'Les intendants', 'Les parlements', 'Les commissaires de la Convention'], 0, 'Chaque département est dirigé par un préfet nommé par le pouvoir central.'],
            ['Quelle institution financière est créée en 1800 ?', ['La Banque de France', 'La Caisse d’épargne', 'La Cour des comptes', 'Le Crédit foncier'], 0, 'Elle est suivie du franc germinal en 1803.'],
            ['Que reconnaît le Concordat de 1801 ?', ['Le catholicisme comme religion de la majorité des Français', 'Une religion d’État', 'La séparation de l’Église et de l’État', 'Le rétablissement de la dîme'], 0, 'Il est signé avec le pape Pie VII.'],
            ['Quelle date marque la promulgation du Code civil ?', ['21 mars 1804', '9 novembre 1799', '2 décembre 1804', '18 juin 1815'], 0, 'Il est appelé Code Napoléon à partir de 1807.'],
            ['Quelle victoire du 2 décembre 1805 est restée célèbre ?', ['Austerlitz', 'Iéna', 'Wagram', 'Waterloo'], 0, 'Napoléon y bat les armées russe et autrichienne.'],
            ['Quelle défaite navale de 1805 ruine les projets de débarquement en Angleterre ?', ['Trafalgar', 'Aboukir', 'Cherbourg', 'Austerlitz'], 0, 'Nelson y détruit la flotte franco-espagnole.'],
            ['Que désigne le blocus continental ?', ['L’interdiction faite aux pays soumis de commercer avec le Royaume-Uni', 'Un siège de Paris', 'Une alliance avec la Russie', 'Un traité maritime avec l’Espagne'], 0, 'Il vise à ruiner l’économie britannique, à partir de 1806.'],
            ['Quelle campagne de 1812 anéantit une grande partie de la Grande Armée ?', ['La campagne de Russie', 'La campagne d’Égypte', 'La campagne d’Espagne', 'La campagne d’Italie'], 0, 'Le retrait de Moscou est désastreux.'],
            ['Quelle bataille de 1813 est appelée « bataille des Nations » ?', ['Leipzig', 'Wagram', 'Valmy', 'Eylau'], 0, 'Les coalisés y battent Napoléon.'],
            ['Où Napoléon est-il exilé après Waterloo ?', ['À Sainte-Hélène', 'À l’île d’Elbe', 'En Corse', 'En Angleterre'], 0, 'L’île d’Elbe était le lieu de son premier exil, en 1814.'],
            ['Quel texte contribue à bâtir le mythe napoléonien ?', ['Le Mémorial de Sainte-Hélène', 'Le Code civil', 'La Constitution de l’an III', 'Le Concordat'], 0, 'Publié en 1823, il présente Napoléon comme héritier de la Révolution.'],
            ['Pourquoi le Code civil est-il un compromis ?', ['Il garde l’égalité civile mais renforce l’autorité du mari', 'Il rétablit les ordres', 'Il supprime la propriété', 'Il rétablit la féodalité'], 0, 'Il reprend des principes de 1789 tout en consolidant la famille patriarcale.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Économie et population à l’époque moderne',
          axe: 'Histoire moderne — 3e année',
          lecon: {
            titre: 'Hommes, grains et échanges : les structures de l’Europe moderne',
            cours: `L’histoire économique et démographique de l’époque moderne (XVIe-XVIIIe siècles) a profondément renouvelé la discipline depuis les années 1930-1960, avec les travaux d’**Ernest Labrousse**, de **Pierre Goubert** (*Beauvais et le Beauvaisis*, 1960) et de **Fernand Braudel**. Il s’agit de comprendre une société rurale, soumise aux aléas climatiques, dont le rythme change lentement.

## Le régime démographique ancien
- **Natalité forte** (environ 35 à 40 naissances pour mille habitants) et **mortalité forte** (30 pour mille en année ordinaire) : la population croît peu.
- **Mortalité infantile** très élevée : environ un enfant sur quatre meurt avant un an. L’**espérance de vie à la naissance** est de l’ordre de 25 à 30 ans, ce qui ne signifie pas que les adultes meurent à 30 ans : un adulte qui survit à l’enfance peut vivre jusqu’à la soixantaine.
- **Crises de subsistance** (« crises d’ancien type » selon Labrousse) : une mauvaise récolte fait grimper le prix du grain ; la faim, les maladies et la baisse des conceptions entraînent une **surmortalité**. Les années 1693-1694 et 1709 sont les plus meurtrières du règne de Louis XIV.
- **Épidémies** : la peste recule en Occident après la dernière grande flambée de Marseille (1720-1722).
- **Mariage tardif** (autour de 25 ans pour les femmes en Europe de l’Ouest) : la fécondité est limitée par ce modèle.

Au XVIIIe siècle, la mortalité recule (fin de la peste, moins de famines, progrès relatifs de l’hygiène et de l’alimentation) et la population européenne **s’accroît** : la France passe d’environ 20 millions d’habitants vers 1700 à plus de 28 millions en 1789.

## L’agriculture
L’essentiel des habitants est rural. Les rendements sont faibles (en céréales, de 4 à 6 grains récoltés pour un semé) et l’assolement triennal laisse une partie des terres en **jachère**. Des innovations apparaissent, surtout en Angleterre et aux Pays-Bas : cultures fourragères, rotation sans jachère, **enclosures** (remembrement privé qui supprime les droits d’usage collectifs).

## La proto-industrialisation
Dans les campagnes, une production textile est organisée par des négociants-fabricants qui fournissent la matière première à des paysans travaillant à domicile (« **Verlagssystem** » ou système de la fabrique dispersée). **Franklin Mendels** (1972) a nommé ce phénomène **proto-industrialisation** ; il est discuté, mais il aide à comprendre les origines de l’industrialisation.

## Un monde d’échanges
- **La révolution des prix du XVIe siècle** : les prix des denrées sont multipliés plusieurs fois entre 1500 et 1600. Les contemporains l’expliquaient par l’afflux de métaux précieux américains (**Jean Bodin**, 1568, répond à Malestroit) ; **Earl Hamilton** a étudié les arrivées d’argent à Séville. Les historiens y ajoutent la croissance démographique.
- **Les grandes places** : Anvers au XVIe siècle, puis Amsterdam, Londres.
- **Le commerce atlantique** : sucre, tabac, café, traite des esclaves (commerce triangulaire), ports de Nantes, Bordeaux, Liverpool.
- **Les compagnies à monopole** : Compagnies des Indes orientales anglaise (1600) et néerlandaise (1602), Compagnie française des Indes (1664).
- **Le mercantilisme** : l’État cherche à accumuler du métal précieux par un excédent commercial. **Colbert** (années 1660-1680) applique cette politique en France : manufactures, tarifs douaniers, marine.

## Les sources de l’historien
| Source | Intérêt |
| Registres paroissiaux | Baptêmes, mariages et sépultures : base de la démographie historique |
| Mercuriales | Prix des grains sur les marchés |
| Cadastres, terriers | Propriétés, rentes |
| Inventaires après décès | Niveau de fortune, objets possédés |
| Comptes de négociants | Réseaux commerciaux |

> L’économie moderne est dominée par la terre et les subsistances, mais elle s’ouvre à des échanges de plus en plus mondiaux.

!> L’erreur classique : croire que « l’espérance de vie » de 30 ans signifie que les adultes mouraient jeunes. Elle est tirée vers le bas par la mortalité infantile.

## Cas pratique
*Document.* Les **registres paroissiaux** sont rendus obligatoires pour les baptêmes par l’ordonnance de Villers-Cotterêts (1539), puis pour les mariages et sépultures par l’ordonnance de Blois (1579) ; ils sont tenus par les curés. En 1792, l’état civil est laïcisé.

*Analyse.* Ces sources de première main permettent la **reconstitution des familles** (méthode de Louis Henry et Michel Fleury, années 1950) : on suit les naissances, les âges au mariage, les décès. Elles ont des limites : omissions, protestants mal enregistrés après la révocation de l’édit de Nantes, qualité variable selon le curé.

*Conclusion.* Les registres paroissiaux sont la base de la démographie historique de l’époque moderne. Ils demandent une critique des lacunes, et se croisent avec d’autres sources (testaments, rôles fiscaux).`,
          },
          questions: [
            ['Quel historien publie en 1960 Beauvais et le Beauvaisis ?', ['Pierre Goubert', 'Ernest Labrousse', 'Marc Bloch', 'Jacques Le Goff'], 0, 'Goubert y étudie la démographie et la société d’un pays de la France du Nord.'],
            ['Que désigne l’expression « crise d’ancien type » (Labrousse) ?', ['Une crise provoquée par une mauvaise récolte et la hausse du prix du grain', 'Une crise bancaire', 'Une crise politique', 'Une crise industrielle'], 0, 'Elle entraîne famine, maladies et surmortalité.'],
            ['Quelle est l’espérance de vie à la naissance sous l’Ancien Régime ?', ['De l’ordre de 25 à 30 ans', 'De l’ordre de 60 ans', 'De l’ordre de 75 ans', 'De l’ordre de 10 ans'], 0, 'Elle est tirée vers le bas par la forte mortalité infantile.'],
            ['Quelles années sont marquées par de terribles crises de subsistance sous Louis XIV ?', ['1693-1694 et 1709', '1650 et 1660', '1730 et 1740', '1780 et 1789'], 0, 'Les hivers rigoureux et les mauvaises récoltes causent une surmortalité.'],
            ['Quelle est la dernière grande épidémie de peste en France ?', ['Marseille en 1720-1722', 'Paris en 1348', 'Lyon en 1630', 'Rouen en 1789'], 0, 'La peste de Marseille est la dernière grande flambée.'],
            ['Que désigne le mot « enclosures » ?', ['La clôture des terres supprimant les droits d’usage collectifs', 'Un impôt sur les clôtures', 'Un réseau de canaux', 'Une manufacture royale'], 0, 'Phénomène surtout anglais, qui transforme les campagnes.'],
            ['Qui a forgé le terme « proto-industrialisation » ?', ['Franklin Mendels', 'Fernand Braudel', 'Pierre Chaunu', 'Ernest Labrousse'], 0, 'Il l’a défini en 1972.'],
            ['Quelle explication contemporaine de la hausse des prix du XVIe siècle avance Jean Bodin ?', ['L’afflux de métaux précieux', 'Les guerres de Religion seulement', 'Le recul des échanges', 'L’invention de l’imprimerie'], 0, 'Bodin répond en 1568 à Malestroit et insiste sur l’abondance d’or et d’argent.'],
            ['Quel ministre de Louis XIV applique une politique mercantiliste ?', ['Colbert', 'Richelieu', 'Mazarin', 'Necker'], 0, 'Il développe les manufactures et les compagnies de commerce.'],
            ['Quelle ordonnance de 1539 rend obligatoire l’enregistrement des baptêmes ?', ['Villers-Cotterêts', 'Blois', 'Moulins', 'Nantes'], 0, 'Elle est aussi célèbre pour l’usage du français dans les actes.'],
            ['Quelle méthode utilisent Louis Henry et Michel Fleury avec les registres paroissiaux ?', ['La reconstitution des familles', 'La géographie des routes', 'La numismatique', 'La paléographie'], 0, 'Elle permet de calculer âges au mariage, fécondité et mortalité.'],
            ['Pourquoi l’espérance de vie de 30 ans ne signifie-t-elle pas que les adultes mouraient à 30 ans ?', ['Elle est tirée vers le bas par la mortalité infantile', 'Elle est calculée sur les seuls nobles', 'Elle ne tient pas compte des guerres', 'Elle ne concerne que les villes'], 0, 'Un adulte parvenu à vingt ans avait des chances d’atteindre la soixantaine.'],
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
