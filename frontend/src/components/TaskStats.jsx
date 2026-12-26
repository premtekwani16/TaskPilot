
import { useContext } from 'react'
import { TaskContext } from '../context/TaskContext'

function TaskStats() {
  const { total, pending, completed } = useContext(TaskContext)

  return (
    <div className="task-stats">
      <div className="stat-card">
        <h3>Total Tasks</h3>
        <h2>{total}</h2>
      </div>

      <div className="stat-card">
        <h3>Pending</h3>
        <h2>{pending}</h2>
      </div>

      <div className="stat-card">
        <h3>Completed</h3>
        <h2>{completed}</h2>
      </div>
    </div>
  )
}

export default TaskStats
