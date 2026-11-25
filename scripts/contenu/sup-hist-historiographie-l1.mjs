// HISTORIOGRAPHIE ET MÉTHODES — L1 HISTOIRE (licence d’histoire, 1re année).
// Matière `hist-historiographie`, classe « L1 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-historiographie',
  nom: 'Historiographie et méthodes',

  titreMigration: 'HISTORIOGRAPHIE ET MÉTHODES L1 HISTOIRE — DÉFINIR L’HISTOIRE, COMMENTAIRE, DISSERTATION (3 chapitres)',

  motif: `Contenu de la matière hist-historiographie de la licence d’histoire,
première année (classe « L1 histoire »).

Trois chapitres : qu’est-ce que l’histoire ? ; le commentaire de document ; la dissertation
d’histoire. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Qu’est-ce que l’histoire ?',
          axe: 'Historiographie et méthodes — 1re année',
          lecon: {
            titre: 'Le passé, les sources et le travail de l’historien',
            cours: `Le mot **histoire** a deux sens : ce qui s’est passé (le **passé**) et le **récit** ou l’**étude** qu’on en fait. L’historien ne « retrouve » pas le passé tel quel : il le **construit** à partir de traces, selon une méthode et des questions qu’il se pose. L’**historiographie** désigne l’histoire de l’écriture de l’histoire : comment, à chaque époque, on a écrit et pensé le passé.

## Quelques repères historiographiques
| Époque | Auteur ou courant | Idée essentielle |
| Ve siècle av. J.-C. | **Hérodote**, **Thucydide** | L’histoire comme enquête, puis comme analyse des causes des événements |
| XIVe siècle | **Ibn Khaldun** | Une réflexion sur les sociétés et leurs cycles (la Muqaddima, 1377) |
| XVIIIe siècle | **Voltaire** | Une histoire des mœurs et des sociétés, au-delà des rois et des batailles |
| XIXe siècle | **Ranke**, école **méthodique** | Fonder l’histoire sur les archives et la critique des documents |
| 1929 | **Annales** (Bloch, Febvre) | Une histoire sociale, économique, mentale, ouverte aux autres sciences humaines |
| 1949 | **Braudel** | Le **temps long** et la géohistoire dans La Méditerranée |

## Ce que l’histoire n’est pas
- Elle n’est pas la **mémoire** : celle-ci est vivante, sélective, affective, portée par des groupes ; l’histoire est une démarche critique et distanciée.
- Elle n’est pas un **roman** : elle s’appuie sur des sources et doit les citer, elle accepte la contradiction et l’incertitude.
- Elle n’est pas une **chronologie** : dater est un préalable, expliquer est le but.
- Elle n’est pas un **tribunal** : l’historien comprend et explique, il n’a pas pour tâche première de juger.

## Marc Bloch et la définition de l’histoire
L’historien **Marc Bloch** (fusillé en 1944 comme résistant) décrit l’histoire, dans son livre inachevé Apologie pour l’histoire ou Métier d’historien (rédigé en 1941-1943, publié en 1949), comme la **science des hommes dans le temps**. Il invite à poser des questions aux traces laissées par les hommes, et à ne pas oublier que le passé est expliqué par le présent autant que le présent par le passé.

## Les notions de base
- **Source** (ou document) : toute trace du passé qui renseigne l’historien (écrit, image, objet, témoignage oral).
- **Problématique** : la question centrale posée aux sources.
- **Événement** : fait ponctuel qui compte ; **structure** : réalité qui dure (démographie, économie) ; **conjoncture** : évolution à moyen terme.
- **Temps long** : les durées différentes (événement, conjoncture, structure) s’articulent.
- **Périodisation** : découpage du temps. Les grandes périodes (Antiquité, Moyen Âge, Temps modernes, époque contemporaine) sont des conventions françaises dont les bornes, très discutées, sont symboliques : 476, 1453 ou 1492, 1789.

## Objectivité et subjectivité
L’historien n’est jamais « neutre » : son époque, son pays, ses valeurs orientent ses questions. Mais il peut être **rigoureux** : en citant ses sources, en confrontant les témoignages, en acceptant d’être corrigé par ses pairs. On parle moins d’objectivité absolue que d’**honnêteté intellectuelle**.

> L’histoire est une enquête : un passé ne devient histoire que lorsqu’on lui pose des questions.

!> L’erreur classique : confondre histoire et mémoire, ou penser que « les faits parlent d’eux-mêmes ». Les sources ne répondent qu’aux questions qu’on leur pose.

## Cas pratique
*Sujet de réflexion.* « Pourquoi 1789 marque-t-elle l’entrée dans l’époque contemporaine en France ? »

*Analyse.* Un événement est choisi comme borne parce qu’il symbolise un changement de régime politique et social (fin de la société d’ordres, naissance de la citoyenneté). D’autres bornes sont possibles ailleurs : 1815 en Europe, 1776 aux États-Unis. Les historiens anglo-saxons situent le début de la période contemporaine plus tardivement.

*Conclusion.* Toute périodisation est une convention, utile pour organiser le savoir, mais qu’il faut interroger. On évite de dire qu’un changement a lieu « en une année » : il s’inscrit dans la durée.`,
          },
          questions: [
            ['Que signifie le mot grec historia chez Hérodote ?', ['Une enquête', 'Une légende', 'Une loi', 'Une prière'], 0, 'Il désigne une recherche, une enquête.'],
            ['Que désigne l’historiographie ?', ['L’histoire de l’écriture de l’histoire', 'L’étude des archives uniquement', 'Un type de roman', 'La chronologie d’un pays'], 0, 'On y étudie comment l’histoire a été écrite selon les époques.'],
            ['Quelle revue fonde en 1929 un renouvellement de l’histoire ?', ['Les Annales', 'La Revue historique', 'Le Débat', 'L’Histoire'], 0, 'Marc Bloch et Lucien Febvre créent les Annales.'],
            ['Qui défend la notion de temps long dans La Méditerranée ?', ['Fernand Braudel', 'Jules Michelet', 'Ernest Lavisse', 'Voltaire'], 0, 'Braudel distingue le temps long, la conjoncture et l’événement.'],
            ['Comment Marc Bloch définit-il l’histoire ?', ['La science des hommes dans le temps', 'Le récit des grandes batailles', 'Une liste de dates', 'Un jugement moral du passé'], 0, 'La formule insiste sur les hommes et sur la durée.'],
            ['Quelle différence essentielle sépare mémoire et histoire ?', ['La mémoire est vivante et sélective, l’histoire est une démarche critique', 'La mémoire est écrite, l’histoire orale', 'Il n’y en a aucune', 'La mémoire est plus rigoureuse'], 0, 'L’histoire prend de la distance par la critique des sources.'],
            ['Que désigne une problématique ?', ['La question centrale posée aux sources', 'Un résumé du cours', 'La liste des auteurs', 'Une conclusion'], 0, 'Elle oriente le travail de l’historien.'],
            ['Que désigne la structure chez les historiens des Annales ?', ['Une réalité qui dure longtemps', 'Un événement ponctuel', 'Un traité de paix', 'Une bataille'], 0, 'Démographie, économie, mentalités sont des structures.'],
            ['La périodisation (476, 1492, 1789…) est une convention.', ['Vrai', 'Faux'], 0, 'Les dates charnières sont symboliques et discutées.'],
            ['Quel penseur du XIVe siècle écrit la Muqaddima ?', ['Ibn Khaldun', 'Thucydide', 'Ranke', 'Tite-Live'], 0, 'Il y étudie les sociétés et leur évolution.'],
            ['Quelle est l’exigence centrale de l’école méthodique du XIXe siècle ?', ['Fonder l’histoire sur les documents et leur critique', 'Utiliser la fiction', 'Rejeter les archives', 'Écrire des épopées nationales'], 0, 'Elle exige le recours aux archives et la critique des sources.'],
            ['Pourquoi dire que l’historien construit le passé ?', ['Parce qu’il invente les faits', 'Parce qu’il choisit des sources et pose des questions pour reconstruire une explication', 'Parce que le passé n’existe pas', 'Parce qu’il juge les acteurs'], 1, 'Construire ne signifie pas inventer : il s’appuie sur des traces.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le commentaire de document',
          axe: 'Historiographie et méthodes — 1re année',
          lecon: {
            titre: 'Faire parler un document sans le paraphraser',
            cours: `Le **commentaire de document** est un exercice de méthode : à partir d’un ou plusieurs documents (texte, image, carte, tableau statistique), on **analyse** ce qu’ils disent, comment, pour qui, et ce qu’ils apportent à la connaissance d’une question. Il ne s’agit ni de résumer ni de raconter le cours.

## Les étapes du travail
1. **Lire** le document, repérer son titre, sa source, sa date, ses mots-clés. Faire la **critique externe** (qui, quand, où, quel support) et la **critique interne** (que dit-il, avec quels mots, avec quel but ?).
2. **Identifier** la nature du document (discours, loi, lettre, article de presse, affiche, caricature, graphique), son **auteur**, sa **date**, son **destinataire**, le **contexte**.
3. Dégager le **thème** et la **problématique** : que nous apprend ce document, et dans quelle mesure ?
4. Construire un **plan** : par thèmes, non ligne à ligne.
5. Rédiger.

## La structure
| Partie | Contenu |
| **Introduction** | Présentation du document (nature, auteur, date, circonstances), contexte, thème, problématique, annonce du plan |
| **Développement** | Deux ou trois parties organisées en arguments, chacun appuyé sur des citations ou des références précises au document, expliquées par les connaissances |
| **Conclusion** | Réponse à la problématique, apport et limites du document, ouverture éventuelle |

## Les pièges à éviter
- La **paraphrase** : redire le texte avec d’autres mots.
- Le **plaquage de cours** : réciter tout ce qu’on sait sur l’époque, sans lien avec le document.
- Le **suivi linéaire** : commenter ligne après ligne, au lieu de regrouper les idées.
- Le **jugement anachronique** : juger le document avec nos valeurs actuelles.
- L’**oubli de la source** : traiter le document comme une vérité, sans interroger son auteur et son but.

## Les spécificités selon le document
- **Texte** : repérer le vocabulaire, les arguments, le ton, les silences.
- **Image** (affiche, tableau, photographie) : décrire d’abord (plans, personnages, symboles), puis interpréter ; se demander qui commande l’image et qui la voit.
- **Carte** : titre, légende, échelle, source, auteur, date.
- **Statistiques** : identifier les unités, l’échelle, la tendance ; calculer des variations ; ne pas conclure plus qu’on ne peut.
- **Caricature** : repérer le camp de l’auteur, les codes (animaux, symboles).

## Écrire avec précision
Citer, c’est un devoir : les citations sont courtes, commentées, entre guillemets. On écrit au présent de narration pour décrire le document (« l’auteur affirme »), et on distingue ce que dit le document de ce que sait l’historien.

> Un bon commentaire fait dire au document ce qu’il révèle, y compris sur son auteur, au-delà de son contenu apparent.

!> L’erreur classique : croire qu’un document dit la vérité parce qu’il est « officiel » ou « ancien ». Une loi montre ce que le législateur veut, non toujours ce qui se passe ; un discours montre ce qu’on veut faire croire.

## Cas pratique
*Document.* Article 1er de la Déclaration des droits de l’homme et du citoyen, adoptée le 26 août 1789 par l’Assemblée nationale constituante : les hommes naissent et demeurent libres et égaux en droits ; les distinctions sociales ne peuvent être fondées que sur l’utilité commune.

*Analyse.* Nature : texte juridique et politique, adopté par une assemblée, dans le contexte de la Révolution. Thème : principes de la nouvelle société. Problématique : en quoi cet article rompt-il avec la société d’ordres ? Plan possible : (1) une rupture : fin des privilèges de naissance au nom de l’égalité en droits ; (2) un principe à portée universelle mais aux limites concrètes : l’égalité reste juridique, les femmes, les esclaves des colonies ne sont pas concernés par les droits politiques.

*Conclusion.* Le texte fonde un nouveau principe politique, mais son application est progressive et contestée : le commentaire doit articuler la portée du texte et ses limites.`,
          },
          questions: [
            ['Quelle est la première étape du commentaire de document ?', ['Rédiger la conclusion', 'Lire attentivement et identifier le document', 'Réciter le cours', 'Choisir un plan en cinq parties'], 1, 'On commence par l’identification et la lecture critique.'],
            ['Que désigne la critique externe ?', ['L’examen de l’auteur, de la date, du support et du contexte', 'L’analyse du style seul', 'La traduction du texte', 'La recherche de fautes d’orthographe'], 0, 'Elle précise l’origine du document.'],
            ['Qu’est-ce que la paraphrase ?', ['Redire le texte avec d’autres mots, sans l’analyser', 'Citer le texte avec guillemets', 'Étudier le contexte', 'Faire une conclusion'], 0, 'C’est un défaut majeur du commentaire.'],
            ['Que doit contenir l’introduction ?', ['Présentation du document, contexte, problématique, plan', 'Seulement une citation', 'La conclusion du devoir', 'Un récit détaillé de l’époque'], 0, 'Elle présente le document et annonce le travail.'],
            ['Comment organiser le développement ?', ['Par thèmes, avec des arguments appuyés sur le document', 'Ligne à ligne', 'Par ordre alphabétique', 'En recopiant le cours'], 0, 'Le plan thématique est préféré au suivi linéaire.'],
            ['Que signifie le plaquage de cours ?', ['Réciter ses connaissances sans lien avec le document', 'Citer précisément le document', 'Utiliser des dates', 'Écrire un plan'], 0, 'Il consiste à ne pas analyser le document en tant que tel.'],
            ['Pour une image, quel est le bon ordre ?', ['Décrire puis interpréter', 'Interpréter sans décrire', 'Juger le style de l’artiste uniquement', 'Ignorer la légende'], 0, 'On décrit d’abord ce qu’on voit, puis on interprète.'],
            ['Les statistiques d’un tableau permettent de conclure sans précaution.', ['Vrai', 'Faux'], 1, 'Il faut identifier unités, échelle et limites avant de conclure.'],
            ['Que dit l’article 1er de la Déclaration de 1789 ?', ['Les hommes naissent et demeurent libres et égaux en droits', 'Le roi est le chef de la nation', 'Les ordres sont maintenus', 'La propriété est abolie'], 0, 'Il pose un principe d’égalité en droits.'],
            ['Quelle limite du principe d’égalité de 1789 peut être soulignée ?', ['Les femmes n’ont pas de droits politiques', 'Il est écrit en latin', 'Il supprime le suffrage', 'Il s’applique seulement aux nobles'], 0, 'La portée est universelle en droit, mais limitée dans la pratique.'],
            ['Pourquoi faut-il interroger la source d’un texte officiel ?', ['Parce qu’il exprime la volonté de son auteur, pas nécessairement la réalité', 'Parce qu’il est toujours faux', 'Parce qu’il est secret', 'Parce qu’il est ancien'], 0, 'Le document reflète un point de vue et un but.'],
            ['Que fait l’historien d’une caricature ?', ['Il repère le camp de l’auteur et les symboles employés', 'Il la prend pour une photographie', 'Il l’ignore', 'Il la traduit'], 0, 'Elle est un document engagé, à replacer dans son contexte.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La dissertation d’histoire',
          axe: 'Historiographie et méthodes — 1re année',
          lecon: {
            titre: 'Poser un problème et construire une démonstration',
            cours: `La **dissertation** est un exercice de réflexion écrite : à partir d’un **sujet**, on construit une **démonstration** organisée, appuyée sur des connaissances précises. Elle ne consiste pas à raconter une période, mais à **répondre à une question** posée par le sujet.

## Analyser le sujet
Avant de rédiger, on prend le temps de lire chaque mot.
1. **Les termes** : définir chaque mot clé, repérer les notions, les nuances (par exemple, « puissance », « révolution », « mémoire »).
2. **Les bornes chronologiques** : pourquoi ces dates ? Qu’est-ce qui s’y passe ? Que laisse-t-on hors du sujet ?
3. **Les bornes spatiales** : quel espace ? France, Europe, monde ?
4. **Le type de sujet** : question (« Pourquoi… ? », « Dans quelle mesure… ? ») ou formule (un énoncé neutre, comme « La France et l’Allemagne de 1870 à 1914 »).
5. **Les pièges** : sujets voisins, hors-sujet, mots qui supposent un jugement.

## La problématique
La **problématique** est la question centrale qui organise le devoir. Elle tient compte des termes et des bornes, et elle mène à un plan. Elle doit être **ouverte** (la réponse n’est pas évidente), **précise** et pas trop vaste.

## Le plan
Les types de plan :
- **Chronologique** : adapté quand il faut montrer une évolution ou des phases ; il ne doit pas virer au récit.
- **Thématique** : par aspects (politique, économique, social, culturel), pour des sujets larges.
- **Problématisé** : chaque partie répond à une facette de la question (par exemple : les causes, les formes, les limites).

On construit généralement **deux ou trois parties**, chacune divisée en deux ou trois sous-parties. Chaque partie a un **titre-argument** (une idée, non un thème), chaque sous-partie est appuyée par des **exemples précis** : dates, acteurs, lieux, chiffres. Éviter le plan « avantages et inconvénients » mécanique ou un « tour d’horizon » sans thèse.

## L’introduction
| Élément | Rôle |
| **Accroche** | Une entrée en matière (un fait, un contexte) qui évite l’entrée trop générale |
| **Définition des termes** | Précision des mots-clés |
| **Délimitation** | Justification des bornes chronologiques et spatiales |
| **Problématique** | La question centrale |
| **Annonce du plan** | Les grandes parties, sous forme de phrases |

## Le développement et la conclusion
Chaque partie s’ouvre par une courte **introduction** et s’achève par une **transition** qui prépare la suivante. Chaque paragraphe contient une idée, un exemple, une explication. La **conclusion** répond clairement à la problématique, résume la démonstration, et peut proposer une **ouverture** (élargir à un sujet voisin).

## Les erreurs à éviter
- Le **hors-sujet** : traiter un sujet voisin.
- Le **récit** sans problématique.
- Le **plaquage** d’un cours appris par cœur.
- Les **généralités** sans exemples ni dates.
- Les **anachronismes**.

> Une bonne dissertation est un argument : chaque paragraphe a une fonction dans la démonstration.

!> L’erreur classique : écrire tout ce qu’on sait sur le sujet. La dissertation ne mesure pas la quantité de connaissances, mais la capacité à les utiliser pour répondre à la question posée.

## Cas pratique
*Sujet.* « L’école et la IIIe République (1879-1914). »

*Analyse du sujet.* Termes : « école » (l’école primaire surtout, mais aussi secondaire) et « IIIe République » (régime et projet politique). Bornes : 1879 (les républicains maîtrisent tous les pouvoirs, Jules Ferry entre au ministère de l’Instruction publique) ; 1914 (début de la guerre). Espace : la France, y compris l’empire pour certaines questions.

*Problématique.* Comment l’école devient-elle un instrument central de l’enracinement de la République ?

*Plan.* (1) La construction d’un système scolaire républicain : lois Ferry de 1881-1882 (gratuité, obligation, laïcité), formation des maîtres. (2) Une école pour faire des citoyens : instruction civique, symboles, histoire nationale, patriotisme. (3) Les limites : inégalités entre filles et garçons, rural et urbain, résistances de l’Église, enseignement secondaire réservé à une minorité.

*Conclusion.* L’école est un levier majeur, mais son effet est lent et inégal.`,
          },
          questions: [
            ['Que doit faire d’abord l’étudiant face à un sujet de dissertation ?', ['Analyser les termes et les bornes', 'Écrire la conclusion', 'Réciter le cours', 'Choisir un plan quelconque'], 0, 'On commence par l’analyse du sujet.'],
            ['Que désigne la problématique ?', ['La question centrale du devoir', 'Une conclusion', 'Un résumé du cours', 'Un titre'], 0, 'Elle organise la démonstration.'],
            ['À quoi servent les bornes chronologiques ?', ['À délimiter le sujet et à en justifier les limites', 'À allonger la copie', 'À éviter les dates', 'À choisir un auteur'], 0, 'Elles précisent ce qui est traité, et pourquoi.'],
            ['Quel type de plan est adapté à une évolution en phases ?', ['Le plan chronologique', 'Le plan alphabétique', 'Le plan biographique', 'Le plan sans titre'], 0, 'À condition qu’il reste problématisé et ne devienne pas un récit.'],
            ['Combien de parties comporte en général une dissertation ?', ['Une', 'Deux ou trois', 'Sept', 'Aucune'], 1, 'Deux ou trois parties équilibrées.'],
            ['Qu’est-ce qu’un titre-argument ?', ['Une idée qui énonce ce que la partie démontre', 'Un simple thème', 'Une date', 'Un nom propre'], 0, 'Il exprime une affirmation, non seulement un sujet.'],
            ['Que doit proposer la conclusion ?', ['Une réponse claire à la problématique', 'De nouvelles questions sans réponse', 'Un nouveau plan', 'Une biographie'], 0, 'Elle boucle la démonstration, avec éventuellement une ouverture.'],
            ['Le hors-sujet consiste à traiter un sujet voisin au lieu de celui qui est posé.', ['Vrai', 'Faux'], 0, 'C’est une des fautes les plus graves.'],
            ['Quelle faute caractérise un devoir qui raconte la période sans problématique ?', ['Le récit', 'L’ouverture', 'La transition', 'La définition'], 0, 'La dissertation exige une démonstration, non un récit.'],
            ['Pourquoi les exemples précis sont-ils nécessaires ?', ['Ils prouvent les affirmations', 'Ils remplacent la problématique', 'Ils servent à allonger', 'Ils sont facultatifs'], 0, 'Dates, acteurs, chiffres donnent corps à l’argumentation.'],
            ['Quel rôle jouent les transitions ?', ['Relier les parties et faire avancer la démonstration', 'Résumer le cours', 'Annoncer la note', 'Citer les sources'], 0, 'Elles assurent la logique de l’ensemble.'],
            ['Pourquoi un sujet « L’école et la IIIe République (1879-1914) » ne se réduit-il pas à la loi Ferry de 1882 ?', ['Parce que la période est plus large et inclut les contenus, les résistances et les limites', 'Parce que la loi n’existe pas', 'Parce que 1882 est hors bornes', 'Parce que l’école n’a pas changé'], 0, 'La loi n’est qu’un moment de la période et du sujet.'],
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
