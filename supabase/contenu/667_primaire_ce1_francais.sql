-- =============================================================================
-- Studuel — Migration 667 : LE CE1 EN FRANÇAIS
--
-- ⚠️ FICHIER GÉNÉRÉ — ne pas éditer à la main.
--    Source : scripts/contenu/*.mjs
--    Regénérer : node scripts/seed-contenu.mjs --num 667 --modules francais-ce1-a,francais-ce1-b,francais-ce1-c --titre "LE CE1 EN FRANÇAIS"
--
-- Le primaire, lot CE1 : la phrase et ses groupes, les types de phrases, les classes de mots.
-- Le primaire, lot CE1 : les accords, le présent, l’imparfait, le futur, le passé composé.
-- Le primaire, lot CE1 : familles de mots, synonymes et contraires, catégories, orthographe, lecture.
--
-- Cette migration apporte : 19 chapitres, 19 leçons,
-- 19 quiz et 228 questions, sur 3 matières.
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
    ('5c185421-4dac-5846-96e9-b79ae59179a1'::uuid, 'francais', 'CE1', 'La phrase et ses groupes', 1, 'La phrase'),
    ('41683f88-85a7-5948-9cad-443b53f8ba33'::uuid, 'francais', 'CE1', 'Les trois types de phrases', 2, 'La phrase'),
    ('c76e69a9-c8ba-565c-aa2c-32b93aec9ce1'::uuid, 'francais', 'CE1', 'Phrases négatives et exclamatives', 3, 'La phrase'),
    ('f7cce493-3da8-5e8b-926d-54771a8db525'::uuid, 'francais', 'CE1', 'Noms et déterminants', 4, 'Les mots'),
    ('557cf6e7-d630-568b-b8e2-46212b7717ba'::uuid, 'francais', 'CE1', 'L’adjectif', 5, 'Les mots'),
    ('35ec7bb3-b22d-5b47-9e83-331bc77f9450'::uuid, 'francais', 'CE1', 'Le verbe', 6, 'Les mots'),
    ('7ddb7309-f311-5f55-ab29-a59b55f17157'::uuid, 'francais', 'CE1', 'Le pronom sujet', 7, 'Les mots'),
    ('197cf455-0c2e-5fa8-80a4-d30d33997cf5'::uuid, 'francais', 'CE1', 'Dans le groupe nominal', 8, 'Les accords'),
    ('fd7a2fcc-7a1e-5026-bda3-379156372e5d'::uuid, 'francais', 'CE1', 'Le verbe et son sujet', 9, 'Les accords'),
    ('04e95860-da54-5d61-954e-698c2de1c7cc'::uuid, 'francais', 'CE1', 'Infinitif, radical, terminaison', 10, 'La conjugaison'),
    ('3974b050-b516-5d00-bd1f-41735f7b5eae'::uuid, 'francais', 'CE1', 'Le présent', 11, 'La conjugaison'),
    ('ec455ff1-fb13-53c0-a817-a2f022bfca36'::uuid, 'francais', 'CE1', 'L’imparfait', 12, 'La conjugaison'),
    ('2d65592a-20a4-587e-9f34-7eac9a06412d'::uuid, 'francais', 'CE1', 'Le futur', 13, 'La conjugaison'),
    ('c581ea0b-8001-5cf8-ab0e-382a2745792b'::uuid, 'francais', 'CE1', 'Le passé composé', 14, 'La conjugaison'),
    ('65dec29a-4e5d-5d41-8dc2-bb39ac673aef'::uuid, 'francais', 'CE1', 'Familles de mots', 15, 'Le vocabulaire et l’orthographe'),
    ('1bb6ef56-702f-528f-b1af-0da93cccc58e'::uuid, 'francais', 'CE1', 'Synonymes et contraires', 16, 'Le vocabulaire et l’orthographe'),
    ('8ee2dc2a-4019-5177-a82d-6f3085aee6b9'::uuid, 'francais', 'CE1', 'Ranger les mots', 17, 'Le vocabulaire et l’orthographe'),
    ('9f960869-4b95-5a29-9f45-bcc02e568d85'::uuid, 'francais', 'CE1', 'L’orthographe des mots', 18, 'Le vocabulaire et l’orthographe'),
    ('6df32f8b-3309-509f-8a5e-64a8366d0516'::uuid, 'francais', 'CE1', 'Comprendre un texte', 19, 'La lecture')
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
    ('5c185421-4dac-5846-96e9-b79ae59179a1'::uuid, 'La phrase'),
    ('41683f88-85a7-5948-9cad-443b53f8ba33'::uuid, 'La phrase'),
    ('c76e69a9-c8ba-565c-aa2c-32b93aec9ce1'::uuid, 'La phrase'),
    ('f7cce493-3da8-5e8b-926d-54771a8db525'::uuid, 'Les mots'),
    ('557cf6e7-d630-568b-b8e2-46212b7717ba'::uuid, 'Les mots'),
    ('35ec7bb3-b22d-5b47-9e83-331bc77f9450'::uuid, 'Les mots'),
    ('7ddb7309-f311-5f55-ab29-a59b55f17157'::uuid, 'Les mots'),
    ('197cf455-0c2e-5fa8-80a4-d30d33997cf5'::uuid, 'Les accords'),
    ('fd7a2fcc-7a1e-5026-bda3-379156372e5d'::uuid, 'Les accords'),
    ('04e95860-da54-5d61-954e-698c2de1c7cc'::uuid, 'La conjugaison'),
    ('3974b050-b516-5d00-bd1f-41735f7b5eae'::uuid, 'La conjugaison'),
    ('ec455ff1-fb13-53c0-a817-a2f022bfca36'::uuid, 'La conjugaison'),
    ('2d65592a-20a4-587e-9f34-7eac9a06412d'::uuid, 'La conjugaison'),
    ('c581ea0b-8001-5cf8-ab0e-382a2745792b'::uuid, 'La conjugaison'),
    ('65dec29a-4e5d-5d41-8dc2-bb39ac673aef'::uuid, 'Le vocabulaire et l’orthographe'),
    ('1bb6ef56-702f-528f-b1af-0da93cccc58e'::uuid, 'Le vocabulaire et l’orthographe'),
    ('8ee2dc2a-4019-5177-a82d-6f3085aee6b9'::uuid, 'Le vocabulaire et l’orthographe'),
    ('9f960869-4b95-5a29-9f45-bcc02e568d85'::uuid, 'Le vocabulaire et l’orthographe'),
    ('6df32f8b-3309-509f-8a5e-64a8366d0516'::uuid, 'La lecture')
  ) AS v(id, theme)
 WHERE c.id = v.id AND c.theme IS DISTINCT FROM v.theme;

-- 2. Leçons ----------------------------------------------------------------
INSERT INTO public.lessons (id, chapter_id, title, content, position) VALUES
  ('1467932c-2a55-5c48-b91c-ed741ad3b22b', '5c185421-4dac-5846-96e9-b79ae59179a1', 'Découpe la phrase en morceaux', E'Une phrase, c’est comme un petit train. Chaque wagon a son rôle.\n\n% phrase [Le chat|sujet] [mange|verbe] [une souris|complément].\n\n## Le sujet\nIl dit **de qui on parle**. Pose la question : qui est-ce qui mange ?\n\n= C’est le chat qui mange.\n\n## Le verbe\nIl dit **ce qu’on fait**. C’est le moteur du train. Sans lui, rien n’avance !\n\n## Le complément\nIl donne des **détails** : quoi, où, quand.\n\n% phrase [Zoé|sujet] [dort|verbe] [dans son lit|complément].\n\n!> Le sujet n’est pas toujours un seul mot. Le gros chien de Tom, c’est un seul groupe !\n\n> Qui ? Le sujet. Fait quoi ? Le verbe. Les détails ? Le complément.', 1),
  ('26a76700-d681-5c82-88c6-8632cbe4dbe9', '41683f88-85a7-5948-9cad-443b53f8ba33', 'Je raconte, je demande, j’ordonne', E'Une phrase peut servir à trois choses.\n\n% texte Tu viens. / Tu viens ? / Viens !\n\n## Raconter\nLa phrase **déclarative** raconte ou explique. Elle finit par un point.\n\n= Tom range sa chambre.\n\n## Demander\nLa phrase **interrogative** pose une question. Elle finit par un point d’interrogation.\n\n= Est-ce que Tom range sa chambre ?\n\n## Donner un ordre\nLa phrase **impérative** donne un ordre ou un conseil. Elle finit par un point ou un point d’exclamation.\n\n= Range ta chambre !\n\nTu as vu ? Dans un ordre, **on ne dit pas tu**.\n\n!> Une question peut commencer par où, quand, qui, comment ou pourquoi.\n\n> Déclarative : je raconte. Interrogative : je demande. Impérative : j’ordonne.', 1),
  ('f3ee87b5-c1b1-5cc6-8b43-d04d699a949d', 'c76e69a9-c8ba-565c-aa2c-32b93aec9ce1', 'Non, non ! Oh, super !', E'## Dire non\nPour dire non, deux petits mots **encadrent le verbe**.\n\n% phrase Tom [ne|négation] mange [pas|négation].\n\n| On dit | Ça veut dire |\n| ne… pas | non |\n| ne… plus | c’est fini |\n| ne… jamais | pas une seule fois |\n| ne… rien | aucune chose |\n\nDevant une voyelle, ne devient **n’** : il n’a pas faim.\n\n## Montrer une émotion\nLa phrase **exclamative** montre la joie, la peur ou la surprise. Elle finit par un point d’exclamation.\n\n= Quel beau dessin !\n\n!> N’oublie pas le ne ! On écrit : je ne veux pas.\n\n> Négative : ne… pas autour du verbe. Exclamative : une émotion et un point d’exclamation.', 1),
  ('27b4405d-7d35-58ab-9402-9606b2bb0d38', 'f7cce493-3da8-5e8b-926d-54771a8db525', 'Le nom et son petit guide', E'## Le nom commun\nIl nomme une **personne**, un **animal**, une **chose**, et même une émotion : la joie, la peur.\n\n% image canard ; voiture ; couronne\n\n## Le nom propre\nIl nomme quelqu’un ou un lieu unique. Il prend toujours une **majuscule**.\n\n= Awa, Marseille, la France\n\n## Le déterminant\nC’est le **petit guide** du nom. Il marche devant.\n\n% phrase [une|déterminant] [tortue|nom]   [mes|déterminant] [billes|nom]\n\n| Les déterminants |\n| un, une, des |\n| le, la, les, l’ |\n| mon, ta, ses, notre |\n| ce, cette, ces |\n\n!> Paris prend une majuscule, mais la ville n’en prend pas.\n\n> Le nom dit qui ou quoi. Le déterminant marche devant lui.', 1),
  ('4d5893a8-aafd-5bf2-81bf-f1573d3dcd9a', '557cf6e7-d630-568b-b8e2-46212b7717ba', 'Le mot qui met de la couleur', E'Lina a perdu son chat. Elle dit : c’est un chat. Mais lequel ?\n\nElle ajoute : c’est un **petit** chat **noir**. Maintenant, on sait !\n\n## À quoi sert l’adjectif ?\nL’**adjectif** dit **comment** est le nom.\n\n% phrase un [petit|adjectif] [chat|nom] [noir|adjectif]\n\n## Où se cache-t-il ?\nIl peut être **avant** le nom, ou **après**.\n\n- un **grand** sapin\n- un sapin **vert**\n\n## Le truc\nOn peut enlever l’adjectif. La phrase reste juste, mais elle est moins précise.\n\n!> Ne confonds pas. Le bleu, c’est un nom. Un ballon bleu, là, c’est un adjectif !\n\n> L’adjectif dit comment est la personne, l’animal ou la chose.', 1),
  ('a7703ea3-2975-592a-9937-4fac407c1c35', '35ec7bb3-b22d-5b47-9e83-331bc77f9450', 'Le moteur de la phrase', E'Sans moteur, la voiture n’avance pas. Sans verbe, la phrase non plus !\n\n% image voiture\n\n## À quoi il sert\nLe **verbe** dit ce qu’on fait : sauter, lire. Il dit aussi comment on est : **être** content.\n\n## Deux trucs pour le trouver\n1. J’essaie avec **ne… pas**. Le mot au milieu, c’est le verbe.\n2. Je change le **temps**. Le mot qui change, c’est le verbe.\n\n% phrase Le chien ne [mange|verbe] pas.\n\n~ Hier, il mangeait. → Maintenant, il mange. → Demain, il mangera.\n\n!> Être et avoir sont aussi des verbes. Dans : Tom est grand, le verbe, c’est est.\n\n> Le verbe, c’est le mot qui change quand on change le temps.', 1),
  ('1a520348-bedd-5bca-92dd-b916df53ef8e', '7ddb7309-f311-5f55-ab29-a59b55f17157', 'Les remplaçants', E'Au foot, un joueur fatigué sort. Un **remplaçant** entre. Dans la phrase, c’est pareil !\n\n% phrase [Léa|sujet] court. [Elle|pronom sujet] gagne !\n\nOn ne répète pas Léa. On dit **elle**. C’est un **pronom sujet**.\n\n## Les neuf pronoms\n| Un seul | Plusieurs |\n| je | nous |\n| tu | vous |\n| il, elle, on | ils, elles |\n\n## Lequel choisir ?\n- Le chat : **il**\n- La souris : **elle**\n- Les chats : **ils**\n- Les souris : **elles**\n\n!> Tom et Léa, c’est ils. Dès qu’il y a un garçon, on dit ils !\n\n> Le pronom remplace le nom, pour ne pas répéter.', 1),
  ('00156ea9-27d8-5103-b018-7f19ecf7b545', '197cf455-0c2e-5fa8-80a4-d30d33997cf5', 'Le nom, c’est le chef !', E'Les canetons imitent leur maman. Dans un groupe, les mots imitent le **nom**. On dit qu’ils **s’accordent**.\n\n% image canard\n\n## Masculin ou féminin\nAu **féminin**, l’adjectif prend souvent un **e**.\n\n% mot un petit lapin ; une petit[e] souris\n\n## Un ou plusieurs\nAu **pluriel**, le nom et l’adjectif prennent un **s**.\n\n% mot des petit[s] lapin[s]\n\n| | Un seul | Plusieurs |\n| masculin | un chat noir | des chats noirs |\n| féminin | une robe noire | des robes noires |\n\n!> Le s ne s’entend pas. Regarde le déterminant : des, les, mes, ces !\n\n> Le nom est le chef. Le déterminant et l’adjectif s’accordent avec lui.', 1),
  ('e787e849-fb64-57fa-a58d-c61e8d79565d', 'fd7a2fcc-7a1e-5026-bda3-379156372e5d', 'Le sujet commande', E'Le sujet, c’est le chef d’orchestre. Le verbe le suit !\n\n## Un seul, ou plusieurs\n% phrase [Le chat|sujet] [joue|verbe].\n\n% phrase [Les chats|sujet] [jouent|verbe].\n\nOn n’entend pas la différence. Mais on l’écrit : **nt** quand il y en a plusieurs.\n\n## La méthode\n1. Je trouve le verbe.\n2. Je demande : qui est-ce qui ?\n3. Je remplace par il ou ils.\n\n= Mes amis chantent : ils chantent\n\n!> Au pluriel, le nom prend s, mais le verbe prend nt. Les chiens, ils aboient !\n\n> Un seul : je joue avec il. Plusieurs : je joue avec ils, et j’écris nt.', 1),
  ('6560ab55-72e0-5a9b-8a90-861247639b19', '04e95860-da54-5d61-954e-698c2de1c7cc', 'Le verbe a un nom et un costume', E'Je chante, tu chantes, ils chanteront. C’est toujours le même verbe : **chanter** !\n\n## L’infinitif\nC’est le **nom du verbe**. On le trouve dans le dictionnaire. Pour le trouver, je dis : **il faut…**\n\n= nous jouons : il faut jouer\n\n## Le radical et la terminaison\nLe verbe a deux parties.\n\n% phrase nous [chant|radical][ons|terminaison]\n\n- Le **radical** reste pareil.\n- La **terminaison** change de costume.\n\n% famille chant : je chante ; nous chantons ; vous chantez\n\n!> Les verbes en er comme chanter sont du premier groupe. Mais pas aller !\n\n> L’infinitif, c’est le nom du verbe. Le radical reste, la terminaison change.', 1),
  ('b1ae9762-c9a9-5778-b44b-99dba43fd2b4', '3974b050-b516-5d00-bd1f-41735f7b5eae', 'Maintenant, je joue !', E'Que fais-tu **maintenant** ? Tu écoutes Marcel ! C’est le **présent**.\n\n## Les verbes en er\nJ’enlève er, et j’ajoute la terminaison.\n\n% mot je jou[e] ; tu jou[es] ; elle jou[e]\n\n% mot nous jou[ons] ; vous jou[ez] ; ils jou[ent]\n\n## Être et avoir\n| Qui ? | Être | Avoir |\n| je, j’ | suis | ai |\n| tu | es | as |\n| il, elle | est | a |\n| nous | sommes | avons |\n| vous | êtes | avez |\n| ils, elles | sont | ont |\n\n!> Avec tu, il y a un s : tu joues, tu es, tu as !\n\n> Présent des verbes en er : e, es, e, ons, ez, ent.', 1),
  ('5d50207f-40da-521c-9496-7d58d7be36e3', 'ec455ff1-fb13-53c0-a817-a2f022bfca36', 'Quand j’étais petit', E'**Avant**, tu étais un bébé. Tu ne parlais pas. Tu dormais beaucoup. C’est l’**imparfait** !\n\n## À quoi il sert\nIl raconte le **passé** : ce qui durait, ou ce qu’on faisait souvent.\n\n## Les terminaisons\nElles sont les mêmes pour **tous les verbes**.\n\n% mot je jou[ais] ; tu jou[ais] ; il jou[ait]\n\n% mot nous jou[ions] ; vous jou[iez] ; ils jou[aient]\n\n## Être et avoir\n| Être | Avoir |\n| j’étais | j’avais |\n| il était | il avait |\n| nous étions | nous avions |\n| ils étaient | ils avaient |\n\n!> Je jouais, il jouait, ils jouaient : on entend pareil, mais on écrit autrement !\n\n> À l’imparfait : ais, ais, ait, ions, iez, aient.', 1),
  ('a568f117-897a-5475-a221-c369c5cdc5b9', '2d65592a-20a4-587e-9f34-7eac9a06412d', 'Demain, je volerai !', E'**Demain**, que feras-tu ? Le **futur** raconte ce qui va arriver.\n\n% image avion\n\n## Les verbes en er\nJe garde **tout le verbe** : jouer. Puis j’ajoute la terminaison.\n\n% mot je jouer[ai] ; tu jouer[as] ; il jouer[a]\n\n% mot nous jouer[ons] ; vous jouer[ez] ; ils jouer[ont]\n\n## Être et avoir\n| Être | Avoir |\n| je serai | j’aurai |\n| tu seras | tu auras |\n| il sera | il aura |\n| nous serons | nous aurons |\n\n!> N’oublie pas le e qu’on n’entend pas : je jouerai, il pliera.\n\n> Au futur : le verbe en entier, plus ai, as, a, ons, ez, ont.', 1),
  ('870c29e4-cc4f-5485-870b-d6b1b8ba58d9', 'c581ea0b-8001-5cf8-ab0e-382a2745792b', 'Deux mots pour un verbe', E'Ouf, **c’est fini** ! J’ai rangé ma chambre. Le **passé composé** raconte une action terminée.\n\n## Deux mots\nIl est composé de deux mots.\n\n% phrase J’ [ai|avoir] [rangé|verbe en é] ma chambre.\n\n1. Le verbe **avoir** au présent.\n2. Le verbe qui finit par **é**.\n\n| Qui ? | Passé composé |\n| j’ | ai joué |\n| tu | as joué |\n| il, elle | a joué |\n| nous | avons joué |\n| vous | avez joué |\n| ils, elles | ont joué |\n\n## Être et avoir\n= j’ai été malade, j’ai eu froid\n\n!> On écrit : j’ai mangé, avec é. Jamais : j’ai manger !\n\n> Passé composé : avoir au présent, plus le verbe en é.', 1),
  ('7c067e3c-d322-5eff-aef6-d1e011fde42f', '65dec29a-4e5d-5d41-8dc2-bb39ac673aef', 'La machine à fabriquer des mots', E'Avec un mot, on peut en fabriquer plein d’autres. C’est une **famille** !\n\n% famille chant : chant ; chanter ; chanteur ; chantonner\n\nLe morceau qui reste pareil s’appelle le **radical**.\n\n## Le préfixe : devant\n| Préfixe | Sens | Exemple |\n| re | encore | refaire |\n| dé | le contraire | défaire |\n| para | contre | parapluie |\n| multi | plusieurs | multicolore |\n\n% image parapluie\n\n## Le suffixe : derrière\n- **eur** ou **euse** : la personne qui fait. Une danseuse.\n- **ette** : tout petit. Une fillette.\n\n!> Attention aux faux cousins ! Le chat et le château ne sont pas de la même famille.\n\n> Préfixe devant, suffixe derrière, et le radical au milieu.', 1),
  ('032f9503-7bd1-5a8c-be01-5696e64f0a85', '1bb6ef56-702f-528f-b1af-0da93cccc58e', 'Les jumeaux et les opposés', E'Tom raconte : la voiture est belle. La voiture est rapide. La voiture est bleue. Oh, que de **voitures** !\n\n## Les synonymes\nPour ne pas répéter, on prend un **synonyme**. Il veut dire presque pareil.\n\n% image voiture\n\n= la voiture, l’auto, l’automobile\n\n## Les contraires\nIls disent **l’inverse**.\n\n| Un mot | Son contraire |\n| propre | sale |\n| facile | difficile |\n| monter | descendre |\n\nOn en fabrique avec **in**, **im** ou **dé**.\n\n% mot [in]visible ; [im]poli ; [dé]monter\n\n!> Un synonyme doit aller dans la phrase. Relis-la toujours !\n\n> Synonymes : presque pareil. Contraires : l’inverse.', 1),
  ('a91d6ca2-d33b-581d-944c-2a0a7979a75e', '8ee2dc2a-4019-5177-a82d-6f3085aee6b9', 'Chaque mot à sa place', E'Ta chambre est en désordre ? On range ! Les mots aussi se rangent.\n\n## Le mot étiquette\nPomme, poire, fraise : ce sont tous des **fruits**. Fruit est le **mot étiquette**.\n\n% image pomme ; poire ; fraise ; citron\n\n| Mot étiquette | Mots rangés dedans |\n| animal | lapin, souris |\n| véhicule | vélo, avion |\n| vêtement | robe, chapeau |\n\n## L’ordre alphabétique\nC’est l’ordre du **dictionnaire**. Je regarde la première lettre. Si c’est la même, je regarde la **deuxième**.\n\n% mot b[a]teau ; b[i]lle ; b[o]nbon\n\n!> On ne range pas du plus court au plus long !\n\n> Même première lettre ? Je regarde la deuxième !', 1),
  ('16e4fb23-4178-5f9d-ad08-40fa4f148863', '9f960869-4b95-5a29-9f45-bcc02e568d85', 'Les détectives des lettres', E'Pour bien écrire, il faut être un détective !\n\n% mot v[é]lo ; m[è]re ; f[ê]te\n\n## Les accents\n- L’accent **aigu** : le vélo.\n- L’accent **grave** : la mère.\n- L’accent **circonflexe** : la fête.\n\n## La lettre c\nDevant a, o et u, je mets une **cédille** pour qu’elle siffle.\n\n% mot gar[ç]on ; le[ç]on ; [c]itron\n\n## Les lettres muettes\nJe cherche un mot de la famille.\n\n= un lit, la literie ; froid, froide\n\n## Les mots invariables\nToujours, jamais, avec, dans : ils s’écrivent **toujours pareil**.\n\n!> Devant m, b et p, j’écris m : une jambe, une lampe.\n\n> Je cherche l’accent, la cédille et la lettre cachée.', 1),
  ('ac2f4565-e845-5d08-8e2a-3b31ef7b48ce', '6df32f8b-3309-509f-8a5e-64a8366d0516', 'Le détective de la lecture', E'Lis ce texte tout seul, sans te presser.\n\n% texte Samedi, Lou entend un bruit dans le jardin. / Elle prend sa lampe et sort. / Deux yeux brillent sous le sapin. / Miaou ! Lou sourit. / Elle court chercher du lait.\n\n## Les réponses écrites\n- **Qui ?** Lou.\n- **Quand ?** Samedi.\n- **Où ?** Dans le jardin.\n\n## Les réponses cachées\nQui est sous le sapin ? Le texte ne le dit pas. Cherche les **indices** !\n\n~ deux yeux → miaou → du lait\n\n% image chaton\n\nC’est un **chat** !\n\n!> Ne devine pas au hasard. Montre du doigt le mot qui t’aide.\n\n> Je lis, je cherche les indices, et je vérifie dans le texte.', 1)
ON CONFLICT DO NOTHING;

-- 3. Quiz ------------------------------------------------------------------
-- Double garde : ON CONFLICT (id) protège du rejeu, et le NOT EXISTS protège
-- la leçon d’un SECOND quiz venu d’ailleurs — le hub de leçon lit son quiz en
-- .maybeSingle(), deux quiz feraient lever « multiple rows » à de vrais élèves.
INSERT INTO public.quizzes (id, title, subject, grade_level, chapter, is_free, lesson_id)
SELECT v.id, v.title, v.subject, v.grade_level, v.chapter, true, l.id
  FROM (VALUES
    ('0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quiz — Découpe la phrase en morceaux', 'Français', 'CE1', 'La phrase et ses groupes', '1467932c-2a55-5c48-b91c-ed741ad3b22b'::uuid),
    ('0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Quiz — Je raconte, je demande, j’ordonne', 'Français', 'CE1', 'Les trois types de phrases', '26a76700-d681-5c82-88c6-8632cbe4dbe9'::uuid),
    ('6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Quiz — Non, non ! Oh, super !', 'Français', 'CE1', 'Phrases négatives et exclamatives', 'f3ee87b5-c1b1-5cc6-8b43-d04d699a949d'::uuid),
    ('f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Quiz — Le nom et son petit guide', 'Français', 'CE1', 'Noms et déterminants', '27b4405d-7d35-58ab-9402-9606b2bb0d38'::uuid),
    ('106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quiz — Le mot qui met de la couleur', 'Français', 'CE1', 'L’adjectif', '4d5893a8-aafd-5bf2-81bf-f1573d3dcd9a'::uuid),
    ('634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Quiz — Le moteur de la phrase', 'Français', 'CE1', 'Le verbe', 'a7703ea3-2975-592a-9937-4fac407c1c35'::uuid),
    ('b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Quiz — Les remplaçants', 'Français', 'CE1', 'Le pronom sujet', '1a520348-bedd-5bca-92dd-b916df53ef8e'::uuid),
    ('1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Quiz — Le nom, c’est le chef !', 'Français', 'CE1', 'Dans le groupe nominal', '00156ea9-27d8-5103-b018-7f19ecf7b545'::uuid),
    ('683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Quiz — Le sujet commande', 'Français', 'CE1', 'Le verbe et son sujet', 'e787e849-fb64-57fa-a58d-c61e8d79565d'::uuid),
    ('d4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quiz — Le verbe a un nom et un costume', 'Français', 'CE1', 'Infinitif, radical, terminaison', '6560ab55-72e0-5a9b-8a90-861247639b19'::uuid),
    ('4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Quiz — Maintenant, je joue !', 'Français', 'CE1', 'Le présent', 'b1ae9762-c9a9-5778-b44b-99dba43fd2b4'::uuid),
    ('6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Quiz — Quand j’étais petit', 'Français', 'CE1', 'L’imparfait', '5d50207f-40da-521c-9496-7d58d7be36e3'::uuid),
    ('cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Quiz — Demain, je volerai !', 'Français', 'CE1', 'Le futur', 'a568f117-897a-5475-a221-c369c5cdc5b9'::uuid),
    ('0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Quiz — Deux mots pour un verbe', 'Français', 'CE1', 'Le passé composé', '870c29e4-cc4f-5485-870b-d6b1b8ba58d9'::uuid),
    ('72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Quiz — La machine à fabriquer des mots', 'Français', 'CE1', 'Familles de mots', '7c067e3c-d322-5eff-aef6-d1e011fde42f'::uuid),
    ('81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quiz — Les jumeaux et les opposés', 'Français', 'CE1', 'Synonymes et contraires', '032f9503-7bd1-5a8c-be01-5696e64f0a85'::uuid),
    ('12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Quiz — Chaque mot à sa place', 'Français', 'CE1', 'Ranger les mots', 'a91d6ca2-d33b-581d-944c-2a0a7979a75e'::uuid),
    ('99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Quiz — Les détectives des lettres', 'Français', 'CE1', 'L’orthographe des mots', '16e4fb23-4178-5f9d-ad08-40fa4f148863'::uuid),
    ('60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Quiz — Le détective de la lecture', 'Français', 'CE1', 'Comprendre un texte', 'ac2f4565-e845-5d08-8e2a-3b31ef7b48ce'::uuid)
  ) AS v(id, title, subject, grade_level, chapter, lesson_id)
  JOIN public.lessons l ON l.id = v.lesson_id
 WHERE NOT EXISTS (SELECT 1 FROM public.quizzes qz WHERE qz.lesson_id = l.id)
ON CONFLICT (id) DO NOTHING;

-- 4. Questions -------------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, kind, options, correct_index, explanation, position)
SELECT v.id, v.quiz_id, v.question, v.kind, v.options, v.correct_index, v.explanation, v.position
  FROM (VALUES
    ('a7e67368-0c14-559a-97ce-c036473d2436'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quel est le verbe ?
% texte Le lapin saute.', 'mcq', '["saute","Le","lapin","Le lapin"]'::jsonb, 0, 'Que fait le lapin ? Il saute.', 1),
    ('52dbb351-6bf1-5bfd-bd54-c9ecdee2f5d9'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quel est le sujet ?
% texte Lina dessine une maison.', 'mcq', '["Lina","dessine","une","maison"]'::jsonb, 0, 'Qui est-ce qui dessine ? C’est Lina.', 2),
    ('1cd06d79-319c-5ae8-b533-cd766bdf8ac6'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Le verbe dit ce qu’on fait.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le verbe, c’est le moteur de la phrase.', 3),
    ('266965f2-1999-5b81-b844-3c295bac9965'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quel est le sujet ?
% texte Les oiseaux chantent.', 'mcq', '["Les oiseaux","chantent","oiseaux chantent","Les"]'::jsonb, 0, 'Qui est-ce qui chante ? Les oiseaux.', 4),
    ('70412ad6-e8a6-57b6-977e-45166ef8b188'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Pour trouver le sujet, on demande…', 'mcq', '["Qui est-ce qui ?","Où est-ce que ?","C’est quand ?","Combien de ?"]'::jsonb, 0, 'On demande : qui est-ce qui ? Et on trouve le sujet.', 5),
    ('878188db-d7c2-5b98-b15a-6071a61c6b24'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Le sujet est toujours un seul mot.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Le petit chat noir, c’est un sujet de quatre mots.', 6),
    ('76917319-c518-53bf-8ca4-480a28fa7a0b'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quel est le sujet ?
% texte Le gros chien de Tom dort.', 'mcq', '["Le gros chien de Tom","chien de Tom","Tom dort","Le gros chien"]'::jsonb, 0, 'Qui est-ce qui dort ? Le gros chien de Tom. On prend tout le groupe.', 7),
    ('14e673cc-14a9-5108-a353-829d3cfb2af1'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quel groupe dit où ça se passe ?
% texte Sami joue dans le jardin.', 'mcq', '["dans le jardin","Sami","joue","Sami joue"]'::jsonb, 0, 'Dans le jardin dit où. C’est un complément.', 8),
    ('535dca6a-bc16-5e18-8b4c-85e702e5883b'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quel est le verbe ?
% texte Ce matin, papa prépare un gâteau.', 'mcq', '["prépare","papa","matin","gâteau"]'::jsonb, 0, 'Que fait papa ? Il prépare.', 9),
    ('bc58ddaa-6543-5e49-a266-3c460ca02dd5'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Quelle phrase a un complément ?', 'mcq', '["Awa lit un livre.","Awa lit.","Le chat dort.","Il pleut."]'::jsonb, 0, 'Awa lit quoi ? Un livre. C’est le complément.', 10),
    ('3bb6e806-9623-5762-b740-89fb31252a00'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Dans la phrase, tous les jours dit quand.
% texte Tous les jours, Noé court.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est un complément qui dit quand.', 11),
    ('833363e6-dc3c-52bd-a976-42842061db1c'::uuid, '0fa7ef87-39dd-5d0f-ace0-a20382713cc3'::uuid, 'Par quoi on peut remplacer le sujet ?
% texte Ma sœur arrive.', 'mcq', '["Elle","Il","Nous","Je"]'::jsonb, 0, 'Ma sœur, c’est elle : elle arrive.', 12),
    ('6e6c1f9b-d02a-5f61-a2ca-e58697b723d5'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Cette phrase sert à quoi ?
% texte Quel âge as-tu ?', 'mcq', '["poser une question","raconter","donner un ordre","dire non"]'::jsonb, 0, 'Elle finit par un point d’interrogation : elle pose une question.', 1),
    ('9ea51215-5b08-5cac-abd1-697c3f1a8b3f'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Cette phrase sert à quoi ?
% texte Ferme la porte !', 'mcq', '["donner un ordre","raconter","poser une question","dire merci"]'::jsonb, 0, 'On demande de faire quelque chose : c’est un ordre.', 2),
    ('799f18d7-5c18-58b3-ad04-00d6f54444d9'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Une phrase déclarative raconte.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Comme : Le chat dort.', 3),
    ('3bee24a8-1898-5767-b1e3-3998374fb8cf'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Cette phrase est de quel type ?
% texte Le bateau avance vite.', 'mcq', '["déclarative","interrogative","impérative","négative"]'::jsonb, 0, 'Elle raconte quelque chose : elle est déclarative.', 4),
    ('4df6261b-0974-5a46-accb-33cf9c1805ec'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Quelle phrase pose une question ?', 'mcq', '["Où habites-tu ?","J’habite ici.","Viens ici !","Il habite à Lyon."]'::jsonb, 0, 'Où habites-tu ? On attend une réponse.', 5),
    ('043e2b56-1423-5b1e-a812-35050160c069'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Une phrase interrogative donne un ordre.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Elle pose une question. L’ordre, c’est la phrase impérative.', 6),
    ('9862c4d4-87a2-5a3e-bdd9-28c9ee05aabb'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Quelle phrase est impérative ?', 'mcq', '["Mets ton manteau.","Tu mets ton manteau.","Mets-tu ton manteau ?","Il met son manteau."]'::jsonb, 0, 'On donne un ordre, et on ne dit pas tu.', 7),
    ('6f4f2ee4-47d6-59a0-91e1-c35655fe6605'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Lis. Quel point faut-il mettre ?
% texte Pourquoi ris-tu', 'mcq', '["?",".","!",","]'::jsonb, 0, 'Pourquoi annonce une question : on met un point d’interrogation.', 8),
    ('bb321ce7-491c-504d-997f-1edce0c7ad79'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, '___ viens-tu ? À midi.', 'mcq', '["Quand","Où","Qui","Comment"]'::jsonb, 0, 'On répond : à midi. La question commence par quand.', 9),
    ('be853a4a-40e0-5145-9561-3bc732fa0556'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Change en ordre : Tu manges ta soupe.', 'mcq', '["Mange ta soupe !","Manges-tu ta soupe ?","Tu as mangé ta soupe.","Il mange ta soupe."]'::jsonb, 0, 'Dans un ordre, on enlève tu : Mange ta soupe !', 10),
    ('367f001a-55e4-5633-8cd0-6b4403eb468b'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'Cette phrase est interrogative.
% texte Est-ce que tu as faim ?', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Est-ce que annonce une question.', 11),
    ('a56e4c9f-b32b-5ce0-a2a4-e1c26391e258'::uuid, '0a28e8d6-9fd3-5eec-95ee-d880b631243d'::uuid, 'La réponse est : Je m’appelle Jade. Quelle est la question ?', 'mcq', '["Comment t’appelles-tu ?","Où habites-tu ?","Quel âge as-tu ?","Qui est là-bas ?"]'::jsonb, 0, 'Elle dit son prénom. On a demandé : Comment t’appelles-tu ?', 12),
    ('4ca8fcdc-b8e2-503c-b9e2-cd43bff56d9c'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Cette phrase est négative.
% texte Le chien n’aboie pas.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On voit n’ et pas autour du verbe.', 1),
    ('9ce2e43f-21b4-54f1-9b34-d48d71a7fdb7'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Quelle phrase dit non ?', 'mcq', '["Je ne dors pas.","Je dors bien.","Je dors tard.","Je dors ici."]'::jsonb, 0, 'On voit ne et pas : la phrase est négative.', 2),
    ('92f54633-1901-508b-ad23-e3da84acd7c1'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Je ne mange ___.', 'mcq', '["pas","ne","non","par"]'::jsonb, 0, 'On encadre le verbe : ne mange pas.', 3),
    ('c55deff2-ad79-5ca3-af03-00454fe00db9'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Quelle phrase montre une émotion ?', 'mcq', '["Comme c’est beau !","C’est une fleur.","Où est la fleur ?","La fleur est là."]'::jsonb, 0, 'On s’exclame : comme c’est beau !', 4),
    ('f6353f33-2ddc-5001-b2d8-0059dd1e8fd5'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Quel est le contraire de : Il pleut ?', 'mcq', '["Il ne pleut pas.","Il pleut encore.","Il pleut beaucoup.","Il a plu."]'::jsonb, 0, 'On ajoute ne et pas autour du verbe.', 5),
    ('0ae081c1-beea-5273-a70c-bfa61d96b8c8'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Cette phrase est exclamative.
% texte La table est ronde.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Elle raconte, sans émotion. Elle finit par un point.', 6),
    ('f1297398-e6d0-506c-b4c2-dd21ed7a9de1'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Je n’ai plus de bonbons. Ça veut dire…', 'mcq', '["J’ai tout fini.","J’en ai beaucoup.","J’en veux plus tard.","J’en ai deux."]'::jsonb, 0, 'Ne plus, ça veut dire que c’est fini.', 7),
    ('83b3c333-9723-5e9e-a1a8-1482570cb913'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Zoé ___ a pas peur.', 'mcq', '["n’","ne","n","non"]'::jsonb, 0, 'Devant une voyelle, ne devient n’ : elle n’a pas peur.', 8),
    ('913ac3df-2644-59c2-859b-0f6d77acf8a5'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Quelle phrase est bien écrite ?', 'mcq', '["Je ne veux pas.","Je veux pas.","Je ne pas veux.","Je pas veux."]'::jsonb, 0, 'Ne et pas encadrent le verbe : ne veux pas.', 9),
    ('9da3fffa-bb06-5c8a-960c-0cc779dbf755'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Quel est le contraire de : Tom a toujours froid ?', 'mcq', '["Tom n’a jamais froid.","Tom a souvent froid.","Tom a très froid.","Tom a encore froid."]'::jsonb, 0, 'Le contraire de toujours, c’est ne… jamais.', 10),
    ('bcda205d-e52f-53af-b010-1e3be26b21fc'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Le contraire de : Je vois tout, c’est…', 'mcq', '["Je ne vois rien.","Je ne vois plus.","Je vois bien.","Je vois mal."]'::jsonb, 0, 'Le contraire de tout, c’est ne… rien.', 11),
    ('37a67ddd-5240-51cc-8068-36afba95d894'::uuid, '6c19ded2-e265-5e07-9140-7e0fb0a6fb87'::uuid, 'Dans une phrase négative, il y a deux petits mots.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ne et pas, ne et plus, ne et jamais…', 12),
    ('c395ae3a-aad6-56ef-b365-efa4d0cd3e1b'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Quel mot est un nom ?', 'mcq', '["bateau","courir","petit","vite"]'::jsonb, 0, 'Un bateau, c’est une chose. C’est un nom.', 1),
    ('66e0f945-5a3c-5d27-8338-aa1fae2af4f5'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Quel mot est un nom propre ?', 'mcq', '["Paris","ville","maison","rue"]'::jsonb, 0, 'Paris est le nom d’une seule ville. C’est un nom propre.', 2),
    ('84c2fd9f-03ae-5a1f-9b33-86c747d14f76'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Un nom propre commence par une majuscule.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Comme Zoé, Lyon ou la France.', 3),
    ('bb76960b-e9f5-54b6-a6a1-0cf39f62158d'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Quel est le déterminant ?
% texte Cette tortue est lente.', 'mcq', '["Cette","tortue","est","lente"]'::jsonb, 0, 'Cette est devant le nom tortue. C’est le déterminant.', 4),
    ('3f6b7887-294b-5a21-9d2e-0241e51e1939'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, '___ souris mange du fromage.', 'mcq', '["La","Le","Les","Un"]'::jsonb, 0, 'On dit la souris.', 5),
    ('5d27e9f6-7cb3-5e2d-81e6-7e8b7bc9308d'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Le mot joie est un verbe.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On dit la joie. C’est un nom, le nom d’une émotion.', 6),
    ('fcd4e0a8-577b-5b65-a50f-d35ed39022a6'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Il y a combien de noms ?
% texte Le chat et la souris jouent.', 'mcq', '["2","1","3","4"]'::jsonb, 0, 'Il y a deux noms : chat et souris.', 7),
    ('0a1ea741-9242-56b9-b993-720ae7ded846'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Quel mot est un déterminant ?', 'mcq', '["mes","mer","manger","mou"]'::jsonb, 0, 'On dit mes billes, mes amis. Mes est un déterminant.', 8),
    ('1470145b-2285-5112-b01d-6d54174de6c3'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Lis. Où sont les bonnes majuscules ?', 'mcq', '["Inès habite à Lyon.","inès habite à Lyon.","Inès habite à lyon.","Inès Habite à Lyon."]'::jsonb, 0, 'Inès et Lyon sont des noms propres. Habite est un verbe.', 9),
    ('97952a21-b451-57d3-83f1-baf44fe6b354'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Dans la phrase, quel est le nom commun ?
% texte Lou aime le chocolat.', 'mcq', '["chocolat","Lou","aime","le"]'::jsonb, 0, 'Le chocolat est un nom commun. Lou est un nom propre.', 10),
    ('ddc6413f-eccf-5acc-9078-22b3ecbdfaf8'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Dans la phrase, il y a un nom propre.
% texte Le chien de ma voisine aboie.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Chien et voisine sont des noms communs.', 11),
    ('d6dd7e51-c0a1-5a6f-8dc5-fd0e4bc03e37'::uuid, 'f77475f1-ed3a-5cdf-a358-6cf0b217e4b5'::uuid, 'Quel mot peut aller devant le mot école ?', 'mcq', '["l’","le","un","ce"]'::jsonb, 0, 'On dit l’école, devant une voyelle.', 12),
    ('82a2a4bc-1bfb-5f87-9f1b-e379c3c792c7'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quel est l’adjectif ?
% texte une robe rouge', 'mcq', '["rouge","une","robe","une robe"]'::jsonb, 0, 'Comment est la robe ? Elle est rouge.', 1),
    ('f50f299a-fd19-5483-8a2d-afcd77862224'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quel mot est un adjectif ?', 'mcq', '["gentil","chien","manger","le"]'::jsonb, 0, 'Gentil dit comment est quelqu’un. C’est un adjectif.', 2),
    ('ce7bed5f-3eac-5683-8361-7636091754d3'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'L’adjectif dit comment est le nom.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Grand, petit, bleu, doux sont des adjectifs.', 3),
    ('6a1f4e21-ee52-5eb5-9cc9-58689213cb44'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quel est l’adjectif ?
% texte Tom a un grand vélo.', 'mcq', '["grand","Tom","vélo","a"]'::jsonb, 0, 'Comment est le vélo ? Il est grand.', 4),
    ('65d68785-0b08-5b60-beb1-84b669570524'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quel adjectif va bien avec un citron ?
% image citron', 'mcq', '["jaune","poilu","bavard","triste"]'::jsonb, 0, 'Un citron est jaune.', 5),
    ('13fd601f-7673-5a3b-bce8-8562ec5882bf'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Le mot courir est un adjectif.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Courir, c’est une action : c’est un verbe.', 6),
    ('635ea93c-48d1-5a60-8448-36f4880dc055'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Il y a combien d’adjectifs ?
% texte un petit lapin blanc', 'mcq', '["2","1","3","0"]'::jsonb, 0, 'Il y en a deux : petit et blanc.', 7),
    ('73a3a7ea-f4f3-57bb-b893-04742ec81b0b'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quel mot on peut enlever ?
% texte Le vieux château est fermé.', 'mcq', '["vieux","château","Le","est"]'::jsonb, 0, 'On peut dire : Le château est fermé. Vieux est un adjectif.', 8),
    ('e94c9627-f0bd-5d44-88e9-3f5e39e6434e'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quel est le contraire de : un chien méchant ?', 'mcq', '["un chien gentil","un chien noir","un gros chien","un chien fâché"]'::jsonb, 0, 'Le contraire de méchant, c’est gentil.', 9),
    ('c0684211-9117-5049-a7a3-59c36baaa3fa'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'L’adjectif est toujours après le nom.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On dit un petit chat, avec l’adjectif devant.', 10),
    ('ae476eae-5350-538a-a8cc-e273a1557181'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Quel nom va avec l’adjectif ? … sucrée.', 'mcq', '["une fraise","un gâteau","des bonbons","un jus"]'::jsonb, 0, 'Sucrée est au féminin : une fraise sucrée.', 11),
    ('bc3fffa6-4a8d-5d01-8436-25b1dcaa0b67'::uuid, '106e91ec-263c-5401-a602-36eee46fd0c2'::uuid, 'Dans la phrase, il y a un adjectif.
% texte La lune ronde brille.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Comment est la lune ? Elle est ronde.', 12),
    ('464b4275-7d0e-5686-bc6d-746a985e1f00'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Quel mot est un verbe ?', 'mcq', '["dormir","lit","nuit","doux"]'::jsonb, 0, 'Dormir, c’est ce qu’on fait. C’est un verbe.', 1),
    ('46c80e01-54b4-5253-89e5-d67010d1bc55'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Quel est le verbe ?
% texte La fusée décolle.', 'mcq', '["décolle","La","fusée","La fusée"]'::jsonb, 0, 'Que fait la fusée ? Elle décolle.', 2),
    ('ecc81ba8-718a-512c-a390-739bee811823'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Le mot jardin est un verbe.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Un jardin, c’est une chose. Le verbe, c’est jardiner.', 3),
    ('9698d73b-9e23-5c88-9bb1-fb3b9b74d9b9'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Quel est le verbe ?
% texte Malo regarde la lune.', 'mcq', '["regarde","Malo","lune","la"]'::jsonb, 0, 'On dit : Malo ne regarde pas. Le verbe, c’est regarde.', 4),
    ('78bc2a78-1332-5303-a94b-b790228a4bfe'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Pour trouver le verbe, j’essaie avec ne… pas.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le mot au milieu, c’est le verbe.', 5),
    ('1b5f269f-a5e3-5234-b4af-d8f9ac32fe1e'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Le soir, Awa ___ un livre.', 'mcq', '["lit","lits","livre","lire"]'::jsonb, 0, 'Que fait Awa ? Elle lit.', 6),
    ('4aa07375-f8a1-5b3e-82bb-5ec6504ff476'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Quel est le verbe ?
% texte Tom est grand.', 'mcq', '["est","Tom","grand","il n’y en a pas"]'::jsonb, 0, 'Est, c’est le verbe être. On dit : Tom n’est pas grand.', 7),
    ('04db69e6-b96b-59a2-80e5-cc32760e4283'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Quel mot change si on dit demain ?
% texte Zoé chante une chanson.', 'mcq', '["chante","Zoé","une","chanson"]'::jsonb, 0, 'Demain, Zoé chantera. Le mot qui change, c’est le verbe.', 8),
    ('91caf402-c38d-57a2-845f-9e19911ff896'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Dans quelle phrase danse est un verbe ?', 'mcq', '["Inès danse bien.","La danse est finie.","J’aime la danse.","Une danse, deux danses."]'::jsonb, 0, 'Que fait Inès ? Elle danse. Ailleurs, la danse est un nom.', 9),
    ('cbb81d08-f1ec-56aa-a995-f3eb4c5b8e2d'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Il y a combien de verbes ?
% texte Le chat saute et court.', 'mcq', '["2","1","3","0"]'::jsonb, 0, 'Il fait deux choses : il saute et il court.', 10),
    ('f1cb756d-a455-52a7-9285-760ab371c207'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Quel verbe va avec un oiseau ?', 'mcq', '["voler","aboyer","miauler","rouler"]'::jsonb, 0, 'Un oiseau vole.', 11),
    ('bf76ce2a-6686-5fb1-a9ae-c8baa2f60e58'::uuid, '634d441c-c8d8-5db9-9cb8-cdc63819f68d'::uuid, 'Dans cette phrase, le verbe est ont.
% texte Les lions ont faim.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ont, c’est le verbe avoir.', 12),
    ('514ad113-31be-5a96-9a3e-7c8ae7fa5565'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Par quoi on remplace : le lapin ?', 'mcq', '["il","elle","ils","elles"]'::jsonb, 0, 'Le lapin est masculin, tout seul : il.', 1),
    ('6f64968c-5790-5913-8490-a1ba1c0fe41e'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Par quoi on remplace : ma sœur ?', 'mcq', '["elle","il","elles","tu"]'::jsonb, 0, 'Ma sœur est une fille : elle.', 2),
    ('5447d54a-3a19-5dc1-a329-e957b152d4b8'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Le mot nous est un pronom sujet.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On dit : nous chantons.', 3),
    ('895eaebe-5574-54ec-b034-f09bd52efb5c'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Quel mot est un pronom sujet ?', 'mcq', '["vous","vert","vélo","voir"]'::jsonb, 0, 'On dit : vous jouez. Vous est un pronom sujet.', 4),
    ('6f27d931-3557-54cf-81bc-46b9d1386cce'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Par quoi on remplace : les garçons ?', 'mcq', '["ils","elles","il","nous"]'::jsonb, 0, 'Les garçons : plusieurs, au masculin. C’est ils.', 5),
    ('4c0f7645-f1e9-5219-9e16-57344002bb91'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Par quoi on remplace : Zoé et Inès ?', 'mcq', '["elles","ils","elle","vous"]'::jsonb, 0, 'Deux filles : elles.', 6),
    ('c1135be0-2d9d-53fd-966e-f5b3472848a8'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Par quoi on remplace : Tom et Léa ?', 'mcq', '["ils","elles","nous","il"]'::jsonb, 0, 'Il y a un garçon dans le groupe : on dit ils.', 7),
    ('b5b1109b-6379-5f20-aadf-431f113d334d'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Par quoi on remplace : mon frère et moi ?', 'mcq', '["nous","vous","ils","je"]'::jsonb, 0, 'Mon frère et moi, ça fait nous.', 8),
    ('8e3c5e7e-b808-556d-8d80-249511f059fc'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, '___ chantes bien !', 'mcq', '["Tu","Il","Je","Nous"]'::jsonb, 0, 'Chantes finit par s : c’est tu.', 9),
    ('62a0c287-701f-54ca-9621-7f2cca3c9508'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Par quoi on remplace : toi et ton ami ?', 'mcq', '["vous","nous","ils","tu"]'::jsonb, 0, 'Toi et ton ami, ça fait vous.', 10),
    ('1aa57ee3-7401-5064-98bf-39c77885dc82'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Dans la phrase, elle remplace la tortue.
% texte La tortue est lente. Mais elle gagne !', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Elle, c’est la tortue.', 11),
    ('d362b160-1556-5078-8f90-6c7f47eb8179'::uuid, 'b19097a9-75e6-549a-8252-9d530274bd3c'::uuid, 'Qui est il ?
% texte Awa appelle Noé. Il arrive vite.', 'mcq', '["Noé","Awa","Les deux","Personne"]'::jsonb, 0, 'Celui qui arrive, c’est Noé. Il remplace Noé.', 12),
    ('6c80fc80-b1b6-5290-bae1-54083f86b106'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'une souris ___', 'mcq', '["grise","gris","grises","grisse"]'::jsonb, 0, 'Souris est féminin : on ajoute e, grise.', 1),
    ('40825a1d-eca2-5883-a371-24c138420406'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'des ___ rouges', 'mcq', '["ballons","ballon","ballont","ballonnes"]'::jsonb, 0, 'Des, c’est le pluriel : on ajoute s.', 2),
    ('2ef7a88b-7e41-5e06-b44d-9eee32139465'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Au pluriel, on ajoute souvent un s.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Un chat, des chats.', 3),
    ('8aff53d2-e04c-5019-ac60-a322fcbfd106'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Lis. Qu’est-ce qui va avec l’image ?
% objets sapin 3', 'mcq', '["des sapins verts","un sapin vert","des sapin vert","un sapins verts"]'::jsonb, 0, 'Il y en a trois : le nom et l’adjectif prennent un s.', 4),
    ('5ad13e73-340f-5391-9bf8-4711f335dc39'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'un petit garçon, une ___ fille', 'mcq', '["petite","petit","petits","petites"]'::jsonb, 0, 'Fille est féminin : petite.', 5),
    ('e5b7bc84-ba60-5cf6-a865-7741293e9212'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Le s du pluriel s’entend bien.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il est muet. Il faut regarder le déterminant.', 6),
    ('880ac4ba-0587-58b5-aae9-cf25580c09ba'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Je suis bleue. Je suis…', 'mcq', '["la mer","l’océan","le ciel","le lac"]'::jsonb, 0, 'Bleue a un e : c’est féminin. C’est la mer.', 7),
    ('9b35d97c-ea2c-548c-b94d-6fad3afc67bd'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Lis. Quel groupe est bien écrit ?', 'mcq', '["mes grandes sœurs","mes grande sœurs","mes grands sœurs","mes grandes sœur"]'::jsonb, 0, 'Sœurs est féminin pluriel : grandes, avec e et s.', 8),
    ('2ec63128-46e0-55e5-9de6-552ec2fe7c09'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, '___ fleurs jaunes', 'mcq', '["Les","Le","La","Une"]'::jsonb, 0, 'Fleurs et jaunes ont un s : c’est le pluriel.', 9),
    ('bf49f9ad-7e2d-5000-9b2d-8e7cd7e97854'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Lis. Quel groupe est au féminin pluriel ?', 'mcq', '["les petites filles","les petits garçons","la petite fille","le petit garçon"]'::jsonb, 0, 'Plusieurs filles : c’est le féminin pluriel.', 10),
    ('be504919-44d6-5c18-a53a-53cf24e129fd'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Dans ce groupe, l’adjectif est bien accordé.
% texte une voiture vert', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Voiture est féminin : on écrit verte.', 11),
    ('f0b4819f-b738-5541-a29d-342e88476f7f'::uuid, '1e2cfc49-36f4-585a-92b6-4beeaf4db2da'::uuid, 'Je suis lourds. Je suis…', 'mcq', '["les cartables","le sac","la valise","les pierres"]'::jsonb, 0, 'Lourds a un s, sans e : masculin pluriel. Les cartables !', 12),
    ('c19f9010-0928-5a9c-803e-56675d0d300c'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Les enfants ___.', 'mcq', '["jouent","joue","joues","jouents"]'::jsonb, 0, 'Les enfants, c’est ils : ils jouent, avec nt.', 1),
    ('7f5084af-71c3-5e81-877a-8f8ac72dc031'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Le chien ___.', 'mcq', '["aboie","aboient","aboies","aboit"]'::jsonb, 0, 'Le chien, c’est il : un seul, il aboie.', 2),
    ('211064f1-0704-5873-9d8e-c8fd66cac029'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Avec ils, le verbe finit souvent par nt.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ils chantent, ils dansent.', 3),
    ('9f89e37d-38cb-5bd9-99c5-f75a42a9c906'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Qui est-ce qui nage ?
% texte Les canards nagent.', 'mcq', '["Les canards","nagent","Le canard","Canards nagent"]'::jsonb, 0, 'Ce sont les canards qui nagent.', 4),
    ('0b0322de-2cdc-5315-a8cb-9a38e2401eb9'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Le verbe s’accorde avec…', 'mcq', '["son sujet","son adjectif","son complément","le point"]'::jsonb, 0, 'Le sujet commande, le verbe obéit.', 5),
    ('4cc5d081-60a4-509b-9d34-2438e2c2dc2c'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Cette phrase est bien écrite.
% texte Les oiseaux chante.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Les oiseaux, c’est ils : ils chantent.', 6),
    ('18bccc87-5601-5415-998b-e8d663647be0'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Tom et Awa ___ un gâteau.', 'mcq', '["préparent","prépare","prépares","préparons"]'::jsonb, 0, 'Tom et Awa, c’est ils : ils préparent.', 7),
    ('b1dd641b-453d-54ea-8579-917977d3e971'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Quel sujet va bien ? … dansent.', 'mcq', '["Les filles","La fille","Zoé","Nous"]'::jsonb, 0, 'Dansent finit par nt : il y en a plusieurs.', 8),
    ('c15ae842-867b-52b4-aa4f-597cf45f5037'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Lis. Quelle phrase est bien écrite ?', 'mcq', '["Mes amis arrivent.","Mes amis arrive.","Mes amis arrives.","Mes ami arrivent."]'::jsonb, 0, 'Mes amis, c’est ils : ils arrivent.', 9),
    ('ecf946bb-eb62-5984-bfcb-4f85c043f360'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Ma sœur et moi ___ la télé.', 'mcq', '["regardons","regardent","regarde","regardez"]'::jsonb, 0, 'Ma sœur et moi, c’est nous : nous regardons.', 10),
    ('43f3f9da-67ec-5620-be06-949230799d1b'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Le chat de mes voisins ___.', 'mcq', '["miaule","miaulent","miaules","miaulons"]'::jsonb, 0, 'Qui est-ce qui miaule ? Le chat, un seul. Il miaule.', 11),
    ('a85f0a90-5850-5bd7-a3a0-79c3380e6424'::uuid, '683f2aa0-6f5f-51e1-b753-53d078428d79'::uuid, 'Dans cette phrase, il y a plusieurs chats.
% texte Ils sautent sur le lit.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ils sautent, avec nt : ils sont plusieurs.', 12),
    ('fb18c64f-f4f8-548c-8dd7-c4b9ea290d50'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quel est l’infinitif ?
% texte nous jouons', 'mcq', '["jouer","joue","jouons","joué"]'::jsonb, 0, 'On dit : il faut jouer.', 1),
    ('d162cd0d-e60f-5a55-8c40-781a29223022'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quel est l’infinitif ?
% texte tu danses', 'mcq', '["danser","danse","dansé","danseur"]'::jsonb, 0, 'On dit : il faut danser.', 2),
    ('d0eff916-299f-530f-a740-858b6e073a63'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'L’infinitif, c’est le nom du verbe.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On le trouve dans le dictionnaire.', 3),
    ('c042f567-ac9f-55d6-a4d7-ce37b0c99553'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quel est le radical de chanter ?', 'mcq', '["chant","er","chanter","ch"]'::jsonb, 0, 'On enlève er : il reste chant.', 4),
    ('16ad1853-ed83-561f-8c95-dad468ecc8dd'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quelle est la terminaison ?
% texte nous parlons', 'mcq', '["ons","parl","lons","nous"]'::jsonb, 0, 'Le radical est parl. La terminaison est ons.', 5),
    ('15ed4cb8-d16e-50ba-9693-098c305fe573'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'La terminaison du verbe ne change jamais.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! C’est le radical qui reste. La terminaison change.', 6),
    ('e0656bda-6f7d-527e-a5fa-d94a80d295db'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quel mot est un verbe à l’infinitif ?', 'mcq', '["marcher","boulanger","hier","marché"]'::jsonb, 0, 'On dit : il faut marcher.', 7),
    ('682ef6da-95e8-5ee7-b886-88136bdb1342'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quel est l’infinitif ?
% texte ils plieront', 'mcq', '["plier","pleurer","plaire","plonger"]'::jsonb, 0, 'On reconnaît le radical pli : il faut plier.', 8),
    ('2e1bf6b6-83c0-5819-b8bf-8cffac0737f7'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Le radical est regard. Quel est le verbe ?', 'mcq', '["regarder","garder","regretter","ranger"]'::jsonb, 0, 'On ajoute er : regarder.', 9),
    ('e03b0300-de18-5b11-b8e9-6a59211f99cf'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quel verbe n’est pas pareil que les autres ?
% texte je saute — tu sautes — il sale', 'mcq', '["il sale","je saute","tu sautes","tous pareils"]'::jsonb, 0, 'Il sale vient de saler. Les autres viennent de sauter.', 10),
    ('15db4ae9-946e-5aa5-8ff2-4ff2c4a8879d'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Dans nous montons, le radical est mont.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Mont, puis la terminaison ons.', 11),
    ('0a227c49-e115-5123-a628-f4f28f213ec0'::uuid, 'd4f1afcc-15fe-545e-9c55-4a4db0d54f1d'::uuid, 'Quel verbe est à l’infinitif ?
% texte Tom veut manger une pomme.', 'mcq', '["manger","veut","pomme","une"]'::jsonb, 0, 'Manger est à l’infinitif. Veut est conjugué.', 12),
    ('3cd33722-4bbf-5de5-a23f-037c627c2855'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Je ___ une chanson.', 'mcq', '["chante","chantes","chantent","chantez"]'::jsonb, 0, 'Avec je : e. Je chante.', 1),
    ('95f2d0c7-0141-552a-a796-b3ab9e95abd5'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Tu ___ au ballon.', 'mcq', '["joues","joue","jouent","jouez"]'::jsonb, 0, 'Avec tu, il y a un s : tu joues.', 2),
    ('c0cfed83-b815-5c59-af58-2be0ff2972ea'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Le présent dit ce qui se passe maintenant.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Maintenant, tu réponds à une question.', 3),
    ('03267659-b215-532f-98ac-a0dec7ceb149'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Nous ___ contents.', 'mcq', '["sommes","êtes","sont","avons"]'::jsonb, 0, 'Le verbe être avec nous : nous sommes.', 4),
    ('19fab951-9418-5c04-b7ef-1efd60f80e12'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Vous ___ un beau vélo.', 'mcq', '["avez","avons","êtes","ont"]'::jsonb, 0, 'Le verbe avoir avec vous : vous avez.', 5),
    ('20c53f87-7e0b-5627-b5ea-6a6ff07e2ef1'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'On écrit : tu parle.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Avec tu, il y a un s : tu parles.', 6),
    ('d844f422-de6f-529d-8736-24c241361453'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Ils ___ la neige.', 'mcq', '["aiment","aime","aimes","aimons"]'::jsonb, 0, 'Avec ils : ent. Ils aiment.', 7),
    ('8e92d694-134f-546b-b38d-f6ea4445e4b3'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Les filles ___ six billes.', 'mcq', '["ont","sont","on","a"]'::jsonb, 0, 'Elles ont six billes : c’est le verbe avoir.', 8),
    ('2adb097a-cbc8-517b-923d-883ff4a85070'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Quelle phrase est au présent ?', 'mcq', '["Zoé mange.","Zoé mangera.","Zoé mangeait.","Zoé a mangé."]'::jsonb, 0, 'Zoé mange : ça se passe maintenant.', 9),
    ('01bc09e3-80ce-5614-95fa-519793b57341'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Vous ___ la table.', 'mcq', '["lavez","laver","lavé","lavons"]'::jsonb, 0, 'Avec vous : ez. Vous lavez.', 10),
    ('16a4efde-6309-5fa3-9dba-bd3289ea2f99'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Lis. Quelle phrase est bien écrite ?', 'mcq', '["Tu es en retard.","Tu est en retard.","Tu ai en retard.","Tu et en retard."]'::jsonb, 0, 'Le verbe être avec tu : tu es.', 11),
    ('4debe432-3b88-5747-a0ee-9080ad395cbc'::uuid, '4708eab6-b1e3-57a2-b661-df4cd638fa32'::uuid, 'Dans cette phrase, on parle de plusieurs chiens.
% texte Ils marchent.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ils, avec ent : il y en a plusieurs.', 12),
    ('1223676e-4077-5594-b133-0d0152873d20'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Quelle phrase parle du passé ?', 'mcq', '["Je jouais.","Je joue.","Je jouerai.","Joue !"]'::jsonb, 0, 'Je jouais : c’était avant. C’est l’imparfait.', 1),
    ('ed510e2f-c662-5116-8899-4346f7fb2a79'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Avant, je ___ beaucoup.', 'mcq', '["pleurais","pleure","pleurait","pleurerai"]'::jsonb, 0, 'Avec je : ais. Je pleurais.', 2),
    ('652c6b56-24a2-5450-9ff5-d6454e8b92bf'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'L’imparfait raconte le passé.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Comme : Avant, il neigeait.', 3),
    ('8e5ced04-e714-577b-a28a-1ae1947ca39c'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Quand il ___ petit, Tom dormait tard.', 'mcq', '["était","est","étais","sera"]'::jsonb, 0, 'Le verbe être avec il, à l’imparfait : il était.', 4),
    ('c1fba218-d52c-545e-b530-b70a946e394a'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Avant, nous ___ un chien.', 'mcq', '["avions","avons","aviez","avaient"]'::jsonb, 0, 'Avec nous, à l’imparfait : ions. Nous avions.', 5),
    ('7efe05ef-5cfc-5628-9ce9-40ec916561ec'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Je chanterai est à l’imparfait.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Je chanterai, c’est demain. L’imparfait, c’est : je chantais.', 6),
    ('f703a40c-0b3b-5bce-a843-5b1652d89029'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Les enfants ___ hier.', 'mcq', '["jouaient","jouait","jouais","jouent"]'::jsonb, 0, 'Les enfants, c’est ils : aient. Ils jouaient.', 7),
    ('572b7c14-eeb8-5800-b7fd-6235ee0f51c9'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Autrefois, vous ___ à la mer.', 'mcq', '["habitiez","habitez","habitions","habité"]'::jsonb, 0, 'Avec vous : iez. Vous habitiez.', 8),
    ('75dfed4e-af83-5f36-8af4-30b662bc88ff'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Mets à l’imparfait : elle danse.', 'mcq', '["elle dansait","elle dansera","elle a dansé","elle danse"]'::jsonb, 0, 'Avec elle : ait. Elle dansait.', 9),
    ('21755ef6-123b-52ff-b8b3-8febe71c5753'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Quel mot va bien ? … il n’y avait pas de télé.', 'mcq', '["Autrefois","Demain","Maintenant","Bientôt"]'::jsonb, 0, 'Il n’y avait pas : c’est le passé. On dit autrefois.', 10),
    ('653df26d-ec34-5958-973a-212fcef13072'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'Tu ___ content.', 'mcq', '["étais","était","étaient","étiez"]'::jsonb, 0, 'Avec tu : ais. Tu étais.', 11),
    ('f77fa737-f698-551d-a1ed-0ad6aa06e39b'::uuid, '6d306e7d-ad93-54cc-80e6-a114c4569d09'::uuid, 'On entend pareil : il jouait et ils jouaient.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On entend pareil, mais ça ne s’écrit pas pareil.', 12),
    ('7cb6b73d-c19d-545b-a480-33739eff0890'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Quelle phrase parle de demain ?', 'mcq', '["Je chanterai.","Je chante.","Je chantais.","J’ai chanté."]'::jsonb, 0, 'Je chanterai : ça va arriver. C’est le futur.', 1),
    ('c5f27c2d-1949-520c-a13d-9de03f147f9e'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Demain, tu ___ au parc.', 'mcq', '["joueras","joues","jouais","jouera"]'::jsonb, 0, 'Avec tu : as. Tu joueras.', 2),
    ('36a07a3e-f836-588e-abf3-d9680b30da1b'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Le futur dit ce qui va arriver.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Demain, l’année prochaine, plus tard.', 3),
    ('0db2dd8f-b438-5fd1-b405-342de4984b8d'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Demain, il ___ beau.', 'mcq', '["sera","est","était","seras"]'::jsonb, 0, 'Le verbe être au futur, avec il : il sera.', 4),
    ('e82dbb76-2605-5081-9640-4c61c1ff8472'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Demain, nous ___ un gâteau.', 'mcq', '["mangerons","mangeons","mangerez","mangions"]'::jsonb, 0, 'Avec nous : ons. Nous mangerons.', 5),
    ('7188d19c-a8ad-50b3-8b43-5f60c15e557f'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Je jouais est au futur.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! C’est l’imparfait. Le futur, c’est : je jouerai.', 6),
    ('99281878-51eb-5e9b-907c-6d336a54c763'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Un jour, j’___ un chien.', 'mcq', '["aurai","ai","avais","aura"]'::jsonb, 0, 'Le verbe avoir au futur avec je : j’aurai.', 7),
    ('6f327ee8-7eae-5bd2-a32d-c5946e61e268'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Les oiseaux ___ loin.', 'mcq', '["voleront","volerons","volera","volerez"]'::jsonb, 0, 'Les oiseaux, c’est ils : ont. Ils voleront.', 8),
    ('000ff415-d60a-5a4e-9a8d-51b7aada0cbd'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Mets au futur : vous parlez.', 'mcq', '["vous parlerez","vous parliez","vous parlerons","vous parlez"]'::jsonb, 0, 'Avec vous : ez. Vous parlerez.', 9),
    ('5e3d33bf-3d2b-5a6f-a3f6-556d101bdf65'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Quel mot va bien ? … Zoé aura sept ans.', 'mcq', '["Bientôt","Hier","Autrefois","Avant"]'::jsonb, 0, 'Aura, c’est le futur. On dit bientôt.', 10),
    ('241d08ea-b9bb-5540-aff3-204034d430d9'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Lis. Quel verbe est bien écrit ?', 'mcq', '["je plierai","je plirai","je pliérai","je plierrai"]'::jsonb, 0, 'On garde plier en entier : je plierai.', 11),
    ('48be8673-d361-5cf5-98a2-e5d845ba91b6'::uuid, 'cb235daa-1b4c-5469-b60e-720f54732ea3'::uuid, 'Cette phrase est au futur.
% texte Elles danseront ce soir.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Danseront, ça va se passer ce soir.', 12),
    ('12605578-d701-5481-bc0d-b69340c1a37b'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Quelle phrase est au passé composé ?', 'mcq', '["J’ai chanté.","Je chante.","Je chanterai.","Je chantais."]'::jsonb, 0, 'On voit deux mots : ai et chanté.', 1),
    ('0ba8d445-d7bc-542e-a8d6-58691e3a12e9'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Hier, tu ___ joué.', 'mcq', '["as","a","ai","es"]'::jsonb, 0, 'Le verbe avoir avec tu : tu as joué.', 2),
    ('2c8884a8-8e46-5678-b61d-e7d39e2cbd4d'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Le passé composé a deux mots.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Avoir, et le verbe en é.', 3),
    ('0a56dcd0-caf7-5566-8fa1-e7f17605303d'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Léa a ___ une pomme.', 'mcq', '["mangé","manger","mangez","mange"]'::jsonb, 0, 'Après a, on écrit é : elle a mangé.', 4),
    ('c3905a58-3ae3-55da-8de6-39afbfad6afb'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Nous ___ dansé.', 'mcq', '["avons","avez","ont","sommes"]'::jsonb, 0, 'Le verbe avoir avec nous : nous avons dansé.', 5),
    ('57e3e613-35ff-5430-93ff-f1abc9c47b42'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'On écrit : j’ai sauter.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On écrit é à la fin : j’ai sauté.', 6),
    ('6353acca-1be3-54f4-b5b8-0fc179136872'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Mets au passé composé : il regarde.', 'mcq', '["il a regardé","il regardait","il regardera","il est regardé"]'::jsonb, 0, 'Avoir au présent, plus regardé : il a regardé.', 7),
    ('eeaac95a-b027-5553-bf05-34e48d0e0dd9'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Les enfants ___ crié.', 'mcq', '["ont","sont","a","on"]'::jsonb, 0, 'Les enfants, c’est ils : ils ont crié.', 8),
    ('5a2b3add-d0b7-5541-a164-466ea9328b13'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Quel est l’infinitif ?
% texte Vous avez lavé la voiture.', 'mcq', '["laver","avoir","lever","lavez"]'::jsonb, 0, 'Vous avez lavé : c’est le verbe laver.', 9),
    ('a73e3ebc-0a02-54f2-ac46-909f54b8ea11'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Lis. Quelle phrase est bien écrite ?', 'mcq', '["Tom a gagné.","Tom a gagner.","Tom à gagné.","Tom a gagnez."]'::jsonb, 0, 'Le verbe avoir, puis é : Tom a gagné.', 10),
    ('b77281b9-d3b6-5785-94f0-03860fc05234'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Dans cette phrase, l’action est finie.
% texte Awa a dessiné un lion.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Elle a dessiné : c’est fait.', 11),
    ('9316ef0a-14bb-5ffc-b355-316af7330a21'::uuid, '0934f529-465b-54d9-b2c1-56ba0a963f20'::uuid, 'Hier, j’ai ___ froid.', 'mcq', '["eu","été","avoir","ai"]'::jsonb, 0, 'Le verbe avoir au passé composé : j’ai eu froid.', 12),
    ('7218e305-3492-533d-8eee-34959f3f5461'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Quel mot est de la famille de jardin ?', 'mcq', '["jardinier","jambon","jaune","matin"]'::jsonb, 0, 'Le jardinier travaille au jardin.', 1),
    ('98bb48a7-56c2-5a3c-89b0-136d5bb9807c'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Faire encore une fois, c’est…', 'mcq', '["refaire","défaire","surfaire","bien faire"]'::jsonb, 0, 'Le préfixe re veut dire : encore.', 2),
    ('ee2e1939-b4b9-52db-8b7c-2bceee46e69d'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Chat et château sont de la même famille.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Un chat est un animal. Ils ne parlent pas de la même chose.', 3),
    ('c355ce95-7547-5a58-8b58-cfe7f1434333'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Une personne qui coiffe, c’est une…', 'mcq', '["coiffeuse","coiffure","coiffe","coiffette"]'::jsonb, 0, 'Le suffixe euse désigne la personne qui fait.', 4),
    ('a5e8a649-30f0-548d-9199-4fc75e7a6c3f'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Une petite fille, c’est une…', 'mcq', '["fillette","famille","filleule","filerie"]'::jsonb, 0, 'Le suffixe ette veut dire petit.', 5),
    ('49ab3153-c05a-58b2-a45b-438c72136b04'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Le parasol protège du soleil.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le préfixe para veut dire contre.', 6),
    ('c6086135-1902-50cb-be12-0062af9c538d'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Multicolore, ça veut dire…', 'mcq', '["de plusieurs couleurs","d’une seule couleur","sans couleur","tout noir"]'::jsonb, 0, 'Le préfixe multi veut dire plusieurs.', 7),
    ('43366646-ec3f-5827-8cd4-c4b2a7c6dfc0'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Quel mot n’est pas de la famille ?
% texte dent — dentiste — danse — dentifrice', 'mcq', '["danse","dent","dentiste","dentifrice"]'::jsonb, 0, 'La danse ne parle pas des dents.', 8),
    ('b9f8889f-9ee8-575b-8665-a4b8d1da943b'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Quel est le contraire de boutonner ?', 'mcq', '["déboutonner","reboutonner","un bouton","boutonnière"]'::jsonb, 0, 'Le préfixe dé veut dire le contraire.', 9),
    ('be01f8d9-477b-5e37-8946-53c6d43c9cc4'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Quel est le radical de fleuriste et fleurir ?', 'mcq', '["fleur","iste","ir","feu"]'::jsonb, 0, 'On voit fleur dans les deux mots.', 10),
    ('53412590-7639-5779-9f51-93f8b9cd9f50'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Un antivol, ça sert à…', 'mcq', '["empêcher le vol","voler haut","faire voler","aider un voleur"]'::jsonb, 0, 'Le préfixe anti veut dire contre. L’antivol protège le vélo.', 11),
    ('8ec43804-91d0-5db9-b01e-d91582dcae94'::uuid, '72c92199-b97b-5788-8644-04c02f9087b7'::uuid, 'Dans maisonnette, ette est un suffixe.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il est derrière le radical. Une maisonnette est petite.', 12),
    ('12b21e2a-98d8-5f57-95ed-95091689dd5b'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel mot veut dire presque pareil que joli ?', 'mcq', '["beau","laid","grand","vieux"]'::jsonb, 0, 'Joli et beau sont des synonymes.', 1),
    ('2e7ea400-3dda-502b-9b03-4683d25912a3'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel est le contraire de propre ?', 'mcq', '["sale","lavé","neuf","blanc"]'::jsonb, 0, 'Propre et sale disent l’inverse.', 2),
    ('83772c2a-0cc3-5105-9b14-e089e4ae22f2'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Rapide et lent sont des synonymes.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Ils disent l’inverse. Ce sont des contraires.', 3),
    ('2e219499-9a55-5e61-be83-892df7315587'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel mot veut dire presque pareil que demander ?', 'mcq', '["questionner","répondre","écouter","crier"]'::jsonb, 0, 'Demander et questionner sont des synonymes.', 4),
    ('93d17506-6381-5b95-83ba-24a7839205b2'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel est le contraire de visible ?', 'mcq', '["invisible","revisible","visite","transparent"]'::jsonb, 0, 'On ajoute in devant : invisible.', 5),
    ('41a10013-191b-5f57-8534-a08e679a9527'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Une automobile, c’est une voiture.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ce sont des synonymes.', 6),
    ('c2369c23-26c9-5f80-b905-74b55c981a8a'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel est le contraire de commencer ?', 'mcq', '["finir","débuter","continuer","partir"]'::jsonb, 0, 'Commencer et finir disent l’inverse. Débuter est un synonyme.', 7),
    ('fd426787-fa25-550a-a643-1e1454d3b219'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel mot est le plus fort que content ?', 'mcq', '["ravi","triste","calme","sage"]'::jsonb, 0, 'Ravi veut dire très content.', 8),
    ('5d627a89-4421-584e-a888-d435914f2150'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel est le contraire de poli ?', 'mcq', '["impoli","gentil","inpoli","dépoli"]'::jsonb, 0, 'Devant p, on met im : impoli.', 9),
    ('257b5eba-0ba9-5dd7-9f56-c2322ba720e4'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel mot peut remplacer bateau ?
% texte Le bateau quitte le port.', 'mcq', '["navire","train","marin","poisson"]'::jsonb, 0, 'Un navire, c’est un gros bateau.', 10),
    ('3a111e19-0366-5650-9dd5-9e751142e975'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel est le contraire de : La soupe est chaude ?', 'mcq', '["La soupe est froide.","La soupe est bonne.","La soupe est tiède.","La soupe brûle."]'::jsonb, 0, 'Le contraire de chaude, c’est froide.', 11),
    ('8d7cb9c3-7ac8-5c9e-936c-917c3f48b1ed'::uuid, '81e4f915-182a-5211-b597-00855480b90a'::uuid, 'Quel couple dit presque pareil ?', 'mcq', '["finir et terminer","ouvrir et fermer","plein et vide","rire et pleurer"]'::jsonb, 0, 'Finir et terminer sont des synonymes.', 12),
    ('2c454574-d300-53d7-835e-8fde7a5288be'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Pomme, poire, fraise : ce sont des…', 'mcq', '["fruits","légumes","animaux","jouets"]'::jsonb, 0, 'On les range avec l’étiquette fruits.', 1),
    ('145afc5c-fce9-5217-9919-9be5a97a6ee4'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Quel mot est un véhicule ?', 'mcq', '["avion","robe","poire","lapin"]'::jsonb, 0, 'L’avion transporte des gens : c’est un véhicule.', 2),
    ('fbe85604-1ea5-54a3-979e-02109d971f45'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Dans le dictionnaire, quel mot vient en premier ?', 'mcq', '["ballon","souris","lapin","fleur"]'::jsonb, 0, 'On regarde la première lettre : b est avant f, l et s.', 3),
    ('c4d6206f-30ce-5b80-800b-9ceb29fb4709'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Une tortue est un animal.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Animal est le mot étiquette.', 4),
    ('6ee17d60-46a7-531a-bdd4-a16ae065f257'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Quel mot est l’étiquette des autres ?', 'mcq', '["vêtement","robe","pull","chapeau"]'::jsonb, 0, 'La robe, le pull et le chapeau sont des vêtements.', 5),
    ('0c38c1cb-3cfa-5a10-b862-dd6dabd8baaf'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Dans le dictionnaire, zéro vient avant abeille.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! La lettre a vient avant z.', 6),
    ('7c92463f-e5c4-5456-bfbe-ad908125e03d'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Quel mot est un intrus ?
% texte vélo — bateau — citron — voiture', 'mcq', '["citron","vélo","bateau","voiture"]'::jsonb, 0, 'Le citron est un fruit. Les autres sont des véhicules.', 7),
    ('99731846-3b43-5f68-aae5-00db1c6e95cb'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Ces mots commencent pareil. Lequel est le premier du dictionnaire ?', 'mcq', '["canard","citron","cochon","crayon"]'::jsonb, 0, 'Tous commencent par c. On regarde la deuxième lettre : a.', 8),
    ('4d2c0675-9e97-5899-964c-d9971923ef97'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Lis. Quels mots sont bien rangés ?', 'mcq', '["lapin, lion, loup","lion, lapin, loup","loup, lion, lapin","lapin, loup, lion"]'::jsonb, 0, 'On regarde la deuxième lettre : a, i, o.', 9),
    ('db41a127-f128-5f68-b505-d29dedc010a0'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Quel mot est entre main et mur dans le dictionnaire ?', 'mcq', '["mer","lac","nid","âne"]'::jsonb, 0, 'On regarde la deuxième lettre : a, e, u.', 10),
    ('4229e837-3400-59bf-a430-2318ea036375'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Quelle est l’étiquette ?
% texte marteau — scie — tournevis', 'mcq', '["outils","jouets","meubles","fruits"]'::jsonb, 0, 'Ils servent à bricoler : ce sont des outils.', 11),
    ('5372c28e-f737-5365-9f69-fd03c81bd04a'::uuid, '12d90259-36fd-5a23-8704-1e2aea3b4a41'::uuid, 'Dans le dictionnaire, poire vient avant pomme.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les deux commencent par po. Puis i vient avant m.', 12),
    ('ca23d260-0d19-5959-bc49-faa090dd908c'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Quel mot va avec l’image ?
% image velo', 'mcq', '["vélo","velo","vèlo","vêlo"]'::jsonb, 0, 'On met un accent aigu : vélo.', 1),
    ('f1567924-c361-530a-b443-c5f2678f5198'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Comment on écrit ? Tom n’est pas une fille, c’est un…', 'mcq', '["garçon","garcon","garsson","garçom"]'::jsonb, 0, 'La cédille fait siffler la lettre c : garçon.', 2),
    ('f56e7098-28cd-5aa9-b130-2cf1ceefacae'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Dans le mot chat, la lettre t est muette.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On l’entend dans chaton.', 3),
    ('eac42ea3-8d3d-5161-aefa-13fa4d78513e'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Comment on écrit ? La maman, c’est la…', 'mcq', '["mère","mére","mêre","mere"]'::jsonb, 0, 'On met un accent grave : mère.', 4),
    ('3b2d8250-b7be-542a-9e15-35542b7b1a12'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Le soir, j’allume la ___.', 'mcq', '["lampe","lanpe","lempe","lamppe"]'::jsonb, 0, 'Devant p, on écrit m : lampe.', 5),
    ('73c070e4-873b-53f1-a1f1-ee4372ebd815'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Quel mot t’aide à écrire la fin de long ?', 'mcq', '["longue","loin","lire","lent"]'::jsonb, 0, 'Dans longue, on entend g. Alors long finit par g.', 6),
    ('52512a91-4a2f-5eb6-bcbf-38ee5279e212'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Comment on écrit ? Le contraire de chaud, c’est…', 'mcq', '["froid","froi","froit","froix"]'::jsonb, 0, 'On pense à froide : il y a un d à la fin.', 7),
    ('5da13ee8-5b91-549e-8887-f39ac5e28928'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Le mot citron prend une cédille.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Devant i, la lettre c siffle déjà toute seule.', 8),
    ('a276ce1b-017e-54db-846f-5c316d96cf26'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Tom joue ___ Awa.', 'mcq', '["avec","avèc","avek","avecs"]'::jsonb, 0, 'Avec est un mot invariable. On l’apprend par cœur.', 9),
    ('5dfcc56b-49e6-5ee1-bad0-9f528e20ca48'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Quel mot est bien écrit ?
% image gateau', 'mcq', '["gâteau","gateau","gâto","gàteau"]'::jsonb, 0, 'On met un accent circonflexe : gâteau.', 10),
    ('3f787d68-26cd-565a-af6c-a30fa348766c'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Le contraire de jamais, c’est ___.', 'mcq', '["toujours","toujour","toujourd","tousjours"]'::jsonb, 0, 'Toujours finit par un s muet. Il ne change jamais.', 11),
    ('f9c82338-579e-52f8-b63a-06ef61e93759'::uuid, '99a6c552-1c8c-57f0-9c16-b78dbe1a88e8'::uuid, 'Un mot invariable change au pluriel.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Il s’écrit toujours pareil. Comme dans, avec, souvent.', 12),
    ('7c3ea445-0f9c-50bb-82b8-8160883d4881'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Où va Noé ?
% texte Noé met son maillot et prend sa serviette. / Il va à la piscine avec papa.', 'mcq', '["à la piscine","à l’école","au lit","au marché"]'::jsonb, 0, 'Le texte dit : il va à la piscine.', 1),
    ('d294df2c-d7b0-5cb8-a292-31f2254f9608'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Quand part Jade ?
% texte Lundi, Jade prépare sa valise. / Elle part mardi en train.', 'mcq', '["mardi","lundi","samedi","ce soir"]'::jsonb, 0, 'Lundi, elle prépare sa valise. Elle part mardi.', 2),
    ('874753d6-7fd2-5489-80e7-b5231b0e3590'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Tom a gagné la course.
% texte Tom court très vite. / Il arrive juste après Awa.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Il arrive juste après Awa.', 3),
    ('d5332b07-df9c-5c7b-8d9a-54e3e69674cd'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Qui est elle ?
% texte La poule voit le renard. / Vite, elle se cache !', 'mcq', '["la poule","le renard","la ferme","une souris"]'::jsonb, 0, 'Elle, c’est la poule. Le renard, ce serait il.', 4),
    ('f1d661a1-bb5c-5837-af98-31add8e03d2d'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Quelle saison est-ce ?
% texte Les feuilles tombent. / Malo ramasse des marrons.', 'mcq', '["l’automne","l’été","le printemps","l’hiver"]'::jsonb, 0, 'Les feuilles tombent, il y a des marrons : c’est l’automne.', 5),
    ('7b4d1c9f-e971-5be9-a177-cef1179291c0'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Inès a un frère.
% texte Inès prête son vélo à son petit frère.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le texte parle de son petit frère.', 6),
    ('0faf8113-a8a2-5359-be17-722d6b8a74c4'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Qui parle ?
% texte « Ouvre grand la bouche, je regarde tes dents. »', 'mcq', '["le dentiste","le boulanger","la coiffeuse","le pompier"]'::jsonb, 0, 'Il regarde les dents : c’est le dentiste.', 7),
    ('3fd59873-1f53-517e-ba8f-54d1e82e93f2'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Pourquoi Sami rougit ?
% texte Sami a mangé le dernier gâteau. / « Qui l’a pris ? » dit maman. / Sami rougit.', 'mcq', '["il se sent coupable","il a trop chaud","il a encore faim","il est malade"]'::jsonb, 0, 'C’est lui qui a pris le gâteau. Il est gêné.', 8),
    ('cfa9e925-2a50-5e5c-9a01-4d7e4ace27aa'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Que va faire Lina ?
% texte Lina bâille. / Elle pose son livre et éteint la lampe.', 'mcq', '["dormir","manger","jouer","lire encore"]'::jsonb, 0, 'Elle bâille et elle éteint : elle va dormir.', 9),
    ('eed768b1-8e24-53b8-bf13-973e42c491fe'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Combien d’enfants jouent ?
% texte Zoé et Adam jouent aux billes. / Yanis arrive et joue aussi.', 'mcq', '["3","2","1","4"]'::jsonb, 0, 'Zoé, Adam, puis Yanis : ça fait trois enfants.', 10),
    ('6fb99a16-9e52-59ee-9d3f-1cbe3765ea97'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Le chien est content.
% texte Le chien remue la queue. / Son maître est rentré !', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il remue la queue : c’est l’indice.', 11),
    ('f77128e7-a314-5b4b-8e36-258bc778f314'::uuid, '60458a97-567d-5214-ae1d-20ff5fe7f9a2'::uuid, 'Que s’est-il passé en premier ?
% texte Awa a de la farine sur le nez. / Le gâteau cuit dans le four.', 'mcq', '["Awa a fait la pâte.","Awa a mangé le gâteau.","Le gâteau a brûlé.","Awa a lavé le four."]'::jsonb, 0, 'La farine est un indice : elle a fait la pâte avant.', 12)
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
   WHERE s.slug IN ('francais', 'francais', 'francais');
  SELECT count(*) INTO n_vides FROM public.subjects s
   WHERE s.slug IN ('francais', 'francais', 'francais')
     AND NOT EXISTS (SELECT 1 FROM public.chapters c WHERE c.subject_id = s.id);
  IF n_vides > 0 THEN
    RAISE EXCEPTION 'Migration 667 incomplète : % matiere(s) encore sans chapitre', n_vides;
  END IF;
  RAISE NOTICE 'Migration 667 OK : % chapitres sur les matieres visees.', n_chap;
END $$;
