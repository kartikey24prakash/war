import { useStats } from '../hooks/useConflicts'
import { formatNumber } from '../utils/conflictHelpers'
import '../styles/StatsBar.css'

const StatsBar = () => {
  const { data: stats } = useStats()

  const items = [
    { icon: '⚔', label: 'CONFLICTS', value: stats?.active_conflicts ?? '—', color: 'red' },
    { icon: '🌍', label: 'COUNTRIES', value: stats?.countries_affected ?? '—', color: 'orange' },
    { icon: '💀', label: 'FATALITIES', value: formatNumber(stats?.total_fatalities) ?? '—', color: 'yellow' },
    { icon: '🔴', label: 'CRITICAL', value: stats?.high_severity ?? '—', color: 'red' },
  ]

  return (
    <div className="statsbar">
      {items.map((item, i) => (
        <div key={i} className={`statsbar__item statsbar__item--${item.color}`}>
          <span className="statsbar__icon">{item.icon}</span>
          <div className="statsbar__content">
            <span className="statsbar__value">{item.value}</span>
            <span className="statsbar__label">{item.label}</span>
          </div>
          {i < items.length - 1 && <div className="statsbar__divider" />}
        </div>
      ))}
    </div>
  )
}

export default StatsBar