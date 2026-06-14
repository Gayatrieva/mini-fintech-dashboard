import { useState, type FormEvent } from 'react';
import { useFinance } from '../context/FinanceContext';
import { getCategoriesForType } from '../constants/categories';
import type { Category, TransactionType } from '../types/transaction';

interface FormErrors { amount?: string; category?: string; date?: string; }

const todayStr = () => new Date().toISOString().slice(0, 10);

const input: React.CSSProperties = {
  width: '100%',
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  color: 'var(--text)',
  padding: '9px 12px',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s',
  fontFamily: 'inherit',
};

const label: React.CSSProperties = {
  display: 'block',
  fontSize: '11px',
  fontWeight: 600,
  color: 'var(--muted)',
  marginBottom: '6px',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
};

const field: React.CSSProperties = { marginBottom: '18px' };
const err: React.CSSProperties = { fontSize: '12px', color: 'var(--expense)', marginTop: '5px' };

interface TransactionFormProps {
  onSuccess?: () => void;
}

export function TransactionForm({ onSuccess }: TransactionFormProps) {
  const { addTransaction } = useFinance();

  const [amount, setAmount]     = useState('');
  const [type, setType]         = useState<TransactionType>('expense');
  const [category, setCategory] = useState<Category | ''>('');
  const [date, setDate]         = useState(todayStr());
  const [note, setNote]         = useState('');
  const [errors, setErrors]     = useState<FormErrors>({});

  const categories = getCategoriesForType(type);

  const handleTypeChange = (t: TransactionType) => { setType(t); setCategory(''); };

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    const n = parseFloat(amount);
    if (!amount || isNaN(n) || n <= 0) e.amount = 'Enter a valid amount greater than 0.';
    if (!category) e.category = 'Please select a category.';
    if (!date) e.date = 'Date is required.';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    addTransaction({
      id: crypto.randomUUID(),
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      type,
      category: category as Category,
      date,
      note: note.trim() || undefined,
      createdAt: new Date().toISOString(),
    });
    setAmount(''); setType('expense'); setCategory('');
    setDate(todayStr()); setNote('');
    onSuccess?.();
  };

  const isIncome = type === 'income';
  const typeColor = isIncome ? 'var(--income)' : 'var(--expense)';

  return (
    <form onSubmit={handleSubmit} noValidate>

      {/* Type toggle */}
      <div style={field}>
        <span style={label}>Type</span>
        <div style={{ display: 'flex', gap: '10px' }}>
          {(['expense', 'income'] as TransactionType[]).map((t) => {
            const active = type === t;
            const color = t === 'income' ? 'var(--income)' : 'var(--expense)';
            return (
              <button
                key={t}
                type="button"
                onClick={() => handleTypeChange(t)}
                style={{
                  flex: 1,
                  padding: '9px',
                  borderRadius: '8px',
                  border: `1px solid ${active ? color : 'var(--border)'}`,
                  background: active ? `rgba(${t === 'income' ? '0,196,140' : '255,77,109'},0.12)` : 'transparent',
                  color: active ? color : 'var(--muted)',
                  fontWeight: 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  fontFamily: 'inherit',
                }}
              >
                {t === 'income' ? '↑ Income' : '↓ Expense'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Amount */}
      <div style={field}>
        <label htmlFor="txn-amount" style={label}>Amount (₹)</label>
        <input
          id="txn-amount"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            ...input,
            fontFamily: 'JetBrains Mono, monospace',
            borderColor: errors.amount ? 'var(--expense)' : 'var(--border)',
          }}
          onFocus={e => e.currentTarget.style.borderColor = typeColor}
          onBlur={e => e.currentTarget.style.borderColor = errors.amount ? 'var(--expense)' : 'var(--border)'}
        />
        {errors.amount && <p style={err}>{errors.amount}</p>}
      </div>

      {/* Category */}
      <div style={field}>
        <label htmlFor="txn-category" style={label}>Category</label>
        <select
          id="txn-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          style={{
            ...input,
            cursor: 'pointer',
            borderColor: errors.category ? 'var(--expense)' : 'var(--border)',
            colorScheme: 'dark',
          }}
          onFocus={e => e.currentTarget.style.borderColor = typeColor}
          onBlur={e => e.currentTarget.style.borderColor = errors.category ? 'var(--expense)' : 'var(--border)'}
        >
          <option value="" disabled>Select category…</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.category && <p style={err}>{errors.category}</p>}
      </div>

      {/* Date */}
      <div style={field}>
        <label htmlFor="txn-date" style={label}>Date</label>
        <input
          id="txn-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            ...input,
            colorScheme: 'dark',
            borderColor: errors.date ? 'var(--expense)' : 'var(--border)',
          }}
          onFocus={e => e.currentTarget.style.borderColor = typeColor}
          onBlur={e => e.currentTarget.style.borderColor = errors.date ? 'var(--expense)' : 'var(--border)'}
        />
        {errors.date && <p style={err}>{errors.date}</p>}
      </div>

      {/* Note */}
      <div style={field}>
        <label htmlFor="txn-note" style={label}>
          Note <span style={{ color: 'var(--dim)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span>
        </label>
        <textarea
          id="txn-note"
          rows={2}
          placeholder="e.g. Monthly groceries"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{ ...input, resize: 'vertical', lineHeight: '1.5' }}
          onFocus={e => e.currentTarget.style.borderColor = typeColor}
          onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
        />
      </div>

      <button
        type="submit"
        style={{
          width: '100%',
          padding: '11px',
          borderRadius: '8px',
          border: 'none',
          background: typeColor,
          color: '#fff',
          fontWeight: 700,
          fontSize: '14px',
          cursor: 'pointer',
          letterSpacing: '0.02em',
          fontFamily: 'inherit',
          transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        + Add {isIncome ? 'Income' : 'Expense'}
      </button>
    </form>
  );
}
