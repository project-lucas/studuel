-- =============================================================================
-- 613 — LES DOCUMENTS DU COACH (10/11/2026)
--
-- Lucas : la barre du joueur suivi devient Réviser · Marcel · CONTENU · Moi —
-- « onglet contenu : envoi de doc, formation écrite, contenu méthode de
-- travail, glycémie… ». Les formations écrites de Studuel vivent dans le code
-- (lib/contenu-suivi) ; ce que le COACH envoie à son groupe vit ici :
--
--   `coach_documents` : un document (PDF ou image déposé dans le bucket privé
--   `coach-documents`, OU un lien) partagé avec UN groupe.
--
-- Qui voit quoi :
--   · le coach du groupe (ou un admin) dépose, liste, retire ;
--   · un élève ACTIF d'un groupe non archivé lit les documents de son groupe.
-- Chemin d'un fichier : `<groupe_id>/<uuid>.<ext>` — la policy du bucket lit
-- le groupe dans le premier segment.
--
-- Tout passe par des RPC SECURITY DEFINER ; la table est fermée. Idempotente.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.coach_documents (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  groupe_id   UUID NOT NULL REFERENCES public.coach_groupes (id) ON DELETE CASCADE,
  auteur_id   UUID REFERENCES auth.users (id) ON DELETE SET NULL,
  titre       TEXT NOT NULL CHECK (char_length(titre) BETWEEN 1 AND 120),
  description TEXT CHECK (description IS NULL OR char_length(description) <= 600),
  chemin      TEXT CHECK (chemin IS NULL OR char_length(chemin) <= 300),
  lien        TEXT CHECK (lien IS NULL OR (char_length(lien) <= 600 AND lien ~* '^https://')),
  type_mime   TEXT CHECK (type_mime IS NULL OR char_length(type_mime) <= 80),
  cree_le     TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (chemin IS NOT NULL OR lien IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS coach_documents_groupe_idx
  ON public.coach_documents (groupe_id, cree_le DESC);

ALTER TABLE public.coach_documents ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.coach_documents FROM PUBLIC, anon, authenticated;

-- ------------------------------------------------------- les droits, purs ---
-- Le compte connecté peut-il GÉRER ce groupe (son coach, ou un admin) ?
CREATE OR REPLACE FUNCTION public.coach_gere_groupe(p_groupe UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL AND (
    EXISTS (SELECT 1 FROM public.coach_groupes g
             WHERE g.id = p_groupe AND g.coach_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.profiles p
                WHERE p.id = auth.uid() AND p.is_admin = true)
  );
$$;
REVOKE ALL ON FUNCTION public.coach_gere_groupe(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.coach_gere_groupe(UUID) TO authenticated;

-- Le compte connecté est-il un élève ACTIF de ce groupe (non archivé) ?
CREATE OR REPLACE FUNCTION public.membre_actif_du_groupe(p_groupe UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1
      FROM public.coach_membres m
      JOIN public.coach_groupes g ON g.id = m.groupe_id
     WHERE m.groupe_id = p_groupe
       AND m.eleve_id = auth.uid()
       AND m.statut = 'actif'
       AND g.archive_le IS NULL
  );
$$;
REVOKE ALL ON FUNCTION public.membre_actif_du_groupe(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.membre_actif_du_groupe(UUID) TO authenticated;

-- Le premier segment d'un chemin de fichier, s'il est un uuid ; NULL sinon.
CREATE OR REPLACE FUNCTION public.coach_documents_groupe_du_chemin(p_nom TEXT)
RETURNS UUID
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
DECLARE
  v_seg TEXT := split_part(COALESCE(p_nom, ''), '/', 1);
BEGIN
  IF v_seg !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
    RETURN NULL;
  END IF;
  RETURN v_seg::uuid;
END;
$$;
REVOKE ALL ON FUNCTION public.coach_documents_groupe_du_chemin(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.coach_documents_groupe_du_chemin(TEXT) TO authenticated;

-- ------------------------------------------------------------ le coach ---
CREATE OR REPLACE FUNCTION public.coach_document_ajouter(
  p_groupe UUID,
  p_titre TEXT,
  p_description TEXT DEFAULT NULL,
  p_chemin TEXT DEFAULT NULL,
  p_lien TEXT DEFAULT NULL,
  p_type_mime TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id UUID;
  v_titre TEXT := btrim(COALESCE(p_titre, ''));
  v_desc TEXT := NULLIF(btrim(COALESCE(p_description, '')), '');
  v_chemin TEXT := NULLIF(btrim(COALESCE(p_chemin, '')), '');
  v_lien TEXT := NULLIF(btrim(COALESCE(p_lien, '')), '');
BEGIN
  IF NOT public.coach_gere_groupe(p_groupe) THEN
    RAISE EXCEPTION 'groupe interdit' USING ERRCODE = '42501';
  END IF;
  IF v_titre = '' THEN
    RAISE EXCEPTION 'titre manquant' USING ERRCODE = '22023';
  END IF;
  IF v_chemin IS NULL AND v_lien IS NULL THEN
    RAISE EXCEPTION 'fichier ou lien manquant' USING ERRCODE = '22023';
  END IF;
  -- Un fichier ne se range que dans le dossier de SON groupe.
  IF v_chemin IS NOT NULL
     AND public.coach_documents_groupe_du_chemin(v_chemin) IS DISTINCT FROM p_groupe THEN
    RAISE EXCEPTION 'chemin hors du groupe' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.coach_documents (groupe_id, auteur_id, titre, description, chemin, lien, type_mime)
  VALUES (p_groupe, auth.uid(), left(v_titre, 120), left(v_desc, 600), v_chemin, v_lien, left(p_type_mime, 80))
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;
REVOKE ALL ON FUNCTION public.coach_document_ajouter(UUID, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.coach_document_ajouter(UUID, TEXT, TEXT, TEXT, TEXT, TEXT) TO authenticated;

-- Retire la ligne ; renvoie le chemin du fichier pour que l'app l'efface du
-- bucket (la base ne touche pas au stockage).
CREATE OR REPLACE FUNCTION public.coach_document_retirer(p_id UUID)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_groupe UUID;
  v_chemin TEXT;
BEGIN
  SELECT groupe_id, chemin INTO v_groupe, v_chemin
    FROM public.coach_documents WHERE id = p_id;
  IF v_groupe IS NULL OR NOT public.coach_gere_groupe(v_groupe) THEN
    RAISE EXCEPTION 'document introuvable' USING ERRCODE = '42501';
  END IF;
  DELETE FROM public.coach_documents WHERE id = p_id;
  RETURN v_chemin;
END;
$$;
REVOKE ALL ON FUNCTION public.coach_document_retirer(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.coach_document_retirer(UUID) TO authenticated;

-- Les documents des groupes du coach connecté (un admin voit tout).
CREATE OR REPLACE FUNCTION public.coach_documents_liste()
RETURNS TABLE (
  id UUID, groupe_id UUID, groupe_nom TEXT, titre TEXT, description TEXT,
  chemin TEXT, lien TEXT, type_mime TEXT, cree_le TIMESTAMPTZ
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT d.id, d.groupe_id, g.nom, d.titre, d.description, d.chemin, d.lien, d.type_mime, d.cree_le
    FROM public.coach_documents d
    JOIN public.coach_groupes g ON g.id = d.groupe_id
   WHERE public.coach_gere_groupe(d.groupe_id)
   ORDER BY d.cree_le DESC
   LIMIT 300;
$$;
REVOKE ALL ON FUNCTION public.coach_documents_liste() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.coach_documents_liste() TO authenticated;

-- ------------------------------------------------------------ l'élève ---
CREATE OR REPLACE FUNCTION public.mes_documents_coach()
RETURNS TABLE (
  id UUID, titre TEXT, description TEXT, chemin TEXT, lien TEXT,
  type_mime TEXT, cree_le TIMESTAMPTZ
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT d.id, d.titre, d.description, d.chemin, d.lien, d.type_mime, d.cree_le
    FROM public.coach_documents d
    JOIN public.coach_membres m ON m.groupe_id = d.groupe_id
    JOIN public.coach_groupes g ON g.id = d.groupe_id
   WHERE m.eleve_id = auth.uid()
     AND m.statut = 'actif'
     AND g.archive_le IS NULL
   ORDER BY d.cree_le DESC
   LIMIT 100;
$$;
REVOKE ALL ON FUNCTION public.mes_documents_coach() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mes_documents_coach() TO authenticated;

-- ------------------------------------------------------------ le bucket ---
DO $$
BEGIN
  IF to_regclass('storage.buckets') IS NOT NULL THEN
    INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    VALUES ('coach-documents', 'coach-documents', FALSE, 20971520,
            ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp'])
    ON CONFLICT (id) DO UPDATE
      SET file_size_limit = EXCLUDED.file_size_limit,
          allowed_mime_types = EXCLUDED.allowed_mime_types,
          public = EXCLUDED.public;

    EXECUTE 'DROP POLICY IF EXISTS "coach_documents_lire" ON storage.objects';
    EXECUTE 'CREATE POLICY "coach_documents_lire" ON storage.objects FOR SELECT TO authenticated
               USING (bucket_id = ''coach-documents''
                      AND (public.coach_gere_groupe(public.coach_documents_groupe_du_chemin(name))
                           OR public.membre_actif_du_groupe(public.coach_documents_groupe_du_chemin(name))))';
    EXECUTE 'DROP POLICY IF EXISTS "coach_documents_deposer" ON storage.objects';
    EXECUTE 'CREATE POLICY "coach_documents_deposer" ON storage.objects FOR INSERT TO authenticated
               WITH CHECK (bucket_id = ''coach-documents''
                           AND public.coach_gere_groupe(public.coach_documents_groupe_du_chemin(name)))';
    EXECUTE 'DROP POLICY IF EXISTS "coach_documents_effacer" ON storage.objects';
    EXECUTE 'CREATE POLICY "coach_documents_effacer" ON storage.objects FOR DELETE TO authenticated
               USING (bucket_id = ''coach-documents''
                      AND public.coach_gere_groupe(public.coach_documents_groupe_du_chemin(name)))';
  END IF;
END;
$$;

-- =============================================================================
-- CONTRÔLES (SQL Editor, après exécution)
--   select public.mes_documents_coach();                       → 0 ligne sans session
--   select id, public from storage.buckets where id = 'coach-documents';  → false
-- =============================================================================
