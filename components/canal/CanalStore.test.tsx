import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import AnnaleReservee from '@/components/annales/AnnaleReservee'
import { CanalStoreProvider, HorsStore, TexteCanal, VerrouNeutre } from './CanalStore'
import { PHRASE_VERROU_STORE } from '@/lib/canal'

// LA VERSION D'UN STORE NE VEND RIEN ET N'Y INVITE PAS (règles 3.1.1 et 3.1.3
// de l'App Store). Ce qui se joue ici : le même écran, servi au site puis à
// l'app d'un store — le second ne doit porter ni le nom de l'offre, ni un lien
// vers elle, ni un prix.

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
vi.mock('@/components/reviser/EnTetePage', () => ({
  default: ({ titre }: { titre: string }) => <h1>{titre}</h1>,
}))

const annale = (store: boolean) =>
  render(
    <CanalStoreProvider store={store}>
      <AnnaleReservee titre="Brevet 2024" lieu="Métropole" sujetHref="/sujet" annalesHref="/annales" />
    </CanalStoreProvider>,
  )

describe('HorsStore, TexteCanal, VerrouNeutre', () => {
  it('sur le site : l’appel à l’offre et son texte sont rendus', () => {
    render(
      <CanalStoreProvider store={false}>
        <HorsStore sinon={<p>neutre</p>}>
          <a href="/plus">Découvrir Studuel+</a>
        </HorsStore>
        <TexteCanal web="Réservé à Studuel+" />
      </CanalStoreProvider>,
    )
    expect(screen.getByRole('link', { name: 'Découvrir Studuel+' })).toBeInTheDocument()
    expect(screen.getByText('Réservé à Studuel+')).toBeInTheDocument()
    expect(screen.queryByText('neutre')).not.toBeInTheDocument()
  })

  it('dans un store : l’appel disparaît, l’état neutre le remplace', () => {
    render(
      <CanalStoreProvider store>
        <HorsStore sinon={<p>neutre</p>}>
          <a href="/plus">Découvrir Studuel+</a>
        </HorsStore>
        <TexteCanal web="Réservé à Studuel+" />
        <VerrouNeutre>Le cours reste ouvert.</VerrouNeutre>
      </CanalStoreProvider>,
    )
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByText(/Studuel\+/)).not.toBeInTheDocument()
    expect(screen.getByText('neutre')).toBeInTheDocument()
    expect(screen.getAllByText(PHRASE_VERROU_STORE)).toHaveLength(2)
    expect(screen.getByText('Le cours reste ouvert.')).toBeInTheDocument()
  })

  it('sans fournisseur : le site, par défaut', () => {
    render(
      <HorsStore>
        <span>appel</span>
      </HorsStore>,
    )
    expect(screen.getByText('appel')).toBeInTheDocument()
  })
})

describe('un corrigé d’annale fermé', () => {
  it('sur le site : nomme Studuel+ et mène à l’offre', () => {
    annale(false)
    expect(screen.getByRole('link', { name: /Découvrir Studuel\+/ })).toHaveAttribute('href', '/plus')
  })

  it('dans un store : ni Studuel+, ni lien vers l’offre, le sujet reste ouvert', () => {
    const { container } = annale(true)
    expect(container.textContent).not.toMatch(/Studuel\+|€|abonn/i)
    expect(container.querySelector('a[href="/plus"]')).toBeNull()
    expect(container.querySelector('a[href="/tresor"]')).toBeNull()
    expect(screen.getByRole('link', { name: /Le sujet officiel/ })).toHaveAttribute('href', '/sujet')
    expect(screen.getByRole('link', { name: 'Mes annales offertes' })).toHaveAttribute('href', '/annales')
  })
})
