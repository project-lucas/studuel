// RÉSEAUX — L2 INFO (licence d’informatique, 2e année).
// Matière `info-reseaux`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-reseaux',
  nom: 'Réseaux',

  titreMigration: 'RÉSEAUX L2 INFO — MODÈLES EN COUCHES, ADRESSAGE IP ET SOUS-RÉSEAUX, ETHERNET, TCP ET UDP (4 chapitres)',

  motif: `Contenu de la matière info-reseaux de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : le modèle en couches (OSI et TCP/IP) ; l’adressage IP et les
sous-réseaux ; Ethernet et la couche liaison ; TCP et UDP. Chaque chapitre : une leçon
rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le modèle en couches : OSI et TCP/IP',
          axe: 'Réseaux — 2e année',
          lecon: {
            titre: 'Découper la communication en couches',
            cours: `Faire communiquer des machines très différentes est un problème trop vaste pour être traité d’un bloc. On le **découpe en couches** : chaque couche offre un **service** à celle du dessus en s’appuyant sur celle du dessous, et dialogue avec la couche de même niveau de l’autre machine selon un **protocole**. Le découpage permet de remplacer une couche (passer du câble au Wi-Fi) sans toucher aux autres.

## Le modèle OSI et le modèle TCP/IP
Le modèle **OSI** de l’ISO comporte **sept couches** ; le modèle **TCP/IP**, celui d’Internet, en regroupe quatre.
| OSI | TCP/IP | Rôle | Exemples |
| 7 Application | Application | services aux programmes | HTTP, DNS, SMTP |
| 6 Présentation | Application | format, chiffrement des données | TLS (en pratique) |
| 5 Session | Application | gestion du dialogue | ouverture et reprise de sessions |
| 4 Transport | Transport | communication de bout en bout entre processus | TCP, UDP |
| 3 Réseau | Internet | acheminement d’une machine à l’autre à travers des réseaux | IP, ICMP |
| 2 Liaison | Accès réseau | transfert sur un lien direct | Ethernet, Wi-Fi |
| 1 Physique | Accès réseau | transmission des bits sur le support | câble, fibre, ondes |

Le modèle TCP/IP est celui qui est réellement implémenté ; OSI reste le vocabulaire de référence (on parle de « couche 2 » pour Ethernet et de « couche 3 » pour IP).

## L’encapsulation
Quand une application envoie des données, chaque couche **ajoute son en-tête** (parfois une fin) : c’est l’**encapsulation**. À la réception, chaque couche retire le sien : la **désencapsulation**. L’unité de données prend un nom selon la couche :
| Couche | Unité de données |
| Application | message ou données |
| Transport | **segment** (TCP) ou **datagramme** (UDP) |
| Réseau | **paquet** |
| Liaison | **trame** |
| Physique | bits |

Exemple : 1 000 octets de données HTTP reçoivent un en-tête TCP de 20 octets, un en-tête IP de 20 octets, puis un en-tête et un code de contrôle Ethernet de 14 et 4 octets : la trame fait 1 000 + 20 + 20 + 18 = **1 058 octets**.

## Qui s’occupe de quoi
Chaque couche a sa propre forme d’adresse : le **port** identifie l’application (transport), l’**adresse IP** la machine sur le réseau (réseau), l’**adresse MAC** la carte réseau sur le lien (liaison). Les équipements sont rangés par couche : un **répéteur** ou **concentrateur** (hub) travaille en couche 1, un **commutateur** (switch) en couche 2, un **routeur** en couche 3.

## Commutation de paquets
Internet utilise la **commutation de paquets** : les données sont découpées en paquets, chacun acheminé indépendamment et partageant les liens avec d’autres flux. À l’inverse, la **commutation de circuits** (téléphone historique) réserve un chemin pendant toute la communication.

## Performances d’un lien
Le délai d’un paquet se décompose, entre autres, en :
- **délai de transmission** = taille ÷ débit : le temps de mettre tous les bits sur le lien ;
- **délai de propagation** = distance ÷ vitesse du signal : environ 200 000 km/s dans le cuivre ou la fibre.
Le débit se mesure en bits par seconde, la taille en octets (1 octet = 8 bits) : une conversion à ne pas oublier.

> Chaque couche ne connaît que ses voisines : le navigateur ne sait rien des câbles, et le câble ne sait rien du navigateur.

!> L’erreur classique : attribuer à la mauvaise couche une adresse ou un équipement. Le routeur raisonne sur les adresses IP (couche 3), le commutateur sur les adresses MAC (couche 2).

## Cas pratique
*Situation.* Une trame de 1 500 octets traverse un lien de 100 Mbit/s et de 2 000 km. Calculer le délai de transmission, celui de propagation et le total.

*Analyse.* La trame compte 1 500 × 8 = 12 000 bits. Le délai de transmission vaut 12 000 ÷ 100 000 000 = 0,00012 s, soit **0,12 ms**. Le délai de propagation vaut 2 000 ÷ 200 000 = 0,01 s, soit **10 ms**.

*Conclusion.* Le délai total est d’environ **10,12 ms**. Sur une longue distance, la propagation domine et n’est pas réduite en augmentant le débit : multiplier le débit par 10 ne ramènerait la transmission qu’à 0,012 ms, pour un total quasi inchangé. La latence est limitée par la physique.`,
          },
          questions: [
            ['Combien de couches compte le modèle OSI ?', ['4', '5', '7', '9'], 2, 'Physique, liaison, réseau, transport, session, présentation, application.'],
            ['Quelle couche OSI est chargée du routage entre réseaux ?', ['Liaison', 'Réseau', 'Transport', 'Session'], 1, 'La couche 3 (IP) achemine les paquets d’une machine à l’autre à travers plusieurs réseaux.'],
            ['Comment s’appelle l’unité de données de la couche liaison ?', ['Un segment', 'Un paquet', 'Une trame', 'Un bit'], 2, 'On parle de segment au transport, de paquet au réseau et de trame à la liaison.'],
            ['Comment s’appelle l’unité de données de la couche réseau ?', ['Un paquet', 'Une trame', 'Un message', 'Un segment'], 0, 'Le paquet IP est encapsulé dans une trame.'],
            ['À quelle couche OSI travaille un commutateur Ethernet ?', ['1', '2', '3', '4'], 1, 'Il raisonne sur les adresses MAC : couche liaison.'],
            ['On envoie 1 000 octets de données avec en-têtes TCP (20), IP (20) et Ethernet (14 d’en-tête + 4 de contrôle). Quelle est la taille de la trame ?', ['1 040', '1 054', '1 058', '1 500'], 2, '1 000 + 20 + 20 + 14 + 4 = 1 058 octets.'],
            ['Quel est le délai de transmission de 1 500 octets sur un lien de 100 Mbit/s ?', ['0,12 ms', '1,2 ms', '12 ms', '0,012 ms'], 0, '12 000 bits ÷ 100 000 000 bit/s = 0,00012 s.'],
            ['Quel est le délai de propagation sur 2 000 km à 200 000 km/s ?', ['1 ms', '10 ms', '100 ms', '0,1 ms'], 1, '2 000 ÷ 200 000 = 0,01 s, soit 10 ms.'],
            ['Quel élément identifie l’application destinataire sur une machine ?', ['L’adresse MAC', 'L’adresse IP', 'Le numéro de port', 'Le masque de sous-réseau'], 2, 'Le port est un identifiant de la couche transport.'],
            ['À quelle couche TCP/IP appartient le protocole DNS ?', ['Accès réseau', 'Internet', 'Transport', 'Application'], 3, 'DNS est un service applicatif qui s’appuie sur le transport (UDP ou TCP).'],
            ['Le modèle TCP/IP comporte sept couches.', ['Vrai', 'Faux'], 1, 'Il en comporte quatre (ou cinq si l’on sépare physique et liaison) ; c’est OSI qui en a sept.'],
            ['Que fait la couche physique ?', ['Elle choisit le chemin des paquets', 'Elle transmet les bits sur le support', 'Elle garantit la fiabilité de bout en bout', 'Elle chiffre les données'], 1, 'Elle convertit les bits en signaux électriques, lumineux ou radio.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’adressage IP et les sous-réseaux',
          axe: 'Réseaux — 2e année',
          lecon: {
            titre: 'Calculer des adresses, des masques et des sous-réseaux',
            cours: `Une **adresse IPv4** est un nombre de **32 bits**, écrit en quatre octets séparés par des points (**notation décimale pointée**) : 192.168.1.130. Chaque octet va de 0 à 255. Elle se compose d’une partie **réseau** (identifiant du réseau) et d’une partie **hôte** (la machine dans ce réseau).

## Le masque de sous-réseau
Le **masque** indique où s’arrête la partie réseau : des bits à 1 pour le réseau, des bits à 0 pour l’hôte. On l’écrit en décimal (255.255.255.0) ou, en notation **CIDR**, par la **longueur du préfixe** : **/24** signifie 24 bits à 1.
| Préfixe | Masque | Taille du bloc | Hôtes utilisables |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /30 | 255.255.255.252 | 4 | 2 |

Avec n bits de partie hôte, le bloc contient **2 puissance n adresses** ; deux sont réservées, d’où **2 puissance n moins 2 hôtes** utilisables.

## Les adresses spéciales d’un bloc
- L’**adresse de réseau** : tous les bits hôte à 0 (la première du bloc). On l’obtient par un **ET logique** bit à bit entre l’adresse et le masque.
- L’**adresse de diffusion** (broadcast) : tous les bits hôte à 1 (la dernière du bloc), qui s’adresse à toutes les machines du réseau.
- Les adresses entre les deux sont attribuables aux machines.
Deux machines sont dans le **même réseau** si leurs adresses donnent la même adresse de réseau avec le masque ; sinon, elles communiquent par un routeur, la **passerelle**.

## Adresses réservées
- **Privées** (RFC 1918, non routées sur Internet) : **10.0.0.0/8**, **172.16.0.0/12** (de 172.16 à 172.31) et **192.168.0.0/16**. Le **NAT** permet à de nombreuses machines privées de partager une adresse publique.
- **Boucle locale** : **127.0.0.1**, la machine elle-même.
- **Lien local** : 169.254.0.0/16, attribuée automatiquement faute de serveur DHCP.

Les anciennes **classes** A, B et C ont été remplacées par le **CIDR**, qui autorise des préfixes de toute longueur. Le protocole **DHCP** attribue automatiquement adresse, masque et passerelle. **IPv6** utilise des adresses de **128 bits** (en hexadécimal) pour remédier à l’épuisement d’IPv4.

## Découper en sous-réseaux
Pour découper un bloc, on **emprunte des bits** à la partie hôte. Passer de /24 à /26 emprunte 2 bits : 2 puissance 2 = 4 sous-réseaux de 64 adresses. Pour un besoin de **50 hôtes**, il faut 2 puissance n moins 2 au moins égal à 50 : n = 6 (62 hôtes), donc **/26** (n = 5 donnerait seulement 30).

> Pour tout calcul : trouver la taille du bloc (2 puissance bits hôte), repérer le multiple de cette taille inférieur ou égal à l’octet concerné, et lire les bornes.

!> L’erreur classique : oublier de retrancher les deux adresses réservées. Un /30 ne donne pas 4 mais 2 machines.

## Cas pratique
*Situation.* Une machine a l’adresse **192.168.1.130/26**. Déterminer son réseau, sa diffusion, la plage d’hôtes et le nombre d’hôtes.

*Analyse.* Un /26 laisse 6 bits d’hôte : blocs de 64 adresses, masque 255.255.255.192. Les blocs du dernier octet commencent à 0, 64, 128 et 192. Le multiple de 64 immédiatement inférieur ou égal à 130 est 128 : l’adresse de réseau est **192.168.1.128**. Le bloc va de 128 à 191 : la diffusion est **192.168.1.191**. Les hôtes vont de 192.168.1.129 à 192.168.1.190, soit 64 − 2 = **62 hôtes**.

*Conclusion.* La machine appartient au réseau 192.168.1.128/26. Les adresses 192.168.1.20 et 192.168.1.130 sont dans des réseaux différents (blocs 0 à 63 et 128 à 191) : elles doivent passer par une passerelle pour se joindre.`,
          },
          questions: [
            ['Combien d’hôtes utilisables contient un réseau /24 ?', ['256', '255', '254', '253'], 2, '2 puissance 8 = 256 adresses, moins l’adresse de réseau et la diffusion : 254.'],
            ['Combien d’hôtes utilisables contient un réseau /26 ?', ['64', '62', '30', '126'], 1, '2 puissance 6 = 64 adresses, moins 2 : 62.'],
            ['Combien d’hôtes utilisables contient un réseau /30 ?', ['4', '2', '1', '0'], 1, '2 puissance 2 = 4 adresses, moins 2 : 2 hôtes, usage typique d’un lien entre deux routeurs.'],
            ['Quelle est l’adresse de réseau de 192.168.1.130/26 ?', ['192.168.1.0', '192.168.1.64', '192.168.1.128', '192.168.1.192'], 2, 'Blocs de 64 : 130 appartient au bloc qui commence à 128.'],
            ['Quelle est l’adresse de diffusion de 192.168.1.130/26 ?', ['192.168.1.129', '192.168.1.190', '192.168.1.191', '192.168.1.255'], 2, 'Le bloc 128 à 191 se termine par 191, tous bits hôte à 1.'],
            ['Quel masque correspond à /27 ?', ['255.255.255.192', '255.255.255.224', '255.255.255.240', '255.255.255.128'], 1, '27 bits à 1 : 3 octets pleins plus 3 bits à 1 dans le dernier, soit 224.'],
            ['Laquelle de ces adresses est privée ?', ['172.40.1.1', '172.20.1.1', '192.169.1.1', '11.0.0.1'], 1, 'La plage privée 172.16.0.0/12 couvre de 172.16 à 172.31.'],
            ['En quel préfixe faut-il découper un /24 en 4 sous-réseaux de même taille ?', ['/25', '/26', '/27', '/28'], 1, 'Quatre sous-réseaux demandent 2 bits : 24 + 2 = /26.'],
            ['Quel est le plus petit bloc (le préfixe le plus long) qui offre au moins 50 hôtes utilisables ?', ['/24', '/25', '/26', '/27'], 2, 'Un /27 n’offre que 30 hôtes ; le /26 en offre 62, ce qui suffit.'],
            ['À quoi sert l’adresse 127.0.0.1 ?', ['À joindre la passerelle', 'À désigner la machine locale (boucle locale)', 'À diffuser vers tout Internet', 'À joindre le serveur DNS'], 1, 'Les paquets envoyés à cette adresse ne quittent pas la machine.'],
            ['Combien de bits compte une adresse IPv6 ?', ['32', '64', '128', '256'], 2, 'IPv6 utilise 128 bits, contre 32 pour IPv4.'],
            ['Les adresses 10.0.0.5 et 10.0.1.5 sont dans le même réseau avec le masque /24.', ['Vrai', 'Faux'], 1, 'Avec /24, le troisième octet fait partie du réseau : 10.0.0.0 et 10.0.1.0 sont deux réseaux distincts.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Ethernet et la couche liaison',
          axe: 'Réseaux — 2e année',
          lecon: {
            titre: 'Acheminer des trames sur un réseau local',
            cours: `La **couche liaison** transfère des **trames** entre deux machines **directement reliées** (sur un même réseau local) et détecte les erreurs de transmission. **Ethernet** (norme IEEE 802.3) en est la technologie dominante sur câble ; le Wi-Fi (802.11) joue le même rôle sans fil.

## L’adresse MAC
Chaque carte réseau possède une **adresse MAC** de **48 bits** (6 octets), écrite en hexadécimal : 00:1A:2B:3C:4D:5E. Ses 24 premiers bits identifient le constructeur (**OUI**), les 24 suivants la carte. L’adresse **FF:FF:FF:FF:FF:FF** est l’adresse de **diffusion** : toutes les machines du réseau local reçoivent la trame. Contrairement à l’adresse IP, l’adresse MAC n’a de sens que sur le lien local : elle change à chaque réseau traversé.

## La trame Ethernet
| Champ | Taille |
| Adresse MAC destination | 6 octets |
| Adresse MAC source | 6 octets |
| Type (EtherType) : protocole transporté, par exemple IP | 2 octets |
| Données (charge utile) | 46 à 1 500 octets |
| Code de contrôle FCS (CRC-32) | 4 octets |

L’en-tête fait donc **14 octets** (6 + 6 + 2), la trame va de **64 octets** (14 + 46 + 4) à **1 518 octets** (14 + 1 500 + 4). La valeur **1 500** est la **MTU** (taille maximale de la charge utile). Si les données sont plus courtes que 46 octets, on les complète (bourrage). Le **FCS** est un code de redondance cyclique calculé par l’émetteur et vérifié par le récepteur : une trame erronée est silencieusement **rejetée**, la reprise éventuelle étant laissée aux couches supérieures.

## Du concentrateur au commutateur
Un **concentrateur** (hub) répète tout signal reçu sur **tous** ses ports : le réseau forme un seul **domaine de collision**, et les machines se partagent le support. Historiquement, la méthode **CSMA/CD** (écouter avant de parler, détecter les collisions et réessayer après une attente aléatoire) gérait cet accès. Un **commutateur** (switch) analyse chaque trame et ne l’envoie qu’au port concerné, en **full duplex** : émission et réception simultanées, **sans collision**.

Le commutateur tient une **table d’adresses MAC** (adresse, port) construite par **auto-apprentissage** :
1. à chaque trame reçue, il note l’adresse **source** et le port d’arrivée ;
2. si l’adresse **destination** est connue, il transmet uniquement sur son port (**filtrage**) ;
3. si elle est inconnue, ou si c’est une diffusion, il retransmet sur **tous les autres ports** (**inondation**).

Les **VLAN** (802.1Q) découpent un commutateur en réseaux logiques séparés : chaque VLAN forme son propre **domaine de diffusion**.

## ARP : de l’adresse IP à l’adresse MAC
Pour envoyer un paquet IP à une machine du même réseau, il faut son adresse MAC. Le protocole **ARP** la découvre : l’émetteur envoie une **requête en diffusion** (« qui a l’adresse IP 192.168.1.20 ? »), et la machine concernée répond **en direct** avec son adresse MAC. Les correspondances sont mémorisées dans une table de cache. Pour une destination hors du réseau, on cherche l’adresse MAC de la **passerelle**, non celle de la destination finale.

> L’adresse IP dit « où » sur Internet ; l’adresse MAC dit « qui » sur le lien. À chaque saut, le paquet IP est ré-encapsulé dans une nouvelle trame.

!> L’erreur classique : croire que l’adresse MAC de destination reste la même de bout en bout. Elle désigne le prochain équipement du lien, et change à chaque routeur traversé, alors que l’adresse IP de destination reste inchangée.

## Cas pratique
*Situation.* Un commutateur à 4 ports démarre avec une table vide. La machine A (port 1) envoie une trame à B (port 2). B répond ensuite à A. Puis A renvoie une trame à B.

*Analyse.* Première trame : le commutateur apprend que A est sur le port 1. B est inconnue : il **inonde** les ports 2, 3 et 4. B répond : le commutateur apprend que B est sur le port 2 ; A est connue, la trame n’est envoyée que sur le port 1. La troisième trame, de A vers B, ne va que sur le port 2 : les machines des ports 3 et 4 ne la voient plus.

*Conclusion.* Après deux échanges, la table contient deux entrées (A port 1, B port 2) et le trafic A–B n’encombre plus les autres ports. Une trame transportant 1 500 octets de données occupe 14 + 1 500 + 4 = **1 518 octets** sur le câble.`,
          },
          questions: [
            ['Combien de bits compte une adresse MAC ?', ['32', '48', '64', '128'], 1, 'Elle compte 6 octets, soit 48 bits.'],
            ['Quelle est l’adresse MAC de diffusion ?', ['00:00:00:00:00:00', 'FF:FF:FF:FF:FF:FF', '192.168.1.255', '127.0.0.1'], 1, 'Tous les bits à 1 : la trame est destinée à toutes les machines du réseau local.'],
            ['Quelle est la taille maximale d’une trame Ethernet classique, en-tête et FCS compris ?', ['1 500 octets', '1 518 octets', '1 600 octets', '65 535 octets'], 1, '14 octets d’en-tête, 1 500 de données et 4 de FCS : 1 518.'],
            ['Quelle est la taille minimale d’une trame Ethernet ?', ['46 octets', '64 octets', '14 octets', '128 octets'], 1, '14 + 46 de données minimales + 4 de FCS = 64 octets.'],
            ['Que fait un commutateur recevant une trame dont l’adresse destination est inconnue ?', ['Il l’élimine', 'Il la retransmet sur tous les autres ports', 'Il demande l’adresse à la passerelle', 'Il la renvoie à l’émetteur'], 1, 'Faute d’entrée dans sa table, il inonde le réseau : la réponse permettra d’apprendre l’emplacement de la destination.'],
            ['Comment un commutateur construit-il sa table d’adresses ?', ['Un administrateur la saisit toujours à la main', 'Il retient l’adresse source et le port de chaque trame reçue', 'Il interroge un serveur DHCP', 'Il copie la table du routeur'], 1, 'C’est l’auto-apprentissage.'],
            ['À quoi sert le protocole ARP ?', ['À trouver l’adresse MAC correspondant à une adresse IP du réseau local', 'À attribuer des adresses IP', 'À chiffrer les trames', 'À router les paquets'], 0, 'ARP fait le lien entre couche réseau et couche liaison.'],
            ['Comment une requête ARP est-elle envoyée ?', ['En diffusion', 'En envoi direct vers le serveur DNS', 'Par e-mail', 'À la passerelle uniquement'], 0, 'La machine cherchée est inconnue : tout le réseau local reçoit la question.'],
            ['Quelle est la différence essentielle entre un concentrateur (hub) et un commutateur ?', ['Le hub répète le signal sur tous les ports, le commutateur ne l’envoie qu’au port concerné', 'Il n’y en a aucune', 'Le hub travaille en couche 3', 'Le commutateur n’utilise pas d’adresse'], 0, 'Le commutateur élimine les collisions et les trames inutiles sur les autres ports.'],
            ['À quoi sert le champ FCS d’une trame ?', ['À détecter une erreur de transmission', 'À donner l’adresse de la destination', 'À fixer la priorité', 'À chiffrer les données'], 0, 'C’est un CRC de 4 octets : une trame erronée est rejetée.'],
            ['En full duplex sur un lien commuté, il n’y a pas de collisions.', ['Vrai', 'Faux'], 0, 'Chaque sens de transmission dispose de son propre canal : CSMA/CD n’est plus nécessaire.'],
            ['Un paquet IP traverse un routeur. Quelle adresse reste inchangée ?', ['L’adresse MAC de destination', 'L’adresse IP de destination', 'L’adresse MAC source', 'Aucune adresse'], 1, 'Les adresses MAC sont réécrites à chaque saut ; l’adresse IP de destination reste celle de la machine finale.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'TCP et UDP',
          axe: 'Réseaux — 2e année',
          lecon: {
            titre: 'La couche transport : fiabilité ou rapidité',
            cours: `La **couche transport** assure la communication entre des **processus** de deux machines, alors que IP livre seulement des paquets d’une machine à l’autre, sans garantie. Elle utilise des **ports** pour distinguer les applications : un **numéro de port** tient sur 16 bits (0 à 65 535). Les ports 0 à 1 023 sont réservés aux services courants : **80** (HTTP), **443** (HTTPS), **53** (DNS), **22** (SSH), **25** (SMTP). Une **connexion TCP** est identifiée par quatre valeurs : adresse IP source, port source, adresse IP destination, port destination.

Deux protocoles se partagent le travail.

## UDP : simple et rapide
**UDP** est **sans connexion** : chaque datagramme part seul, sans établissement préalable, sans accusé de réception, sans ordre garanti ni retransmission. Son en-tête ne fait que **8 octets** (ports, longueur, somme de contrôle). Ce minimalisme donne de faibles délais, utile pour les requêtes courtes (**DNS**), la voix, la vidéo en direct, les jeux. L’application décide quoi faire d’une perte.

## TCP : fiable et ordonné
**TCP** est **orienté connexion** et fournit un flux d’octets **fiable** et **ordonné**. Son en-tête fait au minimum **20 octets**.
- **Établissement en trois temps** (poignée de main) : le client envoie **SYN** avec un numéro de séquence initial ; le serveur répond **SYN-ACK** ; le client termine par **ACK**. Chacun connaît alors la numérotation de l’autre.
- **Numéros de séquence et acquittements** : chaque octet est numéroté ; le récepteur renvoie le **numéro de l’octet attendu**, qui acquitte tout ce qui précède. Un segment non acquitté dans un certain délai est **retransmis**.
- **Contrôle de flux** : le récepteur annonce sa **fenêtre**, la quantité de données qu’il peut accepter, pour ne pas être submergé.
- **Contrôle de congestion** : l’émetteur adapte son rythme pour ne pas saturer le réseau (démarrage lent, puis croissance prudente, réduction en cas de perte).
- **Fermeture** : échange de segments **FIN** et ACK dans chaque sens.

La taille maximale des données d’un segment est le **MSS**, déduite de la MTU : 1 500 − 20 (IP) − 20 (TCP) = **1 460 octets**.

| Critère | TCP | UDP |
| Connexion | oui | non |
| Fiabilité, ordre | oui | non |
| En-tête | 20 octets ou plus | 8 octets |
| Contrôle de flux et de congestion | oui | non |
| Usages | web, messagerie, transfert de fichiers | DNS, voix, vidéo, jeux |

## Débit maximal
Un émetteur TCP ne peut avoir plus d’une fenêtre de données non acquittées : le débit est au plus **fenêtre ÷ RTT**, où le RTT est le temps d’aller-retour. Avec une fenêtre de 65 535 octets et un RTT de 50 ms, le plafond est 65 535 × 8 ÷ 0,05, soit environ **10,5 Mbit/s**, même sur un lien beaucoup plus rapide.

> TCP échange de la rapidité contre de la fiabilité ; UDP fait l’inverse. Le choix dépend de ce que coûte une perte pour l’application.

!> L’erreur classique : croire que TCP « garantit la livraison » sans condition. Il retransmet, mais si la connexion est coupée, il finit par signaler une erreur à l’application.

## Cas pratique
*Situation.* Un client ouvre une connexion TCP avec un numéro de séquence initial 1000 ; celui du serveur est 5000. Il envoie ensuite 3 000 octets, avec un MSS de 1 460.

*Analyse.* Poignée de main : le client envoie SYN (séquence 1000) ; le serveur répond SYN-ACK (séquence 5000, acquittement **1001**) ; le client envoie ACK (séquence 1001, acquittement 5001). Les données commencent à l’octet 1001. Avec un MSS de 1 460, 3 000 octets exigent **3 segments** : 1 460, 1 460 et 80 octets, de numéros de séquence **1001**, **2461** et **3921**. Le serveur acquittera finalement **4001**, le prochain octet attendu.

*Conclusion.* L’acquittement désigne toujours l’octet suivant celui reçu en dernier : 1001 + 3000 = 4001. Si le segment 2461 se perdait, le serveur continuerait à acquitter 2461, ce qui signale à l’émetteur d’où reprendre.`,
          },
          questions: [
            ['Quels sont les trois segments de la poignée de main TCP ?', ['ACK, FIN, SYN', 'SYN, SYN-ACK, ACK', 'SYN, ACK, FIN', 'HELLO, OK, GO'], 1, 'Le client envoie SYN, le serveur SYN-ACK, le client ACK.'],
            ['Quel numéro de port est habituellement utilisé par HTTPS ?', ['80', '25', '443', '53'], 2, '80 est HTTP, 25 SMTP et 53 DNS.'],
            ['Quelle est la taille de l’en-tête UDP ?', ['4 octets', '8 octets', '20 octets', '40 octets'], 1, 'Ports source et destination, longueur et somme de contrôle : 4 champs de 2 octets.'],
            ['Comment TCP assure-t-il la fiabilité ?', ['Par des acquittements et des retransmissions', 'En envoyant chaque segment trois fois', 'En chiffrant les données', 'En réduisant la taille des paquets'], 0, 'Un segment non acquitté dans le délai est retransmis.'],
            ['Un client envoie 3 000 octets à partir de l’octet 1001. Quel acquittement le serveur renvoie-t-il une fois tout reçu ?', ['3000', '3001', '4000', '4001'], 3, 'L’acquittement est le numéro de l’octet attendu : 1001 + 3000 = 4001.'],
            ['Quel est le MSS pour une MTU de 1 500 octets, avec des en-têtes IP et TCP de 20 octets ?', ['1 500', '1 480', '1 460', '1 440'], 2, '1 500 − 20 − 20 = 1 460.'],
            ['Combien de segments faut-il pour envoyer 3 000 octets avec un MSS de 1 460 ?', ['2', '3', '4', '5'], 1, '1 460 + 1 460 + 80 = 3 000 : trois segments.'],
            ['Le serveur répond SYN-ACK à un SYN de numéro de séquence 1000. Quel numéro d’acquittement porte-t-il ?', ['1000', '1001', '5000', '999'], 1, 'Le SYN compte pour un octet : l’octet attendu est 1001.'],
            ['Avec une fenêtre de 65 535 octets et un RTT de 50 ms, quel est le débit maximal d’une connexion TCP ?', ['Environ 1 Mbit/s', 'Environ 10,5 Mbit/s', 'Environ 100 Mbit/s', 'Environ 1 Gbit/s'], 1, '65 535 × 8 ÷ 0,05 s ≈ 10,5 Mbit/s.'],
            ['Quelle est la différence entre contrôle de flux et contrôle de congestion ?', ['Aucune', 'Le flux protège le récepteur, la congestion protège le réseau', 'Le flux protège le réseau, la congestion protège le récepteur', 'Le flux concerne UDP, la congestion TCP'], 1, 'Le premier s’appuie sur la fenêtre annoncée par le récepteur, le second sur l’observation des pertes et des délais.'],
            ['UDP garantit que les datagrammes arrivent dans l’ordre.', ['Vrai', 'Faux'], 1, 'UDP n’offre ni ordre, ni fiabilité, ni retransmission.'],
            ['Par quels éléments une connexion TCP est-elle identifiée ?', ['L’adresse MAC de la source', 'Le quadruplet adresse IP source, port source, adresse IP destination, port destination', 'Le numéro de séquence', 'Le seul port de destination'], 1, 'Plusieurs connexions peuvent partager le même port serveur, car les adresses et ports sources diffèrent.'],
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
