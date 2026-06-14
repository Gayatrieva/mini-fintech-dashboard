import { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { SummaryCards } from '../components/SummaryCards';
import { ExpenseChart } from '../components/ExpenseChart';
import { InsightCard } from '../components/InsightCard';
import { TransactionForm } from '../components/TransactionForm';
import { FilterBar } from '../components/FilterBar';
import { TransactionList } from '../components/TransactionList';
import { Modal } from '../components/Modal';

export function Dashboard() {
  const { filteredTransactions, summary, insight } = useTransactions();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="dashboard">

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>
            Finance Dashboard
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)' }}>
            Track your income and expenses
          </p>
        </div>
        <button
          id="open-add-transaction"
          className="btn-add"
          onClick={() => setModalOpen(true)}
        >
          <span style={{ fontSize: '18px', lineHeight: 1 }}>+</span>
          Add Transaction
        </button>
      </div>

      {/* Summary Cards */}
      <SummaryCards summary={summary} />

      {/* Middle: Chart + Insight (form moved to modal) */}
      <div className="dashboard-middle">
        <div className="dashboard-chart">
          <ExpenseChart summary={summary} />
        </div>
        <div className="dashboard-insight" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <InsightCard insight={insight} />
          {/* Quick stats panel */}
          <div className="glass-card" style={{ padding: '18px 20px' }}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '14px' }}>
              Quick Stats
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Total Transactions', value: summary.transactionCount },
                { label: 'Income Entries',     value: summary.incomeCount },
                { label: 'Expense Entries',    value: summary.expenseCount },
                { label: 'Savings Rate',       value: `${summary.savingsRate.toFixed(1)}%` },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{label}</span>
                  <span className="font-mono" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filter + List */}
      <FilterBar />
      <TransactionList transactions={filteredTransactions} />

      {/* Add Transaction Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Transaction"
      >
        <TransactionForm onSuccess={() => setModalOpen(false)} />
      </Modal>
    </main>
  );
}
