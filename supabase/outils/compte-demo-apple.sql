-- =============================================================================
-- LE COMPTE DÉMO DE LA VÉRIFICATION APPLE (27/11/2026) — outil, pas une migration
-- =============================================================================
-- `demo.playstore@studuel.app` est le compte donné à Apple (et à Google Play).
-- Pour la vérification de l'App Store depuis que Studuel+ s'y vend :
--   1. il est GRATUIT : l'examinateur doit trouver « Studuel+ » dans la Boutique
--      et l'acheter dans le bac à sable d'Apple (un compte déjà abonné ne voit
--      ni la carte ni le bouton d'achat) ;
--   2. il a DEUX AMIS de test acceptés, pour Signaler / Bloquer :
--      `lucas.test.20260925@studuel-qa.fr` (reste ami : pour l'examinateur) et
--      `qa.claude.20260923@studuel-qa.fr` (celui qu'on bloque dans la vidéo).
-- Idempotent : à recoller après chaque tournage (un blocage supprime l'amitié ;
-- un joueur encore bloqué n'est pas remis en ami). Rien sur les vrais élèves.
-- Ne touche pas à un abonnement en cours acheté dans le bac à sable (651).
-- Mot de passe : jamais ici (voir Documents/cles).
-- =============================================================================

UPDATE public.profiles p
   SET subscription_tier = 'free'
 WHERE p.id = (SELECT id FROM auth.users WHERE email = 'demo.playstore@studuel.app')
   AND p.subscription_tier <> 'free'
   AND NOT EXISTS (SELECT 1 FROM public.abonnements a WHERE a.user_id = p.id AND a.acces);

INSERT INTO public.friendships (requester_id, addressee_id, status)
SELECT d.id, f.id, 'accepted'
  FROM auth.users d
  JOIN auth.users f ON f.email IN ('lucas.test.20260925@studuel-qa.fr', 'qa.claude.20260923@studuel-qa.fr')
 WHERE d.email = 'demo.playstore@studuel.app'
   AND NOT EXISTS (
     SELECT 1 FROM public.friendships x
      WHERE (x.requester_id = d.id AND x.addressee_id = f.id)
         OR (x.requester_id = f.id AND x.addressee_id = d.id))
   AND NOT EXISTS (
     SELECT 1 FROM public.joueur_blocages b
      WHERE (b.bloqueur_id = d.id AND b.bloque_id = f.id)
         OR (b.bloqueur_id = f.id AND b.bloque_id = d.id));

-- Vérification : le palier, la découverte (NULL = tous les onglets ouverts),
-- les amis acceptés et les joueurs bloqués du compte démo.
SELECT u.email, p.subscription_tier, p.decouverte_depuis,
       (SELECT count(*) FROM public.friendships f
         WHERE f.status = 'accepted' AND (f.requester_id = p.id OR f.addressee_id = p.id)) AS amis,
       (SELECT count(*) FROM public.joueur_blocages b WHERE b.bloqueur_id = p.id) AS bloques
  FROM auth.users u JOIN public.profiles p ON p.id = u.id
 WHERE u.email = 'demo.playstore@studuel.app';
