import React, { useRef } from 'react'
import Papa from 'papaparse'
import './CSVManager.css'

function CSVManager({ expenses, onImport, onClearAll }) {
  const fileInputRef = useRef(null)

  const handleExport = () => {
    if (expenses.length === 0) {
      alert('No expenses to export')
      return
    }

    const csvData = expenses.map(exp => ({
      id: exp.id,
      description: exp.description,
      amount: exp.amount,
      category: exp.category,
      date: exp.date
    }))

    const csv = Papa.unparse(csvData)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    
    link.setAttribute('href', url)
    link.setAttribute('download', `expenses_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleImport = (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.name.endsWith('.csv')) {
      alert('Please select a CSV file')
      return
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const importedExpenses = results.data.map((row, index) => ({
            id: row.id || `imported_${Date.now()}_${index}`,
            description: row.description || '',
            amount: parseFloat(row.amount) || 0,
            category: row.category || 'Other',
            date: row.date || new Date().toISOString().split('T')[0]
          })).filter(exp => exp.description && exp.amount > 0)

          if (importedExpenses.length === 0) {
            alert('No valid expenses found in the CSV file')
            return
          }

          onImport(importedExpenses)
          alert(`Successfully imported ${importedExpenses.length} expenses`)
          fileInputRef.current.value = ''
        } catch (error) {
          alert('Error parsing CSV file. Please check the format.')
          console.error('CSV import error:', error)
        }
      },
      error: (error) => {
        alert('Error reading CSV file')
        console.error('CSV parse error:', error)
      }
    })
  }

  return (
    <div className="card">
      <h2 className="card-title">CSV Manager</h2>
      
      <div className="csv-actions">
        <button onClick={handleExport} className="btn btn-success btn-full">
          📥 Export to CSV
        </button>
        
        <label htmlFor="csv-import" className="btn btn-secondary btn-full file-label">
          📤 Import from CSV
          <input
            ref={fileInputRef}
            type="file"
            id="csv-import"
            accept=".csv"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </label>

        <div className="csv-info">
          <p><strong>CSV Format:</strong></p>
          <p className="csv-format">
            description,amount,category,date<br/>
            Grocery shopping,45.50,Groceries,2024-01-15
          </p>
        </div>

        <button 
          onClick={onClearAll} 
          className="btn btn-danger btn-full"
          style={{ marginTop: '20px' }}
        >
          🗑️ Clear All Expenses
        </button>
      </div>
    </div>
  )
}

export default CSVManager

