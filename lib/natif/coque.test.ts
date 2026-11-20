import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  ID_RAPPEL_QUOTIDIEN,
  TEXTE_RAPPEL,
  annulerRappels,
  estAppliIos,
  etatRappels,
  partageNatifDisponible,
  partagerNatif,
  programmerRappelQuotidien,
  rappelsNatifsDisponibles,
  retourHaptique,
  vibrerErreur,
  vibrerLeger,
  vibrerMotif,
  vibrerSucces,
} from './coque'

type Extensions = Record<string, Record<string, ReturnType<typeof vi.fn>>>

/** Pose un faux pont Capacitor sur `window`, comme le fait la coque. */
function poserPont(extensions: Extensions, plateforme = 'ios', natif = true) {
  vi.stubGlobal('window', {
    Capacitor: {
      isNativePlatform: () => natif,
      getPlatform: () => plateforme,
      Plugins: extensions,
    },
  })
}

function rappels(surcharge: Record<string, ReturnType<typeof vi.fn>> = {}) {
  return {
    checkPermissions: vi.fn().mockResolvedValue({ display: 'granted' }),
    requestPermissions: vi.fn().mockResolvedValue({ display: 'granted' }),
    getPending: vi.fn().mockResolvedValue({ notifications: [] }),
    schedule: vi.fn().mockResolvedValue({ notifications: [{ id: ID_RAPPEL_QUOTIDIEN }] }),
    cancel: vi.fn().mockResolvedValue(undefined),
    ...surcharge,
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('sans la coque iPhone', () => {
  it('répond non partout côté serveur (pas de window)', async () => {
    expect(estAppliIos()).toBe(false)
    expect(vibrerMotif(12)).toBe(false)
    expect(await vibrerLeger()).toBe(false)
    expect(await vibrerSucces()).toBe(false)
    expect(await vibrerErreur()).toBe(false)
    expect(partageNatifDisponible()).toBe(false)
    expect(await partagerNatif({ texte: 'Salut', url: 'https://studuel.app' })).toBe(false)
    expect(rappelsNatifsDisponibles()).toBe(false)
    expect(await etatRappels()).toBe('absent')
    expect(await programmerRappelQuotidien(18, 30)).toBe('absent')
    expect(await annulerRappels()).toBe(false)
  })

  it('répond non dans un navigateur sans pont', async () => {
    vi.stubGlobal('window', {})
    expect(estAppliIos()).toBe(false)
    expect(vibrerMotif([18, 40, 18])).toBe(false)
    expect(await programmerRappelQuotidien(18)).toBe('absent')
  })

  it('ignore un pont qui n’est pas l’iPhone (Android, web)', async () => {
    const impact = vi.fn().mockResolvedValue(undefined)
    poserPont({ Haptics: { impact } }, 'android')
    expect(estAppliIos()).toBe(false)
    expect(await vibrerLeger()).toBe(false)
    poserPont({ Haptics: { impact } }, 'ios', false)
    expect(estAppliIos()).toBe(false)
    expect(impact).not.toHaveBeenCalled()
  })

  it('répond non dans une ancienne coque sans extension', async () => {
    poserPont({})
    expect(estAppliIos()).toBe(true)
    expect(vibrerMotif(12)).toBe(false)
    expect(await vibrerSucces()).toBe(false)
    expect(partageNatifDisponible()).toBe(false)
    expect(await partagerNatif({ url: 'https://studuel.app' })).toBe(false)
    expect(await etatRappels()).toBe('absent')
    expect(await annulerRappels()).toBe(false)
  })

  it('ne lève pas si le pont lui-même lève', () => {
    vi.stubGlobal('window', {
      Capacitor: {
        isNativePlatform: () => {
          throw new Error('pont cassé')
        },
      },
    })
    expect(estAppliIos()).toBe(false)
  })
})

describe('retourHaptique', () => {
  it('gradue une impulsion seule selon sa durée', () => {
    expect(retourHaptique(6)).toEqual({ genre: 'impact', style: 'LIGHT' })
    expect(retourHaptique(12)).toEqual({ genre: 'impact', style: 'MEDIUM' })
    expect(retourHaptique(30)).toEqual({ genre: 'impact', style: 'HEAVY' })
    expect(retourHaptique([9])).toEqual({ genre: 'impact', style: 'LIGHT' })
  })

  it('rend l’avertissement pour deux impulsions qui ne montent pas', () => {
    // BUZZ_WRONG (lib/juice) et le rival qui double (lib/sounds).
    expect(retourHaptique([18, 40, 18])).toEqual({ genre: 'notification', type: 'WARNING' })
    expect(retourHaptique([22, 40, 22])).toEqual({ genre: 'notification', type: 'WARNING' })
  })

  it('rend le succès pour un motif qui monte ou à trois impulsions', () => {
    expect(retourHaptique([14, 30, 22])).toEqual({ genre: 'notification', type: 'SUCCESS' })
    expect(retourHaptique([18, 40, 18, 40, 30])).toEqual({ genre: 'notification', type: 'SUCCESS' })
    expect(retourHaptique([8, 40, 8, 40, 8])).toEqual({ genre: 'notification', type: 'SUCCESS' })
  })

  it('ne rend rien pour un motif vide ou nul', () => {
    expect(retourHaptique(0)).toBeNull()
    expect(retourHaptique([])).toBeNull()
    expect(retourHaptique(Number.NaN)).toBeNull()
  })
})

describe('vibrations', () => {
  it('envoie le motif traduit au moteur haptique', async () => {
    const impact = vi.fn().mockResolvedValue(undefined)
    const notification = vi.fn().mockResolvedValue(undefined)
    poserPont({ Haptics: { impact, notification } })

    expect(vibrerMotif(12)).toBe(true)
    expect(vibrerMotif([18, 40, 18])).toBe(true)
    await Promise.resolve()

    expect(impact).toHaveBeenCalledWith({ style: 'MEDIUM' })
    expect(notification).toHaveBeenCalledWith({ type: 'WARNING' })
  })

  it('expose le choc léger, le succès et l’erreur', async () => {
    const impact = vi.fn().mockResolvedValue(undefined)
    const notification = vi.fn().mockResolvedValue(undefined)
    poserPont({ Haptics: { impact, notification } })

    expect(await vibrerLeger()).toBe(true)
    expect(await vibrerSucces()).toBe(true)
    expect(await vibrerErreur()).toBe(true)
    expect(impact).toHaveBeenCalledWith({ style: 'LIGHT' })
    expect(notification).toHaveBeenNthCalledWith(1, { type: 'SUCCESS' })
    expect(notification).toHaveBeenNthCalledWith(2, { type: 'WARNING' })
  })

  it('avale un refus du natif', async () => {
    poserPont({ Haptics: { impact: vi.fn().mockRejectedValue(new Error('non')) } })
    expect(await vibrerLeger()).toBe(false)
    expect(vibrerMotif(12)).toBe(true)
  })
})

describe('partagerNatif', () => {
  it('ouvre la feuille de partage avec les champs de Capacitor', async () => {
    const share = vi.fn().mockResolvedValue({ activityType: 'com.apple.UIKit.activity.Message' })
    poserPont({ Share: { share } })

    expect(partageNatifDisponible()).toBe(true)
    expect(await partagerNatif({ titre: 'Studuel', texte: 'Viens', url: 'https://studuel.app/parrain/abc' })).toBe(
      true,
    )
    expect(share).toHaveBeenCalledWith({ title: 'Studuel', text: 'Viens', url: 'https://studuel.app/parrain/abc' })
  })

  it('répond non quand l’élève referme la feuille', async () => {
    poserPont({ Share: { share: vi.fn().mockRejectedValue(new Error('Share canceled')) } })
    expect(await partagerNatif({ texte: 'Viens' })).toBe(false)
  })

  it('ne sollicite pas la coque sans texte ni lien', async () => {
    const share = vi.fn()
    poserPont({ Share: { share } })
    expect(await partagerNatif({ titre: 'Studuel' })).toBe(false)
    expect(share).not.toHaveBeenCalled()
  })
})

describe('rappel quotidien', () => {
  it('demande la permission, retire l’ancien rappel puis programme le nouveau', async () => {
    const ext = rappels()
    poserPont({ LocalNotifications: ext })

    expect(await programmerRappelQuotidien(18, 30)).toBe('on')
    expect(ext.requestPermissions).toHaveBeenCalledTimes(1)
    expect(ext.cancel).toHaveBeenCalledWith({ notifications: [{ id: ID_RAPPEL_QUOTIDIEN }] })
    expect(ext.schedule).toHaveBeenCalledWith({
      notifications: [
        {
          id: ID_RAPPEL_QUOTIDIEN,
          title: TEXTE_RAPPEL.titre,
          body: TEXTE_RAPPEL.corps,
          schedule: { on: { hour: 18, minute: 30 } },
        },
      ],
    })
    expect(ext.cancel.mock.invocationCallOrder[0]).toBeLessThan(ext.schedule.mock.invocationCallOrder[0])
  })

  it('ne programme rien si l’élève refuse', async () => {
    const ext = rappels({ requestPermissions: vi.fn().mockResolvedValue({ display: 'denied' }) })
    poserPont({ LocalNotifications: ext })

    expect(await programmerRappelQuotidien(18)).toBe('refuse')
    expect(ext.schedule).not.toHaveBeenCalled()
  })

  it('refuse une heure impossible sans ouvrir d’invite', async () => {
    const ext = rappels()
    poserPont({ LocalNotifications: ext })

    expect(await programmerRappelQuotidien(24)).toBe('erreur')
    expect(await programmerRappelQuotidien(18, 60)).toBe('erreur')
    expect(await programmerRappelQuotidien(18.5)).toBe('erreur')
    expect(ext.requestPermissions).not.toHaveBeenCalled()
  })

  it('rend « erreur » quand le natif échoue', async () => {
    poserPont({ LocalNotifications: rappels({ schedule: vi.fn().mockRejectedValue(new Error('non')) }) })
    expect(await programmerRappelQuotidien(18)).toBe('erreur')

    poserPont({
      LocalNotifications: rappels({ requestPermissions: vi.fn().mockRejectedValue(new Error('non')) }),
    })
    expect(await programmerRappelQuotidien(18)).toBe('erreur')
  })

  it('lit l’état sans ouvrir d’invite', async () => {
    const eteint = rappels()
    poserPont({ LocalNotifications: eteint })
    expect(await etatRappels()).toBe('off')
    expect(eteint.requestPermissions).not.toHaveBeenCalled()

    poserPont({
      LocalNotifications: rappels({
        getPending: vi.fn().mockResolvedValue({ notifications: [{ id: 1 }, { id: ID_RAPPEL_QUOTIDIEN }] }),
      }),
    })
    expect(await etatRappels()).toBe('on')

    poserPont({
      LocalNotifications: rappels({ checkPermissions: vi.fn().mockResolvedValue({ display: 'denied' }) }),
    })
    expect(await etatRappels()).toBe('refuse')
  })

  it('retire le rappel', async () => {
    const ext = rappels()
    poserPont({ LocalNotifications: ext })
    expect(await annulerRappels()).toBe(true)
    expect(ext.cancel).toHaveBeenCalledWith({ notifications: [{ id: ID_RAPPEL_QUOTIDIEN }] })

    poserPont({ LocalNotifications: rappels({ cancel: vi.fn().mockRejectedValue(new Error('non')) }) })
    expect(await annulerRappels()).toBe(false)
  })
})
