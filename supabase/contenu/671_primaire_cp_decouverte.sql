-- =============================================================================
-- Studuel — Migration 671 : Primaire CP : sciences, histoire-géo, anglais, EMC
--
-- ⚠️ FICHIER GÉNÉRÉ — ne pas éditer à la main.
--    Source : scripts/contenu/*.mjs
--    Regénérer : node scripts/seed-contenu.mjs --num 671 --modules sciences-cp,histoire-geo-cp,anglais-cp,emc-cp --titre "Primaire CP : sciences, histoire-géo, anglais, EMC"
--
-- Le primaire, CP : les premiers mots d’anglais.
-- Le primaire, CP : mes émotions, les règles, les symboles.
-- Le primaire, CP : le temps qui passe, l’école, la Terre.
-- Le primaire, CP : la matière, le vivant, le corps, les objets.
--
-- Cette migration apporte : 19 chapitres, 19 leçons,
-- 19 quiz et 228 questions, sur 4 matières.
--
-- CHOIX ASSUMÉS :
--  · tous les quiz sont `is_free = true`. Aucun compte ne peut aujourd’hui
--    passer `tier1` (aucun paiement n’existe), donc un quiz payant serait un
--    quiz INVISIBLE pour 100 % des élèves — le contraire du but ;
--  · chaque cours porte des sections `##`, ce qui rend sa carte mentale
--    dérivable (cf. lib/mind-map-auto) : aucune tuile ne promet dans le vide.
--
-- Idempotent : les UUID sont dérivés du contenu (SHA-1), donc stables ; les
-- INSERT sont tous gardés par ON CONFLICT DO NOTHING. Rejouable sans risque.
--
-- PRÉREQUIS : 002, 008, 191, 193 exécutées (les matières doivent exister).
-- À exécuter dans : Supabase Dashboard → SQL Editor → New query → Run.
-- =============================================================================

-- 1. Chapitres -------------------------------------------------------------
-- Jointure sur le SLUG (et non le nom) : c’est la clé stable de `subjects`.
INSERT INTO public.chapters (id, subject_id, level, title, position, theme)
SELECT v.id, s.id, v.level, v.title, v.position, v.theme
  FROM (VALUES
    ('0d181fa3-5ce1-5548-871f-e0c6bfb1f042'::uuid, 'anglais', 'CP', 'Dire bonjour', 1, 'Mes premiers mots'),
    ('258c0dc8-c7f5-5dd4-bd60-ae31fabad02f'::uuid, 'anglais', 'CP', 'Les couleurs et les nombres', 2, 'Mes premiers mots'),
    ('9f6dd6ca-da3a-52e8-9cf4-b52c94882da9'::uuid, 'anglais', 'CP', 'Les animaux', 3, 'Mes premiers mots'),
    ('03c67045-733f-5097-9d89-a3d2e6d91bfd'::uuid, 'anglais', 'CP', 'Ma famille', 4, 'Mes premiers mots'),
    ('c94f912f-3671-56c8-bd27-0328798938c5'::uuid, 'emc', 'CP', 'Mes émotions', 1, 'Vivre ensemble'),
    ('9ceab4a2-bc4e-5955-9f6d-ca67384b335f'::uuid, 'emc', 'CP', 'Les règles de l’école', 2, 'Vivre ensemble'),
    ('24ada35a-8048-5673-9f7f-157b79a2006d'::uuid, 'emc', 'CP', 'Le drapeau et La Marseillaise', 3, 'La République'),
    ('57572cb7-eb20-54bb-a30b-f797c62afe0b'::uuid, 'histoire-geo', 'CP', 'Le jour, la nuit, les saisons', 1, 'Le temps'),
    ('6b473697-5deb-5adc-8d3f-b1414c67c3ee'::uuid, 'histoire-geo', 'CP', 'Le calendrier', 2, 'Le temps'),
    ('d3479d4c-23f9-5394-b5ec-459270211961'::uuid, 'histoire-geo', 'CP', 'Avant, maintenant, après', 3, 'Le temps'),
    ('b2f42cd9-4261-55ff-811f-4f3ffc9c07fe'::uuid, 'histoire-geo', 'CP', 'Se repérer dans l’école', 4, 'L’espace'),
    ('b8bdb139-f4f8-5de2-8813-82f7463d4f03'::uuid, 'histoire-geo', 'CP', 'Les continents et les océans', 5, 'L’espace'),
    ('e2fb242a-1ff6-5c3d-8182-591e597d8226'::uuid, 'sciences-technologie', 'CP', 'Solide ou liquide', 1, 'La matière'),
    ('1e6cf75e-74f7-5bd8-b186-ce41141304e5'::uuid, 'sciences-technologie', 'CP', 'Chaud ou froid', 2, 'La matière'),
    ('8cf547a2-2a2b-5a56-a5bc-b97daf6b962d'::uuid, 'sciences-technologie', 'CP', 'Vivant ou pas vivant', 3, 'Le vivant'),
    ('ac6e5cf2-7958-51ab-a627-d7a007056b0f'::uuid, 'sciences-technologie', 'CP', 'Les animaux et les plantes', 4, 'Le vivant'),
    ('87d28d31-b94d-5ad9-a05b-acece7843bc6'::uuid, 'sciences-technologie', 'CP', 'Mon corps et mes cinq sens', 5, 'Le corps'),
    ('10ba0056-ab02-54a4-aa68-d02e1c7eaaba'::uuid, 'sciences-technologie', 'CP', 'Bien grandir', 6, 'Le corps'),
    ('270f676c-d079-5422-a5ea-99cfa42dc5bf'::uuid, 'sciences-technologie', 'CP', 'À quoi ça sert ?', 7, 'Les objets')
  ) AS v(id, slug, level, title, position, theme)
  JOIN public.subjects s ON s.slug = v.slug
-- ON CONFLICT NU : `chapters` porte aussi UNIQUE(subject_id, level, title).
ON CONFLICT DO NOTHING;

-- 1 bis. Axes du programme -------------------------------------------------
-- `chapters.theme` (migration 234) : l’intitulé du programme officiel qui
-- coiffe le chapitre. La page matière s’en sert pour grouper au lieu
-- d’aligner 28 lignes à plat. UPDATE et non INSERT : le chapitre peut déjà
-- exister (l’INSERT précédent l’aurait alors ignoré).
UPDATE public.chapters c SET theme = v.theme
  FROM (VALUES
    ('0d181fa3-5ce1-5548-871f-e0c6bfb1f042'::uuid, 'Mes premiers mots'),
    ('258c0dc8-c7f5-5dd4-bd60-ae31fabad02f'::uuid, 'Mes premiers mots'),
    ('9f6dd6ca-da3a-52e8-9cf4-b52c94882da9'::uuid, 'Mes premiers mots'),
    ('03c67045-733f-5097-9d89-a3d2e6d91bfd'::uuid, 'Mes premiers mots'),
    ('c94f912f-3671-56c8-bd27-0328798938c5'::uuid, 'Vivre ensemble'),
    ('9ceab4a2-bc4e-5955-9f6d-ca67384b335f'::uuid, 'Vivre ensemble'),
    ('24ada35a-8048-5673-9f7f-157b79a2006d'::uuid, 'La République'),
    ('57572cb7-eb20-54bb-a30b-f797c62afe0b'::uuid, 'Le temps'),
    ('6b473697-5deb-5adc-8d3f-b1414c67c3ee'::uuid, 'Le temps'),
    ('d3479d4c-23f9-5394-b5ec-459270211961'::uuid, 'Le temps'),
    ('b2f42cd9-4261-55ff-811f-4f3ffc9c07fe'::uuid, 'L’espace'),
    ('b8bdb139-f4f8-5de2-8813-82f7463d4f03'::uuid, 'L’espace'),
    ('e2fb242a-1ff6-5c3d-8182-591e597d8226'::uuid, 'La matière'),
    ('1e6cf75e-74f7-5bd8-b186-ce41141304e5'::uuid, 'La matière'),
    ('8cf547a2-2a2b-5a56-a5bc-b97daf6b962d'::uuid, 'Le vivant'),
    ('ac6e5cf2-7958-51ab-a627-d7a007056b0f'::uuid, 'Le vivant'),
    ('87d28d31-b94d-5ad9-a05b-acece7843bc6'::uuid, 'Le corps'),
    ('10ba0056-ab02-54a4-aa68-d02e1c7eaaba'::uuid, 'Le corps'),
    ('270f676c-d079-5422-a5ea-99cfa42dc5bf'::uuid, 'Les objets')
  ) AS v(id, theme)
 WHERE c.id = v.id AND c.theme IS DISTINCT FROM v.theme;

-- 2. Leçons ----------------------------------------------------------------
INSERT INTO public.lessons (id, chapter_id, title, content, position) VALUES
  ('a4b94f6d-b087-5d33-85f4-2151aaa9026a', '0d181fa3-5ce1-5548-871f-e0c6bfb1f042', 'Hello!', E'Lily arrive de Londres. Elle te fait coucou et dit : “Hello!” À toi de lui répondre.\n\n## Bonjour, au revoir\n| En anglais | En français |\n| “Hello!” | Bonjour ! |\n| “Hi!” | Salut ! |\n| “Goodbye!” | Au revoir ! |\n| “Good night!” | Bonne nuit ! |\n\n## Les mots polis\n| En anglais | En français |\n| “please” | s’il te plaît |\n| “thank you” | merci |\n| “yes” | oui |\n| “no” | non |\n\n## Mon prénom\n“My name is Lily.” Je m’appelle Lily.\n\n!> “Good night” se dit au moment d’aller dormir.\n\n> “Hello” pour arriver, “goodbye” pour partir.', 1),
  ('395e10e6-5fe1-5c63-907c-1bc96e91fc1f', '258c0dc8-c7f5-5dd4-bd60-ae31fabad02f', 'One, two, three!', E'Dix ballons s’envolent dans le ciel. Compte-les en anglais avec Lily !\n\n## Les couleurs\n| En anglais | En français |\n| “red” | rouge |\n| “blue” | bleu |\n| “green” | vert |\n| “yellow” | jaune |\n| “black” | noir |\n| “white” | blanc |\n\n## Les nombres\n| En anglais | Le nombre |\n| “one, two, three” | 1, 2, 3 |\n| “four, five, six” | 4, 5, 6 |\n| “seven, eight” | 7, 8 |\n| “nine, ten” | 9, 10 |\n\n!> “Six” s’écrit comme en français, mais se dit autrement. Écoute !\n\n> “How many?” veut dire combien.', 1),
  ('d1c8fc61-1fd5-5b54-a3ea-6e6305fd1717', '9f6dd6ca-da3a-52e8-9cf4-b52c94882da9', 'What is it?', E'Lily t’emmène à la ferme. Elle montre un animal : “It is a cow!” C’est une vache.\n\n## Les animaux\n| En anglais | En français |\n| “cat” | le chat |\n| “dog” | le chien |\n| “fish” | le poisson |\n| “rabbit” | le lapin |\n| “duck” | le canard |\n| “cow” | la vache |\n| “pig” | le cochon |\n\n% image chien ; chaton ; canard\n\n## Dire ce que c’est\n“What is it?” Qu’est-ce que c’est ?\n“It is a dog.” C’est un chien.\n\n!> “Duck” est le canard, “dog” est le chien. Écoute bien !\n\n> “It is a…” veut dire : c’est un, c’est une.', 1),
  ('b304811d-a6c4-52a6-b309-cd17a0d479fd', '03c67045-733f-5097-9d89-a3d2e6d91bfd', 'This is my family', E'Lily montre une photo. “This is my family!” Voici ma famille.\n\n## Les gens de la famille\n| En anglais | En français |\n| “mum” | maman |\n| “dad” | papa |\n| “sister” | sœur |\n| “brother” | frère |\n| “baby” | bébé |\n| “grandma” | mamie |\n| “grandpa” | papi |\n\n## Présenter quelqu’un\n“This is my sister.” Voici ma sœur.\n“I have a brother.” J’ai un frère.\n\n!> En anglais, “my” veut dire mon et ma. Un seul mot !\n\n> “This is my…” sert à présenter quelqu’un.', 1),
  ('2a2281e8-3042-5140-b920-67fb041fa5a9', 'c94f912f-3671-56c8-bd27-0328798938c5', 'Ce que je ressens', E'Adam a perdu son doudou. Ses yeux sont pleins de larmes. Adam est **triste**.\n\n## Les émotions\n| Émotion | Quand ? |\n| la joie | j’ai un cadeau |\n| la tristesse | je perds un jouet |\n| la peur | j’entends un gros bruit |\n| la colère | on prend ma place |\n| la surprise | je ne m’y attendais pas |\n| le dégoût | ça sent mauvais |\n\n## Le dire avec des mots\nJe peux dire : « Je suis en colère. » Je ne tape pas. Je **respire** et je parle.\n\n## Les autres aussi\nLe visage montre l’émotion. Si un ami pleure, je le console.\n\n!> Pleurer n’est pas pour les bébés. Tout le monde peut pleurer.\n\n> Je dis mes émotions et j’écoute celles des autres.', 1),
  ('0e0a677c-80b3-548f-946f-d943324cc48e', '9ceab4a2-bc4e-5955-9f6d-ca67384b335f', 'À quoi servent les règles ?', E'À la récré, tout le monde court dans l’escalier. Aïe ! Jade tombe. Il manquait une **règle**.\n\n## Les règles protègent\nJe marche dans les couloirs. Je lève le doigt pour parler. Je ne tape pas.\n\n## Mes droits, mes devoirs\nUn **droit**, c’est ce que je peux avoir. Un **devoir**, c’est ce que je dois faire.\n\n| Mon droit | Mon devoir |\n| apprendre | écouter |\n| jouer | ne pas faire mal |\n| parler | lever le doigt |\n\n## Les adultes m’aident\nSi on m’embête, je le dis à un **adulte**.\n\n!> Dire à un adulte qu’un ami est en danger, ce n’est pas rapporter.\n\n> Les règles sont les mêmes pour tous.', 1),
  ('1e4204c0-b2e5-5654-8b88-19350e4eacb8', '24ada35a-8048-5673-9f7f-157b79a2006d', 'Les couleurs de la France', E'Au match, les joueurs chantent, la main sur le cœur. Dans les tribunes, il y a du bleu, du blanc et du rouge. C’est la **France** !\n\n## Le drapeau\nLe drapeau français a trois couleurs. Le **bleu** est du côté du mât.\n\n% drapeau France\n\nOn le voit sur la mairie et sur l’école.\n\n## La chanson\nL’**hymne** est la chanson d’un pays. L’hymne de la France s’appelle **La Marseillaise**.\n\nOn la chante le **14 juillet**, le jour de la fête nationale.\n\n!> Le drapeau de l’Italie est vert, blanc, rouge. Ne confonds pas !\n\n> Bleu, blanc, rouge : le drapeau. La Marseillaise : l’hymne.', 1),
  ('89c0b6bf-220f-5b85-98a5-ce899ff76258', '57572cb7-eb20-54bb-a30b-f797c62afe0b', 'Le temps qui revient', E'Ce matin, le soleil se lève. Ce soir, il se couche. Demain, il revient !\n\n## Le jour et la nuit\nLe jour, il fait clair. La nuit, il fait noir.\n\n% planche jour-nuit\n\n~ le matin → le midi → l’après-midi → le soir\n\n## Les quatre saisons\nAu **printemps**, les fleurs poussent. En **été**, il fait chaud. En **automne**, les feuilles tombent. En **hiver**, il fait froid.\n\n% cycle printemps ; été ; automne ; hiver\n\nAprès l’hiver, le printemps revient. C’est un **cycle**.\n\n!> En été, les jours sont longs. En hiver, il fait nuit très tôt.\n\n> Il y a quatre saisons : printemps, été, automne, hiver.', 1),
  ('073e7ce8-72e2-5ea8-9369-0bb1ffe5c190', '6b473697-5deb-5adc-8d3f-b1414c67c3ee', 'Les jours et les mois', E'« C’est quand, mon anniversaire ? » Papa regarde le **calendrier**. Il compte les jours.\n\n## La semaine\nIl y a **7 jours** dans une semaine.\n\n~ lundi → mardi → mercredi → jeudi → vendredi → samedi → dimanche\n\n## L’année\nIl y a **12 mois** dans une année. Le premier est **janvier**. Le dernier est **décembre**.\n\n## La date\nLa date dit le jour, le mois et l’année.\n\n% texte lundi 8 décembre 2026\n\n!> Hier est passé. Demain n’est pas encore là.\n\n> 7 jours dans une semaine, 12 mois dans une année.', 1),
  ('61c6e329-0665-52d7-948a-aa883190f06f', 'd3479d4c-23f9-5394-b5ec-459270211961', 'Dans l’ordre du temps', E'Avant, tu étais un bébé. Maintenant, tu es au CP. Après, tu seras grand !\n\n## Les mots du temps\n**Avant**, c’est le passé. **Maintenant**, c’est le présent. **Après**, c’est le futur.\n\n% frise avant = je suis un bébé ; maintenant = je suis au CP ; après = je serai adulte\n\n## En même temps\nTom mange. **Pendant ce temps**, le chat dort. Les deux se passent **en même temps**.\n\n## Mesurer le temps\nL’horloge, la montre et le sablier mesurent le temps.\n\n% horloge 8:00\n\n!> On peut grandir, mais on ne redevient pas bébé.\n\n> Le temps avance toujours. Il ne revient pas.', 1),
  ('3012ebfe-ceba-5844-b793-e74f655ba42c', 'b2f42cd9-4261-55ff-811f-4f3ffc9c07fe', 'Mon école vue d’en haut', E'Un oiseau vole au-dessus de l’école. Il voit le toit et la cour. Il voit l’école **de dessus** !\n\n## Le plan\nUn **plan**, c’est un dessin vu d’en haut. Il aide à trouver son chemin.\n\n% grille 6x4 repère : a1-c2 / d1-f4\n\nIci, la classe est d’une couleur. La cour est de l’autre.\n\n## Les lieux de l’école\nLa **classe** pour apprendre. La **cour** pour jouer. La **cantine** pour manger. La **bibliothèque** pour lire.\n\n## Les mots pour se repérer\nDevant, derrière, à gauche, à droite, à côté, entre.\n\n!> Sur un plan, on voit le dessus de la table, pas ses pieds.\n\n> Un plan montre un lieu vu d’en haut.', 1),
  ('d9197fd7-8cd4-599e-b2bf-94bcc4fc054d', 'b8bdb139-f4f8-5de2-8813-82f7463d4f03', 'Le tour de la Terre', E'De l’espace, la Terre est une boule. On y voit beaucoup de bleu. C’est l’eau !\n\n## Le globe et la carte\nLe **globe** est rond, comme la Terre. La **carte du monde** est plate.\n\n% carte monde\n\n## Les continents\nUn **continent** est une très grande terre. Nous vivons en **Europe**. Il y a aussi l’Afrique, l’Asie, l’Amérique et l’Océanie. Au sud, l’Antarctique est glacé.\n\n## Les océans\nUn **océan** est une immense étendue d’eau salée.\n\n% carte monde-oceans\n\n!> Il y a plus d’eau que de terre sur notre planète !\n\n> Les continents sont des terres. Les océans sont de l’eau salée.', 1),
  ('1dc6730e-2010-559d-8d44-2e4dfc77d189', 'e2fb242a-1ff6-5c3d-8182-591e597d8226', 'Ça coule ou ça se tient ?', E'Tu renverses ton verre d’eau. Oh non ! L’eau coule partout. Mais le verre, lui, ne coule pas.\n\n## Le solide\nUn **solide** se tient dans la main. Un caillou, un crayon, un jouet : ils gardent leur forme.\n\n% image crayon ; livre ; cle\n\n## Le liquide\nUn **liquide** coule. Il prend la forme du verre. L’eau, le lait, le jus : ils coulent.\n\n## La glace et l’eau\nAu soleil, le glaçon **fond** : il devient de l’eau. Au congélateur, l’eau **gèle** : elle devient de la glace.\n\n% cycle eau ; congélateur ; glace ; soleil\n\n!> Le sable coule un peu, mais chaque grain est un petit solide.\n\n> Le solide garde sa forme. Le liquide coule.', 1),
  ('3afedc53-c2af-5a90-bc7e-6c4853da287a', '1e6cf75e-74f7-5bd8-b186-ce41141304e5', 'Le thermomètre', E'Ce matin, faut-il un manteau ou un short ? Papa regarde dehors : il lit le **thermomètre**.\n\n## Lire le thermomètre\nLe rouge monte : il fait plus chaud. Le rouge descend : il fait plus froid.\n\n% thermometre 5 ; 30\n\nÀ gauche, 5 degrés : il fait froid. À droite, 30 degrés : il fait chaud.\n\n## Zéro degré\nÀ **0 degré**, l’eau gèle. Il y a de la glace dehors.\n\n## Attention, danger\nLe four brûle. La plaque brûle aussi. On ne touche pas !\n\n!> Toucher ne suffit pas pour savoir. Le thermomètre, lui, ne se trompe pas.\n\n> Le thermomètre mesure s’il fait chaud ou froid.', 1),
  ('84aa160c-a999-556e-9c43-0460c77cb5db', '8cf547a2-2a2b-5a56-a5bc-b97daf6b962d', 'Qui est vivant ?', E'Le chat mange et grandit. La voiture roule, mais elle ne grandit pas. Qui est **vivant** ?\n\n## Il est vivant\nUn être vivant **naît**, **grandit** et **meurt**. Il a besoin de manger ou de boire.\n\n% image chaton ; arbre ; poisson\n\nLes animaux, les plantes et toi, vous êtes vivants.\n\n## Il n’est pas vivant\nLa pierre, l’eau, la table : elles ne naissent pas, elles ne mangent pas.\n\n% image voiture ; cle ; livre\n\n!> L’arbre ne court pas, mais il grandit et il boit : il est vivant.\n\n> Vivant : il naît, il grandit, il se nourrit, il meurt.', 1),
  ('a9e88a01-1aaa-5b0c-b452-7e711a31bccd', 'ac6e5cf2-7958-51ab-a627-d7a007056b0f', 'Qui a des plumes, qui a des feuilles ?', E'Dans le jardin, Zoé voit un oiseau, un papillon et une rose. Lesquels sont des **animaux** ?\n\n## Les animaux\nL’animal **se déplace** et il **mange**. Il a des poils, des plumes ou des écailles.\n\n% image chien ; poule ; poisson\n\nLe chien a des poils. La poule a des plumes. Le poisson a des écailles.\n\n## Les plantes\nLa plante reste à sa place. Elle a des **racines**, une **tige** et des **feuilles**.\n\n~ la graine → la tige → la fleur\n\n## Leur maison\nLe poisson vit dans l’eau. La vache vit dans le pré.\n\n!> Les racines sont sous la terre. On ne les voit pas, mais elles boivent l’eau !\n\n> L’animal se déplace et mange. La plante a des racines et des feuilles.', 1),
  ('dade7b33-1764-5127-8473-6a42ca1aaba8', '87d28d31-b94d-5ad9-a05b-acece7843bc6', 'Mes cinq sens', E'Ferme les yeux. Tu entends un bruit ? Tu sens une odeur ? Ce sont tes **sens** qui travaillent.\n\n## Les cinq sens\n| Mon corps | Ce que je fais |\n| les yeux | je vois |\n| les oreilles | j’entends |\n| le nez | je sens |\n| la langue | je goûte |\n| la peau | je touche |\n\n% image oeil ; oreille ; main\n\n## Les parties du corps\nLa tête, les bras, les jambes. Le bras se plie au **coude**. La jambe se plie au **genou**.\n\n!> La musique trop forte fait mal aux oreilles. Baisse le son !\n\n> J’ai cinq sens : la vue, l’ouïe, l’odorat, le goût, le toucher.', 1),
  ('27f36cdb-99c7-5994-bc47-e7dc7ba5b4a9', '10ba0056-ab02-54a4-aa68-d02e1c7eaaba', 'Mes bons gestes', E'L’an dernier, ce pull t’allait bien. Maintenant, il est trop petit. Tu as **grandi** !\n\n## Pour grandir\n- **Manger** un peu de tout, surtout des fruits et des légumes.\n- **Dormir** : le corps se repose et grandit.\n- **Bouger** : courir, sauter, jouer dehors.\n\n% image pomme ; carotte ; pain ; lait\n\n## Rester propre\nOn se lave les **mains** avant de manger et après les toilettes. On se brosse les **dents** matin et soir. Les **microbes** s’en vont !\n\n## Mes dents\nLes dents de lait tombent. De nouvelles dents poussent.\n\n!> Les mains ont l’air propres, mais les microbes sont trop petits pour être vus.\n\n> Je mange bien, je dors, je bouge et je me lave.', 1),
  ('7acd957c-3f16-5a81-9b65-1dfe21a32896', '270f676c-d079-5422-a5ea-99cfa42dc5bf', 'Les objets de tous les jours', E'Il pleut ! Que prends-tu ? Un parapluie, bien sûr. Il **sert** à rester au sec.\n\n## Un objet, un travail\n% image parapluie ; cle ; velo\n\nLe parapluie protège de la pluie. La clé ouvre la porte. Le vélo roule.\n\n## Naturel ou fabriqué ?\nL’arbre pousse tout seul : il est **naturel**. La chaise vient d’un menuisier : elle est **fabriquée**.\n\n## En quoi est-ce fait ?\n| Objet | Matière |\n| la table | le bois |\n| la clé | le métal |\n| la bouteille | le plastique |\n| la vitre | le verre |\n\n!> Le verre casse et coupe. On le porte doucement.\n\n> Un objet est fabriqué pour servir à quelque chose.', 1)
ON CONFLICT DO NOTHING;

-- 3. Quiz ------------------------------------------------------------------
-- Double garde : ON CONFLICT (id) protège du rejeu, et le NOT EXISTS protège
-- la leçon d’un SECOND quiz venu d’ailleurs — le hub de leçon lit son quiz en
-- .maybeSingle(), deux quiz feraient lever « multiple rows » à de vrais élèves.
INSERT INTO public.quizzes (id, title, subject, grade_level, chapter, is_free, lesson_id)
SELECT v.id, v.title, v.subject, v.grade_level, v.chapter, true, l.id
  FROM (VALUES
    ('a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Quiz — Hello!', 'Anglais', 'CP', 'Dire bonjour', 'a4b94f6d-b087-5d33-85f4-2151aaa9026a'::uuid),
    ('5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Quiz — One, two, three!', 'Anglais', 'CP', 'Les couleurs et les nombres', '395e10e6-5fe1-5c63-907c-1bc96e91fc1f'::uuid),
    ('22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Quiz — What is it?', 'Anglais', 'CP', 'Les animaux', 'd1c8fc61-1fd5-5b54-a3ea-6e6305fd1717'::uuid),
    ('705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Quiz — This is my family', 'Anglais', 'CP', 'Ma famille', 'b304811d-a6c4-52a6-b309-cd17a0d479fd'::uuid),
    ('cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Quiz — Ce que je ressens', 'EMC', 'CP', 'Mes émotions', '2a2281e8-3042-5140-b920-67fb041fa5a9'::uuid),
    ('f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Quiz — À quoi servent les règles ?', 'EMC', 'CP', 'Les règles de l’école', '0e0a677c-80b3-548f-946f-d943324cc48e'::uuid),
    ('29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Quiz — Les couleurs de la France', 'EMC', 'CP', 'Le drapeau et La Marseillaise', '1e4204c0-b2e5-5654-8b88-19350e4eacb8'::uuid),
    ('88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Quiz — Le temps qui revient', 'Histoire-Géo', 'CP', 'Le jour, la nuit, les saisons', '89c0b6bf-220f-5b85-98a5-ce899ff76258'::uuid),
    ('e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Quiz — Les jours et les mois', 'Histoire-Géo', 'CP', 'Le calendrier', '073e7ce8-72e2-5ea8-9369-0bb1ffe5c190'::uuid),
    ('665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Quiz — Dans l’ordre du temps', 'Histoire-Géo', 'CP', 'Avant, maintenant, après', '61c6e329-0665-52d7-948a-aa883190f06f'::uuid),
    ('b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Quiz — Mon école vue d’en haut', 'Histoire-Géo', 'CP', 'Se repérer dans l’école', '3012ebfe-ceba-5844-b793-e74f655ba42c'::uuid),
    ('9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Quiz — Le tour de la Terre', 'Histoire-Géo', 'CP', 'Les continents et les océans', 'd9197fd7-8cd4-599e-b2bf-94bcc4fc054d'::uuid),
    ('1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Quiz — Ça coule ou ça se tient ?', 'Sciences et technologie', 'CP', 'Solide ou liquide', '1dc6730e-2010-559d-8d44-2e4dfc77d189'::uuid),
    ('be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Quiz — Le thermomètre', 'Sciences et technologie', 'CP', 'Chaud ou froid', '3afedc53-c2af-5a90-bc7e-6c4853da287a'::uuid),
    ('0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Quiz — Qui est vivant ?', 'Sciences et technologie', 'CP', 'Vivant ou pas vivant', '84aa160c-a999-556e-9c43-0460c77cb5db'::uuid),
    ('647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Quiz — Qui a des plumes, qui a des feuilles ?', 'Sciences et technologie', 'CP', 'Les animaux et les plantes', 'a9e88a01-1aaa-5b0c-b452-7e711a31bccd'::uuid),
    ('5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Quiz — Mes cinq sens', 'Sciences et technologie', 'CP', 'Mon corps et mes cinq sens', 'dade7b33-1764-5127-8473-6a42ca1aaba8'::uuid),
    ('01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Quiz — Mes bons gestes', 'Sciences et technologie', 'CP', 'Bien grandir', '27f36cdb-99c7-5994-bc47-e7dc7ba5b4a9'::uuid),
    ('a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Quiz — Les objets de tous les jours', 'Sciences et technologie', 'CP', 'À quoi ça sert ?', '7acd957c-3f16-5a81-9b65-1dfe21a32896'::uuid)
  ) AS v(id, title, subject, grade_level, chapter, lesson_id)
  JOIN public.lessons l ON l.id = v.lesson_id
 WHERE NOT EXISTS (SELECT 1 FROM public.quizzes qz WHERE qz.lesson_id = l.id)
ON CONFLICT (id) DO NOTHING;

-- 4. Questions -------------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, kind, options, correct_index, explanation, position)
SELECT v.id, v.quiz_id, v.question, v.kind, v.options, v.correct_index, v.explanation, v.position
  FROM (VALUES
    ('174c1ce3-ce78-5673-8a06-40d4537c880f'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Que veut dire “hello” ?', 'mcq', '["bonjour","merci","au revoir","oui"]'::jsonb, 0, '“Hello” veut dire bonjour.', 1),
    ('b01d6269-9860-5aae-8393-f58f34cb82ba'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Que veut dire “goodbye” ?', 'mcq', '["au revoir","bonjour","merci","non"]'::jsonb, 0, '“Goodbye” se dit quand on part.', 2),
    ('243c5316-c9e4-53a7-940e-794575f888cd'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, '“Yes” veut dire oui.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! “Yes” veut dire oui, “no” veut dire non.', 3),
    ('2bb64e62-0787-5144-a6ba-7dab0e634961'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Que veut dire “thank you” ?', 'mcq', '["merci","bonjour","pardon","salut"]'::jsonb, 0, '“Thank you” veut dire merci.', 4),
    ('4fcdd0f5-47f6-56e6-aadc-ab1b3caed88a'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, '“No” veut dire oui.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! “No” veut dire non.', 5),
    ('99a2f0d2-f180-5d09-a9c4-e1dadd97dd30'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Comment dit-on « salut » en anglais ?', 'mcq', '["hi","no","please","bye"]'::jsonb, 0, '“Hi” veut dire salut.', 6),
    ('7dc3d4af-7036-51e6-ae3a-aefd243511b4'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Tu vas au lit. Que dis-tu en anglais ?', 'mcq', '["good night","hello","thank you","yes"]'::jsonb, 0, '“Good night” veut dire bonne nuit.', 7),
    ('6caa1238-8c1a-5999-9823-7502e88ea66b'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'On te donne un cadeau. Que dis-tu en anglais ?', 'mcq', '["thank you","goodbye","good night","no"]'::jsonb, 0, 'On dit merci : “thank you”.', 8),
    ('f700ea48-d453-5178-9d2a-3ae23f27c893'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, '“My name is Tom” veut dire « Je m’appelle Tom ».', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! “My name is” sert à dire son prénom.', 9),
    ('835412cd-c08f-5268-92ca-595e05526c76'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Lily dit : “Hello!” Que réponds-tu ?', 'mcq', '["Hi!","Bye!","No!","Good night!"]'::jsonb, 0, 'Elle te salue, tu la salues : “Hi!”', 10),
    ('4ebe3912-d856-59e9-9b77-ab8901321ec7'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'Tu veux un gâteau. Quel mot poli dis-tu en anglais ?', 'mcq', '["please","bye","no","hello"]'::jsonb, 0, '“Please” veut dire s’il te plaît.', 11),
    ('c727c772-c389-512f-bf25-6a04f01c8cc4'::uuid, 'a24f3e70-8874-58bc-ac6e-c4c23628bb64'::uuid, 'On dit “hello” quand on part.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, quand on part on dit “goodbye”.', 12),
    ('e4560f33-d16e-5e13-90f0-a53a3c2d8584'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Que veut dire “red” ?', 'mcq', '["rouge","bleu","vert","jaune"]'::jsonb, 0, '“Red” veut dire rouge.', 1),
    ('e47bc2c3-65b5-52fe-a03c-fa7c2c20eb5d'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Que veut dire “blue” ?', 'mcq', '["bleu","blanc","noir","rouge"]'::jsonb, 0, '“Blue” veut dire bleu.', 2),
    ('5f9a3147-c5a1-59ab-a677-31567bd361ca'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, '“Two”, c’est le nombre 2.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! “One, two”: un, deux.', 3),
    ('c21f6aa3-3625-5c26-80bb-54583895df2c'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Quel nombre est “five” ?', 'mcq', '["5","4","9","1"]'::jsonb, 0, '“Five”, c’est 5. Compte les doigts de ta main !', 4),
    ('7423a92b-abcb-55ed-8cf4-ec8d5248e81c'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, '“Black” veut dire blanc.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, “black” veut dire noir. Blanc, c’est “white”.', 5),
    ('f62440df-79c1-5f7c-b961-d681fedba0a1'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Combien de pommes, en anglais ?
% objets pomme 3', 'mcq', '["three","two","four","ten"]'::jsonb, 0, 'Il y a 3 pommes : “three”.', 6),
    ('2d00344d-c8be-560c-b370-f88a600b0e31'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Après “six”, quel nombre vient en anglais ?', 'mcq', '["seven","five","eight","nine"]'::jsonb, 0, '“Six, seven”: six, sept.', 7),
    ('9e5f6376-ef89-56f9-b2b6-b9d713807925'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'De quelle couleur est l’herbe, en anglais ?', 'mcq', '["green","red","blue","black"]'::jsonb, 0, 'L’herbe est verte : “green”.', 8),
    ('83d730bd-dfa9-5162-8647-05a873e37bfa'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Combien de ballons, en anglais ?
% objets ballon 8', 'mcq', '["eight","ten","seven","six"]'::jsonb, 0, 'Il y a 8 ballons : “eight”.', 9),
    ('9909c5e9-cd21-5d5f-ab7e-4d0f93bf36a3'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, '“Ten”, c’est le nombre 8.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, “ten”, c’est 10. Et 8, c’est “eight”.', 10),
    ('6ad4cec8-5383-54cc-9250-6dadd51a0fab'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, '“One” et “two”, ça fait combien en anglais ?', 'mcq', '["three","one","two","four"]'::jsonb, 0, '1 et 2 font 3 : “three”.', 11),
    ('fa3505b3-a75a-5171-b0d7-6fd5a4e93d1f'::uuid, '5873db59-7b86-52bd-a48a-c0aaeed7a84d'::uuid, 'Que veut dire “a yellow bird” ?', 'mcq', '["un oiseau jaune","un oiseau vert","un chat jaune","un chat vert"]'::jsonb, 0, '“Yellow” veut dire jaune, “bird” veut dire oiseau.', 12),
    ('d3a0716c-e5b5-5eb2-a2b9-864c9f82be12'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Que veut dire “cat” ?', 'mcq', '["chat","chien","vache","lapin"]'::jsonb, 0, '“Cat” veut dire chat.', 1),
    ('26a99651-1d16-593c-b542-f8ce34e23792'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Montre “dog”.
% image chaton ; chien ; lapin ; vache', 'mcq', '["B","A","C","D"]'::jsonb, 0, '“Dog”, c’est le chien.', 2),
    ('761391f8-d268-5dbd-a3dd-dd8849f36f80'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, '“Fish” veut dire poisson.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! “Fish” nage dans l’eau.', 3),
    ('09bd3d28-2c32-57e4-aa9b-c6c11601fb6f'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Comment ça se dit en anglais ?
% image canard', 'mcq', '["duck","dog","cow","cat"]'::jsonb, 0, 'C’est un canard : “duck”.', 4),
    ('2b952988-3070-5089-98f2-5a65b2418790'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, '“Pig” veut dire lapin.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, “pig”, c’est le cochon. Le lapin, c’est “rabbit”.', 5),
    ('a4db6f2e-d566-559c-8d98-d20ea38ccc82'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Que veut dire “cow” ?', 'mcq', '["vache","cochon","canard","chat"]'::jsonb, 0, '“Cow” veut dire vache.', 6),
    ('0f144476-b351-568f-acc6-4dc483137083'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Montre “a rabbit”.
% image cochon ; poisson ; lapin ; canard', 'mcq', '["C","A","B","D"]'::jsonb, 0, '“Rabbit”, c’est le lapin.', 7),
    ('988fe619-f15f-5e8f-b04b-c73a82115a09'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Que veut dire “It is a pig” ?', 'mcq', '["c’est un cochon","c’est un chien","c’est un chat","j’aime le chien"]'::jsonb, 0, '“It is a” veut dire c’est un. “Pig”, c’est cochon.', 8),
    ('9004ad74-42c9-5987-ae08-3718e3ee85a5'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Quel animal fait « miaou », en anglais ?', 'mcq', '["cat","cow","duck","fish"]'::jsonb, 0, 'Le chat fait miaou : “cat”.', 9),
    ('2bdd41cf-740a-555f-a67c-24a38ee71c9f'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, '“A black cat” est un chat noir.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! “Black” veut dire noir.', 10),
    ('1a6ff43a-5322-5a9e-9b6c-5cc95f8aaeec'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, '“What is it?” Que réponds-tu ?
% image vache', 'mcq', '["It is a cow.","It is a fish.","It is a cat.","It is a pig."]'::jsonb, 0, 'C’est une vache : “It is a cow.”', 11),
    ('10af4039-bd14-5c45-88f8-004f1a0c3aa4'::uuid, '22e76f93-532c-56d3-bd45-caf5680fad8d'::uuid, 'Quel animal vit dans l’eau, en anglais ?', 'mcq', '["fish","rabbit","cow","cat"]'::jsonb, 0, 'Le poisson vit dans l’eau : “fish”.', 12),
    ('34439bfe-88de-5ea6-bd5a-b25f35176e46'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Que veut dire “mum” ?', 'mcq', '["maman","papa","papi","bébé"]'::jsonb, 0, '“Mum” veut dire maman.', 1),
    ('e497003d-898e-5fba-b9a3-2b2e68ab0ad1'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Que veut dire “dad” ?', 'mcq', '["papa","maman","frère","sœur"]'::jsonb, 0, '“Dad” veut dire papa.', 2),
    ('7e77c84c-1ec9-5927-9757-1c6fbeeb1ca8'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, '“Sister” veut dire sœur.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! “Sister”, c’est sœur.', 3),
    ('99d83351-0dd5-5d50-ab74-37e20aeab19a'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Comment dit-on « frère » en anglais ?', 'mcq', '["brother","sister","mum","baby"]'::jsonb, 0, '“Brother” veut dire frère.', 4),
    ('c329564c-8323-54cc-8257-721656da4a65'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, '“Grandpa” veut dire bébé.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, “grandpa”, c’est papi. Bébé, c’est “baby”.', 5),
    ('a0aad31f-f566-53aa-935e-cdee680823cf'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Que veut dire “family” ?', 'mcq', '["famille","maison","école","ami"]'::jsonb, 0, '“Family” ressemble à famille.', 6),
    ('c0eb1018-fb96-5311-af23-4c7c1122b9a5'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'La maman de ma maman se dit comment en anglais ?', 'mcq', '["grandma","sister","mum","baby"]'::jsonb, 0, 'C’est ma mamie : “grandma”.', 7),
    ('ee4394cf-5a29-5764-bbde-99e3f2f02f36'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Que veut dire “This is my dad” ?', 'mcq', '["voici mon papa","voici ma sœur","j’ai un papi","salut papa"]'::jsonb, 0, '“This is my” veut dire voici mon, voici ma.', 8),
    ('af67f6fd-0923-5064-88b1-476cc3b08c4c'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, '“My” veut dire mon ou ma.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! En anglais, un seul mot pour mon et ma.', 9),
    ('c1f7852e-db3a-582b-ac15-4d6eca2d6123'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Que veut dire “I have a brother” ?', 'mcq', '["j’ai un frère","j’ai une sœur","je suis un frère","j’aime mon frère"]'::jsonb, 0, '“I have” veut dire j’ai.', 10),
    ('13a9c8b7-e38f-51b4-a4b7-8cac6c00347b'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, 'Complète “This is ___ sister.”', 'mcq', '["my","yes","two","hello"]'::jsonb, 0, 'Voici ma sœur : “This is my sister.”', 11),
    ('1eb8a93f-cbcf-5fc6-a5d0-d1e1badf851c'::uuid, '705f1641-1bc7-5044-9653-f9e4bd2edcf7'::uuid, '“Baby” est le plus grand de la famille.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, “baby” veut dire bébé : c’est le plus petit.', 12),
    ('05dc572e-a818-5850-9252-a9c9391ca6a0'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Lou reçoit un beau cadeau. Que ressent Lou ?', 'mcq', '["de la joie","de la colère","de la peur","du dégoût"]'::jsonb, 0, 'Un cadeau, ça rend heureux : c’est la joie.', 1),
    ('0c693fed-fda3-50e6-857b-a7fb8cd3faad'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Sami a perdu son chat. Que ressent Sami ?', 'mcq', '["de la tristesse","de la joie","du dégoût","de la faim"]'::jsonb, 0, 'Perdre son chat rend triste.', 2),
    ('99fcb7b9-f99c-59d5-b93e-ea3b21acfefa'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Les grands ont parfois peur, eux aussi.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Tout le monde a des émotions.', 3),
    ('85923327-417e-594a-aefa-d3ec86efa843'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Je suis en colère. Que puis-je faire ?', 'mcq', '["respirer","taper","mordre","casser"]'::jsonb, 0, 'Je respire, puis je dis ce qui m’énerve.', 4),
    ('ad86c658-086e-5391-bd9d-89b5631ab12c'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Les garçons ne doivent jamais pleurer.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Faux ! Filles et garçons ont le droit de pleurer.', 5),
    ('5eb16167-8794-55ec-a2ce-c703f52297f5'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Un chien aboie très fort. Tu trembles. C’est…', 'mcq', '["la peur","la joie","le dégoût","la faim"]'::jsonb, 0, 'Quand on tremble, on a souvent peur.', 6),
    ('7973915d-9cb6-5baa-b5f2-db3343eef7fe'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Ton ami pleure. Que fais-tu ?', 'mcq', '["je le console","je ris","je pars","je le pousse"]'::jsonb, 0, 'Je lui demande ce qui ne va pas et je l’aide.', 7),
    ('3044e937-914b-58a0-bf3a-10f7bb48d2d5'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Que veut dire « Beurk, ça sent mauvais » ?', 'mcq', '["le dégoût","la joie","la colère","la surprise"]'::jsonb, 0, '« Beurk » montre le dégoût.', 8),
    ('437a043f-cf58-5d85-ac3a-54cf9438916c'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'On voit parfois une émotion sur le visage.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! La bouche, les yeux, tout le visage parle.', 9),
    ('f1395cd7-a3a7-5170-870d-ed15820a564c'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'Tom crie « Oh ! » en ouvrant la porte. Ses amis sont cachés. C’est…', 'mcq', '["la surprise","la tristesse","le dégoût","la faim"]'::jsonb, 0, 'Tom ne s’y attendait pas : c’est la surprise.', 10),
    ('7cc55d7b-0acd-5502-bb01-a1afe812b872'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'J’ai raté mon dessin. Que me dire ?', 'mcq', '["je vais réessayer","je suis nul","j’arrête tout","c’est ta faute"]'::jsonb, 0, 'On apprend en se trompant : on réessaie !', 11),
    ('47c8c09d-8ce6-5282-970b-aa94eb9293bc'::uuid, 'cc7d6e83-a15a-5dab-8ba2-195c23ed88ca'::uuid, 'En colère, taper est une bonne idée.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On dit sa colère avec des mots.', 12),
    ('6dd85b92-1dcc-566c-8561-97f7132bd578'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Que fais-tu pour parler en classe ?', 'mcq', '["je lève le doigt","je crie très fort","je cours partout","je tape du pied"]'::jsonb, 0, 'On lève le doigt pour que chacun puisse parler.', 1),
    ('4f6d2b4f-311e-5230-b757-d05056a04069'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Les règles sont les mêmes pour tous.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est juste : tout le monde les suit.', 2),
    ('986df2cd-cba4-532d-9bed-367564940938'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Dans le couloir, on…', 'mcq', '["marche","court","saute","crie"]'::jsonb, 0, 'On marche, pour ne pas tomber.', 3),
    ('f8fa4f51-c90a-5877-a836-25d0932ed465'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'On peut abîmer les livres de l’école.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Ils sont à tout le monde.', 4),
    ('c8149942-0848-53ad-8843-893e6f151c91'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Un grand t’embête. À qui le dis-tu ?', 'mcq', '["à un adulte","à personne","à mon doudou","au chat"]'::jsonb, 0, 'Un adulte peut te protéger.', 5),
    ('9acc2d9f-939b-50df-9694-1555634748f5'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Que fais-tu au feu rouge, à pied, avec un adulte ?', 'mcq', '["j’attends","je cours","je saute","je traverse"]'::jsonb, 0, 'On attend que le bonhomme passe au vert.', 6),
    ('1a7c0d8a-44ca-58c7-b3a2-cc3aea0a1c26'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, '« Apprendre à lire », c’est un…', 'mcq', '["droit","jeu","danger","métier"]'::jsonb, 0, 'Tous les enfants ont le droit d’apprendre.', 7),
    ('9fa82255-677e-534e-87ff-621d57c916e3'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, '« Écouter la maîtresse », c’est un…', 'mcq', '["devoir","danger","cadeau","goûter"]'::jsonb, 0, 'Un devoir, c’est ce que l’on doit faire.', 8),
    ('38090e1f-39b8-5cfc-be38-a906af60461e'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Tous les enfants du monde ont des droits.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ils sont écrits dans un grand texte.', 9),
    ('b8b9bc9b-5c8f-5f61-ac7e-c77af186e600'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Yanis a fait tomber Lina sans le vouloir. Que fait-il ?', 'mcq', '["il s’excuse","il rit","il se cache","il accuse Tom"]'::jsonb, 0, 'On s’excuse et on aide à se relever.', 10),
    ('bb53517f-5595-5301-aea3-4d7f333277ce'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Il n’y a plus de place pour jouer au ballon. On…', 'mcq', '["joue chacun son tour","se bat","pousse les petits","crie plus fort"]'::jsonb, 0, 'Chacun son tour : tout le monde joue.', 11),
    ('445ec490-8ec1-547c-a5e9-0b901b34f883'::uuid, 'f86edb48-6b30-5002-b3d4-1afcc00fef84'::uuid, 'Se moquer d’un élève est permis.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, se moquer fait mal. Le respect est une règle.', 12),
    ('b4572450-1b5f-5345-a9b7-74b2897ea306'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'De quelles couleurs est notre drapeau ?', 'mcq', '["bleu blanc rouge","vert blanc rouge","noir jaune rouge","bleu et jaune"]'::jsonb, 0, 'Le drapeau français est bleu, blanc, rouge.', 1),
    ('aa466895-b154-5215-9392-3f4524b9cb09'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Comment s’appelle l’hymne de la France ?', 'mcq', '["La Marseillaise","Frère Jacques","La Parisienne","Au clair de lune"]'::jsonb, 0, 'L’hymne de la France, c’est La Marseillaise.', 2),
    ('d1e7c4d1-c94b-54fa-a73c-c1846e9a4130'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Un hymne est la chanson d’un pays.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Chaque pays a son hymne.', 3),
    ('0e14c26c-c6df-5157-837a-fbaa3cb94986'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Où voit-on le drapeau français ?', 'mcq', '["sur la mairie","sur le lit","sur la vache","sur la lune"]'::jsonb, 0, 'On le voit sur la mairie et sur l’école.', 4),
    ('cfd502bb-0751-57fa-b277-aeab9230b827'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Le drapeau français a quatre couleurs.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il en a trois : bleu, blanc, rouge.', 5),
    ('7012fd70-8ede-599f-b3c8-be281113aff7'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Quel est le drapeau de la France ?
% drapeau Italie ; France ; Belgique', 'mcq', '["B","A","C","A et C"]'::jsonb, 0, 'Le B est bleu, blanc, rouge.', 6),
    ('ebd3f6ce-9233-5ed5-af24-7b9e5f2404e9'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Quelle est la date de la fête nationale ?', 'mcq', '["le 14 juillet","le 25 décembre","le 1er janvier","le 8 mai"]'::jsonb, 0, 'Le 14 juillet, il y a des feux d’artifice.', 7),
    ('314c0132-2ed7-51af-979c-b472cc4eda48'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Quelle couleur est au milieu du drapeau ?', 'mcq', '["le blanc","le bleu","le rouge","le vert"]'::jsonb, 0, 'Bleu, blanc, rouge : le blanc est au milieu.', 8),
    ('e28f1923-194d-58d8-8d99-a39045a11f94'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'On chante La Marseillaise avant un match de la France.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les joueurs la chantent avant de jouer.', 9),
    ('0badf8b3-b665-5456-bb46-7f67031dc626'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Quelle couleur est du côté du mât ?', 'mcq', '["le bleu","le blanc","le rouge","le jaune"]'::jsonb, 0, 'Le bleu est contre le mât.', 10),
    ('bea1d587-d433-553f-a82c-445e19fb758f'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Ce drapeau est celui de la France.
% drapeau Italie', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il est vert, blanc, rouge : c’est l’Italie.', 11),
    ('006123b5-498c-5eae-90bf-dfc776cc0448'::uuid, '29d2a73d-7e5e-5e4a-ac02-f8b0759b312b'::uuid, 'Pendant La Marseillaise, on…', 'mcq', '["reste debout","court","mange","dort"]'::jsonb, 0, 'On se lève et on chante, par respect.', 12),
    ('0ef28082-0f99-50ca-a407-8cd6389a8525'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Il y a combien de saisons ?', 'mcq', '["4","2","7","12"]'::jsonb, 0, 'Printemps, été, automne, hiver : quatre saisons.', 1),
    ('be1705e5-4f41-5f45-8d10-5c0ef28a65be'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'En quelle saison tombent les feuilles ?', 'mcq', '["l’automne","l’été","le printemps","l’hiver"]'::jsonb, 0, 'En automne, les feuilles jaunissent et tombent.', 2),
    ('5e6bc303-20ef-5846-911b-506f8e9fed0d'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'La nuit, le soleil brille dans le ciel.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! La nuit, le soleil est couché : il fait noir.', 3),
    ('8582c571-79a8-5897-9d9e-570b51fae9d0'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Tu prends le petit déjeuner quand ?', 'mcq', '["le matin","le soir","l’après-midi","la nuit"]'::jsonb, 0, 'Le petit déjeuner se prend le matin, au réveil.', 4),
    ('39956ce6-f88d-55f0-9c7c-80e27e394f77'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Il fait très chaud, on va à la plage. C’est…', 'mcq', '["l’été","l’hiver","l’automne","la nuit"]'::jsonb, 0, 'L’été est la saison la plus chaude.', 5),
    ('789e5209-ca09-50a1-949e-22b8e53f69f9'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Qu’est-ce qu’on voit dans le ciel la nuit ?
% image soleil ; lune ; fleur ; arbre', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'La nuit, on voit souvent la lune.', 6),
    ('d97fe5da-1d9c-5614-aadf-377a12518ec8'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Quelle saison vient après l’hiver ?', 'mcq', '["le printemps","l’été","l’automne","la nuit"]'::jsonb, 0, 'Après l’hiver, le printemps revient.', 7),
    ('67963b2d-afe4-5e0e-a7b4-580db2a8be66'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Après l’automne vient l’été.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, après l’automne vient l’hiver.', 8),
    ('4850ea6c-17eb-5414-b02f-f71c3ca200d5'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Quand fait-il nuit le plus tôt ?', 'mcq', '["en hiver","en été","au printemps","à midi"]'::jsonb, 0, 'En hiver, les jours sont courts : la nuit tombe tôt.', 9),
    ('4467d4e0-3300-5dab-8a3f-cec3b6faf314'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Les saisons reviennent toujours dans le même ordre.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est un cycle : il recommence chaque année.', 10),
    ('273ce7d1-c5e6-5d38-b4c3-3c3ee3d6506f'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Après le midi, c’est…', 'mcq', '["l’après-midi","le matin","hier","l’aube"]'::jsonb, 0, 'Matin, midi, après-midi, soir.', 11),
    ('1fc0b155-1437-5c35-9ce2-b091e35cdbe9'::uuid, '88c5f798-f04f-547f-bc8a-ed0bd6e9222a'::uuid, 'Les bourgeons s’ouvrent, les oiseaux font leur nid. C’est…', 'mcq', '["le printemps","l’automne","l’hiver","la nuit"]'::jsonb, 0, 'Au printemps, la nature se réveille.', 12),
    ('d32cdcc8-02d7-5396-9dc9-fd59b6297f5b'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Il y a combien de jours dans une semaine ?', 'mcq', '["7","5","10","12"]'::jsonb, 0, 'De lundi à dimanche : 7 jours.', 1),
    ('6f61095a-88b4-5ea7-8d45-22ea73d9aec2'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Quel jour vient après lundi ?', 'mcq', '["mardi","jeudi","dimanche","samedi"]'::jsonb, 0, 'Lundi, mardi, mercredi… Après lundi, c’est mardi.', 2),
    ('d98156cd-fd6d-564c-b418-d06516ef9cd9'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Il y a 12 mois dans une année.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! De janvier à décembre : 12 mois.', 3),
    ('1fd430a7-1203-5002-86bf-e06e8d6baa75'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Quel est le premier mois de l’année ?', 'mcq', '["janvier","mars","septembre","décembre"]'::jsonb, 0, 'L’année commence en janvier.', 4),
    ('0ac42223-085a-5c30-899b-e5708fb8fc0f'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Lequel est un jour ?', 'mcq', '["jeudi","mars","été","août"]'::jsonb, 0, 'Jeudi est un jour. Mars et août sont des mois.', 5),
    ('2ea381a8-765f-512e-8874-b82636ba0faa'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Décembre est le premier mois de l’année.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, décembre est le dernier mois.', 6),
    ('fb655e2d-bc6e-5805-b5a4-fc050276757c'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Aujourd’hui, c’est mercredi. Hier, c’était…', 'mcq', '["mardi","jeudi","lundi","vendredi"]'::jsonb, 0, 'Hier, c’est le jour d’avant : mardi.', 7),
    ('d4780c6b-0bef-56d1-b80f-39c8ca798f30'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Aujourd’hui, c’est samedi. Demain, ce sera…', 'mcq', '["dimanche","vendredi","lundi","jeudi"]'::jsonb, 0, 'Demain, c’est le jour d’après : dimanche.', 8),
    ('1589212c-b609-5f64-a2d1-dac65199a31d'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Quel mois vient juste après mars ?', 'mcq', '["avril","mai","février","juin"]'::jsonb, 0, 'Janvier, février, mars, avril…', 9),
    ('db28d06f-5189-5f91-8cb9-91607833ed76'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Après dimanche, la semaine recommence par lundi.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! La semaine recommence toujours par lundi.', 10),
    ('366fb299-b14f-587f-8ae5-706e9e34592f'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Dans « mardi 3 mai », quel est le mois ?', 'mcq', '["mai","mardi","3","jour"]'::jsonb, 0, 'Mardi est le jour, 3 le numéro, mai le mois.', 11),
    ('d8ba4e13-ac80-5536-b2bb-7f03159eb63a'::uuid, 'e6f798c2-f6bb-5883-835c-c69459cfda9a'::uuid, 'Lina part deux semaines. C’est combien de jours ?', 'mcq', '["14","7","2","12"]'::jsonb, 0, 'Une semaine, c’est 7 jours. 7 et 7 font 14.', 12),
    ('ca146584-d1d0-5e64-b4da-635823b8dd07'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Avant le CP, en quelle classe étais-tu ?', 'mcq', '["en maternelle","au collège","au CE1","au lycée"]'::jsonb, 0, 'Avant le CP, on va à l’école maternelle.', 1),
    ('98f1f0d3-2269-59db-bf11-d0de5bd0183e'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Quel objet mesure le temps ?', 'mcq', '["la montre","la règle","la balance","le verre"]'::jsonb, 0, 'La montre donne l’heure.', 2),
    ('4919897d-622c-53db-af7d-00e09f2cfcbb'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Papi est né avant papa.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Papi est le père : il est né avant.', 3),
    ('8a0778d1-11f8-58c7-93bf-f8d4ed269f6a'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Que fais-tu en premier ?', 'mcq', '["je me lève","je m’habille","je vais à l’école","je mange à midi"]'::jsonb, 0, 'Le matin, on se lève d’abord.', 4),
    ('9362c63c-7314-53b9-837c-aa1f2b5a88eb'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Ce qui est déjà passé, c’est…', 'mcq', '["le passé","le futur","demain","bientôt"]'::jsonb, 0, 'Hier, avant : c’est le passé.', 5),
    ('4ed8c42b-ba07-5948-b5b1-60fa390ce5f8'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'On peut redevenir un bébé.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, le temps ne revient pas en arrière.', 6),
    ('274ab424-7822-569b-87ee-37320f5a8a83'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Quel mot parle du futur ?', 'mcq', '["demain","hier","avant","autrefois"]'::jsonb, 0, 'Demain n’est pas encore arrivé : c’est le futur.', 7),
    ('4b8304de-10b5-5a32-a937-0f30b4a2f5cc'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Zoé lit pendant que Malo joue. C’est…', 'mcq', '["en même temps","juste avant","juste après","le jour d’avant"]'::jsonb, 0, '« Pendant que » veut dire en même temps.', 8),
    ('e5a36810-9f3a-5c0b-8184-124b86445cf8'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Dans la vie, qui es-tu en premier ?', 'mcq', '["un bébé","un enfant","un adulte","un papi"]'::jsonb, 0, 'On naît bébé, puis on grandit : enfant, adulte.', 9),
    ('fd02bd2f-0fc8-54df-ab24-c460d67eb2f2'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Un sablier sert à mesurer le temps.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le sable coule, et le temps passe.', 10),
    ('fc7a68d2-1dec-58a8-8fc6-2ba14db6e26a'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Je sème, j’arrose. Que se passe-t-il après ?', 'mcq', '["la plante pousse","je sème","la graine part","il neige"]'::jsonb, 0, 'D’abord la graine, puis la plante.', 11),
    ('a4f14cfa-8089-561c-b7c4-24ce1aa19637'::uuid, '665ff599-ab30-57ef-8645-6d45c2f70a47'::uuid, 'Awa a 6 ans. Il y a un an, elle avait…', 'mcq', '["5 ans","7 ans","6 ans","10 ans"]'::jsonb, 0, 'Un an avant, c’est 6 moins 1 : 5 ans.', 12),
    ('5dacc84a-83b6-5967-80e1-e002b2359739'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Où manges-tu à l’école ?', 'mcq', '["à la cantine","dans la cour","dans la classe","au gymnase"]'::jsonb, 0, 'À midi, on mange à la cantine.', 1),
    ('b46c9a56-1337-5914-a525-f068be70890d'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Un plan montre un lieu vu…', 'mcq', '["d’en haut","de côté","d’en bas","de loin"]'::jsonb, 0, 'Le plan, c’est comme si un oiseau regardait.', 2),
    ('f3f49f60-26f2-5434-a4f0-367b72d0b198'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Dans la cour, on joue à la récré.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! La cour sert à jouer.', 3),
    ('1a3a856d-b87d-5e48-99c0-f0d135c828af'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Que trouve-t-on à la bibliothèque ?', 'mcq', '["des livres","des vélos","des lits","des vaches"]'::jsonb, 0, 'La bibliothèque est pleine de livres.', 4),
    ('49c649a1-6d0e-5f4f-aff1-b69d89eefb42'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Le chien est où ?
% scene 3x1 : chien a1 ; arbre b1 ; maison c1', 'mcq', '["à gauche","à droite","au milieu","dessus"]'::jsonb, 0, 'Le chien est tout à gauche, avant l’arbre.', 5),
    ('56b6ac6c-5d8f-5838-b663-ed963275cbfd'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Sur un plan, on voit les pieds de la table.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, on voit le dessus de la table.', 6),
    ('90f92881-02bd-5bf9-97cc-8bbbd52be200'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Qui est au milieu ?
% scene 3x1 : chaton a1 ; canard b1 ; lapin c1', 'mcq', '["le canard","le chaton","le lapin","le chien"]'::jsonb, 0, 'Le canard est entre le chaton et le lapin.', 7),
    ('12d8e59c-1a9c-5cb2-99ba-0d2607655abb'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Qui dirige l’école ?', 'mcq', '["la directrice","le maire","le docteur","le boulanger"]'::jsonb, 0, 'La directrice ou le directeur dirige l’école.', 8),
    ('e9f86fb0-fdc7-5452-b288-452be1f1a8c1'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Tu veux savoir où est le gymnase. Tu regardes…', 'mcq', '["le plan","la montre","le menu","le tableau"]'::jsonb, 0, 'Le plan montre où sont les lieux.', 9),
    ('dd113de6-926e-5af5-bbb5-a00b83f8919e'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'Où est la pomme ?
% scene 1x3 : maison a1 ; pomme a2 ; soleil a3', 'mcq', '["au milieu","tout en haut","tout en bas","à droite"]'::jsonb, 0, 'La pomme est entre la maison et le soleil.', 10),
    ('41bf0442-6e49-5635-aa67-7c0727004e96'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'La mairie et l’école sont dans ma commune.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ma commune, c’est mon village ou ma ville.', 11),
    ('6545a3d3-d04e-55a4-bf9f-93a825e94d52'::uuid, 'b086b118-3dd2-58f4-a76a-308d25aa9dc8'::uuid, 'J’entre : la cour est à gauche. Je ressors : elle est…', 'mcq', '["à droite","à gauche","en haut","en bas"]'::jsonb, 0, 'Quand on fait demi-tour, la gauche devient la droite.', 12),
    ('eaa0ae85-8f1d-51d4-a640-b206a3673d99'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Quelle forme a la Terre ?', 'mcq', '["une boule","un carré","un triangle","un cube"]'::jsonb, 0, 'La Terre est ronde, comme un ballon.', 1),
    ('e8d41711-2cea-5045-8daf-f96c4a563ae1'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Sur quel continent est la France ?', 'mcq', '["l’Europe","l’Asie","l’Afrique","l’Océanie"]'::jsonb, 0, 'La France est en Europe.', 2),
    ('f18852da-5802-54ae-8e37-69be284c5a6a'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'L’eau des océans est salée.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! L’eau de mer est salée.', 3),
    ('91993dfa-e88c-58b5-8910-59b6e58cc654'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Sur une carte, de quelle couleur est l’eau ?', 'mcq', '["bleue","verte","rouge","jaune"]'::jsonb, 0, 'Sur une carte, le bleu montre l’eau.', 4),
    ('ddd3e42f-0812-58c3-bfea-e9581263fc44'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Lequel est un océan ?', 'mcq', '["l’Atlantique","l’Afrique","l’Asie","l’Europe"]'::jsonb, 0, 'L’Atlantique est un océan. Les autres sont des continents.', 5),
    ('db8ff5ac-f13c-5ce2-b5fd-505e4185c3d1'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Il y a plus de terre que d’eau sur la planète.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il y a bien plus d’eau.', 6),
    ('da30a6f9-3178-58ec-babf-2c219a70bbf6'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Quel continent est en violet ?
% carte monde-afrique', 'mcq', '["l’Afrique","l’Asie","l’Europe","l’Amérique"]'::jsonb, 0, 'C’est l’Afrique, au milieu de la carte.', 7),
    ('0e44652e-b2ae-5794-9f4d-2cb7ceaf7a4a'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Comment s’appelle la Terre ronde qui tourne sur son pied ?', 'mcq', '["un globe","un plan","un ballon","une carte"]'::jsonb, 0, 'Le globe est rond, comme la vraie Terre.', 8),
    ('39983d15-7c37-5810-9762-d77a0b3c56d0'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Quel continent est couvert de glace ?', 'mcq', '["l’Antarctique","l’Afrique","l’Europe","l’Asie"]'::jsonb, 0, 'L’Antarctique est tout blanc et très froid.', 9),
    ('6672c9cc-24d4-5610-b67b-7d036e065767'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'L’Amérique est un continent.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est une très grande terre.', 10),
    ('547ac754-03d6-5e39-87b9-5e2fac3f1044'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Quel continent est en violet ?
% carte monde-amerique', 'mcq', '["l’Amérique","l’Océanie","l’Afrique","l’Europe"]'::jsonb, 0, 'L’Amérique est de l’autre côté de l’Atlantique.', 11),
    ('d77c40ad-46d2-5328-98b1-6fe3c3bb5377'::uuid, '9218908b-80e9-53cc-8a27-07c968201ed6'::uuid, 'Pour aller de France en Amérique en bateau, on traverse…', 'mcq', '["un océan","une rivière","un lac","un désert"]'::jsonb, 0, 'On traverse l’océan Atlantique.', 12),
    ('7ae9223e-886a-5f62-af35-c22322d8f1cc'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Le lait, c’est un solide ou un liquide ?', 'mcq', '["un liquide","un solide","les deux","une plante"]'::jsonb, 0, 'Le lait coule dans le verre : c’est un liquide.', 1),
    ('f35f1bc0-e63d-57b9-9d7d-224f7a0293d2'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Un caillou coule comme l’eau.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, un caillou garde sa forme : c’est un solide.', 2),
    ('07e96357-7d42-5f8d-96f8-f445cba99959'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Lequel est un liquide ?', 'mcq', '["le jus","la table","le crayon","la pomme"]'::jsonb, 0, 'Le jus coule : c’est un liquide.', 3),
    ('c38f58a9-5bfd-5dee-af09-a92108f00bff'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Que devient un glaçon au soleil ?', 'mcq', '["de l’eau","du sable","un caillou","de la neige"]'::jsonb, 0, 'Il fait chaud : le glaçon fond et devient de l’eau.', 4),
    ('8f3a0252-61d0-5281-b28d-b31f17d8891a'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'L’eau prend la forme du verre.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Un liquide prend la forme du verre ou du bol.', 5),
    ('755539c3-9f41-568e-91ff-0d64912d23f1'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Montre un liquide.
% image glacon ; goutte ; cle ; livre', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'La goutte d’eau est un liquide. Les autres sont solides.', 6),
    ('dbd9124d-32ad-528e-be01-65bd42af6a3e'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Pour faire un glaçon, où mets-tu l’eau ?', 'mcq', '["au congélateur","au soleil","au four","sous le lit"]'::jsonb, 0, 'Au congélateur, il fait très froid : l’eau gèle.', 7),
    ('b8e23d87-277e-5b7b-b532-1c9e991fc2d5'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'La glace, c’est de l’eau solide.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Quand elle gèle, l’eau devient dure : c’est de la glace.', 8),
    ('3441587f-3fe6-5066-8fdc-40f40cfd5b9c'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Tom a trois jouets et un bol de soupe. Quel est le liquide ?', 'mcq', '["la soupe","les jouets","le bol","la cuillère"]'::jsonb, 0, 'La soupe coule. Le bol et les jouets sont solides.', 9),
    ('ba5574cf-6460-59a8-a66b-ea0ed5a9998b'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Le chocolat chauffe au soleil. Que se passe-t-il ?', 'mcq', '["il fond","il gèle","il durcit","il grandit"]'::jsonb, 0, 'La chaleur fait fondre le chocolat : il devient liquide.', 10),
    ('41cb60d2-58f6-5991-a310-b75076094e7e'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Que veut dire « geler » ?', 'mcq', '["devenir de la glace","devenir chaud","se casser","sentir bon"]'::jsonb, 0, 'Quand il fait très froid, l’eau gèle : elle devient de la glace.', 11),
    ('5cb10495-3f59-5512-b03d-16d4ce463db3'::uuid, '1a5aca82-4817-5f81-9f9e-a8cfc80c2c88'::uuid, 'Le bonhomme de neige reste en été.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! En été, il fait chaud : la neige fond.', 12),
    ('adc34b70-9b5b-5642-9f22-3e3beccae5e1'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Quel objet dit s’il fait chaud ou froid ?', 'mcq', '["le thermomètre","la règle","la montre","la balance"]'::jsonb, 0, 'Le thermomètre mesure la température.', 1),
    ('f199f5ea-61d5-53ee-b803-524a88a887ef'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Il neige. Il fait chaud ou froid ?', 'mcq', '["froid","chaud","très chaud","tiède"]'::jsonb, 0, 'La neige tombe quand il fait froid.', 2),
    ('27c0293c-e47e-5de0-83b3-2da2408e59b6'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Quand le rouge monte, il fait plus chaud.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Plus le rouge monte, plus il fait chaud.', 3),
    ('88bec467-89f2-58eb-9d7e-f4a464af15bc'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Lequel fait plus chaud ?
% thermometre 10 ; 30', 'mcq', '["B","A","pareil","aucun"]'::jsonb, 0, 'Dans le B, le rouge est plus haut : il fait plus chaud.', 4),
    ('e9bf029a-dbb0-5c4d-9791-6bbf8da771ec'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Que mets-tu quand il fait très froid ?', 'mcq', '["un manteau","un short","un maillot","des sandales"]'::jsonb, 0, 'Le manteau garde la chaleur du corps.', 5),
    ('dd6fba5c-c458-57f8-ad01-5bdd854c3d46'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Dans un four, il fait froid.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, un four est très chaud. On ne le touche pas !', 6),
    ('90169d21-37f4-5903-86e0-27ac0731730e'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'À 0 degré dehors, que devient l’eau ?', 'mcq', '["de la glace","du jus","de la fumée","du sable"]'::jsonb, 0, 'À 0 degré, l’eau gèle : elle devient de la glace.', 7),
    ('bec7b0ef-aa4e-53c0-83db-cce25bf7bf81'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Il fait combien ?
% thermometre 20', 'mcq', '["20 degrés","2 degrés","30 degrés","10 degrés"]'::jsonb, 0, 'Le rouge s’arrête à 20 : il fait 20 degrés.', 8),
    ('9b1fed4d-7abf-56ba-9200-70935557549a'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Le matin, 8 degrés. À midi, 15 degrés. Il fait…', 'mcq', '["plus chaud","plus froid","pareil","nuit"]'::jsonb, 0, '15 est plus grand que 8 : il fait plus chaud à midi.', 9),
    ('0cb6dc76-8acb-5480-8e76-8fdc93de7a2a'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'À 30 degrés, on peut aller à la piscine.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! À 30 degrés, il fait chaud.', 10),
    ('aed0ea71-51e0-556b-ba1d-eaa02d2980c0'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Où ranges-tu la glace à la fraise ?', 'mcq', '["au congélateur","sur la table","dans le four","au soleil"]'::jsonb, 0, 'Au congélateur, il fait très froid : elle ne fond pas.', 11),
    ('3964ade7-68ef-521a-b8b6-07b2c730c0cf'::uuid, 'be13bc2d-5145-5efa-8668-f8dab33c2342'::uuid, 'Lequel fait le plus froid ?
% thermometre 25 ; 0 ; 15', 'mcq', '["B","A","C","pareil"]'::jsonb, 0, 'Dans le B, le rouge est le plus bas : 0 degré.', 12),
    ('5e5ce866-8085-5873-a5a1-67d13876aba4'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Lequel est vivant ?', 'mcq', '["le lapin","le caillou","la chaise","le vélo"]'::jsonb, 0, 'Le lapin naît, mange et grandit : il est vivant.', 1),
    ('b47bf77e-8c95-58e5-b59b-a54a0e092824'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Une voiture est vivante, car elle bouge.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Elle ne naît pas et ne grandit pas.', 2),
    ('548ebeeb-7fdd-55e3-8583-4df768252f00'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Une fleur est vivante.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Elle pousse et elle boit de l’eau.', 3),
    ('cd0edd2c-6e26-5e06-b5c2-0824927f575f'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Montre ce qui est vivant.
% image cle ; ballon ; canard ; livre', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'Le canard mange et grandit : il est vivant.', 4),
    ('76963d2a-c6ee-51e0-850e-a4737d03fe88'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Que fait un être vivant ?', 'mcq', '["il grandit","il roule","il sonne","il s’allume"]'::jsonb, 0, 'Un être vivant naît, grandit et meurt.', 5),
    ('553d51cb-ba8e-5075-8158-90b05f3c54d9'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Lequel n’est pas vivant ?', 'mcq', '["la pierre","la tortue","la rose","le poisson"]'::jsonb, 0, 'La pierre ne mange pas et ne grandit pas.', 6),
    ('e7fdd3ee-1522-524b-b40c-a577d26eb0f6'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Montre ce qui n’est pas vivant.
% image arbre ; abeille ; chien ; parapluie', 'mcq', '["D","A","B","C"]'::jsonb, 0, 'Le parapluie est un objet : il n’est pas vivant.', 7),
    ('45c6f211-ca38-51cd-a20b-78b67b4e110b'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'De quoi une plante a-t-elle besoin ?', 'mcq', '["d’eau","de viande","de piles","de bonbons"]'::jsonb, 0, 'Une plante a besoin d’eau et de lumière.', 8),
    ('35cba0b3-05d0-5278-ab2f-75b4dfdbcbe5'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Un arbre n’est pas vivant, il ne court pas.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Faux ! Il ne court pas, mais il grandit et il boit.', 9),
    ('2abf144a-818a-5105-abb5-7cdf995e5bbb'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Un robot marche et parle. Est-il vivant ?', 'mcq', '["non, c’est un objet","oui, il marche","oui, il parle","oui, il dort"]'::jsonb, 0, 'Il ne naît pas et ne grandit pas : c’est un objet.', 10),
    ('de765b02-9ccb-5c8d-99b5-fb1cde0d910b'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Léa oublie d’arroser sa plante. Que lui arrive-t-il ?', 'mcq', '["elle meurt","elle grandit","elle court","elle dort"]'::jsonb, 0, 'Sans eau, une plante ne peut pas vivre.', 11),
    ('2e430cbc-b35d-56be-bab0-c62d2c0fb762'::uuid, '0f44f716-0795-5813-a356-d041d05e5877'::uuid, 'Le poussin devient une poule. Il a…', 'mcq', '["grandi","fondu","gelé","roulé"]'::jsonb, 0, 'Un être vivant grandit : le poussin devient poule ou coq.', 12),
    ('f53f6a2d-833c-5f0f-9e8e-cd5b8f63a72a'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Lequel est une plante ?', 'mcq', '["la rose","le chat","la souris","l’abeille"]'::jsonb, 0, 'La rose a des racines, une tige et des feuilles.', 1),
    ('d6f47531-c34e-5a23-b0aa-b93ad0865a8b'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Qui a des plumes ?', 'mcq', '["la poule","le chien","le poisson","la vache"]'::jsonb, 0, 'La poule est un oiseau : elle a des plumes.', 2),
    ('f814a5b8-faad-5b67-9f8a-94b21cc461e9'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Le poisson vit dans l’eau.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il respire et nage dans l’eau.', 3),
    ('bd54cc76-2408-596d-aaf6-f37c86db3841'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Montre la plante.
% image tortue ; sapin ; lapin ; souris', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Le sapin est un arbre : c’est une plante.', 4),
    ('0dcc29f4-a463-530d-a0f6-44caa232de17'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Où sont les racines d’une fleur ?', 'mcq', '["sous la terre","sur la tige","dans le ciel","sur la feuille"]'::jsonb, 0, 'Les racines sont sous la terre, pour boire l’eau.', 5),
    ('9e84465f-66d5-5c05-b779-84bdfd752f8a'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Une plante marche pour chercher à manger.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, une plante reste à sa place.', 6),
    ('512ddc00-becf-55df-b4f6-c8d6aaa5fe3b'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Montre un animal qui vole.
% image cochon ; vache ; papillon ; tortue', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'Le papillon a des ailes : il vole.', 7),
    ('754efd9b-b52a-55b0-9eae-cd619bb3b35a'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Qui a des écailles ?', 'mcq', '["le poisson","le lapin","le canard","le chat"]'::jsonb, 0, 'Le poisson a des écailles. Le lapin et le chat ont des poils.', 8),
    ('562bd53c-1e05-5c7e-a54b-108467e1790e'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Qu’est-ce qui pousse d’abord ?', 'mcq', '["la racine","le fruit","la fleur","la feuille"]'::jsonb, 0, 'La graine fait d’abord une petite racine.', 9),
    ('9cd5cdfa-44c6-526f-8f66-b432d8a1edfd'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'La vache a des poils.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! La vache a des poils, comme le chien.', 10),
    ('75195ec4-fc89-515c-9de6-c0969e018e50'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Quelle plante donne des pommes ?', 'mcq', '["le pommier","le sapin","la rose","le blé"]'::jsonb, 0, 'Le pommier est l’arbre qui donne des pommes.', 11),
    ('bb755149-4315-54e0-9fa7-1e12ead03cb4'::uuid, '647e2780-0c15-512f-9a8f-212964ae8b86'::uuid, 'Quel animal sort d’un œuf ?', 'mcq', '["le canard","le chat","le cochon","la vache"]'::jsonb, 0, 'La cane pond des œufs : les canetons en sortent.', 12),
    ('60d095eb-0d58-5d6d-96e1-3de161d1b739'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Avec quoi entends-tu la musique ?', 'mcq', '["les oreilles","les yeux","le nez","les mains"]'::jsonb, 0, 'On entend avec les oreilles.', 1),
    ('c72e096d-5828-5e0f-aa2b-9a21e853b9f8'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Combien as-tu de sens ?', 'mcq', '["5","2","3","10"]'::jsonb, 0, 'La vue, l’ouïe, l’odorat, le goût, le toucher : 5.', 2),
    ('90e3b9b9-14f5-554b-bf48-93d23dca7faf'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Le nez sert à sentir les odeurs.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est avec le nez qu’on sent une fleur.', 3),
    ('61f78239-6b10-5f85-b046-4c71571e84ef'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Montre ce qui sert à voir.
% image main ; oreille ; oeil', 'mcq', '["C","A","B","A et B"]'::jsonb, 0, 'On voit avec les yeux.', 4),
    ('b963f286-d45f-54de-81ba-cae23c0d5d38'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Avec quoi goûtes-tu une glace ?', 'mcq', '["la langue","le nez","l’oreille","le pied"]'::jsonb, 0, 'La langue sent le sucré, le salé, l’acide et l’amer.', 5),
    ('9b92d234-c629-5c26-ad07-65b0b835ee0a'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'La jambe se plie au coude.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, la jambe se plie au genou. Le coude, c’est le bras.', 6),
    ('b733d272-a51d-5724-9963-42e5f0be1df0'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Le chat est doux. Quel sens le dit ?', 'mcq', '["le toucher","la vue","le goût","l’ouïe"]'::jsonb, 0, 'C’est la peau de ta main qui touche : le toucher.', 7),
    ('01914106-5290-5c1f-b2ed-850c8b015f0b'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Ça sent le gâteau ! Quel sens travaille ?', 'mcq', '["l’odorat","la vue","le toucher","l’ouïe"]'::jsonb, 0, 'L’odorat, c’est sentir avec le nez.', 8),
    ('36516b8c-801a-50f1-8c4c-2b77b7b6e5bb'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Que fais-tu si le son est trop fort ?', 'mcq', '["je le baisse","je le monte","je m’approche","je crie"]'::jsonb, 0, 'Un son trop fort abîme les oreilles.', 9),
    ('22b3e570-8146-54f3-98e2-2716265400c1'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'On peut regarder le soleil en face.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, jamais ! Le soleil peut abîmer les yeux.', 10),
    ('a2af8215-72e1-5e14-a0eb-99d35427032f'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Dans le noir, quel sens aide le moins ?', 'mcq', '["la vue","l’ouïe","le toucher","l’odorat"]'::jsonb, 0, 'Sans lumière, les yeux ne voient pas.', 11),
    ('893c0a6e-4b92-531e-be0c-9b808e32f834'::uuid, '5cbd660f-b59b-54ce-b24e-ab12ab988c3a'::uuid, 'Où est ton genou ?', 'mcq', '["au milieu de la jambe","au bout du bras","sur la tête","dans le dos"]'::jsonb, 0, 'Le genou plie la jambe en son milieu.', 12),
    ('d50cefb1-0ecc-5c87-bc04-3b2d77804797'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Que fais-tu avant de manger ?', 'mcq', '["je me lave les mains","je cours","je dors","je mets un manteau"]'::jsonb, 0, 'Laver les mains enlève les microbes.', 1),
    ('04a2007a-2e94-5811-9292-374be29bd6b2'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Quand te brosses-tu les dents ?', 'mcq', '["matin et soir","une fois par mois","jamais","à la récré"]'::jsonb, 0, 'Deux fois par jour : le matin et le soir.', 2),
    ('6dff37e9-f761-5877-ba75-d4f4df3a9404'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Dormir aide à grandir.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! La nuit, le corps se repose et grandit.', 3),
    ('dce701e0-9e55-5374-8e57-8b3b69283bac'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Montre un fruit.
% image bonbon ; pain ; banane ; gateau', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'La banane est un fruit : c’est bon pour grandir.', 4),
    ('bec61930-3b2f-5d74-bbd2-6c901040d48a'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Quel aliment faut-il manger rarement ?', 'mcq', '["les bonbons","les carottes","les pommes","le pain"]'::jsonb, 0, 'Les bonbons ont beaucoup de sucre. Un peu, de temps en temps.', 5),
    ('4de54ab4-7dd5-59bf-b185-37601a875c1e'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Les bonbons sont bons pour les dents.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Le sucre abîme les dents.', 6),
    ('cb58ec0f-3442-524d-b425-4ad8013815d6'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Une dent de lait tombe. Que se passe-t-il ?', 'mcq', '["une autre pousse","on reste sans dent","elle repart","on est malade"]'::jsonb, 0, 'Une dent plus grande pousse à la place.', 7),
    ('34fd1590-6e60-53e0-a5f5-16a1d7f8ae8a'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Pourquoi se laver les mains ?', 'mcq', '["pour les microbes","pour grandir vite","pour avoir chaud","pour jouer"]'::jsonb, 0, 'Le savon chasse les microbes qui rendent malade.', 8),
    ('8e7db359-4955-5860-aa82-019fd98415ca'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'On voit les microbes avec les yeux.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, ils sont trop petits. Il faut un microscope.', 9),
    ('c0b6d432-0553-537f-940a-07d73ddd60b0'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Que fais-tu quand tu tousses ?', 'mcq', '["je mets mon coude","je crie","je souffle fort","je montre ma langue"]'::jsonb, 0, 'Tousser dans le coude garde les microbes loin des autres.', 10),
    ('045c6b29-381e-508a-ad75-a31a9f041f89'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Sami est fatigué le matin. Que doit-il faire ?', 'mcq', '["dormir plus tôt","manger un bonbon","regarder la télé","crier"]'::jsonb, 0, 'Se coucher tôt donne une longue nuit.', 11),
    ('b78ad69f-305d-5419-9301-f7d7d008632f'::uuid, '01a901c2-c1ff-509e-96f2-abfbd0d31be8'::uuid, 'Quelle boisson est la meilleure pour la soif ?', 'mcq', '["l’eau","le soda","le sirop","le café"]'::jsonb, 0, 'L’eau, sans sucre, est la meilleure boisson.', 12),
    ('ebe5a0d4-09a1-552d-8813-05f432ef90bb'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'À quoi sert une clé ?', 'mcq', '["à ouvrir","à manger","à dormir","à écrire"]'::jsonb, 0, 'La clé ouvre et ferme une porte.', 1),
    ('6b5ca858-dfea-5caf-8d31-a5065e55f561'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Quel objet prends-tu quand il pleut ?', 'mcq', '["un parapluie","une règle","une fourchette","un ballon"]'::jsonb, 0, 'Le parapluie protège de la pluie.', 2),
    ('5bec79c2-3041-5743-a42a-b586a4a20939'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Un arbre est fabriqué par l’homme.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il pousse tout seul : il est naturel.', 3),
    ('73274c62-b55c-59e7-b7f3-008f12c5371f'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Montre l’objet qui sert à écrire.
% image velo ; crayon ; cle ; chapeau', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Le crayon sert à écrire et à dessiner.', 4),
    ('1d75f5bd-7248-526f-bf9c-1c63106a3842'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'En quoi est faite une vitre ?', 'mcq', '["en verre","en bois","en papier","en laine"]'::jsonb, 0, 'Le verre laisse passer la lumière.', 5),
    ('097b92a3-266f-5620-8c01-f775b2066cf0'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Une chaise peut être en bois.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le bois vient des arbres.', 6),
    ('5229f16d-a2e3-5f2d-a2d2-a64dfa6557f0'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Lequel est naturel ?', 'mcq', '["le caillou","le verre","le stylo","la chaise"]'::jsonb, 0, 'Le caillou n’est pas fabriqué. Les autres, si.', 7),
    ('d2cd9c8e-477b-5b93-b170-130bf4ef9452'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Pourquoi un manteau est-il en laine ?', 'mcq', '["pour tenir chaud","pour rouler","pour écrire","pour flotter"]'::jsonb, 0, 'La laine garde la chaleur.', 8),
    ('047b0fa8-e647-5a42-bb04-d1f7e979980d'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Montre ce qui n’est pas fabriqué.
% image livre ; avion ; fleur ; robe', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'La fleur pousse toute seule : elle est naturelle.', 9),
    ('ada5c833-7739-5ff3-8c03-d3a606f2dd80'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Un parapluie en papier, c’est une bonne idée.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Le papier mouillé se déchire.', 10),
    ('8a134c0a-8ccd-5f7c-a5c3-8d95efec6b61'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Quel objet aide à couper une feuille ?', 'mcq', '["les ciseaux","la gomme","la colle","la trousse"]'::jsonb, 0, 'Les ciseaux coupent le papier.', 11),
    ('1a654d46-6717-5fed-a624-4cf00770680d'::uuid, 'a24ee4ae-2e0d-5488-bb5d-08abe7529a73'::uuid, 'Avant le stylo, on écrivait avec une…', 'mcq', '["plume","fourchette","brosse","cuillère"]'::jsonb, 0, 'On trempait une plume d’oiseau dans l’encre.', 12)
  ) AS v(id, quiz_id, question, kind, options, correct_index, explanation, position)
-- Le quiz doit exister : si le NOT EXISTS ci-dessus a écarté un quiz (une
-- leçon en avait déjà un), ses questions ne partent pas dans le vide.
 WHERE EXISTS (SELECT 1 FROM public.quizzes qz WHERE qz.id = v.quiz_id)
ON CONFLICT (id) DO NOTHING;

-- 5. Sonde finale ----------------------------------------------------------
DO $$
DECLARE
  n_vides integer;
  n_chap  integer;
BEGIN
  SELECT count(*) INTO n_chap FROM public.chapters c
   JOIN public.subjects s ON s.id = c.subject_id
   WHERE s.slug IN ('anglais', 'emc', 'histoire-geo', 'sciences-technologie');
  SELECT count(*) INTO n_vides FROM public.subjects s
   WHERE s.slug IN ('anglais', 'emc', 'histoire-geo', 'sciences-technologie')
     AND NOT EXISTS (SELECT 1 FROM public.chapters c WHERE c.subject_id = s.id);
  IF n_vides > 0 THEN
    RAISE EXCEPTION 'Migration 671 incomplète : % matiere(s) encore sans chapitre', n_vides;
  END IF;
  RAISE NOTICE 'Migration 671 OK : % chapitres sur les matieres visees.', n_chap;
END $$;
