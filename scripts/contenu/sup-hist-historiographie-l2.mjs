// HISTORIOGRAPHIE ET MÉTHODES — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-historiographie`, classe « L2 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-historiographie',
  nom: 'Historiographie et méthodes',

  titreMigration: 'HISTORIOGRAPHIE ET MÉTHODES L2 HISTOIRE — ÉCOLE MÉTHODIQUE ET ANNALES, CRITIQUE DES SOURCES, BIBLIOGRAPHIE (3 chapitres)',

  motif: `Contenu de la matière hist-historiographie de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Trois chapitres : l’école méthodique et les Annales ; la critique des sources ;
la bibliographie et les notes. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’école méthodique et les Annales',
          axe: 'Historiographie et méthodes — 2e année',
          lecon: {
            titre: 'Deux manières d’écrire l’histoire : de Langlois et Seignobos à Braudel',
            cours: `L’**historiographie** est l’histoire de l’écriture de l’histoire : elle étudie comment les historiens ont, selon les époques, choisi leurs objets, leurs méthodes, leurs questions. Deux grands moments structurent l’histoire de la discipline en France aux XIXe et XXe siècles : l’**école méthodique** et l’école des **Annales**.

## L’école méthodique (fin du XIXe siècle)
Elle se constitue dans la France de la IIIe République, après la défaite de 1870, et s’inspire du modèle allemand de **Ranke**, qui voulait décrire le passé « tel qu’il s’est passé ». Elle s’institutionnalise avec la fondation de la **Revue historique** (1876, Gabriel Monod) et l’essor de l’histoire à l’université, autour de figures comme **Ernest Lavisse**. Son manifeste est l’*Introduction aux études historiques* de **Charles-Victor Langlois** et **Charles Seignobos** (1898).

Ses principes :
- **l’histoire se fait avec des documents**, écrits de préférence ;
- la **critique** externe puis interne des sources garantit l’objectivité ;
- l’historien cherche à établir des **faits** précis, puis à les enchaîner en récit ;
- priorité à l’**histoire politique, diplomatique, militaire**, centrée sur l’événement et les grands hommes ;
- finalité civique : le **récit national** (Lavisse, *Histoire de France*) participe à la formation des citoyens.

Cette école, parfois qualifiée de **positiviste** par ses critiques, a fondé la rigueur du métier. On lui reproche son étroitesse : elle néglige l’économie, la société, les mentalités, et croit à une objectivité simple.

## Les Annales (1929)
En **1929**, à Strasbourg, **Lucien Febvre** et **Marc Bloch** fondent la revue *Annales d’histoire économique et sociale*. Elle plaide pour une **histoire-problème** qui part des questions du présent, ouverte aux autres sciences sociales (économie, sociologie, géographie, psychologie, anthropologie).

| Auteur | Œuvre | Apport |
| **Marc Bloch** | *Les rois thaumaturges* (1924), *La société féodale* (1939-1940), *Apologie pour l’histoire* (écrite sous l’Occupation, publiée en 1949) | Histoire comparée, étude des croyances et des structures sociales ; réflexion sur le métier d’historien |
| **Lucien Febvre** | *Le problème de l’incroyance au XVIe siècle* (1942), *Combats pour l’histoire* (1953) | Histoire des mentalités, outillage mental |
| **Fernand Braudel** | *La Méditerranée et le monde méditerranéen à l’époque de Philippe II* (1949) | Trois temps de l’histoire : longue durée, conjoncture, événement |
| **Ernest Labrousse** | Études d’histoire économique et sociale | Histoire quantitative |

Marc Bloch, résistant, est fusillé par les Allemands en 1944. Braudel domine l’après-guerre à la tête de la VIe section de l’École pratique des hautes études, qui deviendra l’**EHESS** (1975).

## Les générations suivantes
La **troisième génération** (années 1960-1970) élargit encore les objets : démographie historique, histoire des mentalités, histoire de la mort, du corps, de la famille. *Faire de l’histoire* (1974, Jacques Le Goff et Pierre Nora) vulgarise les « nouveaux problèmes, nouvelles approches, nouveaux objets ». **Emmanuel Le Roy Ladurie** publie *Montaillou, village occitan* (1975). Pierre Nora dirige *Les lieux de mémoire* (1984-1992). Dans les années 1980, un « **tournant critique** » des Annales (1988-1989) invite à revoir la place du récit, de l’événement, de l’acteur. La **micro-histoire** italienne (Carlo Ginzburg, *Le fromage et les vers*, 1976) change aussi l’échelle d’observation.

## Bilans
Les Annales ont fait entrer dans l’histoire les structures, les masses, le temps long. Elles ont parfois sous-estimé le politique, l’événement, les individus. L’**école méthodique** n’est pas pour autant dépassée : ses méthodes critiques restent la base de tout travail sur document. Beaucoup d’historiens actuels combinent les deux héritages.

> Les Annales n’abolissent pas la critique des sources : elles changent les questions posées aux documents.

!> L’erreur classique : opposer de manière caricaturale « une histoire de rois et de batailles » à une histoire des masses. Les méthodiques ont fondé la critique des sources dont les Annales se servent encore.

## Cas pratique
*Sujet.* « Comparez la manière dont un manuel de la fin du XIXe siècle et un historien des Annales traiteraient la Révolution française. »

*Analyse.* Le manuel méthodique insiste sur les journées, les assemblées, les grandes figures, avec un souci civique de formation du citoyen. Un historien des Annales ou de la tradition qui s’en réclame (par exemple Ernest Labrousse sur la crise économique de 1789) étudie les prix, les structures sociales, les mentalités collectives et la longue durée.

*Conclusion.* Les deux approches se complètent : l’une met en avant l’événement et les acteurs, l’autre les structures. L’historien contemporain les articule plutôt qu’il ne choisit.`,
          },
          questions: [
            ['Que désigne l’historiographie ?', ['L’histoire de l’écriture de l’histoire', 'La géographie des États', 'L’étude des archives seules', 'La chronologie des rois'], 0, 'Elle étudie les manières dont les historiens ont écrit le passé.'],
            ['Quelle revue fondée en 1876 incarne l’école méthodique ?', ['La Revue historique', 'Les Annales', 'La Revue de Paris', 'Le Débat'], 0, 'Gabriel Monod en est le fondateur.'],
            ['Quel ouvrage de 1898 est le manifeste de l’école méthodique ?', ['L’Introduction aux études historiques', 'L’Apologie pour l’histoire', 'La Méditerranée', 'Les lieux de mémoire'], 0, 'Langlois et Seignobos y exposent leur méthode.'],
            ['Quel type d’histoire l’école méthodique privilégie-t-elle ?', ['Politique, diplomatique et militaire', 'Économique et sociale', 'Des mentalités', 'De la longue durée'], 0, 'Elle se concentre sur l’événement et les grands acteurs.'],
            ['En quelle année la revue des Annales est-elle fondée ?', ['1929', '1898', '1949', '1975'], 0, 'Febvre et Bloch la créent à Strasbourg.'],
            ['Qui fonde les Annales avec Lucien Febvre ?', ['Marc Bloch', 'Fernand Braudel', 'Ernest Lavisse', 'Pierre Nora'], 0, 'Les deux historiens dirigent la revue.'],
            ['Quelle œuvre de Marc Bloch est restée inachevée, publiée en 1949 ?', ['L’Apologie pour l’histoire', 'Les rois thaumaturges', 'La société féodale', 'Combats pour l’histoire'], 0, 'Il l’écrit sous l’Occupation, avant son exécution.'],
            ['Quels trois temps distingue Braudel ?', ['Longue durée, conjoncture, événement', 'Passé, présent, futur', 'Antiquité, Moyen Âge, Temps modernes', 'Politique, économie, religion'], 0, 'La longue durée est la plus structurante.'],
            ['Quel ouvrage de Braudel paraît en 1949 ?', ['La Méditerranée et le monde méditerranéen à l’époque de Philippe II', 'La société féodale', 'Montaillou', 'Les lieux de mémoire'], 0, 'Il est issu d’une thèse écrite en partie en captivité.'],
            ['Qui dirige Les lieux de mémoire (1984-1992) ?', ['Pierre Nora', 'Lucien Febvre', 'Charles Seignobos', 'Carlo Ginzburg'], 0, 'L’ouvrage étudie la mémoire nationale.'],
            ['Quelle approche Carlo Ginzburg illustre-t-il avec Le fromage et les vers ?', ['La micro-histoire', 'L’histoire quantitative', 'L’histoire événementielle', 'L’histoire diplomatique'], 0, 'Il suit un meunier du Frioul devant l’Inquisition.'],
            ['Pourquoi est-il caricatural d’opposer totalement méthodiques et Annales ?', ['Les Annales utilisent la critique des sources fondée par les méthodiques', 'Les méthodiques ont inventé la longue durée', 'Les Annales refusent tout document', 'Les deux écoles sont contemporaines de Ranke'], 0, 'La critique des documents reste commune aux deux traditions.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La critique des sources',
          axe: 'Historiographie et méthodes — 2e année',
          lecon: {
            titre: 'Authentifier, comprendre, interroger : la méthode critique',
            cours: `Une **source** est toute trace du passé que l’historien interroge : texte, image, objet, enquête orale, donnée. La **critique des sources** est le cœur de la méthode : elle vise à déterminer ce qu’un document est, ce qu’il peut dire, et à quelles conditions. Elle a été théorisée par l’école méthodique et approfondie par Marc Bloch, Henri-Irénée Marrou, puis les historiens contemporains.

## Les types de sources
| Distinction | Contenu |
| **Primaires** et **secondaires** | Les premières sont contemporaines des faits ; les secondes sont des travaux d’historiens ou des textes qui les rapportent |
| **Volontaires** et **involontaires** | Les premières sont faites pour informer la postérité (chroniques, mémoires) ; les secondes, les « témoins malgré eux » (Bloch), n’ont pas été faites pour être des témoignages : comptes, registres, objets |
| **Écrites, orales, matérielles, iconographiques, numériques** | La diversité des supports multiplie les questions |

La même pièce peut être source primaire pour un sujet et secondaire pour un autre.

## La critique externe
Elle vérifie la **matérialité** et l’**authenticité** : de quel document s’agit-il, qui l’a produit, quand, où, sous quelle forme ?
- **Authenticité** : original, copie, faux ? Écriture, papier, langue, formules, anachronismes ;
- **Provenance** : par quelle archive, quel fonds, quelle collection est-il parvenu ? Quelle chaîne de transmission ?
- **Datation** et **établissement du texte** : version la plus fiable, variantes, lacunes.

## La critique interne
Elle évalue le **contenu** : l’auteur est-il sincère, compétent, bien placé pour savoir ? Quel est son intérêt, son public, son but ? Quelles sont les **limites** du témoignage ?
1. **Qui** parle, de quelle position ?
2. **À qui**, dans quel but ?
3. **Quand**, avec quel recul par rapport aux faits ?
4. **Comment** sait-il ce qu’il affirme ?
5. **Quelles sources** le confirment ou le contredisent ?

## Faux et falsifications
Un faux est un document fabriqué. Exemples : la **Donation de Constantin**, démontrée fausse par **Lorenzo Valla** (1440) ; les **Protocoles des Sages de Sion**, faux antisémite fabriqué en Russie au début du XXe siècle ; les prétendus **carnets d’Hitler** publiés par l’hebdomadaire *Stern* en 1983, œuvre de Konrad Kujau. Un faux, bien étudié, devient une source sur ses fabricants et sa réception.

## Le témoignage et l’archive
- **Témoignage** : source précieuse, mais soumis à l’oubli, à la reconstruction, au contexte de recueil ; l’historien le confronte à d’autres traces. L’histoire orale s’est développée à partir des années 1960.
- **Archive** : elle n’est pas neutre ; elle résulte d’un classement, d’un tri, d’un oubli. **Arlette Farge** (*Le goût de l’archive*, 1989) en a fait un objet de réflexion.
- **Sources numérisées** : Gallica, Retronews, ressources en ligne facilitent la recherche, mais la numérisation est sélective : ce qui n’est pas numérisé reste invisible.

## Limites et réflexions
**Carlo Ginzburg** défend un **paradigme indiciaire** : l’historien lit des indices pour reconstituer une réalité. **Paul Ricœur** (*La mémoire, l’histoire, l’oubli*, 2000) distingue la mémoire de l’histoire et réfléchit à la **représentation du passé**. **Antoine Prost** (*Douze leçons sur l’histoire*) rappelle que l’historien construit ses faits à partir de questions.

> Une source n’est ni vraie ni fausse en soi : elle répond à la question qu’on lui pose, dans les limites de ce qu’elle peut dire.

!> L’erreur classique : tenir un texte pour une preuve parce qu’il est ancien, officiel ou écrit par un témoin. Ni l’ancienneté, ni la proximité ne garantissent la fiabilité.

## Cas pratique
*Document.* Les **Protocoles des Sages de Sion** se présentent comme les comptes rendus d’une réunion secrète de chefs juifs complotant pour dominer le monde. Publiés en Russie au début du XXe siècle, ils sont diffusés en Europe après 1917.

*Analyse.* Critique externe : aucun original n’existe, le texte apparaît dans un contexte antisémite ; en 1921, le correspondant du *Times* **Philip Graves** démontre qu’il plagie en grande partie un pamphlet de 1864 de **Maurice Joly** contre Napoléon III. Critique interne : le contenu est invraisemblable et à visée de propagande.

*Conclusion.* C’est un faux, inutilisable comme témoignage sur les Juifs, mais utile comme source sur l’antisémitisme, ses producteurs et sa diffusion.`,
          },
          questions: [
            ['Que désigne la critique externe ?', ['La vérification de l’authenticité et de la provenance d’un document', 'L’évaluation de la sincérité de l’auteur', 'La traduction d’un texte', 'La mise en forme d’une bibliographie'], 0, 'Elle examine le document en tant qu’objet et son histoire.'],
            ['Que désigne la critique interne ?', ['L’analyse du contenu, de la sincérité et de la compétence de l’auteur', 'L’étude du papier', 'L’examen du sceau', 'La datation par le carbone 14'], 0, 'Elle porte sur ce que dit le texte et pourquoi.'],
            ['Qui a parlé de « témoins malgré eux » ?', ['Marc Bloch', 'Charles Seignobos', 'Paul Ricœur', 'Fernand Braudel'], 0, 'Il désigne ainsi les traces non destinées à informer la postérité.'],
            ['Un registre de comptes est une source…', ['Involontaire', 'Volontaire', 'Toujours fausse', 'Uniquement orale'], 0, 'Il n’a pas été fait pour raconter l’histoire.'],
            ['Quelle source est volontaire ?', ['Une chronique', 'Une facture', 'Un tesson de céramique', 'Un registre de baptêmes'], 0, 'La chronique est destinée à informer ou à glorifier.'],
            ['Qui démontre en 1440 que la Donation de Constantin est un faux ?', ['Lorenzo Valla', 'Jean Mabillon', 'Marc Bloch', 'Carlo Ginzburg'], 0, 'Il s’appuie sur l’analyse de la langue du texte.'],
            ['Quelle œuvre d’un faussaire est publiée par Stern en 1983 ?', ['Les prétendus carnets d’Hitler', 'Les Protocoles des Sages de Sion', 'La Donation de Constantin', 'Le Domesday Book'], 0, 'Konrad Kujau en est l’auteur.'],
            ['Qui démontre en 1921 que les Protocoles plagient Maurice Joly ?', ['Philip Graves, du Times', 'Lorenzo Valla', 'Hannah Arendt', 'Marc Ferro'], 0, 'Il compare les textes et révèle l’emprunt.'],
            ['Que souligne Arlette Farge dans Le goût de l’archive ?', ['L’expérience et les enjeux du travail en archives', 'La suppression de l’archive', 'La supériorité du témoignage oral', 'La critique du numérique'], 0, 'L’archive n’est pas une source neutre.'],
            ['Pourquoi la numérisation pose-t-elle un problème méthodologique ?', ['Elle est sélective : ce qui n’est pas numérisé devient invisible', 'Elle rend les documents faux', 'Elle supprime les originaux', 'Elle interdit la critique'], 0, 'L’historien doit connaître les choix de numérisation.'],
            ['Quel auteur défend un paradigme indiciaire ?', ['Carlo Ginzburg', 'Ernest Lavisse', 'Lucien Febvre', 'Pierre Nora'], 0, 'L’historien lit des indices pour reconstituer.'],
            ['Pourquoi un faux peut-il rester utile à l’historien ?', ['Il informe sur ses auteurs, ses buts et sa diffusion', 'Il est toujours exact', 'Il remplace le témoin', 'Il prouve les faits qu’il rapporte'], 0, 'Un faux est une source sur ceux qui l’ont fabriqué.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La bibliographie et les notes',
          axe: 'Historiographie et méthodes — 2e année',
          lecon: {
            titre: 'Chercher, citer, référencer : les règles du travail universitaire',
            cours: `Dans un travail d’histoire, le **référencement** a trois fonctions : **prouver** (le lecteur peut vérifier), **situer** (le travail s’inscrit dans une recherche collective) et **respecter** (distinguer clairement ce qui vient d’autrui, ce qui évite le **plagiat**, qui est une fraude passible de sanctions disciplinaires).

## Chercher la bibliographie
Une recherche méthodique suit plusieurs voies :
- les **catalogues** de bibliothèques : BnF, SUDOC (catalogue des bibliothèques universitaires), catalogues locaux ;
- les **portails d’articles** : Persée, Cairn, OpenEdition, JSTOR ; les archives ouvertes comme **HAL** ;
- les **manuels, dictionnaires, ouvrages de synthèse** pour démarrer ;
- les **bibliographies** des livres déjà lus, qui renvoient à d’autres titres (remonter la chaîne) ;
- les **comptes rendus** et les revues spécialisées (Revue historique, Annales, Revue d’histoire moderne et contemporaine…).

Pour **évaluer** un document : qui est l’auteur, quel est son statut scientifique, quelle est la date, quel éditeur, la publication a-t-elle été relue par un comité de lecture ? Une page web sans auteur identifié est à écarter ou à traiter avec prudence.

## Citer : règles de base
- Une **citation** est exacte, entre guillemets, accompagnée d’une note. Une longue citation se détache du texte.
- Une **paraphrase** ou un résumé est reformulé dans ses propres mots, mais reste référencé.
- Les **idées**, données et interprétations d’autrui doivent toujours être attribuées.
- Le **copier-coller** sans guillemets ni référence est un plagiat, y compris s’il vient d’une page web ou d’un outil d’intelligence artificielle présenté comme original.

## Les références : modèles usuels
| Type | Modèle |
| Ouvrage | Nom Prénom, *Titre de l’ouvrage*, Lieu, Éditeur, année. |
| Article de revue | Nom Prénom, « Titre de l’article », *Titre de la revue*, volume, numéro, année, p. début-fin. |
| Chapitre d’ouvrage collectif | Nom Prénom, « Titre du chapitre », dans Nom Prénom (dir.), *Titre de l’ouvrage*, Lieu, Éditeur, année, p. début-fin. |
| Source d’archives | Institution, fonds, cote, intitulé du document, date. |
| Ressource en ligne | Auteur, titre, site, date de consultation, adresse. |

Le titre de l’ouvrage ou de la revue se met en italique ; l’article ou le chapitre, entre guillemets. L’important est la **cohérence** : un seul modèle dans tout le travail.

## Les notes
La **note de bas de page** renvoie à une référence, ajoute une précision ou un débat. La première référence à un ouvrage est complète ; les suivantes peuvent être abrégées :
- **ibid.** (au même endroit) : même ouvrage que la note précédente, page différente ;
- **idem** : même auteur, autre ouvrage ;
- **op. cit.** : ouvrage déjà cité ;
- **cf.** : pour comparer, voir ;
- **sq.** : et suivantes.

Beaucoup d’universités préfèrent désormais des renvois courts (auteur, titre abrégé, page) plus lisibles que ces abréviations.

## La bibliographie finale
Elle dresse la liste des ouvrages utilisés, classés :
1. **Sources** (archives, textes publiés, documents) ;
2. **Instruments de travail** (dictionnaires, atlas, bibliographies) ;
3. **Études** (ouvrages, articles), en ordre **alphabétique** des noms d’auteurs, parfois par thèmes.

Une bibliographie **raisonnée** commente les titres. Elle ne liste que des documents réellement consultés. Un gestionnaire de références comme **Zotero** aide à garder des références cohérentes, mais il faut relire et corriger.

## L’état de la question
La bibliographie sert à construire l’**état de la question** : ce qu’on sait, ce qui est débattu, ce qui reste à explorer. C’est un exercice de lecture critique, qui articule auteurs et thèses.

> Une bonne référence permet à n’importe quel lecteur de retrouver exactement le document cité.

!> L’erreur classique : citer un auteur sans l’avoir lu, d’après un autre ouvrage, sans le dire. Il faut indiquer « cité par » ou aller à la source.

## Cas pratique
*Situation.* Un étudiant écrit : « Duby a montré que Bouvines est un mythe. » Aucune note, aucune référence.

*Analyse.* L’affirmation attribue une thèse à un auteur sans la sourcer, et la formulation est approximative : Georges Duby a écrit *Le dimanche de Bouvines* (1973), une étude de l’événement et de sa mémoire, qui ne se résume pas à une telle formule. La note correcte serait de la forme : Georges Duby, *Le dimanche de Bouvines*, Paris, Gallimard, 1973, p. (numéro de la page lue).

*Conclusion.* Chaque affirmation tirée d’un auteur doit être référencée avec précision, et reformulée fidèlement : la rigueur de la note est la rigueur de la pensée.`,
          },
          questions: [
            ['Quelle est la fonction première d’une note de référence ?', ['Permettre au lecteur de vérifier', 'Décorer la page', 'Allonger le texte', 'Cacher les sources'], 0, 'Elle rend le raisonnement contrôlable.'],
            ['Qu’est-ce que le plagiat ?', ['Présenter comme siens des mots ou idées d’autrui', 'Citer avec guillemets et note', 'Reformuler en citant sa source', 'Utiliser une bibliographie'], 0, 'C’est une fraude passible de sanctions disciplinaires.'],
            ['Que signifie SUDOC ?', ['Le catalogue des bibliothèques universitaires', 'Une revue d’histoire', 'Un fonds d’archives', 'Un logiciel de traduction'], 0, 'Le Système universitaire de documentation recense les fonds des bibliothèques universitaires.'],
            ['Quel portail donne accès à des revues de sciences humaines en libre accès, notamment anciennes ?', ['Persée', 'YouTube', 'Wikipédia', 'Google Maps'], 0, 'Persée numérise des revues scientifiques.'],
            ['Comment cite-t-on le titre d’un ouvrage ?', ['En italique', 'Entre crochets', 'En majuscules obligatoirement', 'Sans aucune marque'], 0, 'L’ouvrage est en italique, l’article entre guillemets.'],
            ['Comment cite-t-on le titre d’un article ?', ['Entre guillemets', 'En gras', 'Sans ponctuation', 'En lettres capitales'], 0, 'La revue qui le contient est en italique.'],
            ['Que signifie ibid. dans une note ?', ['Au même endroit : même ouvrage que la note précédente', 'Le même auteur, autre ouvrage', 'Voir aussi', 'Et suivantes'], 0, 'L’ibidem renvoie à la référence précédente.'],
            ['Que signifie op. cit. ?', ['Ouvrage déjà cité', 'Page citée', 'Opinion contestée', 'Opération en cours'], 0, 'Il renvoie à une référence complète donnée plus haut.'],
            ['Comment classe-t-on les études dans la bibliographie finale ?', ['Par ordre alphabétique des auteurs', 'Par ordre de lecture', 'Par date de naissance', 'Au hasard'], 0, 'L’ordre alphabétique est la règle courante.'],
            ['Que doit-on faire pour citer un auteur lu uniquement dans un autre ouvrage ?', ['Indiquer qu’il est cité par cet ouvrage', 'Le citer comme si on l’avait lu', 'Supprimer la note', 'Inventer la page'], 0, 'On signale l’intermédiaire ou on consulte la source.'],
            ['À quoi sert l’état de la question ?', ['À présenter ce qu’on sait, ce qui est débattu et ce qui reste à étudier', 'À résumer la vie de l’auteur', 'À lister les images', 'À remplacer la conclusion'], 0, 'Il situe le travail dans la recherche existante.'],
            ['Pourquoi la phrase « Duby a montré que Bouvines est un mythe », sans note, pose-t-elle problème ?', ['Elle attribue une thèse sans la référencer et simplifie sa position', 'Elle est écrite au passé', 'Elle contient un nom propre', 'Elle est trop courte'], 0, 'Une thèse d’auteur doit être référencée et exactement reformulée.'],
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
