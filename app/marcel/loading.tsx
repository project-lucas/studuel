// Squelette de l'écran de Marcel (16/10/2026, un seul écran depuis le 19/11/2026,
// « Marcel d'abord » depuis le soir même).
//
// La page lit le profil, la maîtrise, les chapitres du niveau, les contrôles,
// l'historique d'activité et le carnet de Marcel : c'est l'un des écrans les
// plus lourds de l'app. Le squelette reprend la FORME et les HAUTEURS du rendu
// final — la barre (retour, « Marcel », cafés), la carte de Marcel qui déborde
// par le haut et son billet, les quatre tuiles, le contrôle, le champ en bas —
// pour qu'aucune ligne ne se déplace à l'arrivée des données.

import styles from '@/components/marcel/accueil/accueil.module.css'

export default function MarcelLoading() {
  return (
    <div className="px-4" aria-busy="true" aria-live="polite">
      <span className="sr-only">Marcel prépare ta séance…</span>
      <div aria-hidden="true" className={styles.fond} />
      <div className="flex h-[calc(100dvh-4.5rem)] min-h-[26rem] flex-col md:h-auto md:min-h-0">
        <div className="flex min-h-14 shrink-0 items-center gap-2 pt-[calc(0.5rem+env(safe-area-inset-top))] md:pt-3">
          <span className="bg-card size-10 shrink-0 rounded-full" />
          <span className="flex-1 space-y-1.5">
            <span className="bg-foreground/12 block h-5 w-24 animate-pulse rounded-full" />
            <span className="bg-foreground/8 block h-3 w-16 animate-pulse rounded-full" />
          </span>
          <span className="bg-card h-10 w-24 shrink-0 rounded-full" />
          <span className="bg-card size-10 shrink-0 rounded-full" />
        </div>

        <div className={`${styles.heros} mt-[3.25rem] px-3 pb-3`}>
          <div className="flex items-center gap-1.5">
            <span className="bg-primary/10 -mt-12 h-[150px] w-[6.5rem] shrink-0 animate-pulse rounded-t-[48%]" />
            <span className="flex-1 space-y-2 pt-2">
              <span className="bg-foreground/12 block h-4 w-11/12 animate-pulse rounded-full" />
              <span className="bg-foreground/12 block h-4 w-3/4 animate-pulse rounded-full" />
            </span>
          </div>
          <span className="bg-primary/10 relative -mt-3 block h-[4.5rem] animate-pulse rounded-[20px]" />
        </div>

        <span className="bg-foreground/10 mt-6 block h-5 w-40 animate-pulse rounded-full" />
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {/* Une rangée suffit : la seconde arrive dessous, sans rien pousser. */}
          {[0, 1].map((i) => (
            <span key={i} className={`${styles.plaque} block h-[7.5rem] animate-pulse`} />
          ))}
        </div>

        <div className="bg-card mt-auto flex h-[58px] shrink-0 items-center gap-2 rounded-[24px] px-2">
          <span className="bg-foreground/8 size-11 rounded-full" />
          <span className="bg-foreground/8 h-4 flex-1 rounded-full" />
          <span className="bg-primary/40 size-11 rounded-full" />
        </div>
      </div>
    </div>
  )
}
