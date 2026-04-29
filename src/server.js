require('dotenv').config()
const app = require('./app')
const connectDB = require('./db.js/db.connection')

const PORT = process.env.PORT || 4000

const startServer = async () => {
  try {
    // 1. Connect DB
    await connectDB()

    // 3. Start server
    app.listen(PORT, () => {
      console.log(`🚀 SMS Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('❌ Server start failed:', error.message)
    process.exit(1)
  }
}

startServer()
