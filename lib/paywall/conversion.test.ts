import { describe, it, expect } from 'vitest'
import {
  OFFRES_PAYWALL,
  OFFRE_UNIQUE_EXIT,
  AVIS_PAYWALL,
  etapesCreationPlan,
  dateDans30JoursLabel,
  promessesProgramme,
  estProfilMineur,
  messagePourParents,
} from '@/lib/paywall/conversion'

describe('OFFRES_PAYWALL & OFFRE_UNIQUE_EXIT', () => {
  it('expose les 3 offres avec ancrage hebdomadaire et essai 7 jours', () => {
    expect(OFFRES_PAYWALL.map((o) => o.id)).toEqual(['annuel', 'mensuel', 'famille'])
    const annuel = OFFRES_PAYWALL.find((o) => o.id === 'annuel')!
    expect(annuel.recommandee).toBe(true)
    expect(annuel.prixSemaineLabel).toBe('0,92 €')
    expect(annuel.essaiJours).toBe(7)
  })

  it('propose une offre secrète exit-intent à -42 % (0,53 €/semaine)', () => {
    expect(OFFRE_UNIQUE_EXIT.badgeReduction).toBe('-42 %')
    expect(OFFRE_UNIQUE_EXIT.prixSemaineLabel).toBe('0,53 €')
    expect(OFFRE_UNIQUE_EXIT.prixBarreLabel).toBe('47,99 €')
    expect(OFFRE_UNIQUE_EXIT.prixTotalLabel).toBe('27,99 €/an')
  })

  it('inclut des avis ciblant les frustrés de la concurrence, les parents et le supérieur', () => {
    expect(AVIS_PAYWALL.length).toBeGreaterThanOrEqual(3)
    expect(AVIS_PAYWALL.some((a) => /Kartable/i.test(a.profil))).toBe(true)
    expect(AVIS_PAYWALL.some((a) => /35\s*€/i.test(a.texte))).toBe(true)
  })
})

describe('Tunnel de conversion (Images 1 à 4)', () => {
  it('personnalise les 4 étapes de création du plan (Labor Illusion)', () => {
    const etapes = etapesCreationPlan({
      grade: '2de',
      frustration: 'methode',
      dailyGoalMinutes: 15,
    })
    expect(etapes).toHaveLength(4)
    expect(etapes[0]).toContain('2ⁿᵈᵉ')
    expect(etapes[2]).toContain('15 min/jour')
  })

  it('calcule un label de date à +30 jours en français', () => {
    const label = dateDans30JoursLabel(new Date('2026-01-10T10:00:00Z'))
    expect(label).toMatch(/^d[’']ici le \d+ /)
  })

  it('adapte les 5 promesses selon le profil et la frustration de l’élève', () => {
    const lycee = promessesProgramme({
      grade: '1re',
      frustration: 'procrastination',
      goal: 'moyenne',
      dailyGoalMinutes: 10,
    })
    const fac = promessesProgramme({
      grade: 'L2',
      frustration: 'stress',
      goal: 'examen',
      dailyGoalMinutes: 15,
    })
    expect(lycee).toHaveLength(5)
    expect(fac).toHaveLength(5)
    expect(lycee[1].texte).toMatch(/procrastiner/i)
    expect(fac[2].texte).toMatch(/annales/i)
    expect(fac[3].texte).toContain('L2')
  })

  it('détecte correctement un profil mineur pour afficher le partage aux parents', () => {
    expect(estProfilMineur({ age: '11-13', grade: '5e' })).toBe(true)
    expect(estProfilMineur({ age: '16-17', grade: 'Terminale' })).toBe(true)
    expect(estProfilMineur({ age: '18-20', grade: 'L1' })).toBe(false)
    expect(estProfilMineur({ grade: '2de' })).toBe(true)
    expect(estProfilMineur({ grade: 'M1' })).toBe(false)
  })

  it('génère un message WhatsApp/SMS persuasif pour les parents (standard et offre -42 %)', () => {
    const msgStandard = messagePourParents({ grade: '3e', offre: 'annuel' })
    expect(msgStandard.texte).toContain('0,92 € par semaine')
    expect(msgStandard.texte).toContain('35 € de l’heure')
    expect(msgStandard.texte).toContain('7 jours')

    const msgExit = messagePourParents({ grade: '2de', offre: 'exit_42' })
    expect(msgExit.texte).toContain('-42 %')
    expect(msgExit.texte).toContain('0,53 € par semaine')
  })
})
