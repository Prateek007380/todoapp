import { useState } from 'react'
import './App.css'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import TaskFilter from './components/TaskFilter'
import Toast from './components/Toast'
import useLocalStorage from './hooks/useLocalStorage'
import useToast from './hooks/useToast'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}


function App() {
  
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  
  
  const [filter, setFilter] = useState('all')
  

  const [editingId, setEditingId] = useState(null)
  

  const { toasts, addToast } = useToast()

  const addTask = (text) => {
    if (!text.trim()) return
    
    const newTask = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    
    setTasks([...tasks, newTask])
    addToast('Task added successfully!', 'success')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
    addToast('Task deleted', 'info')
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const updateTask = (id, newText) => {
    if (!newText.trim()) return
    
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText.trim() } : task
    ))
    
    setEditingId(null)
    addToast('Task updated!', 'success')
  }

  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed)
      case 'completed':
        return tasks.filter(task => task.completed)
      default:
        return tasks
    }
  }

  const filteredTasks = getFilteredTasks()
  const activeCount = tasks.filter(task => !task.completed).length
  const completedCount = tasks.filter(task => task.completed).length

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>
            <span className="logo-icon">✓</span>
            TaskFlow
          </h1>
          <p>Stay organized and get things done</p>
        </header>

        <main className="app-main">
          <section className="input-section">
            <TaskInput onAddTask={addTask} />
          </section>

          <section className="filter-section">
            <TaskFilter 
              currentFilter={filter}
              onFilterChange={setFilter}
              taskCounts={{ all: tasks.length, active: activeCount, completed: completedCount }}
            />
          </section>

          <section className="list-section">
            <TaskList
              tasks={filteredTasks}
              editingId={editingId}
              onToggleComplete={toggleComplete}
              onDeleteTask={deleteTask}
              onUpdateTask={updateTask}
              onStartEdit={setEditingId}
              onCancelEdit={() => setEditingId(null)}
              filter={filter}
            />
          </section>
        </main>
      </div>

      <Toast toasts={toasts} />
    </div>
  )
}

export default App
