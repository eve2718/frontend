import TaskItem from './TaskItem'
import '../styles/TaskList.css'

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="task-list empty">
        <p className="empty-message">🎉 No hay tareas pendientes. ¡Disfruta tu día!</p>
      </div>
    )
  }

  const completedTasks = tasks.filter(task => task.completed)
  const pendingTasks = tasks.filter(task => !task.completed)

  return (
    <div className="task-list">
      {pendingTasks.length > 0 && (
        <div className="task-section">
          <h2 className="section-title">Pendientes ({pendingTasks.length})</h2>
          <div className="tasks">
            {pendingTasks.map(task => (
              <div key={task.id} className="task-slot">
                <TaskItem
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="task-section">
          <h2 className="section-title">Completadas ({completedTasks.length})</h2>
          <div className="tasks completed-section">
            {completedTasks.map(task => (
              <div key={task.id} className="task-slot">
                <TaskItem
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskList
