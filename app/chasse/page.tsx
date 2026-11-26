import Image from 'next/image'
import { redirect } from 'next/navigation'
import Bientot from '@/components/profondeur/Bientot'
import EnTetePage from '@/components/reviser/EnTetePage'
import { Barre } from '@/components/profondeur/Vignettes'
import { cn } from '@/lib/utils'
import { ALL_BOSSES } from '@/lib/bosses'
import { FAMILLE_DU_GARDIEN, INFOS_FAMILLES } from '@/lib/profondeur/objets'
import { NOMS_MEDAILLES, RANG_MAX, bilanCarnet, medaille } from '@/lib/profondeur/gardiens'
import { lireCarnetChasse } from '@/lib/profondeur/server'
import { getServerAuth } from '@/lib/supabase/user'

export const metadata = { title: 'Carnet de chasse — Studuel' }
export const dynamic = 'force-dynamic'

const CHIFFRES = ['', 'I', 'II', 'III', 'IV', 'V']
const TON_MEDAILLE = {
  bronze: 'bg-warning/15 text-warning',
  argent: 'bg-muted text-muted-foreground',
  or: 'bg-highlight/25 text-foreground',
} as const

/**
 * LE CARNET DE CHASSE (25/11/2026, migration 628) : chaque prof de l'Académie,
 * le plus haut rang où l'élève l'a battu (I à V) et sa médaille — bronze au
 * rang I, argent au III, or au V. Un prof se débusque en révisant sa matière.
 */
export default async function ChassePage() {
  const { supabase, user } = await getServerAuth()
  if (!user) redirect('/login?next=/chasse')
  const carnet = await lireCarnetChasse(supabase)
  if (!carnet) return <Bientot titre="Carnet de chasse" retour="/defi" />

  const profs = ALL_BOSSES.filter((b) => FAMILLE_DU_GARDIEN[b.id])
  const bilan = bilanCarnet(carnet, profs.map((b) => b.id))
  const tries = [...profs].sort((a, b) => (carnet[b.id] ?? 0) - (carnet[a.id] ?? 0))

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
      <EnTetePage
        retour={{ fallback: '/defi' }}
        titre="Carnet de chasse"
        sousTitre={`${bilan.battus} prof${bilan.battus > 1 ? 's' : ''} sur ${bilan.total} · ${bilan.argent} argent · ${bilan.or} or`}
        enLigne
      />
      <Barre part={bilan.rangs / (bilan.total * RANG_MAX)} ton="or" label="Rangs battus sur l’ensemble des profs" />
      <ul className="grid grid-cols-2 gap-3">
        {tries.map((b) => {
          const rang = carnet[b.id] ?? 0
          const metal = medaille(rang)
          return (
            <li key={b.id} className={cn('carte flex flex-col items-center gap-1 p-3 text-center', rang === 0 && 'opacity-70')}>
              {b.image ? (
                <Image src={b.image} alt="" width={88} height={88} className={cn('size-22 object-contain', rang === 0 && 'grayscale')} aria-hidden="true" />
              ) : (
                <span className="text-5xl" aria-hidden="true">
                  {b.emoji}
                </span>
              )}
              <p className="text-sm leading-tight font-extrabold">{b.name}</p>
              <p className="text-[0.7rem] font-bold text-muted-foreground">{INFOS_FAMILLES[FAMILLE_DU_GARDIEN[b.id]].nom}</p>
              {metal ? (
                <p className={cn('rounded-full px-2.5 py-0.5 text-xs font-extrabold', TON_MEDAILLE[metal])}>
                  Rang {CHIFFRES[rang]} · {NOMS_MEDAILLES[metal]}
                </p>
              ) : (
                <p className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold text-muted-foreground">À débusquer</p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
