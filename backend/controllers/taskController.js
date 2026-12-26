
const Task = require('../models/Task')

// CREATE TASK
const createTask = async (req, res) => {
  try {
    const { title } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required',
      })
    }

    const task = await Task.create({
      title: title.trim(),
      userId: req.user.id,
    })

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create task',
    })
  }
}

// GET LOGGED-IN USER'S TASKS
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      userId: req.user.id,
    })

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks',
    })
  }
}

// UPDATE USER'S OWN TASK
const updateTask = async (req, res) => {
  try {
    const { title, completed } = req.body
    const updates = {}

    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Task title cannot be empty',
        })
      }

      updates.title = title.trim()
    }

    if (completed !== undefined) {
      if (typeof completed !== 'boolean') {
        return res.status(400).json({
          success: false,
          message: 'Completed must be true or false',
        })
      }

      updates.completed = completed
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided',
      })
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    )

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      task,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update task',
    })
  }
}

// DELETE USER'S OWN TASK
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    })

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete task',
    })
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
}
