import React from 'react'
import './ExpenseStats.css'

function ExpenseStats({ expenses }) {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount
    return acc
  }, {})

  const categoryBreakdown = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const thisMonth = new Date().toISOString().slice(0, 7)
  const monthlyTotal = expenses
    .filter(exp => exp.date.startsWith(thisMonth))
    .reduce((sum, exp) => sum + exp.amount, 0)

  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0
  const largestExpense = expenses.length > 0 
    ? expenses.reduce((max, exp) => exp.amount > max.amount ? exp : max, expenses[0])
    : null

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

  return (
    <div className="card">
      <h2 className="card-title">Statistics</h2>
      
      <div className="stats-grid">
        <div className="stat-card stat-total">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <div className="stat-label">Total Expenses</div>
            <div className="stat-value">${totalExpenses.toFixed(2)}</div>
          </div>
        </div>

        <div className="stat-card stat-monthly">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <div className="stat-label">This Month</div>
            <div className="stat-value">${monthlyTotal.toFixed(2)}</div>
          </div>
        </div>

        <div className="stat-card stat-average">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-label">Average</div>
            <div className="stat-value">${averageExpense.toFixed(2)}</div>
          </div>
        </div>

        <div className="stat-card stat-count">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <div className="stat-label">Transactions</div>
            <div className="stat-value">{expenses.length}</div>
          </div>
        </div>
      </div>

      {largestExpense && (
        <div className="largest-expense">
          <h3>Largest Expense</h3>
          <div className="largest-item">
            <span className="largest-desc">{largestExpense.description}</span>
            <span className="largest-amount">${largestExpense.amount.toFixed(2)}</span>
          </div>
        </div>
      )}

      {categoryBreakdown.length > 0 && (
        <div className="category-breakdown">
          <h3>Top Categories</h3>
          <div className="category-list">
            {categoryBreakdown.map(([category, total]) => {
              const percentage = (total / totalExpenses) * 100
              return (
                <div key={category} className="category-item">
                  <div className="category-header">
                    <span 
                      className="category-dot"
                      style={{ backgroundColor: getCategoryColor(category) }}
                    ></span>
                    <span className="category-name">{category}</span>
                    <span className="category-total">${total.toFixed(2)}</span>
                  </div>
                  <div className="category-bar">
                    <div 
                      className="category-bar-fill"
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: getCategoryColor(category)
                      }}
                    ></div>
                  </div>
                  <div className="category-percentage">{percentage.toFixed(1)}%</div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default ExpenseStats

