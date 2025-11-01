import React, { useState, useEffect } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import ExpenseStats from './components/ExpenseStats'
import CSVManager from './components/CSVManager'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      date: expense.date || new Date().toISOString().split('T')[0]
    }
    setExpenses([...expenses, newExpense])
  }

  const updateExpense = (id, updatedExpense) => {
    setExpenses(expenses.map(exp => 
      exp.id === id ? { ...updatedExpense, id } : exp
    ))
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id))
  }

  const importExpenses = (importedExpenses) => {
    setExpenses(prev => [...prev, ...importedExpenses])
  }

  const clearAllExpenses = () => {
    if (window.confirm('Are you sure you want to delete all expenses?')) {
      setExpenses([])
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
        <p className="subtitle">Track your personal finances with ease</p>
      </header>

      <div className="app-container">
        <div className="left-panel">
          <ExpenseForm onAddExpense={addExpense} />
          <CSVManager 
            expenses={expenses} 
            onImport={importExpenses}
            onClearAll={clearAllExpenses}
          />
        </div>

        <div className="right-panel">
          <ExpenseStats expenses={expenses} />
          <ExpenseList 
            expenses={expenses}
            onUpdate={updateExpense}
            onDelete={deleteExpense}
          />
        </div>
      </div>
    </div>
  )
}

export default App

