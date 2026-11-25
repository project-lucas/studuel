// ENQUÊTE DE TERRAIN — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-methodes-qualitatives`, classe « L1 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-methodes-qualitatives',
  nom: 'Enquête de terrain',

  titreMigration: 'ENQUÊTE DE TERRAIN L1 SOCIO — DÉMARCHE, OBSERVATION, JOURNAL DE TERRAIN (3 chapitres)',

  motif: `Contenu de la matière socio-methodes-qualitatives de la licence de sociologie,
première année (classe « L1 socio »).

Trois chapitres : la démarche d’enquête ; l’observation ; la prise de notes et le journal
de terrain. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La démarche d’enquête',
          axe: 'Enquête de terrain — 1re année',
          lecon: {
            titre: 'De la question de départ au terrain : rupture, construction, constat',
            cours: `Une **enquête sociologique** n’est pas un simple recueil d’informations : c’est une démarche organisée qui part d’une question, la transforme en problème de recherche, confronte des hypothèses à des données et en tire des conclusions argumentées.

## Rupture, construction, constat
Dans *Le Métier de sociologue* (1968), **Pierre Bourdieu**, **Jean-Claude Chamboredon** et **Jean-Claude Passeron** résument la démarche en trois actes, inspirés de **Gaston Bachelard** :
- la **rupture** avec les prénotions et le sens commun ;
- la **construction** de l’objet : concepts, problématique, hypothèses ;
- le **constat** : la confrontation avec les faits, par l’observation, l’entretien, la statistique.

On ne passe pas de l’un à l’autre une seule fois : les va-et-vient entre théorie et terrain sont constants.

## Les étapes d’une recherche
Raymond Quivy et Luc Van Campenhoudt (*Manuel de recherche en sciences sociales*, 1988) proposent sept étapes, que l’on peut résumer ainsi :
| Étape | Contenu |
| Question de départ | Une question claire, réaliste et pertinente |
| Exploration | Lectures, entretiens exploratoires |
| Problématique | Cadre théorique dans lequel la question est posée |
| Construction du modèle d’analyse | Concepts, hypothèses, indicateurs |
| Observation | Recueil des données |
| Analyse des informations | Confrontation des données aux hypothèses |
| Conclusions | Résultats, limites, ouvertures |

## La question de départ
Une bonne question de départ est **claire** (non ambiguë), **réalisable** (on a le temps et l’accès), **pertinente** (elle porte sur un phénomène social). Exemple : « Comment les étudiants de première année s’organisent-ils pour concilier études et emploi ? » est plus précise que « Les jeunes et le travail ».

## Hypothèses et concepts
Une **hypothèse** est une réponse provisoire à la question, formulée de façon à pouvoir être testée. Un **concept** est une idée abstraite qui permet d’organiser l’observation (par exemple « capital culturel »). Un **indicateur** traduit un concept en éléments observables (le niveau de diplôme des parents pour estimer le capital culturel).

## Induction et déduction
- **Démarche déductive** : on part d’une théorie, on en tire des hypothèses, on les teste.
- **Démarche inductive** : on part de l’observation et on construit progressivement des concepts.
La plupart des recherches combinent les deux.

## Le terrain
Le **terrain** est le lieu et le groupe étudiés. Il suppose de négocier un **accès**, de se présenter, de gagner la confiance. Stéphane Beaud et Florence Weber, dans le *Guide de l’enquête de terrain* (1997), insistent sur le fait que l’enquêteur est lui-même un acteur sur le terrain, dont la présence modifie la situation.

## Éthique de l’enquête
L’enquêteur doit informer les personnes de l’enquête, recueillir leur **consentement**, garantir l’**anonymat** lorsque c’est nécessaire (prénoms et lieux changés), protéger les données et ne pas nuire aux enquêtés.

## Quanti ou quali ?
Les méthodes **quantitatives** mesurent et comparent à grande échelle ; les méthodes **qualitatives** (entretien, observation, archives) décrivent en profondeur des pratiques et des significations. Elles se complètent.

> Une enquête commence par une question précise, que l’on construit contre les évidences avant de la confronter au réel.

!> L’erreur classique : choisir un sujet trop vaste (« la jeunesse ») sans en faire une question. Un sujet n’est pas une problématique.

## Cas pratique
*Exemple fictif.* Un étudiant veut travailler sur « les étudiants et les réseaux sociaux ».

*Analyse.* Le sujet est vaste. On le transforme en question de départ : « Comment les étudiants de licence utilisent-ils les réseaux sociaux pour organiser leurs révisions en groupe ? » On précise le champ (étudiants de licence), la pratique (révisions) et on propose une hypothèse (les réseaux servent surtout aux échanges entre étudiants qui se connaissent déjà). L’indicateur : fréquence et contenu des échanges.

*Conclusion.* Le passage du sujet à la question, puis à l’hypothèse, rend l’enquête réalisable et testable.`,
          },
          questions: [
            ['Quels sont les trois actes de la démarche selon Le Métier de sociologue ?', ['Rupture, construction, constat', 'Observation, déduction, opinion', 'Hypothèse, sondage, conclusion', 'Lecture, copie, résumé'], 0, 'Bourdieu, Chamboredon et Passeron reprennent cette trilogie, inspirée de Bachelard.'],
            ['Que signifie la rupture ?', ['Se détacher des prénotions et du sens commun', 'Rompre avec ses enquêtés', 'Abandonner l’enquête', 'Changer de sujet'], 0, 'La rupture écarte les évidences non vérifiées.'],
            ['En quelle année paraît Le Métier de sociologue ?', ['1968', '1895', '1988', '1997'], 0, 'L’ouvrage est publié en 1968.'],
            ['Quelle est la première étape proposée par Quivy et Van Campenhoudt ?', ['La question de départ', 'Les conclusions', 'L’analyse des informations', 'L’observation'], 0, 'On commence par poser une question de départ claire.'],
            ['Quelle qualité n’est pas attendue d’une bonne question de départ ?', ['Qu’elle soit impossible à vérifier', 'Qu’elle soit claire', 'Qu’elle soit réaliste', 'Qu’elle soit pertinente'], 0, 'Une question doit permettre d’être traitée, donc réaliste et vérifiable.'],
            ['Qu’est-ce qu’une hypothèse ?', ['Une réponse provisoire à tester', 'Un résultat définitif', 'Une opinion personnelle', 'Une citation'], 0, 'Elle doit pouvoir être confrontée aux faits.'],
            ['Que fait un indicateur ?', ['Il traduit un concept en éléments observables', 'Il remplace l’hypothèse', 'Il prouve la théorie', 'Il désigne le terrain'], 0, 'Le diplôme des parents peut indiquer, par exemple, le capital culturel.'],
            ['Dans une démarche déductive, on part…', ['D’une théorie dont on tire des hypothèses', 'Seulement de l’observation', 'De l’opinion publique', 'Du hasard'], 0, 'On déduit des hypothèses d’un cadre théorique, puis on les teste.'],
            ['Quel ouvrage de 1997 est un guide de l’enquête de terrain ?', ['Le Guide de l’enquête de terrain de Beaud et Weber', 'Le Suicide de Durkheim', 'Les Argonautes du Pacifique occidental', 'Asiles de Goffman'], 0, 'Beaud et Weber donnent des conseils pratiques pour l’enquête.'],
            ['Quelle formulation est la mieux construite comme question de départ ?', ['Comment les étudiants de licence concilient-ils études et emploi salarié ?', 'Les jeunes', 'Le travail', 'Est-ce que la société change ?'], 0, 'Elle est claire, réalisable et délimitée.'],
            ['L’anonymat des enquêtés fait partie des règles éthiques de l’enquête.', ['Vrai', 'Faux'], 0, 'Il protège les personnes, avec leur consentement éclairé.'],
            ['Un étudiant écrit : « Mon sujet est la pauvreté. » Que lui manque-t-il avant de commencer l’enquête ?', ['Une question de départ précise et un champ délimité', 'Un ordinateur', 'Une conclusion', 'Un éditeur'], 0, 'Un sujet n’est pas une problématique : il faut le transformer en question.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’observation',
          axe: 'Enquête de terrain — 1re année',
          lecon: {
            titre: 'Observer et participer : de Malinowski à Goffman',
            cours: `L’**observation** consiste à étudier des comportements et des interactions tels qu’ils se déroulent, sans passer uniquement par ce que les gens déclarent. Elle permet de saisir ce que les personnes ne disent pas, parce que cela leur semble évident ou parce qu’elles n’en ont pas conscience.

## Observation directe et participante
- L’**observation directe** (ou non participante) : l’enquêteur observe sans prendre part à l’activité (par exemple dans une salle d’attente ou lors d’une réunion).
- L’**observation participante** : l’enquêteur partage la vie du groupe étudié, souvent sur une longue durée. Elle peut être **ouverte** (les enquêtés savent qu’il enquête) ou **couverte** (il cache son rôle, ce qui pose des problèmes éthiques).

## Des enquêtes fondatrices
| Auteur | Terrain | Ouvrage |
| **Bronislaw Malinowski** | Îles Trobriand (Mélanésie), séjour de 1915 à 1918 | Les Argonautes du Pacifique occidental (1922) |
| **William Foote Whyte** | Quartier italo-américain de Boston, de 1936 à 1940 environ | Street Corner Society (1943) |
| **Erving Goffman** | Hôpital psychiatrique Saint Elizabeths, Washington, 1955-1956 | Asiles (1961) |

Malinowski est le fondateur de l’**anthropologie de terrain** : il défend l’immersion longue et l’apprentissage de la langue locale. Whyte vit dans le quartier pendant plusieurs années, aidé de « **Doc** », son informateur-clé. Goffman étudie le fonctionnement d’une **institution totale** en travaillant comme assistant du directeur du service d’éducation physique.

## Les étapes de l’observation
1. **Choisir le terrain** et obtenir un accès (négociation avec les responsables ou un « sponsor »).
2. **Se présenter** : à quel titre ? Que dire de l’enquête ?
3. **Choisir une posture** : plus ou moins participante.
4. **Observer** : lieux, personnes, temps, interactions, objets.
5. **Noter** (voir chapitre suivant).
6. **Sortir du terrain** et analyser.

## Que regarder ?
Une grille d’observation peut guider le regard : **qui** (les acteurs), **où** (le lieu), **quand** (rythmes), **quoi** (activités), **comment** (échanges, gestes, règles implicites). On distingue le **comportement observé** de l’**interprétation** qu’on en fait.

## Les avantages
- accès à des pratiques réelles, pas seulement déclarées ;
- compréhension en profondeur d’un milieu ;
- repérage de règles implicites.

## Les limites et les biais
- **Réactivité** : la présence de l’observateur peut modifier le comportement des observés.
- **Sur-implication** : à force de partager la vie du groupe, l’enquêteur perd la distance critique (on parle de « going native »).
- **Subjectivité** : ce que l’on remarque dépend de son regard.
- **Généralisation limitée** : un terrain ne représente pas à lui seul toute la société.
- **Éthique** : informer, protéger, ne pas tromper.

Pour limiter ces risques, on pratique la **réflexivité** : l’enquêteur s’interroge sur sa propre place (âge, genre, origine) et sur l’effet de sa présence.

> Observer, c’est regarder avec méthode : noter ce que l’on voit, le distinguer de ce que l’on pense, et garder la distance nécessaire.

!> L’erreur classique : croire que l’observation est « neutre ». L’observateur choisit ce qu’il regarde et influence la situation qu’il étudie.

## Cas pratique
*Exemple fictif.* Une étudiante veut comprendre comment les clients d’une médiathèque utilisent les lieux. Elle s’installe pendant trois semaines à différents créneaux, après avoir demandé l’accord de la direction, et note l’occupation des espaces et les interactions avec le personnel.

*Analyse.* C’est une observation directe, ouverte, non participante : elle n’intervient pas dans les activités. Elle doit expliquer sa démarche si on l’interroge, anonymiser les personnes et varier les jours et heures pour éviter un biais.

*Conclusion.* Le choix de la posture, l’accord préalable et la variété des créneaux rendent l’observation plus fiable.`,
          },
          questions: [
            ['Quelle méthode partage la vie du groupe étudié ?', ['L’observation participante', 'Le questionnaire', 'Le sondage', 'Le recensement'], 0, 'L’enquêteur s’immerge dans le milieu étudié.'],
            ['Quel auteur publie Les Argonautes du Pacifique occidental en 1922 ?', ['Bronislaw Malinowski', 'William Foote Whyte', 'Erving Goffman', 'Claude Lévi-Strauss'], 0, 'L’ouvrage est fondé sur son séjour aux îles Trobriand.'],
            ['Quel ouvrage de 1943 décrit la vie d’un quartier italo-américain de Boston ?', ['Street Corner Society', 'Asiles', 'Le Suicide', 'Les Règles de la méthode sociologique'], 0, 'C’est l’enquête de William Foote Whyte.'],
            ['Quel auteur a étudié un hôpital psychiatrique pour écrire Asiles ?', ['Erving Goffman', 'William Foote Whyte', 'Émile Durkheim', 'Howard Becker'], 0, 'Goffman étudie Saint Elizabeths en 1955-1956.'],
            ['Qui est « Doc » dans Street Corner Society ?', ['L’informateur-clé de Whyte', 'Un médecin du quartier', 'Un éditeur', 'Le maire'], 0, 'Doc est un informateur qui introduit Whyte dans le quartier.'],
            ['Que signifie une observation couverte ?', ['L’enquêteur cache son rôle d’enquêteur', 'L’enquête se déroule sous la pluie', 'Les données sont secrètes', 'L’enquête est financée par l’État'], 0, 'Elle pose des problèmes éthiques liés à la tromperie.'],
            ['Quel biais désigne la modification des comportements du fait de la présence de l’observateur ?', ['La réactivité', 'La causalité', 'La saturation', 'La stratification'], 0, 'Les personnes observées peuvent agir différemment quand elles se savent observées.'],
            ['Quel danger menace une longue immersion ?', ['Perdre la distance critique', 'Ne plus parler la langue', 'Perdre son diplôme', 'Dépasser le budget statistique'], 0, 'À force de partager le point de vue du groupe, l’enquêteur peut perdre de la distance.'],
            ['Qu’est-ce que la réflexivité ?', ['S’interroger sur sa propre place et son effet sur le terrain', 'Reproduire les réponses', 'Refaire l’enquête', 'Compter les enquêtés'], 0, 'L’enquêteur analyse ce qui, en lui, influence son regard.'],
            ['Une étudiante s’installe dans un café et note qui parle à qui, sans intervenir. De quelle observation s’agit-il ?', ['Directe (non participante)', 'Participante ouverte', 'Participante couverte', 'Statistique'], 0, 'Elle n’intervient pas dans l’activité observée.'],
            ['L’observation permet d’accéder à des pratiques réelles et pas seulement déclarées.', ['Vrai', 'Faux'], 0, 'C’est un de ses principaux atouts.'],
            ['Pourquoi est-il utile de varier les jours et heures d’observation ?', ['Pour éviter qu’un moment particulier ne biaise l’image du lieu', 'Pour impressionner les enquêtés', 'Pour réduire le nombre de notes', 'Pour éviter de demander l’accord'], 0, 'Un lieu change selon les moments : un seul créneau donne une image partielle.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La prise de notes et le journal de terrain',
          axe: 'Enquête de terrain — 1re année',
          lecon: {
            titre: 'Noter, dater, distinguer : faire du terrain un matériau',
            cours: `Ce que l’observateur ne note pas est perdu : la mémoire déforme vite. Les **notes de terrain** transforment l’expérience vécue en **matériau** exploitable. C’est un travail discipliné, qui fait partie de la méthode.

## Les différentes notes
On distingue en général :
| Type | Contenu | Quand |
| **Notes brutes** | Mots-clés, phrases, croquis jetés sur le vif | Pendant l’observation |
| **Notes développées** | Récit détaillé, rédigé à partir des notes brutes | Le jour même, au plus vite |
| **Journal de terrain** | Carnet régulier qui rassemble notes, impressions, difficultés, réflexions | Tout au long de l’enquête |

Beaud et Weber (*Guide de l’enquête de terrain*, 1997) insistent sur la tenue d’un **journal de terrain** : il garde la trace de l’enquête, de ses tâtonnements et de ses erreurs.

## Que noter ?
- le **contexte** : date, heure, lieu, durée, personnes présentes ;
- les **descriptions** : ce qui est dit et fait, les lieux, les objets, les gestes ;
- les **paroles rapportées** : au plus près, entre guillemets quand elles sont exactes, en indiquant si elles sont reformulées ;
- les **impressions** et **émotions** de l’enquêteur ;
- les **idées d’interprétation** et les pistes pour la suite.

## Séparer les registres
Il est essentiel de **séparer** clairement :
1. la **description** (ce que j’ai vu et entendu) ;
2. l’**interprétation** (ce que je pense que cela signifie) ;
3. la **réflexion méthodologique** (comment ma présence a pu influencer, ce que je dois faire ensuite).
On marque la différence, par exemple avec des colonnes, des couleurs ou des parenthèses.

## Quelques règles pratiques
- noter **vite** et **tous les jours** ;
- **dater** et **localiser** chaque note ;
- écrire le plus possible **le jour même** : un jour de retard et de nombreux détails sont perdus ;
- préserver l’**anonymat** : prénoms modifiés dans les documents partagés ;
- **sauvegarder** les notes, les protéger (RGPD) ;
- ne pas prendre de notes de façon trop visible si cela perturbe la situation, mais être honnête sur ce que l’on fait.

## De la note au texte
Les notes sont ensuite **relues, codées** (on leur attribue des thèmes) et **comparées**. Les extraits les plus significatifs peuvent être cités dans le mémoire, avec indication de la date et de la situation. L’analyse progresse par allers-retours entre notes et hypothèses.

## Exemple fictif de page de journal
> Mardi 14 mars, 16 h 30-18 h, bibliothèque universitaire, salle de travail en groupe. Quatre étudiants, deux ordinateurs. [Description] L’un des étudiants, que j’appelle Karim, prend la parole à six reprises ; les autres l’interrompent peu. [Interprétation] Il semble tenir le rôle de coordinateur. [Réflexion] Ma présence près de la table a pu les rendre plus attentifs : à vérifier lors d’une prochaine séance.

!> L’erreur classique : écrire ses notes plusieurs jours après, de mémoire, en mêlant faits et jugements. On ne sait plus alors ce qui a été vu et ce qui a été reconstitué.

> Un bon journal de terrain permet de refaire le chemin de l’enquête : ce qu’on a vu, ce qu’on en a pensé, ce qu’on a décidé.

## Cas pratique
*Exemple fictif.* Un étudiant observe un conseil de quartier et écrit dans ses notes : « Les habitants sont mécontents de la mairie. »

*Analyse.* Cette phrase mêle une interprétation (« mécontents ») à une description non détaillée. Il vaut mieux noter : « Trois habitants demandent la parole pour critiquer le projet de parking ; l’un d’eux dit : “On ne nous a pas consultés.” (note reformulée à partir de ma mémoire) ; le ton monte, deux personnes quittent la salle. » Puis, à part, l’interprétation : « Il semble y avoir un sentiment de non-reconnaissance. »

*Conclusion.* Distinguer description et interprétation permet de revenir plus tard aux faits sans se laisser enfermer par une première impression.`,
          },
          questions: [
            ['Pourquoi faut-il écrire ses notes développées le jour même ?', ['Pour éviter de perdre des détails que la mémoire efface vite', 'Pour gagner du temps à la fin', 'Pour que l’enquêté les relise', 'Pour réduire le nombre de pages'], 0, 'La mémoire déforme et oublie rapidement.'],
            ['Que contient un journal de terrain ?', ['Notes, impressions, difficultés et réflexions de l’enquêteur', 'Seulement des statistiques', 'Les réponses d’un questionnaire', 'Des lois'], 0, 'Il retrace tout le déroulement de l’enquête.'],
            ['Quelles notes sont prises sur le vif, sous forme de mots-clés ?', ['Les notes brutes', 'Les notes développées', 'Le mémoire', 'Les archives'], 0, 'Elles servent de base aux notes développées.'],
            ['Quelles informations de contexte faut-il toujours noter ?', ['Date, heure, lieu et personnes présentes', 'Le prix du carnet', 'Le sujet du mémoire de l’année précédente', 'Le résultat de l’élection'], 0, 'Elles permettent de situer chaque observation.'],
            ['Quels trois registres faut-il séparer ?', ['Description, interprétation, réflexion méthodologique', 'Introduction, développement, conclusion', 'Quantité, qualité, prix', 'Passé, présent, futur'], 0, 'Cette séparation évite de mêler faits observés et jugements.'],
            ['La phrase « Les habitants sont mécontents » est…', ['Une interprétation qui demande des faits à l’appui', 'Une description exacte', 'Une citation', 'Une statistique'], 0, 'Elle suppose un jugement sur les sentiments ; il faut décrire les comportements observés.'],
            ['Pourquoi anonymise-t-on les noms dans les notes partagées ?', ['Pour protéger les personnes enquêtées', 'Pour gagner de la place', 'Pour éviter les fautes', 'Pour rendre les notes plus belles'], 0, 'L’anonymat fait partie de l’éthique de l’enquête.'],
            ['À quoi sert le codage des notes de terrain ?', ['À leur attribuer des thèmes pour les comparer', 'À les rendre secrètes', 'À les traduire en latin', 'À les supprimer'], 0, 'On regroupe les extraits par thèmes pour l’analyse.'],
            ['Un étudiant note après trois jours, de mémoire : « Tout le monde était d’accord. » Quel est le principal risque ?', ['Mêler souvenirs reconstitués et faits observés', 'Dépasser le nombre de pages', 'Perdre son carnet de chèques', 'Être trop précis'], 0, 'Plus on attend, plus la reconstruction remplace l’observation.'],
            ['Il est préférable de citer entre guillemets une parole seulement quand elle est notée de façon exacte.', ['Vrai', 'Faux'], 0, 'On signale les propos reformulés pour ne pas prêter à l’enquêté des mots qu’il n’a pas dits.'],
            ['Quelle note correspond à une réflexion méthodologique ?', ['Ma présence près de la table a pu les rendre plus attentifs.', 'Quatre étudiants sont assis autour de la table.', 'Il semble jouer le rôle de coordinateur.', 'La séance dure une heure et demie.'], 0, 'Elle interroge l’effet de l’enquêteur sur la situation.'],
            ['Quel ouvrage de Beaud et Weber recommande la tenue d’un journal de terrain ?', ['Guide de l’enquête de terrain', 'La Distinction', 'Les Rites d’interaction', 'Le Savant et le politique'], 0, 'Ce guide est une référence pour la pratique de l’enquête.'],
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
