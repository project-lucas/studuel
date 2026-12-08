import { describe, expect, it } from 'vitest'
import {
  MARQUE_TROU,
  MAX_CREUX,
  MIN_CREUX,
  consigneTrou,
  decouperTrou,
  enonceParle,
  estTexteATrou,
  largeurDuCreux,
  mettreEnFormeTrou,
} from './quiz-trous'

describe('reconnaître un texte à trous', () => {
  it('découpe la phrase autour du trou', () => {
    expect(decouperTrou('La dérivée de x² est ___ sur ℝ.')).toEqual({
      avant: 'La dérivée de x² est ',
      apres: ' sur ℝ.',
    })
  })

  it('accepte un trou en TÊTE ou en FIN de phrase', () => {
    expect(decouperTrou('___ est la capitale du Royaume-Uni.')).toEqual({
      avant: '',
      apres: ' est la capitale du Royaume-Uni.',
    })
    expect(decouperTrou('Le passé simple de « to go » est ___')).toEqual({
      avant: 'Le passé simple de « to go » est ',
      apres: '',
    })
  })

  it('laisse un QCM ordinaire tranquille', () => {
    // Les 3 300 questions du catalogue n'ont pas de trou : elles doivent
    // continuer de s'afficher exactement comme avant.
    expect(decouperTrou('Que vaut 0! par convention ?')).toBeNull()
    expect(estTexteATrou('Que vaut 0! par convention ?')).toBe(false)
  })

  it('REFUSE une phrase à deux trous', () => {
    // Deux creux demanderaient deux réponses, donc un autre modèle de
    // correction. Refusé ici plutôt que deviné : l'énoncé s'affiche alors avec
    // ses soulignés visibles, ce qui saute aux yeux en relecture.
    expect(decouperTrou(`Le ___ précède le ___ .`)).toBeNull()
  })

  it('ne se laisse pas prendre par un souligné isolé', () => {
    expect(decouperTrou('Le fichier s’appelle mon_fichier.')).toBeNull()
    expect(decouperTrou('Deux __ soulignés ne font pas un trou.')).toBeNull()
  })

  it('encaisse une entrée absurde', () => {
    expect(decouperTrou('')).toBeNull()
    expect(decouperTrou(undefined as unknown as string)).toBeNull()
  })

  it('utilise EXACTEMENT trois soulignés', () => {
    expect(MARQUE_TROU).toBe('___')
    expect(estTexteATrou(`a ${MARQUE_TROU} b`)).toBe(true)
  })
})

describe('la phrase dite à voix haute', () => {
  it('remplace le creux par le mot choisi', () => {
    // Un lecteur d'écran annonce « souligné souligné souligné » sur « ___ », ou
    // rien du tout. La phrase entière est la seule façon d'entendre l'exercice.
    expect(enonceParle('La capitale est ___ .', 'Londres')).toBe(
      'La capitale est Londres .',
    )
  })

  it('dit « blanc » tant que rien n’est choisi', () => {
    expect(enonceParle('La capitale est ___ .')).toBe('La capitale est blanc .')
    expect(enonceParle('La capitale est ___ .', '   ')).toBe(
      'La capitale est blanc .',
    )
  })

  it('rend l’énoncé tel quel quand il n’a pas de trou', () => {
    expect(enonceParle('Que vaut 0! ?', 'x')).toBe('Que vaut 0! ?')
  })
})

describe('la largeur du creux', () => {
  it('suit la PLUS LONGUE option, pas la bonne réponse', () => {
    // Un creux taillé sur la réponse juste la désignerait à l'œil avant même
    // qu'on ait lu les propositions.
    expect(largeurDuCreux(['oui', 'absolument pas'])).toBe('absolument pas'.length)
  })

  it('reste dans ses bornes', () => {
    expect(largeurDuCreux(['a'])).toBe(MIN_CREUX)
    expect(largeurDuCreux(['une option beaucoup trop bavarde pour un creux'])).toBe(
      MAX_CREUX,
    )
  })

  it('encaisse une liste vide ou abîmée', () => {
    expect(largeurDuCreux([])).toBe(MIN_CREUX)
    expect(largeurDuCreux(undefined as unknown as string[])).toBe(MIN_CREUX)
  })
})

describe('mettreEnFormeTrou', () => {
  it('sépare la consigne de la phrase en italique, sans les astérisques', () => {
    expect(mettreEnFormeTrou('Quel mot complète la phrase ? *Who ___ you see at the party?*')).toEqual({
      consigne: null,
      phrase: 'Who ___ you see at the party?',
    })
  })

  it('garde une consigne qui apporte quelque chose', () => {
    expect(mettreEnFormeTrou('Mets le verbe au prétérit : *She ___ to London.*')).toEqual({
      consigne: 'Mets le verbe au prétérit :',
      phrase: 'She ___ to London.',
    })
  })

  it('reconnaît une consigne posée sur sa propre ligne', () => {
    expect(mettreEnFormeTrou('Choisis l’article.\nJ’ai vu ___ chat.')).toEqual({
      consigne: 'Choisis l’article.',
      phrase: 'J’ai vu ___ chat.',
    })
  })

  it('laisse un énoncé simple tel quel', () => {
    expect(mettreEnFormeTrou('La capitale de la France est ___.')).toEqual({
      consigne: null,
      phrase: 'La capitale de la France est ___.',
    })
  })
})

describe('consigneTrou', () => {
  it('distingue un calcul d’une phrase', () => {
    expect(consigneTrou('7 + ___ = 10')).toBe('Complète le calcul')
    expect(consigneTrou('3 × ___ < 20')).toBe('Complète le calcul')
    expect(consigneTrou('La capitale de la France est ___.')).toBe('Complète la phrase')
    expect(consigneTrou('La guerre commence en ___, elle finit en 1918.')).toBe('Complète la phrase')
    expect(consigneTrou('Si f(x) = 3x alors la dérivée vaut ___')).toBe('Complète la phrase')
  })
})
