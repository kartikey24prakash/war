const { getLatestEvents } = require('../services/acledService')

// GET /api/events/latest
const getEvents = async (req, res) => {
  try {
    const events = await getLatestEvents()
    res.json(events)
  } catch (err) {
    console.error('getEvents error:', err.message)
    res.status(500).json({ error: 'Failed to fetch events', message: err.message })
  }
}

module.exports = { getEvents }
