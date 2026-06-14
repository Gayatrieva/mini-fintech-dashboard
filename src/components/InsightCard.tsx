import type { Insight } from '../utils/insights';

interface InsightCardProps { insight: Insight; }

const CONFIG = {
  warning: { cls: 'insight-warning', iconColor: '#F59E0B', icon: '⚠', label: 'Warning' },
  success: { cls: 'insight-success', iconColor: 'var(--income)', icon: '✓', label: 'Great' },
  info:    { cls: 'insight-info',    iconColor: 'var(--accent)', icon: 'ℹ', label: 'Insight' },
} as const;

export function InsightCard({ insight }: InsightCardProps) {
  const cfg = CONFIG[insight.type];
  return (
    <div
      className={`glass-card ${cfg.cls}`}
      style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}
    >
      <div
        style={{
          width: '34px',
          height: '34px',
          borderRadius: '8px',
          background: `${cfg.iconColor}1A`,
          border: `1px solid ${cfg.iconColor}33`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
          color: cfg.iconColor,
          flexShrink: 0,
          fontWeight: 700,
        }}
      >
        {cfg.icon}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', fontWeight: 700, color: cfg.iconColor, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {cfg.label}
          </span>
        </div>
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.4 }}>
          {insight.title}
        </span>
        <span style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
          {insight.message}
        </span>
      </div>
    </div>
  );
}
