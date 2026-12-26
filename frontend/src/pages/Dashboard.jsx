
import { useState, useEffect } from 'react'
import api from '../services/api'
import { TaskContext } from '../context/TaskContext'
import Header from '../components/Header'
import TaskStats from '../components/TaskStats'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import '../App.css'

function Dashboard() {
  const [taskName, setTaskName] = useState('')
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
const [actionError, setActionError] = useState('')
  // Fetch tasks from MongoDB
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get('/tasks')

        const formattedTasks = response.data.tasks.map((task) => ({
          id: task._id,
          text: task.title,
          completed: task.completed,
        }))

        setTasks(formattedTasks)
      } catch (error) {
        console.error('Error fetching tasks:', error)

        setError(
          error.response?.data?.message ||
          'Unable to load tasks. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Add task to MongoDB
  
const handleClick = async () => {
  const trimmedTask = taskName.trim()

  if (!trimmedTask || isSubmitting) return

  const alreadyExists = tasks.some(
    (task) =>
      task.text.toLowerCase() === trimmedTask.toLowerCase()
  )

  if (alreadyExists) {
    alert('This task already exists!')
    return
  }

  try {
    setIsSubmitting(true)

    const response = await api.post('/tasks', {
      title: trimmedTask,
    })

    const savedTask = {
      id: response.data.task._id,
      text: response.data.task.title,
      completed: response.data.task.completed,
    }

    setTasks((previousTasks) => [...previousTasks, savedTask])
    setTaskName('')
    setSuccessMessage('Task added successfully!')
setActionError('')

setTimeout(() => {
  setSuccessMessage('')
}, 3000)

  } catch (error) {
    console.error('Error creating task:', error)

    alert(
      error.response?.data?.message ||
      'Unable to save task to MongoDB!'
    )

  } finally {
    setIsSubmitting(false)
  }
}

  // Delete task from MongoDB
  const handleRemove = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (!confirmDelete) return

    try {
      await api.delete(`/tasks/${id}`)

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      )
    } catch (error) {
      console.error('Error deleting task:', error)
      alert(
        error.response?.data?.message ||
        'Unable to delete task from MongoDB!'
      )
    }
  }

  // Delete all tasks
  const handleClearAll = async () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete all tasks?'
    )

    if (!confirmDelete) return

    try {
      await Promise.all(
        tasks.map((task) => api.delete(`/tasks/${task.id}`))
      )

      setTasks([])
    } catch (error) {
      console.error('Error clearing tasks:', error)
      alert(
        error.response?.data?.message ||
        'Unable to delete all tasks!'
      )
    }
  }

  // Toggle completion status
  const toggleComplete = async (id) => {
    const currentTask = tasks.find((task) => task.id === id)

    if (!currentTask) return

    const newCompletedStatus = !currentTask.completed

    try {
      const response = await api.put(`/tasks/${id}`, {
        title: currentTask.text,
        completed: newCompletedStatus,
      })

      const updatedTask = {
        id: response.data.task._id,
        text: response.data.task.title,
        completed: response.data.task.completed,
      }

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? updatedTask : task
        )
      )
    } catch (error) {
      console.error('Error updating completion status:', error)
      alert(
        error.response?.data?.message ||
        'Unable to update task status!'
      )
    }
  }

  // Edit task
  const handleEdit = async (id) => {
    const currentTask = tasks.find((task) => task.id === id)

    if (!currentTask) return

    const updatedText = prompt(
      'Edit your task:',
      currentTask.text
    )

    if (updatedText === null || updatedText.trim() === '') return

    try {
      const response = await api.put(`/tasks/${id}`, {
        title: updatedText.trim(),
        completed: currentTask.completed,
      })

      const updatedTask = {
        id: response.data.task._id,
        text: response.data.task.title,
        completed: response.data.task.completed,
      }

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? updatedTask : task
        )
      )
    } catch (error) {
      console.error('Error updating task:', error)
      alert(
        error.response?.data?.message ||
        'Unable to update task in MongoDB!'
      )
    }
  }

  // Apply filters
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  return (
    <div className="container">
      <div className="task-card">

        <Header
          title="Task Manager"
          description="Manage your daily tasks easily."
        />
        {successMessage && (
  <p className="success-message">
    {successMessage}
  </p>
)}

{actionError && (
  <p className="error-message">
    {actionError}
  </p>
)}
        {loading ? (
          <p>Loading your tasks...</p>
        ) : error ? (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        ) : (
          <TaskContext.Provider
            value={{
              tasks: filteredTasks,
              handleRemove,
              toggleComplete,
              handleEdit,
              total: tasks.length,
              pending: tasks.filter((task) => !task.completed).length,
              completed: tasks.filter((task) => task.completed).length,
            }}
          >
            <TaskStats />

            <div className="filter-buttons">
              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >
                All
              </button>

              <button
                className={filter === 'pending' ? 'active' : ''}
                onClick={() => setFilter('pending')}
              >
                Pending
              </button>

              <button
                className={filter === 'completed' ? 'active' : ''}
                onClick={() => setFilter('completed')}
              >
                Completed
              </button>
            </div>

            <TaskForm
              taskName={taskName}
              setTaskName={setTaskName}
              handleClick={handleClick}
              isSubmitting={isSubmitting}
            />

            <TaskList />
          </TaskContext.Provider>
        )}

        {!loading && !error && tasks.length > 0 && (
          <button className="clear-btn" onClick={handleClearAll}>
            Clear All Tasks
          </button>
        )}

      </div>
    </div>
  )
}

export default Dashboard
