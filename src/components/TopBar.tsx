'use client';

import { useTheme } from '@/hooks/useTheme';
import { Butler } from './Butler';
import { themeIds, type ThemeId } from '@/lib/themes';

interface TopBarProps {
  butlerState?: 'idle' | 'listening' | 'thinking' | 'responding';
  butlerMessage?: string;
}

export function TopBar({ butlerState = 'idle', butlerMessage }: TopBarProps) {
  const { theme, cycleTheme, themeId } = useTheme();
  const c = theme.colors;

  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const date = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <header
      className="flex items-center justify-between px-6 h-16 shrink-0"
      style={{ background: c.navBg, borderBottom: `1px solid ${c.cardBorder}` }}
    >
      {/* Butler + Greeting */}
      <div className="flex items-center gap-4">
        <Butler state={butlerState} size="small" />
        <div>
          <div className="text-base font-semibold" style={{ color: c.text }}>
            Good evening
          </div>
          {butlerMessage && (
            <div className="text-xs" style={{ color: c.textMuted }}>
              {butlerMessage}
            </div>
          )}
        </div>
      </div>

      {/* Center - Date & Location */}
      <div className="flex items-center gap-4 text-sm" style={{ color: c.textMuted }}>
        <span>{date}</span>
        <span>|</span>
        <span>Phoenix, AZ</span>
        <span>|</span>
        <span>88°F Sunny</span>
      </div>

      {/* Right - Status + Actions */}
      <div className="flex items-center gap-4">
        {/* Battery */}
        <div className="flex items-center gap-1.5 text-xs" style={{ color: c.statusOk }}>
          <span>🔋</span>
          <span>78%</span>
        </div>
        {/* Water */}
        <div className="flex items-center gap-1.5 text-xs" style={{ color: c.accent }}>
          <span>💧</span>
          <span>62%</span>
        </div>
        {/* WiFi */}
        <div className="flex items-center gap-1.5 text-xs" style={{ color: c.textMuted }}>
          <span>📶</span>
          <span>{time}</span>
        </div>
        {/* Messages */}
        <button
          className="relative px-2 py-1 rounded-lg text-sm"
          style={{ background: c.surface, color: c.text }}
        >
          🔔
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold"
            style={{ background: c.statusError, color: 'white', fontSize: '10px' }}
          >
            3
          </span>
        </button>
        {/* Theme Cycle */}
        <button
          onClick={cycleTheme}
          className="px-2 py-1 rounded-lg text-xs"
          style={{ background: c.surface, color: c.accent }}
          title={`Theme: ${theme.name} (click to switch)`}
        >
          🎨
        </button>
      </div>
    </header>
  );
}
