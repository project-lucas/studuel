-- =============================================================================
-- Studuel — Migration 669 : LE CE2 EN MATHS
--
-- ⚠️ FICHIER GÉNÉRÉ — ne pas éditer à la main.
--    Source : scripts/contenu/*.mjs
--    Regénérer : node scripts/seed-contenu.mjs --num 669 --modules maths-ce2-a,maths-ce2-b,maths-ce2-c,maths-ce2-d --titre "LE CE2 EN MATHS"
--
-- Le primaire, lot CE2 : nombres jusqu’à 10 000, fractions, tables de multiplication.
-- Le primaire, lot CE2 : calcul mental et opérations posées, sens de la division.
-- Le primaire, lot CE2 : problèmes, longueurs et périmètre, masses, contenances, monnaie.
-- Le primaire, lot CE2 : heure et durées, figures planes, symétrie, solides, repérage et déplacements, tableaux et diagrammes.
--
-- Cette migration apporte : 26 chapitres, 26 leçons,
-- 26 quiz et 312 questions, sur 4 matières.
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
    ('33cc7227-3fb9-504f-9a6a-b861f6f8c86c'::uuid, 'maths', 'CE2', 'Les nombres jusqu’à 10 000', 1, 'Nombres entiers'),
    ('e4820716-26e5-58ac-a068-fd14bc0ed452'::uuid, 'maths', 'CE2', 'Comparer, encadrer, ranger', 2, 'Nombres entiers'),
    ('11e4bd26-e0fa-5f97-b99b-801493e64ce3'::uuid, 'maths', 'CE2', 'Lire et écrire des fractions', 3, 'Fractions'),
    ('40ffc8b7-fa42-5375-a49b-d664ed55f2ff'::uuid, 'maths', 'CE2', 'Les fractions égales', 4, 'Fractions'),
    ('87f20f1d-9cdc-5352-8ba2-7e984d7ba67b'::uuid, 'maths', 'CE2', 'Comparer des fractions', 5, 'Fractions'),
    ('bd5135fb-6004-5ad7-8cc2-05118c453126'::uuid, 'maths', 'CE2', 'Ajouter et soustraire des fractions', 6, 'Fractions'),
    ('a5c22251-bc10-5b6d-b052-e201b094f7d5'::uuid, 'maths', 'CE2', 'Les tables de multiplication', 7, 'Calcul mental'),
    ('e7dbb1f6-a8f0-5416-9078-295bb6785831'::uuid, 'maths', 'CE2', 'Multiplier par 10 et par 100', 8, 'Calcul mental'),
    ('59e6edcb-33cf-5c9d-ad3f-f55e32c46d05'::uuid, 'maths', 'CE2', 'Multiplier par 4 et par 8', 9, 'Calcul mental'),
    ('d5c8c270-1345-5355-ab98-58218febdd19'::uuid, 'maths', 'CE2', 'Ajouter et soustraire 8, 9, 18, 19', 10, 'Calcul mental'),
    ('37061987-ce83-5b74-9b14-196bab42c867'::uuid, 'maths', 'CE2', 'Addition et soustraction posées', 11, 'Opérations'),
    ('c72937c1-9207-5135-8ece-13a6a7095bd2'::uuid, 'maths', 'CE2', 'La multiplication posée', 12, 'Opérations'),
    ('cf7d0b36-3cef-53fb-9bca-ada35ae97738'::uuid, 'maths', 'CE2', 'Le sens de la division', 13, 'Opérations'),
    ('dcf4bded-b7c1-5a94-95e9-b54170ef9feb'::uuid, 'maths', 'CE2', 'Ajouter, retirer, comparer', 14, 'Problèmes'),
    ('877cf777-5304-5650-8a8a-e0d403c0d012'::uuid, 'maths', 'CE2', 'Multiplier et partager', 15, 'Problèmes'),
    ('fcb354d3-faaf-5918-83b2-a6b09efd5903'::uuid, 'maths', 'CE2', 'Les problèmes en plusieurs étapes', 16, 'Problèmes'),
    ('4bd97d94-d49a-521f-833c-cf2daed7692e'::uuid, 'maths', 'CE2', 'Longueurs et périmètre', 17, 'Grandeurs et mesures'),
    ('941ab422-cf53-52f7-8ba7-e37923895084'::uuid, 'maths', 'CE2', 'Les masses', 18, 'Grandeurs et mesures'),
    ('65900fd8-c15f-5480-abf9-57c90f618a7b'::uuid, 'maths', 'CE2', 'Les contenances', 19, 'Grandeurs et mesures'),
    ('12afd687-d470-582f-9472-f39afc04fa36'::uuid, 'maths', 'CE2', 'La monnaie', 20, 'Grandeurs et mesures'),
    ('ab108ffe-2bf2-54a8-b1ed-0f82e16a4a67'::uuid, 'maths', 'CE2', 'L’heure et les durées', 21, 'Grandeurs et mesures'),
    ('f63fb3f5-6c93-58ae-a5f2-64875fda48e8'::uuid, 'maths', 'CE2', 'Les figures planes', 22, 'Géométrie'),
    ('691eee7e-c432-54c2-b080-e7d7cd63aa0e'::uuid, 'maths', 'CE2', 'La symétrie', 23, 'Géométrie'),
    ('34782922-2024-5307-8c40-96ddf63bc71d'::uuid, 'maths', 'CE2', 'Les solides', 24, 'Géométrie'),
    ('9258f380-bc9a-5f5a-8a2d-e9b2b4589617'::uuid, 'maths', 'CE2', 'Se repérer et se déplacer', 25, 'Géométrie'),
    ('9ae540bc-6bc7-5836-89da-76c6a5228307'::uuid, 'maths', 'CE2', 'Tableaux et diagrammes', 26, 'Données')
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
    ('33cc7227-3fb9-504f-9a6a-b861f6f8c86c'::uuid, 'Nombres entiers'),
    ('e4820716-26e5-58ac-a068-fd14bc0ed452'::uuid, 'Nombres entiers'),
    ('11e4bd26-e0fa-5f97-b99b-801493e64ce3'::uuid, 'Fractions'),
    ('40ffc8b7-fa42-5375-a49b-d664ed55f2ff'::uuid, 'Fractions'),
    ('87f20f1d-9cdc-5352-8ba2-7e984d7ba67b'::uuid, 'Fractions'),
    ('bd5135fb-6004-5ad7-8cc2-05118c453126'::uuid, 'Fractions'),
    ('a5c22251-bc10-5b6d-b052-e201b094f7d5'::uuid, 'Calcul mental'),
    ('e7dbb1f6-a8f0-5416-9078-295bb6785831'::uuid, 'Calcul mental'),
    ('59e6edcb-33cf-5c9d-ad3f-f55e32c46d05'::uuid, 'Calcul mental'),
    ('d5c8c270-1345-5355-ab98-58218febdd19'::uuid, 'Calcul mental'),
    ('37061987-ce83-5b74-9b14-196bab42c867'::uuid, 'Opérations'),
    ('c72937c1-9207-5135-8ece-13a6a7095bd2'::uuid, 'Opérations'),
    ('cf7d0b36-3cef-53fb-9bca-ada35ae97738'::uuid, 'Opérations'),
    ('dcf4bded-b7c1-5a94-95e9-b54170ef9feb'::uuid, 'Problèmes'),
    ('877cf777-5304-5650-8a8a-e0d403c0d012'::uuid, 'Problèmes'),
    ('fcb354d3-faaf-5918-83b2-a6b09efd5903'::uuid, 'Problèmes'),
    ('4bd97d94-d49a-521f-833c-cf2daed7692e'::uuid, 'Grandeurs et mesures'),
    ('941ab422-cf53-52f7-8ba7-e37923895084'::uuid, 'Grandeurs et mesures'),
    ('65900fd8-c15f-5480-abf9-57c90f618a7b'::uuid, 'Grandeurs et mesures'),
    ('12afd687-d470-582f-9472-f39afc04fa36'::uuid, 'Grandeurs et mesures'),
    ('ab108ffe-2bf2-54a8-b1ed-0f82e16a4a67'::uuid, 'Grandeurs et mesures'),
    ('f63fb3f5-6c93-58ae-a5f2-64875fda48e8'::uuid, 'Géométrie'),
    ('691eee7e-c432-54c2-b080-e7d7cd63aa0e'::uuid, 'Géométrie'),
    ('34782922-2024-5307-8c40-96ddf63bc71d'::uuid, 'Géométrie'),
    ('9258f380-bc9a-5f5a-8a2d-e9b2b4589617'::uuid, 'Géométrie'),
    ('9ae540bc-6bc7-5836-89da-76c6a5228307'::uuid, 'Données')
  ) AS v(id, theme)
 WHERE c.id = v.id AND c.theme IS DISTINCT FROM v.theme;

-- 2. Leçons ----------------------------------------------------------------
INSERT INTO public.lessons (id, chapter_id, title, content, position) VALUES
  ('6e8459a3-dbca-58c5-98a8-2f783550d08d', '33cc7227-3fb9-504f-9a6a-b861f6f8c86c', 'Lire et écrire les nombres', E'La médiathèque de la ville compte **3 482** livres. Comment lire ce nombre ? On regarde chaque chiffre à sa place.\n\n## Les rangs\nUn chiffre ne vaut pas toujours la même chose. Sa valeur dépend de sa **place**.\n\n% numeration 3 482\n\nOn lit : trois mille quatre cent quatre-vingt-deux.\n\n## Faire des paquets\n10 unités font 1 **dizaine**. 10 dizaines font 1 **centaine**. 10 centaines font 1 **millier**.\n\n% blocs 1342\n\nIci, il y a 1 millier, 3 centaines, 4 dizaines et 2 unités.\n\n## Décomposer\n= 3 482 = 3 000 + 400 + 80 + 2\n\n!> 3 000 n’est pas 300 ! Compte bien les zéros.\n\n> Je regarde la place de chaque chiffre. Je pense aux paquets de dix.', 1),
  ('0ecc13e7-61fc-549d-80b1-533bfa2bc4ea', 'e4820716-26e5-58ac-a068-fd14bc0ed452', 'Du plus petit au plus grand', E'Trois villages ont 987, 2 350 et 2 530 habitants. Quel village est le plus grand ? Il faut comparer les nombres.\n\n## Comparer\nLe nombre qui a le plus de chiffres est le plus grand : 2 350 > 987.\nAvec autant de chiffres, on compare de gauche à droite, au premier chiffre différent.\n\n= 2 350 < 2 530 (3 centaines < 5 centaines)\n\nLe signe **<** veut dire « plus petit que ». Le signe **>** veut dire « plus grand que ».\n\n## Ranger\nDu plus petit au plus grand, c’est l’ordre **croissant**. Du plus grand au plus petit, c’est l’ordre **décroissant**.\n\n% droite 0 3000 500 : 987=A 2350=B 2530=C\n\n## Encadrer\n**Encadrer** un nombre, c’est le coincer entre deux nombres ronds qui se suivent.\n\n= 2 000 < 2 350 < 3 000\n\n% droite 2000 3000 100 : 2350=A\n\n!> 987 a trois chiffres : il est plus petit que 2 350.\n\n> Je compte les chiffres. S’ils sont égaux, je compare de gauche à droite.', 1),
  ('7a480bf1-bb9b-51e2-ba0d-bc20c69e48f2', '11e4bd26-e0fa-5f97-b99b-801493e64ce3', 'Une tarte en parts égales', E'Inès coupe une tarte en 4 parts égales. Elle en mange 1. Elle a mangé **un quart** de la tarte.\n\n## Deux nombres\nLe nombre du bas est le **dénominateur**. Il dit en combien de parts égales on coupe.\nLe nombre du haut est le **numérateur**. Il dit combien de parts on prend.\n\n% fraction disque 3/4 légende\n\nIci, on coupe en 4 et on prend 3 parts : 3/4.\n\n## Les noms\n| Fraction | On lit |\n| 1/2 | un demi |\n| 1/3 | un tiers |\n| 1/4 | un quart |\n| 1/5 | un cinquième |\n\n## Le tout\nSi on prend toutes les parts, on a le tout.\n\n% fraction barre 1/4 ; 3/4 ; 4/4\n\n= 4/4 = 1\n\n!> Les parts doivent être égales !\n\n> Le bas dit en combien de parts on coupe. Le haut dit combien on en prend.', 1),
  ('55591bf0-2364-5109-852e-b1fc73f75057', '40ffc8b7-fa42-5375-a49b-d664ed55f2ff', 'Une même part, deux écritures', E'Sami mange la moitié d’une tarte. Noé coupe la sienne en 4 et prend 2 parts. Ils ont mangé la même chose !\n\n## Une même part\nDeux fractions sont **égales** quand elles montrent la même part du tout.\n\n% fraction barre 1/2 ; 2/4 ; 4/8\n\n= 1/2 = 2/4 = 4/8\n\n## Couper en plus de parts\nSi on coupe chaque part en deux, on a deux fois plus de parts. On en prend aussi deux fois plus.\n\n| Fraction | Égale à |\n| 1/2 | 2/4 |\n| 1/3 | 2/6 |\n| 2/3 | 4/6 |\n\n## Sur la droite\nLes fractions égales sont au même endroit.\n\n% droite 0 1 1/6 : 2/6=A\n\nIci, 2/6 est au même endroit que 1/3.\n\n!> 1/2 et 1/4 ne sont pas égales : les parts n’ont pas la même taille !\n\n> Même part du tout, mais écrite autrement.', 1),
  ('d49b7bcc-2a30-5b80-95f8-947692b61747', '87f20f1d-9cdc-5352-8ba2-7e984d7ba67b', 'Quelle part est la plus grosse ?', E'Léo mange 3/8 d’un gâteau. Awa en mange 5/8. Qui a eu la plus grosse part ? On compare les fractions.\n\n## Même dénominateur\nLes parts ont la même taille. On compare le nombre de parts.\n\n% fraction barre 3/8 ; 5/8\n\n5 parts, c’est plus que 3 parts : 5/8 > 3/8. **Awa** a mangé le plus.\n\n## Même numérateur\nOn prend autant de parts, mais elles n’ont pas la même taille.\n\n% fraction barre 1/4 ; 1/8\n\n= 1/4 > 1/8\n\nPlus on coupe en parts, plus les parts sont petites.\n\n## Comparer à 1\nUn tout, c’est 1. La fraction 3/4 est plus petite que 1, car 3/4 < 4/4.\n\n!> 1/8 n’est pas plus grand que 1/4 sous prétexte que 8 est plus grand que 4.\n\n> Même dénominateur : je compare le haut. Même numérateur : le plus petit dénominateur gagne.', 1),
  ('a80a0567-1dad-5cdf-8579-db5bfff26d50', 'bd5135fb-6004-5ad7-8cc2-05118c453126', 'Additionner des parts', E'Un gâteau est coupé en 8 parts égales. Jade en mange 2, puis Adam en mange 3. Combien de parts ont-ils mangées ?\n\n## Ajouter\nLes parts ont la même taille : on additionne les parts. Le dénominateur ne change pas.\n\n% fraction barre 2/8 ; 3/8 ; 5/8\n\n= 2/8 + 3/8 = 5/8\n\n## Soustraire\nSur un autre gâteau, il reste 5 parts. Zoé en prend 3. On enlève les parts.\n\n% fraction barre 5/8 ; 3/8 ; 2/8\n\n= 5/8 − 3/8 = 2/8\n\n## Jusqu’au tout\nPour arriver au tout, on cherche ce qui manque.\n\n= 3/8 + 5/8 = 8/8 = 1\n\n!> On n’additionne pas les dénominateurs : 2/8 + 3/8 ne fait pas 5/16 !\n\n> Je calcule avec les parts. Les parts gardent leur nom.', 1),
  ('1def3fb7-83a4-5d27-bd85-74736955ad1f', 'a5c22251-bc10-5b6d-b052-e201b094f7d5', 'Les tables en un clin d’œil', E'Au marché, Malo range des œufs dans des boîtes de 6. Il a 4 boîtes. Combien d’œufs a-t-il ?\n\n## Le sens\nUne table donne les multiples d’un nombre : 6, 12, 18, 24…\n\n% objets oeuf 4x6\n\n= 4 × 6 = 24\n\n## Les astuces\n| Table | Astuce |\n| 2 | le double |\n| 4 | le double du double |\n| 5 | finit par 0 ou 5 |\n| 9 | × 10 puis − le nombre |\n\n## Dans l’autre sens\nL’ordre ne change pas le résultat : 4 × 6 = 6 × 4.\n\n% droite 0 36 4 : 24=A\n\nIci, A est au 6e pas de 4 : 6 × 4 = 24.\n\n!> 7 × 8 = 56, pas 54 ! Répète tes tables chaque jour.\n\n> Les tables, je les apprends avec des astuces, et j’utilise l’ordre qui m’arrange.', 1),
  ('90b8ca21-744a-5ddf-ba33-8ae3e20723c1', 'e7dbb1f6-a8f0-5416-9078-295bb6785831', 'Un zéro, deux zéros', E'Une boîte contient 10 stylos. Yanis en achète 7. Il a 7 × 10 = 70 stylos.\n\n## Par 10\nMultiplier par 10, c’est faire des paquets de 10. Chaque chiffre monte d’un rang.\n\n% objets cadeau 3x10\n\n= 3 × 10 = 30\n\nAvec 35 × 10, les 35 unités deviennent 35 dizaines : 350.\n\n% numeration 350\n\n## Par 100\n100 est dix fois plus grand que 10. Chaque chiffre monte de deux rangs. On écrit **deux zéros** à droite.\n\n= 6 × 100 = 600\n\n!> 40 × 10 = 400, pas 410 ! On ne rajoute pas 10.\n\n> × 10 : un zéro à droite. × 100 : deux zéros à droite.', 1),
  ('2ac1d1c8-065e-5e2f-bd69-8ff5cb8473c2', '59e6edcb-33cf-5c9d-ad3f-f55e32c46d05', 'Doubler, doubler encore', E'Inès a 4 sachets de 15 billes. Combien de billes a-t-elle ? Elle double deux fois.\n\n## Par 4\nMultiplier par 4, c’est doubler, puis doubler encore. Car 4 = 2 × 2.\nLe double de 15, c’est 30. Le double de 30, c’est 60.\n\n% schema ? : 15 ; 15 ; 15 ; 15\n\n~ 15 → 30 → 60\n\n= 15 × 4 = 60\n\n## Par 8\nMultiplier par 8, c’est doubler trois fois. Car 8 = 2 × 2 × 2.\n\n% objets bille 8x3\n\n~ 3 → 6 → 12 → 24\n\n= 3 × 8 = 24\n\n!> Pour × 8, il faut doubler trois fois, pas deux !\n\n> × 4 : je double deux fois. × 8 : je double trois fois.', 1),
  ('b308f89c-1a0d-51d4-8e9a-fa603721d02f', 'd5c8c270-1345-5355-ab98-58218febdd19', 'L’astuce du nombre rond', E'Tom a 46 billes. Il en gagne 9. Au lieu de compter 9 par 9, il fait un petit détour.\n\n## Ajouter 9 ou 8\n9 est tout proche de 10. On ajoute 10, puis on enlève 1.\n\n= 46 + 9 = 46 + 10 − 1 = 55\n\n% droite 44 56 1 nombres : 46=A 55=B\n\nPour 8, on ajoute 10 puis on enlève 2.\n\n## Ajouter 19 ou 18\n= 27 + 18 = 27 + 20 − 2 = 45\n\n## Soustraire\nOn enlève un nombre rond, puis on rend ce qu’on a pris en trop.\n\n= 52 − 9 = 52 − 10 + 1 = 43\n\n% schema 52 : 9 ; 43\n\n!> Pour ajouter 9, on enlève 1 après avoir ajouté 10. Ajouter 1, c’est faux !\n\n> Je choisis un nombre rond tout proche, puis je corrige.', 1),
  ('c2b20876-e418-5f7a-9b14-d46f430d13c3', '37061987-ce83-5b74-9b14-196bab42c867', 'Poser avec la retenue', E'Le club de foot vend 345 billets samedi et 278 dimanche. Combien de billets en tout ? On pose l’addition.\n\n## Poser l’addition\nOn aligne les chiffres : unités sous unités, dizaines sous dizaines. On calcule en partant de la droite.\n\n~ 5 + 8 = 13 → 4 + 7 + 1 = 12 → 3 + 2 + 1 = 6\n\n= 345 + 278 = 623\n\nQuand on dépasse 9, on fait une **retenue**.\n\n% blocs 623\n\n## Poser la soustraction\n= 623 − 278 = 345\n\nSi le chiffre du haut est trop petit, on ajoute 10 en haut. On ajoute 1 au chiffre du bas, à gauche.\n\n% schema 623 : 345 ; 278\n\n!> N’oublie pas d’ajouter la retenue au chiffre suivant !\n\n> Je calcule de droite à gauche, et je vérifie avec l’opération inverse.', 1),
  ('a248666d-8060-5e81-9b34-42fc356cc678', 'c72937c1-9207-5135-8ece-13a6a7095bd2', 'Poser une multiplication', E'Lina colle 3 pages de 24 gommettes. Combien de gommettes en tout ? On pose la multiplication.\n\n## Le sens\nC’est 3 fois le même nombre.\n\n% schema ? : 24 ; 24 ; 24\n\n## Poser\nOn multiplie d’abord les unités, puis les dizaines.\n\n~ 3 × 4 = 12, je pose 2 et je retiens 1 → 3 × 2 = 6, plus 1 = 7\n\n= 24 × 3 = 72\n\n% blocs 72\n\n## Avec trois chiffres\nOn continue de droite à gauche, avec la retenue.\n\n= 135 × 3 = 405\n\n!> Si on oublie la retenue, 24 × 3 donne 62 au lieu de 72 !\n\n> Je multiplie chaque chiffre, des unités aux centaines, sans oublier la retenue.', 1),
  ('9e0263f9-2c6d-5349-bef7-1fe30cf17107', 'cf7d0b36-3cef-53fb-9bca-ada35ae97738', 'Partager et grouper', E'Noé a 20 billes. Il les partage en parts égales entre 4 amis. Combien de billes chacun ?\n\n## Partager\nOn répartit les billes une par une. Chacun en reçoit 5.\n\n% schema 20 : 5 ; 5 ; 5 ; 5\n\n= 20 ÷ 4 = 5\n\n## Grouper\nNoé range ses 20 billes par sachets de 5. Combien de sachets ?\n\n% objets bille 4x5\n\n= 20 ÷ 5 = 4\n\n## Avec la table\nPour diviser, je cherche dans la table de multiplication : 4 × 5 = 20.\n\n## S’il reste des objets\n22 billes, 4 amis : chacun en reçoit 5, et il en reste 2.\n\n= 22 = 4 × 5 + 2\n\n!> Diviser n’est pas soustraire : 20 ÷ 4 ne fait pas 16 !\n\n> Diviser, c’est partager en parts égales ou faire des groupes égaux.', 1),
  ('2228639b-3306-5f29-84fc-e6a0dfc6e58e', 'dcf4bded-b7c1-5a94-95e9-b54170ef9feb', 'Réunir, retirer, comparer', E'À la récré, Inès a 45 billes et Tom en a 28. Pour résoudre un problème, on cherche d’abord ce qu’on veut savoir.\n\n## Réunir : j’ajoute\nInès et Tom mettent leurs billes ensemble. Combien en ont-ils ?\n\n% schema ? : 45 ; 28\n\n= 45 + 28 = 73 billes\n\n## Retirer : je soustrais\nInès donne 18 billes à Zoé. Il lui en reste 45 − 18 = 27.\n\n## Comparer : je cherche l’écart\nQui en a le plus, et de combien ? Je soustrais le petit nombre du grand.\n\n% schema 45 : 28 ; ?\n\n= 45 − 28 = 17 billes de plus\n\n!> Les mots « de plus » ne veulent pas toujours dire « j’ajoute » : ici, je soustrais.\n\n> Réunir : j’ajoute. Retirer ou comparer : je soustrais.', 1),
  ('a61ea073-30b1-5478-a7f5-610d95976ccc', '877cf777-5304-5650-8a8a-e0d403c0d012', 'Des paquets égaux, des parts égales', E'Lou prépare le goûter d’anniversaire. Elle range des gâteaux en rangées égales. Elle se demande : combien en tout, et comment les partager ?\n\n## Des rangées égales : je multiplie\nLou pose 3 rangées de 4 gâteaux.\n\n% objets gateau 3x4\n\n= 3 × 4 = 12 gâteaux\n\n## Partager : je divise\nLou partage ses 12 gâteaux entre 3 enfants. Chaque part est la même.\n\n% schema 12 : 4 ; 4 ; 4\n\nChacun reçoit 4 gâteaux, car 3 × 4 = 12.\n\n## Grouper : combien de paquets ?\nAvec 12 gâteaux, Lou fait des paquets de 4. Je cherche combien de fois 4 va dans 12. Il y a 3 paquets.\n\n!> Partager 12 entre 3 enfants donne 4 chacun, pas 3. Ne confonds pas les parts et leur taille.\n\n> Pour un total, je multiplie. Pour partager ou grouper, je cherche le nombre qui, multiplié, donne le total.', 1),
  ('32d3939a-899b-582d-b574-34078563e35f', 'fcb354d3-faaf-5918-83b2-a6b09efd5903', 'Couper un problème en étapes', E'Yanis veut acheter un ballon à 12 € et un maillot à 25 €. Il a 50 €. Que lui reste-t-il ? Ce problème a plusieurs étapes : on le coupe en petits calculs.\n\n## Chercher l’étape cachée\nAvant de répondre, il faut trouver combien coûtent les deux achats.\n\n% schema ? : 12 ; 25\n\n= 12 + 25 = 37 €\n\n## Faire le deuxième calcul\nMaintenant, on répond à la question. Yanis a 50 € et dépense 37 €.\n\n% schema 50 : 37 ; ?\n\n= 50 − 37 = 13 €\n\n## Écrire une phrase\nOn termine toujours par une phrase réponse : « Il lui reste 13 €. »\n\n!> Le premier résultat ne répond pas toujours à la question : relis-la en entier.\n\n> Problème en plusieurs étapes : je cherche l’étape cachée, je calcule, puis je réponds.', 1),
  ('0c99cd7b-9fd6-538f-ad63-9325fe5e1c6a', '4bd97d94-d49a-521f-833c-cf2daed7692e', 'Mesurer, puis faire le tour', E'Lina veut mettre un ruban autour de son cadre photo. Elle prend sa règle pour mesurer les côtés.\n\n## Les unités de longueur\nLe **mètre** (m) sert à mesurer les longueurs. Pour les petites longueurs, on utilise le centimètre (cm). Pour les longues distances, on utilise le kilomètre (km).\n| Unité | Valeur |\n| 1 m | 100 cm |\n| 1 cm | 10 mm |\n| 1 km | 1 000 m |\n\n## Mesurer avec la règle\nOn place le zéro au début du trait. On lit le nombre à la fin du trait.\n\n% regle 8\n\nCe trait mesure 8 cm.\n\n## Le périmètre\nLe **périmètre** est la longueur du tour d’une figure. On additionne tous ses côtés.\n\n% forme rectangle : 7 cm, 3 cm\n\n= 7 + 3 + 7 + 3 = 20 cm\n\n!> Un rectangle a quatre côtés : n’en oublie aucun quand tu additionnes.\n\n> Le périmètre est le tour d’une figure : j’additionne tous les côtés, avec la même unité.', 1),
  ('c7e9f8fc-3cac-52a7-b7e5-69c4b2337844', '941ab422-cf53-52f7-8ba7-e37923895084', 'Peser avec la balance', E'Au marché, Zoé achète des fruits. Le marchand les pèse sur une balance. Quelle masse affiche-t-elle ?\n\n## Les unités de masse\nLa **masse** d’un objet se mesure avec une balance. Les unités sont le gramme (g) et le kilogramme (kg).\n| Mesure | Valeur |\n| 1 kg | 1 000 g |\n| Un demi-kilo | 500 g |\n| Un quart de kilo | 250 g |\n\n## Équilibrer la balance\nQuand les deux plateaux portent la même masse, la balance est en équilibre.\n\n% balance 1 kg : 500 g ; 500 g\n\nDeux fois 500 g font 1 kg.\n\n## Comparer deux objets\nLe plateau le plus lourd descend.\n\n% balance poire > fraise\n\nLa poire est plus lourde que la fraise.\n\n!> 2 kg 50 g ne font pas 250 g : 2 kg valent déjà 2 000 g.\n\n> 1 kg = 1 000 g. J’écris tout en grammes avant de calculer.', 1),
  ('2fbf9a09-f60f-589a-a475-78e9f7c83361', '65900fd8-c15f-5480-abf9-57c90f618a7b', 'Verser, mesurer, comparer', E'Awa prépare des crêpes. La recette demande du lait. Elle le verse dans un verre doseur. Combien de lait a-t-elle versé ?\n\n## Les unités de contenance\nLa **contenance** est la quantité de liquide qu’un récipient peut contenir. L’unité est le **litre** (L).\n| Unité | Valeur |\n| 1 L | 10 dL |\n| 1 L | 100 cL |\n| 1 dL | 10 cL |\n\n## Lire un verre doseur\nCe verre peut contenir 1 L. Il est rempli aux trois quarts.\n\n% verre 3/4 : 1 L\n\nIl y a 75 cL de lait.\n\n## Les demi-litres\nUne bouteille de 50 cL contient un demi-litre. Deux bouteilles de 50 cL font 1 L.\n\n% verre 1/2 : 1 L\n\n!> 1 L ne fait pas 10 cL : 1 L = 100 cL.\n\n> 1 L = 10 dL = 100 cL. J’écris tout dans la même unité avant de calculer.', 1),
  ('4043ccf6-3ed9-515f-ae0c-6f448ab9597f', '12afd687-d470-582f-9472-f39afc04fa36', 'Payer et rendre la monnaie', E'Chez le boulanger, Sami paie son pain avec des pièces et un billet. Notre monnaie est l’**euro** (€). Il existe aussi des **centimes** (c).\n\n## Les pièces et les billets\nIl y a des pièces de 1 c à 2 €. Il y a aussi des billets de 5 € à 100 €.\n\n% monnaie 5€ 2€ 1€ 50c 20c\n\n= 1 € = 100 c\n\n## Calculer une somme\nSami a un billet de 5 €, une pièce de 2 € et une pièce de 50 c.\n\n% monnaie 5€ 2€ 50c\n\n= 5 € + 2 € + 50 c = 7 € 50\n\n## Rendre la monnaie\nLe pain coûte 3 €. Sami donne 5 €. De 3 € à 5 €, il y a 2 €. Le boulanger lui rend 2 €.\n\n!> 1 € ne vaut pas 10 c : 1 € = 100 c.\n\n> 1 € = 100 c. Pour rendre la monnaie, je compte à partir du prix jusqu’à la somme donnée.', 1),
  ('f6c4a148-f1a6-5e81-b630-232ad0cd7e5c', 'ab108ffe-2bf2-54a8-b1ed-0f82e16a4a67', 'Lire l’heure, calculer une durée', E'Inès va au cinéma. Le film commence à 14 h 30 et dure 1 h 30. À quelle heure finit-il ? Il faut lire l’heure et calculer une durée.\n\n## Lire l’heure\nLa petite aiguille donne les heures. La grande aiguille donne les minutes.\n\n% horloge 3:30 ; 10:15\n\nL’horloge A indique 3 h 30. L’horloge B indique 10 h 15.\n\n## Heure, demi-heure, quart d’heure\n| Durée | Minutes |\n| 1 heure | 60 min |\n| 1 demi-heure | 30 min |\n| 1 quart d’heure | 15 min |\n\n## Calculer une durée\nOn avance jusqu’à l’heure pile, puis on continue.\n\n~ 14 h 30 → 15 h → 16 h\n\n% horloge 14:30 ; 16:00\n\nDe 14 h 30 à 15 h, il y a 30 min. De 15 h à 16 h, il y a 1 h. Le film finit à 16 h.\n\n!> 1 h 30 ne fait pas 130 minutes : 1 h 30 = 60 + 30 = 90 minutes.\n\n> 1 h = 60 min. Pour une durée, j’avance jusqu’à l’heure pile.', 1),
  ('57f3e1c8-1e99-5a74-b234-00b5089e2d7d', 'f63fb3f5-6c93-58ae-a5f2-64875fda48e8', 'Carré, rectangle, losange et triangle', E'Dans la cour, Jade dessine des figures à la craie. Chaque figure a un nom et des propriétés.\n\n## Les polygones\nUn **polygone** a des côtés droits. Ils se rejoignent en des coins : les **sommets**.\n\n% forme triangle nu ; carré nu ; rectangle nu\n\nLe triangle a 3 côtés. Le carré et le rectangle ont 4 côtés.\n\n## Carré et rectangle\nLe **rectangle** a 4 angles droits. Ses côtés opposés ont la même longueur. Le **carré** a 4 angles droits et 4 côtés égaux.\n\n% forme rectangle ; carré\n\n## Le losange\nLe **losange** a 4 côtés égaux, comme le carré. Mais ses angles ne sont pas toujours droits.\n\n% forme losange\n\n## Le triangle rectangle\nUn **triangle rectangle** a un angle droit. On le vérifie avec l’équerre.\n\n% forme triangle rectangle\n\n!> Un angle droit n’est pas un coin quelconque : on le vérifie avec l’équerre.\n\n> Rectangle : 4 angles droits. Losange : 4 côtés égaux. Carré : les deux à la fois.', 1),
  ('fbbdc5f4-c305-5c3a-b4bd-4dcd2ed8e689', '691eee7e-c432-54c2-b080-e7d7cd63aa0e', 'Le pli qui partage en deux', E'Awa plie une feuille en deux, puis découpe un papillon. Quand elle la déplie, les deux ailes sont pareilles. Le pli est un axe de symétrie.\n\n## L’axe de symétrie\nUne figure a un **axe de symétrie** si, pliée sur l’axe, ses moitiés se superposent.\n\n% grille 8x5 : b2-c4 f2-g4 | v\n\nLe trait en pointillés est un axe de symétrie.\n\n## Le symétrique d’une case\nLe symétrique d’une case est de l’autre côté de l’axe. Il est à la même distance de l’axe. Pour le trouver, on compte les carreaux.\n\n## Compléter une figure\nVoici la moitié d’une figure. On colorie l’autre moitié, de l’autre côté de l’axe.\n\n% grille 8x4 : a1-b3 | v\n\n!> Le symétrique est de l’autre côté de l’axe, jamais du même côté.\n\n> Un axe de symétrie partage une figure en deux moitiés qui se superposent.', 1),
  ('e13d3e47-f276-56fb-98d3-a019e118aee1', '34782922-2024-5307-8c40-96ddf63bc71d', 'Faces, arêtes et sommets', E'Malo regarde autour de lui : un dé, une boîte de chaussures, un ballon. Ces objets ne sont pas plats. Ce sont des **solides**.\n\n## Les solides à faces plates\nUne **face** est une surface plate. Une **arête** est un trait où deux faces se rejoignent. Un **sommet** est un coin.\n\n% solide cube ; pavé ; pyramide\n\n| Solide | Faces | Arêtes | Sommets |\n| Cube | 6 | 12 | 8 |\n| Pavé | 6 | 12 | 8 |\n\n## Les solides qui roulent\nLe cylindre, le cône et la boule ont une surface ronde.\n\n% solide cylindre ; cône ; boule\n\nLa boule roule dans tous les sens. Elle n’a aucune face plate.\n\n!> Une arête est un trait, un sommet est un coin : ne les confonds pas.\n\n> Cube et pavé : 6 faces, 12 arêtes, 8 sommets. La boule n’a pas de face plate.', 1),
  ('532ea23e-affd-5551-bd09-4482a8c9918c', '9258f380-bc9a-5f5a-8a2d-e9b2b4589617', 'Trouver une case, suivre un chemin', E'Dans la cour, Jade joue à un jeu de piste sur un quadrillage. Pour dire où elle se trouve, elle donne une lettre et un chiffre.\n\n## Repérer une case\nLa **lettre** donne la colonne. Le **chiffre** donne la ligne. On commence en bas à gauche.\n\n% grille 6x4 repère : b3\n\nLa case coloriée est B3 : colonne B, ligne 3.\n\n## Se déplacer\nOn code un déplacement avec des lettres.\n| Code | Sens |\n| D | à droite |\n| G | à gauche |\n| H | vers le haut |\n| B | vers le bas |\n\n## Suivre un chemin\nLe chemin part de A1 : D D H H D.\n\n% chemin 5x4 : a1 D D H H D\n\nIl arrive en D3.\n\n!> Les lignes se comptent à partir du bas : A1 est en bas à gauche.\n\n> Case : la lettre, puis le chiffre. Déplacement : D, G, H ou B pour chaque case.', 1),
  ('d8f83563-14a0-5fc0-8b76-43357ec93c39', '9ae540bc-6bc7-5836-89da-76c6a5228307', 'Lire un tableau, lire des barres', E'À la récré, Lou compte les billes de ses amis. Elle range les résultats dans un tableau, puis dans un diagramme.\n\n## Lire un tableau\nPour lire une valeur, je cherche la ligne, puis la colonne.\n| Prénom | Billes |\n| Inès | 12 |\n| Tom | 8 |\n| Awa | 16 |\n\nAwa a 16 billes.\n\n## Lire un diagramme en barres\nChaque barre montre une valeur. Plus la barre est haute, plus la valeur est grande.\n\n% diagramme Inès=12 ; Tom=8 ; Awa=16\n\nAwa a la barre la plus haute : elle a le plus de billes.\n\n## Répondre à des questions\nPour comparer, je soustrais : 16 − 8 = 8 billes de plus pour Awa. Pour le total, j’additionne.\n\n% schema 36 : 12 ; 8 ; 16\n\n= 12 + 8 + 16 = 36 billes\n\n!> Regarde bien l’échelle : une graduation ne vaut pas toujours 1.\n\n> Tableau : ligne et colonne. Diagramme : barre haute, grande valeur.', 1)
ON CONFLICT DO NOTHING;

-- 3. Quiz ------------------------------------------------------------------
-- Double garde : ON CONFLICT (id) protège du rejeu, et le NOT EXISTS protège
-- la leçon d’un SECOND quiz venu d’ailleurs — le hub de leçon lit son quiz en
-- .maybeSingle(), deux quiz feraient lever « multiple rows » à de vrais élèves.
INSERT INTO public.quizzes (id, title, subject, grade_level, chapter, is_free, lesson_id)
SELECT v.id, v.title, v.subject, v.grade_level, v.chapter, true, l.id
  FROM (VALUES
    ('613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quiz — Lire et écrire les nombres', 'Maths', 'CE2', 'Les nombres jusqu’à 10 000', '6e8459a3-dbca-58c5-98a8-2f783550d08d'::uuid),
    ('5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Quiz — Du plus petit au plus grand', 'Maths', 'CE2', 'Comparer, encadrer, ranger', '0ecc13e7-61fc-549d-80b1-533bfa2bc4ea'::uuid),
    ('b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Quiz — Une tarte en parts égales', 'Maths', 'CE2', 'Lire et écrire des fractions', '7a480bf1-bb9b-51e2-ba0d-bc20c69e48f2'::uuid),
    ('eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quiz — Une même part, deux écritures', 'Maths', 'CE2', 'Les fractions égales', '55591bf0-2364-5109-852e-b1fc73f75057'::uuid),
    ('b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Quiz — Quelle part est la plus grosse ?', 'Maths', 'CE2', 'Comparer des fractions', 'd49b7bcc-2a30-5b80-95f8-947692b61747'::uuid),
    ('b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'Quiz — Additionner des parts', 'Maths', 'CE2', 'Ajouter et soustraire des fractions', 'a80a0567-1dad-5cdf-8579-db5bfff26d50'::uuid),
    ('9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Quiz — Les tables en un clin d’œil', 'Maths', 'CE2', 'Les tables de multiplication', '1def3fb7-83a4-5d27-bd85-74736955ad1f'::uuid),
    ('422ef99e-0b07-5039-8a90-d316990e14df'::uuid, 'Quiz — Un zéro, deux zéros', 'Maths', 'CE2', 'Multiplier par 10 et par 100', '90b8ca21-744a-5ddf-ba33-8ae3e20723c1'::uuid),
    ('3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Quiz — Doubler, doubler encore', 'Maths', 'CE2', 'Multiplier par 4 et par 8', '2ac1d1c8-065e-5e2f-bd69-8ff5cb8473c2'::uuid),
    ('665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, 'Quiz — L’astuce du nombre rond', 'Maths', 'CE2', 'Ajouter et soustraire 8, 9, 18, 19', 'b308f89c-1a0d-51d4-8e9a-fa603721d02f'::uuid),
    ('4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Quiz — Poser avec la retenue', 'Maths', 'CE2', 'Addition et soustraction posées', 'c2b20876-e418-5f7a-9b14-d46f430d13c3'::uuid),
    ('318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Quiz — Poser une multiplication', 'Maths', 'CE2', 'La multiplication posée', 'a248666d-8060-5e81-9b34-42fc356cc678'::uuid),
    ('dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Quiz — Partager et grouper', 'Maths', 'CE2', 'Le sens de la division', '9e0263f9-2c6d-5349-bef7-1fe30cf17107'::uuid),
    ('2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Quiz — Réunir, retirer, comparer', 'Maths', 'CE2', 'Ajouter, retirer, comparer', '2228639b-3306-5f29-84fc-e6a0dfc6e58e'::uuid),
    ('b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Quiz — Des paquets égaux, des parts égales', 'Maths', 'CE2', 'Multiplier et partager', 'a61ea073-30b1-5478-a7f5-610d95976ccc'::uuid),
    ('747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Quiz — Couper un problème en étapes', 'Maths', 'CE2', 'Les problèmes en plusieurs étapes', '32d3939a-899b-582d-b574-34078563e35f'::uuid),
    ('feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Quiz — Mesurer, puis faire le tour', 'Maths', 'CE2', 'Longueurs et périmètre', '0c99cd7b-9fd6-538f-ad63-9325fe5e1c6a'::uuid),
    ('90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Quiz — Peser avec la balance', 'Maths', 'CE2', 'Les masses', 'c7e9f8fc-3cac-52a7-b7e5-69c4b2337844'::uuid),
    ('f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Quiz — Verser, mesurer, comparer', 'Maths', 'CE2', 'Les contenances', '2fbf9a09-f60f-589a-a475-78e9f7c83361'::uuid),
    ('8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Quiz — Payer et rendre la monnaie', 'Maths', 'CE2', 'La monnaie', '4043ccf6-3ed9-515f-ae0c-6f448ab9597f'::uuid),
    ('6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Quiz — Lire l’heure, calculer une durée', 'Maths', 'CE2', 'L’heure et les durées', 'f6c4a148-f1a6-5e81-b630-232ad0cd7e5c'::uuid),
    ('9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Quiz — Carré, rectangle, losange et triangle', 'Maths', 'CE2', 'Les figures planes', '57f3e1c8-1e99-5a74-b234-00b5089e2d7d'::uuid),
    ('d43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Quiz — Le pli qui partage en deux', 'Maths', 'CE2', 'La symétrie', 'fbbdc5f4-c305-5c3a-b4bd-4dcd2ed8e689'::uuid),
    ('0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Quiz — Faces, arêtes et sommets', 'Maths', 'CE2', 'Les solides', 'e13d3e47-f276-56fb-98d3-a019e118aee1'::uuid),
    ('fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Quiz — Trouver une case, suivre un chemin', 'Maths', 'CE2', 'Se repérer et se déplacer', '532ea23e-affd-5551-bd09-4482a8c9918c'::uuid),
    ('243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Quiz — Lire un tableau, lire des barres', 'Maths', 'CE2', 'Tableaux et diagrammes', 'd8f83563-14a0-5fc0-8b76-43357ec93c39'::uuid)
  ) AS v(id, title, subject, grade_level, chapter, lesson_id)
  JOIN public.lessons l ON l.id = v.lesson_id
 WHERE NOT EXISTS (SELECT 1 FROM public.quizzes qz WHERE qz.lesson_id = l.id)
ON CONFLICT (id) DO NOTHING;

-- 4. Questions -------------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, kind, options, correct_index, explanation, position)
SELECT v.id, v.quiz_id, v.question, v.kind, v.options, v.correct_index, v.explanation, v.position
  FROM (VALUES
    ('7326be86-01e6-55d2-a4c9-765401af61e5'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quel est le chiffre des centaines dans 3 482 ?', 'mcq', '["4","3","8","2"]'::jsonb, 0, 'Dans 3 482 : 3 milliers, 4 centaines, 8 dizaines, 2 unités.', 1),
    ('e48a872f-5234-566d-aa71-eface78ccc04'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quel nombre est représenté ?
% blocs 2306', 'mcq', '["2 306","2 360","236","2 036"]'::jsonb, 0, '2 milliers, 3 centaines, 0 dizaine, 6 unités : 2 306.', 2),
    ('ea792106-c794-554c-a30f-776ca0f48abd'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Dans 5 209, le chiffre 2 est au rang des centaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '5 209 : 5 milliers, 2 centaines, 0 dizaine, 9 unités.', 3),
    ('99362211-5ef5-5a41-afc0-06ea1a16e8d9'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Comment s’écrit « sept mille quarante » ?', 'mcq', '["7 040","7 400","740","7 004"]'::jsonb, 0, '7 000 + 40 = 7 040. Pas de centaine, 4 dizaines.', 4),
    ('a551cbb4-4d2d-5700-aeed-1c5bde309869'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quel nombre vient juste après 4 999 ?', 'mcq', '["5 000","4 100","5 999","4 990"]'::jsonb, 0, '4 999 + 1 = 5 000 : 10 centaines font un millier.', 5),
    ('ec2a696e-c401-5248-9334-d84863a71d0b'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quel nombre est au point A ?
% droite 0 10000 1000 : 6000=A', 'mcq', '["6 000","600","7 000","5 000"]'::jsonb, 0, 'Chaque pas vaut 1 000. A est au 6e pas : 6 000.', 6),
    ('3ab6e4e9-b010-525c-b3e7-24f02898cd42'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quel nombre est égal à 4 × 1 000 + 3 × 100 + 5 ?', 'mcq', '["4 305","4 350","435","4 035"]'::jsonb, 0, '4 000 + 300 + 5 = 4 305. Il n’y a pas de dizaine.', 7),
    ('ffae3709-8efb-54a8-8f08-379f5ffbb49f'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quelle est la valeur du chiffre 5 dans 5 209 ?', 'mcq', '["5 000","500","50","5"]'::jsonb, 0, 'Le 5 est au rang des milliers : il vaut 5 000.', 8),
    ('0b268f18-ba8a-5d46-879a-e507fba6e052'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Yanis a 35 paquets de dix images. Combien d’images a-t-il ?', 'mcq', '["350","35","3 500","305"]'::jsonb, 0, '35 dizaines, c’est 350 : 30 dizaines font 300, et 5 dizaines font 50.', 9),
    ('0ca5f9bc-128a-58f4-a3cf-699ffd16c6e7'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Quel est le chiffre des dizaines ?
% numeration 6 018', 'mcq', '["1","0","8","6"]'::jsonb, 0, 'Dans 6 018 : 6 milliers, 0 centaine, 1 dizaine, 8 unités.', 10),
    ('413b18c4-822b-5218-a60f-0765a674cf60'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Dans 7 064, le chiffre 6 vaut 600.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Le 6 est au rang des dizaines : il vaut 60.', 11),
    ('091f2b43-de1a-5165-90e2-605790e8ccbe'::uuid, '613ec39e-64fd-5fc6-b171-b99bda784092'::uuid, 'Lina a 3 centaines, 12 dizaines et 4 unités. Quel nombre est-ce ?', 'mcq', '["424","3 124","334","1 234"]'::jsonb, 0, '300 + 120 + 4 = 424. 12 dizaines font 120.', 12),
    ('22b71f3a-7e94-5a53-8c70-97862d53f68c'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Quel signe convient : 3 640 … 3 604 ?', 'mcq', '[">","<","=","On ne sait pas"]'::jsonb, 0, 'Les centaines sont égales. Dizaines : 4 > 0. Donc 3 640 > 3 604.', 1),
    ('077b3cc8-6d5f-58f5-b3b9-412385725a25'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Quel est le plus grand nombre ?', 'mcq', '["5 804","5 480","5 408","4 850"]'::jsonb, 0, '4 850 a moins de milliers. Puis centaines : 8 > 4.', 2),
    ('059069ba-8e86-58c8-8450-cecd30a627f7'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, '9 876 est plus grand que 987.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '9 876 a 4 chiffres, 987 en a 3 : 9 876 est plus grand.', 3),
    ('4742e0a9-f9f4-59a9-bf2b-77086fc823dc'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Quel point représente le plus petit nombre ?
% droite 0 10000 1000 : 7000=A 2000=B 9000=C 4000=D', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Plus un point est près de 0, plus le nombre est petit : B.', 4),
    ('eb3f09a1-2a0b-56de-bc42-c71b272e7b3c'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Range du plus petit au plus grand : 705, 750, 570.', 'mcq', '["570 ; 705 ; 750","705 ; 570 ; 750","750 ; 705 ; 570","570 ; 750 ; 705"]'::jsonb, 0, 'Centaines : 5 < 7. Puis 705 < 750 (0 dizaine < 5).', 5),
    ('9dfd65a8-c634-53c1-aae4-2a64c9d97252'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Quel nombre est compris entre 3 000 et 4 000 ?', 'mcq', '["3 625","4 250","2 990","5 300"]'::jsonb, 0, '3 000 < 3 625 < 4 000.', 6),
    ('5601d6b5-ee61-5c93-8683-de0a57edf6e3'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Encadre 6 428 par deux centaines entières qui se suivent.', 'mcq', '["6 400 et 6 500","6 300 et 6 400","6 500 et 6 600","6 428 et 6 500"]'::jsonb, 0, '6 400 < 6 428 < 6 500.', 7),
    ('0e6db463-ae7f-5076-927b-7acf91f36607'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, '5 070 est plus petit que 5 007.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '7 dizaines valent plus que 0 dizaine : 5 070 > 5 007.', 8),
    ('0d30dc11-45ac-5322-820f-8228aeb27fa3'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Range du plus grand au plus petit : 4 090, 4 900, 4 009.', 'mcq', '["4 900 ; 4 090 ; 4 009","4 009 ; 4 090 ; 4 900","4 090 ; 4 900 ; 4 009","4 900 ; 4 009 ; 4 090"]'::jsonb, 0, 'On compare les centaines : 9 > 0. Puis 90 > 9 : 4 090 > 4 009.', 9),
    ('71f8ada8-3902-51b5-a711-a124241f0188'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Quel nombre est au point A ?
% droite 4000 5000 100 : 4700=A', 'mcq', '["4 700","4 070","4 007","5 700"]'::jsonb, 0, 'Chaque pas vaut 100. A est au 7e pas après 4 000 : 4 700.', 10),
    ('5dd9708f-0cb3-5593-81e8-fa1aed63cb41'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Je suis plus grand que 7 200 et plus petit que 7 300. Qui suis-je ?', 'mcq', '["7 250","7 350","7 150","6 250"]'::jsonb, 0, '7 200 < 7 250 < 7 300.', 11),
    ('7855c603-c675-5c1a-ac01-401e9492b452'::uuid, '5d9fc6e9-499e-5505-8498-6951f15587b0'::uuid, 'Quel est le plus grand nombre de 4 chiffres tous différents ?', 'mcq', '["9 876","9 999","9 678","9 987"]'::jsonb, 0, 'On met les plus grands chiffres devant, sans les répéter : 9, 8, 7, 6.', 12),
    ('b017d8c0-5e4a-5b71-bc29-4feecacd07d1'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Quelle fraction est coloriée ?
% fraction disque 3/8', 'mcq', '["3/8","5/8","8/3","3/5"]'::jsonb, 0, '3 parts coloriées sur 8 parts égales : 3/8.', 1),
    ('6a3604b6-e5e4-5243-a05c-bb47d56acd12'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Comment lit-on 1/4 ?', 'mcq', '["un quart","un quatrième","quatre un","un demi"]'::jsonb, 0, 'Le haut se lit d’abord : un. Le bas 4 se lit « quart ».', 2),
    ('64e246f9-0ce6-5d2f-956e-cd343f717630'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Dans 2/5, le dénominateur est 5.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Le dénominateur est le nombre du bas : 5 parts égales.', 3),
    ('2373fefc-cc37-5a22-9d1e-b41380733dce'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Une pizza est coupée en 6 parts égales. Tom en mange 5. Quelle fraction ?', 'mcq', '["5/6","6/5","1/6","5/5"]'::jsonb, 0, 'Tom prend 5 parts sur 6 : 5/6.', 4),
    ('bdcc2dce-3222-5e85-9c02-c7d01f3cbf23'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Quelle fraction est coloriée ?
% fraction barre 1/3', 'mcq', '["1/3","1/2","2/3","3/1"]'::jsonb, 0, '1 part coloriée sur 3 parts égales : 1/3.', 5),
    ('ddeabec8-b188-5a7a-b771-4417f5f93457'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Dans 3/7, quel nombre est le numérateur ?', 'mcq', '["3","7","4","10"]'::jsonb, 0, 'Le numérateur est le nombre du haut : 3 parts prises.', 6),
    ('dbb2a989-e49c-5557-980c-cfeb90c2a80a'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Zoé coupe un gâteau en 8 parts égales. Elle en donne 3. Quelle fraction reste ?', 'mcq', '["5/8","3/8","8/5","5/3"]'::jsonb, 0, '8 − 3 = 5 parts restent sur 8 : 5/8.', 7),
    ('f356c3f8-d625-50f1-83ec-4ad042cbbe34'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Quelle fraction est égale à un tout ?', 'mcq', '["7/7","1/7","7/1","6/7"]'::jsonb, 0, '7 parts sur 7 : on a pris le tout. 7/7 = 1.', 8),
    ('840cbbd6-9351-51a9-a948-cb1e3e38dc40'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Quelle fraction est coloriée ?
% fraction disque 7/12', 'mcq', '["7/12","5/12","12/7","7/5"]'::jsonb, 0, '7 parts coloriées sur 12 parts égales : 7/12.', 9),
    ('b0469f2f-0ff1-5385-b6f4-339d066d1252'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Une tarte est coupée en 4 morceaux inégaux. Un morceau vaut 1/4.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Pour parler de quart, il faut des parts égales.', 10),
    ('1dffd802-acb1-5029-a38e-003bcc64e8dc'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Quelle fraction s’écrit « trois cinquièmes » ?', 'mcq', '["3/5","5/3","3/3","1/5"]'::jsonb, 0, 'Trois en haut (parts prises), cinq en bas (cinquièmes) : 3/5.', 11),
    ('7ef9e31d-e4ab-5ef1-9591-dbc62fa5aca4'::uuid, 'b8d6c45c-e472-5e86-851d-0e16e57785d4'::uuid, 'Sur 10 cookies, 3 sont au chocolat. Quelle fraction est au chocolat ?', 'mcq', '["3/10","10/3","7/10","3/7"]'::jsonb, 0, '3 cookies sur 10 : 3/10.', 12),
    ('2a5cebd8-ed95-54ad-847d-c0833b3327d3'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quelle fraction est égale à 1/2 ?', 'mcq', '["2/4","1/4","2/3","1/3"]'::jsonb, 0, 'Un demi, c’est deux quarts : 1/2 = 2/4.', 1),
    ('e3a08d3c-5f7b-5d3f-ae6c-96b1f1c4a8fc'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quelle fraction est égale à 4/8 ?
% fraction barre 4/8', 'mcq', '["1/2","4/4","1/4","8/4"]'::jsonb, 0, 'La moitié des 8 parts est coloriée : 4/8 = 1/2.', 2),
    ('b6a59e67-4471-56c2-91c4-c493d15a6eb3'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, '2/4 et 1/2 sont égales.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Les deux montrent la moitié du tout.', 3),
    ('6652364d-1a35-5829-8c94-506798260454'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quelle fraction est égale à 3/3 ?', 'mcq', '["6/6","3/6","1/3","3/1"]'::jsonb, 0, 'Tout le tout : 3/3 = 6/6 = 1.', 4),
    ('a75b4de5-9c6f-55b9-a26c-0c7cd454b198'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quelle fraction est égale à 1/3 ?', 'mcq', '["2/6","2/3","1/6","3/6"]'::jsonb, 0, 'On coupe chaque tiers en 2 : 1 tiers = 2 sixièmes.', 5),
    ('92e1c8c1-4799-56fb-94c0-9c7a43df21ae'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quel nombre manque ? 1/2 = ?/6', 'mcq', '["3","2","1","6"]'::jsonb, 0, 'Un demi de 6 parts, c’est 3 parts : 3/6.', 6),
    ('a0839e16-a100-5902-bf75-a650a57e4c40'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Zoé mange 2/4 d’une tarte, Tom 1/2 de la même tarte. Qui en a mangé le plus ?', 'mcq', '["Ils ont mangé pareil","Zoé","Tom","On ne sait pas"]'::jsonb, 0, '2/4 = 1/2 : la même part de la tarte.', 7),
    ('a8fd65d7-d84f-5787-b267-280584f5339c'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, '1/4 est égal à 1/8.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Un huitième est deux fois plus petit qu’un quart.', 8),
    ('30b69212-f754-555b-baa2-ca81e7e4323d'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quel nombre manque ? 2/3 = ?/6', 'mcq', '["4","2","3","6"]'::jsonb, 0, 'On coupe chaque tiers en 2 : 2 tiers = 4 sixièmes.', 9),
    ('5d6d51c2-dc47-5a3e-ad8f-48b68e19b3e2'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quelles barres sont égales ?
% fraction barre 1/3 ; 2/6 ; 1/4', 'mcq', '["A et B","A et C","B et C","A, B et C"]'::jsonb, 0, '1/3 = 2/6 : mêmes parts coloriées. 1/4 est plus petit.', 10),
    ('a36d216d-46c9-558d-9b6e-6da65adb8cb6'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Léo coupe sa pizza en 8 parts et en mange 4. Il a mangé :', 'mcq', '["la moitié","le quart","les trois quarts","le tout"]'::jsonb, 0, '4 parts sur 8, c’est la moitié : 4/8 = 1/2.', 11),
    ('21201303-87c5-5e60-8105-864c8d386454'::uuid, 'eaf8ac4c-c280-591e-9916-6cb4531cbdd3'::uuid, 'Quelle fraction est égale à 3/4 ?', 'mcq', '["6/8","3/8","6/4","4/6"]'::jsonb, 0, 'On coupe chaque quart en 2 : 3 quarts = 6 huitièmes.', 12),
    ('7bf98ef2-6add-504c-a565-aa794ea90975'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Quelle fraction est la plus grande ?', 'mcq', '["7/9","4/9","2/9","5/9"]'::jsonb, 0, 'Même dénominateur : 7 est le plus grand numérateur.', 1),
    ('d8c8feb2-8cd7-510b-928c-af3f7466f33d'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Laquelle est la plus petite : 3/5 ou 4/5 ?', 'mcq', '["3/5","4/5","Elles sont égales","Impossible à savoir"]'::jsonb, 0, 'Même dénominateur : 3 parts, c’est moins que 4 parts.', 2),
    ('3d91af4b-6e28-5836-9796-25273919141c'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, '2/6 est plus petit que 5/6.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Même dénominateur : 2 parts, c’est moins que 5 parts.', 3),
    ('576889e6-d6ca-589c-92bc-fcca1187dc37'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Quelle barre est la plus grande ?
% fraction barre 3/6 ; 5/6 ; 2/6 ; 4/6', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'B a 5 parts coloriées : c’est la plus grande.', 4),
    ('a7cab1b9-ff33-5572-8498-a6bdaf815295'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Quelle fraction est plus petite que 1 ?', 'mcq', '["5/6","6/6","8/8","4/4"]'::jsonb, 0, '5/6 < 6/6 = 1. Les trois autres valent 1.', 5),
    ('5723b5c1-9f1c-570b-a595-1eca1061e2c5'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Laquelle est la plus grande : 1/2 ou 1/3 ?', 'mcq', '["1/2","1/3","Elles sont égales","Impossible à savoir"]'::jsonb, 0, 'Même numérateur : les moitiés sont plus grosses que les tiers.', 6),
    ('872a203c-144c-5835-9cfb-651592ccd60c'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Malo mange 3/4 d’un gâteau, Lou 3/8 d’un gâteau pareil. Qui en mange le plus ?', 'mcq', '["Malo","Lou","Pareil","Impossible à savoir"]'::jsonb, 0, 'Même numérateur : les quarts sont plus gros que les huitièmes.', 7),
    ('ae36d03a-fab8-5109-9c0e-e7195653ca44'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Range du plus petit au plus grand : 1/2, 1/8, 1/4.', 'mcq', '["1/8 ; 1/4 ; 1/2","1/2 ; 1/4 ; 1/8","1/4 ; 1/8 ; 1/2","1/8 ; 1/2 ; 1/4"]'::jsonb, 0, 'Même numérateur : plus le dénominateur est grand, plus la part est petite.', 8),
    ('c1aa1586-a8e8-59d7-8823-fedbdfcf0355'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, '1/6 est plus grand que 1/3.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Un sixième est plus petit qu’un tiers : on coupe en plus de parts.', 9),
    ('e66ed443-a749-5cd1-bc77-ee5c98aa8993'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Quel point est la plus grande fraction ?
% droite 0 1 1/8 : 3/8=A 7/8=B 1/8=C 5/8=D', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Le point le plus loin de 0 est le plus grand : B, à 7/8.', 10),
    ('e83e10a6-ea2b-5ea0-92ce-e5ef4219faac'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Quelle fraction est plus grande que 1/2 ?', 'mcq', '["3/4","1/4","1/8","2/8"]'::jsonb, 0, '1/2 = 2/4. Comme 3/4 > 2/4, 3/4 est plus grand que 1/2.', 11),
    ('7fd3be40-602f-5019-8924-3d85161d0c8f'::uuid, 'b7b65d02-e3c6-5730-a88f-19c15642f1d4'::uuid, 'Quelle fraction est la plus proche de 1 ?', 'mcq', '["9/10","5/10","3/10","1/10"]'::jsonb, 0, 'Il manque seulement 1/10 à 9/10 pour faire 1.', 12),
    ('4ddc04a0-74ad-59bb-bfc3-7ca18a4411a9'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, '2/5 + 1/5 = ?', 'mcq', '["3/5","3/10","2/5","1/5"]'::jsonb, 0, '2 parts + 1 part = 3 parts, toujours des cinquièmes : 3/5.', 1),
    ('e8c94587-030e-56ea-a581-d943a213d2a5'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, '5/7 − 2/7 = ?', 'mcq', '["3/7","7/7","3/14","5/7"]'::jsonb, 0, '5 parts − 2 parts = 3 parts : 3/7.', 2),
    ('f0477e91-c36e-53d2-b7b6-5f7b57e943a2'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, '1/6 + 4/6 = 5/6', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '1 + 4 = 5 sixièmes : 5/6.', 3),
    ('a4ad3d0f-3164-5199-b437-70dc3138c31d'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'On efface une part coloriée. Quelle fraction reste coloriée ?
% fraction barre 4/6', 'mcq', '["3/6","5/6","4/5","1/6"]'::jsonb, 0, '4 parts − 1 part = 3 parts coloriées : 3/6.', 4),
    ('e4ba9630-b18a-594c-bddb-57dc355ef08b'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, '3/10 + 4/10 = ?', 'mcq', '["7/10","7/20","12/10","1/10"]'::jsonb, 0, '3 + 4 = 7 dixièmes : 7/10. Le dénominateur reste 10.', 5),
    ('44dc29ab-3bca-5b79-a0df-5adea050e5e3'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'Il manque combien à 3/4 pour faire un tout ?', 'mcq', '["1/4","3/4","4/4","2/4"]'::jsonb, 0, '4/4 − 3/4 = 1/4.', 6),
    ('83c15969-4441-5b77-bd74-b12b87cc9650'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'Jade mange 2/8 d’un gâteau, Adam 3/8. Quelle fraction ont-ils mangée ?', 'mcq', '["5/8","5/16","1/8","6/8"]'::jsonb, 0, '2/8 + 3/8 = 5/8.', 7),
    ('f4029c7a-267a-5a04-8c74-76ccd471dbfb'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'Il reste 7/9 d’une tarte. Noé en prend 4/9. Quelle fraction reste ?', 'mcq', '["3/9","11/9","4/9","7/9"]'::jsonb, 0, '7 parts − 4 parts = 3 parts : 3/9.', 8),
    ('cb47c870-6bfd-52bd-9ea2-3c97ba61a43d'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, '2/5 + 2/5 = 4/10', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'On additionne les parts, pas le dénominateur : 4/5.', 9),
    ('96a70b1c-15bc-5aa9-bf50-af01eaa84683'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'Quel nombre manque ? 2/12 + ?/12 = 1', 'mcq', '["10","12","2","14"]'::jsonb, 0, '1 = 12/12. Il faut 12 − 2 = 10 douzièmes.', 10),
    ('257b577c-2bb1-52a8-8530-a981856c5a77'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'Lina boit 1/6 de litre le matin, 2/6 à midi et 1/6 le soir. Quelle fraction en tout ?', 'mcq', '["4/6","4/18","3/6","2/6"]'::jsonb, 0, '1 + 2 + 1 = 4 sixièmes : 4/6.', 11),
    ('ea3268de-3478-556e-a0de-2259417bd43c'::uuid, 'b48d3ba2-c35c-5d41-aade-53c132a0d701'::uuid, 'Sur une tablette, Sami mange 3/10 et Lou 5/10. Quelle fraction reste ?', 'mcq', '["2/10","8/10","3/10","5/10"]'::jsonb, 0, '3/10 + 5/10 = 8/10 mangés. Il reste 10/10 − 8/10 = 2/10.', 12),
    ('10d416c4-5cb8-55d1-943a-cc8841f9ce96'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, '6 × 7 = ?', 'mcq', '["42","48","36","13"]'::jsonb, 0, '6 × 7 = 42. Astuce : 6 × 6 = 36, puis + 6.', 1),
    ('a2d80688-7c4e-51cf-953e-17c79ccbf85e'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Combien y a-t-il d’œufs ?
% objets oeuf 3x8', 'mcq', '["24","11","32","21"]'::jsonb, 0, '3 rangées de 8 œufs : 3 × 8 = 24.', 2),
    ('5d57c7e7-9e92-56e0-9557-6d8b02cfe4de'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, '7 × 8 = 56', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '7 × 8 = 56. Pense à 5, 6, 7, 8 : 56 = 7 × 8.', 3),
    ('6198b3db-a90a-5ef9-a228-627fc784fe57'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, '9 × 6 = ?', 'mcq', '["54","56","45","63"]'::jsonb, 0, '9 × 6 = 60 − 6 = 54.', 4),
    ('f70a70cc-854d-5148-a01b-8f10c7fa7d94'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Quel résultat est dans la table de 5 ?', 'mcq', '["35","37","42","28"]'::jsonb, 0, '5 × 7 = 35. Il finit par 5.', 5),
    ('14b32bf5-c9d4-56b9-9987-084384e9caa3'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, '8 × 4 = ?', 'mcq', '["32","28","36","24"]'::jsonb, 0, 'Le double de 8 est 16, et le double de 16 est 32.', 6),
    ('78683656-7683-519f-b2bf-1d77118f059a'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Awa a 9 sachets de 7 bonbons. Combien de bonbons a-t-elle ?', 'mcq', '["63","56","72","16"]'::jsonb, 0, '9 × 7 = 70 − 7 = 63.', 7),
    ('3c199cf1-2d81-5292-9f5b-dd216666bc6b'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Quel nombre manque ? 8 × ? = 48', 'mcq', '["6","7","5","8"]'::jsonb, 0, '8 × 6 = 48. Dans la table de 8 : 8, 16, 24, 32, 40, 48.', 8),
    ('945a9155-618e-5fe8-8374-ba40dfed9cc8'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, '6 × 7 n’est pas égal à 7 × 6.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'L’ordre ne change rien : 6 × 7 = 7 × 6 = 42.', 9),
    ('954261a4-4f8e-5595-afac-5d4caab6830e'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Quel nombre est au point A ?
% droite 0 36 4 : 28=A', 'mcq', '["28","24","32","7"]'::jsonb, 0, 'Chaque pas vaut 4. A est au 7e pas : 7 × 4 = 28.', 10),
    ('5ca6d82f-eaa4-53ad-9407-7413b093d238'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Je suis dans la table de 6 et dans la table de 8, et je suis plus petit que 30.', 'mcq', '["24","18","16","12"]'::jsonb, 0, '24 = 6 × 4 = 8 × 3. 18 et 12 ne sont que dans la table de 6.', 11),
    ('38930073-b86c-5e44-ab0f-547a339f2cdb'::uuid, '9207d2f3-48bb-5bf8-9984-59eb91f6965a'::uuid, 'Lou a 5 boîtes de 8 œufs. Il en casse 4. Combien lui en reste-t-il ?', 'mcq', '["36","40","44","32"]'::jsonb, 0, '5 × 8 = 40, puis 40 − 4 = 36.', 12),
    ('9ad304ce-b6ae-5d22-85c9-c83f380f1d14'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, '8 × 10 = ?', 'mcq', '["80","18","800","8"]'::jsonb, 0, '8 paquets de 10 : 80.', 1),
    ('012704bf-86b5-5f40-92a1-578cb0fc9c11'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, 'Combien y a-t-il de cadeaux ?
% objets cadeau 2x10', 'mcq', '["20","12","200","10"]'::jsonb, 0, '2 rangées de 10 cadeaux : 2 × 10 = 20.', 2),
    ('11913d9c-4981-5bf2-8b82-2ef53dd821ed'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, '35 × 10 = 350', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '35 dizaines font 350 : on écrit un zéro à droite.', 3),
    ('8cb251e1-1d4e-5ee5-b4ad-ccfc574c796d'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, '7 × 100 = ?', 'mcq', '["700","107","70","7 000"]'::jsonb, 0, '7 centaines font 700 : deux zéros à droite.', 4),
    ('56b6d740-a788-557a-956f-48fe46e48b19'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, 'Quel nombre manque ? 9 × ? = 900', 'mcq', '["100","10","90","1 000"]'::jsonb, 0, '9 centaines font 900 : 9 × 100 = 900.', 5),
    ('e0e7483f-5a42-58e0-9b74-d21624671d10'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, '24 × 10 = ?', 'mcq', '["240","34","2 400","204"]'::jsonb, 0, '24 dizaines : le chiffre 2 passe aux centaines, le 4 aux dizaines.', 6),
    ('6364651b-8e9a-53d7-9ce9-bd8597a32154'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, 'Awa achète 5 paquets de 100 feuilles. Combien de feuilles ?', 'mcq', '["500","105","50","5 000"]'::jsonb, 0, '5 × 100 = 500.', 7),
    ('9647b151-2882-5916-8244-724d2465918d'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, 'Lou a 43 paquets de 10 images. Combien d’images a-t-il ?', 'mcq', '["430","53","4 300","403"]'::jsonb, 0, '43 × 10 = 430.', 8),
    ('b06c58f6-04a8-5cb8-8e7e-c50d7b9dc3fa'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, '12 × 100 = 120', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '12 centaines font 1 200 : on écrit deux zéros.', 9),
    ('cfa08294-2451-52ab-bf9f-077f0ff80bad'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, 'Quel nombre manque ? ? × 10 = 580', 'mcq', '["58","5 800","48","68"]'::jsonb, 0, '58 dizaines font 580. Donc 58 × 10 = 580.', 10),
    ('0868e42a-aaa2-55d4-a675-d33df1bbc23f'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, '37 × 100 = ?', 'mcq', '["3 700","370","307","3 070"]'::jsonb, 0, '37 centaines font 3 700 : deux zéros à droite.', 11),
    ('6a870336-77b5-59ef-9660-aedaaaa12c6c'::uuid, '422ef99e-0b07-5039-8a90-d316990e14df'::uuid, 'Léa a 6 paquets de 100 feuilles et 4 paquets de 10 feuilles. Combien de feuilles ?', 'mcq', '["640","460","604","6 400"]'::jsonb, 0, '600 + 40 = 640.', 12),
    ('b52f1f34-40fb-5a4e-bfba-1cf8aeb9e351'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Quel est le double de 35 ?', 'mcq', '["70","65","75","350"]'::jsonb, 0, '35 + 35 = 70.', 1),
    ('fd0de026-1a9a-53ea-8bea-92bb348cfa7c'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, '6 × 4 = ?', 'mcq', '["24","12","20","28"]'::jsonb, 0, 'Le double de 6 est 12. Le double de 12 est 24.', 2),
    ('e81ff2f2-ced5-5e3b-81b0-4307593d1f06'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Pour × 8, je double trois fois.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '8 = 2 × 2 × 2 : on double trois fois.', 3),
    ('8b51474a-b60e-5211-9121-f9a095b8981c'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Combien y a-t-il de billes ?
% objets bille 4x6', 'mcq', '["24","10","46","28"]'::jsonb, 0, '4 rangées de 6 billes : 4 × 6 = 24.', 4),
    ('963674ff-e6ef-5e8f-93e7-859abce492ad'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, '9 × 4 = ?', 'mcq', '["36","13","94","32"]'::jsonb, 0, 'Le double de 9 est 18. Le double de 18 est 36.', 5),
    ('70dfbfa5-eb80-584f-b04f-941aa595a405'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Quel est le double du double de 7 ?', 'mcq', '["28","14","21","49"]'::jsonb, 0, 'Le double de 7 est 14. Le double de 14 est 28.', 6),
    ('1d65cada-c5b4-5002-8e5d-680c567c2e98'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, '25 × 4 = ?', 'mcq', '["100","80","200","29"]'::jsonb, 0, '25 + 25 = 50. Puis 50 + 50 = 100.', 7),
    ('d67fe05f-f6c8-5bcc-bcb2-b1867ce5c9a2'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, '6 × 8 = ?', 'mcq', '["48","14","54","42"]'::jsonb, 0, 'Le double de 6 est 12, puis 24, puis 48.', 8),
    ('af6deeab-3e6d-5872-9743-4186da87553d'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, '15 × 4 = 45', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '15 × 2 = 30, puis 30 × 2 = 60. Donc 15 × 4 = 60.', 9),
    ('75c28e70-85c6-536b-b123-59f70c36438c'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Lina a 8 boîtes de 12 bonbons. Combien de bonbons a-t-elle ?', 'mcq', '["96","20","86","84"]'::jsonb, 0, '12 → 24 → 48 → 96 : on double trois fois.', 10),
    ('0bd75585-cd97-5988-9ec6-22d03bd743de'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Quel nombre manque ? ? × 4 = 60', 'mcq', '["15","20","14","240"]'::jsonb, 0, '15 × 4 = 60 : 15 → 30 → 60.', 11),
    ('3216cde5-855f-56fe-a45c-f6c7e089c007'::uuid, '3b9d256c-619d-5d52-9a59-24ab562b92a0'::uuid, 'Un camion porte 8 caisses de 25 kg. Quelle masse porte-t-il ?', 'mcq', '["200 kg","100 kg","160 kg","33 kg"]'::jsonb, 0, '25 → 50 → 100 → 200 : on double trois fois.', 12),
    ('219e0f0d-ef8d-5102-aa7f-8386384cc38e'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, '35 + 9 = ?', 'mcq', '["44","45","43","34"]'::jsonb, 0, '35 + 10 = 45, puis 45 − 1 = 44.', 1),
    ('1193cef0-2ef6-5489-bce0-788e9ca003b8'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, '52 − 9 = ?', 'mcq', '["43","42","41","61"]'::jsonb, 0, '52 − 10 = 42, puis 42 + 1 = 43.', 2),
    ('caf09ac7-fcd0-51f8-ab50-0ef459e63fd8'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, '27 + 19 = 46', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '27 + 20 = 47, puis 47 − 1 = 46.', 3),
    ('2a6a0a44-0715-55a7-a069-8c4f861c6147'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, '48 + 8 = ?', 'mcq', '["56","55","58","46"]'::jsonb, 0, '48 + 10 = 58, puis 58 − 2 = 56.', 4),
    ('58823841-b582-53ef-8e83-ed6d26878281'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, 'Quel calcul est juste pour 64 + 9 ?', 'mcq', '["64 + 10 − 1","64 + 10 + 1","64 − 10 + 1","64 + 1 − 10"]'::jsonb, 0, '64 + 10 − 1 = 73.', 5),
    ('e23aec6b-9300-5d1a-8b5c-55e04000e628'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, 'Quelle est la partie manquante ?
% schema 60 : 18 ; ?', 'mcq', '["42","78","52","32"]'::jsonb, 0, '60 − 18 = 60 − 20 + 2 = 42.', 6),
    ('14f9c501-d082-5d17-8042-be73251183b6'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, 'Lou a 73 cartes. Il en donne 19. Combien lui en reste-t-il ?', 'mcq', '["54","53","55","92"]'::jsonb, 0, '73 − 20 = 53, puis 53 + 1 = 54.', 7),
    ('ead0c8de-7329-5087-b7a7-8f7b04fcfa8c'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, 'Quel nombre manque ? 56 + ? = 74', 'mcq', '["18","19","28","17"]'::jsonb, 0, '56 + 20 = 76, puis 76 − 2 = 74. Donc il faut 18.', 8),
    ('fc42570b-0caf-5400-a037-f9bfe102b64d'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, '34 + 18 = 50', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '34 + 20 = 54, puis 54 − 2 = 52.', 9),
    ('4bd1f04f-e3f8-52a9-b592-150cfcea44a6'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, '98 − 19 = ?', 'mcq', '["79","81","78","89"]'::jsonb, 0, '98 − 20 = 78, puis 78 + 1 = 79.', 10),
    ('b86f7277-93c5-5ad2-9805-8d791f10e8fd'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, '75 + 18 = ?', 'mcq', '["93","95","91","97"]'::jsonb, 0, '75 + 20 = 95, puis 95 − 2 = 93.', 11),
    ('dcd8e0ba-2030-55ee-b400-0106a2a362d9'::uuid, '665acc9c-e396-50e7-b404-a49d657f4f9d'::uuid, 'Un bus a 47 passagers. 9 montent, puis 18 descendent. Combien en reste-t-il ?', 'mcq', '["38","56","37","74"]'::jsonb, 0, '47 + 9 = 56, puis 56 − 18 = 56 − 20 + 2 = 38.', 12),
    ('72746e85-e529-5b78-a8ed-643cd751153f'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Combien font 456 + 123 ?', 'mcq', '["579","589","569","333"]'::jsonb, 0, 'Unités : 9. Dizaines : 7. Centaines : 5. Donc 579.', 1),
    ('d5724239-cacb-521d-99f5-46cb0d18e623'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Combien font 478 + 256 ?', 'mcq', '["734","624","634","724"]'::jsonb, 0, '8 + 6 = 14, 7 + 5 + 1 = 13, 4 + 2 + 1 = 7 : 734.', 2),
    ('a72ad1ab-9918-5868-a505-de23fb46efa7'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Dans 300 + 450, on n’a pas besoin de retenue.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '0 + 0, 0 + 5 et 3 + 4 : aucun résultat ne dépasse 9.', 3),
    ('0f4da8e0-bdfb-5417-9717-e132e03d1225'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Combien font 785 − 342 ?', 'mcq', '["443","1 127","433","444"]'::jsonb, 0, '5 − 2 = 3, 8 − 4 = 4, 7 − 3 = 4 : 443.', 4),
    ('360bace8-dac9-5461-b443-d60555285ba4'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Combien d’euros y a-t-il en tout ?
% monnaie 20€ 10€ 5€ 2€ 1€', 'mcq', '["38","28","37","35"]'::jsonb, 0, '20 + 10 + 5 + 2 + 1 = 38 €.', 5),
    ('26c2110f-ea40-51bd-a8c2-bb410a16cf35'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Quel est le chiffre des unités de 235 + 148 ?', 'mcq', '["3","13","1","4"]'::jsonb, 0, '5 + 8 = 13 : on pose 3 et on retient 1.', 6),
    ('2c54b445-1302-55e9-a5bd-3daa759ef61b'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Yanis a 1 250 timbres. Il en reçoit 375. Combien en a-t-il ?', 'mcq', '["1 625","1 525","1 615","1 725"]'::jsonb, 0, '250 + 375 = 625, avec les milliers : 1 625.', 7),
    ('d836ad5f-4099-5469-838d-d4cc41bdec1e'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Combien font 502 − 237 ?', 'mcq', '["265","335","275","365"]'::jsonb, 0, '12 − 7 = 5, 10 − 4 = 6, 5 − 3 = 2 : 265.', 8),
    ('0834f7e7-d9ec-5107-8188-1a334d7bd35b'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Dans 8 + 5 = 13, on pose 1 et on retient 3.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'On pose 3 (les unités) et on retient 1 (la dizaine).', 9),
    ('37f359b5-ed4f-58ce-8e7f-0fbe952d8527'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Zoé a 640 points. Elle en perd 275. Combien lui en reste-t-il ?', 'mcq', '["365","375","465","915"]'::jsonb, 0, '640 − 275 = 365. Vérifie : 365 + 275 = 640.', 10),
    ('f77dcb33-b2d3-5ba0-b541-f18cf3e054c0'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Combien manque-t-il ?
% schema 1000 : 465 ; ?', 'mcq', '["535","1 465","545","635"]'::jsonb, 0, '1 000 − 465 = 535. Vérifie : 465 + 535 = 1 000.', 11),
    ('5eab2048-093e-5ade-8d67-520c9644dff9'::uuid, '4c1f14a0-a93d-5b1b-ab8c-32e465849729'::uuid, 'Une salle de concert a 1 280 places. 947 sont vendues. Combien en reste-t-il ?', 'mcq', '["333","343","1 333","233"]'::jsonb, 0, '1 280 − 947 = 333. Vérifie : 333 + 947 = 1 280.', 12),
    ('9f7ff605-f01e-5848-9738-183cff1417e8'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Combien font 12 × 4 ?', 'mcq', '["48","44","16","8"]'::jsonb, 0, '2 × 4 = 8, puis 1 × 4 = 4 : 48.', 1),
    ('a1d044f0-18ab-5713-8351-532dbf0a338b'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Combien font 23 × 3 ?', 'mcq', '["69","26","66","79"]'::jsonb, 0, '3 × 3 = 9, puis 2 × 3 = 6 : 69.', 2),
    ('8d6a09e0-2b26-5223-80a1-0aa63072f4c4'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Dans 24 × 3, on pose 2 et on retient 1.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '3 × 4 = 12 : on pose 2 et on retient 1.', 3),
    ('5d43ce52-dac5-530f-85ac-ee5b27659cf6'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Combien de gommettes en tout ?
% schema ? : 15 ; 15 ; 15 ; 15', 'mcq', '["60","19","45","30"]'::jsonb, 0, '4 pages de 15 : 4 × 15 = 60.', 4),
    ('94b90dfd-371f-528b-9854-e5e71c629ecb'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Combien font 31 × 5 ?', 'mcq', '["155","150","36","165"]'::jsonb, 0, '1 × 5 = 5, puis 3 × 5 = 15 : 155.', 5),
    ('6635828a-7384-5e98-be9d-88a07cc48b72'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Combien font 14 × 6 ?', 'mcq', '["84","24","64","74"]'::jsonb, 0, '6 × 4 = 24, je pose 4 et retiens 2. 6 × 1 + 2 = 8 : 84.', 6),
    ('fc4880a9-5523-5e61-80f2-7150ff1594c6'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Un carton contient 38 crayons. Awa a 4 cartons. Combien de crayons ?', 'mcq', '["152","122","142","112"]'::jsonb, 0, '4 × 8 = 32, je pose 2 et retiens 3. 4 × 3 + 3 = 15 : 152.', 7),
    ('6d3b6f46-7a6e-51cd-a728-37c5371b6bd8'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Combien font 145 × 3 ?', 'mcq', '["435","425","335","445"]'::jsonb, 0, '5 × 3 = 15, 4 × 3 + 1 = 13, 1 × 3 + 1 = 4 : 435.', 8),
    ('ad82d84b-ba40-5043-bc0b-171587a6c15a'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Dans 7 × 6 = 42, on pose 4 et on retient 2.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'On pose 2 (les unités) et on retient 4 (les dizaines).', 9),
    ('b0d1f9b1-5210-5faa-903f-a779ebab8eea'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Quel nombre manque ? 25 × ? = 100', 'mcq', '["4","5","3","25"]'::jsonb, 0, '25 × 4 = 100 : 25, 50, 75, 100.', 10),
    ('b72b72aa-337c-5cc2-a20a-f1365eb27b8b'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Un car a 48 places. Il y a 5 cars. Combien de places en tout ?', 'mcq', '["240","200","230","280"]'::jsonb, 0, '5 × 8 = 40, je pose 0 et retiens 4. 5 × 4 + 4 = 24 : 240.', 11),
    ('661a2eba-70fb-53ac-9020-ef399a67f36f'::uuid, '318d27d4-8f23-5dd4-a707-001da8946bfc'::uuid, 'Malo achète 3 jeux à 25 € et un livre à 12 €. Combien paie-t-il ?', 'mcq', '["87","75","97","77"]'::jsonb, 0, '3 × 25 = 75. Puis 75 + 12 = 87.', 12),
    ('b397e300-66d2-586a-8bc4-dc51f2340975'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, '12 ÷ 3 = ?', 'mcq', '["4","9","15","36"]'::jsonb, 0, '3 × 4 = 12, donc 12 ÷ 3 = 4.', 1),
    ('20d78fe7-499e-585f-afdc-26a93a1b4467'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Noé partage 15 billes entre 3 amis. Combien en reçoit chacun ?', 'mcq', '["5","12","18","45"]'::jsonb, 0, '3 × 5 = 15, donc 15 ÷ 3 = 5.', 2),
    ('8ce6556e-a3a0-5e9d-8ab4-34cd880a549f'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, '20 ÷ 5 = 4, car 4 × 5 = 20.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Une division se vérifie avec la multiplication.', 3),
    ('2db53753-6071-5484-8506-8c9b07e173c8'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'On fait des groupes de 4. Combien de groupes ?
% objets cookie 12', 'mcq', '["3","8","16","48"]'::jsonb, 0, '4 × 3 = 12 : cela fait 3 groupes.', 4),
    ('5b0beb1d-be20-5656-8b69-4b00c02b2d9c'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Quelle multiplication aide à calculer 18 ÷ 6 ?', 'mcq', '["6 × 3 = 18","6 × 6 = 36","18 × 6 = 108","6 + 3 = 9"]'::jsonb, 0, '6 × 3 = 18, donc 18 ÷ 6 = 3.', 5),
    ('00123288-9240-5e9f-b085-b56481142ba7'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Lou range 16 œufs dans des boîtes de 8. Combien de boîtes ?', 'mcq', '["2","8","24","4"]'::jsonb, 0, '8 × 2 = 16 : il faut 2 boîtes.', 6),
    ('636d4fbd-16dd-5c24-8e54-a9415a006d13'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Sami a 30 cartes. Il fait 5 tas égaux. Combien de cartes par tas ?', 'mcq', '["6","25","35","150"]'::jsonb, 0, '5 × 6 = 30, donc 30 ÷ 5 = 6.', 7),
    ('5158d76a-84c5-534e-9c92-024aa40a779a'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Zoé partage 22 bonbons entre 4 enfants. Combien en reste-t-il ?', 'mcq', '["2","5","6","1"]'::jsonb, 0, '4 × 5 = 20. Chacun en a 5, et 22 − 20 = 2 restent.', 8),
    ('205b0629-89c4-5acb-9e91-fe20e37e7bf4'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, '30 ÷ 6 = 24', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '6 × 5 = 30, donc 30 ÷ 6 = 5. Diviser n’est pas soustraire.', 9),
    ('6528b829-a744-5e2c-99dc-3b645c3697e0'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Quelle est la part de chacun ?
% schema 28 : ? ; ? ; ? ; ?', 'mcq', '["7","24","32","112"]'::jsonb, 0, '4 × 7 = 28, donc 28 ÷ 4 = 7.', 10),
    ('964ef868-e967-5282-ad21-e3b22f09c366'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Un jardinier plante 36 fleurs en rangées de 9. Combien de rangées ?', 'mcq', '["4","27","45","324"]'::jsonb, 0, '9 × 4 = 36, donc 36 ÷ 9 = 4.', 11),
    ('a3e64e99-c8b3-503b-bf8c-44f1422eb4ba'::uuid, 'dc498436-0778-57c5-96bb-2810addc4bc4'::uuid, 'Une classe de 28 élèves fait des équipes de 5. Combien d’équipes complètes ?', 'mcq', '["5","6","4","3"]'::jsonb, 0, '5 × 5 = 25, 5 × 6 = 30 est trop grand. Il reste 3 élèves.', 12),
    ('556053cd-0ecb-5ba4-bb08-be7bf5a90f3a'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Tom a 36 billes et en gagne 25. Combien en a-t-il maintenant ?', 'mcq', '["61","51","11","71"]'::jsonb, 0, '36 + 25 = 61. N’oublie pas la retenue des unités.', 1),
    ('5b7471ab-c2f6-5cc1-8b78-c09dc3de0535'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Lina a 80 autocollants et en donne 30. Combien lui en reste-t-il ?', 'mcq', '["50","110","60","30"]'::jsonb, 0, '80 − 30 = 50 autocollants.', 2),
    ('20cb7849-99f5-5ff2-a0ae-20b58f950126'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Quel est le total ?
% schema ? : 45 ; 28', 'mcq', '["73","63","17","83"]'::jsonb, 0, '45 + 28 = 73 : j’additionne les deux parties.', 3),
    ('a65f05b1-740c-58c5-bf37-4f4331b7842a'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Pour trouver l’écart entre deux nombres, on fait une soustraction.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'On soustrait le petit nombre du grand : c’est la différence.', 4),
    ('4d2eb763-7b2e-5095-9e8c-e4a83edaf41b'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Awa a 52 images et Sami en a 37. Combien Awa en a-t-elle de plus ?', 'mcq', '["15","89","25","19"]'::jsonb, 0, '52 − 37 = 15. Awa a 15 images de plus.', 5),
    ('3c50a278-e9dd-5ae8-af75-0fe0c75d419e'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Quelle est la partie cachée ?
% schema 45 : 28 ; ?', 'mcq', '["17","73","27","23"]'::jsonb, 0, '45 − 28 = 17.', 6),
    ('b7f4f59f-26cd-5eb0-85ce-36beca03352d'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Dans un car, il y a 48 élèves. 19 descendent, puis 6 montent. Combien y en a-t-il ?', 'mcq', '["35","23","73","29"]'::jsonb, 0, '48 − 19 = 29, puis 29 + 6 = 35.', 7),
    ('67c7c16e-36af-534d-8cdc-55754c66418a'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Si j’ajoute 20 à un nombre, puis que j’enlève 20, le nombre change.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '+ 20 puis − 20 : on revient au nombre de départ.', 8),
    ('9978b90b-2cd6-510d-8a86-af26c60f55f0'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Yanis doit lire 120 pages. Il en a lu 75. Combien lui en reste-t-il ?', 'mcq', '["45","55","195","35"]'::jsonb, 0, '120 − 75 = 45 pages.', 9),
    ('57b75c61-fee0-51b4-80f9-7b1e5ef08b71'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Malo a 12 cartes de moins que Lou. Lou en a 34. Combien Malo en a-t-il ?', 'mcq', '["22","46","12","24"]'::jsonb, 0, '« De moins » : 34 − 12 = 22 cartes.', 10),
    ('9326afc5-3d12-5a9c-bc6c-bf7a04baf768'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Le cahier coûte 5 €. Le livre coûte 8 € de plus. Quel est le prix du livre ?', 'mcq', '["13 €","3 €","8 €","14 €"]'::jsonb, 0, '5 + 8 = 13 €. Le livre coûte plus cher que le cahier.', 11),
    ('b9699ec2-c83c-54cc-9828-dafc00914f93'::uuid, '2309e791-d98f-5265-95ac-f21ca3a8346e'::uuid, 'Sami avait 56 billes. Il en a maintenant 81. Combien en a-t-il gagné ?
% schema 81 : 56 ; ?', 'mcq', '["25","137","35","15"]'::jsonb, 0, '81 − 56 = 25 billes gagnées.', 12),
    ('72b9a51e-743f-557c-98d7-52f8a5c3665c'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Il y a 4 sachets de 6 bonbons. Combien de bonbons y a-t-il en tout ?', 'mcq', '["24","10","28","20"]'::jsonb, 0, '4 × 6 = 24 bonbons.', 1),
    ('e7b167a3-4369-56ba-adc2-7f23d24ee232'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Combien de fraises y a-t-il ?
% objets fraise 2x5', 'mcq', '["10","7","25","12"]'::jsonb, 0, '2 rangées de 5 : 2 × 5 = 10 fraises.', 2),
    ('29da8b68-181c-5c35-b793-937bf92dbbbe'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Léo partage 12 bonbons entre 4 amis. Combien chacun en reçoit-il ?', 'mcq', '["3","8","16","4"]'::jsonb, 0, '4 × 3 = 12, donc chacun en reçoit 3.', 3),
    ('829b3783-c01d-5e1e-9821-231d4edad021'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Partager 20 en 5 parts égales donne 4 dans chaque part.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '5 × 4 = 20 : chaque part contient 4.', 4),
    ('9381fd7b-32c5-5814-af70-a11bfc6cd99f'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Awa range 18 œufs dans des boîtes de 6. Combien de boîtes remplit-elle ?', 'mcq', '["3","12","24","108"]'::jsonb, 0, '3 × 6 = 18 : il lui faut 3 boîtes.', 5),
    ('d457bf47-f229-5414-8543-118cd42aebec'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Quatre amis se partagent 20 billes. Combien chacun en reçoit-il ?
% schema 20 : ? ; ? ; ? ; ?', 'mcq', '["5","16","24","4"]'::jsonb, 0, '4 × 5 = 20, donc chacun reçoit 5 billes.', 6),
    ('40cda6af-36c4-543d-9934-d472a826779c'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Un cinéma a 7 rangées de 8 fauteuils. Combien y a-t-il de fauteuils ?', 'mcq', '["56","15","54","48"]'::jsonb, 0, '7 × 8 = 56 fauteuils.', 7),
    ('2686cb3a-de5a-541a-8292-9995b1434e0a'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Si 5 × 6 = 30, alors 30 partagé en 5 parts donne 5 dans chaque part.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Comme 5 × 6 = 30, chaque part contient 6, pas 5.', 8),
    ('99fda1c9-42f6-5bcc-a5c2-fa96089c9eeb'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Un cahier coûte 3 €. Sami en achète 4. Combien paie-t-il ?', 'mcq', '["12 €","7 €","15 €","9 €"]'::jsonb, 0, '4 × 3 = 12 €.', 9),
    ('4773694c-9fdc-50e9-97ab-754c97d86346'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Zoé a 28 stickers. Elle remplit des pages de 4 stickers. Combien de pages ?', 'mcq', '["7","24","32","6"]'::jsonb, 0, '7 × 4 = 28 : elle remplit 7 pages.', 10),
    ('95a11782-7e5e-5986-bb19-e412b53167fd'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Tom a 3 sacs de 8 billes. Il en perd 5. Combien lui en reste-t-il ?', 'mcq', '["19","29","24","6"]'::jsonb, 0, '3 × 8 = 24, puis 24 − 5 = 19 billes.', 11),
    ('7ebe966a-1e26-51bf-a473-91700083f482'::uuid, 'b4579fe5-1a74-53ad-bbef-d06a8c548c3f'::uuid, 'Cinq amis paient un cadeau de 45 € en parts égales. Quelle est la part de chacun ?
% schema 45 : ? ; ? ; ? ; ? ; ?', 'mcq', '["9 €","40 €","50 €","8 €"]'::jsonb, 0, '5 × 9 = 45, donc chacun paie 9 €.', 12),
    ('cc82a14f-e0b5-54d6-a038-d9bf3f7c6c3a'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Lina achète un cahier à 3 € et un stylo à 2 €. Combien dépense-t-elle ?', 'mcq', '["5 €","1 €","6 €","4 €"]'::jsonb, 0, '3 + 2 = 5 €.', 1),
    ('00b810a9-66f7-541b-80e0-bdf5f77f2105'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Combien coûtent les deux achats ensemble ?
% schema ? : 12 ; 25', 'mcq', '["37 €","13 €","47 €","27 €"]'::jsonb, 0, '12 + 25 = 37 €.', 2),
    ('5b7c129d-f53e-594e-9ce3-73cb13d8a31a'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Sami lit 18 pages le matin et 15 le soir. Combien de pages lit-il en tout ?', 'mcq', '["33","3","23","43"]'::jsonb, 0, '18 + 15 = 33 pages.', 3),
    ('079c108a-998b-5bb7-abe6-0e14dd82f275'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Deux gâteaux à 3 € chacun coûtent 6 € en tout.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '3 + 3 = 6, ou encore 2 × 3 = 6.', 4),
    ('5f22cbcc-58cc-5c25-b007-412cb754ad10'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Zoé a 20 € et achète un livre à 9 €. Combien lui reste-t-il ?', 'mcq', '["11 €","29 €","21 €","12 €"]'::jsonb, 0, '20 − 9 = 11 €.', 5),
    ('927a0fd0-1408-5f69-bda3-4c41f3e3e1da'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Un car de 50 places accueille 37 enfants. Combien de places restent libres ?
% schema 50 : 37 ; ?', 'mcq', '["13","87","23","17"]'::jsonb, 0, '50 − 37 = 13 places libres.', 6),
    ('64e96509-62ae-561f-b920-5d9946997b72'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Tom a 10 billes. Il en gagne 4, puis en perd 3. Combien en a-t-il ?', 'mcq', '["11","17","7","9"]'::jsonb, 0, '10 + 4 = 14, puis 14 − 3 = 11 billes.', 7),
    ('35cdb771-797f-57f4-8bea-cd52def14491'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Dans un problème en deux étapes, le premier calcul donne toujours la réponse finale.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Souvent, il faut encore un deuxième calcul pour répondre.', 8),
    ('4d6d07c6-b5f3-5316-9cac-801ca42a73e5'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Un livre coûte 8 €. Un jeu coûte 5 € de plus. Combien coûtent les deux ?', 'mcq', '["21 €","13 €","18 €","26 €"]'::jsonb, 0, 'Jeu : 8 + 5 = 13 €. Les deux : 8 + 13 = 21 €.', 9),
    ('07e9e297-98bd-5662-9864-837d57127ab2'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Lou a 3 boîtes de 6 crayons. Elle en donne 7. Combien lui en reste-t-il ?', 'mcq', '["11","25","18","9"]'::jsonb, 0, '3 × 6 = 18, puis 18 − 7 = 11 crayons.', 10),
    ('642cdeae-dd63-5415-91a3-3ef8bac2cb8f'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Malo a 45 €. Il achète 2 jeux à 12 € chacun. Combien lui reste-t-il ?', 'mcq', '["21 €","33 €","24 €","69 €"]'::jsonb, 0, '2 × 12 = 24, puis 45 − 24 = 21 €.', 11),
    ('d2b20023-4c9d-5655-9ee4-e41fb302cd52'::uuid, '747039ab-e9ba-5fa5-bcb1-2203db8ffee8'::uuid, 'Awa avait 30 cartes. Elle en donne 8 à Tom et 6 à Jade. Combien lui en reste-t-il ?
% schema 30 : 8 ; 6 ; ?', 'mcq', '["16","22","24","44"]'::jsonb, 0, '8 + 6 = 14, puis 30 − 14 = 16 cartes.', 12),
    ('46cd503a-87c4-542c-853c-6e19d7084fac'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Combien de centimètres y a-t-il dans 1 mètre ?', 'mcq', '["100","10","1 000","1"]'::jsonb, 0, '1 mètre = 100 centimètres.', 1),
    ('c6aa4126-4420-5e8d-8d09-ce55a39dbdd4'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Combien mesure ce trait ?
% regle 6', 'mcq', '["6 cm","5 cm","7 cm","60 cm"]'::jsonb, 0, 'Le trait va de 0 à 6 : il mesure 6 cm.', 2),
    ('b6d3d618-8367-5892-8969-3a14acfbd71d'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, '1 kilomètre, c’est 1 000 mètres.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Kilo veut dire mille : 1 km = 1 000 m.', 3),
    ('201524ed-3122-5829-947a-24f056c03e43'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Quel est le périmètre de ce carré ?
% forme carré : 4 cm', 'mcq', '["16 cm","8 cm","4 cm","12 cm"]'::jsonb, 0, 'Un carré a 4 côtés égaux : 4 × 4 = 16 cm.', 4),
    ('403c1598-fedb-5716-b299-4460e163912c'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Combien de centimètres font 2 mètres ?', 'mcq', '["200 cm","20 cm","2 000 cm","102 cm"]'::jsonb, 0, '2 × 100 = 200 cm.', 5),
    ('8dfaf672-b017-525e-b35d-6007bf590a03'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Combien de mètres font 3 kilomètres ?', 'mcq', '["3 000 m","300 m","30 m","3 100 m"]'::jsonb, 0, '3 × 1 000 = 3 000 m.', 6),
    ('6e448239-46df-5b05-8803-05e896978052'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Un jardin rectangulaire mesure 9 m sur 5 m. Quel est son périmètre ?', 'mcq', '["28 m","14 m","45 m","19 m"]'::jsonb, 0, '9 + 5 + 9 + 5 = 28 m.', 7),
    ('14c475f3-bac8-58d6-9cfb-935389e85281'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Pour le périmètre d’un rectangle, on additionne seulement sa longueur et sa largeur.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Il faut les quatre côtés : 2 longueurs et 2 largeurs.', 8),
    ('d6332c5b-bd14-59bb-9ea2-e1c3f5d0a3bb'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Quel est le périmètre de ce triangle ?
% forme triangle : 5 cm, 6 cm, 4 cm', 'mcq', '["15 cm","11 cm","30 cm","14 cm"]'::jsonb, 0, '5 + 6 + 4 = 15 cm.', 9),
    ('b12c9583-8207-5690-8459-a254c2d55849'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Une corde de 1 m est coupée en 2 morceaux égaux. Combien mesure un morceau ?', 'mcq', '["50 cm","5 cm","20 cm","2 cm"]'::jsonb, 0, '1 m = 100 cm, puis 100 ÷ 2 = 50 cm.', 10),
    ('214242b3-ff8c-5ddc-9383-e9aaa23e1dfc'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Lou marche 2 km le matin et 500 m l’après-midi. Combien de mètres en tout ?', 'mcq', '["2 500 m","2 050 m","502 m","250 m"]'::jsonb, 0, '2 km = 2 000 m, puis 2 000 + 500 = 2 500 m.', 11),
    ('74b2ae27-3377-51bd-ab11-adfbd06a59d6'::uuid, 'feb1af23-5d43-50bd-b687-05760e883b93'::uuid, 'Combien mesure ce trait ?
% regle 3 9', 'mcq', '["6 cm","9 cm","3 cm","12 cm"]'::jsonb, 0, 'Le trait va de 3 à 9 : 9 − 3 = 6 cm.', 12),
    ('ab967861-aefe-5666-bf79-bd06b3562802'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Combien de grammes y a-t-il dans 1 kg ?', 'mcq', '["1 000 g","100 g","10 g","10 000 g"]'::jsonb, 0, '1 kilogramme = 1 000 grammes.', 1),
    ('50556098-d08e-5e17-b946-61c1b42bd79c'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Quelle masse manque pour équilibrer la balance ?
% balance 1 kg : 500 g ; ?', 'mcq', '["500 g","1 kg","250 g","1 500 g"]'::jsonb, 0, '1 kg = 1 000 g. Il manque 1 000 − 500 = 500 g.', 2),
    ('f11e446b-6950-5719-b161-a57442ed1100'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Un demi-kilo pèse 500 g.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'La moitié de 1 000 g, c’est 500 g.', 3),
    ('4cdd0a82-58f0-54e3-8ed4-45f33d4596be'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Combien de grammes font 3 kg ?', 'mcq', '["3 000 g","300 g","30 g","3 100 g"]'::jsonb, 0, '3 × 1 000 = 3 000 g.', 4),
    ('532c2ded-ee98-5c9e-b836-7345e6dd7d30'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Que dit la balance ?
% balance poire > fraise', 'mcq', '["La poire est plus lourde","La fraise est plus lourde","Elles pèsent pareil","La poire est plus petite"]'::jsonb, 0, 'Le plateau de la poire descend : elle est plus lourde.', 5),
    ('ffb65b04-25e6-5007-9472-182306f2d75f'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Un paquet de pâtes pèse 200 g. Combien pèsent 3 paquets ?', 'mcq', '["600 g","203 g","500 g","60 g"]'::jsonb, 0, '3 × 200 = 600 g.', 6),
    ('73367797-c975-58cc-ad1c-6916b0c8e1e3'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Combien de grammes font 2 kg 50 g ?', 'mcq', '["2 050 g","250 g","2 500 g","2 005 g"]'::jsonb, 0, '2 kg = 2 000 g, puis 2 000 + 50 = 2 050 g.', 7),
    ('f18b70ba-9820-5c89-a84e-2406d5401fde'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, '3 kg 50 g, c’est la même masse que 350 g.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '3 kg = 3 000 g, donc 3 kg 50 g = 3 050 g.', 8),
    ('6cd30e50-3de4-55b6-a4ca-029a3bde9f00'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Un paquet de sucre pèse 250 g. Combien pèsent 4 paquets ?', 'mcq', '["1 kg","254 g","2 kg","100 g"]'::jsonb, 0, '4 × 250 g = 1 000 g, soit 1 kg.', 9),
    ('ba63b82d-493f-5ae2-8316-2de9bcf25a46'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Un sac de riz pèse 3 kg. Léo en utilise 700 g. Combien de grammes reste-t-il ?', 'mcq', '["2 300 g","2 700 g","3 700 g","2 400 g"]'::jsonb, 0, '3 kg = 3 000 g, puis 3 000 − 700 = 2 300 g.', 10),
    ('a2bc96f7-b7d0-53ee-8b55-317384bcd294'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Le sac est en équilibre avec les deux masses. Combien pèse-t-il ?
% balance sac : 1 kg ; 500 g', 'mcq', '["1 500 g","1 050 g","1 000 g","500 g"]'::jsonb, 0, '1 kg = 1 000 g, puis 1 000 + 500 = 1 500 g.', 11),
    ('1701adfa-f9ed-5735-b980-1e9119ea843f'::uuid, '90fe9eb7-7126-5d33-8ebe-d5b49e1cf83f'::uuid, 'Inès achète 2 kg de pommes à 3 € le kilo. Combien paie-t-elle ?', 'mcq', '["6 €","5 €","8 €","3 €"]'::jsonb, 0, '2 × 3 = 6 €.', 12),
    ('dfa5fe7d-8f36-5bdf-96e5-b1cde79931c4'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Combien de centilitres y a-t-il dans 1 litre ?', 'mcq', '["100 cL","10 cL","1 000 cL","50 cL"]'::jsonb, 0, '1 L = 100 cL.', 1),
    ('5ca969a4-4ebb-5e55-afe9-07740a4ed5a6'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Ce verre contient 1 L quand il est plein. Combien de cL y a-t-il dedans ?
% verre 1/2 : 1 L', 'mcq', '["50 cL","25 cL","5 cL","500 cL"]'::jsonb, 0, 'La moitié de 100 cL, c’est 50 cL.', 2),
    ('51646101-56d1-5083-952d-48ac8155025d'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, '1 litre, c’est 10 décilitres.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '1 L = 10 dL.', 3),
    ('4596ba53-b8f6-56de-982a-b17aba243d57'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Combien de décilitres font 2 litres ?', 'mcq', '["20 dL","2 dL","200 dL","12 dL"]'::jsonb, 0, '2 × 10 = 20 dL.', 4),
    ('60bcd405-b454-545a-a139-e14e3aa5c7c9'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Ce verre contient 1 L quand il est plein. Combien de cL contient-il ici ?
% verre 3/4 : 1 L', 'mcq', '["75 cL","25 cL","34 cL","750 cL"]'::jsonb, 0, 'Un quart de 100 cL fait 25 cL, donc trois quarts font 75 cL.', 5),
    ('8d3af963-a5b7-5ca0-9761-b9ecd817c292'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Combien de bouteilles de 50 cL faut-il pour faire 1 L ?', 'mcq', '["2","5","4","50"]'::jsonb, 0, '50 + 50 = 100 cL, soit 1 L : il faut 2 bouteilles.', 6),
    ('42e14e39-e710-52b1-ae74-f0b72ab69249'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Un seau de 10 L est rempli avec des bouteilles de 2 L. Combien de bouteilles ?', 'mcq', '["5","8","12","20"]'::jsonb, 0, '5 × 2 = 10 : il faut 5 bouteilles.', 7),
    ('53b1cb65-0621-5e32-add4-ba8252b5a68f'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Une bouteille de 50 cL contient plus d’un litre.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '1 L = 100 cL : 50 cL n’est que la moitié.', 8),
    ('7cfd3aed-b7e7-59fe-9bc6-6fa3c513bf1b'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Une recette demande 25 cL de lait et 50 cL de crème. Combien de cL en tout ?', 'mcq', '["75 cL","65 cL","25 cL","750 cL"]'::jsonb, 0, '25 + 50 = 75 cL.', 9),
    ('bd30cb2d-5756-524b-a81f-f95eee5ed1f5'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Un pichet contient 1 L. Tom en boit 25 cL. Combien de cL reste-t-il ?', 'mcq', '["75 cL","125 cL","65 cL","25 cL"]'::jsonb, 0, '1 L = 100 cL, puis 100 − 25 = 75 cL.', 10),
    ('532009e3-4b4c-5d4f-8ec2-6c454978778b'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Ce verre est rempli. Combien de cL faut-il ajouter pour atteindre 1 L ?
% verre 1/4 : 1 L', 'mcq', '["75 cL","25 cL","50 cL","100 cL"]'::jsonb, 0, 'Le verre contient 25 cL : 100 − 25 = 75 cL à ajouter.', 11),
    ('d60c2bfd-3681-546b-85c8-f852c69f0dfe'::uuid, 'f4f7b46b-330a-5082-b9e6-037d78b0a757'::uuid, 'Une bouteille de 1 L remplit des verres de 25 cL. Combien de verres ?', 'mcq', '["4","2","25","40"]'::jsonb, 0, '1 L = 100 cL, et 4 × 25 = 100 : 4 verres.', 12),
    ('5357163f-324e-52f6-bd66-fecb43bf71d1'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Combien de centimes y a-t-il dans 1 euro ?', 'mcq', '["100","10","1 000","50"]'::jsonb, 0, '1 € = 100 centimes.', 1),
    ('620f5be0-e8fe-5206-beae-bd82f1d8a05d'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Quelle somme représentent ces pièces ?
% monnaie 2€ 1€ 50c', 'mcq', '["3 € 50","2 € 50","3 € 05","4 € 50"]'::jsonb, 0, '2 + 1 = 3 €, puis 3 € et 50 c font 3 € 50.', 2),
    ('1c701b43-19bd-5c52-92e6-7efcb026e7cd'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Deux pièces de 50 c font 1 €.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '50 c + 50 c = 100 c = 1 €.', 3),
    ('5b48617f-0572-5049-baa9-ef8fa2dd2a46'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Sami a 2 pièces de 2 € et 1 pièce de 1 €. Combien d’euros a-t-il ?', 'mcq', '["5 €","4 €","6 €","3 €"]'::jsonb, 0, '2 + 2 + 1 = 5 €.', 4),
    ('13e35dd5-59f1-50dd-a840-4457813cd612'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Un pain coûte 1 € 20. Léa donne 2 €. Combien le boulanger rend-il ?', 'mcq', '["80 c","20 c","8 c","1 € 20"]'::jsonb, 0, 'De 1 € 20 à 2 €, il faut 80 c.', 5),
    ('a27ba064-7016-5f54-aa5f-5ce85e653566'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Combien d’argent y a-t-il en tout ?
% monnaie 5€ 2€ 2€ 1€', 'mcq', '["10 €","9 €","8 €","11 €"]'::jsonb, 0, '5 + 2 + 2 + 1 = 10 €.', 6),
    ('cd6e7eec-0b54-503e-b616-3bc1a46df038'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Tom a 10 €. Il achète un livre à 6 € 50. Combien lui reste-t-il ?', 'mcq', '["3 € 50","4 € 50","3 € 05","4 €"]'::jsonb, 0, 'De 6 € 50 à 10 €, il y a 3 € 50.', 7),
    ('e072e503-b33a-5b51-bd92-317c6454de43'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Avec trois pièces de 2 €, on a 5 €.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '3 × 2 = 6 : trois pièces de 2 € font 6 €.', 8),
    ('20be571a-e0c0-591a-927a-9ed0256ccba3'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Deux glaces coûtent 1 € 50 chacune. Combien paie-t-on en tout ?', 'mcq', '["3 €","2 € 50","3 € 50","2 €"]'::jsonb, 0, '1 € + 1 € = 2 €, et 50 c + 50 c = 1 € : 3 € en tout.', 9),
    ('63a3a748-316e-5539-befa-b54f6b109f1d'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Quelle somme manque à 75 c pour faire 1 € ?', 'mcq', '["25 c","35 c","75 c","15 c"]'::jsonb, 0, '1 € = 100 c, puis 100 − 75 = 25 c.', 10),
    ('8ea9f9e4-548c-5d9a-babe-c5d0d114f366'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Inès doit payer 7 € avec un billet de 5 € et des pièces de 2 €. Combien de pièces ?', 'mcq', '["1","2","3","5"]'::jsonb, 0, 'Il manque 7 − 5 = 2 € : une seule pièce de 2 €.', 11),
    ('8fd14f7e-f3b3-5db6-8ebe-b4a9aacfb6f0'::uuid, '8903bcee-d7b6-5069-88d1-23f812c4e8ed'::uuid, 'Un livre coûte 15 €. Awa a ces pièces et ce billet. Combien lui manque-t-il ?
% monnaie 10€ 2€ 1€', 'mcq', '["2 €","13 €","3 €","5 €"]'::jsonb, 0, '10 + 2 + 1 = 13 €, puis 15 − 13 = 2 € manquants.', 12),
    ('cda845e9-df1f-59ee-a260-00ed0522b35d'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Combien de minutes y a-t-il dans une heure ?', 'mcq', '["60","100","30","24"]'::jsonb, 0, 'Une heure = 60 minutes.', 1),
    ('14c24cd2-6f7a-58a7-9d77-e00a7df4d930'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Quelle heure est-il ?
% horloge 3:30', 'mcq', '["3 h 30","6 h 15","3 h 06","4 h 30"]'::jsonb, 0, 'La petite aiguille est après le 3, la grande est sur le 6 : 3 h 30.', 2),
    ('33195c70-c96b-57fe-8196-19f367ce6dde'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Un quart d’heure dure 15 minutes.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, '4 fois 15 minutes font 60 minutes, soit 1 heure.', 3),
    ('7f993488-a467-59ca-b171-7e8da6ab6fa3'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Combien de minutes dure une demi-heure ?', 'mcq', '["30","15","20","60"]'::jsonb, 0, 'La moitié de 60 minutes, c’est 30 minutes.', 4),
    ('17723d9c-7d6f-51cc-8150-b59292fb8060'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Quelle heure indique cette horloge ?
% horloge 6:45', 'mcq', '["6 h 45","9 h 30","6 h 09","7 h 45"]'::jsonb, 0, 'La grande aiguille est sur le 9 : 45 minutes après 6 h.', 5),
    ('84c204f0-685a-5fc4-9b3d-3598dec4d454'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Un film commence à 14 h et dure 2 h. À quelle heure finit-il ?', 'mcq', '["16 h","12 h","14 h 02","15 h"]'::jsonb, 0, '14 h + 2 h = 16 h.', 6),
    ('c53e0fcb-5f42-52e7-bea0-0f193ef923e8'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Un film commence à 14 h 30 et dure 1 h 30. À quelle heure finit-il ?', 'mcq', '["16 h","15 h 30","16 h 30","15 h"]'::jsonb, 0, '14 h 30 + 1 h = 15 h 30, puis + 30 min = 16 h.', 7),
    ('2801d033-0e1c-55d5-ab1a-d55922c1b226'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, '1 h 30, c’est la même durée que 130 minutes.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, '1 h = 60 min, donc 1 h 30 = 60 + 30 = 90 minutes.', 8),
    ('74f9feb1-cc8d-564c-8f41-11fb3d60c203'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Un match commence à l’horloge A et finit à l’horloge B. Combien dure-t-il ?
% horloge 4:15 ; 5:45', 'mcq', '["1 h 30","1 h 15","1 h 45","2 h 30"]'::jsonb, 0, 'De 4 h 15 à 5 h 15, il y a 1 h. Puis 30 min : 1 h 30.', 9),
    ('6e0aa111-08dd-5c16-883b-b5bd9c05192a'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Un train part à 8 h 45 et arrive à 9 h 30. Combien dure le trajet ?', 'mcq', '["45 min","1 h 45","75 min","15 min"]'::jsonb, 0, 'De 8 h 45 à 9 h : 15 min. Puis 30 min : 45 min.', 10),
    ('fcaf66d7-aced-57f9-9b45-89ace53f2629'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'Une chanson dure 3 minutes. Combien de secondes cela fait-il ?', 'mcq', '["180 s","300 s","63 s","90 s"]'::jsonb, 0, '1 minute = 60 secondes, donc 3 × 60 = 180 s.', 11),
    ('a212ba70-9946-5403-b130-c6c01d41fcbb'::uuid, '6b8e9504-f796-56f2-bb90-18c669da80dd'::uuid, 'La classe commence à l’heure indiquée et dure 1 h. À quelle heure finit-elle ?
% horloge 9:30', 'mcq', '["10 h 30","11 h 30","10 h","9 h 30"]'::jsonb, 0, '9 h 30 + 1 h = 10 h 30.', 12),
    ('b6ac0b4d-f075-5ea3-a322-1fa0d3ef75eb'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Comment s’appelle cette figure ?
% forme losange nu', 'mcq', '["Un losange","Un carré","Un rectangle","Un triangle"]'::jsonb, 0, 'Ses 4 côtés sont égaux, mais ses angles ne sont pas droits : c’est un losange.', 1),
    ('21f56286-3ea7-5bf2-9d38-94f8be02843f'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Comment s’appelle cette figure ?
% forme rectangle nu', 'mcq', '["Un rectangle","Un carré","Un losange","Un triangle"]'::jsonb, 0, 'Elle a 4 angles droits, deux côtés longs et deux côtés courts.', 2),
    ('14d860b1-533f-592d-9d17-b434ebd164c5'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Un triangle rectangle a un angle droit.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Il a un coin comme celui de l’équerre.', 3),
    ('6239b5d8-ac07-5ec3-ba07-08c97ed5feea'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Combien de sommets a un carré ?', 'mcq', '["4","3","5","8"]'::jsonb, 0, 'Un carré a 4 coins : il a 4 sommets.', 4),
    ('f8283af7-2ce7-5989-949d-8b1358701558'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Quelles figures ont 4 côtés égaux ?
% forme losange ; rectangle ; carré', 'mcq', '["A et C","A et B","B et C","C seulement"]'::jsonb, 0, 'Le losange (A) et le carré (C) ont 4 côtés égaux.', 5),
    ('09cc73e2-56a5-58a0-a6a5-5bba653a8c29'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Combien d’angles droits a un rectangle ?', 'mcq', '["4","2","1","3"]'::jsonb, 0, 'Un rectangle a un angle droit à chacun de ses 4 coins.', 6),
    ('efcdf825-ad30-5505-be11-fcb055eab1e2'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Une figure a 4 angles droits, deux grands côtés et deux petits côtés. C’est…', 'mcq', '["un rectangle","un carré","un losange","un triangle"]'::jsonb, 0, 'Un carré a 4 côtés égaux, donc ce n’est pas lui : c’est un rectangle.', 7),
    ('4e5f77ce-0e20-5a86-8a3a-09fd231b9653'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Un carré a deux côtés longs et deux côtés courts.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Un carré a 4 côtés égaux : tous ont la même longueur.', 8),
    ('8615f369-ecdf-576b-905a-d1cfab7707d6'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Quelles figures ont 4 angles droits ?
% forme carré nu ; rectangle nu ; triangle nu', 'mcq', '["A et B","A seulement","B seulement","A, B et C"]'::jsonb, 0, 'Le carré (A) et le rectangle (B) ont 4 angles droits. Le triangle n’en a pas.', 9),
    ('257d4b82-e67d-5b51-8c49-40ad36488dd0'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Combien de côtés ont ensemble un triangle et un carré ?', 'mcq', '["7","12","8","6"]'::jsonb, 0, '3 côtés + 4 côtés = 7 côtés.', 10),
    ('fc35f182-14c1-5a36-a1bf-e93c969e3b4e'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Un polygone a 5 sommets. Combien a-t-il de côtés ?', 'mcq', '["5","4","6","10"]'::jsonb, 0, 'Un polygone a autant de côtés que de sommets : 5.', 11),
    ('e5ad7afc-2153-5a17-a531-ce620a764d4f'::uuid, '9a8fcf0c-2d62-55ca-9087-8d877be68100'::uuid, 'Quel instrument sert à vérifier qu’un angle est droit ?', 'mcq', '["L’équerre","La règle","Le compas","Le crayon"]'::jsonb, 0, 'Le coin de l’équerre est un angle droit : il se pose dans l’angle.', 12),
    ('df4b7942-c31b-597b-9bc5-519ebea955be'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Comment s’appelle la ligne de pli d’une figure symétrique ?', 'mcq', '["Un axe","Un côté","Un coin","Un angle"]'::jsonb, 0, 'Le pli est un axe de symétrie.', 1),
    ('3ac191c4-c88d-5157-a23b-554661dc7edb'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Le trait en pointillés est un axe de symétrie de cette figure.
% grille 8x5 : b2-c4 f2-g4 | v', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Les cases de gauche se retrouvent à l’identique à droite.', 2),
    ('8baa9116-2c1d-5d05-a1ae-ed3816308b68'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Un papillon est symétrique. Son aile gauche mesure 4 cm de large. Et l’aile droite ?', 'mcq', '["4 cm","8 cm","2 cm","6 cm"]'::jsonb, 0, 'Les deux ailes sont symétriques : elles ont la même largeur.', 3),
    ('49cae86b-831b-5805-a76e-131906b9e275'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'On complète la figure par symétrie. Combien de cases seront coloriées ?
% grille 6x3 : a1-b3 | v', 'mcq', '["12","6","18","9"]'::jsonb, 0, 'Il y a 6 cases à gauche : 6 + 6 = 12 cases.', 4),
    ('8d758133-ea65-5799-857f-560097440049'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Les deux moitiés d’une figure pliée sur son axe se superposent.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'C’est la définition de l’axe de symétrie.', 5),
    ('c7b11a88-4905-5d88-b8ee-ece758e28c6f'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Un point est à 2 carreaux de l’axe. Son symétrique est à ___ carreaux de l’axe.', 'mcq', '["2","4","1","3"]'::jsonb, 0, 'Le symétrique est à la même distance de l’axe : 2 carreaux.', 6),
    ('aced54cb-429b-59ef-b129-8df9858fd7de'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Le point A est à 3 carreaux de l’axe. Où est son symétrique ?', 'mcq', '["Autre côté, à 3 carreaux","Même côté, à 3 carreaux","Autre côté, à 6 carreaux","Autre côté, à 1 carreau"]'::jsonb, 0, 'Il est de l’autre côté de l’axe, à la même distance : 3 carreaux.', 7),
    ('fdb44082-134a-58c5-95e9-605c740d71bf'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Le symétrique d’un point se trouve du même côté de l’axe.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Il se trouve de l’autre côté de l’axe.', 8),
    ('ddaf3fee-068c-51c1-a9ac-e57669b1624a'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Combien de cases seront coloriées une fois la figure complétée ?
% grille 6x4 : b1-b3 c3 | v', 'mcq', '["8","4","6","12"]'::jsonb, 0, 'Il y a 4 cases à gauche : 4 + 4 = 8 cases.', 9),
    ('6823791b-1a17-5232-8826-dc04814c2985'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Laquelle de ces figures n’a pas d’axe de symétrie ?
% forme carré nu ; triangle rectangle nu ; rectangle nu', 'mcq', '["B","A","C","A et C"]'::jsonb, 0, 'Le carré (A) et le rectangle (C) se plient en deux. Le triangle (B) non.', 10),
    ('cbb5dd8f-61e7-52cc-bfdc-c2b12cf57167'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'Un cœur est symétrique. Sa moitié gauche a 5 carreaux coloriés. Combien en tout ?', 'mcq', '["10","5","15","25"]'::jsonb, 0, 'La moitié droite est pareille : 5 + 5 = 10 carreaux.', 11),
    ('fabafb3d-bf73-594e-8684-5ba4d15dd589'::uuid, 'd43125ab-5b81-56d8-9886-02863304d2f3'::uuid, 'La case C2 est coloriée. L’axe est entre D et E. Quelle est la case symétrique ?', 'mcq', '["F2","E2","F3","C2"]'::jsonb, 0, 'À gauche, D touche l’axe, puis C. À droite, E touche l’axe, puis F.', 12),
    ('d91bc3e7-4d1e-5242-b2c2-43f0296945c1'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Combien de faces a un cube ?', 'mcq', '["6","4","8","12"]'::jsonb, 0, 'Un cube a 6 faces carrées, comme un dé.', 1),
    ('38482980-dd4f-5275-bea6-0fb0f40c02d6'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Comment s’appelle ce solide ?
% solide cube', 'mcq', '["Un cube","Un pavé","Une boule","Un cylindre"]'::jsonb, 0, 'Toutes ses faces sont des carrés : c’est un cube.', 2),
    ('082deb70-6ea8-548b-b319-9ca43f20ad66'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Une boule n’a aucune face plate.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'La boule est ronde de tous les côtés.', 3),
    ('4e4fd422-3492-573b-8d9d-487cc9a20707'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Combien de sommets a un cube ?', 'mcq', '["8","6","12","4"]'::jsonb, 0, 'Un cube a 8 sommets : 4 en haut et 4 en bas.', 4),
    ('a92d6961-98fa-504a-9c62-52503ca54758'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Quel solide est la boule ?
% solide cylindre ; cône ; boule', 'mcq', '["C","A","B","A et B"]'::jsonb, 0, 'La boule est le solide C : elle est ronde de tous les côtés.', 5),
    ('b837e2a8-21ff-5738-b00d-3b14ab9c8943'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Une boîte de chaussures a la forme d’un…', 'mcq', '["pavé","cube","cône","cylindre"]'::jsonb, 0, 'Ses faces sont des rectangles : c’est un pavé.', 6),
    ('43ab6b4b-4523-5a11-bc2c-af2d80a3a7f8'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Quel solide a une face ronde et une pointe ?', 'mcq', '["Le cône","Le cube","Le pavé","Le cylindre"]'::jsonb, 0, 'Le cône a une base ronde et une pointe, comme un cornet de glace.', 7),
    ('beb1c7c6-bd99-5ac5-a5ef-ebea88393a59'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Un pavé a 8 faces.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Un pavé a 6 faces et 8 sommets : ne les confonds pas.', 8),
    ('9136fd93-7793-5a76-81f5-256580711841'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Combien d’arêtes a un cube ?', 'mcq', '["12","6","8","24"]'::jsonb, 0, 'Un cube a 12 arêtes : 4 en haut, 4 en bas et 4 qui les relient.', 9),
    ('ad39f23b-e3f2-51fc-944f-9be9e10070a8'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Quel solide peut rouler et se poser sur une face plate ?', 'mcq', '["Le cylindre","Le cube","Le pavé","La boule"]'::jsonb, 0, 'Le cylindre a des faces plates et il roule sur son côté.', 10),
    ('a9c63769-9137-57eb-b860-2b950b5701e8'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Zoé a 2 cubes. Combien de faces ont-ils en tout ?', 'mcq', '["12","6","8","16"]'::jsonb, 0, '2 × 6 = 12 faces.', 11),
    ('0c61f103-a3c4-5a75-a68b-a67b45f67b0c'::uuid, '0ec2f549-5cfb-5003-9769-43c441a23d83'::uuid, 'Quel solide roule dans toutes les directions ?
% solide cylindre ; boule ; cube', 'mcq', '["B","A","C","A et C"]'::jsonb, 0, 'Seule la boule B roule dans tous les sens. Le cylindre roule dans un seul sens.', 12),
    ('37a5a6bd-216a-59c4-9624-460fb47db947'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Dans quelle case est le carré colorié ?
% grille 5x4 repère : c2', 'mcq', '["C2","C3","B2","D2"]'::jsonb, 0, 'Colonne C, ligne 2 : c’est la case C2.', 1),
    ('22ca53dc-cd36-575e-9893-6205f67bffcf'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Dans la case C2, que donne la lettre C ?', 'mcq', '["La colonne","La ligne","Le sommet","Le côté"]'::jsonb, 0, 'La lettre donne la colonne, le chiffre donne la ligne.', 2),
    ('8415ca58-cb85-5472-8461-431d172b348f'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'La case B3 est dans la colonne B.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'La lettre B donne la colonne.', 3),
    ('6fc4d2fa-2846-50eb-aaad-5fd9e36f4712'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Où arrive le chemin ?
% chemin 4x3 : a1 D D H', 'mcq', '["C2","C1","B2","D2"]'::jsonb, 0, 'De A1 : D en B1, D en C1, H en C2. Il arrive en C2.', 4),
    ('7c24c26e-b16c-50be-bfaa-cb2533565ca3'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Dans le codage d’un chemin, H veut dire…', 'mcq', '["vers le haut","vers le bas","à droite","à gauche"]'::jsonb, 0, 'H signifie Haut : on monte d’une case.', 5),
    ('64be7652-3892-5324-a5ae-b7562af83b92'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'On part de B2 et on va 1 case à droite. Où arrive-t-on ?', 'mcq', '["C2","B3","A2","B1"]'::jsonb, 0, 'À droite, la lettre avance : de B2 on va en C2.', 6),
    ('7b45d5a4-dab7-5100-88b1-ce7d71b23f62'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'On part de B1 avec le code D D H H D. Où arrive-t-on ?', 'mcq', '["E3","D3","E2","C3"]'::jsonb, 0, 'B1, puis C1, D1, D2, D3, E3. On arrive en E3.', 7),
    ('6fe7855a-18e1-5872-ab8b-64288889673b'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'La case D2 est dans la ligne D.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'D est la colonne. Le chiffre 2 donne la ligne.', 8),
    ('c03dff3e-8b71-577e-ace9-87ef4afe0c44'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Où arrive le chemin ?
% chemin 5x4 : b1 H H D D', 'mcq', '["D3","D2","C3","B3"]'::jsonb, 0, 'B1, B2, B3, C3, D3 : le chemin arrive en D3.', 9),
    ('4dda84da-428e-514f-acbe-a42a53c1d870'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Le trésor est en D3. Je pars de B3. Quel code me mène au trésor ?', 'mcq', '["D D","D D D","H H","B D D"]'::jsonb, 0, 'De B3 à D3, on avance de 2 cases vers la droite : D D.', 10),
    ('f829c6c2-d95e-55c0-adde-088d27daabd4'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Où est le chaton ?
% scene 4x3 repère : chaton b3 ; pomme d1', 'mcq', '["B3","D1","B1","C3"]'::jsonb, 0, 'Le chaton est dans la colonne B, à la ligne 3 : B3.', 11),
    ('3563b193-de7c-506e-918a-2f6e61243c57'::uuid, 'fdaadeda-6c9a-5f78-9a56-6312c106bdc5'::uuid, 'Zoé va de C1 à C4 en montant. Combien de cases monte-t-elle ?', 'mcq', '["3","4","5","2"]'::jsonb, 0, 'De la ligne 1 à la ligne 4, il y a 4 − 1 = 3 cases.', 12),
    ('0fba0766-9496-5fc5-98d3-56f2cd2fcc4c'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Combien de gâteaux sont vendus le mardi ?
% diagramme Lundi=3 ; Mardi=6 ; Mercredi=5 ; Jeudi=2', 'mcq', '["6","5","3","2"]'::jsonb, 0, 'La barre du mardi monte jusqu’à 6.', 1),
    ('39ff2c5b-7a33-5c15-8201-c5725881edf6'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Inès a 12 billes, Tom 8, Awa 16 et Sami 10. Qui en a le moins ?', 'mcq', '["Tom","Inès","Awa","Sami"]'::jsonb, 0, '8 est le plus petit nombre : c’est Tom.', 2),
    ('200066cd-61dc-5103-abaf-2fd9fd115fe9'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Plus une barre est haute, plus la valeur est grande.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'La hauteur de la barre indique la valeur.', 3),
    ('1d44a6d0-f1fa-5b48-9d82-6ec7d9f696ab'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Combien de billes a Sami ?
% diagramme Inès=12 ; Tom=8 ; Awa=16 ; Sami=10', 'mcq', '["10","8","12","16"]'::jsonb, 0, 'La barre de Sami monte jusqu’à 10.', 4),
    ('d4d73f0f-bced-5ec2-aee7-f11630bcf594'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Tom a 8 billes et Inès en a 12. Combien Inès en a-t-elle de plus ?', 'mcq', '["4","20","5","6"]'::jsonb, 0, '12 − 8 = 4 billes de plus.', 5),
    ('9888cccb-010c-51bc-bcc9-04619277e088'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Lou a 10 images, Jade 6 et Noé 4. Combien en ont-ils en tout ?', 'mcq', '["20","16","24","14"]'::jsonb, 0, '10 + 6 + 4 = 20 images.', 6),
    ('210ebdce-c424-5417-994c-d878b4e4e8f9'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Une classe de 24 élèves compte 11 filles. Combien y a-t-il de garçons ?', 'mcq', '["13","35","12","14"]'::jsonb, 0, '24 − 11 = 13 garçons.', 7),
    ('bf0b6e17-7da1-5d1c-91ce-4a8da5a4d69c'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Dans un diagramme, la barre la plus petite montre la plus grande valeur.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'C’est la barre la plus haute qui montre la plus grande valeur.', 8),
    ('71761769-3382-5562-9f81-017d478c4154'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Combien de fruits y a-t-il en tout ?
% diagramme Pommes=6 ; Poires=4 ; Fraises=8 ; Kiwis=2', 'mcq', '["20","18","22","16"]'::jsonb, 0, '6 + 4 + 8 + 2 = 20 fruits.', 9),
    ('0b69e642-2098-548b-8c28-0d3347d28477'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Combien de billes rouges de plus que de vertes ?
% diagramme Rouge=8 ; Bleu=5 ; Vert=3', 'mcq', '["5","11","3","8"]'::jsonb, 0, '8 − 3 = 5 billes rouges de plus.', 10),
    ('a67b3d25-93e6-5f92-914a-0c87a5f7f628'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Le tableau indique : cahier 3 €, stylo 2 €, règle 1 €. Quel est le total ?', 'mcq', '["6 €","5 €","7 €","4 €"]'::jsonb, 0, '3 + 2 + 1 = 6 €.', 11),
    ('bbd3e52e-cc0f-51dd-bbb1-c38f46aabc54'::uuid, '243546c5-c251-5b05-9ede-12fd1e3ced6e'::uuid, 'Awa a 15 billes. Tom en a 6 de moins. Combien Tom en a-t-il ?', 'mcq', '["9","21","6","10"]'::jsonb, 0, '« De moins » : 15 − 6 = 9 billes.', 12)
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
   WHERE s.slug IN ('maths', 'maths', 'maths', 'maths');
  SELECT count(*) INTO n_vides FROM public.subjects s
   WHERE s.slug IN ('maths', 'maths', 'maths', 'maths')
     AND NOT EXISTS (SELECT 1 FROM public.chapters c WHERE c.subject_id = s.id);
  IF n_vides > 0 THEN
    RAISE EXCEPTION 'Migration 669 incomplète : % matiere(s) encore sans chapitre', n_vides;
  END IF;
  RAISE NOTICE 'Migration 669 OK : % chapitres sur les matieres visees.', n_chap;
END $$;
