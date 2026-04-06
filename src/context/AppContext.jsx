import { createContext, useContext, useState, useEffect } from "react";
import { mockTransactions } from "../data/mockData.js";

export const AppContext = createContext(null);

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch {
    // localStorage unavailable or parse error
  }
  return fallback;
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage unavailable
  }
}

function validateTransaction(tx, requireId = true) {
  if (requireId && (!tx.id || typeof tx.id !== "string" || tx.id.trim() === "")) {
    throw new Error("id is required and must be a non-empty string");
  }
  if (tx.date !== undefined && (typeof tx.date !== "string" || tx.date.trim() === "")) {
    throw new Error("date must be a non-empty string");
  }
  if (requireId && (tx.date === undefined || tx.date === null)) {
    throw new Error("date is required");
  }
  if (tx.amount !== undefined) {
    if (typeof tx.amount !== "number" || tx.amount <= 0) {
      throw new Error("amount must be a positive number");
    }
  } else if (requireId) {
    throw new Error("amount is required");
  }
  if (tx.category !== undefined && (typeof tx.category !== "string" || tx.category.trim() === "")) {
    throw new Error("category must be a non-empty string");
  }
  if (requireId && (tx.category === undefined || tx.category === null)) {
    throw new Error("category is required");
  }
  if (tx.type !== undefined && tx.type !== "Income" && tx.type !== "Expense") {
    throw new Error('type must be "Income" or "Expense"');
  }
  if (requireId && (tx.type === undefined || tx.type === null)) {
    throw new Error("type is required");
  }
  if (tx.description !== undefined && (typeof tx.description !== "string" || tx.description.trim() === "")) {
    throw new Error("description must be a non-empty string");
  }
  if (requireId && (tx.description === undefined || tx.description === null)) {
    throw new Error("description is required");
  }
}

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage("finance_transactions", mockTransactions)
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [role, setRole] = useState("Viewer");
  const [darkMode, setDarkMode] = useState(() =>
    loadFromStorage("finance_darkMode", false)
  );

  useEffect(() => {
    saveToStorage("finance_transactions", transactions);
  }, [transactions]);

  useEffect(() => {
    saveToStorage("finance_darkMode", darkMode);
  }, [darkMode]);

  function addTransaction(tx) {
    validateTransaction(tx, true);
    setTransactions((prev) => [...prev, tx]);
  }

  function updateTransaction(id, updates) {
    validateTransaction(updates, false);
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  return (
    <AppContext.Provider
      value={{
        transactions,
        searchQuery,
        typeFilter,
        role,
        darkMode,
        addTransaction,
        updateTransaction,
        setSearchQuery,
        setTypeFilter,
        setRole,
        toggleDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (ctx === null) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return ctx;
}
