import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import type { Transaction } from '../types/transaction';
import type { Summary } from '../types/transaction';
import { calculateSummary } from '../utils/calculations';
import { generateInsight, type Insight } from '../utils/insights';

interface UseTransactionsResult {
  filteredTransactions: Transaction[];
  summary: Summary;
  insight: Insight;
}

export function useTransactions(): UseTransactionsResult {
  const { transactions, filterState } = useFinance();

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      // Filter by type
      if (filterState.type !== 'all' && t.type !== filterState.type) return false;

      // Filter by category
      if (filterState.category !== 'all' && t.category !== filterState.category) return false;

      // Filter by date range (both bounds optional)
      if (filterState.dateFrom && t.date < filterState.dateFrom) return false;
      if (filterState.dateTo && t.date > filterState.dateTo) return false;

      // Filter by search (matches note or category, case-insensitive)
      if (filterState.search.trim()) {
        const needle = filterState.search.toLowerCase();
        const inNote = t.note?.toLowerCase().includes(needle) ?? false;
        const inCategory = t.category.toLowerCase().includes(needle);
        if (!inNote && !inCategory) return false;
      }

      return true;
    });
  }, [transactions, filterState]);

  // Summary and insight operate on the FULL transaction list so they always
  // reflect the user's true financial picture regardless of active filters.
  const summary = useMemo(() => calculateSummary(transactions), [transactions]);

  const insight = useMemo(
    () => generateInsight(transactions, summary),
    [transactions, summary]
  );

  return { filteredTransactions, summary, insight };
}
