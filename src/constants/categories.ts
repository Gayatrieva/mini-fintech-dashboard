import type { Category, TransactionType } from '../types/transaction';

export const EXPENSE_CATEGORIES: readonly Category[] = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Entertainment',
  'Health',
  'Utilities',
  'Rent',
  'Education',
  'Travel',
  'Other Expense',
] as const;

export const INCOME_CATEGORIES: readonly Category[] = [
  'Salary',
  'Freelance',
  'Investment',
  'Business',
  'Gift',
  'Other Income',
] as const;

export function getCategoriesForType(type: TransactionType): readonly Category[] {
  return type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
}
