import { describe, expect, it } from 'vitest'
import { derniereDefinition } from '@/lib/migrations-lecture'
import {
  APPEL_SECONDES_ESSAI,
  APPEL_SECONDES_MAX_TOUR,
  APPEL_SECONDES_PLUS,
  codeLangueParlee,
  consigneAppel,
  historiquePourModele,
  lireEtatAppel,
  ligneTempsRestant,
  phraseDeDecroche,
  secondesDuTour,
  texteADire,
} from '@/lib/coach/appel'

describe('les minutes d’appel', () => {
  it('sont les mêmes que dans la migration 655', () => {
    const sql = derniereDefinition('marcel_appel_plafond')!.sql
    expect(sql).toContain(`WHEN p_abonne THEN ${APPEL_SECONDES_PLUS} ELSE ${APPEL_SECONDES_ESSAI} END`)
    expect(derniereDefinition('marcel_appel_decompter')!.sql).toContain(`LEAST(${APPEL_SECONDES_MAX_TOUR},`)
    // Relire toutes les migrations prend plus de 5 s quand la suite complète
    // charge la machine (6,6 s mesuré le 02/12/2026) : délai élargi.
  }, 30_000)

  it('décomptent la parole de l’élève et la réponse de Marcel', () => {
    expect(secondesDuTour(4, 'a'.repeat(70))).toBe(9)
    expect(secondesDuTour(0, '')).toBe(1)
    expect(secondesDuTour(500, 'a'.repeat(5000))).toBe(APPEL_SECONDES_MAX_TOUR)
    expect(secondesDuTour(Number.NaN, 'a'.repeat(14))).toBe(1)
  })

  it('disent ce qu’il reste', () => {
    const e = lireEtatAppel({ abonne: false, plafond: 300, utilise: 0, restant: 300 })!
    expect(ligneTempsRestant(e)).toBe('Il te reste 5 min d’appel · essai gratuit')
    expect(ligneTempsRestant({ ...e, abonne: true, restant: 40 })).toBe('Il te reste 40 s d’appel cette semaine')
    expect(ligneTempsRestant({ ...e, restant: 0 })).toMatch(/essai/)
    expect(lireEtatAppel(null)).toBeNull()
  })
})

describe('la consigne d’appel', () => {
  it('demande des réponses courtes, orales, avec une relance', () => {
    const c = consigneAppel({ mode: 'interroge', sujet: 'Les fractions', langue: null, classe: '5e' })
    expect(c).toMatch(/1 à 3 phrases/)
    expect(c).toContain('Les fractions')
    expect(c).toContain('5e')
  })
  it('parle la langue choisie en conversation', () => {
    const c = consigneAppel({ mode: 'langue', sujet: '', langue: 'espagnol', classe: null })
    expect(c).toContain('Spanish')
    expect(codeLangueParlee('langue', 'espagnol')).toBe('es')
    expect(codeLangueParlee('explique', 'espagnol')).toBe('fr')
    expect(phraseDeDecroche({ mode: 'langue', sujet: '', langue: 'espagnol', classe: null }, 'Léa')).toMatch(/^¡Hola Léa!/)
  })
})

describe('le texte dit', () => {
  it('perd la mise en forme et les émojis', () => {
    expect(texteADire('## Titre\n- **Un** point 🎉\n1. deux')).toBe('Titre Un point deux')
  })
  it('l’historique garde les 8 derniers tours', () => {
    const tours = Array.from({ length: 12 }, (_, i) => ({ role: i % 2 ? 'marcel' : 'eleve', texte: `t${i}` }) as const)
    expect(historiquePourModele(tours)).toHaveLength(8)
    expect(historiquePourModele(tours)[0].texte).toBe('t4')
  })
})
