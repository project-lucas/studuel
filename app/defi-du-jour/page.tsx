import { redirect } from 'next/navigation'
import Bientot from '@/components/profondeur/Bientot'
import DefiJourCombat from '@/components/profondeur/DefiJourCombat'
import { normalizeAvatarConfig } from '@/lib/avatar'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { bossById } from '@/lib/bosses'
import { herosDuPortrait } from '@/lib/combat/combattants'
import { profDuJour } from '@/lib/profondeur/defi-jour'
import { lireDefiJour } from '@/lib/profondeur/server'
import { vivierDuJour } from '@/lib/profondeur/vivier-server'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'Défi du jour — Studuel' }
export const dynamic = 'force-dynamic'

/**
 * Route /defi-du-jour (25/11/2026, migration 638) — le prof du jour et la
 * grille commune à la classe. Le JOUR vient du serveur de base (`defi_jour_etat`),
 * pas de l'horloge de la page : la grille tirée et la ligne écrite parlent du
 * même jour.
 */
export default async function DefiDuJourPage() {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/defi-du-jour')

  const [defi, { data: profile }] = await Promise.all([
    lireDefiJour(supabase),
    supabase
      .from('profiles')
      .select('grade_level, full_name, avatar')
      .eq('id', user.id)
      .maybeSingle<{ grade_level: string | null; full_name: string | null; avatar: unknown }>(),
  ])
  if (!defi) return <Bientot titre="Défi du jour" retour="/defi" />
  const grade = profile?.grade_level ?? null
  if (!grade) redirect('/onboarding')
  const boss = bossById(profDuJour(defi.jour))
  if (!boss) redirect('/defi')

  const pool = await vivierDuJour(supabase, grade, defi.jour)
  if (pool.length === 0) return <Bientot titre="Défi du jour" retour="/defi" />
  const avatar = normalizeAvatarConfig(profile?.avatar)
  const cle = herosDuPortrait(avatar.portrait)

  return (
    <div className="traque-salle -mt-16 min-h-dvh px-4 pt-20 pb-24 md:-mt-10 md:pt-10">
      <DefiJourCombat
        key={defi.jour}
        defi={defi}
        boss={boss}
        pool={pool}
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
