import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import BoutonsOAuth, { AvecPortesOAuth } from './BoutonsOAuth'

// LES PORTES APPLE / GOOGLE : sur le site quand le fournisseur est activé,
// jamais dans l'app iPhone (Google refuse les WebView, la session ne
// reviendrait pas dans l'app, et la règle 4.8 de l'App Store s'appliquerait).

vi.mock('@/app/auth/actions', () => ({ startOAuth: vi.fn() }))

type Fenetre = { Capacitor?: unknown }

afterEach(() => {
  delete (window as unknown as Fenetre).Capacitor
})

const portes = { apple: true, google: true }

function rendre() {
  return render(
    <>
      <BoutonsOAuth portes={portes} next="/login/suite" retour="/login?error=oauth" />
      <AvecPortesOAuth>
        <p>ou avec un e-mail</p>
      </AvecPortesOAuth>
    </>,
  )
}

describe('BoutonsOAuth', () => {
  it('sur le site : les portes activées et leur séparateur', () => {
    rendre()
    expect(screen.getByRole('button', { name: 'Continuer avec Apple' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continuer avec Google' })).toBeInTheDocument()
    expect(screen.getByText('ou avec un e-mail')).toBeInTheDocument()
  })

  it('dans l’app iPhone : aucune porte, aucun séparateur', () => {
    ;(window as unknown as Fenetre).Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios' }
    const { container } = rendre()
    expect(container).toBeEmptyDOMElement()
  })

  it('dans l’app Android : les portes restent', () => {
    ;(window as unknown as Fenetre).Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android' }
    rendre()
    expect(screen.getByRole('button', { name: 'Continuer avec Google' })).toBeInTheDocument()
  })
})
