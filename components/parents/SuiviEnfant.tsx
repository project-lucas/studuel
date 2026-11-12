import { CalendarDays, Minus, Target, TrendingDown, TrendingUp, Trophy } from 'lucide-react'
import ControlesAVenir from '@/components/parents/ControlesAVenir'
import { formatWorkDuration } from '@/lib/parents'
import type { ChiffresCles, LigneRecap, Tendance } from '@/lib/parents-recap'
import type { ControleView } from '@/lib/parents-suivi'
import type { JourSemaine } from '@/lib/suivi/semaine'
import { cn } from '@/lib/utils'
import s from './SuiviEnfant.module.css'

/** Les semaines montrées d'emblée ; les plus anciennes se déplient. */
const LIGNES_VISIBLES = 6

/**
 * LE SUIVI D'UN ENFANT, POUR LE PARENT (10/11/2026).
 *
 * Ce que le parent veut savoir en un clic, dans l'ordre : le temps de travail
 * TOTAL (et ce que la semaine y a ajouté), le temps et les jours de la
 * semaine, la matière en focus, le record d'une journée. Puis les contrôles à
 * venir, et le récap semaine par semaine, une ligne chacune, historisé.
 * Ni avatar, ni niveau, ni conseils : des chiffres vrais, bien présentés.
 */
export default function SuiviEnfant({
  chiffres,
  jours,
  lignes,
  controles,
  childName,
}: {
  chiffres: ChiffresCles
  jours: JourSemaine[]
  lignes: LigneRecap[]
  controles: ControleView[]
  childName: string
}) {
  const visibles = lignes.slice(0, LIGNES_VISIBLES)
  const anciennes = lignes.slice(LIGNES_VISIBLES)

  return (
    <div className="flex flex-col gap-4">
      <section className={s.hero} aria-label="Temps de travail">
        <p className={s.surtitre}>Temps de travail total</p>
        <p className={s.total}>{formatWorkDuration(chiffres.totalSeconds)}</p>
        {chiffres.semaineSeconds > 0 ? (
          <p className={s.ajout}>+ {formatWorkDuration(chiffres.semaineSeconds)} cette semaine</p>
        ) : null}

        <div className={s.semaine}>
          <div>
            <p className={s.etiquette}>Cette semaine</p>
            <p className={s.valeur}>
              {chiffres.semaineSeconds > 0 ? formatWorkDuration(chiffres.semaineSeconds) : '0 min'}
            </p>
          </div>
          <div>
            <p className={s.etiquette}>Jours travaillés</p>
            <p className={s.valeur}>{chiffres.joursSemaine} / 7</p>
          </div>
        </div>
        <ol className={s.points} aria-label={`${chiffres.joursSemaine} jour${chiffres.joursSemaine > 1 ? 's' : ''} travaillé${chiffres.joursSemaine > 1 ? 's' : ''} cette semaine`}>
          {jours.map((j) => (
            <li
              key={j.cle}
              className={cn(
                s.point,
                j.actif && s.pointActif,
                j.futur && s.pointFutur,
                j.aujourdhui && s.pointAujourdhui,
              )}
              aria-hidden="true"
            >
              {j.initiale}
            </li>
          ))}
        </ol>
      </section>

      <div className={s.tuiles}>
        <div className={cn('carte', s.tuile)}>
          <p className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold">
            <Target className="text-primary size-3.5" aria-hidden="true" />
            Matière en focus
          </p>
          <p className={s.tuileValeur}>{chiffres.focus?.matiere ?? '—'}</p>
          <p className="text-muted-foreground mt-0.5 text-xs font-semibold">
            {chiffres.focus?.detail ?? 'Pas encore de quiz'}
          </p>
        </div>
        <div className={cn('carte', s.tuile)}>
          <p className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold">
            <Trophy className="text-primary size-3.5" aria-hidden="true" />
            Record d’une journée
          </p>
          <p className={s.tuileValeur}>
            {chiffres.record ? formatWorkDuration(chiffres.record.seconds) : '—'}
          </p>
          <p className="text-muted-foreground mt-0.5 text-xs font-semibold">
            {chiffres.record?.jour ?? 'Pas encore mesuré'}
          </p>
        </div>
      </div>

      <section className="carte p-4">
        <ControlesAVenir controles={controles} childName={childName} />
      </section>

      <section className="carte overflow-hidden p-0" aria-labelledby="recap-semaines">
        <h3 id="recap-semaines" className={cn(s.titre, 'flex items-center gap-2 px-4 pt-4 pb-2')}>
          <CalendarDays className="text-primary size-4.5" aria-hidden="true" />
          Semaine par semaine
        </h3>
        {lignes.length === 0 ? (
          <p className="text-muted-foreground px-4 pb-4 text-sm">
            Le récap se remplira dès la première séance de travail.
          </p>
        ) : (
          <>
            <ol className="divide-border divide-y">
              {visibles.map((l) => (
                <Ligne key={l.cle} ligne={l} />
              ))}
            </ol>
            {anciennes.length > 0 ? (
              <details className="border-border border-t">
                <summary className={s.plus}>
                  Voir les {anciennes.length} semaines précédentes
                </summary>
                <ol className="divide-border divide-y border-t">
                  {anciennes.map((l) => (
                    <Ligne key={l.cle} ligne={l} />
                  ))}
                </ol>
              </details>
            ) : null}
          </>
        )}
      </section>
    </div>
  )
}

function Ligne({ ligne }: { ligne: LigneRecap }) {
  const detail = [ligne.dates, ligne.jours, ligne.focus].filter(Boolean).join(' · ')
  return (
    <li className={cn(s.ligne, ligne.enCours && s.ligneEnCours, ligne.vide && s.ligneVide)}>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-extrabold">
          {ligne.libelle}
          {ligne.enCours ? (
            <span className="text-muted-foreground ml-1.5 text-xs font-bold">en cours</span>
          ) : null}
        </span>
        <span className="text-muted-foreground block truncate text-xs font-semibold">{detail}</span>
      </span>
      <span className={s.duree}>{ligne.duree}</span>
      <IconeTendance tendance={ligne.tendance} />
    </li>
  )
}

const TENDANCE_LIBELLE: Record<Exclude<Tendance, null>, string> = {
  hausse: 'En hausse sur la semaine d’avant',
  baisse: 'En baisse sur la semaine d’avant',
  stable: 'Stable sur la semaine d’avant',
}

function IconeTendance({ tendance }: { tendance: Tendance }) {
  if (tendance === null) return <span className="size-4 shrink-0" aria-hidden="true" />
  const Icone = tendance === 'hausse' ? TrendingUp : tendance === 'baisse' ? TrendingDown : Minus
  return (
    <Icone
      role="img"
      aria-label={TENDANCE_LIBELLE[tendance]}
      className={cn(
        'size-4 shrink-0',
        tendance === 'hausse' && 'text-success',
        tendance === 'baisse' && 'text-destructive',
        tendance === 'stable' && 'text-muted-foreground',
      )}
    />
  )
}
