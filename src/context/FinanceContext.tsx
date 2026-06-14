import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { FilterState, Transaction } from '../types/transaction';
import {
  getTransactions,
  saveTransactions,
} from '../services/localStorageService';

// ─── Default filter ───────────────────────────────────────────────────────────

const DEFAULT_FILTER: FilterState = {
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
  search: '',
};

// ─── Context shape ────────────────────────────────────────────────────────────

interface FinanceContextValue {
  transactions: Transaction[];
  filterState: FilterState;
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setFilter: (patch: Partial<FilterState>) => void;
  clearFilters: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const FinanceContext = createContext<FinanceContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    getTransactions()
  );
  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTER);

  // Sync to localStorage whenever transactions change
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = useCallback((transaction: Transaction) => {
    setTransactions((prev) => [...prev, transaction]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setFilter = useCallback((patch: Partial<FilterState>) => {
    setFilterState((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilterState(DEFAULT_FILTER);
  }, []);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        filterState,
        addTransaction,
        deleteTransaction,
        setFilter,
        clearFilters,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useFinance(): FinanceContextValue {
  const ctx = useContext(FinanceContext);
  if (!ctx) {
    throw new Error('useFinance must be used within a <FinanceProvider>.');
  }
  return ctx;
}
