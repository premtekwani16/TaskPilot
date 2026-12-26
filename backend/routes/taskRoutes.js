
const express = require('express')
const router = express.Router()

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require('../controllers/taskController')

const protect = require('../middleware/authMiddleware')

// All task routes require authentication
router.use(protect)

// GET logged-in user's tasks
router.get('/', getTasks)

// CREATE task
router.post('/', createTask)

// UPDATE task
router.put('/:id', updateTask)

// DELETE task
router.delete('/:id', deleteTask)

module.exports = router
