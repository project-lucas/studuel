'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { Lock } from 'lucide-react'
import { grimoireDe } from '@/lib/lore/grimoire'
import { sfx } from '@/lib/sounds'
import s from './chronique.module.css'

/**
 * LE GRIMOIRE DES PROFS (19/11/2026) : un buste par professeur-gardien ;
 * celui qu'on a battu au moins une fois ouvre sa page (peuple, aile, travers,
 * et « Pour le battre » : un conseil de méthode dans sa matière). Les autres
 * restent dans l'ombre, avec ce qu'il faut pour les lire. Contenu :
 * `lib/lore/grimoire.ts`.
 */
export default function Grimoire({ vaincus }: { vaincus: ReadonlySet<string> }) {
  const entrees = grimoireDe(vaincus)
  const [choisi, setChoisi] = useState<string | null>(() => entrees.find((e) => e.ouverte)?.boss.id ?? null)
  const page = entrees.find((e) => e.boss.id === choisi) ?? null
  // La page s'ouvre sous la grille : on l'amène sous les yeux au tap.
  const pageRef = useRef<HTMLElement>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className={s.grille}>
        {entrees.map(({ boss, ouverte }) => (
          <button
            key={boss.id}
            type="button"
            className={s.tuileGardien}
            data-ouverte={ouverte}
            aria-pressed={choisi === boss.id}
            onClick={() => {
              sfx.tap()
              setChoisi(boss.id)
              requestAnimationFrame(() => pageRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
            }}
          >
            <span className={s.buste} aria-hidden="true">
              {boss.image ? <Image src={boss.image} alt="" fill sizes="58px" /> : null}
            </span>
            <span className="line-clamp-2">{ouverte ? boss.name : '???'}</span>
          </button>
        ))}
      </div>
      {page ? (
        <article key={page.boss.id} ref={pageRef} className={s.pageGrimoire} aria-live="polite">
          {page.ouverte ? (
            <>
              <p className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">{page.page.aile}</p>
              <h3 className="font-heading text-xl leading-tight font-extrabold">
                {page.boss.name}, {page.boss.epithet}
              </h3>
              <p className="mt-0.5 text-sm font-bold text-muted-foreground">{page.page.peuple}</p>
              <p className="mt-2 leading-relaxed">{page.page.recit}</p>
              <p className="mt-2 leading-relaxed">
                <strong className="font-extrabold">Pour le battre :</strong> {page.page.pourLeBattre}
              </p>
            </>
          ) : (
            <p className="flex items-center gap-2 font-bold text-muted-foreground">
              <Lock className="size-4 shrink-0" aria-hidden="true" />
              Bats ce prof une fois pour lire sa page.
            </p>
          )}
        </article>
      ) : null}
    </div>
  )
}
