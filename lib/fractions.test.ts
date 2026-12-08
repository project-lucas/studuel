import { describe, expect, it } from 'vitest'
import { decouperFractions } from './fractions'

describe('decouperFractions', () => {
  it('sépare les fractions du texte', () => {
    expect(decouperFractions('3/4 = 6/8 !')).toEqual([
      { haut: '3', bas: '4' },
      { texte: ' = ' },
      { haut: '6', bas: '8' },
      { texte: ' !' },
    ])
    expect(decouperFractions('Les 2/5 de 30')).toEqual([{ texte: 'Les ' }, { haut: '2', bas: '5' }, { texte: ' de 30' }])
    expect(decouperFractions('1 + 43/100.')).toEqual([{ texte: '1 + ' }, { haut: '43', bas: '100' }, { texte: '.' }])
  })

  it('laisse les dates et les unités', () => {
    for (const t of ['le 14/07/1789', '24h/24', '90 km/h', 'et/ou', ''])
      expect(decouperFractions(t).every((m) => 'texte' in m)).toBe(true)
  })
})
