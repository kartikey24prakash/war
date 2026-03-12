import { useEffect, useState } from 'react'
import '../styles/Loader.css'

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('INITIALIZING SYSTEMS...')

  const statuses = [
    'INITIALIZING SYSTEMS...',
    'CONNECTING TO ACLED DATABASE...',
    'FETCHING CONFLICT DATA...',
    'RENDERING GLOBAL MAP...',
    'CALIBRATING THREAT LEVELS...',
    'SYSTEM READY.',
  ]

  useEffect(() => {
    let step = 0
    const interval = setInterval(() => {
      step++
      setProgress((step / statuses.length) * 100)
      setStatusText(statuses[Math.min(step, statuses.length - 1)])
      if (step >= statuses.length) {
        clearInterval(interval)
        setTimeout(onComplete, 600)
      }
    }, 400)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loader">
      <div className="loader__globe">
        <div className="loader__globe-ring" />
        <div className="loader__globe-ring loader__globe-ring--2" />
        <div className="loader__globe-ring loader__globe-ring--3" />
        <div className="loader__globe-core" />
      </div>

      <div className="loader__title">
        <span className="loader__title-war">WAR</span>
        <span className="loader__title-pulse"> PULSE</span>
      </div>

      <div className="loader__subtitle">GLOBAL CONFLICT INTELLIGENCE SYSTEM</div>

      <div className="loader__bar-wrap">
        <div className="loader__bar" style={{ width: `${progress}%` }} />
      </div>

      <div className="loader__status">{statusText}</div>
    </div>
  )
}

export default Loader
