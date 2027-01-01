import styled from 'styled-components'

/**
 * Aufteilung der Karten-Pop-ups (LiveTrack, Fahrten): links die Karte, rechts eine Spalte
 * mit Details – im Hochformat wandert die Spalte unter die Karte.
 */
const MapPopupLayout = styled.div`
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

export default MapPopupLayout
