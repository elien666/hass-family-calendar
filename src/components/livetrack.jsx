import React from 'react'
import styled from 'styled-components'
import clsx from 'clsx'
import Overlay from './overlay'
import ErrorBoundary from './ErrorBoundary'
import useLivetrack from '../utils/use-livetrack'
import { LIVETRACK_CLOSE_DELAY } from '../utils/constants'
import {
  activityLabel,
  formatAge,
  formatDistance,
  formatDuration,
  formatPace,
} from '../utils/livetrack'

// Leaflet wird erst geladen, wenn die Karte zum ersten Mal aufgeht.
const LivetrackMap = React.lazy(() => import('./livetrack-map'))

const Button = styled.button`
  position: relative;

  /* && hebt die Spezifität über die Button-Regel des Headers (padding: 6px 12px) */
  &&.active {
    border-color: #66bb6a;
    padding-left: 28px;
  }

  &.active::before {
    content: '';
    position: absolute;
    left: 10px;
    top: 50%;
    width: 10px;
    height: 10px;
    margin-top: -5px;
    border-radius: 50%;
    background: #66bb6a;
    animation: lt-live-blink 1.6s ease-in-out infinite;
  }

  @keyframes lt-live-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: .25; }
  }
`

const Container = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;

  .map {
    flex: 1;
    min-width: 0;
    min-height: 0;
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    /* Leaflet nutzt z-index bis 1000; ohne eigenen Stapelkontext läge die Karte über dem
       Schließen-Button des Overlays (z-index 100). */
    isolation: isolate;
  }

  .panel {
    width: 340px;
    flex-shrink: 0;
    padding: 0 0 0 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
    box-sizing: border-box;
    /* Platz für den Schließen-Button des Overlays oben rechts */
    padding-top: 84px;
  }

  .hint {
    color: #c0bfbf;
    font-size: 1.1rem;
    line-height: 1.4;
  }

  /* Liegt auf der Karte, damit es im Hochformat keinen Platz neben den Karten belegt */
  .mock-badge {
    position: absolute;
    left: 8px;
    bottom: 8px;
    z-index: 1000;
    padding: 2px 8px;
    border-radius: 6px;
    background: #6d4c41;
    color: #ffffff;
    font-size: .8rem;
    pointer-events: none;
  }

  @media only screen and (max-width: 900px), (orientation: portrait) {
    flex-direction: column;

    .panel {
      width: 100%;
      padding: 12px 0 0 0;
      flex-direction: row;
      overflow-x: auto;
    }

    .panel > * { flex: 1; min-width: 240px; }
  }
`

const Card = styled.div`
  border-radius: 12px;
  background: #2a2a2a;
  border-left: solid 8px ${props => props.$color};
  padding: 10px 14px;

  &.dimmed { opacity: .6; }

  .name {
    font-size: 1.4rem;
    font-weight: 700;
  }

  .sub {
    color: #c0bfbf;
    font-size: .95rem;
    margin-top: 2px;
  }

  .home-distance {
    margin: 10px 0 2px 0;
    font-size: 2.4rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .home-distance-label {
    color: #c0bfbf;
    font-size: 1rem;
  }

  .metrics {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 12px;
    margin-top: 12px;
  }

  .metric .value { font-size: 1.25rem; font-weight: 700; }
  .metric .label { color: #c0bfbf; font-size: .8rem; }
`

const PersonCard = ({ person }) => {
  const metrics = [
    { label: 'Strecke', value: formatDistance(person.distanceKm) },
    { label: 'Dauer', value: formatDuration(person.duration) },
    { label: 'Tempo', value: formatPace(person.paceMinKm) },
    { label: 'Puls', value: person.heartRate !== null ? `${Math.round(person.heartRate)} bpm` : null },
  ].filter(metric => metric.value !== null)

  const age = formatAge(person.lastPointAt)
  let subline
  if (!person.active) {
    subline = 'Gerade nicht unterwegs'
  } else if (!person.position) {
    subline = 'Warte auf den ersten Standort …'
  } else {
    subline = [activityLabel(person.activity), age].filter(Boolean).join(' · ')
  }

  const homeDistance = formatDistance(person.homeDistanceKm)

  return (
    <Card $color={person.color} className={clsx({ dimmed: !person.active || person.stale })} data-testid="livetrack-card">
      <div className="name">{person.name}</div>
      <div className="sub">{subline}</div>
      {person.active && person.position && (
        person.atHome ? (
          <div className="home-distance">Zu Hause</div>
        ) : homeDistance && (
          <>
            <div className="home-distance">{homeDistance}</div>
            <div className="home-distance-label">von zu Hause entfernt</div>
          </>
        )
      )}
      {person.active && person.stale && (
        <div className="sub">Standort ist nicht mehr aktuell</div>
      )}
      {person.active && metrics.length > 0 && (
        <div className="metrics">
          {metrics.map(metric => (
            <div className="metric" key={metric.label}>
              <div className="value">{metric.value}</div>
              <div className="label">{metric.label}</div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

/**
 * Button im Header plus Pop-up mit der LiveTrack-Karte – analog zur CCTV-Ansicht.
 *
 * Öffnen: immer über den Button; zusätzlich von selbst, sobald eine neue Session startet
 * (abschaltbar über livetrack.auto_open). Wer das Pop-up während eines Laufs schließt, den
 * lässt es in Ruhe, bis eine weitere Session beginnt.
 */
const Livetrack = () => {
  const { enabled, isMock, autoOpen, home, persons, trails, activePersons, anyActive } = useLivetrack()
  const [visible, setVisible] = React.useState(false)
  // Nur ein von selbst geöffnetes Pop-up schließt sich auch von selbst wieder.
  const openedAutomaticallyRef = React.useRef(false)
  const seenSessionsRef = React.useRef(new Set())

  const activeSessionKey = activePersons.map(person => `${person.id}:${person.sessionId}`).sort().join('|')

  React.useEffect(() => {
    if (!enabled) return
    const keys = activeSessionKey ? activeSessionKey.split('|') : []
    const hasNewSession = keys.some(key => !seenSessionsRef.current.has(key))
    keys.forEach(key => seenSessionsRef.current.add(key))
    if (hasNewSession && autoOpen) {
      setVisible(current => {
        if (!current) openedAutomaticallyRef.current = true
        return true
      })
    }
  }, [enabled, autoOpen, activeSessionKey])

  React.useEffect(() => {
    if (!visible || anyActive || !openedAutomaticallyRef.current) return
    const timeoutId = window.setTimeout(() => {
      openedAutomaticallyRef.current = false
      setVisible(false)
    }, LIVETRACK_CLOSE_DELAY)
    return () => window.clearTimeout(timeoutId)
  }, [visible, anyActive])

  const close = React.useCallback(() => {
    openedAutomaticallyRef.current = false
    setVisible(false)
  }, [])

  const toggle = () => {
    if (visible) {
      close()
    } else {
      openedAutomaticallyRef.current = false
      setVisible(true)
    }
  }

  if (!enabled) {
    return null
  }

  // Ohne laufende Session nur Personen zeigen, von denen es eine letzte Position gibt.
  const mapPersons = anyActive ? activePersons : persons.filter(person => person.position)

  return (
    <>
      <Button className={clsx({ active: anyActive })} onClick={toggle} aria-label="LiveTrack-Karte">
        Live
      </Button>
      <Overlay visible={visible} onClose={close} fullsize={true}>
        <Container>
          <div className="map">
            <ErrorBoundary compact label="Karte">
              <React.Suspense fallback={null}>
                <LivetrackMap home={home} persons={mapPersons} trails={trails} />
              </React.Suspense>
            </ErrorBoundary>
            {isMock && <div className="mock-badge">Testdaten</div>}
          </div>
          <div className="panel">
            {!anyActive && (
              <div className="hint">Gerade ist niemand unterwegs.</div>
            )}
            {!home && (
              <div className="hint">Der Standort von Zuhause ist noch nicht bekannt.</div>
            )}
            {(anyActive ? activePersons : persons).map(person => (
              <PersonCard person={person} key={person.id} />
            ))}
          </div>
        </Container>
      </Overlay>
    </>
  )
}

export default Livetrack
