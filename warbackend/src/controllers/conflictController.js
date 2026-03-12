const { getAllConflicts, getStats } = require('../services/acledService')
const cache = require('../cache')

// GET /api/conflicts
const getConflicts = async (req, res) => {
  try {
    const conflicts = await getAllConflicts()
    res.json(conflicts)
  } catch (err) {
    console.error('getConflicts error:', err.message)
    res.status(500).json({ error: 'Failed to fetch conflicts', message: err.message })
  }
}

// GET /api/conflicts/stats
const getConflictStats = async (req, res) => {
  try {
    const stats = await getStats()
    res.json(stats)
  } catch (err) {
    console.error('getStats error:', err.message)
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
}

// GET /api/conflicts/:country
const getConflictByCountry = async (req, res) => {
  try {
    const conflicts = await getAllConflicts()
    const country = req.params.country.toLowerCase()
    const conflict = conflicts.find(c =>
      c.country.toLowerCase() === country || c.id === country
    )
    if (!conflict) return res.status(404).json({ error: 'Conflict not found' })
    res.json(conflict)
  } catch (err) {
    console.error('getConflictByCountry error:', err.message)
    res.status(500).json({ error: 'Failed to fetch conflict' })
  }
}

// POST /api/conflicts/refresh
const refreshCache = async (req, res) => {
  try {
    cache.flushAll()
    const conflicts = await getAllConflicts()
    res.json({ message: 'Cache refreshed', count: conflicts.length })
  } catch (err) {
    res.status(500).json({ error: 'Refresh failed', message: err.message })
  }
}

module.exports = { getConflicts, getConflictStats, getConflictByCountry, refreshCache }
