import { useState } from 'react'

function TaskItem({
  task,
  isEditing,
  onToggleComplete,
  onDeleteTask,
  onUpdateTask,
  onStartEdit,
  onCancelEdit,
}) {
  const [editText, setEditText] = useState(task.text)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onUpdateTask(task.id, editText)
    } else {
      onCancelEdit()
    }
  }

  const handleCancelEdit = () => {
    setEditText(task.text)
    onCancelEdit()
  }

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit()
    } else if (e.key === 'Escape') {
      handleCancelEdit()
    }
  }

  const handleDelete = () => {
    setShowDeleteConfirm(false)
    onDeleteTask(task.id)
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          aria-label={`Mark task "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
          disabled={isEditing}
        />

        {isEditing ? (
          <div className="task-edit-container">
            <input
              type="text"
              className="task-edit-input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleEditKeyDown}
              maxLength={100}
              autoFocus
            />
            <div className="task-edit-actions">
              <button
                className="btn-icon-sm btn-save"
                onClick={handleSaveEdit}
                title="Save (Enter)"
                aria-label="Save task"
              >
                ✓
              </button>
              <button
                className="btn-icon-sm btn-cancel"
                onClick={handleCancelEdit}
                title="Cancel (Esc)"
                aria-label="Cancel edit"
              >
                ✕
              </button>
            </div>
          </div>
        ) : (
          <span className="task-text" onClick={() => onStartEdit(task.id)}>
            {task.text}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="task-actions">
          <button
            className="btn-icon-sm btn-edit"
            onClick={() => {
              setEditText(task.text)
              onStartEdit(task.id)
            }}
            title="Edit task"
            aria-label="Edit task"
          >
            ✎
          </button>
          <button
            className="btn-icon-sm btn-delete"
            onClick={() => setShowDeleteConfirm(!showDeleteConfirm)}
            title="Delete task"
            aria-label="Delete task"
          >
            🗑
          </button>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="task-delete-confirm">
          <p>Delete this task?</p>
          <div className="confirm-actions">
            <button
              className="btn-small btn-danger"
              onClick={handleDelete}
            >
              Delete
            </button>
            <button
              className="btn-small btn-secondary"
              onClick={() => setShowDeleteConfirm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskItem
