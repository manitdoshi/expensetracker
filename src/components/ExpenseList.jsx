import React, { useState } from 'react'
import ExpenseItem from './ExpenseItem'
import './ExpenseList.css'

function ExpenseList({ expenses, onUpdate, onDelete }) {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date-desc')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['all', ...new Set(expenses.map(exp => exp.category))]

  const filteredExpenses = expenses.filter(expense => {
    const matchesCategory = filter === 'all' || expense.category === filter
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    switch (sortBy) {
      case 'date-desc':
        return new Date(b.date) - new Date(a.date)
      case 'date-asc':
        return new Date(a.date) - new Date(b.date)
      case 'amount-desc':
        return b.amount - a.amount
      case 'amount-asc':
        return a.amount - b.amount
      case 'description':
        return a.description.localeCompare(b.description)
      default:
        return 0
    }
  })

  return (
    <div className="card">
      <h2 className="card-title">Expense List</h2>
      
      {expenses.length === 0 ? (
        <div className="empty-state">
          <p>No expenses yet. Start adding your expenses!</p>
        </div>
      ) : (
        <>
          <div className="filters">
            <div className="filter-group">
              <label htmlFor="search">Search:</label>
              <input
                type="text"
                id="search"
                placeholder="Search expenses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <label htmlFor="category-filter">Category:</label>
              <select
                id="category-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="filter-select"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="sort">Sort By:</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="date-desc">Date (Newest First)</option>
                <option value="date-asc">Date (Oldest First)</option>
                <option value="amount-desc">Amount (High to Low)</option>
                <option value="amount-asc">Amount (Low to High)</option>
                <option value="description">Description (A-Z)</option>
              </select>
            </div>
          </div>

          <div className="expense-list">
            {sortedExpenses.length === 0 ? (
              <div className="empty-state">
                <p>No expenses match your filters.</p>
              </div>
            ) : (
              sortedExpenses.map(expense => (
                <ExpenseItem
                  key={expense.id}
                  expense={expense}
                  onUpdate={onUpdate}
                  onDelete={onDelete}
                />
              ))
            )}
          </div>

          <div className="list-summary">
            <p>
              Showing <strong>{sortedExpenses.length}</strong> of <strong>{expenses.length}</strong> expenses
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default ExpenseList

