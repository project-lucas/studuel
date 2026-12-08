-- =============================================================================
-- Studuel — Migration 665 : LE CP EN MATHS
--
-- ⚠️ FICHIER GÉNÉRÉ — ne pas éditer à la main.
--    Source : scripts/contenu/*.mjs
--    Regénérer : node scripts/seed-contenu.mjs --num 665 --modules maths-cp,maths-cp-a,maths-cp-b --titre "LE CP EN MATHS"
--
-- Le primaire, lot CP : les nombres jusqu’à 100, comparer, le rang, les tables d’addition, les doubles.
-- Le primaire, lot CP : additions, soustractions, problèmes, mesures, géométrie, données.
-- Premier contenu du PRIMAIRE : les matières du CP sont ouvertes depuis la 241,
-- sans un seul chapitre. Cette fiche est le modèle de la série.
--
-- Cette migration apporte : 22 chapitres, 22 leçons,
-- 22 quiz et 264 questions, sur 3 matières.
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
    ('d45fc677-4fd6-5351-b0e8-4cdb83a32b4a'::uuid, 'maths', 'CP', 'Les nombres jusqu’à 20', 1, 'Nombres entiers'),
    ('03ba8969-080e-53bf-9e2e-02a3b74e7919'::uuid, 'maths', 'CP', 'Dizaines et unités', 2, 'Nombres entiers'),
    ('8197650e-c520-5a61-a522-d351cd907991'::uuid, 'maths', 'CP', 'Les nombres jusqu’à 59', 3, 'Nombres entiers'),
    ('8d046cbc-e123-5060-8f09-6745b0a71752'::uuid, 'maths', 'CP', 'Les nombres jusqu’à 100', 4, 'Nombres entiers'),
    ('55e4e092-bdfd-55f8-9b0f-ba5954556bef'::uuid, 'maths', 'CP', 'Comparer et ranger', 5, 'Nombres entiers'),
    ('42b17a9e-7d5f-5c1e-bff5-1860195a0ed2'::uuid, 'maths', 'CP', 'Le rang', 6, 'Nombres entiers'),
    ('faf7ee01-16ff-59fe-9c4d-4ed978d3b5a9'::uuid, 'maths', 'CP', 'Les tables d’addition', 7, 'Calcul mental'),
    ('d52487f2-9977-54a0-b124-165a9af0e936'::uuid, 'maths', 'CP', 'Doubles et moitiés', 8, 'Calcul mental'),
    ('ef069b54-c866-5ca5-8a7b-44abe568f1c3'::uuid, 'maths', 'CP', 'Ajouter 10, ajouter 9', 10, 'Calcul mental'),
    ('83f22f30-e17a-50e2-a020-ee019dc289a4'::uuid, 'maths', 'CP', 'Additionner', 11, 'Opérations'),
    ('9e9e7a70-ff89-50d7-8aa6-2517009d5301'::uuid, 'maths', 'CP', 'Soustraire', 12, 'Opérations'),
    ('77e4e2d5-0c32-5992-8d2e-550906e743b1'::uuid, 'maths', 'CP', 'Le sens de la multiplication', 13, 'Opérations'),
    ('2ce60290-cea2-5066-91f7-b2f349b1e172'::uuid, 'maths', 'CP', 'Résoudre un problème', 14, 'Problèmes'),
    ('4e99b46e-3b4f-5c50-b655-998e3dbfcf06'::uuid, 'maths', 'CP', 'Les longueurs', 15, 'Grandeurs et mesures'),
    ('e47d9bfa-a958-5e23-9657-6585d19c1994'::uuid, 'maths', 'CP', 'Les masses', 16, 'Grandeurs et mesures'),
    ('2d1cd12e-2735-5cba-93f8-413a217717fa'::uuid, 'maths', 'CP', 'La monnaie', 17, 'Grandeurs et mesures'),
    ('215f6644-eca4-54c6-925c-6be387478b89'::uuid, 'maths', 'CP', 'L’heure', 18, 'Grandeurs et mesures'),
    ('2d97c5bf-b247-569a-890d-8cde6f7334f8'::uuid, 'maths', 'CP', 'Les formes', 19, 'Géométrie'),
    ('7dd311c5-3395-5c0b-b7b6-d9137dab4734'::uuid, 'maths', 'CP', 'Les solides', 20, 'Géométrie'),
    ('490300f8-3ee7-5f3b-b2b9-5676f35da550'::uuid, 'maths', 'CP', 'Se repérer', 21, 'Géométrie'),
    ('e777dfdb-1ea5-5d32-9a8a-633a05164101'::uuid, 'maths', 'CP', 'Tableaux et diagrammes', 22, 'Données'),
    ('ebe86e30-d699-5db7-bf10-9ff533066fd9'::uuid, 'maths', 'CP', 'Les compléments à 10', 9, 'Calcul mental')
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
    ('d45fc677-4fd6-5351-b0e8-4cdb83a32b4a'::uuid, 'Nombres entiers'),
    ('03ba8969-080e-53bf-9e2e-02a3b74e7919'::uuid, 'Nombres entiers'),
    ('8197650e-c520-5a61-a522-d351cd907991'::uuid, 'Nombres entiers'),
    ('8d046cbc-e123-5060-8f09-6745b0a71752'::uuid, 'Nombres entiers'),
    ('55e4e092-bdfd-55f8-9b0f-ba5954556bef'::uuid, 'Nombres entiers'),
    ('42b17a9e-7d5f-5c1e-bff5-1860195a0ed2'::uuid, 'Nombres entiers'),
    ('faf7ee01-16ff-59fe-9c4d-4ed978d3b5a9'::uuid, 'Calcul mental'),
    ('d52487f2-9977-54a0-b124-165a9af0e936'::uuid, 'Calcul mental'),
    ('ef069b54-c866-5ca5-8a7b-44abe568f1c3'::uuid, 'Calcul mental'),
    ('83f22f30-e17a-50e2-a020-ee019dc289a4'::uuid, 'Opérations'),
    ('9e9e7a70-ff89-50d7-8aa6-2517009d5301'::uuid, 'Opérations'),
    ('77e4e2d5-0c32-5992-8d2e-550906e743b1'::uuid, 'Opérations'),
    ('2ce60290-cea2-5066-91f7-b2f349b1e172'::uuid, 'Problèmes'),
    ('4e99b46e-3b4f-5c50-b655-998e3dbfcf06'::uuid, 'Grandeurs et mesures'),
    ('e47d9bfa-a958-5e23-9657-6585d19c1994'::uuid, 'Grandeurs et mesures'),
    ('2d1cd12e-2735-5cba-93f8-413a217717fa'::uuid, 'Grandeurs et mesures'),
    ('215f6644-eca4-54c6-925c-6be387478b89'::uuid, 'Grandeurs et mesures'),
    ('2d97c5bf-b247-569a-890d-8cde6f7334f8'::uuid, 'Géométrie'),
    ('7dd311c5-3395-5c0b-b7b6-d9137dab4734'::uuid, 'Géométrie'),
    ('490300f8-3ee7-5f3b-b2b9-5676f35da550'::uuid, 'Géométrie'),
    ('e777dfdb-1ea5-5d32-9a8a-633a05164101'::uuid, 'Données'),
    ('ebe86e30-d699-5db7-bf10-9ff533066fd9'::uuid, 'Calcul mental')
  ) AS v(id, theme)
 WHERE c.id = v.id AND c.theme IS DISTINCT FROM v.theme;

-- 2. Leçons ----------------------------------------------------------------
INSERT INTO public.lessons (id, chapter_id, title, content, position) VALUES
  ('a4253df9-b3e6-51d1-8532-c687f74eefab', 'd45fc677-4fd6-5351-b0e8-4cdb83a32b4a', 'Dix et encore un peu', E'Tu sais compter jusqu’à 10 ? On continue !\n\n## Dix, et après ?\nVoici **10** ronds et encore **3** ronds.\n\n% boite 10+3\n\n= 10 + 3 = 13\n\nOn dit **treize**.\n\n## Les noms à connaître\n| J’ai | Ça s’appelle |\n| 10 + 1 | onze |\n| 10 + 2 | douze |\n| 10 + 3 | treize |\n| 10 + 4 | quatorze |\n| 10 + 5 | quinze |\n| 10 + 6 | seize |\n\nAprès, c’est facile : dix-sept, dix-huit, dix-neuf, **vingt** !\n\n% droite 10 20 1 nombres\n\n!> 10 + 6, ce n’est pas 106. C’est 16 !\n\n> De 11 à 19, il y a toujours 10, et encore un peu.', 1),
  ('d21646dd-4d4c-5e81-942f-a64247922481', '03ba8969-080e-53bf-9e2e-02a3b74e7919', 'Les paquets de dix', E'Tom a plein de cubes. Pour compter vite, il fait des **paquets de 10**.\n\n## Dizaines et unités\nUn paquet de 10, c’est une **dizaine**. Les cubes tout seuls, ce sont les **unités**.\n\n% blocs 23\n\nIci, il y a **2 dizaines** et **3 unités**.\n\n= 10 + 10 + 3 = 23\n\n## Dans un nombre\nÀ gauche, on écrit les dizaines. À droite, on écrit les unités.\n\n% numeration 23\n\n!> 23 et 32, ce n’est pas pareil ! 32, c’est 3 dizaines et 2 unités.\n\n% blocs 32\n\n> Une dizaine, c’est 10. Dans 23, il y a 2 dizaines et 3 unités.', 1),
  ('8f225efe-7566-5d27-ad61-12d53250f1ab', '8197650e-c520-5a61-a522-d351cd907991', 'Quatre familles de nombres', E'Tu connais 20. Voici la suite !\n\n## Les familles\n| Famille | C’est |\n| 20 | 2 dizaines |\n| 30 | 3 dizaines |\n| 40 | 4 dizaines |\n| 50 | 5 dizaines |\n\nDans la famille de 30, il y a 31, 32, 33… jusqu’à 39.\n\n% blocs 36\n\n3 dizaines et 6 unités, c’est **36**.\n\n## On change de famille\nAprès 39, vient **40**. On a une dizaine de plus !\n\n% droite 35 45 1 nombres\n\n!> Après 29, on ne dit pas « vingt-dix ». On dit trente !\n\n> Vingt, trente, quarante, cinquante : ce sont les dizaines.', 1),
  ('9459e690-d022-53f0-b266-81c2eca71812', '8d046cbc-e123-5060-8f09-6745b0a71752', 'En route vers cent', E'Après 59, ça devient rigolo !\n\n## De 60 à 79\nAprès 69, on garde **soixante**. On ajoute 10, 11, 12…\n\n= 60 + 10 = 70\n\n= 60 + 15 = 75\n\n% blocs 75\n\n75, c’est 7 dizaines et 5 unités.\n\n## De 80 à 99\nAprès 89, on garde **quatre-vingt**. On ajoute 10, 11, 12…\n\n= 80 + 10 = 90\n\n= 80 + 13 = 93\n\n% blocs 93\n\n## Et voilà 100 !\n10 dizaines, ça fait **cent**.\n\n!> Dans 75, on entend soixante. Mais on écrit un 7 !\n\n> 70, c’est 60 et 10. 90, c’est 80 et 10.', 1),
  ('3d5a8bdb-8bd4-55d3-a46f-111ae3f58eed', '55e4e092-bdfd-55f8-9b0f-ba5954556bef', 'La bouche du crocodile', E'Tom a 34 billes. Lina a 28 billes. Qui en a le plus ?\n\n## D’abord les dizaines\n% blocs 34\n\n% blocs 28\n\n34 a **3 dizaines**. 28 a **2 dizaines**. 34 est plus grand !\n\n= 34 > 28\n\nLe signe, c’est la bouche d’un crocodile. Elle mange le plus grand.\n\n## Puis les unités\n52 et 57 ont 5 dizaines. On regarde les unités : 2 est plus petit que 7.\n\n= 52 < 57\n\n## Ranger\nDu plus petit au plus grand :\n\n~ 15 → 28 → 34\n\n!> 19 a un grand 9. Mais 21 a plus de dizaines : 21 gagne !\n\n> Je regarde d’abord les dizaines, puis les unités.', 1),
  ('15fa8a56-b89c-5519-a733-32fa31d068ad', '42b17a9e-7d5f-5c1e-bff5-1860195a0ed2', 'Qui est premier ?', E'Les jetons font la course. La flèche montre le départ de la file.\n\n## À quelle place ?\n% file rouge bleu vert jaune violet\n\nLe rouge est **premier**. Le bleu est **deuxième**. Le vert est **troisième**.\n\nLe violet est cinquième. Il est aussi **dernier** !\n\n## Combien devant ?\n% file bleu bleu bleu jaune bleu bleu\n\nLe jaune est **quatrième**. Devant lui, il y a **3** jetons.\n\n!> Le quatrième a 3 jetons devant lui, pas 4 !\n\n> Premier, deuxième, troisième : je compte depuis le départ.', 1),
  ('1c7a7338-7d29-5d16-b48f-e1f0651217d2', 'faf7ee01-16ff-59fe-9c4d-4ed978d3b5a9', 'Deux dés à additionner', E'Tom lance deux dés. Il fait **4** et **3**.\n\n## Ajouter\n% objets bille 4+3\n\nOn part du plus grand : 4. Puis on avance de 3 : 5, 6, 7.\n\n= 4 + 3 = 7\n\n## Dans les deux sens\n4 + 3 et 3 + 4, c’est **pareil** ! Tu apprends deux calculs d’un coup.\n\n## Passer par 10\nPour 8 + 5, on remplit d’abord la boîte de 10.\n\n% boite 8+5\n\n~ 8 + 2 = 10 → 10 + 3 = 13\n\n!> Pour 8 + 3, ne compte pas le 8. On dit : 9, 10, 11.\n\n> Je pars du plus grand. Je passe par 10.', 1),
  ('26021a7f-741e-58d7-a9f7-6fc0cf00e86e', 'd52487f2-9977-54a0-b124-165a9af0e936', 'Tout va par deux', E'Deux mains, deux pieds, deux yeux : tout va par deux !\n\n## Le double\nLe **double**, c’est deux fois le même nombre.\n\n% objets fleur 4+4\n\n= 4 + 4 = 8\n\nLe double de 4, c’est **8**.\n\n## La moitié\nPour trouver la **moitié**, on fait deux parts pareilles.\n\n% objets cookie 2x3\n\nVoici 6 cookies en deux parts. La moitié de 6, c’est **3**.\n\n## À savoir par cœur\n| Nombre | Son double |\n| 5 | 10 |\n| 6 | 12 |\n| 7 | 14 |\n| 8 | 16 |\n| 9 | 18 |\n\n!> Le double de 5, ce n’est pas 5 + 2. C’est 5 + 5 !\n\n> Le double : deux fois. La moitié : deux parts pareilles.', 1),
  ('3073b7f0-5d04-52bc-a4d8-e8bdf33cc322', 'ef069b54-c866-5ca5-8a7b-44abe568f1c3', 'Le tour de magie du 10', E'Voici un tour de magie. Il marche avec tous les nombres !\n\n## Ajouter 10\nAjouter 10, c’est mettre **une dizaine de plus**. Les unités ne bougent pas.\n\n% blocs 34\n\n= 34 + 10 = 44\n\nEnlever 10, c’est une dizaine **de moins**.\n\n= 34 − 10 = 24\n\n## Ajouter 9\n9, c’est presque 10. J’ajoute 10, puis j’enlève 1.\n\n~ 34 + 10 = 44 → 44 − 1 = 43\n\n% droite 34 44 1 nombres : 43\n\n= 34 + 9 = 43\n\n!> 34 + 10, ce n’est pas 35 ! On ajoute une dizaine entière.\n\n> Ajouter 10 : une dizaine de plus. Ajouter 9 : plus 10, moins 1.', 1),
  ('e91652df-bb54-5409-8e11-e734e645413a', '83f22f30-e17a-50e2-a020-ee019dc289a4', 'Tout le monde dans le bus', E'Dans le bus, il y a 23 enfants. 14 enfants montent. Ça fait combien ?\n\n## Par paquets de 10\n% blocs 23\n\n% blocs 14\n\n- Les dizaines ensemble : 20 + 10 = **30**.\n- Les unités ensemble : 3 + 4 = **7**.\n\n= 23 + 14 = 37\n\n## Quand ça dépasse 10\nOn calcule 28 + 5. Les unités font 13. Avec 10 unités, on fabrique **une dizaine** !\n\n~ 8 + 5 = 13 → 20 + 13 = 33\n\n!> On n’ajoute pas une dizaine avec une unité. 22 + 3, c’est 25 !\n\n> Les unités ensemble. Les dizaines ensemble.', 1),
  ('33325d85-e191-5a86-ae3c-af05b67ba303', '9e9e7a70-ff89-50d7-8aa6-2517009d5301', 'Il en reste combien ?', E'Il y a 9 cookies. Miam, Tom en mange 4 !\n\n## Enlever\n% objets cookie 9-4\n\nIl reste **5** cookies. Le petit trait veut dire **moins**.\n\n= 9 − 4 = 5\n\n## Reculer\nPour 12 − 3, on part de 12. On recule de 3 cases : 11, 10, 9.\n\n% droite 5 15 1 nombres : 12 9\n\n= 12 − 3 = 9\n\n## Chercher l’ami\nPour 10 − 7, je cherche l’ami de 7. C’est **3** !\n\n!> Quand tu recules, ne compte pas le départ.\n\n> Soustraire, c’est enlever. Il en reste moins.', 1),
  ('0044d794-0879-5621-a04e-94a48e8b10b1', '77e4e2d5-0c32-5992-8d2e-550906e743b1', 'Des paquets tous pareils', E'Zoé fait trois bouquets. Dans chaque bouquet, il y a 4 fleurs.\n\n## Tant de fois\n% objets fleur 3x4\n\nIl y a **3 fois 4** fleurs.\n\n= 4 + 4 + 4 = 12\n\nÇa fait 12 fleurs.\n\n## Partager\nOn a 12 billes pour 3 enfants. On donne **autant** à chacun.\n\n% schema 12 : 4 ; 4 ; 4\n\nChaque enfant reçoit **4** billes.\n\n!> 3 fois 4, ce n’est pas 3 + 4. C’est 4 + 4 + 4 !\n\n> Des paquets pareils : on ajoute le même nombre plusieurs fois.', 1),
  ('51ce8bf2-4f78-51c0-90d6-3c7d3e28f53d', '2ce60290-cea2-5066-91f7-b2f349b1e172', 'Une histoire et une question', E'Un problème, c’est une petite histoire. À la fin, il y a une question.\n\n## On cherche le tout\nTom a 5 billes rouges et 3 billes bleues. Il a combien de billes ?\n\n% schema ? : 5 ; 3\n\nOn cherche **le tout**. On ajoute.\n\n= 5 + 3 = 8\n\n## On cherche une partie\nIl y a 10 élèves, dont 6 filles. Il y a combien de garçons ?\n\n% schema 10 : 6 ; ?\n\nOn connaît le tout. On enlève.\n\n= 10 − 6 = 4\n\n!> Lis bien la question ! C’est elle qui dit quoi chercher.\n\n> Le tout : j’ajoute. Une partie : j’enlève.', 1),
  ('7dbf356b-4acb-5679-852d-2d633e852212', '4e99b46e-3b4f-5c50-b655-998e3dbfcf06', 'Long ou court ?', E'Qui a le plus long ruban ?\n\n## Comparer\nOn met les rubans au même départ.\n\n% traits 4 ; 9 ; 6\n\nLe ruban B est le plus **long**. Le ruban A est le plus **court**.\n\n## Mesurer\nAvec la règle, on mesure en **centimètres**. On pose le **0** au début du trait.\n\n% regle 6\n\nCe trait mesure **6 centimètres**. On écrit 6 cm.\n\nPour une grande chose, on prend le **mètre**. Dans un mètre, il y a **100** centimètres !\n\n!> Sur la règle, on part de 0, pas de 1.\n\n> Une gomme : en centimètres. Une maison : en mètres.', 1),
  ('4899e4b5-5bf6-5cb9-8653-f69334e4681b', 'e47d9bfa-a958-5e23-9657-6585d19c1994', 'Lourd ou léger ?', E'Le cadeau ou la fraise : qui est le plus lourd ? La balance va le dire !\n\n## La balance penche\n% balance cadeau > fraise\n\nLe cadeau descend. Il est **plus lourd**. La fraise monte. Elle est **plus légère**.\n\n## La balance est droite\n% balance livre : pomme ; pomme ; pomme\n\nLe livre pèse **autant** que les 3 pommes. C’est pareil !\n\n!> Un gros ballon de plage est plus léger qu’un petit caillou. Gros ne veut pas dire lourd !\n\n> Ce qui descend est plus lourd. Ce qui monte est plus léger.', 1),
  ('4d4c2322-0b8e-506b-9178-0f16408a0b15', '2d1cd12e-2735-5cba-93f8-413a217717fa', 'À la boulangerie', E'À la boulangerie, on paie avec des **euros**.\n\n## Les billets et les pièces\n% monnaie 10€ 5€ 2€ 1€\n\nLe billet de 10 euros vaut autant que **2 billets de 5**.\n\n## Compter l’argent\nOn commence par le plus grand.\n\n% monnaie 10€ 5€ 2€ 2€\n\n~ 10 → 15 → 17 → 19\n\nIl y a **19 euros**.\n\n## Rendre la monnaie\nUn gâteau coûte 7 euros. Je donne 10 euros. On me rend **3 euros**.\n\n!> Une pièce de 2 euros, ça compte pour 2, pas pour 1 !\n\n> D’abord les billets, puis les pièces.', 1),
  ('75158498-0963-596b-9985-3554b659a72e', '215f6644-eca4-54c6-925c-6be387478b89', 'La petite et la grande aiguille', E'Regarde bien l’horloge. Elle a deux aiguilles.\n\n## Lire l’heure\nLa **petite** aiguille montre les heures. La **grande** est sur le 12 : l’heure est pile !\n\n% horloge 3:00\n\nLa petite est sur le 3. Il est **3 heures**.\n\n## Dans la journée\n% horloge 8:00 ; 12:00\n\nL’horloge A dit 8 heures : on part à l’école. L’horloge B dit 12 heures : c’est **midi**, on mange !\n\n!> La grande aiguille sur le 12 ne veut pas dire 12 heures. Regarde la petite !\n\n> La petite aiguille dit l’heure.', 1),
  ('47f7e2a9-e58d-5520-9cb1-adc9d6785267', '2d97c5bf-b247-569a-890d-8cde6f7334f8', 'Des formes partout', E'Une fenêtre, une roue, une pizza : il y a des formes partout !\n\n## Quatre formes\n% forme carré nu ; rectangle nu ; triangle nu ; cercle\n\nA est un **carré**. B est un **rectangle**. C est un **triangle**. D est un **disque**.\n\n## Côtés et sommets\nUn **côté**, c’est un trait droit. Un **sommet**, c’est un coin.\n\n| Forme | Côtés | Sommets |\n| triangle | 3 | 3 |\n| carré | 4 | 4 |\n| rectangle | 4 | 4 |\n\n% forme triangle rectangle nu ; triangle isocèle nu\n\nCes deux formes ont 3 côtés. Ce sont des triangles !\n\n!> Un carré penché reste un carré.\n\n> Carré : 4 côtés pareils. Triangle : 3 côtés. Disque : tout rond.', 1),
  ('e64927e1-dd33-5bdb-9fdf-18dddd7f4441', '7dd311c5-3395-5c0b-b7b6-d9137dab4734', 'Ça roule ou pas ?', E'Un dé, une boîte, un ballon : on peut les prendre en main. Ce sont des **solides**.\n\n## Leurs noms\n% solide cube ; pavé ; boule\n\nA est un **cube**, comme un dé. B est un **pavé**, comme une boîte. C est une **boule**, comme un ballon.\n\n% solide cylindre ; cône\n\nA est un **cylindre**, comme un rouleau. B est un **cône**, comme un cornet de glace.\n\n## Les faces\nUne **face**, c’est un côté plat. Le cube a **6 faces** carrées. Le pavé a 6 faces aussi.\n\n!> La boule n’a pas de face plate. C’est pour ça qu’elle roule !\n\n> Cube et pavé : 6 faces. Boule : zéro face plate.', 1),
  ('961c3a63-ea7e-5374-ab35-c22f2315f5d7', '490300f8-3ee7-5f3b-b2b9-5676f35da550', 'Où est le chat ?', E'Le chat est au milieu. Regarde autour de lui !\n\n## Autour du chat\n% scene 3x3 : chaton b2 ; ballon b3 ; canard b1 ; pomme a2 ; livre c2\n\nLe ballon est **au-dessus** du chat. Le canard est **en dessous**. La pomme est **à gauche**. Le livre est **à droite**.\n\n## Avancer\nOn suit les flèches, case par case.\n\n% chemin 4x3 : a1 D D H\n\nOn part du rond rouge. On va **2 cases à droite**, puis **1 case en haut**.\n\n!> Ne compte pas la case de départ !\n\n> Gauche, droite, au-dessus, en dessous : je regarde bien.', 1),
  ('e3e24397-25b3-505e-ab19-c7bd9a4b1a0d', 'e777dfdb-1ea5-5d32-9a8a-633a05164101', 'Le goûter préféré', E'Quel est le goûter préféré de la classe ? On a compté !\n\n## Le tableau\n| Goûter | Enfants |\n| pomme | 4 |\n| gâteau | 7 |\n| yaourt | 5 |\n\n7 enfants préfèrent le **gâteau**.\n\n## Le diagramme\nVoici les mêmes nombres, avec des **barres**.\n\n% diagramme Pomme=4 ; Gâteau=7 ; Yaourt=5\n\nLa barre du gâteau est la plus haute. Le gâteau gagne !\n\n% diagramme Soleil=8 ; Pluie=3\n\nIci, il y a plus de jours de soleil que de pluie.\n\n!> Suis bien le trait, du haut de la barre jusqu’au nombre.\n\n> Plus la barre est haute, plus le nombre est grand.', 1),
  ('49a37908-89b0-5c91-bbee-122d63e715c6', 'ebe86e30-d699-5db7-bf10-9ff533066fd9', 'Les amis de 10', E'Regarde tes mains. Tu as **10 doigts** !\n\n## Combien il manque ?\nLève **7 doigts**. Compte les doigts baissés : il y en a **3**.\n\n% boite 7+3\n\n= 7 + 3 = 10\n\nIl manque **3** pour aller de 7 à 10. On dit que 7 et 3 sont **amis**.\n\n## Les amis de 10\n| J’ai | Il manque | Ça fait 10 |\n| ●●●●● ●●●● | ○ | 9 + 1 = 10 |\n| ●●●●● ●●● | ○○ | 8 + 2 = 10 |\n| ●●●●● ●● | ○○○ | 7 + 3 = 10 |\n| ●●●●● ● | ○○○○ | 6 + 4 = 10 |\n| ●●●●● | ○○○○○ | 5 + 5 = 10 |\n\n## Dans les deux sens\n7 et 3, ça fait **10**. Et 3 et 7, ça fait **10** aussi !\n\n% boite 3+7\n\n!> Pour aller de 7 à 10, ne compte pas le 7. On dit : 8, 9, 10. Ça fait 3.\n\n> Les amis de 10 : 9 et 1, 8 et 2, 7 et 3, 6 et 4, 5 et 5.', 1)
ON CONFLICT DO NOTHING;

-- 3. Quiz ------------------------------------------------------------------
-- Double garde : ON CONFLICT (id) protège du rejeu, et le NOT EXISTS protège
-- la leçon d’un SECOND quiz venu d’ailleurs — le hub de leçon lit son quiz en
-- .maybeSingle(), deux quiz feraient lever « multiple rows » à de vrais élèves.
INSERT INTO public.quizzes (id, title, subject, grade_level, chapter, is_free, lesson_id)
SELECT v.id, v.title, v.subject, v.grade_level, v.chapter, true, l.id
  FROM (VALUES
    ('69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Quiz — Dix et encore un peu', 'Maths', 'CP', 'Les nombres jusqu’à 20', 'a4253df9-b3e6-51d1-8532-c687f74eefab'::uuid),
    ('e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Quiz — Les paquets de dix', 'Maths', 'CP', 'Dizaines et unités', 'd21646dd-4d4c-5e81-942f-a64247922481'::uuid),
    ('25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Quiz — Quatre familles de nombres', 'Maths', 'CP', 'Les nombres jusqu’à 59', '8f225efe-7566-5d27-ad61-12d53250f1ab'::uuid),
    ('5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, 'Quiz — En route vers cent', 'Maths', 'CP', 'Les nombres jusqu’à 100', '9459e690-d022-53f0-b266-81c2eca71812'::uuid),
    ('2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Quiz — La bouche du crocodile', 'Maths', 'CP', 'Comparer et ranger', '3d5a8bdb-8bd4-55d3-a46f-111ae3f58eed'::uuid),
    ('6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Quiz — Qui est premier ?', 'Maths', 'CP', 'Le rang', '15fa8a56-b89c-5519-a733-32fa31d068ad'::uuid),
    ('e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, 'Quiz — Deux dés à additionner', 'Maths', 'CP', 'Les tables d’addition', '1c7a7338-7d29-5d16-b48f-e1f0651217d2'::uuid),
    ('919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Quiz — Tout va par deux', 'Maths', 'CP', 'Doubles et moitiés', '26021a7f-741e-58d7-a9f7-6fc0cf00e86e'::uuid),
    ('4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, 'Quiz — Le tour de magie du 10', 'Maths', 'CP', 'Ajouter 10, ajouter 9', '3073b7f0-5d04-52bc-a4d8-e8bdf33cc322'::uuid),
    ('791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, 'Quiz — Tout le monde dans le bus', 'Maths', 'CP', 'Additionner', 'e91652df-bb54-5409-8e11-e734e645413a'::uuid),
    ('cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, 'Quiz — Il en reste combien ?', 'Maths', 'CP', 'Soustraire', '33325d85-e191-5a86-ae3c-af05b67ba303'::uuid),
    ('ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, 'Quiz — Des paquets tous pareils', 'Maths', 'CP', 'Le sens de la multiplication', '0044d794-0879-5621-a04e-94a48e8b10b1'::uuid),
    ('2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Quiz — Une histoire et une question', 'Maths', 'CP', 'Résoudre un problème', '51ce8bf2-4f78-51c0-90d6-3c7d3e28f53d'::uuid),
    ('f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Quiz — Long ou court ?', 'Maths', 'CP', 'Les longueurs', '7dbf356b-4acb-5679-852d-2d633e852212'::uuid),
    ('bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Quiz — Lourd ou léger ?', 'Maths', 'CP', 'Les masses', '4899e4b5-5bf6-5cb9-8653-f69334e4681b'::uuid),
    ('44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Quiz — À la boulangerie', 'Maths', 'CP', 'La monnaie', '4d4c2322-0b8e-506b-9178-0f16408a0b15'::uuid),
    ('18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Quiz — La petite et la grande aiguille', 'Maths', 'CP', 'L’heure', '75158498-0963-596b-9985-3554b659a72e'::uuid),
    ('f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Quiz — Des formes partout', 'Maths', 'CP', 'Les formes', '47f7e2a9-e58d-5520-9cb1-adc9d6785267'::uuid),
    ('68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Quiz — Ça roule ou pas ?', 'Maths', 'CP', 'Les solides', 'e64927e1-dd33-5bdb-9fdf-18dddd7f4441'::uuid),
    ('a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Quiz — Où est le chat ?', 'Maths', 'CP', 'Se repérer', '961c3a63-ea7e-5374-ab35-c22f2315f5d7'::uuid),
    ('ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Quiz — Le goûter préféré', 'Maths', 'CP', 'Tableaux et diagrammes', 'e3e24397-25b3-505e-ab19-c7bd9a4b1a0d'::uuid),
    ('ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, 'Quiz — Les amis de 10', 'Maths', 'CP', 'Les compléments à 10', '49a37908-89b0-5c91-bbee-122d63e715c6'::uuid)
  ) AS v(id, title, subject, grade_level, chapter, lesson_id)
  JOIN public.lessons l ON l.id = v.lesson_id
 WHERE NOT EXISTS (SELECT 1 FROM public.quizzes qz WHERE qz.lesson_id = l.id)
ON CONFLICT (id) DO NOTHING;

-- 4. Questions -------------------------------------------------------------
INSERT INTO public.quiz_questions (id, quiz_id, question, kind, options, correct_index, explanation, position)
SELECT v.id, v.quiz_id, v.question, v.kind, v.options, v.correct_index, v.explanation, v.position
  FROM (VALUES
    ('b35b152c-b07b-5b42-a0b9-ab56356731b1'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Il y a combien de ronds ?
% boite 10+3', 'mcq', '["13","12","14","3"]'::jsonb, 0, '10 et encore 3, ça fait 13.', 1),
    ('06a7b112-3c13-5675-8337-cb21c9823707'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Quel nombre vient juste après 15 ?', 'mcq', '["16","14","17","5"]'::jsonb, 0, 'On dit : 14, 15, 16.', 2),
    ('1a139b7b-5a9f-5c68-aabe-cb41b100ac66'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, '10 + 4 = 14', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 10 et 4, ça fait 14.', 3),
    ('6b0b16fc-4957-56c4-981f-a14ae9197ae5'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Il y a combien de pommes ?
% objets pomme 12', 'mcq', '["12","11","13","10"]'::jsonb, 0, 'Deux paquets de 5, ça fait 10. Et encore 2 : ça fait 12.', 4),
    ('9a252cc2-2f88-5acc-aa98-0e9dfc9af00d'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, '10 + ___ = 17', 'mcq', '["7","6","17","8"]'::jsonb, 0, '17, c’est 10 et 7.', 5),
    ('3ba93300-c69d-5d91-97fb-5f1045059c0b'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Quel nombre vient juste avant 12 ?', 'mcq', '["11","13","10","2"]'::jsonb, 0, 'On dit : 10, 11, 12. Juste avant 12, il y a 11.', 6),
    ('7ed77f01-dcec-5bba-98ff-3be786ff695e'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Quel nombre se cache ?
% droite 10 20 1 : 14=?', 'mcq', '["14","13","15","4"]'::jsonb, 0, 'On part de 10 et on avance : 11, 12, 13, 14.', 7),
    ('bbe11949-b093-560c-a77f-b45c0c43020d'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Je suis entre 18 et 20. Je suis quel nombre ?', 'mcq', '["19","17","21","8"]'::jsonb, 0, 'On dit : 18, 19, 20. Entre les deux, il y a 19.', 8),
    ('43cb57f9-510a-5753-b0be-eba2f989f978'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, '10 + 6 = 106', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 10 + 6 = 16. Dix et six, c’est seize.', 9),
    ('9355dfca-1f41-537e-b5ff-004162309bdb'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Zoé a 10 billes. Elle en gagne 5. Elle a combien de billes ?', 'mcq', '["15","105","14","5"]'::jsonb, 0, '10 + 5 = 15 billes.', 10),
    ('e13ee77d-b009-51f5-8200-1adcec2d8ca3'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'On compte à l’envers : 20, 19, ___, 17.', 'mcq', '["18","16","21","15"]'::jsonb, 0, 'À l’envers, on dit : 20, 19, 18, 17.', 11),
    ('97794e74-9ac1-598e-93cb-d1f74044817e'::uuid, '69b54a02-ca37-516e-8764-0283271f5435'::uuid, 'Il manque combien de ronds pour faire 20 ?
% boite 16', 'mcq', '["4","5","6","3"]'::jsonb, 0, 'Il y a 16 ronds. On compte : 17, 18, 19, 20. Il en manque 4.', 12),
    ('c1213ccd-7b83-5d56-8006-89e9ad08eb80'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Quel nombre on voit ?
% blocs 34', 'mcq', '["34","43","7","30"]'::jsonb, 0, 'Il y a 3 dizaines et 4 unités. Ça fait 34.', 1),
    ('f834a7f4-62da-50da-b508-e128057b2af0'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Une dizaine, c’est combien ?', 'mcq', '["10","1","20","100"]'::jsonb, 0, 'Une dizaine, c’est un paquet de 10.', 2),
    ('eac694c9-ba91-5602-8dee-49f5becbdfc4'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Dans 25, il y a 2 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 25, c’est 2 dizaines et 5 unités.', 3),
    ('3ef7d6aa-cc88-530a-a85c-51e5e4045446'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Dans 47, quel est le chiffre des unités ?', 'mcq', '["7","4","47","11"]'::jsonb, 0, 'Les unités sont à droite. C’est le 7.', 4),
    ('74ad29ee-85c0-5250-bc9e-090a95eca3c5'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, '3 dizaines et 5 unités, ça fait ___.', 'mcq', '["35","53","8","30"]'::jsonb, 0, '3 dizaines, c’est 30. Avec 5 unités : 35.', 5),
    ('1e9a3654-5e0f-584e-8f5f-518e6ce5f1df'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Dans 18, il y a 8 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il y a 1 dizaine et 8 unités.', 6),
    ('9f89f8a4-d86d-5fc3-9896-bc399510b78b'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Quel nombre on voit ?
% blocs 40', 'mcq', '["40","4","14","44"]'::jsonb, 0, 'Il y a 4 dizaines et zéro unité. Ça fait 40.', 7),
    ('b622f786-41fe-52c9-868d-29008926c375'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Lina a 2 paquets de 10 images et 6 images. Ça fait combien ?', 'mcq', '["26","62","18","8"]'::jsonb, 0, '2 paquets de 10, c’est 20. Et 6 de plus : 26.', 8),
    ('b8f294b0-2c58-5db3-b9c4-c6e7a3d65c61'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, '50 + 2 = ___', 'mcq', '["52","502","25","70"]'::jsonb, 0, '5 dizaines et 2 unités, ça fait 52.', 9),
    ('e65e1d92-8150-5a02-9665-5cef95fc1509'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Quel nombre a 4 dizaines et 1 unité ?', 'mcq', '["41","14","40","5"]'::jsonb, 0, '4 dizaines et 1 unité, ça fait 41.', 10),
    ('bd4756ee-05b1-5aa1-9884-dd46ffa55778'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, 'Avec 30 bonbons, on fait combien de paquets de 10 ?', 'mcq', '["3","30","10","4"]'::jsonb, 0, '10, 20, 30 : ça fait 3 paquets.', 11),
    ('fdbbc4c6-476b-5f3b-a928-d579c5ad7d32'::uuid, 'e32490ff-ea2b-56ef-a7f1-790a08436a41'::uuid, '10 unités, c’est pareil qu’une dizaine.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Avec 10 unités, on fait un paquet : une dizaine.', 12),
    ('d07a01bb-f9e6-53cc-ad34-2bc83fd87610'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Quel nombre on voit ?
% blocs 45', 'mcq', '["45","54","40","9"]'::jsonb, 0, 'Il y a 4 dizaines et 5 unités. Ça fait 45.', 1),
    ('78ca296d-e41b-56fe-9c92-cc943a8ca398'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Quel nombre vient juste après 29 ?', 'mcq', '["30","28","20","39"]'::jsonb, 0, 'Après 29, on change de famille : 30 !', 2),
    ('45ff393c-2ff5-5553-98f8-c1a89e4a3d27'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, '40, c’est 4 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 10, 20, 30, 40 : ça fait 4 dizaines.', 3),
    ('c78d9a4b-3a4e-5291-9022-0ea2af948467'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, '30 + 8 = ___', 'mcq', '["38","308","83","11"]'::jsonb, 0, '3 dizaines et 8 unités, ça fait 38.', 4),
    ('0ce487e0-cdf1-5191-8717-aa23ec3e2cf3'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Quel nombre vient juste avant 50 ?', 'mcq', '["49","51","40","59"]'::jsonb, 0, 'On dit : 48, 49, 50. Juste avant, il y a 49.', 5),
    ('12f13909-45de-5a21-ba0e-9bc76e1d5e45'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Juste après 39, il y a 50.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, juste après 39, il y a 40.', 6),
    ('d4db3a9d-fa80-5a3b-a802-53f5ef4e9e62'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Quel nombre se cache ?
% droite 30 40 1 : 34=?', 'mcq', '["34","33","35","4"]'::jsonb, 0, 'On part de 30 : 31, 32, 33, 34.', 7),
    ('d12d3287-2689-52ca-99be-27881767f1ab'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'On compte : 52, 53, ___, 55.', 'mcq', '["54","56","50","45"]'::jsonb, 0, 'On dit : 52, 53, 54, 55.', 8),
    ('a1bc6ae8-e6d6-5560-be1b-6ccf2d6e5f0d'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Je suis entre 40 et 50. J’ai 7 unités. Je suis quel nombre ?', 'mcq', '["47","37","57","74"]'::jsonb, 0, '4 dizaines et 7 unités, c’est 47.', 9),
    ('e2167ae9-98f6-5f3d-91aa-7a5be102f774'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'On compte de 10 en 10 : 20, 30, 40, 50.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On ajoute une dizaine à chaque fois.', 10),
    ('a4d247de-fb6b-590b-8d1d-965171f32982'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, '15, 25, 35 : quel nombre vient après ?', 'mcq', '["45","36","40","55"]'::jsonb, 0, 'On ajoute 10 à chaque fois. 35 + 10 = 45.', 11),
    ('3eeab4dc-f2c4-57f1-a335-3434939a53fd'::uuid, '25c84d31-af4c-5393-87f7-605852171f8b'::uuid, 'Tom a 5 billets de 10 euros et 4 euros. Il a combien d’euros ?', 'mcq', '["54","45","9","504"]'::jsonb, 0, '5 billets de 10, c’est 50. Et 4 de plus : 54 euros.', 12),
    ('8be003e8-9edd-5c11-9649-5253daace32e'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, 'Quel nombre on voit ?
% blocs 72', 'mcq', '["72","62","27","70"]'::jsonb, 0, 'Il y a 7 dizaines et 2 unités. Ça fait 72.', 1),
    ('ae2d0580-f844-55e3-b443-ca58bee3926b'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, '60 + 10 = ___', 'mcq', '["70","61","80","610"]'::jsonb, 0, '60 et 10, ça fait 70.', 2),
    ('bc200d5a-68f8-5d15-95b5-1212a08fe77d'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, 'Quel nombre vient juste après 79 ?', 'mcq', '["80","78","70","89"]'::jsonb, 0, 'On dit : 78, 79, 80.', 3),
    ('db9a1055-9b7d-53f4-a35d-beeb75079966'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, '90, c’est 9 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Dans 90, il y a 9 paquets de 10.', 4),
    ('041ab655-792a-5620-9000-b85208e9dc2c'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, 'Quel nombre vient juste avant 100 ?', 'mcq', '["99","98","90","101"]'::jsonb, 0, 'Juste avant 100, il y a 99.', 5),
    ('c317ae6c-e682-5474-943c-0cd305adae46'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, 'Dans 84, il y a 4 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, il y a 8 dizaines et 4 unités.', 6),
    ('95b53040-6b56-5c25-a126-936bdcec126d'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, '80 + 15 = ___', 'mcq', '["95","85","815","90"]'::jsonb, 0, '80 + 10 = 90. Et 5 de plus : 95.', 7),
    ('063502ae-4962-5ac4-a70c-df168ebdd7c0'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, 'Quel nombre on voit ?
% blocs 96', 'mcq', '["96","86","69","15"]'::jsonb, 0, 'Il y a 9 dizaines et 6 unités. Ça fait 96.', 8),
    ('6ea3433c-a645-5b03-84cf-48c3a277f6d2'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, '60, 70, 80 : quel nombre vient après ?', 'mcq', '["90","81","100","85"]'::jsonb, 0, 'On ajoute 10 à chaque fois. 80 + 10 = 90.', 9),
    ('25ecb5b8-411b-56bb-ac0d-a79e3074c822'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, '60 + 14 = 64', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 60 + 10 = 70. Et 4 de plus : 74.', 10),
    ('4156b39c-cfc0-5e43-bf1a-22f98c86cf93'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, '100, c’est 10 dizaines.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Dix paquets de 10, ça fait 100.', 11),
    ('4a936612-0a73-55bc-9468-37fe5431e004'::uuid, '5cd38116-c8f1-57c8-b494-7285154c4153'::uuid, 'Je suis entre 70 et 80. J’ai 8 unités. Je suis quel nombre ?', 'mcq', '["78","87","68","88"]'::jsonb, 0, '7 dizaines et 8 unités, c’est 78.', 12),
    ('ec92df45-2686-56c1-9ec1-f8b24b7426db'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Quel est le plus grand nombre ?', 'mcq', '["52","25","49","50"]'::jsonb, 0, '52 a 5 dizaines, comme 50. Mais il a 2 unités de plus.', 1),
    ('b5259411-8aae-55a1-acb6-f0238ac308d5'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, '34 ___ 43', 'mcq', '["<",">","=","+"]'::jsonb, 0, '34 a 3 dizaines, 43 en a 4. 34 est plus petit que 43.', 2),
    ('c2974caf-eb88-5c3d-bdaf-922978c5b2e5'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, '17 est plus petit que 71.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 17 a 1 dizaine. 71 a 7 dizaines.', 3),
    ('3761fa87-2633-5272-8d1e-7305c675c470'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Quel est le plus petit nombre ?', 'mcq', '["18","81","28","80"]'::jsonb, 0, '18 a une seule dizaine. C’est le plus petit.', 4),
    ('4d54d933-b67c-55c0-9742-a4d1f01f6a07'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Quelle lettre montre le plus grand nombre ?
% droite 0 20 1 : 3=A 8=B 12=C 17=D', 'mcq', '["D","A","B","C"]'::jsonb, 0, 'Plus on va vers la droite, plus le nombre est grand. C’est D.', 5),
    ('e2f627df-040a-5ec0-a96f-dd56047de3a2'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, '56 > 65', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 56 a 5 dizaines. 65 en a 6 : 65 est plus grand.', 6),
    ('c8194c3c-bd39-5d42-850e-8725a98aca7b'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Range du plus petit au plus grand.', 'mcq', '["12, 21, 30","30, 21, 12","21, 12, 30","12, 30, 21"]'::jsonb, 0, '12 a 1 dizaine, 21 en a 2, 30 en a 3.', 7),
    ('f8bb438d-750f-5591-8362-3e7c3a5b16eb'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, '67 ___ 63', 'mcq', '[">","<","=","+"]'::jsonb, 0, 'Les dizaines sont pareilles. 7 unités, c’est plus que 3.', 8),
    ('4af0d664-6082-58e3-b48a-772f0e08e4d9'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Quel nombre est entre 45 et 55 ?', 'mcq', '["50","40","60","44"]'::jsonb, 0, '50 est plus grand que 45 et plus petit que 55.', 9),
    ('7be85e7f-2110-5761-bc63-ee8d11a20480'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Tom a 38 images. Lina en a 41. Zoé en a 29. Qui en a le plus ?', 'mcq', '["Lina","Tom","Zoé","Tom et Zoé"]'::jsonb, 0, '41 a 4 dizaines : c’est le plus grand nombre.', 10),
    ('d59c5924-0fb4-5216-8370-460c0168cfc0'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Range du plus grand au plus petit.', 'mcq', '["76, 67, 60","60, 67, 76","67, 76, 60","76, 60, 67"]'::jsonb, 0, 'D’abord 76, puis 67, et enfin 60.', 11),
    ('37b35ab7-999f-5040-aefc-cea999830722'::uuid, '2d0cddf4-38c3-5749-9efb-ca0c1b84b2e7'::uuid, 'Quel nombre montre la lettre A ?
% droite 40 50 1 : 46=A', 'mcq', '["46","45","47","6"]'::jsonb, 0, 'On part de 40 et on avance : 41, 42, 43, 44, 45, 46.', 12),
    ('bedae543-3284-5b8d-a239-8096569bb2ed'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Quelle couleur est deuxième ?
% file rouge bleu vert jaune', 'mcq', '["Bleu","Rouge","Vert","Jaune"]'::jsonb, 0, 'On part de la flèche. Rouge premier, bleu deuxième.', 1),
    ('04c6cb6d-44c6-5a8d-a2af-eed28e0b3312'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Quelle couleur est première ?
% file vert orange bleu rouge', 'mcq', '["Vert","Rouge","Orange","Bleu"]'::jsonb, 0, 'Juste après la flèche, il y a le vert.', 2),
    ('95aa9ed7-cf8f-521d-a6bb-7848c19e564c'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Juste après le troisième, il y a le quatrième.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Après 3, il y a 4.', 3),
    ('1e85fc91-4180-570e-8b0e-d62b1ddb3ce1'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Le jeton jaune est à quelle place ?
% file bleu rouge vert bleu jaune rouge', 'mcq', '["Cinquième","Quatrième","Sixième","Deuxième"]'::jsonb, 0, 'On compte depuis la flèche : le jaune est le cinquième.', 4),
    ('b9327694-99cd-5ece-8faa-9fe8f17349e7'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Juste avant le dixième, il y a le ___.', 'mcq', '["neuvième","onzième","huitième","dernier"]'::jsonb, 0, 'Juste avant 10, il y a 9. Donc le neuvième.', 5),
    ('14be9ed3-3b3f-514d-bb32-432dadb6e544'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Le dernier est devant tout le monde.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, le dernier est tout au bout. Devant, c’est le premier.', 6),
    ('f0207a22-c8d1-5718-aae6-972be852828b'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Awa est sixième. Il y a combien d’enfants devant elle ?', 'mcq', '["5","6","7","4"]'::jsonb, 0, 'Devant le sixième, il y a 5 enfants.', 7),
    ('382330d2-684e-5b3e-8b31-c966ee8dba29'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Il y a combien de jetons devant le rouge ?
% file bleu vert bleu vert bleu vert bleu rouge vert', 'mcq', '["7","8","6","1"]'::jsonb, 0, 'Le rouge est huitième. Devant lui, il y a 7 jetons.', 8),
    ('7c39e13a-fa13-54f5-bce8-4d48968d095e'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Quelle couleur vient après ?
% file rouge bleu bleu rouge bleu bleu rouge ?', 'mcq', '["Bleu","Rouge","Vert","Jaune"]'::jsonb, 0, 'C’est toujours un rouge, puis deux bleus. Après le rouge : bleu.', 9),
    ('444723d4-c6c0-5e4d-8981-949f53e6ff86'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Dans une file de 8 enfants, le huitième est le dernier.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Après le huitième, il n’y a personne.', 10),
    ('044643d3-46cb-5692-919d-bf5901518462'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Dans une course, Sami double le deuxième. Il devient…', 'mcq', '["deuxième","premier","troisième","dernier"]'::jsonb, 0, 'Sami prend la place du deuxième. Le premier est encore devant !', 11),
    ('458f1218-b64a-596c-af9f-db2b98aa670a'::uuid, '6232971d-fc04-579a-80e0-2e413871ae0b'::uuid, 'Il y a 4 enfants devant Lou. Lou est à quelle place ?', 'mcq', '["Cinquième","Quatrième","Troisième","Sixième"]'::jsonb, 0, 'Après 4 enfants, on est cinquième.', 12),
    ('a5e87097-3865-5ff4-bfd2-44a571180a81'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, '4 + 3 = ___', 'mcq', '["7","6","8","43"]'::jsonb, 0, 'On part de 4 : 5, 6, 7. Ça fait 7.', 1),
    ('b5bf747b-d292-5624-9f56-9608e8e5a22f'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, 'Ça fait combien de billes en tout ?
% objets bille 5+4', 'mcq', '["9","8","10","54"]'::jsonb, 0, '5 + 4 = 9 billes.', 2),
    ('68fb89f9-060f-53c0-a0d2-00f906379966'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, '2 + 7, c’est pareil que 7 + 2.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Dans les deux sens, ça fait 9.', 3),
    ('54e525c0-d0a1-5da7-b248-d53499be1025'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, '6 + 2, ça fait combien ?', 'mcq', '["8","7","9","62"]'::jsonb, 0, 'On part de 6 : 7, 8. Ça fait 8.', 4),
    ('4e453c17-20bc-5d31-b81a-d5ebb6b035e5'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, '3 + 5, ça fait combien ?', 'mcq', '["8","7","9","6"]'::jsonb, 0, 'C’est pareil que 5 + 3. On dit : 6, 7, 8.', 5),
    ('cdec4f69-2744-5b79-a087-37bb0abfe07d'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, '5 + 4 = 10', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 5 + 4 = 9. Pour faire 10, il faut 5 + 5.', 6),
    ('ad5de10a-7f65-596b-8af2-8b02a138bc63'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, 'Il y a combien de ronds ?
% boite 9+4', 'mcq', '["13","12","14","5"]'::jsonb, 0, 'Une boîte pleine, c’est 10. Et encore 3 : 13.', 7),
    ('f44db904-73e3-545a-a51c-66c1d9987cb3'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, '7 + 6 = ___', 'mcq', '["13","12","14","76"]'::jsonb, 0, '7 + 3 = 10. Et encore 3 : 13.', 8),
    ('05a11159-85c6-5e8b-9009-48f0e932b277'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, 'Quel calcul fait 11 ?', 'mcq', '["6 + 5","6 + 6","7 + 3","8 + 2"]'::jsonb, 0, '6 + 5 = 11. Les autres font 10 ou 12.', 9),
    ('87401a6a-cb60-5ddc-948d-7064a8f6a1dc'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, 'Zoé lance deux dés. Elle fait 6 et 4. Ça fait combien ?', 'mcq', '["10","9","11","64"]'::jsonb, 0, '6 et 4 sont amis : 6 + 4 = 10.', 10),
    ('9ab00909-bfdb-5cad-a090-d0131f58b571'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, '8 + 7 = 15', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 8 + 2 = 10. Et encore 5 : 15.', 11),
    ('c3705ecd-f241-507e-97f5-ea8b1862ab4c'::uuid, 'e6fa50b1-869b-5c9a-ac27-58521604c752'::uuid, 'Tom a 7 billes. Il en gagne 4, puis 2. Il a combien de billes ?', 'mcq', '["13","11","12","9"]'::jsonb, 0, '7 + 4 = 11. Puis 11 + 2 = 13.', 12),
    ('e9876625-16d4-55f5-b8ef-0b4baf841b08'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Le double de 3, c’est combien ?', 'mcq', '["6","5","9","33"]'::jsonb, 0, '3 + 3 = 6.', 1),
    ('33cb16c8-6ddc-56af-be93-8b49cf17ce4b'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'La moitié de 8, c’est combien ?', 'mcq', '["4","6","16","2"]'::jsonb, 0, 'On fait deux parts pareilles : 4 et 4.', 2),
    ('7e6f0217-4486-5a58-b63d-06e5dc047198'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Le double de 5, c’est 10.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 5 + 5 = 10.', 3),
    ('6fd481bc-9374-5652-8fcf-525e9b8d291f'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Tom mange la moitié des fraises. Il en mange combien ?
% objets fraise 10', 'mcq', '["5","10","2","6"]'::jsonb, 0, 'Il y a 10 fraises. La moitié de 10, c’est 5.', 4),
    ('41eb1a81-2573-53dd-955f-3c9c32ba9924'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, '7 + 7 = ___', 'mcq', '["14","12","15","77"]'::jsonb, 0, 'Le double de 7, c’est 14.', 5),
    ('cb77cb9b-eab6-5c21-bc89-6a02b55da5c0'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'La moitié de 4, c’est 8.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 8, c’est le double de 4. La moitié de 4, c’est 2.', 6),
    ('9a7aa1b0-5a86-5464-b547-e11ae6d7254a'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Le double d’un nombre, c’est 12. Quel est ce nombre ?', 'mcq', '["6","24","10","5"]'::jsonb, 0, '6 + 6 = 12. Le nombre, c’est 6.', 7),
    ('6b26c095-378b-59e8-be00-cab1c243c283'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Lina a 8 billes. Sami en a le double. Sami a combien de billes ?', 'mcq', '["16","10","4","14"]'::jsonb, 0, 'Le double de 8, c’est 8 + 8 = 16.', 8),
    ('062b18fb-9662-5c5f-9601-811e82d9ec64'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, '20 élèves font deux équipes pareilles. Une équipe a combien d’élèves ?', 'mcq', '["10","20","40","12"]'::jsonb, 0, 'La moitié de 20, c’est 10.', 9),
    ('47622e2b-c42e-50c7-9a66-3d834840e226'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'On double les canards. Ça fait combien de canards ?
% objets canard 9', 'mcq', '["18","11","9","16"]'::jsonb, 0, 'Il y a 9 canards. 9 + 9 = 18.', 10),
    ('c8e8cd1b-b8af-52ca-8c23-b9b0d06b8e7c'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Le double de 10, c’est pareil que la moitié de 40.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 10 + 10 = 20. Et la moitié de 40, c’est 20.', 11),
    ('2c5e22fb-e0fb-509d-8727-c8d70553544d'::uuid, '919b0698-dd9c-59d9-b034-dd1d463caa62'::uuid, 'Zoé a 14 bonbons. Elle en donne la moitié. Il lui en reste combien ?', 'mcq', '["7","12","28","8"]'::jsonb, 0, 'La moitié de 14, c’est 7. Il lui reste 7 bonbons.', 12),
    ('3bfa31a3-d2a8-5a4e-8295-eb292a4c72c3'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, '25 + 10 = ___', 'mcq', '["35","26","15","125"]'::jsonb, 0, 'Une dizaine de plus : 25 devient 35.', 1),
    ('fb10630b-d68f-59d5-acd8-2a2b7d325d32'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, 'On ajoute une dizaine. Ça fait combien ?
% blocs 42', 'mcq', '["52","43","62","32"]'::jsonb, 0, 'Il y a 42. Avec une dizaine de plus, ça fait 52.', 2),
    ('57c237cf-7f36-59f6-a5a2-a0fe55c43fd3'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, '50 + 10 = 60', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 5 dizaines et 1 dizaine, ça fait 6 dizaines.', 3),
    ('b63e389d-41ba-5e8b-96a3-721162a9a141'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, '47 − 10, ça fait combien ?', 'mcq', '["37","46","57","40"]'::jsonb, 0, 'Une dizaine de moins : 47 devient 37.', 4),
    ('093149fd-1701-52fc-aa98-ca45168ced72'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, '8 + 10, ça fait combien ?', 'mcq', '["18","81","9","108"]'::jsonb, 0, '10 et 8, ça fait 18.', 5),
    ('2ad68968-b2dc-584e-8899-a5a98dbbdffe'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, '63 + 10 = 64', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 63 + 10 = 73. On ajoute une dizaine, pas une unité.', 6),
    ('1d0fd501-bfe0-50b2-b52e-2ae6f3a6ff9b'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, '15 + 9 = ___', 'mcq', '["24","25","26","14"]'::jsonb, 0, '15 + 10 = 25. On enlève 1 : 24.', 7),
    ('40270aed-2aeb-54c5-81c3-524d5c9bace3'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, '36 + 9, ça fait combien ?', 'mcq', '["45","46","44","27"]'::jsonb, 0, '36 + 10 = 46. On enlève 1 : 45.', 8),
    ('37d71421-a18c-5c36-8092-cb3d50a2b2b9'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, 'Pour aller de 27 à 37, on ajoute combien ?', 'mcq', '["10","9","11","1"]'::jsonb, 0, 'Il y a une dizaine de plus. On ajoute 10.', 9),
    ('f5f2c3af-c10d-5f12-aa72-10938dbceec7'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, 'Pour ajouter 9, je peux ajouter 10, puis enlever 1.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est plus rapide, et ça marche toujours.', 10),
    ('39fcb067-2c80-5ecf-8fc1-3ec3926a68c5'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, 'Tom a 42 images. Il en gagne 20. Il a combien d’images ?', 'mcq', '["62","44","52","22"]'::jsonb, 0, '2 dizaines de plus : 42 + 20 = 62.', 11),
    ('2155188b-7f22-515c-9e08-2957433d0639'::uuid, '4d2d8a30-7a91-557c-8819-11e4ce4cacb8'::uuid, 'On enlève 2 dizaines. Il reste combien ?
% blocs 58', 'mcq', '["38","56","78","48"]'::jsonb, 0, 'Il y a 58. Avec 2 dizaines de moins, il reste 38.', 12),
    ('316d2abd-e847-5214-82a9-f36c679a4678'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '20 + 30 = ___', 'mcq', '["50","5","23","60"]'::jsonb, 0, '2 dizaines et 3 dizaines, ça fait 5 dizaines : 50.', 1),
    ('68fb4ac9-a971-5746-837d-4e259071c055'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '12 + 5, ça fait combien ?', 'mcq', '["17","62","16","57"]'::jsonb, 0, '2 + 5 = 7. La dizaine ne bouge pas : 17.', 2),
    ('2df5980e-c767-5c77-b8d2-cec1ad7fb909'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '30 + 4 = 34', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 3 dizaines et 4 unités.', 3),
    ('79ff2add-18be-5865-baa1-6053ee60bbb7'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, 'Il y a combien d’étoiles en tout ?
% objets etoile 8+6', 'mcq', '["14","13","15","86"]'::jsonb, 0, '8 + 2 = 10. Et encore 4 : 14.', 4),
    ('92ce147c-f45b-5694-9515-f080abfa9a2c'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '41 + 8, ça fait combien ?', 'mcq', '["49","48","59","418"]'::jsonb, 0, '1 + 8 = 9. Les dizaines ne bougent pas : 49.', 5),
    ('c1a42489-3b2b-5b69-915a-d2289e61800a'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '22 + 3 = 52', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, le 3, ce sont des unités. 22 + 3 = 25.', 6),
    ('56a86219-7c8f-50c2-a7e8-5351c8d5f805'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '23 + 14 = ___', 'mcq', '["37","36","47","73"]'::jsonb, 0, '20 + 10 = 30. 3 + 4 = 7. Ça fait 37.', 7),
    ('68013499-594f-5e96-8e96-e304934242f3'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '28 + 5, ça fait combien ?', 'mcq', '["33","23","32","213"]'::jsonb, 0, '28 + 2 = 30. Et encore 3 : 33.', 8),
    ('c1ca3f77-3e1e-5a14-99d3-a2b2f2ba1e5d'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, 'Il y a 35 enfants. 20 autres arrivent. Ça fait combien d’enfants ?', 'mcq', '["55","37","45","15"]'::jsonb, 0, '3 dizaines et 2 dizaines : 5 dizaines. Ça fait 55.', 9),
    ('cb52c501-0580-5b63-bd9a-cfd22b9baaf9'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, '16 + 16 = 32', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 10 + 10 = 20 et 6 + 6 = 12. 20 + 12 = 32.', 10),
    ('86f308a9-e1bb-5c38-a2fa-f5fec947d344'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, 'On ajoute 12. Ça fait combien ?
% blocs 37', 'mcq', '["49","39","48","57"]'::jsonb, 0, '30 + 10 = 40. 7 + 2 = 9. Ça fait 49.', 11),
    ('3e43a7a4-db15-5631-bd86-c41a018a7ecb'::uuid, '791066e3-eb8d-5fd5-abc3-899c550b4701'::uuid, 'Lina a 27 perles. Elle en trouve 15. Elle a combien de perles ?', 'mcq', '["42","32","312","41"]'::jsonb, 0, '20 + 10 = 30. 7 + 5 = 12. 30 + 12 = 42.', 12),
    ('f3033b99-16c6-5964-95f2-c036c6e79ce5'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, 'Il reste combien de cookies ?
% objets cookie 8-3', 'mcq', '["5","11","6","3"]'::jsonb, 0, 'Il y avait 8 cookies. On en barre 3. Il en reste 5.', 1),
    ('05303bd2-3312-5420-afe5-73703380a8e8'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '7 − 2 = ___', 'mcq', '["5","9","4","6"]'::jsonb, 0, 'On recule de 2 : 6, 5. Il reste 5.', 2),
    ('e6d16110-0586-5ea9-b8e5-2b27488bf63d'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '10 − 5 = 5', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 5 et 5 sont amis pour faire 10.', 3),
    ('db9b1b9f-ea62-5cbf-a942-a40737d49809'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '6 − 6, ça fait combien ?', 'mcq', '["0","12","6","1"]'::jsonb, 0, 'On enlève tout. Il ne reste rien : 0.', 4),
    ('54d4ae5b-c22a-59c0-bcf1-8e44e09f6308'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '9 − 1, ça fait combien ?', 'mcq', '["8","10","7","9"]'::jsonb, 0, 'Juste avant 9, il y a 8.', 5),
    ('58a46a45-378a-5973-88a4-59f281f97d20'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '8 − 2 = 10', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, ça, c’est 8 + 2. Mais 8 − 2 = 6.', 6),
    ('f1df71af-f363-5988-bb95-868e7e116b27'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '12 − 3 = ___', 'mcq', '["9","15","10","8"]'::jsonb, 0, 'On recule de 3 : 11, 10, 9.', 7),
    ('fadf94b2-e980-5634-9247-09276ba9ed1e'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '20 − 4, ça fait combien ?', 'mcq', '["16","24","14","17"]'::jsonb, 0, 'On recule de 4 : 19, 18, 17, 16.', 8),
    ('d43f27fe-9de3-5eed-922d-ba076023bbf8'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, 'Tom a 15 billes. Il en perd 5. Il lui reste combien de billes ?', 'mcq', '["10","20","9","11"]'::jsonb, 0, '15 − 5 = 10 billes.', 9),
    ('29418706-111d-5226-8966-dc0489fbb5fa'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, 'On enlève 2 dizaines et 1 unité. Il reste combien ?
% blocs 45', 'mcq', '["24","66","25","34"]'::jsonb, 0, '4 dizaines moins 2, il en reste 2. 5 unités moins 1, il en reste 4.', 10),
    ('2a3967b4-2b28-5f16-bd9b-41d371aca34f'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, '11 − 9 = 2', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! De 9 à 11, il y a 2.', 11),
    ('3d45f251-8ffd-5e73-a56c-88174f42bfd7'::uuid, 'cb2e7a16-a157-5062-b8ab-7ea72e89c14d'::uuid, 'Zoé avait 13 bonbons. Il lui en reste 8. Elle en a mangé combien ?', 'mcq', '["5","21","6","4"]'::jsonb, 0, 'De 8 à 13, il y a 5. Elle a mangé 5 bonbons.', 12),
    ('932e3056-a1c1-5996-a8b7-0c9c11980fbb'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, 'Il y a combien de pommes ?
% objets pomme 2x5', 'mcq', '["10","7","25","8"]'::jsonb, 0, 'Il y a 2 fois 5 pommes. 5 + 5 = 10.', 1),
    ('c44cb5e4-a3b6-5f51-bb15-fe147a2b96ae'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, '5 + 5 + 5, ça fait combien ?', 'mcq', '["15","10","20","53"]'::jsonb, 0, '5, 10, 15 : ça fait 15.', 2),
    ('23bcc300-990f-5cf5-8d17-1824d2290183'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, '3 fois 2, c’est 2 + 2 + 2.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! On ajoute 2 trois fois.', 3),
    ('6c05c66c-ef8d-5cf5-b6e4-80b16ea282aa'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, 'Un vélo a 2 roues. 4 vélos ont combien de roues ?', 'mcq', '["8","6","4","24"]'::jsonb, 0, '2 + 2 + 2 + 2 = 8 roues.', 4),
    ('07cefa3b-e913-5c24-b585-672e3d0b74ab'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, '4 + 4 + 4, c’est ___ fois 4.', 'mcq', '["3","4","12","2"]'::jsonb, 0, 'On voit le 4 trois fois. C’est 3 fois 4.', 5),
    ('714e3405-b6bf-5202-b58d-568b51c7a32f'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, '2 fois 6, c’est 8.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 2 fois 6, c’est 6 + 6 = 12.', 6),
    ('13b3bdbf-e8ae-52cc-8f97-0d51de6eb7f0'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, 'Il y a combien de poissons ?
% objets poisson 4x3', 'mcq', '["12","7","9","15"]'::jsonb, 0, 'Il y a 4 fois 3 poissons. 3 + 3 + 3 + 3 = 12.', 7),
    ('edf1c75d-9fff-5e99-a75c-63a5afd94e82'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, 'Une main a 5 doigts. 4 mains ont combien de doigts ?', 'mcq', '["20","9","15","45"]'::jsonb, 0, '5, 10, 15, 20 : ça fait 20 doigts.', 8),
    ('679dd5b2-d523-521d-b8c2-40c8b57bbbbf'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, 'On partage 12 bonbons entre 3 enfants. Chacun en a combien ?', 'mcq', '["4","9","15","3"]'::jsonb, 0, '4 + 4 + 4 = 12. Chacun a 4 bonbons.', 9),
    ('aac1cc0e-66a5-5151-b58c-505d3ac0a30e'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, '3 fois 4 et 4 fois 3, ça fait pareil.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Dans les deux cas, ça fait 12.', 10),
    ('2150f153-ff80-5bea-9701-fd698584e81f'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, 'Un livre coûte 5 euros. 3 livres coûtent combien d’euros ?', 'mcq', '["15","8","10","53"]'::jsonb, 0, '5 + 5 + 5 = 15 euros.', 11),
    ('c28d2f76-6490-5cfc-ad3d-03b97649d6e4'::uuid, 'ab7249dc-0d80-5c9b-b0c1-a58523b5ec5c'::uuid, '20 élèves font des équipes de 5. Il y a combien d’équipes ?', 'mcq', '["4","5","15","25"]'::jsonb, 0, '5, 10, 15, 20 : ça fait 4 équipes.', 12),
    ('cfd94234-5493-5272-b570-74ab025a84d1'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Il y a 6 chats et 3 chiens. Il y a combien d’animaux ?', 'mcq', '["9","3","8","63"]'::jsonb, 0, 'On cherche le tout : 6 + 3 = 9.', 1),
    ('d5a58860-8185-5b5e-92c0-ea3d89153a26'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Zoé a 8 crayons. Elle en perd 2. Il lui en reste combien ?', 'mcq', '["6","10","5","7"]'::jsonb, 0, 'Elle en a moins : 8 − 2 = 6.', 2),
    ('e00d6aca-f459-5026-aef1-1da3065ab131'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Pour trouver le tout, on ajoute les parties.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les parties ensemble font le tout.', 3),
    ('b43a2075-55e2-5bf4-9809-a18475d5802f'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Quel nombre manque ?
% schema 10 : 7 ; ?', 'mcq', '["3","17","4","7"]'::jsonb, 0, 'Le tout, c’est 10. L’ami de 7, c’est 3.', 4),
    ('70d75b4a-581b-5180-96b9-9be3814cac03'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, '5 oiseaux sont sur un arbre. 4 arrivent. Ça fait combien d’oiseaux ?', 'mcq', '["9","1","8","10"]'::jsonb, 0, '5 + 4 = 9 oiseaux.', 5),
    ('7b630d06-69d5-52b5-acba-f8c4c63f3e09'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'J’ai 7 billes et j’en donne 2. Je calcule 7 + 2.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Si je donne, j’en ai moins. Je calcule 7 − 2.', 6),
    ('453e4eae-2d5f-5839-83b5-73609b28e429'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Il y a 12 enfants. 5 partent, puis 3 arrivent. Ça fait combien ?', 'mcq', '["10","20","7","4"]'::jsonb, 0, '12 − 5 = 7. Puis 7 + 3 = 10.', 7),
    ('4ff04d65-d82e-5205-9806-da849ff357af'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Quel nombre manque ?
% schema ? : 8 ; 7 ; 5', 'mcq', '["20","15","13","19"]'::jsonb, 0, 'On cherche le tout : 8 + 7 = 15. Et 15 + 5 = 20.', 8),
    ('8aa99565-42aa-5c79-b2ba-add599fc2d85'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Lina a 5 ans. Son frère a 4 ans de plus. Il a quel âge ?', 'mcq', '["9 ans","1 an","8 ans","54 ans"]'::jsonb, 0, 'De plus, donc on ajoute : 5 + 4 = 9 ans.', 9),
    ('92e232e9-d141-54ba-8880-0d0b5f1b1834'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Il y a 14 élèves, dont 8 filles. Il y a combien de garçons ?', 'mcq', '["6","22","8","5"]'::jsonb, 0, 'On cherche une partie : 14 − 8 = 6.', 10),
    ('bce5d1c9-a237-5447-9659-7b9043f4deb7'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Un livre à 8 euros et un jeu à 4 euros, ça fait 12 euros.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 8 + 4 = 12 euros.', 11),
    ('03d98de6-1c83-5451-93ff-ee41d6593b8b'::uuid, '2e563df0-e6eb-50a6-a98c-d4ca8c1ae26e'::uuid, 'Sami a 6 billes. Tom en a 4 de moins. Ils ont combien à deux ?', 'mcq', '["8","10","2","16"]'::jsonb, 0, 'Tom a 6 − 4 = 2 billes. À deux : 6 + 2 = 8.', 12),
    ('be002c3e-8a05-51cd-9dcf-70e9e05488ca'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Quel ruban est le plus long ?
% traits 5 ; 8 ; 3 ; 6', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Le ruban B va le plus loin.', 1),
    ('d29e02cc-f924-5ecf-974e-4e13b3243d23'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Ce trait mesure combien ?
% regle 7', 'mcq', '["7 cm","8 cm","6 cm","1 cm"]'::jsonb, 0, 'Le trait part de 0 et finit à 7. Il mesure 7 centimètres.', 2),
    ('b4fad6e9-9dac-5d59-8e60-f411af6c7cb4'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, '1 mètre, c’est 100 centimètres.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il faut 100 petits centimètres pour faire 1 mètre.', 3),
    ('a6c5f5b6-9e97-5e83-ab01-fa4182bf963b'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Une gomme se mesure en…', 'mcq', '["centimètres","mètres","euros","heures"]'::jsonb, 0, 'Une gomme est petite : on prend les centimètres.', 4),
    ('fa2b3a45-9532-51ee-aada-94cf581d763d'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Quel ruban est le plus court ?
% traits 7 ; 4 ; 9 ; 5', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Le ruban B s’arrête le premier.', 5),
    ('6edafa72-38b3-5d21-b499-59f1c5135ef0'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Une porte mesure 2 centimètres de haut.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, c’est tout petit ! Une porte mesure 2 mètres.', 6),
    ('6e582de3-a1e1-522e-87a5-ef9fc4c9ab52'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Ce trait mesure combien ?
% regle 2 7', 'mcq', '["5 cm","7 cm","9 cm","2 cm"]'::jsonb, 0, 'Le trait part de 2 et finit à 7. De 2 à 7, il y a 5.', 7),
    ('3d336104-2bea-5cac-af13-e68925976a9c'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'On coupe un ruban de 12 cm en deux moitiés. Une moitié mesure…', 'mcq', '["6 cm","24 cm","10 cm","2 cm"]'::jsonb, 0, 'La moitié de 12, c’est 6.', 8),
    ('6023e291-288d-5996-894c-604a246403c2'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, '1 mètre et 20 centimètres, c’est combien de centimètres ?', 'mcq', '["120","102","21","20"]'::jsonb, 0, '1 mètre, c’est 100 centimètres. Et 20 de plus : 120.', 9),
    ('69b659e5-26a6-5388-ba98-4d961952c45d'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Tom saute 90 cm. Zoé saute 1 mètre. Zoé saute plus loin.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 1 mètre, c’est 100 centimètres. C’est plus que 90.', 10),
    ('efbffa32-873b-53a0-a434-117c9b135e09'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Une fourmi avance de 8 cm, puis de 5 cm. Ça fait…', 'mcq', '["13 cm","3 cm","12 cm","85 cm"]'::jsonb, 0, '8 + 5 = 13 centimètres.', 11),
    ('c2f69ea1-79d8-5010-8fae-806c58734cfd'::uuid, 'f23ba39e-f5e4-570e-a166-ad6ead529409'::uuid, 'Range du plus court au plus long.
% traits 9 ; 3 ; 6', 'mcq', '["B, C, A","A, C, B","C, B, A","B, A, C"]'::jsonb, 0, 'B est le plus court. A est le plus long. C est entre les deux.', 12),
    ('9b5a613f-9f98-518a-ad90-efe54d61709b'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Quel animal est le plus lourd ?', 'mcq', '["L’éléphant","Le chat","La souris","Le lapin"]'::jsonb, 0, 'L’éléphant est énorme et très lourd.', 1),
    ('124a3b0f-87e9-53e5-ab22-b52247c7d8ff'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Quel objet est le plus lourd ?
% balance pomme > bille', 'mcq', '["La pomme","La bille","C’est pareil","On ne sait pas"]'::jsonb, 0, 'Le côté de la pomme descend. Elle est plus lourde.', 2),
    ('1d282bd2-82bd-5936-ba44-c64632d2428f'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Sur une balance, l’objet le plus lourd descend.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Ce qui est lourd appuie plus fort.', 3),
    ('6ef21cc0-49a8-5609-b636-bf9b81cc9656'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Quel objet est le plus léger ?', 'mcq', '["Une plume","Un livre","Une chaise","Un vélo"]'::jsonb, 0, 'Une plume s’envole quand on souffle. Elle est très légère.', 4),
    ('5214e6bd-bc65-52a1-b05c-dd681cfaaad0'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'La balance est bien droite. Les deux objets sont…', 'mcq', '["aussi lourds","très légers","très grands","tout ronds"]'::jsonb, 0, 'Si elle ne penche pas, les deux objets pèsent autant.', 5),
    ('9823ff0e-bccf-58e9-89c0-86d52c3836c6'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Le plus gros objet est toujours le plus lourd.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! Un gros ballon est plus léger qu’un petit caillou.', 6),
    ('69eb33e8-ea9e-57a1-97a0-9405840405f8'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Quel objet est le plus lourd ?
% balance bonbon < livre', 'mcq', '["Le livre","Le bonbon","C’est pareil","On ne sait pas"]'::jsonb, 0, 'Le côté du livre descend. Il est plus lourd.', 7),
    ('b3a2d7c7-1c81-539e-8c9c-73ede1afa896'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Tom est plus lourd que Léo. Léo est plus lourd que Max. Qui gagne ?', 'mcq', '["Tom","Léo","Max","Léo et Max"]'::jsonb, 0, 'Tom est plus lourd que Léo, et Léo que Max. Le plus lourd, c’est Tom.', 8),
    ('753fb407-5c33-5a52-8e66-d3271e1312fc'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Le canard pèse autant que combien de billes ?
% balance canard : bille ; bille ; bille ; bille', 'mcq', '["4","3","5","1"]'::jsonb, 0, 'La balance est droite. Le canard pèse autant que 4 billes.', 9),
    ('820051b6-3599-5100-9146-6e3ac8f37be3'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Pour faire descendre un plateau, on ajoute des objets.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Plus on en met, plus c’est lourd.', 10),
    ('9d59dcf2-3455-5c0c-8157-0f7a0b353cc2'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Un livre pèse autant que 5 billes. 2 livres pèsent comme…', 'mcq', '["10 billes","5 billes","7 billes","15 billes"]'::jsonb, 0, 'Deux livres : 5 + 5 = 10 billes.', 11),
    ('992c70dc-bc43-5a60-86f1-770474803094'::uuid, 'bfc23fbc-fd5c-5ce4-9e7c-e4b0b27aabc8'::uuid, 'Quel objet est le plus léger ?
% balance ballon > fleur', 'mcq', '["La fleur","Le ballon","C’est pareil","On ne sait pas"]'::jsonb, 0, 'Le côté de la fleur monte. Elle est plus légère.', 12),
    ('6d19d554-edd1-5392-993c-50bc552dbbec'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Il y a combien d’euros ?
% monnaie 5€ 2€', 'mcq', '["7 euros","2 euros","6 euros","52 euros"]'::jsonb, 0, '5 + 2 = 7 euros.', 1),
    ('dc3ece70-e6da-5c69-8274-2401a0067899'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Quel billet vaut le plus ?', 'mcq', '["50 euros","20 euros","10 euros","5 euros"]'::jsonb, 0, '50 est le plus grand de ces nombres.', 2),
    ('684006c7-74d8-5ffa-9caf-177207faa477'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Deux pièces de 1 euro valent 2 euros.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 1 + 1 = 2 euros.', 3),
    ('0fe64c2c-0c49-5370-8e41-2809e8dbe7e7'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Il y a combien d’euros ?
% monnaie 10€ 5€ 1€', 'mcq', '["16 euros","15 euros","3 euros","61 euros"]'::jsonb, 0, '10 + 5 = 15. Et 1 de plus : 16 euros.', 4),
    ('f4b680a3-a248-55de-a7d1-8fe2b775f819'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Un billet de 10 euros, c’est combien de billets de 5 euros ?', 'mcq', '["2","5","10","1"]'::jsonb, 0, '5 + 5 = 10. Il faut 2 billets.', 5),
    ('dec1cd40-fa5e-5c86-bb84-2030e054f449'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Deux pièces de 2 euros valent 2 euros.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 2 + 2 = 4 euros. Ne compte pas les pièces, compte les euros !', 6),
    ('728ad637-a422-56e9-9c56-e44348c13cc0'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Un jeu coûte 7 euros. Tom donne 10 euros. On lui rend…', 'mcq', '["3 euros","17 euros","7 euros","4 euros"]'::jsonb, 0, 'De 7 à 10, il y a 3. On lui rend 3 euros.', 7),
    ('d2f9dec3-d73c-5d9f-bb02-85912aac3ff6'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Il y a combien d’euros ?
% monnaie 20€ 10€ 5€ 2€ 2€', 'mcq', '["39 euros","37 euros","5 euros","34 euros"]'::jsonb, 0, '20 + 10 = 30. Puis 35, 37, 39 euros.', 8),
    ('310f4154-c650-5d2e-9e51-f1283b04e027'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Je veux payer 12 euros. Je prends…', 'mcq', '["10 et 2 euros","10 et 1 euros","5 et 5 euros","5 et 2 euros"]'::jsonb, 0, '10 + 2 = 12 euros.', 9),
    ('c1ff52ef-2574-5dea-8a63-699cdeae0f44'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Avec 3 billets de 5 euros, on a 15 euros.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 5 + 5 + 5 = 15 euros.', 10),
    ('f271086a-73ec-5fe3-aaae-f05e10b510cc'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Un croissant coûte 2 euros. Sami en achète 4. Il paie…', 'mcq', '["8 euros","6 euros","4 euros","42 euros"]'::jsonb, 0, '2 + 2 + 2 + 2 = 8 euros.', 11),
    ('4ca18591-12e7-52d6-bc10-1989e92bd223'::uuid, '44971de6-c330-5784-b7f1-b4a3c9fc2c22'::uuid, 'Awa a 20 euros. Son livre coûte 8 euros. Il lui reste…', 'mcq', '["12 euros","28 euros","13 euros","8 euros"]'::jsonb, 0, '20 − 8 = 12 euros.', 12),
    ('96d667f3-4367-5029-bef3-7aac43a06a69'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Il est quelle heure ?
% horloge 4:00', 'mcq', '["4 heures","12 heures","5 heures","3 heures"]'::jsonb, 0, 'La petite aiguille est sur le 4. Il est 4 heures.', 1),
    ('4613ad3c-844b-5e5a-b92e-1aa5ac860907'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'La petite aiguille montre les heures.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! C’est toujours elle qu’on regarde pour l’heure.', 2),
    ('53002772-caf1-5d2c-a7a4-39bbcf31385a'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Midi, c’est quelle heure ?', 'mcq', '["12 heures","10 heures","8 heures","2 heures"]'::jsonb, 0, 'À midi, il est 12 heures. On mange !', 3),
    ('f2188dd5-4d87-58b5-be72-2d676c9fb5c2'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Il est quelle heure ?
% horloge 9:00', 'mcq', '["9 heures","12 heures","10 heures","3 heures"]'::jsonb, 0, 'La petite aiguille est sur le 9. Il est 9 heures.', 4),
    ('4450f12d-851f-5f88-8d34-29c69347ea44'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'À 7 heures, la petite aiguille est sur le ___.', 'mcq', '["7","12","6","1"]'::jsonb, 0, 'La petite aiguille montre l’heure : 7.', 5),
    ('96bf30a3-65f6-536f-8f01-f2c561ece21b'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'À 2 heures pile, la grande aiguille est sur le 2.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, à l’heure pile, la grande est sur le 12.', 6),
    ('4c700777-80a0-5e6e-87a5-1255f5992adf'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Il est 3 heures. Dans 2 heures, il sera…', 'mcq', '["5 heures","1 heure","4 heures","6 heures"]'::jsonb, 0, '3 + 2 = 5. Il sera 5 heures.', 7),
    ('99c14fe5-61f2-5e05-a4de-f9f46762a5a6'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Dans une heure, il sera quelle heure ?
% horloge 11:00', 'mcq', '["12 heures","10 heures","11 heures","1 heure"]'::jsonb, 0, 'Il est 11 heures. Une heure après, il est 12 heures.', 8),
    ('1ca8b350-d7d4-5e2f-9284-f7e0e051a74c'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Le film va de 2 heures à 4 heures. Il dure…', 'mcq', '["2 heures","6 heures","4 heures","1 heure"]'::jsonb, 0, 'De 2 à 4, il y a 2 heures.', 9),
    ('08f3ee01-3be0-513f-b1e9-50a147ae24aa'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'À midi, les deux aiguilles sont sur le 12.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! La petite et la grande sont l’une sur l’autre.', 10),
    ('c24cff9a-0291-5c3e-b311-12761175e657'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'À 8 heures du matin, Tom…', 'mcq', '["part à l’école","dort encore","dîne","prend son goûter"]'::jsonb, 0, 'À 8 heures du matin, c’est l’heure de l’école.', 11),
    ('966d0ba1-c070-557b-832e-676ac8ba1b64'::uuid, '18617c31-b48b-506f-9b56-48b080ee5eee'::uuid, 'Il y a 1 heure, il était quelle heure ?
% horloge 6:00', 'mcq', '["5 heures","7 heures","6 heures","12 heures"]'::jsonb, 0, 'Il est 6 heures. Une heure avant, il était 5 heures.', 12),
    ('fddd08e4-6020-5b96-88e9-94f47835bbc6'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Quelle est cette forme ?
% forme triangle nu', 'mcq', '["Un triangle","Un carré","Un rectangle","Un disque"]'::jsonb, 0, 'Elle a 3 côtés. C’est un triangle.', 1),
    ('a60d8313-c52e-5987-869c-429a07b90167'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Un triangle a combien de côtés ?', 'mcq', '["3","4","2","5"]'::jsonb, 0, 'Un triangle a 3 côtés.', 2),
    ('a441a12c-af22-54f5-9902-74810f449577'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Un disque n’a pas de coin.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Il est tout rond.', 3),
    ('1799b871-c415-517f-abc3-c58c51657844'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Quelle lettre montre un disque ?
% forme triangle nu ; rectangle nu ; cercle ; losange nu', 'mcq', '["C","A","B","D"]'::jsonb, 0, 'Le disque est tout rond. C’est la lettre C.', 4),
    ('8dad3712-c7f0-5737-8537-1ae46784ca17'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Un carré a combien de sommets ?', 'mcq', '["4","3","0","8"]'::jsonb, 0, 'Un sommet, c’est un coin. Le carré a 4 coins.', 5),
    ('9d524373-d3f7-51d6-99c1-87381d13bf75'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Un rectangle a 3 côtés.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, un rectangle a 4 côtés. C’est le triangle qui en a 3.', 6),
    ('dd34ed4d-0dc9-5736-8e23-9f373e61c529'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Quelle forme a 4 côtés tous pareils ?', 'mcq', '["Le carré","Le triangle","Le disque","Le cœur"]'::jsonb, 0, 'Les 4 côtés du carré ont la même longueur.', 7),
    ('8345d200-112a-5540-a4c9-1950a4625adf'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Une roue de vélo ressemble à…', 'mcq', '["un disque","un carré","un triangle","un rectangle"]'::jsonb, 0, 'Une roue est toute ronde, comme un disque.', 8),
    ('256e8084-371f-56c0-834c-63fa8ed5abac'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, '2 triangles ont combien de côtés en tout ?', 'mcq', '["6","3","5","8"]'::jsonb, 0, 'Un triangle a 3 côtés. 3 + 3 = 6.', 9),
    ('7fedb390-c9ce-5989-8eee-4b16f9de9269'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Si on tourne un carré, c’est toujours un carré.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Même penché, il garde 4 côtés pareils.', 10),
    ('d11bb6c4-26a8-5717-8d57-22a59945e5eb'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'Quelle lettre montre une forme sans 4 côtés ?
% forme carré nu ; triangle nu ; rectangle nu ; losange nu', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'B est un triangle : il a 3 côtés.', 11),
    ('46b01970-e12a-5e24-afb4-92131fd9ccf7'::uuid, 'f62435f7-4ebe-5f6d-8b39-9f7537b768e1'::uuid, 'J’ai 4 côtés : 2 longs et 2 courts. Je suis un…', 'mcq', '["rectangle","carré","triangle","disque"]'::jsonb, 0, 'Le rectangle a 2 côtés longs et 2 côtés courts.', 12),
    ('49aef201-870a-5b0a-ba44-d720c7d3a1cb'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Quel est ce solide ?
% solide cube', 'mcq', '["Un cube","Une boule","Un cône","Un cylindre"]'::jsonb, 0, 'Il ressemble à un dé. C’est un cube.', 1),
    ('6b1cbee2-4ca1-557c-aaa6-6ef0812a8e46'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Un cube a combien de faces ?', 'mcq', '["6","4","8","3"]'::jsonb, 0, 'Comme un dé : 1, 2, 3, 4, 5, 6 faces.', 2),
    ('80eb1aaa-fa10-5e59-83b4-9a7d5a4943a4'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Une boule peut rouler.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Elle est toute ronde.', 3),
    ('e05ec921-e5e9-574c-89c2-f6f38d81c46d'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Quel est ce solide ?
% solide cône', 'mcq', '["Un cône","Un cube","Un cylindre","Une boule"]'::jsonb, 0, 'Il est pointu comme un cornet de glace. C’est un cône.', 4),
    ('2a29156b-36ba-500e-80c1-7189fd29fc02'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Un ballon de foot ressemble à…', 'mcq', '["une boule","un pavé","un cône","un cube"]'::jsonb, 0, 'Un ballon est tout rond, comme une boule.', 5),
    ('55ae870f-0e2b-5e4e-8670-4a4a2abfaa1d'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Les faces d’un cube sont des triangles.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, les faces d’un cube sont des carrés.', 6),
    ('eec57f81-d2bb-54d0-8ab3-7df7d71f1e05'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Quelle lettre montre le cylindre ?
% solide cône ; cylindre ; boule ; cube', 'mcq', '["B","A","C","D"]'::jsonb, 0, 'Le cylindre ressemble à un rouleau. C’est B.', 7),
    ('de70bca6-da9d-5d77-8804-223c3708fe67'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'J’ai 6 faces, toutes carrées. Je suis…', 'mcq', '["un cube","une boule","un cône","un cylindre"]'::jsonb, 0, 'Seul le cube a 6 faces carrées.', 8),
    ('8260b343-b386-51ec-b4b0-9c2305d3a8d4'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Quel solide roule dans tous les sens ?', 'mcq', '["La boule","Le cube","Le pavé","Le cône"]'::jsonb, 0, 'La boule est ronde de partout.', 9),
    ('eae77f5f-91d7-5ec3-bbb5-167a1a820447'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Un pavé a 6 faces, comme un cube.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Les deux ont 6 faces.', 10),
    ('4b6c3f18-6788-5687-9d3d-4bf578a752a2'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, '2 cubes ont combien de faces en tout ?', 'mcq', '["12","8","6","10"]'::jsonb, 0, 'Un cube a 6 faces. 6 + 6 = 12.', 11),
    ('6a32a6cb-8348-59f7-a171-0675bc017de2'::uuid, '68a4f1b2-931b-523b-aa4d-fd8b12bf4c1a'::uuid, 'Tom colle une étoile sur chaque face d’un dé. Il en colle combien ?', 'mcq', '["6","4","5","8"]'::jsonb, 0, 'Un dé est un cube : il a 6 faces, donc 6 étoiles.', 12),
    ('cd783633-eedf-5932-9d61-ff827096554a'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Où est la pomme ?
% scene 2x1 : pomme a1 ; chaton b1', 'mcq', '["À gauche du chat","À droite du chat","Sous le chat","Sur le chat"]'::jsonb, 0, 'La pomme est du côté gauche. Le chat est à droite.', 1),
    ('9041eae7-f237-5630-9ff7-8e4b272e331d'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Quel objet est au-dessus du chat ?
% scene 3x3 : chaton b2 ; fraise b3 ; bille b1 ; voiture a2 ; etoile c2', 'mcq', '["La fraise","La bille","La voiture","L’étoile"]'::jsonb, 0, 'Au-dessus, c’est plus haut. Il y a la fraise.', 2),
    ('a93fed1e-0a5c-5ca6-86ff-488cb341eee2'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Le contraire de devant, c’est derrière.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Devant et derrière sont des contraires.', 3),
    ('d3ce7a21-2012-592e-b885-ca192d357d04'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Quel objet est à droite du chat ?
% scene 3x3 : chaton b2 ; fleur b3 ; bougie b1 ; crayon a2 ; cadeau c2', 'mcq', '["Le cadeau","Le crayon","La fleur","La bougie"]'::jsonb, 0, 'À droite du chat, il y a le cadeau.', 4),
    ('ccca6f38-5aaf-5dc7-9807-387770c609a8'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Le contraire de gauche, c’est ___.', 'mcq', '["droite","haut","devant","dessous"]'::jsonb, 0, 'Gauche et droite sont des contraires.', 5),
    ('bdb489cd-1d3a-5301-a178-595ede6a7629'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Le chat est sous la table. Donc la table est sous le chat.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non ! La table est au-dessus du chat.', 6),
    ('34e39963-cfeb-5257-8f83-ca153989d6b5'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'On avance de combien de cases ?
% chemin 5x3 : a1 D D D H', 'mcq', '["4","3","5","1"]'::jsonb, 0, '3 cases à droite et 1 case en haut : ça fait 4.', 7),
    ('e6cdadff-d738-5e27-949c-d936c77ec0db'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Quel objet est entre la pomme et le livre ?
% scene 5x1 : pomme a1 ; ballon b1 ; livre c1 ; canard d1 ; fleur e1', 'mcq', '["Le ballon","Le canard","La fleur","Le livre"]'::jsonb, 0, 'Au milieu de la pomme et du livre, il y a le ballon.', 8),
    ('2c62ee54-bee8-57c6-8efd-3eb9901bdc91'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Quel chemin est dessiné ?
% chemin 4x3 : a1 D D H', 'mcq', '["Droite, droite, haut","Droite, haut, haut","Haut, droite, droite","Droite, droite, bas"]'::jsonb, 0, 'On part du rond rouge : 2 cases à droite, puis 1 en haut.', 9),
    ('f7255e45-56c7-5c77-afa9-683d4aa18805'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, '2 pas à droite, puis 2 pas à gauche : je reviens au départ.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Je fais le chemin à l’envers.', 10),
    ('63e04573-d8c8-5181-81e4-67fe5754cc34'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Quel objet est juste sous l’étoile ?
% scene 3x3 : etoile a3 ; voiture a2 ; cadeau a1 ; bougie b3 ; fraise b2 ; poisson c2', 'mcq', '["La voiture","Le cadeau","La bougie","La fraise"]'::jsonb, 0, 'Juste en dessous de l’étoile, il y a la voiture.', 11),
    ('98f461c5-3eac-53e2-936b-047147280f68'::uuid, 'a750e75a-5838-54a6-b735-907c67d0c461'::uuid, 'Le canard avance de 2 cases à droite. Il trouve…
% scene 4x1 : canard a1 ; pomme b1 ; cadeau c1 ; bille d1', 'mcq', '["le cadeau","la pomme","la bille","le canard"]'::jsonb, 0, 'Une case : la pomme. Deux cases : le cadeau !', 12),
    ('5f287c44-9516-5c52-9690-a3f2971320f7'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Combien d’enfants aiment la pomme ?
% diagramme Pomme=4 ; Kiwi=2 ; Poire=6', 'mcq', '["4","6","2","3"]'::jsonb, 0, 'La barre de la pomme monte jusqu’à 4.', 1),
    ('ee6aed96-8ba0-5763-b2be-93cec73c1d14'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Quel fruit gagne ?
% diagramme Pomme=5 ; Kiwi=3 ; Poire=2 ; Fraise=8', 'mcq', '["La fraise","La pomme","Le kiwi","La poire"]'::jsonb, 0, 'La barre de la fraise est la plus haute.', 2),
    ('588962a7-855a-512e-97cf-97708cc6c109'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'La barre la plus haute montre le plus grand nombre.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Plus c’est haut, plus il y en a.', 3),
    ('0299fedc-a61d-5d76-b60d-05c59422f742'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Quel jour on a lu le moins de livres ?
% diagramme Lundi=3 ; Mardi=1 ; Jeudi=6 ; Vendredi=4', 'mcq', '["Mardi","Lundi","Jeudi","Vendredi"]'::jsonb, 0, 'La barre de mardi est la plus petite.', 4),
    ('8c7fa04c-250a-59b8-9aac-51ae68152d72'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, '3 chats, 5 chiens, 1 lapin. Quelle barre est la plus petite ?', 'mcq', '["Le lapin","Le chien","Le chat","Le chat et le chien"]'::jsonb, 0, '1 est le plus petit nombre. C’est le lapin.', 5),
    ('c2d5e450-d521-55f5-b4d5-7e6fb54fa947'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Une toute petite barre montre un grand nombre.', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, une petite barre montre un petit nombre.', 6),
    ('7e82c2af-8902-5614-a183-a3b75738ec05'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Il y a combien d’animaux en tout ?
% diagramme Chat=4 ; Chien=3 ; Lapin=2', 'mcq', '["9","4","3","7"]'::jsonb, 0, '4 + 3 + 2 = 9 animaux.', 7),
    ('91dbdb93-9707-5ed6-95cd-1645340072d0'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Combien de poires de plus que de kiwis ?
% diagramme Kiwi=2 ; Poire=6 ; Pomme=4', 'mcq', '["4","8","6","2"]'::jsonb, 0, 'Il y a 6 poires et 2 kiwis. 6 − 2 = 4.', 8),
    ('8b66c040-43b7-55c5-b093-aea987383e78'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Tom a lu 3 livres lundi et 4 mardi. Ça fait combien de livres ?', 'mcq', '["7","1","6","34"]'::jsonb, 0, '3 + 4 = 7 livres.', 9),
    ('a1662006-91fb-51d3-a978-1a07f849bfda'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Quels jours on a mangé autant de pommes ?
% diagramme Lundi=5 ; Mardi=2 ; Jeudi=5 ; Vendredi=3', 'mcq', '["Lundi et jeudi","Lundi et mardi","Mardi et jeudi","Jeudi et vendredi"]'::jsonb, 0, 'Les barres de lundi et de jeudi ont la même hauteur.', 10),
    ('7713841b-4d02-57c6-b873-347b3273a688'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Deux barres aussi hautes montrent le même nombre.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! Même hauteur, même nombre.', 11),
    ('cb649b4e-abb2-56ed-8512-8f7de409b0cd'::uuid, 'ce40df33-180d-52bc-9277-43980aed9342'::uuid, 'Le chien a 6 votes. Le chat en a 2 de moins. Le chat a…', 'mcq', '["4 votes","8 votes","2 votes","6 votes"]'::jsonb, 0, '6 − 2 = 4 votes.', 12),
    ('54b47f88-8bce-5d43-92a5-fb0f86dd91f1'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, '7 + ___ = 10', 'mcq', '["3","2","4","7"]'::jsonb, 0, '7 et 3 sont amis. 7 + 3 = 10.', 1),
    ('b0fd9fb9-15ee-543a-a95a-21ac1bc9dd24'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, 'Qui est l’ami de 9 pour faire 10 ?', 'mcq', '["1","2","9","0"]'::jsonb, 0, 'Il manque juste 1. 9 + 1 = 10.', 2),
    ('e85e45d7-51d3-59db-9d80-2564b332abaa'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, '5 + 5 = 10', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Une main, c’est 5 doigts. Deux mains, c’est 10 doigts !', 3),
    ('d3783704-7740-50e6-b2e0-90d8f81b3e43'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, 'Il manque combien de ronds pour faire 10 ?
% boite 8', 'mcq', '["2","3","8","1"]'::jsonb, 0, 'Il y a 8 ronds. 8 + 2 = 10.', 4),
    ('d1c9d661-450f-5e8b-8b79-568b5e4ea0fa'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, '6 + ___ = 10', 'mcq', '["4","3","5","6"]'::jsonb, 0, '6 et 4 sont amis. 6 + 4 = 10.', 5),
    ('3e18e388-44f0-54bd-9110-3914a5482fa2'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, '6 + 3 = 10', 'true_false', '["Vrai","Faux"]'::jsonb, 1, 'Non, 6 + 3 = 9. L’ami de 6, c’est 4.', 6),
    ('395c3a92-f616-59df-81fb-cac6ca706fc5'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, '___ + 2 = 10', 'mcq', '["8","7","9","2"]'::jsonb, 0, 'L’ami de 2, c’est 8. 8 + 2 = 10.', 7),
    ('bb4cf6c2-1a1f-5982-8610-3263ee27dd97'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, 'Quels nombres sont amis pour faire 10 ?', 'mcq', '["3 et 7","4 et 7","5 et 6","8 et 3"]'::jsonb, 0, '3 + 7 = 10. Les autres font 11 !', 8),
    ('26db5343-8e9f-51b6-a025-3b5598579327'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, 'Léa a 6 billes. Elle en veut 10. Il lui manque combien de billes ?', 'mcq', '["4","5","10","16"]'::jsonb, 0, 'De 6 à 10, il manque 4. 6 + 4 = 10.', 9),
    ('f5d171bc-d448-5aee-a6c4-574beaec5b77'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, 'La boîte a 10 œufs. Tom en prend 3. Il reste combien d’œufs ?', 'mcq', '["7","6","8","13"]'::jsonb, 0, '3 et 7 sont amis. Si on enlève 3, il reste 7.', 10),
    ('a61c29cb-576a-5b2a-9784-22937ab4a7a2'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, '1 + 9, c’est pareil que 9 + 1.', 'true_false', '["Vrai","Faux"]'::jsonb, 0, 'Oui ! 1 + 9 = 10 et 9 + 1 = 10.', 11),
    ('f3f2206b-23d6-53a6-b031-079facc0c365'::uuid, 'ab127c2e-949a-5466-91c0-17f94e88a1bd'::uuid, 'Ton pion va de la case 4 à la case 10. Il avance de combien ?', 'mcq', '["6","7","5","10"]'::jsonb, 0, 'On dit : 5, 6, 7, 8, 9, 10. Ça fait 6 cases.', 12)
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
    RAISE EXCEPTION 'Migration 665 incomplète : % matiere(s) encore sans chapitre', n_vides;
  END IF;
  RAISE NOTICE 'Migration 665 OK : % chapitres sur les matieres visees.', n_chap;
END $$;
