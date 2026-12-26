
const mongoose = require('mongoose')

let connectionPromise = null

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI)
  }

  try {
    const connection = await connectionPromise

    console.log(`MongoDB Connected: ${connection.connection.host}`)

    return connection.connection
  } catch (error) {
    connectionPromise = null
    console.error('MongoDB Connection Failed:', error.message)
    throw error
  }
}

module.exports = connectDB
