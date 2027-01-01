import React from 'react'
import axios from 'axios'
import { buildHaUrl } from './config'
import logger from './logger'
import { useConfig } from './ConfigProvider'
import useMultiEntitySubscription from './use-multi-entity-subscription'
import { CAR_TRIPS_LOOKBACK, LIVETRACK_NOW_TICK } from './constants'
import { normalizeHome, MOCK_HOME } from './livetrack'
import {
  appendRow,
  buildTrips,
  getCarTripsMock,
  historyRows,
  mockCarHistory,
  MOCK_CAR_ENTITIES,
} from './car-trips'

const EMPTY_ROWS = { trackerRows: [], ignitionRows: [], distanceRows: [] }

/** Ist die Fahrtansicht eingerichtet (oder per ?carTripsMock=1 simuliert)? */
export const useCarTripsAvailable = () => {
  const config = useConfig()
  const isMock = React.useMemo(() => getCarTripsMock() > 0, [])
  return isMock || (!!config.ENABLE_EV && !!config.ENTITY_EV_DEVICE_TRACKER)
}

/**
 * Fahrten des Autos für das Pop-up. Geladen wird erst, wenn es offen ist (`active`):
 * die Historie der letzten Tage einmal per REST, neue Positionen danach live dazu.
 *
 * @param {Object} options
 * @param {boolean} options.active  Pop-up ist sichtbar
 */
const useCarTrips = ({ active }) => {
  const config = useConfig()
  const mockMode = React.useMemo(() => getCarTripsMock(), [])
  const isMock = mockMode > 0

  const trackerId = isMock ? MOCK_CAR_ENTITIES.tracker : (config.ENTITY_EV_DEVICE_TRACKER || '')
  const ignitionId = isMock ? MOCK_CAR_ENTITIES.ignition : (config.ENTITY_EV_IGNITION || '')
  const distanceId = isMock ? MOCK_CAR_ENTITIES.distance : (config.ENTITY_EV_TRIP_DISTANCE || '')
  const homeZoneId = config.LIVETRACK_HOME_ZONE || 'zone.home'
  const available = isMock || (!!config.ENABLE_EV && !!trackerId)

  const [history, setHistory] = React.useState(EMPTY_ROWS)
  const [live, setLive] = React.useState(EMPTY_ROWS)
  const [homeEntity, setHomeEntity] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(false)

  // Dauer einer laufenden Fahrt läuft auch ohne neue Daten weiter.
  const [now, setNow] = React.useState(() => Date.now())
  React.useEffect(() => {
    if (!active) return
    setNow(Date.now())
    const intervalId = window.setInterval(() => setNow(Date.now()), LIVETRACK_NOW_TICK)
    return () => window.clearInterval(intervalId)
  }, [active])

  // Historie bei jedem Öffnen frisch laden; die alte bleibt sichtbar, bis die neue da ist.
  React.useEffect(() => {
    if (!active || !available) return
    if (isMock) {
      setHistory(mockCarHistory(MOCK_HOME, Date.now(), mockMode === 2))
      setHomeEntity({ state: 'zoning', attributes: { latitude: MOCK_HOME.lat, longitude: MOCK_HOME.lon, radius: MOCK_HOME.radius } })
      return
    }

    const abortController = new AbortController()
    const requestedAt = Date.now()
    const start = new Date(requestedAt - CAR_TRIPS_LOOKBACK).toISOString()
    const url = buildHaUrl(`/api/history/period/${start}`, config)
    const endTime = new Date(requestedAt).toISOString()
    const sensorIds = [ignitionId, distanceId].filter(Boolean)

    setLoading(true)
    setError(false)
    Promise.all([
      // Der Tracker braucht seine Attribute (Koordinaten) …
      axios(url, { params: { filter_entity_id: trackerId, end_time: endTime }, signal: abortController.signal }),
      // … die Sensoren nur ihren Zustand: deutlich kleinere Antwort.
      sensorIds.length > 0
        ? axios(url, {
          params: { filter_entity_id: sensorIds.join(','), end_time: endTime, minimal_response: '', no_attributes: '' },
          signal: abortController.signal,
        })
        : Promise.resolve({ data: [] }),
    ]).then(([trackerResponse, sensorResponse]) => {
      setHistory({
        trackerRows: historyRows(trackerResponse.data, trackerId),
        ignitionRows: historyRows(sensorResponse.data, ignitionId),
        distanceRows: historyRows(sensorResponse.data, distanceId),
      })
      // Was live schon vor der Abfrage kam, steckt jetzt in der Historie.
      const isNewer = row => Date.parse(row.last_updated) > requestedAt
      setLive(previous => ({
        trackerRows: previous.trackerRows.filter(isNewer),
        ignitionRows: previous.ignitionRows.filter(isNewer),
        distanceRows: previous.distanceRows.filter(isNewer),
      }))
      setLoading(false)
    }).catch(err => {
      if (abortController.signal.aborted) return
      logger.warn('car-trips: Historie nicht ladbar', err?.message)
      setError(true)
      setLoading(false)
    })

    return () => abortController.abort()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, available, isMock, mockMode, trackerId, ignitionId, distanceId])

  const entityIds = React.useMemo(
    () => (isMock ? [] : [homeZoneId, trackerId, ignitionId, distanceId].filter(Boolean)),
    [isMock, homeZoneId, trackerId, ignitionId, distanceId]
  )

  const onStateUpdate = React.useCallback((entityId, state, attributes) => {
    if (entityId === homeZoneId) {
      setHomeEntity({ state, attributes: attributes || {} })
      return
    }
    const key = entityId === trackerId ? 'trackerRows' : entityId === ignitionId ? 'ignitionRows' : 'distanceRows'
    setLive(previous => ({ ...previous, [key]: appendRow(previous[key], entityId, state, attributes) }))
  }, [homeZoneId, trackerId, ignitionId])

  // Eigene Verbindung und eigener Fehlerzustand: ein Problem hier darf den
  // Klima-Button der Auto-Kachel nicht lahmlegen.
  useMultiEntitySubscription({
    entityIds,
    enabled: active && available && !isMock,
    onStateUpdate,
    logPrefix: 'car-trips',
  })

  const home = React.useMemo(() => normalizeHome(homeEntity), [homeEntity])

  const trips = React.useMemo(() => buildTrips({
    trackerRows: [...history.trackerRows, ...live.trackerRows],
    ignitionRows: [...history.ignitionRows, ...live.ignitionRows],
    distanceRows: [...history.distanceRows, ...live.distanceRows],
    now,
  }), [history, live, now])

  return { available, isMock, home, trips, loading, error, now }
}

export default useCarTrips
