-- =============================================================================
-- Studuel — Migration 677 : LE DUEL CLASSÉ DANS TOUTES LES MATIÈRES (08/12/2026).
--
-- La roulette de l'arène propose désormais toutes les matières de la classe
-- (lib/defi/duel-matieres) : les sciences et l'EMC au primaire, la philosophie ou
-- les SES au lycée, les matières de licence. Mais `apply_game_trophies` refuse les
-- trophées d'un couple (matière, jeu) absent de `game_catalog` (238) : on y inscrit
-- le duel de chaque matière.
--
-- Idempotente. Après l'ajout d'une matière, la rejouer suffit.
-- =============================================================================

INSERT INTO public.game_catalog (subject_slug, game_id)
SELECT slug, 'programme' FROM public.subjects
ON CONFLICT (subject_slug, game_id) DO NOTHING;
