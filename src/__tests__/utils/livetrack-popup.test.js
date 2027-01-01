import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import React from 'react'
import { render, screen, fireEvent, act } from '@testing-library/react'

vi.mock('../../utils/logger', () => ({
  default: { log: vi.fn(), debug: vi.fn(), warn: vi.fn(), error: vi.fn() },
}))
vi.mock('../../utils/mdi-icon', () => ({ default: () => null }))
// Kein JSX: .js-Testdateien werden ohne JSX-Parser übersetzt.
// Die Karte selbst (Leaflet) braucht echtes Layout – hier geht es nur um das Pop-up-Verhalten.
vi.mock('../../components/livetrack-map', () => ({ default: () => React.createElement('div', { 'data-testid': 'map' }) }))

let livetrackState
vi.mock('../../utils/use-livetrack', () => ({ default: () => livetrackState }))

import Livetrack from '../../components/livetrack'
import { LIVETRACK_CLOSE_DELAY } from '../../utils/constants'

const runner = (overrides = {}) => ({
  id: 'device_tracker.anna',
  name: 'Anna',
  color: '#ff7043',
  active: true,
  sessionId: 's1',
  activity: 'running',
  position: { lat: 53.56, lon: 10 },
  atHome: false,
  homeDistanceKm: 1.2,
  distanceKm: 2.3,
  duration: '00:14:00',
  paceMinKm: 5.9,
  heartRate: null,
  lastPointAt: null,
  stale: false,
  ...overrides,
})

const state = (persons, overrides = {}) => {
  const activePersons = persons.filter(person => person.active)
  return {
    enabled: true,
    isMock: false,
    autoOpen: true,
    home: { lat: 53.55, lon: 10 },
    persons,
    trails: {},
    activePersons,
    anyActive: activePersons.length > 0,
    ...overrides,
  }
}

const isOpen = () => screen.queryAllByTestId('livetrack-card').length > 0 || screen.queryByText('Gerade ist niemand unterwegs.') !== null
const button = () => screen.getByRole('button', { name: 'LiveTrack-Karte' })

describe('Livetrack-Pop-up', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    window.scrollTo = vi.fn() // jsdom kennt scrollTo nicht; das Overlay ruft es beim Schließen
  })
  afterEach(() => { vi.useRealTimers() })

  it('rendert nichts, wenn das Feature aus ist', () => {
    livetrackState = state([], { enabled: false })
    const { container } = render(React.createElement(Livetrack))
    expect(container).toBeEmptyDOMElement()
  })

  it('öffnet sich von selbst, sobald eine Session startet', () => {
    livetrackState = state([runner({ active: false })])
    const { rerender } = render(React.createElement(Livetrack))
    expect(isOpen()).toBe(false)

    livetrackState = state([runner()])
    rerender(React.createElement(Livetrack))
    expect(isOpen()).toBe(true)
    expect(screen.getByText('Anna')).toBeInTheDocument()
    expect(screen.getByText('1,2 km')).toBeInTheDocument()
  })

  it('bleibt mit auto_open=false zu, lässt sich aber über den Button öffnen', () => {
    livetrackState = state([runner()], { autoOpen: false })
    render(React.createElement(Livetrack))
    expect(isOpen()).toBe(false)
    expect(button()).toHaveClass('active')

    fireEvent.click(button())
    expect(isOpen()).toBe(true)
  })

  it('bleibt nach manuellem Schließen zu, bis eine neue Session beginnt', () => {
    livetrackState = state([runner()])
    const { rerender } = render(React.createElement(Livetrack))
    expect(isOpen()).toBe(true)

    fireEvent.click(button())
    expect(isOpen()).toBe(false)

    // Neuer Trackpunkt derselben Session: bleibt zu
    livetrackState = state([runner({ distanceKm: 2.4 })])
    rerender(React.createElement(Livetrack))
    expect(isOpen()).toBe(false)

    // Zweite Person startet: geht wieder auf und zeigt beide
    livetrackState = state([runner(), runner({ id: 'device_tracker.ben', name: 'Ben', sessionId: 's2' })])
    rerender(React.createElement(Livetrack))
    expect(isOpen()).toBe(true)
    expect(screen.getAllByTestId('livetrack-card')).toHaveLength(2)
  })

  it('schließt ein automatisch geöffnetes Pop-up nach dem Ende verzögert', () => {
    livetrackState = state([runner()])
    const { rerender } = render(React.createElement(Livetrack))
    expect(isOpen()).toBe(true)

    livetrackState = state([runner({ active: false })])
    rerender(React.createElement(Livetrack))
    expect(isOpen()).toBe(true)

    act(() => { vi.advanceTimersByTime(LIVETRACK_CLOSE_DELAY + 100) })
    expect(isOpen()).toBe(false)
  })

  it('lässt ein von Hand geöffnetes Pop-up offen', () => {
    livetrackState = state([runner({ active: false })])
    render(React.createElement(Livetrack))
    fireEvent.click(button())
    expect(isOpen()).toBe(true)

    act(() => { vi.advanceTimersByTime(LIVETRACK_CLOSE_DELAY * 2) })
    expect(isOpen()).toBe(true)
  })

  it('blendet fehlende Messwerte aus statt "null" zu zeigen', () => {
    livetrackState = state([runner({ heartRate: null, paceMinKm: null })])
    render(React.createElement(Livetrack))
    expect(screen.queryByText('Puls')).toBeNull()
    expect(screen.queryByText('Tempo')).toBeNull()
    expect(screen.getByText('Strecke')).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/null|NaN|undefined/)
  })

  it('zeigt den Puls, wenn er da ist', () => {
    livetrackState = state([runner({ heartRate: 151.6 })])
    render(React.createElement(Livetrack))
    expect(screen.getByText('152 bpm')).toBeInTheDocument()
  })
})
