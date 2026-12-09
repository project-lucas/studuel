-- =============================================================================
-- Studuel — Migration 678 : LES JEUX DU PRIMAIRE (09/12/2026).
--
-- Lucas : deux jeux par matière du CP au CM2, en plus du duel et des gardiens,
-- qui montent vers le collège. Dix-sept jeux entrent au catalogue
-- (`SALONS_PRIMAIRE`, lib/jeux/catalog.ts). Le serveur doit les connaître à deux
-- endroits :
--   1. `game_catalog` (238) — la liste blanche d'`apply_game_trophies` ;
--   2. `mode_catalog` (352, 355) — les bornes de plausibilité du palmarès.
-- Miroirs : lib/trophy-catalog.test.ts et lib/palmares/epreuves.test.ts.
--
-- Idempotente. À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- Sans elle, rien ne casse : les jeux se jouent, gardent leurs étoiles, mais
-- leurs trophées sont refusés et leurs scores ne se classent pas.
-- =============================================================================

INSERT INTO public.game_catalog (subject_slug, game_id) VALUES
  ('maths', 'calcul-primaire'),
  ('maths', 'marchande'),
  ('francais', 'dictee-marcel'),
  ('francais', 'tri-mots'),
  ('francais', 'conjugaison-primaire'),
  ('francais', 'faute-primaire'),
  ('anglais', 'ecoute-touche'),
  ('anglais', 'phrase-primaire'),
  ('sciences-technologie', 'classe-primaire'),
  ('sciences-technologie', 'corps-humain'),
  ('histoire-geo', 'frise-primaire'),
  ('histoire-geo', 'pointe-carte'),
  ('emc', 'bon-reflexe'),
  ('emc', 'panneaux'),
  ('arts-plastiques', 'melange-couleurs'),
  ('musique', 'oreille-dor'),
  -- Le Memory n'est d'aucune matière.
  ('toutes-les-matieres', 'memory')
ON CONFLICT (subject_slug, game_id) DO NOTHING;

INSERT INTO public.mode_catalog (mode_id, max_score, min_ms_per_point) VALUES
  ('calcul-primaire', 30000, 1),
  ('marchande', 30000, 1),
  ('dictee-marcel', 30000, 1),
  ('tri-mots', 30000, 1),
  ('conjugaison-primaire', 30000, 1),
  ('faute-primaire', 30000, 1),
  ('ecoute-touche', 30000, 1),
  ('phrase-primaire', 30000, 1),
  ('classe-primaire', 30000, 1),
  ('corps-humain', 30000, 1),
  ('frise-primaire', 30000, 1),
  ('pointe-carte', 30000, 1),
  ('bon-reflexe', 30000, 1),
  ('panneaux', 30000, 1),
  ('melange-couleurs', 30000, 1),
  ('oreille-dor', 30000, 1),
  ('memory', 30000, 1)
ON CONFLICT (mode_id) DO UPDATE
  SET max_score = EXCLUDED.max_score,
      min_ms_per_point = EXCLUDED.min_ms_per_point;

DO $$
DECLARE
  n_jeux integer;
  n_modes integer;
BEGIN
  SELECT count(*) INTO n_jeux FROM public.game_catalog
   WHERE game_id IN ('calcul-primaire', 'marchande', 'dictee-marcel', 'tri-mots', 'conjugaison-primaire', 'faute-primaire', 'ecoute-touche', 'phrase-primaire', 'classe-primaire', 'corps-humain', 'frise-primaire', 'pointe-carte', 'bon-reflexe', 'panneaux', 'melange-couleurs', 'oreille-dor', 'memory');
  SELECT count(*) INTO n_modes FROM public.mode_catalog
   WHERE mode_id IN ('calcul-primaire', 'marchande', 'dictee-marcel', 'tri-mots', 'conjugaison-primaire', 'faute-primaire', 'ecoute-touche', 'phrase-primaire', 'classe-primaire', 'corps-humain', 'frise-primaire', 'pointe-carte', 'bon-reflexe', 'panneaux', 'melange-couleurs', 'oreille-dor', 'memory');
  IF n_jeux < 17 OR n_modes < 17 THEN
    RAISE EXCEPTION 'Migration 678 incomplète : % jeux (17 attendus), % modes (17)', n_jeux, n_modes;
  END IF;
  RAISE NOTICE 'Migration 678 OK : les % jeux du primaire sont au catalogue.', n_jeux;
END $$;
