
import { useState, useRef } from 'react'

function TaskForm({ taskName, setTaskName, handleClick, isSubmitting }) {
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()

    const trimmedTask = taskName.trim()

    if (trimmedTask === '') {
      setError('Task name cannot be empty!')
      return
    }

    if (trimmedTask.length < 3) {
      setError('Task name must contain at least 3 characters!')
      inputRef.current?.focus()
      return
    }

    setError('')
    handleClick()
    inputRef.current?.focus()
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          placeholder="Enter your task..."
          className={`task-input ${error ? 'input-error' : ''}`}
          value={taskName}
          ref={inputRef}
          onChange={(e) => {
            setTaskName(e.target.value)
            setError('')
          }}
        />

        {error && (
          <p className="error-message">{error}</p>
        )}
      </div>

      <button
        className="add-btn"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Adding...' : 'Add New Task'}
      </button>
    </form>
  )
}

export default TaskForm
