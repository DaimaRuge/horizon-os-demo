'use client';

import { useTheme } from '@/hooks/useTheme';
import { Butler } from './Butler';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function GlassCard({ children, className = '', onClick, style }: GlassCardProps) {
  const { theme } = useTheme();
  return (
    <div
      className={`glass-card p-4 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      style={{ ...style }}
    >
      {children}
    </div>
  );
}

export function StatusCard({ icon, label, value, unit, color, subtitle }: {
  icon: string; label: string; value: string | number; unit?: string; color?: string; subtitle?: string;
}) {
  const { theme } = useTheme();
  const c = theme.colors;
  return (
    <div className="glass-card p-3">
      <div className="text-xs mb-1" style={{ color: c.textMuted }}>{label}</div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold" style={{ color: color || c.text }}>{icon} {value}</span>
        {unit && <span className="text-sm" style={{ color: c.textMuted }}>{unit}</span>}
      </div>
      {subtitle && <div className="text-xs mt-1" style={{ color: c.textMuted }}>{subtitle}</div>}
    </div>
  );
}

export function SceneCard({ icon, label, onClick }: { icon: string; label: string; onClick?: () => void }) {
  const { theme } = useTheme();
  const c = theme.colors;
  return (
    <button
      onClick={onClick}
      className="glass-card flex flex-col items-center gap-2 p-4 min-w-[100px] transition-all hover:scale-105"
      style={{ background: c.accentDim }}
    >
      <span className="text-3xl">{icon}</span>
      <span className="text-xs font-medium" style={{ color: c.text }}>{label}</span>
    </button>
  );
}

export function DeviceCard({ icon, label, state, value, onToggle }: {
  icon: string; label: string; state: 'on' | 'off'; value?: string; onToggle?: () => void;
}) {
  const { theme } = useTheme();
  const c = theme.colors;
  return (
    <div className="glass-card p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="text-sm font-medium" style={{ color: c.text }}>{label}</span>
        </div>
        <div className={`toggle-track ${state === 'on' ? 'active' : ''}`} onClick={onToggle}>
          <div className="toggle-thumb" />
        </div>
      </div>
      {value && <div className="text-xs" style={{ color: c.textMuted }}>{value}</div>}
    </div>
  );
}

export function MiniMusicBar() {
  const { theme } = useTheme();
  const c = theme.colors;
  return (
    <div className="glass-card p-3 flex items-center gap-3">
      <span className="text-lg">🎵</span>
      <div className="flex-1">
        <div className="text-sm font-medium" style={{ color: c.text }}>Sunset Playlist — Track 3</div>
        <div className="text-xs" style={{ color: c.textMuted }}>Ambient Road Trip</div>
      </div>
      <div className="flex gap-2">
        <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: c.surface }}>⏮</button>
        <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: c.accent, color: '#000' }}>▶</button>
        <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: c.surface }}>⏭</button>
      </div>
    </div>
  );
}

export function HomeDashboard() {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      {/* Butler Stage + Status Row */}
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-4">
        {/* Butler Main Stage */}
        <GlassCard className="flex flex-col items-center justify-center py-6">
          <Butler
            state="idle"
            size="large"
            message="Good evening! Ready for sunset at camp?"
          />
          <div className="mt-3 text-xs px-4 py-2 rounded-full" style={{ background: c.accentDim, color: c.accent }}>
            Press Space or say &quot;Hey Horizon&quot;
          </div>
        </GlassCard>

        {/* Environment Card */}
        <GlassCard>
          <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Environment</div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>Indoor</span>
              <span style={{ color: c.text }}>72°F • 45% Humidity</span>
            </div>
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>Outdoor</span>
              <span style={{ color: c.text }}>88°F • 30% Humidity</span>
            </div>
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>Air Quality</span>
              <span style={{ color: c.statusOk }}>PM2.5: Good</span>
            </div>
            <div className="flex justify-between text-xs">
              <span style={{ color: c.textMuted }}>CO₂</span>
              <span style={{ color: c.statusOk }}>420 ppm</span>
            </div>
          </div>
        </GlassCard>

        {/* RV Health */}
        <GlassCard>
          <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>RV Health</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: c.statusOk }}>🔋 78%</div>
              <div className="text-xs" style={{ color: c.textMuted }}>110V Battery</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: c.accent }}>💧 62%</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Fresh Water</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold" style={{ color: c.statusOk }}>⚡ 120W</div>
              <div className="text-xs" style={{ color: c.textMuted }}>Solar Input</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold" style={{ color: c.text }}>🔋 95%</div>
              <div className="text-xs" style={{ color: c.textMuted }}>12V Battery</div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Scene Cards */}
      <div>
        <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Quick Scenes</div>
        <div className="flex gap-3">
          <SceneCard icon="⛺" label="Camp Setup" />
          <SceneCard icon="🎬" label="Movie Night" />
          <SceneCard icon="🌙" label="Sleep" />
          <SceneCard icon="🌅" label="Morning" />
          <SceneCard icon="🚗" label="Away" />
          <SceneCard icon="🚿" label="Bath Ready" />
        </div>
      </div>

      {/* Quick Devices + Music */}
      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <div>
          <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Quick Devices</div>
          <div className="grid grid-cols-3 gap-3">
            <DeviceCard icon="🌡" label="Climate" state="on" value="Cool • 72°F" />
            <DeviceCard icon="💡" label="Living Room" state="on" value="Brightness 70%" />
            <DeviceCard icon="💡" label="Bedroom" state="off" />
            <DeviceCard icon="🔥" label="Water Heater" state="on" value="Target: 120°F" />
            <DeviceCard icon="❄" label="Fridge" state="on" value="37°F / 0°F" />
            <DeviceCard icon="💧" label="Water Pump" state="on" />
          </div>
        </div>

        <div className="space-y-3">
          <MiniMusicBar />
          <GlassCard>
            <div className="text-sm font-semibold mb-2" style={{ color: c.text }}>Schedule</div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span style={{ color: c.textMuted }}>10:00 AM</span>
                <span style={{ color: c.text }}>Check out</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: c.textMuted }}>2:00 PM</span>
                <span style={{ color: c.text }}>Arrive Sedona</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: c.textMuted }}>7:15 PM</span>
                <span style={{ color: c.accent }}>Sunset @ camp</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Butler Suggestion */}
      <GlassCard style={{ background: c.accentDim, borderColor: c.accent }}>
        <div className="flex items-start gap-3">
          <Butler state="idle" size="small" />
          <div>
            <div className="text-sm font-medium" style={{ color: c.accent }}>Butler Suggests</div>
            <div className="text-sm mt-1" style={{ color: c.text }}>
              Great weather for hiking at Sedona — want me to find trail recommendations? Sunset is at 7:15 PM, perfect for the overlook.
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
