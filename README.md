# 💰 Expense Tracker - Personal Finance Manager

A modern, feature-rich expense tracking application built with React and Vite. Track your personal finances with ease and export/import your data via CSV files.

## ✨ Features

- **Add Expenses**: Quickly add expenses with description, amount, category, and date
- **Edit & Delete**: Modify or remove expenses as needed
- **Categories**: Organize expenses into 10 predefined categories
- **Statistics Dashboard**: View total expenses, monthly totals, averages, and top categories
- **CSV Import/Export**: Import expenses from CSV files or export your data
- **Search & Filter**: Find expenses by description, category, or date
- **Sorting**: Sort expenses by date, amount, or description
- **Responsive Design**: Beautiful UI that works on desktop and mobile devices
- **Local Storage**: Your data is automatically saved locally

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📋 CSV Format

The CSV file should have the following columns:
- `description`: Expense description
- `amount`: Expense amount (numeric)
- `category`: Expense category
- `date`: Date in YYYY-MM-DD format

Example:
```csv
description,amount,category,date
Grocery shopping,45.50,Groceries,2024-01-15
Gas bill,120.00,Bills & Utilities,2024-01-16
```

## 🛠️ Tech Stack

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **PapaParse**: CSV parsing library
- **CSS3**: Modern styling with gradients and animations

## 📱 Features in Detail

### Expense Management
- Add new expenses with form validation
- Edit existing expenses inline
- Delete expenses with confirmation
- View all expenses in a scrollable list

### Statistics & Analytics
- Total expenses across all time
- Monthly expense tracking
- Average expense per transaction
- Transaction count
- Largest expense highlight
- Top 5 categories with visual breakdown

### CSV Support
- Export all expenses to CSV format
- Import expenses from CSV files
- Automatic data validation on import
- Clear all expenses option

### Filtering & Sorting
- Search expenses by description
- Filter by category
- Sort by date (newest/oldest)
- Sort by amount (high/low)
- Sort alphabetically by description

## 🎨 UI Features

- Modern gradient design
- Smooth animations and transitions
- Color-coded categories
- Responsive grid layout
- Intuitive icons and buttons
- Empty state messages

## 💾 Data Storage

All expense data is stored in the browser's local storage, so your data persists between sessions. No server or database required!

