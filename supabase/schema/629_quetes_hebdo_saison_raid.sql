-- =============================================================================
-- Studuel — Migration 629 : LES QUÊTES DE LA SEMAINE, LE CARNET DE SAISON,
--                           LE PROVISEUR DU MOIS
--
-- Lucas, 25/11/2026 (docs/CADRAGE-PROFONDEUR.md) : « quêtes hebdo et
-- mensuelles inspirées de Genshin Impact ».
--
-- LES QUÊTES DE LA SEMAINE. Sept quêtes à gros compteur, du lundi au dimanche
-- (UTC), toutes COMPTÉES PAR LE SERVEUR dans ce qui existe déjà (xp_events,
-- profondeur_journal) : rien à déclarer côté client. Chacune paie de l'XP et
-- des matériaux, une fois. Six quêtes réclamées ouvrent le prix de la semaine
-- (une relique 4 étoiles). Le coffre de la semaine (617) reste tel quel.
--
-- LE CARNET DE SAISON. Une saison = un mois calendaire (UTC). Les points se
-- DÉRIVENT de ce qui est en base (aucun compteur à tenir) : 60 par jour
-- bouclé (coffre du jour), 150 par quête de la semaine réclamée, 40 par
-- étoile de Tour. 30 paliers de 140 points, deux voies : la voie libre pour
-- tous, la voie Studuel+ en plus pour les abonnés (`rente_abonne`, 616).
--
-- LE PROVISEUR DU MOIS. Le dragon a 12 000 points de vie ; chaque geste de
-- profondeur du mois le blesse (gardien vaincu : 200 × rang ; étoile de Tour :
-- 150 ; quête de la semaine : 100 ; jour bouclé : 50). À 25, 50, 75 et 100 %,
-- un butin. Le classement entre amis se lit par `raid_amis()`.
--
-- PRÉREQUIS : 205 + 577 (daily_quest_claims), 209 (xp_events source `quests`),
-- 616 (rente_abonne), 626, 627, 628. Idempotente. À exécuter à la main :
-- Supabase Dashboard → SQL Editor → Run. Sans elle, les trois écrans disent
-- « bientôt ».
-- =============================================================================

-- ─────────────────────────────────────────── 1. les quêtes de la semaine

CREATE TABLE IF NOT EXISTS public.quetes_hebdo_reclames (
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  lundi   DATE        NOT NULL,
  quete   TEXT        NOT NULL,
  le      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lundi, quete)
);

ALTER TABLE public.quetes_hebdo_reclames ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "quetes_hebdo_reclames_select_own" ON public.quetes_hebdo_reclames;
CREATE POLICY "quetes_hebdo_reclames_select_own" ON public.quetes_hebdo_reclames
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.quetes_hebdo_reclames FROM anon, authenticated;
GRANT SELECT ON public.quetes_hebdo_reclames TO authenticated;

-- LE CATALOGUE. MIROIR : lib/profondeur/quetes-hebdo.ts (QUETES_HEBDO), relu
-- par son test. `h_tout` (six quêtes réclamées) paie une relique 4 étoiles.
CREATE OR REPLACE FUNCTION public.quetes_hebdo_catalogue()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_array(
    jsonb_build_object('id', 'h_quiz',     'cible', 15, 'xp', 40, 'objet', 'poussiere',       'quantite', 30),
    jsonb_build_object('id', 'h_duels',    'cible', 8,  'xp', 40, 'objet', 'insigne_1',       'quantite', 1),
    jsonb_build_object('id', 'h_jeux',     'cible', 6,  'xp', 30, 'objet', 'fleur_lys',       'quantite', 2),
    jsonb_build_object('id', 'h_gardiens', 'cible', 2,  'xp', 60, 'objet', 'insigne_2',       'quantite', 1),
    jsonb_build_object('id', 'h_recolte',  'cible', 40, 'xp', 30, 'objet', 'fleur_campanule', 'quantite', 2),
    jsonb_build_object('id', 'h_jardin',   'cible', 6,  'xp', 30, 'objet', 'poussiere',       'quantite', 30),
    jsonb_build_object('id', 'h_tour',     'cible', 3,  'xp', 50, 'objet', 'fleur_edelweiss', 'quantite', 2),
    jsonb_build_object('id', 'h_tout',     'cible', 6,  'xp', 0,  'objet', 'relique_4',       'quantite', 1));
$$;
REVOKE ALL ON FUNCTION public.quetes_hebdo_catalogue() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quetes_hebdo_catalogue() TO authenticated;

-- Interne : les compteurs de la semaine qui commence ce lundi. {id: fait}.
CREATE OR REPLACE FUNCTION public.quetes_hebdo_compteurs(p_user UUID, p_lundi DATE)
RETURNS JSONB
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH bornes AS (
    SELECT (p_lundi::timestamp AT TIME ZONE 'utc') AS debut,
           ((p_lundi + 7)::timestamp AT TIME ZONE 'utc') AS fin),
  xp AS (
    SELECT source, count(*) AS n FROM public.xp_events, bornes
     WHERE user_id = p_user AND created_at >= debut AND created_at < fin
     GROUP BY source),
  jr AS (
    SELECT type, count(*) AS n, COALESCE(sum(valeur), 0) AS somme
      FROM public.profondeur_journal, bornes
     WHERE user_id = p_user AND le >= debut AND le < fin
     GROUP BY type)
  SELECT jsonb_build_object(
    'h_quiz',     COALESCE((SELECT n FROM xp WHERE source = 'quiz'), 0),
    'h_duels',    COALESCE((SELECT n FROM xp WHERE source = 'duel'), 0),
    'h_jeux',     COALESCE((SELECT sum(n) FROM xp WHERE source IN ('jeu', 'arene')), 0),
    'h_gardiens', COALESCE((SELECT n FROM xp WHERE source = 'traque'), 0),
    'h_recolte',  COALESCE((SELECT somme FROM jr WHERE type = 'recolte'), 0),
    'h_jardin',   COALESCE((SELECT n FROM jr WHERE type = 'cueillette'), 0),
    'h_tour',     COALESCE((SELECT somme FROM jr WHERE type = 'tour_etoile'), 0),
    'h_tout',     (SELECT count(*) FROM public.quetes_hebdo_reclames
                    WHERE user_id = p_user AND lundi = p_lundi AND quete <> 'h_tout'))
$$;
REVOKE ALL ON FUNCTION public.quetes_hebdo_compteurs(UUID, DATE) FROM PUBLIC, anon, authenticated;

-- {lundi, quetes: [{id, cible, fait, reclamee, xp, objet, quantite}]} ; NULL sans session.
CREATE OR REPLACE FUNCTION public.quetes_hebdo_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user  UUID := auth.uid();
  v_lundi DATE := date_trunc('week', (now() AT TIME ZONE 'utc'))::date;
  v_faits JSONB;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  v_faits := public.quetes_hebdo_compteurs(v_user, v_lundi);
  RETURN jsonb_build_object(
    'lundi', to_char(v_lundi, 'YYYY-MM-DD'),
    'quetes', (
      SELECT jsonb_agg(q || jsonb_build_object(
               'fait', LEAST((v_faits ->> (q ->> 'id'))::int, (q ->> 'cible')::int),
               'reclamee', EXISTS (SELECT 1 FROM public.quetes_hebdo_reclames r
                                    WHERE r.user_id = v_user AND r.lundi = v_lundi
                                      AND r.quete = q ->> 'id')))
        FROM jsonb_array_elements(public.quetes_hebdo_catalogue()) q));
END;
$$;
REVOKE ALL ON FUNCTION public.quetes_hebdo_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quetes_hebdo_etat() TO authenticated;

-- Réclame une quête finie. {ok, id, xp, objet, quantite, relique} ou
-- {ok:false, raison: anonyme | quete | pas_finie | deja}.
CREATE OR REPLACE FUNCTION public.quete_hebdo_reclamer(p_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_lundi   DATE := date_trunc('week', (now() AT TIME ZONE 'utc'))::date;
  v_quete   JSONB;
  v_fait    INTEGER;
  v_avant   INTEGER;
  v_xp      INTEGER := 0;
  v_relique JSONB;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  SELECT q INTO v_quete FROM jsonb_array_elements(public.quetes_hebdo_catalogue()) q
   WHERE q ->> 'id' = p_id;
  IF v_quete IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'quete'); END IF;

  v_fait := (public.quetes_hebdo_compteurs(v_user, v_lundi) ->> p_id)::int;
  IF v_fait < (v_quete ->> 'cible')::int THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'pas_finie', 'fait', v_fait);
  END IF;

  INSERT INTO public.quetes_hebdo_reclames (user_id, lundi, quete) VALUES (v_user, v_lundi, p_id)
  ON CONFLICT (user_id, lundi, quete) DO NOTHING;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'deja'); END IF;

  IF (v_quete ->> 'xp')::int > 0 THEN
    PERFORM public.wallet_ensure(v_user);
    SELECT xp INTO v_avant FROM public.user_wallet WHERE user_id = v_user;
    PERFORM public.wallet_grant_xp(v_user, 'quests',
                                   'hebdo:' || to_char(v_lundi, 'YYYY-MM-DD') || ':' || p_id,
                                   (v_quete ->> 'xp')::int);
    SELECT GREATEST(0, xp - COALESCE(v_avant, 0)) INTO v_xp FROM public.user_wallet WHERE user_id = v_user;
  END IF;
  IF v_quete ->> 'objet' = 'relique_4' THEN
    v_relique := public.relique_creer(v_user, NULL, 4);
  ELSE
    PERFORM public.sac_ajouter(v_user, v_quete ->> 'objet', (v_quete ->> 'quantite')::int);
  END IF;

  RETURN jsonb_build_object('ok', true, 'id', p_id, 'xp', v_xp, 'objet', v_quete ->> 'objet',
                            'quantite', (v_quete ->> 'quantite')::int, 'relique', v_relique);
END;
$$;
REVOKE ALL ON FUNCTION public.quete_hebdo_reclamer(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quete_hebdo_reclamer(TEXT) TO authenticated;

-- ───────────────────────────────────────────────── 2. le carnet de saison

CREATE TABLE IF NOT EXISTS public.carnet_saison_reclames (
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  saison  TEXT        NOT NULL CHECK (saison ~ '^\d{4}-\d{2}$'),
  palier  SMALLINT    NOT NULL CHECK (palier BETWEEN 1 AND 30),
  voie    TEXT        NOT NULL CHECK (voie IN ('libre', 'plus')),
  le      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, saison, palier, voie)
);

ALTER TABLE public.carnet_saison_reclames ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "carnet_saison_reclames_select_own" ON public.carnet_saison_reclames;
CREATE POLICY "carnet_saison_reclames_select_own" ON public.carnet_saison_reclames
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.carnet_saison_reclames FROM anon, authenticated;
GRANT SELECT ON public.carnet_saison_reclames TO authenticated;

-- MIROIR : lib/profondeur/carnet-saison.ts (BAREME_SAISON), relu par son test.
CREATE OR REPLACE FUNCTION public.carnet_saison_bareme()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'paliers', 30,
    'points_par_palier', 140,
    'points_jour', 60,
    'points_quete_hebdo', 150,
    'points_etoile_tour', 40);
$$;
REVOKE ALL ON FUNCTION public.carnet_saison_bareme() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.carnet_saison_bareme() TO authenticated;

-- Interne : les gestes du mois d'un élève, d'où se dérivent les points de
-- saison ET les dégâts au Proviseur. {jours, quetes, etoiles, rangs}.
CREATE OR REPLACE FUNCTION public.profondeur_mois(p_user UUID, p_mois TEXT)
RETURNS JSONB
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH bornes AS (
    SELECT to_date(p_mois || '-01', 'YYYY-MM-DD') AS d1,
           (to_date(p_mois || '-01', 'YYYY-MM-DD') + INTERVAL '1 month')::date AS d2)
  SELECT jsonb_build_object(
    'jours', (SELECT count(DISTINCT day_key) FROM public.daily_quest_claims, bornes
               WHERE user_id = p_user AND quest_id = '__jour__' AND day_key >= d1 AND day_key < d2),
    'quetes', (SELECT count(*) FROM public.quetes_hebdo_reclames, bornes
                WHERE user_id = p_user AND quete <> 'h_tout'
                  AND le >= (d1::timestamp AT TIME ZONE 'utc') AND le < (d2::timestamp AT TIME ZONE 'utc')),
    'etoiles', (SELECT COALESCE(sum(etoiles), 0) FROM public.tour_etages
                 WHERE user_id = p_user AND mois = p_mois),
    'rangs', (SELECT COALESCE(sum(valeur), 0) FROM public.profondeur_journal, bornes
               WHERE user_id = p_user AND type = 'gardien'
                 AND le >= (d1::timestamp AT TIME ZONE 'utc') AND le < (d2::timestamp AT TIME ZONE 'utc')))
$$;
REVOKE ALL ON FUNCTION public.profondeur_mois(UUID, TEXT) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.carnet_saison_points(p_user UUID, p_mois TEXT)
RETURNS INTEGER
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT ((m ->> 'jours')::int * (b ->> 'points_jour')::int
        + (m ->> 'quetes')::int * (b ->> 'points_quete_hebdo')::int
        + (m ->> 'etoiles')::int * (b ->> 'points_etoile_tour')::int)
    FROM (SELECT public.profondeur_mois(p_user, p_mois) AS m, public.carnet_saison_bareme() AS b) x
$$;
REVOKE ALL ON FUNCTION public.carnet_saison_points(UUID, TEXT) FROM PUBLIC, anon, authenticated;

-- La récompense d'un palier sur une voie : {objet, quantite} | {relique: rareté}
-- | {gemmes: n}. MIROIR : recompenseDuPalier (lib/profondeur/carnet-saison.ts),
-- relu palier par palier par son test.
CREATE OR REPLACE FUNCTION public.carnet_saison_recompense(p_palier INTEGER, p_voie TEXT)
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE
    WHEN p_palier IS NULL OR p_palier < 1 OR p_palier > 30 THEN NULL
    WHEN p_voie = 'libre' THEN CASE
      WHEN p_palier % 10 = 0 THEN jsonb_build_object('relique', CASE WHEN p_palier = 30 THEN 5 ELSE 4 END)
      WHEN p_palier % 5 = 0  THEN jsonb_build_object('gemmes', 5)
      WHEN p_palier % 4 = 0  THEN jsonb_build_object('objet', 'poussiere', 'quantite', 40)
      WHEN p_palier % 4 = 1  THEN jsonb_build_object(
             'objet', 'ess_' || (public.profondeur_familles())[1 + p_palier % 6] || '_1', 'quantite', 4)
      WHEN p_palier % 4 = 2  THEN jsonb_build_object(
             'objet', (ARRAY['fleur_lys', 'fleur_campanule', 'fleur_edelweiss'])[1 + p_palier % 3], 'quantite', 2)
      ELSE jsonb_build_object('objet', CASE WHEN p_palier > 15 THEN 'insigne_2' ELSE 'insigne_1' END, 'quantite', 1)
    END
    WHEN p_voie = 'plus' THEN CASE
      WHEN p_palier % 10 = 0 THEN jsonb_build_object('relique', CASE WHEN p_palier = 10 THEN 4 ELSE 5 END)
      WHEN p_palier % 5 = 0  THEN jsonb_build_object(
             'objet', 'ess_' || (public.profondeur_familles())[1 + p_palier % 6] || '_3', 'quantite', 2)
      WHEN p_palier % 4 = 0  THEN jsonb_build_object('objet', 'poussiere', 'quantite', 80)
      WHEN p_palier % 4 = 1  THEN jsonb_build_object(
             'objet', 'ess_' || (public.profondeur_familles())[1 + p_palier % 6] || '_2', 'quantite', 2)
      WHEN p_palier % 4 = 2  THEN CASE WHEN p_palier % 8 = 2
             THEN jsonb_build_object('objet', 'fleur_givre', 'quantite', 1)
             ELSE jsonb_build_object('objet', 'fleur_edelweiss', 'quantite', 2) END
      ELSE jsonb_build_object('objet', CASE WHEN p_palier > 15 THEN 'insigne_3' ELSE 'insigne_2' END, 'quantite', 1)
    END
    ELSE NULL END
$$;
REVOKE ALL ON FUNCTION public.carnet_saison_recompense(INTEGER, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.carnet_saison_recompense(INTEGER, TEXT) TO authenticated;

-- {saison, points, abonne, reclames: [{palier, voie}]} ; NULL sans session.
CREATE OR REPLACE FUNCTION public.carnet_saison_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_mois TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  RETURN jsonb_build_object(
    'saison', v_mois,
    'points', public.carnet_saison_points(v_user, v_mois),
    'abonne', COALESCE(public.rente_abonne(v_user), false),
    'reclames', COALESCE((SELECT jsonb_agg(jsonb_build_object('palier', palier, 'voie', voie))
                            FROM public.carnet_saison_reclames
                           WHERE user_id = v_user AND saison = v_mois), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.carnet_saison_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.carnet_saison_etat() TO authenticated;

-- Interne : verse une récompense ({objet, quantite} | {relique} | {gemmes}) et
-- rend ce qui a été versé, dans la même forme (la relique tirée à la place
-- de sa rareté).
CREATE OR REPLACE FUNCTION public.profondeur_verser(p_user UUID, p_recompense JSONB, p_source TEXT, p_cle TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_recompense ? 'relique' THEN
    RETURN jsonb_build_object('relique', public.relique_creer(p_user, NULL, (p_recompense ->> 'relique')::int));
  ELSIF p_recompense ? 'gemmes' THEN
    RETURN jsonb_build_object('gemmes', public.profondeur_gemmes(p_user, p_source, p_cle,
                                                                   (p_recompense ->> 'gemmes')::int));
  ELSIF p_recompense ? 'objet' THEN
    PERFORM public.sac_ajouter(p_user, p_recompense ->> 'objet', (p_recompense ->> 'quantite')::int);
    RETURN p_recompense;
  END IF;
  RETURN '{}'::jsonb;
END;
$$;
REVOKE ALL ON FUNCTION public.profondeur_verser(UUID, JSONB, TEXT, TEXT) FROM PUBLIC, anon, authenticated;

-- Réclame un palier. {ok, palier, voie, recompense} ou {ok:false, raison:
-- anonyme | palier | points | abonnement | deja}.
CREATE OR REPLACE FUNCTION public.carnet_saison_reclamer(p_palier INTEGER, p_voie TEXT)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_mois   TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
  v_bareme JSONB := public.carnet_saison_bareme();
  v_rec    JSONB := public.carnet_saison_recompense(p_palier, p_voie);
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF v_rec IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'palier'); END IF;
  IF public.carnet_saison_points(v_user, v_mois) < p_palier * (v_bareme ->> 'points_par_palier')::int THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'points');
  END IF;
  IF p_voie = 'plus' AND NOT COALESCE(public.rente_abonne(v_user), false) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'abonnement');
  END IF;

  INSERT INTO public.carnet_saison_reclames (user_id, saison, palier, voie)
  VALUES (v_user, v_mois, p_palier, p_voie)
  ON CONFLICT (user_id, saison, palier, voie) DO NOTHING;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'deja'); END IF;

  RETURN jsonb_build_object('ok', true, 'palier', p_palier, 'voie', p_voie,
           'recompense', public.profondeur_verser(v_user, v_rec, 'saison',
                                                  v_mois || ':' || p_palier || ':' || p_voie));
END;
$$;
REVOKE ALL ON FUNCTION public.carnet_saison_reclamer(INTEGER, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.carnet_saison_reclamer(INTEGER, TEXT) TO authenticated;

-- ────────────────────────────────────────────── 3. le Proviseur du mois

CREATE TABLE IF NOT EXISTS public.raid_reclames (
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  mois    TEXT        NOT NULL CHECK (mois ~ '^\d{4}-\d{2}$'),
  palier  SMALLINT    NOT NULL CHECK (palier BETWEEN 1 AND 4),
  le      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, mois, palier)
);

ALTER TABLE public.raid_reclames ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "raid_reclames_select_own" ON public.raid_reclames;
CREATE POLICY "raid_reclames_select_own" ON public.raid_reclames
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.raid_reclames FROM anon, authenticated;
GRANT SELECT ON public.raid_reclames TO authenticated;

-- MIROIR : lib/profondeur/raid.ts (BAREME_RAID), relu par son test.
CREATE OR REPLACE FUNCTION public.raid_bareme()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'pv', 12000,
    'degats_rang', 200,
    'degats_etoile', 150,
    'degats_quete', 100,
    'degats_jour', 50);
$$;
REVOKE ALL ON FUNCTION public.raid_bareme() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.raid_bareme() TO authenticated;

CREATE OR REPLACE FUNCTION public.raid_degats(p_user UUID, p_mois TEXT)
RETURNS INTEGER
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT LEAST((b ->> 'pv')::int,
               (m ->> 'rangs')::int * (b ->> 'degats_rang')::int
             + (m ->> 'etoiles')::int * (b ->> 'degats_etoile')::int
             + (m ->> 'quetes')::int * (b ->> 'degats_quete')::int
             + (m ->> 'jours')::int * (b ->> 'degats_jour')::int)
    FROM (SELECT public.profondeur_mois(p_user, p_mois) AS m, public.raid_bareme() AS b) x
$$;
REVOKE ALL ON FUNCTION public.raid_degats(UUID, TEXT) FROM PUBLIC, anon, authenticated;

-- Le butin d'un palier (1 = 25 % … 4 = 100 %) : une LISTE de récompenses.
-- MIROIR : BUTIN_RAID (lib/profondeur/raid.ts), relu par son test.
CREATE OR REPLACE FUNCTION public.raid_butin(p_palier INTEGER)
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE p_palier
    WHEN 1 THEN '[{"objet": "poussiere", "quantite": 100}, {"objet": "insigne_1", "quantite": 3}]'::jsonb
    WHEN 2 THEN '[{"relique": 4}, {"objet": "fleur_edelweiss", "quantite": 3}]'::jsonb
    WHEN 3 THEN '[{"objet": "insigne_3", "quantite": 2}, {"objet": "fleur_givre", "quantite": 2}]'::jsonb
    WHEN 4 THEN '[{"relique": 5}, {"gemmes": 10}]'::jsonb
    ELSE NULL END
$$;
REVOKE ALL ON FUNCTION public.raid_butin(INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.raid_butin(INTEGER) TO authenticated;

-- {mois, degats, pv, reclames: [palier…], gestes: {jours, quetes, etoiles, rangs}} ; NULL sans session.
CREATE OR REPLACE FUNCTION public.raid_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_mois TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  RETURN jsonb_build_object(
    'mois', v_mois,
    'degats', public.raid_degats(v_user, v_mois),
    'pv', (public.raid_bareme() ->> 'pv')::int,
    'gestes', public.profondeur_mois(v_user, v_mois),
    'reclames', COALESCE((SELECT jsonb_agg(palier ORDER BY palier) FROM public.raid_reclames
                           WHERE user_id = v_user AND mois = v_mois), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.raid_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.raid_etat() TO authenticated;

-- Réclame le butin d'un palier atteint. {ok, palier, butin: […]} ou
-- {ok:false, raison: anonyme | palier | degats | deja}.
CREATE OR REPLACE FUNCTION public.raid_reclamer(p_palier INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user  UUID := auth.uid();
  v_mois  TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
  v_butin JSONB := public.raid_butin(p_palier);
  v_verse JSONB := '[]'::jsonb;
  v_rec   JSONB;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF v_butin IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'palier'); END IF;
  IF public.raid_degats(v_user, v_mois) * 4 < (public.raid_bareme() ->> 'pv')::int * p_palier THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'degats');
  END IF;

  INSERT INTO public.raid_reclames (user_id, mois, palier) VALUES (v_user, v_mois, p_palier)
  ON CONFLICT (user_id, mois, palier) DO NOTHING;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'deja'); END IF;

  FOR v_rec IN SELECT * FROM jsonb_array_elements(v_butin) LOOP
    v_verse := v_verse || public.profondeur_verser(v_user, v_rec, 'raid', v_mois || ':' || p_palier);
  END LOOP;
  RETURN jsonb_build_object('ok', true, 'palier', p_palier, 'butin', v_verse);
END;
$$;
REVOKE ALL ON FUNCTION public.raid_reclamer(INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.raid_reclamer(INTEGER) TO authenticated;

-- Les dégâts du mois de mes amis (et les miens), du plus fort au plus faible.
-- [{id, pseudo, degats, moi}] ; NULL sans session.
CREATE OR REPLACE FUNCTION public.raid_amis()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_mois TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  RETURN COALESCE((
    SELECT jsonb_agg(jsonb_build_object('id', t.id, 'pseudo', t.pseudo, 'degats', t.degats,
                                        'moi', t.id = v_user) ORDER BY t.degats DESC, t.pseudo)
      FROM (SELECT p.id, COALESCE(p.gamertag, 'Joueur') AS pseudo,
                   public.raid_degats(p.id, v_mois) AS degats
              FROM public.profiles p
             WHERE p.id = v_user
                OR p.id IN (SELECT CASE WHEN f.requester_id = v_user THEN f.addressee_id ELSE f.requester_id END
                              FROM public.friendships f
                             WHERE f.status = 'accepted'
                               AND (f.requester_id = v_user OR f.addressee_id = v_user))
             LIMIT 60) t), '[]'::jsonb);
END;
$$;
REVOKE ALL ON FUNCTION public.raid_amis() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.raid_amis() TO authenticated;

-- ---------------------------------------------------------------------------
-- LES DUS : tout ce qui attend l'élève (quêtes finies, paliers, butins, fleurs
-- mûres), en UNE lecture pour l'arène — elle pose les pastilles du menu sans
-- ajouter quatre allers-retours à son ouverture.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.profondeur_dus()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN RETURN NULL; END IF;
  RETURN jsonb_build_object(
    'quetes', public.quetes_hebdo_etat(),
    'saison', public.carnet_saison_etat(),
    'raid',   public.raid_etat(),
    'jardin', public.jardin_etat());
END;
$$;
REVOKE ALL ON FUNCTION public.profondeur_dus() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.profondeur_dus() TO authenticated;

DO $$
BEGIN
  IF (public.carnet_saison_bareme() ->> 'points_par_palier')::int <> 140
     OR (public.raid_bareme() ->> 'pv')::int <> 12000
     OR jsonb_array_length(public.quetes_hebdo_catalogue()) <> 8 THEN
    RAISE EXCEPTION 'Migration 629 : barème des quêtes, de la saison ou du Proviseur inattendu';
  END IF;
  RAISE NOTICE 'Migration 629 OK : 7 quêtes de la semaine et leur prix, le carnet de saison (30 paliers, 2 voies), le Proviseur du mois (12 000 PV, 4 butins).';
END $$;
