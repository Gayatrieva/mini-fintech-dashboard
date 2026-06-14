import type { Transaction } from '../types/transaction';

const STORAGE_KEY = 'fintech_transactions_v1';

export function getTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Transaction[];
  } catch {
    console.error('[localStorageService] Failed to read transactions.');
    return [];
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    console.error('[localStorageService] Failed to save transactions.');
  }
}

export function addTransaction(transaction: Transaction): void {
  try {
    const existing = getTransactions();
    saveTransactions([...existing, transaction]);
  } catch {
    console.error('[localStorageService] Failed to add transaction.');
  }
}

export function deleteTransaction(id: string): void {
  try {
    const existing = getTransactions();
    saveTransactions(existing.filter((t) => t.id !== id));
  } catch {
    console.error('[localStorageService] Failed to delete transaction.');
  }
}
