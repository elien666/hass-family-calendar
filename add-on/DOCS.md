# Familienkalender

Ein Vollbild-Dashboard für Home Assistant mit Kalenderansicht, Wettervorhersage, ÖPNV-Abfahrten, Kameraüberwachung und Smart-Home-Steuerung.

## Funktionen

- **Kalender** — Termine aus mehreren Home Assistant Kalendern anzeigen
- **Wettervorhersage** — Aktuelle Bedingungen und stündliche/tägliche Vorhersagen (Pirate Weather API)
- **HVV-Abfahrten** — Echtzeit-Abfahrten des Hamburger Nahverkehrs (Geofox API)
- **Garagentor** — Status und Steuerung des Garagentors
- **Wäsche** — Waschmaschinen- und Trocknerstatus überwachen
- **Türklingel** — Echtzeit-Benachrichtigungen mit Kameraintegration
- **Alltagskalender** — Visuelles Tracking für tägliche Gewohnheiten
- **Elektrofahrzeug** — Ladezustand und Vorklimatisierung steuern
- **Garmin LiveTrack** — Karte mit der Position laufender Personen und der Entfernung von zu Hause

## Installation

1. Repository zur Home Assistant Add-on-Verwaltung hinzufügen
2. "Familienkalender" Add-on installieren
3. Optionen über die Home Assistant Oberfläche konfigurieren (siehe unten)
4. Add-on starten
5. Über das Seitenleisten-Symbol oder die Ingress-URL aufrufen

## Konfiguration

Jede Funktion kann einzeln über Schalter in der Konfigurationsoberfläche aktiviert oder deaktiviert werden.

### Externe API-Integrationen

#### Wettervorhersage

- `weather_api_key` — Pirate Weather API-Schlüssel
- `weather_latitude` — Breitengrad für den Standort
- `weather_longitude` — Längengrad für den Standort

Alle drei Optionen müssen gesetzt sein, damit die Funktion arbeitet.

#### HVV Nahverkehr

- `geofox_user` — Geofox API-Benutzername
- `geofox_secret` — Geofox API-Schlüssel

Beide Optionen müssen gesetzt sein.

### Home Assistant Entitäten

#### Garagentor

- `entity_garage_door` — Entity-ID der Garagentor-Abdeckung (z.B. `cover.garagentor`)

#### Wäsche

- `machines` — Liste der Maschinen mit `name` (Anzeigename) und `entity_id` (Sensor-Entity-ID)

#### Türklingel

- `entity_doorbell` — Entity-ID des Türklingel-Sensors
- `entity_doorbell_button` — Entity-ID des Türöffner-Buttons
- `cameras` — Liste der Kameras mit `entity_id` und optionaler `orientation`
- `stream_mode` — `webrtc` (Standard) oder `mjpeg`. Mit `webrtc` werden die Kameras als echtes Video über die WebRTC-Schnittstelle von Home Assistant (go2rtc) angezeigt; schlägt der Verbindungsaufbau fehl, fällt das Overlay automatisch auf MJPEG zurück. `mjpeg` erzwingt den alten Weg über `/api/camera_proxy_stream` (bei Frigate-Kameras maximal 2 Bilder pro Sekunde).
- Beim Öffnen zeigt jede Kachel sofort das letzte Kamerabild (HA-Snapshot) und blendet auf das Live-Video um, sobald der erste Frame dekodiert ist. Snapshot und MJPEG laufen über das Add-on-Backend, ein Kamera-Token wird nicht mehr benötigt.
- Ist eine Kamera in Home Assistant `unavailable`, wird kein Stream versucht; die Kachel zeigt das letzte Bild ausgegraut mit dem Hinweis "Kamera nicht erreichbar" und startet den Stream von selbst, sobald die Kamera zurück ist. Fehlgeschlagene Streams werden alle 30 Sekunden erneut versucht.
- `webrtc_transport` — `auto` (Standard), `udp` oder `tcp`. Bei `auto` wird zuerst UDP versucht; kommt trotz Verbindung kein Bild an (typisch: Keyframe-Bursts gehen über UDP verloren), wird die Verbindung automatisch über den TCP-Kandidaten von go2rtc neu aufgebaut. `tcp` überspringt den UDP-Versuch und ist die richtige Wahl, wenn das Bild über UDP zuverlässig schwarz bleibt.

#### Alltagskalender

- `entity_everyday_calendar` — Entity-ID des Alltagskalender-Sensors

#### Elektrofahrzeug

- `entity_preclimate_status` — Vorklimatisierung Status
- `entity_preclimate_start` — Vorklimatisierung starten
- `entity_preclimate_stop` — Vorklimatisierung stoppen
- `entity_charging_state` — Ladezustand
- `entity_state_of_charge` — Akkustand

**Fahrtansicht (optional)**

Ist `entity_device_tracker` gesetzt, erscheint neben dem Klima-Button der Button „Fahrten". Er öffnet eine Karte mit den Fahrten der letzten 7 Tage: Spur, Start und Ziel, Zuhause hervorgehoben, daneben eine Liste mit Datum, Uhrzeit, Dauer und Strecke. Vorausgewählt ist die laufende, sonst die letzte Fahrt.

- `entity_device_tracker` — `device_tracker` des Autos (Position)
- `entity_ignition` — optional: Zündungssensor. Eine Fahrt läuft von „Zündung an" bis „Zündung aus"; als „aus" gelten die Zustände `0` und `off`. Stopps unter 5 Minuten zerteilen eine Fahrt nicht. Ohne diesen Sensor endet eine Fahrt nach 5 Minuten ohne Positionswechsel.
- `entity_trip_distance` — optional: Kilometerzähler in km (Tageskilometer oder Kilometerstand). Ohne ihn wird die Strecke aus der Linie auf der Karte geschätzt und mit „ca." gekennzeichnet.

```yaml
ev:
  enabled: true
  entity_device_tracker: device_tracker.mein_auto
  entity_ignition: sensor.mein_auto_ignition_state
  entity_trip_distance: sensor.mein_auto_distance_start
```

Hinweise:

- Die Fahrten stammen aus der Historie von Home Assistant. Es ist nur sichtbar, was der Recorder noch aufbewahrt (Standard: 10 Tage); ein Fahrtenbuch ersetzt die Ansicht nicht.
- Die Spur ist so fein, wie das Auto seine Position meldet. Bei einer Position alle zwei Minuten schneidet die Linie Kurven ab.
- Als Zuhause dient die Zone aus `livetrack.home_zone` (Standard `zone.home`), auch wenn LiveTrack nicht aktiviert ist.
- Zum Ausprobieren ohne Auto die Oberfläche mit `?carTripsMock=1` öffnen (`=2` zeigt zusätzlich eine laufende Fahrt).

#### Garmin LiveTrack

Zeigt auf einer Karte, wo jemand während einer Garmin-LiveTrack-Aktivität gerade ist und wie weit von zu Hause entfernt. Voraussetzung ist die Home-Assistant-Integration [Garmin LiveTrack](https://github.com/tjuuljensen/ha-garmin-livetrack), die pro Person einen `device_tracker` anlegt.

- **enabled**: Schaltet den Button „Live“ im Kopfbereich ein.
- **auto_open**: Karte öffnet sich von selbst, sobald ein LiveTrack startet (Standard: an). Aus = nur über den Button.
- **home_zone**: Zone, die als Zuhause markiert wird (Standard: `zone.home`).
- **persons**: Bis zu zwei Personen. Je Eintrag `entity_id` (der `device_tracker`), optional `name`, `color` (z. B. `#ff7043`) und `status_entity_id` (Status-Sensor der Integration, liefert den Puls).

Die gelaufene Spur wird nach einem Neuladen aus der Home-Assistant-Historie wiederhergestellt. Die Kartenkacheln kommen von OpenStreetMap, das Anzeigegerät braucht dafür Internetzugang.

Die LiveTrack-URL mit Zugriffstoken, die der Status-Sensor als Attribut trägt, wird vom Add-on herausgefiltert und erreicht den Browser nicht. Zum Ausprobieren ohne laufenden LiveTrack die Oberfläche mit `?livetrackMock=2` öffnen.

#### Go2RTC Kamerastreams

- `go2rtc_base_url` — Basis-URL der Go2RTC-Installation. Falls Authentifizierung nötig, den Token in den URL-Pfad einbetten (z.B. `https://domain.com/streams/token`).

### Home Assistant Verbindung

**HASS_HOST und HASS_ACCESS_TOKEN sind NICHT erforderlich** wenn das Add-on als Home Assistant Add-on läuft. Das Add-on nutzt automatisch relative URLs und Ingress-Authentifizierung.

## Fehlerbehebung

### Funktionen werden nicht angezeigt

- Prüfen, ob der Funktionsschalter in der Konfiguration aktiviert ist
- Sicherstellen, dass alle erforderlichen Optionen der Funktion konfiguriert sind
- Entity-IDs müssen exakt mit den Home Assistant Entitäten übereinstimmen
- Browser-Konsole auf Fehler prüfen
- Add-on nach Konfigurationsänderungen neu starten

### Keine Verbindung zu Home Assistant

- Als Add-on sollten HASS_HOST und HASS_ACCESS_TOKEN **leer/nicht gesetzt** sein
- Das Add-on nutzt automatisch relative URLs und Ingress-Authentifizierung
- Diese Optionen nur setzen wenn eine Verbindung zu einer **anderen** Home Assistant Instanz nötig ist

### Wetter/HVV laden nicht

- Feature-Schalter aktiviert?
- API-Schlüssel korrekt und mit richtigen Berechtigungen?
- Alle erforderlichen Optionen der Funktion konfiguriert?
- Browser-Konsole auf API-Fehler prüfen
