import { describe, expect, it } from 'vitest'
import {
  SEUIL_DECOUPAGE,
  estDecoupe,
  hrefNiveau,
  lireNiveau,
  questionsDuNiveau,
} from './quiz-niveaux'

const serie = (n: number) => Array.from({ length: n }, (_, i) => i + 1)

describe('questionsDuNiveau', () => {
  it('coupe un quiz de 12 en deux manches de 6, dans l’ordre', () => {
    expect(questionsDuNiveau(serie(12), 'debutant')).toEqual([1, 2, 3, 4, 5, 6])
    expect(questionsDuNiveau(serie(12), 'intermediaire')).toEqual([7, 8, 9, 10, 11, 12])
  })

  it('donne la question en trop au Débutant sur un compte impair', () => {
    expect(questionsDuNiveau(serie(11), 'debutant')).toHaveLength(6)
    expect(questionsDuNiveau(serie(11), 'intermediaire')).toEqual([7, 8, 9, 10, 11])
  })

  it('ne coupe pas un quiz trop court : les deux niveaux le rendent entier', () => {
    const court = serie(SEUIL_DECOUPAGE - 1)
    expect(questionsDuNiveau(court, 'debutant')).toEqual(court)
    expect(questionsDuNiveau(court, 'intermediaire')).toEqual(court)
  })

  it('ne perd ni ne double aucune question', () => {
    for (const n of [8, 9, 10, 12, 15, 20]) {
      const tout = serie(n)
      expect([
        ...questionsDuNiveau(tout, 'debutant'),
        ...questionsDuNiveau(tout, 'intermediaire'),
      ]).toEqual(tout)
    }
  })
})

describe('estDecoupe', () => {
  it('suit le seuil', () => {
    expect(estDecoupe(SEUIL_DECOUPAGE)).toBe(true)
    expect(estDecoupe(SEUIL_DECOUPAGE - 1)).toBe(false)
  })
})

describe('lireNiveau', () => {
  it('reconnaît l’intermédiaire et retombe sur Débutant sinon', () => {
    expect(lireNiveau('intermediaire')).toBe('intermediaire')
    expect(lireNiveau(['intermediaire', 'x'])).toBe('intermediaire')
    expect(lireNiveau('debutant')).toBe('debutant')
    expect(lireNiveau('expert')).toBe('debutant')
    expect(lireNiveau(undefined)).toBe('debutant')
  })
})

describe('hrefNiveau', () => {
  it('garde l’adresse nue pour le Débutant', () => {
    expect(hrefNiveau('q1', 'debutant')).toBe('/test/q1')
    expect(hrefNiveau('q1', 'intermediaire')).toBe('/test/q1?niveau=intermediaire')
  })
})
