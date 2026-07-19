import { getCrewmateColor } from '../lib/crewmateColors'
import './CrewStatsPanel.css'

function StatsColumn({ title, breakdown, getBarColor }) {
  return (
    <div className="stats-column">
      <h3>{title}</h3>
      {breakdown.map((item) => (
        <div className="stats-row" key={item.name}>
          <span className="stats-label">{item.name}</span>
          <div className="stats-bar-track">
            <div
              className="stats-bar-fill"
              style={{
                width: `${item.percent}%`,
                backgroundColor: getBarColor ? getBarColor(item.name) : '#2ee6d6',
              }}
            />
          </div>
          <span className="stats-value">
            {item.percent}% ({item.count})
          </span>
        </div>
      ))}
    </div>
  )
}

function CrewStatsPanel({ stats }) {
  return (
    <div className="crew-stats">
      <h2>Crew Statistics</h2>
      <div className="crew-stats-columns">
        <StatsColumn title="By Category" breakdown={stats.categoryBreakdown} />
        <StatsColumn
          title="By Color"
          breakdown={stats.colorBreakdown}
          getBarColor={(name) => getCrewmateColor(name)?.hex ?? '#2ee6d6'}
        />
      </div>
    </div>
  )
}

export default CrewStatsPanel
