// SOCIOLOGIE POLITIQUE — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-politique`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-politique',
  nom: 'Sociologie politique',

  titreMigration: 'SOCIOLOGIE POLITIQUE L3 SOCIO — ACTION PUBLIQUE, MÉDIAS ET OPINION, MIGRATIONS (3 chapitres)',

  motif: `Contenu de la matière socio-politique de la licence de sociologie,
troisième année (classe « L3 socio »).

Trois chapitres : l’action publique ; les médias et l’opinion ; la sociologie des migrations.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’action publique',
          axe: 'Sociologie politique — 3e année',
          lecon: {
            titre: 'Agenda, instruments, mise en œuvre et gouvernance : comment se fabrique une politique',
            cours: `La sociologie de l’**action publique** étudie comment les problèmes deviennent publics, comment des politiques sont conçues, mises en œuvre et évaluées, et par qui. Elle remplace l’image d’un État unifié et rationnel par celle d’un **ensemble d’acteurs** (élus, administrations, experts, groupes d’intérêt, associations, citoyens) en interaction.

## Le cycle des politiques publiques
Le modèle classique (**Charles Jones**, 1970 ; **Yves Mény** et **Jean-Claude Thoenig**, *Politiques publiques*, 1989) découpe en séquences :
1. **mise à l’agenda** : un problème est reconnu comme devant être traité ;
2. **formulation** des solutions ;
3. **décision** ;
4. **mise en œuvre** ;
5. **évaluation**.

Le modèle est un outil, pas une description exacte : les étapes se chevauchent et les acteurs reviennent en arrière.

## La mise à l’agenda
**John Kingdon** (*Agendas, Alternatives, and Public Policies*, 1984) décrit trois **courants** indépendants : celui des **problèmes** (indicateurs, crises), celui des **solutions** (politiques proposées par des experts) et celui de la **politique** (élections, humeur publique). Quand ils se rejoignent s’ouvre une **fenêtre d’opportunité**. Les **entrepreneurs de politique** poussent des solutions au bon moment.

## La mise en œuvre
**Jeffrey Pressman** et **Aaron Wildavsky** (*Implementation*, 1973) montrent que les décisions sont profondément transformées au fil de l’application. **Michael Lipsky** (*Street-Level Bureaucracy*, 1980) analyse les **bureaucrates de guichet** (policiers, enseignants, agents sociaux) qui disposent d’un **pouvoir discrétionnaire** : par leurs pratiques, ils font la politique réelle. En France, **Alexis Spire** (*Accueillir ou reconduire*, 2008) a étudié l’administration des étrangers.

## Les instruments
**Pierre Lascoumes** et **Patrick Le Galès** (*Gouverner par les instruments*, 2004) soutiennent qu’un **instrument** (loi, taxe, label, indicateur) n’est pas neutre : il organise des rapports sociaux spécifiques.
| Type d’instrument | Exemple |
|---|---|
| Législatif et réglementaire | Loi, décret, interdiction |
| Économique et fiscal | Taxe, subvention, crédit d’impôt |
| Conventionnel et incitatif | Contrat, charte, appel à projets |
| Informatif et communicationnel | Campagne de prévention, étiquetage |
| Standards et bonnes pratiques | Normes, labels, classements |

## Référentiel et coalitions
- **Pierre Muller** (*L’État en action*, 1987, avec Bruno Jobert) : une politique s’appuie sur un **référentiel**, représentation globale d’un secteur, portée par des **médiateurs**.
- **Paul Sabatier** : les politiques résultent de la compétition entre **coalitions de cause** partageant des croyances.

## Gouvernance et État réformé
- La **gouvernance** désigne la coordination d’acteurs publics, privés et associatifs, au-delà de l’État seul.
- La **décentralisation** (lois Defferre de 1982-1983, lois NOTRe et MAPTAM de 2014-2015) répartit les compétences.
- Le **New Public Management** (années 1980-1990) importe le vocabulaire de l’entreprise : objectifs, indicateurs, évaluation (LOLF, loi organique de 2001, puis RGPP en 2007).

## L’évaluation
Évaluer, c’est juger une politique selon des critères : **pertinence**, **cohérence**, **efficacité** (objectifs atteints), **efficience** (rapport résultats/coûts), **impact**. Elle repose sur des méthodes quantitatives (expérimentations contrôlées, comparaison avant/après) et qualitatives (entretiens, observation).

!> L’erreur classique : croire qu’une loi votée est une politique appliquée. La mise en œuvre et le pouvoir discrétionnaire de ceux qui l’appliquent transforment l’intention.

## Cas pratique
*Exemple fictif.* Une ville décide la gratuité des transports pour les moins de 18 ans.

*Analyse.* Mise à l’agenda : fenêtre d’opportunité (élection municipale, forte pollution). Instrument : économique et tarifaire. Mise en œuvre : des agents de guichet interprètent les justificatifs, des familles découvrent le droit à des rythmes inégaux (non-recours). Évaluation : fréquentation, effet sur l’usage de la voiture, coût par usager supplémentaire (efficience).

*Conclusion.* Une politique se juge à son application et à ses effets, non à son seul vote.`,
          },
          questions: [
            ['Quelles sont les cinq étapes du cycle des politiques publiques ?', ['Agenda, formulation, décision, mise en œuvre, évaluation', 'Loi, décret, circulaire, arrêté, jugement', 'Vote, promulgation, publication, application, abrogation', 'Étude, budget, contrôle, sanction, clôture'], 0, 'Le modèle séquentiel est un outil d’analyse, pas une description exacte.'],
            ['Quels sont les trois courants de Kingdon ?', ['Problèmes, solutions, politique', 'Passé, présent, avenir', 'Offre, demande, prix', 'Pouvoir, savoir, norme'], 0, 'Leur rencontre ouvre une fenêtre d’opportunité.'],
            ['Qu’appelle-t-on fenêtre d’opportunité ?', ['Le moment où les courants convergent et rendent une décision possible', 'Une consultation publique en ligne', 'Une période de vacances parlementaires', 'Un délai légal de recours'], 0, 'Elle est saisie par des entrepreneurs de politique.'],
            ['Quel auteur a analysé les bureaucrates de guichet ?', ['Michael Lipsky', 'Pierre Bourdieu', 'Michel Crozier', 'Max Weber'], 0, 'Street-Level Bureaucracy date de 1980.'],
            ['Que permet le pouvoir discrétionnaire des agents de terrain ?', ['Adapter les règles aux cas, ce qui fait la politique réelle', 'Voter les lois', 'Prélever l’impôt', 'Nommer les ministres'], 0, 'Leur interprétation transforme la politique.'],
            ['Quel ouvrage de 2004 soutient qu’on gouverne par les instruments ?', ['Gouverner par les instruments de Lascoumes et Le Galès', 'L’État en action de Jobert et Muller', 'La Distinction', 'De la justification'], 0, 'Un instrument n’est pas neutre : il organise des rapports sociaux.'],
            ['Quel instrument est une taxe ou une subvention ?', ['Un instrument économique et fiscal', 'Un instrument législatif et réglementaire', 'Un instrument informatif', 'Un standard'], 0, 'Il agit par le prix et le revenu.'],
            ['Que désigne le référentiel de Muller ?', ['La représentation globale d’un secteur qui oriente la politique', 'Une liste de références bibliographiques', 'Un registre officiel', 'Un indicateur statistique'], 0, 'Il est porté par des médiateurs.'],
            ['Quelles lois de 1982-1983 sont associées à la décentralisation ?', ['Les lois Defferre', 'Les lois Auroux', 'Les lois Jospin', 'Les lois Pasqua'], 0, 'Elles transfèrent des compétences aux collectivités.'],
            ['Une loi votée est automatiquement une politique appliquée telle qu’elle est écrite.', ['Vrai', 'Faux'], 1, 'La mise en œuvre transforme l’intention initiale.'],
            ['Quel critère d’évaluation compare les résultats obtenus aux coûts engagés ?', ['L’efficience', 'La pertinence', 'La cohérence', 'L’efficacité'], 0, 'L’efficacité compare résultats et objectifs ; l’efficience, résultats et coûts.'],
            ['Dans l’exemple fictif de la gratuité des transports, le non-recours des familles relève de quel moment ?', ['La mise en œuvre', 'La mise à l’agenda', 'La formulation', 'La décision parlementaire'], 0, 'Les conditions d’accès à un droit influencent son usage effectif.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les médias et l’opinion',
          axe: 'Sociologie politique — 3e année',
          lecon: {
            titre: 'Effets des médias, agenda, cadrage, sondages et espaces numériques',
            cours: `La sociologie des médias et de l’opinion s’interroge sur les **effets** des médias, sur la **fabrication** de l’opinion publique et sur le rôle des **journalistes** et des **sondages** dans l’espace politique.

## Des effets puissants aux effets limités
Dans les années 1930, la crainte d’une influence massive de la presse et de la radio donne la théorie de l’« **aiguille hypodermique** », selon laquelle un message atteint directement chacun. Les enquêtes de **Paul Lazarsfeld**, **Bernard Berelson** et **Hazel Gaudet** (*The People’s Choice*, 1944), sur la campagne présidentielle de 1940 dans le comté d’Erie (Ohio), montrent des effets **limités** : les messages renforcent plutôt les préférences déjà acquises. **Elihu Katz** et Lazarsfeld (*Personal Influence*, 1955) formulent le **flux de communication à deux étages** (*two-step flow*) : les médias touchent des **leaders d’opinion**, qui relaient dans leur entourage.

## Agenda et cadrage
- **Maxwell McCombs** et **Donald Shaw** (1972, élection de 1968 à Chapel Hill) formulent l’**agenda-setting** : les médias ne disent pas quoi penser, mais **à quoi penser**, en hiérarchisant les sujets.
- Le **cadrage** (*framing*), d’après **Erving Goffman** (*Frame Analysis*, 1974) et **Robert Entman** (1993) : sélectionner certains aspects d’une réalité et les rendre saillants définit un problème, une cause, un jugement moral et un remède.

## La spirale du silence
**Elisabeth Noelle-Neumann** (1974) soutient que par crainte de l’isolement, les individus qui pensent appartenir à la minorité se taisent, ce qui renforce l’apparence d’une majorité.

## Les sondages : « l’opinion publique n’existe pas »
En 1973, **Pierre Bourdieu** publie dans *Les Temps modernes* un article intitulé « L’opinion publique n’existe pas » et formule trois postulats implicites des sondages, qu’il juge contestables :
1. tout le monde peut avoir une opinion ;
2. toutes les opinions se valent ;
3. il y a consensus sur les questions qui méritent d’être posées.

Il critique aussi l’**opinion mobilisée** (groupes organisés) confondue avec l’opinion agrégée. **Patrick Champagne** (*Faire l’opinion*, 1990) analyse la production de l’opinion par les sondages et les médias. Sur la télévision, Bourdieu (*Sur la télévision*, 1996) étudie les contraintes du champ journalistique (audience, urgence, « fast-thinking »).

## Le journalisme comme champ
Les **journalistes** sont dépendants de leurs sources, de la concurrence et de l’audience ; la **circulation circulaire de l’information** (reprise entre médias) homogénéise le traitement. Érik Neveu (*Sociologie du journalisme*) en offre une synthèse.

## L’espace public et le numérique
**Jürgen Habermas** (*L’Espace public*, 1962) décrit la formation d’un public critique dans les cafés et la presse, puis son déclin avec la commercialisation. Aujourd’hui, les **réseaux sociaux** reconfigurent l’espace public : diffusion horizontale, **fausses informations**, **chambres d’écho** et **bulles de filtres** (Eli Pariser, 2011). Dominique Cardon (*À quoi rêvent les algorithmes*, 2015) souligne que les algorithmes hiérarchisent l’information.

!> L’erreur classique : conclure que les médias manipulent directement l’opinion. Les effets passent par l’attention, le cadrage et les réseaux sociaux de chacun.

## Lire un sondage
La **marge d’erreur** d’un sondage aléatoire de taille n est environ ±1,96 × racine de [p(1−p)/n] ; pour p = 50 %, ≈ ±1/√n. Pour 1 000 personnes, environ ±3,1 points à 95 %. Les enquêtes par **quotas** (courantes en France) ne permettent pas de calcul probabiliste rigoureux et supposent des hypothèses de représentativité.

## Cas pratique
*Exemple fictif.* Un sondage sur 1 000 personnes donne 52 % pour une mesure et 48 % contre.

*Analyse.* Marge d’erreur : environ ±3,1 points. L’intervalle pour 52 % est [48,9 ; 55,1] et pour 48 % [44,9 ; 51,1] ; ils se recouvrent largement. On ne peut pas conclure à une majorité.

*Conclusion.* Titrer « la majorité est pour » est abusif : la différence n’est pas statistiquement établie. S’y ajoutent les biais de formulation, de non-réponse et de désirabilité sociale.`,
          },
          questions: [
            ['Quelle enquête de 1944 de Lazarsfeld sur la campagne de 1940 montre des effets limités des médias ?', ['The People’s Choice', 'Personal Influence', 'Frame Analysis', 'L’Espace public'], 0, 'Elle porte sur le comté d’Erie dans l’Ohio.'],
            ['Que désigne le flux de communication à deux étages ?', ['Les médias touchent des leaders d’opinion qui relaient dans leur entourage', 'Deux chaînes de télévision en concurrence', 'Une information diffusée en deux temps', 'Un double tirage de sondage'], 0, 'Katz et Lazarsfeld le formulent en 1955.'],
            ['Que formule l’hypothèse d’agenda-setting ?', ['Les médias hiérarchisent les sujets auxquels le public pense', 'Les médias dictent les opinions', 'Les médias n’ont aucun effet', 'Les médias suppriment les débats'], 0, 'McCombs et Shaw l’étudient en 1972.'],
            ['Qu’est-ce que le cadrage (framing) ?', ['Rendre saillants certains aspects d’une réalité pour définir un problème', 'Mettre une photo dans un cadre', 'Fixer la longueur d’un article', 'Choisir un titre'], 0, 'Il définit problème, cause, jugement et remède.'],
            ['Que soutient la spirale du silence de Noelle-Neumann ?', ['Ceux qui se croient minoritaires se taisent par crainte de l’isolement', 'Les majorités se taisent toujours', 'Le silence est un droit constitutionnel', 'Les journalistes se taisent'], 0, 'Cela renforce l’apparence d’une majorité.'],
            ['Quel article de Bourdieu de 1973 critique les sondages ?', ['L’opinion publique n’existe pas', 'La Distinction', 'Sur la télévision', 'La Misère du monde'], 0, 'Il paraît dans Les Temps modernes.'],
            ['Quel est l’un des trois postulats des sondages critiqués par Bourdieu ?', ['Toutes les opinions se valent', 'Toute enquête est trompeuse', 'Seuls les experts ont une opinion', 'Le vote est obligatoire'], 0, 'Il critique aussi l’idée de consensus sur les questions à poser.'],
            ['Quel ouvrage de 1990 de Patrick Champagne analyse la fabrication de l’opinion ?', ['Faire l’opinion', 'Gouverner par les instruments', 'Faire société', 'Les Mots et les choses'], 0, 'Il étudie sondages, médias et manifestations.'],
            ['Quel ouvrage d’Habermas (1962) traite de la formation d’un public critique ?', ['L’Espace public', 'La Distinction', 'Théorie de l’agir communicationnel', 'Surveiller et punir'], 0, 'Il décrit son déclin avec la commercialisation de la presse.'],
            ['Les médias manipulent directement et uniformément l’opinion de chacun.', ['Vrai', 'Faux'], 1, 'Les recherches montrent des effets médiés par l’attention, le cadrage et les réseaux.'],
            ['Pour un sondage aléatoire de 1 000 personnes, quelle est la marge d’erreur approximative à 95 % pour p = 50 % ?', ['Environ ±3,1 points', 'Environ ±0,3 point', 'Environ ±10 points', 'Aucune'], 0, '1,96 fois racine de 0,25 / 1000 donne environ 0,031.'],
            ['Dans l’exemple fictif (52 % contre 48 % sur 1 000), que peut-on conclure ?', ['Qu’on ne peut pas affirmer une majorité', 'Que la majorité est établie', 'Que le sondage est faux', 'Que 4 points suffisent toujours'], 0, 'Les intervalles de confiance se recouvrent.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La sociologie des migrations',
          axe: 'Sociologie politique — 3e année',
          lecon: {
            titre: 'Définitions, théories des migrations, intégration, discriminations et frontières',
            cours: `La **sociologie des migrations** étudie les déplacements de population, leurs causes, les trajectoires des migrants et de leurs descendants, les réactions des sociétés d’accueil et les politiques migratoires. Elle est liée à la sociologie politique parce que les migrations posent la question des **frontières**, de la **citoyenneté** et de l’**appartenance**.

## Définitions
En France, l’INSEE définit un **immigré** comme une personne **née étrangère à l’étranger** et résidant en France. Un **étranger** est une personne qui n’a pas la nationalité française. Les deux catégories se recoupent sans se confondre : un immigré peut **devenir français** par acquisition (il reste immigré dans les statistiques), et un étranger peut être **né en France**. Les immigrés représentent environ un habitant sur dix.

## Les théories des migrations
| Approche | Idée |
|---|---|
| **Push-pull** (Ravenstein, 1885) | Facteurs de répulsion au départ et d’attraction à l’arrivée |
| **Néoclassique** | Les individus comparent coûts et gains attendus, notamment de salaires |
| **Réseaux migratoires** (Douglas Massey) | Les liens avec des pionniers réduisent les coûts et entretiennent les flux |
| **Systèmes** | Les migrations s’inscrivent dans des relations historiques entre pays (colonisation, accords de recrutement) |
| **Transnationalisme** (Nina Glick Schiller et Linda Basch, 1992 ; Alejandro Portes) | Les migrants entretiennent des liens durables avec le pays d’origine et d’accueil |

## Des classiques de l’étranger
**Georg Simmel** (« Digression sur l’étranger », 1908) décrit celui qui arrive aujourd’hui et reste demain, à la fois proche et lointain. **Robert Park** parle d’« **homme marginal** ». **Norbert Elias** et **John Scotson** (*Logiques de l’exclusion*, 1965) analysent à Winston Parva, banlieue anglaise, la stigmatisation des **nouveaux arrivants** par des **établis**, alors qu’ils appartiennent à la même classe : la différence tient à l’**ancienneté** et à la cohésion.

## Les travaux majeurs en France
- **Abdelmalek Sayad** (*La Double Absence*, 1999) : l’immigré est absent de son pays d’origine et n’est pas pleinement présent dans le pays d’accueil ; l’immigration est un **fait social total**.
- **Gérard Noiriel** (*Le Creuset français*, 1988) rappelle que la France est un pays d’immigration ancienne.
- **Michèle Tribalat**, **Patrick Simon** et d’autres analysent l’intégration, les enquêtes **Trajectoires et origines** (TeO, INED-INSEE, 2008-2009 puis 2019-2020).
- **Michel Agier** étudie les camps et la condition des réfugiés.

## Intégration, assimilation, discrimination
Trois modèles idéaux : **assimilation** (convergence vers la culture dominante), **intégration** (participation à la société avec ses institutions), **multiculturalisme** (reconnaissance des communautés). Les enquêtes montrent que les **discriminations** (emploi, logement) touchent des personnes d’origine immigrée, notamment à l’embauche, à diplôme égal. Le **testing** (envoi de CV identiques avec des noms différents) mesure ces écarts.

## Les frontières symboliques
**Fredrik Barth** (*Ethnic Groups and Boundaries*, 1969) montre que les groupes ethniques se définissent par leurs **frontières** et non par un contenu culturel fixe ; **Andreas Wimmer** prolonge cette perspective. Les frontières se construisent par le droit, par l’administration et par les représentations.

## Les politiques
En France, la suspension de l’immigration de travail (1974), le regroupement familial (1976), les évolutions du droit d’asile (**Convention de Genève**, 1951) ont déterminé les flux. L’**asile** et l’**immigration de travail** relèvent de logiques distinctes.

!> L’erreur classique : confondre immigré et étranger. Un immigré naturalisé est français mais reste « immigré » dans les statistiques.

## Cas pratique
*Exemple fictif.* Dans une population de 1 000 habitants, 100 sont des immigrés, dont 40 ont acquis la nationalité française ; 20 étrangers sont nés en France.

*Analyse.* Part d’immigrés : 100 / 1 000 = 10 %. Étrangers : (100 − 40) + 20 = 80, soit 8 %. Les deux catégories ne se superposent pas : 40 immigrés sont français, 20 étrangers ne sont pas immigrés.

*Conclusion.* Il faut préciser la catégorie utilisée ; le choix d’un indicateur influence l’image de la population concernée.`,
          },
          questions: [
            ['Comment l’INSEE définit-il un immigré ?', ['Une personne née étrangère à l’étranger et résidant en France', 'Une personne de nationalité étrangère', 'Une personne née à l’étranger, quelle que soit sa nationalité à la naissance', 'Un enfant de parents étrangers'], 0, 'Un immigré naturalisé reste immigré dans les statistiques.'],
            ['Un immigré peut-il être français ?', ['Oui, par acquisition de la nationalité', 'Non, jamais', 'Seulement par mariage', 'Seulement après 50 ans'], 0, 'Immigré et étranger sont deux catégories qui se recoupent sans se confondre.'],
            ['Quelle approche théorique parle de facteurs d’attraction et de répulsion ?', ['Push-pull', 'Transnationalisme', 'Réseaux', 'Systèmes'], 0, 'On la rattache aux lois de Ravenstein (1885).'],
            ['Que soulignent les réseaux migratoires de Massey ?', ['Les liens avec des pionniers réduisent les coûts et entretiennent les flux', 'Le rôle exclusif des salaires', 'Le rôle exclusif de l’État', 'L’absence de liens avec le pays d’origine'], 0, 'Ils expliquent la continuité de certains flux.'],
            ['Quel ouvrage de Sayad (1999) définit l’immigré par une double absence ?', ['La Double Absence', 'Le Creuset français', 'Logiques de l’exclusion', 'Aux bords du monde'], 0, 'Il voit dans l’immigration un fait social total.'],
            ['Quel ouvrage de Noiriel (1988) rappelle l’ancienneté de l’immigration en France ?', ['Le Creuset français', 'La Double Absence', 'Faire France', 'Nous et les autres'], 0, 'La France a une longue histoire d’immigration.'],
            ['Qui a étudié Winston Parva et la stigmatisation des nouveaux arrivants ?', ['Elias et Scotson', 'Park et Burgess', 'Thomas et Znaniecki', 'Boltanski et Thévenot'], 0, 'Logiques de l’exclusion (1965) montre un effet d’ancienneté.'],
            ['Que mesure le testing ?', ['Les discriminations, par envoi de candidatures identiques sauf un critère', 'Le niveau de langue', 'L’intégration scolaire', 'Le revenu'], 0, 'Des CV identiques avec des noms différents sont envoyés.'],
            ['Quelle convention de 1951 encadre le droit d’asile ?', ['La Convention de Genève', 'La Convention de Vienne', 'La Convention de Dublin', 'La Convention d’Istanbul'], 0, 'Elle définit le statut de réfugié.'],
            ['Pour Barth, les groupes ethniques se définissent par un contenu culturel fixe.', ['Vrai', 'Faux'], 1, 'Ils se définissent par leurs frontières, construites et mobiles.'],
            ['Dans l’exemple fictif, quelle est la part d’étrangers ?', ['8 %', '10 %', '6 %', '12 %'], 0, '(100 − 40) + 20 = 80 sur 1 000.'],
            ['Quelle différence entre un immigré et un étranger ?', ['Le premier est défini par le lieu de naissance, le second par la nationalité', 'Aucune', 'Le premier est toujours en situation irrégulière', 'Le second est toujours né à l’étranger'], 0, 'Les catégories se recoupent sans se confondre.'],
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
