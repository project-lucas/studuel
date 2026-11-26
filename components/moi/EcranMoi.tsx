import Image from 'next/image'
import Link from 'next/link'
import { Settings } from 'lucide-react'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { cn } from '@/lib/utils'
import Carnet, { type OngletCarnet } from '@/components/moi/carnet/Carnet'
import { pagesDuCarnet } from '@/components/moi/carnet/pagesMoi'
import type { IdentiteMoi } from '@/components/moi/carnet/PageIdentite'
import type { Standing } from '@/lib/percentile'
import type { FiltreClassement } from '@/lib/moi/classement'
import type { BilanCouronnes, Couronne } from '@/lib/moi/couronnes'
import type { BilanMoyenne } from '@/lib/moi/moyenne'
import type { RecordSemaine } from '@/lib/moi/record'
import type { SemaineTravail } from '@/lib/moi/temps'
import type { AmiClasse } from '@/lib/moi/classement-amis'
import type { AvatarAffiche } from '@/lib/avatar-affiche'
import type { LignePalmares } from '@/lib/palmares/palmares'
import type { BacTrajectory, TermPoint } from '@/lib/trajectoire-bac'
import styles from '@/components/moi/carnet/Bureau.module.css'

// -----------------------------------------------------------------------------
// L'ÉCRAN MOI, DESSINÉ — tout ce que la page a calculé, mis en place.
//
// Séparé de app/moi/onglet.tsx (qui lit et calcule) pour que la mise en page se
// lise d'un bloc, et se vérifie sur des données d'exemple sans compte
// (/dev/moi).
//
// LE CARNET (04/10/2026, maquette « cahier ouvert » choisie par Lucas : « le
// côté carnet avec la possibilité de tourner les pages — très important,
// l'animation doit être impeccable —, le fond autour type bureau de travail,
// la photo du user et son nom »). Un carnet à spirale posé sur un bureau :
//   · la page de garde — la photo scotchée et le nom ; en face, la série, les
//     trophées, le niveau et le travail de la semaine ;
//   · trois intercalaires — Palmarès, Amis, Collection (05/10/2026 : Progrès
//     est parti, sa semaine de travail tient sur la page de garde) — dont le
//     rôle de chaque double page est écrit dans components/moi/carnet/pagesMoi.
// Les pages tournent au doigt ou à l'onglet (components/moi/carnet/Carnet) ;
// chaque page ouvre son détail complet dans une feuille, comme les tuiles du
// tableau de bord qu'il remplace (02/10/2026). Les gemmes et l'engrenage du
// compte restent en haut, de part et d'autre de l'étiquette « Moi » ; la porte
// de l'Atelier (25/11/2026) s'y ajoute, à gauche de l'engrenage.
// -----------------------------------------------------------------------------

export type EcranMoiProps = {
  identite: {
    data: IdentiteMoi
    gemmes: number
    /** Studuel+ : l'avatar dessiné par Marcel s'ouvre au toucher de l'avatar. */
    abonne: boolean
  } | null
  /** La semaine en cours face à la meilleure d'avant (lib/moi/record). */
  record: RecordSemaine
  travail: {
    /** Le cumul depuis le début, en secondes — le chiffre qui ne redescend jamais. */
    total: number
    /** Le titre d'assiduité (« Assidu »), sans numéro. */
    titre: string
  }
  /** Null : le journal quotidien (084) n'est pas en base — pas de graphique qui ment. */
  rythme: { semaines: readonly SemaineTravail[]; phrase: string } | null
  serie: { jours: number; meilleure: number }
  trophees: {
    total: number
    /** Gagnés ou perdus depuis lundi ; null tant que la 465 n'est pas en base. */
    semaine: number | null
    meilleur: number
  }
  notes: { bilan: BilanMoyenne; terms: TermPoint[]; indisponible: boolean }
  classement: {
    /** Ma place pour chaque filtre du bloc (temps de travail, trophées). */
    mesures: Record<FiltreClassement, Standing>
    grade: string | null
    initiale: string
  }
  palmares: {
    lignes: readonly LignePalmares[]
    duels: { played: number; wins: number; trophies: number; bestTrophies: number } | null
  }
  couronnes: { liste: readonly Couronne[]; bilan: BilanCouronnes }
  badges: { gagnes: number; total: number }
  /** Moi et mes amis, aux trophées et au temps de travail (lib/moi/classement-amis). */
  amis: { joueurs: readonly AmiClasse[]; complet: boolean; monAvatar: AvatarAffiche | null }
  /** Null : aucune note, rien à projeter. */
  trajectoire: { trajectory: BacTrajectory; needsMigration: boolean } | null
  /** Fleurs mûres au jardin de l'Atelier : la pastille de sa porte (25/11/2026). */
  fleursMures?: number
}

/** Les intercalaires, dans l'ordre des doubles pages (la page de garde n'en a pas). */
const ONGLETS: readonly OngletCarnet[] = [
  { titre: 'Palmarès', teinte: 'violet' },
  { titre: 'Amis', teinte: 'rose' },
  { titre: 'Collection', teinte: 'vert' },
]

export default function EcranMoi(props: EcranMoiProps) {
  const { identite } = props
  const gemmes = identite?.gemmes ?? 0
  const fleurs = props.fleursMures ?? 0

  return (
    <div className={styles.bureau}>
      <div aria-hidden="true" className={styles.fond} />

      <header className={styles.entete}>
        <Link
          href="/tresor"
          aria-label={`${gemmes.toLocaleString('fr-FR')} gemmes — ouvrir la Boutique`}
          className={styles.gemmes}
        >
          <CristalIcon className="size-6" />
          {gemmes.toLocaleString('fr-FR').replace(/ /g, ' ')}
        </Link>
        <p className={styles.etiquette}>Moi</p>
        {/* L'ATELIER (25/11/2026) : la porte de la profondeur — héros, reliques,
            sac, jardin — posée sur le bureau, HORS du carnet (qui reste tel
            que Lucas l'a validé), à côté de l'engrenage. */}
        <div className={styles.droite}>
          {/* La pastille des fleurs mûres (le dû du jardin) : elle était sur
              l'entrée « L'Atelier » du burger de l'arène, partie le 25/11/2026. */}
          <Link href={fleurs > 0 ? '/atelier?onglet=jardin' : '/atelier'} className={cn(styles.atelier, 'relative')}>
            <Image src="/images/profondeur/relique-grimoire.webp" alt="" width={56} height={56} className="size-7 object-contain" />
            <span className="sr-only">
              L’Atelier : héros, reliques, sac et jardin{fleurs > 0 ? `, ${fleurs} fleur${fleurs > 1 ? 's' : ''} à cueillir` : ''}
            </span>
            {fleurs > 0 ? (
              <span
                aria-hidden="true"
                className="bg-destructive absolute -top-1.5 -right-1.5 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full px-1 text-[0.65rem] leading-none font-extrabold text-white ring-2 ring-white"
              >
                {fleurs}
              </span>
            ) : null}
          </Link>
          <Link href="/compte" className={styles.reglages}>
            <Settings className="size-[18px]" strokeWidth={2.4} aria-hidden="true" />
            <span className="sr-only">Réglages du compte</span>
          </Link>
        </div>
      </header>

      <div className={styles.place}>
        {identite ? (
          <Carnet pages={pagesDuCarnet({ ...props, identite })} onglets={ONGLETS} label="Mon carnet" />
        ) : (
          <p className={styles.vide}>Ton carnet se prépare. Reviens dans un instant.</p>
        )}
      </div>
    </div>
  )
}
