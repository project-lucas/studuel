import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import BoutonTelecharger from './BoutonTelecharger'

// LE TÉLÉCHARGEMENT D'UN PDF, SUR LE SITE PUIS DANS L'APP IPHONE. Le site
// garde son lien `<a download>` ; l'app iPhone, dont la WebView ne sait pas
// télécharger, ouvre la feuille de partage — ou ne montre rien quand le PDF
// ne se lit pas hors de l'app.

type Fenetre = { Capacitor?: unknown }

function poserCoque(share: ReturnType<typeof vi.fn>) {
  ;(window as unknown as Fenetre).Capacitor = {
    isNativePlatform: () => true,
    getPlatform: () => 'ios',
    Plugins: { Share: { share } },
  }
}

afterEach(() => {
  delete (window as unknown as Fenetre).Capacitor
})

describe('BoutonTelecharger', () => {
  it('sur le site : un lien de téléchargement, avec son nom de fichier', () => {
    render(
      <BoutonTelecharger href="/api/annales/x/sujet?dl=1" nomFichier="sujet.pdf" partageable label="Télécharger le sujet en PDF">
        PDF
      </BoutonTelecharger>,
    )
    const lien = screen.getByRole('link', { name: 'Télécharger le sujet en PDF' })
    expect(lien).toHaveAttribute('href', '/api/annales/x/sujet?dl=1')
    expect(lien).toHaveAttribute('download', 'sujet.pdf')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('sur le site : pas d’attribut download quand aucun nom n’est donné', () => {
    render(<BoutonTelecharger href="/api/fiches/c1?dl=1" label="Télécharger la fiche en PDF" />)
    expect(screen.getByRole('link', { name: 'Télécharger la fiche en PDF' })).not.toHaveAttribute('download')
  })

  it('dans l’app iPhone : la feuille de partage reçoit l’adresse complète du PDF', () => {
    const share = vi.fn().mockResolvedValue({})
    poserCoque(share)
    render(
      <BoutonTelecharger
        href="/api/annales/x/sujet?dl=1"
        nomFichier="sujet.pdf"
        partageable
        titre="Brevet 2024"
        label="Télécharger le sujet en PDF"
        labelPartage="Partager le sujet en PDF"
      />,
    )
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Partager le sujet en PDF' }))
    expect(share).toHaveBeenCalledWith({
      title: 'Brevet 2024',
      url: `${window.location.origin}/api/annales/x/sujet?dl=1`,
    })
  })

  it('dans l’app iPhone : rien à l’écran quand le PDF ne se partage pas', () => {
    poserCoque(vi.fn())
    const { container } = render(<BoutonTelecharger href="/api/fiches/c1?dl=1" label="Télécharger la fiche en PDF" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('dans l’app Android (pont Capacitor absent) : le lien du site', () => {
    ;(window as unknown as Fenetre).Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android' }
    render(<BoutonTelecharger href="/a.pdf" nomFichier label="Télécharger" />)
    expect(screen.getByRole('link', { name: 'Télécharger' })).toHaveAttribute('download')
  })
})
