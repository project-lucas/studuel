// CRÉATION, DIGITAL ET NOUVELLES TECHNOLOGIES — L1 SPORT BUSINESS.
// Matière `sb-creation-digital`, classe « L1 sportbiz » (bachelor 1re année,
// école de commerce, Sport Business Program).
// Les cinq titres de chapitre sont la clé en base : un titre modifié ici doit
// l’être aussi dans le cursus.
//
// Faits datés retenus : goal-line technology en Coupe du monde 2014, VAR en
// Coupe du monde 2018, RGPD applicable depuis le 25 mai 2018, AI Act adopté en
// 2024 (approche par niveaux de risque, sans détail de calendrier), Manifeste
// agile de 2001.

const brut = {
  slug: 'sb-creation-digital',
  nom: 'Création, digital et nouvelles technologies',

  titreMigration: 'CRÉATION, DIGITAL ET NOUVELLES TECHNOLOGIES — L1 SPORT BUSINESS (5 chapitres)',

  motif: `Module de contenu du supérieur : la matière sb-creation-digital du bachelor
Sport Business, première année (classe « L1 sportbiz »).

Cinq chapitres : sport tech, intelligence artificielle, culture graphique,
vidéo, innovation et outils collaboratifs. Chaque chapitre : une leçon avec un
cas pratique appliqué au sport, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Introduction à la Sport Tech',
          axe: 'Création, digital et nouvelles technologies — 1re année',
          lecon: {
            titre: 'La Sport Tech : quand la technologie transforme le sport',
            cours: `La **Sport Tech** désigne l’ensemble des technologies appliquées au sport : à la **performance** des athlètes, à l’**arbitrage**, à l’**expérience des fans** et au **business** des organisations sportives. Elle réunit des start-up, des équipementiers, des clubs, des ligues et des médias. Pour un futur manager du sport, la comprendre ne veut pas dire savoir coder : il s’agit de savoir quel problème une technologie résout, pour qui, et à quel coût.

## Les quatre grands terrains de la Sport Tech
On classe souvent les usages selon la personne qu’ils servent.

| Terrain | Pour qui | Exemples |
| Performance | Athlètes, staff | Capteurs GPS, cardiofréquencemètres, analyse vidéo |
| Arbitrage | Arbitres, instances | VAR, goal-line technology, Hawk-Eye au tennis |
| Fan engagement | Supporters | Billetterie mobile, application du club, contenus exclusifs |
| Médias et business | Diffuseurs, sponsors, clubs | Streaming, données d’audience, CRM |

## Performance : wearables et data
Les **wearables** (objets connectés portés sur le corps) mesurent la distance parcourue, la vitesse, les accélérations, la fréquence cardiaque ou la qualité du sommeil. Dans de nombreux sports collectifs, les joueurs s’entraînent avec une brassière qui loge un **capteur GPS** entre les omoplates. Ces données servent à **prévenir les blessures** en surveillant la charge d’entraînement, à individualiser la préparation et à éclairer les choix tactiques.

> Une donnée n’a de valeur que si elle aide à prendre une décision : mesurer pour mesurer coûte cher et ne sert à rien.

Les données de santé d’un athlète sont des **données sensibles** : leur collecte suppose un cadre juridique strict, une information claire du joueur et une sécurité informatique sérieuse.

## Arbitrage : la technologie au service de l’équité
La **goal-line technology** indique à l’arbitre, en une seconde environ, si le ballon a entièrement franchi la ligne de but. Elle a été utilisée en Coupe du monde pour la première fois en **2014**. La **VAR** (*video assistant referee*) est apparue en Coupe du monde en **2018** : un arbitre vidéo peut alerter l’arbitre central sur quatre types de situations (but, penalty, carton rouge direct, erreur d’identité).

!> Croire que la VAR supprime toute controverse. Elle corrige les erreurs manifestes, mais l’interprétation humaine demeure : une main ou un contact restent des décisions d’appréciation.

## Fans, streaming et esport
Côté supporters, la technologie change la façon de vivre le sport. La **billetterie dématérialisée** limite la fraude et donne au club des données sur ses spectateurs. L’**application mobile** du club concentre billets, boutique et contenus. Le **streaming** (diffusion en direct sur Internet) permet aux ligues et aux plateformes de toucher un public mondial, parfois sans passer par une chaîne de télévision traditionnelle.

L’**esport** (compétitions de jeux vidéo) est un secteur à part entière : équipes professionnelles, ligues, sponsors et droits de diffusion. Plusieurs clubs de football ont créé leur propre section esport pour toucher un public plus jeune.

~ Collecte des données → Analyse → Décision → Mesure du résultat

## Cas pratique
**Situation** : un club de rugby de deuxième division hésite entre deux investissements de même montant : des capteurs GPS pour l’équipe première, ou une nouvelle application mobile pour les abonnés.

**Analyse** : les capteurs répondent à un enjeu sportif (blessures, préparation physique) et supposent un préparateur capable d’exploiter les données. L’application répond à un enjeu commercial (fidélisation, vente de billets et de maillots) et suppose un plan de contenus pour faire vivre l’outil. Dans les deux cas, l’outil seul ne crée pas de valeur : il faut des compétences et un usage.

**Recommandation** : partir de l’objectif prioritaire du club. Si l’infirmerie est pleine, le GPS d’abord, avec une personne formée pour lire les données. Si l’affluence baisse, l’application d’abord, avec des indicateurs de suivi (téléchargements, utilisateurs actifs, ventes réalisées dans l’application).`,
          },
          questions: [
            ['Que désigne le terme Sport Tech ?', ['Les technologies appliquées au sport : performance, arbitrage, fans et business', 'Uniquement les jeux vidéo de sport', 'Le matériel de musculation', 'Les retransmissions télévisées'], 0, 'La Sport Tech couvre tous les usages technologiques du sport, du terrain aux tribunes.'],
            ['Qu’est-ce qu’un wearable ?', ['Un logiciel de montage', 'Un objet connecté porté sur le corps', 'Un écran géant de stade', 'Un contrat de sponsoring'], 1, 'Montre, brassière GPS ou bague connectée : le wearable se porte sur soi et collecte des données.'],
            ['À quoi sert principalement le suivi de la charge d’entraînement par GPS ?', ['Vendre des billets', 'Prévenir les blessures et individualiser la préparation', 'Remplacer l’entraîneur', 'Diffuser les matchs'], 1, 'La charge mesurée aide le staff à doser l’effort pour limiter les blessures.'],
            ['Lors de quelle Coupe du monde masculine de football la goal-line technology a-t-elle été utilisée pour la première fois ?', ['2006', '2010', '2014', '2022'], 2, 'La goal-line technology a fait ses débuts en Coupe du monde au Brésil, en 2014.'],
            ['Lors de quelle Coupe du monde masculine de football la VAR a-t-elle été utilisée pour la première fois ?', ['2010', '2014', '2018', '2022'], 2, 'La VAR est apparue en Coupe du monde en Russie, en 2018.'],
            ['La VAR supprime toute décision d’appréciation de l’arbitre.', ['Vrai', 'Faux'], 1, 'Elle corrige les erreurs manifestes, mais une main ou un contact restent des interprétations humaines.'],
            ['Quelle technologie est utilisée au tennis pour vérifier si une balle est dans le court ?', ['La VAR', 'Hawk-Eye', 'Le GPS', 'Le QR code'], 1, 'Hawk-Eye reconstitue la trajectoire de la balle grâce à plusieurs caméras.'],
            ['Quel avantage la billetterie dématérialisée apporte-t-elle au club ?', ['Elle supprime le besoin de stade', 'Elle limite la fraude et fournit des données sur les spectateurs', 'Elle rend les billets gratuits', 'Elle remplace les sponsors'], 1, 'Le billet mobile est plus difficile à falsifier et renseigne le club sur son public.'],
            ['Les données de santé d’un athlète sont des données sensibles soumises à un cadre strict.', ['Vrai', 'Faux'], 0, 'Les données de santé relèvent des catégories particulières protégées par le RGPD.'],
            ['Qu’est-ce que l’esport ?', ['Le sport pratiqué en extérieur', 'Les compétitions de jeux vidéo', 'Le sport diffusé en streaming', 'Le sport électrique, comme le vélo à assistance'], 1, 'L’esport désigne la pratique compétitive des jeux vidéo, avec équipes, ligues et sponsors.'],
            ['Pourquoi des clubs de football créent-ils une section esport ?', ['Pour remplacer leur équipe première', 'Pour toucher un public plus jeune et de nouveaux sponsors', 'Pour éviter de payer des droits TV', 'Parce que la loi les y oblige'], 1, 'L’esport ouvre une audience jeune et des partenariats nouveaux.'],
            ['Quelle est la première question à se poser avant d’acheter une technologie sportive ?', ['Est-elle à la mode ?', 'Quel problème résout-elle, et pour qui ?', 'Est-elle la plus chère du marché ?', 'Les concurrents l’ont-ils déjà ?'], 1, 'Une technologie ne crée de la valeur que si elle répond à un besoin précis.'],
          ],
        },
        // ---------------------------------------------------------------- 2
        {
          titre: 'Intelligence artificielle, technologies et enjeux',
          axe: 'Création, digital et nouvelles technologies — 1re année',
          lecon: {
            titre: 'L’IA : comprendre, utiliser, encadrer',
            cours: `L’**intelligence artificielle** (IA) regroupe les techniques qui permettent à une machine d’accomplir des tâches que l’on associait à l’intelligence humaine : reconnaître une image, comprendre un texte, prévoir un résultat, produire un contenu. Dans le sport business, l’IA est déjà partout, du recrutement des joueurs à la personnalisation des offres envoyées aux supporters.

## Apprentissage automatique et IA générative
L’**apprentissage automatique** (*machine learning*) consiste à entraîner un modèle sur des exemples pour qu’il repère des régularités, puis applique ce qu’il a appris à de nouveaux cas. L’**IA générative** est une famille plus récente qui **produit des contenus nouveaux** : textes, images, sons, vidéos.

| Critère | Apprentissage automatique « classique » | IA générative |
| Ce qu’elle fait | Classer, prédire, recommander | Créer du texte, de l’image, du son |
| Exemple sportif | Prédire le risque de blessure | Rédiger un brouillon de communiqué |
| Sortie | Un score, une catégorie | Un contenu inédit |
| Risque principal | Biais dans les prédictions | Hallucinations, droits d’auteur |

Les deux reposent sur des **données d’entraînement** : la qualité du résultat dépend directement de la qualité des données.

## Usages dans le sport
- **Scouting** : repérer des joueurs à partir de milliers de matchs et de statistiques, pour élargir la recherche avant l’œil du recruteur.
- **Analyse vidéo** : suivre automatiquement les joueurs, découper les actions, produire des statistiques tactiques.
- **Personnalisation** : recommander un contenu, un produit ou une offre de billet selon le comportement de chaque fan.
- **Création de contenus** : résumés automatiques, sous-titres, traductions, déclinaisons de visuels.

> L’IA est un outil d’aide à la décision : elle élargit et accélère l’analyse, mais la responsabilité de la décision reste humaine.

## Les limites : biais et hallucinations
Un **biais** apparaît quand les données d’entraînement ne représentent pas bien la réalité. Un outil de scouting entraîné surtout sur des championnats européens risque de sous-évaluer des joueurs venus d’autres continents. Une **hallucination** est une réponse fausse produite avec assurance par une IA générative : une statistique inventée, une citation qui n’existe pas.

!> Publier tel quel un texte produit par une IA générative. Chaque chiffre, nom et citation doit être vérifié à la source avant diffusion.

## Données personnelles, RGPD et AI Act
Le **RGPD** (règlement général sur la protection des données), applicable depuis le **25 mai 2018** dans l’Union européenne, encadre toute utilisation de données personnelles. Ses principes clés : une **base légale** pour chaque traitement (consentement, contrat, intérêt légitime…), la **minimisation** (ne collecter que le nécessaire), la **transparence** et les **droits des personnes** (accès, rectification, effacement). La **CNIL** en contrôle l’application en France.

L’**AI Act**, règlement européen sur l’IA adopté en **2024**, classe les systèmes selon leur **niveau de risque** : certains usages sont interdits, les usages à haut risque sont soumis à des obligations renforcées, et d’autres doivent surtout respecter des règles de transparence (par exemple signaler qu’un contenu a été généré par IA).

~ Risque inacceptable → Haut risque → Risque limité → Risque minimal

## Cas pratique
**Situation** : une marque d’équipement de running veut lancer un coach virtuel par IA qui propose des plans d’entraînement à partir des données de la montre de l’utilisateur, et générer automatiquement ses posts sur les réseaux sociaux.

**Analyse** : le coach traite des données personnelles, et potentiellement de santé (fréquence cardiaque) : il faut une base légale solide, une information claire et une sécurité adaptée. Les posts générés par IA risquent des hallucinations (un record mal cité, un athlète mal nommé) et une perte de ton de marque.

**Recommandation** : recueillir un consentement explicite pour les données de santé, collecter le minimum nécessaire et permettre la suppression du compte. Pour les réseaux, utiliser l’IA comme premier jet, avec une **relecture humaine systématique** et une charte de ton. Indiquer clairement quand un visuel est généré par IA.`,
          },
          questions: [
            ['Quelle est la différence essentielle entre IA générative et apprentissage automatique classique ?', ['L’IA générative produit des contenus nouveaux', 'L’IA générative n’utilise pas de données', 'L’apprentissage automatique crée des images', 'Il n’y a aucune différence'], 0, 'L’IA générative crée du texte, de l’image ou du son, là où le modèle classique classe ou prédit.'],
            ['Comment dit-on « apprentissage automatique » en anglais ?', ['Deep fake', 'Machine learning', 'Big data', 'Cloud computing'], 1, 'Machine learning désigne l’entraînement d’un modèle sur des exemples.'],
            ['Qu’est-ce qu’une hallucination d’IA générative ?', ['Un bug qui éteint l’ordinateur', 'Une réponse fausse présentée avec assurance', 'Une image trop colorée', 'Un refus de répondre'], 1, 'L’IA peut inventer une statistique ou une citation avec un ton parfaitement affirmatif.'],
            ['Un outil de scouting entraîné surtout sur des championnats européens sous-évalue les joueurs d’autres continents. De quel problème s’agit-il ?', ['Une hallucination', 'Un biais', 'Une cyberattaque', 'Un problème de résolution'], 1, 'Des données d’entraînement peu représentatives produisent un biais.'],
            ['Depuis quand le RGPD est-il applicable dans l’Union européenne ?', ['1er janvier 2000', '25 mai 2018', '1er janvier 2021', '14 juillet 2016'], 1, 'Le RGPD s’applique depuis le 25 mai 2018.'],
            ['Quelle autorité contrôle l’application du RGPD en France ?', ['L’Arcom', 'La CNIL', 'L’Autorité de la concurrence', 'Le CSA'], 1, 'La CNIL est l’autorité française de protection des données.'],
            ['Que signifie le principe de minimisation des données ?', ['Stocker les données sur un petit serveur', 'Ne collecter que les données nécessaires à l’objectif', 'Supprimer toutes les données après un mois', 'Réduire la taille des fichiers'], 1, 'On ne collecte que ce qui est strictement utile au traitement.'],
            ['Sur quel principe repose l’AI Act européen ?', ['Une interdiction totale de l’IA', 'Une classification des systèmes selon leur niveau de risque', 'Une taxe sur chaque requête', 'Une liberté totale des entreprises'], 1, 'Plus le risque est élevé, plus les obligations sont fortes, jusqu’à l’interdiction.'],
            ['L’AI Act a été adopté par l’Union européenne en 2024.', ['Vrai', 'Faux'], 0, 'Le règlement européen sur l’IA a été adopté en 2024.'],
            ['Quel usage de l’IA relève de la personnalisation dans le sport business ?', ['Recommander une offre de billet selon le comportement d’un fan', 'Tondre la pelouse', 'Imprimer les maillots', 'Fixer les règles du jeu'], 0, 'La personnalisation adapte l’offre ou le contenu à chaque supporter.'],
            ['Un texte généré par IA peut être publié sans relecture s’il est bien écrit.', ['Vrai', 'Faux'], 1, 'Un texte fluide peut contenir des faits inventés : la vérification humaine reste indispensable.'],
            ['Dans la décision de recruter un joueur, quel est le rôle de l’IA ?', ['Elle décide seule', 'Elle aide à la décision, qui reste humaine', 'Elle est interdite', 'Elle signe le contrat'], 1, 'L’IA élargit et accélère l’analyse, mais le recruteur garde la responsabilité.'],
          ],
        },
        // ---------------------------------------------------------------- 3
        {
          titre: 'Création et culture graphiques',
          axe: 'Création, digital et nouvelles technologies — 1re année',
          lecon: {
            titre: 'Les bases de la culture graphique',
            cours: `Un visuel efficace n’est pas qu’une question de goût : il obéit à des **règles de composition**, de **couleur** et de **typographie** qui guident l’œil et transmettent un message en quelques secondes. Dans le sport, où une affiche de match ou un post annonçant un transfert se joue sur l’impact immédiat, ces bases sont indispensables, même pour un manager qui travaille avec un graphiste.

## La couleur
Chaque couleur porte des **associations** (le rouge évoque l’énergie et l’urgence, le bleu la confiance, le vert la nature), mais celles-ci varient selon les cultures. On parle de **contraste** quand deux couleurs se distinguent nettement : un texte clair sur fond foncé reste lisible, un texte gris sur fond gris ne l’est pas. Les couleurs **complémentaires** (opposées sur le cercle chromatique, comme le bleu et l’orange) créent un contraste fort.

Deux systèmes de couleur coexistent : le **RVB** (rouge, vert, bleu) pour les écrans, et le **CMJN** (cyan, magenta, jaune, noir) pour l’impression.

## La typographie
On distingue les polices **avec empattements** (*serif*, petits traits au bout des lettres, comme le Times) et les polices **sans empattements** (*sans serif*, comme l’Helvetica), souvent jugées plus lisibles sur écran. Une bonne pratique : **deux polices au maximum** par support, une pour les titres, une pour le texte.

## La composition et la hiérarchie visuelle
La **règle des tiers** divise l’image en neuf cases par deux lignes horizontales et deux verticales : placer le sujet sur une intersection donne une image plus dynamique qu’un sujet centré. La **hiérarchie visuelle** organise l’ordre de lecture : ce qui est le plus grand, le plus contrasté ou le plus coloré est vu en premier. Sur une affiche de match : d’abord les équipes, puis la date, enfin le lieu et la billetterie.

> Un bon visuel se comprend en trois secondes : une idée principale, une hiérarchie claire, de l’espace autour.

## Charte graphique et logo
La **charte graphique** est le document qui fixe l’identité visuelle d’une marque : logo et ses variantes, couleurs (avec leurs codes), polices, règles d’usage et interdits. Elle garantit la **cohérence** de tous les supports, du maillot au site web. Un **logo** doit rester lisible en petit, en noir et blanc, et sur fond clair comme sur fond foncé.

## Formats, résolutions, vectoriel et matriciel
Une image **matricielle** (*bitmap*) est composée de pixels : photo, fichiers JPEG ou PNG. Agrandie, elle se pixellise. Une image **vectorielle** est décrite par des formes mathématiques : fichiers SVG, AI ou EPS. Elle s’agrandit **sans perte de qualité**, ce qui en fait le format de référence pour un logo.

| Critère | Matriciel | Vectoriel |
| Composition | Pixels | Formes géométriques |
| Agrandissement | Perte de qualité | Sans perte |
| Formats courants | JPEG, PNG | SVG, AI, EPS |
| Usage type | Photo | Logo, pictogramme |

Pour l’impression, on vise habituellement **300 dpi** (points par pouce) à taille réelle ; pour l’écran, on raisonne surtout en pixels (par exemple 1080 × 1080 pour un post carré, 1080 × 1920 pour une story).

!> Envoyer à l’imprimeur un logo en JPEG récupéré sur le site du club. Pour un panneau ou un maillot, il faut le fichier vectoriel d’origine, sinon le logo sera flou.

## Cas pratique
**Situation** : un club de handball amateur veut moderniser ses affiches de match, réalisées chaque semaine par des bénévoles différents, et le résultat est très inégal.

**Analyse** : chaque affiche utilise des couleurs et des polices différentes ; le logo est parfois déformé ; l’information clé (adversaire, date) est noyée sous les sponsors. Il manque une identité cohérente et une hiérarchie claire.

**Recommandation** : rédiger une charte graphique courte (logo vectoriel, deux couleurs du club, deux polices), créer un **gabarit** d’affiche réutilisable avec des zones fixes (équipes en grand, date, lieu, sponsors en bas) et exporter les fichiers aux bons formats selon le support : imprimé ou réseaux sociaux.`,
          },
          questions: [
            ['Quel système de couleurs utilise-t-on pour l’impression ?', ['RVB', 'CMJN', 'HTML', 'MP4'], 1, 'Le CMJN (cyan, magenta, jaune, noir) est celui des encres d’imprimerie.'],
            ['Quel système de couleurs utilise-t-on pour les écrans ?', ['CMJN', 'RVB', 'Pantone uniquement', 'Noir et blanc'], 1, 'Les écrans composent les couleurs par la lumière rouge, verte et bleue.'],
            ['Que préconise la règle des tiers ?', ['Toujours centrer le sujet', 'Placer le sujet sur une intersection des lignes qui divisent l’image en neuf', 'Utiliser trois couleurs', 'Écrire trois lignes de texte'], 1, 'Un sujet décentré sur une intersection donne une composition plus dynamique.'],
            ['Une police sans empattements est aussi appelée…', ['Serif', 'Sans serif', 'Italique', 'Gothique'], 1, 'Sans serif signifie sans les petits traits au bout des lettres.'],
            ['Quel format est le plus adapté pour un logo destiné à être agrandi ?', ['JPEG', 'PNG', 'SVG', 'GIF'], 2, 'Le SVG est vectoriel : il s’agrandit sans perte de qualité.'],
            ['Une image matricielle peut être agrandie à l’infini sans perte de qualité.', ['Vrai', 'Faux'], 1, 'Faite de pixels, elle se pixellise quand on l’agrandit.'],
            ['Qu’est-ce qu’une charte graphique ?', ['Un tableau des résultats du club', 'Le document qui fixe les règles de l’identité visuelle d’une marque', 'Un contrat avec un imprimeur', 'Un logiciel de dessin'], 1, 'Elle fixe logo, couleurs, polices et règles d’usage pour garantir la cohérence.'],
            ['Quelle résolution vise-t-on habituellement pour une impression de qualité ?', ['72 dpi', '150 dpi', '300 dpi', '1 000 dpi'], 2, 'On vise couramment 300 dpi à taille réelle pour l’impression.'],
            ['Que désigne la hiérarchie visuelle ?', ['L’ordre dans lequel l’œil lit les éléments d’un visuel', 'Le classement des graphistes', 'La taille du fichier', 'L’ordre alphabétique des sponsors'], 0, 'Taille, contraste et couleur déterminent ce qui est vu en premier.'],
            ['Combien de polices est-il conseillé d’utiliser au maximum sur un même support ?', ['Deux', 'Cinq', 'Huit', 'Autant que de messages'], 0, 'Deux polices, une pour les titres et une pour le texte, suffisent à garder un visuel cohérent.'],
            ['Le bleu et l’orange sont des couleurs complémentaires.', ['Vrai', 'Faux'], 0, 'Opposés sur le cercle chromatique, ils créent un contraste fort.'],
            ['Quelle dimension en pixels correspond à une story au format vertical ?', ['1080 × 1920', '1920 × 1080', '1080 × 1080', '640 × 480'], 0, 'La story verticale 9:16 se conçoit couramment en 1080 × 1920 pixels.'],
          ],
        },
        // ---------------------------------------------------------------- 4
        {
          titre: 'Montage et réalisation vidéo',
          axe: 'Création, digital et nouvelles technologies — 1re année',
          lecon: {
            titre: 'Filmer et monter une vidéo efficace',
            cours: `La vidéo est devenue le format roi de la communication sportive : résumés de match, coulisses du vestiaire, présentation d’une recrue, contenus pour les partenaires. Réaliser une vidéo, c’est d’abord **choisir ce que l’on montre** (le cadrage), puis **organiser le temps** (le montage). Ces choix suivent une grammaire que tout spectateur comprend sans l’avoir apprise.

## Les valeurs de plan
La **valeur de plan** désigne la taille du sujet dans le cadre. Plus le plan est large, plus il décrit un lieu ; plus il est serré, plus il transmet une émotion.

| Valeur de plan | Ce qu’on voit | Usage dans le sport |
| Plan d’ensemble | Le lieu entier | Le stade plein avant le coup d’envoi |
| Plan moyen | Le personnage en pied | Un joueur qui entre sur le terrain |
| Plan américain | Le personnage à mi-cuisses | Un entraîneur au bord du terrain |
| Plan rapproché | Le buste | Une interview d’après-match |
| Gros plan | Le visage | La joie ou la déception d’un joueur |
| Très gros plan | Un détail | Les crampons, le regard, le ballon |

## Les mouvements de caméra
- **Panoramique** : la caméra pivote sur son axe, sans se déplacer, pour suivre une action ou découvrir un décor.
- **Travelling** : la caméra se déplace (sur un rail, un véhicule, un stabilisateur), par exemple le long de la ligne de touche.
- **Zoom** : ce n’est pas un mouvement de caméra mais un changement de focale ; l’effet est plus artificiel qu’un travelling.
- **Plan-séquence** : une action filmée en un seul plan, sans coupe.

## La règle des 180°
On trace une **ligne imaginaire** entre deux personnages ou dans l’axe de l’action. Toutes les caméras doivent rester du **même côté** de cette ligne. Si l’on franchit l’axe, un joueur qui courait de gauche à droite semble soudain courir dans l’autre sens, et le spectateur perd ses repères.

!> Filmer un match depuis les deux tribunes opposées puis monter les images à la suite : les équipes semblent changer de sens d’attaque. C’est une violation de la règle des 180°.

## Le montage
Le **montage** assemble les plans pour raconter une histoire. Le **cut** (coupe franche) est la transition la plus courante. Un bon **raccord** rend la coupe invisible : raccord dans le mouvement (le geste commence dans un plan et se termine dans le suivant), raccord regard, raccord dans l’axe. Le **rythme** naît de la durée des plans : des plans courts dynamisent, des plans longs installent l’émotion.

~ Dérushage → Montage → Étalonnage → Mixage du son → Export

## Formats, cadence, son et sous-titres
Le format **16:9** (horizontal) est celui de la télévision et de YouTube ; le **9:16** (vertical) celui des stories, Reels, TikTok et Shorts. La **cadence** se mesure en images par seconde : **24** pour le rendu cinéma, **25** en Europe pour la télévision, **50 ou plus** pour pouvoir faire des ralentis fluides. Le **son** compte autant que l’image : un son de mauvaise qualité fait décrocher plus vite qu’une image moyenne. Enfin, une grande partie des vidéos est regardée sans le son sur les réseaux : les **sous-titres incrustés** sont indispensables.

> Sur les réseaux sociaux, tout se joue dans les premières secondes : l’accroche visuelle doit arriver avant que le pouce ne fasse défiler.

## Cas pratique
**Situation** : un club de basket veut une vidéo de présentation de sa nouvelle recrue, diffusée sur YouTube et sur Instagram.

**Analyse** : deux plateformes, deux formats (16:9 et 9:16) et deux usages : YouTube accepte une vidéo plus longue, Instagram exige une accroche immédiate et un visionnage souvent muet.

**Recommandation** : tourner en pensant au recadrage vertical (garder le joueur au centre du cadre), alterner plans larges à l’entraînement et gros plans sur le visage, respecter la règle des 180° pendant l’interview. Monter une version longue en 16:9 pour YouTube et une version de moins de 30 secondes en 9:16, avec accroche dès la première seconde et sous-titres incrustés.`,
          },
          questions: [
            ['Que désigne la valeur de plan ?', ['Le prix d’une caméra', 'La taille du sujet dans le cadre', 'La durée d’un plan', 'Le nombre de caméras'], 1, 'Du plan d’ensemble au très gros plan, elle mesure la place du sujet dans l’image.'],
            ['Quel plan cadre un personnage à mi-cuisses ?', ['Le gros plan', 'Le plan américain', 'Le plan d’ensemble', 'Le très gros plan'], 1, 'Le plan américain s’arrête à mi-cuisses, hérité des westerns.'],
            ['Quel plan choisir pour montrer l’émotion sur le visage d’un joueur ?', ['Le plan d’ensemble', 'Le plan moyen', 'Le gros plan', 'Le plan général aérien'], 2, 'Le gros plan cadre le visage et transmet l’émotion.'],
            ['Dans un panoramique, la caméra…', ['Se déplace sur un rail', 'Pivote sur son axe sans se déplacer', 'Change de focale', 'Reste totalement fixe'], 1, 'Le panoramique est une rotation de la caméra sur place.'],
            ['Le zoom est un mouvement de caméra au même titre que le travelling.', ['Vrai', 'Faux'], 1, 'Le zoom est un changement de focale : la caméra ne bouge pas.'],
            ['Que se passe-t-il si l’on franchit l’axe défini par la règle des 180° ?', ['L’image devient floue', 'Le spectateur perd ses repères de direction', 'Le son se coupe', 'La vidéo passe en noir et blanc'], 1, 'Les personnages semblent changer de côté ou de sens de déplacement.'],
            ['Quel format correspond à une vidéo verticale pour TikTok ou les Reels ?', ['16:9', '4:3', '9:16', '21:9'], 2, 'Le 9:16 est le format vertical des réseaux sociaux.'],
            ['Quelle cadence est la norme télévisuelle en Europe ?', ['12 images par seconde', '25 images par seconde', '60 images par seconde', '120 images par seconde'], 1, 'La télévision européenne travaille historiquement à 25 images par seconde.'],
            ['Pourquoi filmer en 50 images par seconde ou plus ?', ['Pour réduire la taille du fichier', 'Pour pouvoir réaliser des ralentis fluides', 'Pour améliorer le son', 'Pour passer en noir et blanc'], 1, 'Plus d’images par seconde permettent de ralentir l’action sans saccade.'],
            ['Qu’est-ce qu’un raccord dans le mouvement ?', ['Un geste commencé dans un plan et terminé dans le suivant', 'Un fondu au noir', 'Une musique ajoutée au montage', 'Un plan sans coupe'], 0, 'La coupe se fait pendant le geste pour la rendre invisible.'],
            ['Pourquoi incruster des sous-titres sur une vidéo destinée aux réseaux sociaux ?', ['Parce que c’est obligatoire', 'Parce qu’une grande partie des vidéos y est regardée sans le son', 'Pour augmenter la résolution', 'Pour réduire la durée'], 1, 'Beaucoup d’utilisateurs regardent en mode muet : sans sous-titres, le message est perdu.'],
            ['Un plan-séquence est une action filmée en un seul plan, sans coupe.', ['Vrai', 'Faux'], 0, 'Le plan-séquence se déroule d’un seul tenant.'],
          ],
        },
        // ---------------------------------------------------------------- 5
        {
          titre: 'Innovation et outils collaboratifs',
          axe: 'Création, digital et nouvelles technologies — 1re année',
          lecon: {
            titre: 'Innover et travailler ensemble',
            cours: `Innover, ce n’est pas seulement inventer : c’est **transformer une idée en valeur** pour des utilisateurs, qu’il s’agisse d’un produit, d’un service, d’un procédé ou d’un modèle économique. Dans le sport business, l’innovation touche aussi bien l’équipement que l’expérience au stade ou la façon de vendre des billets. Elle suppose des méthodes pour tester vite et des outils pour travailler en équipe.

## Innovation incrémentale et innovation de rupture
L’**innovation incrémentale** améliore progressivement un produit existant : une chaussure un peu plus légère, une application plus rapide. L’**innovation de rupture** change les règles du marché, souvent en partant d’une offre plus simple ou moins chère qui séduit d’abord un public négligé. Le concept de **disruption** a été popularisé par l’économiste **Clayton Christensen** à la fin des années 1990.

| Critère | Incrémentale | De rupture |
| Nature | Amélioration de l’existant | Nouvelle façon de répondre au besoin |
| Risque | Faible | Élevé |
| Exemple sportif | Nouvelle version d’un maillot plus respirant | Diffusion des matchs en streaming plutôt qu’à la télévision |

## Le design thinking
Le **design thinking** est une démarche d’innovation **centrée sur l’utilisateur**. Elle se déroule en cinq étapes, popularisées par l’université Stanford.

~ Empathie → Définition → Idéation → Prototype → Test

1. **Empathie** : observer et interroger les utilisateurs pour comprendre leurs besoins réels.
2. **Définition** : formuler précisément le problème à résoudre.
3. **Idéation** : produire un maximum d’idées sans les juger.
4. **Prototype** : fabriquer vite une version simple.
5. **Test** : confronter le prototype aux utilisateurs, puis recommencer si besoin.

## Le MVP
Le **MVP** (*minimum viable product*, produit minimum viable) est la version la plus simple d’un produit qui permet de **tester une hypothèse** auprès de vrais utilisateurs. L’objectif n’est pas la perfection, mais l’apprentissage : savoir vite si l’idée répond à un besoin avant d’investir lourdement.

!> Confondre MVP et produit bâclé. Le MVP est minimal par son périmètre, pas par sa qualité : la fonction testée doit fonctionner correctement.

## Les méthodes agiles : Scrum et Kanban
Le **Manifeste agile** (2001) privilégie la collaboration, les livraisons fréquentes et l’adaptation au changement plutôt qu’un plan figé. **Scrum** organise le travail en **sprints** (cycles courts, souvent de deux à quatre semaines) avec trois rôles : le **Product Owner** (porte la vision et priorise), le **Scrum Master** (facilite la méthode) et l’**équipe de développement**. Chaque sprint comporte une réunion quotidienne courte (*daily scrum*), une revue et une rétrospective. **Kanban** visualise le travail sur un tableau en colonnes (à faire, en cours, terminé) et limite le nombre de tâches en cours.

> L’agilité repose sur un principe simple : livrer souvent, écouter les retours, ajuster.

## Les outils collaboratifs
- **Notion** : documents, bases de données et wikis d’équipe.
- **Slack** : messagerie organisée en canaux par projet ou par sujet.
- **Trello** : tableaux Kanban sous forme de cartes déplaçables.
- **Google Workspace** : documents, tableurs et présentations partagés, modifiés à plusieurs en temps réel.

Un outil ne remplace pas une organisation : il faut décider **qui fait quoi, où l’on range l’information** et quel canal sert à quoi.

## Cas pratique
**Situation** : une association organise un semi-marathon et constate que les inscrits se plaignent des files d’attente au retrait des dossards. L’équipe, composée de bénévoles dispersés, communique par e-mails qui se perdent.

**Analyse** : le problème est double : une expérience coureur dégradée et une organisation interne peu lisible.

**Recommandation** : appliquer le design thinking en interrogeant des coureurs, puis tester un MVP (retrait sur rendez-vous par QR code pour une partie des inscrits) avant de généraliser. Côté équipe, un tableau Kanban dans Trello pour suivre les tâches, un canal Slack par pôle (bénévoles, partenaires, logistique) et un espace Notion qui centralise les procédures.`,
          },
          questions: [
            ['Une chaussure de running un peu plus légère que la version précédente est un exemple d’innovation…', ['De rupture', 'Incrémentale', 'Radicale', 'Juridique'], 1, 'Elle améliore progressivement un produit existant.'],
            ['Quel auteur a popularisé le concept d’innovation de rupture ?', ['Philip Kotler', 'Clayton Christensen', 'Michael Porter', 'Peter Drucker'], 1, 'Clayton Christensen a théorisé la disruption à la fin des années 1990.'],
            ['Quelle est la première étape du design thinking ?', ['Le prototype', 'L’empathie', 'Le test', 'L’idéation'], 1, 'On commence par comprendre les besoins réels des utilisateurs.'],
            ['Que signifie MVP dans le vocabulaire de l’innovation ?', ['Most valuable player', 'Minimum viable product', 'Maximum value project', 'Marketing visual plan'], 1, 'Le minimum viable product est la version la plus simple qui permet de tester une hypothèse.'],
            ['Le MVP est une version de mauvaise qualité qu’on améliore plus tard.', ['Vrai', 'Faux'], 1, 'Il est minimal par son périmètre, pas par sa qualité.'],
            ['En quelle année le Manifeste agile a-t-il été rédigé ?', ['1985', '1995', '2001', '2012'], 2, 'Le Manifeste agile date de 2001.'],
            ['Comment s’appelle un cycle de travail court dans Scrum ?', ['Un sprint', 'Un marathon', 'Un relais', 'Un tour'], 0, 'Le sprint dure souvent de deux à quatre semaines.'],
            ['Dans Scrum, qui porte la vision du produit et priorise les tâches ?', ['Le Scrum Master', 'Le Product Owner', 'Le client final', 'Le directeur financier'], 1, 'Le Product Owner décide des priorités ; le Scrum Master facilite la méthode.'],
            ['Quel outil repose sur des tableaux de cartes déplaçables en colonnes ?', ['Slack', 'Trello', 'Gmail', 'Excel'], 1, 'Trello applique le principe du tableau Kanban.'],
            ['Que fait la méthode Kanban ?', ['Elle visualise le travail en colonnes et limite les tâches en cours', 'Elle supprime les réunions', 'Elle impose des sprints de six mois', 'Elle remplace le chef de projet par une IA'], 0, 'Le tableau Kanban montre l’état de chaque tâche et évite la surcharge.'],
            ['Slack est avant tout un outil de messagerie organisé en canaux.', ['Vrai', 'Faux'], 0, 'Slack structure les échanges en canaux par sujet ou par équipe.'],
            ['Quelle étape du design thinking consiste à produire un maximum d’idées sans les juger ?', ['La définition', 'L’idéation', 'Le test', 'L’empathie'], 1, 'L’idéation vise la quantité d’idées avant de sélectionner.'],
          ],
        },
      ],
    },
  ],
}

// Les bonnes réponses des QCM à quatre options sont réparties par une rotation
// déterministe (position de la question + rang du chapitre) : la source garde la
// lecture naturelle, le quiz sert des positions variées. Les UUID de questions ne
// dépendent ni des options ni de leur ordre. Les vrai/faux restent inchangés.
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
