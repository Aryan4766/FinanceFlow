import { describe, it, expect, vi, afterEach } from "vitest";
import {
  getTotalIncome,
  getTotalExpenses,
  getTotalBalance,
  getExpensesByCategory,
  getBalanceTrend,
  getHighestSpendingCategory,
  getMonthlyExpenses,
  getInsightMessage,
  filterTransactions,
  sortTransactions,
} from "./helpers.js";

const txns = [
  { id: "1", date: "2026-03-01", amount: 1000, type: "Income", category: "Salary", description: "March salary" },
  { id: "2", date: "2026-03-05", amount: 200, type: "Expense", category: "Food", description: "Groceries" },
  { id: "3", date: "2026-03-10", amount: 300, type: "Expense", category: "Travel", description: "Train tickets" },
  { id: "4", date: "2026-03-15", amount: 500, type: "Income", category: "Freelance", description: "Project payment" },
  { id: "5", date: "2026-03-20", amount: 100, type: "Expense", category: "Food", description: "Restaurant dinner" },
];

// ─── getTotalIncome ───────────────────────────────────────────────────────────
describe("getTotalIncome", () => {
  it("sums all Income transactions", () => {
    expect(getTotalIncome(txns)).toBe(1500);
  });

  it("returns 0 for empty array", () => {
    expect(getTotalIncome([])).toBe(0);
  });

  it("returns 0 when no Income transactions exist", () => {
    const expenses = txns.filter((t) => t.type === "Expense");
    expect(getTotalIncome(expenses)).toBe(0);
  });
});

// ─── getTotalExpenses ─────────────────────────────────────────────────────────
describe("getTotalExpenses", () => {
  it("sums all Expense transactions", () => {
    expect(getTotalExpenses(txns)).toBe(600);
  });

  it("returns 0 for empty array", () => {
    expect(getTotalExpenses([])).toBe(0);
  });

  it("returns 0 when no Expense transactions exist", () => {
    const income = txns.filter((t) => t.type === "Income");
    expect(getTotalExpenses(income)).toBe(0);
  });
});

// ─── getTotalBalance ──────────────────────────────────────────────────────────
describe("getTotalBalance", () => {
  it("returns income minus expenses", () => {
    expect(getTotalBalance(txns)).toBe(900);
  });

  it("returns 0 for empty array", () => {
    expect(getTotalBalance([])).toBe(0);
  });

  it("can be negative when expenses exceed income", () => {
    const data = [
      { id: "a", date: "2026-01-01", amount: 100, type: "Income", category: "X", description: "" },
      { id: "b", date: "2026-01-02", amount: 300, type: "Expense", category: "Y", description: "" },
    ];
    expect(getTotalBalance(data)).toBe(-200);
  });
});

// ─── getExpensesByCategory ────────────────────────────────────────────────────
describe("getExpensesByCategory", () => {
  it("groups and sums expenses by category, sorted descending", () => {
    const result = getExpensesByCategory(txns);
    expect(result).toEqual([
      { category: "Food", total: 300 },
      { category: "Travel", total: 300 },
    ]);
    // Both are 300, order between them is stable but either can come first
    // Let's just check totals
    expect(result.find((r) => r.category === "Food").total).toBe(300);
    expect(result.find((r) => r.category === "Travel").total).toBe(300);
  });

  it("returns [] for empty array", () => {
    expect(getExpensesByCategory([])).toEqual([]);
  });

  it("returns [] when no expenses", () => {
    const income = txns.filter((t) => t.type === "Income");
    expect(getExpensesByCategory(income)).toEqual([]);
  });

  it("sorts by total descending", () => {
    const data = [
      { id: "a", date: "2026-01-01", amount: 50, type: "Expense", category: "A", description: "" },
      { id: "b", date: "2026-01-02", amount: 200, type: "Expense", category: "B", description: "" },
      { id: "c", date: "2026-01-03", amount: 100, type: "Expense", category: "A", description: "" },
    ];
    const result = getExpensesByCategory(data);
    // B=200 > A=150, so B should be first
    expect(result[0]).toEqual({ category: "B", total: 200 });
    expect(result[1]).toEqual({ category: "A", total: 150 });
    expect(result[0].total).toBeGreaterThanOrEqual(result[1].total);
  });
});

// ─── getBalanceTrend ──────────────────────────────────────────────────────────
describe("getBalanceTrend", () => {
  it("returns [] for empty array", () => {
    expect(getBalanceTrend([])).toEqual([]);
  });

  it("computes running cumulative balance grouped by date", () => {
    const data = [
      { id: "1", date: "2026-01-01", amount: 1000, type: "Income", category: "S", description: "" },
      { id: "2", date: "2026-01-01", amount: 200, type: "Expense", category: "F", description: "" },
      { id: "3", date: "2026-01-02", amount: 300, type: "Expense", category: "T", description: "" },
    ];
    const result = getBalanceTrend(data);
    expect(result).toEqual([
      { date: "2026-01-01", balance: 800 },
      { date: "2026-01-02", balance: 500 },
    ]);
  });

  it("sorts by date ascending before computing", () => {
    const data = [
      { id: "2", date: "2026-01-03", amount: 100, type: "Expense", category: "X", description: "" },
      { id: "1", date: "2026-01-01", amount: 500, type: "Income", category: "Y", description: "" },
    ];
    const result = getBalanceTrend(data);
    expect(result[0].date).toBe("2026-01-01");
    expect(result[0].balance).toBe(500);
    expect(result[1].date).toBe("2026-01-03");
    expect(result[1].balance).toBe(400);
  });

  it("does not mutate the input array", () => {
    const data = [
      { id: "2", date: "2026-01-03", amount: 100, type: "Expense", category: "X", description: "" },
      { id: "1", date: "2026-01-01", amount: 500, type: "Income", category: "Y", description: "" },
    ];
    const original = [...data];
    getBalanceTrend(data);
    expect(data).toEqual(original);
  });
});

// ─── getHighestSpendingCategory ───────────────────────────────────────────────
describe("getHighestSpendingCategory", () => {
  it("returns the category with the highest total", () => {
    const data = [
      { id: "a", date: "2026-01-01", amount: 50, type: "Expense", category: "Food", description: "" },
      { id: "b", date: "2026-01-02", amount: 300, type: "Expense", category: "Travel", description: "" },
    ];
    expect(getHighestSpendingCategory(data)).toEqual({ category: "Travel", total: 300 });
  });

  it("returns null for empty array", () => {
    expect(getHighestSpendingCategory([])).toBeNull();
  });

  it("returns null when no expenses", () => {
    const income = [{ id: "1", date: "2026-01-01", amount: 500, type: "Income", category: "S", description: "" }];
    expect(getHighestSpendingCategory(income)).toBeNull();
  });
});

// ─── getMonthlyExpenses ───────────────────────────────────────────────────────
describe("getMonthlyExpenses", () => {
  it("sums expenses for the given year/month", () => {
    expect(getMonthlyExpenses(txns, 2026, 3)).toBe(600);
  });

  it("returns 0 when no matching transactions", () => {
    expect(getMonthlyExpenses(txns, 2025, 1)).toBe(0);
  });

  it("handles single-digit months with padding", () => {
    const data = [
      { id: "1", date: "2026-01-15", amount: 100, type: "Expense", category: "X", description: "" },
    ];
    expect(getMonthlyExpenses(data, 2026, 1)).toBe(100);
  });

  it("ignores Income transactions", () => {
    const data = [
      { id: "1", date: "2026-03-01", amount: 1000, type: "Income", category: "S", description: "" },
      { id: "2", date: "2026-03-05", amount: 200, type: "Expense", category: "F", description: "" },
    ];
    expect(getMonthlyExpenses(data, 2026, 3)).toBe(200);
  });
});

// ─── getInsightMessage ────────────────────────────────────────────────────────
describe("getInsightMessage", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns insufficient data when both months are 0", () => {
    expect(getInsightMessage([])).toBe("Insufficient data for monthly comparison.");
  });

  it("returns insufficient data when previous month has no data", () => {
    // Mock date to 2026-03-15 so current=March, previous=February
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-03-15"));
    const data = [
      { id: "1", date: "2026-03-05", amount: 200, type: "Expense", category: "Food", description: "" },
    ];
    // previous (Feb) = 0, current (Mar) > 0 → insufficient
    expect(getInsightMessage(data)).toBe("Insufficient data for monthly comparison.");
  });

  it("returns 'spent X% more' when current > previous", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-15"));
    const data = [
      { id: "1", date: "2026-03-01", amount: 100, type: "Expense", category: "Food", description: "" },
      { id: "2", date: "2026-04-01", amount: 200, type: "Expense", category: "Food", description: "" },
    ];
    // previous=100, current=200 → 100% more, top category = Food
    expect(getInsightMessage(data)).toBe("You spent 100% more on Food this month.");
  });

  it("returns 'spent X% less' when current <= previous", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-15"));
    const data = [
      { id: "1", date: "2026-03-01", amount: 200, type: "Expense", category: "Food", description: "" },
      { id: "2", date: "2026-04-01", amount: 100, type: "Expense", category: "Food", description: "" },
    ];
    // previous=200, current=100 → 50% less
    expect(getInsightMessage(data)).toBe("You spent 50% less this month compared to last month.");
  });

  it("handles year boundary (January → December of previous year)", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-15"));
    const data = [
      { id: "1", date: "2025-12-01", amount: 100, type: "Expense", category: "Food", description: "" },
      { id: "2", date: "2026-01-01", amount: 200, type: "Expense", category: "Food", description: "" },
    ];
    expect(getInsightMessage(data)).toBe("You spent 100% more on Food this month.");
  });
});

// ─── filterTransactions ───────────────────────────────────────────────────────
describe("filterTransactions", () => {
  it("returns all when typeFilter=All and empty searchQuery", () => {
    expect(filterTransactions(txns, "", "All")).toHaveLength(txns.length);
  });

  it("filters by type", () => {
    const result = filterTransactions(txns, "", "Income");
    expect(result.every((t) => t.type === "Income")).toBe(true);
    expect(result).toHaveLength(2);
  });

  it("filters by search query on category (case-insensitive)", () => {
    const result = filterTransactions(txns, "food", "All");
    expect(result.every((t) => t.category.toLowerCase().includes("food"))).toBe(true);
  });

  it("filters by search query on description (case-insensitive)", () => {
    const result = filterTransactions(txns, "salary", "All");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  it("applies both search and type filter simultaneously", () => {
    const result = filterTransactions(txns, "food", "Expense");
    expect(result.every((t) => t.type === "Expense" && t.category.toLowerCase().includes("food"))).toBe(true);
  });

  it("returns empty array when nothing matches", () => {
    expect(filterTransactions(txns, "zzznomatch", "All")).toHaveLength(0);
  });
});

// ─── sortTransactions ─────────────────────────────────────────────────────────
describe("sortTransactions", () => {
  it("sorts by date descending", () => {
    const result = sortTransactions(txns, "date");
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i].date >= result[i + 1].date).toBe(true);
    }
  });

  it("sorts by amount descending", () => {
    const result = sortTransactions(txns, "amount");
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i].amount >= result[i + 1].amount).toBe(true);
    }
  });

  it("does not mutate the input array", () => {
    const original = [...txns];
    sortTransactions(txns, "date");
    expect(txns).toEqual(original);
  });

  it("returns a new array", () => {
    const result = sortTransactions(txns, "amount");
    expect(result).not.toBe(txns);
  });
});
