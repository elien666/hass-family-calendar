// Timing constants (milliseconds)

// WebSocket heartbeat
export const WS_HEARTBEAT_INTERVAL = 30000
export const WS_HEARTBEAT_TIMEOUT = 10000

// WebSocket reconnection
export const WS_PERIODIC_RETRY_INTERVAL = 60000
export const WS_RECONNECT_DEBOUNCE = 1000

// Config
export const CONFIG_FETCH_TIMEOUT = 5000
export const CONFIG_RELOAD_DEBOUNCE = 2000

// Feature-specific
export const DOORBELL_OVERLAY_TIMEOUT = 45000
export const DOORBELL_MANUAL_CLOSE_COOLDOWN = 30000
// WebRTC-Kamerastreams (Türklingel-Overlay)
export const WEBRTC_SIGNALING_TIMEOUT = 8000  // Backend-Relay antwortet nicht
export const WEBRTC_CONNECT_TIMEOUT = 8000    // bis 'connected', sonst nächster Transport / MJPEG
export const WEBRTC_ICE_GATHER_TIMEOUT = 1500 // Obergrenze fürs Sammeln lokaler ICE-Kandidaten (nur wenn HA sie vorab braucht)
export const WEBRTC_HOST_CANDIDATE_GRACE = 150 // nach dem ersten Host-Kandidaten: kurz die restlichen einsammeln, dann Offer senden
export const WEBRTC_DECODE_TIMEOUT = 5000     // verbunden, aber kein Frame dekodiert → nächster Transport
export const WEBRTC_STATS_INTERVAL = 200      // Abfrageintervall für getStats() bis zum ersten Frame (blendet den Snapshot aus)
export const CAMERA_RETRY_INTERVAL = 30000    // fehlgeschlagene Kachel (WebRTC und MJPEG) erneut versuchen
export const PRECLIMATE_ANIMATION_DURATION = 10000
export const PRECLIMATE_COMMAND_TIMEOUT = 15000
export const GARAGE_FEEDBACK_TIMEOUT = 3000

// Kalender: Auto-Scroll zur aktuellen Uhrzeit
export const CALENDAR_AUTOSCROLL_RESUME = 120000 // 2 Minuten ohne Berührung
export const CALENDAR_NOW_TICK = 30000 // Jetzt-Linie nachführen

// Garmin LiveTrack (Kartenansicht)
export const LIVETRACK_STALE_AFTER = 5 * 60000      // letzter Trackpunkt älter → Marker ausgegraut
export const LIVETRACK_CLOSE_DELAY = 120000         // automatisch geöffnetes Pop-up schließt so lange nach dem Ende
export const LIVETRACK_NOW_TICK = 30000             // "vor x Min." nachführen
export const LIVETRACK_TRAIL_MAX_POINTS = 2000      // Obergrenze der gezeichneten Spur je Person
export const LIVETRACK_AUTOFIT_PAUSE = 30000        // nach manuellem Verschieben so lange nicht neu zentrieren
export const LIVETRACK_MOCK_TICK = 2000             // Mock-Modus: Abstand der simulierten Trackpunkte
export const LIVETRACK_HISTORY_LOOKBACK = 24 * 3600000 // so weit zurück wird die Spur aus der HA-Historie geholt (eine Session läuft höchstens 24 h)

// Fahrtansicht fürs Auto
export const CAR_TRIPS_LOOKBACK = 7 * 24 * 3600000  // so weit zurück werden Fahrten aus der HA-Historie geholt
export const CAR_TRIPS_MERGE_PAUSE = 5 * 60000      // kürzere Stopps zerteilen eine Fahrt nicht
export const CAR_TRIPS_GAP = 5 * 60000              // ohne Zündungssensor: so lange ohne Positionswechsel = Fahrtende
export const CAR_TRIPS_END_TOLERANCE = 2 * 60000    // letzte Position/Kilometer dürfen so lange nach "Zündung aus" eintreffen
export const CAR_TRIPS_MIN_DISTANCE_KM = 0.1        // darunter gilt "Zündung an" nicht als Fahrt
export const CAR_TRIPS_START_GRACE = 3 * 60000      // so lange darf eine laufende Fahrt ohne Bewegung in der Liste stehen
