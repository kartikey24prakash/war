import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLatestEvents } from '../hooks/useConflicts'
import { getCountryFlag, formatDate, getDotColor } from '../utils/conflictHelpers'
import '../styles/LatestEvents.css'

const PAGE_SIZE = 8

const LatestEvents = ({ onEventClick }) => {
  const { data: events = [], isLoading } = useLatestEvents()
  const [expanded, setExpanded] = useState(true)
  const [page, setPage] = useState(1)

  const visible = events.slice(0, page * PAGE_SIZE)
  const hasMore = visible.length < events.length

  return (
    <div className="events">
      {/* Header */}
      <button
        className="events__header"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <div className="events__header-left">
          <span className="events__header-icon">📰</span>
          <span className="events__header-title">LATEST CONFLICTS</span>
          {events.length > 0 && (
            <span className="events__header-badge">{events.length}</span>
          )}
        </div>
        <span className="events__header-toggle">{expanded ? '▼' : '▲'}</span>
      </button>

      {/* Expandable list */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="events__body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {isLoading ? (
              <div className="events__loading">LOADING...</div>
            ) : (
              <>
                <div className="events__list">
                  {visible.map((event) => (
                    <button
                      key={event.id}
                      className="events__row"
                      onClick={() => onEventClick(event)}
                    >
                      <span
                        className="events__dot"
                        style={{
                          background: getDotColor(event.severity),
                          boxShadow: `0 0 5px ${getDotColor(event.severity)}`,
                        }}
                      />
                      <span className="events__date">{formatDate(event.event_date)}</span>
                      <span className="events__country">
                        {getCountryFlag(event.country)} {event.country}
                      </span>
                      <span className="events__fatalities">💀{event.fatalities}</span>
                    </button>
                  ))}
                </div>

                {hasMore && (
                  <button
                    className="events__load-more"
                    onClick={() => setPage((p) => p + 1)}
                  >
                    [ MORE ]
                  </button>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LatestEvents