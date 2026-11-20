import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  DETAIL_MAX,
  RAISONS_JOUEUR,
  estIdJoueur,
  estRaisonJoueur,
  lireBloques,
  lireCode,
  messageBlocage,
  messageSignalementJoueur,
  nettoyerDetail,
  nomBloque,
} from './joueur'
import { cheminMigration } from '@/lib/migrations-lecture'

const ID = '3f2c1a9e-5b7d-4c8e-9f10-2a3b4c5d6e7f'

describe('les raisons d’un signalement', () => {
  it('propose pseudo, avatar, comportement, autre', () => {
    expect(RAISONS_JOUEUR.map((r) => r.id)).toEqual(['pseudo', 'avatar', 'comportement', 'autre'])
    expect(estRaisonJoueur('avatar')).toBe(true)
    expect(estRaisonJoueur('faux')).toBe(false)
  })

  it('sont les mêmes que celles que la base accepte (migration 619)', () => {
    const sql = readFileSync(cheminMigration('619_signaler_bloquer_joueur.sql'), 'utf8')
    const liste = RAISONS_JOUEUR.map((r) => `'${r.id}'`).join(', ')
    expect(sql).toContain(`raison IN (${liste})`)
    expect(sql).toContain(`NOT IN (${liste})`)
    expect(sql).toContain(`char_length(detail) <= ${DETAIL_MAX}`)
  })
})

describe('nettoyerDetail', () => {
  it('resserre les espaces, retire les caractères de contrôle et borne', () => {
    expect(nettoyerDetail('  il   m’insulte\n\tsans arrêt ')).toBe('il m’insulte sans arrêt')
    expect(nettoyerDetail('a'.repeat(DETAIL_MAX + 50))).toHaveLength(DETAIL_MAX)
  })
})

describe('les messages', () => {
  it('lisent le code rendu par la base, et tombent sur « panne » sinon', () => {
    expect(lireCode('ok')).toBe('ok')
    expect(lireCode('trop')).toBe('trop')
    expect(lireCode(null)).toBe('panne')
    expect(lireCode('n’importe quoi')).toBe('panne')
  })

  it('disent merci, la limite du jour, et « bientôt » quand la migration manque', () => {
    expect(messageSignalementJoueur('ok')).toMatch(/Merci/)
    expect(messageSignalementJoueur('trop')).toMatch(/beaucoup signalé/)
    expect(messageSignalementJoueur('absent')).toMatch(/bientôt/)
    expect(messageBlocage('ok')).toMatch(/ne peut plus t’inviter ni te défier/)
    expect(messageBlocage('absent')).toMatch(/bientôt/)
  })
})

describe('lireBloques', () => {
  it('lit la liste et écarte ce qui n’a pas la bonne forme', () => {
    const liste = lireBloques([
      { id: ID, nom: 'Tom', pseudo: 'DarkTom', le: '2026-11-20' },
      { id: ID, nom: ' ', pseudo: '' },
      { id: 'pas-un-uuid', nom: 'X' },
      null,
      'texte',
    ])
    expect(liste).toEqual([
      { id: ID, nom: 'Tom', pseudo: 'DarkTom' },
      { id: ID, nom: 'Élève', pseudo: null },
    ])
    expect(nomBloque(liste[0])).toBe('DarkTom')
    expect(nomBloque(liste[1])).toBe('Élève')
  })

  it('rend une liste vide pour tout ce qui n’est pas un tableau', () => {
    expect(lireBloques(null)).toEqual([])
    expect(lireBloques({})).toEqual([])
  })
})

describe('estIdJoueur', () => {
  it('n’accepte qu’un UUID', () => {
    expect(estIdJoueur(ID)).toBe(true)
    expect(estIdJoueur('1 or 1=1')).toBe(false)
    expect(estIdJoueur(undefined)).toBe(false)
  })
})
