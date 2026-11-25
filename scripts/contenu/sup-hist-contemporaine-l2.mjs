// HISTOIRE CONTEMPORAINE — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-contemporaine`, classe « L2 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-contemporaine',
  nom: 'Histoire contemporaine',

  titreMigration: 'HISTOIRE CONTEMPORAINE L2 HISTOIRE — GRANDE GUERRE, TOTALITARISMES, SECONDE GUERRE MONDIALE, VICHY (4 chapitres)',

  motif: `Contenu de la matière hist-contemporaine de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Quatre chapitres : la Première Guerre mondiale ; les totalitarismes de l’entre-deux-guerres ;
la Seconde Guerre mondiale ; Vichy, la collaboration et la Résistance. Chaque chapitre :
une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La Première Guerre mondiale',
          axe: 'Histoire contemporaine — 2e année',
          lecon: {
            titre: 'De Sarajevo à Versailles : une guerre totale (1914-1919)',
            cours: `La Première Guerre mondiale (1914-1918) est la première **guerre totale** : elle mobilise des millions d’hommes, toute l’économie et les opinions. Elle bouleverse l’Europe : chute de quatre empires (allemand, austro-hongrois, russe, ottoman), naissance de nouveaux États, traumatisme durable.

## Les origines
Le système d’alliances oppose la **Triple Alliance** (Allemagne, Autriche-Hongrie, Italie) à la **Triple Entente** (France, Royaume-Uni, Russie). Les tensions viennent des rivalités coloniales et navales, des nationalismes dans les Balkans, de la course aux armements. L’attentat de **Sarajevo** (**28 juin 1914**), où l’archiduc François-Ferdinand est tué par le nationaliste serbe Gavrilo Princip, déclenche la crise de juillet : ultimatum autrichien à la Serbie (23 juillet), déclaration de guerre (28 juillet), mobilisations en chaîne, déclaration allemande à la Russie (1er août) puis à la France (3 août), invasion de la Belgique et entrée du Royaume-Uni (4 août).

## Les grandes phases
| Date | Événement |
| Septembre 1914 | Bataille de la **Marne** : fin de la guerre de mouvement à l’Ouest |
| 1915-1917 | Guerre de position, tranchées ; offensives meurtrières |
| 1916 | **Verdun** (février-décembre) et **Somme** (juillet-novembre) |
| Avril 1917 | Échec de l’offensive du **Chemin des Dames** ; mutineries |
| 6 avril 1917 | Entrée en guerre des **États-Unis** |
| Mars 1918 | Paix de **Brest-Litovsk** entre l’Allemagne et la Russie bolchevique |
| 11 novembre 1918 | **Armistice** de Rethondes |

Les soldats subissent l’artillerie, les gaz, la boue ; les pertes sont très lourdes : on estime à environ neuf millions le nombre de soldats tués, dont environ 1,4 million de Français.

## Les sociétés en guerre
- **Front intérieur** : économie de guerre, travail des femmes dans les usines, rationnement, emprunts de guerre.
- **Union sacrée** en France (août 1914) : les partis politiques s’associent pour la défense nationale.
- **Propagande, censure, bourrage de crâne**, contrôle postal des lettres de soldats.
- **Violences contre les civils** : occupation, déportations, **génocide des Arméniens** dans l’Empire ottoman (1915).

## La sortie de guerre
Le **traité de Versailles** (**28 juin 1919**) est imposé à l’Allemagne : perte de territoires (Alsace-Lorraine rendue à la France), désarmement, réparations, et un article 231 qui lui attribue la responsabilité de la guerre. D’autres traités défont les empires : Saint-Germain (Autriche), Trianon (Hongrie), Sèvres (Empire ottoman), remplacé par Lausanne en 1923. La Société des Nations naît en 1920. La paix suscite rancœurs et révisionnismes.

## Débats historiographiques
- **Responsabilités** : **Fritz Fischer** (1961) soutient la responsabilité majeure de l’Allemagne ; **Christopher Clark** (*Les somnambules*, 2012) insiste sur la responsabilité partagée et l’engrenage ; la question reste discutée.
- **Consentement ou contrainte** : l’école de **Péronne** (Stéphane Audoin-Rouzeau, Annette Becker) parle de **culture de guerre**, adhésion de la société à la guerre ; le collectif CRID 14-18 met davantage en avant la contrainte (discipline, fusillés).
- **Jean-Jacques Becker** a étudié l’entrée en guerre des Français : une acceptation résolue, sans enthousiasme généralisé.

> La Grande Guerre est à la fois un conflit entre États et une épreuve de sociétés entières.

!> L’erreur classique : croire que tous les soldats partent « la fleur au fusil » en août 1914. Le sentiment dominant est le devoir, souvent teinté d’inquiétude.

## Cas pratique
*Document.* Des lettres de soldats, souvent interceptées par le **contrôle postal** instauré en 1916, constituent un corpus pour étudier le moral.

*Analyse.* Ces lettres sont des sources de première main, mais elles sont filtrées : le soldat n’écrit pas tout à sa famille, il craint la censure, il ménage ses proches. Les rapports du contrôle postal donnent une synthèse, mais écrite par l’administration.

*Conclusion.* Ces sources permettent d’éclairer les expériences ordinaires, à condition de croiser lettres, carnets, rapports militaires et mémoires et de tenir compte des filtres.`,
          },
          questions: [
            ['Quel événement du 28 juin 1914 déclenche la crise de juillet ?', ['L’attentat de Sarajevo', 'La bataille de la Marne', 'Le traité de Versailles', 'L’entrée en guerre des États-Unis'], 0, 'L’archiduc François-Ferdinand est assassiné.'],
            ['Quels pays forment la Triple Entente ?', ['France, Royaume-Uni, Russie', 'Allemagne, Autriche-Hongrie, Italie', 'France, Allemagne, Russie', 'Royaume-Uni, États-Unis, Japon'], 0, 'Les trois puissances s’opposent à la Triple Alliance.'],
            ['Quelle bataille de septembre 1914 arrête l’avance allemande ?', ['La Marne', 'Verdun', 'La Somme', 'Tannenberg'], 0, 'Elle met fin à la guerre de mouvement à l’Ouest.'],
            ['Quelles batailles de 1916 sont emblématiques de la guerre d’usure ?', ['Verdun et la Somme', 'Marne et Yser', 'Tannenberg et Gallipoli', 'Cambrai et Amiens'], 0, 'Elles font des centaines de milliers de victimes.'],
            ['Que désigne l’Union sacrée en France ?', ['Le rassemblement des partis pour la défense nationale', 'Une alliance militaire avec la Russie', 'La conscription obligatoire', 'Un traité avec le pape'], 0, 'Elle est proclamée dès août 1914.'],
            ['Quand les États-Unis entrent-ils en guerre ?', ['Avril 1917', 'Août 1914', 'Novembre 1918', 'Juin 1919'], 0, 'Ils entrent en guerre le 6 avril 1917.'],
            ['Quel traité de mars 1918 sépare la Russie bolchevique de la guerre ?', ['Brest-Litovsk', 'Versailles', 'Trianon', 'Sèvres'], 0, 'Il fait perdre à la Russie de vastes territoires.'],
            ['Quelle date marque l’armistice sur le front occidental ?', ['11 novembre 1918', '28 juin 1919', '3 août 1914', '1er septembre 1939'], 0, 'L’armistice est signé à Rethondes.'],
            ['Quel article du traité de Versailles attribue la responsabilité de la guerre à l’Allemagne ?', ['L’article 231', 'L’article 16', 'L’article 1', 'L’article 100'], 0, 'Il sert de base aux réparations.'],
            ['Qui défend la thèse d’une responsabilité majeure de l’Allemagne en 1961 ?', ['Fritz Fischer', 'Christopher Clark', 'Jean-Jacques Becker', 'Marc Ferro'], 0, 'Sa thèse a provoqué un grand débat en Allemagne.'],
            ['Que désigne la notion de « culture de guerre » ?', ['L’adhésion des sociétés à la guerre et ses représentations', 'Une politique culturelle d’État', 'Le style de l’architecture militaire', 'L’histoire militaire seule'], 0, 'Elle est défendue par l’historial de Péronne.'],
            ['Pourquoi les lettres de soldats doivent-elles être lues avec précaution ?', ['Elles sont filtrées par la censure et l’autocensure', 'Elles sont toutes inventées', 'Elles n’existent pas avant 1918', 'Elles sont toutes écrites par des officiers'], 0, 'Le soldat ménage ses proches et craint le contrôle postal.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les totalitarismes de l’entre-deux-guerres',
          axe: 'Histoire contemporaine — 2e année',
          lecon: {
            titre: 'Fascisme, nazisme, stalinisme : régimes, violences, comparaisons',
            cours: `L’entre-deux-guerres voit s’installer en Europe des régimes qui visent le contrôle total de la société : l’Italie fasciste, l’Allemagne nazie, l’URSS stalinienne. Le terme **totalitarisme** est employé par les contemporains puis théorisé après la guerre, notamment par **Hannah Arendt** (*Les origines du totalitarisme*, 1951) ; il fait toujours l’objet de débats.

## Les conditions d’émergence
La Grande Guerre, la crise économique de 1929, la peur de la révolution bolchevique, la faiblesse des démocraties et un sentiment d’humiliation (Allemagne) favorisent des mouvements qui promettent ordre et régénération nationale.

## L’Italie fasciste
**Mussolini**, ancien socialiste, fonde les Faisceaux (1919). La **marche sur Rome** (octobre 1922) le porte à la tête du gouvernement ; il consolide sa dictature par les « lois fascistissimes » (1925-1926) : partis interdits, presse muselée, police politique. Le régime mêle culte du chef (le **Duce**), corporatisme et accord avec l’Église (**accords du Latran**, 1929). Il conquiert l’Éthiopie (1935-1936) et s’allie à Hitler.

## L’Allemagne nazie
- **30 janvier 1933** : Hitler est nommé chancelier par le président Hindenburg, au terme de manœuvres de l’élite conservatrice.
- **27 février 1933** : incendie du Reichstag, prétexte à des décrets d’exception.
- **23 mars 1933** : loi des pleins pouvoirs, votée sous la pression, que seuls les sociaux-démocrates refusent.
- **30 juin-2 juillet 1934** : **Nuit des longs couteaux**, élimination des SA et de rivaux ; à la mort d’Hindenburg (2 août 1934), Hitler cumule les fonctions de chancelier et de président : le **Führer**.
- **Septembre 1935** : **lois de Nuremberg**, qui privent les Juifs de la citoyenneté.
- **9-10 novembre 1938** : **Nuit de Cristal**, pogrom organisé.

Le régime repose sur la propagande (Goebbels), la terreur (Gestapo, SS, camps de concentration dès 1933), l’embrigadement de la jeunesse et un racisme d’État (antisémitisme, eugénisme).

## L’URSS de Staline
Après la mort de Lénine (1924), **Staline** s’impose contre ses rivaux. À partir de 1928-1929, il lance les **plans quinquennaux** (industrialisation) et la **collectivisation forcée** des campagnes, qui provoque une famine majeure en 1932-1933, notamment en Ukraine (le **Holodomor**). La **Grande Terreur** de 1937-1938 frappe cadres du parti, de l’armée et de simples citoyens : des centaines de milliers d’exécutions. Le **Goulag**, système de camps, constitue un instrument de répression et de travail forcé.

## Traits communs et différences
| Traits | Fascisme italien | Nazisme | Stalinisme |
| Chef charismatique | Oui | Oui | Oui |
| Parti unique, encadrement | Oui | Oui | Oui |
| Violence d’État | Oui | Oui, extermination raciale | Oui, terreur de masse |
| Fondement idéologique | Nation, État | Race | Classe, révolution |

Les trois régimes se distinguent par leur idéologie et par la nature de leur violence. Comparer n’est pas assimiler.

## Débats historiographiques
Le concept de totalitarisme (Arendt, Friedrich et Brzezinski) est critiqué : il minorerait les différences, les luttes internes, les marges de manœuvre des sociétés. **Ian Kershaw** (*Hitler*) analyse un pouvoir fondé sur une dynamique où chacun « travaille en direction du Führer ». Les débats opposent aussi les historiens **intentionnalistes** (rôle de la volonté du chef) et **fonctionnalistes** (rôle des structures), surtout sur la Shoah.

> Un régime totalitaire cherche à contrôler jusqu’à la vie privée, mais la société n’est jamais totalement soumise.

!> L’erreur classique : mettre sur le même plan les régimes en niant leurs différences ; ou au contraire refuser toute comparaison. La comparaison est un outil d’analyse.

## Cas pratique
*Sujet.* « Comment Hitler accède-t-il au pouvoir en 1933 ? »

*Analyse.* Un plan en deux temps : les conditions (crise de 1929, chômage, faiblesse de la République de Weimar, popularité du NSDAP, premier parti aux élections de 1932) ; les circonstances (calculs des élites conservatrices, qui pensent contrôler Hitler). Hitler n’est pas élu chancelier : il est nommé.

*Conclusion.* Le nazisme arrive au pouvoir par la voie légale mais profite de ses ambiguïtés ; la dictature s’installe en quelques mois par décrets et violences.`,
          },
          questions: [
            ['Quel événement d’octobre 1922 porte Mussolini au pouvoir ?', ['La marche sur Rome', 'Le putsch de la Brasserie', 'La Longue Marche', 'Le pacte de Rome'], 0, 'Le roi lui confie le gouvernement.'],
            ['Quel accord de 1929 règle la question des rapports entre l’Italie et le Vatican ?', ['Les accords du Latran', 'Le concordat de 1801', 'Le pacte d’Acier', 'Les accords de Locarno'], 0, 'Mussolini et le pape les signent.'],
            ['Quel jour Hitler est-il nommé chancelier ?', ['30 janvier 1933', '27 février 1933', '1er septembre 1939', '9 novembre 1923'], 0, 'Hindenburg le nomme chancelier.'],
            ['Que prépare l’incendie du Reichstag du 27 février 1933 ?', ['Des décrets d’exception suspendant les libertés', 'Un référendum', 'Une guerre contre la France', 'Un accord avec l’URSS'], 0, 'Il sert de prétexte à la suspension des libertés.'],
            ['Quelle opération de juin 1934 élimine des chefs des SA ?', ['La Nuit des longs couteaux', 'La Nuit de Cristal', 'La Marche sur Berlin', 'Le putsch de Kapp'], 0, 'Röhm et d’autres sont éliminés.'],
            ['Quelles lois de 1935 privent les Juifs de la citoyenneté allemande ?', ['Les lois de Nuremberg', 'La loi des pleins pouvoirs', 'Le décret Crémieux', 'Les lois Jim Crow'], 0, 'Elles définissent juridiquement les Juifs.'],
            ['Quelle date correspond à la Nuit de Cristal ?', ['9-10 novembre 1938', '30 juin 1934', '23 mars 1933', '1er avril 1933'], 0, 'Synagogues et commerces sont détruits, des milliers de Juifs arrêtés.'],
            ['Quel événement provoque la grande famine de 1932-1933 en Ukraine ?', ['La collectivisation forcée', 'La Première Guerre mondiale', 'L’invasion allemande', 'Une épidémie'], 0, 'La politique de réquisition des grains aggrave la famine.'],
            ['Quelle période de répression frappe l’URSS en 1937-1938 ?', ['La Grande Terreur', 'La Nuit de Cristal', 'La NEP', 'Le dégel'], 0, 'Elle s’accompagne de purges et d’exécutions de masse.'],
            ['Qui publie Les origines du totalitarisme en 1951 ?', ['Hannah Arendt', 'Ian Kershaw', 'Raymond Aron', 'Marc Bloch'], 0, 'Arendt propose une analyse du nazisme et du stalinisme.'],
            ['Quelle fonction l’historien Kershaw souligne-t-il dans le pouvoir de Hitler ?', ['Chacun travaille en direction du Führer', 'Un pouvoir sans chef', 'Un régime parlementaire', 'Une dictature sans propagande'], 0, 'Il décrit un régime où l’initiative des subordonnés compte.'],
            ['Pourquoi dit-on que Hitler n’a pas été « élu chancelier » ?', ['Il a été nommé par le président Hindenburg', 'Il a été désigné par référendum', 'Il a fait un coup d’État militaire en 1933', 'Le Reichstag n’existait plus'], 0, 'La nomination est légale, issue de calculs politiques.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La Seconde Guerre mondiale',
          axe: 'Histoire contemporaine — 2e année',
          lecon: {
            titre: 'Une guerre mondiale et idéologique (1939-1945)',
            cours: `La **Seconde Guerre mondiale** (1939-1945) est le conflit le plus meurtrier de l’histoire : on l’estime généralement à environ soixante millions de morts, dont une majorité de civils. Elle associe guerre d’États, guerre idéologique, guerre d’occupation et génocide.

## Les origines
La politique d’**apaisement** des démocraties face aux ambitions d’Hitler (remilitarisation de la Rhénanie 1936, Anschluss 1938) culmine aux accords de **Munich** (septembre 1938), qui livrent les Sudètes. Le **pacte germano-soviétique** du **23 août 1939** prépare le partage de la Pologne. Le **1er septembre 1939**, l’Allemagne attaque la Pologne ; la France et le Royaume-Uni déclarent la guerre le 3 septembre.

## Les grandes étapes
| Date | Événement |
| 1939-1940 | Conquête de la Pologne, « drôle de guerre » à l’Ouest |
| 10 mai-22 juin 1940 | Offensive allemande à l’Ouest ; armistice franco-allemand |
| 1940 | Bataille d’Angleterre, que l’Allemagne ne gagne pas |
| 22 juin 1941 | **Invasion de l’URSS** (opération Barbarossa) |
| 7 décembre 1941 | Attaque japonaise sur **Pearl Harbor** : la guerre devient mondiale |
| Août 1942-février 1943 | **Stalingrad**, tournant sur le front de l’Est |
| 1942 | Midway dans le Pacifique, El Alamein en Afrique du Nord |
| 6 juin 1944 | **Débarquement de Normandie** |
| 8 mai 1945 | Capitulation allemande |
| 6 et 9 août 1945 | Bombes atomiques sur **Hiroshima** et **Nagasaki** |
| 2 septembre 1945 | Capitulation du Japon |

## L’Europe occupée
L’Allemagne exploite les ressources de l’Europe occupée, pratique le travail forcé et la répression. La **guerre à l’Est** est une guerre d’anéantissement : les civils soviétiques, les prisonniers de guerre, les populations visées sont frappés avec une extrême violence. Les peuples résistent ou collaborent, selon des modalités très variées.

## La Shoah
Les nazis persécutent les Juifs dès 1933 ; en 1941, avec l’invasion de l’URSS, les **Einsatzgruppen** fusillent massivement les Juifs. La **conférence de Wannsee** (**20 janvier 1942**) coordonne l’organisation administrative de la « solution finale ». Les camps d’extermination (Chelmno, Belzec, Sobibor, Treblinka, Auschwitz-Birkenau, Majdanek) tuent la majorité des victimes : environ **six millions de Juifs** sont assassinés. D’autres groupes sont persécutés : Tsiganes, handicapés, opposants, homosexuels, prisonniers soviétiques.

## Guerre totale et fin
Le conflit mobilise toute l’économie et recourt aux bombardements de villes (Londres, Coventry, Dresde, Tokyo). Les conférences alliées (Téhéran 1943, Yalta février 1945, Potsdam juillet 1945) organisent l’après-guerre. Le **procès de Nuremberg** (1945-1946) juge les principaux dirigeants nazis ; l’**ONU** est créée en 1945.

## Débats historiographiques
Sur la Shoah, l’historiographie a longtemps opposé **intentionnalistes** (un plan dès l’origine) et **fonctionnalistes** (une radicalisation progressive) ; la synthèse retient une décision prise en plusieurs temps, dans le contexte de la guerre à l’Est. **Raul Hilberg** (*La destruction des Juifs d’Europe*, 1961) a analysé la machine administrative ; **Christopher Browning** a étudié des exécutants ordinaires. Les historiens discutent aussi du rôle des bombardements de civils et de l’ampleur des bilans.

> La guerre de 1939-1945 est inséparable du projet racial nazi : elle n’est pas seulement un affrontement d’armées.

!> L’erreur classique : confondre capitulation allemande (8 mai 1945) et fin de la guerre (2 septembre 1945), ou réduire la Shoah à un épisode « parmi d’autres » de la guerre.

## Cas pratique
*Document.* Le **procès-verbal de la conférence de Wannsee** (20 janvier 1942), rédigé par Eichmann pour Heydrich, a été retrouvé en 1947 dans les archives du ministère des Affaires étrangères allemand.

*Analyse.* Le texte utilise un vocabulaire bureaucratique et euphémistique (évacuation vers l’Est, traitement approprié). Il énumère onze millions de Juifs d’Europe visés. C’est un document de première main, mais ce n’est pas le moment d’une décision unique : il montre la coordination des administrations.

*Conclusion.* Le document est essentiel pour comprendre le processus, à lire avec les autres sources (témoignages, archives des camps, procès).`,
          },
          questions: [
            ['Quels accords de septembre 1938 livrent les Sudètes à Hitler ?', ['Les accords de Munich', 'Les accords de Locarno', 'Le pacte germano-soviétique', 'Les accords de Yalta'], 0, 'C’est le sommet de la politique d’apaisement.'],
            ['Quand est signé le pacte germano-soviétique ?', ['23 août 1939', '1er septembre 1939', '22 juin 1941', '7 décembre 1941'], 0, 'Il comporte un protocole secret de partage de la Pologne.'],
            ['Quel événement du 1er septembre 1939 déclenche la guerre en Europe ?', ['L’invasion de la Pologne', 'L’attaque de Pearl Harbor', 'L’Anschluss', 'La chute de Paris'], 0, 'La France et le Royaume-Uni déclarent la guerre le 3 septembre.'],
            ['Quelle opération allemande débute le 22 juin 1941 ?', ['Barbarossa, l’invasion de l’URSS', 'Le Blitz', 'Le Mur de l’Atlantique', 'Les Ardennes'], 0, 'Elle ouvre le front de l’Est.'],
            ['Quelle attaque du 7 décembre 1941 fait entrer les États-Unis dans la guerre ?', ['Pearl Harbor', 'Midway', 'Iwo Jima', 'Okinawa'], 0, 'Le Japon attaque la flotte américaine à Hawaï.'],
            ['Quelle bataille marque un tournant sur le front de l’Est en 1942-1943 ?', ['Stalingrad', 'Koursk', 'Verdun', 'Tobrouk'], 0, 'La 6e armée allemande capitule en février 1943.'],
            ['Quelle date marque le débarquement de Normandie ?', ['6 juin 1944', '8 mai 1945', '15 août 1944', '11 novembre 1942'], 0, 'Les Alliés débarquent sur les plages normandes.'],
            ['Quelle date correspond à la capitulation allemande ?', ['8 mai 1945', '2 septembre 1945', '6 août 1945', '1er septembre 1939'], 0, 'La signature a lieu à Reims puis à Berlin, le 7 et le 8 mai.'],
            ['Que décide la conférence de Wannsee en janvier 1942 ?', ['Elle coordonne l’organisation de la « solution finale »', 'Elle lance l’invasion de l’URSS', 'Elle crée l’ONU', 'Elle ouvre le second front'], 0, 'Elle fait collaborer administrations et SS.'],
            ['Combien de Juifs d’Europe sont assassinés pendant la Shoah ?', ['Environ six millions', 'Environ 600 000', 'Environ un million', 'Environ vingt millions'], 0, 'Le chiffre est établi par les historiens à environ six millions.'],
            ['Quel procès juge les dirigeants nazis en 1945-1946 ?', ['Nuremberg', 'Tokyo', 'Riom', 'Eichmann'], 0, 'Un tribunal militaire international les juge.'],
            ['Pourquoi le procès-verbal de Wannsee exige-t-il une lecture critique ?', ['Il est rédigé en langage euphémistique par un fonctionnaire nazi', 'Il est écrit par un résistant', 'Il est postérieur à 1945', 'Il décrit la bataille de Stalingrad'], 0, 'Les termes administratifs masquent la réalité de l’extermination.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Vichy, la collaboration et la Résistance',
          axe: 'Histoire contemporaine — 2e année',
          lecon: {
            titre: 'La France de 1940 à 1944 : État français, collaboration, résistances',
            cours: `Après la défaite de juin 1940, la France est divisée : zone occupée au nord et sur la façade atlantique, zone dite libre au sud, jusqu’au 11 novembre 1942, date où les Allemands envahissent le Sud. Entre le régime de **Vichy**, la **collaboration** et la **Résistance**, l’historiographie a profondément renouvelé l’image longtemps dominée par le mythe d’une France résistante.

## La naissance de l’État français
L’armistice est signé le 22 juin 1940. Le **10 juillet 1940**, à Vichy, l’Assemblée nationale vote les pleins pouvoirs au maréchal **Pétain** (569 voix pour, 80 contre, 20 abstentions) ; la République disparaît au profit de l’**État français**. Pétain proclame une **Révolution nationale** : devise « Travail, Famille, Patrie », rejet de la République et du parlementarisme, valorisation du retour à la terre, de la famille, de l’autorité. Le régime est autoritaire, antisémite, antimaçonnique, anticommuniste.

## La politique de collaboration
- **Montoire** (24 octobre 1940) : rencontre de Pétain et d’Hitler ; Pétain annonce ensuite son entrée « dans la voie de la collaboration ».
- **Laval** et **Darlan** dirigent successivement le gouvernement ; Laval revient au pouvoir en avril 1942.
- Création de la **Milice** (janvier 1943), force de répression menée par Joseph Darnand.
- **Service du travail obligatoire** (février 1943) : jeunes envoyés travailler en Allemagne, ce qui accroît le nombre de réfractaires et grossit les maquis.
- Une **collaboration d’État** (Vichy) cohabite avec une **collaboration parisienne** de partis fascisants (Doriot, Déat).

## La persécution des Juifs
Le régime édicte de sa propre initiative le **premier statut des Juifs** (**3 octobre 1940**), qui les exclut de nombreuses fonctions, puis un second statut en juin 1941. Il crée un Commissariat général aux questions juives. À partir de 1942, la police française participe aux arrestations, notamment à la **rafle du Vél’ d’Hiv** (**16-17 juillet 1942**, environ 13 000 personnes). Environ 76 000 Juifs sont déportés de France ; la majorité de ceux qui vivent en France survivent, aussi grâce à des aides ponctuelles.

## La Résistance
| Forme | Exemples |
| Résistance extérieure | **Appel du 18 juin 1940** de de Gaulle depuis Londres ; France libre, puis Comité français de la Libération nationale (1943) |
| Mouvements | Combat, Libération, Franc-Tireur ; réseaux de renseignement et d’évasion |
| Maquis | Après le STO, 1943-1944 |
| Unification | **Jean Moulin**, délégué de de Gaulle, fonde le **Conseil national de la Résistance** (**27 mai 1943**) ; il est arrêté en juin 1943 et meurt en juillet |
| Libération | Insurrection de Paris en août 1944 ; gouvernement provisoire (GPRF) |

La Résistance rassemble des profils variés (militaires, communistes après juin 1941, chrétiens, socialistes, femmes). Elle reste minoritaire avant 1943 : la majorité des Français attend, s’adapte, survit, avec des attitudes qui évoluent selon la guerre.

## Mémoire et historiographie
- Après 1945, le **résistancialisme** (gaullien et communiste) met en avant une France unanimement résistante.
- **Robert Paxton** (*La France de Vichy*, 1972) démontre que Vichy a recherché la collaboration par ses propres choix ; l’ouvrage est d’abord mal accueilli en France.
- **Henry Rousso** (*Le syndrome de Vichy*, 1987) analyse les phases de la mémoire.
- Le **16 juillet 1995**, Jacques Chirac reconnaît la responsabilité de l’État français dans la rafle du Vél’ d’Hiv.

> Vichy n’est pas une parenthèse imposée par l’occupant : il a ses propres projets, qu’il met en œuvre à son initiative.

!> L’erreur classique : opposer Vichy « bouclier » à de Gaulle « épée », ou affirmer que la France entière résistait.

## Cas pratique
*Document.* Le **statut des Juifs du 3 octobre 1940**, loi promulguée par l’État français.

*Analyse.* Le texte définit juridiquement les Juifs selon des critères raciaux (grands-parents) et les exclut de la fonction publique, de l’enseignement, de la presse, de l’armée. Il est adopté sans demande allemande formelle : il traduit une politique propre de Vichy. Le contexte est celui de la défaite, du rejet de la République et d’un antisémitisme d’État ancien.

*Conclusion.* Le document prouve que l’antisémitisme de Vichy est autonome ; il doit être complété par les sources de la mise en œuvre (rafles, internements) pour comprendre la participation de l’administration.`,
          },
          questions: [
            ['Quand l’Assemblée nationale vote-t-elle les pleins pouvoirs à Pétain ?', ['10 juillet 1940', '18 juin 1940', '22 juin 1940', '11 novembre 1942'], 0, 'Le vote met fin à la IIIe République.'],
            ['Quelle devise remplace « Liberté, Égalité, Fraternité » sous Vichy ?', ['Travail, Famille, Patrie', 'Dieu et mon droit', 'Ordre et progrès', 'Force et honneur'], 0, 'C’est la devise de la Révolution nationale.'],
            ['Quel événement du 24 octobre 1940 engage Pétain vers la collaboration ?', ['La rencontre de Montoire avec Hitler', 'L’appel du 18 juin', 'La création du CNR', 'La rafle du Vél’ d’Hiv'], 0, 'Pétain annonce ensuite la voie de la collaboration.'],
            ['Quelle loi du 3 octobre 1940 exclut les Juifs de nombreuses fonctions ?', ['Le premier statut des Juifs', 'La loi Le Chapelier', 'Le décret Crémieux', 'La loi Gayssot'], 0, 'Vichy l’adopte de sa propre initiative.'],
            ['Quelle rafle des 16-17 juillet 1942 est menée par la police française ?', ['La rafle du Vél’ d’Hiv', 'La rafle d’Izieu', 'La rafle de Marseille', 'La rafle des Milices'], 0, 'Environ 13 000 personnes y sont arrêtées.'],
            ['Que crée Vichy en février 1943 ?', ['Le Service du travail obligatoire', 'Le Conseil national de la Résistance', 'La Légion des combattants', 'Le Commissariat aux questions juives'], 0, 'Il pousse de nombreux jeunes vers les maquis.'],
            ['Quelle force de répression est dirigée par Joseph Darnand ?', ['La Milice', 'La Gestapo', 'La Wehrmacht', 'La France libre'], 0, 'Elle est créée en janvier 1943.'],
            ['Quel événement du 18 juin 1940 marque le début de la France libre ?', ['L’appel de de Gaulle à Londres', 'Le discours de Pétain', 'L’armistice de Rethondes', 'La rafle du Vél’ d’Hiv'], 0, 'L’appel est lancé sur les ondes de la BBC.'],
            ['Qui fonde le Conseil national de la Résistance le 27 mai 1943 ?', ['Jean Moulin', 'Philippe Pétain', 'Pierre Laval', 'Joseph Darnand'], 0, 'Il unifie les mouvements de résistance.'],
            ['Quel historien américain montre en 1972 que Vichy a cherché la collaboration ?', ['Robert Paxton', 'Henry Rousso', 'Marc Ferro', 'Jean-Pierre Azéma'], 0, 'Son livre La France de Vichy renouvelle l’historiographie.'],
            ['Quel président reconnaît en 1995 la responsabilité de l’État français dans la rafle du Vél’ d’Hiv ?', ['Jacques Chirac', 'François Mitterrand', 'Charles de Gaulle', 'Valéry Giscard d’Estaing'], 0, 'Il prononce ce discours le 16 juillet 1995.'],
            ['Pourquoi le statut des Juifs de 1940 est-il significatif pour l’historien ?', ['Il est pris sans exigence allemande formelle, par Vichy lui-même', 'Il est imposé par un décret allemand', 'Il date de 1944', 'Il concerne les prisonniers de guerre'], 0, 'Il montre que l’antisémitisme de Vichy est autonome.'],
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
