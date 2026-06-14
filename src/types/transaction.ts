export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Food & Dining'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Health'
  | 'Utilities'
  | 'Rent'
  | 'Education'
  | 'Travel'
  | 'Other Expense'
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Business'
  | 'Gift'
  | 'Other Income';

export interface Transaction {
  id: string;
  amount: number;
  category: Category;
  type: TransactionType;
  date: string; // YYYY-MM-DD
  note?: string;
  createdAt: string; // ISO timestamp
}

export interface FilterState {
  type: TransactionType | 'all';
  category: Category | 'all';
  dateFrom: string; // YYYY-MM-DD
  dateTo: string;   // YYYY-MM-DD
  search: string;
}

export interface CategoryBreakdownEntry {
  category: Category;
  amount: number;
}

export interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  savingsRate: number; // percentage 0–100
  topExpenseCategory: Category | null;
  topExpenseCategoryAmount: number;
  transactionCount: number;
  expenseCount: number;
  incomeCount: number;
  categoryBreakdown: CategoryBreakdownEntry[]; // expenses only, sorted desc
}
