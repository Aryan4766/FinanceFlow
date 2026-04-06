/**
 * Pure helper functions for the Finance Dashboard.
 * No side effects, no external dependencies — operate only on passed-in data.
 */

/**
 * Sum of amount for all Income-type transactions.
 * @param {Array} transactions
 * @returns {number}
 */
export function getTotalIncome(transactions) {
  return transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Sum of amount for all Expense-type transactions.
 * @param {Array} transactions
 * @returns {number}
 */
export function getTotalExpenses(transactions) {
  return transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * getTotalIncome - getTotalExpenses.
 * @param {Array} transactions
 * @returns {number}
 */
export function getTotalBalance(transactions) {
  return getTotalIncome(transactions) - getTotalExpenses(transactions);
}

/**
 * Groups Expense-type transactions by category, sums amounts per group.
 * Returns sorted by total descending.
 * @param {Array} transactions
 * @returns {Array<{category: string, total: number}>}
 */
export function getExpensesByCategory(transactions) {
  const expenses = transactions.filter((t) => t.type === "Expense");
  if (expenses.length === 0) return [];

  const map = {};
  for (const t of expenses) {
    map[t.category] = (map[t.category] || 0) + t.amount;
  }

  return Object.entries(map)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

/**
 * Computes a running cumulative balance over time, grouped by date.
 * Income adds, Expense subtracts. One entry per date (end-of-day balance).
 * @param {Array} transactions
 * @returns {Array<{date: string, balance: number}>}
 */
export function getBalanceTrend(transactions) {
  if (transactions.length === 0) return [];

  const sorted = [...transactions].sort((a, b) =>
    a.date < b.date ? -1 : a.date > b.date ? 1 : 0
  );

  const dateMap = new Map();
  let runningBalance = 0;

  for (const t of sorted) {
    runningBalance += t.type === "Income" ? t.amount : -t.amount;
    dateMap.set(t.date, runningBalance);
  }

  return Array.from(dateMap.entries()).map(([date, balance]) => ({
    date,
    balance,
  }));
}

/**
 * Returns the highest-spending category entry, or null if no expenses.
 * @param {Array} transactions
 * @returns {{category: string, total: number} | null}
 */
export function getHighestSpendingCategory(transactions) {
  const byCategory = getExpensesByCategory(transactions);
  return byCategory.length > 0 ? byCategory[0] : null;
}

/**
 * Sum of Expense amounts where date falls in the given year/month.
 * month is 1-indexed (1=January, 12=December).
 * @param {Array} transactions
 * @param {number} year
 * @param {number} month
 * @returns {number}
 */
export function getMonthlyExpenses(transactions, year, month) {
  const mm = String(month).padStart(2, "0");
  const prefix = `${year}-${mm}`;
  return transactions
    .filter((t) => t.type === "Expense" && t.date.startsWith(prefix))
    .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Generates an insight message comparing current-month vs previous-month expenses.
 * Uses today's date to determine current/previous months.
 * @param {Array} transactions
 * @returns {string}
 */
export function getInsightMessage(transactions) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // 1-indexed

  let prevYear = currentYear;
  let prevMonth = currentMonth - 1;
  if (prevMonth === 0) {
    prevMonth = 12;
    prevYear = currentYear - 1;
  }

  const current = getMonthlyExpenses(transactions, currentYear, currentMonth);
  const previous = getMonthlyExpenses(transactions, prevYear, prevMonth);

  if (current === 0 && previous === 0) {
    return "Insufficient data for monthly comparison.";
  }

  if (previous === 0) {
    return "Insufficient data for monthly comparison.";
  }

  if (current > previous) {
    const pct = Math.round(((current - previous) / previous) * 100);
    const topCategory = getHighestSpendingCategory(
      transactions.filter((t) => {
        const mm = String(currentMonth).padStart(2, "0");
        return (
          t.type === "Expense" &&
          t.date.startsWith(`${currentYear}-${mm}`)
        );
      })
    );
    const category = topCategory ? topCategory.category : "Unknown";
    return `You spent ${pct}% more on ${category} this month.`;
  }

  // current <= previous and previous > 0
  const pct = Math.round(((previous - current) / previous) * 100);
  return `You spent ${pct}% less this month compared to last month.`;
}

/**
 * Filters transactions by search query (case-insensitive on category or description)
 * and by type filter ("All" | "Income" | "Expense").
 * @param {Array} transactions
 * @param {string} searchQuery
 * @param {string} typeFilter
 * @returns {Array}
 */
export function filterTransactions(transactions, searchQuery, typeFilter) {
  const query = searchQuery.toLowerCase();
  return transactions.filter((t) => {
    const matchesType = typeFilter === "All" || t.type === typeFilter;
    const matchesSearch =
      query === "" ||
      t.category.toLowerCase().includes(query) ||
      t.description.toLowerCase().includes(query);
    return matchesType && matchesSearch;
  });
}

/**
 * Returns a NEW array sorted descending by the given field.
 * sortBy: "date" | "amount"
 * Does NOT mutate the input array.
 * @param {Array} transactions
 * @param {"date"|"amount"} sortBy
 * @returns {Array}
 */
export function sortTransactions(transactions, sortBy) {
  return [...transactions].sort((a, b) => {
    if (sortBy === "date") {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    }
    // amount
    return b.amount - a.amount;
  });
}
