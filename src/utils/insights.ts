import type { Transaction, Summary } from '../types/transaction';

export interface Insight {
  type: 'warning' | 'success' | 'info';
  title: string;
  message: string;
}

/** Returns the ISO date string (YYYY-MM-DD) for a given offset from today. */
function offsetDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

/** Sum of expenses for transactions whose date falls within [from, to] inclusive. */
function expenseBetween(transactions: Transaction[], from: string, to: string): number {
  return transactions
    .filter((t) => t.type === 'expense' && t.date >= from && t.date <= to)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function generateInsight(transactions: Transaction[], summary: Summary): Insight {
  const { totalIncome, totalExpense, savingsRate, topExpenseCategory, topExpenseCategoryAmount } =
    summary;

  // Rule 1: No transactions
  if (transactions.length === 0) {
    return {
      type: 'info',
      title: 'Nothing here yet',
      message: 'Add your first transaction to start tracking your finances.',
    };
  }

  // Rule 2: Expense exceeds income
  if (totalExpense > totalIncome) {
    return {
      type: 'warning',
      title: 'Overspending Alert',
      message: `You've spent ₹${(totalExpense - totalIncome).toLocaleString('en-IN')} more than you've earned. Review your expenses immediately.`,
    };
  }

  // Rule 3: Expense > 80% of income
  if (totalIncome > 0 && totalExpense / totalIncome > 0.8) {
    return {
      type: 'warning',
      title: 'High Spend Ratio',
      message: `You're spending ${((totalExpense / totalIncome) * 100).toFixed(1)}% of your income. Try to keep it under 80%.`,
    };
  }

  // Rule 4: Top category > 50% of total expense
  if (
    topExpenseCategory !== null &&
    totalExpense > 0 &&
    topExpenseCategoryAmount / totalExpense > 0.5
  ) {
    const pct = ((topExpenseCategoryAmount / totalExpense) * 100).toFixed(1);
    return {
      type: 'warning',
      title: 'Spending Concentration',
      message: `${pct}% of your expenses go to "${topExpenseCategory}". Consider diversifying to avoid budget shocks.`,
    };
  }

  // Rule 5: This week vs last week spending spike (>= 25% increase)
  const today = offsetDate(0);
  const thisWeekStart = offsetDate(6);   // last 7 days including today
  const lastWeekEnd = offsetDate(7);
  const lastWeekStart = offsetDate(13);  // the 7 days before that

  const thisWeekSpend = expenseBetween(transactions, thisWeekStart, today);
  const lastWeekSpend = expenseBetween(transactions, lastWeekStart, lastWeekEnd);

  if (lastWeekSpend > 0 && thisWeekSpend > lastWeekSpend * 1.25) {
    const increase = (((thisWeekSpend - lastWeekSpend) / lastWeekSpend) * 100).toFixed(1);
    return {
      type: 'warning',
      title: 'Spending Spike This Week',
      message: `Your spending is up ${increase}% compared to last week. Check for unusual purchases.`,
    };
  }

  // Rule 6: Savings rate >= 20%
  if (savingsRate >= 20) {
    return {
      type: 'success',
      title: 'Great Savings Rate!',
      message: `You're saving ${savingsRate.toFixed(1)}% of your income. Keep it up — you're building a healthy financial cushion.`,
    };
  }

  // Rule 7: Default
  return {
    type: 'info',
    title: 'Keep Tracking',
    message: 'Consistent tracking is the first step to financial clarity. Add transactions regularly to unlock deeper insights.',
  };
}
