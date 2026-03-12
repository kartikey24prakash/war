require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./src/config/db')
const conflictRoutes = require('./src/routes/conflicts')
const eventRoutes = require('./src/routes/events')
const { errorHandler, notFound } = require('./src/middleware/errorHandler')

const app = express()
const PORT = process.env.PORT || 5000

// ── Middleware ──
app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173'] }))
app.use(express.json())

// ── Request Logger ──
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} — ${req.method} ${req.path}`)
  next()
})

// ── Routes ──
app.use('/api/conflicts', conflictRoutes)
app.use('/api/events',    eventRoutes)
app.use('/test',          require('./src/routes/test'))

// ── Health Check ──
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  })
})

// ── 404 + Error Handler ──
app.use(notFound)
app.use(errorHandler)

// ── Start ──
const start = async () => {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`\n🚀 WAR PULSE Server running on http://localhost:${PORT}`)
    console.log(`📡 ACLED API: ${process.env.ACLED_EMAIL ? '✅ Configured' : '❌ Missing credentials'}`)
    console.log(`🗄️  MongoDB: ${process.env.MONGO_URI}\n`)
  })
}

start()