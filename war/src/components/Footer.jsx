import { useStats } from '../hooks/useConflicts'
import '../styles/Footer.css'

const Footer = () => {
  const { data: stats } = useStats()

  const lastUpdated = stats?.last_updated
    ? new Date(stats.last_updated).toLocaleString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
      })
    : 'N/A'

  return (
    <footer className="footer" id="about-section">
      <div className="footer__grid">
        {/* About */}
        <div className="footer__col">
          <h3 className="footer__col-title">ABOUT WAR PULSE</h3>
          <p className="footer__col-text">
            War Pulse is a real-time global conflict intelligence platform
            built to visualize ongoing wars and armed conflicts worldwide.
            Data is aggregated and presented to raise awareness of human suffering
            across the globe.
          </p>
        </div>

        {/* Data Source */}
        <div className="footer__col">
          <h3 className="footer__col-title">DATA SOURCE</h3>
          <p className="footer__col-text">
            Powered by the{' '}
            <a
              href="https://acleddata.com"
              target="_blank"
              rel="noreferrer"
              className="footer__link"
            >
              ACLED (Armed Conflict Location & Event Data Project)
            </a>
            . ACLED is a disaggregated data collection, analysis, and crisis mapping
            project providing real-time data on political violence globally.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="footer__col">
          <h3 className="footer__col-title">DISCLAIMER</h3>
          <p className="footer__col-text">
            Data shown is sourced from ACLED and may not reflect the complete
            ground truth at all times. Casualty figures are estimates. This platform
            is for informational purposes only and does not represent any political
            position or endorsement of any actor in any conflict.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <span className="footer__updated">
          🕒 LAST UPDATED: {lastUpdated}
        </span>
        <span className="footer__copy">
          © {new Date().getFullYear()} WAR PULSE — ALL RIGHTS RESERVED
        </span>
      </div>
    </footer>
  )
}

export default Footer
