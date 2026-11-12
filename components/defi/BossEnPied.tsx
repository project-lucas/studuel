import type { ReactNode } from 'react'
import type { Boss } from '@/lib/bosses'
import { sceneDeFin, tableauDuBoss, type MomentBoss } from '@/lib/combat/boss-scene'
import { combattantBoss } from '@/lib/combat/combattants'
import { cn } from '@/lib/utils'
import s from './BossEnPied.module.css'

// LE GARDIEN DANS SON REPAIRE (12/11/2026) — l'affiche et l'écran de fin de la
// Traque, à la manière du duel. Lucas : « la page doit être plus belle avant
// et après le combat, gagné ou perdu ».
//
// Deux façons de le montrer :
//   · son TABLEAU, s'il en a un (lib/combat/boss-scene, `tableaux`) — Lucas,
//     le soir même : « pas un boss détouré sur un fond, une illustration pleine
//     du boss, qui sourit ou qui machin, avec PV, cœurs, XP et C'est parti
//     par-dessus ». La peinture couvre tout l'écran, le boss y est déjà, dans
//     l'humeur du moment (il te défie, il se moque, il est déçu) ; l'écran
//     laisse libre la place où il se tient et ne pose que sa plaque EN BAS,
//     sans bulle ;
//   · sur l'écran de FIN, sa SCÈNE de l'onglet Boss dans l'humeur de l'issue,
//     s'il l'a (`scenesFin`, 12/11/2026 au soir — Lucas : « j'imagine juste
//     la scène d'ici, en version victoire et en version défaite ») : la carte
//     16:9 en grand, la plaque posée sur son bord bas ;
//   · sinon, sa pose de combat DÉTOURÉE devant son repaire (DecorTraque) —
//     en garde, assommé quand on l'a battu, triomphant quand il nous a eus.

export type { MomentBoss }

/** La pose détourée du gardien pour un moment, ou `null` s'il n'a pas de poses de combat. */
export function poseDuMoment(bossId: string, moment: MomentBoss): string | null {
  const c = combattantBoss(bossId)
  if (!c) return null
  if (moment === 'vaincu') return c.poses.ko
  if (moment === 'vainqueur') return c.poses.victoireFace ?? c.poses.face
  return c.poses.face
}

/** Le gardien a de quoi se montrer en pied (un tableau ou ses poses de combat). */
export function aUnePresenceEnPied(bossId: string): boolean {
  return tableauDuBoss(bossId, 'garde') !== null || poseDuMoment(bossId, 'garde') !== null
}

export default function BossEnPied({
  boss,
  moment,
  ruban,
  titre,
  sousTitre,
  replique,
}: {
  boss: Boss
  moment: MomentBoss
  /** Le petit ruban au-dessus du titre (« Victoire », « Défaite »). */
  ruban?: { texte: string; ton: 'or' | 'corail' } | null
  titre: ReactNode
  sousTitre?: ReactNode
  /** Sa réplique, dans une bulle à côté de lui. */
  replique: string
}) {
  const fin = sceneDeFin(boss.id, moment)
  const tableau = fin ? null : tableauDuBoss(boss.id, moment)
  const pose = fin || tableau ? null : poseDuMoment(boss.id, moment)
  if (!fin && !tableau && !pose) return null
  return (
    <figure
      className={s.scene}
      data-moment={moment}
      data-tableau={tableau ? 'true' : undefined}
      data-fin={fin ? 'true' : undefined}
    >
      {fin ? (
        // La scène de sa carte, repeinte dans l'humeur de l'issue.
        <div className={s.carteFin}>
          {/* eslint-disable-next-line @next/next/no-img-element -- la scène peinte, servie telle quelle (WebP léger) */}
          <img
            src={fin}
            alt={`${boss.name} : « ${replique} »`}
            className={s.carteFinImage}
            width={1280}
            height={720}
            draggable={false}
          />
        </div>
      ) : null}

      {tableau ? (
        // Le tableau couvre l'écran, derrière tout (au-dessus du repaire de
        // DecorTraque) ; un voile brun en bas pour lire ce qui s'y pose.
        <div className={s.tableau} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- la peinture plein écran, servie telle quelle (WebP léger) */}
          <img src={tableau} alt="" className={s.tableauImage} draggable={false} />
          <span className={s.tableauVoile} />
        </div>
      ) : null}

      {tableau ? (
        // Sur un tableau, la place reste libre : il y est déjà peint, et
        // l'humeur se lit sur la peinture — pas de bulle (12/11/2026, Lucas :
        // « beaucoup de texte par-dessus l'illustration »). La réplique reste
        // pour les lecteurs d'écran.
        <div className={s.lieu}>
          <span role="img" aria-label={`${boss.name} : « ${replique} »`} className={s.place} />
        </div>
      ) : null}

      <figcaption className={s.plaque}>
        {ruban ? (
          <span className={cn(s.ruban, 'font-heading')} data-ton={ruban.ton}>
            {ruban.texte}
          </span>
        ) : null}
        <span className={cn(s.titre, 'font-heading')}>{titre}</span>
        {sousTitre ? <span className={s.sousTitre}>{sousTitre}</span> : null}
      </figcaption>

      {pose ? (
        <div className={s.lieu}>
          <p className={cn(s.bulle, 'font-heading')}>« {replique} »</p>
          <span className={s.ombre} aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element -- la pose détourée du combat, servie telle quelle */}
          <img src={pose} alt={boss.name} className={s.boss} draggable={false} />
        </div>
      ) : null}
    </figure>
  )
}
