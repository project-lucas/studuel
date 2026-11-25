// GÉNIE LOGICIEL — L2 INFO (licence d’informatique, 2e année).
// Matière `info-genie-logiciel`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-genie-logiciel',
  nom: 'Génie logiciel',

  titreMigration: 'GÉNIE LOGICIEL L2 INFO — CYCLE DE VIE, GIT, UML, TESTS ET QUALITÉ DU CODE (4 chapitres)',

  motif: `Contenu de la matière info-genie-logiciel de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : le cycle de vie d’un logiciel ; Git et le travail collaboratif ; UML (classes,
séquences, cas d’utilisation) ; les tests et la qualité du code. Chaque chapitre : une leçon rédigée
au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le cycle de vie d’un logiciel',
          axe: 'Génie logiciel — 2e année',
          lecon: {
            titre: 'De l’expression du besoin à la maintenance : phases et modèles',
            cours: `Le **génie logiciel** est la discipline qui organise la production de logiciels de taille réelle : fiables, maintenables, livrés dans des délais et des coûts maîtrisés. Un logiciel n’est pas fini quand il est livré : il vit, se corrige et évolue pendant des années. Le **cycle de vie** décrit l’ensemble des activités, de l’idée au retrait du produit.

## Les phases
| Phase | Question à laquelle elle répond | Résultat |
| Analyse des besoins | Que veut le client ? | cahier des charges |
| Spécification | Que doit faire précisément le logiciel ? | spécification des exigences |
| Conception | Comment l’organiser ? | architecture, conception détaillée |
| Implémentation | Comment l’écrire ? | code source |
| Vérification et validation | Est-il correct et conforme ? | tests, rapports |
| Déploiement | Comment le mettre en service ? | produit installé |
| Maintenance | Comment le faire vivre ? | correctifs, évolutions |

On distingue les **exigences fonctionnelles** (ce que le système fait : « un client peut réserver un créneau ») des **exigences non fonctionnelles** (qualités attendues : « chaque page répond en moins de 2 secondes », sécurité, disponibilité, ergonomie, accessibilité). Les secondes sont souvent oubliées et coûteuses à rattraper.

## Vérification et validation
La **vérification** demande « construit-on **correctement** le produit ? » : conformité aux spécifications. La **validation** demande « construit-on **le bon** produit ? » : adéquation au besoin réel du client. La **recette** est la validation finale par le client.

## Les modèles de cycle de vie
- **Modèle en cascade** : les phases s’enchaînent linéairement, chacune produisant des documents qui valident l’étape. Simple à piloter, il convient quand les besoins sont stables et connus ; il rend le **retour en arrière coûteux** et le client ne voit le produit qu’à la fin.
- **Modèle en V** : variante de la cascade qui associe à chaque phase de conception une phase de test. Les **tests unitaires** vérifient la conception détaillée, les **tests d’intégration** l’architecture, les **tests de validation (recette)** la spécification. Il est très utilisé dans les secteurs critiques (aéronautique, ferroviaire, médical).
- **Modèle itératif et incrémental** : le produit est construit par versions successives, chacune ajoutant des fonctionnalités et tirant parti des retours.
- **Modèle en spirale** (Boehm) : des itérations dont chacune commence par une **analyse des risques** et un prototype.
- **Méthodes agiles** (Scrum, XP) : cycles très courts, collaboration avec le client, adaptation au changement ; elles sont approfondies en L3.

Le **prototypage** consiste à construire rapidement une version partielle pour faire réagir les utilisateurs et lever les malentendus sur le besoin.

## La maintenance
Elle représente souvent la **majeure partie du coût** total d’un logiciel. On distingue quatre types :
| Type | But | Exemple |
| Corrective | corriger un défaut | réparer un calcul de TVA erroné |
| Adaptative | s’adapter à un nouvel environnement | prise en charge d’une nouvelle version du système d’exploitation |
| Perfective (ou évolutive) | ajouter ou améliorer des fonctions | ajouter un mode sombre, accélérer une recherche |
| Préventive | prévenir des défauts futurs | refactoriser un module fragile |

Plus une erreur est détectée tard, plus elle coûte cher : une ambiguïté du cahier des charges corrigée à l’analyse coûte quelques minutes, la même corrigée après le déploiement peut en coûter beaucoup plus en reprises de code, de tests et de données.

> Choisir un modèle de cycle de vie, c’est arbitrer entre prévisibilité (besoins figés, planification) et adaptabilité (besoins changeants, retours rapides).

!> L’erreur classique : confondre vérification et validation. Un logiciel peut respecter parfaitement sa spécification et pourtant ne pas répondre au besoin du client.

## Cas pratique
*Situation.* Une mairie commande une application de réservation de salles. Le besoin n’est qu’en partie défini ; la loi impose toutefois des contraintes d’accessibilité strictes. Quel cycle de vie choisir ?

*Analyse.* Le besoin évolue et sera précisé au contact des agents : un cycle **itératif et incrémental** s’impose, avec un prototype d’écrans dès les premières semaines. Une première version offre la réservation simple, une deuxième la gestion des conflits, une troisième les rapports. L’exigence d’accessibilité est une exigence **non fonctionnelle** à inscrire au cahier des charges et à tester à chaque itération. Les corrections de bogues ultérieures relèvent de la maintenance **corrective** ; la prise en charge d’un nouveau navigateur de la maintenance **adaptative**.

*Conclusion.* Un cycle itératif réduit le risque de livrer un produit inadapté ; une cascade pure aurait fait découvrir l’écart au moment de la recette, quand le corriger coûte le plus.`,
          },
          questions: [
            ['Laquelle de ces exigences est non fonctionnelle ?', ['Un client peut annuler sa réservation', 'Le système permet d’exporter un rapport', 'Chaque page s’affiche en moins de 2 secondes', 'Un administrateur peut créer un compte'], 2, 'Un temps de réponse décrit une qualité du système, pas une fonction offerte.'],
            ['Quel est le principal défaut du modèle en cascade ?', ['Il n’a pas de phase de test', 'Le retour en arrière est coûteux et le client voit le produit tard', 'Il interdit la documentation', 'Il ne s’applique qu’au logiciel libre'], 1, 'Les phases étant linéaires, une erreur découverte tard oblige à reprendre des étapes déjà closes.'],
            ['Dans le modèle en V, quels tests correspondent à la phase de spécification ?', ['Les tests unitaires', 'Les tests d’intégration', 'Les tests de validation (recette)', 'Aucun'], 2, 'La recette vérifie que le système répond à la spécification des besoins.'],
            ['Dans le modèle en V, quels tests correspondent à la conception détaillée ?', ['Les tests unitaires', 'Les tests de validation', 'Les tests de charge', 'Les tests d’acceptation'], 0, 'Les tests unitaires vérifient chaque module conçu en détail.'],
            ['Corriger un bogue de calcul découvert après la mise en service relève de la maintenance…', ['Adaptative', 'Corrective', 'Perfective', 'Préventive'], 1, 'Elle a pour but de corriger un défaut constaté.'],
            ['Adapter un logiciel à une nouvelle version d’un système d’exploitation relève de la maintenance…', ['Corrective', 'Perfective', 'Adaptative', 'Préventive'], 2, 'L’environnement change, le logiciel s’y adapte sans que le besoin change.'],
            ['Refactoriser un module fragile avant qu’il ne cause des pannes relève de la maintenance…', ['Préventive', 'Corrective', 'Adaptative', 'Perfective'], 0, 'On agit en prévention de défauts ou de difficultés futurs.'],
            ['Quelle question exprime la validation, par opposition à la vérification ?', ['Le code est-il bien indenté ?', 'Construit-on le bon produit, celui dont le client a besoin ?', 'Le code respecte-t-il la spécification ligne à ligne ?', 'Les tests s’exécutent-ils vite ?'], 1, 'La validation confronte le produit au besoin réel ; la vérification le confronte à la spécification.'],
            ['Quelle caractéristique distingue le modèle en spirale ?', ['Une analyse des risques au début de chaque itération', 'L’absence de prototype', 'Une seule phase unique', 'L’interdiction de modifier le cahier des charges'], 0, 'Chaque tour de spirale commence par évaluer les risques et se poursuit par un prototype ou une version.'],
            ['Plus une erreur de spécification est détectée tard, plus sa correction coûte cher.', ['Vrai', 'Faux'], 0, 'Elle se répercute sur la conception, le code, les tests et les données déjà produits.'],
            ['Que cherche à obtenir un prototype dans les premières phases ?', ['Remplacer le cahier des charges définitivement', 'Faire réagir les utilisateurs pour lever les malentendus sur le besoin', 'Éviter toute phase de test', 'Réduire la taille du code final'], 1, 'Une version partielle rapide rend le besoin concret et révèle les écarts de compréhension.'],
            ['Quel est généralement le poste le plus coûteux sur la vie entière d’un logiciel ?', ['La maintenance', 'L’analyse des besoins', 'La rédaction du premier prototype', 'Le déploiement initial'], 0, 'Un logiciel vit des années : corrections et évolutions représentent la plus grande part du coût total.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Git et le travail collaboratif',
          axe: 'Génie logiciel — 2e année',
          lecon: {
            titre: 'Versionner, brancher, fusionner et partager du code',
            cours: `**Git** est un système de gestion de versions **décentralisé** : chaque développeur possède une copie complète de l’historique du projet. Il permet de revenir à un état antérieur, de travailler en parallèle sur des fonctionnalités et de fusionner le travail de plusieurs personnes.

## Les trois zones et les commits
Un projet Git comporte trois espaces : le **répertoire de travail** (les fichiers que l’on édite), l’**index** ou zone de préparation (staging area), et le **dépôt** (l’historique). Le cycle de base :
- **git status** montre l’état des fichiers ;
- **git add fichier** place les modifications choisies dans l’index ;
- **git commit -m "message"** enregistre l’index dans l’historique sous forme d’un **commit**.

Un **commit** est un instantané complet du projet, identifié par une empreinte (SHA) calculée à partir de son contenu, avec un message, un auteur et un lien vers son ou ses parents. L’historique est un graphe de commits ; **git log** le parcourt. Un fichier **.gitignore** liste ce qu’il ne faut pas suivre (dépendances, fichiers générés, secrets).

## Les branches
Une **branche** est un simple **pointeur mobile** vers un commit, d’où leur très faible coût. **HEAD** désigne la branche ou le commit courant. On crée une branche avec **git branch nom** et on s’y place avec **git switch nom**, ou en une commande avec **git switch -c nom**. Le principe : une branche par fonctionnalité ou correction, la branche principale restant stable.

## Fusionner
**git merge** intègre une branche dans la courante. Deux cas :
- **fusion en avance rapide** (fast-forward) : si la branche courante n’a pas divergé, Git déplace simplement le pointeur ;
- **commit de fusion** : si les deux branches ont avancé, Git crée un commit à deux parents.

Un **conflit** survient quand les deux branches ont modifié les **mêmes lignes** d’un fichier. Git marque alors le fichier avec des délimiteurs séparant les deux versions (celle de HEAD et celle de la branche fusionnée). Il faut éditer le fichier, choisir ou combiner, supprimer les délimiteurs, puis **git add** et **git commit** pour conclure.

**git rebase** rejoue les commits d’une branche au-dessus d’une autre, ce qui donne un historique linéaire. Il **réécrit** l’historique (nouveaux commits, nouvelles empreintes) : on ne l’emploie **pas** sur des commits déjà partagés avec d’autres.

## Travailler à plusieurs
Un **dépôt distant** (**origin**, hébergé sur GitHub, GitLab…) sert de point d’échange.
| Commande | Effet |
| **git clone url** | copie un dépôt distant avec tout son historique |
| **git fetch** | télécharge les nouveaux commits sans toucher au répertoire de travail |
| **git pull** | équivaut à **git fetch** suivi de **git merge** |
| **git push** | envoie ses commits vers le dépôt distant |

Un **flux de travail** courant : on crée une branche de fonctionnalité, on pousse, on ouvre une **demande de fusion** (pull request, merge request) ; un relecteur commente, la CI exécute les tests, puis la branche est fusionnée dans la principale.

## Annuler
- **git restore fichier** abandonne les modifications non validées d’un fichier ;
- **git revert commit** crée un **nouveau commit** qui annule les effets d’un commit passé, sans toucher à l’historique : c’est la méthode sûre pour un historique partagé ;
- **git reset --hard commit** déplace la branche et efface les modifications du répertoire de travail : **destructif**, à réserver aux commits locaux.

> Commiter souvent, par petits commits cohérents avec des messages clairs : l’historique devient une documentation et chaque erreur peut être isolée.

!> L’erreur classique : réécrire l’historique (rebase, reset, push forcé) d’une branche déjà publiée. Les collègues se retrouvent avec des historiques incompatibles.

## Cas pratique
*Situation.* Alice et Bob modifient chacun la ligne 12 du fichier prix.txt, sur deux branches issues de main, puis Alice fusionne la sienne.

*Analyse.* Alice exécute **git switch main** puis **git merge feature-alice** : fusion en avance rapide, car main n’avait pas avancé. Bob exécute ensuite **git switch main**, **git pull**, puis **git merge feature-bob** : les deux branches ont modifié la même ligne, Git signale un **conflit**. Bob ouvre prix.txt, choisit la valeur correcte, supprime les délimiteurs, exécute **git add prix.txt** puis **git commit**. Il termine par **git push**.

*Conclusion.* Le conflit n’est pas une panne : c’est Git qui refuse de deviner entre deux modifications concurrentes. Des branches courtes et des fusions fréquentes en réduisent le nombre.`,
          },
          questions: [
            ['Quel est le rôle de git add ?', ['Envoyer les commits au dépôt distant', 'Placer des modifications dans l’index, en vue du prochain commit', 'Créer une branche', 'Supprimer un fichier'], 1, 'git add prépare le contenu du prochain commit dans la zone de préparation.'],
            ['Que représente un commit ?', ['Un instantané du projet avec un message, un auteur et un lien vers son parent', 'Une copie de la branche distante', 'Un fichier de configuration', 'Une liste de fichiers ignorés'], 0, 'Chaque commit est identifié par une empreinte et pointe vers son ou ses parents.'],
            ['Que fait git pull ?', ['Seulement git push', 'Un git fetch suivi d’un git merge', 'Supprime la branche courante', 'Annule le dernier commit'], 1, 'Il télécharge les nouveaux commits distants puis les fusionne dans la branche courante.'],
            ['Qu’est-ce qu’une branche Git ?', ['Une copie complète du dépôt', 'Un pointeur mobile vers un commit', 'Un fichier compressé', 'Un serveur distant'], 1, 'Créer une branche revient à créer un pointeur, ce qui est quasi instantané.'],
            ['Dans quel cas une fusion se fait-elle en avance rapide (fast-forward) ?', ['Quand les deux branches ont divergé', 'Quand la branche courante n’a pas avancé depuis la création de l’autre', 'Quand il y a un conflit', 'Quand on utilise git revert'], 1, 'Git déplace simplement le pointeur, sans créer de commit de fusion.'],
            ['Quand un conflit de fusion se produit-il ?', ['À chaque fusion', 'Quand les deux branches modifient les mêmes lignes d’un fichier', 'Quand on utilise git fetch', 'Quand un fichier est dans .gitignore'], 1, 'Git ne peut pas décider seul quelle version conserver pour des modifications concurrentes des mêmes lignes.'],
            ['Quelle commande annule un commit déjà publié sans réécrire l’historique ?', ['git reset --hard', 'git revert', 'git rebase', 'git clean'], 1, 'git revert ajoute un nouveau commit qui inverse les effets de l’ancien.'],
            ['Pourquoi éviter git rebase sur des commits déjà partagés ?', ['Il supprime tous les fichiers', 'Il réécrit l’historique et crée des empreintes différentes, ce qui désynchronise les autres développeurs', 'Il est plus lent que merge', 'Il n’existe pas dans Git'], 1, 'Les commits rejoués sont de nouveaux commits : les copies des collègues ne correspondent plus.'],
            ['À quoi sert le fichier .gitignore ?', ['À lister les fichiers que Git ne doit pas suivre', 'À stocker l’historique', 'À protéger le dépôt par mot de passe', 'À supprimer les anciennes branches'], 0, 'On y place par exemple les dépendances installées, les fichiers compilés et les fichiers contenant des secrets.'],
            ['Que fait git clone url ?', ['Copie un dépôt distant avec tout son historique en local', 'Envoie son travail sur le serveur', 'Fusionne deux branches', 'Annule le dernier commit'], 0, 'Le dépôt local obtenu est complet, avec une référence origin vers le distant.'],
            ['Quelle commande télécharge les nouveautés du distant sans modifier le répertoire de travail ?', ['git pull', 'git fetch', 'git merge', 'git switch'], 1, 'git fetch met à jour les références distantes ; l’intégration se fait ensuite avec merge ou rebase.'],
            ['Quelle commande est destructive pour les modifications non validées du répertoire de travail ?', ['git status', 'git log', 'git reset --hard', 'git branch'], 2, 'git reset --hard remet l’état du dernier commit visé et efface les modifications en cours.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'UML : classes, séquences, cas d’utilisation',
          axe: 'Génie logiciel — 2e année',
          lecon: {
            titre: 'Modéliser la structure, les interactions et les besoins d’un système',
            cours: `**UML** (Unified Modeling Language) est un langage de **modélisation graphique** normalisé. Il ne décrit pas du code mais des vues d’un système, pour communiquer, concevoir et documenter. Trois diagrammes sont incontournables : les **cas d’utilisation** (que fait le système pour ses utilisateurs), les **classes** (de quoi est-il fait) et les **séquences** (comment les objets collaborent dans le temps).

## Le diagramme de cas d’utilisation
Il décrit le besoin du point de vue des **acteurs** (utilisateurs ou systèmes externes) qui interagissent avec le **système**, dont la frontière est un rectangle. Chaque **cas d’utilisation** (ellipse) est un service rendu à un acteur : « Réserver un livre ». Les relations entre cas :
- **inclusion** (**include**) : un cas en inclut un autre de façon **obligatoire** (« Emprunter » inclut « S’authentifier ») ; on factorise ainsi un comportement commun ;
- **extension** (**extend**) : un cas ajoute un comportement **optionnel ou conditionnel** à un autre (« Payer une pénalité » étend « Rendre un livre » si le livre est en retard) ;
- **généralisation** entre acteurs ou entre cas : l’un est un cas particulier de l’autre.

## Le diagramme de classes
Une **classe** est un rectangle à trois compartiments : le nom, les **attributs**, les **opérations** (méthodes). La **visibilité** est notée devant chaque membre : **+** public, **−** privé, **#** protégé. Une classe **abstraite** a son nom en italique ; une **interface** est annotée du mot-clé interface.

Relations entre classes :
| Relation | Notation | Sens |
| Association | trait simple | les objets se connaissent (un client passe des commandes) |
| Agrégation | losange vide côté tout | « fait partie de », sans dépendance de vie |
| Composition | losange plein côté tout | les parties **n’existent pas sans le tout** : détruire le tout détruit les parties |
| Héritage (généralisation) | flèche à pointe triangulaire creuse vers la classe mère | « est un » |
| Réalisation | pointillés, pointe triangulaire creuse | une classe implémente une interface |
| Dépendance | flèche en pointillés | une classe en utilise une autre ponctuellement |

Les **multiplicités** précisent combien d’objets sont reliés : **1** exactement un, **0..1** zéro ou un, **0..∗** ou **1..∗** zéro (ou un) à plusieurs, **n..m** une plage. Par exemple, un client passe 0..∗ commandes et chaque commande appartient à exactement 1 client.

## Le diagramme de séquence
Il représente les échanges de messages entre **participants** dans l’ordre chronologique, de haut en bas. Chaque participant a une **ligne de vie** verticale en pointillés. Un **message synchrone** est une flèche pleine (l’émetteur attend), un **retour** une flèche en pointillés. Des **fragments combinés** expriment la logique : **alt** (alternative, comme un si-sinon), **opt** (optionnel), **loop** (boucle), **par** (parallèle). Un diagramme de séquence illustre en général **un scénario** d’un cas d’utilisation.

> Chaque diagramme répond à une question : cas d’utilisation (pour qui ?), classes (de quoi ?), séquences (comment, et dans quel ordre ?). Aucun ne suffit seul.

!> L’erreur classique : intervertir inclusion et extension. L’inclusion est **obligatoire** (le cas inclus est toujours exécuté), l’extension **conditionnelle**.

## Cas pratique
*Situation.* Modéliser l’emprunt de livres d’une bibliothèque : un lecteur emprunte des livres ; un livre est d’un type précis (roman ou bande dessinée) ; une bibliothèque possède des exemplaires.

*Analyse.* Cas d’utilisation : l’acteur Lecteur utilise « Emprunter un livre », qui **inclut** « S’authentifier » ; « Payer une pénalité » **étend** « Rendre un livre ». Classes : Livre (classe mère) dont Roman et BandeDessinee héritent ; Lecteur relié à Emprunt par une association de multiplicité 1 côté lecteur et 0..∗ côté emprunt ; Emprunt relié à Exemplaire (1 côté exemplaire). Une Bibliotheque est liée à ses Exemplaires par une **composition** : si la bibliothèque disparaît, ses exemplaires aussi. Séquence : Lecteur appelle Application.emprunter(livre), qui interroge Catalogue ; fragment **alt** : si l’exemplaire est disponible, création de l’emprunt et confirmation, sinon refus.

*Conclusion.* Trois diagrammes complémentaires décrivent le même système : le besoin, la structure et le comportement. Ils servent de base de discussion avant d’écrire la première ligne de code.`,
          },
          questions: [
            ['Dans un diagramme de classes, que signifie le symbole « − » devant un attribut ?', ['Public', 'Privé', 'Protégé', 'Statique'], 1, 'La visibilité s’écrit + (public), − (privé), # (protégé).'],
            ['Quelle relation indique que les parties ne peuvent exister sans le tout ?', ['L’association', 'L’agrégation', 'La composition', 'La dépendance'], 2, 'La composition (losange plein) lie le cycle de vie des parties à celui du tout.'],
            ['Comment note-t-on l’héritage entre classes ?', ['Un losange plein', 'Une flèche à pointe triangulaire creuse vers la classe mère', 'Une flèche en pointillés vers la classe fille', 'Un simple trait sans extrémité'], 1, 'L’héritage, ou généralisation, se note par une pointe triangulaire creuse du côté de la classe mère.'],
            ['Que signifie la multiplicité 0..∗ ?', ['Exactement zéro objet', 'Zéro ou plusieurs objets', 'Un ou plusieurs objets', 'Au plus un objet'], 1, '0..∗ admet zéro objet, ou autant que l’on veut.'],
            ['Un client passe de 0 à plusieurs commandes, chaque commande appartient à un seul client. Quelles multiplicités côté client et côté commande ?', ['0..∗ côté client, 1 côté commande', '1 côté client, 0..∗ côté commande', '1 de chaque côté', '0..∗ de chaque côté'], 1, 'Un client est relié à 0..∗ commandes et une commande à exactement 1 client.'],
            ['Quelle relation entre cas d’utilisation traduit un comportement toujours exécuté et factorisé ?', ['L’extension', 'L’inclusion', 'L’agrégation', 'La réalisation'], 1, 'Avec include, le cas inclus fait partie intégrante du cas de base.'],
            ['Quelle relation traduit un comportement optionnel ajouté sous condition à un cas ?', ['L’extension', 'L’inclusion', 'La composition', 'L’héritage entre classes'], 0, 'Avec extend, le cas d’extension n’est exécuté que si sa condition est vérifiée.'],
            ['Dans un diagramme de séquence, que représente une ligne de vie ?', ['La durée de vie d’un projet', 'La présence d’un participant au cours du temps, tracée en pointillés vers le bas', 'Un attribut privé', 'La relation d’héritage'], 1, 'Chaque participant a une ligne verticale le long de laquelle s’ordonnent les messages.'],
            ['Quel fragment combiné exprime une alternative de type si-sinon ?', ['loop', 'alt', 'par', 'opt'], 1, 'alt contient plusieurs sections conditionnelles, dont une seule est exécutée.'],
            ['Un diagramme de cas d’utilisation décrit principalement…', ['La structure interne des classes', 'Les services rendus par le système aux acteurs', 'L’ordre chronologique des messages', 'Le schéma de la base de données'], 1, 'Il représente le besoin du point de vue des utilisateurs et systèmes externes.'],
            ['Comment note-t-on une classe abstraite ?', ['Son nom est en italique', 'Elle est entourée de pointillés', 'Elle porte un losange plein', 'Elle n’a pas de compartiments'], 0, 'Le nom en italique (ou le mot-clé abstract) signale une classe non instanciable directement.'],
            ['L’agrégation est une composition plus forte.', ['Vrai', 'Faux'], 1, 'C’est l’inverse : la composition est la plus forte, car elle lie les cycles de vie, alors que l’agrégation ne le fait pas.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les tests et la qualité du code',
          axe: 'Génie logiciel — 2e année',
          lecon: {
            titre: 'Tester méthodiquement et maintenir un code lisible',
            cours: `Un **test** exécute le logiciel avec des données choisies pour **détecter des défauts** : il ne peut pas prouver l’absence de bogues, seulement montrer leur présence. Tester tôt et souvent est l’un des moyens les plus efficaces de limiter le coût des erreurs.

## Les niveaux de test
| Niveau | Cible | Exemple |
| Unitaire | une fonction ou une classe isolée | la fonction de calcul d’une remise |
| Intégration | l’interaction entre modules | le service de commande et la base |
| Système | l’application complète | un parcours d’achat de bout en bout |
| Acceptation (recette) | l’adéquation au besoin, par le client | validation d’un lot de fonctionnalités |
| Non-régression | l’absence de nouveaux défauts après modification | rejouer toute la suite à chaque changement |

La **pyramide des tests** recommande beaucoup de tests unitaires (rapides, précis, peu coûteux), moins de tests d’intégration et peu de tests de bout en bout (lents, fragiles). Les tests **de charge** et de **sécurité** complètent l’ensemble.

## Concevoir de bons cas de test
En **boîte noire**, on teste à partir de la spécification, sans regarder le code ; en **boîte blanche**, on s’appuie sur la structure du code. Deux techniques de la boîte noire sont essentielles :
- les **classes d’équivalence** : on regroupe les entrées qui doivent produire un comportement semblable et l’on teste un représentant de chaque groupe ;
- les **valeurs limites** : les erreurs se concentrent aux frontières ; on teste juste en dessous, sur, et juste au-dessus de chaque limite.

## Couverture et complexité
La **couverture des instructions** mesure la part des lignes exécutées par les tests ; la **couverture des branches** exige que chaque décision soit prise dans ses deux sens, ce qui est plus exigeant. Une forte couverture n’est pas une preuve de qualité : un test sans vérification (sans assertion) augmente la couverture sans rien contrôler. La **complexité cyclomatique** d’une fonction vaut **le nombre de points de décision plus un** (chaque if, else if, boucle, cas de switch, opérateur conditionnel) : elle donne le nombre minimal de chemins indépendants à tester et signale les fonctions trop compliquées (on vise souvent moins de 10).

## Écrire un test
Un test comporte trois temps : **préparer** (données), **agir** (appeler le code), **vérifier** (**assertion** comparant résultat obtenu et résultat attendu). Pour isoler le code testé de ses dépendances (base de données, réseau, horloge), on utilise des **doublures** (**mocks**, **stubs**). Un bon test est **automatique**, **rapide**, **indépendant** des autres et **reproductible**.

Le **développement piloté par les tests** (**TDD**) suit un cycle court : **rouge** (écrire un test qui échoue), **vert** (écrire le code minimal pour qu’il passe), **refactoriser** (améliorer le code sans changer son comportement, tests au vert).

## La qualité du code
Un code de qualité est **lisible**, **cohérent** et **facile à modifier**. Pratiques courantes :
- noms explicites, fonctions courtes à une seule responsabilité ;
- principes **DRY** (ne pas se répéter) et **KISS** (rester simple) ;
- **refactoring** : restructurer sans changer le comportement, en s’appuyant sur les tests ;
- **revue de code** par un pair, qui détecte des défauts tôt et diffuse les connaissances ;
- **analyse statique** et formateurs automatiques ;
- surveillance de la **dette technique** : raccourcis qui accélèrent la livraison aujourd’hui mais augmentent le coût des modifications futures, comme un emprunt dont on paie les intérêts.

On repère les **mauvaises odeurs** (code smells) : fonctions interminables, code dupliqué, classes énormes, valeurs numériques sans nom.

> Un test automatisé est un filet de sécurité : il permet de modifier le code avec confiance, donc de le maintenir en bon état.

!> L’erreur classique : n’écrire de tests que pour les cas « normaux ». Les défauts se cachent aux limites et dans les cas d’erreur.

## Cas pratique
*Situation.* Tester une fonction **mention(note)** qui renvoie « insuffisant » pour une note strictement inférieure à 10, « passable » de 10 à moins de 12, « assez bien » de 12 à moins de 14, « bien » à partir de 14, et rejette toute note hors de l’intervalle de 0 à 20.

*Analyse.* Les classes d’équivalence sont : note invalide négative, insuffisant, passable, assez bien, bien, note invalide supérieure à 20. Les valeurs limites à tester sont 9,99 ; 10 ; 11,99 ; 12 ; 13,99 ; 14, ainsi que 0 ; 20 ; −0,01 et 20,01. On vérifie par exemple que **mention(10)** donne « passable » et que **mention(9.99)** donne « insuffisant ». Avec un test par classe et par limite, on couvre toutes les branches.

*Conclusion.* Une douzaine de tests bien choisis, rejoués à chaque modification, valent mieux qu’une centaine de tests redondants : ils attrapent l’erreur classique de comparaison, par exemple un « supérieur à » écrit à la place d’un « supérieur ou égal à ».`,
          },
          questions: [
            ['Un test unitaire vise…', ['L’application complète', 'Une fonction ou une classe isolée', 'L’accord du client', 'Le réseau de l’entreprise'], 1, 'Le test unitaire vérifie une petite unité de code, indépendamment du reste.'],
            ['Que vérifie un test de non-régression ?', ['Qu’une modification n’a pas cassé des comportements existants', 'La vitesse du serveur', 'La lisibilité du code', 'Le coût du projet'], 0, 'On rejoue les tests précédents après chaque changement pour détecter les défauts introduits.'],
            ['Pour une valeur acceptée de 1 à 100, quelles valeurs limites tester en priorité ?', ['50 uniquement', '0, 1, 100 et 101', '10, 20 et 30', 'Seulement des valeurs négatives'], 1, 'On teste de part et d’autre de chaque frontière, là où les erreurs de comparaison se produisent.'],
            ['Que décrit une classe d’équivalence ?', ['Un ensemble d’entrées censées produire un comportement équivalent, dont un représentant suffit', 'Une classe UML', 'Un type de couverture de code', 'Une règle de nommage'], 0, 'On teste un représentant de chaque groupe d’entrées au comportement semblable.'],
            ['Quelle est la complexité cyclomatique d’une fonction contenant un if, un else if et une boucle for ?', ['3', '4', '2', '1'], 1, 'Trois points de décision plus un : 4.'],
            ['Pour couvrir 100 % des branches d’un if sans else, de combien de tests au minimum a-t-on besoin ?', ['1', '2', '3', '4'], 1, 'Il faut au moins un test où la condition est vraie et un où elle est fausse.'],
            ['Dans le cycle TDD, quel est le premier temps ?', ['Écrire le code de production', 'Écrire un test qui échoue', 'Refactoriser', 'Déployer'], 1, 'Le cycle commence par le rouge : un test qui échoue et qui spécifie le comportement souhaité.'],
            ['Une couverture de 100 % des instructions garantit l’absence de bogues.', ['Vrai', 'Faux'], 1, 'Des lignes exécutées ne sont pas forcément vérifiées : sans assertion pertinente, la couverture ne prouve rien.'],
            ['Que fait le refactoring ?', ['Il ajoute des fonctionnalités', 'Il améliore la structure du code sans changer son comportement externe', 'Il supprime les tests', 'Il compile le programme'], 1, 'Il se pratique appuyé sur des tests qui garantissent que le comportement reste identique.'],
            ['À quoi servent les doublures (mocks, stubs) dans les tests ?', ['À accélérer le processeur', 'À remplacer des dépendances réelles pour isoler le code testé', 'À chiffrer les données', 'À générer de la documentation'], 1, 'Elles permettent de tester une unité sans base de données, réseau ou horloge réels.'],
            ['Que désigne la dette technique ?', ['Une somme d’argent due à un fournisseur', 'Les raccourcis de conception ou de code qui augmentent le coût des modifications futures', 'Le coût de l’hébergement', 'La taille du dépôt Git'], 1, 'Comme une dette financière, elle produit des intérêts : tout changement devient plus long et plus risqué.'],
            ['Quelle est une caractéristique d’un bon test automatisé ?', ['Il dépend de l’ordre d’exécution des autres tests', 'Il est rapide, indépendant et reproductible', 'Il demande une intervention manuelle à chaque passage', 'Il modifie les données de production'], 1, 'Rapidité, indépendance et reproductibilité permettent de l’exécuter à chaque modification.'],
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
