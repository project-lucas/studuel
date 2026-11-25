// HISTOIRE CONTEMPORAINE — L3 HISTOIRE (licence d’histoire, 3e année).
// Matière `hist-contemporaine`, classe « L3 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-contemporaine',
  nom: 'Histoire contemporaine',

  titreMigration: 'HISTOIRE CONTEMPORAINE L3 HISTOIRE — GUERRE FROIDE, DÉCOLONISATIONS, Ve RÉPUBLIQUE, CONSTRUCTION EUROPÉENNE (4 chapitres)',

  motif: `Contenu de la matière hist-contemporaine de la licence d’histoire,
troisième année (classe « L3 histoire »).

Quatre chapitres : la guerre froide ; les décolonisations ; la Ve République ;
la construction européenne. Chaque chapitre :
une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La guerre froide',
          axe: 'Histoire contemporaine — 3e année',
          lecon: {
            titre: 'Un monde bipolaire (1947-1991) : confrontation, détente, effondrement',
            cours: `La **guerre froide** désigne l’affrontement, sans guerre directe entre les deux grandes puissances, des États-Unis et de l’URSS, avec leurs alliés, de 1947 à 1991. Elle structure les relations internationales, mais ne se réduit pas à un duel : elle s’étend au monde entier et au champ idéologique, économique, culturel.

## Les origines (1945-1949)
Les alliés de la Seconde Guerre mondiale divergent sur l’Allemagne et l’Europe orientale. Le 22 février 1946, le diplomate américain **George Kennan** envoie de Moscou son « long télégramme » : il recommande une politique d’endiguement (**containment**). Le 5 mars 1946, Churchill évoque à Fulton un « rideau de fer ». Deux jalons marquent la rupture :
- **Doctrine Truman** (12 mars 1947) : soutien aux peuples « libres » menacés, d’abord la Grèce et la Turquie.
- **Plan Marshall** (annoncé en juin 1947) : aide économique à l’Europe, refusée par l’URSS et ses satellites. Moscou répond par le **Kominform** (septembre 1947) et la doctrine **Jdanov** des « deux camps ».

La crise de Berlin (**blocus** de juin 1948 à mai 1949, pont aérien) conduit à la naissance de deux États allemands (RFA et RDA, 1949) et à l’**OTAN** (4 avril 1949).

## L’extension du conflit
| Date | Événement |
| 1949 | Première bombe atomique soviétique ; victoire communiste en Chine |
| 1950-1953 | **Guerre de Corée**, premier conflit « chaud » |
| 1955 | **Pacte de Varsovie**, conférence de Bandung (tiers-monde) |
| 1956 | Rapport Khrouchtchev ; insurrection de Budapest écrasée |
| 1961 | Construction du **mur de Berlin** (août) |
| Octobre 1962 | **Crise des missiles de Cuba** : le monde frôle le conflit nucléaire |
| 1964-1975 | Guerre du Vietnam, avec l’engagement massif des États-Unis |

La **dissuasion nucléaire** et la peur de l’anéantissement mutuel limitent l’affrontement direct, mais les guerres par procuration se multiplient (Corée, Vietnam, Angola, Afghanistan).

## Coexistence et détente
Après la mort de Staline (1953), Khrouchtchev parle de **coexistence pacifique**. La détente, des années 1960 à 1979, produit des accords de limitation des armements (**SALT I**, 1972), l’ouverture à l’Ouest de la RFA (Ostpolitik de Brandt) et l’**Acte final d’Helsinki** (1975), qui reconnaît les frontières et affirme des principes de droits de l’homme. L’intervention soviétique en **Afghanistan** (décembre 1979) et le réarmement de Reagan relancent la tension.

## La fin
Arrivé au pouvoir en 1985, **Gorbatchev** engage la **perestroïka** et la **glasnost**, renonce à la doctrine de la souveraineté limitée et signe avec Reagan le traité sur les forces nucléaires intermédiaires (1987). Les régimes communistes s’effondrent en 1989 : **chute du mur de Berlin** (9 novembre 1989), réunification allemande (3 octobre 1990). L’URSS se dissout en décembre 1991.

## Historiographie
- L’école **orthodoxe** américaine rend l’URSS responsable ; l’école **révisionniste** (William A. Williams) insiste sur l’expansion économique américaine ; l’école **post-révisionniste** (John Lewis Gaddis) tente une synthèse.
- **Odd Arne Westad** (*The Global Cold War*, 2005) déplace l’attention vers le tiers-monde, où se jouent les conflits.
- Depuis l’ouverture des archives soviétiques dans les années 1990, la recherche examine de près les décisions de Staline et de Khrouchtchev.

> La guerre froide est un conflit idéologique et stratégique d’échelle mondiale, froid au centre, chaud aux marges.

!> L’erreur classique : croire que la guerre froide n’a connu aucune guerre. Les affrontements ont fait des millions de morts en Corée, au Vietnam et ailleurs.

## Cas pratique
*Document.* Le « long télégramme » de Kennan (22 février 1946) analyse la politique soviétique comme une combinaison de sentiment d’insécurité traditionnel russe et d’idéologie marxiste, et préconise une politique ferme et patiente. Il est repris en 1947 dans l’article signé « X » de *Foreign Affairs*.

*Analyse.* L’auteur est un diplomate en poste à Moscou, écrivant pour sa hiérarchie : le texte est un rapport d’analyse, non un plan de gouvernement. Il a eu une influence considérable, parce qu’il arrive au moment où Washington cherche une doctrine. Kennan a ensuite regretté que l’endiguement ait été compris de façon trop militaire.

*Conclusion.* Le document est précieux pour comprendre la perception américaine de l’URSS, mais il ne dit pas tout de la politique soviétique, qu’il faut confronter aux archives de Moscou.`,
          },
          questions: [
            ['Qui rédige en 1946 le « long télégramme » ?', ['George Kennan', 'Harry Truman', 'Winston Churchill', 'Henry Kissinger'], 0, 'Ce diplomate américain en poste à Moscou y expose l’analyse de la politique soviétique.'],
            ['Que désigne le terme containment ?', ['L’endiguement de l’expansion soviétique', 'Un traité de désarmement', 'Une alliance militaire', 'Une aide économique à l’URSS'], 0, 'Il devient l’axe de la politique américaine.'],
            ['Que vise la doctrine Truman de mars 1947 ?', ['Aider les peuples menacés, d’abord la Grèce et la Turquie', 'Reconstruire l’URSS', 'Créer l’ONU', 'Occuper l’Allemagne'], 0, 'Elle inaugure la politique d’endiguement.'],
            ['Quelle organisation naît le 4 avril 1949 ?', ['L’OTAN', 'Le Pacte de Varsovie', 'Le Kominform', 'La CECA'], 0, 'Elle réunit États-Unis, Canada et pays d’Europe occidentale.'],
            ['Que se passe-t-il à Berlin entre juin 1948 et mai 1949 ?', ['Un blocus soviétique et un pont aérien occidental', 'La construction du mur', 'Une insurrection', 'Une réunification'], 0, 'Les Occidentaux ravitaillent Berlin-Ouest par avion.'],
            ['Quel conflit chaud éclate en 1950 ?', ['La guerre de Corée', 'La guerre d’Algérie', 'La guerre des Six Jours', 'La guerre du Golfe'], 0, 'Elle se termine par un armistice en 1953.'],
            ['Quelle crise d’octobre 1962 fait craindre un conflit nucléaire ?', ['La crise des missiles de Cuba', 'La crise de Suez', 'La crise de Berlin de 1948', 'La crise de Prague'], 0, 'Kennedy et Khrouchtchev trouvent un compromis.'],
            ['Quel accord de 1975 reconnaît les frontières en Europe et affirme des principes sur les droits de l’homme ?', ['L’Acte final d’Helsinki', 'Le traité de Rome', 'Les accords SALT', 'Le traité de Varsovie'], 0, 'Il est signé par 35 États.'],
            ['Quel événement de décembre 1979 met fin à la détente ?', ['L’intervention soviétique en Afghanistan', 'La chute du mur', 'La crise de Cuba', 'La guerre de Corée'], 0, 'Elle entraîne une relance de la tension.'],
            ['Quelles politiques Gorbatchev engage-t-il à partir de 1985 ?', ['La perestroïka et la glasnost', 'Le stalinisme', 'La collectivisation', 'La NEP'], 0, 'Restructuration économique et transparence.'],
            ['Quelle date marque la chute du mur de Berlin ?', ['9 novembre 1989', '13 août 1961', '3 octobre 1990', '25 décembre 1991'], 0, 'Elle précède la réunification allemande.'],
            ['Pourquoi le long télégramme est-il à lire avec précaution ?', ['C’est un rapport d’un diplomate américain, qui reflète une perception de l’URSS', 'Il est écrit par Staline', 'Il est un faux', 'Il date de 1991'], 0, 'Il faut confronter ce point de vue aux archives soviétiques.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les décolonisations',
          axe: 'Histoire contemporaine — 3e année',
          lecon: {
            titre: 'La fin des empires coloniaux (1945-1975)',
            cours: `Les **décolonisations** désignent l’accession à l’indépendance de territoires colonisés, surtout d’Asie et d’Afrique, entre 1945 et les années 1970. Le pluriel est de rigueur : les trajectoires diffèrent selon les puissances coloniales, les territoires et les acteurs. Trois dimensions se combinent : **les mouvements nationaux**, **l’affaiblissement des métropoles** et **le contexte international** de la guerre froide.

## Les causes
- **Les guerres mondiales** affaiblissent les métropoles et délégitiment la domination. La Charte de l’Atlantique (1941) et la Charte de l’ONU (1945) affirment le droit des peuples à disposer d’eux-mêmes.
- **Les nationalismes** s’organisent : Congrès et Ligue musulmane en Inde, Viêt Minh de Hô Chi Minh, FLN en Algérie, Néo-Destour en Tunisie.
- **Les deux Grands** (États-Unis et URSS) se déclarent anticolonialistes, par principe ou par intérêt.
- **Le tiers-monde** : l’expression est forgée par Alfred Sauvy en 1952. La conférence de **Bandung** (avril 1955) réunit 29 pays d’Asie et d’Afrique et ouvre la voie au **non-alignement**.

## Les grandes étapes
| Date | Événement |
| 15 août 1947 | Indépendance de l’**Inde** et du Pakistan : partition sanglante |
| 1945-1949 | Indonésie : indépendance après la lutte contre les Pays-Bas |
| 1946-1954 | Guerre d’Indochine ; **Diên Biên Phu** (mai 1954), accords de Genève (juillet) |
| 1954-1962 | Guerre d’**Algérie** ; accords d’Évian (18 mars 1962), indépendance le 5 juillet 1962 |
| 1956 | Indépendance du Maroc et de la Tunisie ; crise de **Suez** |
| 1957 | Indépendance du Ghana, première colonie d’Afrique noire britannique |
| 1960 | « Année de l’Afrique » : dix-sept États africains accèdent à l’indépendance, dont la plupart des colonies françaises ; Congo belge |
| 1974-1975 | Chute de la dictature portugaise (révolution des Œillets) ; indépendance de l’Angola et du Mozambique |

## Des voies différentes
- **Voie négociée** : la Grande-Bretagne organise souvent un transfert de pouvoir progressif au sein du **Commonwealth**, sauf en Inde (partition), au Kenya (insurrection mau-mau) ou en Palestine.
- **Voie française** : la **loi-cadre Defferre** (1956) accorde une autonomie interne aux colonies d’Afrique noire. En 1958, seule la Guinée de Sékou Touré vote « non » à la Communauté proposée par de Gaulle, et devient indépendante. Les autres suivent en 1960.
- **Voie guerrière** : Indochine, Algérie, colonies portugaises. La guerre d’Algérie, qui a fait des centaines de milliers de morts (le bilan exact est débattu), provoque la chute de la IVe République.
- **Indépendances compliquées** : Congo (1960), avec la sécession du Katanga et l’assassinat de Lumumba (1961).

## Après les indépendances
Les nouveaux États héritent de frontières coloniales, souvent peu adaptées. Ils recherchent le développement dans un système économique dominé par l’Occident. Le **néocolonialisme** (Nkrumah) dénonce une dépendance économique persistante. Les migrations postcoloniales transforment aussi les sociétés des anciennes métropoles.

## Historiographie
- L’historiographie ancienne présentait la décolonisation comme un processus pensé par les métropoles.
- Charles-Robert Ageron, Jacques Marseille et d’autres se sont opposés sur le coût réel de l’empire pour la France.
- Frederick Cooper met en garde contre une histoire trop téléologique, où l’indépendance serait la seule issue envisagée dès l’origine : des projets de fédération ou de citoyenneté élargie ont existé.
- Les historiens étudient aujourd’hui les mémoires et les violences coloniales.

> La décolonisation est autant une histoire des peuples colonisés que des métropoles.

!> L’erreur classique : parler « de la décolonisation » comme d’un processus unique et pacifique. Les voies sont multiples, et beaucoup sont violentes.

## Cas pratique
*Document.* Le discours du Premier ministre britannique **Harold Macmillan** devant le Parlement sud-africain, au Cap, le 3 février 1960, évoque un « vent du changement » (*wind of change*) qui souffle sur l’Afrique et que les gouvernements doivent reconnaître comme un fait politique.

*Analyse.* Le discours est prononcé dans un pays qui pratique l’apartheid, devant un public blanc : c’est un avertissement politique. Il témoigne d’une prise de conscience britannique : maintenir l’ordre colonial coûterait trop cher. Il ne dit rien des motifs économiques et stratégiques, qui expliquent aussi le désengagement.

*Conclusion.* Le texte est précieux pour comprendre le pragmatisme britannique et la perception d’une dynamique irréversible. Il doit être replacé dans le contexte de 1960 et confronté aux voix des nationalistes africains.`,
          },
          questions: [
            ['Quelle conférence d’avril 1955 réunit des pays d’Asie et d’Afrique ?', ['Bandung', 'Yalta', 'Genève', 'Évian'], 0, 'Elle ouvre la voie au non-alignement.'],
            ['Qui forge l’expression « tiers-monde » en 1952 ?', ['Alfred Sauvy', 'Frantz Fanon', 'Hô Chi Minh', 'Nehru'], 0, 'Le démographe français l’emploie par analogie avec le tiers état.'],
            ['Quelle date marque l’indépendance de l’Inde et du Pakistan ?', ['15 août 1947', '5 juillet 1962', '3 février 1960', '9 mai 1950'], 0, 'La partition provoque d’importants massacres et déplacements.'],
            ['Quelle bataille de mai 1954 marque la défaite française en Indochine ?', ['Diên Biên Phu', 'Saïgon', 'Hanoï', 'Haïphong'], 0, 'Elle précède les accords de Genève.'],
            ['Quels accords du 18 mars 1962 mettent fin à la guerre d’Algérie ?', ['Les accords d’Évian', 'Les accords de Genève', 'Les accords de Munich', 'Les accords de Matignon'], 0, 'L’indépendance est proclamée le 5 juillet 1962.'],
            ['Quelle colonie d’Afrique noire devient indépendante en 1957 ?', ['Le Ghana', 'La Guinée', 'Le Congo', 'Le Sénégal'], 0, 'Kwame Nkrumah en est le premier dirigeant.'],
            ['Quel territoire vote « non » au référendum de 1958 de la Communauté française ?', ['La Guinée', 'Le Sénégal', 'Le Mali', 'La Côte d’Ivoire'], 0, 'La Guinée de Sékou Touré devient indépendante.'],
            ['Que désigne l’« année de l’Afrique » ?', ['1960, avec dix-sept indépendances', '1947, avec la partition de l’Inde', '1975, avec l’Angola', '1991, avec la fin de l’URSS'], 0, 'Dix-sept États africains accèdent à l’indépendance.'],
            ['Quelle loi de 1956 accorde une autonomie interne aux colonies d’Afrique noire françaises ?', ['La loi-cadre Defferre', 'La loi Veil', 'La loi Le Chapelier', 'La loi Falloux'], 0, 'Elle précède l’indépendance de 1960.'],
            ['Quel événement de 1974 hâte la fin de l’empire colonial portugais ?', ['La révolution des Œillets', 'La crise de Suez', 'La guerre du Kippour', 'Le choc pétrolier de 1973'], 0, 'La chute de la dictature mène aux indépendances de 1975.'],
            ['Que dénonce le terme néocolonialisme ?', ['Une dépendance économique qui persiste après l’indépendance', 'Un retour de l’armée coloniale', 'Une guerre froide', 'Un système de concessions religieuses'], 0, 'Le terme est popularisé par Kwame Nkrumah.'],
            ['Pourquoi le discours de Macmillan de 1960 est-il à replacer dans son contexte ?', ['Il est prononcé en Afrique du Sud devant un public blanc, pour avertir du changement', 'Il a été prononcé à Londres', 'Il date de 1947', 'Il annonce l’indépendance de l’Inde'], 0, 'C’est un message politique adressé au gouvernement de l’apartheid.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La Ve République',
          axe: 'Histoire contemporaine — 3e année',
          lecon: {
            titre: 'Un régime né de la crise algérienne (1958 à nos jours)',
            cours: `La **Ve République** naît de la crise du 13 mai 1958, au cœur de la guerre d’Algérie, et du retour au pouvoir de **de Gaulle**. Elle remplace la IVe République, jugée instable. Régime hybride, elle a connu une évolution qui l’éloigne de ses origines parlementaires.

## La naissance (1958)
Le 13 mai 1958, l’insurrection d’Alger met à mal le pouvoir civil. Le président René Coty appelle de Gaulle, investi président du Conseil le 1er juin avec les pleins pouvoirs et la mission de rédiger une constitution. Le texte est approuvé par **référendum le 28 septembre 1958** (environ 80 % de oui) et promulgué le 4 octobre.

## Les institutions de 1958
- Un **président de la République** arbitre, doté de pouvoirs étendus : nomination du Premier ministre, dissolution de l’Assemblée nationale, **article 16** (pouvoirs exceptionnels), référendum (article 11). Il est d’abord élu par un collège de grands électeurs.
- Un **gouvernement** dirigé par un Premier ministre, responsable devant l’Assemblée.
- Un **Parlement** à pouvoirs limités : domaine de la loi restreint (article 34), **rationalisation du parlementarisme** (article 49-3 permettant l’adoption sans vote d’un texte, sauf motion de censure).
- Un **Conseil constitutionnel**, d’abord gardien des domaines respectifs du Parlement et de l’exécutif ; son rôle de protecteur des libertés se renforce après 1971 et 1974, puis avec la question prioritaire de constitutionnalité (2008).

## Les évolutions
| Date | Événement |
| 1962 | Référendum du 28 octobre : **élection du président au suffrage universel direct** |
| 1965 | Première élection présidentielle au suffrage universel : de Gaulle est mis en ballottage par Mitterrand |
| 1968 | Crise de Mai 68 ; législatives de juin favorables à la majorité |
| 1969 | Échec du référendum sur la régionalisation et le Sénat ; de Gaulle démissionne |
| 1974 | Giscard d’Estaing, premier président non gaulliste du régime |
| 1981 | **Alternance** : victoire de François Mitterrand |
| 1986, 1993, 1997 | Trois **cohabitations** |
| 2000 | **Quinquennat** adopté par référendum ; calendrier de 2002 qui place les législatives après la présidentielle |
| 2008 | Révision constitutionnelle (droits du Parlement, QPC) |

## Les débats
- **Régime semi-présidentiel** (Maurice Duverger) : combinaison d’un président élu au suffrage universel et d’un gouvernement responsable devant l’Assemblée.
- **Présidentialisation** : le **fait majoritaire** (une majorité parlementaire dévouée au président) donne à l’exécutif une prééminence ; en période de **cohabitation**, le Premier ministre retrouve un rôle central.
- Critiques : la **« monarchie républicaine »** (Maurice Duverger), le « coup d’État permanent » (Mitterrand, 1964), le déficit de contre-pouvoirs.
- Le régime a pourtant montré sa capacité d’adaptation : alternances, cohabitations, révisions.

> Le régime de 1958 est devenu présidentiel de fait par le suffrage universel direct et le fait majoritaire.

!> L’erreur classique : confondre la Constitution de 1958 telle qu’elle est écrite avec la pratique actuelle. Le texte initial prévoyait un président arbitre, élu indirectement.

## Cas pratique
*Document.* Dans le **discours de Bayeux** du 16 juin 1946, de Gaulle expose sa conception de l’État : un exécutif fort, un chef de l’État placé « au-dessus des contingences politiques », arbitre national, et un Parlement qui ne doit pas tout absorber.

*Analyse.* Le discours est prononcé alors que la IVe République se prépare : de Gaulle n’est plus au pouvoir et plaide contre un régime d’assemblée. On y trouve en germe les éléments de 1958 : arbitrage présidentiel, exécutif stable, rôle du référendum. Mais l’élection présidentielle au suffrage universel n’y figure pas encore.

*Conclusion.* Bayeux éclaire la philosophie des institutions de 1958, mais la pratique du régime s’en éloigne dès 1962. Le document doit être lu comme un programme politique, non comme un récit des faits.`,
          },
          questions: [
            ['Quel événement du 13 mai 1958 précipite la fin de la IVe République ?', ['L’insurrection d’Alger', 'La grève générale', 'L’élection de de Gaulle', 'Le traité de Rome'], 0, 'Elle ouvre la crise qui ramène de Gaulle au pouvoir.'],
            ['Quand la Constitution de la Ve République est-elle approuvée par référendum ?', ['28 septembre 1958', '28 octobre 1962', '27 avril 1969', '24 septembre 2000'], 0, 'Environ 80 % de oui.'],
            ['Quel article de 1958 prévoit des pouvoirs exceptionnels du président ?', ['L’article 16', 'L’article 49-3', 'L’article 34', 'L’article 11'], 0, 'Il s’applique en cas de menace grave sur les institutions.'],
            ['Que permet l’article 49 alinéa 3 ?', ['Adopter un texte sans vote, sauf motion de censure', 'Dissoudre l’Assemblée', 'Organiser un référendum', 'Nommer le Premier ministre'], 0, 'C’est un outil de la rationalisation du parlementarisme.'],
            ['Quel changement majeur le référendum du 28 octobre 1962 apporte-t-il ?', ['L’élection du président au suffrage universel direct', 'Le quinquennat', 'La création du Conseil constitutionnel', 'Le droit de vote des femmes'], 0, 'Il transforme profondément la pratique du régime.'],
            ['Quel événement de 1969 conduit à la démission de de Gaulle ?', ['L’échec d’un référendum', 'Mai 68', 'La guerre d’Algérie', 'Un vote de censure'], 0, 'Le non l’emporte au référendum du 27 avril 1969.'],
            ['Quelle année voit la première alternance de la Ve République ?', ['1981', '1969', '1974', '1986'], 0, 'François Mitterrand l’emporte sur Giscard d’Estaing.'],
            ['Que désigne la cohabitation ?', ['Un président et un gouvernement de camps opposés', 'Une coalition nationale', 'Un régime d’exception', 'Un partage des pouvoirs avec le Sénat'], 0, 'Elle se produit en 1986, 1993 et 1997.'],
            ['Quelle réforme de 2000 réduit la durée du mandat présidentiel ?', ['Le quinquennat', 'Le septennat renouvelable', 'Le mandat unique', 'Le mandat de quatre ans'], 0, 'Le référendum de 2000 le fait passer de sept à cinq ans.'],
            ['Qui qualifie le régime de semi-présidentiel ?', ['Maurice Duverger', 'Raymond Aron', 'Michel Debré', 'Pierre Mendès France'], 0, 'Le politiste décrit ainsi un régime à président élu et gouvernement responsable.'],
            ['Quel pamphlet de Mitterrand critique en 1964 le régime gaullien ?', ['Le Coup d’État permanent', 'Les Châtiments', 'J’accuse', 'Le Prince'], 0, 'Il dénonce la dérive personnelle du pouvoir.'],
            ['Pourquoi le discours de Bayeux doit-il être lu avec recul ?', ['C’est un programme de 1946 qui n’annonce pas le suffrage universel direct de 1962', 'Il date de 1958', 'Il est écrit par Debré', 'Il décrit la IVe République'], 0, 'Il contient les idées de base de 1958, mais la pratique évolue.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La construction européenne',
          axe: 'Histoire contemporaine — 3e année',
          lecon: {
            titre: 'De la CECA à l’Union européenne (1950 à nos jours)',
            cours: `La **construction européenne** est un processus d’intégration progressive de pays européens après la Seconde Guerre mondiale. Elle est portée par la volonté d’éviter une nouvelle guerre, de relever l’Europe de ses ruines, et par le contexte de la guerre froide. L’historiographie s’interroge : projet fédéral, ou **sauvetage de l’État-nation** (Alan Milward) ?

## Les débuts (1950-1957)
- **9 mai 1950** : la **déclaration Schuman**, préparée avec Jean Monnet, propose de placer la production franco-allemande de charbon et d’acier sous une Haute Autorité commune.
- **Traité de Paris (18 avril 1951)** : naissance de la **CECA** entre six pays (France, RFA, Italie, Belgique, Pays-Bas, Luxembourg).
- **1954** : la **Communauté européenne de défense (CED)** échoue, rejetée par l’Assemblée nationale française (août).
- **Traités de Rome (25 mars 1957)** : création de la **Communauté économique européenne (CEE)**, marché commun, et de l’Euratom ; ils entrent en vigueur le 1er janvier 1958.

Les « pères fondateurs » les plus connus sont Monnet, Schuman, Adenauer, De Gasperi et Spaak.

## Approfondissement et crises
| Date | Événement |
| 1962 | **Politique agricole commune (PAC)** |
| 1965-1966 | Crise de la **chaise vide** (la France boycotte les institutions), compromis de Luxembourg |
| 1973 | Premier élargissement : Royaume-Uni, Irlande, Danemark |
| 1979 | Première élection du **Parlement européen** au suffrage universel ; **Système monétaire européen** |
| 1981, 1986 | Adhésion de la Grèce, puis de l’Espagne et du Portugal |
| 1986 | **Acte unique** : objectif d’un **marché unique** au 1er janvier 1993 |
| 1992 | **Traité de Maastricht** : création de l’**Union européenne** (en vigueur en 1993), monnaie unique prévue |
| 1995 | Entrée en vigueur de l’espace **Schengen** (libre circulation) |
| 1999-2002 | **Euro** : monnaie scripturale en 1999, pièces et billets en 2002 |
| 2004-2007 | Élargissement à l’Est : dix pays en 2004, la Bulgarie et la Roumanie en 2007 |
| 2005 | Rejet par référendum du traité constitutionnel en France (29 mai) et aux Pays-Bas (1er juin) |
| 2009 | Traité de **Lisbonne** (signé en 2007) |
| 2016-2020 | Référendum du Brexit (23 juin 2016), sortie du Royaume-Uni le 31 janvier 2020 |

## Les institutions
Commission (initiative, gardienne des traités), Conseil (représentant les États), Parlement (élu), Cour de justice (primauté du droit communautaire, arrêts Van Gend en Loos 1963 et Costa contre ENEL 1964), Conseil européen (chefs d’État et de gouvernement, institutionnalisé en 1974).

## Les débats
- **Fédéralistes et souverainistes** : l’Europe doit-elle devenir un État fédéral ou rester une coopération d’États ?
- **Fonctionnalisme** (Monnet) : des solidarités de fait mènent à l’intégration politique ; **intergouvernementalisme** (Andrew Moravcsik) : les États restent les acteurs principaux, selon leurs intérêts nationaux.
- **Alan Milward** (*The European Rescue of the Nation-State*, 1992) soutient que l’intégration a renforcé les États plutôt qu’elle ne les a dépassés.
- Le « **déficit démocratique** » et la distance avec les citoyens, notamment après 2005.

> La construction européenne avance par crises et compromis, par étapes économiques d’abord, puis politiques.

!> L’erreur classique : dater la naissance de l’Union européenne en 1957. En 1957 naît la CEE ; l’Union européenne date du traité de Maastricht (1992).

## Cas pratique
*Document.* La **déclaration Schuman** (9 mai 1950) affirme que « l’Europe ne se fera pas d’un coup, ni dans une construction d’ensemble : elle se fera par des réalisations concrètes créant d’abord une solidarité de fait ». Elle propose de mettre en commun la production de charbon et d’acier.

*Analyse.* Le texte, lu par Robert Schuman, ministre français des Affaires étrangères, est un acte politique soigneusement préparé avec Monnet. Il vise à rendre « impensable et matériellement impossible » une guerre entre la France et l’Allemagne. Il répond aussi à un enjeu français : contrôler les ressources de la Ruhr et inscrire l’Allemagne dans un cadre commun.

*Conclusion.* Le document est fondateur de la méthode communautaire, qui privilégie les réalisations concrètes. Il faut le lire à la fois comme un projet de paix et comme une initiative adaptée aux intérêts français dans la guerre froide.`,
          },
          questions: [
            ['Quelle déclaration du 9 mai 1950 est considérée comme l’acte de naissance de la construction européenne ?', ['La déclaration Schuman', 'Le traité de Rome', 'Le traité de Maastricht', 'L’Acte unique'], 0, 'Elle propose la mise en commun du charbon et de l’acier.'],
            ['Quelle organisation est créée par le traité de Paris du 18 avril 1951 ?', ['La CECA', 'La CEE', 'L’OTAN', 'L’Euratom'], 0, 'Elle réunit six pays.'],
            ['Pourquoi la CED échoue-t-elle en 1954 ?', ['L’Assemblée nationale française la rejette', 'L’URSS l’interdit', 'Les États-Unis la refusent', 'Elle est votée mais jamais appliquée'], 0, 'Le rejet de la CED freine l’intégration politique et militaire.'],
            ['Quels traités du 25 mars 1957 créent la CEE ?', ['Les traités de Rome', 'Les traités de Paris', 'Les traités de Lisbonne', 'Les traités de Maastricht'], 0, 'Ils créent un marché commun et l’Euratom.'],
            ['Que désigne la crise de la chaise vide (1965) ?', ['Le boycott des institutions par la France', 'L’absence de la RFA', 'Un blocage sur la monnaie', 'Un refus du Royaume-Uni'], 0, 'Le compromis de Luxembourg y met fin en 1966.'],
            ['Quels pays adhèrent à la CEE en 1973 ?', ['Royaume-Uni, Irlande, Danemark', 'Grèce, Espagne, Portugal', 'Autriche, Suède, Finlande', 'Pologne, Hongrie, Tchéquie'], 0, 'C’est le premier élargissement.'],
            ['Quel texte de 1986 fixe l’objectif d’un marché unique ?', ['L’Acte unique', 'Le traité de Maastricht', 'Le traité de Nice', 'Le traité de Lisbonne'], 0, 'Le marché unique est prévu pour le 1er janvier 1993.'],
            ['Quel traité de 1992 crée l’Union européenne et prévoit la monnaie unique ?', ['Le traité de Maastricht', 'Le traité de Rome', 'Le traité de Paris', 'Le traité d’Amsterdam'], 0, 'Il entre en vigueur en 1993.'],
            ['Quels sont les pays qui rejettent le traité constitutionnel par référendum en 2005 ?', ['La France et les Pays-Bas', 'Le Royaume-Uni et l’Irlande', 'L’Allemagne et l’Italie', 'L’Espagne et le Portugal'], 0, 'Ces rejets conduisent au traité de Lisbonne.'],
            ['Quel événement du 23 juin 2016 conduit à la sortie du Royaume-Uni de l’Union ?', ['Le référendum du Brexit', 'La crise de la chaise vide', 'L’adoption de l’euro', 'Le traité de Lisbonne'], 0, 'La sortie est effective le 31 janvier 2020.'],
            ['Quelle thèse Alan Milward défend-il ?', ['L’intégration a sauvé l’État-nation', 'L’intégration a supprimé les États', 'L’Europe est née de la guerre de Cent Ans', 'L’Europe est un projet américain'], 0, 'Dans The European Rescue of the Nation-State, il voit l’Europe comme un outil des États.'],
            ['Pourquoi la déclaration Schuman est-elle à lire avec nuance ?', ['Elle est à la fois un projet de paix et une initiative servant des intérêts français', 'Elle est un acte de la CEE', 'Elle date de 1957', 'Elle a été signée par Hitler'], 0, 'Il faut rapprocher le texte des enjeux de la Ruhr et de la guerre froide.'],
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
