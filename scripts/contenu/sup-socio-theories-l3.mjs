// THÉORIES SOCIOLOGIQUES — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-theories`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-theories',
  nom: 'Théories sociologiques',

  titreMigration: 'THÉORIES SOCIOLOGIQUES L3 SOCIO — SOCIOLOGIES CONTEMPORAINES, PRAGMATIQUE, LECTURE DE TEXTE (3 chapitres)',

  motif: `Contenu de la matière socio-theories de la licence de sociologie,
troisième année (classe « L3 socio »).

Trois chapitres : les sociologies contemporaines (Giddens, Beck, Habermas, Elias, Foucault, Lahire) ;
la sociologie pragmatique (Boltanski, Thévenot, Latour, Callon) ; la lecture d’un texte sociologique.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les sociologies contemporaines',
          axe: 'Théories sociologiques — 3e année',
          lecon: {
            titre: 'Structuration, risque, modernité, civilisation des mœurs et acteur pluriel',
            cours: `Depuis les années 1970, la sociologie ne se partage plus entre quelques grandes écoles rivales : elle propose des **synthèses** qui cherchent à dépasser l’opposition entre structure et action, individu et société. Ce chapitre présente six auteurs dont il faut connaître les concepts centraux et les œuvres.

## Giddens : la dualité du structurel
**Anthony Giddens** (né en 1938), dans *La Constitution de la société* (1984), propose la **théorie de la structuration**. Les structures (règles et ressources) ne sont pas seulement des contraintes extérieures : elles sont à la fois le **médium** et le **résultat** des pratiques qu’elles organisent. C’est la **dualité du structurel**. Les acteurs sont **réflexifs** : ils surveillent et réinterprètent en permanence leur action. Plus tard (*Les Conséquences de la modernité*, 1990), il étudie la modernité tardive et la **réflexivité** institutionnelle.

## Beck : la société du risque
**Ulrich Beck** (1944-2015) publie *La Société du risque* (1986, juste après Tchernobyl). Les sociétés industrielles produisent des risques (nucléaire, pollution, chimie) qui sont **globaux**, difficilement mesurables et qui touchent aussi les plus riches. Il parle de **modernité réflexive** : la modernité se retourne contre ses propres effets. L’individualisation s’accroît : chacun doit gérer sa trajectoire.

## Habermas : agir communicationnel
**Jürgen Habermas** (né en 1929), dans *Théorie de l’agir communicationnel* (1981), distingue l’**agir instrumental ou stratégique** (orienté vers le succès) de l’**agir communicationnel** (orienté vers l’entente par la discussion argumentée). Il oppose le **monde vécu** (culture, liens sociaux, personnalités) aux **systèmes** (économie, administration) régis par l’argent et le pouvoir. Sa thèse de la **colonisation du monde vécu** : la logique des systèmes envahit les sphères de la vie quotidienne.

## Elias : la civilisation des mœurs
**Norbert Elias** (1897-1990), dans *La Civilisation des mœurs* (publié en 1939, redécouvert dans les années 1970), soutient que l’Occident connaît un **processus de civilisation** : le contrôle des pulsions et des émotions s’accroît à mesure que s’allongent les **chaînes d’interdépendance** et que l’État monopolise la violence légitime (*La Dynamique de l’Occident*). La société de cour est un laboratoire de ce processus. Sa notion de **configuration** désigne un réseau d’individus interdépendants.

## Foucault : pouvoir et discipline
**Michel Foucault** (1926-1984) n’est pas sociologue de formation, mais son influence est majeure. Dans *Surveiller et punir* (1975), il décrit la **société disciplinaire**, illustrée par le **panoptique** de Bentham : un pouvoir qui s’exerce par la surveillance et la normalisation des corps. Dans *La Volonté de savoir* (1976), il forge le **biopouvoir**, gestion des populations (santé, natalité). Pour lui, le pouvoir est **relationnel** et productif, pas seulement répressif.

## Lahire : l’acteur pluriel
**Bernard Lahire** (né en 1963), dans *L’Homme pluriel* (1998), critique l’homogénéité supposée de l’habitus bourdieusien. Chaque individu a un **patrimoine de dispositions** hétérogène, hérité de socialisations multiples et parfois contradictoires, qui s’activent selon les **contextes**. Il propose une sociologie « à l’échelle individuelle ».

## Tableau de synthèse
| Auteur | Concept clé | Œuvre |
|---|---|---|
| Giddens | Dualité du structurel | La Constitution de la société (1984) |
| Beck | Société du risque | 1986 |
| Habermas | Colonisation du monde vécu | Théorie de l’agir communicationnel (1981) |
| Elias | Processus de civilisation | La Civilisation des mœurs (1939) |
| Foucault | Biopouvoir, panoptique | Surveiller et punir (1975) |
| Lahire | Acteur pluriel | L’Homme pluriel (1998) |

!> L’erreur classique : attribuer l’« acteur pluriel » à Bourdieu. Lahire le construit précisément contre l’unité de l’habitus.

## Cas pratique
*Exemple fictif.* Une étudiante, fille d’agriculteurs, est à l’aise dans les cours théoriques mais se sent étrangère aux sorties culturelles de ses camarades ; elle écoute du rap en famille, de la musique classique avec ses amies de conservatoire.

*Analyse.* Un habitus unique prédirait des goûts homogènes. Chez Lahire, les socialisations multiples (famille, école, conservatoire) laissent des dispositions variées, activées selon le contexte.

*Conclusion.* Le cas illustre l’acteur pluriel : l’individu n’est ni pure unité ni simple jeu de rôles.`,
          },
          questions: [
            ['Quel auteur propose la théorie de la structuration et la dualité du structurel ?', ['Anthony Giddens', 'Ulrich Beck', 'Norbert Elias', 'Michel Foucault'], 0, 'Giddens la développe dans La Constitution de la société (1984).'],
            ['Que désigne la dualité du structurel chez Giddens ?', ['Les structures sont à la fois médium et résultat des pratiques', 'L’opposition entre deux classes sociales', 'La séparation entre scène et coulisses', 'La distinction entre fonction manifeste et latente'], 0, 'Les règles et ressources rendent l’action possible et sont reproduites par elle.'],
            ['Quel événement a marqué la sortie en 1986 de La Société du risque d’Ulrich Beck ?', ['La catastrophe de Tchernobyl', 'Le krach de 1929', 'La chute du mur de Berlin', 'Mai 1968'], 0, 'Le livre paraît peu après Tchernobyl et pense des risques globaux.'],
            ['Pour Habermas, l’agir communicationnel est orienté vers…', ['L’entente par la discussion argumentée', 'Le succès à tout prix', 'La contrainte physique', 'Le gain monétaire'], 0, 'Il s’oppose à l’agir instrumental ou stratégique, tourné vers le succès.'],
            ['Que signifie la « colonisation du monde vécu » ?', ['La logique des systèmes (argent, pouvoir) envahit la vie quotidienne', 'La conquête de territoires par un empire', 'La domination d’un groupe ethnique', 'Le retour à la tradition'], 0, 'Habermas décrit l’emprise de l’économie et de l’administration sur les sphères du quotidien.'],
            ['Quelle œuvre d’Elias décrit le contrôle croissant des pulsions en Occident ?', ['La Civilisation des mœurs', 'Surveiller et punir', 'L’Homme pluriel', 'Théorie de l’agir communicationnel'], 0, 'Elle paraît en 1939 et est redécouverte dans les années 1970.'],
            ['Quel dispositif illustre le pouvoir disciplinaire chez Foucault ?', ['Le panoptique', 'Le potlatch', 'La cité inspirée', 'L’idéal-type'], 0, 'Le panoptique de Bentham, analysé dans Surveiller et punir (1975), incarne la surveillance.'],
            ['Quelle œuvre de Lahire critique l’unité de l’habitus ?', ['L’Homme pluriel', 'La Distinction', 'La Société du risque', 'Le Sens pratique'], 0, 'L’Homme pluriel (1998) défend un patrimoine de dispositions hétérogène.'],
            ['Le biopouvoir de Foucault désigne la gestion des populations (santé, natalité).', ['Vrai', 'Faux'], 0, 'Foucault le forge notamment dans La Volonté de savoir (1976).'],
            ['Qu’est-ce qu’une configuration chez Elias ?', ['Un réseau d’individus interdépendants', 'Un type d’action rationnelle', 'Un système de parenté', 'Un échantillon statistique'], 0, 'Le concept souligne l’interdépendance des individus, au-delà de l’opposition individu/société.'],
            ['Pour Beck, les risques de la société moderne sont notamment…', ['Globaux et touchant aussi les plus favorisés', 'Limités aux seuls pauvres', 'Toujours parfaitement mesurables', 'Propres aux sociétés agraires'], 0, 'Pollution ou risque nucléaire ignorent en partie les frontières et les classes.'],
            ['Un cadre se montre autoritaire au travail, très attentif avec ses enfants et bénévole passionné le week-end. Quelle approche rend le mieux compte de cette variété ?', ['L’acteur pluriel de Lahire', 'Le panoptique de Foucault', 'L’agir communicationnel', 'Le processus de civilisation'], 0, 'Les dispositions diverses s’activent selon les contextes de vie.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La sociologie pragmatique',
          axe: 'Théories sociologiques — 3e année',
          lecon: {
            titre: 'Cités, épreuves, réseaux : prendre au sérieux les compétences des acteurs',
            cours: `La **sociologie pragmatique** (années 1980-1990, en France) désigne des travaux qui prennent au sérieux les **compétences critiques et interprétatives des acteurs** ordinaires. Plutôt que de dévoiler des mécanismes cachés comme la sociologie critique de Bourdieu, elle observe comment les personnes **justifient**, **critiquent** et **s’accordent** dans des situations concrètes.

## Ses sources
Elle puise dans l’**interactionnisme** et l’**ethnométhodologie** de **Harold Garfinkel** (*Studies in Ethnomethodology*, 1967), qui montre que l’ordre social est un accomplissement pratique continu des membres. Elle s’inspire aussi de la philosophie pragmatiste américaine et de la sémiotique. En France, elle se structure autour du **Groupe de sociologie politique et morale** (GSPM, EHESS).

## Boltanski et Thévenot : les économies de la grandeur
**Luc Boltanski** (né en 1940) et **Laurent Thévenot** (né en 1949) publient *De la justification. Les économies de la grandeur* (1991). Quand un désaccord éclate, les acteurs invoquent des principes de justice généraux : ils recourent à des **cités**, chacune définissant une grandeur légitime et un **principe supérieur commun**.
| Cité | Grandeur |
|---|---|
| Inspirée | Inspiration, créativité |
| Domestique | Tradition, hiérarchie des liens |
| De l’opinion | Renommée, reconnaissance |
| Civique | Intérêt collectif, solidarité |
| Marchande | Concurrence, prix |
| Industrielle | Efficacité, performance |

Une **épreuve** est un moment où la valeur des personnes et des choses est mise à l’essai. Une situation peut mélanger plusieurs cités : on parle de **compromis**. Dans *Le Nouvel Esprit du capitalisme* (1999), Boltanski et **Ève Chiapello** ajoutent la **cité par projets** pour décrire le monde connexionniste des réseaux et de la flexibilité.

## Thévenot : les régimes d’engagement
Dans *L’Action au pluriel* (2006), Thévenot élargit l’analyse : l’action ne se réduit pas à la justification publique. Il distingue des **régimes d’engagement** : l’engagement dans la justification, dans le plan, et dans la familiarité.

## Latour et Callon : l’acteur-réseau
**Bruno Latour** (1947-2022) et **Michel Callon** (né en 1945) fondent la **sociologie de l’acteur-réseau** (ANT) au Centre de sociologie de l’innovation (École des mines). Les faits scientifiques et techniques sont produits par des **réseaux** associant humains et non-humains (**actants**). Le **principe de symétrie généralisée** impose de traiter de la même manière les humains et les non-humains dans l’explication. Callon l’applique en 1986 aux **coquilles Saint-Jacques** de la baie de Saint-Brieuc (la **traduction** : problématisation, intéressement, enrôlement, mobilisation). Latour (*Changer de société, refaire de la sociologie*, 2006) conçoit le social non comme une donnée mais comme un résultat d’associations.

## Apports et critiques
| Apport | Limite |
|---|---|
| Réhabilite les compétences des acteurs | Risque de sous-estimer les inégalités et la domination |
| Outils pour étudier controverses et justifications | Les cités sont-elles exhaustives ? |

Boltanski lui-même, dans *De la critique* (2009), cherche à articuler sociologie critique et sociologie de la critique.

!> L’erreur classique : croire que les cités désignent des lieux. Ce sont des **ordres de grandeur**, des principes de justification.

## Cas pratique
*Exemple fictif.* Dans une usine, une réorganisation est contestée. La direction invoque la productivité et les gains d’efficacité ; un syndicat répond en défendant l’ancienneté et la protection des salariés ; un ouvrier parle de la fierté d’un savoir-faire transmis.

*Analyse.* La direction mobilise la cité industrielle (et marchande), le syndicat la cité civique, l’ouvrier la cité domestique. L’épreuve consiste à établir lequel de ces principes prime ; un compromis est possible.

*Conclusion.* La sociologie pragmatique lit le conflit comme une confrontation de justifications, que les acteurs maîtrisent.`,
          },
          questions: [
            ['Quel ouvrage de 1991 expose le modèle des cités ?', ['De la justification', 'Le Nouvel Esprit du capitalisme', 'L’Action au pluriel', 'Outsiders'], 0, 'Boltanski et Thévenot y analysent les économies de la grandeur.'],
            ['Qu’est-ce qu’une cité chez Boltanski et Thévenot ?', ['Un principe supérieur commun fondant une justification', 'Une ville ouvrière', 'Une institution totale', 'Un champ au sens de Bourdieu'], 0, 'Chaque cité définit une grandeur légitime et un registre de justification.'],
            ['Quelle cité valorise l’efficacité et la performance ?', ['La cité industrielle', 'La cité domestique', 'La cité inspirée', 'La cité de l’opinion'], 0, 'Sa grandeur est l’efficacité technique et la maîtrise des processus.'],
            ['Quelle cité ajoutent Boltanski et Chiapello en 1999 ?', ['La cité par projets', 'La cité civique', 'La cité marchande', 'La cité numérique'], 0, 'Elle décrit le monde en réseaux du capitalisme contemporain.'],
            ['Qu’est-ce qu’une épreuve dans ce cadre ?', ['Un moment où la valeur des êtres et des choses est mise à l’essai', 'Un examen scolaire', 'Une sanction pénale', 'Un rite de passage'], 0, 'L’épreuve met à l’essai la grandeur des personnes dans une situation.'],
            ['Quel sociologue est un fondateur de l’ethnométhodologie ?', ['Harold Garfinkel', 'Robert Merton', 'Émile Durkheim', 'Raymond Boudon'], 0, 'Garfinkel publie Studies in Ethnomethodology en 1967.'],
            ['Que désigne le principe de symétrie généralisée en sociologie de l’acteur-réseau ?', ['Traiter humains et non-humains de la même manière dans l’explication', 'Donner le même salaire à tous', 'Comparer deux échantillons de même taille', 'Opposer deux classes sociales égales'], 0, 'Il refuse de réserver l’agentivité aux seuls humains.'],
            ['Quelle enquête de Callon (1986) porte sur les coquilles Saint-Jacques ?', ['Celle de la baie de Saint-Brieuc', 'Celle de la baie de Somme', 'Celle de l’étang de Thau', 'Celle de la rade de Brest'], 0, 'Elle illustre la sociologie de la traduction.'],
            ['La sociologie pragmatique prend au sérieux les compétences critiques des acteurs ordinaires.', ['Vrai', 'Faux'], 0, 'C’est son trait distinctif face à la sociologie critique de Bourdieu.'],
            ['Quelle expression désigne chez Latour et Callon les entités, humaines ou non humaines, qui agissent dans le réseau ?', ['Les actants','Les idéaux-types', 'Les habitus', 'Les institutions totales'], 0, 'Un actant peut être humain ou non humain.'],
            ['Quel ouvrage de Thévenot propose les régimes d’engagement ?', ['L’Action au pluriel', 'Surveiller et punir', 'La Distinction', 'La Civilisation des mœurs'], 0, 'Publié en 2006, il distingue notamment justification, plan et familiarité.'],
            ['Un maire défend un projet au nom du bien commun, un promoteur au nom de la rentabilité. À quelles cités renvoient ces deux arguments ?', ['Civique et marchande', 'Inspirée et domestique', 'Domestique et de l’opinion', 'Industrielle et inspirée'], 0, 'Le bien commun relève de la cité civique, la rentabilité de la cité marchande.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Lire un texte sociologique',
          axe: 'Théories sociologiques — 3e année',
          lecon: {
            titre: 'Méthode de lecture, fiche, commentaire : thèse, arguments, contexte',
            cours: `Lire un texte sociologique est une **compétence**, pas un don. En L3, on attend d’un étudiant qu’il reconstitue la **logique d’un argument**, replace le texte dans son contexte et en discute la portée. Voici une méthode.

## 1. Situer le texte
Avant de lire, identifier :
- l’**auteur**, sa discipline et son courant (un texte de Weber ne se lit pas comme un texte de Bourdieu) ;
- la **date** de publication et, s’il y a lieu, de traduction ;
- le **type de texte** : article de revue, chapitre d’ouvrage, extrait de monographie, texte programmatique ;
- le **contexte** intellectuel et social : débats du moment, œuvres précédentes. Par exemple, *Le Suicide* (1897) de Durkheim s’inscrit dans la naissance de la discipline universitaire.

## 2. Repérer la structure
Un texte de sciences sociales suit en général une logique **question → thèse → démonstration → conclusion**.
| Élément | Question à se poser |
|---|---|
| Problématique | À quelle question le texte répond-il ? |
| Thèse | Quelle réponse l’auteur défend-il ? |
| Concepts | Quels termes sont définis, et comment ? |
| Arguments | Quelles raisons soutiennent la thèse ? |
| Preuves | Données, enquêtes, exemples, textes |
| Adversaire | Contre quelle position l’auteur écrit-il ? |

Le **plan** se repère aux titres, aux connecteurs (« or », « en effet », « toutefois ») et aux annonces de plan.

## 3. Distinguer thèse, argument, exemple
Un **argument** soutient la thèse par un raisonnement ; un **exemple** l’illustre sans la démontrer ; une **preuve** relève de données ou de sources vérifiables. Une erreur courante consiste à résumer les exemples au lieu de reconstruire l’argument.

## 4. Les concepts
Relever chaque concept, la **définition** donnée et les termes voisins avec lesquels il s’oppose. Chez Durkheim, la formule « considérer les faits sociaux comme des choses » (*Les Règles de la méthode sociologique*, 1895) est une règle de méthode : elle ne dit pas que la société est une chose matérielle.

## 5. La fiche de lecture
Une bonne fiche tient en une page et comporte :
1. la référence bibliographique complète ;
2. le contexte et la question posée ;
3. la thèse en deux phrases ;
4. le plan et les arguments successifs ;
5. les concepts clés ;
6. une **évaluation critique** : apports, limites, comparaisons avec d’autres auteurs.

## 6. Du résumé au commentaire
Le **résumé** reformule fidèlement et plus court, sans opinion. Le **commentaire** expose, puis discute : il situe le texte, en explicite la thèse, l’interroge et le met en rapport avec d’autres travaux. On cite entre guillemets avec la **référence précise** (auteur, année, page) ; reprendre sans guillemets ni source constitue un **plagiat**.

## 7. Citer et référencer
Les normes courantes sont le système **auteur-date** (Weber, 1922) et une bibliographie en fin de travail. La cohérence compte autant que la norme choisie.

!> L’erreur classique : paraphraser le texte phrase après phrase. Un commentaire ne suit pas l’ordre des mots, il reconstruit l’argument.

## Cas pratique
*Exemple fictif.* Extrait d’une enquête fictive : « Les élèves de milieu populaire s’orientent moins souvent vers les filières longues, non parce que leurs résultats seraient plus faibles, mais parce que les coûts perçus et les risques d’échec y sont plus élevés. Une enquête sur 600 élèves de troisième le confirme. »

*Analyse.* Problématique : pourquoi les choix d’orientation diffèrent-ils ? Thèse : ils tiennent à l’évaluation des coûts et des risques. Argument : à performance égale, la perception diffère. Preuve : l’enquête sur 600 élèves. Adversaire implicite : l’explication par les seuls résultats. Courant probable : individualisme méthodologique.

*Conclusion.* La fiche reconstruit la chaîne problématique, thèse, argument, preuve, puis évalue : l’enquête dit-elle comment les risques sont perçus ?`,
          },
          questions: [
            ['Quelle est la première étape d’une lecture méthodique d’un texte sociologique ?', ['Situer le texte : auteur, date, contexte', 'Recopier le texte', 'Chercher la conclusion', 'Rédiger la bibliographie'], 0, 'Le contexte éclaire la question posée et le courant de l’auteur.'],
            ['Que désigne la problématique d’un texte ?', ['La question à laquelle il cherche à répondre', 'La liste des auteurs cités', 'Le résumé de la conclusion', 'Le plan en deux parties'], 0, 'La thèse est la réponse qu’il défend à cette question.'],
            ['Quelle différence entre un argument et un exemple ?', ['L’argument soutient la thèse par un raisonnement ; l’exemple l’illustre', 'Aucune, ce sont des synonymes', 'L’exemple est toujours chiffré', 'L’argument est toujours emprunté à un autre auteur'], 0, 'Un exemple seul ne démontre pas : il illustre une thèse déjà posée.'],
            ['Que doit contenir une fiche de lecture ?', ['Référence, question, thèse, plan, concepts, évaluation critique', 'Uniquement la biographie de l’auteur', 'La copie complète du texte', 'Seulement une liste de citations'], 0, 'Elle reconstruit l’argument puis l’évalue.'],
            ['Quelle formule des Règles de la méthode sociologique (1895) est une règle de méthode ?', ['Considérer les faits sociaux comme des choses', 'Le pouvoir est partout', 'Toute société est un organisme', 'Le fait social est un choix'], 0, 'Elle demande de traiter les faits sociaux avec l’objectivité qu’on réserve aux choses.'],
            ['Quel est le propre d’un commentaire par rapport à un résumé ?', ['Il discute le texte et le met en perspective', 'Il est toujours plus court', 'Il évite toute citation', 'Il ignore le contexte'], 0, 'Le résumé reformule sans opinion ; le commentaire interroge et situe.'],
            ['Reprendre un passage d’un auteur sans guillemets ni source est…', ['Un plagiat', 'Une paraphrase légitime', 'Une citation indirecte autorisée', 'Une règle du système auteur-date'], 0, 'Il faut guillemets et référence précise, ou une reformulation sourcée.'],
            ['Dans le système auteur-date, comment référencer une œuvre de Weber de 1922 ?', ['(Weber, 1922)', 'Weber, note 1922 en bas de page', '[W22]', 'Weber 1922 sans parenthèses ni bibliographie'], 0, 'Le système auteur-date renvoie à la bibliographie finale.'],
            ['Dans un texte, les connecteurs comme « or », « toutefois » ou « en effet » aident à…', ['Repérer le plan et le mouvement de l’argumentation', 'Calculer un indice statistique', 'Identifier l’éditeur', 'Dater le texte'], 0, 'Ils marquent les articulations logiques du raisonnement.'],
            ['Une bonne fiche de lecture doit comporter une évaluation critique.', ['Vrai', 'Faux'], 0, 'Elle pèse apports, limites et rapprochements avec d’autres auteurs.'],
            ['Pourquoi replacer Le Suicide (1897) dans son contexte ?', ['Pour comprendre la place du livre dans la naissance de la sociologie universitaire', 'Pour calculer le taux de suicide actuel', 'Pour le remplacer par un autre auteur', 'Parce que le contexte est sans importance'], 0, 'Le contexte éclaire les débats auxquels l’œuvre répond.'],
            ['Face à un extrait où l’auteur écrit contre l’explication par les seuls résultats scolaires, que repère-t-on ?', ['L’adversaire intellectuel du texte', 'La bibliographie', 'La date de réimpression', 'La traduction'], 0, 'Identifier la position réfutée aide à comprendre la thèse.'],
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
