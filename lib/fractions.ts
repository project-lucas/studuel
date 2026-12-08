// Une fraction écrite « 3/4 » dans un texte : on la repère pour la poser À
// L'ÉTAGE, comme au tableau (components/ui/TexteFractions). Une date
// (14/07/1789), « 24h/24 » ou « km/h » n'en sont pas.

export type MorceauFraction = { texte: string } | { haut: string; bas: string }

const FRACTION = /(?<![\p{L}\d/,.])(\d{1,4})\/(\d{1,4})(?![\p{L}\d/])/gu

export function decouperFractions(texte: string): MorceauFraction[] {
  const morceaux: MorceauFraction[] = []
  let fin = 0
  for (const m of texte.matchAll(FRACTION)) {
    if (m.index > fin) morceaux.push({ texte: texte.slice(fin, m.index) })
    morceaux.push({ haut: m[1], bas: m[2] })
    fin = m.index + m[0].length
  }
  if (fin < texte.length) morceaux.push({ texte: texte.slice(fin) })
  return morceaux
}
