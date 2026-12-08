import { describe, expect, it } from 'vitest'
import { PRESTATAIRES } from '@/lib/legal/editeur'
import { AGE_ACCORD_SEUL, REFUS_IA, cookieIaVautPour, iaFermeeA, prestatairesIaEleve, resumePrestatairesIa } from './consentement'
import { migrationSql } from '@/lib/migrations-lecture'

describe('prestatairesIaEleve', () => {
  it('vient de la liste légale, sans rien recopier', () => {
    const ia = prestatairesIaEleve()
    expect(ia.map((p) => p.nom)).toEqual(['DeepSeek', 'OpenAI', 'Google (Gemini)', 'ElevenLabs'])
    for (const p of ia) expect(PRESTATAIRES).toContain(p)
  })

  it('donne pour chacun un pays et ce qui est envoyé', () => {
    for (const p of prestatairesIaEleve()) {
      expect(p.lieu.trim().length).toBeGreaterThan(0)
      expect(p.donnees.trim().length).toBeGreaterThan(0)
    }
  })

  it('n’invente pas un prestataire absent de la liste légale', () => {
    expect(prestatairesIaEleve([])).toEqual([])
    expect(prestatairesIaEleve([{ nom: 'OpenAI', role: 'r', lieu: 'États-Unis', donnees: 'd' }])).toHaveLength(1)
  })
})

describe('resumePrestatairesIa', () => {
  it('nomme chaque prestataire avec son pays', () => {
    expect(resumePrestatairesIa()).toBe('DeepSeek (Chine), OpenAI (États-Unis), Google (Gemini) (États-Unis), ElevenLabs (États-Unis)')
  })
})

describe('les textes', () => {
  it('le refus du serveur dit où donner son accord', () => {
    expect(REFUS_IA).toMatch(/Mon compte/)
  })

  it('l’âge de l’accord seul est celui de la loi française', () => {
    expect(AGE_ACCORD_SEUL).toBe(15)
  })
})

describe('cookieIaVautPour (repli tant que la 620 manque)', () => {
  const A = '3f2c1a9e-5b7d-4c8e-9f10-2a3b4c5d6e7f'
  const B = '9a8b7c6d-1e2f-4a3b-8c4d-5e6f7a8b9c0d'

  it('vaut pour le compte qui a dit oui', () => {
    expect(cookieIaVautPour(A, A)).toBe(true)
  })

  it('ne vaut pas pour un autre élève sur le même appareil', () => {
    expect(cookieIaVautPour(A, B)).toBe(false)
  })

  it('ne vaut pas pour l’ancien « 1 », ni vide, ni absent', () => {
    expect(cookieIaVautPour('1', A)).toBe(false)
    expect(cookieIaVautPour('', A)).toBe(false)
    expect(cookieIaVautPour(undefined, A)).toBe(false)
    expect(cookieIaVautPour('', '')).toBe(false)
  })
})

describe('la migration 620', () => {
  it('ajoute la colonne et n’ouvre que celle-là à l’élève', () => {
    const sql = migrationSql('620_consentement_ia.sql')
    expect(sql).toContain('ADD COLUMN IF NOT EXISTS ia_consentement_le TIMESTAMPTZ')
    expect(sql).toContain('GRANT UPDATE (ia_consentement_le) ON public.profiles TO authenticated')
  })
})

describe('iaFermeeA', () => {
  it('ferme l’IA du CP au CM2, et nulle part ailleurs', () => {
    for (const g of ['CP', 'CE1', 'CE2', 'CM1', 'CM2']) expect(iaFermeeA(g)).toBe(true)
    for (const g of ['6e', 'Tle', null, undefined]) expect(iaFermeeA(g)).toBe(false)
  })
})
