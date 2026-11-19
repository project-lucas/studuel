'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { chapitreParId, type ChapitreId } from '@/lib/lore/chronique'
import { apresRideau } from '@/lib/rideau'
import { sfx } from '@/lib/sounds'
import { relireChronique, useChronique } from './store'
import VisageNarrateur from './VisageNarrateur'
import s from './chronique.module.css'

/** Les cinq onglets : la bulle ne se pose que là, jamais en partie ni en quiz. */
const ONGLETS = new Set(['/', '/defi', '/reviser', '/amis', '/moi', '/tresor'])
const CLE = 'studuel-chronique-proposes'
/** Le temps de laisser passer la bourse de la rente et la fête du compte. */
const DELAI_MS = 2500

function dejaProposes(): Set<string> {
  try {
    const brut = window.localStorage.getItem(CLE)
    const liste: unknown = brut ? JSON.parse(brut) : []
    return new Set(Array.isArray(liste) ? liste.map(String) : [])
  } catch {
    return new Set()
  }
}

function noterPropose(id: ChapitreId): void {
  try {
    const vus = dejaProposes()
    vus.add(id)
    window.localStorage.setItem(CLE, JSON.stringify([...vus]))
  } catch {
    // Stockage refusé : la bulle reviendra au prochain lancement, sans gravité.
  }
}

/**
 * LA VEILLE DE LA CHRONIQUE (19/11/2026) — montée une fois dans le layout.
 * Quand un chapitre s'ouvre (niveau atteint, premier gardien vaincu, date de
 * la saison), une bulle monte au-dessus de la barre d'onglets : le visage de
 * celui qui raconte, « Nouveau chapitre », son titre, « Voir ». Une seule
 * fois par chapitre : un tap (Voir ou Plus tard) la range pour de bon ; la
 * pastille du menu de l'arène, elle, reste jusqu'au chapitre vu.
 * Relue après l'écran de chargement et au retour dans l'app — jamais en boucle.
 */
export default function VeilleChronique() {
  const pathname = usePathname()
  const chronique = useChronique()
  const [prete, setPrete] = useState(false)
  const [rangee, setRangee] = useState<string | null>(null)

  useEffect(() => {
    let minuterie: ReturnType<typeof setTimeout> | undefined
    const desabonner = apresRideau(() => {
      void relireChronique()
      minuterie = setTimeout(() => setPrete(true), DELAI_MS)
    })
    const auRetour = () => {
      if (document.visibilityState === 'visible') void relireChronique()
    }
    document.addEventListener('visibilitychange', auRetour)
    return () => {
      desabonner()
      if (minuterie) clearTimeout(minuterie)
      document.removeEventListener('visibilitychange', auRetour)
    }
  }, [])

  const id = chronique?.aJouer ?? null
  const chapitre = id ? chapitreParId(id) : null
  if (!prete || !chapitre || !ONGLETS.has(pathname) || rangee === chapitre.id) return null
  if (dejaProposes().has(chapitre.id)) return null

  const ranger = () => {
    noterPropose(chapitre.id)
    setRangee(chapitre.id)
  }

  return (
    <div className={s.bulle} role="status">
      <VisageNarrateur voix={chapitre.voix} taille={48} />
      <Link
        href={`/chronique/${chapitre.id}`}
        className="flex min-w-0 flex-1 flex-col"
        onClick={() => {
          sfx.open()
          ranger()
        }}
      >
        <span className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">Nouveau chapitre</span>
        <span className="truncate font-heading text-base leading-tight font-extrabold">{chapitre.titre}</span>
        <span className="text-sm font-bold text-primary">Voir le chapitre</span>
      </Link>
      <button
        type="button"
        aria-label="Plus tard"
        className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
        onClick={() => {
          sfx.tap()
          ranger()
        }}
      >
        <X className="size-5" />
      </button>
    </div>
  )
}
