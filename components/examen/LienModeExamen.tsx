import Link from 'next/link'
import { ChevronRight, GraduationCap } from 'lucide-react'
import { compteARebours, examenDe, joursAvantExamen, phaseDe } from '@/lib/examen/parcours'
import { toDayKey } from '@/lib/streak'

/**
 * LA PORTE DU MODE EXAMEN sur l'accueil Réviser (15/10/2026), seulement en 3e,
 * 1re et Terminale.
 *
 * UNE PASTILLE, PLUS UN BLOC (25/11/2026, Lucas : « le nombre de jours avant
 * le brevet est bien, mais ne doit pas prendre un bloc horizontal — trop de
 * place ; le mettre discrètement tout en haut »). Elle se pose en tête de
 * l'accueil, au-dessus de la série : « Le brevet · J-211 ». La phase (« Les
 * fondations ») ne s'écrit plus — elle se lit dans l'onglet Examen du bureau
 * de Marcel, où la pastille mène ; elle reste dans l'aria-label.
 */
export default function LienModeExamen({ classe }: { classe: string | null }) {
  const examen = examenDe(classe)
  if (!examen) return null
  const jours = joursAvantExamen(examen, toDayKey(new Date()))
  if (jours < 0) return null
  const phase = phaseDe(jours)
  return (
    <Link
      href="/marcel?onglet=examen"
      className="font-heading text-foreground -mb-1.5 inline-flex h-8 items-center gap-1.5 self-start rounded-full bg-white pr-2 pl-2.5 text-[13px] leading-none font-extrabold shadow-sm ring-1 ring-black/5 transition active:translate-y-px"
      aria-label={`Mode examen : ${examen.nom}, ${compteARebours(jours)}, phase ${phase.titre}`}
    >
      <GraduationCap aria-hidden="true" className="text-primary size-4 shrink-0" strokeWidth={2.4} />
      <span>
        {examen.nom} · <span className="text-primary tabular-nums">{compteARebours(jours)}</span>
      </span>
      <ChevronRight aria-hidden="true" className="text-muted-foreground size-3.5 shrink-0" strokeWidth={2.6} />
    </Link>
  )
}
