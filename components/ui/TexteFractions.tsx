import { Fragment } from 'react'
import { decouperFractions } from '@/lib/fractions'

/**
 * Un texte dont les fractions se posent à l'étage, comme au tableau — mais
 * seulement sous un parent `data-primaire` (le primaire, cf. globals.css) :
 * ailleurs, « 3/4 » s'écrit comme avant.
 */
export default function TexteFractions({ texte }: { texte: string }) {
  if (!texte.includes('/')) return texte
  return decouperFractions(texte).map((m, i) =>
    'texte' in m ? (
      <Fragment key={i}>{m.texte}</Fragment>
    ) : (
      <span key={i} className="fraction">
        <span>{m.haut}</span>
        <span className="fraction-barre">/</span>
        <span>{m.bas}</span>
      </span>
    ),
  )
}
