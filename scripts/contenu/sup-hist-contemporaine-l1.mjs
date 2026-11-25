// HISTOIRE CONTEMPORAINE — L1 HISTOIRE (licence d’histoire, 1re année).
// Matière `hist-contemporaine`, classe « L1 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-contemporaine',
  nom: 'Histoire contemporaine',

  titreMigration: 'HISTOIRE CONTEMPORAINE L1 HISTOIRE — FRANCE 1815-1870, INDUSTRIALISATION, IIIe RÉPUBLIQUE, COLONISATION (4 chapitres)',

  motif: `Contenu de la matière hist-contemporaine de la licence d’histoire,
première année (classe « L1 histoire »).

Quatre chapitres : la France de 1815 à 1870 ; l’industrialisation de l’Europe ; la IIIe République ;
la colonisation. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La France de 1815 à 1870',
          axe: 'Histoire contemporaine — 1re année',
          lecon: {
            titre: 'Quatre régimes en cinquante-cinq ans : monarchies, République, Empire',
            cours: `De la chute de Napoléon Ier (1815) à celle de Napoléon III (1870), la France connaît **quatre régimes** : la Restauration, la monarchie de Juillet, la IIe République et le Second Empire (sans compter les Cent-Jours de 1815). Cette période est celle de l’apprentissage difficile du **suffrage**, des libertés et de l’opposition entre héritiers de la Révolution et partisans de l’ordre ancien.

## La Restauration (1814-1830)
**Louis XVIII**, frère de Louis XVI, rétabli après la défaite de Napoléon, octroie la **Charte de 1814** : monarchie constitutionnelle avec deux chambres, **suffrage censitaire** très restreint (de l’ordre de quelques dizaines de milliers d’électeurs), liberté de la presse encadrée. Deux camps s’opposent : les **ultraroyalistes** et les libéraux. **Charles X** (1824-1830), plus conservateur, signe les **ordonnances de Saint-Cloud** (juillet 1830) qui suspendent la liberté de la presse et dissolvent la Chambre. Le peuple de Paris se soulève lors des **Trois Glorieuses** (27-29 juillet 1830).

## La monarchie de Juillet (1830-1848)
**Louis-Philippe**, de la branche d’Orléans, devient « roi des Français ». Le régime est un **libéralisme censitaire** : le droit de vote est un peu élargi mais reste réservé aux plus riches (environ 250 000 électeurs). La bourgeoisie domine. L’opposition grandit : républicains, ouvriers (révolte des **canuts** lyonnais de 1831 et 1834), légitimistes. La crise économique et le refus d’une réforme électorale mènent à la révolution de **février 1848**.

## La IIe République (1848-1851)
Le gouvernement provisoire proclame la République, établit en mars 1848 le **suffrage universel masculin** (environ 9 millions d’électeurs, contre moins d’un quart de million auparavant) et, sous l’impulsion de **Victor Schœlcher**, abolit l’**esclavage** dans les colonies le 27 avril 1848. Les **Journées de juin 1848** voient la répression sanglante d’une insurrection ouvrière à Paris. Le **10 décembre 1848**, **Louis-Napoléon Bonaparte**, neveu de Napoléon Ier, est élu président au suffrage universel. Le **2 décembre 1851**, il réalise un **coup d’État**.

## Le Second Empire (1852-1870)
Le régime devient l’**Empire** (proclamé le 2 décembre 1852) avec **Napoléon III**.
- L’**Empire autoritaire** (années 1850) : presse contrôlée, Corps législatif aux pouvoirs réduits, opposition réprimée.
- L’**Empire libéral** (années 1860) : libertés élargies (droit de coalition en 1864, droit de réunion, rôle accru du Parlement).
- **Économie** : essor des chemins de fer, des banques (Crédit mobilier), grands travaux d’**Haussmann** à Paris, traité de libre-échange avec le Royaume-Uni (1860).
- **Politique extérieure** : guerre de Crimée (1853-1856), campagne d’Italie (1859), expédition du Mexique (échec). La défaite face à la Prusse conduit à **Sedan** (**2 septembre 1870**) où l’empereur est capturé. La République est proclamée à Paris le **4 septembre 1870**.

## Les familles politiques
- **Légitimistes** : partisans de la branche aînée des Bourbons.
- **Orléanistes** : monarchie constitutionnelle, bourgeoisie.
- **Bonapartistes** : appel au peuple et autorité.
- **Républicains** : souveraineté du peuple, suffrage universel.

> Entre 1815 et 1870, la question n’est pas seulement « quel régime ? » mais « qui vote ? » : le suffrage s’élargit de quelques dizaines de milliers à des millions d’hommes.

!> L’erreur classique : dire que le suffrage universel de 1848 est un vote de tous. Il est universel mais masculin : les femmes n’obtiennent le droit de vote qu’en 1944.

## Cas pratique
*Sujet.* « 1848 : une révolution politique et sociale ? »

*Analyse.* Politique : chute de la monarchie, République, suffrage universel masculin. Social : abolition de l’esclavage, droit au travail revendiqué par les ouvriers, ateliers nationaux, puis répression des journées de juin. Les enjeux sociaux divisent républicains modérés et ouvriers.

*Conclusion.* La révolution de 1848 est un moment d’innovation politique majeure (suffrage universel masculin, abolition de l’esclavage) mais son échec social et l’inquiétude des notables ouvrent la voie à Louis-Napoléon Bonaparte, élu en décembre.`,
          },
          questions: [
            ['Quel texte fonde la monarchie constitutionnelle de la Restauration ?', ['La Charte de 1814', 'La Constitution de l’an VIII', 'Le Code civil', 'La Déclaration de 1789'], 0, 'Louis XVIII l’octroie en 1814.'],
            ['Quels événements de juillet 1830 renversent Charles X ?', ['Les Trois Glorieuses', 'Les Journées de juin', 'La Semaine sanglante', 'La Fronde'], 0, 'Un soulèvement parisien de trois jours.'],
            ['Quel roi est appelé « roi des Français » après 1830 ?', ['Louis XVIII', 'Charles X', 'Louis-Philippe', 'Napoléon III'], 2, 'Louis-Philippe, de la branche d’Orléans.'],
            ['Quel régime de vote caractérise la monarchie de Juillet ?', ['Le suffrage universel masculin', 'Le suffrage censitaire', 'Le suffrage féminin', 'Le tirage au sort'], 1, 'Le droit de vote reste réservé à un petit nombre de riches.'],
            ['Quelle réforme majeure est adoptée en mars 1848 ?', ['Le suffrage universel masculin', 'Le suffrage féminin', 'Le vote obligatoire pour tous', 'Le suffrage censitaire'], 0, 'Environ 9 millions d’hommes peuvent voter.'],
            ['Qui fait abolir l’esclavage en 1848 ?', ['Victor Schœlcher', 'Louis Blanc', 'Haussmann', 'Guizot'], 0, 'Le décret du 27 avril 1848 est préparé par Schœlcher.'],
            ['Que se passe-t-il le 2 décembre 1851 ?', ['Le coup d’État de Louis-Napoléon Bonaparte', 'La bataille de Sedan', 'La proclamation de la IIIe République', 'La chute de Charles X'], 0, 'Il prépare le passage à l’Empire en 1852.'],
            ['Quelle défaite de 1870 entraîne la chute du Second Empire ?', ['Waterloo', 'Sedan', 'Sébastopol', 'Solferino'], 1, 'Napoléon III est capturé à Sedan le 2 septembre 1870.'],
            ['Le suffrage universel de 1848 inclut les femmes.', ['Vrai', 'Faux'], 1, 'Il est masculin ; les femmes votent en France en 1945, après l’ordonnance de 1944.'],
            ['Quelle œuvre transforme Paris sous le Second Empire ?', ['Les travaux d’Haussmann', 'La Tour Eiffel', 'Le métro', 'La Commune'], 0, 'Percement de grandes avenues et assainissement.'],
            ['Quel courant politique défend la branche aînée des Bourbons ?', ['Les légitimistes', 'Les orléanistes', 'Les bonapartistes', 'Les républicains'], 0, 'Les légitimistes soutiennent la légitimité dynastique.'],
            ['Pourquoi les Journées de juin 1848 sont-elles un tournant ?', ['La République réprime une insurrection ouvrière', 'Elles proclament la République', 'Elles instituent le vote des femmes', 'Elles ramènent les Bourbons'], 0, 'La rupture entre bourgeoisie républicaine et ouvriers pèse sur la suite.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’industrialisation de l’Europe',
          axe: 'Histoire contemporaine — 1re année',
          lecon: {
            titre: 'Machines, usines, ouvriers : la révolution industrielle',
            cours: `La **révolution industrielle** désigne le passage d’une économie surtout agricole et artisanale à une économie fondée sur la **machine**, l’**usine** et les énergies fossiles. Elle débute en Grande-Bretagne dans la seconde moitié du XVIIIe siècle, puis gagne le continent au XIXe siècle. Le mot « révolution » est discuté : le processus est progressif et inégal selon les régions.

## Pourquoi la Grande-Bretagne d’abord ?
- **Agriculture** productive (enclosures, nouvelles rotations) qui libère de la main-d’œuvre.
- **Ressources** : charbon et fer proches.
- **Capitaux** et commerce colonial et maritime étendu.
- **Cadre politique** stable, libertés d’entreprendre, banques.
- **Innovations** techniques : la **machine à vapeur** perfectionnée par **James Watt** (années 1760-1780), la **mécanisation du textile** (métier à filer, métier à tisser), la production de fonte avec le coke.

## Le chemin de fer
La première ligne publique de voyageurs à locomotive à vapeur ouvre en Angleterre en **1825** (Stockton-Darlington). En France, le réseau se construit surtout sous la monarchie de Juillet et le Second Empire ; la **loi de 1842** organise un réseau en étoile autour de Paris, financé par l’État et des compagnies. Le rail réduit les coûts, accélère les échanges, intègre les marchés nationaux.

## La diffusion en Europe
La **Belgique** s’industrialise tôt (charbon, métallurgie). La **France** connaît une industrialisation plus progressive, avec le maintien d’un monde rural fort. L’**Allemagne** s’industrialise tardivement mais très vite : l’union douanière du **Zollverein** (1834) crée un marché commun ; l’essor de la Ruhr s’appuie sur le charbon et l’acier.

## Deux phases
| Phase | Période | Énergies et secteurs |
| Première révolution industrielle | Fin XVIIIe-milieu XIXe | Charbon, vapeur, textile, métallurgie, chemin de fer |
| Seconde révolution industrielle | Après 1870 environ | Électricité, acier, chimie, pétrole, automobile |

## Une société transformée
- **Urbanisation** : l’exode rural gonfle les villes, où l’habitat ouvrier est souvent insalubre.
- **Démographie** : la population européenne croît fortement au XIXe siècle.
- **Patronat et bourgeoisie** d’affaires s’affirment ; les **ouvriers** forment un **prolétariat** soumis à de longues journées, à de bas salaires, à l’insécurité du chômage ; le travail des **enfants** est courant.
- **Législation sociale** : en France, la loi de **1841** limite le travail des enfants (interdit avant 8 ans), puis des lois ultérieures renforcent la protection.

## Les réponses ouvrières et idéologiques
- Les **ouvriers** s’organisent : **trade-unions** en Grande-Bretagne, **chartisme** (réformes politiques), révoltes comme celles des **canuts** à Lyon (1831, 1834). En France, la loi **Waldeck-Rousseau** (1884) reconnaît les **syndicats**.
- Les **socialistes** (Saint-Simon, Fourier, Proudhon) et **Marx** et **Engels** avec le **Manifeste du parti communiste** (1848) critiquent le capitalisme.
- L’Église catholique répond par l’encyclique **Rerum novarum** (1891).

## Les expositions universelles
Elles mettent en scène le progrès : Londres 1851 (Crystal Palace), Paris 1889 (Tour Eiffel).

> L’industrialisation n’est pas qu’une affaire de machines : elle transforme les villes, le travail, les classes et la politique.

!> L’erreur classique : dire que l’industrialisation est brutale et simultanée en Europe. Elle est progressive, inégale selon les régions, et l’artisanat et le monde rural subsistent longtemps.

## Cas pratique
*Sujet.* « Pourquoi la révolution industrielle commence-t-elle en Grande-Bretagne ? »

*Analyse.* Plan en trois parties : (1) les atouts naturels et agricoles (charbon, productivité agricole) ; (2) les atouts commerciaux et financiers (empire, capitaux, banques) ; (3) le cadre institutionnel et les innovations (brevets, Watt, mécanisation).

*Conclusion.* La précocité britannique résulte d’une combinaison de facteurs, non d’une cause unique. La diffusion vers le continent dépend ensuite des États, des ressources et des marchés.`,
          },
          questions: [
            ['Quelle innovation de Watt est liée à la première industrialisation ?', ['La machine à vapeur perfectionnée', 'Le moteur à explosion', 'L’imprimerie', 'La dynamo'], 0, 'Watt perfectionne la machine à vapeur à la fin du XVIIIe siècle.'],
            ['Quel pays s’industrialise le premier ?', ['La France', 'La Grande-Bretagne', 'L’Allemagne', 'La Russie'], 1, 'Dès la seconde moitié du XVIIIe siècle.'],
            ['Quelle énergie domine la première révolution industrielle ?', ['Le charbon', 'Le pétrole', 'L’électricité', 'Le nucléaire'], 0, 'Charbon et vapeur dominent.'],
            ['Quelle union douanière allemande est créée en 1834 ?', ['Le Zollverein', 'La Hanse', 'La Confédération du Rhin', 'Le Commonwealth'], 0, 'Elle prépare l’unité économique allemande.'],
            ['Quelle loi de 1842 organise le réseau ferré français en étoile ?', ['La loi de 1842 sur les chemins de fer', 'La loi Le Chapelier', 'La loi Guizot de 1833', 'La loi Falloux'], 0, 'Elle organise le réseau autour de Paris.'],
            ['Que désigne la seconde révolution industrielle ?', ['L’essor de l’électricité, de l’acier, de la chimie et du pétrole', 'L’invention du tissage', 'La Révolution française', 'L’usage de la vapeur seule'], 0, 'Elle intervient surtout après 1870.'],
            ['Quelle loi de 1884 reconnaît les syndicats en France ?', ['La loi Waldeck-Rousseau', 'La loi Ferry', 'La loi Le Chapelier', 'La loi Falloux'], 0, 'Elle autorise la création de syndicats professionnels.'],
            ['Quel texte de Marx et Engels paraît en 1848 ?', ['Le Manifeste du parti communiste', 'Le Capital', 'Rerum novarum', 'Utopie'], 0, 'Publié à la veille des révolutions de 1848.'],
            ['Quelle encyclique de 1891 aborde la question ouvrière ?', ['Rerum novarum', 'Quanta cura', 'Syllabus', 'Pacem in terris'], 0, 'Le pape Léon XIII défend les droits des travailleurs.'],
            ['La révolte des canuts a lieu à Lyon.', ['Vrai', 'Faux'], 0, 'En 1831 et 1834, les ouvriers de la soie se révoltent.'],
            ['Quel monument est lié à l’Exposition universelle de Paris de 1889 ?', ['La tour Eiffel', 'Le Crystal Palace', 'Le Sacré-Cœur', 'L’Opéra Garnier'], 0, 'Elle est construite pour l’Exposition de 1889.'],
            ['Pourquoi parler de « révolution » industrielle est-il discuté ?', ['Parce que le processus est progressif et inégal', 'Parce qu’il n’y a pas eu de machines', 'Parce que cela n’a touché que les campagnes', 'Parce que la vapeur est antérieure'], 0, 'Les historiens nuancent le terme au profit d’un changement progressif.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La IIIe République',
          axe: 'Histoire contemporaine — 1re année',
          lecon: {
            titre: 'Enraciner la République : institutions, école, laïcité, crises',
            cours: `La **IIIe République** (1870-1940) est le régime le plus durable depuis 1789. Elle naît dans la défaite et s’enracine par des lois et des institutions. Elle connaît aussi des crises graves, qui la mettent à l’épreuve.

## La naissance (1870-1875)
Proclamée le **4 septembre 1870** après Sedan, elle conduit la guerre contre la Prusse. Après la capitulation, le **traité de Francfort** (mai 1871) cède l’**Alsace** et une partie de la **Lorraine** (la Moselle) à l’Allemagne et impose une indemnité de **cinq milliards de francs**. À Paris, la **Commune** (18 mars-28 mai 1871) est écrasée pendant la **Semaine sanglante**. L’Assemblée nationale, à majorité monarchiste, ne parvient pas à restaurer la monarchie. Les **lois constitutionnelles de 1875**, adoptées de justesse (**amendement Wallon**), organisent un régime parlementaire : un président de la République élu par les deux chambres (Sénat et Chambre des députés), un gouvernement responsable devant le Parlement.

## La victoire des républicains
La **crise du 16 mai 1877** (le président **Mac Mahon** renvoie le gouvernement républicain, dissout la Chambre) tourne à l’avantage des républicains, qui gagnent les élections. En **1879**, Mac Mahon démissionne, **Jules Grévy** lui succède : la République s’installe, le président s’efface devant le Parlement.

## Les lois républicaines (années 1880)
- **Liberté de la presse** et de **réunion** (1881).
- **Lois Ferry** : école publique **gratuite** (1881), puis **obligatoire** et **laïque** (1882), pour les enfants de 6 à 13 ans.
- **Syndicats** reconnus (1884), **divorce** rétabli (1884).
- **Loi sur les associations** (1901).

## Les contestations et les crises
- Le **boulangisme** (1886-1889) : un général populaire menace le régime.
- L’**affaire Dreyfus** (1894-1906) : le capitaine **Alfred Dreyfus**, accusé à tort d’espionnage au profit de l’Allemagne, est condamné en 1894. Le vrai coupable est **Esterhazy**. En 1898, **Zola** publie « J’accuse… ! » dans L’Aurore. Dreyfus est gracié en 1899 puis **réhabilité en 1906**. L’affaire divise la France en dreyfusards et antidreyfusards, et mobilise l’opinion autour des droits de l’homme.
- L’**anticléricalisme** culmine avec la loi du **9 décembre 1905** de **séparation des Églises et de l’État**.

## La laïcité de 1905
La loi garantit la **liberté de conscience** et le libre exercice des cultes, et établit que la République ne reconnaît, ne salarie ni ne subventionne aucun culte. Les biens d’Église sont gérés par des **associations cultuelles**, ce qui provoque de vives tensions (inventaires de 1906).

## Les forces politiques
Républicains modérés (opportunistes), radicaux, socialistes (SFIO créée en 1905). Le régime est marqué par l’**instabilité ministérielle**, mais la haute administration assure la continuité.

> La IIIe République s’appuie sur l’école et sur la loi pour faire des citoyens ; sa force vient de son enracinement dans la société.

!> L’erreur classique : attribuer à la loi de 1905 l’interdiction des religions. Elle sépare l’État des Églises, garantit la liberté de conscience et de culte, et interdit les financements publics des cultes.

## Cas pratique
*Document.* L’article 2 de la loi de 1905 précise que la République ne reconnaît, ne salarie ni ne subventionne aucun culte.

*Analyse.* Le texte met fin au régime du **Concordat** de 1801 (sauf en Alsace-Moselle, alors allemande). Il est le fruit d’un long conflit entre l’Église et la République, après les lois scolaires et les congrégations. Il vise une neutralité de l’État, non une hostilité à la religion.

*Conclusion.* La loi de 1905 est un compromis : séparation et liberté de culte garanties, financement public supprimé. Elle fonde la laïcité française, dont l’application suscite des débats jusqu’à aujourd’hui.`,
          },
          questions: [
            ['Quand la République est-elle proclamée après Sedan ?', ['4 septembre 1870', '18 mars 1871', '1er janvier 1875', '14 juillet 1789'], 0, 'À Paris, le 4 septembre 1870.'],
            ['Quel traité de mai 1871 cède l’Alsace et une partie de la Lorraine ?', ['Francfort', 'Verdun', 'Versailles', 'Vienne'], 0, 'Francfort impose aussi une indemnité de cinq milliards de francs.'],
            ['Quel épisode se déroule du 18 mars au 28 mai 1871 ?', ['La Commune de Paris', 'La Fronde', 'Le boulangisme', 'La Terreur'], 0, 'Elle est écrasée par l’armée versaillaise.'],
            ['Quelles lois de 1875 organisent la IIIe République ?', ['Les lois constitutionnelles', 'Les lois Ferry', 'Les lois scélérates', 'Les lois de la Convention'], 0, 'Elles créent un régime parlementaire.'],
            ['Quelle crise de 1877 tourne à l’avantage des républicains ?', ['Le 16 mai', 'Le 6 février', 'Le 10 août', 'Le 2 décembre'], 0, 'Mac Mahon dissout la Chambre mais perd les élections.'],
            ['Quelle loi de 1882 rend l’école publique obligatoire et laïque ?', ['Les lois Ferry', 'La loi Falloux', 'La loi Guizot', 'La loi Debré'], 0, 'Jules Ferry en est l’inspirateur.'],
            ['Quel journal publie « J’accuse… ! » en 1898 ?', ['L’Aurore', 'Le Figaro', 'La Croix', 'Le Monde'], 0, 'Émile Zola y dénonce l’erreur judiciaire.'],
            ['En quelle année Dreyfus est-il réhabilité ?', ['1894', '1899', '1906', '1914'], 2, 'Il est gracié en 1899, puis réhabilité en 1906.'],
            ['Quelle loi de 1905 sépare les Églises et l’État ?', ['La loi du 9 décembre 1905', 'Le Concordat de 1801', 'La loi de 1881', 'La loi de 1901'], 0, 'Elle fonde la laïcité institutionnelle.'],
            ['Le président de la République est élu au suffrage universel direct en 1875.', ['Vrai', 'Faux'], 1, 'Il est élu par les deux chambres réunies.'],
            ['Quel texte la loi de 1905 met-elle fin à l’application générale ?', ['Le Concordat de 1801', 'La Charte de 1814', 'Le traité de Francfort', 'La loi Falloux'], 0, 'Le Concordat organisait les relations entre l’État et les cultes reconnus depuis 1801.'],
            ['Pourquoi l’affaire Dreyfus est-elle un événement majeur ?', ['Elle divise la société et mobilise l’opinion sur les droits de l’homme', 'Elle fait tomber la monarchie', 'Elle abolit l’armée', 'Elle supprime la presse libre'], 0, 'Elle structure le débat politique autour de la justice et de l’armée.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La colonisation',
          axe: 'Histoire contemporaine — 1re année',
          lecon: {
            titre: 'Conquérir, administrer, justifier : les empires coloniaux du XIXe siècle',
            cours: `La **colonisation** désigne la domination politique, économique et culturelle exercée par des puissances européennes sur des territoires hors d’Europe. Elle s’accélère au XIXe siècle, surtout après 1870 : c’est l’âge de l’**impérialisme**.

## Une première phase : l’Algérie
La France prend **Alger** en **juillet 1830**. La conquête dure plusieurs décennies : résistance de l’émir **Abd el-Kader** (jusqu’à sa reddition en 1847), soumission de la Kabylie en 1857. L’Algérie devient une colonie de peuplement et est divisée en départements français ; la population musulmane est soumise à un statut inférieur.

## L’expansion après 1870
- **Grande-Bretagne** : l’Inde (la Couronne gouverne directement après 1858), l’Égypte (occupée en 1882), de vastes terres d’Afrique.
- **France** : la **Tunisie** (protectorat en 1881), l’Indochine (Union indochinoise en 1887), l’**Afrique-Occidentale française** (AOF, 1895), Madagascar (1896), l’Afrique-Équatoriale française (1910), le Maroc (protectorat en 1912).
- **Léopold II**, roi des Belges, domine le **Congo** à titre personnel à partir de 1885.
- L’Allemagne et l’Italie rejoignent la compétition coloniale.

La **conférence de Berlin** (1884-1885) fixe les règles du partage de l’Afrique : une puissance doit exercer une « occupation effective ». Les frontières sont tracées sans consulter les peuples. La crise de **Fachoda** (1898) oppose Français et Britanniques au Soudan ; elle se résout en faveur de la Grande-Bretagne.

## Les justifications
- **Économiques** : matières premières, débouchés pour les produits, investissements.
- **Stratégiques et politiques** : bases navales, prestige après la défaite de 1871.
- **Idéologiques** : la « **mission civilisatrice** », fondée sur la conviction de la supériorité de la « race blanche », nourrie par un racisme prétendument scientifique. **Jules Ferry** défend la colonisation à la Chambre en 1885, tandis que des voix s’y opposent (Clemenceau, une partie de la droite, qui y voient une dispersion des forces).
- **Religieuses** : les missionnaires évangélisent.

## L’administration et le quotidien
Les colonies sont administrées selon deux modèles : l’**administration directe** (assimilation) et l’**administration indirecte** (protectorat, chefs locaux). Le **Code de l’indigénat** (appliqué en Algérie dès 1881) fixe un régime de sanctions administratives propre aux « indigènes », sans équivalent pour les colons. Les cultures obligatoires, le travail forcé, l’impôt de capitation transforment les sociétés locales.

## Les résistances
Résistances armées (Abd el-Kader, Samory Touré en Afrique de l’Ouest, révolte malgache), formes culturelles et religieuses. L’opposition anticolonialiste se développe en métropole (socialistes, quelques intellectuels).

## La mise en scène du colonialisme
Les **expositions coloniales** (Paris, 1931) et les « zoos humains » montrent le regard porté sur les colonisés.

> Une colonie n’est pas qu’un territoire : c’est un système de domination, justifié par un discours et subi par des sociétés qui résistent.

!> L’erreur classique : présenter la colonisation comme un projet uniforme et sans critique. Elle a ses promoteurs et ses opposants dès le XIXe siècle, et ses formes varient selon les lieux.

## Cas pratique
*Sujet.* « Le partage de l’Afrique : comment l’expliquer ? »

*Analyse.* Causes : rivalités entre puissances (Fachoda), intérêts économiques, prestige national, avancées techniques (quinine contre le paludisme, armes à tir rapide, vapeur). La conférence de Berlin (1884-1885) officialise des règles qui concernent les Européens et ignorent les Africains.

*Conclusion.* Le partage s’explique par la combinaison de facteurs économiques, géopolitiques et idéologiques ; il produit des frontières artificielles dont les conséquences durent après les indépendances.`,
          },
          questions: [
            ['En quelle année la France prend-elle Alger ?', ['1789', '1830', '1881', '1912'], 1, 'En juillet 1830, sous Charles X.'],
            ['Qui dirige la résistance algérienne jusqu’en 1847 ?', ['Abd el-Kader', 'Samory Touré', 'Ho Chi Minh', 'Atahualpa'], 0, 'L’émir se rend en 1847.'],
            ['Quel pays est placé sous protectorat français en 1881 ?', ['La Tunisie', 'Le Maroc', 'Madagascar', 'L’Égypte'], 0, 'Traité du Bardo, 1881.'],
            ['Quel pays est placé sous protectorat français en 1912 ?', ['Le Maroc', 'La Tunisie', 'L’Algérie', 'Le Sénégal'], 0, 'Traité de Fès.'],
            ['Quelle conférence fixe les règles du partage de l’Afrique ?', ['Berlin (1884-1885)', 'Vienne (1815)', 'Yalta (1945)', 'Versailles (1919)'], 0, 'On y pose le principe de l’occupation effective.'],
            ['Quelle crise de 1898 oppose la France et la Grande-Bretagne au Soudan ?', ['Fachoda', 'Agadir', 'Tanger', 'Dien Bien Phu'], 0, 'La France cède.'],
            ['Quel souverain domine le Congo à titre personnel ?', ['Léopold II', 'Guillaume II', 'Victoria', 'Napoléon III'], 0, 'Roi des Belges, il fonde l’État indépendant du Congo en 1885.'],
            ['Que désigne la « mission civilisatrice » ?', ['Un discours qui justifie la colonisation au nom d’une prétendue supériorité', 'Une mission de paix de l’ONU', 'Un traité commercial', 'Une loi de 1905'], 0, 'C’est un argument idéologique, sans valeur scientifique.'],
            ['Le Code de l’indigénat institue un régime de sanctions propre aux colonisés.', ['Vrai', 'Faux'], 0, 'Il est appliqué en Algérie dès 1881.'],
            ['Quel ensemble est constitué en 1887 par la France en Asie du Sud-Est ?', ['L’Union indochinoise', 'L’AOF', 'L’AEF', 'Le Commonwealth'], 0, 'Elle regroupe Annam, Tonkin, Cochinchine, Cambodge, puis Laos.'],
            ['Quelle différence existe entre administration directe et indirecte ?', ['Dans la seconde, on s’appuie sur des autorités locales', 'La première supprime les impôts', 'La seconde n’a pas d’armée', 'Il n’y en a aucune'], 0, 'Le protectorat conserve des chefs et des cadres locaux.'],
            ['Pourquoi les frontières africaines héritées de la colonisation posent-elles problème ?', ['Elles ont été tracées sans consulter les populations', 'Elles suivent exactement les peuples', 'Elles datent du Moyen Âge', 'Elles sont toutes naturelles'], 0, 'Elles regroupent ou séparent des peuples sans tenir compte des réalités locales.'],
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
