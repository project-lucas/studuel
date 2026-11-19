import Link from 'next/link'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { deMatiere, planDuControle, quandEnMots, type ControleBureau } from '@/lib/coach/bureau'
import BoutonAnnoncer, { type DonneesAnnonce } from './BoutonAnnoncer'
import VignetteMatiere from './VignetteMatiere'
import styles from './accueil.module.css'

/** « Lundi · dans 4 jours », « Demain », « Aujourd’hui », « Dans 12 jours ». */
function quandLisible(aujourdhui: string, dans: number): string {
  const mots = quandEnMots(aujourdhui, dans)
  const majuscule = mots.charAt(0).toUpperCase() + mots.slice(1)
  return dans >= 2 && dans < 7 ? `${majuscule} · dans ${dans} jours` : majuscule
}

/**
 * LE PROCHAIN CONTRÔLE (19/11/2026, revu le soir même — Lucas : « ici on n'y
 * comprend rien »).
 *
 * Sans contrôle : une ligne À PLAT, « Un contrôle bientôt ? », avec SON bouton
 * « Annoncer » qui ouvre la feuille de Réviser ici même (BoutonAnnoncer). Avant,
 * un gros « + » qui n'ajoutait rien et une flèche vers Réviser, et la même
 * demande répétée dans la bulle de Marcel.
 *
 * Avec contrôle : une plaque au second plan — la matière, le jour en mots
 * (plus de « J-4 » seul), la préparation en grand et sa jauge, ce qu'il y a à
 * faire ce soir (la première étape de `planDuControle`), le bouton « Réviser
 * pour lundi » en lavande (le violet plein reste à l'action de la carte de
 * Marcel), puis les contrôles suivants en lignes.
 */
export default function BlocControle({
  controles,
  aujourdhui,
  annonce,
}: {
  controles: ControleBureau[]
  aujourdhui: string
  annonce: DonneesAnnonce
}) {
  const [prochain, ...suivants] = controles

  if (!prochain) {
    return (
      <section className={cn(styles.plat, 'flex items-center gap-3 py-3 pr-3 pl-3.5')} aria-labelledby="marcel-sans-controle">
        <span className="bg-secondary text-primary grid size-11 shrink-0 place-items-center rounded-2xl">
          <CalendarDays aria-hidden="true" className="size-5" strokeWidth={2.4} />
        </span>
        <span className="min-w-0 flex-1">
          <b id="marcel-sans-controle" className="block text-[15px] leading-tight font-extrabold">
            Un contrôle bientôt ?
          </b>
          <span className="text-muted-foreground block text-[13px] leading-snug font-semibold">
            Dis-le-moi, je prépare ton plan.
          </span>
        </span>
        <BoutonAnnoncer annonce={annonce} aujourdhui={aujourdhui} />
      </section>
    )
  }

  const quand = quandEnMots(aujourdhui, prochain.dans)
  const ceSoir = planDuControle(prochain, aujourdhui).find((e) => e.maintenant) ?? null

  return (
    <section className={cn(styles.plaque, 'p-3.5')} aria-labelledby="marcel-controle">
      <div className="flex items-center gap-3">
        <VignetteMatiere slug={prochain.slug} taille="size-12" />
        <div className="min-w-0 flex-1">
          <h2 id="marcel-controle" className="font-heading line-clamp-2 text-[16.5px] leading-tight font-extrabold">
            Contrôle {deMatiere(prochain.matiere)}
          </h2>
          <p className="text-muted-foreground text-[13px] font-bold">{quandLisible(aujourdhui, prochain.dans)}</p>
        </div>
        <div className="shrink-0 text-right">
          <b className="font-heading text-primary block text-[24px] leading-none font-extrabold">{prochain.pret} %</b>
          <span className="text-muted-foreground text-[12px] font-bold">prêt</span>
        </div>
      </div>

      <span className="bg-secondary mt-3 block h-2 overflow-hidden rounded-full" role="img" aria-label={`Préparation : ${prochain.pret} %`}>
        <span className="bg-primary block h-full rounded-full" style={{ width: `${Math.max(4, prochain.pret)}%` }} />
      </span>

      {ceSoir ? (
        <p className="mt-2.5 text-[13.5px] leading-snug font-semibold">
          <b className="text-primary font-extrabold">{ceSoir.quand}</b> · {ceSoir.quoi}
        </p>
      ) : null}

      {prochain.slug && prochain.chapitreId ? (
        <Button asChild size="lg" variant="secondary" className="text-primary mt-3 w-full font-extrabold">
          <Link href={`/reviser/${prochain.slug}/${prochain.chapitreId}`}>
            {/* « Réviser pour dans 12 jours » ne se dit pas : au-delà d'une semaine, on commence. */}
            {prochain.dans < 7 ? `Réviser pour ${quand}` : 'Commencer à réviser'}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      ) : null}

      {suivants.length > 0 ? (
        <ul className="border-foreground/8 mt-3 border-t pt-1" aria-label="Les contrôles suivants">
          {suivants.map((c, i) => (
            <li key={`${c.slug}-${c.dans}-${i}`} className="flex min-h-12 items-center gap-2.5 py-1">
              <VignetteMatiere slug={c.slug} taille="size-8" />
              <span className="min-w-0 flex-1">
                <b className="block truncate text-[14px] font-extrabold">{c.matiere}</b>
                <span className="text-muted-foreground block truncate text-[12.5px] font-semibold">
                  {quandLisible(aujourdhui, c.dans)}
                </span>
              </span>
              <b className="text-primary shrink-0 text-[14px] font-extrabold">{c.pret} %</b>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-1 -mb-1.5">
        <BoutonAnnoncer annonce={annonce} aujourdhui={aujourdhui} variante="lien" />
      </div>
    </section>
  )
}
