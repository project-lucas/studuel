import { describe, expect, it } from 'vitest'
import { MAX_VUES, ajouterVues, empreinte, lireVues } from '@/lib/duel/vues'

describe('la mémoire des questions du duel', () => {
  it('une empreinte fait cinq lettres, la même pour le même énoncé', () => {
    expect(empreinte('Combien vaut 8 × 7 ?')).toMatch(/^[0-9a-z]{5}$/)
    expect(empreinte(' combien vaut 8 × 7 ?')).toBe(empreinte('Combien vaut 8 × 7 ?'))
    expect(empreinte('a')).not.toBe(empreinte('b'))
  })

  it('la dernière question posée passe devant, sans doublon', () => {
    const un = ajouterVues('', ['a', 'b'])
    expect(lireVues(un)).toEqual([empreinte('b'), empreinte('a')])
    expect(lireVues(ajouterVues(un, ['a']))).toEqual([empreinte('a'), empreinte('b')])
  })

  it('le carnet est plafonné, un cookie abîmé ne casse rien', () => {
    const plein = ajouterVues('', Array.from({ length: 500 }, (_, i) => `q${i}`))
    expect(lireVues(plein).length).toBeLessThanOrEqual(MAX_VUES)
    expect(lireVues('%%;;')).toEqual([])
    expect(lireVues(null)).toEqual([])
  })
})
