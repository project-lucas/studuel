-- =============================================================================
-- 620 — L'accord de l'élève avant d'envoyer quoi que ce soit à une IA (20/11/2026)
--
-- Marcel, la lecture de photo, les exercices corrigés et l'avatar dessiné
-- envoient ce que l'élève écrit ou photographie à des prestataires d'IA
-- (DeepSeek, OpenAI, Google : lib/legal/editeur.ts). La règle 5.1.2(i) de
-- l'App Store demande de le DIRE et d'obtenir un accord explicite avant le
-- premier envoi. L'app montre désormais une feuille « J'accepte / Non merci »
-- une fois par compte (components/ia/ConsentementIa.tsx) ; l'accord se retire
-- dans Mon compte.
--
--   · `profiles.ia_consentement_le` : la date de l'accord, NULL tant qu'il
--     n'est pas donné ou une fois retiré. L'élève écrit SA ligne (la RLS de
--     `profiles` est inchangée) et cette colonne seulement (GRANT de colonne,
--     comme `gamertag` en 200).
--
-- Rien ne casse sans elle : l'accord est alors gardé dans un cookie de
-- l'appareil (`studuel_ia_ok`), et redemandé sur un autre appareil.
-- PRÉREQUIS : aucun (table `profiles`).
-- IDEMPOTENTE. À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- =============================================================================

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS ia_consentement_le TIMESTAMPTZ;

COMMENT ON COLUMN public.profiles.ia_consentement_le IS
  'Date de l''accord de l''élève pour l''envoi de ses demandes aux prestataires d''IA ; NULL = pas d''accord.';

GRANT UPDATE (ia_consentement_le) ON public.profiles TO authenticated;
