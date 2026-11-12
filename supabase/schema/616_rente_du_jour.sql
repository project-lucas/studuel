-- =============================================================================
-- Studuel — Migration 616 : LA RENTE DU JOUR DE STUDUEL+
--
-- Lucas, 11/11/2026 : « une animation qui s'affiche chaque jour pour tous les
-- users qui ont pris Studuel+ […] une page qui apparaîtrait après l'écran de
-- chargement et qui permettrait au user de récupérer ses gemmes comme convenu
-- dans l'abonnement. Genshin Impact, eux, donnent un petit peu mais chaque
-- jour (pas bête). » Choix du même jour : la bourse du rentier (maquette B).
--
-- LA RENTE NE POUSSE PLUS EN CONTINU, ELLE SE REÇOIT CHAQUE JOUR. Le coffre de
-- la 580 (une gemme toutes les 2 h 48, récoltée quand on veut) est REMPLACÉ
-- par un versement quotidien : à la première ouverture de l'app du jour, la
-- bourse attend l'abonné ; un tap, et la rente du jour est versée. Même budget
-- (9 × 7 = 63 gemmes la semaine, contre 60), mais un RENDEZ-VOUS chaque jour.
-- Un jour sans ouvrir l'app est un jour perdu : on ne rattrape pas (Genshin).
--
-- CE QU'ELLE INSTALLE.
--   1. `rente_jour_montant()` — LE montant du jour, à UN seul endroit (Lucas :
--      « le montant journalier sera sûrement changé ») ; miroir applicatif
--      `RENTE_JOUR_GEMMES` (lib/studuel-plus/rente-jour.ts, testé contre ce
--      fichier) ;
--   2. `rente_jour_etat()` (lecture) : abonné ? déjà reçue aujourd'hui ? le
--      montant, le jour (UTC, comme toute l'app), les jours d'abonnement
--      restants (NULL = sans échéance) ;
--   3. `rente_jour_recevoir()` (versement) : une ligne `gem_events` source
--      `rente`, clé `jour:AAAA-MM-JJ` — la clé unique de gem_events (192)
--      interdit le double versement, même depuis deux onglets ;
--   4. le coffre de la 580 se tait : `rente_recolter()` répond « vide ».
--      `rente_etat()` reste (aucun écran ne la lit plus).
--
-- Aucune nouvelle table : `gem_events` est le registre (le cumul de la rente
-- se lit en sommant ses lignes `rente`).
-- PRÉREQUIS : 192 (gem_events), 221 (subscription_grants), 580 (source `rente`,
-- `rente_abonne`). Idempotent.
-- À exécuter à la main dans : Supabase Dashboard → SQL Editor → New query → Run.
-- =============================================================================

-- ─────────────────────────────────────────────── 1. le montant, à un endroit

CREATE OR REPLACE FUNCTION public.rente_jour_montant()
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$ SELECT 9 $$;
REVOKE ALL ON FUNCTION public.rente_jour_montant() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.rente_jour_montant() TO authenticated;

-- La clé du jour, en UTC (lib/time.ts : les jours sont des clés UTC).
CREATE OR REPLACE FUNCTION public.rente_jour_cle()
RETURNS TEXT
LANGUAGE sql
STABLE
AS $$ SELECT to_char(now() AT TIME ZONE 'utc', 'YYYY-MM-DD') $$;
REVOKE ALL ON FUNCTION public.rente_jour_cle() FROM PUBLIC, anon, authenticated;

-- Jours d'abonnement restants : NULL quand un droit actif n'a pas d'échéance
-- (offert, test, coach) ou quand on ne sait pas (abonnement posé sans droit).
CREATE OR REPLACE FUNCTION public.rente_jour_restants(p_user UUID)
RETURNS INTEGER
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_sans_fin BOOLEAN;
  v_fin      TIMESTAMPTZ;
BEGIN
  IF to_regclass('public.subscription_grants') IS NULL THEN RETURN NULL; END IF;
  SELECT bool_or(expires_at IS NULL), max(expires_at)
    INTO v_sans_fin, v_fin
    FROM public.subscription_grants
   WHERE user_id = p_user
     AND (expires_at IS NULL OR expires_at > now());
  IF v_sans_fin IS DISTINCT FROM false OR v_fin IS NULL THEN RETURN NULL; END IF;
  RETURN GREATEST(1, ceil(extract(epoch FROM (v_fin - now())) / 86400.0)::int);
END;
$$;
REVOKE ALL ON FUNCTION public.rente_jour_restants(UUID) FROM PUBLIC, anon, authenticated;

-- ─────────────────────────────────────────────────────────── 2. l'état

CREATE OR REPLACE FUNCTION public.rente_jour_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_jour   TEXT := public.rente_jour_cle();
  v_abonne BOOLEAN;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  v_abonne := public.rente_abonne(v_user);
  RETURN jsonb_build_object(
    'abonne', v_abonne,
    'jour', v_jour,
    'recue', EXISTS (SELECT 1 FROM public.gem_events
                      WHERE user_id = v_user AND source = 'rente'
                        AND source_key = 'jour:' || v_jour),
    'montant', public.rente_jour_montant(),
    'restants', CASE WHEN v_abonne THEN public.rente_jour_restants(v_user) END,
    'total', COALESCE((SELECT sum(amount) FROM public.gem_events
                        WHERE user_id = v_user AND source = 'rente'), 0));
END;
$$;
REVOKE ALL ON FUNCTION public.rente_jour_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rente_jour_etat() TO authenticated;

-- ─────────────────────────────────────────────────────── 3. le versement

-- Rend {ok, gemmes, solde, jour} ou {ok:false, raison: anonyme | abonnement |
-- deja}. Le client n'annonce aucun montant : c'est la base qui le fixe.
CREATE OR REPLACE FUNCTION public.rente_jour_recevoir()
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_jour    TEXT := public.rente_jour_cle();
  v_montant INTEGER := public.rente_jour_montant();
  v_ligne   BIGINT;
  v_solde   INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF NOT public.rente_abonne(v_user) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'abonnement');
  END IF;

  INSERT INTO public.gem_events (user_id, source, source_key, amount)
  VALUES (v_user, 'rente', 'jour:' || v_jour, v_montant)
  ON CONFLICT (user_id, source, source_key) DO NOTHING
  RETURNING id INTO v_ligne;

  IF v_ligne IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'deja', 'jour', v_jour);
  END IF;

  UPDATE public.profiles SET gems = COALESCE(gems, 0) + v_montant WHERE id = v_user
  RETURNING gems INTO v_solde;

  RETURN jsonb_build_object('ok', true, 'gemmes', v_montant, 'solde', v_solde, 'jour', v_jour);
END;
$$;
REVOKE ALL ON FUNCTION public.rente_jour_recevoir() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rente_jour_recevoir() TO authenticated;

-- ─────────────────────────────────── 4. le coffre continu de la 580 se tait

-- Un écran resté ouvert sur l'ancien coffre ne doit pas verser une seconde
-- rente : la récolte répond « vide ». La signature et la forme de la réponse
-- de la 580 sont gardées.
CREATE OR REPLACE FUNCTION public.rente_recolter()
RETURNS JSONB
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$ SELECT jsonb_build_object('ok', false, 'raison', 'vide') $$;
REVOKE ALL ON FUNCTION public.rente_recolter() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rente_recolter() TO authenticated;
