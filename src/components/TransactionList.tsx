import { useFinance } from '../context/FinanceContext';
import type { Transaction } from '../types/transaction';
import { formatCurrency, formatDate } from '../utils/calculations';

interface TransactionListProps { transactions: Transaction[]; }

function EmptyState({ hasAny }: { hasAny: boolean }) {
  return (
    <div style={{ padding: '52px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '32px', marginBottom: '12px', opacity: 0.3 }}>
        {hasAny ? '🔍' : '📭'}
      </div>
      <p style={{ margin: 0, color: 'var(--muted)', fontSize: '14px' }}>
        {hasAny
          ? 'No transactions match your filters.'
          : 'No transactions yet — click Add Transaction to get started.'}
      </p>
    </div>
  );
}

export function TransactionList({ transactions }: TransactionListProps) {
  const { transactions: all, deleteTransaction } = useFinance();

  const sorted = [...transactions].sort((a, b) =>
    b.date !== a.date ? b.date.localeCompare(a.date) : b.createdAt.localeCompare(a.createdAt)
  );

  return (
    <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '100px 1fr auto 32px',
        gap: '12px',
        padding: '10px 20px',
        borderBottom: '1px solid var(--border)',
        fontSize: '10px',
        fontWeight: 600,
        color: 'var(--dim)',
        letterSpacing: '0.07em',
        textTransform: 'uppercase',
      }}>
        <span>Date</span>
        <span>Category / Note</span>
        <span style={{ textAlign: 'right' }}>Amount</span>
        <span />
      </div>

      {/* Body */}
      {sorted.length === 0 ? (
        <EmptyState hasAny={all.length > 0} />
      ) : (
        <div style={{ maxHeight: '460px', overflowY: 'auto' }}>
          {sorted.map((txn, idx) => {
            const isIncome = txn.type === 'income';
            const color = isIncome ? 'var(--income)' : 'var(--expense)';
            const prefix = isIncome ? '+' : '−';

            return (
              <div
                key={txn.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr auto 32px',
                  gap: '12px',
                  padding: '13px 20px',
                  borderBottom: idx < sorted.length - 1 ? '1px solid rgba(30,45,69,0.5)' : 'none',
                  alignItems: 'center',
                  transition: 'background 0.12s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(30,45,69,0.3)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                {/* Date */}
                <span
                  className="font-mono"
                  title={formatDate(txn.date)}
                  style={{ fontSize: '11px', color: 'var(--muted)', whiteSpace: 'nowrap' }}
                >
                  {txn.date}
                </span>

                {/* Category + Note */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                  <span className="cat-badge" style={{ alignSelf: 'flex-start' }}>{txn.category}</span>
                  {txn.note && (
                    <span style={{
                      fontSize: '12px', color: 'var(--dim)',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }} title={txn.note}>
                      {txn.note}
                    </span>
                  )}
                </div>

                {/* Amount */}
                <span
                  className="font-mono"
                  style={{ fontSize: '14px', fontWeight: 700, color, textAlign: 'right', whiteSpace: 'nowrap' }}
                >
                  {prefix} {formatCurrency(txn.amount)}
                </span>

                {/* Delete */}
                <button
                  onClick={() => deleteTransaction(txn.id)}
                  title="Delete"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--dim)',
                    cursor: 'pointer',
                    fontSize: '18px',
                    lineHeight: 1,
                    padding: '2px 4px',
                    borderRadius: '4px',
                    transition: 'color 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--expense)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--dim)'}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      {sorted.length > 0 && (
        <div style={{
          padding: '8px 20px',
          borderTop: '1px solid var(--border)',
          fontSize: '11px',
          color: 'var(--dim)',
          textAlign: 'right',
        }}>
          {transactions.length} of {all.length} transaction{all.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
