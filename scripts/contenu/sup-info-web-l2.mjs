// DÉVELOPPEMENT WEB — L2 INFO (licence d’informatique, 2e année).
// Matière `info-web`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-web',
  nom: 'Développement web',

  titreMigration: 'DÉVELOPPEMENT WEB L2 INFO — HTTP ET API REST, CÔTÉ SERVEUR, FORMULAIRES ET AUTHENTIFICATION, SÉCURITÉ WEB (4 chapitres)',

  motif: `Contenu de la matière info-web de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : le protocole HTTP et les API REST ; le côté serveur ; les formulaires, les sessions
et l’authentification ; la sécurité web (XSS, injections SQL, CSRF). Chaque chapitre : une leçon rédigée
au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le protocole HTTP et les API REST',
          axe: 'Développement web — 2e année',
          lecon: {
            titre: 'Requêtes, méthodes, codes de statut et conception d’une API REST',
            cours: `**HTTP** (HyperText Transfer Protocol) est le protocole applicatif du web. Il suit le modèle **client-serveur** : le client (navigateur, application mobile, script) envoie une **requête**, le serveur renvoie une **réponse**. HTTP est **sans état** : chaque requête est indépendante, le serveur ne garde pas de mémoire des échanges précédents (les sessions du chapitre suivant contournent cette limite). Les échanges sont protégés par **HTTPS**, c’est-à-dire HTTP au-dessus de TLS, qui chiffre et authentifie la connexion.

## Anatomie d’un échange
Une requête comprend une **ligne de requête** (méthode, chemin, version), des **en-têtes**, une ligne vide, puis un **corps** facultatif. Une réponse comprend une **ligne de statut** (version, code, message), des en-têtes et un corps. En-têtes courants : **Content-Type** (format du corps, par exemple application/json), **Accept** (formats souhaités par le client), **Authorization** (justificatifs d’identité), **Cache-Control** (règles de mise en cache), **Location** (adresse d’une ressource créée ou d’une redirection).

## Les méthodes
| Méthode | Usage | Sûre | Idempotente |
| GET | lire une ressource | oui | oui |
| POST | créer une ressource ou déclencher un traitement | non | non |
| PUT | remplacer entièrement une ressource | non | oui |
| PATCH | modifier partiellement une ressource | non | pas garanti |
| DELETE | supprimer une ressource | non | oui |

Une méthode est **sûre** si elle ne modifie pas l’état du serveur, et **idempotente** si la répéter produit le même effet qu’un seul appel : supprimer deux fois la même ressource la laisse supprimée. Répéter un POST peut au contraire créer deux ressources.

## Les codes de statut
Le premier chiffre donne la famille.
| Famille | Sens | Exemples |
| 2xx | succès | 200 OK, 201 Created, 204 No Content |
| 3xx | redirection | 301 déplacée définitivement, 302 temporairement, 304 non modifiée |
| 4xx | erreur du client | 400 requête invalide, 401 non authentifié, 403 interdit, 404 introuvable, 409 conflit, 422 données non traitables |
| 5xx | erreur du serveur | 500 erreur interne, 502 mauvaise passerelle, 503 service indisponible |

Il ne faut pas confondre **401** (le client n’est pas identifié) et **403** (il est identifié, mais n’a pas le droit).

## Le style REST
**REST** est un style d’architecture pour les API web. Les principes essentiels : les **ressources** (utilisateurs, commandes…) sont identifiées par des **URL** en noms au pluriel ; les **méthodes HTTP** expriment l’action ; les échanges sont **sans état** ; les représentations sont le plus souvent en **JSON** ; les codes de statut disent le résultat. Les URL désignent des choses, pas des verbes : on écrit **DELETE /commandes/7** et non « GET /supprimerCommande ». Une collection s’imbrique naturellement : **GET /clients/12/commandes** liste les commandes du client 12.

## Navigateurs et origines
La **politique de même origine** (schéma, domaine et port identiques) empêche une page d’une origine de lire les réponses d’une autre. Le mécanisme **CORS** permet à un serveur d’autoriser explicitement d’autres origines, par l’en-tête **Access-Control-Allow-Origin**.

> Une bonne API REST se lit comme une phrase : une méthode (le verbe), une URL (le nom), un code de statut (le résultat).

!> L’erreur classique : répondre 200 avec un message d’erreur dans le corps. Le client, les caches et les outils de supervision se fient au code de statut.

## Cas pratique
*Situation.* Concevoir l’interface d’une API de gestion de tâches.

*Analyse.* Créer une tâche : **POST /taches** avec un corps JSON ; réponse **201 Created** accompagnée d’un en-tête Location pointant vers **/taches/42**. La lire : **GET /taches/42** donne 200, ou 404 si elle n’existe pas. La remplacer : **PUT /taches/42** donne 200 ou 204. La supprimer : **DELETE /taches/42** donne 204 sans corps. Un corps mal formé donne 400 (ou 422 s’il est bien formé mais invalide) ; un appel sans identification donne 401, et un appel sur la tâche d’un autre utilisateur donne 403.

*Conclusion.* Avec deux URL-types, quatre méthodes et une poignée de codes, l’API est prévisible : un développeur qui connaît HTTP la devine sans lire de documentation. Le caractère idempotent de PUT et de DELETE autorise en outre un client à réessayer sans risque après une coupure réseau.`,
          },
          questions: [
            ['Quelle méthode HTTP est à la fois sûre et idempotente ?', ['POST', 'GET', 'DELETE', 'PATCH'], 1, 'GET ne modifie pas l’état du serveur (sûre) et donne le même résultat s’il est répété (idempotente).'],
            ['Quel code de statut indique qu’une ressource demandée n’existe pas ?', ['200', '301', '404', '500'], 2, '404 Not Found signale une ressource introuvable.'],
            ['Quel code est le plus adapté après la création réussie d’une ressource par POST ?', ['200', '201', '204', '302'], 1, '201 Created indique la création, généralement avec un en-tête Location.'],
            ['Un utilisateur connecté tente d’accéder à une page réservée aux administrateurs. Quel code convient ?', ['401', '403', '404', '500'], 1, 'Il est identifié mais n’a pas le droit : 403 Forbidden. Le 401 concerne l’absence d’identification.'],
            ['Quelle URL et méthode respectent le mieux les conventions REST pour supprimer la commande 7 ?', ['GET /supprimerCommande?id=7', 'POST /commandes/supprimer/7', 'DELETE /commandes/7', 'GET /commandes/7/delete'], 2, 'L’URL désigne la ressource et la méthode DELETE exprime l’action.'],
            ['Laquelle de ces méthodes est idempotente ?', ['POST', 'PUT', 'Aucune méthode n’est idempotente', 'POST et PUT à la fois'], 1, 'Remplacer une ressource par la même représentation plusieurs fois donne toujours le même état ; POST peut créer des doublons.'],
            ['Que signifie « sans état » pour HTTP et REST ?', ['Le serveur n’utilise jamais de base de données', 'Chaque requête contient tout ce qu’il faut pour être traitée, sans mémoire du client côté serveur', 'Le client ne peut pas envoyer de corps', 'Aucun cookie n’existe'], 1, 'Le serveur ne s’appuie pas sur le contexte des requêtes précédentes ; l’identification doit être renvoyée à chaque requête.'],
            ['Quel code répond normalement à une suppression réussie qui ne renvoie aucun contenu ?', ['204', '201', '404', '301'], 0, '204 No Content : succès sans corps.'],
            ['À quoi sert l’en-tête Content-Type ?', ['À indiquer la taille de la réponse', 'À indiquer le format du corps du message', 'À fixer la durée du cache', 'À authentifier l’utilisateur'], 1, 'Par exemple application/json ou text/html pour dire comment interpréter le corps.'],
            ['Un code de statut 503 signifie…', ['La ressource est introuvable', 'La requête du client est invalide', 'Le serveur est temporairement indisponible', 'La ressource a été déplacée'], 2, 'La famille 5xx désigne une erreur côté serveur ; 503 : service indisponible.'],
            ['Quel code indique qu’une ressource a été déplacée de façon définitive ?', ['301', '302', '304', '410'], 0, '301 Moved Permanently, contre 302 pour un déplacement temporaire.'],
            ['Quel mécanisme permet à un serveur d’autoriser une page d’une autre origine à lire ses réponses ?', ['TLS', 'DNS', 'CORS', 'REST'], 2, 'CORS, via l’en-tête Access-Control-Allow-Origin, assouplit la politique de même origine du navigateur.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le côté serveur',
          axe: 'Développement web — 2e année',
          lecon: {
            titre: 'Routage, middlewares, templates et architecture d’une application web',
            cours: `Le **côté serveur** (ou « back-end ») est le programme qui reçoit les requêtes HTTP, applique la logique métier, accède aux données et renvoie une réponse. Contrairement au code JavaScript du navigateur, qui est visible et modifiable par l’utilisateur, le code serveur s’exécute sur une machine contrôlée par le développeur : c’est là que doivent résider les **règles de sécurité** et les **secrets**.

## Un serveur minimal avec Node.js et Express
Node.js exécute du JavaScript hors du navigateur ; **Express** est un cadriciel (framework) minimaliste pour construire des serveurs HTTP. Un serveur se construit en quelques lignes : **const express = require('express')**, puis **const app = express()**, des routes, et **app.listen(3000)** pour écouter sur le port 3000. Le même schéma existe dans d’autres langages (Flask ou Django en Python, Spring en Java, Laravel en PHP).

## Le routage
Une **route** associe une méthode HTTP et un chemin à une fonction. Par exemple **app.get('/produits/:id', (req, res) => { ... })** répond aux requêtes GET sur /produits/42. Le segment **:id** est un paramètre de chemin, lu avec **req.params.id** (toujours une **chaîne**, ici « 42 »). Les paramètres de requête, après le point d’interrogation, se lisent avec **req.query** : pour /recherche?q=chat, **req.query.q** vaut « chat ». Le corps JSON d’un POST se lit avec **req.body**, à condition d’avoir installé l’analyseur **app.use(express.json())**. On répond avec **res.json(donnees)** ou **res.send(texte)**, et l’on règle le statut avec **res.status(404)**. Une requête qui ne correspond à aucune route reçoit par défaut une réponse **404**.

## Les middlewares
Un **middleware** est une fonction de la forme **(req, res, next)** qui s’intercale entre la requête et la route : journalisation, analyse du corps, authentification, gestion d’erreurs. Il doit soit **répondre**, soit appeler **next()** pour passer au suivant ; sinon la requête reste **en attente**. L’**ordre de déclaration compte** : une route déclarée avant un middleware d’authentification n’est pas protégée par lui.

## Architecture en couches
Le modèle **MVC** sépare les responsabilités : le **modèle** gère les données et les règles métier, la **vue** produit la présentation (HTML, JSON), le **contrôleur** reçoit la requête, appelle le modèle et choisit la vue. Cette séparation facilite les tests et le remplacement d’une couche (changer de base de données sans toucher aux routes).

## Rendu côté serveur ou côté client
Avec le **rendu côté serveur**, le serveur assemble une page HTML complète à partir d’un **gabarit** (template) et de données : le premier affichage est rapide et bien lu par les moteurs de recherche. Avec une **application monopage** (SPA), le serveur envoie surtout du JSON et le navigateur construit l’interface en JavaScript : la navigation est fluide, mais le premier chargement est plus lourd. Beaucoup d’applications combinent les deux.

## Bonnes pratiques
- Les **secrets** (mots de passe de base de données, clés d’API) ne figurent **jamais** dans le code versionné : on les lit dans des **variables d’environnement**, par exemple **process.env.PORT**.
- Node.js exécute le JavaScript sur un seul fil, avec une **boucle d’événements** : les opérations d’entrée-sortie (base, fichiers, réseau) sont **asynchrones et non bloquantes**, mais un **calcul long** bloque tous les autres clients.
- Toute donnée venant du client est **non fiable** et doit être **validée côté serveur**.

> Le serveur est la seule frontière de confiance : tout ce qui s’exécute chez le client peut être modifié.

!> L’erreur classique : placer un contrôle de droits uniquement dans le JavaScript du navigateur. Un utilisateur peut l’ignorer en envoyant directement la requête.

## Cas pratique
*Situation.* Écrire la logique d’une route qui renvoie un produit par son identifiant.

*Analyse.* La route est **app.get('/produits/:id', ...)**. Le contrôleur lit **req.params.id**, convertit l’identifiant en nombre, interroge la base, puis répond. Si la base ne renvoie rien, on appelle **res.status(404).json({ erreur: 'Produit introuvable' })** ; sinon on appelle **res.json(produit)**. Un middleware d’authentification déclaré avant cette route garantit que seuls les clients connectés y accèdent. La chaîne de connexion à la base est lue dans une variable d’environnement.

*Conclusion.* Chaque couche a un rôle : le routage choisit la fonction, le middleware contrôle l’accès, le contrôleur orchestre, le modèle interroge la base. Le même contrôleur pourrait renvoyer du JSON à une SPA ou une page HTML à un navigateur.`,
          },
          questions: [
            ['Où s’exécute le code d’un serveur Express ?', ['Dans le navigateur de l’utilisateur', 'Sur la machine qui héberge le serveur', 'Dans la carte réseau du client', 'Uniquement dans le DNS'], 1, 'Le code serveur s’exécute sur le serveur ; l’utilisateur n’en voit que les réponses.'],
            ['Pour une requête GET sur /produits/42 et la route /produits/:id, que vaut req.params.id ?', ['Le nombre entier 42', 'La chaîne « 42 »', 'Le booléen vrai', 'La valeur undefined'], 1, 'Les paramètres de chemin sont toujours des chaînes de caractères ; il faut les convertir si nécessaire.'],
            ['Pour la requête GET /recherche?q=chat, comment lit-on la valeur de q ?', ['req.params.q', 'req.query.q', 'req.body.q', 'res.query.q'], 1, 'Les paramètres situés après le point d’interrogation sont dans req.query.'],
            ['Que se passe-t-il si un middleware ne répond pas et n’appelle pas next() ?', ['La requête passe à la route suivante', 'La requête reste en attente', 'Le serveur redémarre', 'Un code 200 est renvoyé automatiquement'], 1, 'Sans réponse ni appel de next(), la chaîne s’arrête et le client attend.'],
            ['À quoi sert app.use(express.json()) ?', ['À envoyer une réponse JSON', 'À analyser le corps JSON des requêtes et le placer dans req.body', 'À chiffrer les réponses', 'À ouvrir une base de données'], 1, 'Ce middleware transforme le corps JSON reçu en objet JavaScript.'],
            ['Dans le modèle MVC, que fait le contrôleur ?', ['Il stocke les données en base', 'Il reçoit la requête, appelle le modèle et choisit la vue', 'Il dessine l’interface graphique', 'Il compile le code'], 1, 'Le contrôleur orchestre : il fait le lien entre la requête, le modèle et la vue.'],
            ['Quel est l’avantage principal du rendu côté serveur ?', ['Il supprime tout besoin de HTTP', 'La page arrive déjà construite : premier affichage rapide et lisible par les moteurs de recherche', 'Il rend le code visible dans le navigateur', 'Il évite d’utiliser une base de données'], 1, 'Le HTML complet est envoyé tel quel, sans attendre l’exécution d’un script pour construire la page.'],
            ['Où doit-on placer le mot de passe de la base de données d’une application ?', ['Dans le code source versionné publiquement', 'Dans une variable d’environnement hors du dépôt', 'Dans le HTML de la page d’accueil', 'Dans un commentaire du code'], 1, 'Les secrets restent hors du code versionné ; les variables d’environnement sont la solution usuelle.'],
            ['Pourquoi un calcul très long dans une route Node.js pénalise-t-il tous les clients ?', ['Parce que Node.js exécute le JavaScript sur un seul fil', 'Parce que HTTP est sans état', 'Parce que chaque client a son serveur', 'Parce que res.json est lent'], 0, 'Tant que le calcul occupe l’unique fil, la boucle d’événements ne peut traiter aucune autre requête.'],
            ['Quel code de statut convient pour un produit absent de la base ?', ['200', '404', '500', '301'], 1, 'Le client demande une ressource qui n’existe pas : 404, avec res.status(404).'],
            ['Une route est déclarée avant le middleware d’authentification. Est-elle protégée par ce middleware ?', ['Oui, l’ordre n’a pas d’importance', 'Non, car l’ordre de déclaration détermine l’ordre d’exécution', 'Oui, mais seulement pour les requêtes POST', 'Non, car les middlewares ne protègent jamais rien'], 1, 'Express applique les middlewares dans l’ordre où ils sont déclarés ; une route placée avant eux leur échappe.'],
            ['Que renvoie par défaut Express pour un POST sur /produits/5 alors que seule une route GET /produits/:id existe ?', ['Une réponse 404', 'Une réponse 200 vide', 'Le contenu de la route GET', 'Une réponse 201'], 0, 'Aucune route ne correspond à la fois à la méthode et au chemin : la réponse par défaut est 404.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les formulaires, les sessions et l’authentification',
          axe: 'Développement web — 2e année',
          lecon: {
            titre: 'Transmettre des données, se souvenir d’un utilisateur, prouver son identité',
            cours: `Les **formulaires** sont le principal moyen d’envoyer des données d’un utilisateur à un serveur. Comme HTTP est sans état, le serveur doit en outre **reconnaître** l’utilisateur d’une requête à l’autre : c’est le rôle des cookies et des sessions.

## Les formulaires
Une balise form déclare une **méthode** (**method="get"** ou **method="post"**) et une **destination** (**action**). Chaque champ possède un nom et une valeur.
- **GET** place les données dans l’**URL** : elles sont visibles, enregistrées dans l’historique et les journaux, limitées en taille. Il convient aux recherches et aux filtres, qui ne modifient rien.
- **POST** place les données dans le **corps** de la requête : il convient aux **mots de passe**, aux créations et aux modifications. Pour envoyer un fichier, on utilise **enctype="multipart/form-data"**.

La **validation côté client** (attributs required, type, pattern) améliore le confort de l’utilisateur, mais n’apporte **aucune sécurité** : elle se contourne en envoyant la requête directement. La **validation côté serveur** est obligatoire.

## Cookies et sessions
Un **cookie** est une petite donnée que le serveur envoie dans l’en-tête **Set-Cookie** et que le navigateur renvoie ensuite à chaque requête vers ce site. Une **session** associe à chaque visiteur un **identifiant aléatoire** (stocké dans un cookie) ; les **données de session** (utilisateur connecté, panier…) restent **côté serveur**, en mémoire ou en base. Le client ne détient donc qu’un identifiant, et non les données.

Les attributs de sécurité d’un cookie de session :
| Attribut | Effet |
| **HttpOnly** | le cookie est inaccessible au JavaScript : un vol par XSS devient plus difficile |
| **Secure** | le cookie n’est envoyé que par HTTPS |
| **SameSite** (Lax ou Strict) | le cookie n’est pas joint aux requêtes provenant d’autres sites : première défense contre le CSRF |
| **Max-Age** ou **Expires** | durée de vie du cookie |

## Authentification et autorisation
L’**authentification** établit **qui** est l’utilisateur (mot de passe, clé, second facteur) ; l’**autorisation** décide **ce qu’il a le droit de faire**. Un échec d’authentification donne un 401, un échec d’autorisation un 403.

### Stocker les mots de passe
On ne stocke **jamais** un mot de passe en clair ni chiffré de façon réversible, mais son **empreinte** produite par une fonction de hachage **lente et salée** (**bcrypt**, **scrypt**, **Argon2**). Un **sel** est une valeur aléatoire propre à chaque utilisateur, ajoutée avant le hachage : deux utilisateurs ayant le même mot de passe obtiennent des empreintes différentes, ce qui neutralise les tables précalculées. À la connexion, on recalcule l’empreinte du mot de passe saisi et on la compare à celle qui est stockée.

### Le jeton JWT
Un **JWT** (JSON Web Token) est un jeton **signé** contenant des informations (identifiant, expiration). Le serveur peut vérifier la signature sans consulter de base de données, d’où des API « sans état ». Mais un JWT est **signé, non chiffré** : toute personne qui le possède peut **lire** son contenu ; on n’y place donc aucun secret. Un jeton volé reste valable jusqu’à son expiration, d’où des durées de vie courtes.

### Bonnes pratiques
- Après une connexion réussie, **régénérer l’identifiant de session** pour empêcher la **fixation de session**.
- Répondre « identifiant ou mot de passe incorrect » sans dire lequel des deux est faux, pour ne pas révéler quels comptes existent.
- Servir tout le site en **HTTPS** et limiter les tentatives de connexion.

> L’identifiant de session est une clé : celui qui la possède se fait passer pour l’utilisateur. Toute la sécurité d’une session tient à la protection de cet identifiant.

!> L’erreur classique : croire qu’un champ « required » en HTML suffit à valider une entrée. Le serveur doit revérifier toutes les données.

## Cas pratique
*Situation.* Décrire la séquence d’une connexion sur un site à sessions.

*Analyse.* Le navigateur envoie les champs par **POST** sur /connexion, en HTTPS. Le serveur retrouve l’utilisateur, hache le mot de passe saisi avec le sel enregistré et compare les empreintes. S’il y a égalité, il crée une session, **régénère** son identifiant et renvoie un en-tête Set-Cookie avec **HttpOnly**, **Secure** et **SameSite=Lax**. Chaque requête suivante porte ce cookie ; le serveur retrouve la session et sait qui parle. En cas d’échec, il répond par un message neutre et un code 401.

*Conclusion.* Aucune donnée sensible n’est conservée côté client, le mot de passe n’est stocké qu’à l’état d’empreinte salée, et le cookie est protégé contre la lecture par un script, l’écoute réseau et l’emploi depuis un autre site.`,
          },
          questions: [
            ['Quelle méthode de formulaire convient pour envoyer un mot de passe ?', ['GET, car les données sont dans l’URL', 'POST, car les données sont dans le corps de la requête', 'Aucune des deux', 'GET, car c’est plus rapide'], 1, 'Avec GET, le mot de passe apparaîtrait dans l’URL, l’historique et les journaux ; POST le place dans le corps.'],
            ['Dans une session classique, où sont stockées les données de la session ?', ['Dans le cookie, en clair', 'Côté serveur, le client ne détenant qu’un identifiant', 'Dans l’URL', 'Dans le DNS'], 1, 'Le cookie contient un identifiant aléatoire ; les données restent sur le serveur.'],
            ['Que fait l’attribut HttpOnly d’un cookie ?', ['Il impose HTTPS', 'Il rend le cookie inaccessible au JavaScript de la page', 'Il empêche le cookie d’expirer', 'Il chiffre le cookie'], 1, 'Un script injecté ne peut donc pas lire le cookie de session.'],
            ['Que fait l’attribut Secure d’un cookie ?', ['Le cookie n’est envoyé que sur une connexion HTTPS', 'Le cookie est chiffré dans le navigateur', 'Le cookie est supprimé à la fermeture', 'Le cookie est inaccessible au serveur'], 0, 'Secure interdit l’envoi du cookie sur une connexion HTTP non chiffrée.'],
            ['Contre quelle attaque SameSite protège-t-il principalement ?', ['L’injection SQL', 'Le CSRF', 'Le déni de service', 'Le hachage faible'], 1, 'Le cookie n’est pas joint aux requêtes initiées depuis un autre site, ce qui gêne les requêtes forgées.'],
            ['Comment doit-on stocker un mot de passe ?', ['En clair, dans la base', 'Chiffré avec une clé conservée dans le même dépôt', 'Sous forme d’une empreinte lente et salée (bcrypt, Argon2)', 'Dans un cookie du navigateur'], 2, 'On ne conserve que l’empreinte, calculée par une fonction conçue pour être lente et salée.'],
            ['À quoi sert le sel d’un mot de passe ?', ['À raccourcir l’empreinte', 'À rendre les empreintes différentes pour deux mots de passe identiques et contrer les tables précalculées', 'À chiffrer la connexion', 'À éviter l’expiration du cookie'], 1, 'Le sel est aléatoire et propre à chaque utilisateur : l’attaquant doit casser chaque empreinte séparément.'],
            ['Quelle est la différence entre authentification et autorisation ?', ['Aucune, ce sont deux noms du même mécanisme', 'L’authentification établit qui est l’utilisateur ; l’autorisation détermine ce qu’il peut faire', 'L’autorisation précède toujours l’authentification', 'L’authentification ne concerne que les administrateurs'], 1, 'Identifier l’utilisateur et décider de ses droits sont deux étapes distinctes.'],
            ['Un JWT est signé mais non chiffré. Que doit-on en conclure ?', ['On peut y placer des mots de passe en toute sécurité', 'Toute personne qui le possède peut lire son contenu : il ne doit contenir aucun secret', 'Il ne peut jamais être falsifié ni volé', 'Il ne peut être lu que par le serveur'], 1, 'La signature garantit l’intégrité, pas la confidentialité : le contenu est simplement encodé.'],
            ['La validation HTML d’un formulaire (required, pattern) suffit-elle à garantir la qualité des données ?', ['Oui, le navigateur est fiable', 'Non : on peut envoyer la requête sans passer par le formulaire, la validation serveur est indispensable', 'Oui, si le site utilise HTTPS', 'Seulement pour les champs numériques'], 1, 'Le client est sous le contrôle de l’utilisateur, donc de l’attaquant éventuel.'],
            ['Pourquoi répond-on « identifiant ou mot de passe incorrect » sans préciser lequel ?', ['Pour économiser de la bande passante', 'Pour ne pas révéler l’existence d’un compte à un attaquant', 'Parce que HTTP l’impose', 'Pour accélérer le hachage'], 1, 'Un message précis permettrait d’énumérer les comptes existants.'],
            ['Que faut-il faire de l’identifiant de session après une authentification réussie ?', ['Le conserver tel quel', 'Le régénérer pour empêcher la fixation de session', 'Le placer dans l’URL', 'Le publier dans la page'], 1, 'Un identifiant connu d’un attaquant avant la connexion ne doit pas devenir un identifiant authentifié.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La sécurité web : XSS, injections SQL, CSRF',
          axe: 'Développement web — 2e année',
          lecon: {
            titre: 'Comprendre et empêcher les trois attaques les plus courantes',
            cours: `La plupart des failles web viennent d’une même faute : **faire confiance à une donnée venant de l’utilisateur**. Trois attaques classiques figurent parmi celles que décrit l’OWASP, organisme de référence : les **injections**, dont l’injection SQL, le **XSS** (cross-site scripting) et le **CSRF** (cross-site request forgery).

## Le XSS : injecter du script dans une page
Dans une attaque **XSS**, l’attaquant parvient à faire exécuter son propre JavaScript dans le navigateur d’une victime, avec les droits de la page visitée : il peut lire des données affichées, agir au nom de l’utilisateur, voler un jeton accessible au script. Trois variantes :
- **XSS stockée** : le script est enregistré en base (commentaire, profil) et servi à tous les visiteurs, donc **persistant**.
- **XSS réfléchie** : le script est contenu dans un lien et renvoyé immédiatement dans la page par le serveur.
- **XSS basée sur le DOM** : le script de la page lui-même insère une donnée non fiable dans le DOM.

**Défenses.** La principale : **échapper** les données à l’affichage selon leur contexte (HTML, attribut, URL, script), de sorte que les caractères spéciaux soient affichés comme du texte et non interprétés. Côté JavaScript, on insère du texte avec **textContent**, alors que **innerHTML** interprète le HTML et est dangereux avec des données non fiables. Les cadriciels modernes échappent par défaut. En complément, une **politique de sécurité du contenu** (en-tête **Content-Security-Policy**) restreint les sources de scripts autorisées, et **HttpOnly** protège le cookie de session.

## L’injection SQL : détourner une requête
Une **injection SQL** survient quand on construit une requête en **concaténant** une saisie utilisateur. Si le code assemble la requête SELECT nom FROM users WHERE nom = ' suivie de la saisie puis d’une apostrophe, la saisie « ' OR '1'='1 » rend la condition **toujours vraie** et renvoie tous les utilisateurs. Selon les droits, l’attaquant peut aussi lire d’autres tables, modifier ou supprimer des données.

**Défense : les requêtes préparées** (ou paramétrées). La requête, avec des emplacements pour les valeurs, est envoyée au serveur de base de données **séparément** des valeurs : celles-ci sont toujours traitées comme des **données**, jamais comme du code SQL. Elles sont préférables à l’échappement manuel, fragile. S’y ajoutent le **principe du moindre privilège** (le compte de base de données de l’application n’a pas le droit de supprimer des tables) et la validation des entrées.

## Le CSRF : faire agir un utilisateur à son insu
Le navigateur **joint automatiquement les cookies** d’un site à toute requête vers ce site, même déclenchée depuis une autre page. Une page malveillante peut donc provoquer, depuis le navigateur d’un utilisateur connecté à sa banque, une requête de virement qui part avec son cookie de session. L’attaquant ne voit pas la réponse, mais l’action est exécutée avec l’identité de la victime. Le CSRF n’a **pas besoin** d’injecter de script dans le site cible : il exploite la confiance du site dans le navigateur.

**Défenses.** Un **jeton anti-CSRF** : valeur aléatoire propre à la session, placée dans chaque formulaire et vérifiée par le serveur, qu’une autre origine ne peut pas deviner. L’attribut **SameSite** des cookies. La vérification des en-têtes **Origin** ou **Referer**. Et l’emploi de méthodes appropriées : un GET ne doit jamais modifier de données.

| Attaque | Cause | Défense principale |
| XSS | donnée non fiable affichée sans échappement | échappement à la sortie, CSP |
| Injection SQL | requête construite par concaténation | requêtes préparées |
| CSRF | cookies joints automatiquement | jeton anti-CSRF, SameSite |

> Séparer systématiquement le code des données : c’est le principe commun à l’échappement HTML et aux requêtes préparées.

!> L’erreur classique : croire qu’HTTPS protège de ces attaques. Il chiffre le transport, mais n’empêche ni l’injection de script, ni la concaténation SQL, ni le CSRF.

## Cas pratique
*Situation.* Un site affiche des commentaires et cherche des membres par leur nom. Un audit relève trois défauts : les commentaires sont insérés avec innerHTML, la recherche concatène la saisie dans la requête SQL, et l’action « changer l’adresse e-mail » est un simple formulaire POST sans jeton.

*Analyse.* Le premier défaut permet une XSS stockée : un commentaire contenant un script s’exécutera chez tous les lecteurs ; on le corrige en insérant du texte avec **textContent** ou en échappant à l’affichage, et l’on ajoute une CSP. Le deuxième permet l’injection SQL ; on le corrige par une **requête préparée** et un compte de base aux droits limités. Le troisième permet un CSRF : une page tierce peut soumettre le formulaire avec le cookie de la victime ; on ajoute un **jeton anti-CSRF** et un cookie **SameSite**.

*Conclusion.* Chaque correctif sépare ce qui est du code de ce qui est une donnée, ou prouve que la requête vient bien du site lui-même.`,
          },
          questions: [
            ['Que permet une attaque XSS ?', ['Exécuter le script de l’attaquant dans le navigateur d’une victime, sur le site visité', 'Lire directement le disque du serveur', 'Changer l’adresse IP du serveur', 'Casser le chiffrement TLS'], 0, 'Le script injecté s’exécute avec les droits de la page vulnérable.'],
            ['Quelle est la défense principale contre le XSS ?', ['Échapper les données non fiables à l’affichage selon leur contexte', 'Utiliser HTTPS', 'Allonger les mots de passe', 'Désactiver les cookies'], 0, 'Les caractères spéciaux sont alors affichés comme du texte et ne sont pas interprétés comme du code.'],
            ['Pour insérer dans une page un texte fourni par l’utilisateur, quelle propriété DOM est la plus sûre ?', ['innerHTML', 'outerHTML', 'textContent', 'document.write'], 2, 'textContent insère du texte brut sans interpréter de balises ; innerHTML les interprète.'],
            ["Que produit la saisie ' OR '1'='1 dans une requête SQL construite par concaténation ?", ['Elle provoque toujours une erreur', 'Elle rend la condition toujours vraie et renvoie toutes les lignes', 'Elle chiffre la table', 'Elle ferme la connexion'], 1, 'La condition ajoutée est vraie pour toutes les lignes, ce qui contourne le filtre voulu.'],
            ['Quelle est la défense principale contre l’injection SQL ?', ['Les requêtes préparées (paramétrées)', 'Un champ plus court', 'Le chiffrement du disque', 'Une police de caractères différente'], 0, 'Les valeurs sont transmises séparément de la requête et ne peuvent être interprétées comme du SQL.'],
            ['Pourquoi les requêtes préparées valent-elles mieux que l’échappement manuel ?', ['Elles séparent structurellement le code SQL des données', 'Elles s’exécutent sur le client', 'Elles évitent d’avoir une base de données', 'Elles rendent HTTPS inutile'], 0, 'Aucune donnée ne peut modifier la structure de la requête, quel que soit son contenu.'],
            ['Sur quel comportement du navigateur repose le CSRF ?', ['Il joint automatiquement les cookies d’un site à toute requête vers ce site', 'Il exécute tous les scripts de la page', 'Il stocke les mots de passe en clair', 'Il désactive TLS'], 0, 'Une page tierce peut ainsi déclencher une requête portant le cookie de session de la victime.'],
            ['Quel mécanisme protège contre le CSRF ?', ['Un jeton anti-CSRF vérifié par le serveur', 'Un filtre sur les apostrophes', 'Le hachage des mots de passe', 'La compression des réponses'], 0, 'Une page d’une autre origine ne peut pas connaître la valeur aléatoire attendue.'],
            ['Quelle XSS persiste en base de données et touche tous les visiteurs ?', ['La XSS réfléchie', 'La XSS stockée', 'La XSS basée sur le DOM', 'Aucune des trois'], 1, 'La XSS stockée est enregistrée côté serveur, par exemple dans un commentaire, puis servie à chacun.'],
            ['Que fait l’en-tête Content-Security-Policy ?', ['Il restreint les sources dont la page peut charger et exécuter des scripts', 'Il chiffre le corps de la réponse', 'Il fixe la durée du cache', 'Il authentifie l’utilisateur'], 0, 'Il limite l’impact d’une XSS en bloquant les scripts de provenance non autorisée.'],
            ['HTTPS protège-t-il contre l’injection SQL ?', ['Oui, car il chiffre tout', 'Non : il protège le transport, pas la construction des requêtes', 'Oui, mais seulement le jeudi', 'Oui, avec un certificat gratuit'], 1, 'L’injection se produit dans le code serveur, après le déchiffrement de la requête.'],
            ['Que signifie le principe du moindre privilège pour le compte de base de données d’une application ?', ['Il a tous les droits, pour simplifier', 'Il ne dispose que des droits strictement nécessaires', 'Il n’a aucun mot de passe', 'Il est partagé avec tous les utilisateurs'], 1, 'Limiter les droits restreint les dégâts en cas d’injection ou de compromission.'],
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
