import { notFound } from 'next/navigation'
import DuelCourse from '@/components/duel/DuelCourse'
import { DEFAULT_AVATAR } from '@/lib/avatar'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { botOpponent } from '@/lib/duel/opponent'
import { QUESTIONS_DEMO } from '../duel-heros/questions'

export const dynamic = 'force-dynamic'

// LE DUEL EN 3D, JOUABLE (pilote du 11/11/2026) — la vraie course classée
// (`DuelCourse` + `useCourse`, contre un robot, sur les questions de démo)
// dans la lice et avec le Rôdeur des neiges FABRIQUÉS DANS BLENDER :
//   · l'arène vivante (assets-sources/arene-3d/arene.py) : bannières qui
//     ondulent, flammes des braseros, nuages, braises ;
//   · le Rôdeur animé (assets-sources/heros/3d/) : la garde qui respire, le
//     tir à l'arc, le coup encaissé, le K.O. — des deux côtés de la lice.
// Seul l'envoi final échoue sans compte (« Réessayer »), comme sur
// /dev/course-heros. Rien de tout cela n'est branché en production.
//
//   /dev/duel-3d?bot=malo&trophees=900     (plus de trophées : le robot répond plus vite et plus juste)
//   /dev/duel-3d?rendu=tripo3d             (21/11 : le Rôdeur modelé, gréé et animé dans Tripo Studio, rendu 3D brut)
//   /dev/duel-3d?rendu=tripo-peint         (21/11 : le rival repeint dans Google Flow sur les poses Tripo)
//   /dev/duel-3d?rendu=pro                 (21/11 soir : le Rôdeur de Tripo Pro, monté et rendu dans Blender)
export default async function ApercuDuel3d({ searchParams }: { searchParams: Promise<{ bot?: string; trophees?: string; rendu?: string }> }) {
  if (process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview') notFound()
  const { bot = 'malo', trophees, rendu } = await searchParams
  const variante = rendu === 'tripo3d' || rendu === 'tripo-peint' || rendu === 'pro' || rendu === 'studio' ? rendu : true
  // Par défaut un robot qui rend les coups : l'aperçu doit montrer les deux camps.
  const niveau = Math.max(0, Math.min(3000, Math.floor(Number(trophees) || 900)))
  const opponent = botOpponent(bot, niveau) ?? botOpponent('malo', niveau)
  if (!opponent) notFound()
  const rival = opponent.identity
  const retour = variante === true ? '/dev/duel-3d' : `/dev/duel-3d?rendu=${variante}`
  return (
    <DuelCourse
      pool={[...QUESTIONS_DEMO]}
      subject="Maths"
      subjectSlug="maths"
      subjectEmoji="🧮"
      seed={`duel3d#${bot}`}
      opponent={opponent}
      me={{ name: 'Toi', avatar: DEFAULT_AVATAR, trophies: niveau }}
      hrefs={{ revanche: retour, nouveau: retour, arene: '/defi' }}
      heros={{
        rendu3d: variante,
        moi: {
          heros: 'elfe-rodeur',
          joueur: { nom: 'Toi', photo: avatarAffiche(DEFAULT_AVATAR, 160), rang: null, rangLabel: `${niveau} trophées` },
        },
        rival: {
          heros: 'elfe-rodeur',
          joueur: {
            nom: rival.name,
            photo: avatarAffiche(rival.avatar, 160),
            rang: null,
            rangLabel: `${rival.trophies} trophées`,
          },
        },
      }}
    />
  )
}
