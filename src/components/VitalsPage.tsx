'use client';

import { useTheme } from '@/hooks/useTheme';
import { GlassCard } from './Dashboard';

export function VitalsPage() {
  const { theme } = useTheme();
  const c = theme.colors;

  const healthScore = 87;
  const alerts = [
    { severity: 'warning', msg: 'RO filter at 28% — replacement recommended within 2 weeks', time: '2h ago' },
    { severity: 'info', msg: 'Gray water at 35% — no action needed yet', time: '4h ago' },
    { severity: 'info', msg: 'Scheduled maintenance: Water system check in 5 days', time: '1d ago' },
  ];

  const maintenanceItems = [
    { name: 'RO Filter', value: '28%', status: 'warning' as const },
    { name: 'TDS Reading', value: '12 ppm', status: 'ok' as const },
    { name: 'UV Sterilization', value: 'Active', status: 'ok' as const },
    { name: 'Water Circuit Sterilization', value: 'Last: 3 days ago', status: 'ok' as const },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      <div className="text-xl font-bold" style={{ color: c.text }}>Vitals — System Health</div>

      {/* Health Score */}
      <div className="grid grid-cols-3 gap-4">
        <GlassCard className="flex flex-col items-center justify-center">
          <div className="text-5xl font-bold" style={{ color: healthScore > 80 ? c.statusOk : c.statusWarn }}>
            {healthScore}
          </div>
          <div className="text-sm mt-1" style={{ color: c.textMuted }}>Health Score</div>
          <div className="text-xs mt-2 px-2 py-1 rounded-full" style={{ background: c.accentDim, color: c.accent }}>
            Good
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-xs font-semibold mb-2" style={{ color: c.textMuted }}>Alert Summary</div>
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: c.statusError }}>0</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Critical</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: c.statusWarn }}>1</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Warning</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: c.accent }}>2</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Info</div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-xs font-semibold mb-2" style={{ color: c.textMuted }}>Quick Status</div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>Water</span>
              <span style={{ color: c.statusOk }}>OK</span>
            </div>
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>Energy</span>
              <span style={{ color: c.statusOk }}>Good</span>
            </div>
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>Climate</span>
              <span style={{ color: c.statusOk }}>Normal</span>
            </div>
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>Devices</span>
              <span style={{ color: c.statusWarn }}>1 attention</span>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Recent Alerts */}
      <div>
        <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Recent Alerts</div>
        <div className="space-y-2">
          {alerts.map((alert, i) => (
            <GlassCard key={i} className="flex items-start gap-3">
              <span className="text-lg">{alert.severity === 'warning' ? '⚠️' : 'ℹ️'}</span>
              <div className="flex-1">
                <div className="text-sm" style={{ color: c.text }}>{alert.msg}</div>
                <div className="text-xs mt-1" style={{ color: c.textMuted }}>{alert.time}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Maintenance */}
      <div>
        <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Maintenance & Lifespan</div>
        <div className="grid grid-cols-2 gap-3">
          {maintenanceItems.map((item) => (
            <GlassCard key={item.name} className="flex items-center justify-between">
              <span className="text-sm" style={{ color: c.text }}>{item.name}</span>
              <span className="text-sm font-medium" style={{
                color: item.status === 'ok' ? c.statusOk : c.statusWarn
              }}>
                {item.value}
              </span>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
