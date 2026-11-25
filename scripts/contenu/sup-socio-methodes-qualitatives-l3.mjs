// ENQUÊTE DE TERRAIN — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-methodes-qualitatives`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-methodes-qualitatives',
  nom: 'Enquête de terrain',

  titreMigration: 'ENQUÊTE DE TERRAIN L3 SOCIO — ETHNOGRAPHIE, ARCHIVES ET DOCUMENTS, MÉMOIRE DE RECHERCHE (3 chapitres)',

  motif: `Contenu de la matière socio-methodes-qualitatives (Enquête de terrain) de la licence
de sociologie, troisième année (classe « L3 socio »).

Trois chapitres : l’ethnographie ; les archives et les documents ; la rédaction d’un mémoire de
recherche. Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’ethnographie',
          axe: 'Enquête de terrain — 3e année',
          lecon: {
            titre: 'Observation prolongée, position de l’enquêteur, description dense et éthique',
            cours: `L’**ethnographie** est une démarche d’enquête fondée sur l’**immersion prolongée** dans un milieu, combinant observation, conversations, entretiens et recueil de documents, pour décrire de l’intérieur des pratiques et leurs significations. Elle est née en anthropologie, puis a nourri la sociologie (école de Chicago) et la sociologie française contemporaine.

## Les grandes références
- **Bronisław Malinowski** (1884-1942), dans *Les Argonautes du Pacifique occidental* (1922), fonde l’**observation participante** : un long séjour (îles Trobriand, 1915-1918), la maîtrise de la langue et la volonté de saisir « le point de vue de l’indigène ».
- **William Foote Whyte** (1914-2000), *Street Corner Society* (1943) : trois ans et demi dans un quartier italo-américain de Boston, avec l’appui d’un informateur, **Doc**.
- **Clifford Geertz** (1926-2006) défend la **description dense** (*thick description*, *The Interpretation of Cultures*, 1973) : décrire un geste avec le sens que lui donnent les acteurs.
- **Jeanne Favret-Saada**, *Les Mots, la mort, les sorts* (1977) sur la sorcellerie dans le Bocage, montre qu’il faut parfois accepter d’être « prise » dans le jeu des acteurs.
- **Loïc Wacquant**, *Corps et âme* (2000), carnets ethnographiques d’un apprenti boxeur à Chicago.
- En France, **Stéphane Beaud** et **Florence Weber**, *Guide de l’enquête de terrain* (1997).

## Les étapes
| Étape | Enjeu |
|---|---|
| Choisir un terrain | Pertinent pour la question, accessible, faisable dans le temps imparti |
| Entrer | Négocier l’accès, trouver un **portier** (*gatekeeper*) ou un informateur |
| Se faire accepter | Définir et expliquer son rôle, tenir sa place |
| Observer et noter | Journal de terrain quotidien |
| Sortir | Prendre de la distance, restituer |

## La position de l’enquêteur
On distingue schématiquement l’observation **participante** (l’enquêteur partage les activités), **périphérique** et **non participante**. Les risques sont opposés : l’**enrôlement** (adopter le point de vue des enquêtés) et le **surplomb** (plaquer ses catégories). La **réflexivité** consiste à analyser ce que l’enquêteur est (âge, genre, origine sociale) et comment cela affecte l’accès, les relations et les données.

## Qualité et rigueur
Olivier de Sardan (*La Rigueur du qualitatif*, 2008) propose des critères : **enquête prolongée**, **triangulation** des sources (observations, entretiens, documents), **polyphonie** (rendre compte de plusieurs points de vue), **saturation** (les nouvelles données n’apportent plus rien) et contrôle de l’**effet d’enquête**. L’ethnographie ne vise pas la représentativité statistique : elle cherche la **compréhension de mécanismes** et la **montée en généralité** par la comparaison.

## Éthique
- **Consentement** éclairé ou, à tout le moins, information des enquêtés ;
- **anonymisation** des personnes et parfois des lieux ;
- **confidentialité** des notes de terrain ;
- attention aux **conséquences** de la publication pour les enquêtés ;
- **restitution** des résultats lorsque c’est possible.

Les terrains actuels incluent des enquêtes **multi-sites** (George Marcus, 1995) et des enquêtes en **ligne**.

!> L’erreur classique : croire que l’ethnographie est une simple description sans théorie. Elle articule un va-et-vient entre terrain et concepts, et vise à expliquer.

## Cas pratique
*Exemple fictif.* Un étudiant enquête pendant huit mois dans un club de boxe amateur. Il s’entraîne trois fois par semaine, note chaque soir, s’entretient avec dix licenciés. Les notes montrent que les conflits sont réglés « sur le ring » et jamais devant l’entraîneur. Il constate qu’on lui répond différemment en tant que « jeune de la fac ».

*Analyse.* Enquête prolongée, triangulation (observation + entretiens), saturation après une vingtaine de séances sur les conflits ; l’effet de position est analysé et non masqué.

*Conclusion.* La rigueur tient à la durée, au croisement des sources et à la réflexivité, pas à l’échantillon.`,
          },
          questions: [
            ['Quel ouvrage de 1922 fonde l’observation participante ?', ['Les Argonautes du Pacifique occidental de Malinowski', 'Street Corner Society de Whyte', 'Corps et âme de Wacquant', 'Les Mots, la mort, les sorts de Favret-Saada'], 0, 'Malinowski y expose sa méthode après un long séjour aux îles Trobriand.'],
            ['Quel informateur a aidé Whyte dans Street Corner Society ?', ['Doc', 'Marcel', 'Tony', 'Sam'], 0, 'Doc fut son guide et son introducteur dans le quartier.'],
            ['Qu’est-ce que la description dense chez Geertz ?', ['Décrire un geste avec le sens que lui donnent les acteurs', 'Décrire le maximum de choses en peu de mots', 'Compter les occurrences d’un terme', 'Rédiger un récit chronologique sans interprétation'], 0, 'Elle articule les faits observés et leurs significations.'],
            ['Quel ouvrage de Wacquant rend compte d’une ethnographie de la boxe ?', ['Corps et âme', 'La Distinction', 'Asiles', 'Les Héritiers'], 0, 'Publié en 2000, il s’appuie sur des carnets d’un apprenti boxeur à Chicago.'],
            ['Qu’est-ce qu’un portier (gatekeeper) sur un terrain ?', ['Une personne qui permet ou contrôle l’accès au milieu', 'Un agent de sécurité', 'Un enquêteur concurrent', 'Un échantillon représentatif'], 0, 'Négocier avec lui est souvent la première étape de l’entrée.'],
            ['Que désigne la triangulation ?', ['Le croisement de sources et de méthodes différentes', 'Un plan en trois parties', 'L’usage de trois enquêteurs', 'Un test statistique à trois variables'], 0, 'Observation, entretiens et documents se contrôlent mutuellement.'],
            ['Qu’appelle-t-on la saturation ?', ['Le moment où de nouvelles données n’apportent plus d’information nouvelle', 'L’épuisement physique de l’enquêteur', 'Le dépassement du quota de personnes interrogées', 'L’impossibilité d’entrer sur le terrain'], 0, 'Elle sert de critère pour arrêter la collecte.'],
            ['Qu’est-ce que la réflexivité de l’enquêteur ?', ['Analyser comment sa position et ses caractéristiques affectent l’enquête', 'Relire ses notes à voix haute', 'Reformuler la question de l’enquêté', 'Répéter plusieurs fois un entretien'], 0, 'Âge, genre ou origine sociale influencent accès et réponses.'],
            ['Quel est le danger de l’enrôlement ?', ['Adopter le point de vue des enquêtés et perdre la distance', 'Ne pas obtenir d’autorisation', 'Manquer de données chiffrées', 'Refuser d’observer'], 0, 'Il s’oppose au surplomb, qui plaque ses propres catégories.'],
            ['L’ethnographie vise avant tout la représentativité statistique.', ['Vrai', 'Faux'], 1, 'Elle vise la compréhension de mécanismes et la montée en généralité par comparaison.'],
            ['Quel texte de 1997 est un guide classique de l’enquête de terrain en France ?', ['Guide de l’enquête de terrain de Beaud et Weber', 'La Misère du monde', 'Le Savant et le politique', 'Les Règles de la méthode sociologique'], 0, 'Stéphane Beaud et Florence Weber l’ont publié en 1997.'],
            ['Un chercheur ethnographe publie les noms réels de ses enquêtés sans les prévenir. Quel principe éthique est enfreint ?', ['Anonymisation et consentement éclairé', 'La saturation', 'La triangulation', 'La description dense'], 0, 'Les enquêtés doivent être informés et protégés des conséquences de la publication.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les archives et les documents',
          axe: 'Enquête de terrain — 3e année',
          lecon: {
            titre: 'Critique des sources, types de documents, lecture d’un document',
            cours: `Pour étudier le passé, ou pour compléter l’observation et l’entretien, le sociologue utilise des **archives** et des **documents**. Les sources écrites ont l’avantage d’être **antérieures** à l’enquête et donc exemptes de l’**effet d’enquête**, mais elles ont été produites pour d’autres raisons que celles du chercheur.

## Les types de sources
| Type | Exemples |
|---|---|
| **Archives publiques** | Archives nationales, départementales, municipales ; dossiers administratifs, jugements |
| **Archives privées et d’entreprise** | Correspondance, comptes rendus de conseil, fonds syndicaux et associatifs |
| **Presse et médias** | Presse en ligne ou numérisée (Gallica), bases de presse |
| **Documents personnels** | Lettres, journaux intimes, autobiographies, photographies |
| **Documents statistiques** | Recensements, enquêtes anciennes, séries administratives |
| **Littérature grise** | Rapports, tracts, programmes, notes internes |

On distingue les **sources primaires** (produites à l’époque étudiée) des **sources secondaires** (travaux postérieurs qui les analysent). La **communication** des archives publiques est encadrée par le **Code du patrimoine** : la plupart sont communicables de plein droit, mais certains documents sont soumis à des **délais** variables (vie privée, secret de défense, affaires judiciaires), et des **dérogations** peuvent être demandées.

## La critique des sources
Héritée de l’histoire méthodique (Charles-Victor Langlois et Charles Seignobos, *Introduction aux études historiques*, 1898), puis de **Marc Bloch** (*Apologie pour l’histoire*, publiée en 1949), elle comporte deux temps :
1. **Critique externe** : le document est-il authentique ? date, support, auteur réel, état du texte, provenance.
2. **Critique interne** : que vaut son contenu ? Qui écrit, à qui, pourquoi, avec quelle position et quelle intention ? Comment a-t-il été conservé ?

Grille de lecture : **auteur**, **date**, **destinataire**, **circonstances**, **genre**, **intention**, **fiabilité**, **portée**. Un document ne parle jamais de lui-même : il faut le **questionner**.

## Le biais de conservation
Les archives conservent ce que des institutions jugent digne d’être gardé : les dominants écrivent davantage que les dominés, les registres officiels plus que les pratiques ordinaires. Il faut s’interroger sur les **silences** : qui est absent, quelles pratiques ne laissent pas de trace ? Alain Desrosières (*La Politique des grands nombres*, 1993) rappelle que les statistiques sont elles aussi des **constructions** avec leurs catégories propres, qui changent au fil du temps.

## Quelques exemples de travaux
- **Thomas et Znaniecki** exploitent des lettres d’immigrés polonais (*Le Paysan polonais*, 1918-1920).
- **Michel Foucault** publie *Moi, Pierre Rivière…* (1973), dossier d’un parricide du XIXe siècle.
- La **prosopographie** étudie collectivement des biographies d’un groupe (élites, élus), à partir de sources dispersées.

## Analyser un corpus
- **Constituer** le corpus : critères de sélection explicites, période, sources.
- **Coder** (analyse thématique) ou mesurer (analyse **lexicale** et statistique) ; l’**analyse de contenu** peut être qualitative ou quantitative.
- **Contextualiser** chaque document avant de l’interpréter ; **croiser** avec d’autres sources.

!> L’erreur classique : lire un document comme un témoin neutre. Un document est un acte produit par quelqu’un, pour quelqu’un, dans un contexte.

## Cas pratique
*Exemple fictif.* Une lettre de 1936 d’un directeur d’usine à la préfecture affirme que « les ouvriers sont paisibles et satisfaits » malgré une grève.

*Analyse.* Critique externe : date et signature authentifiées, papier à en-tête de l’usine. Critique interne : l’auteur est partie prenante ; le destinataire est une autorité de maintien de l’ordre ; l’intention est de minimiser le conflit ; la fiabilité sur l’état d’esprit des ouvriers est faible, mais la lettre éclaire la **représentation** que la direction veut donner. Il faut la croiser avec la presse, les tracts syndicaux et les procès-verbaux.

*Conclusion.* Le document informe moins sur les faits que sur la position de celui qui l’a écrit : c’est un indice à replacer dans un faisceau.`,
          },
          questions: [
            ['Qu’est-ce qu’une source primaire ?', ['Un document produit à l’époque étudiée', 'Un manuel universitaire récent', 'Un résumé de thèse', 'Une encyclopédie en ligne'], 0, 'Une source secondaire est un travail postérieur qui analyse les sources primaires.'],
            ['Quelle est la première étape de la critique des sources ?', ['La critique externe : authenticité et provenance', 'La rédaction du plan', 'L’interprétation des intentions', 'La traduction en statistiques'], 0, 'On établit d’abord l’authenticité, la date et l’auteur du document.'],
            ['Que cherche la critique interne ?', ['À évaluer la valeur du contenu : qui écrit, pour qui, pourquoi', 'À vérifier le papier et l’encre', 'À calculer un échantillon', 'À dater le support'], 0, 'On interroge l’auteur, le destinataire et l’intention.'],
            ['Quel auteur a publié Apologie pour l’histoire, parue en 1949 ?', ['Marc Bloch', 'Fernand Braudel', 'Émile Durkheim', 'Max Weber'], 0, 'Bloch y défend une histoire fondée sur la critique des témoignages.'],
            ['Quel avantage ont les archives sur l’entretien ?', ['Elles sont indépendantes de l’effet d’enquête', 'Elles sont toujours objectives', 'Elles couvrent tous les groupes sociaux', 'Elles sont toujours en accès libre'], 0, 'Elles préexistent à la présence du chercheur.'],
            ['Que désigne le biais de conservation ?', ['Les archives gardent surtout ce que des institutions jugent digne d’être conservé', 'La dégradation physique du papier', 'L’erreur de recopiage', 'Le refus de consulter des archives'], 0, 'Les dominants et les institutions sont surreprésentés.'],
            ['Quelle œuvre de 1973 publie un dossier sur un parricide du XIXe siècle ?', ['Moi, Pierre Rivière…', 'Surveiller et punir', 'Asiles', 'L’Homme pluriel'], 0, 'Michel Foucault et son équipe y éditent le dossier de Pierre Rivière.'],
            ['Que fait la prosopographie ?', ['Étudie collectivement les biographies d’un groupe', 'Compare des textes de lois', 'Décrit la structure d’un tableau', 'Mesure des pratiques en laboratoire'], 0, 'Elle sert souvent à étudier des élites ou des élus.'],
            ['Quels textes législatifs encadrent la communication des archives publiques en France ?', ['Le Code du patrimoine', 'Le Code de la route', 'Le Code civil seul', 'Le Code du travail'], 0, 'Il fixe les règles de communicabilité et les délais.'],
            ['Un document d’archive est une source neutre qui livre directement les faits.', ['Vrai', 'Faux'], 1, 'C’est un acte produit par quelqu’un, pour quelqu’un, dans un contexte : il faut le questionner.'],
            ['Quel auteur montre que les statistiques sont aussi des constructions (La Politique des grands nombres, 1993) ?', ['Alain Desrosières', 'Pierre Bourdieu', 'Howard Becker', 'Raymond Boudon'], 0, 'Desrosières étudie l’histoire des catégories statistiques.'],
            ['Une lettre d’un employeur à la préfecture minimise une grève. Comment bien l’exploiter ?', ['La croiser avec d’autres sources et l’analyser comme une représentation', 'La tenir pour exacte', 'L’écarter comme inutile', 'La traduire en pourcentages'], 0, 'Elle informe sur la position de son auteur et doit être confrontée à d’autres sources.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Rédiger un mémoire de recherche',
          axe: 'Enquête de terrain — 3e année',
          lecon: {
            titre: 'De la question à l’écriture : problématique, hypothèses, plan, preuves',
            cours: `Le **mémoire de recherche** est un travail personnel, mené sous la direction d’un enseignant, qui montre qu’on sait **poser une question**, **construire une enquête** et **argumenter à partir de données**. Ses attentes varient selon l’établissement (longueur, calendrier, soutenance), mais la logique est commune.

## Du sujet à la question
Un **sujet** est un thème (« les étudiants et le travail salarié ») ; une **question de recherche** est une interrogation précise à laquelle on peut répondre par une enquête (« dans quelle mesure l’exercice d’un emploi pendant les études varie-t-il selon l’origine sociale et quelles en sont les conséquences sur la réussite ? »). Une bonne question est **précise**, **réalisable**, **non triviale** et **sociologique** (elle porte sur des relations sociales, pas sur des cas isolés).

## La problématique et les hypothèses
La **problématique** articule la question, le cadre théorique et le terrain. Les **hypothèses** sont des réponses provisoires, testables : « les étudiants issus de milieux populaires travaillent davantage par nécessité, ce qui accroît le risque d’échec ». Chaque hypothèse doit pouvoir être confrontée à des **données** et éventuellement **réfutée**.

## L’état de l’art
Il recense les travaux antérieurs pour **situer** la question, éviter de réinventer ce qui est connu et **justifier** l’apport. On y distingue les travaux fondateurs, les débats et les angles morts.

## Le dispositif d’enquête
| Choix | À justifier |
|---|---|
| Méthode (entretiens, observation, questionnaire, archives) | Adaptée à la question |
| Terrain et population | Critères de sélection, accès |
| Corpus | Nombre, diversité, saturation |
| Limites | Biais, position de l’enquêteur |

## La structure
1. **Introduction** : accroche, contexte, état de l’art, question, hypothèses, méthode, annonce du plan.
2. **Parties** (en général deux ou trois) : chacune défend une idée, avec des sous-parties qui articulent **argument, preuve et analyse**.
3. **Conclusion** : réponse à la question, apports, limites, prolongements.
4. **Bibliographie** et **annexes** (grille d’entretien, tableaux, extraits).

Un bon plan **progresse** : il ne juxtapose pas des thèmes. Chaque partie répond à une partie de la question.

## Argumenter avec des preuves
Une phrase d’analyse suit le schéma **affirmation, preuve, interprétation**. Un extrait d’entretien n’est pas une preuve en soi : on le **présente**, le **cite** (en indiquant les caractéristiques de la personne, de façon anonyme), puis on l’**analyse**. Les citations d’auteurs sont **référencées** ; copier sans source est un **plagiat**.

## Organisation du travail
- établir un **rétroplanning** (terrain, retranscription, analyse, rédaction, relectures) ;
- tenir régulièrement un **journal de recherche** ;
- **écrire tôt** (notes, plan provisoire) plutôt que d’attendre la fin du terrain ;
- relire à voix haute, faire relire, soigner la **langue**.

!> L’erreur classique : un mémoire qui accumule des descriptions sans question directrice. Sans problématique, il n’y a pas d’argument, seulement un catalogue.

## Cas pratique
*Exemple fictif.* Sujet : « les étudiants et le travail salarié ». Un étudiant propose : « Comment les jeunes travaillent-ils pendant leurs études ? »

*Analyse.* Trop descriptif et trop large. Reformulation : « Comment l’emploi salarié pendant les études contribue-t-il à reproduire les inégalités scolaires selon l’origine sociale ? » Hypothèse : les étudiants de milieu populaire exercent plus souvent des emplois peu compatibles avec les études. Dispositif : 20 entretiens (dix étudiants de milieux populaires, dix de milieux favorisés) plus des données d’enquêtes statistiques ; plan en trois temps (types d’emploi, effets sur le temps d’étude, représentations).

*Conclusion.* La question devient réalisable, discutable et appelle un plan qui progresse.`,
          },
          questions: [
            ['Quelle différence entre un sujet et une question de recherche ?', ['Le sujet est un thème ; la question est une interrogation précise à laquelle l’enquête répond', 'Aucune', 'Le sujet est plus précis que la question', 'La question est un titre de chapitre'], 0, 'La question oriente tout le travail : méthode, plan et conclusion.'],
            ['Que doit être une hypothèse de recherche ?', ['Une réponse provisoire, testable et réfutable', 'Un fait déjà démontré', 'Une opinion personnelle', 'Une définition'], 0, 'Elle est confrontée aux données et peut être invalidée.'],
            ['À quoi sert l’état de l’art ?', ['À situer la question par rapport aux travaux existants', 'À allonger la bibliographie', 'À résumer le terrain', 'À remplacer la problématique'], 0, 'Il justifie l’apport du travail et met en évidence les débats.'],
            ['Que contient l’introduction d’un mémoire ?', ['Contexte, question, hypothèses, méthode et annonce du plan', 'Seulement les remerciements', 'Les entretiens retranscrits', 'Uniquement la conclusion'], 0, 'Elle expose la démarche avant la démonstration.'],
            ['Où place-t-on généralement la grille d’entretien et les retranscriptions ?', ['En annexes', 'Dans le titre', 'Dans l’introduction', 'Dans la bibliographie'], 0, 'Les annexes permettent de vérifier la démarche sans alourdir le corps du texte.'],
            ['Quel schéma suit une phrase d’analyse solide ?', ['Affirmation, preuve, interprétation', 'Description, description, description', 'Opinion, anecdote, conclusion', 'Citation seule'], 0, 'Un extrait doit être analysé et non simplement posé.'],
            ['Comment présenter un extrait d’entretien ?', ['Le citer de façon anonyme avec les caractéristiques de la personne, puis l’analyser', 'Le coller sans commentaire', 'Le paraphraser sans source', 'Le remplacer par une moyenne'], 0, 'On précise qui parle (anonymement) et ce que l’extrait montre.'],
            ['Reprendre des phrases d’un auteur sans guillemets ni source est…', ['Un plagiat', 'Une reformulation autorisée', 'Une bonne pratique', 'Une hypothèse'], 0, 'Toute reprise doit être citée et référencée.'],
            ['Pourquoi établir un rétroplanning ?', ['Pour répartir terrain, retranscription, analyse et rédaction avant la date de remise', 'Pour remplacer le directeur de mémoire', 'Pour éviter les entretiens', 'Pour dispenser de la bibliographie'], 0, 'Le terrain et l’analyse prennent presque toujours plus de temps que prévu.'],
            ['Un bon plan juxtapose simplement des thèmes sans progression.', ['Vrai', 'Faux'], 1, 'Un bon plan progresse : chaque partie répond à une part de la question.'],
            ['Laquelle de ces questions est la plus adaptée à un mémoire ?', ['Comment l’emploi pendant les études contribue-t-il à reproduire les inégalités scolaires ?', 'Que pensent les étudiants ?', 'Les jeunes sont-ils mieux que les anciens ?', 'Tous les étudiants travaillent-ils ?'], 0, 'Elle est précise, réalisable et sociologique, contrairement aux formulations vagues.'],
            ['Un mémoire qui décrit des pratiques sans question directrice a surtout besoin de…', ['Une problématique', 'Plus de pages', 'Plus de photographies', 'Plus de citations'], 0, 'Sans problématique, il n’y a pas d’argument, seulement un catalogue de descriptions.'],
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
