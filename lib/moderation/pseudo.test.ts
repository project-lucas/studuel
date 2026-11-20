import { describe, expect, it } from 'vitest'
import { messageRefusPseudo, motsDuPseudo, normaliserPseudo, refusPseudo } from './pseudo'
import { MOTS_INTERDITS_DESSIN, PSEUDO_INTERDITS_MOT, PSEUDO_INTERDITS_PARTOUT, PSEUDO_USURPATIONS } from './mots'
import { refusDemande } from '@/lib/avatar-ia'

describe('normaliserPseudo', () => {
  it('retire accents, casse, séparateurs et rend le « leet » à ses lettres', () => {
    expect(normaliserPseudo('Éléa_Rose')).toBe('elearose')
    expect(normaliserPseudo('S_a-l 0pe')).toBe('salope')
    expect(normaliserPseudo('n4z1')).toBe('nazi')
    expect(normaliserPseudo('b!tch')).toBe('bitch')
  })
})

describe('motsDuPseudo', () => {
  it('coupe aux séparateurs et aux changements de casse', () => {
    expect(motsDuPseudo('Gros_Con')).toEqual(['gros', 'con'])
    expect(motsDuPseudo('GrosCon')).toEqual(['gros', 'con'])
    expect(motsDuPseudo('le-roi 77')).toEqual(['le', 'roi', 'tt'])
  })
})

describe('refusPseudo — ce qui passe', () => {
  it.each([
    'Lucas77',
    'Léa_la_Reine',
    'DarkShadow',
    'xXx_Dragon_xXx',
    'Dominique',
    'Unique',
    'Technique',
    'Faucon',
    'Dispute',
    'Habite',
    'Niger',
    'Nigeria',
    'Montenegro',
    'Violette',
    'Violon',
    'Cocktail',
    'Badminton',
    'Quasimodo',
    'Supporter_PSG',
    'Heroine',
    'Siege',
    'Sheila',
    'Absolut',
    'Arme Fatale',
    'Hot Shot',
    'Nuage',
    'Popcorn',
    'Assassin',
    'Classe',
    'Passe-Partout',
  ])('« %s » est accepté', (pseudo) => {
    expect(refusPseudo(pseudo)).toBeNull()
  })
})

describe('refusPseudo — ce qui est choquant', () => {
  it.each([
    'salope',
    'SALOPE',
    'Sal0pe',
    's4l0p3',
    'S_A_L_O_P_E',
    'saloooope',
    'xXsalopeXx',
    'connard42',
    'Enculé',
    'N4zi',
    'hitler',
    'Hitl3r_88',
    'nigger',
    'niggggger',
    'fuck_you',
    'FuCk',
    'b!tch',
    'porno',
    'Pute',
    'la pute',
    'LaPute',
    'bite',
    'B1te',
    'Gros_Con',
    'GrosCon',
    'sexe',
    'S3x',
    'nique',
    'Nique_Tout',
    'NTM',
    'pédophile',
    'fdp',
  ])('« %s » est refusé', (pseudo) => {
    expect(refusPseudo(pseudo)).toBe('choquant')
  })
})

describe('refusPseudo — se faire passer pour l’équipe', () => {
  it.each([
    'Admin',
    'admin',
    '4dm1n',
    'Adminnn',
    'LucasAdmin',
    'Admin_Lucas',
    'Administrateur',
    'Studuel',
    'Studuel_Officiel',
    'Equipe Studuel',
    'St-ud-uel',
    'Modérateur',
    'moderateur',
    'Modo',
    'le modo',
    'Marcel',
    'M4rcel',
    'Marcel_IA',
    'ProfMarcel',
    'Support',
    'Staff',
    'Officiel',
  ])('« %s » est refusé', (pseudo) => {
    expect(refusPseudo(pseudo)).toBe('usurpation')
  })
})

describe('refusPseudo — écriture latine seulement (homoglyphes)', () => {
  it.each([
    ['o cyrillique', 'sal\u043epe'],
    ['o grec', 'sal\u03bfpe'],
    ['a cyrillique dans un pseudo sage', 'Luc\u0430s'],
    ['tout en cyrillique', '\u0418\u0432\u0430\u043d'],
    ['espace sans chasse', 'Lu\u200bcas'],
    ['marque droite-gauche', 'Lucas\u202e'],
    ['apostrophe', 'D\'Artagnan'],
    ['point', 'Lucas.77'],
    ['emoji', 'Lucas\ud83d\ude00'],
  ])('%s : refusé', (_cas, pseudo) => {
    expect(refusPseudo(pseudo)).toBe('alphabet')
  })

  it('un gros mot coupé par un signe invisible ou écrit en pleine largeur est choquant', () => {
    expect(refusPseudo('sa\u200blo\u200dpe')).toBe('choquant')
    expect(refusPseudo('\uff53\uff41\uff4c\uff4f\uff50\uff45')).toBe('choquant')
    expect(refusPseudo('s\u0301alope')).toBe('choquant')
  })

  it('« admin » écrit avec un a cyrillique ne passe pas non plus', () => {
    expect(refusPseudo('\u0430dmin')).toBe('alphabet')
  })

  it.each(['Zo\u00e9', 'No\u00ebl', 'Ana\u00efs', 'Fran\u00e7ois', 'Jean-Luc', 'Chlo\u00e9_77', '\u0152dipe', 'Bj\u00f8rn', '\uff2cucas'])(
    '« %s » passe',
    (pseudo) => {
      expect(refusPseudo(pseudo)).toBeNull()
    },
  )

  it('le message est gentil', () => {
    expect(messageRefusPseudo('alphabet')).toBe('Utilise seulement des lettres de notre alphabet.')
  })
})

describe('messageRefusPseudo', () => {
  it('reste gentil, en français, au tutoiement', () => {
    expect(messageRefusPseudo('choquant')).toMatch(/choisis-en un/)
    expect(messageRefusPseudo('usurpation')).toMatch(/réservé à l’équipe/)
  })
})

describe('la liste partagée (lib/moderation/mots)', () => {
  it('est écrite aplatie : minuscules, sans accents', () => {
    const tous = [
      ...MOTS_INTERDITS_DESSIN,
      ...PSEUDO_INTERDITS_PARTOUT,
      ...PSEUDO_INTERDITS_MOT,
      ...PSEUDO_USURPATIONS.map((u) => u.mot),
    ]
    for (const mot of tous) expect(mot).toMatch(/^[a-z ]+$/)
  })

  it('sert aussi au filtre de l’avatar dessiné', () => {
    expect(MOTS_INTERDITS_DESSIN).toContain('nazi')
    expect(refusDemande('un soldat nazi')).toBe('interdite')
    expect(refusDemande('un astronaute dans les nuages')).toBeNull()
  })
})
