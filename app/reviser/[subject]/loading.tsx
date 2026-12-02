import { Skeleton } from '@/components/ui/skeleton'
import BanniereAttendue from '@/components/reviser/BanniereAttendue'

// Squelette du dossier de matière, À LA FORME de la page qu'il annonce (le
// gabarit du 05/10/2026) : la bannière, le rail de quatre portes, la rangée
// des rayons, puis un thème ouvert sur ses fiches. Mêmes hauteurs que les
// vrais blocs : quand la page arrive, rien ne saute.
//
// La bannière n'a pas encore sa teinte (le squelette ne connaît pas la
// matière) : elle est en lavande, la couleur neutre de la marque.
export default function SubjectLoading() {
  return (
    <div aria-busy="true" aria-label="Ouverture du dossier">
      {/* La bannière de la matière touchée, peinte au tap (02/12/2026) ; la
          plaque lavande neutre si on arrive par une adresse directe. */}
      <BanniereAttendue />

      <div className="mt-[1.125rem] grid grid-cols-4 gap-2">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-[5.125rem] rounded-[1.25rem] bg-card" />
        ))}
      </div>

      <Skeleton className="mt-3 h-11 w-full rounded-full bg-card" />

      <div className="mt-3 flex flex-col gap-2.5">
        <Skeleton className="h-64 rounded-[1.375rem] bg-card" />
        <Skeleton className="h-16 rounded-[1.375rem] bg-card" />
      </div>
    </div>
  )
}
