import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'
import { bossById } from '@/lib/bosses'
import { adresseSonBoss, enRage, MOMENTS_SON_BOSS, SCENES_BOSS, sceneDuBoss, sonsDuBoss, superDuGardien } from './boss-scene'

const existe = (adresse: string) => existsSync(path.join(process.cwd(), 'public', adresse))

describe('les scènes de boss', () => {
  // LA RÈGLE D'OR : une scène n'entre au catalogue que si ses fichiers existent.
  test.each(Object.entries(SCENES_BOSS))('%s : un vrai gardien, son repaire et ses sons existent', (id, scene) => {
    expect(bossById(id)?.id).toBe(id)
    expect(existe(scene.repaire), scene.repaire).toBe(true)
    if (scene.sons) for (const m of MOMENTS_SON_BOSS) expect(existe(adresseSonBoss(id, m)), m).toBe(true)
    for (const tableau of Object.values(scene.tableaux ?? {})) expect(existe(tableau), tableau).toBe(true)
    for (const fin of Object.values(scene.scenesFin ?? {})) expect(existe(fin), fin).toBe(true)
  })

  test('la série : les dix-sept profs du lycée ont leur repaire et leurs trois tableaux', () => {
    expect(Object.keys(SCENES_BOSS)).toHaveLength(17)
    for (const scene of Object.values(SCENES_BOSS)) expect(Object.keys(scene.tableaux ?? {})).toHaveLength(3)
  })

  test('chacun a sa scène de fin, gagnée et perdue, repeinte de sa carte', () => {
    for (const scene of Object.values(SCENES_BOSS)) expect(Object.keys(scene.scenesFin ?? {})).toHaveLength(2)
  })

  test('les lueurs sont posées sur la plaque', () => {
    for (const scene of Object.values(SCENES_BOSS)) {
      for (const l of scene.lueurs) {
        expect(l.x).toBeGreaterThanOrEqual(0)
        expect(l.x).toBeLessThanOrEqual(100)
        expect(l.y).toBeGreaterThanOrEqual(0)
        expect(l.y).toBeLessThanOrEqual(100)
      }
    }
  })

  test('un boss sans fiche garde sa tanière, sans son', () => {
    expect(sceneDuBoss('inconnu')).toBeNull()
    expect(sonsDuBoss('inconnu')).toEqual([])
  })

  test('Grammatork précharge ses cinq bruitages', () => {
    expect(sonsDuBoss('grammatork')).toHaveLength(5)
    expect(sonsDuBoss('grammatork')[0]).toBe('/sounds/boss/grammatork/cri.mp3')
  })
})

describe('la rage', () => {
  test('le dernier tiers des PV, jamais à zéro', () => {
    expect(enRage(12, 12)).toBe(false)
    expect(enRage(5, 12)).toBe(false)
    expect(enRage(4, 12)).toBe(true)
    expect(enRage(1, 12)).toBe(true)
    expect(enRage(0, 12)).toBe(false)
  })

  test('arrondi au-dessus : 2 PV sur 5 enragent', () => {
    expect(enRage(2, 5)).toBe(true)
    expect(enRage(3, 5)).toBe(false)
  })

  test('des PV illisibles n’enragent pas', () => {
    expect(enRage(Number.NaN, 12)).toBe(false)
    expect(enRage(3, 0)).toBe(false)
  })
})

describe('le super du boss', () => {
  test('une erreur seule : son attaque ordinaire', () => {
    expect(superDuGardien({ erreursDAffilee: 1, viesApres: 2 })).toBe(false)
  })

  test('deux erreurs d’affilée : il frappe en grand', () => {
    expect(superDuGardien({ erreursDAffilee: 2, viesApres: 1 })).toBe(true)
  })

  test('le coup qui prend le dernier cœur est toujours un super', () => {
    expect(superDuGardien({ erreursDAffilee: 1, viesApres: 0 })).toBe(true)
  })
})
