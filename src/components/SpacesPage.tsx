'use client';

import { useTheme } from '@/hooks/useTheme';
import { GlassCard, DeviceCard } from './Dashboard';

const spaces = [
  {
    id: 'living',
    name: 'Living Room',
    icon: '🛋',
    temp: '72°F',
    devices: [
      { icon: '💡', label: 'Main Light', state: 'on' as const, value: '70%' },
      { icon: '💡', label: 'Ambient', state: 'on' as const, value: 'Warm 40%' },
      { icon: '📺', label: 'TV', state: 'off' as const },
      { icon: '🌬', label: 'Vent Fan', state: 'off' as const },
    ],
    scenes: ['Movie Night', 'Reading', 'Sleep'],
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    icon: '🛏',
    temp: '70°F',
    devices: [
      { icon: '💡', label: 'Main Light', state: 'off' as const },
      { icon: '💡', label: 'Ambient', state: 'off' as const },
      { icon: '❄', label: 'Winter Vent', state: 'off' as const },
    ],
    scenes: ['Sleep', 'Morning'],
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    icon: '🚿',
    temp: '73°F',
    devices: [
      { icon: '💡', label: 'Light', state: 'on' as const },
      { icon: '🌬', label: 'Exhaust Fan', state: 'on' as const, value: 'Low' },
      { icon: '🔥', label: 'Water Heater', state: 'on' as const, value: '120°F' },
    ],
    scenes: ['Bath Ready'],
  },
  {
    id: 'kitchen',
    name: 'Kitchen / Bar',
    icon: '🍳',
    temp: '72°F',
    devices: [
      { icon: '💡', label: 'Bar Light', state: 'on' as const },
      { icon: '❄', label: 'Fridge', state: 'on' as const, value: '37°F' },
      { icon: '💨', label: 'Range Hood', state: 'off' as const },
      { icon: '🔵', label: 'Induction', state: 'off' as const },
      { icon: '💧', label: 'RO Purifier', state: 'on' as const, value: 'TDS: 12' },
    ],
    scenes: ['Cooking'],
  },
  {
    id: 'outdoor',
    name: 'Outdoor',
    icon: '⛺',
    temp: '88°F',
    devices: [
      { icon: '☂', label: 'Awning', state: 'on' as const, value: 'Extended' },
      { icon: '🪜', label: 'Steps', state: 'on' as const, value: 'Extended' },
      { icon: '🔧', label: 'Jacks', state: 'on' as const, value: 'Down' },
    ],
    scenes: ['Camp Setup', 'Break Camp'],
  },
];

export function SpacesPage() {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      <div className="text-xl font-bold" style={{ color: c.text }}>Spaces</div>

      {/* Space Tabs */}
      <div className="flex gap-2">
        {spaces.map((space) => (
          <button
            key={space.id}
            className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
            style={{
              background: space.id === 'living' ? c.accentDim : c.surface,
              color: space.id === 'living' ? c.accent : c.textMuted,
              border: `1px solid ${space.id === 'living' ? c.accent : c.cardBorder}`,
            }}
          >
            {space.icon} {space.name}
          </button>
        ))}
      </div>

      {/* Active Space Detail */}
      {spaces.filter(s => s.id === 'living').map((space) => (
        <div key={space.id} className="space-y-4">
          {/* Space Status */}
          <div className="grid grid-cols-3 gap-4">
            <GlassCard>
              <div className="text-xs mb-1" style={{ color: c.textMuted }}>Temperature</div>
              <div className="text-2xl font-bold" style={{ color: c.text }}>{space.temp}</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Humidity 45%</div>
            </GlassCard>
            <GlassCard>
              <div className="text-xs mb-1" style={{ color: c.textMuted }}>Active Devices</div>
              <div className="text-2xl font-bold" style={{ color: c.accent }}>
                {space.devices.filter(d => d.state === 'on').length}/{space.devices.length}
              </div>
              <div className="text-xs" style={{ color: c.textMuted }}>Online</div>
            </GlassCard>
            <GlassCard>
              <div className="text-xs mb-1" style={{ color: c.textMuted }}>Related Scenes</div>
              <div className="flex gap-2 mt-2">
                {space.scenes.map((s) => (
                  <span key={s} className="text-xs px-2 py-1 rounded-lg" style={{ background: c.accentDim, color: c.accent }}>
                    {s}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Device Grid */}
          <div>
            <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Devices</div>
            <div className="grid grid-cols-3 gap-3">
              {space.devices.map((device) => (
                <DeviceCard key={device.label} {...device} />
              ))}
            </div>
          </div>

          {/* System Deep Dive Entry */}
          <GlassCard className="flex items-center justify-between cursor-pointer" style={{ background: c.accentDim }}>
            <div>
              <div className="text-sm font-medium" style={{ color: c.accent }}>System Console</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Advanced controls for living room devices</div>
            </div>
            <span style={{ color: c.accent }}>→</span>
          </GlassCard>
        </div>
      ))}
    </div>
  );
}
