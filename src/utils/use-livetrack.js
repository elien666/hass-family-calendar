import React from 'react'
import axios from 'axios'
import { buildHaUrl } from './config'
import logger from './logger'
import { useConfig } from './ConfigProvider'
import useMultiEntitySubscription from './use-multi-entity-subscription'
import { LIVETRACK_HISTORY_LOOKBACK, LIVETRACK_MOCK_TICK, LIVETRACK_NOW_TICK } from './constants'
import {
  appendTrail,
  buildPerson,
  getMockAutoOpen,
  getMockRunnerCount,
  mockRunnerState,
  normalizeHome,
  mergeTrailHistory,
  normalizePersonConfigs,
  trailFromHistory,
  MOCK_HOME,
  MOCK_CYCLE_SECONDS,
  MOCK_PERSON_CONFIGS,
} from './livetrack'

/**
 * Liefert alles, was die LiveTrack-Ansicht braucht: das Zuhause, bis zu zwei Personen mit
 * Position und Messwerten, ihre gelaufenen Spuren und ob gerade jemand unterwegs ist.
 *
 * Mit ?livetrackMock=1|2 in der URL kommen die Daten aus einer Simulation statt aus
 * Home Assistant – die Ansicht funktioniert dann auch ohne Konfiguration und ohne Backend.
 */
const useLivetrack = () => {
  const config = useConfig()
  const mockCount = React.useMemo(() => getMockRunnerCount(), [])
  const isMock = mockCount > 0

  const enabled = isMock || !!config.ENABLE_LIVETRACK
  const mockAutoOpen = React.useMemo(() => (isMock ? getMockAutoOpen() : null), [isMock])
  const configAutoOpen = config.LIVETRACK_AUTO_OPEN !== false && config.LIVETRACK_AUTO_OPEN !== 'false'
  const autoOpen = mockAutoOpen !== null ? mockAutoOpen : configAutoOpen
  const homeZoneId = config.LIVETRACK_HOME_ZONE || 'zone.home'

  const personsConfigKey = JSON.stringify(config.LIVETRACK_PERSONS || [])
  const personConfigs = React.useMemo(
    () => normalizePersonConfigs(isMock ? MOCK_PERSON_CONFIGS.slice(0, mockCount) : JSON.parse(personsConfigKey)),
    [isMock, mockCount, personsConfigKey]
  )

  const entityIds = React.useMemo(() => {
    if (isMock) return []
    const ids = [homeZoneId]
    personConfigs.forEach(person => {
      ids.push(person.entityId)
      if (person.statusEntityId) ids.push(person.statusEntityId)
    })
    return ids
  }, [isMock, homeZoneId, personConfigs])

  // { [entityId]: { state, attributes } }
  const [entities, setEntities] = React.useState({})

  const onStateUpdate = React.useCallback((entityId, state, attributes) => {
    setEntities(previous => ({ ...previous, [entityId]: { state, attributes: attributes || {} } }))
  }, [])

  const { error } = useMultiEntitySubscription({
    entityIds,
    enabled: enabled && !isMock,
    onStateUpdate,
    logPrefix: 'livetrack',
  })

  // Mock: simulierte Trackpunkte im selben Format wie die echten Entitäten einspeisen.
  React.useEffect(() => {
    if (!isMock) return
    const startedAt = Date.now()
    const tick = () => {
      const elapsed = (Date.now() - startedAt) / 1000
      const next = { [homeZoneId]: { state: 'zoning', attributes: { latitude: MOCK_HOME.lat, longitude: MOCK_HOME.lon, radius: MOCK_HOME.radius } } }
      personConfigs.forEach((person, index) => {
        const cycle = Math.floor(elapsed / MOCK_CYCLE_SECONDS)
        const { tracker, statusSensor } = mockRunnerState(index, elapsed % MOCK_CYCLE_SECONDS, MOCK_HOME, cycle)
        next[person.entityId] = tracker
        if (person.statusEntityId) next[person.statusEntityId] = statusSensor
      })
      setEntities(next)
    }
    tick()
    const intervalId = window.setInterval(tick, LIVETRACK_MOCK_TICK)
    return () => window.clearInterval(intervalId)
  }, [isMock, homeZoneId, personConfigs])

  // "vor x Min." und die Veraltet-Markierung laufen auch ohne neue Daten weiter.
  const [now, setNow] = React.useState(() => Date.now())
  React.useEffect(() => {
    if (!enabled) return
    const intervalId = window.setInterval(() => setNow(Date.now()), LIVETRACK_NOW_TICK)
    return () => window.clearInterval(intervalId)
  }, [enabled])

  const home = React.useMemo(() => normalizeHome(entities[homeZoneId]), [entities, homeZoneId])

  const persons = React.useMemo(() => personConfigs.map(personConfig => buildPerson({
    personConfig,
    tracker: entities[personConfig.entityId],
    statusSensor: personConfig.statusEntityId ? entities[personConfig.statusEntityId] : undefined,
    home,
    homeZoneId,
    now,
  })), [personConfigs, entities, home, homeZoneId, now])

  // Gelaufene Spur je Person – wächst mit jedem neuen Punkt, solange die App offen ist.
  const [trails, setTrails] = React.useState({})
  React.useEffect(() => {
    setTrails(previous => {
      let changed = false
      const next = { ...previous }
      persons.forEach(person => {
        const trail = appendTrail(previous[person.id], person)
        if (trail !== previous[person.id]) {
          next[person.id] = trail
          changed = true
        }
      })
      return changed ? next : previous
    })
  }, [persons])

  const activePersons = persons.filter(person => person.active)

  // Bisherige Spur einer laufenden Session einmalig aus der HA-Historie nachladen – sonst
  // begänne sie nach jedem Neuladen (der Kiosk lädt alle drei Stunden neu) von vorn.
  const historyLoadedRef = React.useRef(new Set())
  const activeSessionsKey = activePersons
    .filter(person => person.sessionId)
    .map(person => `${person.id}|${person.sessionId}`)
    .join(',')

  React.useEffect(() => {
    if (isMock || !activeSessionsKey) return
    const abortController = new AbortController()

    activeSessionsKey.split(',').forEach(async (key) => {
      if (historyLoadedRef.current.has(key)) return
      historyLoadedRef.current.add(key)
      const [entityId, sessionId] = key.split('|')
      const start = new Date(Date.now() - LIVETRACK_HISTORY_LOOKBACK).toISOString()
      try {
        const response = await axios(buildHaUrl(`/api/history/period/${start}`, config), {
          params: { filter_entity_id: entityId, end_time: new Date().toISOString() },
          signal: abortController.signal,
        })
        const historyPoints = trailFromHistory(response.data, sessionId)
        logger.debug(`livetrack: ${historyPoints.length} Punkte aus der Historie für ${entityId}`)
        setTrails(previous => {
          const merged = mergeTrailHistory(previous[entityId], historyPoints, sessionId)
          return merged === previous[entityId] ? previous : { ...previous, [entityId]: merged }
        })
      } catch (err) {
        if (abortController.signal.aborted) {
          // Abgebrochen (z. B. Dev-Doppelmount): beim nächsten Durchlauf erneut versuchen
          historyLoadedRef.current.delete(key)
          return
        }
        // Ohne Historie läuft die Ansicht weiter, die Spur beginnt dann eben erst jetzt.
        logger.warn(`livetrack: Historie für ${entityId} nicht ladbar`, err?.message)
      }
    })

    return () => abortController.abort()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMock, activeSessionsKey])

  return {
    enabled,
    isMock,
    autoOpen,
    home,
    persons,
    trails,
    activePersons,
    anyActive: activePersons.length > 0,
    error,
  }
}

export default useLivetrack
