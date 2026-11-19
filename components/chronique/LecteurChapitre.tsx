'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { marquerChapitreVu } from '@/app/chronique/actions'
import Cinematique from '@/components/welcome/Cinematique'
import { Button } from '@/components/ui/button'
import { chapitreParId, type Chapitre, type ChapitreId } from '@/lib/lore/chronique'
import { noterVuLocal } from '@/lib/lore/chronique-vus'
import { sfx } from '@/lib/sounds'
import { chapitreVuSurPlace } from './store'
import VisageNarrateur from './VisageNarrateur'
import s from './chronique.module.css'

/**
 * UN CHAPITRE DE LA CHRONIQUE (19/11/2026) : sa cinématique (le moteur de
 * l'ouverture, `Cinematique` avec ses propres tableaux), puis la LETTRE du
 * personnage qui le raconte. Le chapitre est retenu « vu » dès la fin du film
 * (ou « Passer ») : dans le navigateur tout de suite, en base par la 618.
 * `lettreDAbord` rouvre directement la lettre (relire sans revoir le film).
 */
export default function LecteurChapitre({
  id,
  lettreDAbord = false,
  marquer = marquerChapitreVu,
}: {
  id: ChapitreId
  lettreDAbord?: boolean
  /** La porte d'écriture — l'aperçu `/dev/chronique` n'écrit rien. */
  marquer?: (id: ChapitreId) => Promise<unknown>
}) {
  const chapitre = chapitreParId(id)
  const [phase, setPhase] = useState<'film' | 'lettre'>(lettreDAbord ? 'lettre' : 'film')

  const finFilm = useCallback(() => {
    noterVuLocal(id)
    chapitreVuSurPlace(id)
    void marquer(id)
    sfx.open()
    setPhase('lettre')
  }, [id, marquer])

  if (!chapitre) return null
  if (phase === 'film') {
    return (
      <Cinematique
        key={chapitre.id}
        tableaux={chapitre.tableaux}
        libelle={`Chapitre ${chapitre.numero} — ${chapitre.titre}`}
        libelleFin="Lire la lettre"
        onFin={finFilm}
      />
    )
  }
  return <LettreDuChapitre chapitre={chapitre} onRevoir={() => setPhase('film')} />
}

function LettreDuChapitre({ chapitre, onRevoir }: { chapitre: Chapitre; onRevoir: () => void }) {
  const router = useRouter()
  const { lettre } = chapitre
  const fond = chapitre.tableaux[chapitre.tableaux.length - 1]
  return (
    <div className={s.ecranLettre} role="region" aria-label={`Lettre du chapitre ${chapitre.numero}`}>
      <div className={s.fondLettre} aria-hidden="true">
        <Image src={fond.image} alt="" fill sizes="100vw" />
      </div>
      <div className={s.colonne}>
        <p className={s.surtitre}>
          Chapitre {chapitre.numero} · {chapitre.titre}
        </p>
        <article className={s.parchemin}>
          <span className={s.cachet} aria-hidden="true">
            <BookOpen className="size-4" />
          </span>
          <h1 className={s.titreLettre}>{lettre.titre}</h1>
          <div className={s.corps}>
            {lettre.corps.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className={s.ps}>P.-S. {lettre.ps}</p>
          <div className={s.signature}>
            <span>— {lettre.signature}</span>
            <VisageNarrateur voix={chapitre.voix} taille={52} />
          </div>
        </article>
        <div className={s.gestes}>
          <Button size="xl" className="w-full" onClick={() => router.push(chapitre.suite.href)}>
            {chapitre.suite.libelle}
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="lg" className="flex-1" asChild>
              <Link href="/chronique">La Chronique</Link>
            </Button>
            <Button variant="ghost" size="lg" className="flex-1" onClick={onRevoir}>
              Revoir le film
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
