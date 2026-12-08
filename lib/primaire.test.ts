import { describe, expect, it } from 'vitest'
import {
  estPrimaire,
  lectureVoix,
  phrasesDeCorrection,
  phrasesDeQuestion,
  phrasesDuCours,
  prononcable,
} from './primaire'

describe('estPrimaire et lectureVoix', () => {
  it('reconnaît le primaire et lui seul', () => {
    for (const c of ['CP', 'CE1', 'CE2', 'CM1', 'CM2']) expect(estPrimaire(c), c).toBe(true)
    for (const c of ['6e', 'Tle', 'L1 droit', null, undefined, '']) expect(estPrimaire(c)).toBe(false)
  })

  it('lit tout seul au CP et au CE1, sur demande ensuite, jamais au collège', () => {
    expect(lectureVoix('CP')).toBe('auto')
    expect(lectureVoix('CE1')).toBe('auto')
    expect(lectureVoix('CE2')).toBe('bouton')
    for (const c of ['CM1', 'CM2']) expect(lectureVoix(c), c).toBeNull()
    expect(lectureVoix('6e')).toBeNull()
    expect(lectureVoix(null)).toBeNull()
  })
})

describe('prononcable', () => {
  it('dit les calculs', () => {
    expect(prononcable('7 + 3 = 10')).toBe('7 plus 3 égale 10')
    expect(prononcable('10 − 3')).toBe('10 moins 3')
    expect(prononcable('10 - 3')).toBe('10 moins 3')
    expect(prononcable('4 × 2')).toBe('4 fois 2')
  })

  it('remplace le trou selon la phrase', () => {
    expect(prononcable('7 + ___ = 10')).toBe('7 plus combien égale 10')
    expect(prononcable('Le chat ___ la souris')).toBe('Le chat quelque chose la souris')
  })

  it('tait les ronds, les étoiles et les guillemets, garde le trait d’union', () => {
    expect(prononcable('Regarde : ●●●●● ●●. **Combien** ?')).toBe('Regarde : . Combien ?')
    expect(prononcable('« porte-clés »')).toBe('porte-clés')
  })
})

describe('les nombres dits', () => {
  it('dit les fractions et les milliers', () => {
    expect(prononcable('3/4 et 1/2 et 2/3')).toBe('3 quarts et un demi et 2 tiers')
    expect(prononcable('1 000 billes')).toBe('1000 billes')
    expect(prononcable('20, 19, 18')).toBe('20, 19, 18')
  })
})

describe('phrasesDeQuestion', () => {
  it('ne lit pas les réponses d’un exercice de lecture', () => {
    const options = ['lapin', 'sapin', 'matin', 'patin']
    const dite = (question: string) => phrasesDeQuestion({ question, kind: 'mcq', options })
    expect(dite('Quel est ce mot ?\n% image lapin')).toEqual(['Quel est ce mot ?'])
    expect(dite('Lis les mots. Lequel est un animal ?')).toHaveLength(2)
    expect(dite('Tu ___ un vélo.')).toHaveLength(1)
    expect(dite('Quel mot rime avec jardin ?').at(-1)).toContain('lapin')
    expect(dite('10 + ___ = 17').at(-1)).toContain('lapin')
  })

  it('lit l’énoncé puis les réponses', () => {
    expect(
      phrasesDeQuestion({ question: '7 + ___ = 10', kind: 'mcq', options: ['3', '2', '4', '5'] }),
    ).toEqual(['7 plus combien égale 10', '3, 2, 4, ou 5 ?'])
  })

  it('propose vrai ou faux', () => {
    expect(
      phrasesDeQuestion({ question: '5 + 5 = 10', kind: 'true_false', options: ['Vrai', 'Faux'] }),
    ).toEqual(['5 plus 5 égale 10', 'Vrai, ou faux ?'])
  })
})

describe('phrasesDeCorrection', () => {
  const q = { options: ['3', '2'], correct_index: 0, explanation: '7 et 3 sont amis. 7 + 3 = 10.' }
  it('félicite, ou donne la bonne réponse, puis explique', () => {
    expect(phrasesDeCorrection(true, q)).toEqual(['Bravo !', '7 et 3 sont amis.', '7 plus 3 égale 10.'])
    expect(phrasesDeCorrection(false, q)[0]).toBe('La bonne réponse, c’est 3.')
  })
})

describe('phrasesDuCours', () => {
  it('retire les marqueurs et lit les tableaux sans les ronds', () => {
    const cours = [
      'Tu as **10 doigts**. On joue !',
      '',
      '## Les amis de 10',
      '= 7 + 3 = 10',
      '| J’ai | Il manque | Ça fait 10 |',
      '| ●●●●● ●● | ○○○ | 7 + 3 = 10 |',
      '> 7 et 3 sont amis.',
      '!> Attention au départ.',
      '- une puce',
    ].join('\n')
    expect(phrasesDuCours(cours)).toEqual([
      'Tu as 10 doigts.',
      'On joue !',
      'Les amis de 10',
      '7 plus 3 égale 10',
      'J’ai, Il manque, Ça fait 10.',
      '7 plus 3 égale 10.',
      '7 et 3 sont amis.',
      'Attention au départ.',
      'une puce',
    ])
  })

  it('tient sans contenu', () => {
    expect(phrasesDuCours(null)).toEqual([])
  })
})

describe('l’anglais parle anglais', () => {
  it('les mots entre guillemets anglais partent avec la voix anglaise', () => {
    expect(phrasesDeQuestion({ question: 'Que veut dire “cat” ?', options: ['chat', 'chien', 'lapin', 'souris'] })).toEqual([
      'Que veut dire',
      '[en] cat',
      'chat, chien, lapin, ou souris ?',
    ])
  })

  it('les réponses anglaises aussi, même devant une image', () => {
    expect(phrasesDeQuestion({ question: 'Qu’est-ce que c’est, en anglais ?\n% image lapin', options: ['a rabbit', 'a duck'] })).toEqual([
      'Qu’est-ce que c’est, en anglais ?',
      '[en] a rabbit',
      '[en] a duck',
    ])
    expect(phrasesDeCorrection(false, { question: 'Comment dit-on « chat » en anglais ?', options: ['cat', 'dog'], correct_index: 0, explanation: '“Cat” veut dire chat.' })).toEqual([
      'La bonne réponse, c’est',
      '[en] cat',
      '[en] Cat',
      'veut dire chat.',
    ])
  })

  it('un tableau se lit case par case', () => {
    expect(phrasesDuCours('| “red” | rouge |')).toEqual(['[en] red', 'rouge'])
  })

  it('la voix reste au bouton jusqu’au CM2, en anglais seulement', () => {
    expect(lectureVoix('CM2', 'anglais')).toBe('bouton')
    expect(lectureVoix('CM2', 'maths')).toBeNull()
    expect(lectureVoix('6e', 'anglais')).toBeNull()
  })
})
