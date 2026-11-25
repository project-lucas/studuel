// GÉNIE LOGICIEL — L3 INFO (licence d’informatique, 3e année).
// Matière `info-genie-logiciel`, classe « L3 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-genie-logiciel',
  nom: 'Génie logiciel',

  titreMigration: 'GÉNIE LOGICIEL L3 INFO — SCRUM, CI/CD, ARCHITECTURE, CONDUITE DE PROJET (4 chapitres)',

  motif: `Contenu de la matière info-genie-logiciel de la licence d’informatique,
troisième année (classe « L3 info »).

Quatre chapitres : les méthodes agiles et Scrum ; l’intégration et le déploiement continus ;
l’architecture logicielle ; la conduite de projet. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les méthodes agiles : Scrum',
          axe: 'Génie logiciel — 3e année',
          lecon: {
            titre: 'Livrer par petits incréments et s’adapter en continu',
            cours: `Les méthodes **prédictives** (cycle en cascade, cycle en V) fixent le périmètre au départ et le livrent à la fin. Elles supportent mal que les besoins changent en cours de route. Les méthodes **agiles** font le pari inverse : livrer souvent de petits incréments utilisables, recueillir des retours, ajuster. Elles se réclament du **Manifeste pour le développement logiciel agile** (2001), qui valorise **les individus et leurs interactions** plus que les processus et les outils, **un logiciel opérationnel** plus qu’une documentation exhaustive, **la collaboration avec le client** plus que la négociation contractuelle, **l’adaptation au changement** plus que le suivi d’un plan. Les éléments de droite comptent, ceux de gauche comptent davantage.

## Scrum : un cadre, pas une méthode complète
**Scrum** est le cadre agile le plus répandu. Le Guide Scrum (Schwaber et Sutherland, version 2020) décrit une **équipe Scrum** de dix personnes ou moins, soudée, sans sous-équipes, avec trois responsabilités :
- le **Product Owner** : il maximise la valeur du produit et **ordonne le Product Backlog** ;
- le **Scrum Master** : il aide l’équipe à appliquer Scrum, lève les obstacles, **facilite** ; ce n’est pas un chef de projet qui distribue les tâches ;
- les **Développeurs** : ils réalisent, à chaque sprint, un incrément utilisable ; ils s’organisent eux-mêmes.

## Les événements
Tous sont **limités dans le temps** (timebox). Le **Sprint**, conteneur des autres événements, dure **un mois au plus** et sa durée reste fixe.
| Événement | But | Durée maximale (sprint d’un mois) |
| Sprint Planning | Décider quoi faire et comment, définir l’objectif du sprint | 8 heures |
| Daily Scrum | Faire le point sur la progression vers l’objectif | 15 minutes |
| Sprint Review | Présenter l’incrément aux parties prenantes et recueillir leurs retours | 4 heures |
| Sprint Retrospective | Améliorer la qualité et l’efficacité du fonctionnement de l’équipe | 3 heures |

## Les artefacts et leurs engagements
- Le **Product Backlog** : liste ordonnée de tout ce qui peut améliorer le produit (engagement : le **Product Goal**).
- Le **Sprint Backlog** : les éléments choisis pour le sprint et le plan pour les réaliser (engagement : le **Sprint Goal**).
- L’**Incrément** : une avancée concrète vers le Product Goal, conforme à la **Definition of Done** (engagement), la définition partagée de ce que veut dire « terminé ».

## User stories et estimation
Un besoin s’exprime souvent en **user story** : « En tant que ⟨rôle⟩, je veux ⟨fonction⟩ afin de ⟨bénéfice⟩ ». On la veut **INVEST** : indépendante, négociable, apportant de la valeur, estimable, de petite taille (small), testable. L’effort s’estime en **points** relatifs, souvent par **planning poker** (chaque membre révèle simultanément sa carte), jamais en heures promises. La **vélocité** est le nombre de points terminés par sprint ; la moyenne des derniers sprints sert à prévoir, sans garantie. Le **burndown chart** montre le travail restant en fonction du temps.

## Scrum et Kanban
Kanban ne prescrit ni sprints ni rôles : on visualise le flux sur un tableau, et l’on **limite le travail en cours** (WIP) pour réduire les délais. Scrum fixe un rythme, Kanban optimise un flux continu ; on les combine souvent.

> Scrum ne dit pas comment développer : il organise l’inspection et l’adaptation. Les pratiques d’ingénierie (tests, intégration continue) viennent en plus.

!> L’erreur classique : appeler « Scrum » une équipe qui fait de petits cycles mais sans incrément livrable, sans objectif de sprint ni rétrospective. Le Sprint Review sans incrément utilisable n’est qu’une réunion.

## Cas pratique
*Situation.* Une équipe a terminé 21, 24 puis 27 points lors de ses trois derniers sprints. Il reste 120 points dans le Product Backlog. Estimer le nombre de sprints nécessaires.

*Analyse.* La vélocité moyenne est (21 + 24 + 27) / 3 = 72 / 3 = 24 points par sprint. Il faut 120 / 24 = 5 sprints. Avec les vélocités extrêmes, on obtient 120 / 27 ≈ 4,4 sprints au mieux, soit 5 sprints entiers, et 120 / 21 ≈ 5,7 sprints au pire, soit 6 sprints.

*Conclusion.* On annonce « environ 5 sprints, 6 dans le cas défavorable », sous forme de fourchette et non de date ferme. Ce calcul n’a de sens que si le backlog reste stable : il sera revu à chaque sprint review.`,
          },
          questions: [
            ['Qui est responsable de l’ordre du Product Backlog ?', ['Le Scrum Master', 'Le Product Owner', 'Les Développeurs', 'Le client en dehors de l’équipe'], 1, 'Le Product Owner maximise la valeur du produit et gère l’ordre du Product Backlog.'],
            ['Quelle est la durée maximale d’un sprint selon le Guide Scrum ?', ['Une semaine', 'Deux semaines', 'Un mois', 'Un trimestre'], 2, 'Un sprint dure un mois au plus ; les durées courtes limitent le risque.'],
            ['Quelle est la durée maximale du Daily Scrum ?', ['5 minutes', '15 minutes', '1 heure', '30 minutes'], 1, 'C’est un point court, limité à 15 minutes, quelle que soit la durée du sprint.'],
            ['Quels sont les trois artefacts de Scrum ?', ['Product Backlog, Sprint Backlog, Incrément', 'Cahier des charges, Gantt, Planning', 'User story, Epic, Tâche', 'Daily, Review, Rétrospective'], 0, 'Chaque artefact a son engagement : Product Goal, Sprint Goal, Definition of Done.'],
            ['Quel événement sert à améliorer le fonctionnement de l’équipe ?', ['Sprint Planning', 'Sprint Review', 'Sprint Retrospective', 'Daily Scrum'], 2, 'La rétrospective examine les personnes, les relations, les processus et les outils.'],
            ['Une équipe a terminé 21, 24 et 27 points. Quelle est sa vélocité moyenne ?', ['21', '24', '25', '72'], 1, '(21 + 24 + 27) / 3 = 24 points par sprint.'],
            ['Avec une vélocité de 24 points par sprint, combien de sprints faut-il pour 120 points ?', ['4', '5', '6', '24'], 1, '120 / 24 = 5 sprints.'],
            ['Quel est le bon format d’une user story ?', ['En tant que rôle, je veux fonction afin de bénéfice', 'Le système doit utiliser telle technologie', 'Liste de tests unitaires à écrire', 'Diagramme de classes de la fonction'], 0, 'La story exprime un besoin utilisateur et sa valeur, non une solution technique.'],
            ['Quel est le rôle du Scrum Master ?', ['Distribuer les tâches aux développeurs', 'Aider l’équipe à appliquer Scrum et lever les obstacles', 'Décider du contenu du produit', 'Valider chaque ligne de code'], 1, 'C’est un facilitateur au service de l’équipe et de l’organisation, pas un chef hiérarchique.'],
            ['À quoi sert le planning poker ?', ['À choisir le Product Owner', 'À estimer collectivement l’effort des éléments du backlog', 'À répartir les primes', 'À planifier les congés'], 1, 'Chacun révèle sa carte en même temps, ce qui évite l’influence des premières estimations et ouvre la discussion.'],
            ['Que se passe-t-il lors du Sprint Review ?', ['L’équipe présente l’incrément aux parties prenantes et recueille leurs retours', 'Les développeurs relisent leur code entre eux', 'Le Scrum Master note les développeurs', 'On planifie le sprint suivant en détail uniquement'], 0, 'Le Sprint Review est une séance de travail qui permet d’adapter le Product Backlog.'],
            ['Le Manifeste agile place les processus et les outils au-dessus des individus et de leurs interactions.', ['Vrai', 'Faux'], 1, 'Il valorise davantage les individus et leurs interactions, tout en reconnaissant la valeur des processus et des outils.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’intégration et le déploiement continus',
          axe: 'Génie logiciel — 3e année',
          lecon: {
            titre: 'Automatiser la route entre le code et la production',
            cours: `Intégrer tard, c’est découvrir tard : plus les branches divergent longtemps, plus la fusion est douloureuse et plus les défauts sont difficiles à localiser. L’**intégration continue** (CI, continuous integration) consiste à **fusionner très souvent**, au moins une fois par jour, le travail de chacun dans la branche principale, et à vérifier chaque modification par un **build automatisé** et une **suite de tests**. La **livraison** et le **déploiement** continus (CD, continuous delivery et continuous deployment) prolongent cette chaîne jusqu’à la production.

## Le pipeline
Un **pipeline** enchaîne des étapes (jobs), chacune s’exécutant seulement si les précédentes réussissent :
1. **Commit** et poussée du code sur le dépôt ;
2. **Build** : compilation, installation des dépendances ;
3. **Tests unitaires** et **analyse statique** (style, vulnérabilités connues, qualité) ;
4. **Tests d’intégration** ;
5. **Paquetage** : fabrication d’un **artefact** (image de conteneur, archive) ;
6. **Déploiement** en préproduction (staging), **tests de bout en bout** ;
7. **Déploiement** en production.

Il se décrit dans un fichier, souvent en YAML, **versionné avec le code** : c’est le **pipeline as code**. Les outils courants sont GitHub Actions, GitLab CI et Jenkins. Les étapes indépendantes s’exécutent **en parallèle** pour raccourcir le retour d’information.

## Livraison continue et déploiement continu
| Pratique | Définition |
| Intégration continue | Fusion fréquente, build et tests automatiques à chaque modification |
| Livraison continue (continuous delivery) | Chaque version qui passe le pipeline est **prête** à être déployée ; la mise en production est déclenchée **manuellement** |
| Déploiement continu (continuous deployment) | Toute version qui passe le pipeline est déployée en production **automatiquement**, sans validation manuelle |

Le déploiement continu ne dispense surtout pas de tester : il **exige** une suite de tests fiable, car il n’y a plus de garde-fou humain.

## Bonnes pratiques
- **Pyramide des tests** : beaucoup de tests unitaires rapides à la base, moins de tests d’intégration, très peu de tests de bout en bout, plus lents et plus fragiles.
- **Construire une seule fois** : on fabrique l’artefact une fois, puis ce **même artefact** est promu de l’environnement de test à la production, ce qui garantit qu’on déploie ce qu’on a testé.
- **Secrets** (mots de passe, clés d’API) : jamais dans le dépôt, mais dans le gestionnaire de secrets du système de CI.
- **Réparer en priorité** un pipeline cassé sur la branche principale.
- **Environnements reproductibles** : conteneurs (Docker) et **infrastructure as code**.

## Stratégies de déploiement
- **Rolling** : on remplace les instances une à une.
- **Blue-green** : deux environnements identiques, bleu (en service) et vert (nouvelle version) ; on bascule le trafic d’un coup et l’on peut revenir en arrière aussitôt.
- **Canary** : on expose d’abord la nouvelle version à une **petite fraction** des utilisateurs et l’on observe les métriques avant de généraliser.
- Les **feature flags** séparent le déploiement du code de l’activation de la fonctionnalité.

## Mesurer la performance
Les quatre mesures **DORA** retiennent : la **fréquence de déploiement**, le **délai de livraison** d’une modification, le **taux d’échec** des changements et le **temps de rétablissement** après incident. Le nombre de lignes de code produites n’en fait pas partie, et n’indique rien de la valeur livrée.

> Plus on déploie souvent de petits changements, moins chaque déploiement est risqué et plus il est facile d’en identifier la cause en cas d’incident.

!> L’erreur classique : compter sur le déploiement continu pour « aller plus vite » sans investir dans les tests. On ne fait alors qu’envoyer les défauts plus vite en production.

## Cas pratique
*Situation.* Un pipeline comprend un build de 2 minutes, des tests unitaires de 6 minutes, une analyse statique de 4 minutes et un déploiement de 3 minutes. Les tests et l’analyse ne dépendent que du build. Comparer l’exécution séquentielle et l’exécution parallèle.

*Analyse.* En séquence : 2 + 6 + 4 + 3 = 15 minutes. En parallèle, tests et analyse partent ensemble après le build ; le délai est celui de la plus longue des deux : max(6, 4) = 6. Le déploiement attend la fin des deux. Total : 2 + 6 + 3 = 11 minutes.

*Conclusion.* Paralléliser fait gagner 4 minutes par exécution, soit environ 27 %. Sur des dizaines d’exécutions par jour, ce gain est considérable : le retour d’information rapide est précisément le but de la CI.`,
          },
          questions: [
            ['En quoi consiste l’intégration continue ?', ['Fusionner souvent et vérifier chaque modification par un build et des tests automatiques', 'Déployer en production à la fin de chaque mois', 'Écrire la documentation après chaque sprint', 'Fusionner les branches une fois le projet terminé'], 0, 'L’objectif est de détecter les conflits et les régressions dès leur apparition.'],
            ['Quelle différence y a-t-il entre livraison continue et déploiement continu ?', ['Aucune', 'Le déploiement continu met en production automatiquement, la livraison continue demande une validation manuelle', 'La livraison continue ne comporte aucun test', 'Le déploiement continu ne s’applique qu’aux mobiles'], 1, 'Dans les deux cas la version est prête ; seule la décision de mise en production diffère.'],
            ['Quel est le principe du déploiement blue-green ?', ['Déployer sur un seul serveur', 'Avoir deux environnements identiques et basculer le trafic de l’un à l’autre', 'Exposer 1 % des utilisateurs', 'Désactiver toutes les fonctionnalités'], 1, 'On peut revenir en arrière instantanément en rebasculant le trafic vers l’ancien environnement.'],
            ['Que fait un déploiement canary ?', ['Il expose d’abord la nouvelle version à une petite fraction des utilisateurs', 'Il supprime l’ancienne version immédiatement', 'Il exécute les tests unitaires', 'Il compile le code en parallèle'], 0, 'Les métriques de la fraction exposée décident de la poursuite ou du retour arrière.'],
            ['Que désigne « pipeline as code » ?', ['Un pipeline écrit en assembleur', 'Une configuration du pipeline versionnée avec le code', 'Un pipeline qui écrit du code', 'Un pipeline sans tests'], 1, 'Le fichier de configuration, souvent en YAML, suit les mêmes revues et la même histoire que le code.'],
            ['Dans le cas pratique, quelle est la durée du pipeline avec exécution parallèle ?', ['9 minutes', '11 minutes', '13 minutes', '15 minutes'], 1, 'Build 2, puis max(6, 4) = 6, puis déploiement 3 : 11 minutes.'],
            ['Dans le cas pratique, quelle est la durée en exécution séquentielle ?', ['11 minutes', '13 minutes', '15 minutes', '6 minutes'], 2, '2 + 6 + 4 + 3 = 15 minutes.'],
            ['Laquelle n’est pas une mesure DORA ?', ['Fréquence de déploiement', 'Taux d’échec des changements', 'Nombre de lignes de code produites', 'Temps de rétablissement après incident'], 2, 'Les quatre mesures DORA sont la fréquence de déploiement, le délai de livraison, le taux d’échec des changements et le temps de rétablissement.'],
            ['Que signifie « construire une fois, déployer partout » ?', ['Le même artefact est promu d’un environnement à l’autre', 'On recompile pour chaque environnement', 'On ne déploie qu’une fois', 'On utilise un seul environnement'], 0, 'Déployer exactement l’artefact testé garantit que les tests concernent bien ce qui part en production.'],
            ['Où doit-on stocker un mot de passe de base de données utilisé par le pipeline ?', ['Dans le dépôt, dans un fichier de configuration', 'Dans le gestionnaire de secrets du système de CI', 'Dans le message de commit', 'Dans le code source en commentaire'], 1, 'Un secret versionné dans le dépôt est exposé à tous ceux qui y ont accès, aujourd’hui et dans l’historique.'],
            ['Que représente la pyramide des tests ?', ['Beaucoup de tests unitaires, peu de tests de bout en bout', 'Beaucoup de tests de bout en bout, peu de tests unitaires', 'Autant de tests de chaque sorte', 'Aucun test manuel'], 0, 'Les tests unitaires sont rapides et fiables ; les tests de bout en bout sont lents et fragiles, donc moins nombreux.'],
            ['Le déploiement continu supprime le besoin d’une suite de tests.', ['Vrai', 'Faux'], 1, 'Au contraire : sans validation manuelle, la suite de tests automatiques est le seul garde-fou.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’architecture logicielle',
          axe: 'Génie logiciel — 3e année',
          lecon: {
            titre: 'Structurer un système : principes, styles et patrons de conception',
            cours: `L’**architecture logicielle** est l’ensemble des décisions structurantes d’un système : ses composants, leurs responsabilités, leurs relations, et les raisons de ces choix. Elle est difficile à changer après coup, ce qui justifie d’y réfléchir tôt. Elle se juge par rapport à des **attributs de qualité** : maintenabilité, évolutivité, performance, disponibilité, sécurité, testabilité. Ces attributs entrent en tension (la performance maximale complique souvent la maintenabilité) : une architecture est un compromis argumenté, souvent consigné dans des **ADR** (Architecture Decision Records).

## Couplage et cohésion
Le **couplage** mesure la dépendance entre modules ; la **cohésion** mesure l’unité d’un module autour d’une même responsabilité. On cherche un **couplage faible** et une **cohésion forte** : on peut alors modifier ou remplacer un module sans effet en cascade.

## Les principes SOLID
| Lettre | Principe | Idée |
| S | Responsabilité unique | Une classe n’a qu’une raison de changer |
| O | Ouvert / fermé | Ouverte à l’extension, fermée à la modification |
| L | Substitution de Liskov | Un sous-type peut remplacer son type sans casser le programme |
| I | Ségrégation des interfaces | Plusieurs petites interfaces valent mieux qu’une grosse |
| D | Inversion des dépendances | Dépendre d’abstractions, pas d’implémentations concrètes |

## Styles architecturaux
- **Architecture en couches** : présentation, métier, accès aux données ; chaque couche n’appelle que celle du dessous.
- **MVC** (modèle, vue, contrôleur) : le modèle porte les données et la logique métier, la vue les affiche, le contrôleur reçoit les actions de l’utilisateur et coordonne.
- **Architecture hexagonale** (ports et adaptateurs) : le domaine métier est au centre et ne connaît ni la base de données ni l’interface ; il communique par des **ports** (interfaces) que des **adaptateurs** implémentent. On peut ainsi tester le métier sans infrastructure.
- **Architecture événementielle** : des composants publient des événements auxquels d’autres réagissent, ce qui les découple dans le temps et dans l’espace.
- **Monolithe et microservices** : un monolithe se déploie d’un bloc, ce qui est simple tant que l’équipe est petite. Les **microservices** découpent le système en petits services déployables indépendamment, mis à l’échelle séparément, mais au prix d’une complexité d’exploitation, de communications réseau (latence, pannes) et de difficultés de cohérence des données.

La **loi de Conway** dit que l’architecture d’un système reflète la structure de communication de l’organisation qui le produit.

## Patrons de conception
Le livre du « Gang of Four » (1994) décrit 23 patrons classés en trois familles :
- **créationnels** : Singleton (une seule instance), Fabrique (déléguer la création d’objets) ;
- **structurels** : Adaptateur (rendre une interface compatible avec celle qu’un client attend), Décorateur (ajouter un comportement dynamiquement) ;
- **comportementaux** : Observateur (notifier automatiquement les dépendants d’un changement d’état), Stratégie (encapsuler des algorithmes interchangeables).

> Un patron n’est pas une bibliothèque : c’est une solution éprouvée à un problème récurrent, à adapter au contexte, et qu’il ne faut pas appliquer par principe.

!> L’erreur classique : choisir les microservices parce que c’est la mode, pour une petite équipe et un produit qui ne passe pas à l’échelle. On hérite alors de toute la complexité distribuée sans en retirer les bénéfices.

## Cas pratique
*Situation.* Dans une boutique, la méthode **calculerFrais(commande)** contient une longue suite de tests sur le transporteur. À chaque nouveau transporteur, il faut modifier cette méthode. Que faire ?

*Analyse.* Cette méthode viole le principe ouvert / fermé : elle doit être modifiée à chaque extension. Elle mélange en outre plusieurs règles, donc plusieurs raisons de changer. Le patron **Stratégie** convient : on définit une interface **CalculFrais** avec une méthode **calculer(commande)**, et une classe par transporteur qui l’implémente. La commande reçoit la stratégie voulue et l’appelle sans connaître le transporteur (inversion des dépendances).

*Conclusion.* Ajouter un transporteur revient à écrire une nouvelle classe, sans toucher aux existantes : le code est ouvert à l’extension et fermé à la modification, chaque classe testable séparément.`,
          },
          questions: [
            ['Que dit le principe de responsabilité unique (S de SOLID) ?', ['Une classe n’a qu’une seule méthode', 'Une classe n’a qu’une raison de changer', 'Un projet n’a qu’une seule classe', 'Une classe ne peut avoir qu’un seul attribut'], 1, 'Chaque classe regroupe ce qui change pour une même raison, ce qui limite l’effet des modifications.'],
            ['Que dit l’inversion des dépendances (D de SOLID) ?', ['Les modules de haut niveau dépendent d’abstractions et non d’implémentations concrètes', 'Les dépendances doivent être inversées dans le fichier de configuration', 'Une classe ne peut dépendre d’aucune autre', 'Il faut supprimer les interfaces'], 0, 'Le métier dépend d’une interface ; c’est l’implémentation qui s’y conforme.'],
            ['Quelles propriétés vise une bonne architecture ?', ['Couplage fort et cohésion faible', 'Couplage faible et cohésion forte', 'Couplage faible et cohésion faible', 'Couplage fort et cohésion forte'], 1, 'Des modules cohérents et peu dépendants se modifient et se remplacent sans effet en cascade.'],
            ['À quoi sert le patron Observateur ?', ['À garantir une instance unique', 'À notifier automatiquement les objets dépendants d’un changement d’état', 'À créer des objets sans nommer leur classe', 'À convertir une interface en une autre'], 1, 'Un sujet notifie ses observateurs sans les connaître précisément.'],
            ['À quoi sert le patron Stratégie ?', ['À encapsuler des algorithmes interchangeables derrière une interface commune', 'À ajouter dynamiquement des responsabilités', 'À garantir une seule instance', 'À ordonner des événements'], 0, 'On change de comportement en changeant de stratégie, sans modifier le client.'],
            ['À quoi sert le patron Adaptateur ?', ['À copier un objet', 'À rendre une interface compatible avec celle qu’attend un client', 'À accélérer un algorithme', 'À journaliser les appels'], 1, 'Il traduit les appels d’une interface vers une autre, sans modifier le code existant.'],
            ['Que garantit le patron Singleton ?', ['Une seule instance de la classe et un point d’accès global', 'La copie profonde des objets', 'Le verrouillage des fichiers', 'L’absence de dépendances'], 0, 'Il limite l’instanciation à un seul objet, au prix d’un couplage global souvent critiqué.'],
            ['Quel est le principal coût des microservices ?', ['L’impossibilité de tester', 'La complexité d’exploitation et les communications réseau', 'L’impossibilité d’utiliser plusieurs langages', 'L’absence de déploiement indépendant'], 1, 'On gagne l’indépendance de déploiement, mais on gère un système distribué : latence, pannes partielles, cohérence.'],
            ['Dans le modèle MVC, que fait le contrôleur ?', ['Il stocke les données', 'Il reçoit les actions de l’utilisateur et coordonne modèle et vue', 'Il dessine l’interface', 'Il remplace la base de données'], 1, 'Le contrôleur traduit les actions en appels au modèle et choisit la vue à afficher.'],
            ['Que caractérise l’architecture hexagonale ?', ['Six couches obligatoires', 'Un domaine métier isolé de l’extérieur par des ports et des adaptateurs', 'L’usage exclusif de microservices', 'L’absence de tests'], 1, 'Le métier ne dépend d’aucune technologie : base, interface et services externes sont des adaptateurs interchangeables.'],
            ['Que dit la loi de Conway ?', ['L’architecture d’un système reflète la structure de communication de l’organisation', 'Tout logiciel finit par être réécrit', 'La puissance des machines double tous les deux ans', 'Le nombre de bogues est proportionnel aux lignes de code'], 0, 'Les frontières entre équipes tendent à devenir des frontières entre composants.'],
            ['Le principe ouvert / fermé dit qu’une classe doit être ouverte à la modification et fermée à l’extension.', ['Vrai', 'Faux'], 1, 'C’est l’inverse : ouverte à l’extension (on ajoute du comportement) et fermée à la modification (on ne réécrit pas l’existant).'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La conduite de projet',
          axe: 'Génie logiciel — 3e année',
          lecon: {
            titre: 'Planifier, suivre et maîtriser coûts, délais et risques',
            cours: `Un **projet** est un effort temporaire, avec un début et une fin, qui vise un résultat unique. La **conduite de projet** gère le **triangle coûts, délais, périmètre** (auquel on associe la qualité) : on ne peut pas améliorer l’un sans agir sur au moins un autre. Réduire le délai d’un projet exige de réduire le périmètre ou d’augmenter le coût.

## Les phases
Un projet classique suit : le **cadrage** (objectifs, parties prenantes, faisabilité, cahier des charges), la **planification**, l’**exécution**, le **suivi et la maîtrise**, la **clôture** (bilan, capitalisation). En démarche **prédictive** (cycle en V), le plan est détaillé au départ ; en démarche **agile**, il est révisé à chaque itération. Les deux vivent souvent ensemble : un cadrage global, des itérations en détail.

## Découper et ordonnancer
- Le **WBS** (Work Breakdown Structure, organigramme des tâches) découpe hiérarchiquement le projet en lots de travail jusqu’à des tâches estimables et attribuables.
- La **matrice RACI** assigne pour chaque tâche : **R**esponsable (réalise), **A**ccountable (rend des comptes, décide, un seul par tâche), **C**onsulté, **I**nformé.
- Le **réseau de tâches** (PERT) représente les dépendances. Le **chemin critique** est le chemin **le plus long** du début à la fin : sa durée est la durée minimale du projet. Un retard sur une tâche critique retarde tout le projet. Une tâche non critique dispose d’une **marge** : le retard qu’elle peut subir sans conséquence.
- Le **diagramme de Gantt** place les tâches sur un calendrier.

## Estimer
On estime rarement une durée par un seul chiffre. L’estimation **à trois points** combine une valeur optimiste O, la plus probable M et pessimiste P : durée estimée = **(O + 4M + P) / 6**. La moyenne pondérée tient compte de la dissymétrie des risques, les dépassements étant plus grands que les gains.

## Gérer les risques
Un **risque** est un événement incertain qui, s’il se produit, affecte les objectifs. On le caractérise par sa **probabilité** et son **impact** ; la **criticité** (ou exposition) est leur produit. Quatre traitements :
| Traitement | Exemple |
| Éviter | Renoncer à une technologie non maîtrisée |
| Réduire | Prototyper tôt pour lever une incertitude |
| Transférer | Souscrire une assurance, sous-traiter avec garantie |
| Accepter | Prévoir une réserve et ne rien faire d’autre |

On tient un **registre des risques**, revu régulièrement.

## Suivre par la valeur acquise
La méthode de la **valeur acquise** (EVM) compare, à une date donnée :
- **PV** (valeur planifiée) : le budget du travail prévu à cette date ;
- **EV** (valeur acquise) : le budget du travail réellement accompli ;
- **AC** (coût réel) : ce qui a vraiment été dépensé.

L’**indice de coût** CPI = EV / AC (inférieur à 1 : dépassement) et l’**indice de délai** SPI = EV / PV (inférieur à 1 : retard).

> Un projet n’est pas en retard parce qu’il a dépensé plus que prévu, ni en avance parce qu’il a dépensé moins : seule la comparaison avec l’avancement réel, la valeur acquise, renseigne.

!> L’erreur classique : croire qu’une tâche de Gantt qui glisse est toujours sans conséquence. Elle l’est seulement si le retard est inférieur à sa marge ; sur le chemin critique, tout retard se répercute sur la date de fin.

## Cas pratique
*Situation.* Tâches : A (3 jours), B (4 jours, après A), C (2 jours, après A), D (3 jours, après B et C). Par ailleurs, à une date donnée, pour un budget de 100 k€, on a PV = 40 k€, EV = 30 k€, AC = 36 k€.

*Analyse.* Chemin A, B, D : 3 + 4 + 3 = 10 jours. Chemin A, C, D : 3 + 2 + 3 = 8 jours. Le chemin critique est A, B, D et le projet dure 10 jours. C a une marge de 10 − 8 = 2 jours. Côté suivi : CPI = 30 / 36 ≈ 0,83 et SPI = 30 / 40 = 0,75.

*Conclusion.* Le projet dure au minimum 10 jours, et un retard de 2 jours sur C est sans effet. Le suivi révèle un dépassement de coût (CPI inférieur à 1) et un retard (SPI inférieur à 1) : il faut agir sur le périmètre, les ressources ou le planning.`,
          },
          questions: [
            ['Quelles sont les trois contraintes classiques du triangle de projet ?', ['Coût, délai, périmètre', 'Code, test, déploiement', 'Client, équipe, outil', 'Risque, qualité, documentation'], 0, 'Toute modification de l’une affecte au moins une autre ; la qualité s’y ajoute souvent.'],
            ['Que représente le chemin critique ?', ['Le chemin le plus court', 'Le chemin le plus long, qui fixe la durée minimale du projet', 'Le chemin le plus coûteux', 'Le chemin qui contient le plus de tâches'], 1, 'Un retard sur une tâche critique décale la fin du projet.'],
            ['Dans le cas pratique, quelle est la durée minimale du projet ?', ['8 jours', '9 jours', '10 jours', '12 jours'], 2, 'Le chemin A, B, D dure 3 + 4 + 3 = 10 jours.'],
            ['Dans le cas pratique, quelle est la marge de la tâche C ?', ['0 jour', '1 jour', '2 jours', '4 jours'], 2, 'Le chemin passant par C dure 8 jours contre 10 : la marge est de 2 jours.'],
            ['Avec O = 2, M = 5 et P = 14 jours, quelle est l’estimation à trois points (O + 4M + P) / 6 ?', ['5 jours', '6 jours', '7 jours', '9 jours'], 1, '(2 + 20 + 14) / 6 = 36 / 6 = 6 jours.'],
            ['Un risque a une probabilité de 0,3 et un impact de 50 k€. Quelle est sa criticité ?', ['15 k€', '20 k€', '50 k€', '0,3 k€'], 0, 'Criticité = probabilité × impact = 0,3 × 50 = 15 k€.'],
            ['Souscrire une assurance contre un risque relève de quel traitement ?', ['Éviter', 'Réduire', 'Transférer', 'Accepter'], 2, 'On reporte l’impact financier sur un tiers, sans supprimer le risque.'],
            ['Avec EV = 30 k€ et AC = 36 k€, que vaut le CPI et que dit-il ?', ['0,83 : le projet dépense plus que la valeur produite', '1,20 : le projet est en avance', '0,83 : le projet est en avance', '1,20 : le projet dépense moins que prévu'], 0, 'CPI = 30 / 36 ≈ 0,83, inférieur à 1 : on a dépensé 36 pour produire 30.'],
            ['Avec EV = 30 k€ et PV = 40 k€, que vaut le SPI et que dit-il ?', ['1,33 : le projet est en avance', '0,75 : le projet est en retard', '0,75 : le projet est en avance', '1,33 : le projet est en retard'], 1, 'SPI = 30 / 40 = 0,75, inférieur à 1 : on a accompli moins de travail que prévu.'],
            ['Que signifient les lettres de la matrice RACI ?', ['Responsable, Accountable, Consulté, Informé', 'Risque, Action, Coût, Impact', 'Réalisé, Approuvé, Contrôlé, Intégré', 'Rapide, Agile, Continu, Itératif'], 0, 'Elle précise pour chaque tâche qui réalise, qui décide, qui est consulté et qui est informé.'],
            ['Que fait un WBS ?', ['Il découpe hiérarchiquement le projet en lots de travail', 'Il calcule le coût réel', 'Il liste les risques', 'Il planifie les réunions'], 0, 'C’est la décomposition du travail jusqu’à des tâches estimables et attribuables.'],
            ['Retarder une tâche non critique de moins que sa marge retarde la fin du projet.', ['Vrai', 'Faux'], 1, 'La marge est précisément le retard toléré sans conséquence sur la date de fin.'],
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
