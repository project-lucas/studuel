-- =============================================================================
-- Studuel — Migration 668 : LE CE1 EN MATHS
--
-- ⚠️ FICHIER GÉNÉRÉ — ne pas éditer à la main.
--    Source : scripts/contenu/*.mjs
--    Regénérer : node scripts/seed-contenu.mjs --num 668 --modules maths-ce1-a,maths-ce1-b,maths-ce1-c --titre "LE CE1 EN MATHS"
--
-- Le primaire, lot CE1 : les nombres jusqu’à 1 000, les premières fractions, le calcul mental.
-- Le primaire, lot CE1 : multiplier par 10, ajouter 9, les opérations posées, pairs et impairs, les problèmes.
-- Le primaire, lot CE1 : longueurs, masses, monnaie, heure, figures, solides, repérage, diagrammes.
--
-- Cette migration apporte : 24 chapitres, 24 leçons,
-- 24 quiz et 288 questions, sur 3 matières.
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
    ('8e05bd6a-b444-5d82-8f00-562194e182d4'::uuid, 'maths', 'CE1', 'Les nombres jusqu’à 1 000', 1, 'Nombres entiers'),
    ('32f824cf-28b8-5d7f-bc17-b70a2fb5f577'::uuid, 'maths', 'CE1', 'Comparer, encadrer, ranger', 2, 'Nombres entiers'),
    ('f75b6f9c-8976-512f-8e4e-606567ceed14'::uuid, 'maths', 'CE1', 'Partager en parts égales', 3, 'Fractions'),
    ('4df78352-8294-5b4e-b61a-5abb7cb7c77b'::uuid, 'maths', 'CE1', 'Comparer des fractions', 4, 'Fractions'),
    ('1cf8da02-bb47-52df-87ca-d8b4a1f874eb'::uuid, 'maths', 'CE1', 'Ajouter et soustraire des fractions', 5, 'Fractions'),
    ('62c01358-d995-5935-a472-00553f4782e7'::uuid, 'maths', 'CE1', 'Les tables d’addition', 6, 'Calcul mental'),
    ('ca2513a5-633c-51c8-af92-51c8884b47d6'::uuid, 'maths', 'CE1', 'Les tables de multiplication', 7, 'Calcul mental'),
    ('36d78605-b104-57a1-9299-1a00d9411a65'::uuid, 'maths', 'CE1', 'Dizaines et centaines entières', 8, 'Calcul mental'),
    ('a170838f-8820-5222-baed-9bfedb7f9720'::uuid, 'maths', 'CE1', 'Multiplier par 10', 9, 'Calcul mental'),
    ('eb8ac4ae-e256-58d5-87d0-5dfacbae5486'::uuid, 'maths', 'CE1', 'Ajouter 9, 19, 29', 10, 'Calcul mental'),
    ('0b3aeda6-46b3-521c-b39c-df4f9b01ee5c'::uuid, 'maths', 'CE1', 'L’addition posée', 11, 'Opérations'),
    ('c86f41a3-2ff8-504d-b0d2-e2ac74d65d4a'::uuid, 'maths', 'CE1', 'La soustraction posée', 12, 'Opérations'),
    ('0caf77ae-e4e2-52d4-a788-395765ff7bcc'::uuid, 'maths', 'CE1', 'La multiplication', 13, 'Opérations'),
    ('236b296f-e8cc-5469-beff-65901f2fcd61'::uuid, 'maths', 'CE1', 'Pairs et impairs', 14, 'Opérations'),
    ('e1785ccc-a2d8-5cdd-8aa7-ddc21ccfeb31'::uuid, 'maths', 'CE1', 'Les problèmes en une étape', 15, 'Problèmes'),
    ('08d50ac8-7389-53e6-9576-474e8f80073f'::uuid, 'maths', 'CE1', 'Les problèmes en deux étapes', 16, 'Problèmes'),
    ('5d4ddbb4-5b95-5fda-85bd-0d3a8d9e91fc'::uuid, 'maths', 'CE1', 'Les longueurs', 17, 'Grandeurs et mesures'),
    ('9dc90c17-febc-5c8f-9594-b1b2806ca158'::uuid, 'maths', 'CE1', 'Les masses', 18, 'Grandeurs et mesures'),
    ('57302c0e-8f49-5fb5-bb46-dd5be47bda2d'::uuid, 'maths', 'CE1', 'La monnaie', 19, 'Grandeurs et mesures'),
    ('9094fe6b-84d6-562e-b17e-411b4e0dccc4'::uuid, 'maths', 'CE1', 'L’heure et les durées', 20, 'Grandeurs et mesures'),
    ('0f2431a1-110f-552e-97da-03edb9b964a8'::uuid, 'maths', 'CE1', 'Les figures', 21, 'Géométrie'),
    ('91e4c345-2375-5706-9891-dff819ac93a7'::uuid, 'maths', 'CE1', 'Les solides', 22, 'Géométrie'),
    ('1ba5ae38-b880-57d7-8adc-c2324c8ce8f1'::uuid, 'maths', 'CE1', 'Se repérer et coder un déplacement', 23, 'Géométrie'),
    ('a5ea1942-f2f6-5cf8-8f56-ee97679d78c3'::uuid, 'maths', 'CE1', 'Tableaux et diagrammes en barres', 24, 'Données')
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
    ('8e05bd6a-b444-5d82-8f00-562194e182d4'::uuid, 'Nombres entiers'),
    ('32f824cf-28b8-5d7f-bc17-b70a2fb5f577'::uuid, 'Nombres entiers'),
    ('f75b6f9c-8976-512f-8e4e-606567ceed14'::uuid, 'Fractions'),
    ('4df78352-8294-5b4e-b61a-5abb7cb7c77b'::uuid, 'Fractions'),
    ('1cf8da02-bb47-52df-87ca-d8b4a1f874eb'::uuid, 'Fractions'),
    ('62c01358-d995-5935-a472-00553f4782e7'::uuid, 'Calcul mental'),
    ('ca2513a5-633c-51c8-af92-51c8884b47d6'::uuid, 'Calcul mental'),
    ('36d78605-b104-57a1-9299-1a00d9411a65'::uuid, 'Calcul mental'),
    ('a170838f-8820-5222-baed-9bfedb7f9720'::uuid, 'Calcul mental'),
    ('eb8ac4ae-e256-58d5-87d0-5dfacbae5486'::uuid, 'Calcul mental'),
    ('0b3aeda6-46b3-521c-b39c-df4f9b01ee5c'::uuid, 'Opérations'),
    ('c86f41a3-2ff8-504d-b0d2-e2ac74d65d4a'::uuid, 'Opérations'),
    ('0caf77ae-e4e2-52d4-a788-395765ff7bcc'::uuid, 'Opérations'),
    ('236b296f-e8cc-5469-beff-65901f2fcd61'::uuid, 'Opérations'),
    ('e1785ccc-a2d8-5cdd-8aa7-ddc21ccfeb31'::uuid, 'Problèmes'),
    ('08d50ac8-7389-53e6-9576-474e8f80073f'::uuid, 'Problèmes'),
    ('5d4ddbb4-5b95-5fda-85bd-0d3a8d9e91fc'::uuid, 'Grandeurs et mesures'),
    ('9dc90c17-febc-5c8f-9594-b1b2806ca158'::uuid, 'Grandeurs et mesures'),
    ('57302c0e-8f49-5fb5-bb46-dd5be47bda2d'::uuid, 'Grandeurs et mesures'),
    ('9094fe6b-84d6-562e-b17e-411b4e0dccc4'::uuid, 'Grandeurs et mesures'),
    ('0f2431a1-110f-552e-97da-03edb9b964a8'::uuid, 'Géométrie'),
    ('91e4c345-2375-5706-9891-dff819ac93a7'::uuid, 'Géométrie'),
    ('1ba5ae38-b880-57d7-8adc-c2324c8ce8f1'::uuid, 'Géométrie'),
    ('a5ea1942-f2f6-5cf8-8f56-ee97679d78c3'::uuid, 'Données')
  ) AS v(id, theme)
 WHERE c.id = v.id AND c.theme IS DISTINCT FROM v.theme;

-- 2. Leçons ----------------------------------------------------------------
INSERT INTO public.lessons (id, chapter_id, title, content, position) VALUES
  ('fe2fba83-924a-56aa-aee4-6fabe9f142cd', '8e05bd6a-b444-5d82-8f00-562194e182d4', 'Les paquets de cent', E'Tom a tant de cubes qu’il fait des paquets de **100**. Une centaine, c’est dix dizaines.\n\n## Centaines, dizaines, unités\n% blocs 245\n\nIl y a **2 centaines**, **4 dizaines** et **5 unités**.\n\n= 200 + 40 + 5 = 245\n\n## Chaque chiffre a sa place\n% numeration 245\n\nÀ gauche, les centaines. Au milieu, les dizaines. À droite, les unités.\n\n## Jusqu’à mille\nOn compte de 100 en 100 : 100, 200, 300… jusqu’à **1 000**.\n\n% droite 0 1000 100 nombres\n\n!> 305 et 350, ce n’est pas pareil ! Le zéro garde la place vide.\n\n> 1 centaine, c’est 10 dizaines. C’est aussi 100 unités.', 1),
  ('6150a298-67d5-5040-9393-f8b9ac4b2f4e', '32f824cf-28b8-5d7f-bc17-b70a2fb5f577', 'Qui est le plus grand ?', E'Awa a 352 points. Noé a 325 points. Qui gagne ?\n\n## Comparer\nJe regarde les **centaines** : 3 et 3, pareil ! Alors je regarde les **dizaines** : 5 et 2.\n\n= 352 > 325\n\nAwa gagne ! Le signe s’ouvre toujours du côté du **plus grand**.\n\n## Ranger\nDu plus petit au plus grand, c’est l’ordre **croissant**.\n\n% droite 0 1000 100 : 200=A 500=B 900=C\n\n## Encadrer\nJe coince le nombre entre deux dizaines.\n\n= 340 < 347 < 350\n\n% droite 340 350 1 : 347=?\n\n!> 99 est plus petit que 102. Il n’a que deux chiffres !\n\n> D’abord les centaines, puis les dizaines, puis les unités.', 1),
  ('bf8a8b95-2c82-581f-8ed5-2b0c2474f6c3', 'f75b6f9c-8976-512f-8e4e-606567ceed14', 'Le partage du gâteau', E'Jade coupe un gâteau en **4 parts égales**. Elle en prend une. Elle a **un quart** du gâteau.\n\n% fraction disque 1/4 légende\n\n## Le haut et le bas\n- **En bas** : le nombre de parts du gâteau. C’est le **dénominateur**.\n- **En haut** : le nombre de parts qu’on prend. C’est le **numérateur**.\n\n## Les noms\n| On écrit | On dit |\n| 1/2 | un demi |\n| 1/3 | un tiers |\n| 1/4 | un quart |\n| 1/5 | un cinquième |\n\n% fraction barre 1/2 ; 1/3 ; 1/4\n\n## Prendre plusieurs parts\n% fraction barre 3/4 légende\n\n!> Les parts doivent être égales. Sinon, ce n’est pas un quart !\n\n> En bas, je coupe. En haut, je prends.', 1),
  ('5438a5a6-b805-58cc-b7fb-353b9492cf84', '4df78352-8294-5b4e-b61a-5abb7cb7c77b', 'La plus grosse part', E'Tu as faim. Tu préfères un demi-gâteau, ou un quart de gâteau ?\n\n% fraction disque 1/2 ; 1/4\n\nLe **demi**, bien sûr ! C’est plus gros.\n\n## Une seule part\nPlus on coupe, plus les parts sont **petites**.\n\n% fraction barre 1/2 ; 1/3 ; 1/4\n\n= 1/2 > 1/3 > 1/4\n\n## Les mêmes parts\nSi les parts ont la même taille, on **compte** les parts.\n\n% fraction barre 1/4 ; 3/4\n\n= 3/4 > 1/4\n\n!> 8 est plus grand que 2. Mais 1/8 est plus petit que 1/2 !\n\n> Mêmes parts : je compte. Une seule part : moins on coupe, plus c’est gros.', 1),
  ('d04b079c-1ef8-5f71-8558-e5dfe8854818', '1cf8da02-bb47-52df-87ca-d8b4a1f874eb', 'Les parts s’ajoutent', E'Lou mange **un** quart de pizza. Puis encore **deux** quarts. Lou a mangé **trois** quarts !\n\n% fraction disque 3/4\n\n## Ajouter\nOn compte les parts, comme des billes.\n\n= 1/4 + 2/4 = 3/4\n\nLe nombre du bas **ne change pas**. Ce sont toujours des quarts.\n\n## Enlever\nIl y avait 5 parts. On en mange 2. Il en reste 3.\n\n% fraction barre 5/6 ; 3/6\n\n= 5/6 − 2/6 = 3/6\n\n!> On n’ajoute pas les nombres du bas ! 1/4 + 2/4, ce n’est pas 3/8.\n\n> Je compte les parts en haut. En bas, ça reste pareil.', 1),
  ('54fdf78c-7001-5085-8804-ed2abac5f52a', '62c01358-d995-5935-a472-00553f4782e7', 'Passe par dix !', E'8 + 5, ça fait combien ? Voici l’astuce des champions.\n\n## Passer par 10\nJe donne 2 ronds au 8 pour faire **10**. Il reste 3.\n\n% boite 8+5\n\n= 8 + 5 = 10 + 3 = 13\n\n## Les presque doubles\nJe connais 6 + 6 = 12. Alors **6 + 7**, c’est un de plus : 13.\n\n## Dans l’autre sens\nLes trois nombres sont amis : 7, 5 et 12.\n\n% schema 12 : 7 ; 5\n\n- 7 + 5 = 12\n- 5 + 7 = 12\n- 12 − 5 = 7\n\n!> Si tu sais 9 + 4, tu sais aussi 4 + 9. Deux pour le prix d’un !\n\n> Je passe par 10, ou je pense au double.', 1),
  ('b13d2dbb-79d6-563f-ac99-5ff18f6ecd3b', 'ca2513a5-633c-51c8-af92-51c8884b47d6', 'Le super-pouvoir des tables', E'Il y a 4 rangées de 5 fraises. Compter une par une ? Trop long !\n\n% objets fraise 4x5\n\n= 4 × 5 = 20\n\n## Les trois plus faciles\n| Table | Le secret |\n| de 2 | c’est le double |\n| de 5 | ça finit par 0 ou 5 |\n| de 10 | ça finit par 0 |\n\n## On peut tourner\n% objets bille 2x6\n\n2 × 6 et 6 × 2, ça fait **pareil** : 12.\n\n## Avancer par bonds\nPour la table de 3, je saute de 3 en 3.\n\n% droite 0 30 3 nombres\n\n!> 3 × 4, ce n’est pas 3 + 4. C’est 4 + 4 + 4 !\n\n> Cinq minutes par jour, et les tables sont dans ta tête.', 1),
  ('34c011cd-3081-5f07-9b90-d9e68d776440', '36d78605-b104-57a1-9299-1a00d9411a65', 'Un seul chiffre bouge', E'L’ascenseur monte de plusieurs étages d’un coup. Les nombres aussi !\n\n## Ajouter des dizaines\n45 + 30 : j’ajoute **3 dizaines**. Les unités ne bougent pas.\n\n= 45 + 30 = 75\n\n% droite 45 75 10 : 45 75\n\n## Ajouter des centaines\n345 + 200 : j’ajoute **2 centaines**.\n\n= 345 + 200 = 545\n\n% numeration 545\n\n## Enlever\nC’est pareil, mais on descend.\n\n= 86 − 40 = 46\n\n= 720 − 300 = 420\n\n!> 45 + 30, ce n’est pas 48. On ajoute 3 dizaines, pas 3 unités !\n\n> Je cherche le chiffre qui bouge. Les autres restent.', 1),
  ('2cb33f67-2cbf-5104-a5d3-01677e4f1cdd', 'a170838f-8820-5222-baed-9bfedb7f9720', 'Le coup de baguette magique', E'Une boîte a **10** crayons. Awa a 4 boîtes. Elle a 4 dizaines de crayons !\n\n% blocs 40\n\n= 4 × 10 = 40\n\n## Le secret\nMultiplier par 10, c’est magique. Les **unités** deviennent des **dizaines**.\n\n| Le nombre | Fois 10 |\n| 7 | 70 |\n| 12 | 120 |\n| 35 | 350 |\n\n## Pourquoi ?\n12 × 10, c’est 12 dizaines. Et 12 dizaines, c’est 120.\n\n% blocs 120\n\n!> 30 × 10, ce n’est pas 30. C’est 30 dizaines : 300 !\n\n> Fois 10 : mes unités deviennent des dizaines.', 1),
  ('d69b7a2b-9a16-5eac-9c36-83bab2fb46e0', 'eb8ac4ae-e256-58d5-87d0-5dfacbae5486', 'Le bond du kangourou', E'36 + 9 ? Le kangourou saute de **10**. Oh, c’est un peu trop loin ! Il recule d’**un** pas.\n\n% droite 36 46 1 : 36 45 46\n\n= 36 + 10 − 1 = 45\n\n## Ajouter 19 ou 29\nC’est la même astuce.\n\n- **+ 19** : j’ajoute 20, j’enlève 1.\n- **+ 29** : j’ajoute 30, j’enlève 1.\n\n% droite 45 65 1 : 45 64 65\n\n= 45 + 19 = 65 − 1 = 64\n\n## Enlever 9\nJ’enlève 10. J’ai trop enlevé ! Alors je **rends 1**.\n\n= 52 − 9 = 42 + 1 = 43\n\n!> Pour enlever 9, à la fin, on ajoute 1. On ne l’enlève pas !\n\n> Je vais jusqu’au nombre rond, puis je corrige.', 1),
  ('c1cf01d9-1885-5b57-838a-bea7b59e8ca5', '0b3aeda6-46b3-521c-b39c-df4f9b01ee5c', 'La retenue, c’est facile', E'47 + 25 ? On **pose** l’opération !\n\n## Les unités d’abord\n7 + 5 = 12. Douze, c’est **1 dizaine** et **2 unités**. J’écris 2, et je **retiens 1**.\n\n% boite 7+5\n\n## Puis les dizaines\n4 + 2 = 6. Et j’ajoute ma retenue : 6 + 1 = **7**.\n\n| | dizaines | unités |\n| retenue | 1 | |\n| | 4 | 7 |\n| + | 2 | 5 |\n| = | 7 | 2 |\n\n= 47 + 25 = 72\n\n% blocs 72\n\n!> N’oublie pas la retenue ! Sans elle, tu trouves 62.\n\n> J’aligne, je commence à droite, et je n’oublie pas la retenue.', 1),
  ('a70dcc5a-47ff-5597-b239-26e444aef2ba', 'c86f41a3-2ff8-504d-b0d2-e2ac74d65d4a', 'On casse une dizaine', E'Inès a 52 bonbons. Elle en donne 17. Il lui en reste combien ?\n\n## Pas assez d’unités !\nEn haut : 2 unités. Je veux en enlever 7. **Impossible !** Alors je **casse une dizaine**.\n\n% blocs 52\n\n5 dizaines et 2 unités, c’est comme **4 dizaines et 12 unités**.\n\n| | dizaines | unités |\n| | 4 | 12 |\n| − | 1 | 7 |\n| = | 3 | 5 |\n\n= 52 − 17 = 35\n\n## Je vérifie\nLe reste et ce que j’ai enlevé refont le tout.\n\n% schema 52 : 17 ; 35\n\n!> On ne retourne pas les chiffres ! 2 − 7, ce n’est pas 7 − 2.\n\n> Pas assez d’unités ? Je casse une dizaine.', 1),
  ('01847038-9950-52c4-8939-ed83a1699762', '0caf77ae-e4e2-52d4-a788-395765ff7bcc', 'Des paquets tous pareils', E'Papa achète 3 boîtes de **6 œufs**. Toutes les boîtes sont pareilles. Alors on **multiplie** !\n\n% objets oeuf 3x6\n\n= 6 + 6 + 6 = 3 × 6 = 18\n\nLe signe **×** se lit « fois ».\n\n## On peut tourner\n3 rangées de 6, ou 6 rangées de 3 : c’est **pareil** !\n\n% objets oeuf 6x3\n\n## Un grand nombre ?\n5 × 14 : je casse le 14 en 10 et 4.\n\n~ 5 × 10 = 50 → 5 × 4 = 20 → 50 + 20 = 70\n\n!> On multiplie seulement si tous les paquets sont pareils !\n\n> Des paquets tous pareils : je multiplie.', 1),
  ('1d23e0d2-5666-5d7c-bcc1-2965be1cf73d', '236b296f-e8cc-5469-beff-65901f2fcd61', 'La danse deux par deux', E'À la fête, on danse **deux par deux**. Est-ce que tout le monde a un ami ?\n\n## Les nombres pairs\nAvec 8, tout le monde danse !\n\n% objets chaton 4x2\n\n8 est un nombre **pair**. On peut le couper en deux : 4 et 4.\n\n## Les nombres impairs\nAvec 7, quelqu’un reste **tout seul**.\n\n% objets chaton 7\n\n7 est un nombre **impair**.\n\n## L’astuce\nJe regarde le **dernier chiffre**.\n\n- **Pair** : 0, 2, 4, 6, 8\n- **Impair** : 1, 3, 5, 7, 9\n\n!> Dans 34, je regarde le 4, pas le 3. C’est pair !\n\n> Je regarde le dernier chiffre, celui des unités.', 1),
  ('1e59ce72-4247-578e-b902-dc946da2686f', 'e1785ccc-a2d8-5cdd-8aa7-ddc21ccfeb31', 'Le plan du détective', E'Un problème, c’est une enquête. Voici le plan !\n\n~ Je lis → Je dessine → Je calcule → Je réponds\n\n## Je cherche le tout\nTom a 25 billes rouges et 30 bleues. Combien en tout ?\n\n% schema ? : 25 ; 30\n\n= 25 + 30 = 55 billes\n\n## Je cherche une partie\nAwa a 40 perles. 15 sont jaunes. Les autres sont vertes.\n\n% schema 40 : 15 ; ?\n\n= 40 − 15 = 25 perles vertes\n\n## Des paquets pareils\n4 sachets de 6 bonbons.\n\n% schema ? : 6 ; 6 ; 6 ; 6\n\n= 4 × 6 = 24 bonbons\n\n!> Le mot « plus » ne veut pas toujours dire ajouter. Dessine d’abord !\n\n> Je dessine la barre, et je vois le calcul.', 1),
  ('c04637cc-4678-53bb-aa9e-f88150aac3eb', '08d50ac8-7389-53e6-9576-474e8f80073f', 'La question cachée', E'Inès a **50 euros**. Elle achète un livre à 12 euros et un jeu à 20 euros. Il lui reste combien ?\n\n## La question cachée\nAvant, il faut savoir : elle a dépensé **combien en tout** ?\n\n~ Étape 1 : 12 + 20 = 32 → Étape 2 : 50 − 32 = 18\n\n% schema 50 : 12 ; 20 ; ?\n\nIl lui reste **18 euros**.\n\n## Un autre\nTom a 3 sachets de 5 billes. Il perd 4 billes.\n\n% objets bille 3x5\n\n~ 3 × 5 = 15 → 15 − 4 = 11\n\n!> Ne t’arrête pas trop tôt ! Relis la question à la fin.\n\n> Je cherche la question cachée, puis je réponds à la grande question.', 1),
  ('717be2b7-bda3-5d0c-b34b-7e779d7ae0ad', '5d4ddbb4-5b95-5fda-85bd-0d3a8d9e91fc', 'Du crayon à la route', E'Pour mesurer, on choisit la bonne **unité**.\n\n| Unité | Pour mesurer |\n| le centimètre, cm | un crayon |\n| le mètre, m | une salle |\n| le kilomètre, km | une route |\n\n## Avec la règle\nJe pose le **zéro** au début du trait. Je lis le nombre au bout.\n\n% regle 7\n\nCe trait mesure **7 cm**.\n\n## Les égalités\n= 1 m = 100 cm\n\n= 1 km = 1 000 m\n\n## Comparer\n% traits 6 ; 9\n\nB est plus long que A.\n\n!> On part du zéro, pas du bord de la règle !\n\n> Petit : cm. Moyen : m. Très long : km.', 1),
  ('2ec2331a-6f7c-5690-bef8-5a4bc89bc848', '9dc90c17-febc-5c8f-9594-b1b2806ca158', 'Lourd ou léger ?', E'Un cadeau, c’est lourd. Une fraise, c’est léger. La balance le montre !\n\n% balance cadeau > fraise\n\nLe plus **lourd** descend.\n\n## Les unités\n| Unité | Pour peser |\n| le gramme, g | une plume, une lettre |\n| le kilogramme, kg | un cartable, un chat |\n\n= 1 kg = 1 000 g\n\n## Des repères\n- Un trombone : environ **1 g**\n- Une tablette de chocolat : **100 g**\n- Un paquet de sucre : **1 kg**\n\n% balance 1 kg : 500 g ; 500 g\n\n!> Plus gros ne veut pas dire plus lourd. Un ballon est gros, mais léger !\n\n> Léger : grammes. Lourd : kilogrammes.', 1),
  ('3676aaa4-0c73-5d7a-bf91-51ea46a97204', '57302c0e-8f49-5fb5-bb46-dd5be47bda2d', 'À la boulangerie', E'Lina va à la boulangerie. Dans sa poche, elle a des **euros** et des **centimes**.\n\n% monnaie 2€ 1€ 50c\n\nElle a 3 euros et 50 centimes. On écrit **3,50 €**.\n\n## Les centimes\n= 1 euro = 100 centimes\n\n% monnaie 50c 20c 20c 10c\n\nAvec ces pièces, j’ai 100 centimes : **1 euro** !\n\n## Rendre la monnaie\nLe gâteau coûte **3 euros**. Lina donne **5 euros**.\n\n= 5 − 3 = 2 euros\n\nOn lui rend 2 euros.\n\n!> Beaucoup de pièces, ce n’est pas toujours beaucoup d’argent !\n\n> 100 centimes font 1 euro. La virgule sépare les euros et les centimes.', 1),
  ('1732e7d4-1643-53f2-88f9-90e6bb5c10c0', '9094fe6b-84d6-562e-b17e-411b4e0dccc4', 'La danse des aiguilles', E'L’horloge a deux aiguilles. La **petite** dit les heures. La **grande** dit les minutes.\n\n% horloge 3:00 ; 3:30\n\nÀ gauche, **3 heures**. À droite, **3 heures et demie**.\n\n## Les quarts d’heure\n% horloge 4:15 ; 4:45\n\n- La grande à droite : **4 heures et quart**.\n- La grande à gauche : **5 heures moins le quart**.\n\n## L’après-midi\nAprès midi, on continue de compter : 13, 14, 15…\n\n= 3 heures de l’après-midi, c’est 15 heures\n\n## Les durées\n= 1 heure = 60 minutes\n\nUne demi-heure, c’est 30 minutes. Un quart d’heure, c’est 15 minutes.\n\n!> À 3 h 30, la petite aiguille est entre 3 et 4.\n\n> La petite : les heures. La grande : les minutes.', 1),
  ('872c08e6-9f9a-5189-8ca7-ed29a7176348', '0f2431a1-110f-552e-97da-03edb9b964a8', 'Le jeu des formes', E'Regarde autour de toi : il y a des formes partout !\n\n% forme carré ; rectangle ; triangle ; cercle\n\n## Les mots à connaître\n- Un **côté**, c’est un trait de la figure.\n- Un **sommet**, c’est un coin.\n- Un **angle droit**, c’est le coin d’une feuille. On le vérifie avec l’**équerre**.\n\n## Le carré et le rectangle\n| | Carré | Rectangle |\n| côtés | 4 côtés pareils | pareils deux par deux |\n| angles | 4 angles droits | 4 angles droits |\n\n## Le triangle rectangle\nIl a **un** angle droit.\n\n% forme triangle rectangle\n\n!> Un carré penché reste un carré !\n\n> Je compte les côtés et je cherche les angles droits.', 1),
  ('2847e4ae-05f1-5b2f-bdd6-44144a45513f', '91e4c345-2375-5706-9891-dff819ac93a7', 'Les formes à toucher', E'Un solide, on peut le **prendre dans sa main**.\n\n% solide cube ; pavé ; pyramide\n\n% solide boule ; cône ; cylindre\n\n## Les mots à connaître\n- Une **face** : un côté plat.\n- Une **arête** : le trait entre deux faces.\n- Un **sommet** : une pointe.\n\n## Le cube et le pavé\n| | Cube | Pavé |\n| faces | 6 carrés | 6 rectangles |\n| sommets | 8 | 8 |\n| arêtes | 12 | 12 |\n\nUn dé est un **cube**. Une boîte de céréales est un **pavé**.\n\n!> Le carré est plat. Le cube, on peut le prendre !\n\n> Faces, arêtes, sommets : je compte pour reconnaître.', 1),
  ('a660332b-9203-5a39-a6f5-d9ca4e8228ec', '1ba5ae38-b880-57d7-8adc-c2324c8ce8f1', 'Programme le robot !', E'Un petit robot marche sur une grille. À toi de le guider !\n\n## Le nom des cases\nJe lis d’abord la **lettre**, en bas. Puis le **chiffre**, sur le côté.\n\n% scene 4x3 repère : chaton b2 ; pomme d3\n\nLe chat est en **B2**. La pomme est en **D3**.\n\n## Coder le chemin\n| Lettre | Le robot va |\n| D | à droite |\n| G | à gauche |\n| H | en haut |\n| B | en bas |\n\n% chemin 4x3 : a1 D D H\n\nIci, le robot fait : **droite, droite, haut**.\n\n!> On compte les cases où on arrive. La case de départ ne compte pas !\n\n> La lettre, puis le chiffre. Et je suis les flèches une par une.', 1),
  ('7cc4bf37-241a-5e27-b79b-cd1e0caf51b7', 'a5ea1942-f2f6-5cf8-8f56-ee97679d78c3', 'Les barres qui parlent', E'La classe de Zoé a voté pour son animal préféré. Elle range les réponses.\n\n## Le tableau\n| Animal | Votes |\n| Chat | 8 |\n| Chien | 6 |\n| Lapin | 3 |\n\nPour trouver les votes du chien, je cherche sa **ligne**.\n\n## Le diagramme en barres\n% diagramme Chat=8 ; Chien=6 ; Lapin=3\n\nLa barre la plus **haute**, c’est le chat. C’est l’animal préféré !\n\n## Je calcule\nLe chat a combien de votes de plus que le lapin ?\n\n= 8 − 3 = 5 votes\n\n!> Ne lis pas trop vite : suis bien la ligne avec ton doigt.\n\n% diagramme Rouge=2 ; Bleu=5\n\n> Le tableau range. Le diagramme montre.', 1)
ON CONFLICT DO NOTHING;

-- 3. Quiz ------------------------------------------------------------------
-- Double garde : ON CONFLICT (id) protège du rejeu, et le NOT EXISTS protège
-- la leçon d’un SECOND quiz venu d’ailleurs — le hub de leçon lit son quiz en
-- .maybeSingle(), deux quiz feraient lever « multiple rows » à de vrais élèves.
INSERT INTO public.quizzes (id, title, subject, grade_level, chapter, is_free, lesson_id)
SELECT v.id, v.title, v.subject, v.grade_level, v.chapter, true, l.id
  FROM (VALUES
    ('14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Quiz — Les paquets de cent', 'Maths', 'CE1', 'Les nombres jusqu’à 1 000', 'fe2fba83-924a-56aa-aee4-6fabe9f142cd'::uuid),
    ('4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quiz — Qui est le plus grand ?', 'Maths', 'CE1', 'Comparer, encadrer, ranger', '6150a298-67d5-5040-9393-f8b9ac4b2f4e'::uuid),
    ('5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Quiz — Le partage du gâteau', 'Maths', 'CE1', 'Partager en parts égales', 'bf8a8b95-2c82-581f-8ed5-2b0c2474f6c3'::uuid),
    ('553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quiz — La plus grosse part', 'Maths', 'CE1', 'Comparer des fractions', '5438a5a6-b805-58cc-b7fb-353b9492cf84'::uuid),
    ('829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, 'Quiz — Les parts s’ajoutent', 'Maths', 'CE1', 'Ajouter et soustraire des fractions', 'd04b079c-1ef8-5f71-8558-e5dfe8854818'::uuid),
    ('4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, 'Quiz — Passe par dix !', 'Maths', 'CE1', 'Les tables d’addition', '54fdf78c-7001-5085-8804-ed2abac5f52a'::uuid),
    ('a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, 'Quiz — Le super-pouvoir des tables', 'Maths', 'CE1', 'Les tables de multiplication', 'b13d2dbb-79d6-563f-ac99-5ff18f6ecd3b'::uuid),
    ('2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, 'Quiz — Un seul chiffre bouge', 'Maths', 'CE1', 'Dizaines et centaines entières', '34c011cd-3081-5f07-9b90-d9e68d776440'::uuid),
    ('610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, 'Quiz — Le coup de baguette magique', 'Maths', 'CE1', 'Multiplier par 10', '2cb33f67-2cbf-5104-a5d3-01677e4f1cdd'::uuid),
    ('8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, 'Quiz — Le bond du kangourou', 'Maths', 'CE1', 'Ajouter 9, 19, 29', 'd69b7a2b-9a16-5eac-9c36-83bab2fb46e0'::uuid),
    ('74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'Quiz — La retenue, c’est facile', 'Maths', 'CE1', 'L’addition posée', 'c1cf01d9-1885-5b57-838a-bea7b59e8ca5'::uuid),
    ('01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Quiz — On casse une dizaine', 'Maths', 'CE1', 'La soustraction posée', 'a70dcc5a-47ff-5597-b239-26e444aef2ba'::uuid),
    ('2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, 'Quiz — Des paquets tous pareils', 'Maths', 'CE1', 'La multiplication', '01847038-9950-52c4-8939-ed83a1699762'::uuid),
    ('126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Quiz — La danse deux par deux', 'Maths', 'CE1', 'Pairs et impairs', '1d23e0d2-5666-5d7c-bcc1-2965be1cf73d'::uuid),
    ('9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Quiz — Le plan du détective', 'Maths', 'CE1', 'Les problèmes en une étape', '1e59ce72-4247-578e-b902-dc946da2686f'::uuid),
    ('b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Quiz — La question cachée', 'Maths', 'CE1', 'Les problèmes en deux étapes', 'c04637cc-4678-53bb-aa9e-f88150aac3eb'::uuid),
    ('1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Quiz — Du crayon à la route', 'Maths', 'CE1', 'Les longueurs', '717be2b7-bda3-5d0c-b34b-7e779d7ae0ad'::uuid),
    ('ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Quiz — Lourd ou léger ?', 'Maths', 'CE1', 'Les masses', '2ec2331a-6f7c-5690-bef8-5a4bc89bc848'::uuid),
    ('c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Quiz — À la boulangerie', 'Maths', 'CE1', 'La monnaie', '3676aaa4-0c73-5d7a-bf91-51ea46a97204'::uuid),
    ('549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Quiz — La danse des aiguilles', 'Maths', 'CE1', 'L’heure et les durées', '1732e7d4-1643-53f2-88f9-90e6bb5c10c0'::uuid),
    ('c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Quiz — Le jeu des formes', 'Maths', 'CE1', 'Les figures', '872c08e6-9f9a-5189-8ca7-ed29a7176348'::uuid),
    ('fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Quiz — Les formes à toucher', 'Maths', 'CE1', 'Les solides', '2847e4ae-05f1-5b2f-bdd6-44144a45513f'::uuid),
    ('f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Quiz — Programme le robot !', 'Maths', 'CE1', 'Se repérer et coder un déplacement', 'a660332b-9203-5a39-a6f5-d9ca4e8228ec'::uuid),
    ('96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Quiz — Les barres qui parlent', 'Maths', 'CE1', 'Tableaux et diagrammes en barres', '7cc4bf37-241a-5e27-b79b-cd1e0caf51b7'::uuid)
  ) AS v(id, title, subject, grade_level, chapter, lesson_id)
  JOIN public.lessons l ON l.id = v.lesson_id
 WHERE NOT EXISTS (SELECT 1 FROM public.quizzes qz WHERE qz.lesson_id = l.id)
ON CONFLICT (id) DO NOTHING;

-- 4. Questions -------------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, kind, options, correct_index, explanation, position)
SELECT v.id, v.quiz_id, v.question, v.kind, v.options, v.correct_index, v.explanation, v.position
  FROM (VALUES
    ('e136be49-cf9c-50c3-b9d2-d77a33aeb644'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Quel nombre on voit ?
% blocs 234', 'mcq', '["234","243","432","9"]'::jsonb, 0, '2 centaines, 3 dizaines et 4 unités : 234.', 1),
    ('cdb0849d-984b-5b8d-bc0b-ed66eda1534d'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Dans 582, quel est le chiffre des centaines ?', 'mcq', '["5","8","2","58"]'::jsonb, 0, 'Les centaines sont à gauche. C’est le 5.', 2),
    ('2ebff1e4-90cf-5f96-9d9a-ff6b9af385e6'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Une centaine, c’est 10 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Dix paquets de 10, ça fait 100.', 3),
    ('00dd7eb8-22a3-5f97-8b55-59741aa005f5'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Quel nombre vient juste après 399 ?', 'mcq', '["400","300","398","310"]'::jsonb, 0, '399 plus 1, ça fait 400.', 4),
    ('d11e1cf7-ceae-58e1-8794-f041b6617845'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, '300 + 20 + 6 = ?', 'mcq', '["326","362","632","30 206"]'::jsonb, 0, '3 centaines, 2 dizaines, 6 unités : 326.', 5),
    ('7f97e5b9-1994-5ced-8dad-5bfb4e4ff74b'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Dans 407, il y a 4 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il y a 4 centaines, zéro dizaine et 7 unités.', 6),
    ('91535ebb-e09c-5ea0-aeba-104c8346ffb9'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Quel nombre on voit ?
% blocs 305', 'mcq', '["305","350","35","503"]'::jsonb, 0, '3 centaines, zéro dizaine, 5 unités : 305.', 7),
    ('e2d09eda-a43c-55b0-9490-de6954bd56d3'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Lina a 4 boîtes de 100 perles et 7 perles. Ça fait combien ?', 'mcq', '["407","470","47","11"]'::jsonb, 0, '4 centaines, c’est 400. Et 7 de plus : 407.', 8),
    ('adb0a9f2-c8e5-5c00-b0bd-ba52cba20a7a'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'On compte de 10 en 10 : 270, 280, 290, ___', 'mcq', '["300","291","2100","310"]'::jsonb, 0, '290 plus 10, ça fait 300.', 9),
    ('c7621ca6-f2d3-5d14-ad17-04f0471bf379'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Avec 25 paquets de 10 images, ça fait combien d’images ?', 'mcq', '["250","25","35","205"]'::jsonb, 0, '25 dizaines, c’est 250.', 10),
    ('fbaa3d78-cea2-5beb-83bb-2010f92b8bd5'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, 'Quel nombre est sur le point ?
% droite 0 1000 100 : 700=A', 'mcq', '["700","600","70","800"]'::jsonb, 0, 'On avance de 100 en 100 : A est sur 700.', 11),
    ('493b7b3f-ede8-522a-8f19-07d8ce1d715a'::uuid, '14659ead-3909-59f4-9236-3f40fab2f0fa'::uuid, '10 centaines, ça fait 1 000.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Dix fois cent, ça fait mille.', 12),
    ('73b63000-d716-5ebe-b3b7-92b702adf885'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quel est le plus grand nombre ?', 'mcq', '["421","412","142","241"]'::jsonb, 0, '421 et 412 ont 4 centaines. 421 a plus de dizaines.', 1),
    ('6b1b0876-312c-5d86-8a11-0c4ec25cb77c'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, '99 est plus grand que 102.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! 102 a une centaine. 99 n’en a pas.', 2),
    ('3392e779-5af9-5822-b611-92bbcaf8d502'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quel est le plus petit nombre ?', 'mcq', '["305","350","503","530"]'::jsonb, 0, '305 a 3 centaines et zéro dizaine. C’est le plus petit.', 3),
    ('d61073d5-c7e8-502c-a59c-e333a6070342'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quel nombre est entre 200 et 300 ?', 'mcq', '["250","150","320","199"]'::jsonb, 0, '250 est plus grand que 200 et plus petit que 300.', 4),
    ('b64b554f-dcd5-5051-a0ca-4f4642751e63'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quel signe il faut mettre ?
% texte 618 … 681', 'mcq', '["<",">","=","+"]'::jsonb, 0, '618 est plus petit que 681.', 5),
    ('7f5846ac-8580-599e-a2dc-1b00e5a810db'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, '540 est plus petit que 600.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 5 centaines, c’est moins que 6 centaines.', 6),
    ('96b784df-a38f-5343-9234-8a16cea604b9'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quelle liste va du plus petit au plus grand ?', 'mcq', '["89, 98, 189","98, 89, 189","189, 98, 89","89, 189, 98"]'::jsonb, 0, '89, puis 98, puis 189.', 7),
    ('afe2caa0-2815-5ff3-b920-1f7a6d078ba3'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, '347 est entre quelles dizaines ?', 'mcq', '["340 et 350","300 et 310","350 et 360","330 et 340"]'::jsonb, 0, '340, puis 347, puis 350.', 8),
    ('ff96518d-69cd-544b-ad81-bec597029967'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Zoé saute à 128 cm. Adam saute à 131 cm. Qui saute le plus loin ?', 'mcq', '["Adam","Zoé","C’est pareil","On ne sait pas"]'::jsonb, 0, '131 est plus grand que 128 : 3 dizaines, c’est plus que 2.', 9),
    ('d9bf415d-8260-5be2-ad1d-4dc438b15339'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quel point est sur le plus grand nombre ?
% droite 0 1000 100 : 300=A 800=B 100=C 600=D', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Plus on va à droite, plus c’est grand. C’est B.', 10),
    ('5a48065c-61a7-5890-8dde-f06cb95999d1'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Je suis plus grand que 599 et plus petit que 601.', 'mcq', '["600","598","602","500"]'::jsonb, 0, 'Entre 599 et 601, il y a 600.', 11),
    ('337cf455-89ea-5dd4-ad73-c7dba8bb7ad6'::uuid, '4926a66e-10fc-53f5-bf4b-6669a0d67fba'::uuid, 'Quel est le plus grand nombre avec 2, 7 et 4 ?', 'mcq', '["742","724","472","427"]'::jsonb, 0, 'On met le plus grand chiffre devant : 7, puis 4, puis 2.', 12),
    ('138e5925-3ad1-5c03-81be-2372cf97e662'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Quelle fraction est coloriée ?
% fraction disque 1/2', 'mcq', '["1/2","1/3","1/4","2/2"]'::jsonb, 0, 'Il y a 2 parts égales. Une est coloriée : un demi.', 1),
    ('ea56be43-b6d0-5284-9f74-df2ace3bc71b'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Quelle fraction est coloriée ?
% fraction barre 1/3', 'mcq', '["1/3","1/2","1/4","2/3"]'::jsonb, 0, 'Il y a 3 parts égales. Une est coloriée : un tiers.', 2),
    ('e0e0480a-d03e-559d-b6ab-c101f08224e5'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Pour faire une fraction, les parts doivent être égales.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Toutes les parts ont la même taille.', 3),
    ('99e3c8e4-37c9-5cf0-a474-053899ab852d'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Comment on écrit un quart ?', 'mcq', '["1/4","4/1","1/2","1/3"]'::jsonb, 0, 'Une part sur quatre : 1 en haut, 4 en bas.', 4),
    ('9c2b853f-d80c-52e2-8ad7-a5a45b98502f'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'On coupe une tarte en 6 parts égales. Une part, c’est…', 'mcq', '["1/6","6/6","1/2","5/6"]'::jsonb, 0, 'Une part sur six : un sixième.', 5),
    ('eac10953-0963-5f04-a5ce-674736ec90bc'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Dans la fraction 3/4, le 4 dit combien de parts on prend.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Le 4 est en bas : il dit en combien de parts on coupe.', 6),
    ('7cb17921-7af3-5451-a20b-9f91e869de5e'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Quelle fraction est coloriée ?
% fraction disque 3/4', 'mcq', '["3/4","1/4","4/3","3/3"]'::jsonb, 0, 'Il y a 4 parts. Trois sont coloriées : trois quarts.', 7),
    ('5b7ebd76-6e54-5c3f-a009-3971a4a10dcb'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Sami coupe sa pizza en 8 et mange 3 parts. Il a mangé…', 'mcq', '["3/8","8/3","1/3","5/8"]'::jsonb, 0, 'Trois parts sur huit : 3/8.', 8),
    ('249b7e8a-10c2-5cee-b25a-0d1e1ffe422b'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Quelle fraction n’est pas coloriée ?
% fraction barre 2/5', 'mcq', '["3/5","2/5","1/5","5/5"]'::jsonb, 0, 'Il y a 5 parts. Trois sont blanches : trois cinquièmes.', 9),
    ('63d6c435-64e5-5553-9c17-44288ec50dd7'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'La moitié d’un gâteau, c’est un demi.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Deux parts égales, et on en prend une.', 10),
    ('55e602e0-2356-5b88-a69d-a549a56bae84'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, '4/4 d’une pizza, c’est…', 'mcq', '["la pizza entière","la moitié","un quart","rien du tout"]'::jsonb, 0, 'On prend les 4 parts sur 4 : toute la pizza !', 11),
    ('a5b764c7-9a2e-54a7-b59a-39b3e030c46d'::uuid, '5fbd0232-9783-5563-8158-65b08d0827a3'::uuid, 'Il faut combien de quarts pour faire un gâteau entier ?', 'mcq', '["4","2","3","1"]'::jsonb, 0, 'On a coupé en 4 parts : il faut 4 quarts.', 12),
    ('04f34f9e-af2f-575f-ad9a-212d4c505f61'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quelle barre est la plus coloriée ?
% fraction barre 1/5 ; 4/5 ; 2/5 ; 3/5', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'B a 4 parts coloriées. C’est le plus.', 1),
    ('eedee797-1e35-5b3a-92cf-830705c5b7d3'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quelle est la plus grosse part ?', 'mcq', '["1/2","1/4","1/8","1/10"]'::jsonb, 0, 'On coupe en 2 seulement : la part est grosse.', 2),
    ('4f839974-091c-575e-817a-5ec97226d41d'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, '3/4 est plus grand que 1/4.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 3 quarts, c’est plus qu’un quart.', 3),
    ('9157db5d-0df7-5b31-9e86-0a122c261c06'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quelle est la plus petite fraction ?', 'mcq', '["2/6","5/6","4/6","3/6"]'::jsonb, 0, 'Ce sont tous des sixièmes. Le moins, c’est 2.', 4),
    ('832ea407-8640-52fe-85d3-9df76a110fe9'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Inès mange 1/3 du gâteau. Tom mange 1/6. Qui mange le plus ?', 'mcq', '["Inès","Tom","C’est pareil","On ne sait pas"]'::jsonb, 0, 'Un tiers, c’est plus gros qu’un sixième.', 5),
    ('404d308c-f827-534c-81bc-59e36b91c801'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, '1/8 est plus grand que 1/2.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On coupe en 8 : les parts sont toutes petites.', 6),
    ('7c1c8255-93f9-5c15-8d00-00704585ac55'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quelle liste va du plus petit au plus grand ?', 'mcq', '["1/4, 1/3, 1/2","1/2, 1/3, 1/4","1/3, 1/2, 1/4","1/4, 1/2, 1/3"]'::jsonb, 0, 'Le quart est le plus petit. Le demi est le plus grand.', 7),
    ('c5a3eef2-75e2-54b3-8d6d-da082a823ced'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quelle fraction est plus grande que 3/5 ?', 'mcq', '["4/5","2/5","1/5","3/5"]'::jsonb, 0, 'Ce sont des cinquièmes : 4, c’est plus que 3.', 8),
    ('3b252c79-35af-5543-85aa-682b93075265'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quelle fraction est égale à 1 ?', 'mcq', '["6/6","1/6","5/6","3/6"]'::jsonb, 0, '6 parts sur 6 : on a tout. C’est 1.', 9),
    ('7f6667c1-21ed-540d-84ec-930560b47715'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Quel signe il faut mettre ?
% texte 1/5 … 1/10', 'mcq', '[">","<","=","+"]'::jsonb, 0, 'Un cinquième est plus gros qu’un dixième.', 10),
    ('7093c2ac-ca8d-5692-87b5-b2c86125a1a5'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Zoé a bu 2/8 du jus. Malo en a bu 5/8. Qui a bu le moins ?', 'mcq', '["Zoé","Malo","C’est pareil","On ne sait pas"]'::jsonb, 0, '2 huitièmes, c’est moins que 5 huitièmes.', 11),
    ('6bd7d079-e781-5755-b6be-34c024106b4e'::uuid, '553285e0-d004-546d-815a-df18ff1aa162'::uuid, 'Plus on coupe en parts, plus les parts sont petites.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Un dixième est bien plus petit qu’un demi.', 12),
    ('4256416c-9bc3-5557-8f5c-eb65cf057528'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, '1/3 + 1/3 = ?', 'mcq', '["2/3","2/6","1/3","3/3"]'::jsonb, 0, 'Un tiers et encore un tiers : deux tiers.', 1),
    ('ec049b6b-d56c-5647-b553-a4dc3e821c30'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, '2/5 + 1/5 = ?', 'mcq', '["3/5","3/10","1/5","2/5"]'::jsonb, 0, '2 parts et 1 part : 3 cinquièmes.', 2),
    ('a44dbdac-0e27-512e-943b-dd5bde360092'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, 'Quand on ajoute des quarts, ça reste des quarts.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le nombre du bas ne change pas.', 3),
    ('086e194d-00fb-51ad-ac3f-57b4c4306958'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, '4/6 − 1/6 = ?', 'mcq', '["3/6","5/6","3/0","4/5"]'::jsonb, 0, '4 parts, on en enlève 1 : il reste 3 sixièmes.', 4),
    ('6c9d3481-2bc7-51e9-b3d7-55b21fe2da29'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, 'Awa mange 2/8 du gâteau, puis 3/8. En tout, ça fait…', 'mcq', '["5/8","5/16","1/8","6/8"]'::jsonb, 0, '2 parts et 3 parts : 5 huitièmes.', 5),
    ('633173db-34ac-5375-9e0e-ae143c59a846'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, '1/4 + 2/4 = 3/8', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On ne touche pas au bas : ça fait 3/4.', 6),
    ('a1444276-667c-5b6d-ba6f-86252a85d530'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, 'On mange une part coloriée. Il reste quelle fraction ?
% fraction barre 4/5', 'mcq', '["3/5","5/5","4/4","1/5"]'::jsonb, 0, '4 parts moins 1 part : il reste 3 cinquièmes.', 7),
    ('80fdb00f-1825-5275-8dff-15511021f9a6'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, 'Il manque combien pour faire un gâteau entier ?
% fraction disque 2/3', 'mcq', '["1/3","2/3","3/3","1/2"]'::jsonb, 0, 'Il y a 2 tiers. Il manque un tiers.', 8),
    ('b40a329c-a3c4-5e6e-8df2-1f615e98c8e2'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, '5/10 + 4/10 = ?', 'mcq', '["9/10","9/20","1/10","10/10"]'::jsonb, 0, '5 parts et 4 parts : 9 dixièmes.', 9),
    ('6d77bb45-91dd-5139-b1d6-b56f1c143497'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, 'Tom a 7/8 d’une pizza. Il en donne 3/8. Il lui reste…', 'mcq', '["4/8","10/8","3/8","4/0"]'::jsonb, 0, '7 parts moins 3 parts : il reste 4 huitièmes.', 10),
    ('6939d8ac-6bc3-5139-8855-d8bd63a51cb3'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, '1/2 + 1/2, ça fait un gâteau entier.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Deux moitiés font un tout.', 11),
    ('ff7eb930-1f0f-5c0e-b558-db4b1a614bea'::uuid, '829f898d-a9ed-5939-97ad-8e543b5405df'::uuid, 'Il faut ajouter combien à 1/6 pour avoir 4/6 ?', 'mcq', '["3/6","5/6","4/6","1/6"]'::jsonb, 0, 'De 1 sixième à 4 sixièmes, il manque 3 sixièmes.', 12),
    ('004b0d07-264b-5408-b1ed-5581e5c641f3'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '8 + 4 = ?', 'mcq', '["12","11","13","14"]'::jsonb, 0, '8 plus 2, ça fait 10. Encore 2 : 12.', 1),
    ('c39d0dd8-4c32-50ce-9b4b-e8b208854bb4'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, 'Il y a combien de ronds en tout ?
% boite 9+6', 'mcq', '["15","14","16","13"]'::jsonb, 0, '9 plus 1, ça fait 10. Encore 5 : 15.', 2),
    ('23e32b53-ee4d-5f3e-ba2a-e5d00a0887bb'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '7 + 5 et 5 + 7, ça fait pareil.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On peut changer l’ordre : ça fait 12.', 3),
    ('fa27286a-55da-5f1e-a2ca-0788dbbd8a44'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '6 + 7 = ?', 'mcq', '["13","12","14","11"]'::jsonb, 0, '6 plus 6, ça fait 12. Un de plus : 13.', 4),
    ('5016d752-0af0-5135-8062-36560db1e02a'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '9 + ___ = 14', 'mcq', '["5","4","6","15"]'::jsonb, 0, '9 plus 5, ça fait 14.', 5),
    ('4e9be6c8-3a2e-5930-a3c0-244142b78ec7'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '8 + 8 = 18', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Le double de 8, c’est 16.', 6),
    ('3fc3af47-7353-59f9-ae3b-8b176266720b'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '15 − 7 = ?', 'mcq', '["8","7","9","12"]'::jsonb, 0, '8 plus 7, ça fait 15. Alors 15 moins 7, ça fait 8.', 7),
    ('808566bf-d7f5-5f82-be2d-ccd46d0736ef'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, 'Quel nombre manque ?
% schema 13 : 8 ; ?', 'mcq', '["5","6","4","21"]'::jsonb, 0, '8 plus 5, ça fait 13.', 8),
    ('722603f4-41c9-5b2d-929d-d4fd6e98c357'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, 'Tom a 7 billes. Il en gagne 9. Il en a combien ?', 'mcq', '["16","15","17","2"]'::jsonb, 0, '7 plus 9, ça fait 16.', 9),
    ('f6731b25-fd0e-5eb0-a243-8966f19fa835'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, 'Quel calcul fait 11 ?', 'mcq', '["6 + 5","7 + 5","8 + 2","6 + 6"]'::jsonb, 0, '6 plus 5, ça fait 11.', 10),
    ('60c322c4-84cc-59b4-9f10-85836e5b61c2'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '14 − 6 = ?', 'mcq', '["8","9","7","20"]'::jsonb, 0, '8 plus 6, ça fait 14. Il reste 8.', 11),
    ('69a39053-41f8-55f3-b30c-03848b708e7b'::uuid, '4b46961f-f93d-588d-9ae8-f32a423552f2'::uuid, '9 + 8 = 17', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 9 plus 9, ça fait 18. Un de moins : 17.', 12),
    ('f09beb4d-b275-593e-8735-f978c81f655a'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, '5 × 2 = ?', 'mcq', '["10","7","12","52"]'::jsonb, 0, 'C’est le double de 5 : 10.', 1),
    ('b1aeb404-1927-52f6-b510-3bc47f4b5659'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, 'Il y a combien de bonbons ?
% objets bonbon 3x5', 'mcq', '["15","8","10","20"]'::jsonb, 0, '3 rangées de 5 : 5, 10, 15.', 2),
    ('9abdee80-3d23-512d-920e-04f8ce111f2b'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, '3 × 4 et 4 × 3, ça fait pareil.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les deux font 12.', 3),
    ('bbce75e8-5401-55cf-835c-402a94a31398'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, '4 × 10 = ?', 'mcq', '["40","14","400","44"]'::jsonb, 0, '4 paquets de 10 : 40.', 4),
    ('04e54442-88d7-51ac-beb9-2742d7abb149'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, 'Dans la table de 5, les résultats finissent par…', 'mcq', '["0 ou 5","1 ou 2","3 ou 8","5 ou 6"]'::jsonb, 0, '5, 10, 15, 20 : ça finit par 0 ou 5.', 5),
    ('7af72f27-ffb1-5d6e-94ca-08ac773235c1'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, '3 × 3 = 6', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! 3 plus 3 plus 3, ça fait 9.', 6),
    ('c7def50e-e523-51b7-a1d2-1fb672fe5a84'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, '6 × 3 = ?', 'mcq', '["18","9","15","21"]'::jsonb, 0, 'On saute de 3 en 3 : 3, 6, 9, 12, 15, 18.', 7),
    ('d4b21b9a-7e24-5a4f-8c86-656f24fbee2b'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, 'Une araignée a 8 pattes. 2 araignées ont combien de pattes ?', 'mcq', '["16","10","18","14"]'::jsonb, 0, '2 fois 8, ça fait 16.', 8),
    ('5b9cc7de-fe00-5ad2-bfbd-bfb8200c2f6d'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, '5 × ___ = 35', 'mcq', '["7","6","8","30"]'::jsonb, 0, '5 fois 7, ça fait 35.', 9),
    ('4dc2c6c2-0b96-5424-b632-6dbb1a300651'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, '4 × 6 = ?', 'mcq', '["24","10","20","28"]'::jsonb, 0, '2 fois 6, ça fait 12. Le double : 24.', 10),
    ('fa947359-b259-567a-b1b5-673ff7a06e82'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, 'Quel calcul fait 12 ?', 'mcq', '["3 × 4","3 × 5","2 × 5","4 × 4"]'::jsonb, 0, '3 fois 4, ça fait 12.', 11),
    ('83062670-3fa8-50d7-847c-261ef43aff58'::uuid, 'a64b8e6f-b7ff-5dd3-9abc-02dec7bb63ef'::uuid, 'Léo a 4 sachets de 5 billes et 2 billes. Ça fait combien ?', 'mcq', '["22","20","11","40"]'::jsonb, 0, '4 fois 5, ça fait 20. Plus 2 : 22.', 12),
    ('e800cf08-a85b-5318-b376-ed769a2e37b2'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '42 + 20 = ?', 'mcq', '["62","44","64","22"]'::jsonb, 0, '4 dizaines plus 2 dizaines : 62.', 1),
    ('58c34d2f-5faf-55c0-8869-1fc6c9c59305'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '300 + 400 = ?', 'mcq', '["700","340","70","7"]'::jsonb, 0, '3 centaines plus 4 centaines : 700.', 2),
    ('c769bb51-972f-514c-9d69-bfd4279cce78'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '25 + 30 = 28', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On ajoute 3 dizaines : ça fait 55.', 3),
    ('88fd1ba0-68c8-58fd-9837-1b18b1577025'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '78 − 50 = ?', 'mcq', '["28","73","38","20"]'::jsonb, 0, '7 dizaines moins 5 dizaines : il reste 28.', 4),
    ('bb3e5d9f-f9f1-512f-b50a-fbe80f056123'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '156 + 200 = ?', 'mcq', '["356","158","176","256"]'::jsonb, 0, '1 centaine plus 2 centaines : 356.', 5),
    ('a4261bd7-d914-5ad0-be20-119075adde25'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, 'Quand j’ajoute 100, les unités ne changent pas.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Seul le chiffre des centaines bouge.', 6),
    ('be767867-208b-5814-963e-746d240a7d1a'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, 'Zoé a 64 images. Elle en gagne 30. Elle en a combien ?', 'mcq', '["94","67","34","84"]'::jsonb, 0, '64 plus 30, ça fait 94.', 7),
    ('2b149b96-0580-583e-be25-58e1db1692d5'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '850 − 300 = ?', 'mcq', '["550","820","450","847"]'::jsonb, 0, '8 centaines moins 3 centaines : 550.', 8),
    ('a33f116f-5de3-5dfb-9d8f-819d0b59a219'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '47 + ___ = 87', 'mcq', '["40","4","30","50"]'::jsonb, 0, 'De 4 dizaines à 8 dizaines, il faut 4 dizaines : 40.', 9),
    ('50e56b0c-afad-5aae-98a1-88beb5073175'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '80 + 50 = ?', 'mcq', '["130","13","120","85"]'::jsonb, 0, '8 dizaines plus 5 dizaines : 13 dizaines, c’est 130.', 10),
    ('be15dcd0-2d99-5cb0-bd3e-b054a5ae746c'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, 'Un livre a 280 pages. Sami en a lu 100. Il en reste combien ?', 'mcq', '["180","270","380","279"]'::jsonb, 0, '280 moins 100, ça fait 180.', 11),
    ('0e208698-9638-558f-b98e-af4a5a92a918'::uuid, '2a33df07-0c80-5d20-b86c-aff48a833d47'::uuid, '90 + 10 = 100', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 9 dizaines plus 1 dizaine : 10 dizaines, c’est 100.', 12),
    ('b563ba68-eb66-5090-8f68-c6a2e5a99c43'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '6 × 10 = ?', 'mcq', '["60","16","600","6"]'::jsonb, 0, '6 dizaines, c’est 60.', 1),
    ('fd1d2f84-7f57-508c-b74d-e217d7f1d367'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, 'Combien d’euros en tout ?
% monnaie 10€ 10€ 10€', 'mcq', '["30","13","3","300"]'::jsonb, 0, '3 billets de 10 : 3 fois 10, ça fait 30.', 2),
    ('46b5ee72-42cd-5d1c-ad49-2262c5382be6'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '9 × 10 = 90', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 9 dizaines, c’est 90.', 3),
    ('f755264c-2f3e-533b-9edd-40687330860f'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '15 × 10 = ?', 'mcq', '["150","25","105","1 500"]'::jsonb, 0, '15 dizaines, c’est 150.', 4),
    ('a6c28f9a-817c-5c66-98be-3ebf86ffa8b8'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '10 × 10 = ?', 'mcq', '["100","20","1 000","110"]'::jsonb, 0, '10 dizaines, c’est une centaine : 100.', 5),
    ('e0b48831-f4eb-5609-a183-4eb23e50fcd6'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '20 × 10 = 30', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! 20 dizaines, c’est 200. Attention, 20 plus 10 ferait 30.', 6),
    ('b9e41f13-aca8-5f4b-81c5-3666614651ee'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '___ × 10 = 80', 'mcq', '["8","80","10","70"]'::jsonb, 0, '80, c’est 8 dizaines.', 7),
    ('8a0f8f0e-93ba-538f-b69c-da538559c6de'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, 'Tom a 24 paquets de 10 images. Il a combien d’images ?', 'mcq', '["240","34","204","24"]'::jsonb, 0, '24 dizaines, c’est 240.', 8),
    ('9e702b97-d806-58f6-9555-546ab8d0f3e2'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '47 × 10 = ?', 'mcq', '["470","57","407","4 700"]'::jsonb, 0, '47 dizaines, c’est 470.', 9),
    ('d19b5fce-06b8-5c1b-a097-182115924c61'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, 'Un bus a 60 places. Il faut combien de rangées de 10 ?', 'mcq', '["6","60","10","50"]'::jsonb, 0, '60, c’est 6 dizaines : 6 rangées.', 10),
    ('7ba5933b-7615-5d0f-8a05-e628b1ac5ffc'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, 'Lina achète 5 livres à 10 euros. Elle paie…', 'mcq', '["50 euros","15 euros","5 euros","500 euros"]'::jsonb, 0, '5 fois 10, ça fait 50 euros.', 11),
    ('c62e1da8-3dd6-5d57-8d08-28cc6b5b8117'::uuid, '610f9ac8-d560-502b-9b15-56089f81ad86'::uuid, '99 × 10 = 990', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 99 dizaines, c’est 990.', 12),
    ('085b40fa-effd-55d1-8822-c54404a65ef6'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '25 + 9 = ?', 'mcq', '["34","35","36","33"]'::jsonb, 0, '25 plus 10, ça fait 35. Moins 1 : 34.', 1),
    ('8e8f49c0-b834-5550-b8e7-907c5f060498'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, 'Pour ajouter 9, j’ajoute 10 puis j’enlève 1.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est le bond du kangourou.', 2),
    ('3afc985a-9555-5444-bd9f-af4a6b367fe7'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '43 + 9 = ?', 'mcq', '["52","53","54","42"]'::jsonb, 0, '43 plus 10, ça fait 53. Moins 1 : 52.', 3),
    ('7808ea28-a4ae-5d9a-a955-1f46e1d4a435'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '31 + 19 = ?', 'mcq', '["50","51","49","40"]'::jsonb, 0, '31 plus 20, ça fait 51. Moins 1 : 50.', 4),
    ('3dfa80a2-4e05-5094-b77d-b8949d0a720c'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '64 − 9 = ?', 'mcq', '["55","54","53","56"]'::jsonb, 0, '64 moins 10, ça fait 54. Plus 1 : 55.', 5),
    ('5a623f44-a4da-5aff-84fb-260feb6ed0fa'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, 'Ajouter 29, c’est ajouter 30 puis ajouter 1.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! On ajoute 30, puis on enlève 1.', 6),
    ('00dfc283-5314-5145-ba3b-7b8a5ec18038'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, 'Zoé a 47 billes. Elle en gagne 19. Elle en a combien ?', 'mcq', '["66","67","68","56"]'::jsonb, 0, '47 plus 20, ça fait 67. Moins 1 : 66.', 7),
    ('8c24237f-d51c-5ba4-bcbd-176d956251f1'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '52 + 29 = ?', 'mcq', '["81","82","83","71"]'::jsonb, 0, '52 plus 30, ça fait 82. Moins 1 : 81.', 8),
    ('ddefa1c3-bf80-50e7-8637-488c91002f64'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '38 + ___ = 47', 'mcq', '["9","10","8","19"]'::jsonb, 0, '38 plus 10, ça fait 48. Un de moins : c’est 9.', 9),
    ('fc8d9975-0122-547b-88b3-9367ba1bbc10'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, 'Un jouet coûte 73 euros. Il baisse de 9 euros. Il coûte…', 'mcq', '["64 euros","63 euros","62 euros","82 euros"]'::jsonb, 0, '73 moins 10, ça fait 63. Plus 1 : 64.', 10),
    ('e6fd9aa0-c5ef-5423-a346-8e01460e17a4'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '125 + 19 = ?', 'mcq', '["144","145","146","134"]'::jsonb, 0, '125 plus 20, ça fait 145. Moins 1 : 144.', 11),
    ('cd099fe2-f95d-598b-810a-097ead97745a'::uuid, '8e36638c-a6e5-58bf-9572-3b8395e2ba41'::uuid, '80 − 9 = 71', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 80 moins 10, ça fait 70. Plus 1 : 71.', 12),
    ('9ea32ccf-83ca-5dd4-ba4d-7abe5a4f9d35'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'On pose une addition. On commence par…', 'mcq', '["les unités","les dizaines","les centaines","le milieu"]'::jsonb, 0, 'On commence toujours à droite, par les unités.', 1),
    ('937df6a8-33d5-568f-9a4d-f6c4281c5a57'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, '32 + 45 = ?', 'mcq', '["77","87","67","75"]'::jsonb, 0, '2 plus 5, ça fait 7. 3 plus 4, ça fait 7 : 77.', 2),
    ('6c915a5d-7638-5aeb-8922-be04c97460fc'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'Dans 28 + 14, il y a une retenue.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 8 plus 4, ça fait 12 : je retiens 1.', 3),
    ('84725309-16ec-5290-8d95-fced7a7b1d19'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, '37 + 26 = ?', 'mcq', '["63","53","513","61"]'::jsonb, 0, '7 plus 6, ça fait 13 : je pose 3, je retiens 1. 3 + 2 + 1 = 6.', 4),
    ('253a512e-88cd-5e23-aa08-df1a6bb0755a'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, '58 + 24 = ?', 'mcq', '["82","72","712","84"]'::jsonb, 0, '8 plus 4, ça fait 12. 5 + 2 + 1 = 8 : 82.', 5),
    ('b976e999-c447-5f51-90d7-3aed30733177'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'Dans 41 + 35, il y a une retenue.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! 1 plus 5, ça fait 6. C’est plus petit que 10.', 6),
    ('e28a6e31-eccf-5339-9c30-1febe2a7e129'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, '145 + 238 = ?', 'mcq', '["383","373","393","3 713"]'::jsonb, 0, '5 + 8 = 13, je retiens 1. 4 + 3 + 1 = 8. 1 + 2 = 3.', 7),
    ('fdee52ff-2fa7-5826-b0b6-9d27e8ab0aba'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'Malo a 68 images. Jade lui en donne 27. Il en a combien ?', 'mcq', '["95","85","815","41"]'::jsonb, 0, '8 + 7 = 15, je retiens 1. 6 + 2 + 1 = 9 : 95.', 8),
    ('760d4c94-710d-569c-bce1-f00f68cf50b4'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'Combien d’euros en tout ?
% monnaie 20€ 10€ 5€ 2€ 2€', 'mcq', '["39","37","35","49"]'::jsonb, 0, '20 + 10 + 5 + 2 + 2 = 39.', 9),
    ('091ad64a-8dbf-59ac-9c79-1bac9d38117a'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, '276 + 150 = ?', 'mcq', '["426","326","416","3 126"]'::jsonb, 0, '7 + 5 = 12 dizaines, je retiens 1. 2 + 1 + 1 = 4.', 10),
    ('318e22c2-8eb2-5695-80ac-75dc6a398f98'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'Le tout, c’est combien ?
% schema ? : 36 ; 48', 'mcq', '["84","74","714","12"]'::jsonb, 0, '6 + 8 = 14, je retiens 1. 3 + 4 + 1 = 8 : 84.', 11),
    ('1904d67f-3c65-5cae-9491-14b95b3c90b0'::uuid, '74ad114a-37ef-5d72-af99-3953187a73a5'::uuid, 'Au stade, il y a 350 adultes et 275 enfants. Ça fait combien ?', 'mcq', '["625","525","615","75"]'::jsonb, 0, '0 + 5 = 5. 5 + 7 = 12, je retiens 1. 3 + 2 + 1 = 6.', 12),
    ('bff1616b-4430-5a3a-bef8-c0f33359cbfa'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, '68 − 25 = ?', 'mcq', '["43","93","33","45"]'::jsonb, 0, '8 moins 5, ça fait 3. 6 moins 2, ça fait 4 : 43.', 1),
    ('b6190e24-6a56-5319-881c-5f87c25602b2'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Dans une soustraction, le plus grand nombre est en haut.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On enlève le petit du grand.', 2),
    ('ecbbc25d-55c9-5051-a447-e944e5404286'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Une dizaine cassée, ça fait combien d’unités ?', 'mcq', '["10","1","5","100"]'::jsonb, 0, 'Une dizaine, c’est 10 unités.', 3),
    ('76b2fc11-7627-5df8-a68a-dbee3df4dc24'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, '41 − 16 = ?', 'mcq', '["25","35","57","24"]'::jsonb, 0, 'Je casse une dizaine : 11 moins 6, ça fait 5. 3 moins 1 : 2.', 4),
    ('4b206d4a-b24e-591e-b5a9-234829c240ef'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, '73 − 28 = ?', 'mcq', '["45","55","101","44"]'::jsonb, 0, '13 moins 8, ça fait 5. 6 moins 2, ça fait 4 : 45.', 5),
    ('f5b033bf-6b05-5ff9-987b-a4a810d6d98e'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Pour 59 − 34, il faut casser une dizaine.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! 9 unités, c’est assez pour en enlever 4.', 6),
    ('75df290c-ccd6-5625-b4a2-bb991ad13604'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Quel nombre manque ?
% schema 60 : 24 ; ?', 'mcq', '["36","46","84","34"]'::jsonb, 0, '60 moins 24, ça fait 36.', 7),
    ('2d633e05-da68-51f8-9375-79051c4975e7'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Un livre a 84 pages. Adam en a lu 37. Il en reste combien ?', 'mcq', '["47","57","53","121"]'::jsonb, 0, '14 moins 7, ça fait 7. 7 moins 3, ça fait 4 : 47.', 8),
    ('e847b0b2-52d9-5f8a-857f-22de0ea49833'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, '245 − 128 = ?', 'mcq', '["117","123","127","373"]'::jsonb, 0, '15 moins 8, ça fait 7. 3 moins 2, ça fait 1. Il reste 1 centaine.', 9),
    ('ee1fa0ca-d9a8-5980-a282-436460770c8e'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Pour vérifier 52 − 17 = 35, je calcule…', 'mcq', '["35 + 17","52 + 17","52 + 35","35 − 17"]'::jsonb, 0, '35 plus 17, ça fait 52. C’est juste !', 10),
    ('873dfb9d-573b-56a2-a56d-0f71636eff70'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, 'Léo a 90 euros. Il achète un jeu à 45 euros. Il lui reste…', 'mcq', '["45 euros","55 euros","135 euros","50 euros"]'::jsonb, 0, '90 moins 45, ça fait 45.', 11),
    ('2de1161d-19a9-54ca-bf38-505eaed3b147'::uuid, '01a5bcbe-2b1e-5eab-b9e6-23b38987c495'::uuid, '62 − 38 = 24', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 24 plus 38, ça fait bien 62.', 12),
    ('9aa21ee3-7584-5346-902c-624e5cb8b129'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, 'Quel calcul va avec l’image ?
% objets cookie 4x3', 'mcq', '["4 × 3","4 + 3","4 × 4","3 + 3"]'::jsonb, 0, '4 rangées de 3 : 4 fois 3.', 1),
    ('6d1e03ce-6992-55be-b05a-bc4f86e1a2b4'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, '5 + 5 + 5, c’est pareil que…', 'mcq', '["3 × 5","5 + 3","5 × 5","3 + 5"]'::jsonb, 0, 'On voit 3 fois le nombre 5.', 2),
    ('a109254b-5c52-5a71-9a08-15aae28ba9bb'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, '2 × 8 et 8 × 2, ça fait pareil.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les deux font 16.', 3),
    ('e58ff30a-d4c9-5e1b-a8c0-1865053fa865'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, 'Il y a combien de roues sur 3 voitures ?', 'mcq', '["12","7","9","16"]'::jsonb, 0, 'Une voiture a 4 roues : 3 fois 4, ça fait 12.', 4),
    ('d842b9df-98e7-5f7e-bdf6-0ecc7458fb7c'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, '7 × 1 = ?', 'mcq', '["7","8","1","17"]'::jsonb, 0, 'Une fois 7, c’est 7.', 5),
    ('e043a994-b1a7-5d4e-87f7-662fc168e05d'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, '5 × 0 = 5', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Cinq paquets vides, ça fait zéro.', 6),
    ('ed0124d3-9415-5ee9-ac2d-8f64e7778e6d'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, '3 × 12 = ?', 'mcq', '["36","15","32","30"]'::jsonb, 0, '3 fois 10, ça fait 30. 3 fois 2, ça fait 6. En tout : 36.', 7),
    ('66495e30-0318-59be-8dcc-2bb9f64195a2'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, 'Awa a 5 sachets de 15 billes. Elle a combien de billes ?', 'mcq', '["75","20","55","65"]'::jsonb, 0, '5 fois 10, ça fait 50. 5 fois 5, ça fait 25. En tout : 75.', 8),
    ('d1147e12-bd31-5998-b9f0-190f4c55f468'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, 'Le tout, c’est combien ?
% schema ? : 8 ; 8 ; 8 ; 8', 'mcq', '["32","24","12","40"]'::jsonb, 0, '4 fois 8, ça fait 32.', 9),
    ('e5806d19-c4f2-5037-a013-cbfe601e95fa'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, 'Tom a 3 billes rouges et 5 billes bleues. Quel calcul ?', 'mcq', '["3 + 5","3 × 5","5 × 5","5 − 3"]'::jsonb, 0, 'Les paquets ne sont pas pareils : on ajoute.', 10),
    ('741c4ac2-a66b-5b93-b9a6-219d9c0fb9e3'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, '4 × ___ = 20', 'mcq', '["5","4","16","6"]'::jsonb, 0, '4 fois 5, ça fait 20.', 11),
    ('0a572026-fb08-5bbe-99a0-4abc5b837088'::uuid, '2e64d1d8-664d-5ced-a7bc-0fa19e1b6603'::uuid, '6 × 11 = 66', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 6 fois 10, ça fait 60. Et 6 fois 1 : 66.', 12),
    ('30b4fd27-a36e-5e54-acc0-510093377bd8'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Quel nombre est pair ?', 'mcq', '["6","7","3","9"]'::jsonb, 0, '6, c’est 3 et 3. C’est pair.', 1),
    ('de1d1ec4-30a4-51e1-884e-9e1ee7189fb3'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Quel nombre est impair ?', 'mcq', '["5","4","8","10"]'::jsonb, 0, 'Avec 5, il en reste un tout seul.', 2),
    ('c9e08394-62c5-5fef-8be2-daaad298b777'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, '12 est un nombre pair.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il finit par 2. Et 12, c’est 6 et 6.', 3),
    ('d5f19041-9178-5ae6-b312-5fdc0876c18f'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Deux par deux, il en reste un tout seul ?
% objets canard 9', 'mcq', '["oui, un","non, aucun","oui, deux","oui, trois"]'::jsonb, 0, '9 est impair : il en reste un tout seul.', 4),
    ('3a56b125-708b-5844-91aa-2ad16ec923fd'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'La moitié de 14, c’est ?', 'mcq', '["7","6","8","28"]'::jsonb, 0, '7 plus 7, ça fait 14.', 5),
    ('f05cde87-33f9-511a-9599-5d9b07893e14'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, '23 est un nombre pair.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Il finit par 3. C’est impair.', 6),
    ('0d072387-0acf-54dd-8be3-74f680dba0c3'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Lequel de ces grands nombres est pair ?', 'mcq', '["148","481","841","185"]'::jsonb, 0, '148 finit par 8 : il est pair.', 7),
    ('98a7ff95-c38f-552e-9d4f-8c83c3c5cee3'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Quel nombre pair vient juste après 28 ?', 'mcq', '["30","29","32","27"]'::jsonb, 0, 'On saute de 2 en 2 : 28, puis 30.', 8),
    ('ced4f8ec-4abd-576c-b7fe-357fa3558f22'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, '25 élèves se rangent par deux. Il reste combien d’élèves seuls ?', 'mcq', '["1","0","2","5"]'::jsonb, 0, '25 est impair : un élève est tout seul.', 9),
    ('44a1e177-5daf-59cb-b79b-e1f716e413ab'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'La moitié de 60, c’est ?', 'mcq', '["30","20","120","15"]'::jsonb, 0, '30 plus 30, ça fait 60.', 10),
    ('97971ba9-46cf-53c9-8b40-a0b714c3ed4e'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Quelle liste n’a que des impairs ?', 'mcq', '["3, 11, 25","3, 12, 25","2, 11, 25","4, 10, 26"]'::jsonb, 0, '3, 11 et 25 finissent par 3, 1 et 5.', 11),
    ('94fead02-ddb5-5330-907f-1fa1026b5424'::uuid, '126505df-244c-5e83-ba1c-34143e051a22'::uuid, 'Deux nombres pairs ajoutés, ça fait un nombre pair.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Par exemple 4 plus 6, ça fait 10.', 12),
    ('42174397-1127-5874-90c1-fbd1186976a4'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Zoé a 30 images. Elle en donne 12. Il lui en reste combien ?', 'mcq', '["18","42","12","28"]'::jsonb, 0, 'Elle en donne : 30 moins 12, ça fait 18.', 1),
    ('4d1e314b-5ce2-5eec-b877-5d7d41445233'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Il y a 14 filles et 11 garçons. Ça fait combien d’élèves ?', 'mcq', '["25","3","24","15"]'::jsonb, 0, 'On réunit : 14 plus 11, ça fait 25.', 2),
    ('00c34130-4577-5fa6-af21-28161b0ceacf'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Pour 5 sachets de 4 billes, on calcule 5 + 4.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Les sachets sont pareils : 5 fois 4, ça fait 20.', 3),
    ('939ea3c2-0b98-5fd0-be4d-2dd76ef629c4'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Noé a 3 boîtes de 10 crayons. Il a combien de crayons ?', 'mcq', '["30","13","7","300"]'::jsonb, 0, '3 fois 10, ça fait 30.', 4),
    ('60898e32-5306-5c79-b071-910663c9881f'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Quel calcul va avec ce dessin ?
% schema 50 : 20 ; ?', 'mcq', '["50 − 20","50 + 20","20 × 50","20 + 20"]'::jsonb, 0, 'On cherche une partie : 50 moins 20.', 5),
    ('7036d6ee-4dc9-567b-87ca-344d38200f5b'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Lou a 9 ans. Son frère a 6 ans de plus. Il a quel âge ?', 'mcq', '["15 ans","3 ans","14 ans","54 ans"]'::jsonb, 0, 'Six ans de plus : 9 plus 6, ça fait 15.', 6),
    ('fd570c96-06f7-5fc1-86fe-7a009d1b4d13'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Sami a 45 billes. Léo en a 32. Sami en a combien de plus ?', 'mcq', '["13","77","12","23"]'::jsonb, 0, 'On cherche la différence : 45 moins 32, ça fait 13.', 7),
    ('3df152db-058b-5992-9c85-98b25b1c7912'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'On partage 20 cartes entre 4 amis. Chacun en a combien ?', 'mcq', '["5","16","24","4"]'::jsonb, 0, '4 fois 5, ça fait 20. Chacun a 5 cartes.', 8),
    ('0f3b1ff5-55c1-571d-a71f-9cadc969bffe'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Jade a 60 euros. Le vélo coûte 95 euros. Il manque…', 'mcq', '["35 euros","155 euros","45 euros","25 euros"]'::jsonb, 0, '95 moins 60, ça fait 35.', 9),
    ('c9eb60fc-4088-5b0f-adb1-c1a9ecc14759'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Malo a gagné 8 billes. Maintenant il en a 20. Avant, il en avait…', 'mcq', '["12","28","8","18"]'::jsonb, 0, 'Avant, il en avait moins : 20 moins 8, ça fait 12.', 10),
    ('17da20a7-b484-52c6-85be-87201adaf744'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Pour savoir qui a le plus, et de combien, je soustrais.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! La différence, c’est une soustraction.', 11),
    ('0e095ff6-0846-5bf9-a96e-7e12373cfa28'::uuid, '9ca972b3-0a0a-54c2-8d72-77e960b556d9'::uuid, 'Une fleur a 5 pétales. 8 fleurs ont combien de pétales ?', 'mcq', '["40","13","35","45"]'::jsonb, 0, '8 fois 5, ça fait 40.', 12),
    ('865175b2-5194-53e8-8b61-b5eb54710d65'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Awa a 10 billes. Elle en gagne 5, puis 3. Elle en a combien ?', 'mcq', '["18","15","12","13"]'::jsonb, 0, '10 plus 5, ça fait 15. Plus 3 : 18.', 1),
    ('db69cb8b-eba7-548b-aeaf-e72c54273615'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Tom a 20 euros. Il dépense 5 euros, puis 4 euros. Il lui reste…', 'mcq', '["11 euros","15 euros","9 euros","29 euros"]'::jsonb, 0, 'Il dépense 9 euros en tout. 20 moins 9, ça fait 11.', 2),
    ('781bb16e-f810-5852-bc33-5d2109ed1e58'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Certains problèmes ont besoin de deux calculs.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il faut trouver la question cachée.', 3),
    ('8ce1d23f-7f80-5f94-a33f-5b938c0c919b'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, '2 paquets de 6 gâteaux, et 3 gâteaux. Ça fait combien ?', 'mcq', '["15","11","12","18"]'::jsonb, 0, '2 fois 6, ça fait 12. Plus 3 : 15.', 4),
    ('03056b52-defc-5b7c-9337-1b345d4aec7b'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Quelle partie manque ?
% schema 30 : 10 ; 5 ; ?', 'mcq', '["15","25","20","45"]'::jsonb, 0, '10 plus 5, ça fait 15. 30 moins 15 : 15.', 5),
    ('2b9f4cd0-19c3-5ce3-b021-36782d17bc6f'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Dans le bus : 12 personnes. 4 descendent, 6 montent. Il y en a…', 'mcq', '["14","22","10","2"]'::jsonb, 0, '12 moins 4, ça fait 8. Plus 6 : 14.', 6),
    ('ce69feae-7486-50bb-90a1-0d72a952e328'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Lina a 4 sachets de 5 bonbons. Elle en mange 2. Il en reste…', 'mcq', '["18","20","22","7"]'::jsonb, 0, '4 fois 5, ça fait 20. Moins 2 : 18.', 7),
    ('7c477e27-6283-50e5-a3c2-82a4c519a8ec'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Un stylo coûte 2 euros. Adam en achète 3. Il donne 10 euros. On lui rend…', 'mcq', '["4 euros","6 euros","8 euros","5 euros"]'::jsonb, 0, '3 fois 2, ça fait 6. 10 moins 6 : 4 euros.', 8),
    ('6674499f-ffca-5fcb-b2fe-f7efbc3a2d8a'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, '50 élèves : 18 en rouge, 12 en bleu, les autres en vert. Combien en vert ?', 'mcq', '["20","30","32","80"]'::jsonb, 0, '18 plus 12, ça fait 30. 50 moins 30 : 20.', 9),
    ('6c04feb8-ac35-5378-9aad-498accd4e46b'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Pour 3 × 4 + 5, on trouve 17.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 3 fois 4, ça fait 12. Plus 5 : 17.', 10),
    ('edca99e2-9939-548b-a315-1c421293326a'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Zoé a 8 ans. Son frère a 4 ans de plus. À eux deux, ils ont…', 'mcq', '["20 ans","12 ans","16 ans","24 ans"]'::jsonb, 0, 'Son frère a 12 ans. 8 plus 12, ça fait 20.', 11),
    ('e83c3a8d-0163-559a-a94b-ee4e1922c0c2'::uuid, 'b7ab249f-c888-5823-9470-60e1f2a5b397'::uuid, 'Noé lit 10 pages par jour, 5 jours. Le livre a 60 pages. Il a fini.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! 5 fois 10, ça fait 50. Il lui reste 10 pages.', 12),
    ('be68e570-bb37-5dd0-955a-70a586791bc1'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Ce trait mesure combien ?
% regle 5', 'mcq', '["5 cm","4 cm","6 cm","5 m"]'::jsonb, 0, 'On part de 0 et on lit 5 : 5 centimètres.', 1),
    ('b013d721-ca5b-5125-a1a6-130d2c2e96de'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Pour mesurer un crayon, je prends…', 'mcq', '["le centimètre","le mètre","le kilomètre","le kilogramme"]'::jsonb, 0, 'Un crayon est petit : on le mesure en centimètres.', 2),
    ('f31a6d28-3f67-533b-94da-381fb4ba90bc'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, '1 mètre, c’est 100 centimètres.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 1 m = 100 cm.', 3),
    ('f828cf7f-5319-5ad1-a92c-7fa4c010b9b8'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Quelle bande est la plus longue ?
% traits 5 ; 8 ; 3 ; 6', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'B est la plus longue.', 4),
    ('006396f8-69e6-5cc4-a3b0-2f2f5666cf93'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Pour aller de Paris à Lyon, on compte en…', 'mcq', '["kilomètres","centimètres","mètres","litres"]'::jsonb, 0, 'C’est très loin : on compte en kilomètres.', 5),
    ('34de63fc-b18f-5a2e-afe3-518865f245d7'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Une porte mesure 2 kilomètres de haut.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Une porte mesure environ 2 mètres.', 6),
    ('fbba33a6-a241-505a-932b-bb66eea32611'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Ce trait mesure combien ?
% regle 2 9', 'mcq', '["7 cm","9 cm","11 cm","2 cm"]'::jsonb, 0, 'Il va de 2 à 9 : 9 moins 2, ça fait 7.', 7),
    ('6cff0f0a-fbe6-5bc8-bfbc-e196f1be5c81'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, '2 mètres, c’est combien de centimètres ?', 'mcq', '["200","20","2 000","102"]'::jsonb, 0, '1 mètre, c’est 100 cm. 2 mètres, c’est 200 cm.', 8),
    ('5a9a5c84-c4a1-5cee-a134-a8d965ffc33e'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Un ruban mesure 1 m. On coupe 40 cm. Il reste…', 'mcq', '["60 cm","140 cm","40 cm","39 cm"]'::jsonb, 0, '1 m, c’est 100 cm. 100 moins 40, ça fait 60.', 9),
    ('acc2615a-b23f-5d2e-a114-98e9fb5fd6bf'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Quelle longueur est la plus grande ?', 'mcq', '["3 m","250 cm","2 m","99 cm"]'::jsonb, 0, '3 m, c’est 300 cm. C’est plus que 250 cm.', 10),
    ('12080346-4c35-5c01-b6ff-7847a58e1de0'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Awa court 500 m, deux fois. Elle a couru…', 'mcq', '["1 km","2 km","100 m","502 m"]'::jsonb, 0, '500 plus 500, ça fait 1 000 m : c’est 1 km.', 11),
    ('60ed0012-511a-50c9-a353-0d9ed30a53ef'::uuid, '1bf1b9b6-e8af-50cd-8933-8e972d1f9167'::uuid, 'Une fourmi mesure environ 1 cm.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Une fourmi est toute petite : un centimètre au plus.', 12),
    ('561e3d60-2de7-57c0-9b58-07e99188b80f'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Quel objet est le plus lourd ?
% balance livre > bonbon', 'mcq', '["le livre","le bonbon","c’est pareil","on ne sait pas"]'::jsonb, 0, 'La balance descend du côté du livre : il est plus lourd.', 1),
    ('bb871cb9-96a0-523c-8946-afb595919094'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Pour peser un chat, je prends…', 'mcq', '["le kilogramme","le gramme","le mètre","le litre"]'::jsonb, 0, 'Un chat pèse quelques kilogrammes.', 2),
    ('99847e54-fe62-5379-ae46-f9905b1f5df7'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, '1 kg, c’est 1 000 g.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Mille grammes font un kilogramme.', 3),
    ('f142028a-8345-5889-a386-3ba818518c72'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Une lettre pèse environ…', 'mcq', '["20 g","20 kg","2 kg","200 kg"]'::jsonb, 0, 'Une lettre est très légère : 20 grammes.', 4),
    ('f2aa1362-a2c0-51d7-98a1-84422fdeb197'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Quel animal est le plus lourd ?', 'mcq', '["l’éléphant","le chat","la souris","le lapin"]'::jsonb, 0, 'L’éléphant pèse des milliers de kilogrammes !', 5),
    ('ab77e1bf-e80d-5246-b192-acf9b7716dcf'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Un gros ballon est toujours plus lourd qu’une petite pierre.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Le ballon est plein d’air : il est léger.', 6),
    ('4f28c355-8fe2-5687-b9a3-e50041f771c7'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Le paquet pèse combien ?
% balance le paquet : 200 g ; 200 g ; 100 g', 'mcq', '["500 g","300 g","400 g","200 g"]'::jsonb, 0, '200 + 200 + 100 = 500 grammes.', 7),
    ('412a11a5-911b-5c3f-b5fb-2a640afb103c'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Deux paquets de 500 g, ça fait…', 'mcq', '["1 kg","2 kg","500 kg","250 g"]'::jsonb, 0, '500 g plus 500 g, ça fait 1 000 g : 1 kg.', 8),
    ('69c3dfdf-0ceb-53f9-a119-e48865574a62'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Quelle masse est la plus grande ?', 'mcq', '["2 kg","900 g","1 kg","1 500 g"]'::jsonb, 0, '2 kg, c’est 2 000 g : c’est le plus lourd.', 9),
    ('1d0a2839-a94c-519a-9d95-1cc18d709455'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Tom pèse 24 kg. Son cartable pèse 3 kg. Ensemble, ça fait…', 'mcq', '["27 kg","21 kg","54 kg","72 kg"]'::jsonb, 0, '24 plus 3, ça fait 27 kg.', 10),
    ('4df7e04d-9654-54bc-85c6-e306317f9371'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'Un sac pèse 1 kg. On enlève 300 g. Il reste…', 'mcq', '["700 g","300 g","1 300 g","970 g"]'::jsonb, 0, '1 kg, c’est 1 000 g. 1 000 moins 300 : 700 g.', 11),
    ('c36bda2b-9114-5c4c-b9b6-cee87f8f86cc'::uuid, 'ea877efe-b4fe-5865-9bbd-6ddd54b4e90f'::uuid, 'La balance est droite : les deux côtés ont la même masse.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Quand elle ne penche pas, c’est pareil des deux côtés.', 12),
    ('f4539ad4-a71b-52ce-b397-46d757e0e791'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Ça fait combien ?
% monnaie 5€ 2€ 1€', 'mcq', '["8 euros","7 euros","9 euros","3 euros"]'::jsonb, 0, '5 + 2 + 1 = 8 euros.', 1),
    ('dd432f0f-3b6d-577a-8a6c-ffcb0fe78d0e'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, '1 euro, c’est combien de centimes ?', 'mcq', '["100","10","50","1 000"]'::jsonb, 0, 'Un euro, c’est 100 centimes.', 2),
    ('f3eca4ee-fb4f-5981-9b02-d3f045990cec'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, '2 pièces de 50 centimes font 1 euro.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 50 plus 50, ça fait 100 centimes.', 3),
    ('1e0a953b-e228-510d-bc78-dbab1386fe4c'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Ça fait combien ?
% monnaie 20€ 10€ 5€', 'mcq', '["35 euros","30 euros","25 euros","45 euros"]'::jsonb, 0, '20 + 10 + 5 = 35 euros.', 4),
    ('d4ab8aeb-6d61-5281-8c99-85b418ec872b'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, '2 euros et 50 centimes, on l’écrit…
% monnaie 2€ 50c', 'mcq', '["2,50 €","25,0 €","250 €","50,2 €"]'::jsonb, 0, 'Avant la virgule, les euros. Après, les centimes.', 5),
    ('af18f870-6933-53da-bc05-c8879a27eabc'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Trois pièces font toujours plus qu’un billet.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Trois pièces de 1 euro font moins qu’un billet de 5.', 6),
    ('f01c725c-08e0-5557-985c-5a86ae4480e1'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Un livre coûte 7 euros. Tom donne 10 euros. On lui rend…', 'mcq', '["3 euros","7 euros","17 euros","4 euros"]'::jsonb, 0, '10 moins 7, ça fait 3 euros.', 7),
    ('d6052f67-71e7-5b33-bb2c-b7b34ae07067'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Il manque combien pour faire 1 euro ?
% monnaie 50c 20c', 'mcq', '["30 centimes","70 centimes","20 centimes","50 centimes"]'::jsonb, 0, 'On a 70 centimes. 100 moins 70, ça fait 30.', 8),
    ('0585ed2a-2557-5a69-a090-e552c655f5f7'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Avec quoi je peux payer juste 15 euros ?', 'mcq', '["10 € et 5 €","10 € et 10 €","5 € et 5 €","20 € et 5 €"]'::jsonb, 0, '10 plus 5, ça fait 15.', 9),
    ('15526fbe-ddc0-5f59-bb50-e6b047e5ad24'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, '3 croissants à 1 euro et un pain à 2 euros. Ça fait…', 'mcq', '["5 euros","6 euros","3 euros","4 euros"]'::jsonb, 0, '3 fois 1, ça fait 3. Plus 2 : 5 euros.', 10),
    ('31084cdf-6ea6-522c-9fb2-e06a471b11b5'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, 'Awa a 2 euros. Elle achète un bonbon à 50 centimes. Il lui reste…', 'mcq', '["1,50 €","2,50 €","1 €","50 centimes"]'::jsonb, 0, '2 euros moins 50 centimes : 1 euro et 50 centimes.', 11),
    ('28ef5c22-a73a-548a-8663-b12138bab153'::uuid, 'c31d9f79-68cd-500c-942e-0f62b1610561'::uuid, '4 pièces de 20 centimes font 80 centimes.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 4 fois 20, ça fait 80.', 12),
    ('ff7cfd6a-f4bd-5082-97f1-03841bab8fa9'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Quelle heure est-il ?
% horloge 8:00', 'mcq', '["8 heures","12 heures","9 heures","8 h et demie"]'::jsonb, 0, 'La petite aiguille est sur 8, la grande est en haut.', 1),
    ('a7d3b68a-105f-5a4e-83a5-873391272fdc'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Quelle heure est-il ?
% horloge 2:30', 'mcq', '["2 h et demie","3 h et demie","6 heures","2 heures"]'::jsonb, 0, 'La grande est en bas : et demie. La petite a passé le 2.', 2),
    ('e12845c3-69e8-5eb4-827b-6ad6e20f0b74'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Dans une heure, il y a 60 minutes.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 1 heure = 60 minutes.', 3),
    ('5c444d30-fa90-5b12-8c09-3f08ff434015'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Quelle heure est-il ?
% horloge 5:15', 'mcq', '["5 h et quart","3 h et quart","5 h et demie","6 h et quart"]'::jsonb, 0, 'La grande est à droite : et quart. La petite a passé le 5.', 4),
    ('6b4504a0-d305-5f27-9a3f-9d5ae2ae9b13'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'La petite aiguille montre…', 'mcq', '["les heures","les minutes","les secondes","les jours"]'::jsonb, 0, 'La petite aiguille montre les heures.', 5),
    ('5e0e0e3a-e18c-59a2-b64a-595498eb7cfb'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Une demi-heure, c’est 15 minutes.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! C’est 30 minutes. 15 minutes, c’est un quart d’heure.', 6),
    ('2f0c8041-38ae-5e64-bfcd-41cd040c8281'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Quelle heure est-il ?
% horloge 9:45', 'mcq', '["10 h moins le quart","9 h et quart","9 h et demie","10 h et quart"]'::jsonb, 0, 'La grande est à gauche : moins le quart. Bientôt 10 heures !', 7),
    ('efc47582-ea4b-5874-b47e-e7650d8ba3bf'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, '4 heures de l’après-midi, c’est…', 'mcq', '["16 heures","14 heures","4 heures","18 heures"]'::jsonb, 0, '12 plus 4, ça fait 16 heures.', 8),
    ('33d7b8c9-7b61-5077-9d57-85308e74afaf'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Le film commence à 14 h et finit à 16 h. Il dure…', 'mcq', '["2 heures","16 heures","30 heures","1 heure"]'::jsonb, 0, 'De 14 h à 16 h, il y a 2 heures.', 9),
    ('cde82781-86b4-54fe-b574-dfc2929903ca'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Tom part à 8 h et arrive à 8 h 30. Il a mis…', 'mcq', '["une demi-heure","une heure","un quart d’heure","8 heures"]'::jsonb, 0, 'De 8 h à 8 h 30, il y a 30 minutes : une demi-heure.', 10),
    ('c0d7ece2-bd53-559b-af28-59f275cab465'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Il est 17 heures. Dans 1 heure, il sera…', 'mcq', '["18 heures","16 heures","17 h 10","19 heures"]'::jsonb, 0, '17 plus 1, ça fait 18 heures.', 11),
    ('c5312aea-1cc9-5f35-81cd-b09cc4261cd2'::uuid, '549119ce-9492-5801-85e8-5640bccddbfe'::uuid, 'Un jour dure 24 heures.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! De minuit à minuit, il y a 24 heures.', 12),
    ('dd99b266-ce62-5ccb-8404-54001effbc6e'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Quelle figure a 3 côtés ?', 'mcq', '["le triangle","le carré","le rectangle","le cercle"]'::jsonb, 0, 'Tri veut dire trois : le triangle a 3 côtés.', 1),
    ('74a71dd5-f657-51e7-81af-a96795e4ed41'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Quelle est cette figure ?
% forme rectangle nu', 'mcq', '["un rectangle","un carré","un triangle","un cercle"]'::jsonb, 0, 'Il a 2 côtés longs et 2 côtés courts.', 2),
    ('e7aedf12-622e-520a-b87f-094f064f26ef'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Un carré a 4 côtés de la même longueur.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les 4 côtés sont pareils.', 3),
    ('05508434-7460-512c-98d9-5a08f2d4714e'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Un triangle a combien de sommets ?', 'mcq', '["3","4","2","6"]'::jsonb, 0, '3 côtés et 3 sommets.', 4),
    ('3645d5c6-60f3-5b18-ba61-6307b3418cac'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Pour vérifier un angle droit, je prends…', 'mcq', '["l’équerre","le compas","la gomme","la balance"]'::jsonb, 0, 'L’équerre a un angle droit.', 5),
    ('831a1af3-7ce0-5daf-ab80-60d8fe9eff2c'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Un cercle a des côtés droits.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Un cercle est tout rond.', 6),
    ('f5622b41-3a5d-5866-ae39-b4de58f51ef0'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Un triangle rectangle a combien d’angles droits ?', 'mcq', '["1","3","4","0"]'::jsonb, 0, 'Il a un seul angle droit.', 7),
    ('8177ad3e-e8c0-5a9e-8c6e-b6665aae97e4'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Quelle figure est le carré ?
% forme rectangle nu ; triangle nu ; carré nu ; losange nu', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'C a 4 côtés pareils et 4 angles droits.', 8),
    ('e1888d7b-1edd-5b0b-bdc3-fee49887ec84'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Un carré a un côté de 5 cm. Les 3 autres mesurent…', 'mcq', '["5 cm","10 cm","3 cm","20 cm"]'::jsonb, 0, 'Dans un carré, les 4 côtés sont pareils.', 9),
    ('063dfbd5-d0f4-5984-b20f-a20f69290cb1'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'J’ai 4 angles droits, mais pas 4 côtés pareils. Je suis…', 'mcq', '["un rectangle","un carré","un triangle","un cercle"]'::jsonb, 0, 'C’est le rectangle.', 10),
    ('41d80d71-32b3-5701-96f8-7535595afedf'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Avec quoi on trace un cercle ?', 'mcq', '["un compas","une équerre","une règle","des ciseaux"]'::jsonb, 0, 'On trace un cercle avec un compas.', 11),
    ('c598ed8f-9eb2-5318-8467-03728241c121'::uuid, 'c91cbc84-b90e-511c-b114-959e75c8486d'::uuid, 'Un carré penché reste un carré.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Même tourné, il a 4 côtés pareils et 4 angles droits.', 12),
    ('f3d1183c-0336-5a73-a2d0-78b70ca93e39'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Quel est ce solide ?
% solide cube', 'mcq', '["un cube","un carré","un pavé","une boule"]'::jsonb, 0, 'Toutes ses faces sont des carrés : c’est un cube.', 1),
    ('a3a343f7-d8a9-571f-9d71-6232378ad1a7'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Un ballon ressemble à…', 'mcq', '["une boule","un cube","un cône","une pyramide"]'::jsonb, 0, 'Un ballon est tout rond : c’est une boule.', 2),
    ('883d0763-1070-5687-9ea8-d502e75237b4'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Un cube a 6 faces.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Comme un dé, avec 1, 2, 3, 4, 5 et 6.', 3),
    ('794288a6-b911-5bc8-9782-082778daccc4'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Une boîte de céréales ressemble à…', 'mcq', '["un pavé","une boule","un cône","un cylindre"]'::jsonb, 0, 'Ses faces sont des rectangles : c’est un pavé.', 4),
    ('3e9e61f1-03d8-5c45-b267-88c9ea92cafb'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Quel solide a une pointe et un rond en bas ?', 'mcq', '["le cône","la boule","le cube","le pavé"]'::jsonb, 0, 'Comme un cornet de glace : c’est le cône.', 5),
    ('615d55e2-405f-5d83-b69b-c0f29e983310'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Un carré est un solide.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Un carré est plat. Le solide, c’est le cube.', 6),
    ('e1634669-0c95-5ef1-8192-14aba74718b6'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Lequel est la pyramide ?
% solide pavé ; cône ; pyramide ; boule', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'C a des faces en triangle et une pointe.', 7),
    ('ba37315a-e3ae-512d-b97d-ef6064dc1a74'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Un cube a combien de sommets ?', 'mcq', '["8","6","4","12"]'::jsonb, 0, '4 sommets en haut et 4 en bas : 8.', 8),
    ('20b7ddcc-f23f-5d83-bbb1-a053340aa327'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Quelle forme ont les faces d’un cube ?', 'mcq', '["des carrés","des triangles","des ronds","des losanges"]'::jsonb, 0, 'Les 6 faces d’un cube sont des carrés.', 9),
    ('3363b148-883f-5419-a3db-caf77fb613b7'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Le trait entre deux faces s’appelle…', 'mcq', '["une arête","un sommet","une pointe","un angle"]'::jsonb, 0, 'C’est une arête. Un cube en a 12.', 10),
    ('f9fc8074-0be6-54b3-ba3e-1656e6430c5c'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Quel solide roule dans tous les sens ?', 'mcq', '["la boule","le cube","le pavé","la pyramide"]'::jsonb, 0, 'La boule n’a pas de face plate : elle roule partout.', 11),
    ('f4e51081-e4dc-5b57-8152-72420f11998f'::uuid, 'fae72095-3425-5486-a342-3331f1b9a5a8'::uuid, 'Un dé à jouer a la forme d’un cube.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il a 6 faces carrées.', 12),
    ('7a44ca78-6ccf-5156-912c-c1acb47f69aa'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Dans quelle case est le lapin ?
% scene 4x3 repère : lapin c2', 'mcq', '["C2","B2","C3","C1"]'::jsonb, 0, 'La lettre C, puis le chiffre 2.', 1),
    ('3f57109a-bb01-58a5-9c64-1de4574410cb'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Qu’est-ce qu’il y a en A1 ?
% scene 3x3 repère : fleur a1 ; livre c3 ; ballon b2', 'mcq', '["la fleur","le livre","le ballon","rien du tout"]'::jsonb, 0, 'A1, c’est en bas à gauche : la fleur.', 2),
    ('cb5af19c-1eab-539b-a939-8de3a7814952'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Pour aller à gauche, le code est G.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! G comme gauche.', 3),
    ('77e58e96-a67f-5eb5-bb7c-7832d9708507'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Quel chemin a fait le robot ?
% chemin 4x3 : a1 D D D', 'mcq', '["D D D","G G G","H H H","D D H"]'::jsonb, 0, 'Il avance trois fois vers la droite.', 4),
    ('f2fa5942-d7e0-5152-91f5-6c13a421974a'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Quel chemin a fait le robot ?
% chemin 4x4 : a1 H H D', 'mcq', '["H H D","D D H","B B D","H D D"]'::jsonb, 0, 'Deux fois en haut, puis une fois à droite.', 5),
    ('f1ae4b2a-26ad-5eb2-a63b-b6df2a9139e6'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Le code H veut dire : en bas.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! H veut dire en haut. En bas, c’est B.', 6),
    ('d95ccab6-5421-58dd-8594-2560807e0884'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Le robot est en A1. Il fait D D. Il arrive en…', 'mcq', '["C1","B1","A3","D1"]'::jsonb, 0, 'De A, il va en B, puis en C. Il arrive en C1.', 7),
    ('cc97bc80-e014-5e67-a69f-8f66229a37e7'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Quel chemin va du chaton au livre ?
% scene 4x3 repère : chaton a1 ; livre c2', 'mcq', '["D D H","D H H","G G H","D D B"]'::jsonb, 0, 'De A à C : deux fois à droite. De 1 à 2 : une fois en haut.', 8),
    ('b7543bae-337d-5362-adfe-cb4548f907f7'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Qu’est-ce qui est juste au-dessus du canard ?
% scene 3x3 : canard b1 ; pomme b2 ; cadeau a1', 'mcq', '["la pomme","le cadeau","le canard","rien"]'::jsonb, 0, 'La pomme est dans la case du dessus.', 9),
    ('e1096fb6-29ca-5ffd-a950-89e1fc260d67'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Le robot est en B3. Il fait B B. Il arrive en…', 'mcq', '["B1","B5","D3","A3"]'::jsonb, 0, 'Il descend deux fois : de 3 à 1. Il arrive en B1.', 10),
    ('017a8183-bc22-5d67-a444-fe3082e94772'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'Pour revenir après D D, le robot fait…', 'mcq', '["G G","D D","H H","B B"]'::jsonb, 0, 'Le contraire de droite, c’est gauche : G G.', 11),
    ('2e70be65-461b-50fe-b6b0-84ae8d1cc42c'::uuid, 'f0ed117f-f1db-57e8-905c-c9a251902950'::uuid, 'D puis H, ou H puis D : on arrive au même endroit.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les deux chemins arrivent dans la même case.', 12),
    ('611009b5-69b5-5b78-b24b-869d1d20d8b2'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Quel fruit est le préféré ?
% diagramme Pomme=4 ; Fraise=9 ; Poire=2', 'mcq', '["la fraise","la pomme","la poire","on ne sait pas"]'::jsonb, 0, 'La barre de la fraise est la plus haute.', 1),
    ('6083a95f-4c25-5bd7-a8a3-c24cfb4bddb0'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Combien d’enfants aiment le foot ?
% diagramme Foot=7 ; Judo=3 ; Danse=5', 'mcq', '["7","3","5","15"]'::jsonb, 0, 'La barre du foot monte jusqu’à 7.', 2),
    ('c5a46b14-3ac0-5964-9c8d-942939fb7a5f'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Dans un diagramme, la barre la plus haute est le plus grand nombre.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Plus c’est haut, plus il y en a.', 3),
    ('74c6d766-f1b9-5770-9acd-cc9b4b7ae713'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Quel jour il y a eu le moins de livres lus ?
% diagramme Lundi=5 ; Mardi=2 ; Jeudi=8', 'mcq', '["mardi","lundi","jeudi","samedi"]'::jsonb, 0, 'La barre de mardi est la plus petite.', 4),
    ('6e5645b8-4bfa-5703-b4b0-ed7fae977acb'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Combien de billes bleues ?
% diagramme Rouge=6 ; Bleu=10 ; Vert=4', 'mcq', '["10","6","4","20"]'::jsonb, 0, 'La barre bleue monte jusqu’à 10.', 5),
    ('5fb3e042-0066-5c39-8fd8-20eef674faad'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Il y a plus de chats que de chiens.
% diagramme Chats=3 ; Chiens=6', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! 3 chats et 6 chiens : il y a plus de chiens.', 6),
    ('3233be87-48fa-5e0a-b812-3a053b33f7d5'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Combien d’enfants en tout ?
% diagramme Filles=12 ; Garçons=10', 'mcq', '["22","12","10","2"]'::jsonb, 0, '12 plus 10, ça fait 22.', 7),
    ('c551b4e4-db75-5040-8bb6-0ff56502f6e4'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Awa a combien de points de plus que Tom ?
% diagramme Awa=9 ; Tom=5 ; Lou=7', 'mcq', '["4","14","2","9"]'::jsonb, 0, '9 moins 5, ça fait 4.', 8),
    ('c8119a77-dc23-56fa-a4f2-803cdf4b58e2'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Qui a deux fois plus de billes que Léo ?
% diagramme Léo=4 ; Inès=8 ; Noé=6', 'mcq', '["Inès","Noé","Léo","personne"]'::jsonb, 0, 'Le double de 4, c’est 8 : c’est Inès.', 9),
    ('80dfa530-28b0-5f28-a26d-0cf1353069ff'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Combien de gâteaux vendus samedi et dimanche ?
% diagramme Ven=3 ; Sam=8 ; Dim=7', 'mcq', '["15","18","10","11"]'::jsonb, 0, '8 plus 7, ça fait 15.', 10),
    ('eb269f85-4cd2-59fd-a2ef-b6cbe84397bd'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Deux animaux ont le même nombre de votes.
% diagramme Chat=5 ; Lion=7 ; Ours=5', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Le chat et l’ours ont 5 votes.', 11),
    ('609f778e-b0f8-5a27-bb1f-d5e0b0ab9080'::uuid, '96dddadb-676e-5b88-852c-b2eddcaf2451'::uuid, 'Il manque combien de votes au bleu pour rattraper le vert ?
% diagramme Bleu=3 ; Vert=10', 'mcq', '["7","13","10","3"]'::jsonb, 0, '10 moins 3, ça fait 7.', 12)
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
   WHERE s.slug IN ('maths', 'maths', 'maths');
  SELECT count(*) INTO n_vides FROM public.subjects s
   WHERE s.slug IN ('maths', 'maths', 'maths')
     AND NOT EXISTS (SELECT 1 FROM public.chapters c WHERE c.subject_id = s.id);
  IF n_vides > 0 THEN
    RAISE EXCEPTION 'Migration 668 incomplète : % matiere(s) encore sans chapitre', n_vides;
  END IF;
  RAISE NOTICE 'Migration 668 OK : % chapitres sur les matieres visees.', n_chap;
END $$;
