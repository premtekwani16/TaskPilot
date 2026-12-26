
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const taskRoutes = require('./routes/taskRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()

const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL
].filter(Boolean)

app.use(cors({
  origin: allowedOrigins
}))

app.use(express.json())

// Connect MongoDB before handling API requests
app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (error) {
    console.error('Database connection error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Database connection failed'
    })
  }
})

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/', (req, res) => {
  res.send('TaskPilot API is running!')
})

app.get('/api/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend API is working!',
    project: 'TaskPilot'
  })
})

app.post('/api/test', (req, res) => {
  res.status(201).json({
    success: true,
    receivedData: req.body
  })
})

module.exports = app
