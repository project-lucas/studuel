import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { NotificationsStep } from './EngageSteps'

// L'ÉCRAN « NOTIFICATIONS » DE L'ACCUEIL. Sur le site : le push web. Dans
// l'app iPhone : le rappel local du soir, demandé à l'appui de l'élève — et
// un refus ne bloque jamais le parcours.

const souscrirePush = vi.hoisted(() => vi.fn())
vi.mock('@/lib/push-client', () => ({ souscrirePush }))
vi.mock('@/components/plus/PaywallConversion', () => ({
  default: () => null,
  CreationPlanLoader: () => null,
  ProjectionProgrammeStep: () => null,
}))
vi.mock('next/image', () => ({ default: () => null }))

type Fenetre = { Capacitor?: unknown }

function poserCoque(display: 'granted' | 'denied') {
  const ext = {
    requestPermissions: vi.fn().mockResolvedValue({ display }),
    cancel: vi.fn().mockResolvedValue(undefined),
    schedule: vi.fn().mockResolvedValue({}),
  }
  ;(window as unknown as Fenetre).Capacitor = {
    isNativePlatform: () => true,
    getPlatform: () => 'ios',
    Plugins: { LocalNotifications: ext },
  }
  return ext
}

afterEach(() => {
  delete (window as unknown as Fenetre).Capacitor
  souscrirePush.mockReset()
})

describe('NotificationsStep', () => {
  it('sur le site : passe par le push web', async () => {
    souscrirePush.mockResolvedValue('on')
    const onDecided = vi.fn()
    render(<NotificationsStep onDecided={onDecided} />)
    expect(screen.getByText(/Un rappel le matin/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Activer les rappels' }))
    await waitFor(() => expect(onDecided).toHaveBeenCalledWith(true))
    expect(souscrirePush).toHaveBeenCalledTimes(1)
  })

  it('dans l’app iPhone : programme le rappel de 18 h 30, sans push web', async () => {
    const ext = poserCoque('granted')
    const onDecided = vi.fn()
    render(<NotificationsStep onDecided={onDecided} />)
    expect(screen.getByText(/chaque soir à 18 h 30/)).toBeInTheDocument()
    // Aucune demande d'autorisation avant l'appui.
    expect(ext.requestPermissions).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Activer les rappels' }))
    await waitFor(() => expect(onDecided).toHaveBeenCalledWith(true))
    expect(souscrirePush).not.toHaveBeenCalled()
    expect(ext.schedule).toHaveBeenCalledWith({
      notifications: [expect.objectContaining({ schedule: { on: { hour: 18, minute: 30 } } })],
    })
  })

  it('dans l’app iPhone : un refus avance quand même', async () => {
    const ext = poserCoque('denied')
    const onDecided = vi.fn()
    render(<NotificationsStep onDecided={onDecided} />)
    fireEvent.click(screen.getByRole('button', { name: 'Activer les rappels' }))
    await waitFor(() => expect(onDecided).toHaveBeenCalledWith(false))
    expect(ext.schedule).not.toHaveBeenCalled()
  })

  it('« Non merci » avance sans rien demander', () => {
    const ext = poserCoque('granted')
    const onDecided = vi.fn()
    render(<NotificationsStep onDecided={onDecided} />)
    fireEvent.click(screen.getByRole('button', { name: 'Non merci' }))
    expect(onDecided).toHaveBeenCalledWith(false)
    expect(ext.requestPermissions).not.toHaveBeenCalled()
  })
})
