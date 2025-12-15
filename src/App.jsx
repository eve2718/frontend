import { useState, useEffect } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

const API_URL = 'https://backend-todolist-l3qk.onrender.com/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Cargar tareas al montar el componente
  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/tasks`)
      if (!response.ok) throw new Error('Error al obtener tareas')
      const data = await response.json()
      setTasks(data)
    } catch (err) {
      setError(err.message)
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddTask = async (title, description) => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
      })
      if (!response.ok) throw new Error('Error al crear tarea')
      const newTask = await response.json()
      setTasks([newTask, ...tasks])
    } catch (err) {
      setError(err.message)
      console.error('Error:', err)
    }
  }

  const handleToggleTask = async (taskId, currentCompleted) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed: !currentCompleted }),
      })
      if (!response.ok) throw new Error('Error al actualizar tarea')
      const updatedTask = await response.json()
      setTasks(tasks.map(task => task.id === taskId ? updatedTask : task))
    } catch (err) {
      setError(err.message)
      console.error('Error:', err)
    }
  }

  const handleDeleteTask = async (taskId) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Error al eliminar tarea')
      setTasks(tasks.filter(task => task.id !== taskId))
    } catch (err) {
      setError(err.message)
      console.error('Error:', err)
    }
  }

  const handleEditTask = async (taskId, title, description) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
      })
      if (!response.ok) throw new Error('Error al actualizar tarea')
      const updatedTask = await response.json()
      setTasks(tasks.map(task => task.id === taskId ? updatedTask : task))
    } catch (err) {
      setError(err.message)
      console.error('Error:', err)
    }
  }

  return (
    <div className="app">
      <div className="floating-header">
        <h1>🌟 Mi Lista de Tareas</h1>
        <div className="stats-card">
          <span className="stat-number">{tasks.filter(t => t.completed).length}</span>
          <span className="stat-label">Completadas</span>
          <span className="stat-separator">/</span>
          <span className="stat-number">{tasks.length}</span>
          <span className="stat-label">Total</span>
        </div>
      </div>
      
      {error && (
        <div className="error-card">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}
      
      <div className="main-content">
        <div className="form-card">
          <TaskForm onAddTask={handleAddTask} />
        </div>
        
        {loading ? (
          <div className="loading-card">
            <div className="spinner"></div>
            <p>Cargando tareas...</p>
          </div>
        ) : (
          <TaskList 
            tasks={tasks}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />
        )}
      </div>
    </div>
  )
}

export default App
