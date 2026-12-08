-- =============================================================================
-- Studuel — Migration 666 : LE CP EN FRANÇAIS
--
-- ⚠️ FICHIER GÉNÉRÉ — ne pas éditer à la main.
--    Source : scripts/contenu/*.mjs
--    Regénérer : node scripts/seed-contenu.mjs --num 666 --modules francais-cp-a,francais-cp-b --titre "LE CP EN FRANÇAIS"
--
-- Le primaire, lot CP : les sons, les lettres muettes, comprendre un texte, la phrase.
-- Le primaire, lot CP : les mots, le genre et le nombre, le verbe, être et avoir, le vocabulaire.
--
-- Cette migration apporte : 16 chapitres, 16 leçons,
-- 16 quiz et 192 questions, sur 2 matières.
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
    ('0b883757-a9a6-59b5-8041-80900f72a29f'::uuid, 'francais', 'CP', 'Les premiers sons', 1, 'La lecture'),
    ('028a5db0-1970-59b8-8a55-cfb85b10263d'::uuid, 'francais', 'CP', 'Les sons ou, on, an, in, oi', 2, 'La lecture'),
    ('b61553f6-c2e0-5c71-8aa4-ac0b975156c4'::uuid, 'francais', 'CP', 'Les lettres qui changent de son', 3, 'La lecture'),
    ('a5f87149-5763-5de4-ace5-34509c62cd1d'::uuid, 'francais', 'CP', 'm devant m, b, p', 4, 'La lecture'),
    ('97667ae9-9cc0-5e9e-b08e-02e59305d8ba'::uuid, 'francais', 'CP', 'Les lettres muettes', 5, 'La lecture'),
    ('a4246578-3f79-56b8-9e58-2f1323f7bd06'::uuid, 'francais', 'CP', 'Comprendre un petit texte', 6, 'La lecture'),
    ('d5a3fb62-fd42-512f-9ed2-dfd0a34a26e6'::uuid, 'francais', 'CP', 'La phrase', 7, 'La phrase'),
    ('69f964c4-cb50-59c9-af08-2e5efde564f2'::uuid, 'francais', 'CP', 'Les types de phrases et la négation', 8, 'La phrase'),
    ('5adc1374-d7ed-5c5c-a06c-ed28c6cbc375'::uuid, 'francais', 'CP', 'Les boîtes de mots', 9, 'Les mots'),
    ('ad1130ae-3266-5bd1-897c-3cdfed6271f0'::uuid, 'francais', 'CP', 'Masculin et féminin', 10, 'Les mots'),
    ('f4bc4c70-e307-5c11-927d-ad1c3c87f954'::uuid, 'francais', 'CP', 'Singulier et pluriel', 11, 'Les mots'),
    ('9a0ae0b5-4f71-5d44-b415-05e9169630a9'::uuid, 'francais', 'CP', 'Le verbe change', 12, 'La conjugaison'),
    ('792a8172-7558-50ac-970e-4ef91102e633'::uuid, 'francais', 'CP', 'Être et avoir au présent', 13, 'La conjugaison'),
    ('f4f77958-d5f8-5d9c-b6fa-5b604e0198ce'::uuid, 'francais', 'CP', 'Contraires et synonymes', 14, 'Le vocabulaire'),
    ('f6cb973d-5559-5a34-859f-2f3c641fe910'::uuid, 'francais', 'CP', 'Familles de mots', 15, 'Le vocabulaire'),
    ('4c7b02ee-00e7-5c7b-b760-8e553a40c314'::uuid, 'francais', 'CP', 'L’ordre alphabétique', 16, 'Le vocabulaire')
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
    ('0b883757-a9a6-59b5-8041-80900f72a29f'::uuid, 'La lecture'),
    ('028a5db0-1970-59b8-8a55-cfb85b10263d'::uuid, 'La lecture'),
    ('b61553f6-c2e0-5c71-8aa4-ac0b975156c4'::uuid, 'La lecture'),
    ('a5f87149-5763-5de4-ace5-34509c62cd1d'::uuid, 'La lecture'),
    ('97667ae9-9cc0-5e9e-b08e-02e59305d8ba'::uuid, 'La lecture'),
    ('a4246578-3f79-56b8-9e58-2f1323f7bd06'::uuid, 'La lecture'),
    ('d5a3fb62-fd42-512f-9ed2-dfd0a34a26e6'::uuid, 'La phrase'),
    ('69f964c4-cb50-59c9-af08-2e5efde564f2'::uuid, 'La phrase'),
    ('5adc1374-d7ed-5c5c-a06c-ed28c6cbc375'::uuid, 'Les mots'),
    ('ad1130ae-3266-5bd1-897c-3cdfed6271f0'::uuid, 'Les mots'),
    ('f4bc4c70-e307-5c11-927d-ad1c3c87f954'::uuid, 'Les mots'),
    ('9a0ae0b5-4f71-5d44-b415-05e9169630a9'::uuid, 'La conjugaison'),
    ('792a8172-7558-50ac-970e-4ef91102e633'::uuid, 'La conjugaison'),
    ('f4f77958-d5f8-5d9c-b6fa-5b604e0198ce'::uuid, 'Le vocabulaire'),
    ('f6cb973d-5559-5a34-859f-2f3c641fe910'::uuid, 'Le vocabulaire'),
    ('4c7b02ee-00e7-5c7b-b760-8e553a40c314'::uuid, 'Le vocabulaire')
  ) AS v(id, theme)
 WHERE c.id = v.id AND c.theme IS DISTINCT FROM v.theme;

-- 2. Leçons ----------------------------------------------------------------
INSERT INTO public.lessons (id, chapter_id, title, content, position) VALUES
  ('16893b07-a6fc-5591-8393-138c7e0844cf', '0b883757-a9a6-59b5-8041-80900f72a29f', 'Les lettres se donnent la main', E'Lire, c’est comme un jeu de construction !\n\n## Les voyelles\nIl y en a six. Elles chantent toutes seules.\n\n% mot [a] ; [e] ; [i] ; [o] ; [u] ; [y]\n\n## La syllabe\nUne **consonne** et une **voyelle** se donnent la main. Ça fait une **syllabe**.\n\n~ l + a → la\n~ m + i → mi\n\nOn met les syllabes ensemble. Et voilà un **mot** !\n\n% syllabes vé-lo ; do-mi-no\n\n% image velo\n\n!> Lis toujours de gauche à droite. Les mots la et al, ce n’est pas pareil !\n\n> Les lettres font des syllabes. Les syllabes font des mots.', 1),
  ('99de0a7d-e62d-5935-bfde-ffd609269fb6', '028a5db0-1970-59b8-8a55-cfb85b10263d', 'Deux lettres, un seul son', E'Parfois, deux lettres se collent. Elles font **un seul son** !\n\n## Le loup et le roi\n% mot l[ou]p ; s[ou]ris\n\n% mot r[oi] ; p[oi]re\n\n## Les sons du nez\nPince ton nez et dis : ballon. Tu sens ? Ça vibre !\n\n% mot ball[on] ; mais[on]\n\n% mot lap[in] ; sap[in]\n\n% mot mam[an] ; d[en]t\n\n!> Dans lion, regarde bien l’ordre : o puis n. Si tu écris no, ça change tout !\n\n> Quand deux lettres se collent, elles font un nouveau son.', 1),
  ('07785d8a-3e68-5834-b9b1-9626da0791b5', 'b61553f6-c2e0-5c71-8aa4-ac0b975156c4', 'Trois lettres déguisées', E'Trois lettres aiment se déguiser : **c**, **g** et **s**.\n\n## La lettre c\n% mot [c]anard ; [c]itron\n\nDevant e et i, elle chante comme dans **serpent**.\n\n## La lettre g\n% mot [g]âteau ; [g]irafe\n\nDevant e et i, elle chante comme dans **jardin**.\n\n## La lettre s\n% mot [s]oleil ; ro[s]e ; poi[ss]on\n\nEntre deux voyelles, elle chante comme dans **zèbre**. Avec deux s, elle siffle !\n\n!> Un poisson et un poison, ce n’est pas pareil. Le poison est dangereux !\n\n> Pour bien lire c, g et s, je regarde la lettre d’après.', 1),
  ('e777aceb-a907-59da-89ab-89ff81c79ede', 'a5f87149-5763-5de4-ace5-34509c62cd1d', 'La règle de la lampe', E'Regarde bien ces deux mots.\n\n% mot d[an]se ; l[am]pe\n\nOn entend **le même son**. Mais on n’écrit pas pareil !\n\n## La règle\nDevant les lettres **m**, **b** et **p**, n se change en **m**.\n\n% mot ja[mb]e ; la[mp]e ; ti[mb]re ; po[mp]ier\n\n## Pour s’en souvenir\nLes lettres m, b et p sont copines. On ferme la bouche pour les dire !\n\n!> Le mot bonbon n’obéit pas. Il garde son n !\n\n% image bonbon\n\n> Devant m, b et p, j’écris m.', 1),
  ('310c1310-cf36-577b-8526-7e8e98a4b695', '97667ae9-9cc0-5e9e-b08e-02e59305d8ba', 'Les lettres qui font chut !', E'Dis le mot **chat**. Tu entends la lettre t ? Non ! Elle se tait.\n\n## Elles ne font pas de bruit\n% mot cha(t) ; lou(p) ; gro(s) ; tortu(e)\n\nLes lettres en gris sont **muettes**.\n\n## L’astuce\nCherche un mot de la famille. La lettre se réveille !\n\n| On n’entend pas | On entend |\n| un chat | un chaton |\n| petit | petite |\n| grand | grande |\n\n!> Au début d’un mot, h est muette aussi : un homme.\n\n% mot (h)omme ; (h)orloge\n\n> Une lettre muette s’écrit, mais ne s’entend pas.', 1),
  ('07b0b878-a750-55db-b7fb-c2f41066abd0', 'a4246578-3f79-56b8-9e58-2f1323f7bd06', 'Le film dans ma tête', E'Lis ce petit texte tout seul.\n\n% texte Ce matin, il pleut. / Lina prend son parapluie rouge. / Elle va à l’école avec Tom.\n\n## Le film dans ta tête\nTu as vu les images ? Alors tu as **compris** !\n\n% image parapluie\n\n## Les questions magiques\n- **Qui ?** Lina et Tom.\n- **Quand ?** Ce matin.\n- **Où ?** Ils vont à l’école.\n- **Quoi ?** Lina prend son parapluie.\n\n## Deviner\nPourquoi un parapluie ? Le texte le dit : il pleut !\n\n!> Ne réponds pas au hasard. Relis le texte !\n\n> Je lis, je fais le film dans ma tête, et je relis pour vérifier.', 1),
  ('9dbef0fd-0c86-568d-98bf-40f9335d9fbb', 'd5a3fb62-fd42-512f-9ed2-dfd0a34a26e6', 'Le petit train des mots', E'Une phrase, c’est un petit train de mots !\n\n% phrase [Le chat|qui ?] [dort|fait quoi ?].\n\n## Les trois secrets\n1. Elle commence par une **majuscule**.\n2. Elle finit par un **point**.\n3. Elle **veut dire** quelque chose.\n\n## L’ordre des mots\nLes mots ont une place, comme les wagons.\n\n| Ça va | Ça ne va pas |\n| Le lapin saute. | Saute lapin le. |\n\n!> Le bout de la ligne, ce n’est pas la fin de la phrase. Cherche le point !\n\n> Une phrase : une majuscule, un point, et ça veut dire quelque chose.', 1),
  ('a4aa29aa-c2a6-5b6a-bcbb-39a7f6131d02', '69f964c4-cb50-59c9-af08-2e5efde564f2', 'Le point qui change tout', E'Regarde le point à la fin. Il change tout !\n\n## Trois phrases\n| La phrase | Elle sert à |\n| Tu manges. | raconter |\n| Tu manges ? | demander |\n| Mange ta soupe ! | donner un ordre |\n\nLe point qui crie sert aussi quand on est surpris. Quel beau gâteau !\n\n% image gateau\n\n## Dire non\nPour dire le contraire, on ajoute **ne** et **pas**.\n\n% phrase Le chat [ne|non] dort [pas|non].\n\n!> Il faut les deux ! On n’écrit pas : je dors pas. On écrit : je ne dors pas.\n\n> Le point dit si je raconte, si je demande ou si je crie. Ne… pas, c’est pour dire non.', 1),
  ('b660c677-4045-5030-b505-df04e9615c3b', '5adc1374-d7ed-5c5c-a06c-ed28c6cbc375', 'Je range mes mots', E'Tu ranges tes jouets dans des boîtes ? Les mots aussi ont des boîtes !\n\n% phrase [Le|déterminant] [petit|adjectif] [lapin|nom] [saute|verbe].\n\n## La boîte des noms\nUne personne, un animal ou une chose.\n\n% image lapin ; bateau ; pomme\n\n## La boîte des verbes\nCe qu’on fait : sauter, manger, dormir.\n\n## Les autres boîtes\n- **Déterminants** : le, la, les, un, une, des. Ils marchent devant le nom.\n- **Adjectifs** : petit, rouge, doux. Ils disent comment c’est.\n\n!> Danser, c’est un verbe. Une danse, c’est un nom !\n\n> Le nom dit qui ou quoi. Le verbe dit ce qu’on fait. L’adjectif dit comment c’est.', 1),
  ('310f4c1d-4fbc-5217-b2f8-641e64a4dbb5', 'ad1130ae-3266-5bd1-897c-3cdfed6271f0', 'L’équipe un et l’équipe une', E'Tous les noms ont une équipe !\n\n## L’équipe un\nOn dit **un** ou **le**. Le nom est **masculin**.\n\n% image lapin ; bateau ; sapin\n\nun lapin, un bateau, un sapin\n\n## L’équipe une\nOn dit **une** ou **la**. Le nom est **féminin**.\n\n% image souris ; maison ; fleur\n\nune souris, une maison, une fleur\n\n## Le e du féminin\n| Masculin | Féminin |\n| un ami | une amie |\n| petit | petite |\n| grand | grande |\n\n!> Devant une voyelle, on dit l’. Pour savoir, essaie avec un ou une : une école.\n\n> Un, le : masculin. Une, la : féminin.', 1),
  ('1690f204-85a2-5a1c-945c-3b7a22ab4e62', 'f4bc4c70-e307-5c11-927d-ad1c3c87f954', 'Le s qui ne fait pas de bruit', E'Regarde bien les mots.\n\n## Un seul\n% objets pomme 1\n\n% mot une pomme\n\nC’est le **singulier**.\n\n## Plusieurs\n% objets pomme 3\n\n% mot des pomme[s]\n\nC’est le **pluriel**. Le mot prend un **s**. Chut, il est muet !\n\n## Les petits mots qui aident\n| Un seul | Plusieurs |\n| le, la | les |\n| un, une | des |\n| mon, ma | mes |\n\n!> On n’entend pas le s. Alors regarde le petit mot devant !\n\n> Avec les, des, mes ou deux, j’ajoute un s au nom.', 1),
  ('3ca811b0-ced6-504e-bc03-88df5e422948', '9a0ae0b5-4f71-5d44-b415-05e9169630a9', 'Le verbe caméléon', E'Le verbe change, comme un caméléon !\n\n## Il change avec la personne\n| Qui ? | Le verbe |\n| je | chante |\n| tu | chantes |\n| elle | chante |\n| nous | chantons |\n| vous | chantez |\n| ils | chantent |\n\n## Il change avec le temps\n~ Hier, j’ai chanté. → Maintenant, je chante. → Demain, je chanterai.\n\n## Un truc\nAvec **nous**, on voit souvent **ons**. Avec **vous**, on voit souvent **ez**.\n\n% mot nous jou[ons] ; vous jou[ez]\n\n!> Avec ils, on écrit nt à la fin. Mais chut, on ne l’entend pas !\n\n> Le verbe change avec la personne et avec le temps.', 1),
  ('ba5ca971-5953-587b-a83a-00c8930b4c9b', '792a8172-7558-50ac-970e-4ef91102e633', 'Les deux verbes stars', E'Deux verbes servent tout le temps. Apprends-les par cœur !\n\n## Le verbe être\nIl dit **comment je suis** : je suis content.\n\n| Qui ? | Être |\n| je | suis |\n| tu | es |\n| il, elle | est |\n| nous | sommes |\n| vous | êtes |\n| ils, elles | sont |\n\n## Le verbe avoir\nIl dit **ce que j’ai** : j’ai un vélo.\n\n| Qui ? | Avoir |\n| j’ | ai |\n| tu | as |\n| il, elle | a |\n| nous | avons |\n| vous | avez |\n| ils, elles | ont |\n\n% phrase [Je|qui ?] [suis|verbe] content. [J’|qui ?] [ai|verbe] un vélo.\n\n!> Ils sont, c’est être. Ils ont, c’est avoir !\n\n> Être et avoir : je les récite chaque jour, comme une chanson.', 1),
  ('e4e1d829-e7fb-5ede-9e3c-e44720788125', 'f4f77958-d5f8-5d9c-b6fa-5b604e0198ce', 'Pareil ou l’inverse ?', E'## Les contraires\nIls disent **l’inverse**. Comme le soleil et la lune, le jour et la nuit !\n\n% image soleil ; lune\n\n| Un mot | Son contraire |\n| grand | petit |\n| lourd | léger |\n| ouvrir | fermer |\n\n## Les synonymes\nIls disent **presque la même chose**.\n\n| Un mot | Son synonyme |\n| content | joyeux |\n| un vélo | une bicyclette |\n| finir | terminer |\n\n## Fabriquer un contraire\nOn ajoute un petit bout devant.\n\n% mot [dé]faire ; [in]visible ; [im]possible\n\n!> Chaud et froid, ce sont des contraires. Chaud et brûlant se ressemblent !\n\n> Contraires : l’inverse. Synonymes : presque pareil.', 1),
  ('270beed7-3465-5d5e-b84a-e8f06278b7df', 'f6cb973d-5559-5a34-859f-2f3c641fe910', 'Les mots cousins', E'Tu as des cousins ? Les mots aussi !\n\n## Une famille\n% famille dent : dent ; dentiste ; dentifrice\n\nOn voit **dent** partout. Et ces mots parlent tous des dents.\n\n## Fabriquer un cousin\n% image poire\n\n| Je pars de | Je fabrique |\n| une poire | un poirier |\n| un chant | un chanteur |\n| une maison | une maisonnette |\n\nLe **poirier** donne des poires. Le **chanteur** chante. La **maisonnette** est toute petite.\n\n!> Poire et poireau se ressemblent. Mais ils ne sont pas cousins !\n\n> Les mots d’une famille se ressemblent et parlent de la même chose.', 1),
  ('2b3d43e0-130d-5f33-b2d5-2524702725cc', '4c7b02ee-00e7-5c7b-b760-8e553a40c314', 'La chanson de l’alphabet', E'Chante l’alphabet avec moi !\n\n% texte a b c d e f g / h i j k l m n / o p q r s t u / v w x y z\n\nIl y a **26** lettres, toujours dans le même ordre.\n\n## Ranger des mots\nJe regarde la **première lettre**.\n\n% image avion ; ballon ; citron\n\n% mot [a]vion ; [b]allon ; [c]itron\n\n## Le dictionnaire\nLe dictionnaire range tous les mots dans cet ordre. Avion est au début. Zèbre est à la fin !\n\n!> Ne range pas les mots du plus court au plus long. Seule la première lettre compte !\n\n> Pour ranger des mots, je regarde la première lettre et je chante l’alphabet.', 1)
ON CONFLICT DO NOTHING;

-- 3. Quiz ------------------------------------------------------------------
-- Double garde : ON CONFLICT (id) protège du rejeu, et le NOT EXISTS protège
-- la leçon d’un SECOND quiz venu d’ailleurs — le hub de leçon lit son quiz en
-- .maybeSingle(), deux quiz feraient lever « multiple rows » à de vrais élèves.
INSERT INTO public.quizzes (id, title, subject, grade_level, chapter, is_free, lesson_id)
SELECT v.id, v.title, v.subject, v.grade_level, v.chapter, true, l.id
  FROM (VALUES
    ('9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Quiz — Les lettres se donnent la main', 'Français', 'CP', 'Les premiers sons', '16893b07-a6fc-5591-8393-138c7e0844cf'::uuid),
    ('66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quiz — Deux lettres, un seul son', 'Français', 'CP', 'Les sons ou, on, an, in, oi', '99de0a7d-e62d-5935-bfde-ffd609269fb6'::uuid),
    ('b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quiz — Trois lettres déguisées', 'Français', 'CP', 'Les lettres qui changent de son', '07785d8a-3e68-5834-b9b1-9626da0791b5'::uuid),
    ('98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Quiz — La règle de la lampe', 'Français', 'CP', 'm devant m, b, p', 'e777aceb-a907-59da-89ab-89ff81c79ede'::uuid),
    ('4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Quiz — Les lettres qui font chut !', 'Français', 'CP', 'Les lettres muettes', '310c1310-cf36-577b-8526-7e8e98a4b695'::uuid),
    ('7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Quiz — Le film dans ma tête', 'Français', 'CP', 'Comprendre un petit texte', '07b0b878-a750-55db-b7fb-c2f41066abd0'::uuid),
    ('a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Quiz — Le petit train des mots', 'Français', 'CP', 'La phrase', '9dbef0fd-0c86-568d-98bf-40f9335d9fbb'::uuid),
    ('64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Quiz — Le point qui change tout', 'Français', 'CP', 'Les types de phrases et la négation', 'a4aa29aa-c2a6-5b6a-bcbb-39a7f6131d02'::uuid),
    ('3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quiz — Je range mes mots', 'Français', 'CP', 'Les boîtes de mots', 'b660c677-4045-5030-b505-df04e9615c3b'::uuid),
    ('351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Quiz — L’équipe un et l’équipe une', 'Français', 'CP', 'Masculin et féminin', '310f4c1d-4fbc-5217-b2f8-641e64a4dbb5'::uuid),
    ('93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Quiz — Le s qui ne fait pas de bruit', 'Français', 'CP', 'Singulier et pluriel', '1690f204-85a2-5a1c-945c-3b7a22ab4e62'::uuid),
    ('306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Quiz — Le verbe caméléon', 'Français', 'CP', 'Le verbe change', '3ca811b0-ced6-504e-bc03-88df5e422948'::uuid),
    ('f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Quiz — Les deux verbes stars', 'Français', 'CP', 'Être et avoir au présent', 'ba5ca971-5953-587b-a83a-00c8930b4c9b'::uuid),
    ('321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quiz — Pareil ou l’inverse ?', 'Français', 'CP', 'Contraires et synonymes', 'e4e1d829-e7fb-5ede-9e3c-e44720788125'::uuid),
    ('c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Quiz — Les mots cousins', 'Français', 'CP', 'Familles de mots', '270beed7-3465-5d5e-b84a-e8f06278b7df'::uuid),
    ('bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Quiz — La chanson de l’alphabet', 'Français', 'CP', 'L’ordre alphabétique', '2b3d43e0-130d-5f33-b2d5-2524702725cc'::uuid)
  ) AS v(id, title, subject, grade_level, chapter, lesson_id)
  JOIN public.lessons l ON l.id = v.lesson_id
 WHERE NOT EXISTS (SELECT 1 FROM public.quizzes qz WHERE qz.lesson_id = l.id)
ON CONFLICT (id) DO NOTHING;

-- 4. Questions -------------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, kind, options, correct_index, explanation, position)
SELECT v.id, v.quiz_id, v.question, v.kind, v.options, v.correct_index, v.explanation, v.position
  FROM (VALUES
    ('f46f454a-811b-54c3-9947-bb451d35cfe5'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Quel mot va avec l’image ?
% image lune', 'mcq', '["lune","luge","une","dune"]'::jsonb, 0, 'On lit : lu, ne. C’est la lune.', 1),
    ('a8e69b8f-a9f9-5a72-8299-3cbbc485b9b5'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Quel mot va avec l’image ?
% image velo', 'mcq', '["vélo","vole","lavé","loto"]'::jsonb, 0, 'On lit : vé, lo. C’est un vélo.', 2),
    ('95d3307a-4332-59e9-b5a4-676d634deb60'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'La lettre a est une voyelle.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les voyelles sont a, e, i, o, u et y.', 3),
    ('5889ab73-4ef4-5b0d-9748-27d01642a6b8'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Quel mot commence comme lapin ?', 'mcq', '["lavabo","salade","tapis","cheval"]'::jsonb, 0, 'Lapin, lavabo : on entend pareil au début.', 4),
    ('3cec58a7-36e9-5690-84e0-586b32c09532'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Quel mot va avec l’image ?
% image robe', 'mcq', '["robe","rode","bore","rose"]'::jsonb, 0, 'On lit : ro, be. C’est une robe.', 5),
    ('a6139bc7-6a8c-5d4b-87f5-8c8d7ae9d27d'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Quel mot rime avec vélo ?', 'mcq', '["stylo","tapis","lune","fusée"]'::jsonb, 0, 'Vélo, stylo : on entend pareil à la fin.', 6),
    ('d38cfc85-1dc3-5be1-880f-dce9d3fbafd8'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Tape dans tes mains : domino. Il y a combien de syllabes ?', 'mcq', '["3","2","4","1"]'::jsonb, 0, 'On tape trois fois : do, mi, no.', 7),
    ('d2b1178f-f8f1-5108-bcc5-3e995027d555'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Lis le mot. C’est quelle image ?
% image robe ; bateau ; tortue ; poire : tortue', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'On lit : tor, tue. La tortue est sur l’image C.', 8),
    ('4937c681-49a1-5851-beaf-001a6f98819e'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'La lettre m est une voyelle.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, m est une consonne. Elle a besoin d’une voyelle pour chanter.', 9),
    ('bd9c60f3-db3b-54b1-a558-e9b7add01f1a'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Quel mot est bien écrit ?
% image tortue', 'mcq', '["tortue","totrue","trotue","tortu"]'::jsonb, 0, 'On écrit : tor, tue. L’ordre des lettres compte !', 10),
    ('c7fcd1e6-c411-568d-a737-19c071122e96'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Dans quel mot on entend deux syllabes ?', 'mcq', '["moto","domino","nez","animal"]'::jsonb, 0, 'Moto : mo, to. On tape deux fois.', 11),
    ('520b4140-ac84-583a-afca-72da8571617c'::uuid, '9eedc7f8-a1b0-54b4-8d5a-b1a3334cd467'::uuid, 'Lis les mots. Lequel est un animal ?', 'mcq', '["rat","riz","rue","roi"]'::jsonb, 0, 'On lit : rat. C’est un petit animal.', 12),
    ('866d32b6-0231-5383-b27b-e4b98b6caa22'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot va avec l’image ?
% image souris', 'mcq', '["souris","soris","sonris","surouis"]'::jsonb, 0, 'On lit : sou, ris. C’est une souris.', 1),
    ('8992e27e-54d6-5f28-8d80-f8fe4dc73f3d'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot va avec l’image ?
% image ballon', 'mcq', '["ballon","ballou","ballan","balloi"]'::jsonb, 0, 'À la fin, on entend comme dans maison. On écrit o et n.', 2),
    ('6d59b192-74c4-5e31-a98c-aaf61d3d8f83'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Dans le mot loup, on entend le même son que dans poule.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Loup, poule : c’est le même son.', 3),
    ('856bbe3b-3020-5bb7-b4d7-30e253ec325e'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot rime avec lapin ?', 'mcq', '["sapin","ballon","souris","roi"]'::jsonb, 0, 'Lapin, sapin : on entend pareil à la fin.', 4),
    ('fdc3d5a0-1164-5ac2-aca7-0de5897d80a3'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot va avec l’image ?
% image poire', 'mcq', '["poire","poure","pire","poine"]'::jsonb, 0, 'Les lettres o et i se collent. On lit : poire.', 5),
    ('ec3c136c-43e8-59b2-9907-af16149304c4'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot rime avec roi ?', 'mcq', '["moi","loup","lion","main"]'::jsonb, 0, 'Roi, moi : on entend pareil à la fin.', 6),
    ('87463be5-423d-59ff-a411-598bc041e2b2'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot va avec l’image ?
% image poisson', 'mcq', '["poisson","poussin","boisson","poison"]'::jsonb, 0, 'On lit : poi, sson. C’est un poisson.', 7),
    ('c46fa197-afbe-56b1-b1c3-abb63bf9496c'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot rime avec maman ?', 'mcq', '["ruban","maison","genou","matin"]'::jsonb, 0, 'Maman, ruban : on entend pareil à la fin.', 8),
    ('8ea2d8e0-d39f-5ca6-ba2d-d6ef66157d41'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Dans le mot lapin, on entend le même son que dans maison.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Lapin rime avec sapin. Maison rime avec ballon.', 9),
    ('f404f681-b7ff-56a7-9798-c3aeb21e4d90'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Lis le mot. C’est quelle image ?
% image lapin ; sapin ; souris ; soleil : sapin', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Le mot commence par la lettre s et finit comme lapin : sapin.', 10),
    ('b78d651d-df84-5139-9843-dbdedf4226d7'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Quel mot est bien écrit ?
% image voiture', 'mcq', '["voiture","vouture","viture","vointure"]'::jsonb, 0, 'On entend comme dans roi. On écrit o et i.', 11),
    ('f2827d46-db1a-5d01-ac2d-84f75145f26b'::uuid, '66776192-2c16-54e6-b234-6caee05663c1'::uuid, 'Lis les mots. Lequel se mange ?', 'mcq', '["bonbon","bouton","balcon","biberon"]'::jsonb, 0, 'On lit : bon, bon. Ça se mange, miam !', 12),
    ('4a76a744-1ea0-522f-ae44-10e51035a867'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quel mot va avec l’image ?
% image citron', 'mcq', '["citron","cotron","cutron","catron"]'::jsonb, 0, 'Devant la lettre i, c chante comme dans serpent.', 1),
    ('11167141-5477-5d65-8f3b-9912a8d3c3d8'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quel mot va avec l’image ?
% image canard', 'mcq', '["canard","cinard","cenard","sanard"]'::jsonb, 0, 'Devant la lettre a, c chante comme dans cadeau.', 2),
    ('dac0aa39-9cf6-52e3-84c1-49a930ffe41e'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quel mot commence comme girafe ?', 'mcq', '["genou","gâteau","gomme","guitare"]'::jsonb, 0, 'Girafe, genou : g chante comme dans jardin.', 3),
    ('de9d3431-3a3f-50f0-a4f7-5af6b07a5d6b'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Dans le mot rose, la lettre s chante comme dans zèbre.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Elle est entre deux voyelles.', 4),
    ('98660e30-28b0-5064-b186-8bd673eccebc'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quel mot commence comme cadeau ?', 'mcq', '["carotte","citron","cerise","cinéma"]'::jsonb, 0, 'Cadeau, carotte : on entend pareil au début.', 5),
    ('a7df3771-cbaf-57e5-a7e3-d24bc511a1e5'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quel mot va avec l’image ?
% image gateau', 'mcq', '["gâteau","cadeau","bateau","radeau"]'::jsonb, 0, 'Le mot commence par g : gâteau.', 6),
    ('4ec6318c-43fc-5484-8f4e-4ef39c87248c'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quel mot va avec l’image ?
% image poisson', 'mcq', '["poisson","poison","poizon","poinson"]'::jsonb, 0, 'Avec deux s, ça siffle. C’est un poisson !', 7),
    ('3b327c13-c0ef-5c58-b9fd-788846e0bd4d'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Dans le mot cerise, la lettre c chante comme dans canard.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Devant e, elle chante comme dans serpent.', 8),
    ('171a4a77-00b2-562c-9779-30779f7a47e8'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Dans quel mot s chante comme dans zèbre ?', 'mcq', '["fusée","tasse","salade","poussin"]'::jsonb, 0, 'Dans fusée, s est entre deux voyelles.', 9),
    ('1d69401f-a0a5-54c5-933b-c0048af08955'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Lis le mot. C’est quelle image ?
% image bougie ; ballon ; cadeau ; gateau : bougie', 'mcq', '["A","B","C","D"]'::jsonb, 0, 'On lit : bou, gie. C’est la bougie.', 10),
    ('f37e3dd0-137e-5250-8472-1d5eb4fa0cf2'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Quel mot est bien écrit ?
% image couronne', 'mcq', '["couronne","couroine","gouronne","ceuronne"]'::jsonb, 0, 'On lit : cou, ronne. C’est une couronne.', 11),
    ('0b4e8e6f-9378-567a-a02b-185c0c4bd0ab'::uuid, 'b1552b70-c403-5088-a660-2f1694f503ba'::uuid, 'Dans quel mot g chante comme dans gâteau ?', 'mcq', '["gomme","nuage","girafe","plage"]'::jsonb, 0, 'Devant la lettre o, g chante comme dans gâteau.', 12),
    ('77e20fe7-5072-5531-9802-6f9a57d1089f'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Comment on écrit ? Je saute sur une seule…', 'mcq', '["jambe","janbe","jonbe","jamde"]'::jsonb, 0, 'Devant b, on écrit m : jambe.', 1),
    ('d24945ed-32ce-5dea-9a14-9783d191875b'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Devant la lettre p, on écrit m.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Comme dans lampe.', 2),
    ('54ba61fb-84c2-52a6-9c92-8438d81952f1'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Comment on écrit ? Le soir, j’allume la…', 'mcq', '["lampe","lanpe","lompe","lamqe"]'::jsonb, 0, 'Devant p, on écrit m : lampe.', 3),
    ('ef760b59-7d6c-5a2f-b3a9-6eae2e2a90d3'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Quel mot va avec l’image ?
% image bonbon', 'mcq', '["bonbon","bombom","bonbom","bombon"]'::jsonb, 0, 'Bonbon est une exception : il garde son n.', 4),
    ('a008e217-7078-5a5a-aede-778f1e6e615d'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Dans quel mot on voit n ?', 'mcq', '["danse","jambe","lampe","timbre"]'::jsonb, 0, 'Devant la lettre s, on garde n : danse.', 5),
    ('92610911-9c6e-5104-aeaa-763ac871a9b2'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Devant la lettre d, on écrit m.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! C’est devant m, b et p. On écrit : dindon.', 6),
    ('d0a5f2bd-8768-54b2-9461-16a91351fe29'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Comment on écrit ? Il éteint le feu, c’est le…', 'mcq', '["pompier","ponpier","pompié","ponpié"]'::jsonb, 0, 'Devant p, on écrit m : pompier.', 7),
    ('4d8c56c0-12aa-569e-98a4-0dcbd3972222'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Comment on écrit ? Je colle sur la lettre un…', 'mcq', '["timbre","tinbre","tembre","timbe"]'::jsonb, 0, 'Devant b, on écrit m : timbre.', 8),
    ('ed17dcd4-26ae-5ad2-8ba6-0a66160f0c33'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Les lettres copines de m sont b, p et…', 'mcq', '["m","t","d","s"]'::jsonb, 0, 'On écrit m devant m, b et p.', 9),
    ('0e1c8e24-969d-56d8-af8f-766f2425bbdd'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Je dors dans ma ___.', 'mcq', '["chambre","chanbre","chombre","chamdre"]'::jsonb, 0, 'Devant b, on écrit m : chambre.', 10),
    ('5f59ab58-bfba-51e4-b419-4f9ba97e596b'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Attention, tu vas ___ !', 'mcq', '["tomber","tonber","tomder","tonder"]'::jsonb, 0, 'Devant b, on écrit m : tomber.', 11),
    ('325853ef-a2b5-58d0-b577-6d26412007df'::uuid, '98525641-94e1-5f7c-9c2d-20ee9372e22a'::uuid, 'Comment on écrit ? Boum, boum, je joue du…', 'mcq', '["tambour","tanbour","tomdour","tandour"]'::jsonb, 0, 'Devant b, on écrit m : tambour.', 12),
    ('b2086318-3dfb-51bf-98ef-fc46b756688e'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Quelle lettre est muette ?
% mot petit', 'mcq', '["t","p","i","e"]'::jsonb, 0, 'On entend la lettre t dans petite. Dans petit, elle se tait.', 1),
    ('bf8c91ea-b1a8-50b9-8c3f-71b804697fe8'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Quel mot va avec l’image ?
% image souris', 'mcq', '["souris","souri","sourit","sourie"]'::jsonb, 0, 'Il y a une lettre muette à la fin : s.', 2),
    ('7dbe8169-558e-5f61-a5f5-76beb35540ff'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Dans le mot loup, on entend la lettre p.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, la lettre p est muette. Chut !', 3),
    ('f3851b08-ce88-5a7b-801b-5b13062d86f8'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Une lettre muette, on l’écrit quand même.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On l’écrit, mais on ne l’entend pas.', 4),
    ('69d0e560-3dba-592a-aa59-5cb16f748b0f'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Quelle lettre est muette ?
% mot hibou', 'mcq', '["h","i","b","o"]'::jsonb, 0, 'On lit hibou sans dire la lettre h. Elle se tait.', 5),
    ('33d9d30b-9c80-5a78-b0a5-a67512efefab'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Quel mot t’aide à trouver la fin de grand ?', 'mcq', '["grande","grain","graine","gras"]'::jsonb, 0, 'Dans grande, on entend d. Alors grand finit par d.', 6),
    ('f9d1f815-1917-5838-a1e8-56be152ab952'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Comment on écrit ? C’est le papa du chaton.', 'mcq', '["chat","cha","chas","chad"]'::jsonb, 0, 'Dans chaton, on entend t. Alors on écrit chat.', 7),
    ('1ffa3e60-ce75-5b40-afd8-9358945bda33'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Comment on écrit ? Le contraire de petit, c’est…', 'mcq', '["grand","gran","grant","grans"]'::jsonb, 0, 'On pense à grande. Il y a un d à la fin.', 8),
    ('9bb141fa-42ab-5dd1-b57b-c24a7da89c9f'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Quelle lettre est muette ?
% mot gros', 'mcq', '["s","g","r","o"]'::jsonb, 0, 'On l’entend dans grosse. Dans gros, elle se tait.', 9),
    ('a098db18-de66-5dc4-9b00-bc9c743cfb32'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Je bois du ___.', 'mcq', '["lait","lai","laid","lais"]'::jsonb, 0, 'On pense à laitier. Il y a un t muet à la fin.', 10),
    ('af4e7638-3878-5d81-8500-e25ded312731'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Dans quel mot la dernière lettre s’entend ?', 'mcq', '["sac","rat","loup","nid"]'::jsonb, 0, 'Sac : on entend bien la fin. Les autres se taisent.', 11),
    ('b60774f7-6925-5e8a-886b-8971f700393a'::uuid, '4ff74caf-16ba-518c-b567-4e52629c5a6d'::uuid, 'Dans le mot tortue, la dernière lettre est muette.
% image tortue', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Tortue finit par e. On ne l’entend pas.', 12),
    ('82489ea6-432f-5d4f-b748-1359e9af6fba'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'De quelle couleur est le chat ?
% texte Tom a un petit chat. / Son chat est noir.', 'mcq', '["noir","blanc","roux","gris"]'::jsonb, 0, 'Le texte dit : son chat est noir.', 1),
    ('4132d303-9a2f-5ab7-b5ea-1dd6cfeb2e2c'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Où est le lapin ?
% texte Le lapin a peur. / Il se cache sous le lit.', 'mcq', '["sous le lit","sur le lit","sous la table","dans le jardin"]'::jsonb, 0, 'Le texte dit : il se cache sous le lit.', 2),
    ('d404b882-0298-570f-ae9c-62b168a5d034'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Lina mange une pomme.
% texte Lina a faim. / Elle mange une poire.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, elle mange une poire.', 3),
    ('a8a94766-737b-5593-bd4a-7dd847033f90'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Qui a le vélo ?
% texte Awa a un vélo. / Noé a une moto. / Zoé a un bateau.', 'mcq', '["Awa","Noé","Zoé","Tom"]'::jsonb, 0, 'Le texte dit : Awa a un vélo.', 4),
    ('a1487b30-76ff-524b-a1b1-4ad830f34443'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'C’est quel moment ?
% texte La lune brille. / Tout le monde dort.', 'mcq', '["la nuit","le matin","midi","le goûter"]'::jsonb, 0, 'La lune brille et tout le monde dort : c’est la nuit.', 5),
    ('b8f0783b-d59b-5254-ad76-f2017967fede'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Papa fait un gâteau.
% texte Papa est dans la cuisine. / Il fait un gâteau pour Sami.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Papa fait un gâteau pour Sami.', 6),
    ('3a1792e4-ff5f-57ca-8f71-4293aec48845'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Il fait quel temps ?
% texte Malo ouvre son parapluie. / Ses bottes sont mouillées.', 'mcq', '["il pleut","il neige","il fait beau","il y a du vent"]'::jsonb, 0, 'Un parapluie et des bottes mouillées : il pleut !', 7),
    ('1e4510f9-7047-5882-a6a2-ca17a3a42ff8'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'C’est quel animal ?
% texte Je nage tout le temps. / Je n’ai pas de pattes. / Je vis dans l’eau.', 'mcq', '["un poisson","un canard","une tortue","un lapin"]'::jsonb, 0, 'Il nage et il n’a pas de pattes : c’est un poisson.', 8),
    ('5819abfb-3e8b-5770-a66c-bf210d7f0b6e'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Pourquoi Jade est triste ?
% texte Jade pleure. / Son ballon est parti dans le ciel.', 'mcq', '["son ballon est parti","elle a faim","elle est tombée","il fait froid"]'::jsonb, 0, 'Son ballon est parti dans le ciel. C’est triste.', 9),
    ('b2187717-4004-51f5-8efc-a1c648d89961'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'C’est une fête pour qui ?
% texte Inès invite Tom. / Il y a un gâteau et sept bougies. / Inès souffle !', 'mcq', '["Inès","Tom","Sami","Papa"]'::jsonb, 0, 'C’est Inès qui souffle les bougies : c’est son anniversaire.', 10),
    ('962b4bd8-de19-59ab-be2e-b99de3bb6371'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Léo arrive le premier.
% texte Léo court vite. / Mais Zoé court plus vite que lui.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Zoé court plus vite que Léo.', 11),
    ('8ea580ed-954a-566d-bc9e-9b20fa5ba541'::uuid, '7603a855-9076-509c-8901-2ff2a77bbcfb'::uuid, 'Que fait Yanis en premier ?
% texte Yanis met son pyjama. / Puis il se brosse les dents. / Après, il lit un livre.', 'mcq', '["il met son pyjama","il lit un livre","il dort","il se brosse les dents"]'::jsonb, 0, 'En premier, il met son pyjama.', 12),
    ('a2b8178e-a9c4-5946-a232-6bf8cf8f64f3'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Une phrase commence toujours par…', 'mcq', '["une majuscule","un point","un chiffre","une virgule"]'::jsonb, 0, 'Une phrase commence par une majuscule.', 1),
    ('a00fc5d3-20a2-542d-8a04-debfce0a19fa'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Une phrase finit par…', 'mcq', '["un point","une majuscule","une virgule","un mot long"]'::jsonb, 0, 'À la fin d’une phrase, il y a un point.', 2),
    ('9bd239a8-8fbd-5aa0-b1c2-0d361fbd09de'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'C’est une phrase.
% texte Le canard nage.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Une majuscule, un point, et ça veut dire quelque chose.', 3),
    ('02a92079-0186-5d51-ae9b-f07d8e60ef5c'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'C’est une phrase.
% texte Nage canard le.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, les mots ne sont pas dans l’ordre. Ça ne veut rien dire.', 4),
    ('18fc97cb-a3d2-5cf5-98e7-ed0eaa40ad23'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Lis. Quelle phrase va avec l’image ?
% image chaton', 'mcq', '["C’est un chat.","C’est un chien.","C’est un rat.","C’est un lion."]'::jsonb, 0, 'Sur l’image, il y a un chat.', 5),
    ('59344701-4773-5865-8a04-cf06f825ade4'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Il manque quoi ?
% texte Tom joue au ballon', 'mcq', '["le point","la majuscule","un mot","rien du tout"]'::jsonb, 0, 'Il manque le point à la fin.', 6),
    ('9db7920d-6b8f-525f-8dfe-064d058dc0a6'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Il manque quoi ?
% texte la souris mange.', 'mcq', '["la majuscule","le point","un mot","rien du tout"]'::jsonb, 0, 'Une phrase commence par une majuscule : La souris mange.', 7),
    ('9c04a22e-e897-58a7-8acf-3f6240bef26b'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Il y a combien de phrases ?
% texte Il neige. Zoé sort. Elle fait une boule.', 'mcq', '["3","2","1","4"]'::jsonb, 0, 'On compte les points : il y en a trois.', 8),
    ('97072d3d-166c-5517-9a4c-fe0d98c4db6e'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Lis. Quelle phrase est dans le bon ordre ?', 'mcq', '["Léa lit un livre.","Un lit Léa livre.","Lit livre Léa un.","Livre un Léa lit."]'::jsonb, 0, 'Qui ? Léa. Fait quoi ? Elle lit un livre.', 9),
    ('a757dfa8-4192-58ac-a397-650f5ab1745a'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'On remet dans l’ordre. Quel mot vient en premier ?
% texte vole — L’avion — très — haut.', 'mcq', '["L’avion","vole","très","haut"]'::jsonb, 0, 'L’avion a une majuscule. La phrase : L’avion vole très haut.', 10),
    ('aa668e9d-ba1b-54d8-a952-f8bec6783271'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Il y a combien de mots ?
% texte Le lapin mange.', 'mcq', '["3","2","4","1"]'::jsonb, 0, 'On compte : Le, lapin, mange. Trois mots.', 11),
    ('0a418c9c-2778-51bb-aa04-d65854bb3c55'::uuid, 'a528e23f-ab6c-5925-b771-dc842cc7932c'::uuid, 'Le mot lapin tout seul, c’est une phrase.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Une phrase raconte quelque chose : Le lapin saute.', 12),
    ('c961d8b1-072c-510a-81f3-8914c491fd3e'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Cette phrase sert à quoi ?
% texte Tu viens ?', 'mcq', '["demander","raconter","crier","dire non"]'::jsonb, 0, 'Elle finit par un point d’interrogation : elle demande.', 1),
    ('6423c328-f1c4-53a2-852e-1d2bc75e581a'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Cette phrase sert à quoi ?
% texte Tom mange une poire.', 'mcq', '["raconter","demander","donner un ordre","dire non"]'::jsonb, 0, 'Elle finit par un point tout simple : elle raconte.', 2),
    ('5e327f18-360a-5466-a1bd-a21bc29d91a8'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Cette phrase pose une question.
% texte Où est ma clé ?', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il y a un point d’interrogation à la fin.', 3),
    ('bc755564-aeff-5cb1-9379-2708adeabdfc'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Quelle phrase dit non ?', 'mcq', '["Il ne pleut pas.","Il pleut.","Il pleut beaucoup.","Il pleut ce matin."]'::jsonb, 0, 'On voit ne et pas : la phrase dit non.', 4),
    ('970548a6-6766-548a-9f08-714f5400ecc1'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Cette phrase donne un ordre.
% texte Le soleil brille.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, elle raconte. Un ordre, c’est : Range ta chambre !', 5),
    ('5c34e9c5-fd28-5cb6-9f6e-9cd891eb4a20'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Quelle phrase donne un ordre ?', 'mcq', '["Ferme la porte !","La porte est rouge.","Où est la porte ?","La porte est ouverte."]'::jsonb, 0, 'On demande de faire quelque chose : c’est un ordre.', 6),
    ('dd6cdb77-aadf-5381-8030-038f2d5a9a02'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Lis. Quel est le bon point ?
% texte Comment tu t’appelles', 'mcq', '["?",".","!",","]'::jsonb, 0, 'C’est une question : on met un point d’interrogation.', 7),
    ('02d3261e-1a17-5108-b2ba-3336d9cf2bdc'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Quel est le contraire de : Lina dort ?', 'mcq', '["Lina ne dort pas.","Lina dort bien.","Lina dort encore.","Lina a dormi."]'::jsonb, 0, 'Pour dire non, on ajoute ne et pas.', 8),
    ('390a8df0-f098-511e-8219-a21777d4a622'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Lis. Quel est le bon point ?
% texte Comme il est beau, ton vélo', 'mcq', '["!","?",",",":"]'::jsonb, 0, 'On est surpris et content : on met un point d’exclamation.', 9),
    ('82d2a67b-49b6-5630-8ccd-2d8b51894cb3'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Le chien ne mange ___.', 'mcq', '["pas","ne","non","plat"]'::jsonb, 0, 'On encadre le verbe avec ne et pas.', 10),
    ('2eedf35a-efe4-593b-93fc-8ec4aa42c471'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Cette phrase dit que Malo a peur.
% texte Malo n’a pas peur.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On voit n’ et pas : Malo n’a pas peur.', 11),
    ('915c7c25-2ad9-5813-ae94-4f709c57d11f'::uuid, '64c24d24-d7b4-52cd-af48-2a91973ccd48'::uuid, 'Quelle phrase est bien écrite ?', 'mcq', '["Je ne sais pas.","Je sais pas.","Je ne sais.","Je pas sais."]'::jsonb, 0, 'Il faut les deux petits mots : ne et pas.', 12),
    ('81049690-0bb9-56e6-9872-d35034ffeaa6'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Dans quelle boîte on range le mot lapin ?', 'mcq', '["les noms","les verbes","les adjectifs","les déterminants"]'::jsonb, 0, 'Un lapin, c’est un animal. C’est un nom.', 1),
    ('d8f7d456-4c6e-5772-9bcc-9fa57cd693f2'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Dans quelle boîte on range le mot manger ?', 'mcq', '["les verbes","les noms","les adjectifs","les déterminants"]'::jsonb, 0, 'Manger, c’est une action. C’est un verbe.', 2),
    ('59298652-a387-557c-b7e3-dc083ed1f70d'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Le mot bateau est un nom.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Un bateau, c’est une chose. C’est un nom.', 3),
    ('e081e9ce-6182-5877-8e6b-fb2535fdedcc'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quel mot est un verbe ?', 'mcq', '["courir","école","rouge","une"]'::jsonb, 0, 'Courir, c’est une action. C’est un verbe.', 4),
    ('1ae6b822-e2a3-5260-9c78-ef7727362a9c'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quel mot dit comment c’est ?', 'mcq', '["petit","chat","dormir","le"]'::jsonb, 0, 'Petit dit comment c’est : c’est un adjectif.', 5),
    ('b0a341bd-bc65-5ebe-9577-9d930ec2407c'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Le mot sauter est un nom.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Sauter, c’est une action : c’est un verbe.', 6),
    ('eb886763-c2e7-5f6b-ac1c-7b70c6023fac'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quel est le verbe ?
% texte Le canard nage.', 'mcq', '["nage","Le","canard","il n’y en a pas"]'::jsonb, 0, 'Que fait le canard ? Il nage. Le verbe, c’est nage.', 7),
    ('26815db2-647c-58a8-8dd9-de78f21527c8'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quel est l’adjectif ?
% texte Zoé a un vélo rouge.', 'mcq', '["rouge","vélo","Zoé","a"]'::jsonb, 0, 'Comment est le vélo ? Il est rouge.', 8),
    ('a380e5d2-c742-5595-83e6-5c3fbdf28802'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quel mot n’est pas dans la bonne boîte ?
% texte pomme — tortue — livre — dormir', 'mcq', '["dormir","pomme","tortue","livre"]'::jsonb, 0, 'Dormir est un verbe. Les autres sont des noms.', 9),
    ('1dc2725c-904e-501e-82c9-edf0d52b49dd'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quel petit mot va devant le nom ?
% texte … maison est grande.', 'mcq', '["La","Dort","Petit","Vite"]'::jsonb, 0, 'La maison : le déterminant marche devant le nom.', 10),
    ('ee9e54e9-bcd2-5faf-8f0d-c4db70267eb3'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Quel mot est un nom de personne ?', 'mcq', '["le maître","le chien","la table","la poire"]'::jsonb, 0, 'Le maître est une personne.', 11),
    ('07888799-37b7-554c-a6ae-033ae3fba9d3'::uuid, '3fc78f8a-62a4-5e7e-80a5-f7188af42f53'::uuid, 'Dans la phrase, il y a un adjectif.
% texte Le gros chat dort.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Comment est le chat ? Il est gros.', 12),
    ('33a00722-3efc-5174-870e-5a04378792f9'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'On dit un ou une ?
% image poire', 'mcq', '["une","un","des","le"]'::jsonb, 0, 'On dit une poire. Le mot est féminin.', 1),
    ('b59ebbb7-bd24-58f9-a4f6-0817f1c88cbe'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Le mot chapeau est masculin.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On dit un chapeau.', 2),
    ('9630b004-0d41-5398-a268-88547fc7f1b8'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Quel mot est féminin ?', 'mcq', '["lune","soleil","ballon","jardin"]'::jsonb, 0, 'On dit une lune. C’est féminin.', 3),
    ('9b1b953c-0866-59b4-be3b-89b94b5a2528'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'On dit un ou une ?
% image poisson', 'mcq', '["un","une","la","des"]'::jsonb, 0, 'On dit un poisson. Le mot est masculin.', 4),
    ('008fe4ac-9e8f-5f73-bdd7-de8173d0c3f5'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Quel mot est masculin ?', 'mcq', '["livre","robe","table","porte"]'::jsonb, 0, 'On dit un livre. C’est masculin.', 5),
    ('e6a530bc-ef09-5738-b779-5c01f992cbb9'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Le mot voiture est masculin.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On dit une voiture. C’est féminin.', 6),
    ('2ade172e-e9ce-5845-af6a-e85473299803'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Tom est un garçon. Zoé est une…', 'mcq', '["fille","dame","fils","frère"]'::jsonb, 0, 'Un garçon, une fille.', 7),
    ('b105f1e6-aa5c-5256-bc7e-a5f990e7bead'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Le chat est petit. La souris est ___.', 'mcq', '["petite","petit","petits","petis"]'::jsonb, 0, 'La souris : c’est féminin. On ajoute e : petite.', 8),
    ('6c784cf7-d5c4-538d-b5e0-f9aa44d07ce2'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'La femelle du chien, c’est…', 'mcq', '["la chienne","la chatte","le chiot","la poule"]'::jsonb, 0, 'Un chien, une chienne.', 9),
    ('3910e8ad-98ab-5473-896f-c610f622d9f5'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Lis. Quelle phrase est bien écrite ?', 'mcq', '["une grande maison","une grand maison","un grande maison","un grand maison"]'::jsonb, 0, 'Une maison est féminin. On écrit grande, avec un e.', 10),
    ('fc9dabe0-9c2c-5689-a660-606bcebe4ff3'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Le mot école est féminin.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On dit une école.', 11),
    ('49760153-199b-5001-919a-39e8043cfc6d'::uuid, '351d5926-df8d-5db3-bdec-0fe262e73c37'::uuid, 'Un maître, une…', 'mcq', '["maîtresse","maison","matrice","mairie"]'::jsonb, 0, 'Un maître, une maîtresse.', 12),
    ('5a30283e-bb30-5dc8-823a-15d97977f26d'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Lis. Qu’est-ce qui va avec l’image ?
% objets chaton 3', 'mcq', '["des chats","un chat","le chat","mon chat"]'::jsonb, 0, 'Il y a trois chats. C’est le pluriel : des chats.', 1),
    ('077719b6-2a8a-5ecd-8f6f-bfb1ceb40217'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Lis. Qu’est-ce qui va avec l’image ?
% objets velo 1', 'mcq', '["un vélo","des vélos","les vélos","mes vélos"]'::jsonb, 0, 'Il y a un seul vélo. C’est le singulier.', 2),
    ('254fde98-d088-5594-a499-8a1b9ba29077'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Quand il y a plusieurs choses, c’est le pluriel.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Plusieurs, c’est le pluriel.', 3),
    ('70564971-bdfe-5684-9aed-f6345f63dcf6'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Comment on écrit ?
% objets fleur 4', 'mcq', '["des fleurs","des fleur","une fleurs","des fleures"]'::jsonb, 0, 'Avec des, le nom prend un s : des fleurs.', 4),
    ('1ee1e704-ed81-5f6e-b759-033d490fcb89'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'J’ai deux ___.', 'mcq', '["frères","frère","frèrs","frèret"]'::jsonb, 0, 'Deux, c’est plusieurs. On ajoute un s.', 5),
    ('505619f0-8f48-5e82-831e-f23eded46554'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Le s du pluriel s’entend toujours.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Il est muet. On l’écrit, mais on ne l’entend pas.', 6),
    ('23eb114e-8396-5f6c-9619-3a4f353e3bad'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Comment on écrit ? Je mange une seule…', 'mcq', '["pomme","pommes","pomms","pommet"]'::jsonb, 0, 'Une seule : c’est le singulier. Pas de s.', 7),
    ('499c407c-96a6-5ef1-b920-4fb363beb072'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, '___ lapins courent.', 'mcq', '["Les","Le","La","Un"]'::jsonb, 0, 'Lapins a un s. Il y en a plusieurs : les lapins.', 8),
    ('d6655dbb-fe0f-5332-b6ee-14cd03baa654'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Comment on écrit ?
% objets cle 2', 'mcq', '["deux clés","deux clé","deux clées","deux clet"]'::jsonb, 0, 'Deux clés : il y en a plusieurs. On ajoute un s.', 9),
    ('372e3994-624c-5020-b87a-437e74e17973'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Il y a combien de noms au pluriel ?
% texte Les canards ont un nid.', 'mcq', '["1","2","3","0"]'::jsonb, 0, 'Les canards : plusieurs. Un nid : un seul.', 10),
    ('fab67309-4a90-5237-88c6-c90a0e894cca'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Il y a un seul chien.
% texte Mes chiens jouent.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Mes chiens, avec un s : il y en a plusieurs.', 11),
    ('cc5ac66f-fe2d-5438-9552-780f7bee4f9c'::uuid, '93f1c051-7ae0-5833-b1fd-d80067496a85'::uuid, 'Lis. Quel groupe est bien écrit ?', 'mcq', '["des petits sapins","des petit sapins","un petits sapin","des petits sapin"]'::jsonb, 0, 'Au pluriel, le s va sur petits et sur sapins.', 12),
    ('09057b81-0bd2-53d0-af50-55201c905ba9'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Nous ___ au ballon.', 'mcq', '["jouons","jouez","joue","jouent"]'::jsonb, 0, 'Avec nous, on voit ons : nous jouons.', 1),
    ('22e2adf3-0618-53d1-ac66-7491f35935ee'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Vous ___ une chanson.', 'mcq', '["chantez","chantons","chante","chantent"]'::jsonb, 0, 'Avec vous, on voit ez : vous chantez.', 2),
    ('584485a5-089b-5ab1-b0ad-4015febfcabc'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Demain, je mangerai : ça se passe plus tard.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Demain, c’est plus tard. C’est le futur.', 3),
    ('301b5427-a302-5ae2-b7fa-f4475b0da2be'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Qui chante ?
% texte … chantons une chanson.', 'mcq', '["Nous","Vous","Je","Ils"]'::jsonb, 0, 'Chantons finit par ons : c’est nous.', 4),
    ('abe54a66-020d-5239-b774-e8ac98795ad2'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Ça se passe quand ? Hier, Tom a joué.', 'mcq', '["avant","maintenant","plus tard","jamais"]'::jsonb, 0, 'Hier, c’est avant. C’est le passé.', 5),
    ('a8da204e-c242-5d5c-9d04-0bf494bea9c7'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Le verbe s’écrit toujours pareil.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Il change avec la personne et le temps.', 6),
    ('16dbb420-9665-567a-be74-cc55a8c414e9'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Quelle phrase parle de demain ?', 'mcq', '["Je dormirai.","Je dors.","J’ai dormi.","Je dormais."]'::jsonb, 0, 'Je dormirai : ça va arriver plus tard.', 7),
    ('ef247aa2-7332-5ece-bbaf-b2951c6663ab'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Les oiseaux ___.', 'mcq', '["chantent","chante","chantes","chantons"]'::jsonb, 0, 'Les oiseaux, c’est ils. On écrit nt à la fin.', 8),
    ('bde82458-0fe9-5cb8-b670-96da25d00045'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Tu ___ vite.', 'mcq', '["marches","marche","marchent","marchons"]'::jsonb, 0, 'Avec tu, il y a un s à la fin : tu marches.', 9),
    ('a63aa35d-26f8-5a0b-a465-dcb026e64138'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Quel mot va au début ? … je suis allé au parc.', 'mcq', '["Hier","Demain","Plus tard","Bientôt"]'::jsonb, 0, 'Je suis allé, c’est déjà fait : c’était hier.', 10),
    ('70c5e11c-cbf0-518f-bfe8-2ed03745ed17'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Zoé saute. Zoé et Tom…', 'mcq', '["sautent","sautez","sautons","sautera"]'::jsonb, 0, 'Zoé et Tom, c’est ils : ils sautent.', 11),
    ('0be707c0-b253-5da0-b32d-cb87ee4178fd'::uuid, '306849ff-ec60-5578-8a77-48c914b504e7'::uuid, 'Quel mot est toujours le verbe ?
% texte Il nage. / Il a nagé. / Il nagera.', 'mcq', '["nager","marcher","manger","jouer"]'::jsonb, 0, 'Nage, nagé, nagera : c’est toujours le verbe nager.', 12),
    ('bad72398-6954-550f-8346-f3fa30939a53'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Je ___ content.', 'mcq', '["suis","es","est","ai"]'::jsonb, 0, 'Le verbe être avec je : je suis.', 1),
    ('f4799486-d31d-5283-937f-f6527e45f8d6'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Tu ___ un beau vélo.', 'mcq', '["as","a","ai","es"]'::jsonb, 0, 'Le verbe avoir avec tu : tu as.', 2),
    ('4233f0a2-e820-5c17-a6ee-2f4a50acd4ee'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Je suis grand. C’est quel verbe ?', 'mcq', '["être","avoir","suivre","aller"]'::jsonb, 0, 'Je suis, tu es, il est : c’est le verbe être.', 3),
    ('0cace1ae-6baa-5099-9402-e5fd61858fe6'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'On dit : nous sommes à l’école.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le verbe être avec nous : nous sommes.', 4),
    ('26673023-fe1a-552f-b228-b393199515a3'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Léa ___ un chat.', 'mcq', '["a","as","est","ai"]'::jsonb, 0, 'Léa, c’est elle. Elle a un chat.', 5),
    ('ef0ee66c-5744-5233-bc86-39b5ff476f46'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Nous avons faim. C’est quel verbe ?', 'mcq', '["avoir","être","manger","aller"]'::jsonb, 0, 'J’ai, tu as, nous avons : c’est le verbe avoir.', 6),
    ('9e147f4a-744b-554a-aa7d-4f92d5f14c80'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Les chiens ___ gentils.', 'mcq', '["sont","ont","est","êtes"]'::jsonb, 0, 'Comment sont-ils ? Gentils. C’est le verbe être : ils sont.', 7),
    ('370e9ed7-da31-5a0a-ac70-9e7729c0bdda'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Les enfants ___ un ballon.', 'mcq', '["ont","sont","a","avez"]'::jsonb, 0, 'Qu’est-ce qu’ils ont ? Un ballon. C’est le verbe avoir.', 8),
    ('1ea571e4-674e-517d-bbd8-00cf85909436'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'On dit : vous sommes en retard.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On dit : vous êtes en retard.', 9),
    ('29005613-fd94-549b-8a80-1e51eec588f6'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Tom ___ en classe.', 'mcq', '["est","es","et","a"]'::jsonb, 0, 'Tom, c’est il. Il est en classe.', 10),
    ('be43c222-836d-5fa3-b5e7-76721f757370'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Quel mot manque au début ?
% texte … avez un beau dessin.', 'mcq', '["Vous","Nous","Ils","Tu"]'::jsonb, 0, 'Le verbe avoir avec vous : vous avez.', 11),
    ('e689da40-21d4-53b5-9bfb-baf606f61f46'::uuid, 'f220e693-a162-54bf-8c6a-266266b03c02'::uuid, 'Lis. Quelle phrase est bien écrite ?', 'mcq', '["J’ai six ans.","Je suis six ans.","Je six ans.","J’es six ans."]'::jsonb, 0, 'L’âge, on l’a ! C’est le verbe avoir : j’ai six ans.', 12),
    ('9f100f2b-31d1-5c0e-b3e8-5c94184bf937'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel est le contraire de grand ?', 'mcq', '["petit","gros","haut","fort"]'::jsonb, 0, 'Grand et petit disent l’inverse.', 1),
    ('25f24fad-c973-58d4-a768-830eee153bda'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Content et joyeux veulent dire presque pareil.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ce sont des synonymes.', 2),
    ('17df4f32-2142-5f01-96d0-4ae706c0a888'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel est le contraire de ouvrir ?', 'mcq', '["fermer","entrer","casser","pousser"]'::jsonb, 0, 'J’ouvre la porte, je ferme la porte.', 3),
    ('c25b7432-742e-56e8-a968-1f15397e6571'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel mot veut dire presque pareil que finir ?', 'mcq', '["terminer","commencer","courir","jouer"]'::jsonb, 0, 'Finir et terminer sont des synonymes.', 4),
    ('4b6dfd05-129b-5d73-858b-4573fc718f39'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel est le contraire de froid ?', 'mcq', '["chaud","frais","glacé","mouillé"]'::jsonb, 0, 'Froid et chaud disent l’inverse.', 5),
    ('16e23404-0c85-5d71-97d4-23e34c2f3914'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Monter et descendre sont des synonymes.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Ils disent l’inverse. Ce sont des contraires.', 6),
    ('faed514e-6d6d-53ae-a1f2-c84a48922a4f'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel est le contraire de possible ?', 'mcq', '["impossible","facile","peut-être","repossible"]'::jsonb, 0, 'On ajoute un petit bout devant : impossible.', 7),
    ('d5c3128c-fa7c-527f-9ef6-30e01d59d0f5'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel mot veut dire presque pareil que bicyclette ?', 'mcq', '["vélo","voiture","trottinette","roue"]'::jsonb, 0, 'Une bicyclette, c’est un vélo.', 8),
    ('2c8701d8-41a0-5e64-81b4-2aefca71d630'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel est le contraire de coller ?', 'mcq', '["décoller","recoller","collage","couper"]'::jsonb, 0, 'Décoller, c’est l’inverse de coller.', 9),
    ('8395ae67-e230-5e6c-af63-3ff97cbc0f0a'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Le sac est lourd. Quel est le contraire de lourd ?', 'mcq', '["léger","gros","plein","grand"]'::jsonb, 0, 'Lourd et léger disent l’inverse.', 10),
    ('fb9ae14c-69f3-584f-8284-95586deb3bf5'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel couple dit l’inverse ?', 'mcq', '["plein et vide","beau et joli","gros et énorme","vite et rapide"]'::jsonb, 0, 'Un verre plein, un verre vide : c’est l’inverse.', 11),
    ('ec18209d-fee1-5216-94eb-896f97fdf0c6'::uuid, '321284a8-7c66-5fef-a0fa-152595309aa1'::uuid, 'Quel mot est le plus fort ?', 'mcq', '["gigantesque","grand","moyen","petit"]'::jsonb, 0, 'Gigantesque veut dire très, très grand.', 12),
    ('578241fd-525a-5282-aa3b-447fc97bd249'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Quel mot est de la famille de dent ?', 'mcq', '["dentiste","danse","doigt","dimanche"]'::jsonb, 0, 'Le dentiste soigne les dents.', 1),
    ('e0831f45-ab75-5d37-8f1a-5f7b1d357561'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Quel arbre donne des poires ?', 'mcq', '["le poirier","le pommier","le sapin","le cerisier"]'::jsonb, 0, 'Poire, poirier : c’est la même famille.', 2),
    ('719dcc2d-6a5e-510d-a547-f296361161a7'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Chant et chanteur sont de la même famille.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le chanteur chante un chant.', 3),
    ('0452eb2a-8f3d-5bf8-92cb-5fab8fb1b7a4'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Une toute petite maison, c’est une…', 'mcq', '["maisonnette","maîtresse","mairie","masse"]'::jsonb, 0, 'On ajoute un petit bout à la fin : maisonnette.', 4),
    ('dc3a5c46-e746-590d-ad80-5a220bf1e93c'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Quel mot est de la famille de fleur ?', 'mcq', '["fleuriste","feuille","farine","fleuve"]'::jsonb, 0, 'Le fleuriste vend des fleurs.', 5),
    ('e58d27be-631c-5993-b91e-13207b6808c0'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Poire et poireau sont de la même famille.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! La poire est un fruit. Le poireau est un légume.', 6),
    ('c174c141-fca4-55ff-9ee8-66a49784dfde'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Quel mot n’est pas de la famille ?
% texte jardin — jardinier — jambe — jardiner', 'mcq', '["jambe","jardin","jardinier","jardiner"]'::jsonb, 0, 'La jambe ne parle pas du jardin.', 7),
    ('fce88f6c-bfcb-5e23-b63a-503d0bbdd91d'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Faire encore une fois, c’est…', 'mcq', '["refaire","défaire","faire","parfaire"]'::jsonb, 0, 'Le petit bout re veut dire : encore une fois.', 8),
    ('287bbfea-8b21-5837-90b2-aee53fdc0fa6'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Une personne qui danse, c’est un…', 'mcq', '["danseur","dansant","dentiste","dansoir"]'::jsonb, 0, 'Danser, danseur : c’est la même famille.', 9),
    ('e3bf472e-8b54-5046-b01b-2da0ab5a3475'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Quel mot est de la famille de lait ?', 'mcq', '["laitier","laine","lettre","laver"]'::jsonb, 0, 'Le laitier vend du lait.', 10),
    ('20074d94-7049-560b-b8fa-358b6bbe5762'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Une petite fille, c’est une fillette.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Fille, fillette : c’est la même famille.', 11),
    ('a6d928c9-23f0-5f85-957f-31c432d47704'::uuid, 'c4380857-6920-5791-8054-aab0556ca021'::uuid, 'Quel est le papa de tous ces mots ?
% texte terrain — enterrer — terrier', 'mcq', '["terre","tête","train","verre"]'::jsonb, 0, 'On voit terre dans tous ces mots.', 12),
    ('266f38fc-a3a1-5c8b-95ea-90dc6ce521c9'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Quelle lettre vient juste après b ?', 'mcq', '["c","a","d","p"]'::jsonb, 0, 'On chante : a, b, c.', 1),
    ('3e24e517-1b6a-5cc8-a610-9ecbd4a45d44'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Quelle est la dernière lettre de l’alphabet ?', 'mcq', '["z","a","y","x"]'::jsonb, 0, 'L’alphabet va de a jusqu’à z.', 2),
    ('96605d9d-20fe-54df-bc92-9a076266df0e'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'L’alphabet a 26 lettres.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Vingt-six lettres, de a jusqu’à z.', 3),
    ('c81c941e-3253-52f9-b6ac-f6c29b18a6fe'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Quelle lettre vient juste avant m ?', 'mcq', '["l","n","k","o"]'::jsonb, 0, 'On chante : k, l, m.', 4),
    ('7a8f8758-3ce3-5b09-9c95-7c00088ede59'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Dans le dictionnaire, quel mot vient en premier ?', 'mcq', '["avion","lune","ballon","tortue"]'::jsonb, 0, 'Avion commence par a, la première lettre.', 5),
    ('d0fe99af-32b4-517d-ace5-61c7c0e45919'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Le mot zèbre est au début du dictionnaire.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Zèbre commence par z. Il est tout à la fin.', 6),
    ('48836e5d-ffb2-5de6-9326-ca96c5529662'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Quelle lettre manque ?
% texte d — e — … — g', 'mcq', '["f","h","c","v"]'::jsonb, 0, 'On chante : d, e, f, g.', 7),
    ('7e4cc5c0-59f0-5cc5-b3ff-9c4f126e6214'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Dans le dictionnaire, quel mot vient en dernier ?', 'mcq', '["vélo","fleur","maison","robe"]'::jsonb, 0, 'On regarde la première lettre : v est après f, m et r.', 8),
    ('14e9faa6-79b7-56e1-b488-9ab4e368d72e'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Lis. Quels mots sont bien rangés ?', 'mcq', '["bille, lapin, robe","lapin, bille, robe","robe, lapin, bille","bille, robe, lapin"]'::jsonb, 0, 'On regarde la première lettre : b, l, r.', 9),
    ('2e4828bb-a8e2-5f31-9fb9-94b64366ef7c'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Quel mot est entre chat et lion dans le dictionnaire ?', 'mcq', '["girafe","âne","mouton","zèbre"]'::jsonb, 0, 'Dans l’alphabet, g est entre c et l.', 10),
    ('89228dea-e53e-54e9-8720-495dcf96286d'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'On range canard avant poisson.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Dans l’alphabet, c vient avant p.', 11),
    ('ddb95e71-86ee-59eb-9c3c-e37410bf1519'::uuid, 'bec2039c-347e-5a6b-baf8-7cd038817ead'::uuid, 'Quelle lettre manque ?
% texte q — r — … — t', 'mcq', '["s","p","u","c"]'::jsonb, 0, 'On chante : q, r, s, t.', 12)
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
   WHERE s.slug IN ('francais', 'francais');
  SELECT count(*) INTO n_vides FROM public.subjects s
   WHERE s.slug IN ('francais', 'francais')
     AND NOT EXISTS (SELECT 1 FROM public.chapters c WHERE c.subject_id = s.id);
  IF n_vides > 0 THEN
    RAISE EXCEPTION 'Migration 666 incomplète : % matiere(s) encore sans chapitre', n_vides;
  END IF;
  RAISE NOTICE 'Migration 666 OK : % chapitres sur les matieres visees.', n_chap;
END $$;
