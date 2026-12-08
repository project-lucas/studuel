'use client'

import dynamic from 'next/dynamic'
import { separerFigure } from '@/lib/figures/question'

// Le dessin ne se charge que pour une question qui en a un (lib/figures).
const Figure = dynamic(() => import('./Figure'))

/** La figure écrite dans l'énoncé d'une question, s'il y en a une. */
export default function FigureDeQuestion({ texte, className }: { texte: string; className?: string }) {
  const { figure } = separerFigure(texte)
  return figure ? <Figure source={figure} className={className} /> : null
}
