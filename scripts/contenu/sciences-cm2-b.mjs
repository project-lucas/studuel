// Sciences et technologie — CM2, lot B : météo et climat, le corps, les objets (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md §8. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/sciences-cm2-b.mjs

export default {
  slug: 'sciences-technologie',
  nom: 'Sciences et technologie',

  titreMigration: 'SCIENCES CM2 (B)',

  motif: 'Le primaire, lot CM2 : météo et climat, devenir adulte, digestion, sang et respiration, concevoir, programmer.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 7,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Météo et climat',
          axe: 'La Terre',
          fiche: {
            accroche: 'Un jour de pluie ne fait pas le climat.',
            retenir: [
              'La météo : le temps qu’il fait ici, ces jours-ci.',
              'Le climat : le temps habituel d’une région, sur 30 ans au moins.',
              'Le climat se réchauffe, surtout à cause des activités humaines.',
            ],
            image: 'a little globe wearing sunglasses with a thermometer beside it',
          },
          lecon: {
            titre: 'Le temps qu’il fait, le temps habituel',
            cours: `En mai, il neige dans le village d’Inès ! « Alors, le climat ne se réchauffe pas », rit son voisin. Inès répond : « Un jour de neige, c’est la météo. Le climat, c’est autre chose ! »

## Deux mots à ne pas confondre
| La météo | Le climat |
| le temps ici, ces jours-ci | le temps habituel d’une région |
| change d’heure en heure | se mesure sur 30 ans au moins |
| « demain, il pleut » | « ici, les étés sont secs » |

## Les climats du monde
Près de l’équateur, il fait **chaud** toute l’année. Près des pôles, il fait **froid**. Entre les deux, le climat est **tempéré**, comme en France.

% carte monde-climats

## Le climat se réchauffe
Dans l’air, des gaz retiennent la chaleur, comme une serre : c’est l’**effet de serre**. Il est utile : sans lui, la Terre serait gelée. Mais en brûlant du pétrole, du charbon et du gaz, nous ajoutons trop de **CO₂**. Depuis 1900, la Terre a gagné **plus de 1 °C**.

## Agir
On peut marcher ou rouler à vélo, chauffer un peu moins, jeter moins, planter des arbres.

!> Un degré de plus, c’est peu pour une journée. Pour toute la planète, c’est énorme : les glaces fondent.

> La météo, c’est aujourd’hui. Le climat, c’est sur des dizaines d’années.`,
          },
          questions: [
            ['« Demain, il pleuvra à Lille. » De quoi parle-t-on ?', ['de météo', 'de climat', 'de saison', 'de marée'], 0, 'C’est le temps d’un lieu, à un jour précis : la météo.'],
            ['Le climat se mesure sur de nombreuses années.', ['Vrai', 'Faux'], 0, 'Il faut au moins 30 ans de mesures.'],
            ['Quel est le climat de presque toute la France métropolitaine ?', ['tempéré', 'polaire', 'désertique', 'équatorial'], 0, 'Ni trop chaud, ni trop froid : le climat est tempéré.'],
            ['Où fait-il chaud toute l’année ?', ['près de l’équateur', 'près du pôle Nord', 'près du pôle Sud', 'en haute montagne'], 0, 'À l’équateur, le Soleil chauffe très fort toute l’année.'],
            ['L’effet de serre est toujours mauvais pour la Terre.', ['Vrai', 'Faux'], 1, 'Sans lui, la Terre serait gelée. Le problème, c’est d’en ajouter trop.'],
            ['Le temps habituel d’une région s’appelle le ___.', ['climat', 'nuage', 'degré', 'relief'], 0, 'Le climat, c’est le temps moyen sur au moins 30 ans.', 'cm2-sciences-climat'],
            ['Quelle activité ajoute le plus de CO₂ dans l’air ?', ['prendre l’avion', 'faire du vélo', 'prendre le train', 'marcher en forêt'], 0, 'L’avion brûle beaucoup de carburant, fabriqué avec du pétrole.'],
            ['Il fait très froid un jour de janvier. Que peut-on en dire ?', ['C’est la météo de ce jour', 'Le climat devient plus froid', 'Le réchauffement est terminé', 'Le climat a changé de sens'], 0, 'Un seul jour ne dit rien du climat, qui se mesure sur des dizaines d’années.'],
            ['Quel mois est le plus chaud dans cette ville ?\n% courbe Janv.=5 ; Mars=10 ; Mai=16 ; Juil.=22 ; Sept.=18 ; Nov.=9', ['juillet', 'mai', 'septembre', 'mars'], 0, 'La courbe est au plus haut en juillet : 22 °C.'],
            ['Que provoque le réchauffement du climat ?', ['la fonte des glaciers', 'des séismes plus forts', 'des nuits plus courtes', 'des volcans éteints'], 0, 'Les glaces fondent et le niveau de la mer monte.'],
            ['Les arbres aident le climat, car ils absorbent du CO₂.', ['Vrai', 'Faux'], 0, 'Pour grandir, les arbres prennent du CO₂ dans l’air.'],
            ['Une région change de climat à chaque saison.', ['Vrai', 'Faux'], 1, 'Les saisons font partie de son climat, qui reste le même.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Devenir adulte',
          axe: 'Le corps',
          fiche: {
            accroche: 'De bébé à adulte : une longue aventure.',
            retenir: [
              'La vie humaine : avant la naissance, enfance, adolescence, âge adulte.',
              'À la puberté, le corps devient capable d’avoir un bébé.',
              'Mon corps est à moi : j’ai le droit de dire non.',
            ],
            image: 'a height chart on a wall with pencil marks going up',
          },
          lecon: {
            titre: 'Grandir, étape par étape',
            cours: `Sur le mur de la cuisine, des traits de crayon montrent la taille d’Adam à chaque anniversaire. Son grand frère Sami, 13 ans, a pris 9 cm en un an ! Sa voix a changé aussi.

## Avant la naissance
Un bébé commence par la rencontre de deux cellules minuscules : un **spermatozoïde**, du père, et un **ovule**, de la mère. C’est la **fécondation**. Puis le bébé grandit **neuf mois** dans l’**utérus** de sa mère.

## Les étapes de la vie
% frise 0 à 2 ans = le bébé ; 2 à 10 ans = l’enfance ; 10 à 18 ans = l’adolescence ; Après 18 ans = l’âge adulte ; Après 65 ans = la vieillesse

## La puberté
Entre 8 et 14 ans environ, le corps change.
| Chez tous | Chez la fille | Chez le garçon |
| on grandit vite | les seins poussent | la voix devient grave |
| des poils, des boutons | les règles arrivent | la barbe commence |

Après, le corps peut avoir un enfant. Mais on n’est pas encore adulte : le cerveau grandit jusqu’à 25 ans.

% courbe 6 ans=116 ; 8 ans=128 ; 10 ans=138 ; 12 ans=150 ; 14 ans=164 ; 16 ans=172

La taille d’un garçon, en cm.

## Mon corps est à moi
Personne ne touche mon corps si je ne veux pas. Je peux dire **non** et en parler à un adulte de confiance, ou appeler le **119**.

!> Chacun a son rythme. Grandir plus tôt ou plus tard que ses amis est normal.

> La puberté transforme le corps de l’enfant en corps d’adulte.`,
          },
          questions: [
            ['Combien de temps dure une grossesse, chez l’humain ?', ['9 mois', '6 mois', '12 mois', '3 mois'], 0, 'Le bébé grandit environ neuf mois dans le ventre de sa mère.'],
            ['À la puberté, la voix des garçons devient plus grave.', ['Vrai', 'Faux'], 0, 'On dit qu’elle mue.'],
            ['Où le bébé grandit-il avant de naître ?', ['dans l’utérus', 'dans l’estomac', 'dans l’intestin', 'dans les poumons'], 0, 'L’utérus est l’organe de la mère où grandit le bébé.'],
            ['Dans quel ordre viennent les étapes ?', ['enfance, adolescence, âge adulte', 'adolescence, enfance, âge adulte', 'enfance, âge adulte, adolescence', 'âge adulte, adolescence, enfance'], 0, 'On est enfant, puis adolescent, puis adulte.'],
            ['Tout le monde commence sa puberté exactement au même âge.', ['Vrai', 'Faux'], 1, 'Chacun a son rythme : c’est entre 8 et 14 ans environ.'],
            ['La rencontre du spermatozoïde et de l’ovule s’appelle la ___.', ['fécondation', 'digestion', 'respiration', 'puberté'], 0, 'La fécondation est le tout début d’un bébé.', 'cm2-sciences-fecondation'],
            ['Entre quels âges cet enfant a-t-il le plus grandi ?\n% courbe 6 ans=116 ; 8 ans=126 ; 10 ans=136 ; 12 ans=148 ; 14 ans=164', ['de 12 à 14 ans', 'de 6 à 8 ans', 'de 8 à 10 ans', 'de 10 à 12 ans'], 0, 'De 148 à 164 cm, il prend 16 cm : c’est la poussée de la puberté.'],
            ['Quel signe de la puberté concerne les filles et les garçons ?', ['des poils qui poussent', 'la voix très grave', 'l’arrivée des règles', 'la barbe qui pousse'], 0, 'Les poils poussent chez tous.'],
            ['Après la puberté, le cerveau a fini de grandir.', ['Vrai', 'Faux'], 1, 'Il continue de se former jusque vers 25 ans.'],
            ['Quelqu’un veut te toucher et tu ne veux pas. Que fais-tu ?', ['Je dis non et j’en parle', 'Je garde le secret', 'J’attends que ça passe', 'Je dis oui pour être gentil'], 0, 'Ton corps est à toi. Parles-en à un adulte de confiance, ou appelle le 119.'],
            ['Un enfant peut appeler le 119 gratuitement, jour et nuit.', ['Vrai', 'Faux'], 0, 'C’est le numéro de l’enfance en danger, gratuit et ouvert en permanence.'],
            ['D’où viennent les deux cellules qui forment un bébé ?', ['une du père, une de la mère', 'deux de la mère', 'deux du père', 'une de la mère, une du bébé'], 0, 'Un spermatozoïde du père et un ovule de la mère.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La digestion',
          axe: 'Le corps',
          fiche: {
            accroche: 'Le grand voyage d’une pomme dans ton corps.',
            retenir: [
              'Bouche, œsophage, estomac, intestin grêle, gros intestin.',
              'La digestion change les aliments en nutriments.',
              'Les nutriments passent dans le sang, dans l’intestin grêle.',
            ],
            image: 'a red apple with a bite taken out of it',
          },
          lecon: {
            titre: 'Le voyage de la pomme',
            cours: `À midi, Lou croque une pomme. Trois heures plus tard, son ventre gargouille. Mais où est passée la pomme ? Elle voyage dans un tube de plusieurs mètres !

## Le trajet
~ bouche → œsophage → estomac → intestin grêle → gros intestin → anus

% planche digestion

- la **bouche** : les dents broient, la salive ramollit ;
- l’**œsophage** : un tuyau qui pousse vers le bas ;
- l’**estomac** : une poche qui brasse tout avec un jus acide ;
- l’**intestin grêle** : 6 mètres où les nutriments passent dans le sang ;
- le **gros intestin** : il récupère l’eau et prépare les selles.

% frise 12 h = Lou avale sa pomme ; de 12 h à 15 h = dans l’estomac ; de 15 h à 20 h = dans l’intestin grêle ; le lendemain = les déchets sortent

## À quoi ça sert ?
La digestion change les aliments en morceaux minuscules : les **nutriments**. Ils entrent dans le **sang**, qui les apporte à tout le corps. Ils donnent de l’**énergie** et font **grandir**.

## Bien manger
| Aliments | Ils apportent |
| pain, pâtes, riz | de l’énergie |
| viande, œufs, lentilles | de quoi bâtir les muscles |
| fruits, légumes | des vitamines, des fibres |

!> Les aliments ne vont pas dans le sang tels quels. Seuls les nutriments passent, à travers la paroi de l’intestin.

> La digestion change les aliments en nutriments, qui passent dans le sang.`,
          },
          questions: [
            ['Où commence la digestion ?', ['dans la bouche', 'dans l’estomac', 'dans l’intestin', 'dans l’œsophage'], 0, 'Dès la bouche : les dents broient et la salive agit.'],
            ['La salive aide à digérer.', ['Vrai', 'Faux'], 0, 'Elle ramollit les aliments et commence à les transformer.'],
            ['Quel organe brasse les aliments avec un jus acide ?', ['l’estomac', 'le poumon', 'l’œsophage', 'le gros intestin'], 0, 'L’estomac est une poche musclée qui brasse tout.'],
            ['Où les nutriments passent-ils dans le sang ?', ['dans l’intestin grêle', 'dans la bouche', 'dans l’estomac', 'dans l’œsophage'], 0, 'La paroi de l’intestin grêle laisse passer les nutriments.'],
            ['L’intestin grêle mesure environ 60 centimètres.', ['Vrai', 'Faux'], 1, 'Il mesure environ 6 mètres, replié dans le ventre !'],
            ['La digestion change les aliments en ___.', ['nutriments', 'vitamines', 'muscles', 'déchets'], 0, 'Les nutriments sont assez petits pour passer dans le sang.', 'cm2-sciences-nutriments'],
            ['Dans quel ordre la pomme voyage-t-elle ?', ['bouche, estomac, intestin', 'estomac, bouche, intestin', 'bouche, intestin, estomac', 'intestin, estomac, bouche'], 0, 'On mâche, l’estomac brasse, l’intestin absorbe.'],
            ['Awa a un match. Quel aliment lui donne le plus d’énergie ?\n% image carotte ; pain ; pomme ; fraise', ['B', 'A', 'C', 'D'], 0, 'Le pain, comme les pâtes et le riz, apporte beaucoup d’énergie.'],
            ['Que devient ce que l’intestin ne peut pas utiliser ?', ['Cela sort dans les selles', 'Cela passe dans le sang', 'Cela reste dans l’estomac', 'Cela part dans les poumons'], 0, 'Le gros intestin en fait les selles, que l’on élimine aux toilettes.'],
            ['Pourquoi faut-il bien mâcher ?', ['Pour faciliter la digestion', 'Pour avoir des dents plus longues', 'Pour avaler plus de vitamines', 'Pour remplir l’œsophage'], 0, 'De petits morceaux sont plus faciles à transformer.'],
            ['Un morceau de pain passe dans le sang sans être transformé.', ['Vrai', 'Faux'], 1, 'Il doit d’abord être changé en nutriments.'],
            ['Les nutriments servent à grandir et à bouger.', ['Vrai', 'Faux'], 0, 'Ils construisent le corps et lui donnent de l’énergie.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le sang et la respiration',
          axe: 'Le corps',
          fiche: {
            accroche: 'Boum boum : ton cœur bat 100 000 fois par jour !',
            retenir: [
              'Les poumons prennent l’oxygène de l’air et rejettent du CO₂.',
              'Le cœur est une pompe : il fait circuler le sang.',
              'Pendant l’effort, on respire plus et le cœur bat plus vite.',
            ],
            image: 'a red heart-shaped stopwatch with a little pulse line',
          },
          lecon: {
            titre: 'Le souffle et la pompe',
            cours: `Au cross de l’école, Tom franchit la ligne tout rouge. Son cœur bat à toute allure et il souffle comme un bœuf. Pourquoi ? Ses muscles réclament de l’**oxygène** !

## Respirer
On **inspire** : l’air entre dans les **poumons**, qui se gonflent. On **expire** : l’air ressort. Dans les poumons, l’**oxygène** passe dans le sang, et un déchet, le **dioxyde de carbone** (CO₂), en sort.
~ nez → trachée → bronches → poumons

## Le sang circule
Le **cœur** est un muscle creux, une pompe. Il envoie le sang dans des tuyaux, les **vaisseaux** :
- les **artères** partent du cœur ;
- les **veines** y reviennent.

Le sang apporte l’oxygène et les nutriments, et il remporte les déchets. Il tourne en rond, sans jamais s’arrêter.

% planche circulation

## Pendant l’effort
Les muscles travaillent : ils veulent plus d’oxygène. On respire plus vite, le cœur bat plus vite.

% diagramme Assis=80 ; Marche=110 ; Course=170

Les battements de Tom en une minute : c’est son **pouls**.

!> Le CO₂ n’est pas inspiré pour nourrir le corps : c’est un déchet que l’on rejette.

> Les poumons prennent l’oxygène, le cœur pousse le sang qui le distribue.`,
          },
          questions: [
            ['Quel organe fait circuler le sang ?', ['le cœur', 'le foie', 'l’estomac', 'le cerveau'], 0, 'Le cœur est une pompe : il pousse le sang dans tout le corps.'],
            ['Quand on inspire, l’air entre dans les poumons.', ['Vrai', 'Faux'], 0, 'On inspire, l’air entre. On expire, il sort.'],
            ['Quel gaz de l’air le corps utilise-t-il ?', ['l’oxygène', 'la vapeur', 'l’azote', 'le dioxyde de carbone'], 0, 'L’oxygène passe des poumons dans le sang.'],
            ['Comment s’appellent les vaisseaux qui partent du cœur ?', ['les artères', 'les veines', 'les bronches', 'les muscles'], 0, 'Les artères partent du cœur, les veines y reviennent.'],
            ['Les poumons se trouvent dans le ventre, sous l’estomac.', ['Vrai', 'Faux'], 1, 'Ils sont dans la poitrine, protégés par les côtes.'],
            ['Le gaz que l’on rejette en plus grande quantité est le ___.', ['dioxyde de carbone', 'gaz de ville', 'jus acide', 'nutriment'], 0, 'L’air expiré contient plus de dioxyde de carbone : c’est un déchet.', 'cm2-sciences-co2'],
            ['Voici le pouls de Jade. Pendant quelle activité bouge-t-elle le plus ?\n% diagramme A=75 ; B=165 ; C=110 ; D=90', ['B', 'A', 'C', 'D'], 0, 'Plus l’effort est grand, plus le pouls est rapide : 165 battements.'],
            ['Pourquoi respire-t-on plus vite en courant ?', ['Les muscles veulent plus d’oxygène', 'Les poumons rapetissent', 'Le sang s’arrête un instant', 'L’air contient moins d’oxygène'], 0, 'Les muscles travaillent et réclament de l’oxygène.'],
            ['Yanis compte 20 battements en 15 secondes. Quel est son pouls en une minute ?', ['80', '20', '60', '300'], 0, 'Dans une minute, il y a 4 fois 15 secondes : 4 × 20 = 80.'],
            ['Le sang transporte aussi les nutriments de la digestion.', ['Vrai', 'Faux'], 0, 'Il les prend dans l’intestin grêle et les distribue.'],
            ['Le cœur s’arrête de battre quand on dort.', ['Vrai', 'Faux'], 1, 'Il ralentit, mais il ne s’arrête jamais.'],
            ['Dans quel ordre l’air entre-t-il ?', ['nez, trachée, poumons', 'trachée, nez, poumons', 'nez, poumons, trachée', 'poumons, trachée, nez'], 0, 'L’air passe par le nez, descend la trachée, puis les bronches jusqu’aux poumons.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Concevoir un objet',
          axe: 'Les objets',
          fiche: {
            accroche: 'Un besoin, une idée, un prototype… à toi d’inventer !',
            retenir: [
              'On part d’un besoin, puis on écrit le cahier des charges.',
              'Le prototype est le premier exemplaire, pour tester.',
              'On teste, on corrige, on recommence.',
            ],
            image: 'a cardboard prototype of a small box with a pencil and a ruler',
          },
          lecon: {
            titre: 'De l’idée à l’objet',
            cours: `En classe, les crayons roulent toujours par terre. Jade et Adam décident de fabriquer un pot à crayons. Vite, du carton et de la colle ? Pas si vite : d’abord, on réfléchit !

## Les étapes
1. Trouver le **besoin** : ranger les crayons.
2. Écrire le **cahier des charges** : la liste de ce que l’objet doit respecter.
3. Chercher des idées et les **dessiner**, avec les mesures.
4. Fabriquer un **prototype**, le premier exemplaire.
5. **Tester** et améliorer.

% cycle idée ; dessin ; prototype ; test

Si le test échoue, on retourne à l’idée.

## Le cahier des charges
| Le pot doit… | Comment le vérifier ? |
| contenir 12 crayons | on compte |
| ne pas se renverser | on le pousse |
| mesurer moins de 12 cm | on prend une règle |
| coûter moins de 2 € | on additionne les prix |

% regle 10

## Choisir le matériau
Le carton est léger et se recycle, mais il craint l’eau. Le plastique résiste à l’eau, mais il pollue. Le bois est solide, mais plus long à travailler.

% solide cylindre ; pavé

!> Un prototype raté n’est pas un échec : il montre ce qu’il faut changer.

> Besoin, cahier des charges, dessin, prototype, test : voilà comment naît un objet.`,
          },
          questions: [
            ['Par quoi commence-t-on quand on conçoit un objet ?', ['par le besoin', 'par la peinture', 'par le prototype', 'par la vente'], 0, 'On se demande d’abord à quoi l’objet va servir.'],
            ['Un prototype est le premier exemplaire d’un objet.', ['Vrai', 'Faux'], 0, 'Il sert à tester l’idée.'],
            ['Que contient le cahier des charges ?', ['ce que l’objet doit respecter', 'les devoirs de la semaine', 'la liste des inventeurs', 'la publicité de l’objet'], 0, 'Taille, prix, solidité… tout ce que l’objet doit respecter.'],
            ['Quel matériau résiste bien à l’eau ?', ['le plastique', 'le papier', 'le carton', 'le buvard'], 0, 'Le papier, le carton et le buvard s’abîment dans l’eau.'],
            ['Si le test échoue, il faut tout abandonner.', ['Vrai', 'Faux'], 1, 'On cherche ce qui ne va pas, on corrige et on recommence.'],
            ['Pour vérifier que l’objet marche, on le ___.', ['teste', 'range', 'vend', 'jette'], 0, 'Le test montre ce qui marche et ce qu’il faut améliorer.', 'cm2-sciences-objet-teste'],
            ['Dans quel ordre travaille-t-on ?', ['dessin, prototype, test', 'test, dessin, prototype', 'prototype, test, dessin', 'test, prototype, dessin'], 0, 'On dessine, on fabrique un prototype, puis on le teste.'],
            ['Le pot doit faire moins de 8 cm de haut. Voici sa hauteur. Convient-il ?\n% regle 9', ['Non, il est trop haut', 'Oui, il est assez petit', 'Oui, il fait 8 cm juste', 'Non, il est trop bas'], 0, 'Le trait mesure 9 cm : c’est plus que 8 cm.'],
            ['Zoé veut une cabane à oiseaux pour dehors. Quel matériau choisir ?', ['du bois', 'du papier', 'du carton', 'du tissu'], 0, 'Le bois est solide et supporte mieux la pluie.'],
            ['Le pot coûte 0,80 € de carton et 0,90 € de colle. Le budget est de 2 €. Est-il respecté ?', ['Oui, il coûte 1,70 €', 'Non, il coûte 2,70 €', 'Oui, il coûte 1,10 €', 'Non, il coûte 2,10 €'], 0, '0,80 + 0,90 = 1,70 € : c’est moins de 2 €.'],
            ['Un même besoin peut avoir plusieurs solutions.', ['Vrai', 'Faux'], 0, 'Pour se déplacer, on a inventé le vélo, le train, le bateau…'],
            ['On peut choisir le matériau sans regarder à quoi sert l’objet.', ['Vrai', 'Faux'], 1, 'Un bateau en carton coulerait ! Le matériau dépend de l’usage.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Programmer',
          axe: 'Les objets',
          fiche: {
            accroche: 'Parle aux robots : donne-leur des ordres clairs !',
            retenir: [
              'Un programme est une suite d’instructions, dans l’ordre.',
              'La boucle « répéter » évite d’écrire dix fois la même chose.',
              '« Si… alors… » : le programme choisit.',
            ],
            image: 'a small friendly robot toy with coloured arrow blocks',
          },
          lecon: {
            titre: 'Dompte le robot',
            cours: `Noé dit à son robot : « Va chercher la balle. » Le robot ne bouge pas. Un robot ne devine rien ! Il faut lui donner des ordres **simples** et **précis**.

## Un algorithme
Un **algorithme** est une suite d’étapes dans l’ordre, comme une recette. Écrit dans la langue de la machine, c’est un **programme**. Chaque ordre est une **instruction**.

% chemin 5x4 : a1 D D D H H

Ici : avance de 3 cases vers la droite, puis monte de 2 cases.

## La boucle
Au lieu d’écrire quatre fois « avance, tourne à droite », on écrit :
= répéter 4 fois : avancer, tourner à droite

Le robot dessine un carré !

% forme carré

## La condition
Un robot a des **capteurs**, comme des yeux. Il peut choisir :
= si obstacle alors tourner, sinon avancer

| Objet | Si… | alors… |
| porte automatique | quelqu’un arrive | elle s’ouvre |
| lampe du jardin | il fait nuit | elle s’allume |

## Le bug
Une erreur dans un programme s’appelle un **bug**. On relit, on cherche, on corrige.

!> L’ordre compte ! « Mets tes chaussures, puis tes chaussettes » : le robot obéit, et c’est raté.

> Un programme : des instructions, dans l’ordre, avec des boucles et des conditions.`,
          },
          questions: [
            ['Qu’est-ce qu’un programme ?', ['une suite d’instructions', 'un écran très rapide', 'un robot très malin', 'une pile pour robot'], 0, 'Ce sont des ordres, écrits dans l’ordre, pour une machine.'],
            ['Une erreur dans un programme s’appelle un bug.', ['Vrai', 'Faux'], 0, 'On cherche le bug et on le corrige.'],
            ['Le robot part du point. Quel programme suit-il ?\n% chemin 5x4 : a1 D D H', ['droite, droite, haut', 'droite, haut, haut', 'haut, haut, droite', 'droite, droite, bas'], 0, 'Deux cases vers la droite, puis une vers le haut.'],
            ['À quoi sert une boucle ?', ['à répéter des instructions', 'à éteindre le programme', 'à corriger les erreurs', 'à aller plus haut'], 0, '« Répéter 10 fois » évite d’écrire dix fois la même chose.'],
            ['Un robot devine ce que l’on veut dire.', ['Vrai', 'Faux'], 1, 'Il fait exactement ce qui est écrit, ni plus ni moins.'],
            ['___ il fait nuit, alors la lampe s’allume.', ['Si', 'Sinon', 'Répéter', 'Puis'], 0, '« Si… alors… » : c’est une condition.', 'cm2-sciences-si-alors'],
            ['« Répéter 3 fois : avancer de 2 cases. » De combien de cases le robot avance-t-il ?', ['6', '5', '3', '8'], 0, '3 fois 2 cases : 6 cases.'],
            ['Quel programme dessine un carré ?', ['répéter 4 fois : avancer, tourner', 'répéter 3 fois : avancer, tourner', 'répéter 4 fois : avancer', 'répéter 4 fois : tourner'], 0, 'Un carré a 4 côtés et 4 angles droits : on avance et on tourne d’un angle droit.'],
            ['« Si obstacle alors tourner, sinon avancer. » Il n’y a pas d’obstacle. Que fait le robot ?', ['il avance', 'il tourne', 'il s’arrête', 'il recule'], 0, 'Pas d’obstacle : on suit le « sinon », il avance.'],
            ['Où arrive le robot ? Il part de la case a1 et fait : droite, droite, haut.\n% grille 4x3 repère : a1', ['en c2', 'en b3', 'en c1', 'en b2'], 0, 'Deux cases à droite : c1. Puis une en haut : c2.'],
            ['Dans un programme, on peut changer l’ordre des instructions sans rien changer au résultat.', ['Vrai', 'Faux'], 1, 'L’ordre compte : « verser le lait, ouvrir la bouteille » ne marche pas !'],
            ['Une porte automatique utilise un capteur pour savoir que tu arrives.', ['Vrai', 'Faux'], 0, 'Le capteur te détecte, et le programme ouvre la porte.'],
          ],
        },
      ],
    },
  ],
}
