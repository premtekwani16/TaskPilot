
require('dotenv').config()

const express = require('express')
const cors = require('cors')

const connectDB = require('./config/db')
const taskRoutes = require('./routes/taskRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

// Public authentication routes
app.use('/api/auth', authRoutes)

// Protected task routes
app.use('/api/tasks', taskRoutes)

const PORT = process.env.PORT || 5000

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
  console.log(req.body)

  res.status(201).json({
    success: true,
    receivedData: req.body
  })
})

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
