import React, { useState } from 'react'
import './ExpenseItem.css'

function ExpenseItem({ expense, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(expense)

  const categories = [
    'Food & Dining',
    'Transportation',
    'Shopping',
    'Bills & Utilities',
    'Entertainment',
    'Healthcare',
    'Education',
    'Travel',
    'Groceries',
    'Other'
  ]

  const handleEdit = () => {
    setIsEditing(true)
    setEditData(expense)
  }

  const handleSave = () => {
    if (!editData.description || !editData.amount || parseFloat(editData.amount) <= 0) {
      alert('Please fill in all fields with valid values')
      return
    }
    onUpdate(expense.id, {
      ...editData,
      amount: parseFloat(editData.amount)
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditData(expense)
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      onDelete(expense.id)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const getCategoryColor = (category) => {
    const colors = {
      'Food & Dining': '#ff6b6b',
      'Transportation': '#4ecdc4',
      'Shopping': '#45b7d1',
      'Bills & Utilities': '#f7b731',
      'Entertainment': '#a55eea',
      'Healthcare': '#26de81',
      'Education': '#fd79a8',
      'Travel': '#6c5ce7',
      'Groceries': '#00b894',
      'Other': '#636e72'
    }
    return colors[category] || '#636e72'
  }

  if (isEditing) {
    return (
      <div className="expense-item editing">
        <div className="edit-form">
          <input
            type="text"
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
            className="edit-input"
            placeholder="Description"
          />
          <input
            type="number"
            value={editData.amount}
            onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
            className="edit-input"
            step="0.01"
            min="0.01"
            placeholder="Amount"
          />
          <select
            value={editData.category}
            onChange={(e) => setEditData({ ...editData, category: e.target.value })}
            className="edit-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="date"
            value={editData.date}
            onChange={(e) => setEditData({ ...editData, date: e.target.value })}
            className="edit-input"
          />
          <div className="edit-actions">
            <button onClick={handleSave} className="btn btn-success">Save</button>
            <button onClick={handleCancel} className="btn btn-secondary">Cancel</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="expense-item">
      <div className="expense-info">
        <div className="expense-main">
          <h3 className="expense-description">{expense.description}</h3>
          <span 
            className="expense-category"
            style={{ backgroundColor: getCategoryColor(expense.category) }}
          >
            {expense.category}
          </span>
        </div>
        <div className="expense-details">
          <span className="expense-amount">${expense.amount.toFixed(2)}</span>
          <span className="expense-date">{formatDate(expense.date)}</span>
        </div>
      </div>
      <div className="expense-actions">
        <button onClick={handleEdit} className="btn-icon" title="Edit">
          ✏️
        </button>
        <button onClick={handleDelete} className="btn-icon btn-icon-danger" title="Delete">
          🗑️
        </button>
      </div>
    </div>
  )
}

export default ExpenseItem

