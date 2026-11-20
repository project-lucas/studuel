import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  COOKIE_CANAL,
  PHRASE_VERROU_STORE,
  REFUS_ACHAT_STORE,
  VERROU_STORE,
  doitMarquerPlay,
  estCanalPlay,
  sansPrixEuros,
  texteCanal,
} from './canal'

describe('doitMarquerPlay', () => {
  it('reconnaît le paramètre de lancement de l’app Android', () => {
    expect(doitMarquerPlay('?canal=play', '')).toBe(true)
    expect(doitMarquerPlay('?x=1&canal=play', '')).toBe(true)
  })

  it('reconnaît le paramètre de lancement de l’app iPhone', () => {
    expect(doitMarquerPlay('?canal=ios', '')).toBe(true)
    expect(doitMarquerPlay('?canal=iosx', '')).toBe(false)
  })

  it('reconnaît le référent posé par Chrome dans l’app Android', () => {
    expect(doitMarquerPlay('', 'android-app://app.studuel/')).toBe(true)
  })

  it('ne marque pas le site ouvert normalement', () => {
    expect(doitMarquerPlay('', '')).toBe(false)
    expect(doitMarquerPlay('?canal=playground', 'https://google.com/')).toBe(false)
  })
})

describe('estCanalPlay', () => {
  it('ne dit oui qu’à la valeur exacte', () => {
    expect(estCanalPlay('play')).toBe(true)
    expect(estCanalPlay(undefined)).toBe(false)
    expect(estCanalPlay('web')).toBe(false)
  })
})

describe('texteCanal', () => {
  it('garde le texte du site hors d’un store', () => {
    expect(texteCanal(false, 'Réservé à Studuel+.')).toBe('Réservé à Studuel+.')
  })

  it('rend la phrase neutre dans un store, ou celle qu’on lui donne', () => {
    expect(texteCanal(true, 'Réservé à Studuel+.')).toBe(PHRASE_VERROU_STORE)
    expect(texteCanal(true, 'Réservé à Studuel+.', 'Sujet seul')).toBe('Sujet seul')
  })

  it('ne nomme jamais l’offre, un prix ou un achat dans ses textes neutres', () => {
    // Règles 3.1.1 et 3.1.3 de l'App Store : ni offre, ni prix, ni renvoi ailleurs.
    for (const texte of [VERROU_STORE, PHRASE_VERROU_STORE, REFUS_ACHAT_STORE]) {
      expect(texte).not.toMatch(/Studuel\+|€|abonn|achet|payer|site|boutique/i)
    }
  })
})

describe('sansPrixEuros', () => {
  it('retire le prix en euros sans toucher au reste ni à l’original', () => {
    const catalogue = [{ id: 'a', prixEuros: 4.99, prixGemmes: 200 }]
    expect(sansPrixEuros(catalogue)).toEqual([{ id: 'a', prixEuros: null, prixGemmes: 200 }])
    expect(catalogue[0].prixEuros).toBe(4.99)
  })
})

describe('l’écran de lancement statique', () => {
  // public/lancement.html ne peut rien importer : il RECOPIE la règle.
  const html = readFileSync('public/lancement.html', 'utf8')

  it('pose le cookie du canal sous le même nom', () => {
    expect(html).toContain(`${COOKIE_CANAL}=play`)
  })

  it('reconnaît les deux mêmes signaux', () => {
    expect(html).toContain('canal=(?:play|ios)')
    expect(html).toContain('android-app://')
  })
})
