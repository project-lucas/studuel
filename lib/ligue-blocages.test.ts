import { describe, expect, it } from 'vitest'
import { lireEtatLigue, type EtatLigue } from './ligue'
import { NOM_JOUEUR_MASQUE, masquerBloques } from './ligue-blocages'

const A = '11111111-1111-4111-8111-111111111111'
const B = '22222222-2222-4222-8222-222222222222'
const MOI = '33333333-3333-4333-8333-333333333333'

function etat(): EtatLigue {
  const lu = lireEtatLigue({
    semaine: '2026-11-16',
    fin: '2026-11-23T00:00:00Z',
    echelon: 2,
    inscrit: true,
    xp_semaine: 80,
    nb_amis: 1,
    groupe: [
      { cle: 'a', id: A, nom: 'Insulte', portrait: 'renard', xp: 120, rang: 1 },
      { cle: 'm', id: MOI, nom: 'Léa', portrait: 'chouette', xp: 80, rang: 2, moi: true },
      { cle: 'b', id: B, nom: 'Tom', portrait: 'loup', xp: 40, rang: 3 },
      { cle: 'r', id: null, nom: 'Rival IA', portrait: '', xp: 10, rang: 4, robot: true },
    ],
    amis: [
      { id: A, xp: 120, echelon: 2 },
      { id: B, xp: 40, echelon: 2 },
    ],
  })
  if (!lu) throw new Error('état illisible')
  return lu
}

describe('masquerBloques', () => {
  it('sans blocage, rend l’état tel quel', () => {
    const e = etat()
    expect(masquerBloques(e, [])).toBe(e)
  })

  it('rend anonyme le joueur bloqué, sans toucher aux rangs ni à la taille', () => {
    const avant = etat()
    const apres = masquerBloques(avant, [A])
    expect(apres.groupe).toHaveLength(avant.groupe.length)
    expect(apres.groupe.map((m) => m.rang)).toEqual([1, 2, 3, 4])
    expect(apres.groupe.map((m) => m.xp)).toEqual([120, 80, 40, 10])
    expect(apres.groupe[0]).toMatchObject({ cle: 'a', id: null, nom: NOM_JOUEUR_MASQUE, portrait: '' })
    expect(JSON.stringify(apres)).not.toContain('Insulte')
    expect(JSON.stringify(apres)).not.toContain(A)
  })

  it('laisse les autres joueurs, les rivaux IA et moi intacts', () => {
    const apres = masquerBloques(etat(), [A, MOI])
    expect(apres.groupe[1]).toMatchObject({ id: MOI, nom: 'Léa', moi: true })
    expect(apres.groupe[2]).toMatchObject({ id: B, nom: 'Tom', portrait: 'loup' })
    expect(apres.groupe[3]).toMatchObject({ robot: true, nom: 'Rival IA' })
    expect(apres.amis.map((a) => a.id)).toEqual([B])
  })

  it('ne modifie pas l’état reçu', () => {
    const avant = etat()
    masquerBloques(avant, [A])
    expect(avant.groupe[0].nom).toBe('Insulte')
    expect(avant.amis).toHaveLength(2)
  })
})
