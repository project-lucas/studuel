import { notFound, redirect } from 'next/navigation'
import TourCombat from '@/components/profondeur/TourCombat'
import { normalizeAvatarConfig } from '@/lib/avatar'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { bossById } from '@/lib/bosses'
import { herosDuPortrait } from '@/lib/combat/combattants'
import { forceDansLAtelier, lireAtelier, lireTour, mutateurDuMoment } from '@/lib/profondeur/server'
import { ETAGES, libelleEtage } from '@/lib/profondeur/tour'
import { etagesDeLaMatiere, vivierDeLEtage } from '@/lib/profondeur/tour-server'
import { vivierToutProgramme } from '@/lib/profondeur/vivier-server'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'La Tour — Studuel' }
export const dynamic = 'force-dynamic'

/**
 * Route /tour/[etage] — LE COMBAT d'un étage, en plein écran (lib/quiz-chrome).
 * La page revérifie que l'étage est ouvert (le précédent a une étoile, et,
 * avec la 656, sa semaine est venue) : un lien recopié renvoie à la Tour.
 * Avec la 656, les questions viennent des chapitres de l'étage, dans la
 * matière du mois ; sans elle, de tout le programme.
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

  let sujet: { matiere: string; slug: string; chapitre: string; chapitreId: string | null } | null = null
  let pool
  if (tour.v2) {
    if (!tour.matiere) redirect('/tour')
    const plan = await etagesDeLaMatiere(grade, tour.matiere)
    if (!plan) redirect('/tour')
    const chapitres = plan.etages[numero - 1] ?? []
    pool = await vivierDeLEtage(supabase, chapitres, plan.matiere.nom)
    sujet = {
      matiere: plan.matiere.nom,
      slug: plan.matiere.slug,
      chapitre: libelleEtage(numero, chapitres.map((c) => c.titre)),
      // « Réviser d'abord » mène au chapitre ; au 12e (tout le programme), au dossier de la matière.
      chapitreId: numero < ETAGES && chapitres.length > 0 ? chapitres[0].id : null,
    }
  } else {
    pool = await vivierToutProgramme(supabase, grade)
  }

  const avatar = normalizeAvatarConfig(profile?.avatar)
  const cle = herosDuPortrait(avatar.portrait)

  return (
    <div className="traque-salle min-h-dvh px-4 pt-6 pb-8">
      <TourCombat
        key={numero}
        etage={numero}
        etoilesAvant={etage.etoiles}
        boss={boss}
        pool={pool}
        sujet={sujet}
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
