import { describe, expect, it } from 'vitest'
import { COUVERTURE_ONGLETS, zoneMusique } from './musique-zones'

describe('zoneMusique — chaque écran suit son onglet', () => {
  it('les cinq onglets et leurs sous-pages', () => {
    expect(zoneMusique('/defi')).toBe('defi')
    expect(zoneMusique('/reviser')).toBe('reviser')
    expect(zoneMusique('/amis')).toBe('amis')
    expect(zoneMusique('/moi')).toBe('moi')
    expect(zoneMusique('/tresor')).toBe('tresor')
    expect(zoneMusique('/moi/avatar')).toBe('moi')
    expect(zoneMusique('/amis/ajouter/ABCD1234')).toBe('amis')
  })

  it('un dossier de matière, un cours, un quiz suivent Réviser', () => {
    expect(zoneMusique('/reviser/maths')).toBe('reviser')
    expect(zoneMusique('/reviser/maths/12/34/cours')).toBe('reviser')
    expect(zoneMusique('/reviser/maths/annales/brevet-2024')).toBe('reviser')
    expect(zoneMusique('/test/42')).toBe('reviser')
    expect(zoneMusique('/carnet/cours/7')).toBe('reviser')
    expect(zoneMusique('/marcel')).toBe('reviser')
  })

  it('la page du joueur, ses paramètres et le courrier suivent Défi', () => {
    expect(zoneMusique('/joueur')).toBe('defi')
    expect(zoneMusique('/compte')).toBe('defi')
    expect(zoneMusique('/courrier')).toBe('defi')
  })

  it('les capsules et Studuel+ suivent la Boutique', () => {
    expect(zoneMusique('/coffre/histoire')).toBe('tresor')
    expect(zoneMusique('/plus')).toBe('tresor')
  })

  it('jamais de fond en duel, contre un boss ni dans une partie de salon', () => {
    expect(zoneMusique('/defi/programme/maths')).toBeNull()
    expect(zoneMusique('/defi/duel-rapide')).toBeNull()
    expect(zoneMusique('/defi/traque/nova')).toBeNull()
    expect(zoneMusique('/defi/jeux/capitales/3')).toBeNull()
    expect(zoneMusique('/defi/jeux/capitales/ultime')).toBeNull()
  })

  it('silence là où l’on écoute : la dictée en cours, l’oral blanc', () => {
    expect(zoneMusique('/reviser/francais/dictee/le-loup/jouer')).toBeNull()
    expect(zoneMusique('/marcel/oral')).toBeNull()
    expect(zoneMusique('/reviser/francais/dictee/le-loup')).toBe('reviser')
  })

  it('la carte des paliers et la salle de jeu restent dans Défi', () => {
    expect(zoneMusique('/defi/jeux/capitales')).toBe('defi')
    expect(zoneMusique('/defi/jouer')).toBe('defi')
  })

  it('rien hors de l’app de l’élève', () => {
    for (const p of ['/', '/login', '/bienvenue', '/admin', '/coach', '/parents', '/cgu', '/dev/joueur', '/messages'])
      expect(zoneMusique(p)).toBeNull()
  })

  it('tolère une barre finale, une requête, une valeur absente', () => {
    expect(zoneMusique('/reviser/maths/')).toBe('reviser')
    expect(zoneMusique('/joueur?x=1')).toBe('defi')
    expect(zoneMusique(null)).toBeNull()
    expect(zoneMusique(undefined)).toBeNull()
  })

  it('ne confond pas un préfixe et un autre mot', () => {
    expect(zoneMusique('/tests-blancs')).toBeNull()
    expect(zoneMusique('/plusieurs')).toBeNull()
  })

  it('dit en clair ce que couvre chaque interrupteur', () => {
    expect(Object.keys(COUVERTURE_ONGLETS).sort()).toEqual(['amis', 'defi', 'moi', 'reviser', 'tresor'])
  })
})
