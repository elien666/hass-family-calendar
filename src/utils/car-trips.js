import { haversineKm } from './livetrack'
import {
  CAR_TRIPS_END_TOLERANCE,
  CAR_TRIPS_GAP,
  CAR_TRIPS_MERGE_PAUSE,
  CAR_TRIPS_MIN_DISTANCE_KM,
  CAR_TRIPS_START_GRACE,
} from './constants'

/**
 * Fahrten des Autos aus der Home-Assistant-Historie ableiten.
 *
 * Eine Fahrt läuft von „Zündung an" bis „Zündung aus"; kurze Stopps werden zusammengelegt.
 * Ohne Zündungssensor gilt eine längere Pause zwischen zwei Positionswechseln als Fahrtende.
 * Alles hier ist reine Logik ohne React, damit es sich gut testen lässt.
 */

const OFF_STATES = new Set(['0', 'off', 'false', 'lock', 'locked'])
const UNKNOWN_STATES = new Set(['unknown', 'unavailable', '', 'none'])

const toNumber = (value) => {
  if (value === null || value === undefined || value === '') return null
  const number = typeof value === 'number' ? value : parseFloat(value)
  return Number.isFinite(number) ? number : null
}

const toTime = (row) => {
  const time = Date.parse(row?.last_updated || row?.last_changed || '')
  return Number.isNaN(time) ? null : time
}

/** true = Zündung an, false = aus, null = keine Aussage (z. B. "unavailable"). */
export const ignitionOn = (state) => {
  const value = String(state ?? '').trim().toLowerCase()
  if (UNKNOWN_STATES.has(value)) return null
  return !OFF_STATES.has(value)
}

/** Zeilen einer Entität aus der Antwort von /api/history/period heraussuchen. */
export const historyRows = (history, entityId) => {
  if (!Array.isArray(history) || !entityId) return []
  const rows = history.find(list => Array.isArray(list) && list[0]?.entity_id === entityId)
  return rows || []
}

/** Positionswechsel des Trackers als [{ time, lat, lon }], zeitlich sortiert, ohne Wiederholungen. */
export const positionsFromRows = (rows) => {
  const positions = []
  ;(rows || []).forEach(row => {
    const time = toTime(row)
    const lat = toNumber(row?.attributes?.latitude)
    const lon = toNumber(row?.attributes?.longitude)
    if (time === null || lat === null || lon === null) return
    const last = positions[positions.length - 1]
    if (last && last.lat === lat && last.lon === lon) return
    positions.push({ time, lat, lon })
  })
  return positions.sort((a, b) => a.time - b.time)
}

/** Zahlenwerte eines Sensors als [{ time, value }], zeitlich sortiert. */
export const numbersFromRows = (rows) => (rows || [])
  .map(row => ({ time: toTime(row), value: toNumber(row?.state) }))
  .filter(entry => entry.time !== null && entry.value !== null)
  .sort((a, b) => a.time - b.time)

/** Zeitabschnitte mit Zündung an: [{ start, end }] – end ist null, solange die Zündung an ist. */
const ignitionIntervals = (rows) => {
  const intervals = []
  let start = null
  ;(rows || [])
    .map(row => ({ time: toTime(row), on: ignitionOn(row?.state) }))
    .filter(entry => entry.time !== null && entry.on !== null)
    .sort((a, b) => a.time - b.time)
    .forEach(entry => {
      if (entry.on && start === null) {
        start = entry.time
      } else if (!entry.on && start !== null) {
        intervals.push({ start, end: entry.time })
        start = null
      }
    })
  if (start !== null) intervals.push({ start, end: null })
  return intervals
}

/** Ersatz ohne Zündungssensor: zusammenhängende Bewegungsphasen des Trackers. */
const movementIntervals = (positions, now) => {
  const intervals = []
  let current = null
  positions.forEach((position, index) => {
    if (index === 0) return // die erste Position ist nur der Standort, keine Bewegung
    if (current && position.time - current.end > CAR_TRIPS_GAP) {
      intervals.push(current)
      current = null
    }
    if (!current) {
      // Knapp vor dem ersten Positionswechsel beginnen: so bleibt der Parkplatz der Startpunkt.
      current = { start: position.time - 1, end: position.time }
    } else {
      current.end = position.time
    }
  })
  if (current) {
    // Bewegt sich das Auto gerade noch, bleibt die Fahrt offen.
    intervals.push(now - current.end <= CAR_TRIPS_GAP ? { ...current, end: null } : current)
  }
  return intervals
}

/** Kurze Stopps (Bäcker, Ampel mit Start-Stopp) zerteilen eine Fahrt nicht. */
const mergeShortPauses = (intervals) => {
  const merged = []
  intervals.forEach(interval => {
    const last = merged[merged.length - 1]
    if (last && last.end !== null && interval.start - last.end < CAR_TRIPS_MERGE_PAUSE) {
      last.end = interval.end
    } else {
      merged.push({ ...interval })
    }
  })
  return merged
}

/**
 * Strecke aus einem Kilometerzähler (Tageskilometer oder Kilometerstand).
 * Tageskilometer springen zwischendurch auf 0 zurück – dann zählt der Teil davor und danach.
 */
export const counterDistanceKm = (values, start, end) => {
  if (!values || values.length === 0) return null
  let previous = null
  values.forEach(entry => { if (entry.time <= start) previous = entry.value })
  const inside = values.filter(entry => entry.time > start && entry.time <= end)
  if (inside.length === 0) return null
  // Ohne Wert vor dem Start fehlt der Anfang: dann lieber nichts behaupten.
  if (previous === null) previous = inside[0].value
  let total = 0
  inside.forEach(entry => {
    total += entry.value >= previous ? entry.value - previous : entry.value
    previous = entry.value
  })
  return Math.round(total * 10) / 10
}

const pathDistanceKm = (points) => {
  let total = 0
  for (let index = 1; index < points.length; index += 1) {
    total += haversineKm({ lat: points[index - 1][0], lon: points[index - 1][1] }, { lat: points[index][0], lon: points[index][1] }) || 0
  }
  return Math.round(total * 10) / 10
}

/**
 * Fahrten bauen.
 *
 * @param {Object} input
 * @param {Array} input.trackerRows  Historie des device_tracker (mit Attributen)
 * @param {Array} [input.ignitionRows] Historie des Zündungssensors
 * @param {Array} [input.distanceRows] Historie des Kilometerzählers
 * @param {number} [input.now]
 * @returns {Array} Fahrten, neueste zuerst: { id, start, end, ongoing, durationSeconds,
 *   points: [[lat, lon]], distanceKm, distanceExact }
 */
export const buildTrips = ({ trackerRows, ignitionRows, distanceRows, now = Date.now() }) => {
  const positions = positionsFromRows(trackerRows)
  const distances = numbersFromRows(distanceRows)
  const hasIgnition = (ignitionRows || []).some(row => ignitionOn(row?.state) !== null)
  const intervals = mergeShortPauses(hasIgnition ? ignitionIntervals(ignitionRows) : movementIntervals(positions, now))

  const trips = []
  intervals.forEach(interval => {
    const ongoing = interval.end === null
    const end = ongoing ? now : interval.end
    const lastPointTime = end + (ongoing ? 0 : CAR_TRIPS_END_TOLERANCE)

    // Der letzte Standort vor dem Losfahren ist der Startpunkt der Fahrt.
    let startPosition = null
    positions.forEach(position => { if (position.time <= interval.start) startPosition = position })
    const moving = positions.filter(position => position.time > interval.start && position.time <= lastPointTime)
    const points = [...(startPosition ? [startPosition] : []), ...moving].map(position => [position.lat, position.lon])

    const counterKm = counterDistanceKm(distances, interval.start, lastPointTime)
    const pathKm = pathDistanceKm(points)
    const distanceKm = counterKm !== null ? counterKm : pathKm

    // Zündung an ohne Bewegung (Radio hören, Vorklimatisieren) ist keine Fahrt. Eine gerade
    // begonnene Fahrt bekommt etwas Zeit, bis die erste Position eintrifft.
    const noMovement = moving.length === 0 || Math.max(distanceKm, pathKm) < CAR_TRIPS_MIN_DISTANCE_KM
    if (noMovement && (!ongoing || end - interval.start > CAR_TRIPS_START_GRACE)) return

    trips.push({
      id: String(interval.start),
      start: interval.start,
      end: ongoing ? null : interval.end,
      ongoing,
      durationSeconds: Math.max(0, Math.round((end - interval.start) / 1000)),
      points,
      distanceKm,
      distanceExact: counterKm !== null,
    })
  })

  return trips.reverse()
}

/** Neuen Live-Zustand im Format der Historie anhängen. */
export const appendRow = (rows, entityId, state, attributes, now = Date.now()) => [
  ...(rows || []),
  { entity_id: entityId, state, attributes: attributes || {}, last_updated: new Date(now).toISOString() },
]

const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
const pad = (value) => String(value).padStart(2, '0')
const clock = (time) => { const date = new Date(time); return `${pad(date.getHours())}:${pad(date.getMinutes())}` }
const dayKey = (time) => { const date = new Date(time); return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}` }

/** "Heute", "Gestern" oder "Mi 30.12." */
export const formatTripDay = (time, now = Date.now()) => {
  if (dayKey(time) === dayKey(now)) return 'Heute'
  if (dayKey(time) === dayKey(now - 24 * 3600000)) return 'Gestern'
  const date = new Date(time)
  return `${WEEKDAYS[date.getDay()]} ${pad(date.getDate())}.${pad(date.getMonth() + 1)}.`
}

/** "14:12 – 14:26" bzw. "seit 14:12" bei laufender Fahrt */
export const formatTripTime = (trip) => (trip.ongoing ? `seit ${clock(trip.start)}` : `${clock(trip.start)} – ${clock(trip.end)}`)

/** "25 Min." / "1 Std. 05 Min." */
export const formatTripDuration = (seconds) => {
  const minutes = Math.max(1, Math.round(seconds / 60))
  if (minutes < 60) return `${minutes} Min.`
  return `${Math.floor(minutes / 60)} Std. ${pad(minutes % 60)} Min.`
}

/** "5,3 km" – mit "ca." davor, wenn die Strecke nur aus der Linie auf der Karte stammt */
export const formatTripDistance = (trip) => {
  const text = `${trip.distanceKm.toFixed(1).replace('.', ',')} km`
  return trip.distanceExact ? text : `ca. ${text}`
}

// ---------------------------------------------------------------------------
// Mock-Modus (?carTripsMock=1): erfundene Fahrten rund ums Hamburger Rathaus
// ---------------------------------------------------------------------------

export const getCarTripsMock = (search = typeof window !== 'undefined' ? window.location.search : '') => {
  const value = new URLSearchParams(search).get('carTripsMock')
  if (value === null) return 0
  // 2 = zusätzlich eine gerade laufende Fahrt
  return value === '2' ? 2 : 1
}

export const MOCK_CAR_ENTITIES = {
  tracker: 'device_tracker.mock_car',
  ignition: 'sensor.mock_car_ignition',
  distance: 'sensor.mock_car_distance',
}

const MOCK_ROUTES = [
  // jeweils Versatz in Grad relativ zu Zuhause
  [[0, 0], [0.004, 0.006], [0.009, 0.013], [0.015, 0.018], [0.021, 0.02], [0.026, 0.027]],
  [[0.026, 0.027], [0.02, 0.031], [0.012, 0.028], [0.006, 0.017], [0.002, 0.007], [0, 0]],
  [[0, 0], [-0.005, -0.008], [-0.011, -0.019], [-0.013, -0.031], [-0.019, -0.04]],
  [[-0.019, -0.04], [-0.012, -0.03], [-0.008, -0.016], [-0.003, -0.006], [0, 0]],
]

/** Erfundene Historie im Format von /api/history/period. */
export const mockCarHistory = (home, now = Date.now(), withOngoing = false) => {
  const trackerRows = []
  const ignitionRows = []
  const distanceRows = []
  const iso = (time) => new Date(time).toISOString()
  let counter = 0

  const addTrip = (route, start, ongoing) => {
    ignitionRows.push({ entity_id: MOCK_CAR_ENTITIES.ignition, state: '4', last_updated: iso(start) })
    route.forEach(([dLat, dLon], index) => {
      const time = start + index * 120000
      trackerRows.push({
        entity_id: MOCK_CAR_ENTITIES.tracker,
        state: dLat === 0 && dLon === 0 ? 'home' : 'not_home',
        attributes: { latitude: home.lat + dLat, longitude: home.lon + dLon },
        last_updated: iso(time),
      })
      if (index > 0) {
        const [pLat, pLon] = route[index - 1]
        counter += (haversineKm({ lat: home.lat + pLat, lon: home.lon + pLon }, { lat: home.lat + dLat, lon: home.lon + dLon }) || 0) * 1.12
      }
      distanceRows.push({ entity_id: MOCK_CAR_ENTITIES.distance, state: counter.toFixed(1), last_updated: iso(time) })
    })
    if (!ongoing) {
      ignitionRows.push({ entity_id: MOCK_CAR_ENTITIES.ignition, state: '0', last_updated: iso(start + (route.length - 1) * 120000 + 20000) })
    }
  }

  trackerRows.push({ entity_id: MOCK_CAR_ENTITIES.tracker, state: 'home', attributes: { latitude: home.lat, longitude: home.lon }, last_updated: iso(now - 80 * 3600000) })
  addTrip(MOCK_ROUTES[0], now - 52 * 3600000)
  addTrip(MOCK_ROUTES[1], now - 50 * 3600000)
  addTrip(MOCK_ROUTES[2], now - 27 * 3600000)
  addTrip(MOCK_ROUTES[3], now - 25 * 3600000)
  addTrip(MOCK_ROUTES[0], now - 5 * 3600000)
  addTrip(MOCK_ROUTES[1], now - 3 * 3600000)
  if (withOngoing) addTrip(MOCK_ROUTES[2].slice(0, 4), now - 7 * 60000, true)

  return { trackerRows, ignitionRows, distanceRows }
}
