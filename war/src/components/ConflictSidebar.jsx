import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getCountryFlag, formatNumber, formatDate, getSeverityLevel } from '../utils/conflictHelpers'
import '../styles/ConflictSidebar.css'

const ConflictSidebar = ({ conflict, onClose }) => {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const severity = conflict ? getSeverityLevel(conflict.fatalities) : null

  return (
    <AnimatePresence>
      {conflict && (
        <>
          {/* Backdrop */}
          <motion.div
            className="sidebar__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.aside
            className="sidebar"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="sidebar__header">
              <div className="sidebar__header-left">
                <span className="sidebar__flag">{getCountryFlag(conflict.country)}</span>
                <div>
                  <h2 className="sidebar__country">{conflict.country.toUpperCase()}</h2>
                  <p className="sidebar__conflict-name">{conflict.conflict_name}</p>
                </div>
              </div>
              <button className="sidebar__close" onClick={onClose} aria-label="Close">
                ✕
              </button>
            </div>

            {/* Severity */}
            <div className="sidebar__severity">
              <div className="sidebar__severity-header">
                <span className="sidebar__severity-label">THREAT LEVEL</span>
                <span className={`sidebar__severity-badge sidebar__severity-badge--${severity.class}`}>
                  {severity.label} — {severity.level}/10
                </span>
              </div>
              <div className="sidebar__severity-bar-wrap">
                <div
                  className={`sidebar__severity-bar sidebar__severity-bar--${severity.class}`}
                  style={{ width: `${(severity.level / 10) * 100}%` }}
                />
              </div>
            </div>

            {/* Details */}
            <div className="sidebar__details">
              {[
                { icon: '📍', label: 'Region',        value: conflict.region },
                { icon: '📅', label: 'Active Since',  value: conflict.since },
                { icon: '⚔',  label: 'Conflict Type', value: conflict.event_type },
                { icon: '💥', label: 'Latest Action', value: conflict.sub_event_type },
                { icon: '💀', label: 'Fatalities',    value: formatNumber(conflict.fatalities) + '+' },
                { icon: '📰', label: 'Last Reported', value: formatDate(conflict.last_event_date) },
                { icon: '📌', label: 'Last Location', value: conflict.last_location },
                { icon: '🔵', label: 'Side A',        value: conflict.actor1 },
                { icon: '🔴', label: 'Side B',        value: conflict.actor2 },
                { icon: '📄', label: 'Source',        value: conflict.source },
              ].map((row, i) => (
                <div key={i} className="sidebar__detail-row">
                  <span className="sidebar__detail-icon">{row.icon}</span>
                  <span className="sidebar__detail-label">{row.label}</span>
                  <span className="sidebar__detail-value">{row.value || 'N/A'}</span>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="sidebar__footer">
              <span>DATA SOURCE: ACLED</span>
              <span>acleddata.com</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default ConflictSidebar