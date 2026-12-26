
import { useContext } from 'react'
import { TaskContext } from '../context/TaskContext'

function TaskList() {
  const {
    tasks,
    handleRemove,
    toggleComplete,
    handleEdit
  } = useContext(TaskContext)

  return (
    <div>
      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks found</h3>
          <p>Add a new task to get started!</p>
        </div>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task.id)}
              />

              <span
                style={{
                  textDecoration: task.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {task.text}
              </span>

              <button
                className="edit-btn"
                onClick={() => handleEdit(task.id)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleRemove(task.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TaskList
