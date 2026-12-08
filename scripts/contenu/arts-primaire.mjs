// Arts plastiques — primaire, 10 chapitres, du CP au CM2 (08/12/2026).
// Règles : docs/primaire-ecriture.md. Primaires du peintre : rouge, bleu, jaune.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/arts-primaire.mjs

export default {
  slug: 'arts-plastiques',
  nom: 'Arts plastiques',

  titreMigration: 'ARTS PLASTIQUES PRIMAIRE',

  motif: 'Le primaire, du CP au CM2 : couleurs, lignes, portrait, paysage, sculpture, grands peintres, photo et cinéma.',

  blocs: [
    // ======================================================================
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Les couleurs',
          axe: 'Créer',
          fiche: {
            accroche: 'Rouge, bleu, jaune : le reste se fabrique !',
            retenir: ['Trois couleurs de base : rouge, bleu, jaune.', 'En les mélangeant, je fabrique d’autres couleurs.', 'Le blanc éclaircit, le noir fonce.'],
            image: 'three paint tubes, red, blue and yellow, with a small brush',
          },
          lecon: {
            titre: 'Trois couleurs pour tout peindre',
            cours: `Lina peint un ciel bleu. Zut ! Une goutte de jaune tombe dedans. Le bleu devient **vert** !

## Trois couleurs de base
Il y a trois couleurs de base. Le **rouge**, le **bleu** et le **jaune**.

% file rouge bleu jaune

## Je mélange
- le jaune et le bleu font du vert
- le jaune et le rouge font de l’orange
- le rouge et le bleu font du violet

## À toi de jouer
Avec du **blanc**, la couleur devient claire. Avec du **noir**, elle devient sombre. Essaie chez toi avec de la peinture ou des feutres.

!> Le vert ne fait pas partie des couleurs de base : on le fabrique.

> Rouge, bleu, jaune : avec elles, je fabrique les autres couleurs.`,
          },
          questions: [
            ['Que fait le jaune mélangé avec le bleu ?', ['du vert', 'de l’orange', 'du violet', 'du rose'], 0, 'Jaune et bleu font du vert.'],
            ['Que fait le jaune mélangé avec le rouge ?', ['de l’orange', 'du vert', 'du violet', 'du marron'], 0, 'Jaune et rouge font de l’orange.'],
            ['Que fait le rouge mélangé avec le bleu ?', ['du violet', 'du vert', 'de l’orange', 'du gris'], 0, 'Rouge et bleu font du violet.'],
            ['Combien y a-t-il de couleurs de base ?', ['trois', 'deux', 'quatre', 'cinq'], 0, 'Il y en a trois : rouge, bleu, jaune.'],
            ['Avec du blanc, une couleur devient plus claire.', ['Vrai', 'Faux'], 0, 'Oui ! Le blanc éclaircit.'],
            ['Le vert est une couleur de base.', ['Vrai', 'Faux'], 1, 'Non ! On fabrique le vert avec du jaune et du bleu.'],
            ['Inès n’a plus de vert. Quels tubes prend-elle ?', ['jaune et bleu', 'rouge et bleu', 'rouge et jaune', 'blanc et noir'], 0, 'Jaune et bleu font du vert.'],
            ['Adam veut un violet clair. Il mélange rouge, bleu et…', ['du blanc', 'du noir', 'du vert', 'du jaune'], 0, 'Le blanc rend le violet plus clair.'],
            ['Quelle couleur vient après ?\n% file jaune bleu jaune bleu jaune ?', ['bleu', 'jaune', 'rouge', 'vert'], 0, 'Jaune, bleu, jaune, bleu… Après vient le bleu.'],
            ['Le noir rend une couleur plus sombre.', ['Vrai', 'Faux'], 0, 'Oui ! Le noir fonce la couleur.'],
            ['Tom mélange rouge, bleu et jaune. Il obtient…', ['du marron', 'du blanc', 'du vert', 'de l’orange'], 0, 'Avec les trois couleurs, on obtient du marron.'],
            ['Le violet se fabrique avec du jaune et du vert.', ['Vrai', 'Faux'], 1, 'Non ! Le violet, c’est du rouge et du bleu.'],
          ],
        },

        {
          titre: 'Les lignes et les formes',
          axe: 'Créer',
          fiche: {
            accroche: 'Un trait, et le dessin commence !',
            retenir: ['Une ligne peut être droite, courbe ou en zigzag.', 'Une ligne qui se ferme fait une forme.', 'Rond, carré, triangle : trois formes pour tout dessiner.'],
            image: 'a pencil drawing a wavy line next to a circle, a square and a triangle',
          },
          lecon: {
            titre: 'Je trace, je dessine',
            cours: `Noé prend son crayon. Il trace un trait. Il va tout droit, puis il tourne. Noé dessine des **lignes**.

## Les lignes
- la ligne **droite** va tout droit
- la ligne **courbe** tourne
- la ligne en **zigzag** fait des pointes

## Les formes
Quand une ligne se ferme, elle fait une **forme**.

% forme cercle ; carré ; triangle

Le cercle est tout rond. Le carré a quatre côtés. Le triangle a trois côtés.

## À toi de jouer
Chez toi, dessine un robot. Utilise un carré, un rond et un triangle.

!> Une ligne courbe n’est pas une ligne droite.

> Avec des lignes et des formes, je dessine tout ce que je veux.`,
          },
          questions: [
            ['Quelle ligne tourne ?', ['la courbe', 'la droite', 'le zigzag', 'le point'], 0, 'La ligne courbe tourne, sans pointes.'],
            ['Quelle ligne va tout droit ?', ['la droite', 'la courbe', 'le zigzag', 'la boucle'], 0, 'La ligne droite ne tourne pas.'],
            ['Quelle forme est-ce ?\n% forme carré', ['un carré', 'un cercle', 'un triangle', 'un rond'], 0, 'Quatre côtés : c’est un carré.'],
            ['Un cercle est tout rond.', ['Vrai', 'Faux'], 0, 'Oui ! Un cercle n’a pas de pointes.'],
            ['Un carré a trois côtés.', ['Vrai', 'Faux'], 1, 'Non ! Un carré a quatre côtés.'],
            ['Combien de côtés a un triangle ?', ['trois', 'quatre', 'deux', 'cinq'], 0, 'Un triangle a trois côtés.'],
            ['Noé dessine des pointes, comme des dents. Quelle ligne est-ce ?', ['un zigzag', 'une droite', 'une courbe', 'un rond'], 0, 'Les pointes font un zigzag.'],
            ['Quelle forme a trois côtés ?\n% forme cercle ; triangle ; carré ; pentagone', ['B', 'A', 'C', 'D'], 0, 'Le triangle a trois côtés : c’est le B.'],
            ['Une ligne qui se ferme fait une forme.', ['Vrai', 'Faux'], 0, 'Oui ! Elle fait un rond, un carré…'],
            ['Une ligne courbe a des pointes.', ['Vrai', 'Faux'], 1, 'Non ! Ce sont les zigzags qui ont des pointes.'],
            ['Lou dessine une roue. Quelle forme choisit-elle ?', ['un cercle', 'un carré', 'un triangle', 'un zigzag'], 0, 'Une roue est toute ronde : c’est un cercle.'],
            ['Tom dessine des vagues. Quelle ligne utilise-t-il ?', ['une courbe', 'une droite', 'un zigzag', 'un carré'], 0, 'Les vagues tournent : ce sont des courbes.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Mélanger les couleurs',
          axe: 'Créer',
          fiche: {
            accroche: 'Trois tubes, et toutes les couleurs !',
            retenir: ['Rouge, bleu, jaune : je les mélange deux par deux.', 'Du blanc éclaircit, du noir fonce.', 'Blanc et noir font du gris.'],
            image: 'a painter palette with blobs of red, blue and yellow paint mixing together',
          },
          lecon: {
            titre: 'Le secret des mélanges',
            cours: `À l’atelier, Sami n’a que trois tubes : du rouge, du bleu et du jaune. Il veut peindre une prairie, un soleil et un ciel du soir. Comment fait-il ?

## Deux couleurs, une nouvelle
- bleu et jaune font du **vert**
- jaune et rouge font de l’**orange**
- rouge et bleu font du **violet**

% file rouge orange jaune vert bleu violet

Regarde : chaque couleur nouvelle est entre ses deux parents.

## Plus clair, plus foncé
Un peu de **blanc** éclaircit la couleur. Un peu de **noir** la rend plus foncée. Blanc et noir ensemble font du **gris**.

## À essayer chez toi
Prends trois feutres. Mélange-les deux par deux sur une feuille mouillée.

!> Du rouge et du vert ne font pas de l’orange. Retiens les bons parents !

> Trois couleurs de base, et je peins tout le reste.`,
          },
          questions: [
            ['Que fait le bleu mélangé avec le jaune ?', ['du vert', 'du violet', 'de l’orange', 'du marron'], 0, 'Bleu et jaune font du vert.'],
            ['Que fait le jaune mélangé avec le rouge ?', ['de l’orange', 'du vert', 'du violet', 'du rose'], 0, 'Jaune et rouge font de l’orange.'],
            ['Que fait le rouge mélangé avec le bleu ?', ['du violet', 'de l’orange', 'du vert', 'du gris'], 0, 'Rouge et bleu font du violet.'],
            ['Que fait le blanc mélangé avec le noir ?', ['du gris', 'du marron', 'du bleu', 'du rose'], 0, 'Blanc et noir font du gris.'],
            ['Le blanc rend une couleur plus claire.', ['Vrai', 'Faux'], 0, 'Oui ! Un peu de blanc éclaircit.'],
            ['Le rouge et le vert font de l’orange.', ['Vrai', 'Faux'], 1, 'Non ! L’orange, c’est du rouge et du jaune.'],
            ['Quelle couleur est entre le jaune et le bleu ?\n% file jaune ? bleu', ['vert', 'orange', 'violet', 'rouge'], 0, 'Entre jaune et bleu se trouve le vert.'],
            ['Sami veut un rose pâle. Il mélange du rouge avec beaucoup de…', ['blanc', 'noir', 'vert', 'bleu'], 0, 'Beaucoup de blanc éclaircit le rouge : on obtient du rose.'],
            ['Awa veut un bleu foncé. Qu’ajoute-t-elle au bleu ?', ['un peu de noir', 'un peu de blanc', 'un peu de jaune', 'un peu de rose'], 0, 'Le noir fonce le bleu.'],
            ['Léa mélange du jaune avec un peu de rouge, pour un jaune plus chaud.', ['Vrai', 'Faux'], 0, 'Oui ! Le jaune tire alors vers l’orange.'],
            ['Pour peindre un ciel du soir violet, Tom mélange…', ['rouge et bleu', 'jaune et bleu', 'jaune et rouge', 'blanc et noir'], 0, 'Rouge et bleu font du violet.'],
            ['Avec seulement du noir et du blanc, on peut faire du vert.', ['Vrai', 'Faux'], 1, 'Non ! On obtient seulement du gris.'],
          ],
        },

        {
          titre: 'Le portrait',
          axe: 'Regarder',
          fiche: {
            accroche: 'Dessiner un visage, comme les grands peintres.',
            retenir: ['Un portrait montre une personne, surtout son visage.', 'Un autoportrait, c’est un portrait de soi.', 'Les yeux sont au milieu de la tête.'],
            image: 'an empty oval picture frame on a wall with a small brush beside it',
          },
          lecon: {
            titre: 'Un visage sur le papier',
            cours: `Zoé veut offrir un cadeau à sa mamie : un dessin d’elle. Un dessin qui montre une personne, c’est un **portrait**.

## Les bonnes places
Le visage ressemble à un œuf. Les **yeux** sont au milieu de la tête, pas en haut. Le nez est entre les yeux et la bouche.

% planche visage

## Plusieurs façons de poser
- de **face** : on voit les deux yeux
- de **profil** : on voit un seul côté

## Se dessiner soi-même
Un portrait de soi s’appelle un **autoportrait**. Des peintres en ont fait beaucoup. À la maison, regarde-toi dans un miroir et dessine-toi.

!> Les yeux ne sont pas en haut du visage, mais au milieu.

> Un portrait montre une personne. Un autoportrait montre le peintre.`,
          },
          questions: [
            ['Comment s’appelle un dessin qui montre une personne ?', ['un portrait', 'un paysage', 'un cadre', 'un objet'], 0, 'Un portrait montre une personne.'],
            ['Où sont les yeux dans un visage ?', ['au milieu de la tête', 'tout en haut', 'tout en bas', 'sur le menton'], 0, 'Les yeux sont à peu près au milieu de la tête.'],
            ['Comment appelle-t-on un portrait de soi-même ?', ['un autoportrait', 'un profil', 'un miroir', 'un paysage'], 0, 'Un autoportrait est un portrait de soi.'],
            ['De profil, on voit les deux yeux.', ['Vrai', 'Faux'], 1, 'Non ! De profil, on voit un seul côté du visage.'],
            ['Un portrait peut montrer une personne de face.', ['Vrai', 'Faux'], 0, 'Oui ! De face, on voit les deux yeux.'],
            ['Quel objet aide à faire un autoportrait ?', ['un miroir', 'une brosse', 'un râteau', 'une assiette'], 0, 'Dans un miroir, on voit son propre visage.'],
            ['Tom dessine son visage en regardant dans un miroir. Il fait…', ['un autoportrait', 'un paysage', 'une affiche', 'une sculpture'], 0, 'Il se dessine lui-même : c’est un autoportrait.'],
            ['Dans un visage dessiné, où met-on le nez ?', ['entre les yeux et la bouche', 'au-dessus des yeux', 'sous le menton', 'sur le front'], 0, 'Le nez se place entre les yeux et la bouche.'],
            ['Lina ne montre qu’un côté du visage, avec un seul œil. Elle dessine…', ['un visage de profil', 'un visage de face', 'un autoportrait', 'un paysage'], 0, 'Un seul côté visible : le visage est de profil.'],
            ['Quand Zoé dessine sa mamie, elle ne fait pas un paysage.', ['Vrai', 'Faux'], 0, 'Oui ! Dessiner une personne, c’est un portrait.'],
            ['Un autoportrait montre toujours une autre personne que soi.', ['Vrai', 'Faux'], 1, 'Non ! Un autoportrait, c’est soi-même.'],
            ['Yanis a mis les yeux tout en haut de la tête. Que lui dis-tu ?', ['de les descendre au milieu', 'de les mettre sous le nez', 'de les effacer', 'de tout recommencer'], 0, 'Les yeux sont au milieu de la tête.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Le paysage',
          axe: 'Regarder',
          fiche: {
            accroche: 'Peindre ce qu’on voit au loin et tout près.',
            retenir: ['Un paysage montre un lieu : campagne, mer, ville.', 'Il a trois plans : premier plan, plan moyen, fond.', 'Ce qui est loin paraît petit et plus pâle.'],
            image: 'a small landscape painting on an easel with hills and a tree',
          },
          lecon: {
            titre: 'Du premier plan au lointain',
            cours: `Pendant les vacances, Malo regarde la campagne par la vitre de la voiture. Un arbre est tout près. Une maison est plus loin. Les collines sont au fond. Un tableau qui montre un lieu est un **paysage**.

## Les trois plans
Pour peindre un paysage, on le range en **plans** :
- le **premier plan** : ce qui est tout près
- le **plan moyen** : ce qui est au milieu
- l’**arrière-plan** : ce qui est loin, au fond

Dans un dessin, ce qui est loin se place plus haut sur la feuille.

% scene 4x4 : arbre a1 ; maison b2 ; sapin c3 ; soleil d4

## La ligne d’horizon
La **ligne d’horizon** est l’endroit où le ciel semble toucher la terre. Au loin, les objets sont plus petits et leurs couleurs sont plus pâles.

## À essayer chez toi
Regarde par la fenêtre. Dessine trois choses : une près, une au milieu, une au loin.

!> Un objet loin n’est pas plus grand que celui qui est près : il semble plus petit.

> Un paysage se construit en plans, avec une ligne d’horizon.`,
          },
          questions: [
            ['Comment s’appelle un tableau qui montre un lieu, comme la campagne ?', ['un paysage', 'un portrait', 'une sculpture', 'une affiche'], 0, 'Un tableau de campagne, de mer ou de ville est un paysage.'],
            ['Comment appelle-t-on ce qui est tout près du peintre ?', ['le premier plan', 'l’arrière-plan', 'l’horizon', 'le plan moyen'], 0, 'Ce qui est tout près est au premier plan.'],
            ['Où se trouvent les collines lointaines dans un paysage ?', ['à l’arrière-plan', 'au premier plan', 'sous la feuille', 'dans le cadre'], 0, 'Ce qui est loin est à l’arrière-plan.'],
            ['Que veut dire « la ligne d’horizon » ?', ['là où le ciel touche la terre', 'le bord de la feuille', 'la ligne du cadre', 'le trait du crayon'], 0, 'Au loin, le ciel semble toucher la terre : c’est l’horizon.'],
            ['Un paysage peut montrer la mer.', ['Vrai', 'Faux'], 0, 'Oui ! La mer, la montagne ou la ville font des paysages.'],
            ['Dans un paysage, les objets lointains paraissent plus grands.', ['Vrai', 'Faux'], 1, 'Non ! Plus ils sont loin, plus ils paraissent petits.'],
            ['Quel objet est au premier plan ?\n% scene 4x4 : maison a1 ; arbre b2 ; sapin c3 ; soleil d4', ['la maison', 'l’arbre', 'le sapin', 'le soleil'], 0, 'Dans le dessin, ce qui est tout en bas est au premier plan.'],
            ['Malo peint une colline au fond. Quelle couleur la rend plus lointaine ?', ['une couleur pâle', 'un rouge vif', 'un noir profond', 'un jaune éclatant'], 0, 'Les choses lointaines paraissent plus pâles.'],
            ['Dans un dessin, où place-t-on ce qui est loin ?', ['plus haut sur la feuille', 'tout en bas', 'sur le côté droit', 'hors de la feuille'], 0, 'Ce qui est loin se place plus haut sur la feuille.'],
            ['Un arbre peint tout petit, en haut du dessin, semble être loin.', ['Vrai', 'Faux'], 0, 'Oui ! Petit et haut sur la feuille : il semble éloigné.'],
            ['Un paysage n’a qu’un seul plan.', ['Vrai', 'Faux'], 1, 'Non ! Il en a trois : premier plan, plan moyen, arrière-plan.'],
            ['Inès peint un champ proche, une ferme, puis des montagnes. Quel est l’arrière-plan ?', ['les montagnes', 'la ferme', 'le champ', 'le ciel bleu'], 0, 'Les montagnes sont les plus loin : c’est l’arrière-plan.'],
          ],
        },

        {
          titre: 'La sculpture',
          axe: 'Créer',
          fiche: {
            accroche: 'Un objet qu’on peut regarder sous tous les angles.',
            retenir: ['Une sculpture a du volume : on peut en faire le tour.', 'On modèle l’argile, on taille la pierre ou le bois.', 'Rodin a sculpté « Le Penseur ».'],
            image: 'a small clay figure of a sitting cat on a wooden board',
          },
          lecon: {
            titre: 'Faire naître une forme',
            cours: `Au musée, Jade tourne autour d’une statue. Devant, derrière, de côté : à chaque pas, elle voit autre chose ! C’est une **sculpture**. Elle a du **volume**, comme un cube ou une boule.

% solide cube ; cylindre ; boule

## Comment fait-on ?
- **modeler** : on pétrit l’argile ou la pâte avec les doigts
- **tailler** : on enlève de la matière à la pierre ou au bois
- **assembler** : on colle ou on soude des morceaux

## Des sculptures célèbres
Auguste Rodin, un sculpteur français, a fait « Le Penseur ». La statue de la Liberté, à New York, est un cadeau de la France, offert en 1886.

## À essayer chez toi
Avec de la pâte à modeler, fais un animal. Tourne-le : il doit être beau de partout.

!> Un tableau se regarde de face. Une sculpture se regarde en tournant autour.

> Sculpter, c’est donner du volume à la matière.`,
          },
          questions: [
            ['Comment appelle-t-on une œuvre en volume qu’on peut contourner ?', ['une sculpture', 'un portrait', 'un paysage', 'une affiche'], 0, 'On tourne autour d’une sculpture.'],
            ['Que fait-on quand on « modèle » de l’argile ?', ['on la pétrit', 'on la peint', 'on la coupe', 'on la brûle'], 0, 'Modeler, c’est pétrir la matière avec les doigts.'],
            ['Quelle matière taille-t-on avec un burin ?', ['la pierre', 'l’eau', 'la pâte à sel', 'le papier'], 0, 'On taille la pierre, ou le bois, en retirant de la matière.'],
            ['Qui a sculpté « Le Penseur » ?', ['Auguste Rodin', 'Claude Monet', 'Vincent van Gogh', 'Pablo Picasso'], 0, 'Le Penseur est une sculpture d’Auguste Rodin.'],
            ['Une sculpture a du volume.', ['Vrai', 'Faux'], 0, 'Oui ! On peut en faire le tour.'],
            ['Une sculpture se regarde seulement de face.', ['Vrai', 'Faux'], 1, 'Non ! On la regarde sous tous les angles.'],
            ['Quelle forme ressemble à une balle ?\n% solide cube ; cylindre ; boule ; pyramide', ['C', 'A', 'B', 'D'], 0, 'La boule est ronde, comme une balle : c’est le C.'],
            ['Malo colle des morceaux de métal pour faire un robot. Il…', ['assemble', 'modèle', 'taille', 'peint'], 0, 'Il assemble des morceaux.'],
            ['Yanis enlève de la matière à un bloc de bois. Il…', ['taille', 'modèle', 'assemble', 'imprime'], 0, 'Enlever de la matière, c’est tailler.'],
            ['La statue de la Liberté, à New York, est un cadeau de la France.', ['Vrai', 'Faux'], 0, 'Oui ! La France l’a offerte en 1886.'],
            ['Pour modeler, on enlève de la matière avec un burin.', ['Vrai', 'Faux'], 1, 'Non ! Modeler, c’est pétrir ; tailler, c’est enlever.'],
            ['Lina veut tourner autour de son œuvre. Elle fait…', ['une sculpture', 'un tableau', 'une photo', 'un croquis'], 0, 'Une œuvre dont on fait le tour est une sculpture.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Couleurs chaudes, couleurs froides',
          axe: 'Regarder',
          fiche: {
            accroche: 'Une couleur peut donner chaud ou froid.',
            retenir: ['Chaudes : rouge, orange, jaune. Froides : bleu, vert, violet.', 'Elles créent une ambiance : joyeuse, calme, triste.', 'Deux couleurs opposées se font ressortir.'],
            image: 'a split painting palette with warm orange tones on one side and cool blue tones on the other',
          },
          lecon: {
            titre: 'Des couleurs qui parlent à la peau',
            cours: `Dans la chambre de Noé, un poster montre un coucher de soleil rouge et orange. À côté, un autre montre un glacier tout bleu. Sans toucher les images, Noé « sent » chaud d’un côté, froid de l’autre. Ce sont les couleurs qui font cet effet !

## Les deux familles
Les couleurs **chaudes** rappellent le feu et le soleil.

% file rouge orange jaune

Les couleurs **froides** rappellent la glace, l’eau et la forêt.

% file vert bleu violet

## Des ambiances
Les chaudes rendent une scène joyeuse, vive, parfois agressive. Les froides la rendent calme, lointaine ou triste. Au début du XXe siècle, Pablo Picasso a peint beaucoup de tableaux presque tout en bleu : c’est sa « période bleue ».

## Des opposées qui se renforcent
Une petite tache orange dans un grand ciel bleu attire l’œil. Un contraste fait ressortir chaque couleur.

## À essayer chez toi
Dessine la même maison deux fois : une fois en couleurs chaudes, une fois en froides. Compare l’ambiance.

!> Le blanc et le noir ne sont ni chauds ni froids : ils ne comptent pas dans les deux familles.

> Chaud ou froid : la couleur choisie change ce qu’on ressent.`,
          },
          questions: [
            ['Laquelle de ces couleurs est une couleur chaude ?', ['l’orange', 'le bleu', 'le vert', 'le violet'], 0, 'Rouge, orange et jaune sont chaudes.'],
            ['Laquelle de ces couleurs est une couleur froide ?', ['le bleu', 'le rouge', 'l’orange', 'le jaune'], 0, 'Bleu, vert et violet sont froids.'],
            ['Quelle famille de couleurs rappelle le feu et le soleil ?', ['les couleurs chaudes', 'les couleurs froides', 'les couleurs ternes', 'les couleurs pâles'], 0, 'Le feu et le soleil rappellent les couleurs chaudes.'],
            ['Un glacier est le plus souvent peint avec des couleurs…', ['froides', 'chaudes', 'orange', 'rouges'], 0, 'La glace rappelle les bleus : des couleurs froides.'],
            ['Le jaune est une couleur chaude.', ['Vrai', 'Faux'], 0, 'Oui ! Comme le soleil, le jaune est chaud.'],
            ['Le vert est une couleur chaude.', ['Vrai', 'Faux'], 1, 'Non ! Le vert fait partie des couleurs froides.'],
            ['Quelle ambiance donnent ces trois couleurs ?\n% file vert bleu violet', ['calme et fraîche', 'chaude et vive', 'brûlante et gaie', 'ensoleillée'], 0, 'Vert, bleu et violet sont froids : l’ambiance est calme.'],
            ['Un artiste veut une scène calme et lointaine. Il choisit surtout…', ['des couleurs froides', 'des couleurs chaudes', 'du rouge vif', 'de l’orange vif'], 0, 'Les couleurs froides donnent une ambiance calme.'],
            ['Quel peintre a fait une « période bleue », vers 1901 ?', ['Pablo Picasso', 'Claude Monet', 'Léonard de Vinci', 'Auguste Rodin'], 0, 'Picasso a peint ses tableaux bleus au début du XXe siècle.'],
            ['Une petite tache orange dans un grand ciel bleu attire l’œil.', ['Vrai', 'Faux'], 0, 'Oui ! Les couleurs opposées se renforcent.'],
            ['Le noir est une couleur chaude, comme le rouge.', ['Vrai', 'Faux'], 1, 'Non ! Le noir n’est classé ni chaud ni froid.'],
            ['Pour un tableau de plage en plein été, quelle palette est la plus juste ?', ['jaune, orange, rouge', 'bleu, violet, gris', 'noir, bleu, violet', 'vert foncé, gris'], 0, 'Le soleil d’été se peint avec des couleurs chaudes.'],
          ],
        },

        {
          titre: 'Les grands peintres',
          axe: 'Regarder',
          fiche: {
            accroche: 'Cinq peintres qu’on reconnaît entre mille.',
            retenir: ['Léonard de Vinci a peint « La Joconde », au Louvre.', 'Van Gogh peignait des tournesols et des ciels tourbillonnants.', 'Picasso a inventé de nouvelles façons de montrer le monde.'],
            image: 'a framed painting of sunflowers in a vase hanging on a museum wall',
          },
          lecon: {
            titre: 'Des artistes, des époques, des styles',
            cours: `Lors d’une sortie au musée, Awa s’arrête devant un tableau : un vase de tournesols jaunes, peints avec de grosses touches. « C’est du Van Gogh ! » lui dit sa maîtresse. Chaque grand peintre a une façon bien à lui de peindre.

## Quelques noms
| Peintre | Œuvre célèbre |
| Léonard de Vinci | La Joconde |
| Claude Monet | Les Nymphéas |
| Vincent van Gogh | Les Tournesols |
| Pablo Picasso | Guernica |

« La Joconde » est exposée au musée du Louvre, à Paris. Léonard de Vinci était italien. Van Gogh venait des Pays-Bas, Monet de France et Picasso d’Espagne.

## Quand vivaient-ils ?
% frise 1519 = Mort de Léonard de Vinci ; 1890 = Mort de Vincent van Gogh ; 1926 = Mort de Claude Monet ; 1973 = Mort de Pablo Picasso

## Comment les reconnaître ?
Léonard peint des visages doux, très fins. Van Gogh pose des touches épaisses et colorées. Monet peint la lumière, avec des taches de couleur. Picasso découpe et recompose les visages.

## À essayer chez toi
Choisis une reproduction de tableau dans un livre. Recopie une toute petite partie avec tes crayons.

!> Une œuvre n’est pas toujours signée en grand : on reconnaît souvent le peintre à sa façon de peindre.

> Un grand peintre, c’est un style et des œuvres qu’on reconnaît.`,
          },
          questions: [
            ['Quel peintre a fait « La Joconde » ?', ['Léonard de Vinci', 'Claude Monet', 'Pablo Picasso', 'Vincent van Gogh'], 0, 'La Joconde est de Léonard de Vinci.'],
            ['Dans quel musée de Paris voit-on « La Joconde » ?', ['au Louvre', 'à Orsay', 'au Grand Palais', 'à Beaubourg'], 0, 'La Joconde est exposée au Louvre.'],
            ['Quel peintre a peint « Les Tournesols » ?', ['Vincent van Gogh', 'Pablo Picasso', 'Léonard de Vinci', 'Claude Monet'], 0, 'Les Tournesols sont de Vincent van Gogh.'],
            ['Quel peintre a fait la série des « Nymphéas » ?', ['Claude Monet', 'Pablo Picasso', 'Léonard de Vinci', 'Vincent van Gogh'], 0, 'Les Nymphéas, ce sont les fleurs d’un bassin peintes par Monet.'],
            ['Léonard de Vinci était italien.', ['Vrai', 'Faux'], 0, 'Oui ! Il est né près de Vinci, en Italie.'],
            ['Pablo Picasso est mort avant Claude Monet.', ['Vrai', 'Faux'], 1, 'Non ! Monet est mort en 1926, Picasso en 1973.'],
            ['Quel peintre est mort le plus tôt ?\n% frise 1519 = Mort de Léonard de Vinci ; 1890 = Mort de Vincent van Gogh ; 1926 = Mort de Claude Monet ; 1973 = Mort de Pablo Picasso', ['Léonard de Vinci', 'Vincent van Gogh', 'Claude Monet', 'Pablo Picasso'], 0, 'Léonard de Vinci est mort en 1519, bien avant les autres.'],
            ['Zoé voit un tableau de grosses touches de couleur épaisses et jaunes. Il peut être de…', ['Van Gogh', 'Léonard de Vinci', 'Rodin', 'Lumière'], 0, 'Les touches épaisses sont la marque de Van Gogh.'],
            ['Quel peintre est connu pour avoir découpé et recomposé les visages ?', ['Pablo Picasso', 'Claude Monet', 'Léonard de Vinci', 'Vincent van Gogh'], 0, 'Picasso a inventé le cubisme, avec des visages recomposés.'],
            ['Van Gogh venait des Pays-Bas.', ['Vrai', 'Faux'], 0, 'Oui ! Vincent van Gogh est néerlandais.'],
            ['« Guernica » est un tableau de Léonard de Vinci.', ['Vrai', 'Faux'], 1, 'Non ! « Guernica » est de Picasso, peint en 1937.'],
            ['Un élève dit : « Monet peint la lumière avec des taches de couleur. » Il a…', ['raison', 'tort : c’est Van Gogh', 'tort : c’est Léonard', 'tort : c’est Picasso'], 0, 'Monet cherche à peindre la lumière avec des touches de couleur.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'De Monet à Picasso',
          axe: 'Regarder',
          fiche: {
            accroche: 'Quand la peinture a cessé de copier le réel.',
            retenir: ['Monet : l’impressionnisme, la lumière en un instant.', 'Van Gogh : la couleur pour dire ce qu’on ressent.', 'Picasso : le cubisme, plusieurs points de vue à la fois.'],
            image: 'a paint palette with blobs of pastel colors and a thick brush leaning on a canvas',
          },
          lecon: {
            titre: 'Un siècle qui bouscule la peinture',
            cours: `Avant la photographie, les peintres copiaient le réel avec le plus de précision possible. Puis, à la fin du XIXe siècle, quelques artistes ont voulu faire autre chose. Zoé, devant un tableau de Monet, hésite : « C’est flou ! » Justement : c’est fait exprès.

% frise 1872 = Monet : Impression, soleil levant ; 1889 = Van Gogh : La Nuit étoilée ; 1907 = Picasso : Les Demoiselles d’Avignon ; 1937 = Picasso : Guernica

## L’impressionnisme
En 1872, Claude Monet peint le port du Havre au lever du jour. Ce tableau a donné son nom au mouvement : l’**impressionnisme**. Les peintres travaillent vite, dehors, avec des touches de couleur visibles, pour garder l’**impression** d’un instant.

## Van Gogh
Vincent van Gogh pose de la peinture épaisse. Dans « La Nuit étoilée », les étoiles tourbillonnent : il peint ce qu’il ressent plus que ce qu’il voit.

## Le cubisme
Au début du XXe siècle, Pablo Picasso et Georges Braque inventent le **cubisme** : un visage est montré de face et de profil en même temps, avec des formes géométriques.

## À essayer chez toi
Dessine un objet de ta table de trois façons : très précis, flou comme Monet, découpé en formes comme Picasso.

!> Un tableau flou ou déformé n’est pas raté : c’est un choix de l’artiste.

> De Monet à Picasso, les peintres cherchent à montrer autre chose que la copie exacte.`,
          },
          questions: [
            ['Quel peintre a donné son nom à l’impressionnisme, avec un tableau de 1872 ?', ['Claude Monet', 'Pablo Picasso', 'Vincent van Gogh', 'Georges Braque'], 0, 'Impression, soleil levant, de Monet, a donné son nom au mouvement.'],
            ['Que cherchent à garder les impressionnistes dans leurs tableaux ?', ['l’impression d’un instant', 'des détails très précis', 'des formes géométriques', 'un portrait ressemblant'], 0, 'Ils veulent garder l’impression d’un instant, avec la lumière.'],
            ['Comment s’appelle le mouvement de Picasso et de Braque ?', ['le cubisme', 'l’impressionnisme', 'le réalisme', 'le baroque'], 0, 'Picasso et Braque ont inventé le cubisme.'],
            ['Qui a peint « La Nuit étoilée » ?', ['Vincent van Gogh', 'Claude Monet', 'Pablo Picasso', 'Georges Braque'], 0, 'La Nuit étoilée est de Van Gogh, peinte en 1889.'],
            ['Les impressionnistes peignaient souvent dehors.', ['Vrai', 'Faux'], 0, 'Oui ! Ils peignaient la lumière sur le motif.'],
            ['Monet cherche à peindre le réel avec le plus de détails possible.', ['Vrai', 'Faux'], 1, 'Non ! Il garde l’impression d’un instant, avec des touches visibles.'],
            ['Quel événement est le plus ancien ?\n% frise 1872 = Monet : Impression, soleil levant ; 1889 = Van Gogh : La Nuit étoilée ; 1907 = Picasso : Les Demoiselles d’Avignon ; 1937 = Picasso : Guernica', ['le tableau de Monet', 'La Nuit étoilée', 'Les Demoiselles d’Avignon', 'Guernica'], 0, 'Monet a peint son tableau en 1872 : c’est le plus ancien.'],
            ['Dans un tableau cubiste, un visage montré à la fois de face et de profil montre…', ['plusieurs points de vue', 'une photo exacte', 'un seul instant', 'un paysage'], 0, 'Le cubisme montre plusieurs points de vue en même temps.'],
            ['Zoé trouve le tableau de Monet « flou ». Quelle explication est juste ?', ['c’est un choix de l’artiste', 'c’est une erreur', 'c’est un tableau inachevé', 'c’est une copie ratée'], 0, 'Les touches visibles sont voulues : elles font vibrer la lumière.'],
            ['Van Gogh peint ce qu’il ressent autant que ce qu’il voit.', ['Vrai', 'Faux'], 0, 'Oui ! Ses étoiles tourbillonnent comme ses émotions.'],
            ['« Guernica » a été peint avant « Impression, soleil levant ».', ['Vrai', 'Faux'], 1, 'Non ! Guernica date de 1937 ; Impression, de 1872.'],
            ['Quelle œuvre est un tableau cubiste de Picasso ?', ['Les Demoiselles d’Avignon', 'Les Nymphéas de Monet', 'Les Tournesols de Van Gogh', 'La Nuit étoilée de Van Gogh'], 0, 'Les Demoiselles d’Avignon, de 1907, annoncent le cubisme.'],
          ],
        },

        {
          titre: 'La photo, l’affiche et le cinéma',
          axe: 'Regarder',
          fiche: {
            accroche: 'Quand l’image se fige, s’imprime et se met à bouger.',
            retenir: ['La photographie naît au XIXe siècle, avec Niépce et Daguerre.', 'Les frères Lumière projettent leur premier film en 1895.', 'Une affiche mêle image, texte et couleurs pour attirer l’œil.'],
            image: 'an old black camera on a tripod next to a roll of film',
          },
          lecon: {
            titre: 'Des images pour montrer, informer, rêver',
            cours: `Un samedi, Tom regarde un film avec sa famille. Sur la porte du cinéma, une affiche annonce la séance. Dans sa poche, son téléphone prend des photos. Photo, affiche, cinéma : trois façons de faire des images, toutes autour de nous.

% frise 1826 = Niépce : première photographie conservée ; 1839 = Daguerre présente le daguerréotype ; 1895 = Les frères Lumière : première séance de cinéma ; 1927 = Le premier film parlant

## La photographie
Le Français Nicéphore Niépce réalise la plus ancienne photographie conservée. Louis Daguerre invente ensuite un procédé qui la rend pratique. Une photo capture un instant : elle peut témoigner, informer ou raconter.

## Le cinéma
Le 28 décembre 1895, à Paris, Auguste et Louis Lumière projettent des films devant un public payant. Les premiers films sont muets et en noir et blanc. Dès 1927, les films deviennent parlants.

## L’affiche
Une **affiche** est faite pour être vue vite et de loin. Elle mêle une **image** forte, un **texte** court et des **couleurs** voyantes. Elle sert à annoncer un film, un spectacle ou à informer.

## À essayer chez toi
Fabrique l’affiche d’un film imaginaire : un titre court, une grande image, deux couleurs.

!> Une affiche n’est pas un tableau : elle doit se lire en quelques secondes.

> Photo, affiche, cinéma : l’image sert à montrer, à informer et à faire rêver.`,
          },
          questions: [
            ['Qui a réalisé la plus ancienne photographie conservée ?', ['Nicéphore Niépce', 'Louis Lumière', 'Claude Monet', 'Pablo Picasso'], 0, 'Niépce, vers 1826.'],
            ['Que projettent les frères Lumière en 1895 ?', ['des films', 'des tableaux', 'des affiches', 'des statues'], 0, 'Ils organisent la première séance publique de cinéma.'],
            ['Dans quelle ville a eu lieu la première séance de cinéma ?', ['à Paris', 'à Londres', 'à New York', 'à Rome'], 0, 'La séance des frères Lumière a eu lieu à Paris.'],
            ['À quoi sert d’abord une affiche ?', ['attirer l’œil et informer vite', 'raconter toute une histoire', 'décorer un salon', 'remplacer un livre'], 0, 'Une affiche annonce et attire l’œil en quelques secondes.'],
            ['Les premiers films étaient muets.', ['Vrai', 'Faux'], 0, 'Oui ! Le cinéma parlant arrive vers 1927.'],
            ['Les frères Lumière ont inventé le téléphone.', ['Vrai', 'Faux'], 1, 'Non ! Ils ont inventé le cinéma, pas le téléphone.'],
            ['Quel événement vient en premier ?\n% frise 1826 = Niépce : première photographie conservée ; 1839 = Daguerre présente le daguerréotype ; 1895 = Les frères Lumière : première séance de cinéma ; 1927 = Le premier film parlant', ['la photographie de Niépce', 'le cinéma des Lumière', 'le film parlant', 'le daguerréotype'], 0, 'La photo de Niépce date de 1826, avant les autres.'],
            ['Que doit contenir une bonne affiche ?', ['une image forte et un texte court', 'beaucoup de texte en petit', 'seulement du blanc', 'un long récit'], 0, 'Une affiche se lit vite : une grande image, quelques mots.'],
            ['Pourquoi l’affiche d’un film utilise-t-elle des couleurs voyantes ?', ['pour être vue de loin', 'pour économiser l’encre', 'pour cacher le titre', 'pour imiter une photo'], 0, 'Les couleurs vives attirent l’œil de loin.'],
            ['Une photographie fixe un instant précis.', ['Vrai', 'Faux'], 0, 'Oui ! La photo capture un instant, alors que le film le fait durer.'],
            ['Un film est une suite de photos qu’on montre très lentement.', ['Vrai', 'Faux'], 1, 'Non ! On montre les images très vite, pour donner l’impression du mouvement.'],
            ['Tom veut créer l’affiche d’un spectacle. Quelle est la meilleure idée ?', ['un grand dessin et un titre court', 'dix lignes de texte fin', 'une photo sans titre', 'plusieurs petits dessins'], 0, 'Une grande image et un titre court se lisent d’un coup d’œil.'],
          ],
        },
      ],
    },
  ],
}
