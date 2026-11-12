import type { Boss } from '@/lib/bosses'
import { sceneDuBoss } from '@/lib/combat/boss-scene'
import s from './DecorTraque.module.css'

// LE DÉCOR DE LA TRAQUE, AVANT ET APRÈS LE COMBAT (12/11/2026). Lucas : « je
// déteste ce fond violet, je ne veux plus le voir ». L'affiche du gardien et
// l'écran de fin se posent dans SON repaire — la plaque peinte du combat
// (lib/combat/boss-scene) ou, s'il n'en a pas encore, sa scène — assombri en
// brun chaud vers le bas pour que le texte blanc et les cartes se lisent.
// Fixe, derrière tout, rien ne s'y anime.

export default function DecorTraque({ boss }: { boss: Boss }) {
  const repaire = sceneDuBoss(boss.id)?.repaire ?? null
  const src = repaire ?? boss.scene ?? null
  return (
    <div className={s.decor} aria-hidden="true">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- la plaque peinte, servie telle quelle (déjà en WebP léger)
        <img
          src={src}
          alt=""
          className={s.image}
          data-scene={repaire ? undefined : 'true'}
          style={repaire ? undefined : { objectPosition: boss.scenePosition ?? '50% 30%' }}
          draggable={false}
        />
      ) : null}
      <span className={s.voile} />
    </div>
  )
}
