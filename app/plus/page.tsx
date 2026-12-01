import { redirect } from 'next/navigation'
import EcranPlus from '@/components/plus/EcranPlus'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { getUserTierFor } from '@/lib/subscription'
import { isPremiumTier } from '@/lib/gems'
import { readRowTolerant } from '@/lib/profile-read'
import { toDayKey } from '@/lib/streak'
import { lireRenteJour } from '@/lib/studuel-plus/rente-jour-server'
import { etatsDesPiliers } from '@/lib/studuel-plus/etats'
import { examenDe, joursAvantExamen } from '@/lib/examen/parcours'
import { ANNALES_CORRIGEES } from '@/lib/annales-corrigees/registre'
import { estAppIos, estAppPlay } from '@/lib/canal-server'
import { PorteAchatsApple } from '@/components/canal/AchatsApple'

export const metadata = { title: 'Studuel+ — Studuel' }
export const dynamic = 'force-dynamic'

// STUDUEL+ — la page de l'abonnement (écran : components/plus/EcranPlus).
// UNE vague : profil, abonnement, rente et crédits partent ensemble.
// Aperçu sans compte : /dev/plus.
export default async function PagePlus() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  const supabase = await createClient()

  const [profil, tier, rente, { data: credits }, appPlay, appIos] = await Promise.all([
    readRowTolerant<{ grade_level: string | null }>(supabase, 'profiles', 'id', user.id, ['grade_level']),
    getUserTierFor(supabase, user.id),
    lireRenteJour(supabase),
    supabase.rpc('credits_etat'),
    estAppPlay(),
    estAppIos(),
  ])

  const abonne = isPremiumTier(tier)
  // L'app iPhone vend Studuel+ par l'App Store (27/11/2026) : la clé PUBLIQUE
  // iOS de RevenueCat (« appl_… ») ; sans elle, l'iPhone reste neutre.
  const cleApple = process.env.REVENUECAT_IOS_PUBLIC_KEY?.trim() || null
  const achatApple = appIos && !abonne && cleApple ? { cle: cleApple, userId: user.id } : null
  // Version d'un store : la page de l'offre n'existe que pour qui l'a déjà, ou
  // pour l'iPhone qui sait la vendre (lib/canal) — aucun argumentaire sans
  // achat derrière.
  if (appPlay && !abonne && !achatApple) redirect('/moi')
  const classe = profil?.grade_level ?? null
  const examen = examenDe(classe)
  const c = (credits ?? {}) as { restants?: number; jetons?: number }

  const ecran = (
    <EcranPlus
      abonne={abonne}
      achatPossible={!appPlay}
      achatApple={achatApple}
      rente={rente}
      etatDe={etatsDesPiliers({
        abonne,
        classe,
        creditsRestants: Number(c.restants ?? 0),
        creditsRecharge: Number(c.jetons ?? 0),
        examen: examen ? { nom: examen.nom, jours: joursAvantExamen(examen, toDayKey(new Date())) } : null,
        annales: ANNALES_CORRIGEES.length,
      })}
    />
  )
  // Coque iPhone sans l'extension d'achat (build 2 et avant) : retour à « Moi »,
  // comme toute version d'un store.
  return achatApple ? <PorteAchatsApple>{ecran}</PorteAchatsApple> : ecran
}
