// Histoire-Géo — CM1, lot A : l’Histoire, du Moyen Âge à la Révolution (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/histoire-geo-cm1-a.mjs

export default {
  slug: 'histoire-geo',
  nom: 'Histoire-Géo',

  titreMigration: 'HISTOIRE-GÉO CM1 (A)',

  motif: 'Le primaire, lot CM1 : châteaux et villes du Moyen Âge, Renaissance, Louis XIV, grandes découvertes, conquêtes et esclavage, Révolution.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Châteaux et villages du Moyen Âge',
          axe: 'Histoire',
          fiche: {
            accroche: 'Seigneurs, chevaliers et paysans : qui fait quoi ?',
            retenir: [
              'Le Moyen Âge dure environ mille ans, de 476 à 1492.',
              'Le seigneur vit dans un château fort et protège les paysans.',
              'Les paysans cultivent la terre et donnent une part des récoltes.',
            ],
            image: 'a small stone castle with a tall tower on a green hill, on a white background',
          },
          lecon: {
            titre: 'Au pied du château fort',
            cours: `Un matin, Yanis visite un vieux village en pierre. Tout en haut de la colline, il découvre les ruines d’un château fort. Il y a presque mille ans, ce lieu était plein de vie.

## Le Moyen Âge
Le **Moyen Âge** est la période qui va de 476 à 1492. Elle dure environ mille ans.

% frise 476 = Fin de l’Empire romain d’Occident ; 800 = Charlemagne devient empereur ; 1492 = Colomb arrive en Amérique

## Le château fort
Le **seigneur** habite dans un **château fort**. Il le fait construire pour se défendre. Un fossé, de hauts **remparts** et un **pont-levis** que l’on relève protègent l’entrée. Au centre se dresse le **donjon**, la tour la plus haute et la plus solide. Le **chevalier** est un guerrier à cheval qui sert le seigneur.

% planche chateau

## Le village
Autour du château, des **paysans** cultivent les champs. Ils vivent dans de petites maisons, près de l’église, du moulin et du four. Le seigneur les protège. En échange, ils lui donnent une partie de leurs récoltes et travaillent pour lui.

| Qui ? | Son rôle |
| le seigneur | il protège et il commande |
| le chevalier | il combat à cheval |
| le paysan | il cultive la terre |

!> Un château fort n’est pas un palais de roi : c’est la maison fortifiée d’un seigneur.

> Au Moyen Âge, le seigneur protège les paysans, et les paysans travaillent pour lui.`,
          },
          questions: [
            ['Qui habitait dans le château fort ?', ['Le seigneur et sa famille', 'Les paysans du village', 'Les moines de l’abbaye', 'Les marchands de la ville'], 0, 'Le seigneur et sa famille vivaient au château. Les paysans habitaient dans le village, autour.'],
            ['Le donjon est la tour la plus haute et la plus solide du château.', ['Vrai', 'Faux'], 0, 'Le donjon est la tour principale du château fort.'],
            ['À quoi sert le pont-levis ?', ['À fermer l’entrée en le relevant', 'À faire passer l’eau du fossé', 'À surveiller les ennemis de loin', 'À garder les chevaux du seigneur'], 0, 'On relève le pont-levis pour fermer l’entrée du château.'],
            ['Quel événement a eu lieu en premier ?\n% frise 476 = Fin de l’Empire romain d’Occident ; 800 = Charlemagne devient empereur ; 1492 = Colomb arrive en Amérique', ['La fin de l’Empire romain d’Occident', 'Charlemagne devient empereur', 'Colomb arrive en Amérique', 'Le château de Versailles'], 0, 'Le plus ancien événement de la frise est 476, la fin de l’Empire romain d’Occident.'],
            ['Les paysans habitaient dans le donjon du château.', ['Vrai', 'Faux'], 1, 'Les paysans vivaient dans des maisons simples, dans le village autour du château.'],
            ['Les gros murs qui entourent le château s’appellent les ___.', ['remparts', 'vitraux', 'arcades', 'sillons'], 0, 'Les remparts sont les murs épais qui défendent le château.', 'cm1-hg-chateau-remparts'],
            ['Pourquoi les paysans donnaient-ils une partie de leurs récoltes au seigneur ?', ['Parce qu’il les protégeait', 'Parce qu’il les payait chaque mois', 'Parce qu’ils l’avaient élu', 'Parce qu’il cultivait leurs champs'], 0, 'Le seigneur protégeait les paysans. En échange, ils lui donnaient une part de leurs récoltes.'],
            ['Le seigneur payait un salaire chaque mois aux paysans.', ['Vrai', 'Faux'], 1, 'Ce sont les paysans qui travaillaient pour le seigneur et lui donnaient une partie de leur récolte.'],
            ['Dans le village, quel bâtiment servait à moudre le grain en farine ?', ['Le moulin', 'Le four', 'La grange', 'La forge'], 0, 'Le moulin moud le grain pour en faire de la farine. Le four sert à cuire le pain.'],
            ['Combien d’années passent entre Charlemagne empereur et Colomb en Amérique ?\n% frise 476 = Fin de l’Empire romain d’Occident ; 800 = Charlemagne devient empereur ; 1492 = Colomb arrive en Amérique', ['692 ans', '592 ans', '792 ans', '682 ans'], 0, '1492 − 800 = 692 ans.'],
            ['Un chevalier combat à cheval pour son seigneur.', ['Vrai', 'Faux'], 0, 'Le chevalier est un guerrier à cheval au service du seigneur.'],
            ['Des ennemis attaquent un château. Qu’est-ce qui les gêne le plus ?', ['Le fossé et les murs épais', 'Les champs et les vergers', 'Le moulin et le four', 'La grange et l’étable'], 0, 'Le fossé et les remparts empêchent d’approcher et d’entrer dans le château.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Villes et églises du Moyen Âge',
          axe: 'Histoire',
          fiche: {
            accroche: 'Marchés, artisans et cathédrales qui touchent le ciel.',
            retenir: [
              'À partir du XIe siècle, les villes grandissent derrière leurs remparts.',
              'Les artisans et les marchands travaillent en ville, autour de la place.',
              'Les cathédrales gothiques ont de grandes fenêtres et des vitraux.',
            ],
            image: 'a gothic cathedral with two tall towers on a white background',
          },
          lecon: {
            titre: 'Au marché, à l’église',
            cours: `Un samedi, Lina accompagne ses grands-parents dans une vieille ville. Sur la place, c’est le marché. Au fond, une immense cathédrale domine les toits. Au Moyen Âge, la scène aurait été à peu près la même.

## La ville médiévale
À partir du XIe siècle, les villes grandissent. Elles sont entourées de **remparts**. On y vient pour acheter et pour vendre. Les **artisans** fabriquent des objets à la main, dans leur atelier. Les **marchands** vendent leurs produits sur la place.
| Métier | Ce qu’il fait |
| boulanger | il fait le pain |
| forgeron | il travaille le fer |
| tisserand | il fabrique des tissus |

## Les églises
La religion tient une grande place. Le dimanche, les habitants se retrouvent à l’église. Dans une **abbaye**, les moines prient et copient des livres à la main.

## Roman puis gothique
L’église **romane** a des murs épais et de petites fenêtres. À partir du XIIe siècle, on bâtit des cathédrales **gothiques** : plus hautes, avec de grandes fenêtres fermées par des **vitraux**. Notre-Dame de Paris est commencée en 1163.

% frise XIe siècle = Églises romanes ; 1163 = Début de Notre-Dame de Paris ; XIIIe siècle = Grandes cathédrales gothiques

!> Une cathédrale ne se construit pas en quelques mois : il faut parfois plus de cent ans.

> Au Moyen Âge, les villes se développent et on bâtit de grandes cathédrales.`,
          },
          questions: [
            ['Où se tenait le marché d’une ville du Moyen Âge ?', ['Sur la place, au cœur de la ville', 'Dans l’église, devant l’autel', 'Dans le château du seigneur', 'Dehors, au milieu des bois'], 0, 'Le marché se tenait sur la grande place, au centre de la ville.'],
            ['Les artisans fabriquent des objets à la main.', ['Vrai', 'Faux'], 0, 'Boulanger, forgeron ou tisserand : les artisans travaillent de leurs mains.'],
            ['Quel artisan fabrique le pain ?', ['Le boulanger', 'Le forgeron', 'Le tisserand', 'Le meunier'], 0, 'Le boulanger fait le pain. Le forgeron travaille le fer et le tisserand fait les tissus.'],
            ['Que commence-t-on à construire en 1163 ?\n% frise XIe siècle = Églises romanes ; 1163 = Début de Notre-Dame de Paris ; XIIIe siècle = Grandes cathédrales gothiques', ['Notre-Dame de Paris', 'Un château fort', 'Une abbaye romane', 'Le palais de Versailles'], 0, 'En 1163 commence la construction de Notre-Dame de Paris.'],
            ['Dans une ville du Moyen Âge, tous les habitants étaient paysans.', ['Vrai', 'Faux'], 1, 'En ville vivaient des artisans, des marchands et des moines, pas seulement des paysans.'],
            ['Les grandes fenêtres colorées des cathédrales s’appellent des ___.', ['vitraux', 'remparts', 'donjons', 'créneaux'], 0, 'Les vitraux sont des fenêtres en verre coloré, typiques des cathédrales gothiques.', 'cm1-hg-villes-vitraux'],
            ['Que voit-on dans une église gothique ?', ['De grandes fenêtres et des vitraux', 'De petites fenêtres et des murs épais', 'Un toit plat et un fossé', 'Des tours rondes et un pont-levis'], 0, 'L’église gothique est haute et claire. Les petites fenêtres sont celles de l’église romane.'],
            ['Notre-Dame de Paris est une cathédrale gothique.', ['Vrai', 'Faux'], 0, 'Commencée en 1163, Notre-Dame de Paris est une cathédrale gothique.'],
            ['Que font les moines dans une abbaye ?', ['Ils prient et copient des livres', 'Ils gardent les remparts', 'Ils vendent au marché', 'Ils forment les chevaliers'], 0, 'Dans les abbayes, les moines prient et copient des livres à la main.'],
            ['Quelle église est la plus ancienne sur la frise ?\n% frise XIe siècle = Églises romanes ; 1163 = Début de Notre-Dame de Paris ; XIIIe siècle = Grandes cathédrales gothiques', ['L’église romane', 'La cathédrale gothique', 'Notre-Dame de Paris', 'Elles sont du même siècle'], 0, 'Les églises romanes datent du XIe siècle : elles sont les plus anciennes.'],
            ['Les cathédrales étaient construites en quelques mois.', ['Vrai', 'Faux'], 1, 'Il fallait des dizaines d’années, parfois plus d’un siècle, pour bâtir une cathédrale.'],
            ['Pourquoi les villes avaient-elles des remparts ?', ['Pour se protéger des attaques', 'Pour faire payer le marché', 'Pour garder les moines', 'Pour loger les artisans'], 0, 'Les remparts défendent la ville contre les ennemis.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'François Ier et la Renaissance',
          axe: 'Histoire',
          fiche: {
            accroche: 'Un roi, des artistes et une nouvelle façon de penser.',
            retenir: [
              'François Ier est roi de France de 1515 à 1547.',
              'La Renaissance est née en Italie : on admire l’Antiquité.',
              'Le roi aide des artistes et fait construire Chambord.',
            ],
            image: 'a Renaissance castle with round towers and many chimneys on a white background',
          },
          lecon: {
            titre: 'Un roi et des artistes',
            cours: `Zoé visite le château de Chambord. Elle monte un grand escalier à double spirale, puis regarde les toits pleins de cheminées. Ce château a été commencé par François Ier.

## Un roi de la Renaissance
François Ier devient roi en 1515. La même année, il gagne la bataille de Marignan, en Italie. Il règne jusqu’en 1547.

## La Renaissance
La **Renaissance** veut dire « naître de nouveau ». Les artistes et les savants s’intéressent à l’Antiquité, celle des Grecs et des Romains. Le mouvement commence en Italie. Vers 1450, Gutenberg invente l’**imprimerie** : les livres se fabriquent plus vite et circulent partout.

## Le roi mécène
François Ier est un **mécène** : il aide des artistes en les payant. Il invite en France Léonard de Vinci, qui peint la Joconde et meurt près d’Amboise en 1519. Il fait aussi construire Chambord.
En 1539, il décide que les actes officiels seront écrits en français et non plus en latin.

% frise Vers 1450 = Gutenberg invente l’imprimerie ; 1515 = François Ier devient roi ; 1519 = Début de Chambord ; 1539 = Le français devient la langue officielle

!> Ne confonds pas : Chambord est de François Ier, Versailles est de Louis XIV.

> La Renaissance est une période de découvertes et d’art, au temps de François Ier.`,
          },
          questions: [
            ['Quel roi de France règne de 1515 à 1547 ?', ['François Ier', 'Louis XIV', 'Henri IV', 'Charlemagne'], 0, 'François Ier devient roi en 1515 et règne jusqu’en 1547.'],
            ['Le mot « Renaissance » veut dire « naître de nouveau ».', ['Vrai', 'Faux'], 0, 'À la Renaissance, on redécouvre l’Antiquité : les arts et les sciences renaissent.'],
            ['À quoi sert l’imprimerie de Gutenberg ?', ['À fabriquer des livres bien plus vite', 'À voyager plus vite en bateau', 'À construire des châteaux', 'À soigner les malades'], 0, 'L’imprimerie permet de produire beaucoup de livres rapidement.'],
            ['Quel événement a lieu en premier ?\n% frise Vers 1450 = Gutenberg invente l’imprimerie ; 1515 = François Ier devient roi ; 1519 = Début de Chambord ; 1539 = Le français devient la langue officielle', ['L’invention de l’imprimerie', 'François Ier devient roi', 'Le début de Chambord', 'Le français langue officielle'], 0, 'Vers 1450, l’imprimerie est inventée : c’est le plus ancien événement de la frise.'],
            ['François Ier a fait construire le château de Versailles.', ['Vrai', 'Faux'], 1, 'Versailles est un château de Louis XIV. François Ier a fait construire Chambord.'],
            ['Le château de ___, avec son escalier à double spirale, a été commencé par François Ier.', ['Chambord', 'Versailles', 'Vincennes', 'Angers'], 0, 'Chambord, commencé en 1519, est un grand château de la Renaissance.', 'cm1-hg-francois-chambord'],
            ['Pourquoi dit-on que François Ier est un mécène ?', ['Il aide et paie des artistes', 'Il gagne toutes ses batailles', 'Il vit dans plusieurs châteaux', 'Il voyage dans toute l’Italie'], 0, 'Un mécène soutient les artistes. François Ier invite Léonard de Vinci en France.'],
            ['Léonard de Vinci est mort en France.', ['Vrai', 'Faux'], 0, 'Invité par François Ier, Léonard de Vinci est mort près d’Amboise en 1519.'],
            ['Que décide François Ier en 1539 ?', ['Les actes officiels sont écrits en français', 'Les actes officiels sont écrits en latin', 'Les actes officiels sont écrits en italien', 'Les actes officiels sont écrits en patois'], 0, 'En 1539, le français remplace le latin dans les actes officiels.'],
            ['Combien d’années passent entre 1515 et 1539 ?\n% frise Vers 1450 = Gutenberg invente l’imprimerie ; 1515 = François Ier devient roi ; 1519 = Début de Chambord ; 1539 = Le français devient la langue officielle', ['24 ans', '14 ans', '34 ans', '25 ans'], 0, '1539 − 1515 = 24 ans.'],
            ['Les artistes de la Renaissance cherchent surtout à copier le Moyen Âge.', ['Vrai', 'Faux'], 1, 'Ils s’inspirent surtout de l’Antiquité, celle des Grecs et des Romains.'],
            ['En 1515, à Marignan, François Ier…', ['gagne une grande bataille en Italie', 'perd une grande bataille en Italie', 'gagne une grande bataille en Espagne', 'gagne une grande bataille en Allemagne'], 0, 'La victoire de Marignan, en Italie, a lieu en 1515.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Louis XIV, le Roi-Soleil',
          axe: 'Histoire',
          fiche: {
            accroche: 'Le roi qui régna soixante-douze ans et vécut à Versailles.',
            retenir: [
              'Louis XIV est roi de 1643 à 1715 : il règne soixante-douze ans.',
              'Le soleil est son emblème : on l’appelle le Roi-Soleil.',
              'Il décide presque seul et s’installe à Versailles avec sa cour.',
            ],
            image: 'a golden sun with straight rays like a royal emblem on a white background',
          },
          lecon: {
            titre: 'Le roi qui décide de tout',
            cours: `Tom visite le château de Versailles. Dans la galerie des Glaces, il voit des dizaines de miroirs et des lustres qui brillent. Ce palais est celui du roi Louis XIV.

## Un très long règne
Louis XIV naît en 1638. Il devient roi en 1643, à seulement 4 ans. À partir de 1661, il gouverne lui-même. Il meurt en 1715 : son règne a duré 72 ans.

## Le Roi-Soleil
Louis XIV a choisi pour emblème le soleil, car il éclaire tout, comme le roi son royaume.

% image soleil

## Un pouvoir absolu
Sous Louis XIV, la monarchie est **absolue** : le roi décide presque seul. Il s’appuie sur des ministres, comme Colbert, qui s’occupe des finances.

## Versailles et la cour
En 1682, le roi s’installe à Versailles avec sa **cour**, c’est-à-dire les nobles qui vivent autour de lui. Ainsi, il les garde près de lui et les surveille.

% frise 1643 = Louis XIV devient roi à 4 ans ; 1661 = Il gouverne lui-même ; 1682 = La cour s’installe à Versailles ; 1715 = Mort de Louis XIV

!> Louis XIV n’a pas régné 72 ans seul : enfant, il était guidé par sa mère et son ministre.

> Louis XIV, le Roi-Soleil, règne de 1643 à 1715 et gouverne depuis Versailles.`,
          },
          questions: [
            ['Quel roi de France a régné de 1643 à 1715 ?', ['Louis XIV', 'Louis XIII', 'Louis XV', 'Louis XVI'], 0, 'Louis XIV est roi de 1643 à sa mort en 1715.'],
            ['Le soleil est l’emblème de Louis XIV.', ['Vrai', 'Faux'], 0, 'Il a choisi le soleil comme emblème : on le surnomme le Roi-Soleil.'],
            ['Quel âge a Louis XIV quand il devient roi ?', ['4 ans', '14 ans', '21 ans', '40 ans'], 0, 'Né en 1638, il devient roi en 1643 : il a 4 ans.'],
            ['Que se passe-t-il en 1682 ?\n% frise 1643 = Louis XIV devient roi à 4 ans ; 1661 = Il gouverne lui-même ; 1682 = La cour s’installe à Versailles ; 1715 = Mort de Louis XIV', ['La cour s’installe à Versailles', 'Louis XIV devient roi', 'Louis XIV meurt', 'Louis XIV gouverne seul'], 0, 'En 1682, le roi et sa cour s’installent à Versailles.'],
            ['Louis XIV a fait construire le château de Chambord.', ['Vrai', 'Faux'], 1, 'Chambord a été commencé par François Ier. Louis XIV a développé Versailles.'],
            ['Le roi Louis XIV s’installe dans le château de ___.', ['Versailles', 'Chambord', 'Chenonceau', 'Vincennes'], 0, 'Louis XIV et sa cour s’installent à Versailles en 1682.', 'cm1-hg-louisxiv-versailles'],
            ['Pourquoi Louis XIV garde-t-il les nobles près de lui, à Versailles ?', ['Pour mieux les surveiller', 'Pour les protéger des paysans', 'Pour leur apprendre à lire', 'Pour leur vendre des terres'], 0, 'À Versailles, les nobles vivent près du roi, qui peut les surveiller.'],
            ['Colbert aide Louis XIV à gérer les finances du royaume.', ['Vrai', 'Faux'], 0, 'Colbert est le ministre des finances de Louis XIV.'],
            ['Comment s’appelle la grande pièce de Versailles pleine de miroirs ?', ['La galerie des Glaces', 'La salle du Donjon', 'Le salon des Rois', 'La chambre des Vitraux'], 0, 'La galerie des Glaces est la pièce aux grands miroirs, dans le château de Versailles.'],
            ['Combien d’années dure le règne de Louis XIV ?\n% frise 1643 = Louis XIV devient roi à 4 ans ; 1661 = Il gouverne lui-même ; 1682 = La cour s’installe à Versailles ; 1715 = Mort de Louis XIV', ['72 ans', '62 ans', '82 ans', '52 ans'], 0, '1715 − 1643 = 72 ans.'],
            ['Louis XIV est mort en 1789.', ['Vrai', 'Faux'], 1, 'Il est mort en 1715, bien avant la Révolution de 1789.'],
            ['Que veut dire « monarchie absolue » ?', ['Le roi décide presque seul', 'Le peuple vote les lois', 'Le roi partage son pouvoir', 'Les nobles gouvernent'], 0, 'Dans une monarchie absolue, le roi a presque tous les pouvoirs.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les grandes découvertes',
          axe: 'Histoire',
          fiche: {
            accroche: 'Colomb, Vasco de Gama, Magellan : la Terre s’agrandit.',
            retenir: [
              'En 1492, Colomb traverse l’Atlantique et arrive en Amérique.',
              'En 1498, Vasco de Gama atteint les Indes en contournant l’Afrique.',
              'L’expédition de Magellan réalise le premier tour du monde.',
            ],
            image: 'a small wooden sailing ship with white sails on a white background',
          },
          lecon: {
            titre: 'Partir vers l’inconnu',
            cours: `Noé fait tourner un globe du bout du doigt. Il y a plus de cinq cents ans, les Européens ne connaissaient pas tous ces continents. Des navigateurs ont osé partir pour les découvrir.

## Pourquoi partir ?
Les Européens veulent rapporter d’Asie des épices et de la soie. Mais la route par la terre est longue et chère. Ils cherchent donc une route par la mer.

## Des bateaux et des instruments
Les navigateurs utilisent des **caravelles**, des navires légers et rapides. Ils se repèrent avec la **boussole**, qui indique le nord, et avec l’astrolabe, qui mesure la hauteur des étoiles.

## Les grands voyages
En 1492, **Christophe Colomb**, au service de l’Espagne, traverse l’océan Atlantique. Il arrive en Amérique mais croit être aux Indes.

% carte monde-colomb

En 1498, le Portugais **Vasco de Gama** atteint les Indes en contournant l’Afrique. De 1519 à 1522, l’expédition de **Magellan** fait le premier tour du monde. Magellan meurt en route. Sur cinq navires, un seul revient en Espagne.

% frise 1492 = Colomb arrive en Amérique ; 1498 = Vasco de Gama atteint les Indes ; 1519 = Départ de l’expédition de Magellan ; 1522 = Retour en Espagne

!> Colomb pensait être arrivé en Asie : il n’a jamais su qu’il avait trouvé un nouveau continent.

> Au XVe et au XVIe siècle, les navigateurs européens explorent le monde par la mer.`,
          },
          questions: [
            ['Quel navigateur arrive en Amérique en 1492 ?', ['Christophe Colomb', 'Vasco de Gama', 'Magellan', 'Louis XIV'], 0, 'En 1492, Christophe Colomb traverse l’Atlantique et arrive en Amérique.'],
            ['Vasco de Gama est un navigateur portugais.', ['Vrai', 'Faux'], 0, 'Vasco de Gama est portugais : il atteint les Indes en 1498.'],
            ['Quel instrument indique le nord aux navigateurs ?', ['La boussole', 'Le sablier', 'La longue-vue', 'Le gouvernail'], 0, 'La boussole a une aiguille qui montre toujours le nord.'],
            ['Quel océan Colomb traverse-t-il ?\n% carte monde-colomb', ['L’océan Atlantique', 'L’océan Pacifique', 'L’océan Indien', 'L’océan Arctique'], 0, 'Colomb part d’Europe et traverse l’océan Atlantique vers l’ouest.'],
            ['Colomb savait qu’il avait découvert un nouveau continent.', ['Vrai', 'Faux'], 1, 'Colomb croyait être arrivé aux Indes, en Asie.'],
            ['Les navires légers et rapides des explorateurs s’appelaient des ___.', ['caravelles', 'galères', 'pirogues', 'gondoles'], 0, 'La caravelle est un petit navire rapide, très utilisé par les explorateurs.', 'cm1-hg-decouvertes-caravelles'],
            ['Comment Vasco de Gama atteint-il les Indes ?', ['En contournant l’Afrique', 'En traversant l’Amérique', 'En traversant l’Arctique', 'En longeant l’Australie'], 0, 'Il passe par le sud de l’Afrique, puis traverse l’océan Indien.'],
            ['L’expédition de Magellan est la première à faire le tour du monde.', ['Vrai', 'Faux'], 0, 'Elle part en 1519 et revient en Espagne en 1522.'],
            ['Pourquoi les Européens cherchent-ils une route vers l’Asie ?', ['Pour rapporter des épices et de la soie', 'Pour rapporter du café et du coton', 'Pour rapporter du pétrole et du fer', 'Pour rapporter du maïs et du tabac'], 0, 'Les épices et la soie d’Asie sont très recherchées en Europe.'],
            ['Combien d’années passent entre Colomb et Vasco de Gama ?\n% frise 1492 = Colomb arrive en Amérique ; 1498 = Vasco de Gama atteint les Indes ; 1519 = Départ de l’expédition de Magellan ; 1522 = Retour en Espagne', ['6 ans', '8 ans', '16 ans', '5 ans'], 0, '1498 − 1492 = 6 ans.'],
            ['Christophe Colomb était un navigateur français.', ['Vrai', 'Faux'], 1, 'Colomb était né à Gênes, en Italie. Il voyage pour le compte de l’Espagne.'],
            ['Quel pays finance le voyage de Colomb en 1492 ?', ['L’Espagne', 'Le Portugal', 'La France', 'L’Angleterre'], 0, 'Les souverains d’Espagne financent le voyage de Colomb.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les conquêtes et l’esclavage',
          axe: 'Histoire',
          fiche: {
            accroche: 'Une page grave de l’histoire : des êtres humains privés de liberté.',
            retenir: [
              'Les Européens conquièrent de grands territoires en Amérique.',
              'La traite négrière a déporté des millions d’Africains.',
              'En France, l’esclavage est aboli pour toujours en 1848.',
            ],
            image: 'a simple old sailing ship on the sea with a broken chain beside it, on a white background',
          },
          lecon: {
            titre: 'Conquêtes, traite et abolition',
            cours: `Dans le cahier d’Awa, la maîtresse a écrit : « Aujourd’hui, nous parlons d’une histoire difficile. » Elle raconte comment des millions de personnes ont été privées de liberté. Cette histoire se raconte avec sérieux, car elle est vraie.

## Des conquêtes en Amérique
Après Colomb, des Espagnols partent en Amérique. Entre 1519 et 1521, Cortés renverse l’empire des Aztèques. Pizarro conquiert l’empire des Incas vers 1532. Ces conquêtes sont violentes. Les maladies venues d’Europe font aussi mourir beaucoup d’habitants.

## La traite et l’esclavage
Pour travailler dans les plantations, les Européens font venir des Africains. Ils sont capturés, puis embarqués de force sur des navires : c’est la **traite**. Des millions de personnes sont déportées. Elles sont réduites en **esclavage** : elles n’ont aucune liberté et appartiennent à un maître.

% carte monde-triangle

Les navires relient trois continents : ce commerce s’appelle le **commerce triangulaire**.
~ Europe → Afrique → Amérique → Europe
Les bateaux reviennent chargés de sucre, de café et de coton.

## La fin de l’esclavage
En 1794, la France abolit l’esclavage, mais Napoléon Bonaparte le rétablit en 1802. Il est aboli pour toujours en 1848, grâce notamment à Victor Schœlcher.

% frise 1519 = Cortés et les Aztèques ; 1685 = Le Code noir ; 1794 = Première abolition ; 1802 = L’esclavage est rétabli ; 1848 = Abolition définitive

!> La fin de l’esclavage n’a pas eu lieu en une seule fois : elle a pris plusieurs dates.

> La traite et l’esclavage ont fait souffrir des millions de personnes. En France, ils sont abolis en 1848.`,
          },
          questions: [
            ['Que veut dire être réduit en esclavage ?', ['Être privé de sa liberté', 'Être très mal payé', 'Être envoyé à la guerre', 'Être soumis à l’impôt'], 0, 'Un esclave n’est pas libre : il appartient à un maître et doit travailler sans choisir.'],
            ['Pendant la traite, des millions d’Africains ont été déportés vers l’Amérique.', ['Vrai', 'Faux'], 0, 'La traite a déporté de force des millions de personnes depuis l’Afrique.'],
            ['Quel empire Cortés renverse-t-il entre 1519 et 1521 ?', ['L’empire des Aztèques', 'L’empire des Incas', 'L’empire des Mayas', 'L’empire des Iroquois'], 0, 'Cortés détruit l’empire aztèque. Pizarro, lui, conquiert celui des Incas.'],
            ['Combien de continents le commerce triangulaire relie-t-il ?\n% carte monde-triangle', ['Trois', 'Deux', 'Quatre', 'Cinq'], 0, 'Il relie l’Europe, l’Afrique et l’Amérique : trois continents.'],
            ['Les peuples d’Amérique n’ont pas souffert des maladies venues d’Europe.', ['Vrai', 'Faux'], 1, 'Ces maladies, nouvelles pour eux, ont fait mourir beaucoup d’habitants.'],
            ['Pendant la traite, les captifs africains étaient vendus comme ___.', ['esclaves', 'soldats', 'artisans', 'marins'], 0, 'Les captifs étaient vendus comme esclaves, sans aucune liberté.', 'cm1-hg-esclavage-esclaves'],
            ['Quels produits les navires ramènent-ils d’Amérique vers l’Europe ?', ['Du sucre, du café et du coton', 'Du blé, du lait et du fromage', 'Du fer, du charbon et du bois', 'Des épées, des armures et des canons'], 0, 'Les plantations d’Amérique produisent du sucre, du café et du coton.'],
            ['En France, l’esclavage est aboli définitivement en 1848.', ['Vrai', 'Faux'], 0, 'Après 1794 et le rétablissement de 1802, l’abolition définitive date de 1848.'],
            ['Quel homme politique a beaucoup agi pour abolir l’esclavage en 1848 ?', ['Victor Schœlcher', 'Napoléon Ier', 'Louis XIV', 'Jules Ferry'], 0, 'Victor Schœlcher a lutté pour l’abolition de l’esclavage.'],
            ['Combien d’années séparent la première abolition de l’abolition définitive ?\n% frise 1519 = Cortés et les Aztèques ; 1685 = Le Code noir ; 1794 = Première abolition ; 1802 = L’esclavage est rétabli ; 1848 = Abolition définitive', ['54 ans', '48 ans', '64 ans', '46 ans'], 0, '1848 − 1794 = 54 ans.'],
            ['L’esclavage a été aboli en 1794 et n’a jamais été rétabli.', ['Vrai', 'Faux'], 1, 'Napoléon Bonaparte l’a rétabli en 1802. L’abolition définitive date de 1848.'],
            ['Que fait Napoléon Bonaparte en 1802 ?', ['Il rétablit l’esclavage dans les colonies', 'Il abolit l’esclavage définitivement', 'Il écrit le Code noir', 'Il interdit la traite en Afrique'], 0, 'En 1802, Napoléon Bonaparte rétablit l’esclavage dans les colonies françaises.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: '1789, la Révolution',
          axe: 'Histoire',
          fiche: {
            accroche: 'Pourquoi fête-t-on la Bastille le 14 juillet ?',
            retenir: [
              'En 1789, la société est divisée en trois ordres, très inégaux.',
              'Le 14 juillet 1789, les Parisiens prennent la Bastille.',
              'La Déclaration des droits dit que tous naissent libres et égaux.',
            ],
            image: 'a blue, white and red flag waving on a pole, on a white background',
          },
          lecon: {
            titre: 'Quand le peuple prend la parole',
            cours: `Le 14 juillet, Malo regarde les feux d’artifice à Paris. Sa grand-mère lui explique : « On fête un jour de 1789, quand tout a changé en France. »

## Avant 1789
Le roi Louis XVI gouverne. Les Français sont répartis en trois **ordres** : le clergé, la noblesse et le **tiers état**. Le tiers état regroupe presque tous les Français, mais il paie la plupart des impôts.

## L’année 1789
En mai, le roi réunit les représentants des trois ordres : ce sont les États généraux. Le 14 juillet, des Parisiens prennent la **Bastille**, une forteresse-prison. Dans la nuit du 4 août, les privilèges de la noblesse sont supprimés. Le 26 août, la **Déclaration des droits de l’homme et du citoyen** affirme que les hommes naissent libres et égaux en droits.

% frise 5 mai 1789 = Les États généraux ; 14 juillet 1789 = Prise de la Bastille ; 26 août 1789 = Déclaration des droits ; 1792 = La République est proclamée

## Les symboles
Le drapeau tricolore, bleu, blanc, rouge, naît pendant la Révolution. La devise de la République est : « Liberté, Égalité, Fraternité ».

% drapeau France

En 1792, la France devient une République : il n’y a plus de roi.

!> Le 14 juillet n’est pas l’anniversaire du roi : c’est la date de la prise de la Bastille.

> En 1789, la Révolution met fin aux privilèges et affirme que les hommes naissent libres et égaux.`,
          },
          questions: [
            ['Quel roi règne en France en 1789 ?', ['Louis XVI', 'Louis XIV', 'Louis XV', 'Louis XVIII'], 0, 'Louis XVI est roi quand la Révolution éclate, en 1789.'],
            ['Le tiers état représente la grande majorité des Français.', ['Vrai', 'Faux'], 0, 'Le tiers état regroupe presque tous les Français, mais il paie la plupart des impôts.'],
            ['Quels sont les trois ordres en 1789 ?', ['Le clergé, la noblesse et le tiers état', 'Le roi, les ministres et les juges', 'Les nobles, les soldats et les paysans', 'Les moines, les marchands et les rois'], 0, 'Les trois ordres sont le clergé, la noblesse et le tiers état.'],
            ['Quel événement suit la prise de la Bastille sur la frise ?\n% frise 5 mai 1789 = Les États généraux ; 14 juillet 1789 = Prise de la Bastille ; 26 août 1789 = Déclaration des droits ; 1792 = La République est proclamée', ['La Déclaration des droits', 'Les États généraux', 'La proclamation de la République', 'La mort du roi'], 0, 'Après le 14 juillet vient le 26 août : la Déclaration des droits.'],
            ['En 1789, le roi de France est élu par le peuple.', ['Vrai', 'Faux'], 1, 'Le roi tient sa place de sa famille, il n’est pas élu.'],
            ['Le 14 juillet 1789, les Parisiens prennent la ___.', ['Bastille', 'Sorbonne', 'Conciergerie', 'Madeleine'], 0, 'La Bastille est une forteresse-prison de Paris.', 'cm1-hg-revolution-bastille'],
            ['Que proclame la Déclaration des droits de l’homme et du citoyen ?', ['Les hommes naissent libres et égaux en droits', 'Le roi garde tous les pouvoirs du royaume', 'Tous les Français ont le même salaire', 'Les nobles gardent leurs privilèges fiscaux'], 0, 'La Déclaration de 1789 affirme que les hommes naissent libres et égaux en droits.'],
            ['Le drapeau tricolore est un symbole né de la Révolution.', ['Vrai', 'Faux'], 0, 'Bleu, blanc, rouge : le drapeau tricolore naît pendant la Révolution.'],
            ['Que se passe-t-il dans la nuit du 4 août 1789 ?', ['Les privilèges de la noblesse sont supprimés', 'Le roi s’enfuit de Paris pour Varennes', 'La Bastille est prise par la foule', 'La République est proclamée à Paris'], 0, 'La nuit du 4 août, les privilèges sont supprimés.'],
            ['Combien d’années passent entre la prise de la Bastille et la République ?\n% frise 5 mai 1789 = Les États généraux ; 14 juillet 1789 = Prise de la Bastille ; 26 août 1789 = Déclaration des droits ; 1792 = La République est proclamée', ['3 ans', '2 ans', '4 ans', '5 ans'], 0, '1792 − 1789 = 3 ans.'],
            ['Le 14 juillet rappelle la date de naissance de Louis XVI.', ['Vrai', 'Faux'], 1, 'Le 14 juillet rappelle la prise de la Bastille, en 1789.'],
            ['Quelle est la devise de la République française ?', ['Liberté, Égalité, Fraternité', 'Liberté, Justice, Solidarité', 'Égalité, Travail, Patrie', 'Union, Force, Liberté'], 0, 'La devise est « Liberté, Égalité, Fraternité ».'],
          ],
        },
      ],
    },
  ],
}
