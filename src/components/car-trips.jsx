import React from 'react'
import styled from 'styled-components'
import clsx from 'clsx'
import { mdiCar, mdiMapMarkerPath } from '@mdi/js'
import Icon from '../utils/mdi-icon'
import Overlay from './overlay'
import ErrorBoundary from './ErrorBoundary'
import MapPopupLayout from './map-popup-layout'
import useCarTrips from '../utils/use-car-trips'
import { haversineKm } from '../utils/livetrack'
import {
  formatTripDay,
  formatTripDistance,
  formatTripDuration,
  formatTripTime,
} from '../utils/car-trips'

// Leaflet wird erst geladen, wenn die Karte zum ersten Mal aufgeht.
const TrackMap = React.lazy(() => import('./track-map'))

const CAR_COLOR = '#29b6f6'
const START_COLOR = '#546e7a'
// Näher als das am Zuhause: der Haus-Marker reicht, ein zweiter Marker würde ihn verdecken.
const HOME_FALLBACK_RADIUS_KM = 0.1

const TripList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3 {
    margin: 0 0 4px 0;
    font-size: 1.4rem;
  }

  @media only screen and (max-width: 900px), (orientation: portrait) {
    flex-direction: row;
    align-items: stretch;

    h3 { display: none; }
    .trip { min-width: 190px; }
  }
`

const TripButton = styled.button`
  text-align: left;
  border: none;
  border-radius: 12px;
  border-left: solid 8px transparent;
  background: #2a2a2a;
  color: #ffffff;
  padding: 10px 14px;
  cursor: pointer;
  font: inherit;
  touch-action: manipulation;

  &.selected { border-left-color: ${CAR_COLOR}; background: #34343c; }
  &:focus-visible { outline: solid 2px #ffffff; outline-offset: 2px; }

  .day {
    font-size: 1.1rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .ongoing {
    font-size: .75rem;
    font-weight: 700;
    padding: 1px 8px;
    border-radius: 10px;
    background: #2e7d32;
  }

  .time, .facts {
    color: #c0bfbf;
    font-size: .95rem;
    margin-top: 2px;
  }
`

const nearHome = (point, home) => {
  if (!home || !point) return false
  const distance = haversineKm(home, { lat: point[0], lon: point[1] })
  return distance !== null && distance <= Math.max(HOME_FALLBACK_RADIUS_KM, (home.radius || 0) / 1000)
}

/** Daten einer Fahrt so aufbereiten, wie die Karte sie erwartet. */
export const tripMapData = (trip, home) => {
  if (!trip || trip.points.length === 0) return { persons: [], trails: {}, waypoints: [] }
  const first = trip.points[0]
  const last = trip.points[trip.points.length - 1]
  const endsAtHome = nearHome(last, home)
  const position = { lat: last[0], lon: last[1] }
  const car = {
    id: 'car',
    name: trip.ongoing ? 'Auto' : 'Ziel',
    color: CAR_COLOR,
    iconPath: mdiCar,
    position,
    active: trip.ongoing,
    stale: false,
    dimmed: false,
    // Endet die Fahrt zu Hause, steht dort schon der Haus-Marker.
    hideMarker: !trip.ongoing && endsAtHome,
    atHome: endsAtHome,
    homeDistanceKm: home ? haversineKm(home, position) : null,
  }
  const waypoints = trip.points.length > 1 && !nearHome(first, home)
    ? [{ lat: first[0], lon: first[1], label: 'Start', color: START_COLOR }]
    : []
  return { persons: [car], trails: { car: { points: trip.points } }, waypoints }
}

/**
 * Karten-Button der Auto-Kachel plus Pop-up mit den Fahrten der letzten Tage.
 * Der Button sieht aus wie der Klima-Button daneben (Klasse .ev-action aus ev.jsx).
 */
const CarTrips = () => {
  const [visible, setVisible] = React.useState(false)
  const [selectedId, setSelectedId] = React.useState(null)
  const { available, isMock, home, trips, loading, error, now } = useCarTrips({ active: visible })

  const open = React.useCallback(() => {
    // Jedes Öffnen beginnt bei der laufenden bzw. letzten Fahrt.
    setSelectedId(null)
    setVisible(true)
  }, [])
  const close = React.useCallback(() => setVisible(false), [])

  const selected = trips.find(trip => trip.id === selectedId) || trips[0] || null
  // Die Fahrtenliste wird regelmäßig neu berechnet. Solange sich an der gewählten Fahrt nichts
  // ändert, bleiben die Kartendaten dieselben – sonst würde die Karte jedes Mal neu zeichnen
  // und einen von Hand gewählten Ausschnitt wieder verwerfen.
  const selectedKey = selected ? `${selected.id}|${selected.points.length}|${selected.ongoing}` : ''
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mapData = React.useMemo(() => tripMapData(selected, home), [selectedKey, home])

  if (!available) {
    return null
  }

  return (
    <>
      <button className="ev-action trips-button" onClick={open} aria-label="Fahrten auf der Karte">
        <Icon path={mdiMapMarkerPath} size={'2rem'} color="#ffffff" />
        <span>Fahrten</span>
      </button>
      <Overlay visible={visible} onClose={close} fullsize={true}>
        <MapPopupLayout>
          <div className="map">
            <ErrorBoundary compact label="Karte">
              <React.Suspense fallback={null}>
                <TrackMap
                  home={home}
                  persons={mapData.persons}
                  trails={mapData.trails}
                  waypoints={mapData.waypoints}
                  fitTrails={true}
                  fitKey={selected ? selected.id : ''}
                />
              </React.Suspense>
            </ErrorBoundary>
            {isMock && <div className="mock-badge">Testdaten</div>}
          </div>
          <div className="panel">
            <TripList data-testid="car-trips-list">
              <h3>Fahrten</h3>
              {error && <div className="hint">Die Fahrten konnten nicht geladen werden.</div>}
              {!error && loading && trips.length === 0 && <div className="hint">Fahrten werden geladen …</div>}
              {!error && !loading && trips.length === 0 && (
                <div className="hint">In den letzten 7 Tagen gab es keine Fahrten.</div>
              )}
              {trips.map(trip => (
                <TripButton
                  key={trip.id}
                  className={clsx('trip', { selected: selected && trip.id === selected.id })}
                  onClick={() => setSelectedId(trip.id)}
                  aria-pressed={!!selected && trip.id === selected.id}
                >
                  <div className="day">
                    {formatTripDay(trip.start, now)}
                    {trip.ongoing && <span className="ongoing">unterwegs</span>}
                  </div>
                  <div className="time">{formatTripTime(trip)}</div>
                  <div className="facts">{formatTripDuration(trip.durationSeconds)} · {formatTripDistance(trip)}</div>
                </TripButton>
              ))}
            </TripList>
          </div>
        </MapPopupLayout>
      </Overlay>
    </>
  )
}

export default CarTrips
