const express = require('express')
const router = express.Router()
const {
  getConflicts,
  getConflictStats,
  getConflictByCountry,
  refreshCache,
} = require('../controllers/conflictController')

router.get('/',          getConflicts)
router.get('/stats',     getConflictStats)
router.post('/refresh',  refreshCache)
router.get('/:country',  getConflictByCountry)

module.exports = router
