import TaskItem from './TaskItem'

function TaskList({
  tasks,
  editingId,
  onToggleComplete,
  onDeleteTask,
  onUpdateTask,
  onStartEdit,
  onCancelEdit,
  filter,
}) {
  const getEmptyMessage = () => {
    switch (filter) {
      case 'active':
        return '✨ No active tasks! You\'re all caught up!'
      case 'completed':
        return '📭 No completed tasks yet. Start checking off your work!'
      default:
        return '🎯 No tasks yet. Add one to get started!'
    }
  }

  return (
    <div className="task-list-container">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <p className="empty-message">{getEmptyMessage()}</p>
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-list-item">
              <TaskItem
                task={task}
                isEditing={editingId === task.id}
                onToggleComplete={onToggleComplete}
                onDeleteTask={onDeleteTask}
                onUpdateTask={onUpdateTask}
                onStartEdit={onStartEdit}
                onCancelEdit={onCancelEdit}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TaskList
