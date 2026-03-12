const errorHandler = (err, req, res, next) => {
  console.error('💥 Unhandled error:', err.stack)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    path: req.path,
  })
}

const notFound = (req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` })
}

module.exports = { errorHandler, notFound }
