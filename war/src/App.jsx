import { useState } from 'react'
import { useConflicts } from './hooks/useConflicts'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import StatsBar from './components/StatsBar'
import Globe from './components/Globe'
import ConflictSidebar from './components/ConflictSidebar'
import LatestEvents from './components/LatestEvents'
import './styles/App.css'

const App = () => {
  const [loaded, setLoaded] = useState(false)
  const [selectedConflict, setSelectedConflict] = useState(null)
  const { data: conflicts = [] } = useConflicts()

  const handleConflictSelect = (conflict) => {
    setSelectedConflict(conflict)
  }

  const handleEventClick = (event) => {
    const match = conflicts.find(
      (c) => c.country.toLowerCase() === event.country.toLowerCase()
    )
    if (match) setSelectedConflict(match)
  }

  if (!loaded) {
    return <Loader onComplete={() => setLoaded(true)} />
  }

  return (
    <div className="app">
      <Navbar />

      <main className="app__main">
        {/* Full screen globe */}
        <Globe
          conflicts={conflicts}
          onCountryClick={handleConflictSelect}
        />

        {/* Floating stats bar — top center */}
        <StatsBar />

        {/* Floating events panel — bottom left */}
        <LatestEvents onEventClick={handleEventClick} />

        {/* Conflict sidebar — slides from right */}
        <ConflictSidebar
          conflict={selectedConflict}
          onClose={() => setSelectedConflict(null)}
        />
      </main>
    </div>
  )
}

export default App