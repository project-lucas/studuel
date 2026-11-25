// ANTHROPOLOGIE — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-anthropologie`, classe « L1 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-anthropologie',
  nom: 'Anthropologie',

  titreMigration: 'ANTHROPOLOGIE L1 SOCIO — DISCIPLINE, CULTURE ET ETHNOCENTRISME, LE DON DE MAUSS (3 chapitres)',

  motif: `Contenu de la matière socio-anthropologie de la licence de sociologie,
première année (classe « L1 socio »).

Trois chapitres : qu’est-ce que l’anthropologie ? ; la culture et l’ethnocentrisme ; le don
selon Mauss. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Qu’est-ce que l’anthropologie ?',
          axe: 'Anthropologie — 1re année',
          lecon: {
            titre: 'Étudier l’humain dans sa diversité : terrain, comparaison, théories',
            cours: `L’**anthropologie** est la science de l’être humain, étudié dans la diversité de ses sociétés et de ses cultures, mais aussi dans l’unité de l’espèce. Le mot vient du grec *anthropos* (l’homme) et *logos* (le discours).

## Les branches de la discipline
Dans la tradition américaine, fondée par Franz Boas, l’anthropologie comprend quatre domaines : l’**anthropologie biologique** (évolution, variation des populations humaines), l’**archéologie**, la **linguistique** et l’**anthropologie sociale et culturelle**. En France, on parle plus souvent d’**ethnologie** ou d’**anthropologie sociale et culturelle** pour désigner l’étude des sociétés et des cultures.

## Ethnographie, ethnologie, anthropologie
Claude Lévi-Strauss distingue trois moments d’un même travail :
| Moment | Tâche |
| **Ethnographie** | Observer et décrire une société sur le terrain |
| **Ethnologie** | Comparer plusieurs sociétés, première synthèse |
| **Anthropologie** | Dégager des propriétés générales de l’humain |

## La méthode : le terrain
L’anthropologie moderne repose sur l’**enquête de terrain** prolongée. **Bronislaw Malinowski** (*Les Argonautes du Pacifique occidental*, 1922) fixe le modèle : séjour d’une ou plusieurs années, apprentissage de la langue locale, observation participante, journal de terrain. L’anthropologue cherche à comprendre le **point de vue de l’intérieur** (dit **émique**) tout en gardant un regard analytique (dit **étique**) pour comparer.

## Les grands courants
| Courant | Idée centrale | Auteurs |
| **Évolutionnisme** (XIXe siècle) | Les sociétés passent par des stades successifs | Tylor, Morgan |
| **Diffusionnisme** | Les traits culturels se répandent par contacts | Ratzel, Graebner |
| **Culturalisme** | Chaque culture est un ensemble cohérent | Boas, Benedict, Mead |
| **Fonctionnalisme** | Chaque institution remplit une fonction | Malinowski, Radcliffe-Brown |
| **Structuralisme** | Les sociétés reposent sur des structures inconscientes | Lévi-Strauss |

Edward Tylor (*La Civilisation primitive*, 1871) et Lewis Morgan (*Ancient Society*, 1877) incarnent l’évolutionnisme, aujourd’hui largement critiqué pour sa hiérarchie entre « sauvages », « barbares » et « civilisés ».

## Une discipline qui se transforme
- **En France** : Marcel Mauss est l’un des fondateurs de l’ethnologie française ; l’**Institut d’ethnologie** de l’université de Paris est créé en 1925 par Mauss, Lucien Lévy-Bruhl et Paul Rivet. La mission **Dakar-Djibouti** (1931-1933), dirigée par Marcel Griaule, rapporte des milliers d’objets pour les musées. Le **musée de l’Homme** ouvre en 1938.
- **Lévi-Strauss** publie *Tristes Tropiques* (1955), récit mêlant voyage, réflexion et critique de la civilisation occidentale.
- Depuis les décolonisations, la discipline s’interroge sur son lien avec la **colonisation** et sur sa **réflexivité** : qui parle, pour qui ?
- Elle étudie aussi « chez nous » : l’anthropologie du **proche** et du **contemporain** (entreprise, hôpital, ville), avec par exemple Marc Augé.

## Anthropologie et sociologie
Les frontières sont poreuses : l’anthropologie privilégie l’observation prolongée de petits groupes et la comparaison culturelle ; la sociologie recourt davantage aux enquêtes par questionnaire et aux statistiques. Les deux disciplines partagent des auteurs (Durkheim, Mauss) et des méthodes (entretien, observation).

> L’anthropologie se définit par une posture : s’étonner de ce qui paraît évident, comparer, comprendre de l’intérieur.

!> L’erreur classique : croire que l’anthropologie étudie uniquement des sociétés « lointaines » ou « primitives ». Elle s’applique à toutes les sociétés, y compris la nôtre.

## Cas pratique
*Exemple fictif.* Une chercheuse passe dix-huit mois dans un village de pêcheurs, apprend la langue, partage la vie quotidienne et tient un carnet. Puis elle compare ses observations avec celles d’autres villages côtiers.

*Analyse.* La première phase (séjour, observation participante, carnet) relève de l’**ethnographie**. La comparaison avec d’autres villages relève de l’**ethnologie**. Si elle en tire des conclusions générales sur les formes d’organisation du travail maritime dans l’espèce humaine, on entre dans l’**anthropologie** au sens de Lévi-Strauss.

*Conclusion.* Le travail va de la description à la comparaison, puis à la généralisation, en gardant la méthode du terrain comme fondement.`,
          },
          questions: [
            ['Que signifie le mot anthropologie ?', ['La science de l’être humain', 'La science des plantes', 'L’étude des étoiles', 'L’étude des lois'], 0, 'Du grec anthropos, l’homme.'],
            ['Quel auteur fixe le modèle de l’enquête de terrain avec Les Argonautes du Pacifique occidental ?', ['Bronislaw Malinowski', 'Claude Lévi-Strauss', 'Edward Tylor', 'Émile Durkheim'], 0, 'Son séjour aux îles Trobriand fait référence.'],
            ['Quel moment de la démarche consiste à décrire une société sur le terrain ?', ['L’ethnographie', 'L’ethnologie', 'L’anthropologie générale', 'La statistique'], 0, 'L’ethnographie est le travail de description sur le terrain.'],
            ['Quel moment consiste à comparer plusieurs sociétés ?', ['L’ethnologie', 'L’ethnographie', 'La philologie', 'La démographie'], 0, 'L’ethnologie compare des descriptions ethnographiques.'],
            ['Quel courant du XIXe siècle classe les sociétés en stades successifs ?', ['L’évolutionnisme', 'Le fonctionnalisme', 'Le structuralisme', 'Le culturalisme'], 0, 'Tylor et Morgan y sont associés.'],
            ['Quel courant explique les institutions par leur fonction dans la société ?', ['Le fonctionnalisme', 'Le diffusionnisme', 'L’évolutionnisme', 'Le structuralisme'], 0, 'Malinowski et Radcliffe-Brown en sont des figures.'],
            ['Quel courant cherche des structures inconscientes communes aux sociétés ?', ['Le structuralisme', 'Le fonctionnalisme', 'Le diffusionnisme', 'L’évolutionnisme'], 0, 'C’est la ligne de Lévi-Strauss.'],
            ['Qui publie Tristes Tropiques en 1955 ?', ['Claude Lévi-Strauss', 'Marcel Mauss', 'Marcel Griaule', 'Marc Augé'], 0, 'Lévi-Strauss y mêle récit de voyage et réflexion.'],
            ['Quelle mission dirigée par Marcel Griaule a lieu de 1931 à 1933 ?', ['Dakar-Djibouti', 'Alger-Tunis', 'Paris-Dakar', 'Rome-Naples'], 0, 'Elle traverse l’Afrique et rapporte des collections pour les musées.'],
            ['Que désigne le point de vue émique ?', ['Le point de vue de l’intérieur, celui des acteurs', 'Le point de vue d’un observateur extérieur', 'Un point de vue statistique', 'Un point de vue religieux'], 0, 'L’émique cherche à comprendre les catégories des acteurs eux-mêmes.'],
            ['L’anthropologie étudie uniquement des sociétés éloignées de la nôtre.', ['Vrai', 'Faux'], 1, 'Elle étudie toutes les sociétés, y compris les sociétés contemporaines proches.'],
            ['Une chercheuse décrit un marché de quartier en vivant plusieurs mois sur place. Elle pratique…', ['L’ethnographie', 'Le recensement', 'Le sondage', 'La régression'], 0, 'Elle observe et décrit sur le terrain.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La culture et l’ethnocentrisme',
          axe: 'Anthropologie — 1re année',
          lecon: {
            titre: 'Penser la diversité : relativisme culturel et regard sur l’autre',
            cours: `Le mot **culture** a un sens courant (les arts, les lettres) et un sens anthropologique, bien plus large. En anthropologie, la culture désigne l’ensemble des manières de penser, de sentir et d’agir **apprises et partagées** dans un groupe : langue, techniques, croyances, normes, goûts, règles de parenté.

## Une notion à définir
**Edward Tylor** (*La Civilisation primitive*, 1871) en donne une définition fameuse : un ensemble complexe incluant connaissances, croyances, art, morale, droit, coutumes et toutes autres aptitudes acquises par l’homme comme membre de la société. La culture s’oppose à la **nature** : elle est **apprise**, non héritée biologiquement. Elle est **transmise** de génération en génération, **partagée** et **symbolique** (elle donne du sens).

## Culture et nature
Les besoins biologiques (manger, dormir) sont universels, mais leurs formes sont culturelles : ce que l’on mange, quand, avec qui, avec quels outils. Même le corps est travaillé par la culture (Marcel Mauss, *Les techniques du corps*, 1934, montre que marcher, nager ou dormir s’apprennent différemment selon les sociétés).

## L’ethnocentrisme
L’**ethnocentrisme** (terme de William Graham Sumner, *Folkways*, 1906) consiste à juger les autres cultures à partir des normes de la sienne, et à considérer la sienne comme supérieure ou naturelle. Il prend plusieurs formes :
- le **jugement de valeur** (« leurs coutumes sont barbares ») ;
- l’**évolutionnisme** naïf (« ils sont en retard ») ;
- la **projection** (appliquer ses catégories sans vérifier qu’elles existent ailleurs).

Dans *Race et histoire* (1952), texte écrit pour l’UNESCO, **Claude Lévi-Strauss** montre que l’ethnocentrisme est une attitude très répandue : chaque société tend à rejeter hors de l’humanité les groupes qui s’éloignent de ses normes. Il refuse de classer les cultures sur une échelle unique : il y a des **cultures différentes**, non des cultures plus ou moins avancées.

## Le relativisme culturel
**Franz Boas**, puis ses élèves (**Ruth Benedict**, *Patterns of Culture*, 1934 ; **Margaret Mead**) défendent le **relativisme culturel** : chaque pratique doit être comprise dans son contexte culturel, selon la cohérence interne de la culture considérée. C’est une **règle de méthode** (suspendre son jugement pour comprendre), non une affirmation que « tout se vaut ».

Limites et débats : le relativisme est discuté lorsqu’il s’agit de **droits humains** (violences, discriminations). Comprendre une pratique n’oblige pas à la justifier. Des anthropologues distinguent donc **relativisme méthodologique** (utile pour comprendre) et **relativisme moral** (qui poserait que toutes les normes se valent).

## Contacts culturels
- **Acculturation** : transformations résultant du contact prolongé entre cultures (Redfield, Linton et Herskovits, 1936).
- **Diffusion** : un trait culturel se répand d’une société à une autre.
- **Syncrétisme** : fusion d’éléments de différentes cultures (en religion, par exemple).
- **Sous-cultures** : groupes aux pratiques propres au sein d’une société (jeunes, métiers, communautés).
Denys Cuche (*La notion de culture dans les sciences sociales*, 1996) rappelle que les cultures ne sont pas des blocs figés : elles évoluent par contacts et réinterprétations.

> Comprendre une autre culture suppose de suspendre son jugement pour en saisir la cohérence, sans renoncer ensuite à une réflexion éthique.

!> L’erreur classique : confondre relativisme culturel (méthode pour comprendre) et relativisme moral (tout se vaut). Le premier est une démarche ; le second est une position éthique discutable.

## Cas pratique
*Exemple fictif.* Un voyageur écrit dans son carnet : « Dans ce village, on mange des insectes grillés : c’est répugnant, ces gens n’ont pas évolué. »

*Analyse.* Le jugement (« répugnant ») et l’idée de retard (« n’ont pas évolué ») sont de l’**ethnocentrisme**. Du point de vue culturel, les insectes sont une ressource alimentaire appréciée. Chaque culture trie ce qui est comestible : en France, la viande de cheval ou de grenouille est mangée, d’autres sociétés s’en détournent.

*Conclusion.* L’anthropologue décrit d’abord ce que fait le groupe, ce que cela signifie pour lui, avant toute comparaison.`,
          },
          questions: [
            ['Comment l’anthropologie définit-elle la culture ?', ['Un ensemble de manières de penser, sentir et agir apprises et partagées', 'Seulement les beaux-arts', 'L’héritage génétique', 'Le niveau de diplôme'], 0, 'Elle désigne tout ce qui est appris et partagé dans un groupe.'],
            ['Quel auteur donne en 1871 une définition célèbre de la culture ?', ['Edward Tylor', 'Franz Boas', 'Marcel Mauss', 'Claude Lévi-Strauss'], 0, 'Dans La Civilisation primitive.'],
            ['Qu’est-ce que l’ethnocentrisme ?', ['Juger les autres cultures à partir des normes de la sienne', 'Étudier les cultures sans les juger', 'Refuser de voyager', 'Parler plusieurs langues'], 0, 'On prend sa propre culture comme étalon.'],
            ['Qui a forgé le terme ethnocentrisme ?', ['William Graham Sumner', 'Claude Lévi-Strauss', 'Marcel Mauss', 'Franz Boas'], 0, 'Il l’emploie dans Folkways (1906).'],
            ['Quel texte de 1952 écrit pour l’UNESCO critique la hiérarchie des cultures ?', ['Race et histoire', 'Tristes Tropiques', 'Les Argonautes du Pacifique occidental', 'Essai sur le don'], 0, 'Lévi-Strauss y soutient qu’il y a des cultures différentes, non supérieures.'],
            ['Que signifie le relativisme culturel comme méthode ?', ['Comprendre une pratique dans son contexte culturel avant de la juger', 'Accepter n’importe quelle pratique', 'Supprimer toute règle', 'Refuser la comparaison'], 0, 'C’est une règle de méthode.'],
            ['Quelle anthropologue a écrit Patterns of Culture (1934) ?', ['Ruth Benedict', 'Margaret Mead', 'Françoise Héritier', 'Simone de Beauvoir'], 0, 'Benedict y décrit des configurations culturelles cohérentes.'],
            ['Que désigne l’acculturation ?', ['Les transformations dues au contact prolongé entre cultures', 'La perte de la langue', 'Un cours de culture générale', 'L’abandon des diplômes'], 0, 'Redfield, Linton et Herskovits la définissent en 1936.'],
            ['Quel ouvrage de Mauss (1934) montre que marcher ou nager s’apprennent selon les sociétés ?', ['Les techniques du corps', 'Le Suicide', 'Les Héritiers', 'Le Don'], 0, 'Mauss montre le caractère culturel des gestes les plus courants.'],
            ['Un voyageur qualifie une cuisine étrangère de « primitive ». Il fait preuve…', ['D’ethnocentrisme', 'De relativisme culturel', 'D’observation participante', 'D’empirisme'], 0, 'Il juge selon ses propres normes.'],
            ['Relativisme culturel et relativisme moral désignent la même chose.', ['Vrai', 'Faux'], 1, 'Le premier est une méthode ; le second affirme que toutes les normes se valent, ce qui est discuté.'],
            ['Quel terme désigne la fusion d’éléments issus de cultures différentes, par exemple en religion ?', ['Le syncrétisme', 'L’ethnocentrisme', 'L’anomie', 'La stratification'], 0, 'Le syncrétisme mêle des éléments de provenances variées.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le don : Mauss',
          axe: 'Anthropologie — 1re année',
          lecon: {
            titre: 'Donner, recevoir, rendre : l’Essai sur le don',
            cours: `**Marcel Mauss** (1872-1950), neveu et collaborateur de Durkheim, publie en 1923-1924 dans *L’Année sociologique* l’**Essai sur le don. Forme et raison de l’échange dans les sociétés archaïques**. Ce texte est une référence de l’anthropologie et de la sociologie.

## La question de Mauss
Dans les sociétés étudiées, les échanges ne se réduisent pas à un marché de biens contre argent. Ils prennent la forme de **dons** apparemment libres et désintéressés, qui sont en réalité **obligatoires** et créent des liens. Quelle est la règle qui oblige à rendre un cadeau reçu ?

## Les trois obligations
Mauss dégage une triple obligation :
| Obligation | Sens |
| **Donner** | Refuser de donner, c’est refuser le lien ou la guerre |
| **Recevoir** | Refuser un don est une offense |
| **Rendre** | Le don appelle un contre-don, à un moment et sous une forme appropriés |

Le don n’est donc ni gratuit ni purement intéressé : il tient ensemble **liberté** et **obligation**, intérêt et désintéressement.

## Le fait social total
Mauss parle de **fait social total** : un phénomène qui met en jeu toutes les dimensions de la vie sociale à la fois, **économique**, **religieuse**, **juridique**, **morale**, **esthétique**. Le don en est l’exemple.

## Les exemples du texte
- Le **kula** (îles Trobriand, décrit par Malinowski) : circulation de colliers de coquillages (*soulava*) dans un sens et de bracelets (*mwali*) dans l’autre, entre partenaires de différentes îles. Ces objets ne sont pas gardés : leur valeur vient de leur circulation.
- Le **potlatch** (société kwakiutl de la côte nord-ouest de l’Amérique du Nord, étudiée par Franz Boas) : cérémonies où un chef donne ou détruit des biens en grande quantité pour affirmer son rang et obliger les rivaux à répondre.
- Le **hau** (chez les Maoris, d’après un informateur cité par Elsdon Best) : esprit de la chose donnée, qui pousse à rendre. Mauss l’interprète comme la force qui oblige le receveur.

## Discussions et critiques
- **Claude Lévi-Strauss** (*Introduction à l’œuvre de Marcel Mauss*, 1950) reproche à Mauss d’avoir pris pour une explication ce qui n’est qu’une **théorie indigène** : il faut chercher la règle d’**échange** elle-même, c’est-à-dire la structure de réciprocité, et non l’esprit de la chose.
- **Maurice Godelier** (*L’énigme du don*, 1996) étudie la part de ce qu’on **garde** : certains objets sacrés ne sont pas donnés et fondent l’identité du groupe.
- **Marshall Sahlins** (*Âge de pierre, âge d’abondance*, 1972) distingue trois formes de réciprocité : généralisée (aide sans compte), équilibrée (échange à valeur équivalente) et négative (vol, tentative de tirer profit de l’autre).
- Le courant du **MAUSS** (Mouvement anti-utilitariste en sciences sociales, fondé en 1981 autour d’Alain Caillé) reprend l’idée du don pour critiquer l’utilitarisme.

## Le don aujourd’hui
Les cadeaux d’anniversaire, les invitations à dîner, le **don du sang** (anonyme, sans contre-don direct), les héritages ou l’aide aux proches relèvent de logiques de don. Les cadeaux créent des attentes : offrir, c’est s’engager à recevoir en retour, et un cadeau trop cher ou trop chiche peut gêner.

> Le don est un échange : il crée des obligations réciproques et fait tenir le lien social.

!> L’erreur classique : croire que le don de Mauss est un « cadeau gratuit ». Il est libre en apparence, mais obligatoire dans ses effets.

## Cas pratique
*Exemple fictif.* Une voisine apporte un gâteau à une famille qui vient d’emménager. Quelques semaines plus tard, la famille l’invite à un dîner. La voisine répond en offrant des fleurs.

*Analyse.* Le gâteau est un **don** ; l’invitation, un **contre-don** différé ; les fleurs prolongent le cycle. Le délai est une part de la règle : rendre immédiatement et à l’identique serait perçu comme un refus du lien. Le cycle crée un réseau d’obligations réciproques entre voisins.

*Conclusion.* Les trois obligations de Mauss (donner, recevoir, rendre) se retrouvent dans les échanges quotidiens.`,
          },
          questions: [
            ['Quel texte de Mauss paraît en 1923-1924 ?', ['Essai sur le don', 'Les Règles de la méthode sociologique', 'Race et histoire', 'La Distinction'], 0, 'Il est publié dans L’Année sociologique.'],
            ['Quelles sont les trois obligations du don selon Mauss ?', ['Donner, recevoir, rendre', 'Prendre, garder, vendre', 'Prier, partir, revenir', 'Compter, peser, payer'], 0, 'Elles forment le cycle du don.'],
            ['Que signifie « fait social total » ?', ['Un phénomène qui engage toutes les dimensions de la vie sociale', 'Un fait qui concerne tout le monde sans exception', 'Un fait totalement faux', 'Un fait économique seulement'], 0, 'Il est à la fois économique, religieux, juridique, moral, esthétique.'],
            ['Quel échange des îles Trobriand circule colliers et bracelets ?', ['Le kula', 'Le potlatch', 'Le hau', 'Le tabou'], 0, 'Étudié par Malinowski.'],
            ['Quelle cérémonie des Kwakiutl implique dons et destructions de biens ?', ['Le potlatch', 'Le kula', 'Le mana', 'Le totem'], 0, 'Un chef affirme son rang en donnant ou détruisant des richesses.'],
            ['Que désigne le hau ?', ['L’esprit de la chose donnée qui pousse à rendre', 'Un instrument de musique', 'Un chef de village', 'Une monnaie'], 0, 'Mauss le tire d’un témoignage maori recueilli par Elsdon Best.'],
            ['Qui critique Mauss en parlant de théorie indigène dans son Introduction de 1950 ?', ['Claude Lévi-Strauss', 'Émile Durkheim', 'Max Weber', 'Pierre Bourdieu'], 0, 'Lévi-Strauss cherche la structure de réciprocité plutôt que l’esprit de la chose.'],
            ['Quel auteur a écrit L’énigme du don (1996) ?', ['Maurice Godelier', 'Marshall Sahlins', 'Alain Caillé', 'Marc Augé'], 0, 'Godelier y étudie ce que l’on donne et ce que l’on garde.'],
            ['Le don du sang anonyme est un exemple de don sans contre-don direct.', ['Vrai', 'Faux'], 0, 'Il illustre une forme de don généralisé.'],
            ['Une famille offre un cadeau et reçoit une invitation à dîner le mois suivant. Que montre cette séquence ?', ['Un cycle de don et de contre-don différé', 'Une vente', 'Une simple politesse sans enjeu', 'Un impôt'], 0, 'Le délai fait partie de la règle du contre-don.'],
            ['Pourquoi Mauss dit-il que le don n’est pas gratuit ?', ['Il oblige à rendre et crée un lien', 'Il coûte cher', 'Il est toujours imposé par la loi', 'Il ne concerne que les riches'], 0, 'Le don est libre en apparence mais obligatoire dans ses effets.'],
            ['Quelle institution Mauss a-t-il contribué à créer en 1925 ?', ['L’Institut d’ethnologie de Paris', 'Le musée du Louvre', 'L’INSEE', 'Le CNRS'], 0, 'Avec Lévy-Bruhl et Rivet.'],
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
