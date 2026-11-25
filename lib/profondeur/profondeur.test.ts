import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { BOSSES_SUP } from '@/lib/bosses'
import { HEROS_ELEVES } from '@/lib/heros/eleves'
import {
  FAMILLES,
  FAMILLE_DU_GARDIEN,
  OBJETS,
  estObjet,
  familleDeLaMatiere,
  libelleQuantite,
  manque,
  normaliserSac,
  peutPayer,
} from './objets'
import {
  AFFINITES,
  BAREME_HEROS,
  COUTS_ELEVATION,
  COUTS_TALENT,
  barreDeNiveau,
  coutElevation,
  essencesUtiles,
  forceDuHeros,
  niveauDuHeros,
  talentVerrouille,
  valeurEssence,
  xpCumule,
} from './heros'
import {
  BAREME_RELIQUES,
  bonusDeSeries,
  coutRenfort,
  libelleValeur,
  nomRelique,
  normaliserRelique,
  poussiereRecyclage,
  totalReliques,
  valeurPrincipale,
  type Relique,
} from './reliques'
import { BAREME_JARDIN, BAREME_RECOLTE, normaliserJardin, raisonSansPlanter, tempsRestant } from './recolte'
import {
  BUTIN_DU_RANG,
  STATS_RANGS,
  apresReponse,
  bilanCarnet,
  coupsNecessaires,
  debutCombat,
  issueCombat,
  medaille,
  rangOuvert,
  reglesDuRang,
} from './gardiens'
import { butinDeLEtoile, etoilesDuCombat, joursAvantRemise, normaliserTour, prixTroisEtoiles } from './tour'
import {
  BAREME_RAID,
  BAREME_SAISON,
  BUTIN_RAID,
  QUETES_HEBDO,
  casesAReclamer,
  joursAvantLundi,
  nomDeLaSaison,
  normaliserRaid,
  palierAtteint,
  paliersRaid,
  piste,
  recompenseDuPalier,
} from './saison'

const sql = (f: string) => readFileSync(join(process.cwd(), 'supabase/schema', f), 'utf8')
const S626 = sql('626_sac_recolte_jardin.sql')
const S627 = sql('627_heros_elevation_reliques.sql')
const S628 = sql('628_gardiens_rangs_tour.sql')
const S629 = sql('629_quetes_hebdo_saison_raid.sql')

const relique = (r: Partial<Relique>): Relique => ({
  id: 'r',
  serie: 'nature',
  emplacement: 'plume',
  rarete: 4,
  niveau: 0,
  principale: 'atq',
  sous: [],
  heros: 'elfe-rodeur',
  ...r,
})

describe('les objets du sac sont ceux de la 626', () => {
  it('chaque objet passe le motif SQL, et lui seul', () => {
    const motif = /SELECT COALESCE\(p_objet, ''\) ~ '([^']+)'/.exec(S626)
    expect(motif).not.toBeNull()
    const re = new RegExp(motif![1])
    for (const o of OBJETS) expect(re.test(o.id), o.id).toBe(true)
    expect(re.test('ess_magie_1')).toBe(false)
    expect(OBJETS).toHaveLength(18 + 4 + 3 + 1)
  })

  it('les familles sont dans l’ordre du SQL', () => {
    expect(S626).toContain(`ARRAY[${FAMILLES.map((f) => `'${f}'`).join(', ')}]`)
  })

  it('revalide le sac et sait ce qui manque', () => {
    const sac = normaliserSac({ ess_lettres_1: 4, inconnu: 9, poussiere: 0, fleur_lys: '2' })
    expect(sac).toEqual({ ess_lettres_1: 4, fleur_lys: 2 })
    expect(manque(sac, { ess_lettres_1: 5, fleur_lys: 2 })).toEqual({ ess_lettres_1: 1 })
    expect(peutPayer(sac, { fleur_lys: 2 })).toBe(true)
    expect(estObjet('insigne_3')).toBe(true)
  })

  it('accorde les quantités', () => {
    expect(libelleQuantite('ess_lettres_1', 3)).toBe('3 Plumes grises')
    expect(libelleQuantite('ess_arts_1', 2)).toBe('2 Lauriers gris')
    expect(libelleQuantite('insigne_2', 2)).toBe('2 Insignes d’argent')
    expect(libelleQuantite('fleur_lys', 3)).toBe('3 Lys des cimes')
    expect(libelleQuantite('poussiere', 40)).toBe('40 Poussière d’étoile')
  })

  it('range chaque matière dans une famille', () => {
    expect(familleDeLaMatiere('Mathématiques')).toBe('nombres')
    expect(familleDeLaMatiere('Français')).toBe('lettres')
    expect(familleDeLaMatiere('Histoire-Géographie')).toBe('monde')
    expect(familleDeLaMatiere('Anglais')).toBe('langues')
    expect(familleDeLaMatiere('SVT')).toBe('nature')
    expect(familleDeLaMatiere('Arts plastiques')).toBe('arts')
    expect(familleDeLaMatiere('Éducation musicale')).toBe('arts')
    expect(familleDeLaMatiere(null)).toBe('monde')
  })
})

describe('le héros est le miroir de la 627', () => {
  it('les quinze héros ont une affinité, la même qu’en base', () => {
    expect(Object.keys(AFFINITES).sort()).toEqual(HEROS_ELEVES.map((h) => h.cle).sort())
    for (const [cle, famille] of Object.entries(AFFINITES)) {
      expect(S627).toMatch(new RegExp(`WHEN '${cle}'\\s+THEN '${famille}'`))
    }
  })

  it('relit le barème', () => {
    expect(S627).toContain(`'niveau_max', ${BAREME_HEROS.niveauMax}`)
    expect(S627).toContain(`'xp_base', ${BAREME_HEROS.xpBase}`)
    expect(S627).toContain(`'xp_pas', ${BAREME_HEROS.xpPas}`)
    expect(S627).toContain(`'essence_1', ${BAREME_HEROS.essence[1]}`)
    expect(S627).toContain(`'essence_2', ${BAREME_HEROS.essence[2]}`)
    expect(S627).toContain(`'essence_3', ${BAREME_HEROS.essence[3]}`)
    expect(S627).toContain(`'affinite_pour_mille', ${BAREME_HEROS.affinitePourMille}`)
  })

  it('relit les coûts d’élévation et de talent', () => {
    COUTS_ELEVATION.forEach((c, i) => expect(S627).toContain(`WHEN ${i} THEN '${JSON.stringify(c).replace(/,/g, ', ').replace(/:/g, ': ')}'`))
    COUTS_TALENT.forEach((c, i) => expect(S627).toContain(`WHEN ${i + 1} THEN '${JSON.stringify(c).replace(/,/g, ', ').replace(/:/g, ': ')}'`))
  })

  it('compte les niveaux comme la base (52 XP = niveau 2, 900 = niveau 10)', () => {
    expect(xpCumule(2)).toBe(52)
    expect(niveauDuHeros(51)).toBe(1)
    expect(niveauDuHeros(52)).toBe(2)
    expect(xpCumule(10)).toBe(900)
    expect(niveauDuHeros(900)).toBe(10)
    expect(niveauDuHeros(10_000_000)).toBe(60)
  })

  it('la barre s’arrête au plafond de l’élévation', () => {
    expect(barreDeNiveau({ xp: 900, elevation: 0 })).toMatchObject({ niveau: 10, auPlafond: true, niveauPlafond: 10 })
    expect(barreDeNiveau({ xp: 900, elevation: 1 })).toMatchObject({ niveau: 10, auPlafond: false, dans: 0 })
  })

  it('une essence de sa famille vaut une fois et demie', () => {
    expect(valeurEssence('elfe-rodeur', 'ess_nature_1')).toBe(15)
    expect(valeurEssence('elfe-rodeur', 'ess_lettres_2')).toBe(40)
    expect(essencesUtiles({ heros: 'elfe-rodeur', xp: 80, elevation: 0, talent: 1 }, 'ess_nature_1')).toBe(55)
  })

  it('résout le coût dans la famille du héros', () => {
    expect(coutElevation({ heros: 'elfe-rodeur', xp: 900, elevation: 0, talent: 1 })).toEqual({
      fleur_lys: 3,
      insigne_1: 2,
      ess_nature_1: 5,
    })
    expect(coutElevation({ heros: 'elfe-rodeur', xp: 0, elevation: 5, talent: 1 })).toBeNull()
    expect(talentVerrouille({ heros: 'elfe-rodeur', xp: 0, elevation: 1, talent: 2 })).toBe(true)
    expect(talentVerrouille({ heros: 'elfe-rodeur', xp: 0, elevation: 1, talent: 1 })).toBe(false)
  })

  it('un héros neuf frappe 100 avec 3 cœurs ; il grandit avec le niveau, l’élévation et les reliques', () => {
    const neuf = forceDuHeros({ heros: 'elfe-rodeur', xp: 0, elevation: 0, talent: 1 }, [])
    expect(neuf).toMatchObject({ attaque: 100, coeurs: 3, superCharge: 3, superMultiple: 300 })
    const fort = forceDuHeros({ heros: 'elfe-rodeur', xp: xpCumule(30), elevation: 2, talent: 3 }, [
      relique({ principale: 'atq', rarete: 5, niveau: 12 }),
    ])
    // 100 + 5×29 + 20×2 = 285 ; +28 % → 365
    expect(fort.attaque).toBe(365)
    expect(fort.coeurs).toBe(4)
    expect(fort.superMultiple).toBe(360)
    expect(fort.puissance).toBeGreaterThan(neuf.puissance)
  })
})

describe('les reliques sont le miroir de la 627', () => {
  it('relit le barème et la valeur principale', () => {
    expect(S627).toContain(`'sac_max', ${BAREME_RELIQUES.sacMax}`)
    expect(S627).toContain(`'renfort_base', ${BAREME_RELIQUES.renfortBase}`)
    expect(S627).toContain(`'recyclage_base', ${BAREME_RELIQUES.recyclageBase}`)
    expect(S627).toContain(`'forge_essences', ${BAREME_RELIQUES.forgeEssences}`)
    expect(S627).toContain("WHEN 'atq'     THEN 60 + 20 * (p_rarete - 3) + 15 * p_niveau")
    expect(valeurPrincipale('atq', 5, 12)).toBe(280)
    expect(valeurPrincipale('pv', 5, 12)).toBe(5)
    expect(valeurPrincipale('crit', 3, 0)).toBe(30)
  })

  it('renfort et recyclage comptent comme la base', () => {
    expect(coutRenfort({ rarete: 5, niveau: 0 })).toBe(30)
    expect(poussiereRecyclage({ rarete: 3, niveau: 0 })).toBe(15)
    expect(poussiereRecyclage({ rarete: 5, niveau: 12 })).toBe(2007)
  })

  it('deux pièces puis quatre pièces d’une série', () => {
    const quatre = (['plume', 'grimoire', 'sablier', 'medaillon'] as const).map((emplacement, i) =>
      relique({ id: `r${i}`, emplacement, serie: 'lettres', principale: 'crit', rarete: 3 }),
    )
    expect(bonusDeSeries(quatre.slice(0, 2))).toEqual([{ serie: 'lettres', pieces: 2, deux: true, quatre: false }])
    const t = totalReliques(quatre)
    expect(t.atq).toBe(120)
    expect(t.pv).toBe(4)
    expect(t.crit).toBe(120)
    expect(totalReliques(quatre.map((r) => ({ ...r, serie: 'arts' as const }))).premiereErreurOfferte).toBe(true)
  })

  it('nomme, lit et revalide', () => {
    expect(nomRelique({ serie: 'lettres', emplacement: 'plume' })).toBe('Plume du Calame')
    expect(nomRelique({ serie: 'nombres', emplacement: 'sablier' })).toBe('Sablier de l’Abaque')
    expect(nomRelique({ serie: 'arts', emplacement: 'medaillon' })).toBe('Médaillon des Lauriers')
    expect(nomRelique({ serie: 'langues', emplacement: 'grimoire' })).toBe('Grimoire de Babel')
    expect(libelleValeur('atq', 120)).toBe('+12 %')
    expect(libelleValeur('crit', 38)).toBe('+3,8 %')
    expect(libelleValeur('pv', 2)).toBe('+½ cœur')
    expect(libelleValeur('pv', 5)).toBe('+1¼ cœurs')
    expect(normaliserRelique({ id: 'x', serie: 'magie' })).toBeNull()
    expect(
      normaliserRelique({ id: 'x', serie: 'monde', emplacement: 'plume', rarete: 4, niveau: 99, principale: 'atq', sous: [{ stat: 'crit', valeur: 12 }, { stat: 'x', valeur: 3 }] }),
    ).toMatchObject({ niveau: 8, sous: [{ stat: 'crit', valeur: 12 }] })
  })
})

describe('la récolte et le jardin sont les miroirs de la 626', () => {
  it('relit les barèmes', () => {
    expect(S626).toContain(`'points_par_essence', ${BAREME_RECOLTE.pointsParEssence}`)
    expect(S626).toContain(`'plafond_points', ${BAREME_RECOLTE.plafondPoints}`)
    expect(S626).toContain(`'points_rare', ${BAREME_RECOLTE.pointsRare}`)
    expect(S626).toContain(`'fusion', ${BAREME_RECOLTE.fusion}`)
    expect(S626).toContain(`'transmutation', ${BAREME_RECOLTE.transmutation}`)
    expect(S626).toContain(`'pousse_minutes', ${BAREME_JARDIN.pousseMinutes}`)
    expect(S626).toContain(`'plantations_jour', ${BAREME_JARDIN.plantationsJour}`)
    expect(S626).toContain(`'niveau_parcelle_3', ${BAREME_JARDIN.niveauParcelle3}`)
    expect(S626).toContain(`'niveau_parcelle_4', ${BAREME_JARDIN.niveauParcelle4}`)
  })

  it('pose les quatre parcelles', () => {
    const t = Date.parse('2026-11-25T12:00:00Z')
    const j = normaliserJardin(
      {
        a_travaille: false,
        ouvertes: 3,
        parcelles: [
          { parcelle: 1, plante_le: '2026-11-25T07:00:00Z', prete_le: '2026-11-25T11:00:00Z', plantations: 1 },
          { parcelle: 2, plante_le: '2026-11-25T10:00:00Z', prete_le: '2026-11-25T14:00:00Z', plantations: 2 },
        ],
      },
      t,
    )!
    expect(j.parcelles.map((p) => p.etat)).toEqual(['mure', 'pousse', 'libre', 'fermee'])
    expect(j.parcelles[3].niveauRequis).toBe(15)
    expect(raisonSansPlanter(j, j.parcelles[2])).toBe('travail')
    expect(tempsRestant(j.parcelles[1].preteLe!, t)).toBe('2 h')
    expect(tempsRestant(t + 61 * 60000, t)).toBe('1 h 01')
    expect(tempsRestant(t + 30000, t)).toBe('1 min')
  })
})

describe('les gardiens sont le miroir de la 628', () => {
  it('chaque gardien a la famille de la base', () => {
    for (const [boss, famille] of Object.entries(FAMILLE_DU_GARDIEN)) {
      expect(S628).toMatch(new RegExp(`WHEN '${boss}'\\s+THEN '${famille}'`))
    }
    for (const b of BOSSES_SUP) expect(FAMILLE_DU_GARDIEN[b.id], b.id).toBeDefined()
  })

  it('relit les insignes de chaque rang', () => {
    for (const [rang, butin] of Object.entries(BUTIN_DU_RANG)) {
      for (const b of butin) expect(S628).toContain(`(${rang}, '${b.objet}', ${b.quantite})`)
    }
  })

  it('un héros neuf bat le rang I en dix bonnes réponses, comme avant', () => {
    const neuf = forceDuHeros({ heros: 'elfe-rodeur', xp: 0, elevation: 0, talent: 1 }, [])
    expect(coupsNecessaires(1, neuf)).toBe(10)
    const regles = reglesDuRang(1, neuf)
    let etat = debutCombat(regles)
    for (let i = 0; i < 10; i++) etat = apresReponse(etat, regles, true, 0.99).etat
    expect(issueCombat(etat)).toBe('won')
    expect(STATS_RANGS[5].pv).toBeGreaterThan(STATS_RANGS[4].pv)
  })

  it('critique, erreur, première erreur offerte', () => {
    const regles = { pv: 1000, coeurs: 3, attaque: 100, critique: 500, premiereErreurOfferte: true, libelle: '' }
    const debut = debutCombat(regles)
    expect(apresReponse(debut, regles, true, 0.1)).toMatchObject({ degats: 150, critique: true })
    expect(apresReponse(debut, regles, true, 0.9)).toMatchObject({ degats: 100, critique: false })
    const une = apresReponse(debut, regles, false, 0)
    expect(une.offerte).toBe(true)
    expect(une.etat.coeurs).toBe(3)
    const deux = apresReponse(une.etat, regles, false, 0)
    expect(deux.offerte).toBe(false)
    expect(deux.etat.coeurs).toBe(2)
    expect(issueCombat({ pv: 10, coeurs: 0, erreurs: 4 })).toBe('lost')
  })

  it('rangs ouverts, médailles, bilan', () => {
    expect(rangOuvert(0)).toBe(1)
    expect(rangOuvert(2)).toBe(3)
    expect(rangOuvert(5)).toBe(5)
    expect(medaille(0)).toBeNull()
    expect(medaille(2)).toBe('bronze')
    expect(medaille(3)).toBe('argent')
    expect(medaille(5)).toBe('or')
    expect(bilanCarnet({ a: 5, b: 3 }, ['a', 'b', 'c'])).toEqual({ battus: 2, total: 3, argent: 2, or: 1, rangs: 8 })
  })
})

describe('la Tour est le miroir de la 628', () => {
  it('étoiles, butin, prix', () => {
    expect(etoilesDuCombat(0)).toBe(3)
    expect(etoilesDuCombat(1)).toBe(2)
    expect(etoilesDuCombat(4)).toBe(1)
    expect(butinDeLEtoile(1)[0]).toEqual({ objet: 'ess_lettres_1', quantite: 4 })
    expect(butinDeLEtoile(6)[0]).toEqual({ objet: 'ess_arts_2', quantite: 2 })
    expect(butinDeLEtoile(12)[0]).toEqual({ objet: 'ess_arts_3', quantite: 1 })
    expect(prixTroisEtoiles(3)).toEqual({ relique: 4, gemmes: 0 })
    expect(prixTroisEtoiles(12)).toEqual({ relique: 5, gemmes: 5 })
    expect(S628).toContain('CASE WHEN p_etage <= 4 THEN 4 WHEN p_etage <= 8 THEN 2 ELSE 1 END')
    expect(S628).toContain("v_gemmes := public.profondeur_gemmes(v_user, 'tour', v_mois || ':' || p_etage, 5)")
  })

  it('déroule les douze étages', () => {
    const t = normaliserTour({ mois: '2026-11', etages: [{ etage: 1, etoiles: 3 }, { etage: 2, etoiles: 0 }] })!
    expect(t.etages).toHaveLength(12)
    expect(t.etages[1].ouvert).toBe(true)
    expect(t.etages[2].ouvert).toBe(false)
    expect(t.courant).toBe(2)
    expect(t.etoiles).toBe(3)
    expect(joursAvantRemise('2026-11-25')).toBe(6)
    expect(joursAvantRemise('2026-02-28')).toBe(1)
  })
})

describe('les quêtes, la saison et le Proviseur sont les miroirs de la 629', () => {
  it('relit le catalogue des quêtes', () => {
    for (const q of QUETES_HEBDO) {
      expect(S629).toMatch(
        new RegExp(`'id', '${q.id}',\\s+'cible', ${q.cible},\\s+'xp', ${q.xp},\\s+'objet', '${q.objet}',\\s+'quantite', ${q.quantite}\\)`),
      )
    }
    expect(joursAvantLundi('2026-11-23', '2026-11-25')).toBe(5)
  })

  it('relit le barème de la saison et du Proviseur', () => {
    expect(S629).toContain(`'paliers', ${BAREME_SAISON.paliers}`)
    expect(S629).toContain(`'points_par_palier', ${BAREME_SAISON.pointsParPalier}`)
    expect(S629).toContain(`'points_jour', ${BAREME_SAISON.pointsJour}`)
    expect(S629).toContain(`'points_quete_hebdo', ${BAREME_SAISON.pointsQueteHebdo}`)
    expect(S629).toContain(`'points_etoile_tour', ${BAREME_SAISON.pointsEtoileTour}`)
    expect(S629).toContain(`'pv', ${BAREME_RAID.pv}`)
    expect(S629).toContain(`'degats_rang', ${BAREME_RAID.degatsRang}`)
    expect(S629).toContain(`'degats_etoile', ${BAREME_RAID.degatsEtoile}`)
  })

  it('chaque récompense de palier est un objet connu ou une relique', () => {
    for (let p = 1; p <= 30; p++) {
      for (const voie of ['libre', 'plus'] as const) {
        const r = recompenseDuPalier(p, voie)!
        if (r.type === 'objet') expect(estObjet(r.objet), `${p} ${voie} ${r.objet}`).toBe(true)
      }
    }
    expect(recompenseDuPalier(1, 'libre')).toEqual({ type: 'objet', objet: 'ess_nombres_1', quantite: 4 })
    expect(recompenseDuPalier(5, 'libre')).toEqual({ type: 'gemmes', gemmes: 5 })
    expect(recompenseDuPalier(30, 'libre')).toEqual({ type: 'relique', rarete: 5 })
    expect(recompenseDuPalier(10, 'plus')).toEqual({ type: 'relique', rarete: 4 })
    expect(recompenseDuPalier(2, 'plus')).toEqual({ type: 'objet', objet: 'fleur_givre', quantite: 1 })
    expect(recompenseDuPalier(31, 'libre')).toBeNull()
    for (const butin of BUTIN_RAID) for (const r of butin) if (r.type === 'objet') expect(estObjet(r.objet)).toBe(true)
  })

  it('la piste dit ce qui se réclame', () => {
    const etat = { saison: '2026-11', points: 300, abonne: false, reclames: [{ palier: 1, voie: 'libre' as const }] }
    expect(palierAtteint(300)).toBe(2)
    const p = piste(etat)
    expect(p[0].libre.statut).toBe('reclame')
    expect(p[0].plus.statut).toBe('verrouille')
    expect(p[1].libre.statut).toBe('a_reclamer')
    expect(p[2].libre.statut).toBe('a_venir')
    expect(casesAReclamer(etat)).toBe(1)
    expect(casesAReclamer({ ...etat, abonne: true })).toBe(3)
    expect(nomDeLaSaison('2026-11')).toBe('Saison de novembre')
    expect(nomDeLaSaison('2026-04')).toBe('Saison d’avril')
  })

  it('les quatre paliers du Proviseur', () => {
    const raid = normaliserRaid({ mois: '2026-11', degats: 6500, pv: 12000, reclames: [1], gestes: { jours: 3 } })!
    expect(paliersRaid(raid).map((p) => [p.atteint, p.reclame])).toEqual([
      [true, true],
      [true, false],
      [false, false],
      [false, false],
    ])
  })
})
