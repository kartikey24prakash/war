import { useEffect, useRef, useState } from 'react'
import { getDotColor, getSeverityLevel } from '../utils/conflictHelpers'
import MapFallback from './MapFallback'
import '../styles/Globe.css'

// Detect WebGL support
const isWebGLSupported = () => {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

const Globe = ({ conflicts, onCountryClick }) => {
  const globeRef = useRef(null)
  const globeInstanceRef = useRef(null)
  const [webglSupported] = useState(isWebGLSupported)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!webglSupported || !conflicts?.length) return

    let globeInstance = null

    const initGlobe = async () => {
      try {
        const GlobeGL = (await import('globe.gl')).default

        const wrapper = globeRef.current
        const width = wrapper.clientWidth
        const height = wrapper.clientHeight

        globeInstance = GlobeGL()(wrapper)
          .width(width)
          .height(height)
          .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-night.jpg')
          .backgroundColor('rgba(0,0,0,0)')
          .showAtmosphere(true)
          .atmosphereColor('rgba(204,0,0,0.15)')
          .atmosphereAltitude(0.12)

        // Build point data
        const points = conflicts.map((c) => ({
          lat: c.latitude,
          lng: c.longitude,
          size: Math.min(0.3 + (c.severity / 10) * 0.5, 0.9),
          color: getDotColor(c.severity),
          conflict: c,
        }))

        // Ring data for pulsing effect
        const rings = conflicts.map((c) => ({
          lat: c.latitude,
          lng: c.longitude,
          maxR: c.severity * 0.8,
          propagationSpeed: 2,
          repeatPeriod: 1000,
          color: getDotColor(c.severity),
          conflict: c,
        }))

        globeInstance
          .pointsData(points)
          .pointLat('lat')
          .pointLng('lng')
          .pointAltitude(0.005)
          .pointRadius('size')
          .pointColor('color')
          .pointResolution(16)
          .pointLabel((d) =>
            `<div class="globe__tooltip">
              <strong>${d.conflict.country}</strong>
              <span>${d.conflict.conflict_name}</span>
              <span>💀 ${d.conflict.fatalities?.toLocaleString()}+</span>
            </div>`
          )
          .onPointClick((point) => {
            if (point?.conflict) onCountryClick(point.conflict)
          })
          .ringsData(rings)
          .ringLat('lat')
          .ringLng('lng')
          .ringMaxRadius('maxR')
          .ringPropagationSpeed('propagationSpeed')
          .ringRepeatPeriod('repeatPeriod')
          .ringColor((d) => (t) => {
            const color = d.color
            const hex = color.replace('#', '')
            const r = parseInt(hex.substring(0, 2), 16)
            const g = parseInt(hex.substring(2, 4), 16)
            const b = parseInt(hex.substring(4, 6), 16)
            return `rgba(${r},${g},${b},${1 - t})`
          })

        // Auto-rotate
        globeInstance.controls().autoRotate = true
        globeInstance.controls().autoRotateSpeed = 0.4
        globeInstance.controls().enableZoom = false

        // Stop rotation on hover
        globeRef.current?.addEventListener('mouseenter', () => {
          globeInstance.controls().autoRotate = false
        })
        globeRef.current?.addEventListener('mouseleave', () => {
          globeInstance.controls().autoRotate = true
        })

        globeInstanceRef.current = globeInstance
      } catch (err) {
        console.error('Globe init failed:', err)
        setError(true)
      }
    }

    initGlobe()

    // Handle resize — keep globe centered
    const handleResize = () => {
      if (globeInstanceRef.current && globeRef.current) {
        const w = globeRef.current.clientWidth
        const h = globeRef.current.clientHeight
        globeInstanceRef.current.width(w).height(h)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (globeInstanceRef.current) {
        globeInstanceRef.current._destructor?.()
      }
    }
  }, [conflicts, webglSupported])

  // Focus on a country (called from outside)
  const focusCountry = (lat, lng) => {
    if (globeInstanceRef.current) {
      globeInstanceRef.current.pointOfView({ lat, lng, altitude: 1.5 }, 1000)
    }
  }

  if (!webglSupported || error) {
    return <MapFallback conflicts={conflicts} onCountryClick={onCountryClick} />
  }

  return (
    <div className="globe-wrapper" id="globe-section">
      <div ref={globeRef} className="globe-container" />
      <div className="globe__legend">
        <div className="globe__legend-item">
          <span className="globe__legend-dot" style={{ background: '#ff1a1a', boxShadow: '0 0 6px #ff1a1a' }} />
          <span>CRITICAL (8–10)</span>
        </div>
        <div className="globe__legend-item">
          <span className="globe__legend-dot" style={{ background: '#ff6600', boxShadow: '0 0 6px #ff6600' }} />
          <span>HIGH (5–7)</span>
        </div>
        <div className="globe__legend-item">
          <span className="globe__legend-dot" style={{ background: '#ffcc00', boxShadow: '0 0 6px #ffcc00' }} />
          <span>MEDIUM (2–4)</span>
        </div>
        <div className="globe__legend-item">
          <span className="globe__legend-dot" style={{ background: '#4aaa4a', boxShadow: '0 0 6px #4aaa4a' }} />
          <span>LOW (1)</span>
        </div>
      </div>
      <p className="globe__hint">CLICK A DOT TO VIEW CONFLICT DETAILS</p>
    </div>
  )
}

export default Globe
export { isWebGLSupported }