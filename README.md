#  Finance Dashboard

A clean and interactive finance dashboard built using React and Tailwind CSS to help users track, analyze, and understand their financial activity.

---

##  Features

###  Dashboard Overview

* Total Balance, Income, and Expenses summary cards
* Color-coded financial indicators (Income 🟢, Expense 🔴)
* Responsive and visually clean layout

---

###  Data Visualization

* Line chart showing balance trends over time
* Pie chart for category-wise expense breakdown

---

###  Transactions Management

* View transactions in a structured table
* Search transactions by category
* Filter by type (Income / Expense)
* Sort transactions by date (latest first)
* Sort transactions by amount (ascending / descending)

---

###  Advanced Filtering

* Filter transactions by custom date range
* Combine filters (date + type + search)
* Category-based grouping for better analysis

---

###  Category Insights

* Group transactions by category
* View total spending per category
* Helps identify major expense areas

---

###  CRUD Operations (Admin Only)

* Add new transactions
* Edit existing transactions
* Delete transactions with confirmation
* Role-based UI (Viewer / Admin)

---

###  Insights Section

* Highest spending category
* Monthly spending comparison
* Financial observation (spending vs income)

---

###  Dark Mode

* Toggle between light and dark theme
* Persistent theme preference

---

###  Export Functionality

* Export transactions as CSV
* Export transactions as JSON

---

###  UI & UX Enhancements

* Smooth animations using Framer Motion
* Clean and modern design
* Hover effects and transitions
* Empty state handling

---

##  Tech Stack

* React (Vite)
* Tailwind CSS
* Recharts (for charts)
* Framer Motion (for animations)

---

##  Project Structure

```
src/
├── components/
│   ├── SummaryCards.jsx
│   ├── TransactionList.jsx
│   ├── AddTransactionModal.jsx
│   ├── Charts.jsx
│   ├── Insights.jsx
│   └── RoleSwitcher.jsx
│
├── context/
│   └── AppContext.jsx
│
├── data/
│   └── mockData.js
│
├── pages/
│   └── DashboardPage.jsx
│
├── App.jsx
└── main.jsx
```

---



##  Approach

* Built using a component-based architecture for scalability
* Used React Context API for global state management
* Managed transactions, filters, sorting, and role-based UI centrally
* React Context API is used to manage global state efficiently and avoid prop drilling.
* All core data such as transactions, filters, sorting preferences, user role, and theme are handled centrally, ensuring a single source of truth across the application.
* Implemented client-side data persistence using localStorage
* Focused on clean UI/UX with responsive design principles
* A lightweight role system is implemented to demonstrate conditional UI rendering:

Viewer → can only view data
Admin → can perform CRUD operations

This showcases how UI behavior adapts based on user roles without requiring backend authentication.
* LocalStorage is used to persist transactions and theme preferences, simulating a real application experience without backend dependency.

---

## Data Processing Flow

The transaction data follows a clear processing pipeline:

* Raw data is retrieved from local state
* Filters are applied (search, type, date range)
* Sorting is applied (date and amount)
* Final processed data is rendered

---

##  Responsiveness

* Fully responsive across mobile, tablet, and desktop
* Horizontal scroll handling for tables on small screens
* Flexible layouts using Tailwind grid and flex utilities

---

##  Key Highlights

* Real-world dashboard design
* Full CRUD functionality on frontend
* Role-based UI simulation
* Advanced filtering and sorting capabilities
* Data visualization and actionable insights
* Clean and maintainable code structure

---

##  Screenshots

### Dashboard
![Dashboard](./screenshots/ss1.png)

### Dark Mode
![Dark](./screenshots/ss2.png)

---

##  Author

Yuvraj Mehta
