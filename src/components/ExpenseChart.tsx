import {
  PieChart, Pie, Cell, Tooltip, Legend,
  ResponsiveContainer, type TooltipProps,
} from 'recharts';
import type { Summary } from '../types/transaction';
import { formatCurrency } from '../utils/calculations';

interface ExpenseChartProps { summary: Summary; }

const COLORS = ['#5B4EFF','#00C48C','#F59E0B','#FF4D6D','#A78BFA','#38BDF8','#34D399','#FB923C'];

function CustomTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div style={{
      background: 'var(--card)',
      border: '1px solid var(--border-light)',
      borderRadius: '8px',
      padding: '10px 14px',
      fontSize: '13px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    }}>
      <div style={{ color: 'var(--text)', fontWeight: 600, marginBottom: '4px' }}>{name}</div>
      <div className="font-mono" style={{ color: 'var(--muted)' }}>{formatCurrency(value ?? 0)}</div>
    </div>
  );
}

function CustomLegend({ payload }: { payload?: { value: string; color: string; payload: { amount: number } }[] }) {
  if (!payload) return null;
  return (
    <ul style={{ listStyle: 'none', margin: '14px 0 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '8px 18px', justifyContent: 'center' }}>
      {payload.map((e) => (
        <li key={e.value} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--muted)' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: e.color, display: 'inline-block', flexShrink: 0 }} />
          <span style={{ color: 'var(--text)' }}>{e.value}</span>
          <span className="font-mono" style={{ color: 'var(--dim)' }}>{formatCurrency(e.payload.amount)}</span>
        </li>
      ))}
    </ul>
  );
}

export function ExpenseChart({ summary }: ExpenseChartProps) {
  const { categoryBreakdown } = summary;
  return (
    <div className="glass-card" style={{ height: '100%' }}>
      <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '16px' }}>
        Expenses by Category
      </div>
      {categoryBreakdown.length === 0 ? (
        <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--dim)', fontSize: '14px' }}>
          No expense data yet
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={categoryBreakdown} dataKey="amount" nameKey="category"
              cx="50%" cy="50%" innerRadius={58} outerRadius={96} paddingAngle={3} strokeWidth={0}>
              {categoryBreakdown.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
