// Sciences — CE1, les 8 chapitres (08/12/2026).
// Programme : BO n° 24 du 11/06/2026 (cycle 2), CE1. Marcel lit tout, sauf les réponses des
// questions à image : elles se donnent par leur lettre (A, B, C, D).
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/sciences-ce1.mjs

export default {
  slug: 'sciences-technologie',
  nom: 'Sciences et technologie',

  titreMigration: 'SCIENCES CE1',

  motif: 'Le primaire, CE1 : l’eau, l’électricité, les animaux, le corps, les matières.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'L’eau, la glace et la vapeur',
          axe: 'La matière',
          fiche: {
            accroche: 'L’eau change de forme avec la chaleur.',
            retenir: ['L’eau existe en trois états : solide, liquide, gaz.', 'La glace est de l’eau solide.', 'La vapeur d’eau est un gaz : on ne la voit pas.'],
            image: 'an ice cube, a water drop and a steaming pot side by side',
          },
          lecon: {
            titre: 'Les trois visages de l’eau',
            cours: `Après la pluie, il y a une flaque. Le soleil revient. Le soir, la flaque a disparu ! Où est partie l’eau ?

## Les trois états
La **glace** est dure : c’est de l’eau **solide**. L’eau du verre coule : elle est **liquide**. La **vapeur** est dans l’air : c’est un **gaz**.

% image glacon ; goutte

## L’eau se transforme
Quand il fait chaud, la glace **fond**. L’eau, elle, **s’évapore** : elle part dans l’air. C’est ce qui est arrivé à la flaque.

~ la glace → l’eau → la vapeur

!> La vapeur d’eau est invisible. Le nuage au-dessus de la casserole, ce sont des gouttelettes.

> L’eau peut être solide, liquide ou gaz.`,
          },
          questions: [
            ['La glace, c’est de l’eau…', ['solide', 'liquide', 'en gaz', 'salée'], 0, 'La glace est dure : c’est de l’eau solide.'],
            ['L’eau du robinet est…', ['liquide', 'solide', 'un gaz', 'gelée'], 0, 'Elle coule : elle est liquide.'],
            ['La vapeur d’eau est un gaz.', ['Vrai', 'Faux'], 0, 'Oui ! Elle se mélange à l’air.'],
            ['Montre l’eau solide.\n% image goutte ; feu ; glacon ; lait', ['C', 'A', 'B', 'D'], 0, 'Le glaçon est de l’eau gelée : elle est solide.'],
            ['Quand il fait chaud, la glace…', ['fond', 'gèle', 'durcit', 'pousse'], 0, 'La chaleur fait fondre la glace.'],
            ['On voit très bien la vapeur d’eau.', ['Vrai', 'Faux'], 1, 'Non, la vapeur d’eau est invisible.'],
            ['Le linge mouillé sèche au soleil. L’eau…', ['s’évapore', 'gèle', 'fond', 'tombe'], 0, 'L’eau devient de la vapeur et part dans l’air.'],
            ['Tu oublies un verre d’eau au congélateur. Tu trouves…', ['de la glace', 'de la vapeur', 'du lait', 'rien du tout'], 0, 'Il fait très froid : l’eau gèle.'],
            ['Où le linge sèche-t-il le plus vite ?', ['au soleil et au vent', 'dans la cave froide', 'au frigo', 'sous la pluie'], 0, 'La chaleur et le vent aident l’eau à s’évaporer.'],
            ['La neige est de l’eau solide.', ['Vrai', 'Faux'], 0, 'Oui ! La neige est faite de petits cristaux de glace.'],
            ['Une flaque gèle la nuit. Au matin, le soleil chauffe. Elle…', ['fond', 'gèle encore', 'devient du sable', 'durcit'], 0, 'La glace fond : la flaque redevient liquide.'],
            ['Une flaque disparaît sans couler. Où est l’eau ?', ['dans l’air', 'dans le frigo', 'dans le soleil', 'dans les murs'], 0, 'Elle s’est évaporée : elle est dans l’air.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le circuit électrique',
          axe: 'La matière',
          fiche: {
            accroche: 'Une pile, des fils : la lampe s’allume !',
            retenir: ['Pour briller, la lampe doit être reliée à la pile.', 'Le circuit doit être fermé, comme une boucle.', 'Les prises de la maison sont dangereuses.'],
            image: 'a battery, two wires and a glowing light bulb in a loop',
          },
          lecon: {
            titre: 'Allume la lampe !',
            cours: `La lampe de poche ne marche plus. Noé change la pile. Clic ! Elle brille. La **pile** donne l’électricité.

## Le circuit fermé
L’électricité part de la pile. Elle passe dans la lampe. Puis elle revient à la pile. Le chemin est une **boucle fermée** : la lampe brille.

% circuit fermé

## Le circuit ouvert
L’**interrupteur** ouvre le chemin. L’électricité ne passe plus : la lampe s’éteint.

% circuit ouvert

!> Ne touche jamais une prise ni un fil abîmé : c’est très dangereux.

> La lampe brille si le circuit est fermé.`,
          },
          questions: [
            ['Qu’est-ce qui donne l’électricité à la lampe de poche ?', ['la pile', 'le verre', 'le bouton', 'la main'], 0, 'La pile donne l’électricité.'],
            ['Le circuit est ouvert. La lampe…', ['est éteinte', 'brille', 'clignote', 'chauffe'], 0, 'Le chemin est coupé : la lampe s’éteint.'],
            ['On peut jouer avec une prise.', ['Vrai', 'Faux'], 1, 'Non, jamais ! C’est très dangereux.'],
            ['À quoi sert l’interrupteur ?', ['à allumer et éteindre', 'à faire du bruit', 'à couper les fils', 'à changer la pile'], 0, 'Il ferme ou il ouvre le circuit.'],
            ['Cette lampe brille. Le circuit est…\n% circuit fermé', ['fermé', 'ouvert', 'cassé', 'vide'], 0, 'La boucle est complète : le circuit est fermé.'],
            ['Sans pile, la lampe de poche brille.', ['Vrai', 'Faux'], 1, 'Non, sans pile, il n’y a pas d’électricité.'],
            ['Pourquoi cette lampe est-elle éteinte ?\n% circuit ouvert', ['le chemin est coupé', 'il fait jour', 'la lampe dort', 'il fait froid'], 0, 'L’interrupteur est ouvert : l’électricité ne passe pas.'],
            ['Lequel marche avec une pile ?', ['la télécommande', 'le livre', 'la gomme', 'la cuillère'], 0, 'La télécommande a des piles dedans.'],
            ['Un fil est coupé. La lampe s’allume.', ['Vrai', 'Faux'], 1, 'Non, la boucle n’est plus complète.'],
            ['Tes mains sont mouillées. Tu touches l’interrupteur ?', ['non, jamais', 'oui, vite', 'oui, un peu', 'oui, avec un doigt'], 0, 'L’eau et l’électricité ensemble, c’est dangereux.'],
            ['L’électricité part de la pile. Où revient-elle ?', ['à la pile', 'au plafond', 'dans l’eau', 'nulle part'], 0, 'Elle fait une boucle : de la pile à la pile.'],
            ['Dans un circuit fermé, l’électricité circule.', ['Vrai', 'Faux'], 0, 'Oui ! C’est pour ça que la lampe brille.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ce que mangent les animaux',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Herbe, viande, ou les deux ?',
            retenir: ['Le végétarien mange des plantes.', 'Le carnivore mange d’autres animaux.', 'L’omnivore mange de tout.'],
            image: 'a rabbit with a carrot and a fox side by side',
          },
          lecon: {
            titre: 'À table, les animaux !',
            cours: `Au zoo, le lion reçoit de la viande. La girafe préfère les feuilles. Et toi ? Tu manges de tout !

## Trois familles
- Le **végétarien** mange des plantes : la vache, le lapin.
- Le **carnivore** mange des animaux : le lion, le requin.
- L’**omnivore** mange de tout : le cochon, l’ours, l’être humain.

## Qui mange qui ?
L’herbe est mangée par le lapin. Le lapin est mangé par le renard.

% chaine herbe → lapin → renard

## Regarde les dents
Le lion a des dents pointues pour la viande. La vache a des dents plates pour l’herbe.

!> La flèche veut dire « est mangé par ».

> Végétarien : plantes. Carnivore : animaux. Omnivore : les deux.`,
          },
          questions: [
            ['Que mange la vache ?', ['de l’herbe', 'de la viande', 'du poisson', 'des œufs'], 0, 'La vache est végétarienne : elle mange de l’herbe.'],
            ['Le lion mange d’autres animaux. Il est…', ['carnivore', 'végétarien', 'omnivore', 'fragile'], 0, 'Un carnivore mange des animaux.'],
            ['Le lapin mange de la viande.', ['Vrai', 'Faux'], 1, 'Non, le lapin mange des plantes.'],
            ['Montre un végétarien.\n% image chaton ; vache ; chien ; cochon', ['B', 'A', 'C', 'D'], 0, 'La vache ne mange que des plantes.'],
            ['Un animal qui mange de tout est…', ['omnivore', 'carnivore', 'végétarien', 'un oiseau'], 0, 'Omnivore : il mange des plantes et des animaux.'],
            ['L’être humain peut manger de tout.', ['Vrai', 'Faux'], 0, 'Oui ! Il est omnivore.'],
            ['Que mange le renard ici ?\n% chaine herbe → lapin → renard', ['le lapin', 'l’herbe', 'rien', 'la pomme'], 0, 'La flèche : le lapin est mangé par le renard.'],
            ['Des dents très pointues servent à…', ['couper la viande', 'écraser l’herbe', 'boire l’eau', 'sentir'], 0, 'Les dents pointues déchirent la viande.'],
            ['Un chat mange des souris. Il est…', ['carnivore', 'végétarien', 'omnivore', 'un poisson'], 0, 'Il mange un animal : il est carnivore.'],
            ['S’il n’y a plus d’herbe, le lapin a faim.', ['Vrai', 'Faux'], 0, 'Oui ! Le lapin mange de l’herbe : il en a besoin.'],
            ['L’ours mange du miel, des fruits et du poisson. Il est…', ['omnivore', 'carnivore', 'végétarien', 'un insecte'], 0, 'Il mange de tout : il est omnivore.'],
            ['Dans « herbe, lapin, renard », le lapin est mangé par…', ['le renard', 'l’herbe', 'la vache', 'le chat'], 0, 'Le renard mange le lapin.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les sens des animaux',
          axe: 'Le vivant',
          fiche: {
            accroche: 'L’aigle voit loin, le chien sent tout.',
            retenir: ['Les animaux ont des sens pour vivre.', 'Le chien a un odorat incroyable.', 'La chauve-souris se guide avec ses oreilles.'],
            image: 'a dog with a big nose sniffing a flower',
          },
          lecon: {
            titre: 'Des super-pouvoirs',
            cours: `Dans la nuit noire, la chauve-souris vole sans se cogner. Comment fait-elle ? Elle a un **super-pouvoir** !

## À quoi servent les sens ?
Les animaux voient, entendent, sentent. Ils trouvent à manger. Ils fuient le danger.

## Les champions
| Animal | Son sens fort |
| le chien | l’odorat |
| l’aigle | la vue |
| la chauve-souris | l’ouïe |
| le chat, la nuit | la vue et les moustaches |

% image chien ; chaton ; abeille

## Pour voir dans le noir
Les yeux du chat s’ouvrent grand la nuit. Ils laissent entrer plus de lumière.

!> La chauve-souris n’est pas aveugle. Elle se guide surtout avec ses oreilles.

> Chaque animal a des sens adaptés à sa vie.`,
          },
          questions: [
            ['Quel sens est très fort chez le chien ?', ['l’odorat', 'le goût', 'la vue', 'le toucher'], 0, 'Le chien sent des odeurs que nous ne sentons pas.'],
            ['L’aigle voit très loin.', ['Vrai', 'Faux'], 0, 'Oui ! Il repère une souris de très haut.'],
            ['Avec quoi entend-on ?', ['les oreilles', 'les yeux', 'le nez', 'la langue'], 0, 'L’ouïe, c’est entendre avec les oreilles.'],
            ['Pourquoi le lapin écoute-t-il toujours ?', ['pour fuir le danger', 'pour chanter', 'pour dormir', 'pour avoir chaud'], 0, 'S’il entend un renard, il peut s’enfuir.'],
            ['La chauve-souris vit dans la nuit. Elle se guide avec…', ['ses oreilles', 'ses pieds', 'sa queue', 'sa bouche'], 0, 'Elle écoute le retour de ses petits cris.'],
            ['Le chien de police aide à retrouver une personne perdue.', ['Vrai', 'Faux'], 0, 'Oui ! Il suit son odeur.'],
            ['La nuit, comment sont les yeux du chat ?', ['grands ouverts', 'fermés', 'tout petits', 'rouges'], 0, 'Ses pupilles s’ouvrent : il voit mieux.'],
            ['La chauve-souris est complètement aveugle.', ['Vrai', 'Faux'], 1, 'Non, elle voit, mais elle se sert surtout de ses oreilles.'],
            ['À quoi servent les moustaches du chat ?', ['à toucher', 'à goûter', 'à manger', 'à entendre'], 0, 'Elles touchent les choses proches, même dans le noir.'],
            ['Un oiseau repère un ver de loin. Quel sens ?', ['la vue', 'le goût', 'le toucher', 'l’ouïe'], 0, 'Il voit le ver : c’est la vue.'],
            ['L’abeille cherche des fleurs grâce à…', ['la vue et l’odorat', 'l’ouïe', 'le goût seul', 'la peau'], 0, 'Elle voit les couleurs et sent le parfum.'],
            ['Tous les animaux entendent de la même façon.', ['Vrai', 'Faux'], 1, 'Non, la chauve-souris entend des sons que nous n’entendons pas.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Protéger la nature',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Chaque petit geste compte.',
            retenir: ['Je jette mes déchets à la poubelle.', 'Je trie : papier, verre, plastique.', 'Je ne gaspille ni l’eau ni la lumière.'],
            image: 'a little green plant held by two hands, seen from above',
          },
          lecon: {
            titre: 'Gardiens de la nature',
            cours: `Dans la forêt, Zoé trouve une bouteille en plastique. Un hérisson pourrait s’y coincer. Elle la ramasse.

## Pourquoi protéger ?
Les arbres abritent les oiseaux. Les abeilles aident les fleurs à faire des fruits. Si l’un disparaît, les autres souffrent.

% image arbre ; abeille ; papillon

## Trier
| Je jette | Dans |
| le papier, le carton | le bac à recycler |
| la bouteille en verre | le bac à verre |
| les épluchures | le compost |

## Économiser
Je ferme le robinet. J’éteins la lumière en sortant.

!> On n’arrache pas les fleurs sauvages. On les regarde.

> Trier, économiser, respecter : je protège la nature.`,
          },
          questions: [
            ['Où jettes-tu un papier en forêt ?', ['dans une poubelle', 'par terre', 'dans la rivière', 'sous un arbre'], 0, 'On garde son papier jusqu’à la poubelle.'],
            ['Que fais-tu en quittant une pièce ?', ['j’éteins la lumière', 'j’allume tout', 'j’ouvre l’eau', 'je cours'], 0, 'Éteindre économise l’électricité.'],
            ['Les abeilles aident à faire des fruits.', ['Vrai', 'Faux'], 0, 'Oui ! Elles portent le pollen de fleur en fleur.'],
            ['On laisse couler l’eau en se brossant les dents.', ['Vrai', 'Faux'], 1, 'Non, on ferme le robinet : l’eau est précieuse.'],
            ['Où met-on une bouteille en verre vide ?', ['dans le bac à verre', 'dans le compost', 'dans la rivière', 'dans le bac à papier'], 0, 'Le verre se recycle : il redevient une bouteille.'],
            ['Que deviennent les épluchures au compost ?', ['de la bonne terre', 'du verre', 'du plastique', 'de la viande'], 0, 'Elles pourrissent et nourrissent la terre.'],
            ['Une bouteille en plastique dans la mer, c’est dangereux pour…', ['les animaux', 'les nuages', 'le soleil', 'le sable'], 0, 'Les animaux peuvent l’avaler et mourir.'],
            ['Malo veut cueillir toutes les fleurs du pré. Que dis-tu ?', ['laisse-les pousser', 'prends-les toutes', 'écrase-les', 'cache-les'], 0, 'Les abeilles ont besoin des fleurs.'],
            ['Recycler, c’est fabriquer quelque chose de neuf avec du vieux.', ['Vrai', 'Faux'], 0, 'Oui ! Un vieux papier peut devenir un cahier.'],
            ['Quel geste économise l’eau ?', ['prendre une douche courte', 'un bain plein', 'laver le trottoir', 'laisser couler'], 0, 'Une douche courte use moins d’eau qu’un bain.'],
            ['Un oiseau fait son nid. Que fais-tu ?', ['je le laisse tranquille', 'je secoue l’arbre', 'je prends les œufs', 'je crie'], 0, 'On regarde de loin, sans déranger.'],
            ['Couper tous les arbres aide les oiseaux.', ['Vrai', 'Faux'], 1, 'Non, les arbres sont leur maison.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Bien manger',
          axe: 'Le corps',
          fiche: {
            accroche: 'Un peu de tout, beaucoup de fruits.',
            retenir: ['Cinq fruits et légumes par jour.', 'De l’eau quand j’ai soif.', 'Peu de bonbons, de gâteaux, de frites.'],
            image: 'a plate with fruits, vegetables, bread and a glass of water',
          },
          lecon: {
            titre: 'Mon assiette équilibrée',
            cours: `À la cantine, Awa a des carottes, du poulet, du riz, une pomme. Son assiette a plein de couleurs !

## Les familles d’aliments
| Famille | Exemples |
| fruits et légumes | pomme, carotte |
| féculents | pain, riz, pâtes |
| viande, poisson, œufs | poulet, thon |
| produits laitiers | lait, yaourt |
| produits sucrés | bonbon, gâteau |

% image pomme ; carotte ; pain ; lait

## Combien ?
Cinq **fruits et légumes** chaque jour. Le sucré, **rarement**. De l’**eau** quand on a soif.

## Pourquoi ?
Les aliments donnent de la **force** et font **grandir**.

!> Une assiette de frites et de bonbons n’est pas équilibrée.

> Je mange de tout, beaucoup de fruits et légumes, et je bois de l’eau.`,
          },
          questions: [
            ['Combien de fruits et légumes par jour ?', ['5', '1', '2', '20'], 0, 'Cinq par jour : c’est le conseil des médecins.'],
            ['La pomme est…', ['un fruit', 'un féculent', 'un gâteau', 'une viande'], 0, 'La pomme est un fruit.'],
            ['Que bois-tu quand tu as soif ?', ['de l’eau', 'du soda', 'du sirop', 'de l’huile'], 0, 'L’eau est la meilleure boisson.'],
            ['Montre un légume.\n% image gateau ; pain ; carotte ; bonbon', ['C', 'A', 'B', 'D'], 0, 'La carotte est un légume.'],
            ['On peut manger des bonbons à chaque repas.', ['Vrai', 'Faux'], 1, 'Non, trop de sucre abîme les dents et le corps.'],
            ['Le yaourt est un produit…', ['laitier', 'sucré', 'salé', 'de la mer'], 0, 'Le yaourt est fait avec du lait.'],
            ['Le pain et le riz sont des…', ['féculents', 'légumes', 'fruits', 'boissons'], 0, 'Les féculents donnent de l’énergie.'],
            ['Quel repas est équilibré ?', ['poisson, riz, haricots', 'frites, frites, soda', 'bonbons, gâteau', 'chips, chips, glace'], 0, 'Un peu de poisson, un féculent, des légumes.'],
            ['Manger donne de la force pour courir.', ['Vrai', 'Faux'], 0, 'Oui ! Les aliments nous donnent de l’énergie.'],
            ['Léa ne mange jamais de fruits. Que lui conseilles-tu ?', ['d’essayer une pomme', 'plus de bonbons', 'plus de soda', 'de ne rien manger'], 0, 'Les fruits apportent des vitamines.'],
            ['D’où vient le lait de vache ?', ['de la vache', 'du magasin', 'de la pluie', 'de l’herbe'], 0, 'La vache produit du lait.'],
            ['Le petit déjeuner est important pour bien travailler.', ['Vrai', 'Faux'], 0, 'Oui ! Le corps a besoin d’énergie le matin.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les os et les muscles',
          axe: 'Le corps',
          fiche: {
            accroche: 'Le squelette tient, les muscles bougent.',
            retenir: ['Les os forment le squelette.', 'Les muscles font bouger les os.', 'L’articulation permet de plier.'],
            image: 'a funny cartoon skeleton flexing its arm',
          },
          lecon: {
            titre: 'Comment je bouge',
            cours: `Plie ton bras. Touche-le : il y a du dur et du mou. Le dur, c’est l’**os**. Le mou, c’est le **muscle**.

## Le squelette
Tous les os forment le **squelette**. Sans lui, tu serais mou comme un bonhomme de pâte. Les côtes protègent le cœur. Le crâne protège le cerveau.

## Les articulations
Le **genou**, le **coude**, l’**épaule** : ce sont les articulations. Le corps se plie là.

| Articulation | Elle plie |
| le coude | le bras |
| le genou | la jambe |
| le poignet | la main |

## Les muscles
% planche bras

Ta main a 27 petits os. Les muscles tirent dessus : elle bouge !

!> Un os cassé se répare, mais il faut un plâtre et du temps.

> Les os tiennent le corps, les muscles le font bouger.`,
          },
          questions: [
            ['Comment s’appelle l’ensemble des os ?', ['le squelette', 'le muscle', 'le cœur', 'la peau'], 0, 'Tous les os ensemble forment le squelette.'],
            ['Où se plie le bras ?', ['au coude', 'au genou', 'au cou', 'au pied'], 0, 'Le coude est l’articulation du bras.'],
            ['Où se plie la jambe ?', ['au genou', 'au coude', 'à l’épaule', 'au doigt'], 0, 'Le genou est l’articulation de la jambe.'],
            ['Les muscles font bouger les os.', ['Vrai', 'Faux'], 0, 'Oui ! Ils tirent sur les os.'],
            ['Que protège le crâne ?', ['le cerveau', 'le cœur', 'le pied', 'le ventre'], 0, 'Le crâne est comme un casque pour le cerveau.'],
            ['Les os sont mous.', ['Vrai', 'Faux'], 1, 'Non, les os sont durs. Les muscles sont mous.'],
            ['Que protègent les côtes ?', ['le cœur', 'le genou', 'le crâne', 'la main'], 0, 'Les côtes protègent le cœur et les poumons.'],
            ['Tom s’est cassé le bras. On lui met…', ['un plâtre', 'un chapeau', 'un bonbon', 'un gant'], 0, 'Le plâtre tient l’os pendant qu’il se répare.'],
            ['Sans articulation, on pourrait plier les jambes.', ['Vrai', 'Faux'], 1, 'Non, c’est l’articulation qui permet de plier.'],
            ['Pour avoir des muscles forts, il faut…', ['bouger', 'dormir tout le jour', 'regarder la télé', 'rester assis'], 0, 'Courir, sauter, nager : les muscles travaillent.'],
            ['Quel aliment aide les os à être solides ?', ['le lait', 'le bonbon', 'le soda', 'la chips'], 0, 'Le lait contient du calcium, bon pour les os.'],
            ['Les os grandissent quand l’enfant grandit.', ['Vrai', 'Faux'], 0, 'Oui ! C’est pour ça que tes pieds s’allongent.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les objets et leurs matières',
          axe: 'Les objets',
          fiche: {
            accroche: 'Bois, métal, verre : chacun son métier.',
            retenir: ['Chaque matière a ses qualités.', 'On choisit la matière selon l’usage.', 'Certaines matières sont naturelles.'],
            image: 'a wooden spoon, a glass bottle and a metal key',
          },
          lecon: {
            titre: 'Pourquoi en bois, pourquoi en verre ?',
            cours: `Imagine un parapluie en papier. Il pleut… tout s’abîme ! On choisit la **matière** selon ce que l’objet doit faire.

## Des qualités différentes
| Matière | Sa qualité |
| le verre | transparent, il casse |
| le métal | solide, il brille |
| le bois | solide, il flotte |
| le plastique | léger, imperméable |
| la laine | chaude |

% image livre ; cle ; pull

## Elles viennent d’où ?
Le bois vient des arbres. La laine vient du mouton. Le plastique est fabriqué avec du pétrole.

## Flotte ou coule ?
Le bois **flotte**. La pièce en métal **coule**.

!> Un bateau en métal peut flotter : sa forme creuse l’aide.

> On choisit la matière selon l’usage.`,
          },
          questions: [
            ['Quelle matière laisse passer la lumière ?', ['le verre', 'le bois', 'le métal', 'la laine'], 0, 'Le verre est transparent : on voit à travers.'],
            ['En quoi est faite une clé ?', ['en métal', 'en papier', 'en laine', 'en verre'], 0, 'Le métal est solide.'],
            ['Le bois vient des arbres.', ['Vrai', 'Faux'], 0, 'Oui ! On coupe le tronc pour faire des planches.'],
            ['Pourquoi un manteau est-il en laine ?', ['elle tient chaud', 'elle casse', 'elle flotte', 'elle brille'], 0, 'La laine garde la chaleur.'],
            ['Un caillou jeté dans l’eau…', ['coule', 'flotte', 'fond', 'vole'], 0, 'Le caillou est lourd : il coule.'],
            ['On fait les fenêtres en bois pour voir dehors.', ['Vrai', 'Faux'], 1, 'Non, on utilise du verre, car il est transparent.'],
            ['Pourquoi les bottes de pluie sont-elles en caoutchouc ?', ['l’eau ne passe pas', 'c’est chaud', 'c’est transparent', 'ça casse'], 0, 'Le caoutchouc est imperméable.'],
            ['Quelle matière choisir pour une casserole ?', ['le métal', 'le papier', 'le plastique', 'la laine'], 0, 'Le métal ne brûle pas sur le feu.'],
            ['La laine vient du mouton.', ['Vrai', 'Faux'], 0, 'Oui ! On tond le mouton au printemps.'],
            ['Un bouchon en liège et une pièce tombent à l’eau. Qui flotte ?', ['le bouchon', 'la pièce', 'les deux', 'personne'], 0, 'Le liège est léger : il flotte.'],
            ['Quelle matière n’est pas naturelle ?', ['le plastique', 'le bois', 'la laine', 'le coton'], 0, 'Le plastique est fabriqué en usine.'],
            ['Un bateau en métal peut flotter.', ['Vrai', 'Faux'], 0, 'Oui ! Grâce à sa forme creuse.'],
          ],
        },
      ],
    },
  ],
}
