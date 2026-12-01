import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import EcranSaison from './EcranSaison'
import { CanalStoreProvider } from '@/components/canal/CanalStore'
import type { EtatSaison } from '@/lib/profondeur/saison'

// LE CARNET DE SAISON DANS LA VERSION D'UN STORE (27/11/2026, règles 3.1.1 et
// 3.1.3 de l'App Store). Un compte sans Studuel+ ne doit y lire ni le nom de
// l'offre, ni un cadenas, ni un lien vers elle : seule la voie libre reste.
// Un abonné (payé sur le web) garde ses deux voies ; le site ne change pas.

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode
    href: string
  } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }),
}))
vi.mock('next/image', () => ({
  default: ({ alt }: { alt: string }) => <span role="img" aria-label={alt} />,
}))
vi.mock('@/components/reviser/EnTetePage', () => ({
  default: ({ titre }: { titre: string }) => <h1>{titre}</h1>,
}))
vi.mock('@/app/atelier/actions', () => ({
  reclamerButinRaid: vi.fn(),
  reclamerPalierSaison: vi.fn(),
  reclamerQueteHebdo: vi.fn(),
}))

const saison = (abonne: boolean): EtatSaison => ({ saison: '2026-11', points: 0, abonne, reclames: [] })

const carnet = (store: boolean, abonne: boolean) =>
  render(
    <CanalStoreProvider store={store}>
      <EcranSaison onglet="carnet" jour="2026-11-27" quetes={null} saison={saison(abonne)} raid={null} amis={[]} />
    </CanalStoreProvider>,
  )

const voiePlus = () => screen.queryAllByText(/Studuel\+/).length + screen.queryAllByLabelText(/Studuel\+/).length

describe('EcranSaison — le carnet et la voie Studuel+', () => {
  it('sur le site, un compte gratuit voit la voie Studuel+ et son lien', () => {
    carnet(false, false)
    expect(screen.getByText('Voie libre')).toBeTruthy()
    expect(voiePlus()).toBeGreaterThan(0)
    expect(document.querySelector('a[href="/plus"]')).not.toBeNull()
  })

  it('dans la version d’un store, un compte gratuit ne voit que la voie libre', () => {
    carnet(true, false)
    expect(screen.getByText('Voie libre')).toBeTruthy()
    expect(voiePlus()).toBe(0)
    expect(document.querySelector('a[href="/plus"]')).toBeNull()
  })

  it('dans la version d’un store, un abonné garde ses deux voies, sans lien vers l’offre', () => {
    carnet(true, true)
    expect(voiePlus()).toBeGreaterThan(0)
    expect(document.querySelector('a[href="/plus"]')).toBeNull()
  })
})
