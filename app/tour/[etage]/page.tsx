import { notFound, redirect } from 'next/navigation'
import TourCombat from '@/components/profondeur/TourCombat'
import { normalizeAvatarConfig } from '@/lib/avatar'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { bossById } from '@/lib/bosses'
import { herosDuPortrait } from '@/lib/combat/combattants'
import { forceDansLAtelier, lireAtelier, lireTour, mutateurDuMoment } from '@/lib/profondeur/server'
import { ETAGES } from '@/lib/profondeur/tour'
import { vivierToutProgramme } from '@/lib/profondeur/vivier-server'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'La Tour — Studuel' }
export const dynamic = 'force-dynamic'

/**
 * Route /tour/[etage] — LE COMBAT d'un étage. La page revérifie que l'étage
 * est ouvert (le précédent a une étoile) : un lien recopié renvoie à la Tour.
 */
export default async function EtagePage({ params }: { params: Promise<{ etage: string }> }) {
  const { etage: brut } = await params
  const numero = Number(brut)
  if (!Number.isInteger(numero) || numero < 1 || numero > ETAGES) notFound()

  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/tour')

  const [tour, atelier, { data: profile }] = await Promise.all([
    lireTour(supabase),
    lireAtelier(supabase, 0),
    supabase
      .from('profiles')
      .select('grade_level, full_name, avatar')
      .eq('id', user.id)
      .maybeSingle<{ grade_level: string | null; full_name: string | null; avatar: unknown }>(),
  ])
  const etage = tour?.etages.find((e) => e.numero === numero)
  if (!tour || !etage || !etage.ouvert) redirect('/tour')
  const grade = profile?.grade_level ?? null
  if (!grade) redirect('/onboarding')
  const boss = bossById(etage.gardien)
  if (!boss) redirect('/tour')

  const pool = await vivierToutProgramme(supabase, grade)
  const avatar = normalizeAvatarConfig(profile?.avatar)
  const cle = herosDuPortrait(avatar.portrait)

  return (
    <div className="traque-salle -mt-16 min-h-dvh px-4 pt-20 pb-24 md:-mt-10 md:pt-10">
      <TourCombat
        key={numero}
        etage={numero}
        etoilesAvant={etage.etoiles}
        boss={boss}
        pool={pool}
        force={forceDansLAtelier(atelier, cle)}
        mutateur={mutateurDuMoment()}
        heros={{
          cle,
          moi: {
            nom: (profile?.full_name ?? '').trim().split(' ')[0] || 'Toi',
            photo: avatarAffiche(avatar, 160),
            rang: null,
            rangLabel: null,
          },
        }}
      />
    </div>
  )
}
