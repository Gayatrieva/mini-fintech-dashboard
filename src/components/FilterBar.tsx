import { useFinance } from '../context/FinanceContext';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories';
import type { TransactionType, Category } from '../types/transaction';

const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

const ctrl: React.CSSProperties = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  color: 'var(--text)',
  padding: '8px 10px',
  fontSize: '13px',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
  colorScheme: 'dark',
  fontFamily: 'inherit',
  transition: 'border-color 0.15s',
};

const lbl: React.CSSProperties = {
  display: 'block',
  fontSize: '10px',
  fontWeight: 600,
  color: 'var(--muted)',
  marginBottom: '5px',
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
};

export function FilterBar() {
  const { filterState, setFilter, clearFilters } = useFinance();

  const hasActiveFilters =
    filterState.type !== 'all' ||
    filterState.category !== 'all' ||
    filterState.dateFrom !== '' ||
    filterState.dateTo !== '' ||
    filterState.search !== '';

  return (
    <div className="glass-card" style={{ padding: '16px 20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>

        {/* Type */}
        <div style={{ minWidth: '130px', flex: '1 1 130px' }}>
          <span style={lbl}>Type</span>
          <select
            id="filter-type"
            value={filterState.type}
            onChange={(e) => setFilter({ type: e.target.value as TransactionType | 'all', category: 'all' })}
            style={{ ...ctrl, cursor: 'pointer' }}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Category */}
        <div style={{ minWidth: '170px', flex: '2 1 170px' }}>
          <span style={lbl}>Category</span>
          <select
            id="filter-category"
            value={filterState.category}
            onChange={(e) => setFilter({ category: e.target.value as Category | 'all' })}
            style={{ ...ctrl, cursor: 'pointer' }}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <option value="all">All Categories</option>
            {(filterState.type === 'income'
              ? INCOME_CATEGORIES
              : filterState.type === 'expense'
              ? EXPENSE_CATEGORIES
              : ALL_CATEGORIES
            ).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Date From */}
        <div style={{ minWidth: '145px', flex: '1 1 145px' }}>
          <span style={lbl}>From</span>
          <input
            id="filter-date-from"
            type="date"
            value={filterState.dateFrom}
            onChange={(e) => setFilter({ dateFrom: e.target.value })}
            style={ctrl}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
          />
        </div>

        {/* Date To */}
        <div style={{ minWidth: '145px', flex: '1 1 145px' }}>
          <span style={lbl}>To</span>
          <input
            id="filter-date-to"
            type="date"
            value={filterState.dateTo}
            onChange={(e) => setFilter({ dateTo: e.target.value })}
            style={ctrl}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
          />
        </div>

        {/* Clear */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <button
            id="filter-clear"
            onClick={clearFilters}
            style={{
              background: hasActiveFilters ? 'rgba(91,78,255,0.12)' : 'transparent',
              border: `1px solid ${hasActiveFilters ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: '8px',
              color: hasActiveFilters ? 'var(--accent-light)' : 'var(--muted)',
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              fontFamily: 'inherit',
              transition: 'all 0.15s',
            }}
          >
            {hasActiveFilters ? '✕ Clear Filters' : 'Clear Filters'}
          </button>
        </div>
      </div>
    </div>
  );
}
