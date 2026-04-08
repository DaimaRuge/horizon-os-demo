'use client';

import { useTheme } from '@/hooks/useTheme';

const navItems = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'spaces', label: 'Spaces', icon: '🛋' },
  { id: 'scenes', label: 'Scenes', icon: '✨' },
  { id: 'travel', label: 'Travel', icon: '🧭' },
  { id: 'music', label: 'Music', icon: '🎵' },
  { id: 'video', label: 'Video', icon: '📺' },
  { id: 'vitals', label: 'Vitals', icon: '💓' },
  { id: 'system', label: 'System', icon: '⚙' },
];

interface NavigationProps {
  activeModule: string;
  onNavigate: (id: string) => void;
}

export function Navigation({ activeModule, onNavigate }: NavigationProps) {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <nav
      className="flex items-center justify-around px-4 h-14 shrink-0"
      style={{ background: c.navBg, borderTop: `1px solid ${c.cardBorder}` }}
    >
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className="nav-item flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all"
          style={{
            color: activeModule === item.id ? c.navActive : c.textMuted,
            background: activeModule === item.id ? c.accentDim : 'transparent',
          }}
        >
          <span className="text-lg">{item.icon}</span>
          <span className="text-xs font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
