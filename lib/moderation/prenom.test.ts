import { describe, expect, it } from 'vitest'
import { messageRefusPrenom, refusPrenom } from './prenom'

describe('refusPrenom — ce qui passe', () => {
  it.each([
    '',
    'Léa',
    'Léa Martin',
    'Jean-Baptiste Durand',
    'Dominique',
    'Marcel',
    'marcel dupont',
    'Marcelle Petit',
    'Marcelin',
    'Zoé',
    'Noël',
    'Anaïs',
    'François',
    'Jean-Luc',
    'D\'Artagnan',
    'D\u2019Artagnan',
    'Chloé',
    'Œdipe',
    // pleine largeur : rendue à des lettres ordinaires avant le contrôle (NFKC)
    '\uff2c\uff45\uff41',
  ])('%s', (nom) => {
    expect(refusPrenom(nom)).toBeNull()
  })
})

describe('refusPrenom — ce qui est refusé', () => {
  it.each(['Salope', 's4l0pe martin', 'Léa Nazi'])('%s est choquant', (nom) => {
    expect(refusPrenom(nom)).toBe('choquant')
  })

  it.each(['Studuel', 'Admin', 'Équipe Studuel', 'Modérateur', 'Marcel Officiel', 'MarcelAdmin'])(
    '%s se fait passer pour l’équipe',
    (nom) => {
      expect(refusPrenom(nom)).toBe('usurpation')
    },
  )

  it.each([
    ['chiffres', 'Lucas77'],
    ['cyrillique', 'L\u0435a'],
    ['grec', 'Nik\u03bfs'],
    ['tout en cyrillique', '\u0418\u0432\u0430\u043d'],
    ['espace sans chasse', 'L\u200b\u00e9a'],
    ['signes', 'L\u00e9a <3'],
    ['emoji', 'L\u00e9a \ud83d\ude00'],
  ])('une autre écriture ou un signe (%s) est refusé gentiment', (_cas, nom) => {
    expect(refusPrenom(nom)).toBe('alphabet')
    expect(messageRefusPrenom('alphabet')).toMatch(/lettres de notre alphabet/)
  })

  it('un gros mot écrit avec une lettre cyrillique ou coupé par un signe invisible reste refusé', () => {
    expect(refusPrenom('sal\u043epe')).not.toBeNull()
    expect(refusPrenom('sa\u200blope')).toBe('choquant')
    expect(refusPrenom('\uff53\uff41\uff4c\uff4f\uff50\uff45')).toBe('choquant')
  })

  it('un gros mot reste refusé à côté de « Marcel »', () => {
    expect(refusPrenom('Marcel Salope')).toBe('choquant')
  })
})

describe('messageRefusPrenom', () => {
  it('tutoie l’élève et vouvoie le parent, sans dureté', () => {
    expect(messageRefusPrenom('choquant')).toContain('prénom')
    expect(messageRefusPrenom('choquant', true)).toContain('vôtre')
    expect(messageRefusPrenom('usurpation')).toContain('Studuel')
    expect(messageRefusPrenom('usurpation', true)).toContain('vôtre')
  })
})
