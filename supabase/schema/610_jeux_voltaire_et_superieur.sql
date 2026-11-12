-- =============================================================================
-- Studuel — Migration 610 : RÈGLES DE FRANÇAIS (PROJET VOLTAIRE) & MODES DE JEU
-- DU SUPÉRIEUR (L1 → M2).
--
-- 1. `regles-francais` dans le salon Français (ouvert à toutes les classes) :
--    conjugaison, accords du participe passé, homophones et pièges syntaxiques
--    façon Projet Voltaire.
-- 2. Les cinq modes de jeu des cursus universitaires (L1 → M2) :
--    - Droit pénal (`droit-penal`) : `qualification-penale` + `programme`
--    - Macroéconomie (`macroeconomie`) : `choc-economique` + `programme`
--    - Psychologie cognitive (`psycho-cognitive`) : `qui-a-theorise` + `programme`
--    - Physiologie (`physiologie`) : `diagnostic-express` + `programme`
--    - Physiologie de l’exercice (`physiologie-exercice`) : `filiere-effort` + `programme`
-- =============================================================================

INSERT INTO public.game_catalog (subject_slug, game_id) VALUES
  ('francais', 'regles-francais'),
  ('droit-penal', 'qualification-penale'),
  ('droit-penal', 'programme'),
  ('macroeconomie', 'choc-economique'),
  ('macroeconomie', 'programme'),
  ('psycho-cognitive', 'qui-a-theorise'),
  ('psycho-cognitive', 'programme'),
  ('physiologie', 'diagnostic-express'),
  ('physiologie', 'programme'),
  ('physiologie-exercice', 'filiere-effort'),
  ('physiologie-exercice', 'programme')
ON CONFLICT (subject_slug, game_id) DO NOTHING;

INSERT INTO public.mode_catalog (mode_id, max_score, min_ms_per_point) VALUES
  ('regles-francais', 30000, 1),
  ('qualification-penale', 30000, 1),
  ('choc-economique', 30000, 1),
  ('qui-a-theorise', 30000, 1),
  ('diagnostic-express', 30000, 1),
  ('filiere-effort', 30000, 1)
ON CONFLICT (mode_id) DO UPDATE
  SET max_score = EXCLUDED.max_score,
      min_ms_per_point = EXCLUDED.min_ms_per_point;
