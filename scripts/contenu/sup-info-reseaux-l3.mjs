// RÉSEAUX — L3 INFO (licence d’informatique, 3e année).
// Matière `info-reseaux`, classe « L3 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-reseaux',
  nom: 'Réseaux',

  titreMigration: 'RÉSEAUX L3 INFO — ROUTAGE, DNS ET HTTP, SÉCURITÉ ET TLS, SOCKETS (4 chapitres)',

  motif: `Contenu de la matière info-reseaux de la licence d’informatique,
troisième année (classe « L3 info »).

Quatre chapitres : le routage ; DNS, HTTP et les protocoles applicatifs ; la sécurité des
réseaux (chiffrement et TLS) ; la programmation par sockets. Chaque chapitre : une leçon rédigée
au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le routage',
          axe: 'Réseaux — 3e année',
          lecon: {
            titre: 'Acheminer un paquet à travers plusieurs réseaux',
            cours: `Le **routage** est la fonction de la couche réseau qui détermine le chemin d’un paquet IP depuis sa source jusqu’à sa destination à travers de nombreux réseaux. Un **routeur** relie plusieurs réseaux : pour chaque paquet reçu, il consulte sa **table de routage**, choisit l’interface de sortie et le prochain équipement (le **prochain saut**), puis retransmet. Il ne connaît pas le chemin complet : chaque routeur décide localement. On distingue le **routage** (construire les tables) de la **commutation** ou **retransmission** (appliquer la table à chaque paquet).

## La table de routage
Une entrée associe un **préfixe** de destination (adresse et masque, noté par exemple 192.168.10.0/24) à un **prochain saut** et à une **interface**, avec une **métrique** qui exprime le coût de la route. Le routeur applique la règle du **plus long préfixe** (longest prefix match) : parmi toutes les entrées qui contiennent l’adresse de destination, il retient celle dont le masque est le **plus long**, donc la plus spécifique. La **route par défaut**, notée **0.0.0.0/0**, correspond à toutes les adresses (préfixe de longueur 0) et sert quand rien de plus précis n’existe. Les entrées proviennent de réseaux **directement connectés**, de routes **statiques** configurées à la main (simples et sûres, mais peu adaptables) ou de routes **dynamiques** apprises par un protocole.

À chaque saut, le routeur décrémente le champ **TTL** (durée de vie) de l’en-tête IP et détruit le paquet quand il atteint 0, ce qui limite l’effet des boucles de routage. Il ne modifie pas les adresses IP du paquet (hors traduction d’adresses NAT), mais l’adresse **MAC** de destination est réécrite à chaque saut pour désigner le prochain équipement du réseau local.

## Systèmes autonomes et protocoles
Internet est un ensemble de **systèmes autonomes** (AS), réseaux administrés par une même organisation et identifiés par un numéro. On distingue :
- les protocoles **intérieurs** (IGP), qui fonctionnent **à l’intérieur** d’un AS : **RIP**, **OSPF** ;
- le protocole **extérieur** (EGP) **BGP**, qui échange les routes **entre** AS.

## Vecteur de distance : RIP
Dans un protocole à **vecteur de distance**, chaque routeur envoie périodiquement à ses voisins la liste des destinations qu’il sait atteindre avec leur distance, et met à jour sa table selon le principe de **Bellman-Ford** : la distance via un voisin est celle annoncée plus le coût du lien. Le routeur ne voit que ce que ses voisins lui disent, pas la topologie complète. **RIP** prend pour métrique le **nombre de sauts**, avec un maximum de 15 : la valeur **16 signifie « injoignable »**. Son défaut principal est le **comptage à l’infini** : après une panne, les routeurs peuvent s’échanger des informations périmées et incrémenter lentement la distance jusqu’à la valeur infinie. Des garde-fous comme l’**horizon scindé** (split horizon) limitent ce phénomène.

## État de liens : OSPF
Dans un protocole à **état de liens**, chaque routeur **inonde** le réseau d’annonces décrivant l’état de ses liens (voisin, coût). Tous les routeurs d’une zone obtiennent ainsi la **carte complète** de la topologie, et chacun calcule lui-même les plus courts chemins avec l’**algorithme de Dijkstra**. **OSPF** utilise un coût dépendant de la bande passante et divise les grands réseaux en **zones**. Il converge plus vite que RIP et ne souffre pas du comptage à l’infini, au prix de plus de mémoire et de calcul.

## BGP
**BGP** est un protocole à **vecteur de chemins** : chaque annonce porte la liste des AS traversés, ce qui permet de détecter les boucles. Il ne choisit pas la route la plus courte au sens strict mais applique des **politiques** économiques et administratives (clients, fournisseurs, pairs). C’est le ciment d’Internet.

> Le plus long préfixe permet de ranger des exceptions précises à l’intérieur de réseaux plus vastes : la règle la plus spécifique l’emporte toujours.

!> L’erreur classique : choisir la route au masque le plus court ou à la première entrée correspondante. Un routeur compare toujours la longueur des préfixes avant la métrique.

## Cas pratique
*Situation.* Un routeur possède la table suivante : 192.168.0.0/16 vers R1 ; 192.168.10.0/24 vers R2 ; 192.168.10.128/25 vers R3 ; 0.0.0.0/0 vers R4. Où part un paquet destiné à 192.168.10.200 ? à 192.168.10.50 ? à 192.168.77.1 ? à 8.8.8.8 ?

*Analyse.* Le préfixe 192.168.10.128/25 couvre les adresses 192.168.10.128 à 192.168.10.255. Pour **192.168.10.200**, trois entrées correspondent (/16, /24, /25) et la plus longue, /25, l’emporte : R3. Pour **192.168.10.50**, la /25 ne contient pas l’adresse (50 est inférieur à 128) ; la /24 est la plus longue correspondance : R2. Pour **192.168.77.1**, seule la /16 (et la route par défaut) convient : R1. Pour **8.8.8.8**, seule la route par défaut correspond : R4.

*Conclusion.* Les destinations sont routées vers R3, R2, R1 et R4 respectivement. La route la plus spécifique prime, la route par défaut n’étant qu’un dernier recours.`,
          },
          questions: [
            ['Quelle règle un routeur applique-t-il quand plusieurs entrées de sa table contiennent l’adresse de destination ?', ['La première de la table', 'Le plus long préfixe', 'Le préfixe le plus court', 'La métrique la plus élevée'], 1, 'L’entrée la plus spécifique, celle dont le masque est le plus long, est retenue.'],
            ['Avec la table du cas pratique, où est envoyé un paquet pour 192.168.10.200 ?', ['R1', 'R2', 'R3', 'R4'], 2, 'L’adresse appartient à 192.168.10.128/25, le préfixe le plus long (R3).'],
            ['Avec la même table, où est envoyé un paquet pour 192.168.10.50 ?', ['R1', 'R2', 'R3', 'R4'], 1, '50 est hors de la plage de la /25 (128 à 255) ; la /24 est alors la meilleure correspondance.'],
            ['Avec la même table, où est envoyé un paquet pour 192.168.77.1 ?', ['R1', 'R2', 'R3', 'R4'], 0, 'Seule la /16 correspond, avec la route par défaut qui est moins spécifique.'],
            ['À quoi correspond l’entrée 0.0.0.0/0 ?', ['À l’adresse de diffusion', 'À la route par défaut, valable pour toute destination', 'À l’adresse de boucle locale', 'À une erreur de configuration'], 1, 'Un préfixe de longueur 0 contient toutes les adresses ; il n’est retenu qu’en l’absence de route plus précise.'],
            ['Quelle métrique RIP utilise-t-il, et que signifie la valeur 16 ?', ['La bande passante ; lien saturé', 'Le nombre de sauts ; destination injoignable', 'Le délai ; lien lent', 'Le coût administratif ; route privée'], 1, 'Les routes de 1 à 15 sauts sont valides ; 16 représente l’infini.'],
            ['Quel algorithme chaque routeur OSPF exécute-t-il pour calculer ses routes ?', ['Bellman-Ford', 'Dijkstra', 'Kruskal', 'Huffman'], 1, 'Chaque routeur connaît la carte complète de sa zone et calcule l’arbre des plus courts chemins.'],
            ['Quelle information un routeur à vecteur de distance échange-t-il avec ses voisins ?', ['Sa carte complète des liens', 'Ses distances vers les destinations qu’il connaît', 'Son mot de passe', 'Le contenu des paquets'], 1, 'Il ne voit pas la topologie, seulement les distances annoncées par les voisins.'],
            ['Quel protocole est utilisé pour le routage entre systèmes autonomes ?', ['RIP', 'OSPF', 'BGP', 'ARP'], 2, 'BGP échange les routes entre AS, selon des politiques administratives.'],
            ['Que devient un paquet dont le TTL atteint 0 ?', ['Il est détruit par le routeur', 'Il est retransmis indéfiniment', 'Il change de protocole', 'Il revient à l’émetteur chiffré'], 0, 'Le TTL évite qu’un paquet tourne éternellement dans une boucle de routage.'],
            ['Quel phénomène est propre aux protocoles à vecteur de distance après une panne ?', ['Le comptage à l’infini', 'L’inondation LSA', 'La fragmentation', 'Le chiffrement'], 0, 'Des informations périmées circulent et les distances ne cessent d’augmenter jusqu’à l’infini.'],
            ['Un routeur modifie l’adresse IP de destination d’un paquet à chaque saut.', ['Vrai', 'Faux'], 1, 'Les adresses IP restent inchangées (hors NAT) ; seule l’adresse MAC est réécrite à chaque saut.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'DNS, HTTP et les protocoles applicatifs',
          axe: 'Réseaux — 3e année',
          lecon: {
            titre: 'Nommer les machines et échanger des ressources sur le web',
            cours: `La **couche application** regroupe les protocoles que les programmes utilisent directement, au-dessus de TCP ou d’UDP. Deux d’entre eux sont indispensables à la navigation : le **DNS**, qui traduit un nom en adresse IP, et **HTTP**, qui transporte les pages et les données.

## Le DNS
Le **système de noms de domaine** est une base de données **hiérarchique et distribuée**. L’espace de noms forme un arbre : la **racine**, puis les domaines de premier niveau (**TLD** : .fr, .com, .org), puis les domaines de second niveau, et ainsi de suite. Dans www.exemple.fr, on lit de droite à gauche : fr, puis exemple, puis www. Chaque zone est gérée par des **serveurs de noms faisant autorité**.

Un client interroge un **résolveur récursif** (celui du fournisseur d’accès, ou un résolveur public). Si la réponse n’est pas en **cache**, il interroge dans l’ordre : un serveur racine (qui renvoie les serveurs du TLD), un serveur du TLD (qui renvoie les serveurs du domaine), puis le serveur faisant autorité qui donne la réponse. Le résolveur la renvoie au client et la conserve pendant une durée donnée par le **TTL** de l’enregistrement. Le DNS utilise surtout **UDP port 53** (et TCP pour les grosses réponses et les transferts de zone). Types d’enregistrements :
| Type | Rôle |
| A | nom vers adresse IPv4 |
| AAAA | nom vers adresse IPv6 |
| CNAME | alias : un nom renvoie à un autre nom |
| MX | serveurs de messagerie du domaine |
| NS | serveurs de noms faisant autorité |
| PTR | adresse vers nom (résolution inverse) |
| TXT | texte libre (vérifications, politiques de messagerie) |

## HTTP
**HTTP** est un protocole **client-serveur** de type requête-réponse, par défaut sur **TCP port 80** (HTTPS : port 443). Il est **sans état** : le serveur ne garde pas de mémoire des requêtes précédentes ; les **cookies** (identifiants renvoyés à chaque requête) permettent de bâtir des sessions par-dessus.

Une **requête** comporte une ligne de requête (**méthode**, chemin, version), des **en-têtes**, une ligne vide et éventuellement un **corps**. Exemple : **GET /index.html HTTP/1.1** avec l’en-tête **Host: www.exemple.fr**. Les principales méthodes sont :
- **GET** : lire une ressource ; elle est **sûre** (ne modifie rien) et **idempotente** ;
- **POST** : soumettre des données, créer une ressource ;
- **PUT** : remplacer une ressource, idempotente ; **DELETE** : la supprimer ; **HEAD** : comme GET mais sans corps.

Une **réponse** comporte une ligne d’état (version, **code**, message), des en-têtes et un corps. Les codes se lisent par centaines :
| Code | Signification |
| 200 | OK |
| 301 | redirection permanente (302 : temporaire) |
| 304 | non modifié (la copie en cache est valable) |
| 400 | requête invalide |
| 401 | authentification requise |
| 403 | accès interdit |
| 404 | ressource introuvable |
| 500 | erreur interne du serveur |
| 503 | service indisponible |

La famille 2xx indique le succès, 3xx une redirection, 4xx une erreur du **client**, 5xx une erreur du **serveur**.

**Évolutions.** HTTP/1.1 apporte les connexions **persistantes** et l’en-tête **Host** obligatoire (plusieurs sites sur une même adresse). **HTTP/2** utilise un format binaire et le **multiplexage** de plusieurs échanges sur une seule connexion TCP. **HTTP/3** fonctionne sur **QUIC**, lui-même au-dessus d’**UDP**, et évite le blocage en tête de file de TCP.

## Autres protocoles applicatifs
| Protocole | Usage | Port habituel |
| SMTP | envoi de courrier | 25 (587 pour la soumission) |
| IMAP / POP3 | lecture du courrier | 143 / 110 |
| FTP | transfert de fichiers | 21 |
| SSH | accès distant sécurisé | 22 |
| DHCP | attribution d’adresses (UDP) | 67 et 68 |

> Le DNS est l’annuaire d’Internet et HTTP son moyen de transport le plus courant : presque toute action sur le web commence par une résolution de nom puis un échange HTTP.

!> L’erreur classique : croire qu’un 404 est une panne du serveur. C’est une erreur côté client (ressource inexistante) ; une panne du serveur donne un code 5xx.

## Cas pratique
*Situation.* On saisit http://www.exemple.fr/index.html dans un navigateur. Le résolveur du poste connaît déjà l’adresse (réponse en cache chez lui, pas dans le navigateur). Combien d’allers-retours réseau avant de recevoir le début de la page ?

*Analyse.* 1) **Résolution DNS** auprès du résolveur : un aller-retour (on suppose que ni le navigateur ni le système n’ont l’adresse en cache local). 2) **Connexion TCP** : la poignée de main à trois temps coûte un aller-retour, après quoi le client peut envoyer ses données. 3) **Requête HTTP** **GET /index.html HTTP/1.1** et réponse **HTTP/1.1 200 OK** avec le corps : un aller-retour.

*Conclusion.* Au minimum **3 allers-retours** (DNS, TCP, HTTP) sont nécessaires, auxquels s’ajoute l’aller-retour de la poignée de main TLS si l’on utilise HTTPS : d’où l’intérêt des connexions persistantes et des caches.`,
          },
          questions: [
            ['Quel port le DNS utilise-t-il habituellement ?', ['25', '53', '80', '443'], 1, 'Le DNS fonctionne sur le port 53, surtout en UDP.'],
            ['Quel type d’enregistrement DNS associe un nom à une adresse IPv4 ?', ['MX', 'CNAME', 'A', 'PTR'], 2, 'L’enregistrement A donne l’adresse IPv4 ; AAAA donne l’adresse IPv6.'],
            ['À quoi sert un enregistrement MX ?', ['À désigner les serveurs de messagerie du domaine', 'À créer un alias', 'À donner l’adresse IPv6', 'À chiffrer les échanges'], 0, 'MX (Mail eXchanger) indique où livrer le courrier du domaine.'],
            ['Que fait un enregistrement CNAME ?', ['Il associe un nom à une adresse', 'Il définit un alias vers un autre nom', 'Il donne le port du service', 'Il désigne un serveur de fichiers'], 1, 'Un CNAME fait pointer un nom vers un autre nom, qu’il faut alors résoudre à son tour.'],
            ['Que précise le TTL d’un enregistrement DNS ?', ['La durée pendant laquelle la réponse peut être conservée en cache', 'Le nombre de serveurs à interroger', 'La taille de la réponse', 'Le débit maximal'], 0, 'Passé ce délai, les caches doivent redemander l’information.'],
            ['Que signifie le code HTTP 404 ?', ['Le serveur est en panne', 'La ressource demandée est introuvable', 'L’accès est interdit', 'La requête a abouti'], 1, 'C’est une erreur côté client : l’URL ne correspond à aucune ressource.'],
            ['Que signifie le code HTTP 301 ?', ['Redirection permanente', 'Succès', 'Erreur du serveur', 'Authentification requise'], 0, 'Le client doit désormais utiliser la nouvelle adresse indiquée dans l’en-tête Location.'],
            ['Que veut dire « HTTP est sans état » ?', ['Le serveur ne mémorise pas les requêtes précédentes d’un client', 'Le protocole ne fonctionne pas sur TCP', 'Les requêtes n’ont pas d’en-tête', 'Il est interdit d’utiliser des cookies'], 0, 'Chaque requête est indépendante ; les cookies servent à simuler une session.'],
            ['Quelle famille de codes HTTP indique une erreur du serveur ?', ['2xx', '3xx', '4xx', '5xx'], 3, 'Les codes 5xx (500, 503…) signalent un échec côté serveur.'],
            ['Quelle propriété a la méthode GET ?', ['Elle modifie toujours la ressource', 'Elle est sûre et idempotente', 'Elle doit contenir un corps', 'Elle supprime la ressource'], 1, 'GET ne doit pas avoir d’effet sur le serveur, et la répéter donne le même résultat.'],
            ['Dans le cas pratique, combien d’allers-retours minimum (DNS, TCP, HTTP) avant le début de la page, sans TLS ?', ['1', '2', '3', '5'], 2, 'Un aller-retour pour la résolution, un pour la connexion TCP et un pour la requête et sa réponse.'],
            ['HTTP/3 s’appuie sur QUIC, lui-même construit au-dessus d’UDP.', ['Vrai', 'Faux'], 0, 'QUIC fournit fiabilité et chiffrement par-dessus UDP, ce qui évite le blocage en tête de file de TCP.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La sécurité des réseaux : chiffrement et TLS',
          axe: 'Réseaux — 3e année',
          lecon: {
            titre: 'Cryptographie, certificats et protocole TLS',
            cours: `Un réseau comme Internet transporte les données à travers des équipements que l’on ne contrôle pas : un tiers peut les lire, les modifier ou se faire passer pour un interlocuteur. La sécurité vise quatre objectifs : la **confidentialité** (seul le destinataire lit), l’**intégrité** (les données n’ont pas été altérées), l’**authenticité** (on connaît l’identité de l’interlocuteur) et la **non-répudiation** (l’auteur ne peut pas nier son action). La **cryptographie** fournit les outils pour les atteindre.

## Chiffrement symétrique
Les deux parties partagent la **même clé secrète** pour chiffrer et déchiffrer. Le standard actuel est **AES** : il chiffre par blocs de 128 bits avec des clés de 128, 192 ou 256 bits, selon des **modes** (CBC, GCM). Il est **rapide**, mais pose le **problème de la distribution des clés** : comment échanger le secret sans qu’il soit intercepté ?

## Chiffrement asymétrique
Chaque utilisateur possède une **paire de clés** : une **clé publique**, diffusée librement, et une **clé privée**, gardée secrète. Ce qui est chiffré avec la clé publique ne se déchiffre qu’avec la clé privée correspondante : pour envoyer un message confidentiel à Bob, Alice le **chiffre avec la clé publique de Bob**. Inversement, une **signature numérique** est produite avec la **clé privée** de l’émetteur et vérifiée par n’importe qui avec sa clé publique : elle prouve l’origine et l’intégrité. Exemples d’algorithmes : **RSA** (fondé sur la difficulté de factoriser un grand produit de nombres premiers), cryptographie sur **courbes elliptiques**. L’asymétrique est **beaucoup plus lent** : on l’utilise pour établir une clé, puis on passe en symétrique (chiffrement **hybride**).

## Échange de clés de Diffie-Hellman
Il permet à deux parties de convenir d’un secret commun sur un canal public. Elles choisissent publiquement un nombre premier p et une base g. Alice tire un secret a et envoie A = g puissance a modulo p ; Bob tire b et envoie B = g puissance b modulo p. Chacune calcule alors le secret commun : B puissance a = A puissance b = g puissance (ab) modulo p. Un espion qui n’a vu que p, g, A et B doit résoudre un **logarithme discret**, difficile pour de grands nombres. Sans **authentification**, l’échange reste vulnérable à une attaque de l’**homme du milieu**, qui joue le rôle de Bob pour Alice et d’Alice pour Bob.

## Fonctions de hachage et mots de passe
Une **fonction de hachage cryptographique** transforme des données de taille quelconque en une **empreinte** de taille fixe : SHA-256 donne toujours 256 bits (32 octets). Elle est **à sens unique** et **résistante aux collisions**. **MD5** et **SHA-1** sont considérés comme cassés (collisions trouvées) et ne doivent plus servir à l’intégrité ou aux signatures. Un **HMAC** combine un hachage et une clé secrète pour authentifier un message. Les mots de passe se stockent avec un **sel** aléatoire propre à chaque utilisateur et une fonction **volontairement lente** (bcrypt, scrypt, Argon2), jamais en clair.

## Certificats
Comment savoir qu’une clé publique appartient bien au site visité ? Un **certificat** (norme **X.509**) lie une clé publique à une identité (nom de domaine) et est **signé par une autorité de certification** (AC). Le navigateur contient la liste des AC de confiance et vérifie la **chaîne** de signatures jusqu’à l’une d’elles, la validité des dates et la concordance du nom.

## TLS
**TLS** (Transport Layer Security, successeur de SSL, qui est obsolète) sécurise une connexion TCP ; HTTPS est HTTP au-dessus de TLS (port 443). Le déroulement général :
- le client envoie ses versions et **suites cryptographiques** acceptées (**ClientHello**) ;
- le serveur choisit une suite et envoie son **certificat** ;
- les deux parties réalisent un **échange de clés** (Diffie-Hellman à courbes elliptiques, ECDHE) authentifié par la signature du serveur, puis **dérivent des clés de session** ;
- les données sont chiffrées en **symétrique** avec chiffrement authentifié (par exemple AES-GCM), qui assure à la fois confidentialité et intégrité.

**TLS 1.3** (2018) réduit la poignée de main à **un aller-retour**, supprime les algorithmes obsolètes et impose la **confidentialité persistante** (forward secrecy) : des clés de session éphémères font que la compromission de la clé privée du serveur ne permet pas de déchiffrer les échanges passés.

> Les trois familles de briques se complètent : l’asymétrique pour établir et authentifier, le symétrique pour le volume, le hachage pour l’intégrité.

!> L’erreur classique : croire que le cadenas du navigateur prouve que le site est digne de confiance. Il garantit seulement que la connexion est chiffrée et que le certificat correspond au nom de domaine.

## Cas pratique
*Situation.* Alice et Bob utilisent Diffie-Hellman avec p = 23 et g = 5. Alice choisit a = 6, Bob choisit b = 15. Quel est leur secret commun ?

*Analyse.* Alice envoie A = 5 puissance 6 mod 23. On a 5 puissance 2 = 25, soit 2 modulo 23 ; 5 puissance 4 = 4 ; 5 puissance 6 = 4 × 2 = 8 : **A = 8**. Bob envoie B = 5 puissance 15 mod 23 : 5 puissance 8 = 16 modulo 23 ; 5 puissance 15 = 5 puissance 8 × 5 puissance 4 × 5 puissance 2 × 5 = 16 × 4 × 2 × 5 = 640, soit 640 − 27 × 23 = 19 : **B = 19**. Alice calcule 19 puissance 6 mod 23 : 19 puissance 2 = 361, soit 16 ; 19 puissance 4 = 256, soit 3 ; 19 puissance 6 = 3 × 16 = 48, soit 2. Bob calcule 8 puissance 15 mod 23 et trouve aussi 2.

*Conclusion.* Le secret commun est **2**, alors qu’un espion ne voit que 23, 5, 8 et 19. Avec de petits nombres on le retrouve en testant tous les exposants ; avec des nombres de plusieurs centaines de chiffres, c’est hors de portée.`,
          },
          questions: [
            ['Quelle propriété le chiffrement assure-t-il en premier lieu ?', ['La confidentialité', 'La disponibilité', 'La rapidité', 'La non-répudiation uniquement'], 0, 'Chiffrer empêche un tiers de lire le contenu.'],
            ['Lequel de ces algorithmes est un chiffrement symétrique ?', ['RSA', 'AES', 'Diffie-Hellman', 'SHA-256'], 1, 'AES utilise la même clé pour chiffrer et déchiffrer ; SHA-256 est un hachage, RSA un chiffrement asymétrique.'],
            ['Pour envoyer un message confidentiel à Bob en cryptographie asymétrique, Alice chiffre avec…', ['Sa propre clé privée', 'La clé publique de Bob', 'La clé privée de Bob', 'Sa propre clé publique'], 1, 'Seul Bob, qui détient sa clé privée, pourra le déchiffrer.'],
            ['Avec quelle clé Alice signe-t-elle un document ?', ['La clé publique de Bob', 'Sa clé privée', 'Sa clé publique', 'Une clé de session'], 1, 'La signature se fait avec la clé privée et se vérifie avec la clé publique correspondante.'],
            ['Quelle est la taille de l’empreinte SHA-256, quelle que soit celle du message ?', ['128 bits', '256 bits', '512 bits', 'Elle dépend du message'], 1, 'Une fonction de hachage produit une empreinte de taille fixe : 256 bits, soit 32 octets.'],
            ['Pourquoi ne faut-il plus utiliser MD5 ni SHA-1 pour garantir l’intégrité ?', ['Ils sont trop lents', 'Des collisions pratiques ont été trouvées', 'Ils chiffrent les données', 'Ils nécessitent une clé secrète'], 1, 'Un attaquant peut fabriquer deux messages de même empreinte, ce qui ruine la garantie.'],
            ['Comment doit-on stocker un mot de passe ?', ['En clair', 'Chiffré avec une clé commune', 'Haché avec un sel et une fonction lente', 'Haché avec MD5 seul'], 2, 'Le sel défait les tables précalculées et la lenteur freine les attaques par force brute.'],
            ['Dans le cas pratique (p = 23, g = 5, a = 6), que vaut la valeur envoyée par Alice ?', ['8', '15', '19', '2'], 0, '5 puissance 6 = 15 625 = 679 × 23 + 8, donc 8 modulo 23.'],
            ['Quel est le secret commun du cas pratique ?', ['2', '8', '19', '6'], 0, 'Chacun obtient g puissance (6 × 15) modulo 23, soit 2.'],
            ['Que contient un certificat X.509 ?', ['Un lien signé entre une identité et une clé publique', 'La clé privée du serveur', 'Le mot de passe de l’utilisateur', 'Le contenu des pages'], 0, 'L’autorité de certification signe l’association entre le nom de domaine et la clé publique.'],
            ['Quel apport du TLS 1.3 concerne la confidentialité persistante ?', ['Des clés de session éphémères : la clé privée du serveur ne suffit pas à déchiffrer les échanges passés', 'La suppression du chiffrement', 'L’usage obligatoire de MD5', 'Une clé unique à vie'], 0, 'Les échanges de clés éphémères (ECDHE) sont imposés dans TLS 1.3.'],
            ['TLS chiffre tout le trafic applicatif avec la cryptographie asymétrique.', ['Vrai', 'Faux'], 1, 'L’asymétrique sert à la poignée de main ; les données sont chiffrées en symétrique, bien plus rapide.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La programmation par sockets',
          axe: 'Réseaux — 3e année',
          lecon: {
            titre: 'Écrire des programmes qui communiquent par TCP et UDP',
            cours: `Une **socket** (« prise ») est le point d’accès qu’offre le système d’exploitation à un programme pour communiquer par le réseau. L’interface classique, issue d’Unix (sockets de Berkeley), est reprise par pratiquement tous les langages. Une communication est identifiée par un **couple (adresse IP, port)** de chaque côté, plus le protocole de transport. Les ports de 0 à 1023 sont réservés aux services courants et exigent des droits particuliers ; les ports éphémères attribués aux clients sont en général situés dans une plage haute. L’adresse **127.0.0.1** désigne la **boucle locale** (la machine elle-même), pratique pour tester.

## Sockets TCP
En Python, **socket.socket(socket.AF_INET, socket.SOCK_STREAM)** crée une socket TCP (**AF_INET** : IPv4). Le dialogue suit un schéma précis :
| Rôle | Étapes |
| Serveur | **socket**, **bind** (associer adresse et port), **listen** (passer en écoute), puis **accept** (attendre un client) |
| Client | **socket**, **connect** (vers adresse et port du serveur) |
| Les deux | **send** ou **sendall**, **recv**, puis **close** |

La fonction **accept** est **bloquante** : elle attend qu’un client se connecte, puis renvoie un couple formé d’une **nouvelle socket** dédiée à cette connexion et de l’**adresse du client**. La socket d’écoute reste disponible pour les clients suivants. **recv(n)** renvoie **au plus n octets** ; quand l’autre extrémité a fermé la connexion, il renvoie une chaîne d’octets **vide**, ce qui permet de détecter la fin. Après un arrêt brutal, l’option **SO_REUSEADDR** autorise à réutiliser tout de suite le port.

## TCP est un flux, pas une suite de messages
Point fondamental : TCP fournit un **flux d’octets** sans **frontières de messages**. Si l’émetteur appelle deux fois **send** avec 100 octets, le récepteur peut recevoir ces 200 octets en un seul **recv**, ou en trois appels successifs de tailles quelconques. De même **send** peut n’envoyer qu’une partie des données : **sendall** boucle jusqu’à l’envoi complet. Il faut donc que le **protocole applicatif** délimite les messages, de deux manières principales :
- un **séparateur** (par exemple une fin de ligne), à condition qu’il n’apparaisse pas dans les données ;
- un **préfixe de longueur** : on envoie d’abord la taille du message sur un nombre fixe d’octets, puis le message. Le récepteur lit d’abord ces octets, puis exactement ce nombre d’octets, en bouclant sur **recv** tant que le compte n’est pas atteint.

La taille d’un entier sur le réseau s’écrit en **ordre réseau** (gros-boutiste, octet de poids fort en premier). En Python, **struct.pack('!I', 5)** produit 4 octets : 00 00 00 05. Attention aussi à la différence entre **caractères** et **octets** : un texte doit être encodé (**encode('utf-8')**) avant l’envoi, et la longueur à annoncer est celle de la version en octets : « Café » compte 4 caractères mais 5 octets, car le é en occupe 2.

## Sockets UDP
Avec **SOCK_DGRAM**, on crée une socket UDP, **sans connexion** : le serveur fait **bind** puis **recvfrom** (qui renvoie les données et l’adresse de l’émetteur), le client utilise **sendto** en précisant la destination. UDP préserve les **frontières** : un **recvfrom** renvoie **un datagramme entier**. En revanche, il n’offre ni fiabilité, ni ordre, ni contrôle de flux : les datagrammes peuvent se perdre, se dupliquer ou arriver dans le désordre. Il convient aux échanges courts ou temps réel (DNS, voix, jeux).

## Servir plusieurs clients
Un serveur qui traite un client à la fois reste **bloqué** sur le **recv** d’un client lent et fait attendre tous les autres. Trois solutions : un **fil d’exécution par client** (simple, mais coûteux pour des milliers de clients), un **multiplexage** d’entrées-sorties avec **select**, **poll** ou **epoll** (un seul fil surveille de nombreuses sockets), ou une approche **asynchrone** (**asyncio**). On évite aussi l’attente éternelle avec un délai maximal (**settimeout**).

> Les sockets donnent un accès direct à TCP et UDP : tout ce qui est au-dessus, format des messages, délimitation, erreurs, est de la responsabilité du programmeur.

!> L’erreur classique : supposer qu’un recv correspond à un send. Sur TCP, rien ne garantit que les octets arrivent découpés comme ils ont été envoyés.

## Cas pratique
*Situation.* On veut envoyer le texte « Salut » avec un préfixe de longueur sur 4 octets en ordre réseau. Quelle suite d’octets circule, et comment le récepteur procède-t-il ?

*Analyse.* Le texte encodé en UTF-8 occupe 5 octets (S, a, l, u, t : aucun accent). L’en-tête vaut **struct.pack('!I', 5)**, soit 00 00 00 05. La trame complète fait donc 4 + 5 = 9 octets. Le récepteur lit exactement 4 octets (en bouclant sur recv si besoin), les décode en entier (5), puis lit exactement 5 octets pour obtenir le corps.

*Conclusion.* Grâce au préfixe de longueur, le récepteur reconstitue chaque message même si TCP fusionne ou découpe les envois : la trame fait **9 octets** et le corps **5 octets**.`,
          },
          questions: [
            ['Quel est l’ordre des appels pour un serveur TCP ?', ['connect, send, recv', 'socket, bind, listen, accept', 'socket, accept, bind, listen', 'listen, socket, connect'], 1, 'On crée la socket, on la lie à un port, on passe en écoute, puis on accepte les connexions.'],
            ['Quels appels fait un client TCP pour joindre un serveur ?', ['socket puis connect', 'bind puis listen', 'listen puis accept', 'recvfrom puis sendto'], 0, 'Le client crée sa socket et se connecte à l’adresse et au port du serveur.'],
            ['Quel type de socket correspond à TCP en Python ?', ['SOCK_DGRAM', 'SOCK_STREAM', 'SOCK_RAW uniquement', 'AF_INET'], 1, 'SOCK_STREAM désigne un flux d’octets fiable ; SOCK_DGRAM correspond à UDP.'],
            ['Que renvoie accept() ?', ['Un nombre d’octets lus', 'Une nouvelle socket de connexion et l’adresse du client', 'Rien', 'La socket d’écoute fermée'], 1, 'La nouvelle socket sert à dialoguer avec ce client ; la socket d’écoute reste libre.'],
            ['Que signifie un recv qui renvoie une chaîne d’octets vide ?', ['Aucune donnée n’est disponible pour l’instant', 'L’autre extrémité a fermé la connexion', 'Une erreur de syntaxe', 'Le délai est dépassé'], 1, 'Sur TCP, une lecture vide indique la fin de la connexion par le pair.'],
            ['Un client envoie deux fois 100 octets avec send. Que peut recevoir le serveur en un seul recv(1024) ?', ['Obligatoirement 100 octets', 'Jusqu’à 200 octets, TCP ne conservant pas les frontières de messages', 'Toujours 0 octet', 'Au maximum 50 octets'], 1, 'TCP est un flux : les données de plusieurs envois peuvent arriver ensemble.'],
            ['Que garantit un recvfrom sur une socket UDP ?', ['Il renvoie un datagramme entier', 'Il renvoie toujours 1 octet', 'Les datagrammes arrivent dans l’ordre', 'Aucune perte n’est possible'], 0, 'UDP préserve les frontières de messages, mais ni l’ordre ni la livraison.'],
            ["Que donne struct.pack('!I', 5) ?", ['4 octets : 00 00 00 05', '1 octet : 05', '2 octets : 05 00', '8 octets'], 0, 'Le format !I désigne un entier non signé de 4 octets en ordre réseau.'],
            ['Combien d’octets occupe « Café » encodé en UTF-8 ?', ['4', '5', '6', '8'], 1, 'Les trois lettres C, a, f valent 1 octet chacune et é en vaut 2 : 5 octets.'],
            ['Quelle différence y a-t-il entre send et sendall ?', ['sendall boucle jusqu’à l’envoi complet des données, send peut n’en envoyer qu’une partie', 'send chiffre les données', 'sendall est réservé à UDP', 'Aucune'], 0, 'send renvoie le nombre d’octets réellement acceptés ; sendall continue jusqu’au bout.'],
            ['À quoi correspond l’adresse 127.0.0.1 ?', ['À la boucle locale (la machine elle-même)', 'À Internet', 'À la passerelle du réseau', 'À une adresse de diffusion'], 0, 'Les paquets vers 127.0.0.1 ne sortent pas de la machine : idéal pour tester.'],
            ['Un serveur à un seul fil, bloqué sur le recv d’un client lent, retarde le service des autres clients.', ['Vrai', 'Faux'], 0, 'recv est bloquant : il faut un fil par client, du multiplexage (select, epoll) ou de l’asynchrone.'],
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
