// HISTOIRE DE L’ART ET ARCHÉOLOGIE — L2 HISTOIRE (licence d’histoire, 2e année).
// Matière `hist-art-archeologie`, classe « L2 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-art-archeologie',
  nom: 'Histoire de l’art et archéologie',

  titreMigration: 'HISTOIRE DE L’ART ET ARCHÉOLOGIE L2 HISTOIRE — RENAISSANCE ITALIENNE, BAROQUE ET NÉOCLASSICISME, ROMANTISME ET AVANT-GARDES (3 chapitres)',

  motif: `Contenu de la matière hist-art-archeologie de la licence d’histoire,
deuxième année (classe « L2 histoire »).

Trois chapitres : la Renaissance italienne ; du baroque au néoclassicisme ;
du romantisme aux avant-gardes. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La Renaissance italienne',
          axe: 'Histoire de l’art et archéologie — 2e année',
          lecon: {
            titre: 'Florence, Rome, Venise : l’homme, l’Antiquité et la perspective',
            cours: `La **Renaissance** désigne, pour les historiens de l’art, le renouveau artistique et intellectuel qui naît en Italie au XVe siècle et gagne l’Europe. Le mot est ancien : **Giorgio Vasari**, dans les *Vies* des meilleurs peintres, sculpteurs et architectes (1550, révisées en 1568), parle de *rinascita*, renaissance des arts après la « barbarie » médiévale. **Jacob Burckhardt** (*La civilisation de la Renaissance en Italie*, 1860) en fait une rupture fondatrice de l’individu moderne. Les historiens récents préfèrent souligner les continuités avec le Moyen Âge.

## Contexte
- **Villes riches** : Florence (banquiers, drapiers, famille des **Médicis**), Venise, Milan, Rome des papes.
- **Mécènes** : princes, papes, banquiers, corporations commandent des œuvres qui servent leur prestige.
- **Humanisme** : retour aux textes antiques, étude du grec et du latin, confiance dans les capacités de l’homme.
- **Redécouverte de l’Antiquité** : vestiges de Rome, sculptures antiques, traité de l’architecte Vitruve.

## Le Quattrocento (XVe siècle) à Florence
| Artiste | Œuvre | Apport |
| **Brunelleschi** | Coupole de Santa Maria del Fiore (1420-1436) | Prouesse technique ; invention de la perspective linéaire vers 1415 |
| **Alberti** | *De pictura* (1435), *De re aedificatoria* | Théorie de la peinture et de l’architecture |
| **Donatello** | *David* en bronze | Premier nu en ronde-bosse depuis l’Antiquité |
| **Masaccio** | *La Trinité* (vers 1425-1427) | Perspective et volume dans la fresque |
| **Botticelli** | *Le Printemps*, *La Naissance de Vénus* (années 1480) | Thèmes mythologiques, grâce linéaire |

La **perspective linéaire** organise l’espace d’un tableau autour d’un point de fuite et traduit une vision rationnelle du monde.

## Le Cinquecento (XVIe siècle) : Rome et Venise
- **Léonard de Vinci** (1452-1519) : *La Cène* (1495-1498, Milan), *La Joconde* (vers 1503-1519) ; maîtrise du *sfumato*, recherches scientifiques.
- **Michel-Ange** (1475-1564) : *David* (1501-1504), plafond de la **chapelle Sixtine** (1508-1512), *Jugement dernier* (1536-1541), architecture de Saint-Pierre.
- **Raphaël** (1483-1520) : fresques des chambres du Vatican, dont *L’École d’Athènes* (1509-1511).
- **Bramante** : projet de la nouvelle basilique **Saint-Pierre de Rome**.
- **Venise** : Giorgione, **Titien**, Véronèse, Tintoret ; primauté de la couleur et de la peinture à l’huile.
- **Palladio** (1508-1580) : villas de Vénétie, *Quatre livres de l’architecture* (1570).

Le **maniérisme** (Pontormo, Bronzino, Parmesan) succède à la Haute Renaissance par l’allongement des figures et l’artifice.

## Le statut de l’artiste
L’artiste n’est plus un simple artisan : il revendique un statut intellectuel (Léonard, Michel-Ange) ; la peinture est un « art libéral ». Des ateliers de maîtres forment les élèves. Le portrait, la peinture d’histoire et le nu se développent.

## Débats historiographiques
**Erwin Panofsky** (*Renaissance et renascences dans l’art occidental*, 1960) a montré des « renaissances » antérieures (carolingienne, XIIe siècle). **Michael Baxandall** (*L’Œil du Quattrocento*, 1972) relie les œuvres aux habitudes visuelles et aux marchés de l’art de l’époque. **Pierre Francastel** étudie l’espace figuré comme construction sociale.

> La Renaissance n’est pas un « retour » à l’Antiquité, mais une manière nouvelle de la lire et de s’en servir.

!> L’erreur classique : voir dans la Renaissance une rupture totale avec le Moyen Âge, ou la limiter à quelques génies. Les commandes, les ateliers et les marchés comptent autant.

## Cas pratique
*Document.* *L’École d’Athènes* de Raphaël, fresque de la chambre dite de la Signature au Vatican, commandée par le pape **Jules II** (1509-1511).

*Analyse.* Au centre, Platon et Aristote entourés de philosophes et de savants dans un décor d’architecture antique inspiré des projets de Bramante. La composition est fondée sur une perspective rigoureuse. Selon une tradition, plusieurs figures portent les traits d’artistes contemporains. Le programme exprime l’union de la sagesse antique et de la pensée chrétienne dans le Vatican.

*Conclusion.* L’œuvre illustre la perspective, l’humanisme et le mécénat pontifical de la Haute Renaissance.`,
          },
          questions: [
            ['Qui parle de rinascita des arts dans ses Vies (1550) ?', ['Vasari', 'Alberti', 'Vitruve', 'Burckhardt'], 0, 'Giorgio Vasari propose cette lecture de l’histoire de l’art italien.'],
            ['Quelle famille de banquiers domine Florence au XVe siècle ?', ['Les Médicis', 'Les Borgia', 'Les Sforza', 'Les Este'], 0, 'Ils sont de grands mécènes.'],
            ['Quelle réalisation de Brunelleschi achevée en 1436 domine Florence ?', ['La coupole de Santa Maria del Fiore', 'Le Colisée', 'La basilique Saint-Pierre', 'Le Panthéon'], 0, 'C’est une prouesse technique.'],
            ['Que permet la perspective linéaire ?', ['Organiser l’espace du tableau autour d’un point de fuite', 'Supprimer le dessin', 'Peindre sans couleurs', 'Représenter uniquement des paysages'], 0, 'Elle est théorisée par Alberti.'],
            ['Quel artiste réalise le plafond de la chapelle Sixtine entre 1508 et 1512 ?', ['Michel-Ange', 'Raphaël', 'Botticelli', 'Titien'], 0, 'Michel-Ange est commandité par Jules II.'],
            ['Quelle œuvre Léonard de Vinci peint-il à Milan entre 1495 et 1498 ?', ['La Cène', 'La Naissance de Vénus', 'L’École d’Athènes', 'Le Jugement dernier'], 0, 'Elle orne le réfectoire de Santa Maria delle Grazie.'],
            ['Quel pape commande L’École d’Athènes à Raphaël ?', ['Jules II', 'Léon X', 'Sixte IV', 'Urbain II'], 0, 'La fresque décore la chambre de la Signature.'],
            ['Quelle ville privilégie la couleur et l’huile au XVIe siècle ?', ['Venise', 'Florence', 'Naples', 'Pise'], 0, 'Titien en est l’un des grands maîtres.'],
            ['Quel architecte publie les Quatre livres de l’architecture en 1570 ?', ['Palladio', 'Bramante', 'Brunelleschi', 'Vignole'], 0, 'Palladio construit des villas en Vénétie.'],
            ['Que désigne le maniérisme ?', ['Un style qui succède à la Haute Renaissance par l’allongement et l’artifice', 'Un style gothique', 'L’art de l’Antiquité', 'Un style du XIXe siècle'], 0, 'Pontormo et Bronzino en sont des représentants.'],
            ['Que soutient Erwin Panofsky sur la Renaissance ?', ['Il existe des renaissances antérieures, comme la carolingienne', 'Elle commence en 1900', 'Elle est inventée par Léonard', 'Elle n’a pas existé'], 0, 'Il relativise l’idée d’une rupture unique.'],
            ['Pourquoi dit-on que l’artiste change de statut à la Renaissance ?', ['Il revendique un statut intellectuel, non plus seulement artisanal', 'Il est interdit d’atelier', 'Il devient prêtre', 'Il ne signe plus ses œuvres'], 0, 'Léonard et Michel-Ange affirment le caractère intellectuel de l’art.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Du baroque au néoclassicisme',
          axe: 'Histoire de l’art et archéologie — 2e année',
          lecon: {
            titre: 'Mouvement, ordre, retour à l’Antiquité : l’art européen de 1600 à 1800',
            cours: `Du début du XVIIe à la fin du XVIIIe siècle, l’art européen alterne et mêle plusieurs styles : le **baroque**, le **classicisme**, la **rocaille**, puis le **néoclassicisme**. Ces mots sont souvent des étiquettes forgées après coup : l’historien de l’art les emploie avec prudence.

## Le baroque (XVIIe siècle)
Le mot, d’origine incertaine, désigne d’abord ce qui est irrégulier. Le baroque naît à **Rome** au service de la **Contre-Réforme** : après le concile de Trente (1545-1563), l’Église catholique emploie l’art pour émouvoir et convaincre. Ses traits : **mouvement**, courbes, contrastes de lumière, théâtralité, effets d’illusion.
| Artiste | Œuvre | Remarque |
| **Caravage** (1571-1610) | *La Vocation de saint Matthieu* (1599-1600) | Clair-obscur, réalisme des figures |
| **Bernin** | *L’Extase de sainte Thérèse* (1647-1652), colonnade de la place Saint-Pierre | Sculpture et architecture comme spectacle |
| **Borromini** | Église San Carlo alle Quattro Fontane | Plans courbes |
| **Rubens** | Cycle de Marie de Médicis | Couleur, dynamisme, grandes commandes princières |
| **Rembrandt** | *La Ronde de nuit* (1642) | Lumière, portrait collectif, peinture hollandaise |
| **Velázquez** | *Les Ménines* (1656) | Jeu complexe de regards à la cour d’Espagne |

Le baroque ne se réduit pas à une seule société : il sert l’Église, les cours, mais aussi la bourgeoisie hollandaise, dont les genres (portrait, paysage, nature morte, scènes de genre) échappent aux grandes commandes religieuses.

## Le classicisme français
Sous Louis XIV, un art d’ordre et de grandeur s’impose à Versailles (Le Vau, Mansart, Le Brun, Le Nôtre). **Poussin** (1594-1665) représente un idéal de clarté et de raison. L’**Académie royale de peinture et de sculpture** (1648) fixe des règles et une **hiérarchie des genres** (formalisée par Félibien en 1667) qui place la peinture d’histoire au sommet.

## La rocaille et l’art du XVIIIe siècle
Au XVIIIe siècle, la **rocaille** (Watteau, Boucher, Fragonard) cultive la grâce, l’intimité, les scènes galantes et les décors élégants. À côté, un goût pour la sensibilité moralisante apparaît chez Greuze. Les **Salons** (expositions publiques) et la critique, notamment de **Diderot**, créent un débat d’opinion sur l’art.

## Le néoclassicisme (seconde moitié du XVIIIe siècle)
Il naît d’une redécouverte de l’Antiquité : fouilles d’**Herculanum** (à partir de 1738) et de **Pompéi** (à partir de 1748), publications d’antiquités, **Grand Tour** des voyageurs. **Johann Joachim Winckelmann** (*Réflexions sur l’imitation des œuvres grecques*, 1755 ; *Histoire de l’art de l’Antiquité*, 1764) célèbre l’idéal grec de simplicité et de grandeur calme. Le néoclassicisme privilégie la ligne, la clarté, les sujets antiques exemplaires, et s’accorde à l’esprit des Lumières.
- **Peinture** : **Jacques-Louis David**, *Le Serment des Horaces* (1784), *La Mort de Marat* (1793), *Le Sacre de Napoléon* (1805-1807) ; Ingres au XIXe siècle.
- **Sculpture** : **Canova**.
- **Architecture** : le **Panthéon** de Soufflot (commencé en 1764), les utopies de **Boullée** et **Ledoux**.

## Débats historiographiques
**Heinrich Wölfflin** (*Renaissance et baroque*, 1888 ; *Principes fondamentaux de l’histoire de l’art*, 1915) oppose des catégories formelles (linéaire et pictural, fermé et ouvert), mais son approche est jugée trop abstraite. Certains historiens récusent un « baroque » unitaire et préfèrent parler de pratiques variées. Pour le néoclassicisme, on discute son rapport à la Révolution : est-il un art « révolutionnaire » ou antérieur à elle ?

> Le baroque cherche à émouvoir, le néoclassicisme à instruire, mais chacun puise dans l’héritage antique.

!> L’erreur classique : attribuer au baroque tout art « chargé » ou « exagéré », ou croire que David est un peintre né avec la Révolution. Ses grandes toiles néoclassiques précèdent 1789.

## Cas pratique
*Document.* *Le Serment des Horaces* (1784), huile sur toile de Jacques-Louis David, commandée par la monarchie et exposée au Salon de 1785.

*Analyse.* Le sujet vient de l’histoire romaine racontée par Tite-Live : trois frères prêtent serment à leur père avant de combattre pour Rome. La composition est claire, en frise, avec des arcades, des lignes droites et des contrastes entre le groupe masculin (tendu) et le groupe féminin (affaissé). La toile exalte le devoir civique et le sacrifice.

*Conclusion.* Le tableau est un manifeste néoclassique. Il est commandé par le pouvoir royal : y lire uniquement une œuvre révolutionnaire serait anachronique, même si sa valeur d’exemple civique a été reprise ensuite.`,
          },
          questions: [
            ['Dans quel contexte religieux naît le baroque à Rome ?', ['La Contre-Réforme', 'La Réforme luthérienne', 'La Révolution française', 'Le concile de Nicée'], 0, 'L’art sert l’Église catholique après le concile de Trente.'],
            ['Quel peintre est célèbre pour son clair-obscur et La Vocation de saint Matthieu ?', ['Caravage', 'Poussin', 'Watteau', 'Boucher'], 0, 'Son réalisme brutal choque et séduit.'],
            ['Qui est l’auteur de L’Extase de sainte Thérèse ?', ['Bernin', 'Borromini', 'Canova', 'Michel-Ange'], 0, 'C’est une sculpture baroque réalisée entre 1647 et 1652.'],
            ['Quel peintre hollandais réalise La Ronde de nuit en 1642 ?', ['Rembrandt', 'Vermeer', 'Rubens', 'Velázquez'], 0, 'C’est un portrait collectif.'],
            ['Quelle institution royale est créée en 1648 ?', ['L’Académie royale de peinture et de sculpture', 'Le Louvre', 'La Sorbonne', 'L’Opéra'], 0, 'Elle fixe règles et hiérarchie des genres.'],
            ['Quel genre est placé au sommet de la hiérarchie des genres ?', ['La peinture d’histoire', 'La nature morte', 'Le paysage', 'La scène de genre'], 0, 'Elle représente des sujets nobles tirés de l’histoire ou de la mythologie.'],
            ['Quel style cultive la grâce et les scènes galantes au XVIIIe siècle ?', ['La rocaille', 'Le baroque romain', 'Le gothique', 'Le romantisme'], 0, 'Watteau, Boucher et Fragonard en sont des représentants.'],
            ['Quelles découvertes archéologiques du XVIIIe siècle nourrissent le néoclassicisme ?', ['Herculanum et Pompéi', 'Troie et Mycènes', 'Angkor et Pétra', 'Carthage et Lascaux'], 0, 'Elles commencent en 1738 et 1748.'],
            ['Qui publie l’Histoire de l’art de l’Antiquité en 1764 ?', ['Winckelmann', 'Wölfflin', 'Diderot', 'Vasari'], 0, 'Il célèbre l’idéal grec de simplicité et de grandeur.'],
            ['Quel édifice commencé en 1764 par Soufflot est un exemple néoclassique ?', ['Le Panthéon de Paris', 'Le Louvre', 'La Madeleine', 'Notre-Dame'], 0, 'Il a d’abord été conçu comme église Sainte-Geneviève.'],
            ['De quelle année date Le Serment des Horaces ?', ['1784', '1643', '1830', '1905'], 0, 'Il précède de cinq ans la Révolution française.'],
            ['Pourquoi est-il anachronique de ne voir dans Le Serment des Horaces qu’une œuvre révolutionnaire ?', ['Il est commandé par la monarchie et peint avant 1789', 'Il est peint sous la Terreur', 'Il est l’œuvre de Louis XVI', 'Il représente le Sacre de Napoléon'], 0, 'Son contexte de commande est royal.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Du romantisme aux avant-gardes',
          axe: 'Histoire de l’art et archéologie — 2e année',
          lecon: {
            titre: 'De Géricault à Duchamp : rupture, liberté, avant-gardes (1815-1945)',
            cours: `Du début du XIXe siècle au milieu du XXe, l’art occidental connaît une succession de mouvements, souvent en rupture avec l’académisme. Le terme d’**avant-garde**, d’abord militaire, désigne ceux qui prétendent précéder leur temps. La notion est discutée : **Peter Bürger** (*Théorie de l’avant-garde*, 1974) la lie à une critique de l’art comme institution.

## Le romantisme
Le romantisme valorise le sentiment, l’imagination, la nature, l’individu, souvent contre l’ordre néoclassique.
- **Géricault**, *Le Radeau de la Méduse* (1818-1819) : sujet d’actualité (naufrage de 1816), grande peinture d’histoire contemporaine ;
- **Delacroix**, *Le Massacre de Scio* (1824), *La Liberté guidant le peuple* (1830) : couleur et mouvement ;
- **Goya**, *Le 3 mai 1808* (1814), *Les Désastres de la guerre* ;
- **Friedrich**, *Le Voyageur contemplant une mer de nuages* (vers 1818) ; **Turner** et **Constable** pour le paysage.

## Le réalisme
**Courbet** expose en 1855 dans un pavillon à part, le « Pavillon du Réalisme », après le refus de ses toiles à l’Exposition universelle ; *Un enterrement à Ornans* (1849-1850) donne à des gens ordinaires les dimensions d’une peinture d’histoire. **Millet** (*Les Glaneuses*, 1857) peint le monde paysan ; **Daumier** pratique la caricature politique.

## Manet et l’impressionnisme
**Manet** provoque avec *Le Déjeuner sur l’herbe* (présenté au **Salon des refusés** de 1863) et *Olympia* (exposée en 1865). Les **impressionnistes** peignent sur le motif, par touches visibles, les effets de lumière : **Monet**, Renoir, Degas, Pissarro, Morisot. La première exposition du groupe a lieu en **avril 1874** dans l’atelier du photographe **Nadar** ; Monet y montre *Impression, soleil levant* (1872), qui inspire au critique **Louis Leroy** le mot « impressionnistes » pour se moquer. Huit expositions suivent jusqu’en 1886. La photographie (daguerréotype, 1839) bouscule la peinture et l’invite à explorer d’autres voies.

## Post-impressionnisme et fin du siècle
**Cézanne** analyse les volumes ; **Seurat** applique une théorie optique dans *Un dimanche après-midi à l’île de la Grande Jatte* (1884-1886) ; **Van Gogh** et **Gauguin** emploient la couleur de façon expressive et symbolique.

## Les avant-gardes du XXe siècle
| Mouvement | Date et repères |
| **Fauvisme** | 1905, Salon d’automne ; Matisse, Derain ; couleurs pures |
| **Cubisme** | **Picasso** et **Braque** ; *Les Demoiselles d’Avignon* (1907) ; fragmentation de l’objet |
| **Futurisme** | Manifeste de Marinetti (1909) ; vitesse, machine |
| **Abstraction** | Kandinsky (vers 1910-1913), **Malevitch**, *Carré noir sur fond blanc* (1915) |
| **Dada** | Zurich, 1916 ; refus de l’art établi ; Duchamp, *Fontaine* (1917) |
| **Surréalisme** | Manifeste d’André Breton (1924) ; inconscient, rêve |

Dans l’entre-deux-guerres, les régimes totalitaires attaquent ou instrumentalisent l’art : l’exposition d’**« art dégénéré »** à Munich (1937) vise les œuvres modernes ; **Guernica** (Picasso, 1937) répond au bombardement de la ville basque. Après 1945, le centre de gravité artistique se déplace de Paris à New York (expressionnisme abstrait).

## Le monde de l’art
Les mouvements s’appuient sur de nouveaux circuits : marchands (Durand-Ruel), critiques, expositions indépendantes, galeries, revues. L’artiste devient figure d’opposant ou de génie incompris. L’académisme et le Salon perdent leur monopole.

## Débats
Les historiens de l’art se demandent s’il faut parler de « rupture » ou de transformations progressives. Le **modernisme**, tel que l’analyse le critique **Clement Greenberg**, est lu comme un recentrage sur les moyens propres à chaque art ; cette vision est critiquée pour son caractère normatif. On discute aussi de la place des femmes artistes, longtemps minorée.

> Les avant-gardes ne se contentent pas de changer de style : elles remettent en cause ce que l’on appelle art.

!> L’erreur classique : croire que l’impressionnisme a été immédiatement rejeté de tous, ou que ses artistes ont tous été pauvres et méconnus. Certains ont connu un succès précoce grâce à des marchands.

## Cas pratique
*Document.* *Impression, soleil levant*, huile de Claude Monet (1872), vue du port du Havre, exposée en 1874.

*Analyse.* La toile montre des touches rapides, une lumière brumeuse, des silhouettes de barques, un soleil orange : l’artiste capte une impression plus qu’un détail. Le titre donne au tableau une valeur d’esquisse. Le critique Louis Leroy s’en sert pour ridiculiser le groupe dans *Le Charivari*, mais le nom est ensuite revendiqué.

*Conclusion.* L’œuvre résume l’esprit d’un mouvement qui rompt avec l’académisme : travail sur le motif, lumière, liberté de la touche.`,
          },
          questions: [
            ['Quel peintre réalise Le Radeau de la Méduse ?', ['Géricault', 'Delacroix', 'Courbet', 'Manet'], 0, 'Le tableau, de 1818-1819, évoque un naufrage de 1816.'],
            ['Quelle œuvre de Delacroix date de 1830 ?', ['La Liberté guidant le peuple', 'Le Massacre de Scio', 'Le Radeau de la Méduse', 'Les Glaneuses'], 0, 'Elle célèbre les journées révolutionnaires de juillet 1830.'],
            ['Quel peintre expose en 1855 dans un pavillon du Réalisme ?', ['Courbet', 'Millet', 'Manet', 'Goya'], 0, 'Il s’y présente après le refus de ses toiles à l’Exposition universelle.'],
            ['Quel Salon de 1863 présente Le Déjeuner sur l’herbe de Manet ?', ['Le Salon des refusés', 'Le Salon d’automne', 'Le Salon officiel de 1900', 'Le Salon de la Rose-Croix'], 0, 'Les œuvres refusées par le jury officiel y sont exposées.'],
            ['Où a lieu la première exposition impressionniste en avril 1874 ?', ['Chez le photographe Nadar', 'À l’Académie', 'Au Louvre', 'À Giverny'], 0, 'Elle se tient dans son atelier boulevard des Capucines.'],
            ['Quel tableau de Monet a donné son nom à l’impressionnisme ?', ['Impression, soleil levant', 'Les Nymphéas', 'La Grenouillère', 'Le Déjeuner sur l’herbe'], 0, 'Louis Leroy s’en moque dans Le Charivari.'],
            ['Quel peintre est associé à La Grande Jatte et à la touche divisée ?', ['Seurat', 'Cézanne', 'Gauguin', 'Degas'], 0, 'Il applique une théorie optique de la couleur.'],
            ['Quel mouvement naît au Salon d’automne de 1905 ?', ['Le fauvisme', 'Le cubisme', 'Dada', 'Le surréalisme'], 0, 'Matisse et Derain y emploient des couleurs pures.'],
            ['Quelle toile de Picasso de 1907 est considérée comme un jalon du cubisme ?', ['Les Demoiselles d’Avignon', 'Guernica', 'La Vie', 'Le Radeau'], 0, 'Elle rompt avec la représentation traditionnelle du corps.'],
            ['Qui publie le manifeste du surréalisme en 1924 ?', ['André Breton', 'Marinetti', 'Kandinsky', 'Duchamp'], 0, 'Le mouvement met l’inconscient au centre.'],
            ['Quelle œuvre Duchamp présente-t-il en 1917 ?', ['Fontaine', 'Carré noir', 'Guernica', 'La Joconde'], 0, 'Un urinoir signé, symbole de Dada et de l’art conceptuel.'],
            ['Pourquoi dit-on que le terme « impressionnistes » est d’abord une moquerie ?', ['Il vient d’une critique ironique du Charivari de 1874', 'Il est choisi par Napoléon III', 'Il date de 1900', 'Il est inventé par Monet'], 0, 'Louis Leroy raille Impression, soleil levant, puis le groupe reprend le nom.'],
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
