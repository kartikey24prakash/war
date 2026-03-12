import '../styles/Navbar.css'

const Navbar = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      {/* Logo + Title */}
      <div className="navbar__brand">
        <div className="navbar__logo">
          <span className="navbar__logo-icon">⚔</span>
        </div>
        <div className="navbar__title">
          <span className="navbar__title-war">WAR</span>
          <span className="navbar__title-pulse">PULSE</span>
        </div>
      </div>

      {/* Nav Links */}
      <ul className="navbar__links">
        <li>
          <button className="navbar__link" onClick={() => scrollTo('globe-section')}>
            HOME
          </button>
        </li>
        <li>
          <button className="navbar__link" onClick={() => scrollTo('about-section')}>
            ABOUT
          </button>
        </li>
        <li>
          <a
            className="navbar__link"
            href="https://acleddata.com"
            target="_blank"
            rel="noreferrer"
          >
            DATA SOURCE
          </a>
        </li>
      </ul>

      {/* Live Indicator */}
      <div className="navbar__live">
        <span className="navbar__live-dot" />
        <span className="navbar__live-text">LIVE</span>
      </div>
    </nav>
  )
}

export default Navbar
