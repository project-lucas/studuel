-- =============================================================================
-- Studuel ET Scolaria — Migration 622 : LE CURSUS « SPORT BUSINESS (ISG) »
--
-- Un cursus du supérieur de plus (lib/superieur/cursus.ts, id « sportbiz »),
-- sur le modèle de la 606 : une classe par année (« L1 sportbiz », « L2 sportbiz », « L3 sportbiz »),
-- 16 matières, chacune pour les seules classes qui la suivent (`subjects.levels`).
-- Un collégien, un lycéen ou un étudiant d'un autre cursus ne les voit jamais.
--
-- Fichier GÉNÉRÉ par scripts/superieur-cursus-sql.mjs depuis
-- lib/superieur/cursus.ts — ne pas l'éditer à la main.
--
-- LE MÊME FICHIER pour les deux bases : Studuel (vbrwpnwvsnvvvozyzqrb) et
-- Scolaria (qbjviwqnrrtwxadlzial). Tant que le contenu (chapitres, cours,
-- quiz) n'est pas en base, l'app affiche le programme de chaque matière
-- (chapitresSupPour) ; les matières sans rien s'affichent « Bientôt ».
--
-- Idempotent (ON CONFLICT (slug) DO UPDATE). Supabase Dashboard → SQL Editor →
-- New query → Run.
-- =============================================================================

INSERT INTO public.subjects (slug, name, icon, color, category, levels)
VALUES
  ('sb-industrie-culture-sport', 'Industrie et culture du sport', '🏆', 'orange', 'tronc_commun', '{"L1 sportbiz"}'),
  ('sb-marketing-developpement-commercial', 'Marketing, communication et développement commercial', '🏆', 'pink', 'tronc_commun', '{"L1 sportbiz"}'),
  ('sb-management-enjeux-pro', 'Management et enjeux professionnels', '🏆', 'slate', 'tronc_commun', '{"L1 sportbiz"}'),
  ('sb-creation-digital', 'Création, digital et nouvelles technologies', '🏆', 'purple', 'tronc_commun', '{"L1 sportbiz"}'),
  ('sb-anglais-prise-de-parole', 'Anglais et prise de parole', '🏆', 'blue', 'tronc_commun', '{"L1 sportbiz"}'),
  ('sb-marketing-strategie-marque', 'Marketing et stratégie de marque', '🏆', 'pink', 'tronc_commun', '{"L2 sportbiz"}'),
  ('sb-communication-contenu', 'Communication et création de contenu', '🏆', 'purple', 'tronc_commun', '{"L2 sportbiz"}'),
  ('sb-business-management', 'Business et management', '🏆', 'slate', 'tronc_commun', '{"L2 sportbiz"}'),
  ('sb-evenementiel-enjeux', 'Événementiel et nouveaux enjeux', '🏆', 'orange', 'tronc_commun', '{"L2 sportbiz"}'),
  ('sb-anglais-professionnel', 'Anglais professionnel', '🏆', 'blue', 'tronc_commun', '{"L2 sportbiz"}'),
  ('sb-management-leadership', 'Management, savoir-être et leadership', '🏆', 'indigo', 'tronc_commun', '{"L3 sportbiz"}'),
  ('sb-business-development', 'Business development', '🏆', 'slate', 'tronc_commun', '{"L3 sportbiz"}'),
  ('sb-marketing-digital', 'Marketing et digital', '🏆', 'pink', 'tronc_commun', '{"L3 sportbiz"}'),
  ('sb-communication-marques', 'Communication des marques', '🏆', 'purple', 'tronc_commun', '{"L3 sportbiz"}'),
  ('sb-evenementiel-hospitality', 'Événementiel et hospitality management', '🏆', 'orange', 'tronc_commun', '{"L3 sportbiz"}'),
  ('sb-vie-des-marques', 'Vie des marques', '🏆', 'teal', 'tronc_commun', '{"L3 sportbiz"}')
ON CONFLICT (slug) DO UPDATE
  SET name = EXCLUDED.name, icon = EXCLUDED.icon, color = EXCLUDED.color,
      category = EXCLUDED.category, levels = EXCLUDED.levels;

DO $sonde$
DECLARE
  n integer;
BEGIN
  SELECT count(*) INTO n FROM public.subjects
   WHERE slug IN ('sb-industrie-culture-sport', 'sb-marketing-developpement-commercial', 'sb-management-enjeux-pro', 'sb-creation-digital', 'sb-anglais-prise-de-parole', 'sb-marketing-strategie-marque', 'sb-communication-contenu', 'sb-business-management', 'sb-evenementiel-enjeux', 'sb-anglais-professionnel', 'sb-management-leadership', 'sb-business-development', 'sb-marketing-digital', 'sb-communication-marques', 'sb-evenementiel-hospitality', 'sb-vie-des-marques');
  IF n <> 16 THEN
    RAISE EXCEPTION 'Migration 622 : % matière(s) Sport Business sur 16', n;
  END IF;
  RAISE NOTICE 'Migration 622 OK : 16 matières Sport Business déclarées.';
END $sonde$;
