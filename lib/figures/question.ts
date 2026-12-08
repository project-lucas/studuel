// -----------------------------------------------------------------------------
// LA FIGURE D'UNE QUESTION. Elle s'écrit dans l'énoncé, sur sa propre ligne :
//
//   Quelle fraction est coloriée ?
//   % fraction disque 3/4
//
// Léger exprès (rien que du texte) : le dessin, lui, est dans ./figures. Les
// écrans qui ne savent pas dessiner (duels, boss, examens blancs) écartent ces
// questions avec `aUneFigure` : sans l'image, elles n'ont pas de réponse.
// -----------------------------------------------------------------------------

export function separerFigure(texte: string): { enonce: string; figure: string | null } {
  const lignes = texte.split('\n')
  const figure = lignes.find((l) => l.trim().startsWith('% '))
  if (figure === undefined) return { enonce: texte, figure: null }
  return {
    enonce: lignes.filter((l) => !l.trim().startsWith('% ')).join('\n').trim(),
    figure: figure.trim().slice(2).trim(),
  }
}

export const aUneFigure = (texte: string): boolean => separerFigure(texte).figure !== null
