import { describe, it, expect } from 'vitest'
import {
  appendRow,
  buildTrips,
  counterDistanceKm,
  formatTripDay,
  formatTripDistance,
  formatTripDuration,
  formatTripTime,
  getCarTripsMock,
  historyRows,
  ignitionOn,
  mockCarHistory,
  numbersFromRows,
  positionsFromRows,
  MOCK_CAR_ENTITIES,
} from '../../utils/car-trips'

const T0 = Date.parse('2026-12-30T12:00:00Z')
const min = (minutes) => T0 + minutes * 60000
const iso = (time) => new Date(time).toISOString()
const pos = (minutes, lat, lon) => ({ entity_id: 'device_tracker.car', state: 'not_home', attributes: { latitude: lat, longitude: lon }, last_updated: iso(min(minutes)) })
const ign = (minutes, state) => ({ entity_id: 'sensor.ignition', state, last_updated: iso(min(minutes)) })
const dist = (minutes, state) => ({ entity_id: 'sensor.distance', state, last_updated: iso(min(minutes)) })

describe('ignitionOn', () => {
  it('wertet 0/off als aus, alles andere als an', () => {
    expect(ignitionOn('0')).toBe(false)
    expect(ignitionOn('off')).toBe(false)
    expect(ignitionOn('4')).toBe(true)
    expect(ignitionOn('2')).toBe(true)
    expect(ignitionOn('on')).toBe(true)
  })

  it('macht bei unavailable/unknown keine Aussage', () => {
    expect(ignitionOn('unavailable')).toBe(null)
    expect(ignitionOn('unknown')).toBe(null)
    expect(ignitionOn(undefined)).toBe(null)
  })
})

describe('historyRows / positionsFromRows / numbersFromRows', () => {
  it('findet die Zeilen einer Entität', () => {
    const history = [[ign(0, '0')], [pos(0, 53.5, 10)]]
    expect(historyRows(history, 'device_tracker.car')).toHaveLength(1)
    expect(historyRows(history, 'sensor.fehlt')).toEqual([])
    expect(historyRows(null, 'x')).toEqual([])
  })

  it('lässt wiederholte Positionen und Zeilen ohne Koordinaten weg', () => {
    const rows = [pos(0, 53.5, 10), pos(1, 53.5, 10), { state: 'unavailable', attributes: {}, last_updated: iso(min(2)) }, pos(3, 53.51, 10)]
    expect(positionsFromRows(rows)).toHaveLength(2)
  })

  it('überspringt nicht-numerische Sensorwerte', () => {
    expect(numbersFromRows([dist(0, '1.5'), dist(1, 'unavailable'), dist(2, '2.0')]).map(entry => entry.value)).toEqual([1.5, 2])
  })
})

describe('counterDistanceKm', () => {
  const values = numbersFromRows([dist(-10, '4.9'), dist(2, '5.3'), dist(4, '6.6'), dist(6, '8.0')])

  it('bildet die Differenz zum letzten Wert vor dem Start', () => {
    expect(counterDistanceKm(values, min(0), min(10))).toBe(3.1)
  })

  it('kommt mit einem Sprung auf 0 zurecht (Tageskilometer)', () => {
    const reset = numbersFromRows([dist(-10, '11.2'), dist(1, '0.0'), dist(3, '0.4'), dist(5, '1.7')])
    expect(counterDistanceKm(reset, min(0), min(10))).toBe(1.7)
  })

  it('liefert null ohne Werte im Zeitraum', () => {
    expect(counterDistanceKm(values, min(20), min(30))).toBe(null)
    expect(counterDistanceKm([], min(0), min(10))).toBe(null)
  })
})

describe('buildTrips mit Zündungssensor', () => {
  const trackerRows = [
    pos(-60, 53.55, 9.99),          // geparkt
    pos(2, 53.555, 9.995), pos(4, 53.56, 10.0), pos(6, 53.565, 10.005),
    pos(13, 53.57, 10.01), pos(15, 53.575, 10.015),
    pos(62, 53.57, 10.01), pos(64, 53.56, 10.0),
  ]
  const ignitionRows = [
    ign(-120, '0'),
    ign(0, '2'), ign(0.2, '4'), ign(7, '0'),   // Fahrt A
    ign(10, '4'), ign(16, '0'),                // 3 Min. Pause → gehört zu A
    ign(30, '2'), ign(31, '0'),                // nur Zündung an, keine Bewegung
    ign(60, '4'), ign(61, 'unavailable'), ign(65, '0'), // Fahrt B, unavailable unterbricht nicht
  ]
  const distanceRows = [dist(-60, '10.0'), dist(2, '10.6'), dist(6, '12.1'), dist(15, '14.2'), dist(64, '16.0')]
  const trips = buildTrips({ trackerRows, ignitionRows, distanceRows, now: min(120) })

  it('legt kurze Pausen zusammen und verwirft Zündung ohne Fahrt', () => {
    expect(trips).toHaveLength(2)
    expect(trips.map(trip => trip.ongoing)).toEqual([false, false])
  })

  it('liefert die neueste Fahrt zuerst', () => {
    expect(trips[0].start).toBe(min(60))
    expect(trips[1].start).toBe(min(0))
    expect(trips[1].end).toBe(min(16))
    expect(trips[1].durationSeconds).toBe(16 * 60)
  })

  it('beginnt die Spur am letzten Standort vor dem Losfahren', () => {
    expect(trips[1].points[0]).toEqual([53.55, 9.99])
    expect(trips[1].points).toHaveLength(6)
    expect(trips[0].points[0]).toEqual([53.575, 10.015])
  })

  it('nimmt die Strecke aus dem Kilometerzähler', () => {
    expect(trips[1].distanceKm).toBe(4.2)
    expect(trips[1].distanceExact).toBe(true)
    expect(trips[0].distanceKm).toBe(1.8)
  })

  it('schätzt die Strecke ohne Kilometerzähler aus der Linie', () => {
    const estimated = buildTrips({ trackerRows, ignitionRows, now: min(120) })
    expect(estimated[1].distanceExact).toBe(false)
    expect(estimated[1].distanceKm).toBeGreaterThan(2)
  })

  it('hält eine Fahrt offen, solange die Zündung an ist', () => {
    const open = buildTrips({
      trackerRows: [pos(-60, 53.55, 9.99), pos(2, 53.555, 9.995)],
      ignitionRows: [ign(-120, '0'), ign(0, '4')],
      now: min(5),
    })
    expect(open).toHaveLength(1)
    expect(open[0].ongoing).toBe(true)
    expect(open[0].end).toBe(null)
    expect(open[0].durationSeconds).toBe(300)
  })

  it('zeigt eine gerade gestartete Fahrt auch ohne Positionswechsel', () => {
    const open = buildTrips({ trackerRows: [pos(-60, 53.55, 9.99)], ignitionRows: [ign(0, '4')], now: min(1) })
    expect(open).toHaveLength(1)
    expect(open[0].points).toEqual([[53.55, 9.99]])
  })

  it('zeigt Zündung an ohne Bewegung nach ein paar Minuten nicht mehr als Fahrt', () => {
    // z. B. Vorklimatisieren oder Radio hören im Stand
    const parked = buildTrips({ trackerRows: [pos(-60, 53.55, 9.99)], ignitionRows: [ign(0, '2')], now: min(10) })
    expect(parked).toEqual([])
  })
})

describe('buildTrips ohne Zündungssensor', () => {
  const trackerRows = [
    pos(-60, 53.55, 9.99),
    pos(2, 53.555, 9.995), pos(4, 53.56, 10.0), pos(6, 53.565, 10.005),
    pos(40, 53.56, 10.0), pos(42, 53.55, 9.99),
  ]

  it('trennt Fahrten an längeren Pausen', () => {
    const trips = buildTrips({ trackerRows, now: min(120) })
    expect(trips).toHaveLength(2)
    expect(trips[1].points[0]).toEqual([53.55, 9.99])
    expect(trips[1].points).toHaveLength(4)
    expect(trips[0].points[0]).toEqual([53.565, 10.005])
  })

  it('hält die letzte Fahrt offen, wenn sich das Auto gerade noch bewegt', () => {
    expect(buildTrips({ trackerRows, now: min(43) })[0].ongoing).toBe(true)
    expect(buildTrips({ trackerRows, now: min(60) })[0].ongoing).toBe(false)
  })

  it('liefert ohne Daten eine leere Liste', () => {
    expect(buildTrips({ trackerRows: [] })).toEqual([])
    expect(buildTrips({})).toEqual([])
  })
})

describe('appendRow', () => {
  it('hängt einen Live-Zustand im Historienformat an', () => {
    const rows = appendRow([ign(0, '0')], 'sensor.ignition', '4', null, min(5))
    expect(rows).toHaveLength(2)
    expect(rows[1]).toEqual({ entity_id: 'sensor.ignition', state: '4', attributes: {}, last_updated: iso(min(5)) })
  })
})

describe('Formatierung', () => {
  const now = new Date(2026, 11, 31, 15, 0).getTime()

  it('formatiert den Tag', () => {
    expect(formatTripDay(new Date(2026, 11, 31, 9, 0).getTime(), now)).toBe('Heute')
    expect(formatTripDay(new Date(2026, 11, 30, 23, 0).getTime(), now)).toBe('Gestern')
    expect(formatTripDay(new Date(2026, 11, 27, 18, 0).getTime(), now)).toBe('So 27.12.')
  })

  it('formatiert Uhrzeit, Dauer und Strecke', () => {
    const start = new Date(2026, 11, 30, 14, 12).getTime()
    const end = new Date(2026, 11, 30, 14, 26).getTime()
    expect(formatTripTime({ start, end, ongoing: false })).toBe('14:12 – 14:26')
    expect(formatTripTime({ start, end: null, ongoing: true })).toBe('seit 14:12')
    expect(formatTripDuration(14 * 60)).toBe('14 Min.')
    expect(formatTripDuration(65 * 60)).toBe('1 Std. 05 Min.')
    expect(formatTripDuration(10)).toBe('1 Min.')
    expect(formatTripDistance({ distanceKm: 5.3, distanceExact: true })).toBe('5,3 km')
    expect(formatTripDistance({ distanceKm: 13.8, distanceExact: false })).toBe('ca. 13,8 km')
  })
})

describe('Mock-Modus', () => {
  it('liest den URL-Parameter', () => {
    expect(getCarTripsMock('')).toBe(0)
    expect(getCarTripsMock('?carTripsMock=1')).toBe(1)
    expect(getCarTripsMock('?carTripsMock=2')).toBe(2)
  })

  it('erzeugt Fahrten, die die Erkennung wiederfindet', () => {
    const home = { lat: 53.5511, lon: 9.9937 }
    const now = T0
    const finished = buildTrips({ ...mockCarHistory(home, now), now })
    expect(finished).toHaveLength(6)
    expect(finished.every(trip => !trip.ongoing && trip.distanceExact && trip.distanceKm > 1)).toBe(true)

    const withOngoing = buildTrips({ ...mockCarHistory(home, now, true), now })
    expect(withOngoing).toHaveLength(7)
    expect(withOngoing[0].ongoing).toBe(true)
    expect(MOCK_CAR_ENTITIES.tracker).toMatch(/^device_tracker\./)
  })
})
