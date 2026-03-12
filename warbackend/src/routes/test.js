const express = require('express')
const router = express.Router()
const { testFetch } = require('../services/acledService')

// GET /test — run a single country fetch and show full logs
router.get('/', async (req, res) => {
  try {
    await testFetch()
    res.json({ message: 'Check your terminal for detailed logs' })
  } catch (err) {
    console.error('❌ Test failed:', err.response?.data || err.message)
    res.status(500).json({
      error: err.message,
      response: err.response?.data,
      status: err.response?.status,
    })
  }
})

module.exports = router
