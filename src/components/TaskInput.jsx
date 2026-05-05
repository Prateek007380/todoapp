import { useState } from 'react'

function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (inputValue.trim()) {
      onAddTask(inputValue)
      setInputValue('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      handleSubmit(e)
    }
  }

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          className="task-input"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={100}
          autoFocus
        />
        <button
          type="submit"
          className="btn btn-primary"
          title="Add task (or press Enter)"
          disabled={!inputValue.trim()}
        >
          <span className="btn-text">Add Task</span>
          <span className="btn-icon">+</span>
        </button>
      </div>
      <p className="input-hint">
        {inputValue.length}/100 characters
      </p>
    </form>
  )
}

export default TaskInput
