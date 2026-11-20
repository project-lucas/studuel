import { afterEach, describe, expect, it, vi } from 'vitest'
import { copierTexte } from './presse-papier'

/** Pose un faux pont Capacitor avec l'extension de partage, comme la coque. */
function poserCoque(share: ReturnType<typeof vi.fn>) {
  vi.stubGlobal('window', {
    Capacitor: { isNativePlatform: () => true, getPlatform: () => 'ios', Plugins: { Share: { share } } },
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('copierTexte', () => {
  it('copie quand le presse-papier accepte, sans ouvrir le partage', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const share = vi.fn().mockResolvedValue({})
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    poserCoque(share)
    expect(await copierTexte('ABC-123')).toBe('copie')
    expect(writeText).toHaveBeenCalledWith('ABC-123')
    expect(share).not.toHaveBeenCalled()
  })

  it('passe par la feuille de partage de l’iPhone quand le presse-papier refuse', async () => {
    const share = vi.fn().mockResolvedValue({})
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('NotAllowedError')) } })
    poserCoque(share)
    expect(await copierTexte('ABC-123')).toBe('partage')
    expect(share).toHaveBeenCalledWith({ text: 'ABC-123' })
  })

  it('passe par le partage quand le presse-papier n’existe pas', async () => {
    const share = vi.fn().mockResolvedValue({})
    vi.stubGlobal('navigator', {})
    poserCoque(share)
    expect(await copierTexte('ABC-123')).toBe('partage')
  })

  it('répond « echec » sans lever, hors de l’app, quand le presse-papier refuse', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('refus')) } })
    expect(await copierTexte('ABC-123')).toBe('echec')
  })

  it('répond « echec » quand l’élève referme la feuille de partage', async () => {
    vi.stubGlobal('navigator', {})
    poserCoque(vi.fn().mockRejectedValue(new Error('Share canceled')))
    expect(await copierTexte('ABC-123')).toBe('echec')
  })

  it('ne copie pas un texte vide, et tient sans navigator', async () => {
    expect(await copierTexte('')).toBe('echec')
    expect(await copierTexte('ABC-123')).toBe('echec')
  })
})
