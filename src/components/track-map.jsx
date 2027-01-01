import React from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styled from 'styled-components'
import { mdiHome } from '@mdi/js'
import { formatDistance, initials } from '../utils/livetrack'
import { LIVETRACK_AUTOFIT_PAUSE } from '../utils/constants'

// OpenStreetMap-Standardkacheln: die Kinder erkennen darauf Straßen und Parks wieder.
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
const HOME_COLOR = '#2e7d32'

const MapContainer = styled.div`
  width: 100%;
  height: 100%;
  background: #2a2a2a;

  /* Leaflet setzt eigene Schrift; an die App angleichen */
  &.leaflet-container {
    font-family: inherit;
  }

  .lt-home {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;

    .pin {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: ${HOME_COLOR};
      border: solid 5px #ffffff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, .55);
      display: grid;
      place-items: center;
      box-sizing: border-box;
      position: relative;
      z-index: 1;

      svg { width: 38px; height: 38px; fill: #ffffff; }
    }

    /* Langsam pulsierender Ring: "hier ist zu Hause" fällt auch ohne Lesen auf */
    .ring {
      position: absolute;
      top: 0;
      left: 50%;
      width: 64px;
      height: 64px;
      margin-left: -32px;
      border-radius: 50%;
      background: ${HOME_COLOR};
      opacity: .45;
      animation: lt-home-pulse 2.4s ease-out infinite;
    }

    .label {
      margin-top: 4px;
      padding: 2px 10px;
      border-radius: 12px;
      background: ${HOME_COLOR};
      color: #ffffff;
      font-size: 18px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .5);
    }
  }

  @keyframes lt-home-pulse {
    from { transform: scale(1); opacity: .45; }
    to { transform: scale(2.4); opacity: 0; }
  }

  .lt-person {
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;

    .dot {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: solid 4px #ffffff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, .55);
      display: grid;
      place-items: center;
      box-sizing: border-box;
      color: #ffffff;
      font-size: 18px;
      font-weight: 700;

      svg { width: 28px; height: 28px; fill: #ffffff; }
    }

    .label {
      margin-top: 3px;
      padding: 1px 8px;
      border-radius: 10px;
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .5);
    }

    &.dimmed { filter: grayscale(1); opacity: .7; }
  }

  /* Wegpunkt einer Route (Start, Ziel) */
  .lt-waypoint {
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;

    .dot {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: solid 4px #ffffff;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .55);
      box-sizing: border-box;
    }

    .label {
      margin-top: 2px;
      padding: 1px 8px;
      border-radius: 10px;
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .5);
    }
  }

  .lt-distance.leaflet-tooltip {
    background: rgba(28, 28, 28, .9);
    color: #ffffff;
    border: none;
    border-radius: 10px;
    padding: 2px 8px;
    font-size: 15px;
    font-weight: 700;
    box-shadow: 0 1px 6px rgba(0, 0, 0, .5);

    &::before { display: none; }
  }
`

const escapeHtml = (text) => String(text).replace(/[&<>"']/g, char => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
))

// Farbe stammt aus der Add-on-Konfiguration und landet in einem style-Attribut.
const safeColor = (color) => (/^#[0-9a-fA-F]{3,8}$|^[a-zA-Z]+$/.test(color || '') ? color : '#ff7043')

const homeIcon = () => L.divIcon({
  className: '',
  iconSize: [120, 100],
  iconAnchor: [60, 32],
  html: `<div class="lt-home"><div class="ring"></div><div class="pin"><svg viewBox="0 0 24 24"><path d="${mdiHome}"/></svg></div><div class="label">Zuhause</div></div>`,
})

// Nur Pfaddaten aus @mdi/js zulassen – der Wert landet in einem SVG-Attribut.
const safeIconPath = (path) => (typeof path === 'string' && /^[MmLlHhVvCcSsQqTtAaZz0-9\s,.\-]+$/.test(path) ? path : null)

const personIcon = (person, dimmed) => {
  const color = safeColor(person.color)
  const iconPath = safeIconPath(person.iconPath)
  const dot = iconPath
    ? `<svg viewBox="0 0 24 24"><path d="${iconPath}"/></svg>`
    : escapeHtml(initials(person.name))
  return L.divIcon({
    className: '',
    iconSize: [140, 80],
    iconAnchor: [70, 24],
    html: `<div class="lt-person${dimmed ? ' dimmed' : ''}"><div class="dot" style="background:${color}">${dot}</div><div class="label" style="background:${color}">${escapeHtml(person.name)}</div></div>`,
  })
}

const waypointIcon = (waypoint) => {
  const color = safeColor(waypoint.color)
  return L.divIcon({
    className: '',
    iconSize: [120, 50],
    iconAnchor: [60, 9],
    html: `<div class="lt-waypoint"><div class="dot" style="background:${color}"></div><div class="label" style="background:${color}">${escapeHtml(waypoint.label)}</div></div>`,
  })
}

/**
 * Karte mit hervorgehobenem Zuhause, Markern (Personen oder das Auto) und ihren Spuren.
 * Der Ausschnitt folgt automatisch so, dass Zuhause und alle Marker sichtbar bleiben.
 *
 * Genutzt von der LiveTrack-Ansicht und der Fahrtansicht fürs Auto.
 *
 * @param {Object} props
 * @param {Object|null} props.home       { lat, lon, radius }
 * @param {Array} props.persons          Marker: { id, name, color, position, active, stale,
 *   atHome, homeDistanceKm, iconPath?, dimmed?, hideMarker? } – iconPath (aus @mdi/js) ersetzt
 *   die Initialen, dimmed überschreibt das Ausgrauen inaktiver Marker, hideMarker zeichnet nur die Spur.
 * @param {Object} props.trails          { [id]: { points: [[lat, lon]] } }
 * @param {Array} [props.waypoints]      zusätzliche Punkte: { lat, lon, label, color }
 * @param {boolean} [props.fitTrails]    ganze Spur in den Ausschnitt nehmen (statt nur der Marker)
 * @param {string} [props.fitKey]        ändert sich der Wert, wird der Ausschnitt neu gesetzt
 */
const TrackMap = ({ home, persons, trails, waypoints, fitTrails = false, fitKey = '' }) => {
  const containerRef = React.useRef(null)
  const mapRef = React.useRef(null)
  const layerRef = React.useRef(null)
  const userMovedAtRef = React.useRef(0)
  const hasFittedRef = React.useRef(false)

  React.useEffect(() => {
    const container = containerRef.current
    const map = L.map(container, { zoomControl: true, attributionControl: true })
    map.setView([51.2, 10.4], 6)
    // Home Assistant liefert die Seite mit "Referrer-Policy: no-referrer" aus. Ohne Referer
    // sperrt OpenStreetMap die Kacheln (403 "Access blocked"), daher hier ausdrücklich setzen.
    L.tileLayer(TILE_URL, {
      attribution: TILE_ATTRIBUTION,
      maxZoom: 19,
      referrerPolicy: 'strict-origin-when-cross-origin',
    }).addTo(map)
    layerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map
    // Neue Karte, neuer Ausschnitt (im Dev-Modus hängt React die Effekte zweimal ein)
    hasFittedRef.current = false

    // Wer die Karte selbst verschiebt oder zoomt, soll nicht sofort zurückgeholt werden.
    const markUserMove = () => { userMovedAtRef.current = Date.now() }
    map.on('dragstart', markUserMove)
    container.addEventListener('wheel', markUserMove, { passive: true })
    container.addEventListener('touchstart', markUserMove, { passive: true })

    // Das Overlay bekommt seine Größe erst nach dem ersten Layout.
    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => map.invalidateSize())
      : null
    resizeObserver?.observe(container)

    return () => {
      resizeObserver?.disconnect()
      container.removeEventListener('wheel', markUserMove)
      container.removeEventListener('touchstart', markUserMove)
      map.remove()
      mapRef.current = null
      layerRef.current = null
    }
  }, [])

  // Anderer Inhalt (z. B. eine andere Fahrt): Ausschnitt neu bestimmen, auch wenn gerade
  // jemand die Karte verschoben hat. Muss vor dem Zeichnen laufen.
  React.useEffect(() => {
    hasFittedRef.current = false
    userMovedAtRef.current = 0
  }, [fitKey])

  React.useEffect(() => {
    const map = mapRef.current
    const layer = layerRef.current
    if (!map || !layer) return

    layer.clearLayers()
    const boundsPoints = []

    if (home) {
      const homeLatLng = [home.lat, home.lon]
      boundsPoints.push(homeLatLng)
      if (home.radius) {
        L.circle(homeLatLng, { radius: home.radius, color: HOME_COLOR, weight: 2, fillColor: HOME_COLOR, fillOpacity: 0.15, interactive: false }).addTo(layer)
      }
    }

    persons.forEach(person => {
      if (!person.position) return
      const latLng = [person.position.lat, person.position.lon]
      const dimmed = typeof person.dimmed === 'boolean' ? person.dimmed : (!person.active || person.stale)
      const color = safeColor(person.color)
      boundsPoints.push(latLng)

      const trailPoints = trails?.[person.id]?.points || []
      if (trailPoints.length > 1) {
        L.polyline(trailPoints, { color, weight: 5, opacity: dimmed ? 0.45 : 0.85, interactive: false }).addTo(layer)
        if (fitTrails) trailPoints.forEach(point => boundsPoints.push(point))
      }

      // Gestrichelte Luftlinie nach Hause mit Entfernung – nur solange die Person unterwegs ist.
      if (home && person.active && !person.atHome) {
        const line = L.polyline([[home.lat, home.lon], latLng], { color, weight: 3, opacity: 0.9, dashArray: '4 10', interactive: false }).addTo(layer)
        const label = formatDistance(person.homeDistanceKm)
        if (label) {
          line.bindTooltip(label, { permanent: true, direction: 'center', className: 'lt-distance' })
        }
      }

      if (!person.hideMarker) {
        L.marker(latLng, { icon: personIcon(person, dimmed), interactive: false, zIndexOffset: 500 }).addTo(layer)
      }
    })

    ;(waypoints || []).forEach(waypoint => {
      boundsPoints.push([waypoint.lat, waypoint.lon])
      L.marker([waypoint.lat, waypoint.lon], { icon: waypointIcon(waypoint), interactive: false, zIndexOffset: 200 }).addTo(layer)
    })

    if (home) {
      L.marker([home.lat, home.lon], { icon: homeIcon(), interactive: false, zIndexOffset: 1000 }).addTo(layer)
    }

    if (boundsPoints.length === 0) return
    if (Date.now() - userMovedAtRef.current < LIVETRACK_AUTOFIT_PAUSE) return

    // Ohne Animation: auf dem Kiosk-Rechner spart das Rechenzeit, und die Kacheln des
    // neuen Ausschnitts laden sofort statt erst nach dem Ende einer Kamerafahrt.
    if (boundsPoints.length === 1) {
      if (!hasFittedRef.current || !map.getBounds().pad(-0.2).contains(boundsPoints[0])) {
        map.setView(boundsPoints[0], 16, { animate: false })
        hasFittedRef.current = true
      }
      return
    }

    // Nur neu ausrichten, wenn jemand dem Rand nahekommt oder der Ausschnitt deutlich zu
    // weit geworden ist – sonst würde die Karte bei jedem Trackpunkt ruckeln.
    const bounds = L.latLngBounds(boundsPoints)
    const fitOptions = { padding: [90, 90], maxZoom: 16 }
    const targetZoom = map.getBoundsZoom(bounds, false, L.point(180, 180))
    const insideView = map.getBounds().pad(-0.12).contains(bounds)
    const couldZoomIn = Math.min(targetZoom, fitOptions.maxZoom) > map.getZoom()
    if (!hasFittedRef.current || !insideView || couldZoomIn) {
      map.fitBounds(bounds, { ...fitOptions, animate: false })
      hasFittedRef.current = true
    }
  }, [home, persons, trails, waypoints, fitTrails, fitKey])

  return <MapContainer ref={containerRef} data-testid="livetrack-map" />
}

export default TrackMap
