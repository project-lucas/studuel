-- =============================================================================
-- Studuel — Migration 651 : STUDUEL+ SE PAIE SUR LE WEB (Stripe)
--
-- LE CONTEXTE (27/11/2026) : Apple a refusé la 1.0, Google Play attend le
-- D-U-N-S. Studuel+ se vend donc d'abord sur le site, par Stripe Checkout.
-- Jusqu'ici, `profiles.subscription_tier` ne s'écrivait qu'à la main
-- (`grant_subscription`, 221) ou par un groupe de coach (594).
--
-- CE QUE FAIT CETTE MIGRATION
--   1. `abonnements` : UNE ligne par abonnement chez un fournisseur de
--      paiement — 'stripe' aujourd'hui, 'revenuecat' le jour où les stores
--      vendront aussi. C'est le SEUL endroit où vit l'état d'un abonnement
--      payé ; le palier du profil s'en déduit.
--   2. `abonnement_appliquer(...)` : écrit cette ligne (rejouable, l'état
--      présent écrase l'ancien) puis recalcule `profiles.subscription_tier` :
--        · un abonnement payé ouvert → son palier ;
--        · sinon, le dernier octroi À LA MAIN encore valable (admin, coach,
--          cadeau, test — `subscription_grants`, 221/594/561) → son palier ;
--        · sinon 'free'.
--      Chaque changement de palier se journalise dans `subscription_grants`
--      (source 'stripe', échéance = fin de période + 3 jours : si un
--      renouvellement se perdait, `expire_subscriptions` reprendrait la main).
--
-- SÉCURITÉ
--   · La RPC n'est exécutable QUE par `service_role` : seul le serveur (le
--     webhook Stripe, la page de retour) l'appelle, avec la clé service déjà
--     posée sur Vercel. Ni anon ni un élève connecté ne peuvent s'abonner seuls.
--   · `abonnements` : l'élève LIT ses lignes (pour « Gérer mon abonnement »),
--     n'en écrit aucune. Aucune donnée bancaire : des identifiants Stripe.
--   · ON DELETE CASCADE vers `profiles` : `compte_supprimer` emporte tout.
--
-- PRÉREQUIS : schema.sql (profiles), 221 (subscription_grants). Idempotente.
-- À exécuter à la main dans : Supabase Dashboard → SQL Editor → New query → Run.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. ABONNEMENTS — l'état présent de chaque abonnement payé
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.abonnements (
  id                      TEXT PRIMARY KEY CHECK (length(id) BETWEEN 4 AND 120),
  fournisseur             TEXT NOT NULL CHECK (fournisseur IN ('stripe', 'revenuecat')),
  user_id                 UUID NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  client_id               TEXT CHECK (client_id IS NULL OR length(client_id) <= 120),
  offre                   TEXT CHECK (offre IS NULL OR length(offre) <= 40),
  -- Le palier que l'abonnement ouvre quand il est ouvert. Pas d'énumération
  -- ici : le CHECK de `profiles.subscription_tier` fait autorité.
  tier                    TEXT NOT NULL CHECK (length(tier) <= 10),
  statut                  TEXT NOT NULL CHECK (length(statut) <= 30),
  acces                   BOOLEAN NOT NULL DEFAULT false,
  fin_periode             TIMESTAMPTZ,
  resiliation_fin_periode BOOLEAN NOT NULL DEFAULT false,
  created_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
  maj_at                  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS abonnements_user_idx ON public.abonnements (user_id, maj_at DESC);
CREATE INDEX IF NOT EXISTS abonnements_client_idx ON public.abonnements (client_id);

ALTER TABLE public.abonnements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "abonnements_select_self_or_admin" ON public.abonnements;
CREATE POLICY "abonnements_select_self_or_admin" ON public.abonnements
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_admin());

REVOKE ALL ON public.abonnements FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.abonnements TO authenticated;
GRANT ALL ON public.abonnements TO service_role;

-- -----------------------------------------------------------------------------
-- 2. ABONNEMENT_APPLIQUER — écrit l'état, recalcule le palier du profil
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.abonnement_appliquer(
  p_fournisseur    TEXT,
  p_abonnement_id  TEXT,
  p_user_id        UUID,
  p_client_id      TEXT,
  p_offre          TEXT,
  p_tier           TEXT,
  p_statut         TEXT,
  p_acces          BOOLEAN,
  p_fin_periode    TIMESTAMPTZ,
  p_resiliation    BOOLEAN DEFAULT false
)
RETURNS TEXT
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ancien   TEXT;
  v_nouveau  TEXT;
  v_expire   TIMESTAMPTZ;
  v_paye     RECORD;
  v_paye_id  TEXT;
  v_main     RECORD;
BEGIN
  IF p_user_id IS NULL OR p_abonnement_id IS NULL THEN
    RAISE EXCEPTION 'abonnement sans utilisateur ou sans identifiant';
  END IF;

  SELECT subscription_tier INTO v_ancien FROM public.profiles WHERE id = p_user_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'profil introuvable : %', p_user_id;
  END IF;

  -- Un abonnement ne change jamais de titulaire : le rejeu d'un événement
  -- portant un autre utilisateur est refusé plutôt que d'ouvrir un compte tiers.
  IF EXISTS (
    SELECT 1 FROM public.abonnements
     WHERE id = p_abonnement_id AND user_id <> p_user_id
  ) THEN
    RAISE EXCEPTION 'abonnement % deja rattache a un autre compte', p_abonnement_id;
  END IF;

  INSERT INTO public.abonnements AS a
    (id, fournisseur, user_id, client_id, offre, tier, statut, acces, fin_periode, resiliation_fin_periode)
  VALUES
    (p_abonnement_id, p_fournisseur, p_user_id, p_client_id, p_offre,
     COALESCE(p_tier, 'free'), p_statut, COALESCE(p_acces, false), p_fin_periode, COALESCE(p_resiliation, false))
  ON CONFLICT (id) DO UPDATE SET
    client_id               = COALESCE(EXCLUDED.client_id, a.client_id),
    offre                   = COALESCE(EXCLUDED.offre, a.offre),
    tier                    = EXCLUDED.tier,
    statut                  = EXCLUDED.statut,
    acces                   = EXCLUDED.acces,
    fin_periode             = EXCLUDED.fin_periode,
    resiliation_fin_periode = EXCLUDED.resiliation_fin_periode,
    maj_at                  = now();

  -- 1) Un abonnement payé ouvert, le plus lointain.
  SELECT tier, fin_periode, id INTO v_paye
    FROM public.abonnements
   WHERE user_id = p_user_id AND acces AND tier <> 'free'
   ORDER BY fin_periode DESC NULLS FIRST
   LIMIT 1;

  IF FOUND THEN
    v_paye_id := v_paye.id;
    v_nouveau := v_paye.tier;
    v_expire  := CASE WHEN v_paye.fin_periode IS NULL THEN NULL
                      ELSE v_paye.fin_periode + interval '3 days' END;
  ELSE
    -- 2) Sinon, le dernier octroi à la main (admin, coach, cadeau, test),
    --    s'il est encore valable.
    SELECT tier, expires_at INTO v_main
      FROM public.subscription_grants
     WHERE user_id = p_user_id
       AND source NOT IN ('stripe', 'revenuecat', 'expiration')
     ORDER BY created_at DESC
     LIMIT 1;
    IF FOUND AND v_main.tier <> 'free' AND (v_main.expires_at IS NULL OR v_main.expires_at > now()) THEN
      v_nouveau := v_main.tier;
    ELSE
      v_nouveau := 'free';
    END IF;
    v_expire := NULL;
  END IF;

  IF v_nouveau IS DISTINCT FROM v_ancien THEN
    UPDATE public.profiles SET subscription_tier = v_nouveau WHERE id = p_user_id;
  END IF;

  -- La trace, seulement quand quelque chose change, pour qu'un rejeu ne
  -- remplisse pas le journal :
  --   · abonnement payé ouvert : une ligne si le palier OU l'échéance diffère
  --     du dernier octroi (un renouvellement repousse l'échéance) ;
  --   · plus d'abonnement payé et retour au gratuit : une ligne de révocation ;
  --   · retour au palier d'un octroi à la main : AUCUNE ligne, elle masquerait
  --     cet octroi (et son échéance) aux yeux de `expire_subscriptions`.
  IF v_paye_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM (
        SELECT g.tier, g.expires_at
          FROM public.subscription_grants g
         WHERE g.user_id = p_user_id
         ORDER BY g.created_at DESC
         LIMIT 1
      ) d
       WHERE d.tier = v_nouveau AND d.expires_at IS NOT DISTINCT FROM v_expire
    ) THEN
      INSERT INTO public.subscription_grants (user_id, tier, expires_at, source, reference, granted_by)
      VALUES (p_user_id, v_nouveau, v_expire, p_fournisseur, left(v_paye_id, 120), NULL);
    END IF;
  ELSIF v_nouveau = 'free' AND v_ancien IS DISTINCT FROM 'free' THEN
    INSERT INTO public.subscription_grants (user_id, tier, expires_at, source, reference, granted_by)
    VALUES (p_user_id, 'free', NULL, p_fournisseur, left(p_abonnement_id, 120), NULL);
  END IF;

  RETURN v_nouveau;
END $$;

REVOKE ALL ON FUNCTION public.abonnement_appliquer(TEXT, TEXT, UUID, TEXT, TEXT, TEXT, TEXT, BOOLEAN, TIMESTAMPTZ, BOOLEAN)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.abonnement_appliquer(TEXT, TEXT, UUID, TEXT, TEXT, TEXT, TEXT, BOOLEAN, TIMESTAMPTZ, BOOLEAN)
  TO service_role;

-- -----------------------------------------------------------------------------
-- 3. Sonde finale
-- -----------------------------------------------------------------------------
DO $$
BEGIN
  IF to_regclass('public.abonnements') IS NULL THEN
    RAISE EXCEPTION 'Migration 651 incomplete : table abonnements absente';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'abonnement_appliquer') THEN
    RAISE EXCEPTION 'Migration 651 incomplete : abonnement_appliquer absente';
  END IF;
END $$;
