import type { Transaction, Summary, Category, CategoryBreakdownEntry } from '../types/transaction';

export function calculateSummary(transactions: Transaction[]): Summary {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const savingsRate =
    totalIncome > 0
      ? Math.max(0, Math.min(100, ((totalIncome - totalExpense) / totalIncome) * 100))
      : 0;

  // Aggregate expenses by category
  const expenseByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] ?? 0) + t.amount;
      return acc;
    }, {});

  const entries = Object.entries(expenseByCategory);
  let topExpenseCategory: Category | null = null;
  let topExpenseCategoryAmount = 0;

  if (entries.length > 0) {
    const [cat, amt] = entries.reduce((max, cur) => (cur[1] > max[1] ? cur : max));
    topExpenseCategory = cat as Category;
    topExpenseCategoryAmount = amt;
  }

  const categoryBreakdown: CategoryBreakdownEntry[] = Object.entries(expenseByCategory)
    .map(([cat, amount]) => ({ category: cat as Category, amount }))
    .sort((a, b) => b.amount - a.amount);

  return {
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    topExpenseCategory,
    topExpenseCategoryAmount,
    transactionCount: transactions.length,
    expenseCount: transactions.filter((t) => t.type === 'expense').length,
    incomeCount: transactions.filter((t) => t.type === 'income').length,
    categoryBreakdown,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
