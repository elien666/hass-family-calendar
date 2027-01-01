import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'

// Leaflet braucht einen echten Browser; für die Logik des Pop-ups reicht ein Platzhalter.
const mapProps = vi.fn()
vi.mock('../../components/track-map', () => ({
  default: (props) => {
    mapProps(props)
    return React.createElement('div', { 'data-testid': 'map' })
  },
}))

vi.mock('../../utils/logger', () => ({
  default: { log: vi.fn(), debug: vi.fn(), warn: vi.fn(), error: vi.fn() },
}))
vi.mock('../../utils/mdi-icon', () => ({ default: () => null }))
// Keine echte WebSocket-Verbindung im Test
vi.mock('../../utils/use-multi-entity-subscription', () => ({ default: () => ({ error: false }) }))

let config = {}
vi.mock('../../utils/ConfigProvider', () => ({ useConfig: () => config }))

import CarTrips, { tripMapData } from '../../components/car-trips'

const home = { lat: 53.55, lon: 9.99, radius: 100 }

describe('tripMapData', () => {
  it('liefert ohne Fahrt leere Kartendaten', () => {
    expect(tripMapData(null, home)).toEqual({ persons: [], trails: {}, waypoints: [] })
  })

  it('zeigt bei einer Fahrt von zu Hause weg das Ziel, aber keinen Start-Marker', () => {
    const data = tripMapData({ ongoing: false, points: [[53.55, 9.99], [53.56, 10.0], [53.58, 10.02]] }, home)
    expect(data.waypoints).toEqual([])
    expect(data.persons[0]).toMatchObject({ name: 'Ziel', hideMarker: false, active: false, dimmed: false })
    expect(data.trails.car.points).toHaveLength(3)
  })

  it('zeigt bei einer Fahrt nach Hause den Start, aber kein Auto auf dem Haus', () => {
    const data = tripMapData({ ongoing: false, points: [[53.58, 10.02], [53.56, 10.0], [53.5501, 9.9901]] }, home)
    expect(data.waypoints).toHaveLength(1)
    expect(data.waypoints[0].label).toBe('Start')
    expect(data.persons[0].hideMarker).toBe(true)
  })

  it('zeigt das Auto bei einer laufenden Fahrt immer', () => {
    const data = tripMapData({ ongoing: true, points: [[53.55, 9.99]] }, home)
    expect(data.persons[0]).toMatchObject({ name: 'Auto', active: true, hideMarker: false })
  })
})

describe('CarTrips', () => {
  beforeEach(() => {
    mapProps.mockClear()
    window.scrollTo = vi.fn()
    window.history.replaceState({}, '', '/')
  })

  it('zeigt ohne Tracker keinen Button', () => {
    config = { ENABLE_EV: true }
    const { container } = render(React.createElement(CarTrips))
    expect(container.innerHTML).toBe('')
  })

  it('zeigt mit Tracker den Button', () => {
    config = { ENABLE_EV: true, ENTITY_EV_DEVICE_TRACKER: 'device_tracker.ev' }
    render(React.createElement(CarTrips))
    expect(screen.getByLabelText('Fahrten auf der Karte')).toBeTruthy()
  })

  it('öffnet im Mock-Modus die Liste, wählt die laufende Fahrt vor und wechselt per Klick', async () => {
    window.history.replaceState({}, '', '/?carTripsMock=2')
    config = {}
    render(React.createElement(CarTrips))
    fireEvent.click(screen.getByLabelText('Fahrten auf der Karte'))

    const list = await screen.findByTestId('car-trips-list')
    const trips = list.querySelectorAll('.trip')
    expect(trips).toHaveLength(7)
    expect(trips[0].className).toContain('selected')
    expect(trips[0].textContent).toContain('unterwegs')

    fireEvent.click(trips[2])
    expect(list.querySelectorAll('.trip')[2].className).toContain('selected')
    expect(list.querySelectorAll('.trip.selected')).toHaveLength(1)

    await screen.findByTestId('map')
    const last = mapProps.mock.calls[mapProps.mock.calls.length - 1][0]
    expect(last.fitTrails).toBe(true)
    expect(last.trails.car.points.length).toBeGreaterThan(1)
  })
})
