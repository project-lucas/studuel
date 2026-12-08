// Histoire-géo — CE2, les 8 chapitres (08/12/2026).
// Programme : BO n° 22 du 28/05/2026 (cycle 2), CE2 : Paléolithique et Néolithique, Rome et la
// Gaule romaine, la construction du royaume de France ; la population, se loger, travailler.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/histoire-geo-ce2.mjs

export default {
  slug: 'histoire-geo',
  nom: 'Histoire-Géo',

  titreMigration: 'HISTOIRE-GÉO CE2',

  motif: 'Le primaire, CE2 : de la Préhistoire aux rois de France, vivre en France.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Le Paléolithique',
          axe: 'Histoire',
          fiche: {
            accroche: 'Les premiers humains marchent et chassent.',
            retenir: ['Les humains sont nomades : ils se déplacent.', 'Ils vivent de chasse, de pêche et de cueillette.', 'Ils taillent la pierre, font du feu et peignent.'],
            image: 'a stone axe, a small campfire and a painted horse on a cave wall',
          },
          lecon: {
            titre: 'Sur les traces du mammouth',
            cours: `En 1940, quatre jeunes entrent dans une grotte à Lascaux. Leur lampe éclaire des taureaux et des chevaux peints sur les murs. Qui les a dessinés ?

## Des nomades
Au **Paléolithique**, les humains sont **nomades** : ils suivent les animaux. Ils dorment sous des tentes de peaux ou à l’entrée des grottes. Ils vivent de **chasse**, de **pêche** et de **cueillette**.

## Le feu et les outils
Ils **taillent** la pierre pour couper. Ils apprennent à maîtriser le **feu** : il chauffe, éclaire, cuit et éloigne les bêtes.

% frise Il y a 3 millions d’années = les premiers outils ; Il y a 400 000 ans = le feu ; Il y a 20 000 ans = les peintures de Lascaux

## Des artistes
Ils peignent avec de la terre colorée et du charbon.

!> Ils n’ont jamais vu de dinosaures : ils avaient disparu depuis très longtemps.

> Au Paléolithique, les humains sont nomades. Ils chassent, taillent la pierre et peignent.`,
          },
          questions: [
            ['Un nomade est quelqu’un qui…', ['se déplace souvent', 'cultive un champ', 'vit dans un château', 'élève des vaches'], 0, 'Un nomade change souvent d’endroit.'],
            ['Que trouve-t-on sur les murs de Lascaux ?', ['des animaux peints', 'des lettres gravées', 'des statues de rois', 'des cartes du monde'], 0, 'On y voit des taureaux, des chevaux et des cerfs.'],
            ['Au Paléolithique, on vivait de la chasse et de la cueillette.', ['Vrai', 'Faux'], 0, 'Oui ! On chassait, on pêchait, on cueillait des fruits.'],
            ['Avec quoi faisait-on les outils ?', ['de la pierre', 'du plastique', 'de l’acier', 'du verre'], 0, 'On taillait des pierres très dures.'],
            ['Les hommes du Paléolithique cultivaient du blé.', ['Vrai', 'Faux'], 1, 'Non, l’agriculture arrive plus tard, au Néolithique.'],
            ['Quelle grotte peinte est célèbre en France ?', ['Lascaux', 'Versailles', 'Carnac', 'Nîmes'], 0, 'Lascaux se trouve en Dordogne.'],
            ['Sur cette frise, qu’est-ce qui vient en dernier ?\n% frise 3 millions d’années = premiers outils ; 400 000 ans = le feu ; 20 000 ans = Lascaux', ['Lascaux', 'les premiers outils', 'le feu', 'les dinosaures'], 0, 'Les peintures de Lascaux sont les plus récentes.'],
            ['Pourquoi suivaient-ils les troupeaux ?', ['pour se nourrir', 'pour s’amuser', 'pour dormir', 'pour les vendre'], 0, 'Les animaux étaient leur nourriture.'],
            ['Le feu ne servait qu’à se chauffer.', ['Vrai', 'Faux'], 1, 'Non, il servait aussi à éclairer, à cuire et à se protéger.'],
            ['Un archéologue trouve une pierre taillée et des os de mammouth. C’est sans doute…', ['un camp de chasseurs', 'un château fort', 'une ferme gauloise', 'un village romain'], 0, 'Les chasseurs du Paléolithique mangeaient du mammouth.'],
            ['Avec quoi faisaient-ils leurs couleurs ?', ['de la terre et du charbon', 'de l’encre', 'des feutres', 'de la peinture en tube'], 0, 'Ils mélangeaient terre, charbon et graisse.'],
            ['Les peintures de Lascaux nous apprennent que leurs auteurs…', ['observaient les animaux', 'savaient lire et écrire', 'cultivaient le blé', 'élevaient des chevaux'], 0, 'Elles montrent des animaux dessinés avec précision.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le Néolithique',
          axe: 'Histoire',
          fiche: {
            accroche: 'On plante, on élève, on construit !',
            retenir: ['Les humains deviennent sédentaires.', 'Ils inventent l’agriculture et l’élevage.', 'Ils construisent villages et menhirs, puis utilisent le métal.'],
            image: 'a little thatched hut with wheat and a goat beside it',
          },
          lecon: {
            titre: 'Le premier village',
            cours: `Un jour, quelqu’un a remarqué qu’une graine tombée par terre devenait une plante. Alors, pourquoi courir après la nourriture ? On peut la **faire pousser** !

## On s’installe
Au **Néolithique**, les humains deviennent **sédentaires** : ils restent au même endroit. Ils construisent des **villages** de bois et de terre.

## Agriculture et élevage
Ils sèment du **blé** et élèvent des **chèvres**, des **moutons** et des **vaches**. Ils fabriquent des **poteries** pour garder les graines.

| Avant (Paléolithique) | Après (Néolithique) |
| nomades | sédentaires |
| chasse et cueillette | culture et élevage |
| pierre taillée | pierre polie |

## Menhirs et métaux
Ils dressent de grandes pierres : les **menhirs** de Carnac. Puis ils apprennent à travailler le **cuivre** et le **bronze**.

% frise Paléolithique = chasse ; Néolithique = agriculture ; Âge des métaux = bronze

!> Obélix n’a pas taillé les menhirs : ils sont bien plus vieux que les Gaulois.

> Au Néolithique, les humains deviennent sédentaires, agriculteurs et éleveurs.`,
          },
          questions: [
            ['Que veut dire « sédentaire » ?', ['qui reste au même endroit', 'qui voyage toujours', 'qui chasse', 'qui navigue'], 0, 'Un sédentaire s’installe et reste.'],
            ['Que cultive-t-on au Néolithique ?', ['du blé', 'du cacao', 'du café', 'des bananes'], 0, 'Le blé est une des premières plantes cultivées.'],
            ['Au Néolithique, les humains élèvent des animaux.', ['Vrai', 'Faux'], 0, 'Oui ! Chèvres, moutons, vaches…'],
            ['Comment s’appelle une grande pierre dressée ?', ['un menhir', 'un château', 'un aqueduc', 'un temple'], 0, 'Les menhirs de Carnac sont célèbres.'],
            ['À quoi servaient les poteries ?', ['à garder les graines', 'à chauffer la maison', 'à chasser', 'à décorer les murs'], 0, 'Elles gardaient l’eau et la nourriture.'],
            ['Les Gaulois ont construit les menhirs.', ['Vrai', 'Faux'], 1, 'Non, les menhirs sont bien plus anciens.'],
            ['Qu’est-ce qui change le plus la vie des humains au Néolithique ?', ['l’agriculture', 'la chasse', 'l’écriture', 'l’imprimerie'], 0, 'Faire pousser sa nourriture permet de rester sur place.'],
            ['Pourquoi garde-t-on des chèvres ?', ['pour le lait et la viande', 'pour le miel', 'pour la laine seulement', 'pour courir'], 0, 'L’élevage donne du lait, de la viande et des peaux.'],
            ['Au Paléolithique, les humains étaient déjà sédentaires.', ['Vrai', 'Faux'], 1, 'Non, ils étaient nomades.'],
            ['Quel outil en pierre polie utilise-t-on au Néolithique ?', ['la hache', 'la scie', 'l’épée', 'le clou'], 0, 'On polit la pierre pour faire de meilleures haches.'],
            ['Quel métal utilise-t-on en premier ?', ['le cuivre', 'l’aluminium', 'le fer', 'l’acier'], 0, 'Le cuivre, puis le bronze.'],
            ['Dans un village néolithique, on trouve…', ['des maisons et un enclos', 'un château et des douves', 'des thermes et une arène', 'une église et une école'], 0, 'Les maisons de terre et un enclos pour les animaux.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Vivre à Rome',
          axe: 'Histoire',
          fiche: {
            accroche: 'Forum, thermes et gladiateurs.',
            retenir: ['Rome était la capitale d’un immense empire.', 'Riches et pauvres ne vivaient pas pareil.', 'Les Romains allaient aux thermes et à l’arène.'],
            image: 'a Roman helmet with a red crest and a laurel wreath',
          },
          lecon: {
            titre: 'Une journée à Rome',
            cours: `Il y a 2 000 ans, Rome est la plus grande ville du monde connu. Un million de personnes ! Suis Livia, 9 ans.

## Se loger
Livia habite une belle **domus**, une maison avec un jardin. Les pauvres vivent dans des **insulae**, des immeubles de plusieurs étages.

## Manger, se laver, se divertir
On mange du pain, des olives, du fromage. On va aux **thermes**, de grands bains publics. Au **Colisée**, on regarde les **gladiateurs**. L’eau arrive par des **aqueducs**.

## Une société inégale
Tout en haut, les **riches**. En bas, les **esclaves**, qui ne sont pas libres et travaillent pour les autres.

% frise 753 av. J.-C. = naissance légendaire de Rome ; 52 av. J.-C. = César en Gaule ; IIe siècle = l’Empire est immense

!> « Avant J.-C. » se compte à l’envers : 753 est avant 52.

> Rome : thermes, arènes, aqueducs, une société de citoyens et d’esclaves.`,
          },
          questions: [
            ['Où les Romains allaient-ils se laver ?', ['aux thermes', 'au Colisée', 'à l’aqueduc', 'au marché'], 0, 'Les thermes sont des bains publics.'],
            ['Qui combattait dans l’arène ?', ['les gladiateurs', 'les sénateurs', 'les élèves', 'les boulangers'], 0, 'Les gladiateurs combattaient au Colisée.'],
            ['À Rome, tout le monde était libre.', ['Vrai', 'Faux'], 1, 'Non, il y avait beaucoup d’esclaves.'],
            ['À quoi sert un aqueduc ?', ['à apporter l’eau', 'à faire des courses', 'à ranger le blé', 'à se battre'], 0, 'L’aqueduc amène l’eau dans la ville.'],
            ['Comment s’appelle une maison riche à Rome ?', ['une domus', 'une insula', 'une hutte', 'un château'], 0, 'La domus a un jardin au milieu.'],
            ['Le Colisée est à Rome.', ['Vrai', 'Faux'], 0, 'Oui ! C’est un grand amphithéâtre.'],
            ['Qu’est-ce qu’une insula ?', ['un immeuble', 'un jardin', 'un bateau', 'un bain'], 0, 'C’est un immeuble où vivent les gens modestes.'],
            ['Qui est un esclave ?', ['une personne non libre', 'un soldat de l’armée', 'un riche marchand', 'un invité du maître'], 0, 'L’esclave appartient à un maître.'],
            ['Rome a été grande seulement en Italie.', ['Vrai', 'Faux'], 1, 'Non, l’Empire s’étendait autour de toute la Méditerranée.'],
            ['L’événement de l’an 753 avant J.-C. est plus ancien que celui de 52 avant J.-C.', ['Vrai', 'Faux'], 0, 'Oui ! Avant J.-C., le plus grand nombre est le plus ancien.'],
            ['Que mangeait-on souvent à Rome ?', ['du pain et des olives', 'des pâtes à la tomate', 'des pommes de terre', 'du chocolat'], 0, 'La tomate et le chocolat viennent d’Amérique, découverte bien après.'],
            ['Pourquoi les riches avaient-ils plus de confort ?', ['ils avaient de l’argent et des esclaves', 'ils travaillaient plus que les autres', 'ils étaient les plus nombreux', 'ils habitaient tous hors de la ville'], 0, 'La société romaine était très inégale.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La Gaule romaine',
          axe: 'Histoire',
          fiche: {
            accroche: 'Vercingétorix contre Jules César.',
            retenir: ['En 52 av. J.-C., César bat Vercingétorix à Alésia.', 'La Gaule devient romaine.', 'On construit des arènes, des routes, des ponts.'],
            image: 'a stone Roman arch bridge over a river',
          },
          lecon: {
            titre: 'Alésia !',
            cours: `Derrière les murs d’Alésia, Vercingétorix et ses guerriers ont faim. Dehors, l’armée de Jules César les entoure. Que va-t-il se passer ?

## La défaite
La **Gaule** était peuplée de nombreux peuples. **Vercingétorix** les rassemble contre Rome. Mais en **52 avant J.-C.**, il est battu à **Alésia** et se rend à César.

## La Gaule devient romaine
Les Gaulois gardent leurs fêtes, mais apprennent le **latin**. On construit des **villes** : Lyon s’appelle Lugdunum. On bâtit des **routes**, des **arènes**, des **aqueducs**, comme le **pont du Gard**.

## Les traces
Aujourd’hui encore, on peut voir les arènes de **Nîmes** et le pont du Gard.

% frise 52 av. J.-C. = Alésia ; Ier siècle = la Gaule se romanise ; Aujourd’hui = on visite Nîmes

!> Vercingétorix est un chef gaulois, pas un Romain.

> En 52 av. J.-C., Alésia : la Gaule devient romaine.`,
          },
          questions: [
            ['Qui a battu Vercingétorix ?', ['Jules César', 'Clovis', 'Charlemagne', 'Louis XIV'], 0, 'Jules César a gagné à Alésia.'],
            ['En quelle année a lieu Alésia ?', ['52 avant J.-C.', '753 avant J.-C.', '52 après J.-C.', '800 après J.-C.'], 0, 'La bataille a lieu en 52 avant J.-C.'],
            ['Vercingétorix était gaulois.', ['Vrai', 'Faux'], 0, 'Oui ! C’était un chef gaulois.'],
            ['Quelle langue les Gaulois ont-ils apprise ?', ['le latin', 'l’anglais', 'le chinois', 'l’arabe'], 0, 'Avec les Romains, ils ont appris le latin.'],
            ['Que transportait le pont du Gard ?', ['de l’eau', 'des trains', 'des voitures', 'du pétrole'], 0, 'C’est un aqueduc : il apportait l’eau.'],
            ['Les Romains ont interdit toutes les fêtes gauloises.', ['Vrai', 'Faux'], 1, 'Non, beaucoup de coutumes ont continué.'],
            ['Dans quelle ville voit-on encore des arènes romaines ?', ['Nîmes', 'Paris', 'Brest', 'Versailles'], 0, 'Les arènes de Nîmes sont très bien conservées.'],
            ['Comment s’appelait Lyon à l’époque romaine ?', ['Lugdunum', 'Lutèce', 'Massalia', 'Alésia'], 0, 'Lyon était Lugdunum.'],
            ['Pourquoi les Romains construisent-ils des routes en Gaule ?', ['pour l’armée et le commerce', 'pour apporter l’eau en ville', 'pour séparer les peuples', 'pour les courses de chars'], 0, 'Par les routes passent les soldats et les marchands.'],
            ['Alésia est une victoire des Gaulois.', ['Vrai', 'Faux'], 1, 'Non, Vercingétorix est battu.'],
            ['D’où vient la langue française ?', ['surtout du latin', 'du chinois', 'de l’anglais', 'du grec seulement'], 0, 'Le latin parlé en Gaule a évolué en français.'],
            ['Le pont du Gard a été construit…', ['après Alésia', 'au Paléolithique', 'au temps des chevaliers', 'l’an dernier'], 0, 'Il est construit au Ier siècle, quand la Gaule est romaine.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les rois de France',
          axe: 'Histoire',
          fiche: {
            accroche: 'Du petit royaume au grand royaume.',
            retenir: ['987 : Hugues Capet devient roi.', 'Saint Louis rend la justice.', '1429 : Jeanne d’Arc aide Charles VII à devenir roi.'],
            image: 'a golden crown with blue velvet and fleur-de-lis',
          },
          lecon: {
            titre: 'La couronne et l’épée',
            cours: `En 987, les grands seigneurs élisent un roi : **Hugues Capet**. Son royaume est petit. Ses descendants vont l’agrandir, pendant des siècles !

## Le roi est sacré
À **Reims**, l’évêque verse une huile sainte sur le roi : c’est le **sacre**. Le roi devient l’élu de Dieu.

## Agrandir et gouverner
**Philippe Auguste** gagne à **Bouvines** en 1214. **Saint Louis** (Louis IX) rend la **justice** : on raconte qu’il écoutait les gens sous un chêne.

## Jeanne d’Arc
Pendant la **guerre de Cent Ans**, les Anglais occupent une partie du royaume. **Jeanne d’Arc** délivre **Orléans** en **1429** et mène Charles VII à son sacre.

% frise 987 = Hugues Capet ; 1214 = Bouvines ; 1226-1270 = Saint Louis ; 1429 = Jeanne d’Arc à Orléans

!> Les rois se suivent de père en fils : on dit une dynastie.

> Les rois construisent le royaume de France.`,
          },
          questions: [
            ['Qui devient roi en 987 ?', ['Hugues Capet', 'Louis XIV', 'Jules César', 'Napoléon'], 0, 'Hugues Capet fonde la dynastie capétienne.'],
            ['Où sont sacrés les rois ?', ['à Reims', 'à Orléans', 'à Nîmes', 'à Versailles'], 0, 'La plupart des rois sont sacrés à Reims.'],
            ['Saint Louis rendait la justice.', ['Vrai', 'Faux'], 0, 'Oui ! Il est célèbre pour sa justice.'],
            ['Qui délivre Orléans en 1429 ?', ['Jeanne d’Arc', 'Saint Louis', 'Hugues Capet', 'Vercingétorix'], 0, 'Jeanne d’Arc libère Orléans des Anglais.'],
            ['Que met-on sur le roi le jour du sacre ?', ['une huile sainte', 'de l’eau de mer', 'de l’or fondu', 'du vin rouge'], 0, 'L’huile sainte fait de lui l’élu de Dieu.'],
            ['Philippe Auguste a perdu à Bouvines.', ['Vrai', 'Faux'], 1, 'Non, il a gagné en 1214.'],
            ['Quel événement est le plus ancien ?\n% frise 987 = Hugues Capet ; 1214 = Bouvines ; 1429 = Jeanne d’Arc', ['Hugues Capet', 'Bouvines', 'Jeanne d’Arc', 'la Révolution'], 0, '987 est la date la plus ancienne.'],
            ['Quand le roi meurt, qui lui succède le plus souvent ?', ['son fils', 'son frère', 'son ministre', 'son évêque'], 0, 'La couronne passe de père en fils.'],
            ['Contre qui la France se bat-elle pendant la guerre de Cent Ans ?', ['l’Angleterre', 'l’Italie', 'l’Espagne', 'la Grèce'], 0, 'La guerre de Cent Ans oppose la France et l’Angleterre.'],
            ['Au Xe siècle, le roi possédait toute la France d’aujourd’hui.', ['Vrai', 'Faux'], 1, 'Non, son domaine était petit : il s’est agrandi ensuite.'],
            ['Combien de siècles séparent 987 et 1429 ?', ['environ 4', 'environ 1', 'environ 10', 'environ 20'], 0, '1429 moins 987 fait 442 ans : environ 4 siècles.'],
            ['Pourquoi Jeanne d’Arc va-t-elle à Reims ?', ['pour faire sacrer Charles VII', 'pour délivrer Orléans', 'pour devenir reine', 'pour fuir les Anglais'], 0, 'Le sacre à Reims fait de lui un vrai roi.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Où vivent les Français',
          axe: 'Géographie',
          fiche: {
            accroche: 'Villes pleines, campagnes calmes.',
            retenir: ['La France compte environ 69 millions d’habitants.', 'On vit surtout en ville et près des côtes.', 'Les montagnes sont peu peuplées.'],
            image: 'a map of France pin with a busy city and a quiet mountain',
          },
          lecon: {
            titre: 'La France vue du ciel, la nuit',
            cours: `La nuit, vue de l’espace, la France brille. De grosses taches de lumière : ce sont les **villes** ! Les zones noires, ce sont les montagnes et les forêts.

## Où y a-t-il beaucoup de monde ?
- Dans les **grandes villes** : Paris, Lyon, Marseille, Toulouse…
- Le long des **fleuves** et des **littoraux**.

% carte france-villes

## Où y a-t-il peu de monde ?
Dans les hautes **montagnes** et dans certaines campagnes.

## Pourquoi ?
On s’installe là où il y a du **travail**, des **transports**, de l’**eau** et un relief facile.

| Lieu | Beaucoup de monde ? |
| Paris | oui |
| les Alpes, en altitude | non |
| la côte méditerranéenne | oui |

!> Une région peu peuplée n’est pas une région sans intérêt.

> Les Français vivent surtout en ville, près de l’eau et du travail.`,
          },
          questions: [
            ['Quelle est la ville la plus peuplée de France ?', ['Paris', 'Brest', 'Nice', 'Reims'], 0, 'Paris est la plus grande ville.'],
            ['Combien d’habitants a la France environ ?', ['69 millions', '69 000', '6 millions', '6 milliards'], 0, 'Environ 69 millions de personnes.'],
            ['Les hautes montagnes sont très peuplées.', ['Vrai', 'Faux'], 1, 'Non, il y fait froid et le terrain est en pente.'],
            ['Pourquoi s’installe-t-on près d’un fleuve ?', ['pour l’eau et le transport', 'pour avoir plus chaud', 'pour éviter la pluie', 'pour avoir du silence'], 0, 'Le fleuve donne l’eau et sert à transporter.'],
            ['Quelle ville voit-on au sud-est ?\n% carte france-villes', ['Marseille', 'Lille', 'Bordeaux', 'Strasbourg'], 0, 'Marseille est au bord de la Méditerranée.'],
            ['Beaucoup de Français vivent en ville.', ['Vrai', 'Faux'], 0, 'Oui ! Près de huit Français sur dix.'],
            ['Que cherche-t-on surtout en s’installant ?', ['du travail', 'du silence', 'de la neige', 'un grand lac'], 0, 'On va là où il y a du travail et des transports.'],
            ['Quelle ville est dans le nord ?', ['Lille', 'Marseille', 'Nice', 'Toulouse'], 0, 'Lille est proche de la Belgique.'],
            ['Un village n’a aucun habitant.', ['Vrai', 'Faux'], 1, 'Non, des gens y vivent et y travaillent.'],
            ['La nuit, vue de l’espace, une grosse lumière montre…', ['une grande ville', 'une forêt', 'un lac', 'une montagne'], 0, 'Les villes sont très éclairées.'],
            ['Pourquoi les côtes attirent-elles les habitants ?', ['le climat doux et le travail', 'la neige et les pistes', 'le calme et l’altitude', 'les forêts et les volcans'], 0, 'Il y fait doux, et les ports et le tourisme donnent du travail.'],
            ['Une plaine est plus facile à habiter qu’une montagne car…', ['elle est plate', 'elle est froide', 'elle est haute', 'elle est pleine de neige'], 0, 'On y construit et on y circule facilement.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Se loger en France',
          axe: 'Géographie',
          fiche: {
            accroche: 'Appartement, pavillon ou ferme ?',
            retenir: ['Le centre-ville, la banlieue, le village.', 'Le logement change selon le lieu.', 'On cherche à loger tout le monde.'],
            image: 'a tall apartment building, a small house and a farmhouse',
          },
          lecon: {
            titre: 'Quatre portes, quatre vies',
            cours: `Yanis habite au 8e étage. Lina a un jardin. Malo vit dans une ferme. Awa est au bord de la mer. Où te plairais-tu ?

## Des paysages différents
| Lieu | Logement courant |
| le centre-ville | l’immeuble ancien |
| la banlieue | l’immeuble ou le pavillon |
| le village | la maison ancienne |
| la campagne | la ferme |

% image maison ; arbre

## Ville et périphérie
Autour d’une ville, il y a la **banlieue**. Plus loin, des quartiers de maisons avec jardin : le **périurbain**. Beaucoup y vivent et travaillent en ville.

## Bien se loger
Un bon logement est **propre**, **chauffé** et **sûr**. Des gens ont du mal à se loger : l’État et les communes construisent des **logements sociaux**.

!> Habiter la campagne ne veut pas dire cultiver la terre.

> On se loge en ville, en banlieue, en village ou à la campagne.`,
          },
          questions: [
            ['Où trouve-t-on surtout des immeubles ?', ['en ville', 'dans une ferme', 'en forêt', 'sur une île'], 0, 'En ville, on construit en hauteur.'],
            ['Qu’est-ce qu’une banlieue ?', ['les quartiers autour d’une ville', 'le centre d’une grande ville', 'un village de montagne', 'une ferme isolée'], 0, 'La banlieue entoure la grande ville.'],
            ['Un pavillon est une maison avec un jardin.', ['Vrai', 'Faux'], 0, 'Oui ! C’est une maison individuelle.'],
            ['Un logement social sert à…', ['loger pour un loyer plus bas', 'loger les touristes en été', 'vendre des maisons chères', 'faire travailler les maçons'], 0, 'Son loyer est plus bas.'],
            ['Dans un village, on trouve surtout…', ['des maisons', 'des gratte-ciel', 'des métros', 'des aéroports'], 0, 'Les villages ont peu d’habitants et des maisons.'],
            ['À la campagne, tout le monde est agriculteur.', ['Vrai', 'Faux'], 1, 'Non, beaucoup travaillent en ville ou à distance.'],
            ['Pourquoi les immeubles montent-ils si haut en ville ?', ['la place manque', 'le sol est mou', 'il y fait froid', 'l’air est meilleur'], 0, 'Le sol est cher et rare en ville.'],
            ['Le papa de Lina travaille en ville mais habite à 30 km, dans une maison. Il vit…', ['dans le périurbain', 'au centre-ville', 'en haute montagne', 'en bord de mer'], 0, 'Le périurbain, c’est autour des villes.'],
            ['Un logement doit être propre et chauffé.', ['Vrai', 'Faux'], 0, 'Oui ! C’est important pour la santé.'],
            ['Quel avantage a la ville ?', ['les services sont proches', 'le silence total', 'des champs partout', 'aucune voiture'], 0, 'Écoles, hôpitaux et magasins sont tout près.'],
            ['Quel avantage a la campagne ?', ['le calme et l’espace', 'le métro', 'les gratte-ciel', 'les grands magasins'], 0, 'Il y a moins de bruit et plus de place.'],
            ['Une grande famille cherche un logement pas cher. Elle peut demander…', ['un logement social', 'une chambre d’hôtel', 'une maison de vacances', 'un gîte rural'], 0, 'La mairie aide à trouver un logement social.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Travailler en France',
          axe: 'Géographie',
          fiche: {
            accroche: 'Champs, usines, bureaux et plages.',
            retenir: ['On travaille dans les champs, les usines, les services.', 'Les services emploient le plus de monde.', 'Le métier dépend souvent du lieu.'],
            image: 'a tractor, a factory and an office desk as three stickers',
          },
          lecon: {
            titre: 'À chacun son métier',
            cours: `Le matin, le boulanger sort le pain. L’agricultrice trait ses vaches. L’ouvrier va à l’usine. L’infirmière soigne à l’hôpital. Toute la France travaille !

## Trois grandes familles
- L’**agriculture** : cultiver, élever, pêcher.
- L’**industrie** : fabriquer dans une usine.
- Les **services** : vendre, soigner, enseigner, transporter.

% diagramme Agriculture=1 ; Industrie=5 ; Services=19

Sur 25 travailleurs, la plupart sont dans les **services**.

## Le lieu et le métier
À la campagne : les champs. Près des ports : le commerce et la pêche. À la montagne et à la mer : le **tourisme**. En ville : les bureaux.

## Travailler autrement
Certains travaillent **à la maison** grâce à l’ordinateur : c’est le **télétravail**.

!> Le maître et le docteur ne fabriquent rien, mais ils travaillent : ils rendent un service.

> Agriculture, industrie, services : trois familles de métiers.`,
          },
          questions: [
            ['Dans quelle famille travaille un agriculteur ?', ['l’agriculture', 'l’industrie', 'les services', 'le tourisme'], 0, 'Il cultive et élève.'],
            ['Un ouvrier d’usine travaille dans…', ['l’industrie', 'l’agriculture', 'la pêche', 'le tourisme'], 0, 'L’industrie fabrique des objets.'],
            ['Une infirmière rend un service.', ['Vrai', 'Faux'], 0, 'Oui ! Elle soigne les gens.'],
            ['Que fabrique-t-on dans une usine ?', ['des voitures', 'du blé', 'des vaches', 'du poisson frais'], 0, 'L’usine fabrique des objets.'],
            ['Quelle famille emploie le plus de monde ?\n% diagramme Agriculture=1 ; Industrie=5 ; Services=19', ['les services', 'l’agriculture', 'l’industrie', 'toutes pareil'], 0, 'La barre des services est la plus haute.'],
            ['Le télétravail, c’est travailler chez soi.', ['Vrai', 'Faux'], 0, 'Oui ! Grâce à l’ordinateur et à Internet.'],
            ['Près de la mer, quel métier trouve-t-on ?', ['pêcheur', 'moniteur de ski', 'berger de montagne', 'mineur'], 0, 'Les pêcheurs travaillent en mer.'],
            ['Pourquoi l’hiver, beaucoup travaillent à la montagne ?', ['grâce au ski', 'grâce à la moisson', 'grâce aux bateaux', 'grâce aux plages'], 0, 'Le tourisme d’hiver fait vivre la montagne.'],
            ['Un maître d’école travaille dans l’industrie.', ['Vrai', 'Faux'], 1, 'Non, il rend un service : il enseigne.'],
            ['Combien de travailleurs sont dans l’industrie ou l’agriculture ?\n% diagramme Agriculture=1 ; Industrie=5 ; Services=19', ['6', '5', '1', '19'], 0, '1 plus 5 font 6.'],
            ['Pour fabriquer du pain, il faut d’abord le travail…', ['d’un agriculteur', 'd’un pêcheur', 'd’un pilote', 'd’un dentiste'], 0, 'Le blé est cultivé par l’agriculteur.'],
            ['Pourquoi les usines s’installent-elles près des routes ?', ['pour transporter les objets', 'pour avoir du bruit', 'pour voir la mer', 'pour chasser'], 0, 'Il faut amener les matières et livrer les objets.'],
          ],
        },
      ],
    },
  ],
}
