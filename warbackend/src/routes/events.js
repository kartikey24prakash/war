const express = require('express')
const router = express.Router()
const { getEvents } = require('../controllers/eventController')

router.get('/latest', getEvents)

module.exports = router
