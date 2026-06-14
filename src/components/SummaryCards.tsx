import type { Summary } from '../types/transaction';
import { formatCurrency } from '../utils/calculations';

interface SummaryCardsProps { summary: Summary; }

interface CardDef {
  id: string;
  label: string;
  value: string;
  valueColor: string;
  sub: string;
  accentClass: string;
  icon: string;
}

function SummaryCard({ id, label, value, valueColor, sub, accentClass, icon }: CardDef) {
  return (
    <div
      id={id}
      className={`glass-card ${accentClass}`}
      style={{ flex: '1 1 0', minWidth: '180px', display: 'flex', flexDirection: 'column', gap: '10px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
          {label}
        </span>
        <span style={{ fontSize: '18px', opacity: 0.5 }}>{icon}</span>
      </div>
      <span
        className="font-mono"
        style={{ fontSize: '20px', fontWeight: 700, color: valueColor, lineHeight: 1.2, wordBreak: 'break-all' }}
      >
        {value}
      </span>
      {sub && (
        <span style={{ fontSize: '12px', color: 'var(--dim)' }}>{sub}</span>
      )}
    </div>
  );
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const { totalIncome, totalExpense, balance, topExpenseCategory, topExpenseCategoryAmount, savingsRate, transactionCount } = summary;

  const cards: CardDef[] = [
    {
      id: 'card-total-income',
      label: 'Total Income',
      value: formatCurrency(totalIncome),
      valueColor: 'var(--income)',
      accentClass: 'summary-card-income',
      sub: `${summary.incomeCount} transaction${summary.incomeCount !== 1 ? 's' : ''}`,
      icon: '↑',
    },
    {
      id: 'card-total-expense',
      label: 'Total Expense',
      value: formatCurrency(totalExpense),
      valueColor: 'var(--expense)',
      accentClass: 'summary-card-expense',
      sub: `${summary.expenseCount} transaction${summary.expenseCount !== 1 ? 's' : ''}`,
      icon: '↓',
    },
    {
      id: 'card-net-balance',
      label: 'Net Balance',
      value: formatCurrency(balance),
      valueColor: balance >= 0 ? 'var(--income)' : 'var(--expense)',
      accentClass: balance >= 0 ? 'summary-card-balance-pos' : 'summary-card-balance-neg',
      sub: `Savings rate: ${savingsRate.toFixed(1)}%`,
      icon: balance >= 0 ? '✓' : '!',
    },
    {
      id: 'card-top-category',
      label: 'Top Spending',
      value: topExpenseCategory ?? '—',
      valueColor: topExpenseCategory ? 'var(--text)' : 'var(--dim)',
      accentClass: 'summary-card-category',
      sub: topExpenseCategory ? formatCurrency(topExpenseCategoryAmount) : `${transactionCount} total entries`,
      icon: '◈',
    },
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
      {cards.map((c) => <SummaryCard key={c.id} {...c} />)}
    </div>
  );
}
