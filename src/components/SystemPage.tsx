'use client';

import { useTheme } from '@/hooks/useTheme';
import { GlassCard, DeviceCard } from './Dashboard';

const subsystems = [
  { id: 'ai-host', name: 'AI Host', icon: '🤖', status: 'Online', items: ['Power ON', 'Screen Active', 'Voice Ready'] },
  { id: 'lighting', name: 'Lighting & Blinds', icon: '💡', status: '4 zones active', items: ['Living Room', 'Bedroom', 'Bathroom', 'Outdoor'] },
  { id: 'climate', name: 'Climate', icon: '🌡', status: 'Cooling 72°F', items: ['AC Mode: Cool', 'Fan: Auto', 'Vent Fans: Off'] },
  { id: 'energy', name: 'Energy', icon: '⚡', status: '78% — Solar 120W', items: ['Main: 78%', '12V: 95%', 'Solar: 120W', 'DCDC: Auto'] },
  { id: 'water', name: 'Water System', icon: '💧', status: 'Fresh 62%', items: ['Fresh: 62%', 'Gray: 35%', 'Pump: ON', 'RO: Active'] },
  { id: 'facilities', name: 'RV Facilities', icon: '🔧', status: 'Camp Ready', items: ['Awning: Out', 'Steps: Out', 'Jacks: Down', 'Table: Mid'] },
  { id: 'appliances', name: 'Appliances', icon: '🔌', status: '3 active', items: ['Fridge: ON', 'Heater: ON', 'Purifier: ON'] },
  { id: 'automation', name: 'Automation', icon: '🔗', status: '2 active rules', items: ['Rain: Auto-retract', 'Battery: Auto DCDC'] },
];

export function SystemPage() {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div className="text-xl font-bold" style={{ color: c.text }}>System Console</div>
        <div className="text-xs px-3 py-1 rounded-full" style={{ background: c.accentDim, color: c.accent }}>
          All Systems Operational
        </div>
      </div>

      {/* Energy Detail (expanded) */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold" style={{ color: c.text }}>⚡ Energy Management</div>
          <div className="text-xs" style={{ color: c.statusOk }}>Healthy</div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold" style={{ color: c.statusOk }}>78%</div>
            <div className="text-xs mt-1" style={{ color: c.textMuted }}>110V Battery</div>
            <div className="w-full h-2 rounded-full mt-2" style={{ background: c.surface }}>
              <div className="h-2 rounded-full" style={{ width: '78%', background: c.statusOk }} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold" style={{ color: c.statusOk }}>95%</div>
            <div className="text-xs mt-1" style={{ color: c.textMuted }}>12V Battery</div>
            <div className="w-full h-2 rounded-full mt-2" style={{ background: c.surface }}>
              <div className="h-2 rounded-full" style={{ width: '95%', background: c.statusOk }} />
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold" style={{ color: c.accent }}>120W</div>
            <div className="text-xs mt-1" style={{ color: c.textMuted }}>Solar Input</div>
            <div className="text-xs" style={{ color: c.statusOk }}>MPPT Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: c.text }}>~6h</div>
            <div className="text-xs mt-1" style={{ color: c.textMuted }}>To Full Charge</div>
            <div className="text-xs" style={{ color: c.textMuted }}>Solar + Shore</div>
          </div>
        </div>

        {/* Charging/Discharging */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="flex items-center gap-2 p-2 rounded-lg" style={{ background: c.surface }}>
            <span className="text-sm">🔋</span>
            <div>
              <div className="text-xs font-medium" style={{ color: c.text }}>Charging</div>
              <div className="text-xs" style={{ color: c.statusOk }}>Solar 120W + Shore</div>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg" style={{ background: c.surface }}>
            <span className="text-sm">📤</span>
            <div>
              <div className="text-xs font-medium" style={{ color: c.text }}>DCDC</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Auto: ON below 20%</div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Sub-system Grid */}
      <div className="grid grid-cols-2 gap-3">
        {subsystems.filter(s => s.id !== 'energy').map((sys) => (
          <GlassCard key={sys.id}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{sys.icon}</span>
                <span className="text-sm font-medium" style={{ color: c.text }}>{sys.name}</span>
              </div>
              <span className="text-xs" style={{ color: c.statusOk }}>{sys.status}</span>
            </div>
            <div className="space-y-1">
              {sys.items.map((item) => (
                <div key={item} className="text-xs" style={{ color: c.textMuted }}>• {item}</div>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
