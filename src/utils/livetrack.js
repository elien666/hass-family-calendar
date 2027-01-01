// Reine Logik für die Garmin-LiveTrack-Ansicht (ohne React, ohne Karte) – damit testbar.
//
// Datenquelle ist die HA-Integration "ha-garmin-livetrack": pro Person ein device_tracker,
// dessen Attribute Position, Status und Messwerte tragen. Der Puls steht nur am
// Status-Sensor (optional konfigurierbar).

import { LIVETRACK_STALE_AFTER, LIVETRACK_TRAIL_MAX_POINTS } from './constants'

// Farben für Person 1 und 2, falls in der Konfiguration keine gesetzt ist.
export const LIVETRACK_COLORS = ['#ff7043', '#29b6f6']

// Status-Werte der Integration, bei denen eine Session läuft. "garmin_error" zählt dazu:
// Garmin ist dann kurz nicht erreichbar, die Person läuft aber weiter – das Pop-up soll
// deswegen nicht zugehen.
const ACTIVE_STATUSES = new Set([
  'discovered',
  'fetching',
  'waiting_for_trackpoint',
  'active',
  'ending',
  'garmin_error',
])

export const isActiveStatus = (status) => ACTIVE_STATUSES.has(status)

const toNumber = (value) => {
  if (value === null || value === undefined || value === '') return null
  const number = Number(value)
  return Number.isFinite(number) ? number : null
}

const toRadians = (degrees) => (degrees * Math.PI) / 180

/** Luftlinie zwischen zwei Koordinaten in Kilometern (Haversine). */
export const haversineKm = (a, b) => {
  if (!a || !b) return null
  const lat1 = toNumber(a.lat), lon1 = toNumber(a.lon)
  const lat2 = toNumber(b.lat), lon2 = toNumber(b.lon)
  if (lat1 === null || lon1 === null || lat2 === null || lon2 === null) return null
  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)
  const h = Math.sin(dLat / 2) ** 2
    + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)))
}

/** "850 m" unter einem Kilometer, sonst "2,4 km". null → null. */
export const formatDistance = (km) => {
  const value = toNumber(km)
  if (value === null) return null
  if (value < 1) return `${Math.round(value * 1000 / 10) * 10} m`
  return `${value.toFixed(1).replace('.', ',')} km`
}

/** Pace in min/km als "5:42 /km". Unplausible Werte (Stehen, GPS-Sprung) → null. */
export const formatPace = (minPerKm) => {
  const value = toNumber(minPerKm)
  if (value === null || value <= 0 || value > 30) return null
  let minutes = Math.floor(value)
  let seconds = Math.round((value - minutes) * 60)
  if (seconds === 60) { minutes += 1; seconds = 0 }
  return `${minutes}:${String(seconds).padStart(2, '0')} /km`
}

/** "00:04:34" → "4:34", "01:02:03" → "1:02:03". */
export const formatDuration = (hms) => {
  if (typeof hms !== 'string') return null
  const parts = hms.split(':').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null
  const [h, m, s] = parts
  const ss = String(s).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`
}

/** Alter des letzten Trackpunkts als kurzer Text ("gerade eben", "vor 3 Min."). */
export const formatAge = (timestamp, now = Date.now()) => {
  const time = timestamp ? Date.parse(timestamp) : NaN
  if (Number.isNaN(time)) return null
  const minutes = Math.floor(Math.max(0, now - time) / 60000)
  if (minutes < 1) return 'gerade eben'
  if (minutes < 60) return `vor ${minutes} Min.`
  const hours = Math.floor(minutes / 60)
  return `vor ${hours} Std.`
}

export const isStale = (timestamp, now = Date.now()) => {
  const time = timestamp ? Date.parse(timestamp) : NaN
  if (Number.isNaN(time)) return false
  return now - time > LIVETRACK_STALE_AFTER
}

const ACTIVITY_LABELS = {
  running: 'Laufen',
  walking: 'Gehen',
  cycling: 'Radfahren',
  hiking: 'Wandern',
  swimming: 'Schwimmen',
  strength: 'Krafttraining',
  kayak: 'Kajak',
  rowing: 'Rudern',
}

export const activityLabel = (activity) => ACTIVITY_LABELS[activity] || 'Unterwegs'

/** Initialen für den Kartenmarker: "Björn Gaworski-Dammann" → "BG". */
export const initials = (name) => {
  if (typeof name !== 'string') return '?'
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  return words.slice(0, 2).map(word => word[0].toUpperCase()).join('')
}

/** Nur gültige Einträge, höchstens zwei Personen (mehr unterstützt die Ansicht nicht). */
export const normalizePersonConfigs = (persons) => {
  if (!Array.isArray(persons)) return []
  return persons
    .filter(person => person && typeof person.entity_id === 'string' && person.entity_id)
    .slice(0, 2)
    .map((person, index) => ({
      entityId: person.entity_id,
      statusEntityId: typeof person.status_entity_id === 'string' ? person.status_entity_id : '',
      name: typeof person.name === 'string' ? person.name : '',
      color: typeof person.color === 'string' && person.color ? person.color : LIVETRACK_COLORS[index],
    }))
}

/** Koordinaten der Heimzone aus dem HA-Zustand von zone.home. */
export const normalizeHome = (zoneState) => {
  const attributes = zoneState?.attributes || {}
  const lat = toNumber(attributes.latitude)
  const lon = toNumber(attributes.longitude)
  if (lat === null || lon === null) return null
  return { lat, lon, radius: toNumber(attributes.radius) }
}

const inHomeZone = (inZones, homeZoneId) => {
  if (Array.isArray(inZones)) return inZones.includes(homeZoneId)
  if (typeof inZones === 'string') return inZones.split(',').map(zone => zone.trim()).includes(homeZoneId)
  return false
}

/**
 * Führt Konfiguration, Tracker-Zustand und (optional) Status-Sensor zu einer Person zusammen.
 * Jeder Messwert darf fehlen: Garmin liefert z. B. ohne Uhr am Handgelenk keinen Puls.
 */
export const buildPerson = ({ personConfig, tracker, statusSensor, home, homeZoneId = 'zone.home', now = Date.now() }) => {
  const attributes = tracker?.attributes || {}
  const statusAttributes = statusSensor?.attributes || {}

  const hasLocation = attributes.has_location !== false
  const lat = hasLocation ? toNumber(attributes.latitude) : null
  const lon = hasLocation ? toNumber(attributes.longitude) : null
  const position = lat !== null && lon !== null ? { lat, lon } : null

  const lastPointAt = attributes.last_trackpoint_time || statusAttributes.last_trackpoint_time || null
  const active = isActiveStatus(attributes.status)

  return {
    id: personConfig.entityId,
    name: personConfig.name || attributes.garmin_user || attributes.friendly_name || 'Unbekannt',
    color: personConfig.color,
    status: attributes.status || null,
    active,
    sessionId: attributes.session_id_hash || null,
    activity: attributes.activity_type || attributes.activity || null,
    position,
    atHome: tracker?.state === 'home' || inHomeZone(attributes.in_zones, homeZoneId),
    homeDistanceKm: position && home ? haversineKm(home, position) : null,
    distanceKm: toNumber(attributes.distance_km),
    duration: attributes.duration_hms || statusAttributes.duration_hms || null,
    speedKmh: toNumber(attributes.speed_kmh),
    paceMinKm: toNumber(attributes.pace_min_km ?? statusAttributes.pace_min_km),
    heartRate: toNumber(statusAttributes.heart_rate_bpm ?? attributes.heart_rate_bpm),
    lastPointAt,
    stale: active && isStale(lastPointAt, now),
  }
}

/**
 * Hängt die aktuelle Position an die gelaufene Spur an. Die Integration liefert nur den
 * jeweils letzten Punkt, die Spur entsteht also erst im Browser und beginnt beim Öffnen
 * der App. Eine neue Session (anderer Hash) setzt sie zurück.
 */
export const appendTrail = (trail, person) => {
  const previous = trail && trail.sessionId === person.sessionId ? trail : { sessionId: person.sessionId, points: [] }
  if (!person.position || !person.active) return previous
  const last = previous.points[previous.points.length - 1]
  if (last && last[0] === person.position.lat && last[1] === person.position.lon) return previous
  const points = [...previous.points, [person.position.lat, person.position.lon]]
  return {
    sessionId: person.sessionId,
    points: points.length > LIVETRACK_TRAIL_MAX_POINTS ? points.slice(-LIVETRACK_TRAIL_MAX_POINTS) : points,
  }
}

/**
 * Macht aus einer Antwort von /api/history/period die Spur einer Session.
 * Home Assistant zeichnet jeden gemeldeten Standort des Trackers auf; damit lässt sich die
 * Spur nach einem Neuladen wiederherstellen, statt erst ab dem Öffnen der App zu beginnen.
 */
export const trailFromHistory = (history, sessionId) => {
  const rows = Array.isArray(history) && Array.isArray(history[0]) ? history[0] : []
  const points = []
  rows.forEach(row => {
    const attributes = row?.attributes || {}
    if (attributes.session_id_hash !== sessionId || attributes.has_location === false) return
    const lat = toNumber(attributes.latitude)
    const lon = toNumber(attributes.longitude)
    if (lat === null || lon === null) return
    const last = points[points.length - 1]
    if (last && last[0] === lat && last[1] === lon) return
    points.push([lat, lon])
  })
  return points
}

/**
 * Setzt die nachgeladene Historie vor die live gesammelten Punkte. Live-Punkte, die schon
 * in der Historie stehen, fallen weg; was seit der Abfrage neu kam, bleibt am Ende.
 */
export const mergeTrailHistory = (trail, historyPoints, sessionId) => {
  const livePoints = trail && trail.sessionId === sessionId ? trail.points : []
  if (!historyPoints || historyPoints.length === 0) return trail
  const known = new Set(historyPoints.map(point => point.join(',')))
  const points = [...historyPoints, ...livePoints.filter(point => !known.has(point.join(',')))]
  return {
    sessionId,
    points: points.length > LIVETRACK_TRAIL_MAX_POINTS ? points.slice(-LIVETRACK_TRAIL_MAX_POINTS) : points,
  }
}

// ---------------------------------------------------------------------------------------
// Mock-Modus: ?livetrackMock=1 oder ?livetrackMock=2 in der URL simuliert Läufer, ohne dass
// Home Assistant oder ein echter LiveTrack nötig ist.
// ---------------------------------------------------------------------------------------

export const MOCK_HOME = { lat: 53.5511, lon: 9.9937, radius: 100 } // Hamburger Rathaus

/** Anzahl simulierter Läufer aus der URL (0 = kein Mock). */
export const getMockRunnerCount = (search = typeof window !== 'undefined' ? window.location.search : '') => {
  const value = new URLSearchParams(search).get('livetrackMock')
  if (value === null) return 0
  const count = parseInt(value, 10)
  if (Number.isNaN(count)) return 1
  return Math.max(0, Math.min(2, count))
}

/** Mock-Modus: ?livetrackAutoOpen=0 stellt das automatische Öffnen ab (sonst null = Konfiguration gilt). */
export const getMockAutoOpen = (search = typeof window !== 'undefined' ? window.location.search : '') => {
  const value = new URLSearchParams(search).get('livetrackAutoOpen')
  if (value === null) return null
  return !['0', 'false', 'off'].includes(value.toLowerCase())
}

export const MOCK_PERSON_CONFIGS = [
  { entity_id: 'device_tracker.mock_papa', name: 'Papa', status_entity_id: 'sensor.mock_papa_status' },
  { entity_id: 'device_tracker.mock_mama', name: 'Mama', status_entity_id: 'sensor.mock_mama_status' },
]

const MOCK_ROUTES = [
  // Papa: große Runde, startet sofort, ohne Pulsgurt (Puls bleibt null)
  { radiusKm: 1.6, lapSeconds: 300, startAfter: 0, endAfter: 270, direction: 1, phase: 0, heartRate: false },
  // Mama: kleinere Runde in Gegenrichtung, startet 20 s später, mit Puls
  { radiusKm: 0.9, lapSeconds: 170, startAfter: 20, endAfter: 190, direction: -1, phase: Math.PI, heartRate: true },
]

/**
 * Zustand eines simulierten Läufers nach `elapsed` Sekunden – im selben Format, das die
 * HA-Integration liefert, damit der Mock denselben Code-Pfad nimmt wie echte Daten.
 * Die Runde führt in einem Kreis, der am Zuhause beginnt und endet.
 */
const MOCK_TIME_LAPSE = 12 // eine Sekunde im Mock entspricht zwölf Sekunden Laufzeit
export const MOCK_CYCLE_SECONDS = 330 // danach beginnt die Simulation mit einer neuen Session von vorn

export const mockRunnerState = (index, elapsed, home = MOCK_HOME, cycle = 0) => {
  const route = MOCK_ROUTES[index] || MOCK_ROUTES[0]
  const running = elapsed - route.startAfter
  const started = running >= 0
  const ended = elapsed >= route.endAfter
  const t = Math.max(0, Math.min(running, route.endAfter - route.startAfter))

  // Kreis durch das Zuhause: Mittelpunkt liegt einen Radius entfernt.
  const angle = route.direction * (t / route.lapSeconds) * 2 * Math.PI
  const kmPerDegLat = 111.32
  const kmPerDegLon = 111.32 * Math.cos(toRadians(home.lat))
  const centerX = route.radiusKm * Math.cos(route.phase)
  const centerY = route.radiusKm * Math.sin(route.phase)
  const x = centerX - route.radiusKm * Math.cos(route.phase + angle)
  const y = centerY - route.radiusKm * Math.sin(route.phase + angle)

  // Die Runde läuft im Zeitraffer ab, damit man beim Testen nicht eine Stunde wartet.
  // Strecke, Dauer und Tempo werden deshalb in simulierter Zeit gerechnet.
  const simulatedSeconds = t * MOCK_TIME_LAPSE
  const speedKmh = (2 * Math.PI * route.radiusKm) / ((route.lapSeconds * MOCK_TIME_LAPSE) / 3600)
  const distanceKm = (speedKmh * simulatedSeconds) / 3600
  const hms = [Math.floor(simulatedSeconds / 3600), Math.floor((simulatedSeconds % 3600) / 60), Math.floor(simulatedSeconds % 60)]
    .map(part => String(part).padStart(2, '0')).join(':')
  const status = !started ? 'ended' : ended ? 'ended' : 'active'

  const attributes = {
    status,
    has_location: started,
    latitude: started ? home.lat + y / kmPerDegLat : null,
    longitude: started ? home.lon + x / kmPerDegLon : null,
    session_id_hash: `mock-${index}-${cycle}`,
    activity_type: 'running',
    distance_km: started ? Number(distanceKm.toFixed(3)) : null,
    duration_hms: started ? hms : null,
    speed_kmh: started && !ended ? Number(speedKmh.toFixed(1)) : 0,
    pace_min_km: started && !ended ? Number((60 / speedKmh).toFixed(2)) : null,
    last_trackpoint_time: started ? new Date().toISOString() : null,
    in_zones: [],
  }
  const statusAttributes = {
    heart_rate_bpm: route.heartRate && started && !ended ? Math.round(148 + 8 * Math.sin(t / 15)) : null,
  }
  return {
    tracker: { state: 'not_home', attributes },
    statusSensor: { state: status, attributes: statusAttributes },
  }
}
