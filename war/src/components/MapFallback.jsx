import { useEffect, useRef } from 'react'
import { getDotColor } from '../utils/conflictHelpers'
import '../styles/MapFallback.css'

const MapFallback = ({ conflicts, onCountryClick }) => {
  const mapRef = useRef(null)
  const instanceRef = useRef(null)

  useEffect(() => {
    if (instanceRef.current || !conflicts?.length) return

    const initMap = async () => {
      const L = (await import('leaflet')).default

      const map = L.map(mapRef.current, {
        center: [20, 10],
        zoom: 2,
        zoomControl: true,
        attributionControl: false,
      })

      // Dark tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '©OpenStreetMap ©CartoDB',
        subdomains: 'abcd',
        maxZoom: 10,
      }).addTo(map)

      // Add conflict markers
      conflicts.forEach((c) => {
        if (!c.latitude || !c.longitude) return

        const color = getDotColor(c.severity)

        const marker = L.circleMarker([c.latitude, c.longitude], {
          radius: 6 + c.severity * 0.8,
          fillColor: color,
          color: color,
          weight: 1,
          opacity: 0.9,
          fillOpacity: 0.7,
        }).addTo(map)

        marker.bindTooltip(
          `<div class="map-tooltip">
            <strong>${c.country}</strong>
            <span>${c.conflict_name}</span>
            <span>💀 ${c.fatalities?.toLocaleString()}+</span>
          </div>`,
          { className: 'map-tooltip-wrap', direction: 'top' }
        )

        marker.on('click', () => onCountryClick(c))
      })

      instanceRef.current = map
    }

    initMap()

    return () => {
      if (instanceRef.current) {
        instanceRef.current.remove()
        instanceRef.current = null
      }
    }
  }, [conflicts])

  return (
    <div className="map-fallback" id="globe-section">
      <div className="map-fallback__notice">
        ⚠ 3D GLOBE UNAVAILABLE — DISPLAYING FLAT MAP
      </div>
      <div ref={mapRef} className="map-fallback__map" />
      <p className="globe__hint">CLICK A MARKER TO VIEW CONFLICT DETAILS</p>
    </div>
  )
}

export default MapFallback
