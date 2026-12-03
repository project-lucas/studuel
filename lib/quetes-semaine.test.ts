import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  BAREME_SEMAINE,
  entreeMenuSemaine,
  normaliserEtatSemaine,
  normaliserReponseCoffre,
  eclats,
  trajetCle,
  vueConstellation,
  vueSemaine,
  type EtatSemaine,
} from '@/lib/quetes-semaine'

const LUNDI = '2026-11-16'
const etat = (jours: string[], aujourdhui = '2026-11-19', extra: Partial<EtatSemaine> = {}): EtatSemaine => ({
  lundi: LUNDI,
  aujourdhui,
  jours,
  ouvert: false,
  etoiles: 0,
  ...extra,
})

describe('le barème est le miroir de la 617', () => {
  it('relit les montants dans le SQL', () => {
    const sql = readFileSync(join(process.cwd(), 'supabase/schema/617_coffre_semaine.sql'), 'utf8')
    expect(sql).toContain(`'jours_requis', ${BAREME_SEMAINE.joursRequis}`)
    expect(sql).toContain(`'gemmes', ${BAREME_SEMAINE.gemmes}`)
    expect(sql).toContain(`'etoiles', ${BAREME_SEMAINE.etoiles}`)
    expect(sql).toContain(`'gemmes_constellation', ${BAREME_SEMAINE.gemmesConstellation}`)
  })
})

describe('vueSemaine — sept médaillons, le coffre à 5 jours sur 7', () => {
  it('allume les jours bouclés, cercle aujourd’hui, éteint les jours ratés', () => {
    const v = vueSemaine(etat(['2026-11-16', '2026-11-18']))
    expect(v.medaillons.map((m) => m.court).join('')).toBe('LMMJVSD')
    expect(v.medaillons.map((m) => m.fait)).toEqual([true, false, true, false, false, false, false])
    expect(v.medaillons.map((m) => m.rate)).toEqual([false, true, false, false, false, false, false])
    expect(v.medaillons.find((m) => m.aujourdhui)?.nom).toBe('Jeudi')
    expect(v.faits).toBe(2)
    expect(v.manque).toBe(3)
    expect(v.ouvrable).toBe(false)
    expect(v.atteignable).toBe(true)
  })

  it('s’ouvre au cinquième jour, sans attendre dimanche', () => {
    const v = vueSemaine(etat(['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20'], '2026-11-20'))
    expect(v.faits).toBe(5)
    expect(v.manque).toBe(0)
    expect(v.ouvrable).toBe(true)
  })

  it('un coffre déjà ouvert ne se rouvre pas', () => {
    const jours = ['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20']
    const v = vueSemaine(etat(jours, '2026-11-21', { ouvert: true }))
    expect(v.ouvrable).toBe(false)
    expect(v.ouvert).toBe(true)
    expect(v.atteignable).toBe(true)
  })

  it('dit quand le seuil n’est plus atteignable cette semaine', () => {
    // Samedi, un seul jour fait : il reste samedi et dimanche, 3 au mieux.
    expect(vueSemaine(etat(['2026-11-16'], '2026-11-21')).atteignable).toBe(false)
    // Vendredi, deux jours faits : vendredi, samedi, dimanche → 5 tout juste.
    expect(vueSemaine(etat(['2026-11-16', '2026-11-17'], '2026-11-20')).atteignable).toBe(true)
  })
})

describe('la constellation — une étoile par coffre de semaine, huit la complètent', () => {
  it('compte les étoiles de la constellation en cours et les constellations complètes', () => {
    expect(vueConstellation(0)).toEqual({ allumees: 0, total: 8, completes: 0 })
    expect(vueConstellation(3)).toEqual({ allumees: 3, total: 8, completes: 0 })
    expect(vueConstellation(8)).toEqual({ allumees: 0, total: 8, completes: 1 })
    expect(vueConstellation(11)).toEqual({ allumees: 3, total: 8, completes: 1 })
    expect(vueConstellation(Number.NaN)).toEqual({ allumees: 0, total: 8, completes: 0 })
  })
})

describe('l’entrée du menu de l’arène', () => {
  it('pastille corail quand le coffre est à ouvrir, sinon l’avancement', () => {
    expect(entreeMenuSemaine(null)).toEqual({})
    expect(entreeMenuSemaine(vueSemaine(etat(['2026-11-16', '2026-11-17'])))).toEqual({ sub: '2/5' })
    const cinq = ['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20']
    expect(entreeMenuSemaine(vueSemaine(etat(cinq, '2026-11-20')))).toEqual({ badge: '1' })
    expect(entreeMenuSemaine(vueSemaine(etat(cinq, '2026-11-21', { ouvert: true })))).toEqual({ sub: 'Ouvert' })
  })
})

describe('la lecture de la base', () => {
  it('revalide l’état et ignore ce qui ne ressemble pas à un jour', () => {
    expect(normaliserEtatSemaine(null)).toBeNull()
    expect(normaliserEtatSemaine({ lundi: 'hier', aujourdhui: LUNDI })).toBeNull()
    expect(
      normaliserEtatSemaine({
        lundi: LUNDI,
        aujourdhui: '2026-11-17',
        jours: [LUNDI, LUNDI, 42, 'n’importe'],
        ouvert: true,
        etoiles: '3',
      }),
    ).toEqual({ lundi: LUNDI, aujourdhui: '2026-11-17', jours: [LUNDI], ouvert: true, etoiles: 3 })
  })

  it('revalide la réponse du versement', () => {
    expect(normaliserReponseCoffre({ ok: true, gemmes: 20, constellation: 200, etoiles: 8, solde: 300 })).toEqual({
      ok: true,
      gemmes: 20,
      constellation: 200,
      etoiles: 8,
    })
    expect(normaliserReponseCoffre({ ok: false, raison: 'jours', jours: 3 })).toEqual({ ok: false, raison: 'jours' })
    expect(normaliserReponseCoffre({ ok: false, raison: 'autre' })).toEqual({ ok: false, raison: 'indisponible' })
    expect(normaliserReponseCoffre(null)).toEqual({ ok: false, raison: 'indisponible' })
  })
})

describe('le vol de la clé', () => {
  const depart = { x: 50, y: 100 }
  const arrivee = { x: 190, y: 330 }
  const trajet = trajetCle(depart, arrivee)

  it('sort du coffre invisible et finit dans sa serrure, à sa taille, après un tour', () => {
    expect(trajet[0]).toMatchObject({ offset: 0, ...depart, opacite: 0 })
    const fin = trajet[trajet.length - 1]
    expect(fin).toMatchObject({ offset: 1, opacite: 1, angle: 360 })
    expect(fin.x).toBeCloseTo(arrivee.x)
    expect(fin.y).toBeCloseTo(arrivee.y)
    expect(fin.echelle).toBeCloseTo(1)
  })

  it('plane au-dessus du coffre avant de plonger', () => {
    expect(Math.min(...trajet.map((p) => p.y))).toBeLessThan(depart.y - 30)
    trajet.slice(1).forEach((p, k) => expect(p.offset).toBeGreaterThan(trajet[k].offset))
  })
})

describe('les éclats de l’ouverture', () => {
  it('sont les mêmes à chaque fois et partent dans toutes les directions', () => {
    const e = eclats(12, 60)
    expect(e).toEqual(eclats(12, 60))
    expect(e.some((x) => x.dx < 0) && e.some((x) => x.dx > 0)).toBe(true)
    expect(e.filter((x) => x.dy < 0).length).toBeGreaterThan(6)
  })
})
