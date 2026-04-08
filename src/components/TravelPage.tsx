'use client';

import { useTheme } from '@/hooks/useTheme';
import { GlassCard } from './Dashboard';

export function TravelPage() {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      <div className="text-xl font-bold" style={{ color: c.text }}>Travel</div>

      <div className="grid grid-cols-[2fr_1fr] gap-4">
        {/* Map Placeholder */}
        <GlassCard className="min-h-[300px] flex flex-col items-center justify-center">
          <div className="text-6xl mb-4">🗺</div>
          <div className="text-lg font-semibold" style={{ color: c.text }}>Map View</div>
          <div className="text-sm" style={{ color: c.textMuted }}>Phoenix, AZ → Sedona, AZ</div>
          <div className="text-xs mt-2" style={{ color: c.accent }}>116 miles • ~2h 10min</div>
          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 rounded-xl text-sm font-medium" style={{ background: c.accent, color: '#000' }}>
              Start Navigation
            </button>
            <button className="px-4 py-2 rounded-xl text-sm" style={{ background: c.surface, color: c.text }}>
              Find Campgrounds
            </button>
          </div>
        </GlassCard>

        {/* Weather */}
        <div className="space-y-3">
          <GlassCard>
            <div className="text-sm font-semibold mb-2" style={{ color: c.text }}>☀ Weather Now</div>
            <div className="text-4xl font-bold" style={{ color: c.text }}>88°F</div>
            <div className="text-sm" style={{ color: c.textMuted }}>Sunny • Phoenix, AZ</div>
            <div className="mt-3 space-y-1 text-xs">
              <div className="flex justify-between" style={{ color: c.textMuted }}>
                <span>Humidity</span><span style={{ color: c.text }}>30%</span>
              </div>
              <div className="flex justify-between" style={{ color: c.textMuted }}>
                <span>Wind</span><span style={{ color: c.text }}>8 mph NW</span>
              </div>
              <div className="flex justify-between" style={{ color: c.textMuted }}>
                <span>UV Index</span><span style={{ color: c.statusWarn }}>High</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="text-sm font-semibold mb-2" style={{ color: c.text }}>📅 Today</div>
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
                <span style={{ color: c.textMuted }}>4:00 PM</span>
                <span style={{ color: c.text }}>Set up camp</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: c.accent }}>7:15 PM</span>
                <span style={{ color: c.accent }}>Sunset @ camp</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Destination Card */}
      <GlassCard>
        <div className="flex items-center gap-4">
          <div className="text-4xl">🏜</div>
          <div>
            <div className="text-sm font-semibold" style={{ color: c.text }}>Sedona, Arizona</div>
            <div className="text-xs" style={{ color: c.textMuted }}>Red rock country • Hiking • Scenic drives • Art galleries</div>
            <div className="text-xs mt-1" style={{ color: c.accent }}>Weather: 82°F Sunny • Campground: Dead Horse Ranch SP</div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
