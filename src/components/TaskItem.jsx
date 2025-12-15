import { useState } from 'react'
import '../styles/TaskItem.css'

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description || '')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleToggle = () => {
    onToggle(task.id, task.completed)
  }

  const handleDelete = () => {
    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      onDelete(task.id)
    }
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault()
    if (!editTitle.trim()) {
      alert('El título no puede estar vacío')
      return
    }

    setIsSubmitting(true)
    try {
      await onEdit(task.id, editTitle, editDescription)
      setIsEditing(false)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setEditDescription(task.description || '')
    setIsEditing(false)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (isEditing) {
    return (
      <div className="task-row editing">
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            disabled={isSubmitting}
            className="edit-in"
            placeholder="Título de la tarea"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            disabled={isSubmitting}
            className="edit-in"
            rows="2"
            placeholder="Descripción (opcional)"
          />
          <div className="edit-actions">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-save"
            >
              {isSubmitting ? '💾 Guardando...' : '💾 Guardar'}
            </button>
            <button 
              type="button" 
              onClick={handleCancel}
              disabled={isSubmitting}
              className="btn-cancel"
            >
              ❌ Cancelar
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className={`task-row ${task.completed ? 'done' : ''}`}>
      <div className="left-area">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
        />
        <div className="meta">
          <h3 className="title">{task.title}</h3>
          {task.description && (
            <p className="desc">{task.description}</p>
          )}
          <span className="date">{formatDate(task.created_at)}</span>
        </div>
      </div>
      <div className="actions">
        <button
          onClick={() => setIsEditing(true)}
          className="btn-edit"
          title="Editar tarea"
        >
          ✏️
        </button>
        <button
          onClick={handleDelete}
          className="btn-del"
          title="Eliminar tarea"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

export default TaskItem
