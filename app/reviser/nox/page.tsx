import { redirect } from 'next/navigation'
import NoxCombat from '@/components/reviser/NoxCombat'
import { normalizeAvatarConfig } from '@/lib/avatar'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { herosDuPortrait } from '@/lib/combat/combattants'
import { erreursDuCombat, grouperParMatiere } from '@/lib/nox/nox'
import { lireErreursDeNox } from '@/lib/nox/nox-server'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'Nox, ton ombre — Studuel' }
export const dynamic = 'force-dynamic'

/**
 * NOX, TON OMBRE (03/12/2026) — /reviser/nox, plein écran (lib/quiz-chrome).
 * Sans `?matiere=`, le choix : toutes mes erreurs, ou celles d'une matière
 * (une seule matière : on va droit au combat). Avec, le combat.
 */
export default async function NoxPage({ searchParams }: { searchParams: Promise<{ matiere?: string }> }) {
  const { matiere } = await searchParams
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/reviser/nox')

  const [erreurs, { data: profile }] = await Promise.all([
    lireErreursDeNox(supabase, user.id),
    supabase.from('profiles').select('full_name, avatar').eq('id', user.id).maybeSingle<{ full_name: string | null; avatar: unknown }>(),
  ])
  const matieres = grouperParMatiere(erreurs)
  // « tout » = toutes les erreurs ; une matière inconnue retombe sur le choix.
  const choisie = matiere === 'tout' ? null : matieres.find((m) => m.matiere === matiere)?.matiere ?? null
  const enCombat = erreurs.length > 0 && (matiere === 'tout' || choisie !== null || matieres.length === 1)
  const avatar = normalizeAvatarConfig(profile?.avatar)

  return (
    <div className="traque-salle min-h-dvh px-4 pt-6 pb-8">
      <NoxCombat
        key={matiere ?? 'choix'}
        total={erreurs.length}
        matieres={matieres}
        matiere={choisie}
        pool={enCombat ? erreursDuCombat(erreurs, choisie) : []}
        heros={{
          cle: herosDuPortrait(avatar.portrait),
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
