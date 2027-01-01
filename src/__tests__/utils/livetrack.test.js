import { describe, it, expect } from 'vitest'
import {
  appendTrail,
  buildPerson,
  formatAge,
  formatDistance,
  formatDuration,
  formatPace,
  getMockRunnerCount,
  haversineKm,
  initials,
  isActiveStatus,
  mergeTrailHistory,
  trailFromHistory,
  mockRunnerState,
  normalizeHome,
  normalizePersonConfigs,
  MOCK_HOME,
} from '../../utils/livetrack'

const home = { lat: 53.5511, lon: 9.9937 }
const personConfig = { entityId: 'device_tracker.anna', statusEntityId: 'sensor.anna', name: '', color: '#ff7043' }
const NOW = Date.parse('2027-01-01T16:32:00Z')

// Attribute so, wie sie die HA-Integration am device_tracker liefert
const trackerAttributes = {
  in_zones: 'zone.work',
  latitude: 53.5611,
  longitude: 9.9937,
  session_id_hash: 'abc123',
  activity_type: 'running',
  garmin_user: 'Anna Beispiel',
  status: 'active',
  speed_kmh: 10.5,
  pace_min_km: 5.7,
  distance_km: 2.345,
  duration_hms: '00:14:34',
  has_location: true,
  last_trackpoint_time: '2027-01-01T16:31:30+00:00',
}

describe('haversineKm', () => {
  it('misst Luftlinie in Kilometern', () => {
    // 0,01° Breite ≈ 1,11 km
    expect(haversineKm(home, { lat: 53.5611, lon: 9.9937 })).toBeCloseTo(1.112, 2)
    expect(haversineKm(home, home)).toBe(0)
  })

  it('gibt null bei fehlenden Koordinaten zurück', () => {
    expect(haversineKm(home, null)).toBeNull()
    expect(haversineKm(home, { lat: null, lon: 9 })).toBeNull()
  })
})

describe('Formatierung', () => {
  it('formatDistance', () => {
    expect(formatDistance(0.083)).toBe('80 m')
    expect(formatDistance(0.857)).toBe('860 m')
    expect(formatDistance(2.44)).toBe('2,4 km')
    expect(formatDistance(null)).toBeNull()
    expect(formatDistance(undefined)).toBeNull()
  })

  it('formatPace blendet unplausible Werte aus', () => {
    expect(formatPace(5.7)).toBe('5:42 /km')
    expect(formatPace(4.999)).toBe('5:00 /km')
    expect(formatPace(66.79)).toBeNull() // stehend, wie im echten Test-Track
    expect(formatPace(null)).toBeNull()
    expect(formatPace(0)).toBeNull()
  })

  it('formatDuration', () => {
    expect(formatDuration('00:04:34')).toBe('4:34')
    expect(formatDuration('01:02:03')).toBe('1:02:03')
    expect(formatDuration(null)).toBeNull()
    expect(formatDuration('kaputt')).toBeNull()
  })

  it('formatAge', () => {
    expect(formatAge('2027-01-01T16:31:30Z', NOW)).toBe('gerade eben')
    expect(formatAge('2027-01-01T16:20:00Z', NOW)).toBe('vor 12 Min.')
    expect(formatAge('2027-01-01T13:00:00Z', NOW)).toBe('vor 3 Std.')
    expect(formatAge(null, NOW)).toBeNull()
  })

  it('initials', () => {
    expect(initials('Björn Gaworski-Dammann')).toBe('BG')
    expect(initials('Mama')).toBe('M')
    expect(initials('')).toBe('?')
    expect(initials(null)).toBe('?')
  })
})

describe('isActiveStatus', () => {
  it('zählt laufende und kurz gestörte Sessions als aktiv', () => {
    expect(isActiveStatus('active')).toBe(true)
    expect(isActiveStatus('waiting_for_trackpoint')).toBe(true)
    expect(isActiveStatus('garmin_error')).toBe(true)
  })

  it('beendete oder unbekannte Zustände sind nicht aktiv', () => {
    expect(isActiveStatus('ended')).toBe(false)
    expect(isActiveStatus('stopped')).toBe(false)
    expect(isActiveStatus(undefined)).toBe(false)
  })
})

describe('normalizePersonConfigs', () => {
  it('filtert ungültige Einträge und begrenzt auf zwei Personen', () => {
    const result = normalizePersonConfigs([
      { entity_id: 'device_tracker.a', name: 'A' },
      'kaputt',
      { name: 'ohne entity' },
      { entity_id: 'device_tracker.b', color: '#123456', status_entity_id: 'sensor.b' },
      { entity_id: 'device_tracker.c' },
    ])
    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ entityId: 'device_tracker.a', name: 'A', statusEntityId: '' })
    expect(result[0].color).toBeTruthy()
    expect(result[1]).toMatchObject({ entityId: 'device_tracker.b', color: '#123456', statusEntityId: 'sensor.b' })
  })

  it('verträgt fehlende Konfiguration', () => {
    expect(normalizePersonConfigs(undefined)).toEqual([])
    expect(normalizePersonConfigs('x')).toEqual([])
  })
})

describe('normalizeHome', () => {
  it('liest Koordinaten aus zone.home', () => {
    expect(normalizeHome({ state: '1', attributes: { latitude: 53.5, longitude: 10.1, radius: 100 } }))
      .toEqual({ lat: 53.5, lon: 10.1, radius: 100 })
  })

  it('gibt null ohne Koordinaten zurück', () => {
    expect(normalizeHome(undefined)).toBeNull()
    expect(normalizeHome({ attributes: {} })).toBeNull()
  })
})

describe('buildPerson', () => {
  it('führt Tracker, Status-Sensor und Zuhause zusammen', () => {
    const person = buildPerson({
      personConfig,
      tracker: { state: 'not_home', attributes: trackerAttributes },
      statusSensor: { state: 'active', attributes: { heart_rate_bpm: 152 } },
      home,
      now: NOW,
    })
    expect(person).toMatchObject({
      id: 'device_tracker.anna',
      name: 'Anna Beispiel',
      active: true,
      sessionId: 'abc123',
      activity: 'running',
      position: { lat: 53.5611, lon: 9.9937 },
      atHome: false,
      distanceKm: 2.345,
      heartRate: 152,
      stale: false,
    })
    expect(person.homeDistanceKm).toBeCloseTo(1.112, 2)
  })

  it('kommt mit fehlenden Messwerten klar (kein Puls, kein Tempo)', () => {
    const person = buildPerson({
      personConfig,
      tracker: { state: 'not_home', attributes: { ...trackerAttributes, pace_min_km: null, speed_kmh: null } },
      statusSensor: { state: 'active', attributes: { heart_rate_bpm: null } },
      home,
      now: NOW,
    })
    expect(person.heartRate).toBeNull()
    expect(person.paceMinKm).toBeNull()
    expect(person.speedKmh).toBeNull()
    expect(person.active).toBe(true)
  })

  it('funktioniert ohne Status-Sensor und ohne Zuhause', () => {
    const person = buildPerson({
      personConfig: { ...personConfig, statusEntityId: '' },
      tracker: { state: 'not_home', attributes: trackerAttributes },
      home: null,
      now: NOW,
    })
    expect(person.heartRate).toBeNull()
    expect(person.homeDistanceKm).toBeNull()
  })

  it('ohne Daten: inaktiv, keine Position, konfigurierter Name', () => {
    const person = buildPerson({ personConfig: { ...personConfig, name: 'Anna' }, tracker: undefined, home, now: NOW })
    expect(person).toMatchObject({ name: 'Anna', active: false, position: null, heartRate: null })
  })

  it('has_location=false unterdrückt die Position', () => {
    const person = buildPerson({
      personConfig,
      tracker: { state: 'not_home', attributes: { ...trackerAttributes, has_location: false } },
      home,
      now: NOW,
    })
    expect(person.position).toBeNull()
  })

  it('erkennt Zuhause über in_zones (Text oder Liste) und den Tracker-Zustand', () => {
    const at = (tracker) => buildPerson({ personConfig, tracker, home, now: NOW }).atHome
    expect(at({ state: 'not_home', attributes: { ...trackerAttributes, in_zones: 'zone.home' } })).toBe(true)
    expect(at({ state: 'not_home', attributes: { ...trackerAttributes, in_zones: ['zone.work', 'zone.home'] } })).toBe(true)
    expect(at({ state: 'home', attributes: { ...trackerAttributes, in_zones: null } })).toBe(true)
    expect(at({ state: 'not_home', attributes: trackerAttributes })).toBe(false)
  })

  it('markiert alte Trackpunkte als veraltet', () => {
    const person = buildPerson({
      personConfig,
      tracker: { state: 'not_home', attributes: { ...trackerAttributes, last_trackpoint_time: '2027-01-01T16:20:00Z' } },
      home,
      now: NOW,
    })
    expect(person.stale).toBe(true)
  })
})

describe('appendTrail', () => {
  const person = (lat, sessionId = 's1', active = true) => ({ sessionId, active, position: { lat, lon: 10 } })

  it('hängt neue Positionen an und ignoriert Wiederholungen', () => {
    let trail = appendTrail(undefined, person(1))
    trail = appendTrail(trail, person(1))
    trail = appendTrail(trail, person(2))
    expect(trail.points).toEqual([[1, 10], [2, 10]])
  })

  it('gibt dasselbe Objekt zurück, wenn sich nichts ändert', () => {
    const trail = appendTrail(undefined, person(1))
    expect(appendTrail(trail, person(1))).toBe(trail)
    expect(appendTrail(trail, { sessionId: 's1', active: true, position: null })).toBe(trail)
  })

  it('beginnt bei einer neuen Session von vorn', () => {
    const trail = appendTrail(appendTrail(undefined, person(1)), person(5, 's2'))
    expect(trail).toEqual({ sessionId: 's2', points: [[5, 10]] })
  })

  it('wächst nicht, wenn die Session beendet ist', () => {
    const trail = appendTrail(undefined, person(1))
    expect(appendTrail(trail, person(2, 's1', false))).toBe(trail)
  })
})

describe('Spur aus der HA-Historie', () => {
  const row = (lat, session = 's1', extra = {}) => ({ state: 'not_home', attributes: { latitude: lat, longitude: 10, session_id_hash: session, ...extra } })

  it('nimmt nur Punkte der Session, ohne Wiederholungen und ohne leere Zustände', () => {
    const history = [[
      row(1, 'alt'),
      row(2),
      row(2),
      { state: 'unknown', attributes: { session_id_hash: 's1', latitude: null, longitude: null } },
      row(3, 's1', { has_location: false }),
      row(4),
    ]]
    expect(trailFromHistory(history, 's1')).toEqual([[2, 10], [4, 10]])
  })

  it('verträgt leere oder unerwartete Antworten', () => {
    expect(trailFromHistory([], 's1')).toEqual([])
    expect(trailFromHistory(null, 's1')).toEqual([])
    expect(trailFromHistory({ message: 'error' }, 's1')).toEqual([])
  })

  it('setzt die Historie vor die Live-Punkte und entfernt Dopplungen', () => {
    const live = { sessionId: 's1', points: [[3, 10], [4, 10]] }
    expect(mergeTrailHistory(live, [[1, 10], [2, 10], [3, 10]], 's1'))
      .toEqual({ sessionId: 's1', points: [[1, 10], [2, 10], [3, 10], [4, 10]] })
  })

  it('verwirft Live-Punkte einer anderen Session und lässt die Spur ohne Historie unverändert', () => {
    const other = { sessionId: 'alt', points: [[9, 10]] }
    expect(mergeTrailHistory(other, [[1, 10]], 's1')).toEqual({ sessionId: 's1', points: [[1, 10]] })
    expect(mergeTrailHistory(other, [], 's1')).toBe(other)
  })
})

describe('Mock-Modus', () => {
  it('liest die Läuferzahl aus der URL', () => {
    expect(getMockRunnerCount('')).toBe(0)
    expect(getMockRunnerCount('?livetrackMock=1')).toBe(1)
    expect(getMockRunnerCount('?livetrackMock=2')).toBe(2)
    expect(getMockRunnerCount('?livetrackMock=9')).toBe(2)
    expect(getMockRunnerCount('?livetrackMock')).toBe(1)
  })

  it('startet und endet am Zuhause und bewegt sich dazwischen weg', () => {
    const distanceAt = (seconds) => {
      const { tracker } = mockRunnerState(0, seconds)
      return haversineKm(MOCK_HOME, { lat: tracker.attributes.latitude, lon: tracker.attributes.longitude })
    }
    expect(distanceAt(0)).toBeCloseTo(0, 3)
    expect(distanceAt(150)).toBeGreaterThan(2) // halbe Runde: ein Durchmesser entfernt
    expect(mockRunnerState(0, 100).tracker.attributes.status).toBe('active')
    expect(mockRunnerState(0, 300).tracker.attributes.status).toBe('ended')
  })

  it('zweiter Läufer startet später; Puls gibt es nur bei einem', () => {
    expect(mockRunnerState(1, 5).tracker.attributes.status).toBe('ended')
    expect(mockRunnerState(1, 60).tracker.attributes.status).toBe('active')
    expect(mockRunnerState(0, 60).statusSensor.attributes.heart_rate_bpm).toBeNull()
    expect(mockRunnerState(1, 60).statusSensor.attributes.heart_rate_bpm).toBeGreaterThan(100)
  })
})
