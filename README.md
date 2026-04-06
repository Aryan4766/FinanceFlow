# FinanceFlow — Finance Dashboard UI

A clean, modern, and fully responsive Finance Dashboard built with React (Vite) and Tailwind CSS. Uses mock/static data with no backend dependency.

---

## Tech Stack

- **React 18** + **Vite** — fast dev server and build
- **Tailwind CSS v3** — utility-first styling with dark mode support
- **Recharts** — responsive line chart and pie chart
- **React Router DOM v7** — client-side routing
- **Context API** — global state management (no prop drilling)
- **LocalStorage** — optional data persistence across reloads
- **Vitest** + **React Testing Library** — unit and integration tests

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
src/
  components/
    Dashboard/
      SummaryCard.jsx       # Balance / Income / Expense metric cards
      BalanceLineChart.jsx  # Recharts line chart (balance trend)
      CategoryPieChart.jsx  # Recharts pie chart (spending by category)
    Transactions/
      SearchBar.jsx         # Live search with clear button
      FilterBar.jsx         # Type filter + sort dropdowns
      TransactionItem.jsx   # Single transaction row (color-coded)
      TransactionList.jsx   # Filtered + sorted list with empty states
      TransactionForm.jsx   # Add / Edit form (Admin only, with validation)
    Insights/
      InsightCard.jsx       # Insight card with accent color variants
    UI/
      Card.jsx              # Reusable rounded container
      Button.jsx            # primary / secondary / danger variants
      Input.jsx             # Labeled text input with error display
      Select.jsx            # Labeled dropdown
      Badge.jsx             # Colored pill label
      EmptyState.jsx        # Centered empty state message
    Navbar.jsx              # Sticky top nav with mobile hamburger menu
    RoleSwitcher.jsx        # Viewer / Admin pill toggle
  context/
    AppContext.jsx          # Global state: transactions, filters, role, darkMode
  data/
    mockData.js             # 22 realistic mock transactions (Mar–Apr 2026)
  pages/
    Dashboard.jsx           # Summary cards + charts
    Transactions.jsx        # Search, filter, sort, add/edit
    Insights.jsx            # Computed spending insights
  utils/
    helpers.js              # Pure calculation functions
  App.jsx                   # Router + AppProvider wrapper
  main.jsx                  # React DOM entry point
```

---

## Features

### Dashboard
- Three summary cards: Total Balance, Total Income, Total Expenses
- Balance trend line chart (cumulative over time)
- Spending breakdown pie chart (by category)
- All values computed dynamically from transaction data

### Transactions
- Full list with date, description, category badge, color-coded amount, type badge
- Live search (category or description, case-insensitive)
- Type filter: All / Income / Expense
- Sort by date or amount (descending)
- Income amounts in green, Expense amounts in red
- Admin-only: Add Transaction form + Edit button per row

### Role-Based UI
- Role switcher in the navbar (Viewer / Admin pill toggle)
- Viewer: read-only, no add/edit controls
- Admin: Add Transaction button + Edit button on each row
- Simulated entirely on the frontend via Context

### Insights
- Highest spending category with total amount
- Monthly comparison (current month vs previous month)
- Dynamic insight message: "You spent X% more/less this month"
- This month's and last month's expense totals
- Handles insufficient data gracefully

### Dark Mode
- Toggle in the navbar (🌙 / ☀️)
- Persisted to LocalStorage
- All surfaces support dark mode via Tailwind's `dark:` classes

### LocalStorage Persistence
- Transaction list saved on every change
- Restored on page reload
- Falls back to mock data if LocalStorage is unavailable

---

## State Management

`AppContext` provides:
- `transactions` — full list (from LocalStorage or mock data)
- `searchQuery` / `setSearchQuery`
- `typeFilter` / `setTypeFilter`
- `role` / `setRole`
- `darkMode` / `toggleDarkMode`
- `addTransaction(tx)` — validates and adds (throws on invalid input)
- `updateTransaction(id, updates)` — validates and updates

---

## Edge Cases Handled

| Scenario | Behavior |
|----------|----------|
| No transactions | Summary cards show $0.00; charts show empty state |
| No search/filter results | "No results found" empty state |
| Invalid form submission | Inline validation errors; form not submitted |
| LocalStorage unavailable | Falls back to mock data silently |
| No data for insights | "Insufficient data" message |
| Negative balance | Shown in red on summary card |
| Year boundary (Jan → Dec) | Monthly comparison handles correctly |

---

## Testing

51 tests across 2 test files:

- `src/utils/helpers.test.js` — 39 unit tests for all helper functions
- `src/context/AppContext.test.jsx` — 12 unit tests for context state and validation

```bash
npm test
```
